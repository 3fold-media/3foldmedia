"""Sends every website request to the company mailbox.

Render's free plan blocks normal mail ports, so this uses Resend's web API.
Nothing is sent until RESEND_API_KEY is set; requests are saved either way.
"""
import json
import logging
import os
import re
import threading
import urllib.error
import urllib.request

API = "https://api.resend.com/emails"
log = logging.getLogger("gunicorn.error")


def _send(key, mail):
    call = urllib.request.Request(
        API,
        data=json.dumps(mail).encode(),
        headers={
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/json",
            "User-Agent": "website-enquiries/1.0",
        },
    )

    # Only the kind of failure is logged, never the customer's details.
    try:
        with urllib.request.urlopen(call, timeout=15) as answer:
            log.info("Enquiry email accepted (%s)", answer.status)
    except urllib.error.HTTPError as error:
        log.error("Enquiry email refused (HTTP %s)", error.code)
    except Exception as error:
        log.error("Enquiry email failed (%s)", type(error).__name__)


def email_enquiry(name, email, phone, service, message):
    key = os.getenv("RESEND_API_KEY", "").strip()

    if not key:
        return

    lines = [f"Name: {name}"]

    if phone:
        lines.append(f"WhatsApp: {phone}")
        lines.append(f"Reply on WhatsApp: https://wa.me/{re.sub('[^0-9]', '', phone)}")

    if email:
        lines.append(f"Email: {email}")

    if service != "General enquiry":
        lines.append(f"Service: {service}")

    mail = {
        "from": os.getenv("ENQUIRY_FROM", "").strip()
        or "3Fold Media website <onboarding@resend.dev>",
        "to": [os.getenv("ENQUIRY_TO", "").strip() or "info@3foldmedia.ae"],
        "subject": "New website request from " + " ".join(name.split()),
        "text": "\n".join(lines) + f"\n\n{message}\n",
    }

    # In the background, so the visitor never waits for the mail service.
    threading.Thread(target=_send, args=(key, mail), daemon=True).start()
