"""Follow the Sun interest form backend.

API Gateway (HTTP API, payload v2.0) -> this Lambda -> DynamoDB + SES.

Contract with index.html (handleInterest):
  POST JSON {name, email, roles[], languages[], languages_other[], topic,
             session_duration, session_type, region, note, lang, source, submitted_at}
  2xx  -> page shows the thank-you message
  else -> page falls back to a prefilled mailto, so no lead is lost

The lead is saved first. Email failures (SES sandbox, throttling) are logged
and never turn a saved lead into an error for the person filling the form.
"""
import base64
import json
import logging
import os
import re
import uuid
from datetime import datetime, timezone

import boto3

log = logging.getLogger()
log.setLevel(logging.INFO)

TABLE = boto3.resource("dynamodb").Table(os.environ["TABLE_NAME"])
SES = boto3.client("sesv2")
FROM_ADDRESS = os.environ.get("FROM_ADDRESS", "")
NOTIFY_TO = [a.strip() for a in os.environ.get("NOTIFY_TO", "").split(",") if a.strip()]
SEND_CONFIRMATION = os.environ.get("SEND_CONFIRMATION", "true").lower() == "true"

ROLES = {
    "sponsor-interest", "volunteer", "speaker-interest", "organizer",
    "watch-party-host", "promoter", "ally-supporter", "attendee-interest",
}
DURATIONS = {"", "30min", "45min", "60min", "90min"}
SESSION_TYPES = {"", "talk", "panel", "workshop"}
LANGS = {"en", "pt", "es"}
EMAIL_RE = re.compile(r"^[^@\s]{1,64}@[^@\s]{1,190}\.[^@\s]{2,}$")

ROLE_LABELS = {
    "en": {"sponsor-interest": "Sponsor interest", "volunteer": "Volunteer",
           "speaker-interest": "Speaker interest", "organizer": "Organizer",
           "watch-party-host": "Local watch party host", "promoter": "Promoter",
           "ally-supporter": "Ally", "attendee-interest": "Attendee"},
    "pt": {"sponsor-interest": "Interesse em patrocinar", "volunteer": "Voluntariado",
           "speaker-interest": "Interesse em palestrar", "organizer": "Organização",
           "watch-party-host": "Watch party local", "promoter": "Divulgação",
           "ally-supporter": "Pessoa aliada", "attendee-interest": "Público"},
    "es": {"sponsor-interest": "Interés en patrocinar", "volunteer": "Voluntariado",
           "speaker-interest": "Interés en dar una charla", "organizer": "Organización",
           "watch-party-host": "Watch party local", "promoter": "Difusión",
           "ally-supporter": "Persona aliada", "attendee-interest": "Asistente"},
}

CONFIRMATION = {
    "en": {
        "subject": "You're in: Follow the Sun, April 16–17, 2027",
        "body": (
            "Hi {name},\n\n"
            "Thank you for signing up for Follow the Sun, the 24-hour global livestream "
            "celebrating women in tech, on April 16–17, 2027.\n\n"
            "We saved your interest as: {roles}.\n"
            "We'll write to you as soon as registration and the calls open in early 2027.\n\n"
            "With sunshine,\n"
            "The Follow the Sun organizers\n"
            "followthesunsummit.com\n\n"
            "You're receiving this because you filled in the form at followthesunsummit.com. "
            "We only write about Follow the Sun. To have your data removed, reply to this email."
        ),
    },
    "pt": {
        "subject": "Cadastro recebido: Follow the Sun, 16 e 17 de abril de 2027",
        "body": (
            "Oi, {name}!\n\n"
            "Obrigada por se cadastrar no Follow the Sun, a transmissão global de 24 horas "
            "que celebra mulheres na tecnologia, nos dias 16 e 17 de abril de 2027.\n\n"
            "Registramos seu interesse como: {roles}.\n"
            "Vamos te escrever assim que as inscrições e as chamadas abrirem, no início de 2027.\n\n"
            "Com sol,\n"
            "Organização do Follow the Sun\n"
            "followthesunsummit.com\n\n"
            "Você recebeu esta mensagem porque preencheu o formulário em followthesunsummit.com. "
            "Só escrevemos sobre o Follow the Sun. Para remover seus dados, é só responder a este e-mail."
        ),
    },
    "es": {
        "subject": "Registro recibido: Follow the Sun, 16 y 17 de abril de 2027",
        "body": (
            "¡Hola, {name}!\n\n"
            "Gracias por registrarte en Follow the Sun, la transmisión global de 24 horas "
            "que celebra a las mujeres en tecnología, el 16 y 17 de abril de 2027.\n\n"
            "Registramos tu interés como: {roles}.\n"
            "Te escribiremos en cuanto abran las inscripciones y las convocatorias, a inicios de 2027.\n\n"
            "Con sol,\n"
            "Organización de Follow the Sun\n"
            "followthesunsummit.com\n\n"
            "Recibes este mensaje porque llenaste el formulario en followthesunsummit.com. "
            "Solo escribimos sobre Follow the Sun. Para eliminar tus datos, responde a este correo."
        ),
    },
}


def _resp(status, body):
    return {
        "statusCode": status,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps(body),
    }


def _text(value, max_len):
    if value is None:
        return ""
    if not isinstance(value, str):
        value = str(value)
    return value.strip()[:max_len]


def _str_list(value, max_items, max_len):
    if not isinstance(value, list):
        return []
    out = []
    for v in value[:max_items]:
        t = _text(v, max_len)
        if t:
            out.append(t)
    return out


def _parse(event):
    raw = event.get("body") or ""
    if event.get("isBase64Encoded"):
        raw = base64.b64decode(raw).decode("utf-8")
    if len(raw) > 20000:
        raise ValueError("payload too large")
    return json.loads(raw)


def validate(data):
    """Return (item, errors). Mirrors the rules enforced by the form in index.html."""
    errors = []
    name = _text(data.get("name"), 120)
    email = _text(data.get("email"), 254).lower()
    roles = [r for r in _str_list(data.get("roles"), 8, 40) if r in ROLES]
    lang = _text(data.get("lang"), 5)[:2] or "en"
    lang = lang if lang in LANGS else "en"
    duration = _text(data.get("session_duration"), 6)
    stype = _text(data.get("session_type"), 12).lower()
    topic = _text(data.get("topic"), 500)

    if not name:
        errors.append("name")
    if not EMAIL_RE.match(email):
        errors.append("email")
    if not roles:
        errors.append("roles")
    if duration not in DURATIONS:
        errors.append("session_duration")
    if stype not in SESSION_TYPES:
        errors.append("session_type")
    if "speaker-interest" in roles and not (topic and duration and stype):
        errors.append("speaker_fields")

    now = datetime.now(timezone.utc).isoformat(timespec="seconds")
    item = {
        "email": email,
        "submitted_at": now + "#" + uuid.uuid4().hex[:8],
        "name": name,
        "roles": roles,
        "languages": _str_list(data.get("languages"), 12, 40),
        "languages_other": _str_list(data.get("languages_other"), 12, 40),
        "topic": topic,
        "session_duration": duration,
        "session_type": stype,
        "region": _text(data.get("region"), 120),
        "note": _text(data.get("note"), 2000),
        "lang": lang,
        "source": _text(data.get("source"), 80),
        "client_submitted_at": _text(data.get("submitted_at"), 40),
    }
    # DynamoDB rejects empty lists/strings only in key attributes, but keep items lean
    item = {k: v for k, v in item.items() if v not in ("", [])}
    return item, errors


def _send(to, subject, body, reply_to=None):
    kwargs = {
        "FromEmailAddress": FROM_ADDRESS,
        "Destination": {"ToAddresses": to},
        "Content": {"Simple": {
            "Subject": {"Data": subject, "Charset": "UTF-8"},
            "Body": {"Text": {"Data": body, "Charset": "UTF-8"}},
        }},
    }
    if reply_to:
        kwargs["ReplyToAddresses"] = [reply_to]
    SES.send_email(**kwargs)


def notify(item):
    if not FROM_ADDRESS:
        return
    lang = item.get("lang", "en")
    labels = ROLE_LABELS.get(lang, ROLE_LABELS["en"])
    if SEND_CONFIRMATION:
        tpl = CONFIRMATION.get(lang, CONFIRMATION["en"])
        roles_txt = ", ".join(labels.get(r, r) for r in item["roles"])
        try:
            _send([item["email"]], tpl["subject"],
                  tpl["body"].format(name=item["name"], roles=roles_txt),
                  reply_to=NOTIFY_TO[0] if NOTIFY_TO else None)
        except Exception:  # noqa: BLE001 (lead already saved)
            log.exception("confirmation email failed")
    if NOTIFY_TO:
        lines = ["New Follow the Sun signup", ""]
        for k in ("name", "email", "roles", "languages", "languages_other", "topic",
                  "session_duration", "session_type", "region", "note", "lang", "submitted_at"):
            if k in item:
                v = item[k]
                lines.append(f"{k}: {', '.join(v) if isinstance(v, list) else v}")
        try:
            _send(NOTIFY_TO, "[FTS signup] " + ", ".join(item["roles"]), "\n".join(lines),
                  reply_to=item["email"])
        except Exception:  # noqa: BLE001
            log.exception("organizer notification failed")


def lambda_handler(event, context):
    method = (event.get("requestContext", {}).get("http", {}).get("method") or "").upper()
    if method == "OPTIONS":
        return _resp(204, {})
    try:
        data = _parse(event)
        if not isinstance(data, dict):
            raise ValueError("not an object")
    except Exception:  # noqa: BLE001
        return _resp(400, {"ok": False, "error": "invalid_json"})

    item, errors = validate(data)
    if errors:
        return _resp(400, {"ok": False, "error": "invalid_fields", "fields": errors})

    TABLE.put_item(Item=item)
    log.info("saved signup roles=%s lang=%s", item["roles"], item.get("lang"))
    notify(item)
    return _resp(200, {"ok": True})
