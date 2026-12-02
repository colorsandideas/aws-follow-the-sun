# Follow the Sun: interest form backend

One form on the site, every role. This stack receives the submissions.

```
Browser (index.html, #interest-form)
   │  POST JSON
   ▼
API Gateway HTTP API  ── CORS: followthesunsummit.com only, throttled
   │
   ▼
Lambda fts-interest (Python 3.12)
   ├── DynamoDB fts-interest   (signup saved first, PITR on, deletion protection on)
   └── SES                     (confirmation with a copy of the answers, EN/PT/ES,
                                plus an organizer copy; best effort)
```

The person who signs up never needs an email app: the page posts to this API, shows a
localized thank-you, and the confirmation (with a copy of everything they filled in) arrives
at the email they typed. If the API fails, the page shows a localized error and keeps the
answers in the form so they can try again.

## What gets created (15 resources)

| Resource | Name | Notes |
|---|---|---|
| DynamoDB table | `fts-interest` | PK `email`, SK `submitted_at`. On-demand billing. |
| Lambda | `fts-interest` | `lambda/handler.py`, no dependencies beyond boto3. |
| IAM role + inline policy | `fts-interest-lambda` | `dynamodb:PutItem` + `Query` on the table only; `ses:SendEmail` only from `from_address`. |
| CloudWatch log group | `/aws/lambda/fts-interest` | 30-day retention. |
| API Gateway HTTP API | `fts-interest-api` | Route `POST /interest`, stage `$default`, 5 rps / burst 10. |
| SES domain identity | `followthesunsummit.com` | Easy DKIM. Optional (`create_ses_identity`). |
| Route 53 records | 3 × `_domainkey` CNAME | Only when `route53_zone_id` is set. |

Validated with `tofu validate` and an offline `plan` (OpenTofu 1.8, AWS provider 5.80).
Terraform 1.5+ works the same.

## Abuse guards

- **Honeypot:** a hidden `website` field. Bots that fill it get a 200 and nothing is saved or sent.
- **Throttling:** 5 requests per second, burst 10, on the API stage.
- **Confirmation cap:** at most `max_confirmations_per_day` (default 3) confirmation emails per
  address per 24h. Extra signups are still saved; they just do not trigger more emails.

## Deploy from AWS CloudShell (nothing to install locally)

Open the AWS console in **us-east-1 (N. Virginia)**, then the CloudShell icon in the top bar.

```bash
# 1. Terraform in your CloudShell home (persists between sessions)
ARCH=$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/')
curl -sLo tf.zip https://releases.hashicorp.com/terraform/1.9.8/terraform_1.9.8_linux_${ARCH}.zip
mkdir -p ~/bin && unzip -o tf.zip -d ~/bin && rm tf.zip
export PATH=$HOME/bin:$PATH && terraform version

# 2. The code (use the branch that has this folder)
git clone https://github.com/shescloud/aws-follow-the-sun.git
cd aws-follow-the-sun/infra/form-backend

# 3. Hosted zone ID for DKIM (copy the part after /hostedzone/)
aws route53 list-hosted-zones --query "HostedZones[?Name=='followthesunsummit.com.'].Id" --output text

# 4. Settings
cp terraform.tfvars.example terraform.tfvars
nano terraform.tfvars      # route53_zone_id, notify_to (an inbox someone reads)

# 5. Create
terraform init
terraform apply            # review, type: yes

# 6. The URL for index.html
terraform output -raw form_endpoint
```

Keep a copy of `terraform.tfstate` outside CloudShell (CloudShell > Actions > Download file):
CloudShell deletes home folders after 120 days without use.

## SES: sandbox first, then production

1. **DKIM:** SES console > Identities > `followthesunsummit.com` turns **Verified** within about
   an hour after `apply`. Google Workspace keeps working; SES signs with its own DKIM keys, so
   DMARC passes through DKIM alignment and SPF does not need to change.
2. **Sandbox:** new SES accounts only deliver to verified addresses. To test right away, verify
   your own email and both `notify_to` inboxes (`hello@followthesunsummit.com`, `vsantos@entrenos.club`):
   SES > Identities > Create identity > Email address.
   Signups from anyone else are still saved; their confirmation just is not delivered yet.
3. **Production access:** SES > Account dashboard > **Request production access**. Use case:
   transactional confirmation emails for an event signup form, low volume, recipients opt in
   through the form, each email carries a removal instruction, honeypot + rate limits in place.

## Point the site at the API

In `index.html`, replace `PLACEHOLDER_AWS_API_GATEWAY_URL` **in the `<form ... action="...">`
attribute** with the `form_endpoint` output. While the placeholder is there, the form shows
a localized error and never opens an email app.

## Smoke test

```bash
URL=$(terraform output -raw form_endpoint)
curl -i -X POST "$URL" -H 'Origin: https://followthesunsummit.com' -H 'Content-Type: application/json' \
  -d '{"name":"Smoke Test","email":"you@yourdomain.com","roles":["attendee-interest"],"lang":"en"}'
# expect HTTP 200 and {"ok": true}; the email arrives if that address is verified (sandbox)
```

## Validation rules (mirror the form)

- `name`, `email` and at least one known `roles` value are required.
- If `speaker-interest` is checked: `topic`, `session_duration` (`30min`/`45min`/`60min`/`90min`)
  and `session_type` (`talk`/`panel`/`workshop`) are required.
- Text is trimmed and capped; unknown roles are dropped; `lang` falls back to `en`.

## Reading the signups

DynamoDB console > Tables > `fts-interest` > Explore items, or export to CSV from there.
Each submission is a new item, so one person can appear more than once.

## Privacy

The data is personal data under LGPD and GDPR. Keep access to this table limited to the
organizers, do not copy it into shared spreadsheets without need, and honor removal
requests (the confirmation email tells people to reply to be removed): delete every item
with that `email` partition key.

## Costs

On-demand DynamoDB, Lambda, HTTP API and SES at signup-form volumes stay within cents per
month; most of it fits the free tier.

## Removing everything

`deletion_protection_enabled = true` on the table guards the signups. To destroy, set it to
`false`, apply, export the data, then `terraform destroy`.
