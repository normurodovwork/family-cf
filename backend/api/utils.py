import html
import logging

import requests
from django.conf import settings

logger = logging.getLogger(__name__)

TELEGRAM_API = "https://api.telegram.org/bot{token}/{method}"


def get_bot_token():
    return getattr(settings, "TELEGRAM_BOT_TOKEN", "") or ""


def send_message(chat_id, text, token=None):
    """Send a single HTML message. Returns True on success."""
    token = token or get_bot_token()
    if not token:
        return False
    url = TELEGRAM_API.format(token=token, method="sendMessage")
    try:
        resp = requests.post(
            url,
            json={
                "chat_id": str(chat_id),
                "text": text,
                "parse_mode": "HTML",
                "disable_web_page_preview": True,
            },
            timeout=10,
        )
        if not resp.ok:
            logger.warning("Telegram sendMessage failed (%s): %s", chat_id, resp.text)
        return resp.ok
    except Exception as e:  # noqa: BLE001
        logger.warning("Telegram send error for %s: %s", chat_id, e)
        return False


def fetch_chats(token=None):
    """Return a list of {chat_id, label} for users who messaged the bot (getUpdates)."""
    token = token or get_bot_token()
    if not token:
        return []
    url = TELEGRAM_API.format(token=token, method="getUpdates")
    try:
        resp = requests.get(url, timeout=10)
        data = resp.json()
    except Exception as e:  # noqa: BLE001
        logger.warning("Telegram getUpdates error: %s", e)
        return []

    chats = {}
    for upd in data.get("result", []):
        msg = upd.get("message") or upd.get("edited_message") or {}
        chat = msg.get("chat")
        if not chat:
            continue
        cid = str(chat.get("id"))
        label = (
            chat.get("title")
            or " ".join(filter(None, [chat.get("first_name"), chat.get("last_name")]))
            or chat.get("username")
            or cid
        )
        chats[cid] = label
    return [{"chat_id": cid, "label": label} for cid, label in chats.items()]


def get_updates(offset=None, timeout=30, token=None):
    """Long-poll Telegram for new updates. Returns the raw list of updates."""
    token = token or get_bot_token()
    if not token:
        return []
    url = TELEGRAM_API.format(token=token, method="getUpdates")
    params = {"timeout": timeout}
    if offset is not None:
        params["offset"] = offset
    try:
        resp = requests.get(url, params=params, timeout=timeout + 10)
        return resp.json().get("result", [])
    except Exception as e:  # noqa: BLE001
        logger.warning("Telegram getUpdates error: %s", e)
        return []


def chat_label(chat):
    """Build a human-readable label from a Telegram chat object."""
    return (
        chat.get("title")
        or " ".join(filter(None, [chat.get("first_name"), chat.get("last_name")]))
        or chat.get("username")
        or str(chat.get("id"))
    )


def send_telegram_notification(name, phone, program=None, slot=None, message=None, email=None):
    """Notify all active Telegram recipients about a new application."""
    token = get_bot_token()
    if not token:
        return

    # Imported here to avoid circular imports during app loading.
    from .models import TelegramRecipient

    recipients = list(
        TelegramRecipient.objects.filter(is_active=True).values_list("chat_id", flat=True)
    )
    if not recipients:
        logger.info("New application but no active Telegram recipients configured.")
        return

    def esc(v):
        return html.escape(str(v))

    lines = ["🚀 <b>Новая заявка Family_CF!</b>", ""]
    lines.append(f"👤 <b>Имя:</b> {esc(name)}")
    if phone:
        lines.append(f"📞 <b>Телефон:</b> {esc(phone)}")
    if email:
        lines.append(f"✉️ <b>Email:</b> {esc(email)}")
    if program:
        lines.append(f"🏋️ <b>Программа:</b> {esc(program)}")
    if slot:
        lines.append(f"⏰ <b>Слот / Тариф:</b> {esc(slot)}")
    if message:
        lines.append(f"📝 <b>Сообщение:</b> {esc(message)}")
    text = "\n".join(lines)

    for chat_id in recipients:
        send_message(chat_id, text, token=token)
