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
   ├── DynamoDB fts-interest   (lead saved first, PITR on, deletion protection on)
   └── SES                     (confirmation in EN/PT/ES + organizer copy, best effort)
```

The site keeps working before this exists: while the form `action` is still
`PLACEHOLDER_AWS_API_GATEWAY_URL`, or if the API answers with an error, the page opens a
prefilled email to `hello@followthesunsummit.com` instead. No lead is lost either way.

## What gets created (15 resources)

| Resource | Name | Notes |
|---|---|---|
| DynamoDB table | `fts-interest` | PK `email`, SK `submitted_at`. On-demand billing. |
| Lambda | `fts-interest` | `lambda/handler.py`, no dependencies beyond boto3. |
| IAM role + inline policy | `fts-interest-lambda` | `dynamodb:PutItem` on the table only; `ses:SendEmail` only from `from_address`. |
| CloudWatch log group | `/aws/lambda/fts-interest` | 30-day retention. |
| API Gateway HTTP API | `fts-interest-api` | Route `POST /interest`, stage `$default`, 5 rps / burst 10. |
| SES domain identity | `followthesunsummit.com` | Easy DKIM. Optional (`create_ses_identity`). |
| Route 53 records | 3 × `_domainkey` CNAME | Only when `route53_zone_id` is set. |

Validated with `tofu validate` and an offline `plan` (OpenTofu 1.8, AWS provider 5.80).
Terraform 1.5+ works the same.

## Steps

### 1. Configure

```bash
cd infra/form-backend
cp terraform.tfvars.example terraform.tfvars
# fill in route53_zone_id (Route 53 > Hosted zones > followthesunsummit.com)
```

Keep `send_confirmation = false` for now (see step 4).

### 2. Apply

```bash
terraform init
terraform plan
terraform apply
```

State is local by default. If more than one person will run this, add an S3 backend
before the first apply.

### 3. Check DKIM

SES console > Identities > `followthesunsummit.com` should turn **Verified** within
about an hour after the 3 DKIM records exist.

The domain also sends mail through Google Workspace. That is fine: SES signs with its own
DKIM keys, so DMARC passes through DKIM alignment. The existing SPF record does not need
to change.

### 4. Leave the SES sandbox before going live

New SES accounts can only send to verified addresses. Request production access:
SES console > Account dashboard > **Request production access**
(use case: transactional confirmation emails for an event signup form, low volume,
recipients opt in through the form, every email has a removal instruction).

While waiting, verify the organizer inbox(es) in `notify_to` so organizer copies work.

When approved:

```bash
# terraform.tfvars
send_confirmation = true
terraform apply
```

### 5. Smoke test the API

```bash
URL=$(terraform output -raw form_endpoint)
curl -i -X POST "$URL" \
  -H 'Origin: https://followthesunsummit.com' \
  -H 'Content-Type: application/json' \
  -d '{"name":"Smoke Test","email":"you@yourdomain.com","roles":["attendee-interest"],"lang":"en"}'
# expect HTTP 200 and {"ok": true}
```

Then delete the test item (DynamoDB console > Explore items).

### 6. Point the site at it

In `index.html`, replace `PLACEHOLDER_AWS_API_GATEWAY_URL` in the `<form id="interest-form">`
tag with the `form_endpoint` output. Commit, Amplify redeploys, submit the real form once
in each language (`?lang=en`, `?lang=pt`, `?lang=es`).

**Order matters:** only swap the URL after step 4. The thank-you message on the page tells
people to check their email for a confirmation.

## Validation rules (mirror the form)

- `name`, `email` and at least one known `roles` value are required.
- If `speaker-interest` is checked: `topic`, `session_duration` (`30min`/`45min`/`60min`/`90min`)
  and `session_type` (`talk`/`panel`/`workshop`) are required.
- Text is trimmed and capped; unknown roles are dropped; `lang` falls back to `en`.
- A 400 makes the page fall back to the mailto flow, so a validation edge case never loses a lead.

## Reading the leads

DynamoDB console > Tables > `fts-interest` > Explore items, or export to CSV from there.
Each signup is a new item, so one person can appear more than once (one row per submission).

## Privacy

The data is personal data under LGPD and GDPR. Keep access to this table limited to the
organizers, do not copy it into shared spreadsheets without need, and honor removal
requests (the confirmation email tells people to reply to be removed): delete every item
with that `email` partition key.

## Costs

On-demand DynamoDB, Lambda, HTTP API and SES at signup-form volumes stay within cents per
month; most of it fits the free tier.

## Removing everything

`deletion_protection_enabled = true` on the table guards the leads. To destroy, set it to
`false`, apply, export the data, then `terraform destroy`.
