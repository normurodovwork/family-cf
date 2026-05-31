from django.core.management.base import BaseCommand

from api.models import TelegramRecipient
from api.utils import send_message


class Command(BaseCommand):
    help = "Отправляет тестовое сообщение всем активным получателям Telegram."

    def handle(self, *args, **options):
        recipients = TelegramRecipient.objects.filter(is_active=True)
        if not recipients:
            self.stdout.write(self.style.WARNING("Нет активных получателей."))
            return
        for r in recipients:
            ok = send_message(r.chat_id, "✅ <b>Family_CF</b>: тестовое уведомление. Бот настроен правильно!")
            status = self.style.SUCCESS("OK") if ok else self.style.ERROR("FAIL")
            self.stdout.write(f"  {r.chat_id}  {r.label}  -> {status}")
