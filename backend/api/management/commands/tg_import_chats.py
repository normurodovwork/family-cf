from django.core.management.base import BaseCommand

from api.models import TelegramRecipient
from api.utils import fetch_chats


class Command(BaseCommand):
    help = "Импортирует chat_id всех, кто написал боту, в получателей Telegram."

    def handle(self, *args, **options):
        chats = fetch_chats()
        if not chats:
            self.stdout.write(self.style.WARNING(
                "Чатов не найдено. Напишите боту @family_cf_bot (нажмите Start) и повторите."
            ))
            return
        created = 0
        for c in chats:
            _, was_created = TelegramRecipient.objects.get_or_create(
                chat_id=c["chat_id"], defaults={"label": c["label"]}
            )
            created += int(was_created)
            self.stdout.write(f"  {c['chat_id']}  {c['label']}")
        self.stdout.write(self.style.SUCCESS(
            f"Найдено: {len(chats)}, добавлено новых: {created}."
        ))
