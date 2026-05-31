import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from api.models import HeroStatistic

def populate():
    stats = [
        {"number": "10+", "label_ru": "Лет опыта", "label_en": "Years Exp", "label_uz": "Yillik tajriba", "sublabel_ru": "Проверенный временем", "sublabel_en": "Time tested", "sublabel_uz": "Vaqt sinovidan o'tgan", "order": 0},
        {"number": "2K+", "label_ru": "Атлетов", "label_en": "Athletes", "label_uz": "Atletlar", "sublabel_ru": "Активных сейчас", "sublabel_en": "Currently active", "sublabel_uz": "Hozirda faol", "order": 1},
        {"number": "15K+", "label_ru": "Тренировок", "label_en": "Workouts", "label_uz": "Mashg'ulotlar", "sublabel_ru": "Проведено", "sublabel_en": "Completed", "sublabel_uz": "O'tkazildi", "order": 2},
        {"number": "98%", "label_ru": "Результат", "label_en": "Results", "label_uz": "Natija", "sublabel_ru": "Довольных клиентов", "sublabel_en": "Satisfied clients", "sublabel_uz": "Mamnun mijozlar", "order": 3},
    ]

    for stat in stats:
        HeroStatistic.objects.get_or_create(**stat)
    print("Added hero statistics.")

if __name__ == '__main__':
    populate()
