// Кира Sale — подбор помощи (как Telegram-Кира). Лендинг → онбординг → чат.
// Один режим school, мультиязычность, без подписки.
(function () {
  "use strict";

  const BACKEND = (window.KIRA_CONFIG && window.KIRA_CONFIG.BACKEND_URL) || "";
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  // ─── Переводы ───
  const TRANSLATIONS = {
    ru: {
      "meta.title": "Кира — подбор помощи | Школа доктора Шурова",
      "meta.description": "Кира подберёт формат помощи в школе и клинике доктора Шурова: консультации, программы, VIP. Анонимно, 24/7.",
      "nav.doctor": "Доктор", "nav.benefits": "Возможности", "nav.pricing": "Тарифы", "nav.start": "Подобрать помощь",
      "hero.eyebrow": "Подбор помощи · школа доктора Шурова", "hero.title": "Здравствуйте,<br>я&nbsp;Кира",
      "hero.sub": "Подберу подходящий формат помощи — консультацию, программу или VIP — по вашей ситуации. Анонимно, без осуждения, на связи 24/7. Как в Telegram-боте, только на сайте.",
      "hero.cta.start": "Подобрать помощь", "hero.cta.pricing": "С чего начать",
      "ways.eyebrow": "С чего начать",
      "ways.self.title": "Я зависим", "ways.self.desc": "Разберёмся, что происходит, и наметим первый шаг.",
      "ways.relative.title": "Мой близкий употребляет", "ways.relative.desc": "Поддержка для родственников и созависимых.",
      "ways.psychiatry.title": "Тревога, депрессия, состояние", "ways.psychiatry.desc": "Психиатрия: помогу понять и подобрать формат помощи.",
      "doctor.name": "Василий Александрович Шуров", "doctor.role": "Врач психиатр-нарколог · более 20 лет практики",
      "doctor.facts.1": "Основатель клиники «Первый шаг», реабилитационных центров и Онлайн-школы",
      "doctor.facts.2": "Помог более чем 10 000 семьям", "doctor.facts.3": "Создатель специальных БАДов Bioiboro",
      "doctor.facts.4": "Основатель благотворительного фонда «Выбери жизнь»",
      "doctor.facts.5": "Спикер форумов, эксперт в СМИ", "doctor.facts.6": "Ведущий проекта «Звёзды под капельницей»",
      "doctor.video.eyebrow": "Видеообращение", "doctor.video.cap": "Личное видеообращение доктора Шурова",
      "benefits.title": "Что вы получаете",
      "benefits.1": "Подбор формата под вашу ситуацию", "benefits.2": "Точные цены и ссылки на программы",
      "benefits.3": "Для себя или близкого — без стыда", "benefits.4": "Зависимость, созависимость, тревога",
      "benefits.5": "Переход к куратору и клиникам Шурова", "benefits.6": "Тот же подход, что у Telegram-Киры",
      "benefits.7": "Анонимно, 24/7", "benefits.8": "Можно оставить номер куратору в один клик",
      "benefits.quote": "Иногда самый сложный шаг — не лечение, а первый честный разговор. Кира поможет понять, какой формат подходит именно вам.",
      "benefits.cta": "Подобрать помощь",
      "legal.text": "Кира не является заменой врача, не ставит диагнозы и не оказывает медицинскую услугу. Информация носит справочный и поддерживающий характер. При угрозе жизни, передозировке, психозе, суицидальных мыслях или резком ухудшении состояния необходимо срочно обратиться за медицинской помощью по телефонам <b>112</b> или <b>103</b>.",
      "footer.privacy": "Политика конфиденциальности", "footer.offer": "Публичная оферта",
      "footer.consent": "Согласие на обработку персональных данных",
      "footer.consent3": "Согласие на передачу персональных данных третьим лицам",
      "footer.mailing": "Согласие на рекламную рассылку", "footer.terms": "Пользовательское соглашение",
      "footer.refund": "О сервисе",
      "footer.legal": "Юридическая информация", "footer.contacts": "Контакты", "footer.disclaimer": "Медицинский дисклеймер",
      "footer.sos": "Экстренная помощь: <b>112</b> или <b>103</b>", "footer.copy": "© Онлайн-школа доктора Шурова",
      "legal.close": "Закрыть", "lead.consent.link": "Текст согласия и политика",
      "tabbar.home": "Главная", "tabbar.doctor": "Доктор", "tabbar.pricing": "Возможности", "tabbar.chat": "Подбор",
      "chat.name": "Кира", "chat.newChat": "Новый разговор", "chat.conversation": "Разговор",
      "chat.delete": "Удалить", "chat.quickStart": "Быстрый старт",
      "chat.quick.self": "Мне сложно с зависимостью", "chat.quick.relative": "Переживаю за близкого",
      "chat.quick.psychiatry": "Тревога, депрессия, сон", "chat.quick.pricing": "С чего начать",
      "chat.online": "Кира на связи",
      "profile.guest": "Гость", "profile.temp": "Временный аккаунт", "profile.id": "ID",
      "profile.copy": "Копировать ID", "profile.copied": "Скопировано",
      "profile.lang": "Язык", "profile.disclaimer": "Медицинский дисклеймер",
      "profile.delete": "Удалить аккаунт",
      "profile.delete.confirm": "Удалить локальные данные чатов и профиля? История на сервере сохранится. Вы вернётесь на главную.",
      "chat.mode.expert": "Разговор", "chat.mode.school": "Подбор помощи",
      "chat.placeholder": "Напишите Кире…", "chat.note": "Кира — ИИ и не заменяет врача. При угрозе жизни — 103 или 112.",
      "chat.err.retry": "Не удалось получить ответ. Попробуйте ещё раз чуть позже.",
      "chat.err.generic": "Что-то пошло не так. Попробуйте ещё раз.",
      "chat.err.server": "Связь прервалась. Попробуйте отправить сообщение ещё раз.",
      "chat.err.blocked": "Не удалось связаться с сервером. Если включён VPN или прокси — отключите его и отправьте сообщение ещё раз.",
      "chat.err.nobackend": "Сервис временно недоступен. Попробуйте чуть позже.",
      "chat.think.live": "Думаю…",
      "chat.think.done": "Как я размышляла",
      "product.open": "Открыть", "product.school": "Школа доктора Шурова",
      "sub.badge": "Пробный день бесплатно", "sub.title": "Полный доступ к Кире", "sub.period": "/ месяц",
      "sub.features.1": "Безлимитный анонимный разговор 24/7",
      "sub.features.2": "Экспертный разбор как у психолога-аддиктолога",
      "sub.features.3": "Поддержка при зависимости, созависимости, тревоге",
      "sub.features.4": "Подбор формата помощи и переход к клиникам Шурова",
      "sub.cta": "Начать пробный день",
      "sub.legal": "Нажимая, вы соглашаетесь с условиями и медицинским дисклеймером. Кира не заменяет врача и не ставит диагнозы. Экстренная помощь — 112 / 103.",
      "ob.who.q": "Кому нужна помощь?", "ob.who.hint": "Это останется между нами — анонимно и конфиденциально.",
      "ob.who.self": "Мне", "ob.who.relative": "Близкому человеку", "ob.who.psychiatry": "Тревога, депрессия, сон",
      "ob.concern.q": "Что беспокоит больше всего?", "ob.concern.hint": "Можно уточнить в разговоре — это лишь начало.",
      "ob.name.q": "Как к вам обращаться?", "ob.name.hint": "По желанию — можно оставить пустым.", "ob.name.ph": "Имя",
      "ob.name.go": "Начать разговор", "ob.skip": "Пропустить",
      "concern.alcohol": "Алкоголь", "concern.drugs": "Наркотики", "concern.both": "И то, и другое",
      "concern.behavior": "Игры / поведение", "concern.unknown": "Пока не знаю",
      "concern.anxiety": "Тревога", "concern.depression": "Депрессия",
      "concern.sleep": "Проблемы со сном", "concern.panic": "Панические атаки", "concern.other": "Другое",
      "chip.psychiatry.1": "Постоянная тревога и плохой сон", "chip.psychiatry.2": "Кажется, у меня депрессия", "chip.psychiatry.3": "Панические атаки — что делать?",
      "chip.relative.1": "Близкий человек употребляет", "chip.relative.2": "Как поговорить, не оттолкнув?", "chip.relative.3": "Что делать родственникам?",
      "chip.self.1": "Сложно контролировать употребление", "chip.self.2": "Как понять, что это зависимость?", "chip.self.3": "Постоянная тяга и срывы",
      "greet.prefix": "Здравствуйте", "greet.name_prefix": "Здравствуйте,", "greet.intro": "Я Кира, ИИ-помощница школы доктора Шурова. Здесь можно говорить честно — без стыда и осуждения.",
      "greet.psychiatry.concern": "Понимаю — беспокоит {c}. Это тяжело нести в одиночку, и хорошо, что вы решили поговорить. Расскажите, что происходит и как давно — сначала разберёмся в ситуации.",
      "greet.psychiatry.default": "Хорошо, что вы решили поговорить о своём состоянии. Расскажите, что беспокоит сильнее всего — спокойно разберёмся вместе.",
      "greet.addiction.concern": "Вижу, что помощь нужна для {w}, и что беспокоит {c}. Говорить об этом непросто — здесь можно честно, без осуждения. Расскажите, что происходит сейчас: что тревожит сильнее всего?",
      "greet.addiction.default": "Говорить об этом непросто — здесь можно честно, без осуждения. Расскажите, что происходит с {w} сейчас — и с чего вам важнее начать.",
      "greet.for.self": "вас", "greet.for.relative": "близкого человека",
      "concern.label.alcohol": "тема алкоголя", "concern.label.drugs": "употребление веществ", "concern.label.both": "употребление",
      "concern.label.behavior": "зависимое поведение", "concern.label.anxiety": "тревога",
      "concern.label.depression": "подавленное состояние", "concern.label.sleep": "сон",
      "concern.label.panic": "панические атаки", "concern.label.other": "ваше состояние",
      "lead.open": "Оставить номер", "lead.title": "Оставить номер",
      "lead.hint": "Куратор позвонит в удобное время. Можно и без формы — просто напишите номер в чат Кире.",
      "lead.name": "Имя", "lead.phone": "Телефон", "lead.time": "Когда удобно позвонить",
      "lead.time.ph": "Например: сегодня после 18:00",
      "lead.consent": "Согласен(на), что куратор может позвонить по этому номеру",
      "lead.submit": "Отправить", "lead.ok": "Спасибо! Куратор свяжется в указанное время.",
      "lead.err": "Не удалось отправить. Проверьте номер и согласие.",
      "lead.err.phone": "Укажите номер телефона", "lead.err.consent": "Нужно согласие на звонок",
      "chat.you": "Вы",
    },
    en: {
      "meta.title": "Kira — AI assistant of Dr. Shurov",
      "meta.description": "Kira is an anonymous AI psychologist-addictologist trained by Dr. Vasily Shurov. Available 24/7 to help with addiction, anxiety and depression.",
      "nav.doctor": "Doctor", "nav.benefits": "Features", "nav.pricing": "Features", "nav.start": "Find help",
      "hero.eyebrow": "Help matching · Dr. Shurov's school", "hero.title": "Hello,<br>I'm&nbsp;Kira",
      "hero.sub": "I'll help you choose a suitable format of care — consultation, program or clinic support. Anonymous, without judgment, 24/7. Same approach as the Telegram bot, on the web and in multiple languages.",
      "hero.cta.start": "Find help", "hero.cta.pricing": "Where to begin",
      "ways.eyebrow": "Where to begin",
      "ways.self.title": "I have an addiction", "ways.self.desc": "We'll understand what's happening and plan the first step.",
      "ways.relative.title": "My loved one is using", "ways.relative.desc": "Support for family members and co-dependents.",
      "ways.psychiatry.title": "Anxiety, depression, mood", "ways.psychiatry.desc": "Psychiatry: I'll help understand and find the right help.",
      "doctor.name": "Vasily Alexandrovich Shurov", "doctor.role": "Psychiatrist-narcologist · 20+ years of practice",
      "doctor.facts.1": "Founder of the First Step clinic, rehabilitation centers and Online School",
      "doctor.facts.2": "Helped more than 10,000 families", "doctor.facts.3": "Creator of Bioiboro supplements",
      "doctor.facts.4": "Founder of the Choose Life charitable foundation",
      "doctor.facts.5": "Forum speaker, media expert", "doctor.facts.6": "Host of Stars Under a Drip",
      "doctor.video.eyebrow": "Video message", "doctor.video.cap": "Personal video message from Dr. Shurov",
      "benefits.title": "What you get",
      "benefits.1": "Anonymous conversation 24/7", "benefits.2": "Start without a call, without shame or fear",
      "benefits.3": "Careful analysis of your situation", "benefits.4": "Help with addiction and co-dependency",
      "benefits.5": "Support for family members", "benefits.6": "Answers about anxiety, depression and psychiatry",
      "benefits.7": "I'll suggest the right format of help", "benefits.8": "Referral to Dr. Shurov's clinics",
      "benefits.quote": "Sometimes the hardest step isn't treatment — it's the first honest conversation. Kira was created to make that conversation easier.",
      "benefits.cta": "Find help",
      "legal.text": "Kira is not a substitute for a doctor, does not diagnose and does not provide medical services. Information is advisory and supportive. In case of life-threatening situations — call <b>112</b> or <b>103</b>.",
      "footer.privacy": "Privacy Policy", "footer.offer": "Public offer",
      "footer.consent": "Personal data processing consent",
      "footer.consent3": "Consent to transfer personal data to third parties",
      "footer.mailing": "Consent to promotional mailings", "footer.terms": "Terms of Service",
      "footer.refund": "About the service",
      "footer.legal": "Legal information", "footer.contacts": "Contacts", "footer.disclaimer": "Medical disclaimer",
      "footer.sos": "Emergency: <b>112</b> or <b>103</b>", "footer.copy": "© Dr. Shurov Online School",
      "legal.close": "Close", "lead.consent.link": "Consent text and privacy policy",
      "tabbar.home": "Home", "tabbar.doctor": "Doctor", "tabbar.pricing": "Features", "tabbar.chat": "Chat",
      "chat.name": "Kira", "chat.newChat": "New conversation", "chat.conversation": "Conversation",
      "chat.delete": "Delete", "chat.quickStart": "Quick start",
      "chat.quick.self": "I struggle with addiction", "chat.quick.relative": "Worried about a loved one",
      "chat.quick.psychiatry": "Anxiety, depression, sleep", "chat.quick.pricing": "Where to begin",
      "chat.online": "Kira is online",
      "profile.guest": "Guest", "profile.temp": "Temporary account", "profile.id": "ID",
      "profile.copy": "Copy ID", "profile.copied": "Copied",
      "profile.lang": "Language", "profile.disclaimer": "Medical disclaimer",
      "profile.delete": "Delete account",
      "profile.delete.confirm": "Delete local chats and profile? Server history is kept. You will return to the home page.",
      "chat.mode.expert": "Conversation", "chat.mode.school": "Find help",
      "chat.placeholder": "Write to Kira…", "chat.note": "Kira is AI and doesn't replace a doctor. Emergency — 103 or 112.",
      "chat.err.retry": "Couldn't get a reply. Please try again in a moment.",
      "chat.err.generic": "Something went wrong. Please try again.",
      "chat.err.server": "The connection was interrupted. Please send your message again.",
      "chat.err.blocked": "Could not reach the server. If a VPN or proxy is on, turn it off and send the message again.",
      "chat.err.nobackend": "The service is temporarily unavailable. Please try again later.",
      "chat.think.live": "Thinking…",
      "chat.think.done": "How I reasoned",
      "product.open": "Open", "product.school": "Dr. Shurov's school",
      "sub.badge": "First day free", "sub.title": "Full access to Kira", "sub.period": "/ month",
      "sub.features.1": "Unlimited anonymous conversation 24/7",
      "sub.features.2": "Expert analysis like a psychologist-addictologist",
      "sub.features.3": "Support for addiction, co-dependency, anxiety",
      "sub.features.4": "Help format selection and referral to Dr. Shurov's clinics",
      "sub.cta": "Start free trial day",
      "sub.legal": "By clicking, you agree to the terms and medical disclaimer. Kira does not replace a doctor and does not diagnose. Emergency — 112 / 103.",
      "ob.who.q": "Who needs help?", "ob.who.hint": "This stays between us — anonymous and confidential.",
      "ob.who.self": "Me", "ob.who.relative": "A loved one", "ob.who.psychiatry": "Anxiety, depression, sleep",
      "ob.concern.q": "What's bothering you most?", "ob.concern.hint": "You can clarify in the conversation — this is just the beginning.",
      "ob.name.q": "What should I call you?", "ob.name.hint": "Optional — you can leave it empty.", "ob.name.ph": "Name",
      "ob.name.go": "Start conversation", "ob.skip": "Skip",
      "concern.alcohol": "Alcohol", "concern.drugs": "Drugs", "concern.both": "Both",
      "concern.behavior": "Gaming / behaviour", "concern.unknown": "Not sure yet",
      "concern.anxiety": "Anxiety", "concern.depression": "Depression",
      "concern.sleep": "Sleep problems", "concern.panic": "Panic attacks", "concern.other": "Other",
      "chip.psychiatry.1": "Constant anxiety and poor sleep", "chip.psychiatry.2": "I think I have depression", "chip.psychiatry.3": "Panic attacks — what to do?",
      "chip.relative.1": "My loved one is using", "chip.relative.2": "How to talk without pushing away?", "chip.relative.3": "What should family members do?",
      "chip.self.1": "Hard to control my use", "chip.self.2": "How do I know if it's addiction?", "chip.self.3": "Constant cravings and relapses",
      "greet.prefix": "Hello", "greet.name_prefix": "Hello,", "greet.intro": "I'm Kira, AI psychologist-addictologist of Dr. Shurov's school.",
      "greet.psychiatry.concern": "I understand — you're concerned about {c}. That's hard to carry alone, and it's good you decided to talk. Tell me what's happening and how long it's been — I'll help you figure it out.",
      "greet.psychiatry.default": "I'm glad you decided to talk about how you're feeling. Tell me what's bothering you most — I'll help.",
      "greet.addiction.concern": "I see that {w} needs help, and {c} is a concern. It's not easy to talk about this — here you can be honest, without judgment. Tell me what's happening now.",
      "greet.addiction.default": "It's not easy to talk about this — here you can be honest, without judgment. Tell me what's happening with {w} now — and I'll help.",
      "greet.for.self": "you", "greet.for.relative": "your loved one",
      "concern.label.alcohol": "alcohol", "concern.label.drugs": "substance use", "concern.label.both": "substance use",
      "concern.label.behavior": "addictive behaviour", "concern.label.anxiety": "anxiety",
      "concern.label.depression": "depressed mood", "concern.label.sleep": "sleep",
      "concern.label.panic": "panic attacks", "concern.label.other": "your condition",
      "lead.open": "Leave number", "lead.title": "Leave your number",
      "lead.hint": "A manager will call at a convenient time. No payment links — first we clarify the situation.",
      "lead.name": "Name", "lead.phone": "Phone", "lead.time": "Best time to call",
      "lead.time.ph": "e.g. today after 6pm",
      "lead.consent": "I agree that a manager may call this number",
      "lead.submit": "Send", "lead.ok": "Thank you! A manager will call at the time you chose.",
      "lead.err": "Could not send. Check phone and consent.",
      "lead.err.phone": "Enter a phone number", "lead.err.consent": "Consent to call is required",
      "chat.you": "You",
    },
    uk: {
      "meta.title": "Кіра — ІІ-помічник доктора Шурова",
      "meta.description": "Кіра — анонімний ІІ-психолог-аддиктолог, навчений доктором Василем Шуровим. Допоможе з залежністю, тривогою та депресією. Анонімно, 24/7.",
      "nav.doctor": "Лікар", "nav.benefits": "Можливості", "nav.pricing": "Можливості", "nav.start": "Підібрати допомогу",
      "hero.eyebrow": "Підбір допомоги · школа доктора Шурова", "hero.title": "Добрий день,<br>я&nbsp;Кіра",
      "hero.sub": "Підберу формат допомоги — консультацію, програму чи підтримку клініки. Анонімно, без осуду, 24/7. Як у Telegram-боті, але на сайті й різними мовами.",
      "hero.cta.start": "Підібрати допомогу", "hero.cta.pricing": "З чого почати",
      "ways.eyebrow": "З чого почати",
      "ways.self.title": "Я залежний", "ways.self.desc": "Розберемося, що відбувається, і намітимо перший крок.",
      "ways.relative.title": "Мій близький вживає", "ways.relative.desc": "Підтримка для родичів і созалежних.",
      "ways.psychiatry.title": "Тривога, депресія, стан", "ways.psychiatry.desc": "Психіатрія: допоможу зрозуміти і підібрати формат допомоги.",
      "doctor.name": "Василь Олександрович Шуров", "doctor.role": "Лікар психіатр-нарколог · понад 20 років практики",
      "doctor.facts.1": "Засновник клініки «Перший крок», реабілітаційних центрів та Онлайн-школи",
      "doctor.facts.2": "Допоміг більше ніж 10 000 сімей", "doctor.facts.3": "Творець спеціальних БАДів Bioiboro",
      "doctor.facts.4": "Засновник благодійного фонду «Обери життя»",
      "doctor.facts.5": "Спікер форумів, експерт в ЗМІ", "doctor.facts.6": "Ведучий проєкту «Зірки під крапельницею»",
      "doctor.video.eyebrow": "Відеозвернення", "doctor.video.cap": "Особисте відеозвернення доктора Шурова",
      "benefits.title": "Що ви отримуєте",
      "benefits.1": "Анонімна розмова 24/7", "benefits.2": "Почати без дзвінка, без сорому та страху",
      "benefits.3": "Бережний розбір вашої ситуації", "benefits.4": "Допомога при залежності та созалежності",
      "benefits.5": "Підтримка для родичів", "benefits.6": "Відповіді про тривогу, депресію та психіатрію",
      "benefits.7": "Підкажу відповідний формат допомоги", "benefits.8": "Перехід до клінік Василя Шурова",
      "benefits.quote": "Іноді найскладніший крок — не лікування, а перша чесна розмова. Кіра створена для того, щоб ця розмова стала легшою.",
      "benefits.cta": "Підібрати допомогу",
      "legal.text": "Кіра не є заміною лікаря, не ставить діагнози і не надає медичну послугу. При загрозі життю — <b>112</b> або <b>103</b>.",
      "footer.privacy": "Політика конфіденційності", "footer.offer": "Публічна оферта",
      "footer.consent": "Згода на обробку персональних даних",
      "footer.consent3": "Згода на передачу персональних даних третім особам",
      "footer.mailing": "Згода на рекламну розсилку", "footer.terms": "Угода користувача",
      "footer.refund": "Про сервіс",
      "footer.legal": "Юридична інформація", "footer.contacts": "Контакти", "footer.disclaimer": "Медичний дисклеймер",
      "footer.sos": "Екстрена допомога: <b>112</b> або <b>103</b>", "footer.copy": "© Онлайн-школа доктора Шурова",
      "legal.close": "Закрити", "lead.consent.link": "Текст згоди та політика",
      "tabbar.home": "Головна", "tabbar.doctor": "Лікар", "tabbar.pricing": "Можливості", "tabbar.chat": "Чат",
      "chat.name": "Кіра", "chat.newChat": "Нова розмова", "chat.conversation": "Розмова",
      "chat.delete": "Видалити", "chat.quickStart": "Швидкий старт",
      "chat.quick.self": "Мені важко із залежністю", "chat.quick.relative": "Переживаю за близького",
      "chat.quick.psychiatry": "Тривога, депресія, сон", "chat.quick.pricing": "З чого почати",
      "chat.online": "Кіра на зв'язку",
      "profile.guest": "Гість", "profile.temp": "Тимчасовий акаунт", "profile.id": "ID",
      "profile.copy": "Копіювати ID", "profile.copied": "Скопійовано",
      "profile.lang": "Мова", "profile.disclaimer": "Медичний дисклеймер",
      "profile.delete": "Видалити акаунт",
      "profile.delete.confirm": "Видалити локальні чати та профіль? Історія на сервері збережеться. Ви повернетесь на головну.",
      "chat.mode.expert": "Розмова", "chat.mode.school": "Підбір допомоги",
      "chat.placeholder": "Напишіть Кірі…", "chat.note": "Кіра — ІІ і не замінює лікаря. При загрозі — 103 або 112.",
      "chat.err.retry": "Не вдалося отримати відповідь. Спробуйте ще раз трохи пізніше.",
      "chat.err.generic": "Щось пішло не так. Спробуйте ще раз.",
      "chat.err.server": "Зв’язок перервався. Спробуйте надіслати повідомлення ще раз.",
      "chat.err.blocked": "Не вдалося зв’язатися із сервером. Якщо увімкнено VPN або проксі — вимкніть його та надішліть повідомлення ще раз.",
      "chat.err.nobackend": "Сервіс тимчасово недоступний. Спробуйте трохи пізніше.",
      "chat.think.live": "Думаю…",
      "chat.think.done": "Як я міркувала",
      "product.open": "Відкрити", "product.school": "Школа доктора Шурова",
      "sub.badge": "Пробний день безкоштовно", "sub.title": "Повний доступ до Кіри", "sub.period": "/ місяць",
      "sub.features.1": "Безлімітна анонімна розмова 24/7",
      "sub.features.2": "Експертний розбір як у психолога-аддиктолога",
      "sub.features.3": "Підтримка при залежності, созалежності, тривозі",
      "sub.features.4": "Підбір формату допомоги і перехід до клінік Шурова",
      "sub.cta": "Почати пробний день",
      "sub.legal": "Натискаючи, ви погоджуєтесь з умовами та медичним дисклеймером. Екстрена допомога — 112 / 103.",
      "ob.who.q": "Кому потрібна допомога?", "ob.who.hint": "Це залишиться між нами — анонімно і конфіденційно.",
      "ob.who.self": "Мені", "ob.who.relative": "Близькій людині", "ob.who.psychiatry": "Тривога, депресія, сон",
      "ob.concern.q": "Що турбує найбільше?", "ob.concern.hint": "Можна уточнити в розмові — це лише початок.",
      "ob.name.q": "Як до вас звертатися?", "ob.name.hint": "За бажанням — можна залишити порожнім.", "ob.name.ph": "Ім'я",
      "ob.name.go": "Почати розмову", "ob.skip": "Пропустити",
      "concern.alcohol": "Алкоголь", "concern.drugs": "Наркотики", "concern.both": "І те, й інше",
      "concern.behavior": "Ігри / поведінка", "concern.unknown": "Поки не знаю",
      "concern.anxiety": "Тривога", "concern.depression": "Депресія",
      "concern.sleep": "Проблеми зі сном", "concern.panic": "Панічні атаки", "concern.other": "Інше",
      "chip.psychiatry.1": "Постійна тривога і поганий сон", "chip.psychiatry.2": "Здається, у мене депресія", "chip.psychiatry.3": "Панічні атаки — що робити?",
      "chip.relative.1": "Близька людина вживає", "chip.relative.2": "Як поговорити, не відштовхнувши?", "chip.relative.3": "Що робити родичам?",
      "chip.self.1": "Важко контролювати вживання", "chip.self.2": "Як зрозуміти, що це залежність?", "chip.self.3": "Постійна тяга і зриви",
      "greet.prefix": "Добрий день", "greet.name_prefix": "Добрий день,", "greet.intro": "Я Кіра, ІІ-психолог-аддиктолог школи доктора Шурова.",
      "greet.psychiatry.concern": "Розумію — турбує {c}. Це важко переносити наодинці, і добре, що ви вирішили поговорити. Розкажіть, що відбувається і як давно, — я допоможу розібратися.",
      "greet.psychiatry.default": "Добре, що ви вирішили поговорити про свій стан. Розкажіть, що турбує найбільше, — я допоможу.",
      "greet.addiction.concern": "Бачу, що допомога потрібна для {w}, і турбує {c}. Говорити про це непросто — тут можна чесно, без осуду. Розкажіть, що відбувається зараз.",
      "greet.addiction.default": "Говорити про це непросто — тут можна чесно, без осуду. Розкажіть, що відбувається з {w} зараз, — і я допоможу розібратися.",
      "greet.for.self": "вас", "greet.for.relative": "близької людини",
      "concern.label.alcohol": "алкоголь", "concern.label.drugs": "вживання речовин", "concern.label.both": "вживання",
      "concern.label.behavior": "залежна поведінка", "concern.label.anxiety": "тривога",
      "concern.label.depression": "пригнічений стан", "concern.label.sleep": "сон",
      "concern.label.panic": "панічні атаки", "concern.label.other": "ваш стан",
      "lead.open": "Залишити номер", "lead.title": "Залишити номер",
      "lead.hint": "Менеджер зателефонує у зручний час. Можна і без форми — просто напишіть номер у чат Кірі.",
      "lead.name": "Імʼя", "lead.phone": "Телефон", "lead.time": "Коли зручно зателефонувати",
      "lead.time.ph": "Наприклад: сьогодні після 18:00",
      "lead.consent": "Погоджуюсь, що менеджер може зателефонувати на цей номер",
      "lead.submit": "Надіслати", "lead.ok": "Дякуємо! Менеджер звʼяжеться у вказаний час.",
      "lead.err": "Не вдалося надіслати. Перевірте номер і згоду.",
      "lead.err.phone": "Вкажіть номер телефону", "lead.err.consent": "Потрібна згода на дзвінок",
      "chat.you": "Ви",
    },
    pl: {
      "meta.title": "Kira — asystent AI doktora Szurowa",
      "meta.description": "Kira to anonimowy asystent AI psychologa-addyktologa, wyszkolony przez doktora Wasilija Szurowa. Pomoc z uzależnieniami, lękiem i depresją. Anonimowo, 24/7.",
      "nav.doctor": "Lekarz", "nav.benefits": "Możliwości", "nav.pricing": "Możliwości", "nav.start": "Dobierz pomoc",
      "hero.eyebrow": "Dobór pomocy · szkoła doktora Szurowa", "hero.title": "Cześć,<br>jestem&nbsp;Kirą",
      "hero.sub": "Pomogę dobrać format pomocy — konsultację, program lub wsparcie kliniki. Anonimowo, bez oceniania, 24/7. Jak bot Telegram, ale na stronie i w kilku językach.",
      "hero.cta.start": "Dobierz pomoc", "hero.cta.pricing": "Od czego zacząć",
      "ways.eyebrow": "Od czego zacząć",
      "ways.self.title": "Mam uzależnienie", "ways.self.desc": "Razem zrozumiemy, co się dzieje, i zaplanujemy pierwszy krok.",
      "ways.relative.title": "Mój bliski zażywa", "ways.relative.desc": "Wsparcie dla rodzin i współuzależnionych.",
      "ways.psychiatry.title": "Lęk, depresja, nastrój", "ways.psychiatry.desc": "Psychiatria: pomogę znaleźć odpowiedni format pomocy.",
      "doctor.name": "Wasylij Aleksandrowicz Szurow", "doctor.role": "Psychiatra-narkolog · ponad 20 lat praktyki",
      "doctor.facts.1": "Założyciel kliniki Pierwszy Krok, ośrodków rehabilitacyjnych i Szkoły Online",
      "doctor.facts.2": "Pomógł ponad 10 000 rodzinom", "doctor.facts.3": "Twórca suplementów Bioiboro",
      "doctor.facts.4": "Założyciel fundacji charytatywnej Wybierz Życie",
      "doctor.facts.5": "Prelegent konferencji, ekspert medialny", "doctor.facts.6": "Gospodarz programu Gwiazdy na kroplówce",
      "doctor.video.eyebrow": "Wiadomość wideo", "doctor.video.cap": "Osobista wiadomość wideo od doktora Szurowa",
      "benefits.title": "Co otrzymujesz",
      "benefits.1": "Anonimowa rozmowa 24/7", "benefits.2": "Zacznij bez telefonu, bez wstydu i strachu",
      "benefits.3": "Staranna analiza Twojej sytuacji", "benefits.4": "Pomoc przy uzależnieniu i współuzależnieniu",
      "benefits.5": "Wsparcie dla rodzin", "benefits.6": "Odpowiedzi o lęku, depresji i psychiatrii",
      "benefits.7": "Podpowiem właściwy format pomocy", "benefits.8": "Skierowanie do klinik doktora Szurowa",
      "benefits.quote": "Czasem najtrudniejszy krok to nie leczenie, ale pierwsza szczera rozmowa. Kira powstała, żeby ją ułatwić.",
      "benefits.cta": "Dobierz pomoc",
      "legal.text": "Kira nie zastępuje lekarza, nie stawia diagnoz i nie świadczy usług medycznych. W nagłych przypadkach — <b>112</b> lub <b>103</b>.",
      "footer.privacy": "Polityka prywatności", "footer.offer": "Oferta publiczna",
      "footer.consent": "Zgoda na przetwarzanie danych osobowych",
      "footer.consent3": "Zgoda na przekazanie danych osobowych podmiotom trzecim",
      "footer.mailing": "Zgoda na mailing reklamowy", "footer.terms": "Regulamin",
      "footer.refund": "O usłudze",
      "footer.legal": "Informacje prawne", "footer.contacts": "Kontakt", "footer.disclaimer": "Zastrzeżenie medyczne",
      "footer.sos": "Pomoc doraźna: <b>112</b> lub <b>103</b>", "footer.copy": "© Szkoła Online doktora Szurowa",
      "legal.close": "Zamknij", "lead.consent.link": "Tekst zgody i polityka prywatności",
      "tabbar.home": "Strona główna", "tabbar.doctor": "Lekarz", "tabbar.pricing": "Możliwości", "tabbar.chat": "Czat",
      "chat.name": "Kira", "chat.newChat": "Nowa rozmowa", "chat.conversation": "Rozmowa",
      "chat.delete": "Usuń", "chat.quickStart": "Szybki start",
      "chat.quick.self": "Mam problem z uzależnieniem", "chat.quick.relative": "Martwię się o bliską osobę",
      "chat.quick.psychiatry": "Lęk, depresja, sen", "chat.quick.pricing": "Od czego zacząć",
      "chat.online": "Kira jest online",
      "profile.guest": "Gość", "profile.temp": "Konto tymczasowe", "profile.id": "ID",
      "profile.copy": "Kopiuj ID", "profile.copied": "Skopiowano",
      "profile.lang": "Język", "profile.disclaimer": "Zastrzeżenie medyczne",
      "profile.delete": "Usuń konto",
      "profile.delete.confirm": "Usunąć lokalne czaty i profil? Historia na serwerze zostanie. Wrócisz na stronę główną.",
      "chat.mode.expert": "Rozmowa", "chat.mode.school": "Znajdź pomoc",
      "chat.placeholder": "Napisz do Kiry…", "chat.note": "Kira to AI i nie zastępuje lekarza. W nagłych przypadkach — 103 lub 112.",
      "chat.err.retry": "Nie udało się uzyskać odpowiedzi. Spróbuj ponownie za chwilę.",
      "chat.err.generic": "Coś poszło nie tak. Spróbuj ponownie.",
      "chat.err.server": "Połączenie zostało przerwane. Wyślij wiadomość ponownie.",
      "chat.err.blocked": "Nie udało się połączyć z serwerem. Jeśli masz włączony VPN lub proxy — wyłącz go i wyślij wiadomość ponownie.",
      "chat.err.nobackend": "Usługa jest chwilowo niedostępna. Spróbuj ponownie później.",
      "chat.think.live": "Myślę…",
      "chat.think.done": "Jak myślałam",
      "product.open": "Otwórz", "product.school": "Szkoła doktora Szurowa",
      "sub.badge": "Pierwszy dzień bezpłatnie", "sub.title": "Pełny dostęp do Kiry", "sub.period": "/ miesiąc",
      "sub.features.1": "Nieograniczona anonimowa rozmowa 24/7",
      "sub.features.2": "Ekspercka analiza jak u psychologa-addyktologa",
      "sub.features.3": "Wsparcie przy uzależnieniu, współuzależnieniu, lęku",
      "sub.features.4": "Dobór formatu pomocy i skierowanie do klinik Szurowa",
      "sub.cta": "Rozpocznij próbny dzień",
      "sub.legal": "Klikając, zgadzasz się z warunkami i zastrzeżeniem medycznym. Kira nie zastępuje lekarza. Nagłe przypadki — 112 / 103.",
      "ob.who.q": "Kto potrzebuje pomocy?", "ob.who.hint": "Zostanie to między nami — anonimowo i poufnie.",
      "ob.who.self": "Ja", "ob.who.relative": "Bliska osoba", "ob.who.psychiatry": "Lęk, depresja, sen",
      "ob.concern.q": "Co najbardziej niepokoi?", "ob.concern.hint": "Możesz doprecyzować w rozmowie — to tylko początek.",
      "ob.name.q": "Jak mam się do Ciebie zwracać?", "ob.name.hint": "Opcjonalnie — możesz zostawić puste.", "ob.name.ph": "Imię",
      "ob.name.go": "Rozpocznij rozmowę", "ob.skip": "Pomiń",
      "concern.alcohol": "Alkohol", "concern.drugs": "Narkotyki", "concern.both": "Oboje",
      "concern.behavior": "Gry / zachowanie", "concern.unknown": "Jeszcze nie wiem",
      "concern.anxiety": "Lęk", "concern.depression": "Depresja",
      "concern.sleep": "Problemy ze snem", "concern.panic": "Ataki paniki", "concern.other": "Inne",
      "chip.psychiatry.1": "Ciągły lęk i zły sen", "chip.psychiatry.2": "Chyba mam depresję", "chip.psychiatry.3": "Ataki paniki — co robić?",
      "chip.relative.1": "Bliska osoba zażywa", "chip.relative.2": "Jak rozmawiać, nie odpychając?", "chip.relative.3": "Co powinni robić bliscy?",
      "chip.self.1": "Trudno kontrolować używanie", "chip.self.2": "Jak rozpoznać uzależnienie?", "chip.self.3": "Ciągłe głody i nawroty",
      "greet.prefix": "Dzień dobry", "greet.name_prefix": "Dzień dobry,", "greet.intro": "Jestem Kirą, asystentem AI szkoły doktora Szurowa.",
      "greet.psychiatry.concern": "Rozumiem — niepokoi Cię {c}. To trudne nieść samemu, dobrze że postanowiłeś/-aś porozmawiać. Powiedz, co się dzieje i od jak dawna — pomogę.",
      "greet.psychiatry.default": "Cieszę się, że postanowiłeś/-aś porozmawiać o swoim stanie. Powiedz, co najbardziej niepokoi — pomogę.",
      "greet.addiction.concern": "Widzę, że {w} potrzebuje pomocy, a niepokoi {c}. To niełatwy temat — tu możesz mówić szczerze, bez oceniania. Powiedz, co teraz się dzieje.",
      "greet.addiction.default": "To niełatwy temat — tu możesz mówić szczerze, bez oceniania. Powiedz, co dzieje się z {w} — pomogę.",
      "greet.for.self": "Ciebie", "greet.for.relative": "bliskiej osoby",
      "concern.label.alcohol": "alkohol", "concern.label.drugs": "używanie substancji", "concern.label.both": "używanie",
      "concern.label.behavior": "zachowanie uzależniające", "concern.label.anxiety": "lęk",
      "concern.label.depression": "obniżony nastrój", "concern.label.sleep": "sen",
      "concern.label.panic": "ataki paniki", "concern.label.other": "Twój stan",
      "lead.open": "Zostaw numer", "lead.title": "Zostaw numer",
      "lead.hint": "Menedżer zadzwoni w dogodnym czasie. Bez linków do płatności — najpierw wyjaśnimy sytuację.",
      "lead.name": "Imię", "lead.phone": "Telefon", "lead.time": "Kiedy wygodnie zadzwonić",
      "lead.time.ph": "np. dziś po 18:00",
      "lead.consent": "Wyrażam zgodę na telefon od menedżera na ten numer",
      "lead.submit": "Wyślij", "lead.ok": "Dziękujemy! Menedżer oddzwoni w podanym czasie.",
      "lead.err": "Nie udało się wysłać. Sprawdź numer i zgodę.",
      "lead.err.phone": "Podaj numer telefonu", "lead.err.consent": "Wymagana zgoda na telefon",
      "chat.you": "Ty",
    },
    es: {
      "meta.title": "Kira — asistente IA del Dr. Shurov",
      "meta.description": "Kira es una asistente IA anónima, psicóloga-adictóloga entrenada por el Dr. Vasily Shurov. Ayuda con adicciones, ansiedad y depresión. Anónimo, 24/7.",
      "nav.doctor": "Doctor", "nav.benefits": "Funciones", "nav.pricing": "Funciones", "nav.start": "Encontrar ayuda",
      "hero.eyebrow": "Selección de ayuda · escuela del Dr. Shurov", "hero.title": "Hola,<br>soy&nbsp;Kira",
      "hero.sub": "Te ayudo a elegir el formato de ayuda — consulta, programa o apoyo de la clínica. Anónimo, sin juicios, 24/7. Como el bot de Telegram, pero en la web y en varios idiomas.",
      "hero.cta.start": "Encontrar ayuda", "hero.cta.pricing": "Por dónde empezar",
      "ways.eyebrow": "Por dónde empezar",
      "ways.self.title": "Tengo una adicción", "ways.self.desc": "Entenderemos qué pasa y planificaremos el primer paso.",
      "ways.relative.title": "Mi ser querido consume", "ways.relative.desc": "Apoyo para familias y codependientes.",
      "ways.psychiatry.title": "Ansiedad, depresión, estado", "ways.psychiatry.desc": "Psiquiatría: te ayudaré a entender y encontrar el formato de ayuda adecuado.",
      "doctor.name": "Vasily Alexandrovich Shurov", "doctor.role": "Psiquiatra-narcólogo · más de 20 años de práctica",
      "doctor.facts.1": "Fundador de la clínica Primer Paso, centros de rehabilitación y Escuela Online",
      "doctor.facts.2": "Ha ayudado a más de 10.000 familias", "doctor.facts.3": "Creador de los suplementos Bioiboro",
      "doctor.facts.4": "Fundador de la fundación benéfica Elige la Vida",
      "doctor.facts.5": "Conferenciante y experto en medios", "doctor.facts.6": "Presentador de Estrellas bajo el gotero",
      "doctor.video.eyebrow": "Mensaje en video", "doctor.video.cap": "Mensaje personal en video del Dr. Shurov",
      "benefits.title": "Qué obtienes",
      "benefits.1": "Conversación anónima 24/7", "benefits.2": "Empezar sin llamar, sin vergüenza ni miedo",
      "benefits.3": "Análisis cuidadoso de tu situación", "benefits.4": "Ayuda con adicción y codependencia",
      "benefits.5": "Apoyo para familiares", "benefits.6": "Respuestas sobre ansiedad, depresión y psiquiatría",
      "benefits.7": "Te sugeriré el formato de ayuda adecuado", "benefits.8": "Derivación a las clínicas del Dr. Shurov",
      "benefits.quote": "A veces el paso más difícil no es el tratamiento, sino la primera conversación honesta. Kira fue creada para que esa conversación sea más fácil.",
      "benefits.cta": "Encontrar ayuda",
      "legal.text": "Kira no reemplaza a un médico, no diagnostica ni presta servicios médicos. En caso de emergencia — <b>112</b> o <b>103</b>.",
      "footer.privacy": "Política de privacidad", "footer.offer": "Oferta pública",
      "footer.consent": "Consentimiento de tratamiento de datos",
      "footer.consent3": "Consentimiento para ceder datos a terceros",
      "footer.mailing": "Consentimiento de envíos publicitarios", "footer.terms": "Términos de servicio",
      "footer.refund": "Sobre el servicio",
      "footer.legal": "Información legal", "footer.contacts": "Contacto", "footer.disclaimer": "Aviso médico",
      "footer.sos": "Emergencias: <b>112</b> o <b>103</b>", "footer.copy": "© Escuela Online del Dr. Shurov",
      "legal.close": "Cerrar", "lead.consent.link": "Texto de consentimiento y política",
      "tabbar.home": "Inicio", "tabbar.doctor": "Doctor", "tabbar.pricing": "Funciones", "tabbar.chat": "Chat",
      "chat.name": "Kira", "chat.newChat": "Nueva conversación", "chat.conversation": "Conversación",
      "chat.delete": "Eliminar", "chat.quickStart": "Inicio rápido",
      "chat.quick.self": "Tengo dificultades con la adicción", "chat.quick.relative": "Me preocupa un ser querido",
      "chat.quick.psychiatry": "Ansiedad, depresión, sueño", "chat.quick.pricing": "Por dónde empezar",
      "chat.online": "Kira está en línea",
      "profile.guest": "Invitado", "profile.temp": "Cuenta temporal", "profile.id": "ID",
      "profile.copy": "Copiar ID", "profile.copied": "Copiado",
      "profile.lang": "Idioma", "profile.disclaimer": "Aviso médico",
      "profile.delete": "Eliminar cuenta",
      "profile.delete.confirm": "¿Borrar chats y perfil locales? El historial en el servidor se conserva. Volverás al inicio.",
      "chat.mode.expert": "Conversación", "chat.mode.school": "Encontrar ayuda",
      "chat.placeholder": "Escríbele a Kira…", "chat.note": "Kira es IA y no reemplaza a un médico. Emergencias — 103 o 112.",
      "chat.err.retry": "No se pudo obtener respuesta. Inténtalo de nuevo en un momento.",
      "chat.err.generic": "Algo salió mal. Inténtalo de nuevo.",
      "chat.err.server": "La conexión se interrumpió. Envía el mensaje de nuevo.",
      "chat.err.blocked": "No se pudo conectar con el servidor. Si tienes una VPN o proxy activo, desactívalo y envía el mensaje de nuevo.",
      "chat.err.nobackend": "El servicio no está disponible temporalmente. Inténtalo más tarde.",
      "chat.think.live": "Pensando…",
      "chat.think.done": "Cómo lo pensé",
      "product.open": "Abrir", "product.school": "Escuela del Dr. Shurov",
      "sub.badge": "Primer día gratis", "sub.title": "Acceso completo a Kira", "sub.period": "/ mes",
      "sub.features.1": "Conversación anónima ilimitada 24/7",
      "sub.features.2": "Análisis experto como psicóloga-adictóloga",
      "sub.features.3": "Apoyo con adicción, codependencia y ansiedad",
      "sub.features.4": "Selección de formato de ayuda y derivación a clínicas",
      "sub.cta": "Iniciar día de prueba",
      "sub.legal": "Al hacer clic, aceptas los términos y el aviso médico. Kira no reemplaza a un médico. Emergencias — 112 / 103.",
      "ob.who.q": "¿Quién necesita ayuda?", "ob.who.hint": "Esto quedará entre nosotros — anónimo y confidencial.",
      "ob.who.self": "Yo", "ob.who.relative": "Un ser querido", "ob.who.psychiatry": "Ansiedad, depresión, sueño",
      "ob.concern.q": "¿Qué te preocupa más?", "ob.concern.hint": "Puedes aclarar en la conversación — esto es solo el comienzo.",
      "ob.name.q": "¿Cómo debo llamarte?", "ob.name.hint": "Opcional — puedes dejarlo en blanco.", "ob.name.ph": "Nombre",
      "ob.name.go": "Iniciar conversación", "ob.skip": "Omitir",
      "concern.alcohol": "Alcohol", "concern.drugs": "Drogas", "concern.both": "Ambos",
      "concern.behavior": "Juegos / conducta", "concern.unknown": "Aún no sé",
      "concern.anxiety": "Ansiedad", "concern.depression": "Depresión",
      "concern.sleep": "Problemas de sueño", "concern.panic": "Ataques de pánico", "concern.other": "Otro",
      "chip.psychiatry.1": "Ansiedad constante y mal sueño", "chip.psychiatry.2": "Creo que tengo depresión", "chip.psychiatry.3": "Ataques de pánico — ¿qué hacer?",
      "chip.relative.1": "Mi ser querido consume", "chip.relative.2": "¿Cómo hablar sin alejarlo?", "chip.relative.3": "¿Qué deben hacer los familiares?",
      "chip.self.1": "Difícil controlar el consumo", "chip.self.2": "¿Cómo saber si es adicción?", "chip.self.3": "Antojos constantes y recaídas",
      "greet.prefix": "Hola", "greet.name_prefix": "Hola,", "greet.intro": "Soy Kira, psicóloga-adictóloga IA de la escuela del Dr. Shurov.",
      "greet.psychiatry.concern": "Entiendo — te preocupa {c}. Es difícil cargarlo solo, y es bueno que hayas decidido hablar. Cuéntame qué pasa y desde cuándo — te ayudaré.",
      "greet.psychiatry.default": "Me alegra que hayas decidido hablar sobre cómo te sientes. Cuéntame qué te preocupa más — te ayudaré.",
      "greet.addiction.concern": "Veo que {w} necesita ayuda, y que {c} es una preocupación. No es fácil hablar de esto — aquí puedes ser honesto/a, sin juicios. Cuéntame qué está pasando ahora.",
      "greet.addiction.default": "No es fácil hablar de esto — aquí puedes ser honesto/a, sin juicios. Cuéntame qué está pasando con {w} — te ayudaré.",
      "greet.for.self": "ti", "greet.for.relative": "tu ser querido",
      "concern.label.alcohol": "el alcohol", "concern.label.drugs": "el consumo de sustancias", "concern.label.both": "el consumo",
      "concern.label.behavior": "la conducta adictiva", "concern.label.anxiety": "la ansiedad",
      "concern.label.depression": "el estado de ánimo deprimido", "concern.label.sleep": "el sueño",
      "concern.label.panic": "los ataques de pánico", "concern.label.other": "tu estado",
      "lead.open": "Dejar número", "lead.title": "Dejar número",
      "lead.hint": "Un manager llamará a una hora conveniente. Sin enlaces de pago — primero aclaramos la situación.",
      "lead.name": "Nombre", "lead.phone": "Teléfono", "lead.time": "Mejor hora para llamar",
      "lead.time.ph": "p. ej. hoy después de las 18:00",
      "lead.consent": "Acepto que un manager pueda llamar a este número",
      "lead.submit": "Enviar", "lead.ok": "¡Gracias! Un manager llamará a la hora indicada.",
      "lead.err": "No se pudo enviar. Revisa el teléfono y el consentimiento.",
      "lead.err.phone": "Indica un teléfono", "lead.err.consent": "Se requiere consentimiento para llamar",
      "chat.you": "Tú",
    },
  };

  // ─── Хранилище ───
  const LS = { device: "kira_sale_device_id", profile: "kira_sale_profile", history: "kira_sale_history", mode: "kira_sale_mode" };
  const load = (k, d) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  // ─── i18n (запуск Sale: только русский) ───
  const SUPPORTED_LANGS = ["ru"];
  const LANG_META = { ru: { flag: "🇷🇺", name: "Русский" } };

  // Старые /en/, /pl/… → сразу на корень.
  if (/^\/(en|uk|pl|es)(?:\/|$)/i.test(location.pathname || "/")) {
    location.replace("/" + (location.hash || ""));
  }

  function pathForLang() { return "/"; }
  function navigateToLang() { return false; }

  let currentLang = "ru";
  save("kira_sale_lang", "ru");

  function t(key) { return (TRANSLATIONS[currentLang] || TRANSLATIONS.ru)[key] || (TRANSLATIONS.ru[key] || key); }
  const NEW_CHAT_MARKER = "__new__";
  function defaultTitleVariants() {
    return SUPPORTED_LANGS.map((l) => (TRANSLATIONS[l] || {})["chat.newChat"]).filter(Boolean)
      .concat(["Новый разговор", NEW_CHAT_MARKER]);
  }
  function isDefaultChatTitle(title) {
    return !title || defaultTitleVariants().includes(title);
  }
  function displayChatTitle(chat) {
    if (!chat || isDefaultChatTitle(chat.title)) return t("chat.newChat");
    return chat.title;
  }
  function applyLang(lang, manual) {
    lang = "ru";
    if (manual && navigateToLang(lang)) return;
    currentLang = "ru"; save("kira_sale_lang", "ru");
    if (manual) save("kira_sale_lang_manual", true);
    document.documentElement.lang = "ru";
    // Обновить тексты data-i18n
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n; const val = t(key);
      if (val !== undefined) el.innerHTML = val;
    });
    // Обновить placeholder
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder; const val = t(key);
      if (val !== undefined) el.placeholder = val;
    });
    // aria-label с переводом
    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria; const val = t(key);
      if (val !== undefined) el.setAttribute("aria-label", val);
    });
    // Meta title / description (для вкладки; OG у краулера берётся из статичного HTML URL)
    const titleEl = document.querySelector("title");
    if (titleEl) titleEl.textContent = t("meta.title");
    const descEl = document.querySelector("meta[name=description]");
    if (descEl) descEl.setAttribute("content", t("meta.description"));
    // Обновить метку и флаг в кнопке языка + активный пункт в меню
    const meta = LANG_META[lang] || LANG_META.ru;
    const flagEl = $("#langFlag"); if (flagEl) flagEl.textContent = meta.flag;
    const langCur = $("#langCur"); if (langCur) langCur.textContent = lang.toUpperCase();
    $$("#langMenu button[data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    if (typeof syncLeadBtn === "function") syncLeadBtn();
    // Логотип с корня сайта (языковые URL /pl/ не должны ломать пути)
    const logoSrc = lang === "ru" ? "/logo_nav.webp" : "/eng_logo.jpg";
    $$(".brand-logo, .chat-logo").forEach((el) => { if (el.getAttribute("src") !== logoSrc) el.setAttribute("src", logoSrc); });
    // Нельзя звать renderChatList здесь напрямую: при первом applyLang chatList ещё в TDZ.
    if (typeof onLangApplied === "function") onLangApplied();
  }
  // Хук после готовности UI чата (назначается ниже). Пока — no-op.
  let onLangApplied = () => {};
  // Инициализировать переводы при загрузке (язык — URL / сохранённый выбор / автоопределение)
  applyLang(currentLang);

  function deviceId() {
    let id = load(LS.device, "");
    if (!id) { id = (crypto.randomUUID && crypto.randomUUID()) || "dev-" + Math.random().toString(36).slice(2); save(LS.device, id); }
    return id;
  }
  const DEVICE = deviceId();

  // Источник трафика: ?src=vk или ?utm_source=vk — first-touch в localStorage.
  // Хвост guide/web/webinar — регистрация на эфир. Текст должен совпадать с webinar.js.
  const TRAFFIC_KEY = "kira_sale_traffic_source";
  const GUIDE_TOKENS = new Set(["web", "webinar", "wb", "guide", "gid", "pdf"]);
  const WEBINAR_INTRO =
    "Регистрация на вебинар «Как перестать повторять сценарии зависимости и начать менять свою жизнь?»\n\n" +
    "24 декабря в 19:00 его проведут Кирилл Богомолов и Юлия Блинова, " +
    "психологи онлайн-школы доктора Шурова.\n\n" +
    "Разберём знакомое обещание «в следующий раз всё будет иначе»: " +
    "что делать, если это про вас, и как говорить с близким, если это про него.\n\n" +
    "Чтобы я зарегистрировала вас и прислала персональную ссылку, " +
    "напишите имя, e-mail и номер телефона.\n\n" +
    "Начнём с имени. Как к вам обращаться?";
  const WEBINAR_WHO = "Для кого вы пришли на вебинар?";
  const GUIDE_PDF_NAME = "Как уговорить зависимого на лечение.pdf";
  function isGuideSource(raw) {
    const s = String(raw || "").trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^[_-]+|[_-]+$/g, "");
    if (!s) return false;
    return s.split(/[_-]+/).some((tok) => GUIDE_TOKENS.has(tok));
  }
  function captureTrafficSource() {
    let guideClick = false;
    try {
      const sp = new URLSearchParams(location.search);
      const raw = sp.get("src") || sp.get("utm_source") || "";
      // Точку в дате не выкидываем: ?src=yappy_13.10 должен доехать до сервера как есть.
      const norm = String(raw).trim().toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9_.\-/]/g, "").slice(0, 48);
      if (norm) {
        guideClick = isGuideSource(norm);
        const prev = load(TRAFFIC_KEY, "");
        if (!prev || guideClick) save(TRAFFIC_KEY, norm);
        // Гайд-ссылку не чистим: иначе при старом кэше хвост пропадает, а чат не открывается.
        if (!guideClick && (sp.has("src") || sp.has("utm_source"))) {
          sp.delete("src");
          sp.delete("utm_source");
          const q = sp.toString();
          const clean = location.pathname + (q ? `?${q}` : "") + location.hash;
          history.replaceState(null, "", clean);
        }
      }
      return { source: load(TRAFFIC_KEY, "") || norm || "", guideClick };
    } catch {
      return { source: load(TRAFFIC_KEY, "") || "", guideClick: false };
    }
  }
  const TRAFFIC = captureTrafficSource();
  const TRAFFIC_SOURCE = TRAFFIC.source;
  const GUIDE_CLICK = TRAFFIC.guideClick;
  const uid = () => (crypto.randomUUID && crypto.randomUUID()) || ("c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
  let profile = load(LS.profile, null);
  let mode = "school"; // Sale: только подбор

  // Мульти-чаты (как в ChatGPT)
  let chats = load("kira_sale_chats", null);
  let currentId = load("kira_sale_current", null);
  if (!Array.isArray(chats)) {
    const old = load(LS.history, []);
    chats = [];
    if (old && old.length) {
      const fu = old.find((m) => m.role === "user");
      chats.push({ id: uid(), title: fu ? fu.content.slice(0, 42) : NEW_CHAT_MARKER, mode: mode, profile: profile, messages: old, ts: Date.now() });
      currentId = chats[0].id;
    }
    save("kira_sale_chats", chats); save("kira_sale_current", currentId);
  }
  const saveChats = () => { save("kira_sale_chats", chats.slice(0, 40)); save("kira_sale_current", currentId); };
  const curChat = () => chats.find((c) => c.id === currentId) || null;
  const curMsgs = () => { const c = curChat(); return c ? c.messages : []; };

  // ─── Элементы ───
  const chatWrap = $("#chatWrap"), chatScroll = $("#chatScroll"), messagesEl = $("#messages");
  const input = $("#input"), sendBtn = $("#send");
  const onboarding = $("#onboarding"), obBody = $("#obBody"), obProgress = $("#obProgress");
  const subModal = $("#subModal"), chipsEl = $("#chips");
  const chatSide = $("#chatSide"), chatBackdrop = $("#chatBackdrop"), chatList = $("#chatList");
  let busy = false;

  // ─── Оверлеи ───
  const lock = () => document.body.classList.add("locked");
  const unlock = () => {
    const sheetOpen = document.querySelector(".sheet.open");
    if (!chatWrap.classList.contains("open") && !sheetOpen) document.body.classList.remove("locked");
  };
  function openSheet(el) { el.classList.add("open"); el.setAttribute("aria-hidden", "false"); lock(); }
  function closeSheet(el) { el.classList.remove("open"); el.setAttribute("aria-hidden", "true"); unlock(); }

  // ═══════════ ЛЕНДИНГ ═══════════
  $$("[data-topic]").forEach((b) => b.addEventListener("click", () => startOnboarding(b.dataset.topic)));
  $("#navStart").addEventListener("click", () => startOnboarding(null));
  $("#heroStart").addEventListener("click", () => startOnboarding(null));
  $("#benefitsCta").addEventListener("click", () => startOnboarding(null));

  // ─── Навигация: шапка + мобильный таб-бар ───
  const nav = $("#nav"), tabbar = $("#tabbar");
  function goSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function openChatEntry() {
    if (GUIDE_CLICK || (curChat() && curChat().guide)) openChat(false);
    else if (chats.length || profile) openChat(false);
    else startOnboarding(null);
  }
  $$(".tabbar-item").forEach((b) => b.addEventListener("click", () => {
    const go = b.dataset.go;
    $$(".tabbar-item").forEach((x) => x.classList.toggle("active", x === b));
    if (go === "top") goSection("top");
    else if (go === "doctor") goSection("doctor");
    else if (go === "benefits") goSection("benefits");
    else if (go === "chat") openChatEntry();
  }));

  // Скрытие шапки/таб-бара при скролле вниз, показ — при скролле вверх
  let lastY = window.scrollY, ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY, down = y > lastY && y > 120;
      nav.classList.toggle("hidden", down);
      tabbar.classList.toggle("hidden", down);
      lastY = y; ticking = false;
    });
  }, { passive: true });

  // Переключатель языков скрыт (Sale = только RU).
  const langBtn = $("#langBtn"), langMenu = $("#langMenu");
  if (langBtn) langBtn.hidden = true;
  if (langMenu) langMenu.hidden = true;

  // Подписка в Sale не используется — CTA ведут сразу в онбординг/чат.
  function openSub() { startOnboarding(null); }

  // ═══════════ ОНБОРДИНГ (iOS-карточки) ═══════════
  const draft = {};
  let steps = [], stepIdx = 0;

  function startOnboarding(topic) {
    draft.topic = topic || null;
    draft.who = topic === "relative" ? "relative" : (topic === "self" || topic === "psychiatry" ? "self" : null);
    draft.category = topic === "psychiatry" ? "psychiatry" : (topic ? "addiction" : null);
    draft.concern = null; draft.name = "";
    steps = buildSteps(); stepIdx = 0;
    openSheet(onboarding);
    renderStep();
  }

  function buildSteps() {
    const s = [];
    if (!draft.who) s.push("who");
    s.push("concern");
    s.push("name");
    return s;
  }

  function concernOptions() {
    const cat = draft.category || (draft.who === "psychiatry" ? "psychiatry" : "addiction");
    if (cat === "psychiatry") return [
      { v: "anxiety", l: t("concern.anxiety") }, { v: "depression", l: t("concern.depression") },
      { v: "sleep", l: t("concern.sleep") }, { v: "panic", l: t("concern.panic") },
      { v: "other", l: t("concern.other") },
    ];
    return [
      { v: "alcohol", l: t("concern.alcohol") }, { v: "drugs", l: t("concern.drugs") },
      { v: "both", l: t("concern.both") }, { v: "behavior", l: t("concern.behavior") },
      { v: "unknown", l: t("concern.unknown") },
    ];
  }

  function renderStep() {
    const key = steps[stepIdx];
    obProgress.innerHTML = steps.map((_, i) => `<i class="${i <= stepIdx ? "active" : ""}"></i>`).join("");

    if (key === "who") {
      obBody.innerHTML = `
        <h3 class="ob-q">${esc(t("ob.who.q"))}</h3>
        <p class="ob-hint">${esc(t("ob.who.hint"))}</p>
        <div class="ob-options">
          ${optRow("self", t("ob.who.self"))}
          ${optRow("relative", t("ob.who.relative"))}
          ${optRow("psychiatry", t("ob.who.psychiatry"))}
        </div>
        <button class="ob-skip" id="obSkip">${esc(t("ob.skip"))}</button>`;
      obBody.querySelectorAll(".ob-opt").forEach((r) => r.addEventListener("click", () => {
        const v = r.dataset.v;
        if (v === "psychiatry") { draft.who = "self"; draft.category = "psychiatry"; }
        else { draft.who = v; draft.category = "addiction"; }
        advance();
      }));
    } else if (key === "concern") {
      obBody.innerHTML = `
        <h3 class="ob-q">${esc(t("ob.concern.q"))}</h3>
        <p class="ob-hint">${esc(t("ob.concern.hint"))}</p>
        <div class="ob-options">${concernOptions().map((o) => optRow(o.v, o.l)).join("")}</div>
        <button class="ob-skip" id="obSkip">${esc(t("ob.skip"))}</button>`;
      obBody.querySelectorAll(".ob-opt").forEach((r) => r.addEventListener("click", () => { draft.concern = r.dataset.v; advance(); }));
    } else {
      obBody.innerHTML = `
        <h3 class="ob-q">${esc(t("ob.name.q"))}</h3>
        <p class="ob-hint">${esc(t("ob.name.hint"))}</p>
        <div class="ob-field">
          <input class="ob-input" id="obName" type="text" maxlength="40" placeholder="${esc(t("ob.name.ph"))}" autocomplete="given-name" />
          <button class="ob-next" id="obGo">${esc(t("ob.name.go"))}</button>
        </div>`;
      const nm = $("#obName");
      const go = () => { draft.name = (nm.value || "").trim().slice(0, 40); finishOnboarding(); };
      $("#obGo").addEventListener("click", go);
      nm.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } });
      setTimeout(() => nm.focus(), 60);
    }
    const skip = $("#obSkip");
    if (skip) skip.addEventListener("click", advance);
  }

  const optRow = (v, l) => `<button class="ob-opt" data-v="${v}"><span>${l}</span><svg class="chev" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M9 6l6 6-6 6z"/></svg></button>`;

  function advance() {
    if (stepIdx < steps.length - 1) { stepIdx++; renderStep(); }
    else finishOnboarding();
  }

  function finishOnboarding() {
    profile = {
      who: draft.who || "self",
      category: draft.category || "addiction",
      concern: draft.concern || null,
      name: draft.name || "",
    };
    save(LS.profile, profile);
    if (typeof syncProfileUI === "function") syncProfileUI();
    closeSheet(onboarding);
    openChat(true);
  }

  $("#obClose").addEventListener("click", () => closeSheet(onboarding));

  // ═══════════ ЧАТ ═══════════
  function openChatUI() {
    chatWrap.classList.add("open");
    chatWrap.setAttribute("aria-hidden", "false");
    document.body.classList.add("chat-open");
    lock();
    fitViewport();
  }
  function closeChat() {
    chatWrap.classList.remove("open");
    chatWrap.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked", "chat-open");
    closeDrawer();
    chatWrap.style.top = "";
    chatWrap.style.height = "";
    chatWrap.style.bottom = "";
  }

  // Клавиатура iOS: чат ровно в видимой области (над клавиатурой), без щели снизу
  let vvRaf = 0;
  function fitViewport() {
    const vv = window.visualViewport;
    if (!vv || !chatWrap.classList.contains("open")) return;
    chatWrap.style.top = (vv.offsetTop || 0) + "px";
    chatWrap.style.height = vv.height + "px";
    chatWrap.style.bottom = "auto";
    if (chatScroll) chatScroll.scrollTop = chatScroll.scrollHeight;
  }
  function scheduleFitViewport() {
    if (vvRaf) return;
    vvRaf = requestAnimationFrame(() => {
      vvRaf = 0;
      fitViewport();
    });
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", scheduleFitViewport);
    window.visualViewport.addEventListener("scroll", scheduleFitViewport, { passive: true });
  }

  function openChat(fresh) {
    openChatUI();
    if (fresh || !chats.length) { newConversation(profile, GUIDE_CLICK ? { guide: true } : null); return; }
    const c = curChat() || chats[0];
    currentId = c.id; profile = c.profile || profile; mode = c.mode || mode;
    renderMessages(); setMode(mode); renderChatList(); updateChips(); input.focus();
    if (typeof syncLeadBtn === "function") syncLeadBtn();
  }

  // Новый разговор (+ приветствие). seed — частичный профиль для быстрых кнопок.
  function newConversation(seed, opts) {
    if (seed) profile = Object.assign({ who: "self", category: "addiction", concern: null, name: (profile && profile.name) || "" }, seed);
    if (!profile) profile = { who: "self", category: "addiction", concern: null, name: "" };
    save(LS.profile, profile);
    if (typeof syncProfileUI === "function") syncProfileUI();
    const c = { id: uid(), title: NEW_CHAT_MARKER, mode: mode, profile: profile, messages: [], ts: Date.now(), guide: Boolean(opts && opts.guide) };
    chats.unshift(c); currentId = c.id;
    messagesEl.innerHTML = "";
    setMode(mode);
    if (c.guide) greetGuide();
    else greet();
    saveChats(); renderChatList(); updateChips(); closeDrawer();
    if (typeof syncLeadBtn === "function") syncLeadBtn();
    input.value = ""; autoGrow(); openChatUI(); input.focus();
  }

  function switchChat(id) {
    const c = chats.find((x) => x.id === id); if (!c) return;
    currentId = id; profile = c.profile || profile; mode = c.mode || mode;
    save(LS.profile, profile); save("kira_sale_current", id);
    renderMessages(); setMode(mode); renderChatList(); updateChips(); closeDrawer(); input.focus();
    if (typeof syncLeadBtn === "function") syncLeadBtn();
  }

  function deleteChat(id) {
    chats = chats.filter((c) => c.id !== id);
    if (currentId === id) currentId = chats[0] ? chats[0].id : null;
    saveChats();
    if (!chats.length) { newConversation(profile); return; }
    switchChat(currentId);
  }

  function renderMessages() {
    messagesEl.innerHTML = "";
    curMsgs().forEach((m) => addMessage(m.role === "user" ? "user" : "kira", m.content, m));
    stick();
  }

  function renderChatList() {
    const titleEl = $("#chatTitle");
    if (titleEl) titleEl.textContent = curChat() ? displayChatTitle(curChat()) : t("chat.name");
    if (!chatList) return;
    chatList.innerHTML = chats.map((c) => `
      <div class="chat-item ${c.id === currentId ? "active" : ""}" data-id="${c.id}" role="button" tabindex="0">
        <span class="chat-item-t">${esc(displayChatTitle(c) || t("chat.conversation"))}</span>
        <span class="chat-item-del" data-del="${c.id}" title="${esc(t("chat.delete"))}" aria-label="${esc(t("chat.delete"))}">✕</span>
      </div>`).join("");
    chatList.querySelectorAll(".chat-item").forEach((el) => el.addEventListener("click", (e) => {
      if (e.target.closest("[data-del]")) return; switchChat(el.dataset.id);
    }));
    chatList.querySelectorAll("[data-del]").forEach((el) => el.addEventListener("click", (e) => {
      e.stopPropagation(); deleteChat(el.dataset.del);
    }));
  }
  onLangApplied = () => { renderChatList(); syncProfileUI(); };

  // ─── Шторка / сайдбар ───
  function openDrawer() { chatSide.classList.add("open"); chatBackdrop.classList.add("show"); }
  function closeDrawer() {
    chatSide.classList.remove("open");
    chatBackdrop.classList.remove("show");
    closeProfileMenu();
  }
  $("#chatMenu").addEventListener("click", openDrawer);
  $("#chatBackdrop").addEventListener("click", closeDrawer);
  $("#sideClose").addEventListener("click", closeDrawer);
  $("#chatNew").addEventListener("click", () => newConversation(null));
  $("#chatNewTop").addEventListener("click", () => newConversation(null));

  // ─── Профиль внизу шторки (как ChatGPT): ID + язык + дисклеймер + wipe ───
  const profileBtn = $("#profileBtn");
  const profileMenu = $("#profileMenu");
  const profileLangList = $("#profileLangList");
  const profileLangBtn = $("#profileLangBtn");
  if (profileLangBtn) profileLangBtn.hidden = true;

  function shortDeviceId() {
    return String(DEVICE || "").replace(/-/g, "").slice(0, 8).toUpperCase() || "————————";
  }
  function profileInitials() {
    const name = (profile && profile.name && String(profile.name).trim()) || "";
    if (name) {
      const parts = name.split(/\s+/).filter(Boolean);
      const a = (parts[0] && parts[0][0]) || "";
      const b = (parts[1] && parts[1][0]) || (parts[0] && parts[0][1]) || "";
      return (a + b).toUpperCase() || "K";
    }
    return "K";
  }
  function profileDisplayName() {
    const name = profile && profile.name && String(profile.name).trim();
    return name || t("profile.guest");
  }
  function syncProfileUI() {
    const initials = profileInitials();
    const name = profileDisplayName();
    const short = shortDeviceId();
    ["profileAvatar", "profileAvatarBig"].forEach((id) => {
      const el = $("#" + id);
      if (el) el.textContent = initials;
    });
    ["profileName", "profileMenuName"].forEach((id) => {
      const el = $("#" + id);
      if (el) el.textContent = name;
    });
    const shortEl = $("#profileIdShort");
    if (shortEl) shortEl.textContent = short;
    const fullEl = $("#profileIdFull");
    if (fullEl) fullEl.textContent = DEVICE;
    const langCur = $("#profileLangCur");
    if (langCur) langCur.textContent = String(currentLang || "ru").toUpperCase();
    if (profileLangList && !profileLangList.hidden) renderProfileLangList();
  }
  function closeProfileMenu() {
    if (!profileMenu) return;
    profileMenu.hidden = true;
    if (profileBtn) profileBtn.setAttribute("aria-expanded", "false");
    if (profileLangList) profileLangList.hidden = true;
    if (profileLangBtn) profileLangBtn.setAttribute("aria-expanded", "false");
  }
  function openProfileMenu() {
    if (!profileMenu) return;
    syncProfileUI();
    profileMenu.hidden = false;
    if (profileBtn) profileBtn.setAttribute("aria-expanded", "true");
  }
  function toggleProfileMenu() {
    if (!profileMenu) return;
    if (profileMenu.hidden) openProfileMenu();
    else closeProfileMenu();
  }
  function renderProfileLangList() {
    if (!profileLangList) return;
    profileLangList.innerHTML = SUPPORTED_LANGS.map((lang) => {
      const meta = LANG_META[lang] || { flag: "", name: lang };
      const active = lang === currentLang ? " active" : "";
      return `<button type="button" data-set-lang="${lang}" class="${active.trim()}"><span class="lang-flag">${meta.flag}</span> ${esc(meta.name)}</button>`;
    }).join("");
    profileLangList.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(btn.getAttribute("data-set-lang"));
        closeProfileMenu();
      });
    });
  }
  function wipeLocalAccount() {
    // deviceId НЕ трогаем — в БД тот же пользователь; чистим только локальный UX
    try {
      localStorage.removeItem("kira_sale_chats");
      localStorage.removeItem("kira_sale_current");
      localStorage.removeItem("kira_sale_profile");
      localStorage.removeItem("kira_sale_history");
      localStorage.removeItem("kira_sale_mode");
    } catch { /* ignore */ }
    chats = [];
    currentId = null;
    profile = null;
    if (messagesEl) messagesEl.innerHTML = "";
    if (chipsEl) { chipsEl.innerHTML = ""; chipsEl.style.display = "none"; }
    closeProfileMenu();
    closeDrawer();
    closeChat();
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch { window.scrollTo(0, 0); }
  }
  if (profileBtn) profileBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleProfileMenu();
  });
  if (profileMenu) profileMenu.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("click", (e) => {
    const wrap = $("#profileWrap");
    if (wrap && !wrap.contains(e.target)) closeProfileMenu();
  });
  const profileCopyId = $("#profileCopyId");
  if (profileCopyId) profileCopyId.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(DEVICE);
      else {
        const ta = document.createElement("textarea");
        ta.value = DEVICE; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      }
      const label = profileCopyId.querySelector("[data-i18n]") || profileCopyId.querySelector("span");
      if (label) {
        label.textContent = t("profile.copied");
        setTimeout(() => { label.textContent = t("profile.copy"); }, 1200);
      }
    } catch { /* ignore */ }
  });
  if (profileLangBtn) profileLangBtn.addEventListener("click", () => {
    if (!profileLangList) return;
    const open = profileLangList.hidden;
    profileLangList.hidden = !open;
    profileLangBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) renderProfileLangList();
  });
  const profileDelete = $("#profileDelete");
  if (profileDelete) profileDelete.addEventListener("click", () => {
    if (!window.confirm(t("profile.delete.confirm"))) return;
    wipeLocalAccount();
  });
  syncProfileUI();

  // ─── Чипы-подсказки (только на старте, над полем ввода) ───
  function chipSet() {
    const p = profile || {};
    let keys;
    if (p.category === "psychiatry") keys = ["chip.psychiatry.1", "chip.psychiatry.2", "chip.psychiatry.3"];
    else if (p.who === "relative") keys = ["chip.relative.1", "chip.relative.2", "chip.relative.3"];
    else keys = ["chip.self.1", "chip.self.2", "chip.self.3"];
    return keys.map((k) => ({ text: t(k) }));
  }
  function updateChips() {
    const msgs = curMsgs();
    const hasUser = msgs.some((m) => m.role === "user");
    if (curChat() && curChat().guide) {
      const last = msgs[msgs.length - 1];
      if (!last || last.role !== "assistant" || !String(last.content || "").includes(WEBINAR_WHO)) {
        chipsEl.style.display = "none"; chipsEl.innerHTML = ""; return;
      }
      chipsEl.innerHTML = ["Для себя", "Для близкого"].map((label) => {
        return `<button type="button" class="chip">${esc(label)}</button>`;
      }).join("");
      chipsEl.style.display = "flex";
      chipsEl.querySelectorAll(".chip").forEach((c) => c.addEventListener("click", () => submit(c.textContent)));
      return;
    }
    if (hasUser) { chipsEl.style.display = "none"; chipsEl.innerHTML = ""; return; }
    chipsEl.innerHTML = chipSet().map((c) => {
      return `<button type="button" class="chip">${esc(c.text)}</button>`;
    }).join("");
    chipsEl.style.display = "flex";
    chipsEl.querySelectorAll(".chip").forEach((c) => c.addEventListener("click", () => submit(c.textContent)));
  }

  // Sale: только подбор помощи (school)
  function setMode(_m) {
    mode = "school";
    const c = curChat(); if (c) { c.mode = "school"; saveChats(); }
  }

  // Персональное приветствие (UI)
  function greet() {
    const p = profile || { who: "self" };
    const hi = p.name ? `${t("greet.name_prefix")} ${p.name}.` : `${t("greet.prefix")}.`;
    const forWhom = p.who === "relative" ? t("greet.for.relative") : t("greet.for.self");
    const concernLabel = t(`concern.label.${p.concern}`);
    const c = p.concern && concernLabel !== `concern.label.${p.concern}` ? concernLabel : null;
    let body;
    if (p.category === "psychiatry") {
      body = c
        ? t("greet.psychiatry.concern").replace("{c}", c)
        : t("greet.psychiatry.default");
    } else {
      body = c
        ? t("greet.addiction.concern").replace("{w}", forWhom).replace("{c}", c)
        : t("greet.addiction.default").replace("{w}", forWhom);
    }
    addMessage("kira", `${hi} ${t("greet.intro")} ${body}`);
    curMsgs().push({ role: "assistant", content: messagesEl.lastChild.querySelector(".bubble").textContent });
    saveChats();
  }

  function greetGuide() {
    const image = "/webinar_24_dec.jpg?v=2";
    addMessage("kira", WEBINAR_INTRO, { image });
    curMsgs().push({ role: "assistant", content: WEBINAR_INTRO, image });
    saveChats();
    pingWebinarOpen();
  }

  function pingWebinarOpen() {
    if (!BACKEND) return;
    fetch(`${BACKEND}/api/webinar-open`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        deviceId: DEVICE,
        conversationId: currentId,
        trafficSource: TRAFFIC_SOURCE || undefined,
        lang: currentLang,
      }),
    }).catch(() => {});
  }

  // Ввод
  function autoGrow() {
    const empty = !input.value;
    input.style.height = "auto";
    const next = empty ? 0 : Math.min(input.scrollHeight, 168);
    input.style.height = empty ? "" : next + "px";
    const inner = input.parentElement;
    if (inner) inner.classList.toggle("is-tall", !empty && next > 40);
    sendBtn.disabled = busy || !input.value.trim();
  }
  input.addEventListener("input", autoGrow);
  // Enter / «Ввод» — новый абзац. Отправка только кнопкой ✈ (на мобиле Enter раньше слал сообщение).
  sendBtn.addEventListener("click", submit);

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  /** Убрать markdown-маркеры из ответа модели (часто сыплет **, #, - ). */
  function stripMd(s) {
    return String(s || "")
      .replace(/\r\n/g, "\n")
      .replace(/```[\s\S]*?```/g, (m) => m.replace(/```\w*\n?/g, "").replace(/```/g, ""))
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/(^|\s)\*([^*\n]+)\*(?=\s|$)/g, "$1$2")
      .replace(/(^|\s)_([^_\n]+)_(?=\s|$)/g, "$1$2")
      .replace(/^#{1,6}\s+/gm, "")
      .replace(/^\s*[-*•]\s+/gm, "")
      .replace(/^\s*\d+\.\s+/gm, "")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1 $2")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
  const PRODUCT_HOSTS = new Set([
    "tvoi-shag.online", "www.tvoi-shag.online",
    "shurovhelp.com", "www.shurovhelp.com",
    "shurovsos.ru", "www.shurovsos.ru",
    "school.shurovhelp.ru",
    "shurovprogram.ru", "www.shurovprogram.ru",
  ]);
  function findProductByUrl(url) {
    const list = window.KIRA_PRODUCTS || [];
    let href = String(url || "").trim().replace(/[),.;!?]+$/g, "");
    let parsed;
    try { parsed = new URL(href); } catch { return null; }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    const path = parsed.pathname || "";
    const host = (parsed.hostname || "").toLowerCase();
    // Только наши домены — иначе phishing-карточка с чужого URL.
    if (!PRODUCT_HOSTS.has(host)) return null;
    const ranked = list.slice().sort((a, b) => {
      const al = Math.max(0, ...(a.match || []).map((m) => m.length));
      const bl = Math.max(0, ...(b.match || []).map((m) => m.length));
      return bl - al;
    });
    for (const p of ranked) {
      if ((p.exclude || []).some((ex) => path.includes(ex))) continue;
      if ((p.match || []).some((m) => path.includes(m))) return p;
      if ((p.matchHost || []).some((h) => host === h || host.endsWith("." + h))) return p;
    }
    return null;
  }
  function productCardHtml(product, href) {
    const link = href || product.url;
    const img = product.image
      ? `<div class="pcard-media"><img src="${esc(product.image)}" alt="" loading="lazy" decoding="async" /></div>`
      : `<div class="pcard-media pcard-media-empty" aria-hidden="true"></div>`;
    const price = product.price
      ? `<span class="pcard-price">${esc(product.price)}</span>`
      : "";
    return `<a class="pcard" href="${esc(link)}" target="_blank" rel="noopener">
      ${img}
      <div class="pcard-body">
        <div class="pcard-eyebrow">${esc(t("product.school"))}</div>
        <div class="pcard-title">${esc(product.title)}</div>
        <div class="pcard-row">
          ${price}
          <span class="pcard-cta">${esc(t("product.open"))}<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M9 6l6 6-6 6"/></svg></span>
        </div>
      </div>
    </a>`;
  }

  /** Кира всегда о себе в женском роде — страховка на клиенте. */
  const FEM_SELF = [
    ["показал", "показала"], ["предложил", "предложила"], ["рассказал", "рассказала"],
    ["подобрал", "подобрала"], ["сказал", "сказала"], ["написал", "написала"],
    ["ответил", "ответила"], ["рекомендовал", "рекомендовала"], ["объяснил", "объяснила"],
    ["выбрал", "выбрала"], ["уточнил", "уточнила"], ["спросил", "спросила"],
    ["отправил", "отправила"], ["нашёл", "нашла"], ["нашел", "нашла"],
    ["увидел", "увидела"], ["сделал", "сделала"], ["помог", "помогла"],
    ["отметил", "отметила"], ["описал", "описала"], ["назвал", "назвала"],
    ["понял", "поняла"], ["дал", "дала"], ["указал", "указала"],
  ];
  const FEM_FILLER =
    "(?:не|уже|ещё|еще|тоже|также|сразу|просто|только|лишь|же|ведь|честно|специально|коротко|выше|ниже|вам|вас|тебе|тебя|их|это|этого|про|тут|здесь)";
  // Правим только там, где подлежащее — Кира: «ваш муж не понял» остаётся как есть.
  function fixKiraFeminine(text) {
    let out = String(text || "");
    if (!out) return out;
    for (const [masc, fem] of FEM_SELF) {
      const withYa = new RegExp(
        `((?:^|[^\\p{L}])я(?:\\s+${FEM_FILLER})*\\s+)${masc}(?![\\p{L}])`,
        "giu"
      );
      out = out.replace(withYa, (_, prefix) => prefix + fem);

      const sentenceStart = new RegExp(
        `((?:^|[.!?…]\\s+|\\n\\s*)(?:${FEM_FILLER}\\s+)?)${masc}(?![\\p{L}])(?!\\s+ли(?![\\p{L}]))`,
        "gmiu"
      );
      out = out.replace(sentenceStart, (match, prefix) => {
        const head = match.slice(prefix.length);
        const cased = head[0] === head[0].toUpperCase()
          ? fem[0].toUpperCase() + fem.slice(1)
          : fem;
        return prefix + cased;
      });
    }
    return out;
  }

  function escapeRe(s) {
    return String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  /** Убрать дубль «Название — цена» перед карточкой — это уже на карточке. */
  function stripLeadInForCard(text, product) {
    if (!product || !text) return text;
    let t = text;
    const title = escapeRe(product.title);
    const price = escapeRe(product.price || "");
    if (title && price) {
      t = t.replace(new RegExp(`(^|\\n)\\s*${title}\\s*[—\\-]\\s*${price}\\s*(?=\\n|$)`, "gi"), "$1");
    }
    if (title) {
      t = t.replace(new RegExp(`(^|\\n)\\s*${title}\\s*(?=\\n|$)`, "gi"), "$1");
    }
    return t;
  }

  /**
   * Во время стрима: готовые product-URL → сразу карточки;
   * недопечатанный хвост https://… прячем, чтобы пользователь не видел сырые ссылки.
   */
  function prepareForRender(raw, live) {
    let text = fixKiraFeminine(stripMd(raw));
    if (live) {
      text = text.replace(/(^|\s)(https?:\/\/\S*)$/i, (full, sp, url) => {
        if (findProductByUrl(url)) return full;
        const ours = /^https?:\/\/(tvoi-shag|shurov|school\.shurov)/i.test(url);
        if (ours) return sp;
        try {
          const host = new URL(url).hostname.toLowerCase();
          if (host && [...PRODUCT_HOSTS].some((h) => host === h || host.endsWith("." + h) || h.startsWith(host))) {
            return sp;
          }
        } catch { /* ignore */ }
        return full;
      });
    }
    return text;
  }

  function markup(raw, live = false) {
    const cleaned = prepareForRender(raw, live);
    // Ссылки продуктов → iOS-карточки; остальные URL остаются текстовыми.
    const parts = [];
    const re = /(https?:\/\/[^\s<]+)/g;
    let last = 0;
    let m;
    while ((m = re.exec(cleaned)) !== null) {
      const before = cleaned.slice(last, m.index);
      if (before) parts.push({ type: "text", value: before });
      const url = m[1].replace(/[),.;!?]+$/g, "");
      const trailing = m[1].slice(url.length);
      if (isGuidePdfUrl(url)) parts.push({ type: "file", url });
      else if (isBizonUrl(url)) parts.push({ type: "bizon", url });
      else {
        const product = findProductByUrl(url);
        if (product) parts.push({ type: "card", product, url });
        else parts.push({ type: "text", value: url });
      }
      if (trailing) parts.push({ type: "text", value: trailing });
      last = m.index + m[0].length;
    }
    if (last < cleaned.length) parts.push({ type: "text", value: cleaned.slice(last) });

    // Склеиваем: текстовые куски в <p>, карточки — отдельно (не внутри абзаца)
    let html = "";
    let textBuf = "";
    const flushText = () => {
      if (!textBuf.trim()) { textBuf = ""; return; }
      const tidy = textBuf
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
      if (!tidy) { textBuf = ""; return; }
      html += tidy.split(/\n{2,}/).map((p) => {
        const linked = esc(p).replace(/(https?:\/\/[^\s<]+)/g, (u) => {
          const clean = u.replace(/[),.;!?]+$/g, "");
          return `<a href="${clean}" target="_blank" rel="noopener">${clean}</a>`;
        });
        return `<p>${linked.replace(/\n/g, "<br>")}</p>`;
      }).join("");
      textBuf = "";
    };
    for (const part of parts) {
      if (part.type === "card") {
        textBuf = stripLeadInForCard(textBuf, part.product);
        flushText();
        html += productCardHtml(part.product, part.url);
      } else if (part.type === "file") {
        flushText();
        html += guideFileHtml(part.url);
      } else if (part.type === "bizon") {
        flushText();
        html += bizonRoomHtml(part.url);
      } else {
        textBuf += part.value;
      }
    }
    flushText();
    return html || (cleaned ? `<p>${esc(cleaned)}</p>` : "");
  }
  function isGuidePdfUrl(url) {
    try {
      const u = new URL(url, location.origin);
      return /\/guide(?:_lechenie)?\.pdf$/i.test(u.pathname || "");
    } catch {
      return false;
    }
  }
  function guideFileHtml(href) {
    const link = href || "/guide.pdf";
    return `<a class="guide-file" href="${esc(link)}" target="_blank" rel="noopener" download="${esc(GUIDE_PDF_NAME)}">
      <span class="guide-file-icon" aria-hidden="true">PDF</span>
      <span class="guide-file-name">${esc(GUIDE_PDF_NAME)}</span>
    </a>`;
  }
  function isBizonUrl(url) {
    try {
      const u = new URL(url);
      return /(^|\.)bizon365\.ru$/i.test(u.hostname);
    } catch {
      return false;
    }
  }
  function bizonRoomHtml(href) {
    return `<a class="guide-file" href="${esc(href)}" target="_blank" rel="noopener">
      <span class="guide-file-icon webinar-room-icon" aria-hidden="true">LIVE</span>
      <span class="guide-file-name">Открыть комнату эфира</span>
    </a>`;
  }
  function addMessage(role, text, extra) {
    const wrap = document.createElement("div"); wrap.className = `msg ${role}`;
    const b = document.createElement("div"); b.className = "bubble";
    const image = extra && extra.image;
    let html = "";
    if (image) html += `<img class="msg-photo" src="${esc(image)}" alt="" />`;
    if (text) html += role === "user" ? `<p>${esc(text).replace(/\n/g, "<br>")}</p>` : markup(text);
    if (html) b.innerHTML = html;
    wrap.append(b); messagesEl.append(wrap); stick(); return b;
  }
  function typing() { const b = addMessage("kira", ""); b.innerHTML = '<div class="aurora"><span></span><span></span><span></span></div>'; return b; }
  function stick(force = false) {
    const el = chatScroll;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 140;
    if (force || nearBottom) el.scrollTop = el.scrollHeight;
  }

  let streamRaf = 0;
  // «Думаю…» — только присутствие. Сырой CoT модели пользователю НЕ показываем
  // (там ломается четвёртая стена: «О клиенте…», «мне нужно проявить эмпатию…»).
  function ensureThinkShell(bubble) {
    let think = bubble.querySelector(".kira-think");
    let answer = bubble.querySelector(".kira-answer");
    if (!think) {
      bubble.innerHTML = "";
      think = document.createElement("div");
      think.className = "kira-think kira-think-live";
      think.setAttribute("aria-live", "polite");
      think.innerHTML = `<span class="kira-think-dot" aria-hidden="true"></span><span class="kira-think-label">${esc(t("chat.think.live"))}</span>`;
      answer = document.createElement("div");
      answer.className = "kira-answer";
      bubble.append(think, answer);
    }
    return { think, answer };
  }

  function paintThinking(bubble) {
    ensureThinkShell(bubble);
    stick();
  }

  /** Ответ пошёл — индикатор «думаю» убираем целиком. */
  function collapseThinking(bubble) {
    const think = bubble.querySelector(".kira-think");
    if (think) think.remove();
  }

  function paintStream(bubble, text, live) {
    if (streamRaf) cancelAnimationFrame(streamRaf);
    streamRaf = requestAnimationFrame(() => {
      streamRaf = 0;
      collapseThinking(bubble);
      // И live, и финал — через markup: карточки сразу, сырые product-URL не мелькают.
      const html = markup(text, live) + (live ? '<span class="stream-cursor" aria-hidden="true"></span>' : "");
      let answer = bubble.querySelector(".kira-answer");
      if (!answer) {
        bubble.innerHTML = html;
      } else {
        answer.innerHTML = html;
      }
      stick();
    });
  }

  async function submit(prefill) {
    const text = (typeof prefill === "string" ? prefill : input.value).trim();
    if (!text || busy) return;
    if (!curChat()) newConversation(profile);
    input.value = ""; autoGrow(); setBusy(true);
    chipsEl.style.display = "none";
    addMessage("user", text);
    const msgs = curMsgs(); msgs.push({ role: "user", content: text });
    const ch = curChat(); if (ch && isDefaultChatTitle(ch.title)) ch.title = text.slice(0, 42);
    saveChats(); renderChatList();
    const bubble = typing(); let acc = "", answerStarted = false, streamFailed = false;
    const controller = new AbortController();
    // Не держим пользователя в бесконечном «Думаю…» при обрыве мобильной сети.
    const requestTimer = setTimeout(() => controller.abort(), 75000);
    try {
      const resp = await fetch(`${BACKEND}/api/chat`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: msgs,
          profile,
          mode: "school",
          deviceId: DEVICE,
          lang: currentLang,
          conversationId: currentId,
          trafficSource: TRAFFIC_SOURCE || undefined,
          guideFlow: Boolean(curChat() && curChat().guide),
        }),
      });
      if (!resp.ok || !resp.body) throw new Error("bad");
      const reader = resp.body.getReader(), dec = new TextDecoder(); let buf = "";
      while (true) {
        const { value, done } = await reader.read(); if (done) break;
        buf += dec.decode(value, { stream: true });
        const evs = buf.split("\n\n"); buf = evs.pop() || "";
        for (const block of evs) {
          const em = block.match(/^event:\s*(.+)$/m), dm = block.match(/^data:\s*(.+)$/m);
          if (!dm) continue; let data; try { data = JSON.parse(dm[1]); } catch { continue; }
          const ev = em ? em[1].trim() : "message";
          if (ev === "thinking" && !answerStarted) {
            paintThinking(bubble);
          } else if (ev === "thinking_done") {
            // ждём первую дельту ответа — индикатор держим до неё
          } else if (ev === "delta" && data.text) {
            answerStarted = true;
            collapseThinking(bubble);
            acc += data.text;
            paintStream(bubble, acc, true);
          } else if (ev === "error") {
            if (streamRaf) cancelAnimationFrame(streamRaf);
            streamFailed = true;
            bubble.innerHTML = markup(data.message || t("chat.err.generic"));
          } else if (ev === "done") {
            if (acc) paintStream(bubble, acc, false);
          }
        }
      }
      if (!acc) {
        if (!streamFailed) bubble.innerHTML = markup(t("chat.err.retry"));
      } else {
        if (streamRaf) cancelAnimationFrame(streamRaf);
        const finalText = fixKiraFeminine(acc);
        paintStream(bubble, finalText, false);
        // в историю — только ответ, без мыслей
        msgs.push({ role: "assistant", content: finalText }); saveChats();
      }
    } catch (err) {
      if (streamRaf) cancelAnimationFrame(streamRaf);
      // TypeError из fetch = соединение не установилось вообще (VPN/прокси/DNS),
      // а не оборванный ответ. Подсказываем выключить VPN, иначе человек думает,
      // что сломалась Кира.
      const blocked = err instanceof TypeError && !answerStarted;
      let key = "chat.err.server";
      if (!BACKEND) key = "chat.err.nobackend";
      else if (blocked) key = "chat.err.blocked";
      bubble.innerHTML = markup(t(key));
    } finally {
      clearTimeout(requestTimer);
      setBusy(false);
      input.focus();
    }
  }
  function setBusy(v) { busy = v; sendBtn.disabled = v || !input.value.trim(); }

  // Иконка телефона в шапке открывает ту же форму. syncLeadBtn зовётся из applyLang
  // раньше этого блока — без const leadOpen, иначе TDZ и мёртвый весь app.js.
  function syncLeadBtn() {
    const btn = $("#leadOpen");
    if (btn) btn.hidden = false;
  }
  syncLeadBtn();
  const leadSheet = $("#leadSheet");
  function openLead() {
    if (!leadSheet) return;
    const st = $("#leadStatus");
    if (st) { st.hidden = true; st.textContent = ""; st.className = "lead-status"; }
    if (profile && profile.name && $("#leadName") && !$("#leadName").value) $("#leadName").value = profile.name;
    openSheet(leadSheet);
    const phone = $("#leadPhone");
    if (phone) setTimeout(() => phone.focus({ preventScroll: true }), 80);
  }
  const leadOpenBtn = $("#leadOpen");
  if (leadOpenBtn) leadOpenBtn.addEventListener("click", openLead);
  const leadClose = $("#leadClose");
  if (leadClose) leadClose.addEventListener("click", () => closeSheet(leadSheet));
  if (leadSheet) leadSheet.addEventListener("click", (e) => { if (e.target === leadSheet) closeSheet(leadSheet); });
  const leadSubmit = $("#leadSubmit");
  if (leadSubmit) leadSubmit.addEventListener("click", async () => {
    const phone = (($("#leadPhone") && $("#leadPhone").value) || "").trim();
    const name = (($("#leadName") && $("#leadName").value) || "").trim();
    const callTime = (($("#leadTime") && $("#leadTime").value) || "").trim();
    const consent = !!( $("#leadConsent") && $("#leadConsent").checked );
    const st = $("#leadStatus");
    if (!phone || phone.replace(/\D/g, "").length < 7) {
      if (st) { st.hidden = false; st.className = "lead-status err"; st.textContent = t("lead.err.phone"); }
      return;
    }
    if (!consent) {
      if (st) { st.hidden = false; st.className = "lead-status err"; st.textContent = t("lead.err.consent"); }
      return;
    }
    leadSubmit.disabled = true;
    try {
      const resp = await fetch(`${BACKEND}/api/lead`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, callTime, consent,
          lang: currentLang,
          profile,
          deviceId: DEVICE,
          conversationId: currentId,
          notes: "",
          trafficSource: TRAFFIC_SOURCE || undefined,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.message || "err");
      if (st) { st.hidden = false; st.className = "lead-status ok"; st.textContent = t("lead.ok"); }
      if (typeof addMessage === "function") {
        addMessage("kira", t("lead.ok"));
        const msgs = curMsgs();
        if (msgs) { msgs.push({ role: "assistant", content: t("lead.ok") }); saveChats(); }
        updateChips();
      }
      setTimeout(() => closeSheet(leadSheet), 1200);
    } catch {
      if (st) { st.hidden = false; st.className = "lead-status err"; st.textContent = t("lead.err"); }
    } finally {
      leadSubmit.disabled = false;
    }
  });

  autoGrow();

  // ═══════════ ЮР. ДОКУМЕНТЫ (legal.js) ═══════════
  const legalSheet = $("#legalSheet");
  const legalTitle = $("#legalTitle");
  const legalBody = $("#legalBody");
  let openLegalId = null;

  function legalPack() {
    return window.KIRA_LEGAL || null;
  }
  let legalLoadPromise = null;
  function ensureLegalLoaded() {
    if (legalPack()) return Promise.resolve(legalPack());
    if (legalLoadPromise) return legalLoadPromise;
    legalLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "/legal.js?v=3";
      s.async = true;
      s.onload = () => resolve(legalPack());
      s.onerror = () => reject(new Error("legal_load"));
      document.head.appendChild(s);
    }).catch((err) => {
      legalLoadPromise = null;
      throw err;
    });
    return legalLoadPromise;
  }
  function legalTitleFor(id) {
    const pack = legalPack();
    const titles = pack && pack.titles && pack.titles[id];
    if (titles && titles[currentLang]) return titles[currentLang];
    if (titles && titles.ru) return titles.ru;
    return t(`footer.${id}`) || id;
  }
  function legalBodyHtml(id) {
    const pack = legalPack();
    const bodies = pack && pack.bodies && pack.bodies[id];
    const parts = (bodies && (bodies[currentLang] || bodies.ru)) || [];
    return Array.isArray(parts) ? parts.join("") : String(parts || "");
  }
  function renderLegalDoc(id) {
    if (!legalTitle || !legalBody || !id) return;
    openLegalId = id;
    legalTitle.textContent = legalTitleFor(id);
    legalBody.innerHTML = legalBodyHtml(id);
  }
  async function openLegal(id) {
    if (!legalSheet || !id) return;
    try { await ensureLegalLoaded(); } catch { return; }
    if (!legalPack()) return;
    if (typeof closeProfileMenu === "function") closeProfileMenu();
    renderLegalDoc(id);
    openSheet(legalSheet);
    try {
      const hash = `#legal-${id}`;
      if (location.hash !== hash) history.replaceState(null, "", hash);
    } catch { /* ignore */ }
  }
  function closeLegal() {
    if (!legalSheet) return;
    closeSheet(legalSheet);
    openLegalId = null;
    try {
      if (/^#legal-/.test(location.hash || "")) history.replaceState(null, "", location.pathname + location.search);
    } catch { /* ignore */ }
  }
  function wireLegalLinks(root) {
    (root || document).querySelectorAll("[data-legal]").forEach((a) => {
      if (a.dataset.legalBound) return;
      a.dataset.legalBound = "1";
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("data-legal");
        if (!id) return;
        e.preventDefault();
        openLegal(id);
      });
    });
  }
  wireLegalLinks(document);
  const legalClose = $("#legalClose");
  if (legalClose) legalClose.addEventListener("click", closeLegal);
  if (legalSheet) legalSheet.addEventListener("click", (e) => { if (e.target === legalSheet) closeLegal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && legalSheet && legalSheet.classList.contains("open")) closeLegal();
  });
  const prevOnLang = onLangApplied;
  onLangApplied = () => {
    if (typeof prevOnLang === "function") prevOnLang();
    if (openLegalId && legalSheet && legalSheet.classList.contains("open")) renderLegalDoc(openLegalId);
  };
  // Ссылка с хвостом guide — сразу в чат, без онбординга (как /start guide в Telegram).
  const footerHash = (location.hash || "") === "#footer";
  const legalHashOpen = /^#legal-([a-z]+)$/.test(location.hash || "");
  if (GUIDE_CLICK) {
    try {
      if (!profile) profile = { who: "self", category: "addiction", concern: null, name: "" };
      save(LS.profile, profile);
      newConversation(profile, { guide: true });
    } catch (err) {
      console.error("guide entry", err);
    }
  } else if (!footerHash && !legalHashOpen && (chats.length || profile)) {
    openChat(false);
  }
  const hashMatch = /^#legal-([a-z]+)$/.exec(location.hash || "");
  if (hashMatch) openLegal(hashMatch[1]);
  if (footerHash) {
    const footerEl = document.getElementById("footer");
    if (footerEl) footerEl.scrollIntoView({ block: "start" });
  }
})();
