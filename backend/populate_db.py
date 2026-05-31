import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from api.models import Program, ScheduleSlot, Coach, SubscriptionTier

def populate():
    # 1. Programs
    programs_data = [
        {
            "title_ru": "CrossFit Guruhi", "title_en": "CrossFit Group", "title_uz": "CrossFit Guruhi",
            "desc_ru": "Основной формат групповых высокоинтенсивных тренировок.", "desc_en": "Main high-intensity group training format.", "desc_uz": "Yuqori intensivlikdagi guruh mashg'ulotlarining asosiy formati.",
            "duration": "60-90 Minutes", "intensity": "High", "days": "Mon-Fri", "times": "07:00, 08:00, 19:00, 20:00",
            "focus_ru": ["Командный дух", "Мотивация", "WOD"], "focus_en": ["Team Spirit", "Motivation", "WOD"], "focus_uz": ["Jamoaviy ruh", "Motivatsiya", "WOD"],
            "long_desc_ru": "Наш основной формат. Тренируйтесь бок о бок с друзьями. Энергия группы помогает превзойти свои пределы.", 
            "long_desc_en": "Our core format. Train side-by-side with friends. Group energy helps you surpass your limits.",
            "long_desc_uz": "Bizning asosiy formatimiz. Do'stlaringiz bilan yelkama-yelka mashq qiling. Jamoaviy energiya o'z chegaralaringizdan o'tishga yordam beradi."
        },
        {
            "title_ru": "CrossFit VIP", "title_en": "CrossFit VIP", "title_uz": "CrossFit VIP",
            "desc_ru": "Персональные тренировки с индивидуальным подходом.", "desc_en": "Personal training with an individual approach.", "desc_uz": "Shaxsiy yondashuv bilan individual mashg'ulotlar.",
            "duration": "60 Minutes", "intensity": "Adaptive", "days": "By Appt", "times": "Anytime",
            "focus_ru": ["Техника", "Личные цели", "Внимание тренера"], "focus_en": ["Technique", "Personal Goals", "Coaching Focus"], "focus_uz": ["Texnika", "Shaxsiy maqsadlar", "Murabbiy e'tibori"],
            "long_desc_ru": "Максимальное внимание тренера к деталям. Программа строится исходя из ваших текущих возможностей и целей.",
            "long_desc_en": "Maximum coach attention to detail. The program is built around your current capabilities and goals.",
            "long_desc_uz": "Murabbiyning tafsilotlarga maksimal e'tibori. Dastur sizning hozirgi imkoniyatlaringiz va maqsadlaringiz asosida tuziladi."
        },
        {
            "title_ru": "CrossFit KIDS", "title_en": "CrossFit KIDS", "title_uz": "CrossFit KIDS",
            "desc_ru": "Функциональный тренинг для детей в игровой форме.", "desc_en": "Functional training for kids in a playful format.", "desc_uz": "Bolalar uchun o'yin shaklidagi funksional trening.",
            "duration": "60 Minutes", "intensity": "Medium", "days": "Tue, Thu, Sat", "times": "18:00",
            "focus_ru": ["Моторика", "Осанка", "Дисциплина"], "focus_en": ["Motor Skills", "Posture", "Discipline"], "focus_uz": ["Motorika", "Qomat", "Intizom"],
            "long_desc_ru": "Развиваем силу и координацию ребенка через интересные челленджи и безопасные упражнения.",
            "long_desc_en": "Developing strength and coordination through fun challenges and safe exercises.",
            "long_desc_uz": "Qiziqarli topshiriqlar va xavfsiz mashqlar orqali bolaning kuchi va koordinatsiyasini rivojlantiramiz."
        },
        {
            "title_ru": "Open Gym", "title_en": "Open Gym", "title_uz": "Open Gym",
            "desc_ru": "Свободное посещение зала для самостоятельной работы.", "desc_en": "Self-training sessions for independent work.", "desc_uz": "Mustaqil ishlash uchun zalga erkin tashrif.",
            "duration": "Unlimited", "intensity": "Personal", "days": "Mon-Sat", "times": "13:00 - 17:00",
            "focus_ru": ["Свой темп", "Отработка навыков", "Инфраструктура"], "focus_en": ["Own Pace", "Skill Work", "Infrastructure"], "focus_uz": ["O'z sur'ati", "Mahorat oshirish", "Infrastruktura"],
            "long_desc_ru": "Доступ ко всему профессиональному оборудованию. Идеально для тех, кто идет по своей программе.",
            "long_desc_en": "Access to all professional equipment. Ideal for those following their own program.",
            "long_desc_uz": "Barcha professional uskunalardan foydalanish imkoniyati. O'z dasturi bo'yicha shug'ullanuvchilar uchun ideal."
        }
    ]

    for p in programs_data:
        Program.objects.get_or_create(**p)

    # 2. Schedule
    schedule_data = [
        {"time": "07:00 - 08:30", "mon_wed_fri": "CrossFit Group", "tue_thu_sat": "CrossFit Group", "order": 0},
        {"time": "08:30 - 10:00", "mon_wed_fri": "CrossFit Group", "tue_thu_sat": "CrossFit Group", "order": 1},
        {"time": "10:00 - 13:00", "mon_wed_fri": "VIP Sessions", "tue_thu_sat": "VIP Sessions", "order": 2},
        {"time": "13:00 - 17:00", "mon_wed_fri": "Open Gym", "tue_thu_sat": "Open Gym", "order": 3},
        {"time": "17:00 - 18:30", "mon_wed_fri": "CrossFit Group", "tue_thu_sat": "CrossFit Group", "order": 4},
        {"time": "18:30 - 20:00", "mon_wed_fri": "CrossFit Group", "tue_thu_sat": "CrossFit Group", "order": 5},
        {"time": "20:00 - 21:30", "mon_wed_fri": "CrossFit Group", "tue_thu_sat": "CrossFit Group", "order": 6},
    ]

    for s in schedule_data:
        ScheduleSlot.objects.get_or_create(**s)

    # 3. Coaches (Images will be null for now, or use full URLs if possible)
    coaches_data = [
        {"name": "Umida", "role_ru": "Основатель и шеф-тренер", "role_en": "Founder & Head Coach", "role_uz": "Asoschi va bosh murabbiy", "bio_ru": "Основатель и главный тренер Family_CF. Ведет групповые тренировки.", "bio_en": "Founder and head coach of Family_CF. Leads group workouts.", "bio_uz": "Family_CF asoschisi va bosh murabbiyi."},
        {"name": "Rustam", "role_ru": "Старший тренер", "role_en": "Senior Coach", "role_uz": "Katta murabbiy", "bio_ru": "Специалист по тяжелой атлетике и гимнастике.", "bio_en": "Specialist in weightlifting and gymnastics.", "bio_uz": "Og'ir atletika va gimnastika bo'yicha mutaxassis."},
        {"name": "Elena", "role_ru": "Тренер CrossFit / Endurance", "role_en": "CrossFit / Endurance Coach", "role_uz": "CrossFit / Endurance murabbiyi", "bio_ru": "Эксперт по выносливости и функциональному восстановлению.", "bio_en": "Expert in endurance and functional recovery.", "bio_uz": "Chidamlilik va funksional tiklanish bo'yicha ekspert."},
    ]

    for c in coaches_data:
        Coach.objects.get_or_create(**c)

    # 4. Pricing
    pricing_data = [
        {"name_ru": "ОБЫЧНЫЙ", "name_en": "MONTHLY", "name_uz": "OYLIK", "price": "700 000 SO'M", "duration_ru": "60 МИНУТ", "duration_en": "60 MINUTES", "duration_uz": "60 DAQIQA", "features_ru": ["Профессиональный коучинг", "Доступ к WOD", "Мероприятия клуба"], "features_en": ["Professional Coaching", "Access to WODs", "Community events"], "features_uz": ["Professional coaching", "WOD-ga kirish", "Klub tadbirlari"], "order": 0},
        {"name_ru": "ПРО", "name_en": "PRO", "name_uz": "PRO", "price": "1 000 000 SO'M", "duration_ru": "90 МИНУТ", "duration_en": "90 MINUTES", "duration_uz": "90 DAQIQA", "features_ru": ["Углубленная техника", "Тяжелые веса", "Подготовка к соревнованиям"], "features_en": ["Advanced technique", "Heavy lifting", "Competition prep"], "features_uz": ["Chuqurlashtirilgan texnika", "Og'ir vaznlar", "Musobaqa tayyorgarligi"], "is_popular": True, "order": 1},
        {"name_ru": "VIP", "name_en": "VIP", "name_uz": "VIP", "price": "1 200 000 SO'M", "duration_ru": "60 МИНУТ", "duration_en": "60 MINUTES", "duration_uz": "60 DAQIQA", "features_ru": ["Личный подход", "Приоритетное бронирование", "Гайд по питанию"], "features_en": ["Personal approach", "Priority booking", "Nutrition guide"], "features_uz": ["Shaxsiy yondashuv", "Ustuvor band qilish", "Ovqatlanish rejasi"], "order": 2},
        {"name_ru": "ДЕТСКИЙ", "name_en": "KIDS", "name_uz": "KIDS", "price": "500 000 SO'M", "duration_ru": "60 МИНУТ", "duration_en": "60 MINUTES", "duration_uz": "60 DAQIQA", "features_ru": ["Развитие моторики", "Игровой формат", "Безопасные нагрузки"], "features_en": ["Motor development", "Playful format", "Safe loads"], "features_uz": ["Motorika rivoji", "O'yin shaklidagi dars", "Xavfsiz mashqlar"], "order": 3},
        {"name_ru": "РАЗОВЫЙ", "name_en": "ONE-TIME", "name_uz": "BIR MARTALIK", "price": "100 000 SO'M", "duration_ru": "60 МИНУТ", "duration_en": "60 MINUTES", "duration_uz": "60 DAQIQA", "features_ru": ["Пробная тренировка", "Знакомство с залом", "Доступ ко всем снарядам"], "features_en": ["Trial workout", "Gym intro", "All equipment access"], "features_uz": ["Sinov mashg'uloti", "Zal bilan tanishuv", "Barcha uskunalar"], "order": 4},
        {"name_ru": "OPEN GYM", "name_en": "OPEN GYM", "name_uz": "OPEN GYM", "price": "400 000 SO'M", "duration_ru": "60 МИНУТ", "duration_en": "60 MINUTES", "duration_uz": "60 DAQIQA", "features_ru": ["Сам себе тренер", "Свобода оборудования", "В любое время"], "features_en": ["Self-training", "Equipment access", "Anytime access"], "features_uz": ["O'zing murabbiy", "Uskunalar uchun erkinlik", "Istalgan vaqtda"], "order": 5},
    ]

    for p in pricing_data:
        SubscriptionTier.objects.get_or_create(**p)

    print("Database populated successfully!")

if __name__ == '__main__':
    populate()
