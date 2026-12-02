variable "region" {
  description = "AWS region for the form backend. SES must be available here."
  type        = string
  default     = "us-east-1"
}

variable "table_name" {
  description = "DynamoDB table for form submissions."
  type        = string
  default     = "fts-interest"
}

variable "domain" {
  description = "Sending domain verified in SES."
  type        = string
  default     = "followthesunsummit.com"
}

variable "create_ses_identity" {
  description = "Create the SES domain identity here. Set false if the domain is already verified in SES in this region."
  type        = bool
  default     = true
}

variable "route53_zone_id" {
  description = "Route 53 hosted zone ID for the domain, used for the 3 DKIM records. Leave empty to add DKIM records by hand."
  type        = string
  default     = ""
}

variable "from_address" {
  description = "From address for confirmation and notification emails. Must belong to the verified domain."
  type        = string
  default     = "hello@followthesunsummit.com"
}

variable "notify_to" {
  description = "Organizer inboxes that receive a copy of every signup and the replies to confirmations. Must be verified in SES while the account is in the SES sandbox."
  type        = list(string)
  default     = ["hello@followthesunsummit.com", "vsantos@entrenos.club"]
}

variable "send_confirmation" {
  description = "Send the localized confirmation email (with a copy of the answers) to the person who signed up. While SES is in the sandbox it only reaches verified addresses; the signup is saved either way."
  type        = bool
  default     = true
}

variable "max_confirmations_per_day" {
  description = "Anti-abuse: confirmation emails per address per 24h. Extra signups are still saved."
  type        = number
  default     = 3
}

variable "allowed_origins" {
  description = "Browser origins allowed to POST (CORS). Add the Amplify default domain while testing."
  type        = list(string)
  default = [
    "https://followthesunsummit.com",
    "https://www.followthesunsummit.com",
  ]
}

variable "throttle_rate" {
  description = "Steady-state requests per second for the API."
  type        = number
  default     = 5
}

variable "throttle_burst" {
  description = "Burst limit for the API."
  type        = number
  default     = 10
}
