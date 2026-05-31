export const translations = {
  ru: {
    nav: {
      home: "Главная",
      about: "О нас",
      programs: "Программы",
      schedule: "Расписание",
      coaches: "Тренеры",
      pricing: "Цены",
      contact: "Контакты",
      join: "Записаться"
    },
    hero: {
      title: "FAMILY",
      subtitle: "CF",
      tagline: "Создаем элитный фитнес через силу, технику и нерушимое сообщество. Ваш путь к пику формы начинается здесь.",
      joinBtn: "Стать частью семьи",
      viewPrograms: "Программы",
      features: ["Элитный коучинг", "Про-оборудование", "Сообщество прежде всего"]
    },
    about: {
      badge: "Наша история",
      title: "Больше чем просто",
      titleAccent: "Зал.",
      description: "Family_CF был основан на принципе, что сила строится вместе. Мы не просто предоставляем оборудование; мы создаем культуру постоянного совершенствования и взаимной поддержки.",
      years: "10+ лет превосходства",
      statAthletes: "Атлетов",
      statDays: "Дней в неделю",
      statWod: "WOD в месяц",
      galleryLabels: ["Тренировка", "Дисциплина", "Результат"],
      quote: "Кроссфит — это последовательное выполнение простых физических упражнений, таких как бег, прыжки, наклоны и подтягивания на турнике.",
      quoteAuthor: "Шавкат Мирзиёев",
      priorityText: "Данное направление получило статус приоритетного: по поручению Главы государства секции кроссфита открываются во всех школах, техникумах и махаллях страны для укрепления здоровья нации.",
      features: [
        { title: "WOD каждый день", desc: "Разнообразные тренировки высокой интенсивности." },
        { title: "Силовые программы", desc: "Развитие абсолютной силы и выносливости." },
        { title: "Командный дух", desc: "Поддержка и мотивация единомышленников." }
      ],
      philosophy: "Наша философия"
    },
    programs: {
      badge: "Программы тренировок",
      title: "Выберите свой",
      titleAccent: "Путь.",
      subtitle: "Хотите ли вы участвовать в соревнованиях или просто быть в лучшей форме, у нас есть программа для вас.",
      viewDetails: "Подробнее",
      closeDetails: "Закрыть",
      focusAreas: "Основные направления:",
      book: "Записаться",
      durationLabel: "Длительность",
      intensityLabel: "Интенсивность",
      directionsLabel: "Направлений",
      scheduleLabel: "Расписание",
      daysLabel: "Дни",
      timesLabel: "Время",
      levels: {
        beginner: "Новичок",
        intermediate: "Средний",
        advanced: "Продвинутый",
        group: "Групповая"
      },
      items: [
        {
          title: "Beginner",
          desc: "Для новичков, адаптация к нагрузкам и изучение техники.",
          duration: "60 Минут",
          intensity: "Низкая-Средняя",
          schedule: { days: "Пн, Ср, Пт", times: "07:00, 19:00" },
          focus: ["Техника", "Адаптация", "Базовая сила"],
          longDesc: "Идеальный старт для тех, кто только начинает свой путь в CrossFit. Мы уделяем максимум внимания правильной технике выполнения движений и постепенному привыканию организма к нагрузкам."
        },
        {
          title: "Intermediate",
          desc: "Средний уровень, повышение силы и выносливости.",
          duration: "60 Минут",
          intensity: "Средняя-Высокая",
          schedule: { days: "Пн, Вт, Ср, Чт, Пт", times: "07:00, 08:00, 19:00, 20:00" },
          focus: ["Сила", "Выносливость", "Сложные движения"],
          longDesc: "Для тех, кто уже освоил базу и готов двигаться дальше. Увеличиваем веса, добавляем более сложные гимнастические элементы и повышаем интенсивность тренировок."
        },
        {
          title: "Advanced",
          desc: "Высокий уровень интенсивности для опытных спортсменов.",
          duration: "60-90 Минут",
          intensity: "Очень Высокая",
          schedule: { days: "Пн, Вт, Ср, Чт, Пт", times: "07:00, 08:00, 20:00, 21:00" },
          focus: ["Производительность", "Соревновательный уровень", "Мастерство"],
          longDesc: "Тренировки для опытных атлетов. Максимальные веса, сложнейшая гимнастика и запредельная интенсивность. Готовимся к соревнованиям и бьем личные рекорды."
        },
        {
          title: "Group Training",
          desc: "Основной формат тренировок в команде с поддержкой.",
          duration: "60 Минут",
          intensity: "Вариативно",
          schedule: { days: "Пн-Пт", times: "07:00, 08:00, 19:00, 20:00, 21:00" },
          focus: ["Командный дух", "Мотивация", "Общая физическая подготовка"],
          longDesc: "Наш основной формат. Тренируйтесь плечом к плечу с друзьями. Командная работа подстегивает мотивацию и помогает выкладываться на все 100%."
        }
      ]
    },
    schedule: {
      badge: "Расписание",
      title: "Недельный",
      titleAccent: "График.",
      bookBtn: "Записаться",
      offDay: "Выходной день",
      offDayMsg: "Сегодня занятий нет. Время восстановиться!",
      days: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
      classNames: {
        group: "Групповая тренировка",
        free: "Свободная тренировка"
      },
      coach: "Тренер"
    },
    coaches: {
      badge: "Команда",
      title: "Элитные",
      titleAccent: "Наставники.",
      items: [
        {
          name: "Umida",
          role: "Основатель и главный тренер",
          bio: "Основатель и главный тренер Family_CF. Ведет групповые тренировки, развивает силу и выносливость участников, работает с новичками и продвинутыми спортсменами."
        },
        {
          name: "Рустам",
          role: "Старший тренер",
          bio: "Специалист по тяжелой атлетике и гимнастике. Более 8 лет опыта работы со спортсменами разного уровня подготовки."
        },
        {
          name: "Елена",
          role: "Тренер по кроссфиту / Эндьюранс",
          bio: "Эксперт по выносливости и функциональному восстановлению. Поможет вам достичь пика формы без перетренированности."
        }
      ]
    },
    pricing: {
      badge: "Абонементы",
      title: "Выберите свой",
      titleAccent: "Уровень.",
      month: "Месяц",
      popular: "Популярный",
      getStarted: "Начать",
      cta: "Выбрать план",
      planLabel: "Тариф",
      items: [
        { name: "Starter", price: "490к", period: "в месяц", features: ["3 занятия в неделю", "Доступ к WOD", "Мероприятия сообщества", "Базовая оценка"] },
        { name: "Pro Athlete", price: "890к", period: "в месяц", features: ["Безлимитный доступ", "Все программы включены", "Персональный коучинг (1/мес)", "Гайд по питанию", "Приоритетное бронирование"] },
        { name: "Elite Team", price: "1490к", period: "в месяц", features: ["Доступ для семьи (2 чел)", "Безлимитные сессии", "Персональный коучинг (2/мес)", "Полный пакет здоровья", "Скидки на мерч"] }
      ]
    },
    contact: {
      badge: "Связаться с нами",
      title: "Готовы",
      titleAccent: "Начать?",
      location: "Локация",
      address: "Сергели 5, улица Мехригиё, Сергелийский район",
      phone: "Телефон",
      follow: "Следите за нами",
      form: {
        name: "Полное имя",
        namePlaceholder: "Иван Иванов",
        email: "Email адрес",
        emailPlaceholder: "ivan@example.com",
        message: "Сообщение",
        messagePlaceholder: "Расскажите о ваших целях...",
        send: "Отправить сообщение"
      }
    },
    footer: {
      privacy: "Политика конфиденциальности",
      terms: "Условия использования",
      cookies: "Настройки куки",
      sitemap: "Карта сайта",
      tagline: "Элитный кроссфит-зал. Сила, техника и сообщество, которое ведёт к результату.",
      navTitle: "Навигация",
      contactsTitle: "Контакты",
      hoursTitle: "Часы работы",
      followUs: "Мы в соцсетях",
      weekdays: "Пн – Пт",
      saturday: "Суббота",
      sunday: "Воскресенье",
      closed: "Выходной",
      developer: "Разработчик",
      copy: "© 2026 Family_CF Elite CrossFit. Создано для сильных."
    },
    modal: {
      title: "Присоединяйтесь к семье",
      subtitle: "Начните свой путь к пику формы сегодня.",
      name: "Полное имя",
      phone: "Номер телефона",
      program: "Предпочтительная программа",
      submit: "Отправить заявку",
      note: "Мы свяжемся с вами в течение 24 часов, чтобы назначить первую тренировку."
    },
    success: {
      title: "Успешно!",
      message: "Ваша заявка принята. Мы свяжемся с вами в ближайшее время.",
      close: "Закрыть"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      programs: "Programs",
      schedule: "Schedule",
      coaches: "Coaches",
      pricing: "Pricing",
      contact: "Contact",
      join: "Join Now"
    },
    hero: {
      title: "FAMILY",
      subtitle: "CF",
      tagline: "Forging elite fitness through power, technique, and an unbreakable community. Your journey to peak performance starts here.",
      joinBtn: "Join the Family",
      viewPrograms: "View Programs",
      features: ["Elite Coaching", "Pro Equipment", "Community First"]
    },
    about: {
      badge: "Our Story",
      title: "More Than Just",
      titleAccent: "A Gym.",
      description: "Family_CF was founded on the principle that strength is built together. We don't just provide equipment; we provide a culture of relentless improvement and mutual support.",
      years: "10+ Years of Excellence",
      statAthletes: "Athletes",
      statDays: "Days a Week",
      statWod: "WODs per Month",
      galleryLabels: ["Training", "Discipline", "Result"],
      quote: "CrossFit is the consistent execution of simple physical exercises such as running, jumping, bending, and pull-ups on the bar.",
      quoteAuthor: "Shavkat Mirziyoyev",
      priorityText: "This direction has been given priority status: by the order of the Head of State, CrossFit sections are being opened in all schools, colleges, and neighborhoods of the country to strengthen the nation's health.",
      features: [
        { title: "Daily WOD", desc: "Varied high-intensity workouts every day." },
        { title: "Strength Programs", desc: "Building absolute strength and endurance." },
        { title: "Team Spirit", desc: "Support and motivation among like-minded people." }
      ],
      philosophy: "Our Philosophy"
    },
    programs: {
      badge: "Training Programs",
      title: "Choose Your",
      titleAccent: "Path.",
      subtitle: "Whether you're looking to compete or just get in the best shape of your life, we have a program for you.",
      viewDetails: "View Details",
      closeDetails: "Close",
      focusAreas: "Focus Areas:",
      book: "Book Now",
      durationLabel: "Duration",
      intensityLabel: "Intensity",
      directionsLabel: "Areas",
      scheduleLabel: "Schedule",
      daysLabel: "Days",
      timesLabel: "Time",
      levels: {
        beginner: "Beginner",
        intermediate: "Intermediate",
        advanced: "Advanced",
        group: "Group"
      },
      items: [
        {
          title: "Beginner",
          desc: "For beginners, adaptation to loads and learning technique.",
          duration: "60 Minutes",
          intensity: "Low-Medium",
          schedule: { days: "Mon, Wed, Fri", times: "07:00, 19:00" },
          focus: ["Technique", "Adaptation", "Base Strength"],
          longDesc: "The perfect start for those just beginning their CrossFit journey. We pay maximum attention to correct movement technique and gradual adaptation of the body to loads."
        },
        {
          title: "Intermediate",
          desc: "Intermediate level, increasing strength and endurance.",
          duration: "60 Minutes",
          intensity: "Medium-High",
          schedule: { days: "Mon-Fri", times: "07:00, 08:00, 19:00, 20:00" },
          focus: ["Strength", "Endurance", "Complex Movements"],
          longDesc: "For those who have already mastered the basics and are ready to move on. We increase weights, add more complex gymnastic elements, and increase training intensity."
        },
        {
          title: "Advanced",
          desc: "High intensity level for experienced athletes.",
          duration: "60-90 Minutes",
          intensity: "Very High",
          schedule: { days: "Mon-Fri", times: "07:00, 08:00, 20:00, 21:00" },
          focus: ["Performance", "Competitive Level", "Mastery"],
          longDesc: "Training for experienced athletes. Maximum weights, complex gymnastics, and extreme intensity. Preparing for competitions and breaking personal records."
        },
        {
          title: "Group Training",
          desc: "Main training format in a team with support.",
          duration: "60 Minutes",
          intensity: "Variable",
          schedule: { days: "Mon-Fri", times: "07:00, 08:00, 19:00, 20:00, 21:00" },
          focus: ["Team Spirit", "Motivation", "General Physical Prep"],
          longDesc: "Our main format. Train side-by-side with friends. Teamwork boosts motivation and helps you give 100%."
        }
      ]
    },
    schedule: {
      badge: "Timetable",
      title: "Weekly",
      titleAccent: "Schedule.",
      bookBtn: "Book Spot",
      offDay: "Day Off",
      offDayMsg: "No classes today. Time to recover!",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      classNames: {
        group: "Group Training",
        free: "Free Training"
      },
      coach: "Coach"
    },
    coaches: {
      badge: "The Team",
      title: "Elite",
      titleAccent: "Mentors.",
      items: [
        {
          name: "Umida",
          role: "Founder & Head Coach",
          bio: "Founder and head coach of Family_CF. Leads group workouts, develops strength and endurance of participants, works with beginners and advanced athletes."
        },
        {
          name: "Rustam",
          role: "Senior Coach",
          bio: "Specialist in weightlifting and gymnastics. Over 8 years of experience working with athletes of all skill levels."
        },
        {
          name: "Elena",
          role: "CrossFit / Endurance Coach",
          bio: "Expert in endurance and functional recovery. Helps you reach your peak performance without overtraining."
        }
      ]
    },
    pricing: {
      badge: "Membership",
      title: "Choose Your",
      titleAccent: "Tier.",
      month: "Month",
      popular: "Most Popular",
      getStarted: "Get Started",
      cta: "Select Plan",
      planLabel: "Plan",
      items: [
        { name: "Starter", price: "490k", period: "per month", features: ["3 Sessions / Week", "Access to WODs", "Community Events", "Basic Assessment"] },
        { name: "Pro Athlete", price: "890k", period: "per month", features: ["Unlimited Access", "All Programs Included", "Personal Coaching (1/mo)", "Nutrition Guide", "Priority Booking"] },
        { name: "Elite Team", price: "1490k", period: "per month", features: ["Family Access (2 People)", "Unlimited Sessions", "Personal Coaching (2/mo)", "Full Health Suite", "Merch Discounts"] }
      ]
    },
    contact: {
      badge: "Contact Us",
      title: "Ready to",
      titleAccent: "Begin?",
      location: "Location",
      address: "Sergeli 5, Mehrigiyo street, Sergeli District",
      phone: "Phone",
      follow: "Follow the Journey",
      form: {
        name: "Full Name",
        namePlaceholder: "John Doe",
        email: "Email Address",
        emailPlaceholder: "john@example.com",
        message: "Message",
        messagePlaceholder: "Tell us about your goals...",
        send: "Send Message"
      }
    },
    footer: {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cookies: "Cookie Settings",
      sitemap: "Sitemap",
      tagline: "Elite CrossFit box. Strength, technique and a community that drives results.",
      navTitle: "Navigation",
      contactsTitle: "Contacts",
      hoursTitle: "Working Hours",
      followUs: "Follow Us",
      weekdays: "Mon – Fri",
      saturday: "Saturday",
      sunday: "Sunday",
      closed: "Closed",
      developer: "Developer",
      copy: "© 2026 Family_CF Elite CrossFit. Built for the strong."
    },
    modal: {
      title: "Join the Family",
      subtitle: "Start your journey to peak performance today.",
      name: "Full Name",
      phone: "Phone Number",
      program: "Preferred Program",
      submit: "Submit Application",
      note: "We'll contact you within 24 hours to schedule your first session."
    },
    success: {
      title: "Success!",
      message: "Your application has been received. We will contact you shortly.",
      close: "Close"
    }
  },
  uz: {
    nav: {
      home: "Asosiy",
      about: "Biz haqimizda",
      programs: "Dasturlar",
      schedule: "Jadval",
      coaches: "Murabbiylar",
      pricing: "Narxlar",
      contact: "Kontaktlar",
      join: "Ro'yxatdan o'tish"
    },
    hero: {
      title: "FAMILY",
      subtitle: "CF",
      tagline: "Kuch, texnika va mustahkam hamjamiyat orqali elita fitnesini yaratamiz. Cho'qqiga chiqish yo'lingiz shu yerdan boshlanadi.",
      joinBtn: "Oila a'zosi bo'ling",
      viewPrograms: "Dasturlar",
      features: ["Elita murabbiylik", "Professional uskunalar", "Hamjamiyat birinchi o'rinda"]
    },
    about: {
      badge: "Bizning tariximiz",
      title: "Shunchaki zal",
      titleAccent: "Emas.",
      description: "Family_CF kuch birgalikda quriladi degan tamoyil asosida tashkil etilgan. Biz shunchaki uskunalar bermaymiz; biz doimiy rivojlanish va o'zaro qo'llab-quvvatlash madaniyatini yaratamiz.",
      years: "10+ yillik tajriba",
      statAthletes: "Atletlar",
      statDays: "Haftada kun",
      statWod: "Oyiga WOD",
      galleryLabels: ["Mashg'ulot", "Intizom", "Natija"],
      quote: "CrossFit — bu yugurish, sakrash, egilish va turnikda tortilish kabi oddiy jismoniy mashqlarni izchil bajarish.",
      quoteAuthor: "Shavkat Mirziyoyev",
      priorityText: "Ushbu yo'nalish ustuvor maqomga ega bo'ldi: Davlat rahbarining topshirig'iga ko'ra, mamlakatdagi barcha maktablar, kollejlar va mahallalarda millat salomatligini mustahkamlash uchun crossFit seksiyalari ochilmoqda.",
      features: [
        { title: "Kun mashg'uloti", desc: "Har kuni o'zgaruvchan yuqori intensivlikdagi mashg'ulotlar." },
        { title: "Kuch dasturlari", desc: "Mutloq kuch va chidamlilikni rivojlantirish." },
        { title: "Jamoaviy ruh", desc: "Hamfikrlar orasida qo'llab-quvvatlash va motivatsiya." }
      ],
      philosophy: "Bizning falsafamiz"
    },
    programs: {
      badge: "Mashg'ulot dasturlari",
      title: "O'z yo'lingizni",
      titleAccent: "Tanlang.",
      subtitle: "Musobaqalarda qatnashishni xohlaysizmi yoki shunchaki eng yaxshi formada bo'lishni, bizda siz uchun dastur bor.",
      viewDetails: "Batafsil",
      closeDetails: "Yopish",
      focusAreas: "Asosiy yo'nalishlar:",
      book: "Yozilish",
      durationLabel: "Davomiyligi",
      intensityLabel: "Intensivlik",
      directionsLabel: "Yo'nalishlar",
      scheduleLabel: "Jadval",
      daysLabel: "Kunlar",
      timesLabel: "Vaqt",
      levels: {
        beginner: "Boshlovchi",
        intermediate: "O'rta",
        advanced: "Yuqori",
        group: "Guruh"
      },
      items: [
        {
          title: "Beginner",
          desc: "Boshlovchilar uchun, yuklamalarga moslashish va texnikani o'rganish.",
          duration: "60 Daqiqa",
          intensity: "Past-O'rta",
          schedule: { days: "Du, Ch, Ju", times: "07:00, 19:00" },
          focus: ["Texnika", "Moslashish", "Baza kuchi"],
          longDesc: "CrossFit yo'lini endi boshlayotganlar uchun ideal start. Biz harakatlar texnikasiga va organizmni yuklamalarga asta-sekin o'rgatishga maksimal e'tibor qaratamiz."
        },
        {
          title: "Intermediate",
          desc: "O'rta daraja, kuch va chidamlilikni oshirish.",
          duration: "60 Daqiqa",
          intensity: "O'rta-Yuqori",
          schedule: { days: "Du-Ju", times: "07:00, 08:00, 19:00, 20:00" },
          focus: ["Kuch", "Chidamlilik", "Murakkab harakatlar"],
          longDesc: "Bazani o'zlashtirgan va yanada ilgarilashga tayyor bo'lganlar uchun. Og'irliklarni oshiramiz, murakkab gimnastika elementlarini qo'shamiz va intensivlikni ko'taramiz."
        },
        {
          title: "Advanced",
          desc: "Tajribali sportchilar uchun yuqori intensivlik darajasi.",
          duration: "60-90 Daqiqa",
          intensity: "Juda Yuqori",
          schedule: { days: "Du-Ju", times: "07:00, 08:00, 20:00, 21:00" },
          focus: ["Samaradorlik", "Musobaqa darajasi", "Mahorat"],
          longDesc: "Tajribali atletlar uchun mashg'ulotlar. Maksimal og'irliklar, murakkab gimnastika va yuqori intensivlik. Musobaqalarga tayyorlanamiz va shaxsiy rekordlarni yangilaymiz."
        },
        {
          title: "Group Training",
          desc: "Jamoada qo'llab-quvvatlash bilan asosiy mashg'ulot formati.",
          duration: "60 Daqiqa",
          intensity: "O'zgaruvchan",
          schedule: { days: "Du-Ju", times: "07:00, 08:00, 19:00, 20:00, 21:00" },
          focus: ["Jamoaviy ruh", "Motivatsiya", "Umumiy jismoniy tayyorgarlik"],
          longDesc: "Bizning asosiy formatimiz. Do'stlaringiz bilan yelkama-yelka mashq qiling. Jamoaviy ish motivatsiyani oshiradi va 100% kuch bilan ishlashga yordam beradi."
        }
      ]
    },
    schedule: {
      badge: "Jadval",
      title: "Haftalik",
      titleAccent: "Reja.",
      bookBtn: "Yozilish",
      offDay: "Dam olish kuni",
      offDayMsg: "Bugun mashg'ulotlar yo'q. Tiklanish vaqti!",
      days: ["Du", "Se", "Ch", "Pa", "Ju", "Sha"],
      classNames: {
        group: "Guruh mashg'uloti",
        free: "Erkin mashg'ulot"
      },
      coach: "Murabbiy"
    },
    coaches: {
      badge: "Jamoa",
      title: "Elita",
      titleAccent: "Ustozlar.",
      items: [
        {
          name: "Umida",
          role: "Asoschi va bosh murabbiy",
          bio: "Family_CF asoschisi va bosh murabbiyi. Guruh mashg'ulotlarini olib boradi, ishtirokchilarning kuchi va chidamliligini rivojlantiradi."
        },
        {
          name: "Rustam",
          role: "Katta murabbiy",
          bio: "Og'ir atletika va gimnastika bo'yicha mutaxassis. Turli darajadagi sportchilar bilan ishlashda 8 yildan ortiq tajribaga ega."
        },
        {
          name: "Elena",
          role: "CrossFit / Endurance murabbiyi",
          bio: "Chidamlilik va funksional tiklanish bo'yicha ekspert. Haddan tashqari zo'riqishsiz eng yuqori natijalarga erishishga yordam beradi."
        }
      ]
    },
    pricing: {
      badge: "Abonementlar",
      title: "O'z darajangizni",
      titleAccent: "Tanlang.",
      month: "Oy",
      popular: "Ommabop",
      getStarted: "Boshlash",
      cta: "Rejani tanlash",
      planLabel: "Tarif",
      items: [
        { name: "Starter", price: "490k", period: "oyiga", features: ["Haftada 3 ta mashg'ulot", "WOD-ga kirish", "Hamjamiyat tadbirlari", "Baza baholash"] },
        { name: "Pro Athlete", price: "890k", period: "oyiga", features: ["Cheksiz kirish", "Barcha dasturlar kiritilgan", "Shaxsiy murabbiylik (1/oy)", "Ovqatlanish bo'yicha qo'llanma", "Ustuvor band qilish"] },
        { name: "Elite Team", price: "1490k", period: "oyiga", features: ["Oila uchun (2 kishi)", "Cheksiz seanslar", "Shaxsiy murabbiylik (2/oy)", "To'liq salomatlik paketi", "Merch chegirmalari"] }
      ]
    },
    contact: {
      badge: "Biz bilan bog'laning",
      title: "Boshlashga",
      titleAccent: "Tayyormisiz?",
      location: "Manzil",
      address: "Sergeli 5, Mehrigiyo ko'chasi, Sergeli tumani",
      phone: "Telefon",
      follow: "Bizni kuzatib boring",
      form: {
        name: "To'liq ism",
        namePlaceholder: "Ali Valiyev",
        email: "Email manzili",
        emailPlaceholder: "ali@example.com",
        message: "Xabar",
        messagePlaceholder: "Maqsadlaringiz haqida gapirib bering...",
        send: "Xabarni yuborish"
      }
    },
    footer: {
      privacy: "Maxfiylik siyosati",
      terms: "Foydalanish shartlari",
      cookies: "Kuki sozlamalari",
      sitemap: "Sayt xaritasi",
      tagline: "Elita CrossFit zali. Kuch, texnika va natijaga yetaklovchi hamjamiyat.",
      navTitle: "Navigatsiya",
      contactsTitle: "Kontaktlar",
      hoursTitle: "Ish vaqti",
      followUs: "Ijtimoiy tarmoqlarda",
      weekdays: "Du – Ju",
      saturday: "Shanba",
      sunday: "Yakshanba",
      closed: "Dam olish",
      developer: "Dasturchi",
      copy: "© 2026 Family_CF Elite CrossFit. Kuchlilar uchun qurilgan."
    },
    modal: {
      title: "Oilaga qo'shiling",
      subtitle: "Bugun cho'qqiga chiqish yo'lingizni boshlang.",
      name: "To'liq ism",
      phone: "Telefon raqami",
      program: "Ma'qul ko'rilgan dastur",
      submit: "Ariza yuborish",
      note: "Birinchi mashg'ulotni belgilash uchun 24 soat ichida siz bilan bog'lanamiz."
    },
    success: {
      title: "Muvaffaqiyatli!",
      message: "Sizning arizangiz qabul qilindi. Tez orada siz bilan bog'lanamiz.",
      close: "Yopish"
    }
  }
};
