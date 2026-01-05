// ===== КОНФИГУРАЦИЯ =====
const CONFIG = {
    soundEnabled: true,
    currentQuestion: 0,
    userScores: { logic: 0, empathy: 0, creative: 0, action: 0 },
    totalQuestions: 40
};

// ===== ПРОФЕССИИ (без AR/VR) =====
const PROFESSIONS = [
    {
        id: 1,
        title: "AI/ML Инженер",
        description: "Создание и обучение искусственного интеллекта для решения сложных задач",
        salary: "$5,000 - $12,000",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-robot",
        personality: "Архитектор Логики",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "AI/ML инженеры разрабатывают и внедряют алгоритмы машинного обучения для решения реальных бизнес-задач. Они работают с большими данными, создают нейронные сети и обучают модели для прогнозирования, классификации и автоматизации процессов.",
        skills: ["Python", "TensorFlow", "PyTorch", "Data Science", "Deep Learning"],
        demand: "Высокий спрос в Китае, Сингапуре, Южной Корее",
        youtubeLinks: [
            { title: "Введение в Machine Learning", url: "https://youtube.com/watch?v=aircAruvnKk" }
        ]
    },
    {
        id: 2,
        title: "Биоинформатик",
        description: "Анализ генетических данных для создания персонализированной медицины",
        salary: "$4,500 - $9,000",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-dna",
        personality: "Архитектор Логики",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "Биоинформатики анализируют геномные данные, разрабатывают алгоритмы для изучения белковых структур и создают инструменты для персонализированной медицины.",
        skills: ["Python", "R", "Bioinformatics", "Genomics", "Statistics"],
        demand: "Растет спрос в Японии, Сингапуре, Тайване",
        youtubeLinks: [
            { title: "Основы биоинформатики", url: "https://youtube.com/watch?v=W-Ov1pL3Rqo" }
        ]
    },
    {
        id: 3,
        title: "Киберпсихолог",
        description: "Изучение влияния технологий на психику и помощь в цифровой адаптации",
        salary: "$3,500 - $7,500",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-brain",
        personality: "Хранитель Смыслов",
        image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "Киберпсихологи изучают взаимодействие человека с технологиями, помогают справляться с цифровой зависимостью и оптимизировать цифровое благополучие.",
        skills: ["Психология", "Digital Ethics", "Research", "Counseling"],
        demand: "Новая профессия с растущим спросом",
        youtubeLinks: [
            { title: "Цифровая зависимость", url: "https://youtube.com/watch?v=m4Jyvj6lZMI" }
        ]
    },
    {
        id: 4,
        title: "Виртуальный архитектор",
        description: "Проектирование зданий и пространств в метавселенных",
        salary: "$4,000 - $8,500",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-cube",
        personality: "Визионер-Творец",
        image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "Виртуальные архитекторы создают цифровые миры для метавселенных, проектируют VR/AR пространства и разрабатывают иммерсивные среды.",
        skills: ["Blender", "Unity", "3D Modeling", "VR Development"],
        demand: "Высокий спрос в Китае, Южной Корее",
        youtubeLinks: [
            { title: "Создание VR миров", url: "https://youtube.com/watch?v=ExukMkPCoJ4" }
        ]
    },
    {
        id: 5,
        title: "Менеджер устойчивого развития",
        description: "Внедрение экологичных решений в бизнес-процессы компаний",
        salary: "$4,200 - $9,000",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-leaf",
        personality: "Лидер Нового Мира",
        image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "Специалисты по устойчивому развитию внедряют ESG-стандарты, разрабатывают стратегии снижения углеродного следа и создают экологичные бизнес-модели.",
        skills: ["ESG", "Project Management", "Sustainability", "Business Strategy"],
        demand: "Растет спрос во всех развитых странах Азии",
        youtubeLinks: [
            { title: "ESG для бизнеса", url: "https://youtube.com/watch?v=5h7YmJ-5DnI" }
        ]
    },
    {
        id: 6,
        title: "Дизайнер интерфейсов мозг-компьютер",
        description: "Создание нейроинтерфейсов для управления устройствами силой мысли",
        salary: "$5,500 - $11,000",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-project-diagram",
        personality: "Визионер-Творец",
        image: "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "Специалисты создают интерфейсы, которые позволяют управлять устройствами с помощью мозговых волн, разрабатывая технологии будущего.",
        skills: ["Neurotech", "UI/UX", "Signal Processing", "Hardware"],
        demand: "Пионерское направление в Китае и Японии",
        youtubeLinks: [
            { title: "Нейроинтерфейсы будущего", url: "https://youtube.com/watch?v=r-s8QugGmCk" }
        ]
    },
    {
        id: 7,
        title: "Специалист по кибербезопасности",
        description: "Защита данных и систем от цифровых угроз и атак",
        salary: "$4,800 - $10,000",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-shield-alt",
        personality: "Архитектор Логики",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "Эксперты по кибербезопасности защищают информационные системы от хакерских атак, разрабатывают системы защиты и проводят аудит безопасности.",
        skills: ["Ethical Hacking", "Network Security", "Cryptography", "Incident Response"],
        demand: "Критически важная профессия во всех странах",
        youtubeLinks: [
            { title: "Основы кибербезопасности", url: "https://youtube.com/watch?v=inWWhr5tnEA" }
        ]
    },
    {
        id: 8,
        title: "Тканевый инженер",
        description: "Создание искусственных органов и биоматериалов для трансплантологии",
        salary: "$4,300 - $8,800",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-medkit",
        personality: "Хранитель Смыслов",
        image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "Тканевые инженеры создают искусственные органы и биоматериалы с помощью 3D-биопринтинга и клеточных технологий.",
        skills: ["Biomaterials", "3D Bioprinting", "Cell Biology", "Tissue Engineering"],
        demand: "Высокий спрос в медицинских центрах Азии",
        youtubeLinks: [
            { title: "3D биопринтинг органов", url: "https://youtube.com/watch?v=80DhBLEhdzk" }
        ]
    },
    {
        id: 9,
        title: "Квантовый программист",
        description: "Разработка алгоритмов для квантовых компьютеров",
        salary: "$6,000 - $15,000",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-atom",
        personality: "Архитектор Логики",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "Квантовые программисты создают алгоритмы для квантовых компьютеров, решая задачи, недоступные классическим компьютерам.",
        skills: ["Quantum Computing", "Q#", "Python", "Linear Algebra"],
        demand: "Экспоненциальный рост спроса",
        youtubeLinks: [
            { title: "Квантовые вычисления", url: "https://youtube.com/watch?v=JhHMJCUmq28" }
        ]
    },
    {
        id: 10,
        title: "Нейромаркетолог",
        description: "Использование нейронаук для исследования поведения потребителей",
        salary: "$4,000 - $8,000",
        period: "в месяц",
        region: "Средняя зарплата в Азии",
        icon: "fas fa-chart-line",
        personality: "Хранитель Смыслов",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        fullDescription: "Нейромаркетологи используют технологии сканирования мозга и анализа биометрических данных для изучения реакций потребителей на продукты и рекламу.",
        skills: ["Marketing", "Neuroscience", "Data Analysis", "Consumer Psychology"],
        demand: "Растущий спрос в рекламных агентствах",
        youtubeLinks: [
            { title: "Основы нейромаркетинга", url: "https://youtube.com/watch?v=1v5fX2j0e1E" }
        ]
    }
];

// ===== 40 ВОПРОСОВ ТЕСТА =====
const TEST_QUESTIONS = [
    {
        id: 1,
        text: "Когда вы сталкиваетесь с новой сложной проблемой, ваша первая реакция?",
        answers: [
            { text: "Анализирую данные и ищу логические решения", type: "logic" },
            { text: "Думаю о том, как это повлияет на людей", type: "empathy" },
            { text: "Ищу нестандартный, творческий подход", type: "creative" },
            { text: "Составляю план действий и начинаю работать", type: "action" }
        ]
    },
    {
        id: 2,
        text: "Какую книгу вы бы предпочли прочитать?",
        answers: [
            { text: "Научное исследование или техническое руководство", type: "logic" },
            { text: "Психологический роман о человеческих отношениях", type: "empathy" },
            { text: "Фантастический роман о новых мирах", type: "creative" },
            { text: "Биографию успешного предпринимателя", type: "action" }
        ]
    },
    {
        id: 3,
        text: "Что для вас важнее в работе?",
        answers: [
            { text: "Решение сложных интеллектуальных задач", type: "logic" },
            { text: "Помощь людям и позитивное влияние", type: "empathy" },
            { text: "Свобода творчества и самовыражения", type: "creative" },
            { text: "Конкретные результаты и достижения", type: "action" }
        ]
    },
    {
        id: 4,
        text: "Как вы принимаете важные решения?",
        answers: [
            { text: "На основе данных, фактов и анализа", type: "logic" },
            { text: "Прислушиваюсь к чувствам и интуиции", type: "empathy" },
            { text: "Ищу оригинальное, уникальное решение", type: "creative" },
            { text: "Быстро, ориентируясь на практический результат", type: "action" }
        ]
    },
    {
        id: 5,
        text: "Какую рабочую среду вы предпочитаете?",
        answers: [
            { text: "Тихую, организованную, с четкими процессами", type: "logic" },
            { text: "Дружескую, поддерживающую, с теплой атмосферой", type: "empathy" },
            { text: "Свободную, вдохновляющую, без жестких рамок", type: "creative" },
            { text: "Динамичную, конкурентную, ориентированную на результат", type: "action" }
        ]
    },
    {
        id: 6,
        text: "Как вы справляетесь со стрессом?",
        answers: [
            { text: "Составляю план и систематизирую задачи", type: "logic" },
            { text: "Общаюсь с близкими, ищу поддержки", type: "empathy" },
            { text: "Занимаюсь творчеством или медитацией", type: "creative" },
            { text: "Активно действую, решаю проблемы", type: "action" }
        ]
    },
    {
        id: 7,
        text: "Что для вас означает успех в карьере?",
        answers: [
            { text: "Признание экспертного сообщества", type: "logic" },
            { text: "Возможность помогать и вдохновлять других", type: "empathy" },
            { text: "Реализация творческого потенциала", type: "creative" },
            { text: "Достижение амбициозных целей", type: "action" }
        ]
    },
    {
        id: 8,
        text: "Как вы строите отношения в коллективе?",
        answers: [
            { text: "На основе профессионального уважения", type: "logic" },
            { text: "Стараюсь понять и поддержать каждого", type: "empathy" },
            { text: "Ищу единомышленников для совместного творчества", type: "creative" },
            { text: "Формирую эффективные команды для достижения целей", type: "action" }
        ]
    },
    {
        id: 9,
        text: "Что для вас важнее в лидерстве?",
        answers: [
            { text: "Компетентность и стратегическое мышление", type: "logic" },
            { text: "Эмпатия и поддержка команды", type: "empathy" },
            { text: "Видение и вдохновение", type: "creative" },
            { text: "Результаты и эффективность", type: "action" }
        ]
    },
    {
        id: 10,
        text: "Как вы видите свое развитие через 10 лет?",
        answers: [
            { text: "Как глубокого эксперта в своей области", type: "logic" },
            { text: "Как человека, помогающего другим расти", type: "empathy" },
            { text: "Как реализовавшегося творца", type: "creative" },
            { text: "Как успешного лидера или предпринимателя", type: "action" }
        ]
    },
    {
        id: 11,
        text: "Какой тип задач вам интереснее всего?",
        answers: [
            { text: "Аналитические, требующие логического мышления", type: "logic" },
            { text: "Социальные, связанные с помощью людям", type: "empathy" },
            { text: "Творческие, требующие воображения", type: "creative" },
            { text: "Практические, ведущие к конкретным результатам", type: "action" }
        ]
    },
    {
        id: 12,
        text: "Как вы учитесь новому?",
        answers: [
            { text: "Систематически, изучая теорию и практику", type: "logic" },
            { text: "Через общение с людьми и обмен опытом", type: "empathy" },
            { text: "Экспериментирую и пробую разные подходы", type: "creative" },
            { text: "Немедленно применяя знания на практике", type: "action" }
        ]
    },
    {
        id: 13,
        text: "Что для вас важнее в проекте?",
        answers: [
            { text: "Техническое совершенство и надежность", type: "logic" },
            { text: "Польза для людей и общества", type: "empathy" },
            { text: "Оригинальность и эстетика", type: "creative" },
            { text: "Эффективность и сроки реализации", type: "action" }
        ]
    },
    {
        id: 14,
        text: "Как вы относитесь к риску?",
        answers: [
            { text: "Рассчитываю вероятность и возможные последствия", type: "logic" },
            { text: "Думаю о том, как это повлияет на окружающих", type: "empathy" },
            { text: "Вижу в нем возможность для творчества", type: "creative" },
            { text: "Принимаю как необходимость для достижения целей", type: "action" }
        ]
    },
    {
        id: 15,
        text: "Что для вас важнее в общении?",
        answers: [
            { text: "Точность и ясность информации", type: "logic" },
            { text: "Эмоциональная связь и понимание", type: "empathy" },
            { text: "Вдохновение и новые идеи", type: "creative" },
            { text: "Конкретные договоренности и действия", type: "action" }
        ]
    },
    {
        id: 16,
        text: "Как вы планируете свое время?",
        answers: [
            { text: "Составляю подробные планы и графики", type: "logic" },
            { text: "Оставляю время для общения и помощи другим", type: "empathy" },
            { text: "Оставляю пространство для спонтанности", type: "creative" },
            { text: "Фокусируюсь на приоритетных задачах", type: "action" }
        ]
    },
    {
        id: 17,
        text: "Как вы реагируете на критику?",
        answers: [
            { text: "Анализирую ее рациональность и полезность", type: "logic" },
            { text: "Думаю о чувствах и намерениях критикующего", type: "empathy" },
            { text: "Ищу в ней возможность для роста и изменений", type: "creative" },
            { text: "Сосредотачиваюсь на исправлении ошибок", type: "action" }
        ]
    },
    {
        id: 18,
        text: "Что для вас важнее в технологиях?",
        answers: [
            { text: "Эффективность и функциональность", type: "logic" },
            { text: "Доступность и простота использования", type: "empathy" },
            { text: "Инновационность и дизайн", type: "creative" },
            { text: "Практическая польза и результат", type: "action" }
        ]
    },
    {
        id: 19,
        text: "Как вы относитесь к правилам и процедурам?",
        answers: [
            { text: "Ценю их за создание порядка и предсказуемости", type: "logic" },
            { text: "Считаю важными, если они помогают людям", type: "empathy" },
            { text: "Часто ищу способы их творческого применения", type: "creative" },
            { text: "Принимаю как необходимость для достижения цели", type: "action" }
        ]
    },
    {
        id: 20,
        text: "Что для вас важнее в команде?",
        answers: [
            { text: "Профессионализм и компетентность", type: "logic" },
            { text: "Доверие и взаимопонимание", type: "empathy" },
            { text: "Разнообразие идей и подходов", type: "creative" },
            { text: "Слаженность и результативность", type: "action" }
        ]
    },
    {
        id: 21,
        text: "Как вы предпочитаете работать?",
        answers: [
            { text: "Самостоятельно, глубоко погружаясь в тему", type: "logic" },
            { text: "В сотрудничестве, помогая и получая помощь", type: "empathy" },
            { text: "Свободно, следуя вдохновению", type: "creative" },
            { text: "Интенсивно, достигая максимальной продуктивности", type: "action" }
        ]
    },
    {
        id: 22,
        text: "Что для вас важнее в обучении?",
        answers: [
            { text: "Глубокое понимание предмета", type: "logic" },
            { text: "Личностный рост и развитие", type: "empathy" },
            { text: "Расширение кругозора и новые перспективы", type: "creative" },
            { text: "Приобретение практических навыков", type: "action" }
        ]
    },
    {
        id: 23,
        text: "Как вы относитесь к изменениям?",
        answers: [
            { text: "Анализирую их необходимость и последствия", type: "logic" },
            { text: "Думаю о том, как они повлияют на людей", type: "empathy" },
            { text: "Вижу в них возможности для нового", type: "creative" },
            { text: "Адаптируюсь и действую в новых условиях", type: "action" }
        ]
    },
    {
        id: 24,
        text: "Что для вас важнее в достижении цели?",
        answers: [
            { text: "Правильная стратегия и методика", type: "logic" },
            { text: "Поддержка и вдохновение", type: "empathy" },
            { text: "Оригинальность подхода", type: "creative" },
            { text: "Настойчивость и решительность", type: "action" }
        ]
    },
    {
        id: 25,
        text: "Как вы справляетесь с неудачами?",
        answers: [
            { text: "Анализирую ошибки и делаю выводы", type: "logic" },
            { text: "Ищу поддержку и делюсь переживаниями", type: "empathy" },
            { text: "Вижу в них источник нового опыта", type: "creative" },
            { text: "Быстро восстанавливаюсь и продолжаю действовать", type: "action" }
        ]
    },
    {
        id: 26,
        text: "Что для вас важнее в информации?",
        answers: [
            { text: "Точность и достоверность", type: "logic" },
            { text: "Актуальность и полезность для людей", type: "empathy" },
            { text: "Новизна и необычность", type: "creative" },
            { text: "Практическая применимость", type: "action" }
        ]
    },
    {
        id: 27,
        text: "Как вы принимаете решения в неопределенной ситуации?",
        answers: [
            { text: "Собираю максимум информации", type: "logic" },
            { text: "Прислушиваюсь к внутреннему голосу", type: "empathy" },
            { text: "Экспериментирую и пробую разные варианты", type: "creative" },
            { text: "Действую на основе интуиции и опыта", type: "action" }
        ]
    },
    {
        id: 28,
        text: "Что для вас важнее в личностном росте?",
        answers: [
            { text: "Развитие интеллектуальных способностей", type: "logic" },
            { text: "Развитие эмоционального интеллекта", type: "empathy" },
            { text: "Развитие творческого потенциала", type: "creative" },
            { text: "Развитие лидерских качеств", type: "action" }
        ]
    },
    {
        id: 29,
        text: "Как вы относитесь к соревнованию?",
        answers: [
            { text: "Вижу в нем возможность проверить свои знания", type: "logic" },
            { text: "Предпочитаю сотрудничество конкуренции", type: "empathy" },
            { text: "Стимулирует к нестандартным решениям", type: "creative" },
            { text: "Мотивирует к достижению лучших результатов", type: "action" }
        ]
    },
    {
        id: 30,
        text: "Что для вас важнее в работе с людьми?",
        answers: [
            { text: "Профессиональная компетентность", type: "logic" },
            { text: "Эмпатия и понимание", type: "empathy" },
            { text: "Креативность и нестандартное мышление", type: "creative" },
            { text: "Надежность и ответственность", type: "action" }
        ]
    },
    {
        id: 31,
        text: "Как вы относитесь к деталям?",
        answers: [
            { text: "Внимателен к ним, они важны для точности", type: "logic" },
            { text: "Замечаю их, если они важны для людей", type: "empathy" },
            { text: "Иногда пропускаю, если они мешают общей картине", type: "creative" },
            { text: "Фокусируюсь на ключевых, важных для результата", type: "action" }
        ]
    },
    {
        id: 32,
        text: "Что для вас важнее в коммуникации?",
        answers: [
            { text: "Ясность и структурированность", type: "logic" },
            { text: "Эмоциональный контакт", type: "empathy" },
            { text: "Вдохновение и новые идеи", type: "creative" },
            { text: "Конкретные договоренности", type: "action" }
        ]
    },
    {
        id: 33,
        text: "Как вы относитесь к многозадачности?",
        answers: [
            { text: "Предпочитаю фокусироваться на одной задаче", type: "logic" },
            { text: "Легко переключаюсь между задачами, связанными с людьми", type: "empathy" },
            { text: "Наслаждаюсь разнообразием, если оно вдохновляет", type: "creative" },
            { text: "Эффективно управляю несколькими задачами", type: "action" }
        ]
    },
    {
        id: 34,
        text: "Что для вас важнее в самоорганизации?",
        answers: [
            { text: "Системность и дисциплина", type: "logic" },
            { text: "Гибкость и адаптивность", type: "empathy" },
            { text: "Свобода и спонтанность", type: "creative" },
            { text: "Эффективность и продуктивность", type: "action" }
        ]
    },
    {
        id: 35,
        text: "Как вы относитесь к новым технологиям?",
        answers: [
            { text: "Изучаю их технические возможности", type: "logic" },
            { text: "Думаю о том, как они повлияют на жизнь людей", type: "empathy" },
            { text: "Экспериментирую с их творческим применением", type: "creative" },
            { text: "Немедленно ищу практическое применение", type: "action" }
        ]
    },
    {
        id: 36,
        text: "Что для вас важнее в решении проблем?",
        answers: [
            { text: "Логическая последовательность", type: "logic" },
            { text: "Учет человеческого фактора", type: "empathy" },
            { text: "Оригинальность решения", type: "creative" },
            { text: "Практическая реализуемость", type: "action" }
        ]
    },
    {
        id: 37,
        text: "Как вы относитесь к публичным выступлениям?",
        answers: [
            { text: "Готовлюсь тщательно, структурирую информацию", type: "logic" },
            { text: "Стараюсь установить контакт с аудиторией", type: "empathy" },
            { text: "Использую их для творческого самовыражения", type: "creative" },
            { text: "Фокусируюсь на достижении цели выступления", type: "action" }
        ]
    },
    {
        id: 38,
        text: "Что для вас важнее в профессиональном развитии?",
        answers: [
            { text: "Глубокие специальные знания", type: "logic" },
            { text: "Навыки работы с людьми", type: "empathy" },
            { text: "Развитие креативного мышления", type: "creative" },
            { text: "Приобретение практического опыта", type: "action" }
        ]
    },
    {
        id: 39,
        text: "Как вы относитесь к обратной связи?",
        answers: [
            { text: "Ценю конструктивную и обоснованную", type: "logic" },
            { text: "Важна искренность и добрые намерения", type: "empathy" },
            { text: "Рассматриваю как источник новых идей", type: "creative" },
            { text: "Фокусируюсь на практических рекомендациях", type: "action" }
        ]
    },
    {
        id: 40,
        text: "Что для вас важнее в жизненном пути?",
        answers: [
            { text: "Интеллектуальное развитие и познание", type: "logic" },
            { text: "Глубокие отношения и помощь другим", type: "empathy" },
            { text: "Творческая самореализация", type: "creative" },
            { text: "Достижение поставленных целей", type: "action" }
        ]
    }
];

// ===== ПРОФИЛИ ЛИЧНОСТИ =====
const PERSONALITY_PROFILES = {
    logic: {
        title: "Архитектор Логики",
        subtitle: "Строитель систем будущего",
        description: "Ваш ум — точный инструмент для анализа сложных систем. Вас привлекают структуры, алгоритмы и фундаментальные законы. Вы видите мир как сложный механизм, который можно понять, улучшить и оптимизировать. Ваша сила — в способности превращать хаос в порядок через чистую логику и системное мышление.",
        professions: [
            "AI/ML Инженер", "Квантовый программист", "Биоинформатик", 
            "Специалист по кибербезопасности", "Криптоаналитик", "Робототехник",
            "Системный архитектор", "Аналитик данных"
        ]
    },
    empathy: {
        title: "Хранитель Смыслов",
        subtitle: "Проводник в мир человеческих глубин",
        description: "Вы чувствуете невидимые связи между людьми, улавливаете тонкие эмоциональные токи. Ваша суперсила — понимание, принятие и трансформация человеческих переживаний в исцеление и рост. Вы способны создавать гармонию в коллективах и помогать людям находить свой путь.",
        professions: [
            "Киберпсихолог", "Тканевый инженер", "Нейромаркетолог", 
            "Продюсер образовательного контента", "Биохакинг коуч",
            "Социальный дизайнер", "HR в технокомпаниях"
        ]
    },
    creative: {
        title: "Визионер-Творец",
        subtitle: "Материализатор невозможного",
        description: "Ваше сознание — портал в параллельные реальности. Вы не просто мыслите образами — вы живете в мире, где идеи обретают форму, а метафоры становятся материей. Ваше искусство — это новый вид магии, способный изменить восприятие мира.",
        professions: [
            "Виртуальный архитектор", "Дизайнер эмоциональных интерфейсов",
            "Дизайнер умных городов", "Дизайнер интерфейсов мозг-компьютер",
            "Цифровой художник", "Гейм-дизайнер"
        ]
    },
    action: {
        title: "Лидер Нового Мира",
        subtitle: "Стратег перемен",
        description: "Вы видите потенциал там, где другие видят препятствия. Ваша энергия — катализатор изменений. Вы не ждете подходящего момента — вы создаете его. Ваша воля формирует реальность, а решительность ведет команды к победе в самых сложных проектах.",
        professions: [
            "Менеджер устойчивого развития", "Эко-инженер", "Специалист по цифровой трансформации",
            "Аналитик киберугроз", "Биохакинг коуч", "Техно-предприниматель",
            "Кибер-стратег"
        ]
    }
};

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', function() {
    console.log("ProfiWay инициализирован");
    initProfessions();
    initEventListeners();
    initNavigation();
    initFAQ();
    initScrollEffects();
    createBackgroundEffects();
});

// ===== ФОНОВЫЕ ЭФФЕКТЫ =====
function createBackgroundEffects() {
    const bg = document.getElementById('cyberBg');
    if (!bg) return;
    
    // Создаем частицы
    const particlesContainer = bg.querySelector('.particles-container');
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            background: ${Math.random() > 0.5 ? 'var(--accent-cyan)' : 'var(--accent-blue)'};
            animation: particleFloat ${5 + Math.random() * 15}s infinite linear;
            animation-delay: ${Math.random() * 5}s;
            width: ${1 + Math.random() * 2}px;
            height: ${1 + Math.random() * 2}px;
        `;
        particlesContainer.appendChild(particle);
    }
    
    // Создаем линии соединения
    const connectionLines = bg.querySelector('.connection-lines');
    for (let i = 0; i < 6; i++) {
        const line = document.createElement('div');
        line.className = 'connection-line';
        line.style.cssText = `
            top: ${20 + Math.random() * 60}%;
            left: ${Math.random() * 100}%;
            width: ${100 + Math.random() * 200}px;
            background: linear-gradient(90deg, 
                transparent, 
                ${Math.random() > 0.5 ? 'var(--accent-blue)' : 'var(--accent-purple)'}, 
                transparent
            );
            transform: rotate(${Math.random() * 360}deg);
            animation: linePulse ${3 + Math.random() * 4}s infinite ease-in-out;
            animation-delay: ${Math.random() * 3}s;
            opacity: ${0.1 + Math.random() * 0.2};
        `;
        connectionLines.appendChild(line);
    }
    
    // Создаем пульсирующие точки
    for (let i = 0; i < 15; i++) {
        const dot = document.createElement('div');
        dot.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: ${Math.random() > 0.5 ? 'var(--accent-cyan)' : 'var(--accent-pink)'};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            box-shadow: 0 0 10px 2px ${Math.random() > 0.5 ? 'var(--accent-cyan)' : 'var(--accent-pink)'};
            animation: pulseDot ${Math.random() * 4 + 2}s infinite alternate;
        `;
        bg.appendChild(dot);
    }
    
    // Добавляем стили анимаций
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulseDot {
            0% { opacity: 0.1; transform: scale(1); }
            100% { opacity: 0.6; transform: scale(1.5); }
        }
        
        .particle {
            position: absolute;
            width: 2px;
            height: 2px;
            background: var(--accent-cyan);
            border-radius: 50%;
            box-shadow: 0 0 10px 2px var(--accent-cyan);
        }
        
        .connection-line {
            position: absolute;
            height: 1px;
            background: linear-gradient(90deg, transparent, var(--accent-blue), transparent);
            transform-origin: left center;
        }
    `;
    document.head.appendChild(style);
}

// ===== ПРОФЕССИИ =====
function initProfessions() {
    const grid = document.getElementById('professionsGrid');
    if (!grid) return;
    
    grid.innerHTML = PROFESSIONS.map(prof => `
        <div class="profession-card" data-id="${prof.id}">
            <img src="${prof.image}" alt="${prof.title}" class="profession-image">
            <div class="profession-content">
                <div class="profession-header">
                    <div class="profession-icon">
                        <i class="${prof.icon}"></i>
                    </div>
                    <div>
                        <h3>${prof.title}</h3>
                    </div>
                </div>
                <p>${prof.description}</p>
                <div class="salary-info">
                    <div class="salary-amount">${prof.salary}</div>
                    <div class="salary-period">${prof.period}</div>
                    <div class="salary-region">${prof.region}</div>
                </div>
                <div class="profession-footer">
                    <span class="personality-type">${prof.personality}</span>
                    <button class="learn-more-btn" data-id="${prof.id}">
                        Подробнее
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Обработчики событий
    document.querySelectorAll('.profession-card').forEach(card => {
        card.addEventListener('mouseenter', () => playSound('hover'));
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('learn-more-btn')) {
                openProfessionModal(parseInt(card.dataset.id));
            }
        });
    });
    
    document.querySelectorAll('.learn-more-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openProfessionModal(parseInt(btn.dataset.id));
        });
    });
}

// ===== МОДАЛЬНОЕ ОКНО =====
function openProfessionModal(id) {
    const profession = PROFESSIONS.find(p => p.id === id);
    if (!profession) return;
    
    playSound('click');
    
    const modal = document.getElementById('professionModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = profession.title;
    
    modalBody.innerHTML = `
        <img src="${profession.image}" alt="${profession.title}" class="modal-image">
        <p class="modal-description">${profession.fullDescription}</p>
        
        <div class="modal-details-grid">
            <div class="detail-card">
                <h4>💰 Зарплата</h4>
                <p><strong>${profession.salary}</strong> ${profession.period}</p>
                <p><small>${profession.region}</small></p>
            </div>
            
            <div class="detail-card">
                <h4>🎯 Навыки</h4>
                <p>${profession.skills.join(', ')}</p>
            </div>
            
            <div class="detail-card">
                <h4>📈 Спрос</h4>
                <p>${profession.demand}</p>
            </div>
            
            <div class="detail-card">
                <h4>🧠 Тип личности</h4>
                <p>${profession.personality}</p>
            </div>
        </div>
        
        <div class="youtube-links">
            <h3><i class="fab fa-youtube" style="color: #ff0000;"></i> Обучающие видео</h3>
            ${profession.youtubeLinks.map(link => `
                <a href="${link.url}" target="_blank" class="video-link">
                    <i class="fab fa-youtube"></i>
                    <span>${link.title}</span>
                </a>
            `).join('')}
        </div>
        
        <div class="modal-actions">
            <button class="modal-btn primary" onclick="window.open('https://www.coursera.org/search?query=${encodeURIComponent(profession.title)}', '_blank')">
                <i class="fas fa-graduation-cap"></i> Найти курсы
            </button>
            <button class="modal-btn secondary" onclick="window.open('https://career.habr.com/vacancies?q=${encodeURIComponent(profession.title)}', '_blank')">
                <i class="fas fa-briefcase"></i> Вакансии
            </button>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    document.getElementById('closeModalBtn').onclick = closeProfessionModal;
    modal.onclick = (e) => {
        if (e.target === modal) closeProfessionModal();
    };
}

function closeProfessionModal() {
    playSound('click');
    document.getElementById('professionModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===== ТЕСТ =====
function startTest() {
    CONFIG.currentQuestion = 0;
    CONFIG.userScores = { logic: 0, empathy: 0, creative: 0, action: 0 };
    
    document.getElementById('testOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
    showQuestion(0);
    playSound('click');
}

function showQuestion(index) {
    CONFIG.currentQuestion = index;
    const question = TEST_QUESTIONS[index];
    const container = document.getElementById('questionContainer');
    
    // Обновляем прогресс
    const progress = ((index + 1) / TEST_QUESTIONS.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressPercent').textContent = `${Math.round(progress)}%`;
    document.getElementById('progressCounter').textContent = `${index + 1}/${TEST_QUESTIONS.length}`;
    
    // Показываем вопрос
    container.innerHTML = `
        <h3 class="question-title">${question.text}</h3>
        <div class="answers-grid">
            ${question.answers.map((answer, i) => `
                <button class="answer-btn" data-index="${i}" data-type="${answer.type}">
                    <span class="answer-number">${i + 1}</span>
                    <span class="answer-text">${answer.text}</span>
                </button>
            `).join('')}
        </div>
    `;
    
    // Обработчики ответов
    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            answerQuestion(parseInt(this.dataset.index));
        });
    });
    
    container.classList.add('active');
    document.getElementById('resultContainer').style.display = 'none';
}

function answerQuestion(answerIndex) {
    playSound('select');
    
    const question = TEST_QUESTIONS[CONFIG.currentQuestion];
    const answerType = question.answers[answerIndex].type;
    
    // Добавляем баллы
    CONFIG.userScores[answerType]++;
    
    // Анимация выбранного ответа
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(btn => btn.style.pointerEvents = 'none');
    
    const selectedBtn = buttons[answerIndex];
    selectedBtn.style.transform = 'translateX(4px)';
    selectedBtn.style.borderColor = '#2d8cff';
    selectedBtn.style.background = 'rgba(45, 140, 255, 0.1)';
    
    // Следующий вопрос или результаты
    setTimeout(() => {
        CONFIG.currentQuestion++;
        
        if (CONFIG.currentQuestion < TEST_QUESTIONS.length) {
            showQuestion(CONFIG.currentQuestion);
        } else {
            showResults();
        }
    }, 500);
}

function showResults() {
    // Определяем доминирующий тип
    let maxScore = 0;
    let personalityType = 'logic';
    
    for (const type in CONFIG.userScores) {
        if (CONFIG.userScores[type] > maxScore) {
            maxScore = CONFIG.userScores[type];
            personalityType = type;
        }
    }
    
    const profile = PERSONALITY_PROFILES[personalityType];
    const percentage = Math.round((maxScore / TEST_QUESTIONS.length) * 100);
    
    const container = document.getElementById('resultContainer');
    container.innerHTML = `
        <div class="result-header">
            <h2 class="result-title">${profile.title}</h2>
            <p class="result-subtitle">${profile.subtitle}</p>
            <div class="result-score">Совпадение: ${percentage}%</div>
        </div>
        <div class="result-description">
            <p>${profile.description}</p>
        </div>
        <h3>Подходящие профессии:</h3>
        <div class="result-professions">
            ${profile.professions.map(prof => `
                <div class="profession-tag">${prof}</div>
            `).join('')}
        </div>
        <div class="test-actions">
            <button class="test-btn primary" id="restartTestBtn">
                <i class="fas fa-redo"></i> Пройти заново
            </button>
            <button class="test-btn secondary" id="closeResultsBtn">
                <i class="fas fa-times"></i> Закрыть
            </button>
        </div>
    `;
    
    document.getElementById('questionContainer').style.display = 'none';
    container.style.display = 'block';
    container.classList.add('active');
    
    playSound('success');
    
    document.getElementById('restartTestBtn').addEventListener('click', restartTest);
    document.getElementById('closeResultsBtn').addEventListener('click', closeTest);
}

function restartTest() {
    CONFIG.currentQuestion = 0;
    CONFIG.userScores = { logic: 0, empathy: 0, creative: 0, action: 0 };
    
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('progressPercent').textContent = '0%';
    document.getElementById('progressCounter').textContent = `1/${TEST_QUESTIONS.length}`;
    
    document.getElementById('questionContainer').style.display = 'block';
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('resultContainer').classList.remove('active');
    
    showQuestion(0);
    playSound('click');
}

function closeTest() {
    playSound('click');
    document.getElementById('testOverlay').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===== СИСТЕМА ЗВУКА =====
function toggleSound() {
    CONFIG.soundEnabled = !CONFIG.soundEnabled;
    updateSoundButton();
    playSound('click');
}

function updateSoundButton() {
    const toggle = document.getElementById('soundToggle');
    const icon = toggle.querySelector('i');
    const text = document.getElementById('soundText');
    
    if (CONFIG.soundEnabled) {
        icon.className = 'fas fa-volume-up';
        text.textContent = 'Звук';
        toggle.style.borderColor = '#2d8cff';
        toggle.style.color = '#2d8cff';
    } else {
        icon.className = 'fas fa-volume-mute';
        text.textContent = 'Звук';
        toggle.style.borderColor = '#b0b8d9';
        toggle.style.color = '#b0b8d9';
    }
}

function playSound(type) {
    if (!CONFIG.soundEnabled) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch(type) {
            case 'hover':
                oscillator.frequency.setValueAtTime(1200, audioContext.currentTime);
                gainNode.gain.setValueAtTime(0.02, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
                break;
            case 'click':
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                gainNode.gain.setValueAtTime(0.03, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);
                break;
            case 'select':
                oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.04, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.3);
                break;
            case 'success':
                oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1);
                oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
                break;
        }
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.5);
        
    } catch (e) {
        console.log("Звук не поддерживается");
    }
}

// ===== НАВИГАЦИЯ =====
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.dataset.section;
            
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            playSound('click');
            
            if (sectionId === 'home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (sectionId === 'test') {
                startTest();
            } else {
                const section = document.getElementById(sectionId);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // Активная навигация при скролле
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.id;
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.section === current) {
                item.classList.add('active');
            }
        });
    });
}

// ===== FAQ =====
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const card = question.parentElement;
            card.classList.toggle('active');
            playSound('click');
        });
    });
}

// ===== ЭФФЕКТЫ СКРОЛЛА =====
function initScrollEffects() {
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ===== ОБРАБОТЧИКИ СОБЫТИЙ =====
function initEventListeners() {
    // Кнопка звука
    document.getElementById('soundToggle').addEventListener('click', toggleSound);
    
    // Кнопка начала теста
    document.getElementById('startTestBtn').addEventListener('click', startTest);
    
    // Закрытие теста
    document.getElementById('closeTestBtn').addEventListener('click', closeTest);
    
    // Горячие клавиши
    document.addEventListener('keydown', handleHotkeys);
    
    // Форма обратной связи
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        playSound('success');
        alert('Спасибо за подписку! Мы свяжемся с вами в ближайшее время.');
        this.reset();
    });
    
    // Звуки при наведении
    const interactiveElements = document.querySelectorAll(
        'button, .nav-item, .profession-card, .faq-question, .social-link, .resource-card, .video-link, .learn-more-btn'
    );
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => playSound('hover'));
    });
}

// ===== ГОРЯЧИЕ КЛАВИШИ =====
function handleHotkeys(e) {
    // ESC - закрытие
    if (e.key === 'Escape') {
        if (document.getElementById('testOverlay').classList.contains('active')) {
            closeTest();
        }
        if (document.getElementById('professionModal').classList.contains('active')) {
            closeProfessionModal();
        }
    }
    
    // M - звук
    if (e.key.toLowerCase() === 'm') {
        toggleSound();
        e.preventDefault();
    }
    
    // 1-4 - ответы
    if (e.key >= '1' && e.key <= '4') {
        const testActive = document.getElementById('testOverlay').classList.contains('active');
        if (testActive && CONFIG.currentQuestion < TEST_QUESTIONS.length) {
            const answerIndex = parseInt(e.key) - 1;
            if (answerIndex < TEST_QUESTIONS[CONFIG.currentQuestion].answers.length) {
                answerQuestion(answerIndex);
            }
        }
    }
}