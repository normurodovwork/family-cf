import time

from django.core.management.base import BaseCommand

from api.models import TelegramRecipient
from api.utils import get_bot_token, get_updates, send_message, chat_label


class Command(BaseCommand):
    help = (
        "Запускает Telegram-бота (long-polling). При первом /start отправляет "
        "пользователю его chat_id и подписывает его на заявки Family_CF."
    )

    def handle(self, *args, **options):
        if not get_bot_token():
            self.stderr.write(self.style.ERROR(
                "TELEGRAM_BOT_TOKEN не задан. Укажите его в backend/.env."
            ))
            return

        self.stdout.write(self.style.SUCCESS("Бот запущен. Ожидание сообщений… (Ctrl+C для остановки)"))
        offset = None
        while True:
            try:
                updates = get_updates(offset=offset, timeout=30)
                for upd in updates:
                    offset = upd["update_id"] + 1
                    self._handle_update(upd)
            except KeyboardInterrupt:
                self.stdout.write("\nОстановлено.")
                break
            except Exception as e:  # noqa: BLE001
                self.stderr.write(self.style.WARNING(f"Ошибка опроса: {e}"))
                time.sleep(3)

    def _handle_update(self, upd):
        msg = upd.get("message") or upd.get("edited_message")
        if not msg:
            return
        chat = msg.get("chat") or {}
        chat_id = str(chat.get("id"))
        if not chat_id:
            return

        text = (msg.get("text") or "").strip()
        label = chat_label(chat)

        recipient, created = TelegramRecipient.objects.get_or_create(
            chat_id=chat_id, defaults={"label": label, "is_active": True}
        )

        if created:
            reply = (
                "👋 <b>Добро пожаловать в Family_CF!</b>\n\n"
                f"Ваш chat_id: <code>{chat_id}</code>\n\n"
                "✅ Вы подписаны на новые заявки с сайта."
            )
            self.stdout.write(self.style.SUCCESS(f"Новый получатель: {chat_id} ({label})"))
        else:
            status = "активна ✅" if recipient.is_active else "выключена ⏸"
            reply = (
                f"Ваш chat_id: <code>{chat_id}</code>\n"
                f"Подписка: {status}"
            )

        send_message(chat_id, reply)
