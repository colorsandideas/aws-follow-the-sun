# Follow the Sun

Site for **Follow the Sun**, a 24-hour global livestream celebrating women in tech,
April 16–17, 2027. Live at [followthesunsummit.com](https://followthesunsummit.com).

## Structure

```
index.html                 the site: one file, HTML + CSS + vanilla JS, EN / PT / ES
assets/                    images (organizer photos in assets/organizers/)
customHttp.yml             AWS Amplify Hosting headers (security + cache)
infra/form-backend/        Terraform for the signup form: API Gateway, Lambda, DynamoDB, SES
index-old.html, script.js, styles.css   previous version, kept for reference
```

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Language: selector in the header, or `?lang=en`, `?lang=pt`, `?lang=es`.

## Editing copy

All visible text lives in the `I18N` object near the end of `index.html`, one block per
language (`en`, `pt`, `es`). Change all three together. House rules for copy: no em dashes;
en dashes only in number ranges (dates, times).

## Deploy

Hosted on AWS Amplify Hosting. No build step: the repo root is the site.
Headers come from `customHttp.yml` (it overrides headers typed in the Amplify console).

## Signup form

The form posts JSON to the endpoint in `<form id="interest-form" action="...">`.
While that is `PLACEHOLDER_AWS_API_GATEWAY_URL` the page falls back to a prefilled email to
`hello@followthesunsummit.com`. Backend setup: [infra/form-backend/README.md](infra/form-backend/README.md).
