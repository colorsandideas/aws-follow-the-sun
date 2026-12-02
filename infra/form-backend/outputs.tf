output "form_endpoint" {
  description = "Paste this into index.html: <form ... action=\"<this value>\">"
  value       = "${aws_apigatewayv2_api.http.api_endpoint}/interest"
}

output "table_name" {
  value = aws_dynamodb_table.interest.name
}

output "dkim_records" {
  description = "Only needed if route53_zone_id was left empty: add these 3 CNAMEs to DNS by hand."
  value = var.create_ses_identity ? [
    for t in aws_sesv2_email_identity.domain[0].dkim_signing_attributes[0].tokens :
    "${t}._domainkey.${var.domain} CNAME ${t}.dkim.amazonses.com"
  ] : []
}
