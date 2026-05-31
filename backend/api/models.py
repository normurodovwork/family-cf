from django.db import models

class AboutImage(models.Model):
    image = models.ImageField(upload_to='about/')
    order = models.PositiveIntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Изображение 'О нас'"
        verbose_name_plural = "Изображения 'О нас'"
        ordering = ['order']

    def __str__(self):
        return f"About Image {self.id}"

class Program(models.Model):
    title_ru = models.CharField(max_length=200)
    title_en = models.CharField(max_length=200)
    title_uz = models.CharField(max_length=200)
    
    desc_ru = models.TextField()
    desc_en = models.TextField()
    desc_uz = models.TextField()
    
    duration = models.CharField(max_length=100)
    intensity = models.CharField(max_length=100)
    
    # Simple schedule fields
    days = models.CharField(max_length=100)
    times = models.CharField(max_length=200)
    
    # JSON or CharField for focus items
    focus_ru = models.JSONField(default=list)
    focus_en = models.JSONField(default=list)
    focus_uz = models.JSONField(default=list)
    
    long_desc_ru = models.TextField()
    long_desc_en = models.TextField()
    long_desc_uz = models.TextField()
    image = models.ImageField(upload_to='programs/', blank=True, null=True)

    def __str__(self):
        return self.title_ru

    class Meta:
        verbose_name = "Программа"
        verbose_name_plural = "Программы"

class ScheduleSlot(models.Model):
    time = models.CharField(max_length=50) # e.g. "07:00 - 08:30"
    mon_wed_fri = models.CharField(max_length=200, default="—")
    mon_wed_fri_coach = models.ForeignKey('Coach', on_delete=models.SET_NULL, null=True, blank=True, related_name='mwf_slots')
    tue_thu_sat = models.CharField(max_length=200, default="—")
    tue_thu_sat_coach = models.ForeignKey('Coach', on_delete=models.SET_NULL, null=True, blank=True, related_name='tts_slots')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.time

class Coach(models.Model):
    name = models.CharField(max_length=100)
    role_ru = models.CharField(max_length=100)
    role_en = models.CharField(max_length=100)
    role_uz = models.CharField(max_length=100)
    
    bio_ru = models.TextField()
    bio_en = models.TextField()
    bio_uz = models.TextField()
    
    image = models.ImageField(upload_to='coaches/')

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Тренер"
        verbose_name_plural = "Тренеры"

class GalleryImage(models.Model):
    image = models.ImageField(upload_to='gallery/')
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Галерея {self.id}"

    class Meta:
        verbose_name = "Изображение галереи"
        verbose_name_plural = "Галерея"

class SubscriptionTier(models.Model):
    name_ru = models.CharField(max_length=100)
    name_en = models.CharField(max_length=100)
    name_uz = models.CharField(max_length=100)
    
    duration_ru = models.CharField(max_length=100)
    duration_en = models.CharField(max_length=100)
    duration_uz = models.CharField(max_length=100)
    
    price = models.CharField(max_length=100)
    
    features_ru = models.JSONField(default=list)
    features_en = models.JSONField(default=list)
    features_uz = models.JSONField(default=list)
    
    is_popular = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.name_ru

class ContactApplication(models.Model):
    name = models.CharField(max_length=200)
    phone = models.CharField(max_length=50, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    message = models.TextField(blank=True, null=True)
    program = models.CharField(max_length=200, blank=True, null=True)
    slot = models.CharField(max_length=200, blank=True, null=True)
    STATUS_CHOICES = [
        ('new', 'Новая'),
        ('contacted', 'Связались'),
        ('completed', 'Завершена'),
        ('cancelled', 'Отменена'),
    ]
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.phone}"

    class Meta:
        verbose_name = "Заявка"
        verbose_name_plural = "Заявки"

class Partner(models.Model):
    name = models.CharField(max_length=200)
    logo = models.ImageField(upload_to='partners/')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.name

class TelegramRecipient(models.Model):
    chat_id = models.CharField(
        max_length=50, unique=True,
        help_text="ID чата Telegram. Чтобы узнать: напишите боту @family_cf_bot, "
                  "затем на этой странице выберите действие «Импортировать чаты из бота»."
    )
    label = models.CharField(max_length=100, blank=True, help_text="Имя получателя (для удобства)")
    is_active = models.BooleanField(default=True, help_text="Получает ли уведомления о новых заявках")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Получатель Telegram"
        verbose_name_plural = "Telegram — получатели заявок"
        ordering = ['-created_at']

    def __str__(self):
        return self.label or str(self.chat_id)

class HeroStatistic(models.Model):
    number = models.CharField(max_length=50) # e.g. "10+"
    
    label_ru = models.CharField(max_length=100)
    label_en = models.CharField(max_length=100)
    label_uz = models.CharField(max_length=100)
    
    sublabel_ru = models.CharField(max_length=100)
    sublabel_en = models.CharField(max_length=100)
    sublabel_uz = models.CharField(max_length=100)
    
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.number} - {self.label_ru}"
