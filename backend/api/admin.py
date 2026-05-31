from django.contrib import admin, messages
from .models import (
    AboutImage, Program, ScheduleSlot, Coach,
    GalleryImage, SubscriptionTier, ContactApplication, Partner,
    HeroStatistic, TelegramRecipient
)
from .utils import fetch_chats, send_message

@admin.register(AboutImage)
class AboutImageAdmin(admin.ModelAdmin):
    list_display = ('id', 'image', 'order', 'uploaded_at')
    list_editable = ('order',)

@admin.register(Partner)
class PartnerAdmin(admin.ModelAdmin):
    list_display = ('name', 'logo', 'order')
    list_editable = ('order',)

@admin.register(Program)
class ProgramAdmin(admin.ModelAdmin):
    list_display = ('title_ru', 'duration', 'intensity')
    search_fields = ('title_ru', 'title_en', 'title_uz')

@admin.register(ScheduleSlot)
class ScheduleSlotAdmin(admin.ModelAdmin):
    list_display = ('time', 'mon_wed_fri', 'mon_wed_fri_coach', 'tue_thu_sat', 'tue_thu_sat_coach', 'order')
    list_editable = ('order',)

@admin.register(Coach)
class CoachAdmin(admin.ModelAdmin):
    list_display = ('name', 'role_ru')
    search_fields = ('name',)

@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ('id', 'image', 'uploaded_at')

@admin.register(SubscriptionTier)
class SubscriptionTierAdmin(admin.ModelAdmin):
    list_display = ('name_ru', 'price', 'order')
    list_editable = ('order',)

@admin.register(ContactApplication)
class ContactApplicationAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'program', 'slot', 'status', 'created_at')
    list_filter = ('status', 'program', 'created_at')
    list_editable = ('status',)
    search_fields = ('name', 'phone', 'email')
    readonly_fields = ('created_at',)

@admin.register(HeroStatistic)
class HeroStatisticAdmin(admin.ModelAdmin):
    list_display = ('number', 'label_ru', 'order')
    list_editable = ('order',)

@admin.register(TelegramRecipient)
class TelegramRecipientAdmin(admin.ModelAdmin):
    list_display = ('label', 'chat_id', 'is_active', 'created_at')
    list_editable = ('is_active',)
    list_filter = ('is_active',)
    search_fields = ('label', 'chat_id')
    actions = ('import_chats_from_bot', 'send_test_message')

    @admin.action(description="📥 Импортировать чаты из бота (кто написал боту)")
    def import_chats_from_bot(self, request, queryset):
        chats = fetch_chats()
        if not chats:
            self.message_user(
                request,
                "Не найдено ни одного чата. Сначала напишите боту @family_cf_bot "
                "(нажмите Start), затем повторите импорт.",
                level=messages.WARNING,
            )
            return
        created = 0
        for c in chats:
            _, was_created = TelegramRecipient.objects.get_or_create(
                chat_id=c["chat_id"], defaults={"label": c["label"]}
            )
            created += int(was_created)
        self.message_user(
            request,
            f"Найдено чатов: {len(chats)}. Добавлено новых получателей: {created}.",
            level=messages.SUCCESS,
        )

    @admin.action(description="✉️ Отправить тестовое сообщение")
    def send_test_message(self, request, queryset):
        ok, fail = 0, 0
        for r in queryset:
            if send_message(r.chat_id, "✅ <b>Family_CF</b>: тестовое уведомление. Бот настроен правильно!"):
                ok += 1
            else:
                fail += 1
        self.message_user(
            request,
            f"Отправлено: {ok}. Ошибок: {fail}.",
            level=messages.SUCCESS if not fail else messages.WARNING,
        )
