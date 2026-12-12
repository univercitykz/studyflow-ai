/* =========================================================
   StudyFlow AI — көптілділік (i18n): Қазақша · Русский · English
   ---------------------------------------------------------
   • HTML-дегі мәтіндер:   data-i18n="кілт"            → innerHTML ауысады
                           data-i18n-attr="атрибут:кілт,атрибут2:кілт2"
     Қазақша нұсқа HTML-дің өзінде тұрады (беттен алынады),
     сондықтан сөздікте оларға тек ru / en керек.
   • JavaScript мәтіндері: t("кілт", { param: мән }) — kk / ru / en
   • Тіл ауысқанда "langchange" оқиғасы жіберіледі: әр модуль
     өз бөлігін қайта салады (кесте, графиктер, чат т.б.).
   ========================================================= */

const LANGS = {
  kk: { short: "ҚАЗ", name: "Қазақша", locale: "kk-KZ" },
  ru: { short: "РУС", name: "Русский", locale: "ru-RU" },
  en: { short: "ENG", name: "English", locale: "en-US" }
};

let LANG = (() => {
  try { const s = localStorage.getItem("sf_lang"); if (s && LANGS[s]) return s; } catch { /* жеке режим */ }
  return "kk";
})();

const I18N = {
  /* ================= ОРТАҚ: навигация, footer ================= */
  nav_open: { kk: "Мәзірді ашу", ru: "Открыть меню", en: "Open menu" },
  nav_close: { kk: "Мәзірді жабу", ru: "Закрыть меню", en: "Close menu" },
  nav_aria: { ru: "Основная навигация", en: "Main navigation" },
  nav_home: { ru: "Главная", en: "Home" },
  nav_planner: { ru: "Планер", en: "Planner" },
  nav_analytics: { ru: "Аналитика", en: "Analytics" },
  nav_assistant: { ru: "AI-консультант", en: "AI Advisor" },
  nav_about: { ru: "О нас", en: "About" },
  footer_tagline: { ru: "Веб-сервис для управления временем студентов и повышения учебной продуктивности.", en: "A web service that helps students manage their time and study more productively." },
  footer_authors: { ru: "Авторы", en: "Authors" },
  footer_names: { ru: "Акбарова Алинур<br>Турмахан Балым", en: "Alinur Akbarova<br>Balym Turmakhan" },
  footer_edu_h: { ru: "Учебное заведение", en: "Institution" },
  footer_edu: { ru: "Дисциплина: ИКТ (ICT)<br>Университет Нархоз<br>Школа цифровых технологий<br>Образовательная программа: Менеджмент", en: "Course: ICT<br>Narxoz University<br>School of Digital Technologies<br>Programme: Management" },
  footer_pages: { ru: "Страницы", en: "Pages" },
  footer_project: { ru: "О проекте", en: "About the project" },
  fi_authors: { ru: "<b>Авторы:</b> Акбарова Алинур, Турмахан Балым", en: "<b>Authors:</b> Alinur Akbarova, Balym Turmakhan" },
  fi_subject: { ru: "<b>Дисциплина:</b> Информационно-коммуникационные технологии (ИКТ / ICT)", en: "<b>Course:</b> Information and Communication Technologies (ICT)" },
  fi_place: { ru: "<b>Учебное заведение:</b> Университет Нархоз, Школа цифровых технологий", en: "<b>Institution:</b> Narxoz University, School of Digital Technologies" },
  fi_program: { ru: "<b>Образовательная программа:</b> Менеджмент", en: "<b>Programme:</b> Management" },
  footer_copy: { ru: "© 2026 StudyFlow AI. Все права защищены.", en: "© 2026 StudyFlow AI. All rights reserved." },
  send: { ru: "Отправить", en: "Send" },
  hours_unit: { kk: "сағ", ru: "ч", en: "h" },
  pts: { kk: "балл", ru: "балла", en: "pts" },

  /* Фондық музыка */
  mp_region: { kk: "Фондық музыка", ru: "Фоновая музыка", en: "Background music" },
  mp_play: { kk: "Музыканы қосу", ru: "Включить музыку", en: "Play music" },
  mp_stop: { kk: "Музыканы өшіру", ru: "Выключить музыку", en: "Pause music" },
  mp_title: { kk: "🎧 Фокус музыкасы", ru: "🎧 Музыка для фокуса", en: "🎧 Focus music" },
  mp_off: { kk: "Өшірулі", ru: "Выключена", en: "Off" },
  mp_on: { kk: "Ойнап тұр", ru: "Играет", en: "Playing" },
  mp_resume: { kk: "Жалғастыру үшін басыңыз", ru: "Нажмите, чтобы продолжить", en: "Click to resume" },
  mp_fail: { kk: "Ойнату мүмкін болмады", ru: "Не удалось воспроизвести", en: "Playback failed" },
  mp_missing: { kk: "Файл табылмады: focus.mp3", ru: "Файл не найден: focus.mp3", en: "File not found: focus.mp3" },
  mp_vol: { kk: "Дыбыс деңгейі", ru: "Громкость", en: "Volume" },

  /* AI қателері */
  err_nokey: { kk: "API кілті орнатылмаған. script.js файлындағы API_KEY айнымалысына кілтті қойыңыз.", ru: "API-ключ не задан. Укажите ключ в переменной API_KEY в файле script.js.", en: "No API key set. Put your key into the API_KEY variable in script.js." },
  err_net: { kk: "Желі қатесі: интернет байланысын тексеріп, қайталап көріңіз.", ru: "Ошибка сети: проверьте подключение к интернету и повторите попытку.", en: "Network error: check your internet connection and try again." },
  err_badkey: { kk: "API кілті жарамсыз. Кілтті тексеріңіз.", ru: "Неверный API-ключ. Проверьте ключ.", en: "Invalid API key. Please check it." },
  err_400: { kk: "Сұраныс қате (400): модель атауын немесе параметрлерді тексеріңіз.", ru: "Некорректный запрос (400): проверьте название модели или параметры.", en: "Bad request (400): check the model name or parameters." },
  err_401: { kk: "API кілті жарамсыз (401). Кілтті тексеріңіз.", ru: "Неверный API-ключ (401). Проверьте ключ.", en: "Invalid API key (401). Please check it." },
  err_403: { kk: "Қолжетімділік жоқ (403). Кілттің рұқсаттарын тексеріңіз.", ru: "Нет доступа (403). Проверьте права ключа.", en: "Access denied (403). Check the key's permissions." },
  err_404: { kk: "Модель табылмады (404). AI_MODELS ішіндегі модель атауын тексеріңіз.", ru: "Модель не найдена (404). Проверьте название модели в AI_MODELS.", en: "Model not found (404). Check the model name in AI_MODELS." },
  err_429: { kk: "Сұраныстар лимиті асып кетті (429). Біраз күтіп, қайталаңыз.", ru: "Превышен лимит запросов (429). Подождите и повторите.", en: "Rate limit exceeded (429). Wait a moment and try again." },
  err_529: { kk: "AI сервері қазір жүктелген (529). Кейінірек қайталаңыз.", ru: "AI-сервер перегружен (529). Повторите позже.", en: "The AI server is overloaded (529). Try again later." },
  err_5xx: { kk: "AI серверінде қате ({status}). Кейінірек қайталаңыз.", ru: "Ошибка AI-сервера ({status}). Повторите позже.", en: "AI server error ({status}). Try again later." },
  err_unknown: { kk: "Белгісіз қате ({status}).", ru: "Неизвестная ошибка ({status}).", en: "Unknown error ({status})." },
  err_empty: { kk: "AI бос жауап қайтарды. Қайталап көріңіз.", ru: "AI вернул пустой ответ. Попробуйте ещё раз.", en: "The AI returned an empty reply. Please try again." },

  /* Күн атаулары */
  day_names: {
    kk: ["Жексенбі", "Дүйсенбі", "Сейсенбі", "Сәрсенбі", "Бейсенбі", "Жұма", "Сенбі"],
    ru: ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"],
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  },
  day_short: {
    kk: ["Жс", "Дс", "Сс", "Ср", "Бс", "Жм", "Сб"],
    ru: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  },

  /* ================= БАСТЫ БЕТ ================= */
  title_home: { ru: "StudyFlow AI — Главная", en: "StudyFlow AI — Home" },
  desc_home: { ru: "StudyFlow AI — веб-сервис для управления временем студентов и повышения учебной продуктивности.", en: "StudyFlow AI — a web service for student time management and study productivity." },
  home_badge: { ru: "✨ Учебный помощник на основе искусственного интеллекта", en: "✨ An AI-powered study assistant" },
  home_h1: { ru: 'Управляй временем <span class="grad-text">с AI</span>', en: 'Manage your time <span class="grad-text">with AI</span>' },
  home_lead: { ru: "StudyFlow AI — веб-сервис, который помогает студентам составлять учебный план, анализировать распределение времени и формировать продуктивные учебные привычки. Введи предметы и дедлайны — AI предложит недельное расписание и приоритеты.", en: "StudyFlow AI is a web service that helps students build a study plan, analyse how they spend their time and form productive study habits. Enter your subjects and deadlines, and the AI suggests a weekly schedule and priorities." },
  home_cta: { ru: "Начать →", en: "Get started →" },
  hv_today: { ru: "План на сегодня", en: "Today's plan" },
  hv_1: { ru: "Математика — глава 2", en: "Maths — chapter 2" },
  hv_2: { ru: "Английский язык — эссе", en: "English — essay" },
  hv_3: { ru: "ИКТ — лабораторная работа", en: "ICT — lab work" },
  hv_4: { ru: "История — повторение", en: "History — revision" },
  feat_title: { ru: "Что мы предлагаем", en: "What we offer" },
  feat_sub: { ru: "Планирование учебного времени, аналитика и AI-советы — в одном сервисе.", en: "Study planning, analytics and AI advice, all in one service." },
  f1_h: { ru: "Планер", en: "Planner" },
  f1_p: { ru: "Введи предметы и дедлайны и составь недельное расписание с помощью AI. Список задач и Pomodoro-таймер — в одном месте.", en: "Enter your subjects and deadlines and let the AI build a weekly schedule. A to-do list and a Pomodoro timer in one place." },
  f1_a: { ru: "Открыть планер <span>→</span>", en: "Open the planner <span>→</span>" },
  f2_h: { ru: "Аналитика", en: "Analytics" },
  f2_p: { ru: "Опиши свой день и посмотри прогноз балла и GPA через 4 недели по плану StudyFlow. Отметки в дневнике покажут реальный прогресс.", en: "Describe your day and see your predicted score and GPA after 4 weeks on the StudyFlow plan. Daily check-ins show your real progress." },
  f2_a: { ru: "Посмотреть прогноз <span>→</span>", en: "See my forecast <span>→</span>" },
  f3_h: { ru: "AI-консультант", en: "AI Advisor" },
  f3_p: { ru: "Получи ответы о подготовке к экзаменам, мотивации и режиме сна на казахском, русском или английском языке.", en: "Get answers about exam prep, motivation and sleep in Kazakh, Russian or English." },
  f3_a: { ru: "Задать вопрос <span>→</span>", en: "Ask a question <span>→</span>" },
  gal_title: { ru: "Галерея AI-иллюстраций", en: "AI illustration gallery" },
  gal_sub: { ru: "Изображения, созданные искусственным интеллектом, наглядно объясняют основные методы тайм-менеджмента.", en: "AI-generated images that illustrate the key time-management techniques." },
  g1_alt: { ru: "AI-иллюстрация о методе Pomodoro", en: "AI illustration of the Pomodoro technique" },
  g1_ph: { ru: "<span>🍅</span>Метод Pomodoro<small>pomodoro.png</small>", en: "<span>🍅</span>The Pomodoro technique<small>pomodoro.png</small>" },
  g1_h: { ru: "Метод Pomodoro", en: "The Pomodoro technique" },
  g1_p: { ru: "25 минут фокуса и 5 минут перерыва — простой способ надолго сохранить концентрацию.", en: "25 minutes of focus and a 5-minute break: a simple way to stay concentrated for longer." },
  g2_alt: { ru: "AI-иллюстрация о матрице Эйзенхауэра", en: "AI illustration of the Eisenhower matrix" },
  g2_ph: { ru: "<span>🧭</span>Матрица Эйзенхауэра<small>eisenhower.png</small>", en: "<span>🧭</span>The Eisenhower matrix<small>eisenhower.png</small>" },
  g2_h: { ru: "Матрица Эйзенхауэра", en: "The Eisenhower matrix" },
  g2_p: { ru: "Раздели задачи на четыре группы по признакам «важно» и «срочно» и определи приоритеты.", en: "Sort tasks into four groups by “important” and “urgent” to set your priorities." },
  g3_alt: { ru: "AI-иллюстрация о режиме сна", en: "AI illustration about sleep" },
  g3_ph: { ru: "<span>🌙</span>Режим сна<small>sleep.png</small>", en: "<span>🌙</span>Sleep schedule<small>sleep.png</small>" },
  g3_h: { ru: "Режим сна", en: "Sleep schedule" },
  g3_p: { ru: "Стабильный сон по 7–9 часов улучшает память, внимание и учебные результаты.", en: "A steady 7–9 hours of sleep improves memory, attention and grades." },
  vid_ph: { ru: "<span>🎬</span>Видео AI-аватара<small>tips.mp4</small>", en: "<span>🎬</span>AI avatar video<small>tips.mp4</small>" },
  tips_title: { ru: "3 совета по управлению временем", en: "3 time-management tips" },
  tips_sub: { ru: "Главные мысли короткого видеоурока от AI-аватара (видео на казахском языке):", en: "Key points from a short video lesson by an AI avatar (the video is in Kazakh):" },
  tip1: { ru: "<b>Начинай день с плана.</b> Вечером запиши три главные задачи на завтра.", en: "<b>Start the day with a plan.</b> In the evening, write down tomorrow's three main tasks." },
  tip2: { ru: "<b>Дели большую задачу.</b> Выполняй каждую часть за один 25-минутный цикл Pomodoro.", en: "<b>Break big tasks down.</b> Do each part in one 25-minute Pomodoro cycle." },
  tip3: { ru: "<b>Убери отвлекающие факторы.</b> Во время учёбы оставляй телефон в другой комнате.", en: "<b>Remove distractions.</b> Leave your phone in another room while you study." },

  /* ================= ПЛАНЕР (HTML) ================= */
  title_planner: { ru: "StudyFlow AI — Планер", en: "StudyFlow AI — Planner" },
  desc_planner: { ru: "AI-расписание на неделю, список задач и Pomodoro-таймер.", en: "AI weekly study schedule, to-do list and Pomodoro timer." },
  pl_h1: { ru: 'Умный <span class="grad-text">планер</span>', en: 'Smart <span class="grad-text">planner</span>' },
  pl_lead: { ru: "Введи предметы, дедлайны и свободное время — AI составит недельное расписание и расставит приоритеты. Отслеживай задачи в to-do списке и сохраняй фокус с Pomodoro-таймером.", en: "Enter your subjects, deadlines and free time, and the AI builds a weekly schedule and sets priorities. Track tasks in the to-do list and stay focused with the Pomodoro timer." },
  pl_form_h: { ru: "📚 Предметы и дедлайны", en: "📚 Subjects and deadlines" },
  pl_subject: { ru: "Название предмета", en: "Subject name" },
  pl_subject_ph: { ru: "Например: Математический анализ", en: "E.g. Calculus" },
  pl_deadline: { ru: "Дата дедлайна", en: "Deadline" },
  pl_diff: { ru: "Уровень сложности:", en: "Difficulty:" },
  pl_hours: { ru: "Свободных часов в день", en: "Free hours per day" },
  pl_add: { ru: "+ Добавить предмет", en: "+ Add subject" },
  pl_ai_btn: { kk: "🤖 AI кесте құру", ru: "🤖 Составить AI-расписание", en: "🤖 Build AI schedule" },
  pl_added_h: { ru: "Добавленные предметы", en: "Added subjects" },
  pomo_h: { ru: "⏱ Pomodoro-таймер", en: "⏱ Pomodoro timer" },
  pomo_pause: { kk: "❚❚ Пауза", ru: "❚❚ Пауза", en: "❚❚ Pause" },
  pomo_reset: { kk: "↺ Қайта бастау", ru: "↺ Сбросить", en: "↺ Reset" },
  pomo_info: { ru: "25 мин фокус → 5 мин перерыв · Завершено циклов сегодня:", en: "25 min focus → 5 min break · Cycles completed today:" },
  todo_h: { ru: "✅ Список задач", en: "✅ To-do list" },
  todo_ph: { ru: "Новая задача...", en: "New task..." },
  todo_add: { ru: "Добавить", en: "Add" },
  res_h: { ru: "🗓 Расписание на неделю", en: "🗓 Weekly schedule" },
  res_prio: { ru: "Приоритеты", en: "Priorities" },
  res_tips: { ru: "Советы", en: "Tips" },
  res_todo: { ru: "✅ Добавить сегодняшние задачи в to-do", en: "✅ Add today's tasks to the to-do list" },
  res_ics: { ru: "📅 В календарь (.ics)", en: "📅 Add to calendar (.ics)" },
  res_ics_t: { ru: "Импорт в Google Calendar, Outlook или календарь телефона", en: "Import into Google Calendar, Outlook or your phone's calendar" },
  res_print: { ru: "🖨 Печать / PDF", en: "🖨 Print / PDF" },

  /* ================= ПЛАНЕР (JS) ================= */
  pl_empty: { kk: "Әзірге пән қосылмаған. Жоғарыдағы форманы толтырыңыз.", ru: "Пока нет предметов. Заполните форму выше.", en: "No subjects yet. Fill in the form above." },
  pl_deadline_lbl: { kk: "Дедлайн", ru: "Дедлайн", en: "Deadline" },
  pl_expired: { kk: " (өтіп кетті)", ru: " (просрочен)", en: " (overdue)" },
  pl_diff_lbl: { kk: "Қиындық", ru: "Сложность", en: "Difficulty" },
  pl_del_aria: { kk: "{name} пәнін өшіру", ru: "Удалить предмет {name}", en: "Delete {name}" },
  pl_removed: { kk: "«{name}» пәні өшірілді.", ru: "Предмет «{name}» удалён.", en: "“{name}” removed." },
  pl_err_name: { kk: "Пән атауын енгізіңіз.", ru: "Введите название предмета.", en: "Enter a subject name." },
  pl_err_deadline: { kk: "Дедлайн күнін таңдаңыз.", ru: "Выберите дату дедлайна.", en: "Pick a deadline date." },
  pl_err_past: { kk: "Дедлайн бүгіннен ерте болмауы керек.", ru: "Дедлайн не может быть раньше сегодняшнего дня.", en: "The deadline can't be earlier than today." },
  pl_err_dup: { kk: "Бұл пән тізімде бар.", ru: "Этот предмет уже есть в списке.", en: "This subject is already on the list." },
  pl_err_max: { kk: "Ең көбі 8 пән қосуға болады.", ru: "Можно добавить не больше 8 предметов.", en: "You can add up to 8 subjects." },
  pl_added: { kk: "«{name}» пәні қосылды.", ru: "Предмет «{name}» добавлен.", en: "“{name}” added." },
  pl_err_hours: { kk: "Күніне бос сағат саны 1–16 аралығында болуы керек.", ru: "Свободных часов в день должно быть от 1 до 16.", en: "Free hours per day must be between 1 and 16." },
  pl_err_none: { kk: "Кесте құру үшін кемінде бір пән қосыңыз.", ru: "Добавьте хотя бы один предмет, чтобы составить расписание.", en: "Add at least one subject to build a schedule." },
  pl_err_expired: { kk: "Барлық пәндердің дедлайны өтіп кеткен. Жаңа күн енгізіңіз.", ru: "Дедлайны всех предметов прошли. Укажите новую дату.", en: "All deadlines have passed. Enter a new date." },
  pl_building_btn: { kk: "⏳ AI кесте құрып жатыр…", ru: "⏳ AI составляет расписание…", en: "⏳ The AI is building your schedule…" },
  pl_building: { kk: "Кесте құрылып жатыр…", ru: "Расписание составляется…", en: "Building the schedule…" },
  pl_ready: { kk: "Кесте дайын!", ru: "Расписание готово!", en: "Your schedule is ready!" },
  pl_demo: { kk: "Демо режим: API кілті жоқ, кесте жергілікті алгоритммен құрылды.", ru: "Демо-режим: API-ключа нет, расписание составлено локальным алгоритмом.", en: "Demo mode: no API key, so the schedule was built by the local algorithm." },
  pl_fallback: { kk: "{msg} Кесте жергілікті алгоритммен құрылды.", ru: "{msg} Расписание составлено локальным алгоритмом.", en: "{msg} The schedule was built by the local algorithm." },
  pl_no_today: { kk: "Бүгінге жоспарланған тапсырма жоқ.", ru: "На сегодня задач не запланировано.", en: "No tasks planned for today." },
  pl_todo_item: { kk: "{subject}: {task} ({hours} сағ)", ru: "{subject}: {task} ({hours} ч)", en: "{subject}: {task} ({hours} h)" },
  pl_todo_added: { kk: "{n} тапсырма to-do тізіміне қосылды.", ru: "Добавлено задач в to-do: {n}.", en: "{n} task(s) added to the to-do list." },
  pl_todo_dup: { kk: "Бұл тапсырмалар тізімде бар.", ru: "Эти задачи уже есть в списке.", en: "These tasks are already on the list." },
  pl_need_plan: { kk: "Алдымен кесте құрыңыз.", ru: "Сначала составьте расписание.", en: "Build a schedule first." },
  ics_empty: { kk: "Кестеде оқу сабағы жоқ", ru: "В расписании нет учебных занятий", en: "The schedule has no study sessions" },
  ics_saved: { kk: "📅 {n} оқу сабағы күнтізбе файлына сақталды", ru: "📅 Учебных занятий сохранено в файл календаря: {n}", en: "📅 {n} study session(s) saved to a calendar file" },
  lvl_high: { kk: "Жоғары", ru: "Высокий", en: "High" },
  lvl_mid: { kk: "Орташа", ru: "Средний", en: "Medium" },
  lvl_low: { kk: "Төмен", ru: "Низкий", en: "Low" },
  reason_today: { kk: "Дедлайн — бүгін! Қиындығы {d}/5.", ru: "Дедлайн — сегодня! Сложность {d}/5.", en: "Deadline is today! Difficulty {d}/5." },
  reason_days: { kk: "Дедлайнға {n} күн қалды, қиындығы {d}/5.", ru: "До дедлайна {n} дн., сложность {d}/5.", en: "{n} day(s) to the deadline, difficulty {d}/5." },
  task_final: { kk: "Соңғы қайталау және тапсыру", ru: "Финальное повторение и сдача", en: "Final review and submission" },
  task_review: { kk: "Қайталау, тест/есеп шығару", ru: "Повторение, тесты и задачи", en: "Review, practice tests and problems" },
  task_deep: { kk: "Жаңа тақырыпты терең оқу", ru: "Глубокое изучение новой темы", en: "Deep study of a new topic" },
  task_notes: { kk: "Конспект жазу және жаттығу", ru: "Конспект и упражнения", en: "Notes and practice" },
  tip_top: { kk: "Басымдығы ең жоғары пән — «{name}». Оны зейін жоғары кезде, таңертең оқыңыз.", ru: "Самый приоритетный предмет — «{name}». Занимайтесь им утром, когда внимание на пике.", en: "Your top-priority subject is “{name}”. Study it in the morning, when your focus is highest." },
  tip_pomo: { kk: "Әр 25 минуттан кейін 5 минут демалыңыз — Pomodoro таймерін қолданыңыз.", ru: "После каждых 25 минут отдыхайте 5 минут — используйте Pomodoro-таймер.", en: "Take a 5-minute break after every 25 minutes: use the Pomodoro timer." },
  tip_hours: { kk: "Күніне {h} сағаттан артық жоспарламаңыз: ұйқыға кемінде 7 сағат қалдырыңыз.", ru: "Не планируйте больше {h} ч в день: оставляйте на сон не меньше 7 часов.", en: "Don't plan more than {h} h a day: leave at least 7 hours for sleep." },
  src_ai: { kk: "🤖 AI құрған кесте", ru: "🤖 Расписание от AI", en: "🤖 AI-generated schedule" },
  src_demo: { kk: "⚙️ Демо режим: жергілікті алгоритм", ru: "⚙️ Демо-режим: локальный алгоритм", en: "⚙️ Demo mode: local algorithm" },
  src_fallback: { kk: "⚙️ Жергілікті алгоритм (AI қолжетімсіз)", ru: "⚙️ Локальный алгоритм (AI недоступен)", en: "⚙️ Local algorithm (AI unavailable)" },
  src_lang_note: { kk: " · AI кестесі басқа тілде құрылған", ru: " · AI-расписание составлено на другом языке", en: " · the AI schedule was generated in another language" },
  day_rest: { kk: "Демалыс және өткенді қайталау", ru: "Отдых и повторение пройденного", en: "Rest and review" },
  day_today: { kk: " · бүгін", ru: " · сегодня", en: " · today" },
  aiplan_system: {
    kk: "Сен студенттерге оқу кестесін құратын AI-жоспарлаушысың. Тек таза JSON қайтар, ешқандай қосымша мәтінсіз және markdown-сыз. Барлық мәтін қазақ тілінде болсын.",
    ru: "Ты — AI-планировщик, который составляет студентам учебное расписание. Верни только чистый JSON, без пояснений и без markdown. Весь текст должен быть на русском языке.",
    en: "You are an AI planner that builds study schedules for students. Return only plain JSON, with no extra text and no markdown. All text must be in English."
  },
  aiplan_prompt: {
    kk: `Бүгін: {today}. Күніне бос уақыт: {hours} сағат.
Пәндер: {subjects}
(difficulty — қиындық 1–5, мұнда 5 ең қиын; deadline — тапсыру күні.)
Келесі 7 күнге кесте құр: {days}.
Ережелер: әр күннің сағаттар қосындысы жақшада көрсетілген шектен аспасын (сабақтар ескерілген; шек 0 болса — сол күні оқу жоқ); пәнді оның дедлайнынан кейінгі күнге қойма; дедлайны жақын әрі қиын пәнге көбірек уақыт бер; сағаттар 0.5-ке еселі болсын; task — сол күні нақты не істеу керегі (қысқа). level өрісі тек "high", "mid" немесе "low" болсын.
Жауап құрылымы:
{"priorities":[{"subject":"...","level":"high|mid|low","reason":"..."}],
 "days":[{"date":"YYYY-MM-DD","items":[{"subject":"...","hours":1.5,"task":"..."}]}],
 "tips":["...","...","..."]}`,
    ru: `Сегодня: {today}. Свободное время в день: {hours} ч.
Предметы: {subjects}
(difficulty — сложность 1–5, где 5 — самый сложный; deadline — дата сдачи.)
Составь расписание на следующие 7 дней: {days}.
Правила: сумма часов за день не больше лимита в скобках (пары уже учтены; если лимит 0 — в этот день учёбы нет); не ставь предмет на день после его дедлайна; давай больше времени сложным предметам с близким дедлайном; часы кратны 0.5; task — что конкретно сделать в этот день (кратко). Поле level — только "high", "mid" или "low".
Структура ответа:
{"priorities":[{"subject":"...","level":"high|mid|low","reason":"..."}],
 "days":[{"date":"YYYY-MM-DD","items":[{"subject":"...","hours":1.5,"task":"..."}]}],
 "tips":["...","...","..."]}`,
    en: `Today: {today}. Free time per day: {hours} hours.
Subjects: {subjects}
(difficulty is 1–5, where 5 is the hardest; deadline is the due date.)
Build a schedule for the next 7 days: {days}.
Rules: the hours for a day must not exceed that day's limit in brackets (classes are already accounted for; a limit of 0 means no study that day); never schedule a subject after its deadline; give more time to hard subjects with close deadlines; hours must be multiples of 0.5; task is what exactly to do that day (short). The level field must be only "high", "mid" or "low".
Response structure:
{"priorities":[{"subject":"...","level":"high|mid|low","reason":"..."}],
 "days":[{"date":"YYYY-MM-DD","items":[{"subject":"...","hours":1.5,"task":"..."}]}],
 "tips":["...","...","..."]}`
  },
  aiplan_err_json: { kk: "AI жауабын оқу мүмкін болмады (JSON қатесі).", ru: "Не удалось прочитать ответ AI (ошибка JSON).", en: "Couldn't read the AI reply (JSON error)." },
  aiplan_err_struct: { kk: "AI жауабының құрылымы дұрыс емес.", ru: "Неверная структура ответа AI.", en: "The AI reply has the wrong structure." },
  aiplan_err_empty: { kk: "AI кестесі бос болып шықты.", ru: "AI вернул пустое расписание.", en: "The AI schedule came back empty." },

  /* To-do */
  todo_done_aria: { kk: "Орындалды деп белгілеу", ru: "Отметить как выполненное", en: "Mark as done" },
  todo_del_aria: { kk: "Тапсырманы өшіру", ru: "Удалить задачу", en: "Delete task" },
  todo_empty: { kk: "Тапсырма жоқ. Жаңа тапсырма қосыңыз.", ru: "Задач нет. Добавьте новую задачу.", en: "No tasks yet. Add a new one." },
  todo_counter: { kk: "Орындалды: {d} / {n}", ru: "Выполнено: {d} / {n}", en: "Done: {d} / {n}" },
  todo_err: { kk: "Тапсырма мәтінін жазыңыз.", ru: "Введите текст задачи.", en: "Type the task text." },

  /* Pomodoro */
  pomo_focus: { kk: "Фокус уақыты", ru: "Время фокуса", en: "Focus time" },
  pomo_break: { kk: "Үзіліс", ru: "Перерыв", en: "Break" },
  pomo_focus_short: { kk: "Фокус", ru: "Фокус", en: "Focus" },
  pomo_start: { kk: "▶ Старт", ru: "▶ Старт", en: "▶ Start" },
  pomo_resume: { kk: "▶ Жалғастыру", ru: "▶ Продолжить", en: "▶ Resume" },
  pomo_done_toast: { kk: "🍅 Pomodoro аяқталды! 5 минут демал.", ru: "🍅 Pomodoro завершён! Отдохни 5 минут.", en: "🍅 Pomodoro done! Take a 5-minute break." },

  /* ================= ТАЛДАУ (HTML) ================= */
  title_analytics: { ru: "StudyFlow AI — Моя аналитика", en: "StudyFlow AI — My analytics" },
  desc_analytics: { ru: "Личная аналитика: опиши свой день и посмотри прогноз балла и GPA через 4 недели по плану StudyFlow.", en: "Personal analytics: describe your day and see your predicted score and GPA after 4 weeks on the StudyFlow plan." },
  an_h1: { ru: 'Моя <span class="grad-text">аналитика</span>', en: 'My <span class="grad-text">analytics</span>' },
  an_lead: { ru: "Опиши свой день и посмотри, как изменятся твой экзаменационный балл и GPA через 4 недели по плану StudyFlow. Прогноз основан на модели, обученной на данных 1000 студентов, а отметки в дневнике показывают реальный прогресс.", en: "Describe your typical day and see how your exam score and GPA would change after 4 weeks on the StudyFlow plan. The forecast comes from a model trained on data from 1,000 students, and your daily check-ins show your real progress." },
  an_jump: { ru: "Разделы страницы", en: "Page sections" },
  an_j1: { ru: "<b>1</b> Мой день", en: "<b>1</b> My day" },
  an_j2: { ru: "<b>2</b> Прогноз", en: "<b>2</b> Forecast" },
  an_j3: { ru: "<b>3</b> Дневник", en: "<b>3</b> Check-in" },
  an_j4: { ru: "<b>4</b> План на 28 дней", en: "<b>4</b> 28-day plan" },
  an_j5: { ru: "<b>5</b> Анализ", en: "<b>5</b> Analysis" },
  an_j6: { ru: "<b>6</b> Основа исследования", en: "<b>6</b> Research basis" },
  an_s1: { ru: "<h2>Мой обычный день</h2><p>Честно опиши свой типичный день. Данные хранятся только в твоём браузере.</p>", en: "<h2>My current day</h2><p>Describe a typical day honestly. Your data stays in your browser only.</p>" },
  an_gpa: { ru: 'Текущий GPA <span class="muted">(необязательно)</span>', en: 'Current GPA <span class="muted">(optional)</span>' },
  an_gpa_none: { ru: "Не знаю / не указывать", en: "Don't know / prefer not to say" },
  an_gpa_hint: { ru: "Если укажешь, прогноз подстроится под тебя.", en: "If you add it, the forecast adapts to you." },
  an_pace: { ru: "Темп плана", en: "Plan pace" },
  pace0_btn: { ru: "🌱 Лёгкий", en: "🌱 Light" },
  pace1_btn: { ru: "⚡ Средний", en: "⚡ Moderate" },
  pace2_btn: { ru: "🔥 Активный", en: "🔥 Intensive" },
  an_plan_for: { ru: "План StudyFlow для тебя:", en: "Your StudyFlow plan:" },
  an_s2: { ru: "<h2>Прогноз: сейчас и через 4 недели</h2><p>Если выполнишь план, по модели твой результат изменится так.</p>", en: "<h2>Forecast: now and in 4 weeks</h2><p>If you follow the plan, this is how the model expects your result to change.</p>" },
  rc_now: { kk: "Қазір", ru: "Сейчас", en: "Now" },
  rc_after: { ru: "Через 4 недели", en: "In 4 weeks" },
  rc_delta: { ru: "Рост", en: "Gain" },
  rc_delta_sub: { ru: "баллов (из 100)", en: "points (out of 100)" },
  rc_rank: { ru: "Среди 1000 студентов", en: "Among 1,000 students" },
  ch_day_h: { ru: "🕐 Мои сутки: сейчас и по плану", en: "🕐 My 24 hours: now vs. with the plan" },
  ch_day_aria: { ru: "Распределение суток: сейчас и по плану", en: "How the day is split: now vs. with the plan" },
  ch_trend_h: { ru: "📈 Как растёт балл: план и факт", en: "📈 How the score grows: plan vs. actual" },
  ch_trend_aria: { ru: "Прогнозируемый балл по дням", en: "Predicted score by day" },
  ch_gain_h: { ru: "🧩 Из чего складывается рост?", en: "🧩 Where does the gain come from?" },
  ch_gain_aria: { ru: "Вклад каждого изменения в балл", en: "Each change's contribution to the score" },
  ch_rank_h: { ru: "👥 Моё место среди 1000 студентов", en: "👥 My place among 1,000 students" },
  ch_rank_aria: { ru: "Распределение студентов по баллам", en: "Distribution of students by score" },
  an_s3: { ru: "<h2>Дневник: отметка за сегодня</h2><p>1 минута в день: сколько ты сегодня учился, спал и провёл за экраном. Время учёбы заполняется автоматически из Pomodoro-сессий.</p>", en: "<h2>Check-in: today's entry</h2><p>One minute a day: how long you studied, slept and spent on screens today. Study time is filled in automatically from your Pomodoro sessions.</p>" },
  ci_date: { ru: "Дата", en: "Date" },
  ci_study: { ru: "Учёба, ч", en: "Study, h" },
  ci_sleep: { ru: "Сон, ч", en: "Sleep, h" },
  ci_screen: { ru: "Экран (соцсети + сериалы), ч", en: "Screen (social + shows), h" },
  ci_save: { ru: "💾 Сохранить отметку", en: "💾 Save entry" },
  ci_demo: { ru: "🧪 Добавить пример отметок", en: "🧪 Add sample entries" },
  ci_demo_t: { ru: "Для демонстрации на защите: добавляет примерные отметки за последние дни", en: "For demos: adds sample entries for the last few days" },
  ci_clear: { ru: "Очистить отметки", en: "Clear entries" },
  an_s4: { ru: "<h2>План на 28 дней и таблица прогноза</h2><p>На каждый день — план учёбы, сна и экранного времени, число Pomodoro, прогнозируемый балл и статус выполнения. Нажми на название столбца, чтобы отсортировать.</p>", en: "<h2>28-day plan and forecast table</h2><p>For each day: planned study, sleep and screen time, Pomodoro count, predicted score and status. Click a column name to sort.</p>" },
  tb_search: { ru: "Поиск (день, дата или статус)", en: "Search (day, date or status)" },
  tb_search_ph: { ru: "Например: Сб, 12.12, выполнено", en: "E.g. Sat, 12.12, done" },
  tb_week: { ru: "Неделя", en: "Week" },
  tb_all: { ru: "Все", en: "All" },
  tb_w1: { ru: "1-я неделя", en: "Week 1" },
  tb_w2: { ru: "2-я неделя", en: "Week 2" },
  tb_w3: { ru: "3-я неделя", en: "Week 3" },
  tb_w4: { ru: "4-я неделя", en: "Week 4" },
  tb_status: { ru: "Статус", en: "Status" },
  tb_reset: { ru: "Сбросить фильтр", en: "Reset filters" },
  th_n: { ru: "День", en: "Day" },
  th_date: { ru: "Дата", en: "Date" },
  th_study_t: { ru: "Запланированное время учёбы", en: "Planned study time" },
  th_pomo_t: { ru: "25-минутные Pomodoro-сессии", en: "25-minute Pomodoro sessions" },
  th_screen: { ru: "Экран, ч", en: "Screen, h" },
  th_actual_t: { ru: "Фактическое время учёбы из дневника", en: "Actual study time from your check-ins" },
  th_actual: { ru: "Факт учёбы", en: "Actual study" },
  th_score: { ru: "Прогноз, балл", en: "Forecast, pts" },
  st_done: { kk: "✅ Орындалды", ru: "✅ Выполнено", en: "✅ Done" },
  st_partial: { kk: "🟡 Жартылай", ru: "🟡 Частично", en: "🟡 Partial" },
  st_missed: { kk: "⚪ Белгі жоқ", ru: "⚪ Нет отметки", en: "⚪ No entry" },
  st_today: { kk: "📍 Бүгін", ru: "📍 Сегодня", en: "📍 Today" },
  st_plan: { kk: "🗓 Алда", ru: "🗓 Впереди", en: "🗓 Upcoming" },
  an_s5: { ru: "<h2>Мой анализ</h2><p>Текст строится автоматически из твоих данных и обновляется при каждом изменении.</p>", en: "<h2>My analysis</h2><p>This text is generated from your data and updates with every change.</p>" },
  an_ai_btn: { ru: "🤖 Получить личный совет от AI", en: "🤖 Get personal advice from AI" },
  an_note: { ru: "Примечание: прогноз — статистическая оценка при условии выполнения плана, а не гарантия. Модель обучена на смоделированных (simulated) данных 1000 студентов, опубликованных на Kaggle в учебных целях; корреляция не доказывает причинно-следственную связь.", en: "Note: the forecast is a statistical estimate that assumes you follow the plan, not a guarantee. The model was trained on simulated data for 1,000 students published on Kaggle for educational use; correlation does not prove causation." },
  an_s6: { ru: "<h2>Основа исследования: 1000 студентов</h2><p>Модель прогноза обучена на этих данных. Основные закономерности:</p>", en: "<h2>Research basis: 1,000 students</h2><p>The forecasting model was trained on this data. Key patterns:</p>" },
  fd1_h: { ru: "+1 час учёбы", en: "+1 hour of study" },
  fd1_p: { ru: 'Если остальные привычки не меняются, лишний час учёбы в день повышает балл на столько. Средний балл тех, кто учится меньше часа, — <b data-stat="scoreBin0"></b>, у тех, кто учится 6+ часов, — <b data-stat="scoreBin6"></b>.', en: 'With other habits unchanged, one extra hour of study a day raises the score by this much. Students who study less than 1 hour average <b data-stat="scoreBin0"></b>; those who study 6+ hours average <b data-stat="scoreBin6"></b>.' },
  fd2_h: { ru: "+1 час соцсетей", en: "+1 hour of social media" },
  fd2_p: { ru: 'Каждый час сериалов — −<b data-stat="effNetflix"></b> балла. Средний балл тех, кто проводит у экрана 5+ часов в день, — <b data-stat="scoreScreenHigh"></b>, менее 3 часов — <b data-stat="scoreScreenLow"></b>.', en: 'Each hour of shows costs −<b data-stat="effNetflix"></b> pts. Students with 5+ hours of screen time a day average <b data-stat="scoreScreenHigh"></b>; under 3 hours, <b data-stat="scoreScreenLow"></b>.' },
  fd3_h: { ru: "Точность модели", en: "Model accuracy" },
  fd3_p: { ru: 'Модель обучена на 800 студентах и проверена на 200, которых она не видела: средняя ошибка ±<b data-stat="mae"></b> балла, R² = <b data-stat="r2"></b> (объясняет <b data-stat="r2pct"></b>% разброса баллов).', en: 'The model was trained on 800 students and tested on 200 it had never seen: mean error ±<b data-stat="mae"></b> pts, R² = <b data-stat="r2"></b> (it explains <b data-stat="r2pct"></b>% of the variation in scores).' },
  src_h: { ru: "🗂 Откуда данные?", en: "🗂 Where does the data come from?" },
  src_p: { ru: '<b>Источник:</b> открытый набор данных «Student Habits vs Academic Performance» (<a href="https://www.kaggle.com/datasets/jayaantanaath/student-habits-vs-academic-performance" target="_blank" rel="noopener">Kaggle</a>) — учёба, сон, экранное время, посещаемость и экзаменационный балл 1000 студентов. Средний студент учится <b data-stat="avgStudy"></b> ч в день, спит <b data-stat="avgSleep"></b> ч, проводит у экрана <b data-stat="avgScreen"></b> ч; средний балл — <b data-stat="avgScore"></b>.', en: '<b>Source:</b> the open dataset “Student Habits vs Academic Performance” (<a href="https://www.kaggle.com/datasets/jayaantanaath/student-habits-vs-academic-performance" target="_blank" rel="noopener">Kaggle</a>): study time, sleep, screen time, attendance and exam scores of 1,000 students. The average student studies <b data-stat="avgStudy"></b> h a day, sleeps <b data-stat="avgSleep"></b> h and spends <b data-stat="avgScreen"></b> h on screens; the average score is <b data-stat="avgScore"></b>.' },
  src_sum: { ru: "Как обрабатывались данные и как работает модель", en: "How the data was processed and how the model works" },
  src_1: { ru: '<b>Проверка:</b> <span data-stat="rowsRaw"></span> строк, повторяющихся ID — <span data-stat="dupes"></span>; пропуски только в ненужном для анализа столбце (образование родителей, <span data-stat="missing"></span> строк).', en: '<b>Validation:</b> <span data-stat="rowsRaw"></span> rows, duplicate IDs: <span data-stat="dupes"></span>; missing values only in a column not used in the analysis (parental education, <span data-stat="missing"></span> rows).' },
  src_2: { ru: "<b>Очистка:</b> проверены диапазоны значений (часы 0–24, проценты и баллы 0–100), сумма часов за сутки не превышает 24.", en: "<b>Cleaning:</b> value ranges were checked (hours 0–24, percentages and scores 0–100), and the daily hours never add up to more than 24." },
  src_3: { ru: "<b>Новые показатели:</b> экранное время = соцсети + Netflix; экзаменационный балл переведён в GPA (0–4,0) по шкале кредитной технологии обучения РК.", en: "<b>New features:</b> screen time = social media + Netflix; exam scores were converted to GPA (0–4.0) using Kazakhstan's credit-system grading scale." },
  src_4: { ru: '<b>Экспорт:</b> скрипт на Python (pandas) сохраняет данные в файл <code>data.js</code> и таблицу <a href="students_processed.csv" download>students_processed.csv</a>.', en: '<b>Export:</b> a Python (pandas) script saves the data to <code>data.js</code> and to the <a href="students_processed.csv" download>students_processed.csv</a> table.' },
  src_5: { ru: "<b>Модель:</b> браузер обучает многофакторную линейную регрессию методом наименьших квадратов по семи факторам (учёба, сон, соцсети, сериалы, посещаемость, спорт, самочувствие).", en: "<b>Model:</b> the browser fits a multiple linear regression by least squares on seven factors (study, sleep, social media, shows, attendance, exercise, mood)." },

  /* ================= ТАЛДАУ (JS) ================= */
  feat_study: { kk: "Оқу, сағ/күн", ru: "Учёба, ч/день", en: "Study, h/day" },
  feat_sleep: { kk: "Ұйқы, сағ", ru: "Сон, ч", en: "Sleep, h" },
  feat_social: { kk: "Әлеуметтік желі, сағ", ru: "Соцсети, ч", en: "Social media, h" },
  feat_netflix: { kk: "Сериал / видео, сағ", ru: "Сериалы / видео, ч", en: "Shows / videos, h" },
  feat_attendance: { kk: "Сабаққа қатысу, %", ru: "Посещаемость, %", en: "Attendance, %" },
  feat_exercise: { kk: "Спорт, күн/апта", ru: "Спорт, дней/нед.", en: "Exercise, days/week" },
  feat_mental: { kk: "Көңіл-күй, өз бағаң (1–10)", ru: "Самочувствие, твоя оценка (1–10)", en: "Mood, self-rating (1–10)" },
  pace0: { kk: "Жеңіл", ru: "Лёгкий", en: "Light" },
  pace1: { kk: "Орташа", ru: "Средний", en: "Moderate" },
  pace2: { kk: "Белсенді", ru: "Активный", en: "Intensive" },
  an_nodata: { kk: "Деректер жүктелмеді (data.js файлын тексеріңіз).", ru: "Данные не загрузились (проверьте файл data.js).", en: "Data failed to load (check data.js)." },
  gain_study: { kk: "{h} сағ оқу", ru: "{h} ч учёбы", en: "{h} h of study" },
  gain_sleep: { kk: "Ұйқы {a} → {b} сағ", ru: "Сон {a} → {b} ч", en: "Sleep {a} → {b} h" },
  gain_social: { kk: "Әлеум. желі −{h} сағ", ru: "Соцсети −{h} ч", en: "Social media −{h} h" },
  gain_netflix: { kk: "Сериал −{h} сағ", ru: "Сериалы −{h} ч", en: "Shows −{h} h" },
  step_study: { kk: "📚 Оқу: {a} → <b>{b} сағ/күн</b> — күніне {p} Pomodoro (25 мин)", ru: "📚 Учёба: {a} → <b>{b} ч/день</b> — {p} Pomodoro в день (по 25 мин)", en: "📚 Study: {a} → <b>{b} h/day</b>, i.e. {p} Pomodoros a day (25 min each)" },
  step_social: { kk: "📱 Әлеуметтік желі: {a} → <b>{b} сағ</b> — фокус кезінде телефон алыста", ru: "📱 Соцсети: {a} → <b>{b} ч</b> — во время фокуса телефон подальше", en: "📱 Social media: {a} → <b>{b} h</b>; keep your phone away while focusing" },
  step_netflix: { kk: "🎬 Сериал: {a} → <b>{b} сағ</b> — тек тапсырмадан кейін", ru: "🎬 Сериалы: {a} → <b>{b} ч</b> — только после заданий", en: "🎬 Shows: {a} → <b>{b} h</b>, only after your tasks" },
  step_sleep: { kk: "😴 Ұйқы: {a} → <b>{b} сағ</b> — ұйықтардан 1 сағат бұрын экран өшеді", ru: "😴 Сон: {a} → <b>{b} ч</b> — за час до сна экран выключается", en: "😴 Sleep: {a} → <b>{b} h</b>; screens off an hour before bed" },
  step_ok: { kk: "Сенің режимің онсыз да мықты — оны сақтап, күнделікті толтыр.", ru: "Твой режим и так хорош — сохраняй его и заполняй дневник.", en: "Your routine is already strong: keep it up and fill in your check-ins." },
  step_gradual: { kk: "🗓 Өзгеріс біртіндеп: әр апта мақсатқа 25%-ға жақындайсың", ru: "🗓 Изменения постепенные: каждую неделю ты на 25% ближе к цели", en: "🗓 Change is gradual: each week you get 25% closer to the target" },
  plan_finished: { kk: "Жоспар аяқталды ({d} басталған).", ru: "План завершён (начат {d}).", en: "Plan finished (started {d})." },
  plan_running: { kk: "Жоспар {d} басталды · {n}-күн / {total}", ru: "План начат {d} · день {n} из {total}", en: "Plan started {d} · day {n} of {total}" },
  plan_restart_btn: { kk: "↺ Қайта бастау", ru: "↺ Начать заново", en: "↺ Restart" },
  plan_preview: { kk: "Әзірге алдын ала қарау: жоспар басталмаған.", ru: "Пока это предпросмотр: план не начат.", en: "This is a preview: the plan hasn't started yet." },
  plan_start_btn: { kk: "🚀 Жоспарды бастау", ru: "🚀 Начать план", en: "🚀 Start the plan" },
  rank_sub: { kk: "студенттен жоғары", ru: "студентов ниже тебя", en: "of students are below you" },
  chart_err: { kk: "Chart.js жүктелмеді (chart.umd.min.js файлын тексеріңіз).", ru: "Chart.js не загрузился (проверьте файл chart.umd.min.js).", en: "Chart.js failed to load (check chart.umd.min.js)." },
  ch_sleep: { kk: "Ұйқы", ru: "Сон", en: "Sleep" },
  ch_study: { kk: "Оқу", ru: "Учёба", en: "Study" },
  ch_screen: { kk: "Экран", ru: "Экран", en: "Screen" },
  ch_rest: { kk: "Қалғаны (сабақ, жол, тамақ)", ru: "Остальное (пары, дорога, еда)", en: "Other (classes, commute, meals)" },
  ch_withplan: { kk: "Жоспармен", ru: "По плану", en: "With plan" },
  ch_hours_axis: { kk: "Сағат (тәулік = 24)", ru: "Часы (сутки = 24)", en: "Hours (day = 24)" },
  ch_plan_ds: { kk: "Жоспар бойынша болжам", ru: "Прогноз по плану", en: "Forecast on plan" },
  ch_actual_ds: { kk: "Нақты (күнделік бойынша)", ru: "Факт (по дневнику)", en: "Actual (from check-ins)" },
  ch_score_axis: { kk: "Болжамды балл", ru: "Прогнозируемый балл", en: "Predicted score" },
  ch_gain_axis: { kk: "Балға үлесі", ru: "Вклад в балл", en: "Contribution to score" },
  ch_students: { kk: "Студент саны", ru: "Число студентов", en: "Number of students" },
  ch_exam: { kk: "Емтихан балы", ru: "Экзаменационный балл", en: "Exam score" },
  ch_n_students: { kk: "{n} студент", ru: "{n} студ.", en: "{n} students" },
  tk_day: { kk: "💡 Жоспармен оқуға <b>+{a} сағ</b> қосылады, экран <b>{b} сағ</b> азаяды. Қосымша уақыт негізінен экраннан алынады — тәуліктің қалған бөлігі өзгермейді.", ru: "💡 По плану учёба вырастет на <b>+{a} ч</b>, экран сократится на <b>{b} ч</b>. Дополнительное время берётся в основном из экранного — остальная часть суток не меняется.", en: "💡 With the plan, study grows by <b>+{a} h</b> and screen time drops by <b>{b} h</b>. The extra time comes mostly from screens; the rest of the day stays the same." },
  tk_trend_logged: { kk: "💡 Күлгін — жоспар, жасыл — сенің нақты белгілерің бойынша болжам. Жасыл сызық күлгінге жақын болса, жоспар орындалып жатыр.", ru: "💡 Фиолетовая — план, зелёная — прогноз по твоим реальным отметкам. Если зелёная линия близко к фиолетовой, план выполняется.", en: "💡 Purple is the plan, green is the forecast from your real check-ins. If the green line stays close to the purple one, you're on track." },
  tk_trend_none: { kk: "💡 Балл бірден емес, әдет қалыптасқан сайын біртіндеп өседі: {a} → <b>{b}</b>. Күнделікті толтырсаң, мұнда жасыл «нақты» сызық пайда болады.", ru: "💡 Балл растёт не сразу, а постепенно, по мере формирования привычки: {a} → <b>{b}</b>. Если будешь вести дневник, здесь появится зелёная линия «факт».", en: "💡 The score doesn't jump at once; it grows as the habit forms: {a} → <b>{b}</b>. Fill in your check-ins and a green “actual” line will appear here." },
  tk_gain: { kk: "💡 Ең үлкен үлес — <b>{g}</b> (+{v} балл). Барлық өзгеріс бірге шамамен <b>+{t} балл</b> береді.", ru: "💡 Самый большой вклад — <b>{g}</b> (+{v} балла). Все изменения вместе дают примерно <b>+{t} балла</b>.", en: "💡 The biggest contribution is <b>{g}</b> (+{v} pts). All changes together add about <b>+{t} pts</b>." },
  tk_gain_none: { kk: "💡 Таңдалған қарқынмен әдеттерің өзгермейді — режимің онсыз да жақсы.", ru: "💡 При выбранном темпе привычки не меняются — твой режим и так хорош.", en: "💡 At this pace your habits don't change: your routine is already good." },
  tk_rank: { kk: '💡 <span class="lg lg-bad">Қызғылт</span> — қазіргі орның ({now} балл), <span class="lg lg-good">жасыл</span> — жоспардан кейін ({after}). Сен студенттердің <b>{r0}%</b>-ынан → <b>{r1}%</b>-ынан жоғары боласың.', ru: '💡 <span class="lg lg-bad">Розовый</span> — твоё текущее место ({now} балла), <span class="lg lg-good">зелёный</span> — после плана ({after}). Ты будешь выше <b>{r0}%</b> → <b>{r1}%</b> студентов.', en: '💡 <span class="lg lg-bad">Pink</span> is where you are now ({now} pts), <span class="lg lg-good">green</span> is after the plan ({after}). You go from ahead of <b>{r0}%</b> → <b>{r1}%</b> of students.' },
  tb_dayn: { kk: "{n}-күн", ru: "день {n}", en: "day {n}" },
  tb_empty: { kk: "Сәйкес күн табылмады. Сүзгіні өзгертіп көр.", ru: "Подходящих дней не найдено. Попробуй изменить фильтр.", en: "No matching days. Try changing the filters." },
  tb_total: { kk: "Барлығы / орташа", ru: "Итого / среднее", en: "Total / average" },
  tb_count: { kk: "Көрсетілгені: {n} / {total} күн. Барлығы {p} Pomodoro жоспарланған.", ru: "Показано: {n} из {total} дн. Всего запланировано {p} Pomodoro.", en: "Showing {n} of {total} days. {p} Pomodoros planned in total." },
  cmp_eq: { kk: "шамамен тең", ru: "примерно такое же", en: "about the same" },
  cmp_more: { kk: "көбірек", ru: "больше", en: "higher" },
  cmp_less: { kk: "азырақ", ru: "меньше", en: "lower" },
  weak_study: { kk: "оқу уақыты аз", ru: "мало времени на учёбу", en: "too little study time" },
  weak_sleep: { kk: "ұйқы аз", ru: "мало сна", en: "too little sleep" },
  weak_social: { kk: "әлеуметтік желі көп", ru: "много соцсетей", en: "too much social media" },
  weak_netflix: { kk: "сериал көп", ru: "много сериалов", en: "too many shows" },
  weak_attendance: { kk: "сабаққа қатысу төмен", ru: "низкая посещаемость", en: "low attendance" },
  weak_exercise: { kk: "спорт аз", ru: "мало спорта", en: "too little exercise" },
  weak_mental: { kk: "көңіл-күй төмен", ru: "плохое самочувствие", en: "low mood" },
  a1_h: { kk: "1. Қазіргі жағдай", ru: "1. Текущая ситуация", en: "1. Where you are now" },
  a2_h: { kk: "2. Жоспар не береді", ru: "2. Что даст план", en: "2. What the plan gives you" },
  a3_h: { kk: "3. Нақты прогресс", ru: "3. Реальный прогресс", en: "3. Real progress" },
  a4_h: { kk: "4. Қорытынды және ұсыныс", ru: "4. Вывод и рекомендация", en: "4. Conclusion and advice" },
  a1: {
    kk: "Сен күніне <b>{study}</b> сағат оқисың, <b>{sleep}</b> сағат ұйықтайсың, ал әлеуметтік желі мен сериалға <b>{screen}</b> сағат жұмсайсың. 1000 студенттің орташасымен салыстырғанда (оқу {aStudy}, ұйқы {aSleep}, экран {aScreen} сағ) оқу уақытың — {cStudy}, экран уақытың — {cScreen}. Модель бойынша қазіргі болжамды балың — <b>{now}</b> (GPA ≈ {gpa}, {letter}), бұл студенттердің {rank}%-ынан жоғары.{offset}",
    ru: "Ты учишься <b>{study}</b> ч в день, спишь <b>{sleep}</b> ч и тратишь на соцсети и сериалы <b>{screen}</b> ч. По сравнению со средним по 1000 студентам (учёба {aStudy}, сон {aSleep}, экран {aScreen} ч) твоё время учёбы — {cStudy}, экранное время — {cScreen}. По модели твой текущий прогнозируемый балл — <b>{now}</b> (GPA ≈ {gpa}, {letter}), это выше, чем у {rank}% студентов.{offset}",
    en: "You study <b>{study}</b> h a day, sleep <b>{sleep}</b> h and spend <b>{screen}</b> h on social media and shows. Compared with the average of 1,000 students (study {aStudy}, sleep {aSleep}, screen {aScreen} h), your study time is {cStudy} and your screen time is {cScreen}. The model puts your current predicted score at <b>{now}</b> (GPA ≈ {gpa}, {letter}), higher than {rank}% of students.{offset}"
  },
  a1_offset: { kk: " Болжам сен көрсеткен GPA-ға бейімделді ({v} балл).", ru: " Прогноз скорректирован под указанный тобой GPA ({v} балла).", en: " The forecast was adjusted to the GPA you entered ({v} pts)." },
  a2: {
    kk: "«{pace}» қарқынындағы жоспар оқуды {study} сағатқа (күніне {pomo} Pomodoro) жеткізіп, экран уақытын {screen} сағатқа дейін азайтады{sleep}. Әдеттер апта сайын біртіндеп өзгерсе, 4 аптадан кейін болжамды балл <b>{after}</b> болады (GPA ≈ {gpa}, {letter}), яғни <b>{delta}</b> балл. {top}",
    ru: "План в темпе «{pace}» доводит учёбу до {study} ч (по {pomo} Pomodoro в день) и сокращает экранное время до {screen} ч{sleep}. Если привычки будут меняться постепенно каждую неделю, через 4 недели прогнозируемый балл составит <b>{after}</b> (GPA ≈ {gpa}, {letter}), то есть <b>{delta}</b> балла. {top}",
    en: "The “{pace}” plan brings your study time up to {study} h ({pomo} Pomodoros a day) and cuts screen time to {screen} h{sleep}. If your habits shift a little each week, after 4 weeks the predicted score is <b>{after}</b> (GPA ≈ {gpa}, {letter}), a change of <b>{delta}</b> pts. {top}"
  },
  a2_sleep: { kk: ", ұйқыны {h} сағатқа көтереді", ru: ", а сон увеличивает до {h} ч", en: " and raises sleep to {h} h" },
  a2_top: { kk: "Өсімнің ең үлкен бөлігін «{g}» береді (+{v} балл).", ru: "Больше всего роста даёт «{g}» (+{v} балла).", en: "The largest share of the gain comes from “{g}” (+{v} pts)." },
  a3: {
    kk: "Күнделікте <b>{n}</b> белгі бар, оның <b>{done}</b> күні жоспар толық орындалған ({pct}%). Белгі қойылған күндері орта есеппен <b>{actual}</b> сағат оқыдың, ал жоспар — {planned} сағат. Нақты белгілер бойынша соңғы болжам — <b>{last}</b> балл. {verdict}",
    ru: "В дневнике <b>{n}</b> отметок, из них <b>{done}</b> дн. план выполнен полностью ({pct}%). В отмеченные дни ты в среднем учился <b>{actual}</b> ч при плане {planned} ч. Последний прогноз по реальным отметкам — <b>{last}</b> балла. {verdict}",
    en: "You have <b>{n}</b> check-ins, and on <b>{done}</b> of those days the plan was fully met ({pct}%). On logged days you studied <b>{actual}</b> h on average against a plan of {planned} h. The latest forecast from your real entries is <b>{last}</b> pts. {verdict}"
  },
  a3_good: { kk: "Жоспардан қалмай келесің — осы қарқынды сақта.", ru: "Ты идёшь по плану — сохраняй этот темп.", en: "You're keeping up with the plan: hold this pace." },
  a3_behind: { kk: "Жоспардан біраз қалып жатырсың: Pomodoro таймерін күн басында іске қосып көр.", ru: "Ты немного отстаёшь от плана: попробуй запускать Pomodoro-таймер в начале дня.", en: "You're falling a bit behind: try starting the Pomodoro timer at the beginning of the day." },
  a3_none: { kk: "Әзірге күнделікте белгі жоқ. Күн сайын «Бүгінгі белгіні» толтырсаң (Pomodoro сессиялары оқу уақытына автоматты қосылады), бұл абзацта жоспардың қаншалықты орындалып жатқаны және нақты деректер бойынша болжам шығады. Жоспарда барлығы {p} Pomodoro сессиясы бар.", ru: "В дневнике пока нет отметок. Если каждый день заполнять «Отметку за сегодня» (Pomodoro-сессии автоматически добавляются ко времени учёбы), здесь появится, насколько выполняется план, и прогноз по реальным данным. Всего в плане {p} Pomodoro-сессий.", en: "No check-ins yet. If you fill in “Today's entry” every day (Pomodoro sessions are added to your study time automatically), this paragraph will show how well you're following the plan and a forecast based on real data. The plan has {p} Pomodoro sessions in total." },
  a4_weak: { kk: "Орташа студентпен салыстырғанда сенің ең әлсіз тұсың — {name}: ол балыңды шамамен {v} балға төмендетеді. Алдымен осыдан баста.", ru: "По сравнению со средним студентом твоё самое слабое место — {name}: это снижает балл примерно на {v}. Начни с этого.", en: "Compared with the average student, your weakest point is {name}: it lowers your score by about {v} pts. Start there." },
  a4_ok: { kk: "Барлық факторларың орташадан жаман емес — басты резерв оқу уақытын тұрақты ұстау.", ru: "Все твои факторы не хуже среднего — главный резерв в стабильном времени учёбы.", en: "None of your factors is below average: your main lever is keeping study time steady." },
  a4_tail: { kk: " Зерттеу деректерінде оқу уақыты — ең күшті фактор (+1 сағат ≈ +{effStudy} балл), ал әлеуметтік желінің әр сағаты балды {effSocial}-ға төмендетеді. StudyFlow құралдары осыған бағытталған: AI-планер оқу уақытын пәндерге бөледі, Pomodoro фокусты сақтайды, ал AI-кеңесші ұйқы мен алаңдатқыштар бойынша көмектеседі.", ru: " В данных исследования время учёбы — самый сильный фактор (+1 ч ≈ +{effStudy} балла), а каждый час соцсетей снижает балл на {effSocial}. На это и направлены инструменты StudyFlow: AI-планер распределяет время учёбы по предметам, Pomodoro помогает сохранять фокус, а AI-консультант подскажет про сон и отвлекающие факторы.", en: " In the research data, study time is the strongest factor (+1 h ≈ +{effStudy} pts), while every hour of social media lowers the score by {effSocial}. That's what StudyFlow's tools target: the AI planner splits study time across subjects, Pomodoro keeps you focused, and the AI advisor helps with sleep and distractions." },
  ci_pomo: { kk: "🍅 Осы күні {n} Pomodoro = {h} сағ", ru: "🍅 В этот день {n} Pomodoro = {h} ч", en: "🍅 {n} Pomodoros that day = {h} h" },
  ci_nopomo: { kk: "Pomodoro сессиясы жоқ", ru: "Нет Pomodoro-сессий", en: "No Pomodoro sessions" },
  ci_streak: { kk: "🔥 {n} күн қатарынан", ru: "🔥 {n} дн. подряд", en: "🔥 {n}-day streak" },
  ci_total: { kk: "Барлығы {n} белгі", ru: "Всего отметок: {n}", en: "{n} entries in total" },
  ci_none: { kk: "Әлі белгі жоқ — бірінші белгіні қос!", ru: "Отметок пока нет — добавь первую!", en: "No entries yet: add your first one!" },
  ci_err_date: { kk: "Бүгінгі немесе өткен күнді таңда.", ru: "Выбери сегодняшний или прошедший день.", en: "Pick today or a past date." },
  ci_err_range: { kk: "Сағатты 0 мен 16 аралығында енгіз.", ru: "Введи часы от 0 до 16.", en: "Enter hours between 0 and 16." },
  ci_err_24: { kk: "Оқу + ұйқы + экран тәуліктен (24 сағ) аспауы керек.", ru: "Учёба + сон + экран не должны превышать сутки (24 ч).", en: "Study + sleep + screen can't exceed 24 hours." },
  ci_saved: { kk: "✅ {d} белгісі сақталды", ru: "✅ Отметка за {d} сохранена", en: "✅ Entry for {d} saved" },
  ci_clear_confirm: { kk: "Барлық күнделік белгілері өшірілсін бе?", ru: "Удалить все отметки дневника?", en: "Delete all check-in entries?" },
  ci_cleared: { kk: "Белгілер тазаланды", ru: "Отметки очищены", en: "Entries cleared" },
  ci_demo_confirm: { kk: "Мысал режимі: жоспар 10 күн бұрын басталған деп белгіленіп, соңғы күндерге мысал белгілер қосылады. Жалғастырамыз ба?", ru: "Демо-режим: план будет отмечен как начатый 10 дней назад, и за последние дни добавятся примерные отметки. Продолжить?", en: "Sample mode: the plan will be marked as started 10 days ago and sample entries will be added for recent days. Continue?" },
  ci_demo_done: { kk: "🧪 Мысал белгілер қосылды", ru: "🧪 Примерные отметки добавлены", en: "🧪 Sample entries added" },
  plan_restart_confirm: { kk: "Жоспар бүгіннен қайта басталсын ба? Күнделік белгілері сақталады.", ru: "Начать план заново с сегодняшнего дня? Отметки дневника сохранятся.", en: "Restart the plan from today? Your check-ins will be kept." },
  plan_started_toast: { kk: "🚀 Жоспар басталды! Күн сайын белгі қоюды ұмытпа.", ru: "🚀 План начат! Не забывай отмечаться каждый день.", en: "🚀 Plan started! Don't forget to check in every day." },
  adv_loading: { kk: "AI кеңес құрастырып жатыр…", ru: "AI готовит совет…", en: "The AI is preparing advice…" },
  adv_system: {
    kk: "Сен StudyFlow AI кеңесшісісің. Тек қазақ тілінде жауап бер. Студенттің уақыт бөлінісі, 4 апталық жоспары және модель болжамына сүйеніп, 4–5 нақты, орындалатын қадам ұсын және бір күндік қысқа үлгі кесте құр. Болжам — статистикалық модельдің бағасы екенін бір сөйлеммен ескерт. Медициналық диагноз қойма.",
    ru: "Ты — консультант StudyFlow AI. Отвечай только на русском языке. Опираясь на распределение времени студента, его 4-недельный план и прогноз модели, предложи 4–5 конкретных выполнимых шагов и составь короткое примерное расписание на один день. Одним предложением предупреди, что прогноз — оценка статистической модели. Не ставь медицинских диагнозов.",
    en: "You are the StudyFlow AI advisor. Reply only in English. Based on the student's time use, 4-week plan and the model's forecast, suggest 4–5 concrete, doable steps and draft a short sample schedule for one day. Mention in one sentence that the forecast is a statistical model's estimate. Do not give medical diagnoses."
  },
  adv_prompt: {
    kk: "Студент профилі: {profile}.\nЖоспар («{pace}»): оқу {study} сағ, әлеуметтік желі {social} сағ, сериал {netflix} сағ, ұйқы {sleep} сағ.\nБолжам: қазір {now} балл, 4 аптадан кейін {after} балл.\nӨсім үлестері: {gains}.\nКүнделік белгілері: {logged} күн{avg}.",
    ru: "Профиль студента: {profile}.\nПлан («{pace}»): учёба {study} ч, соцсети {social} ч, сериалы {netflix} ч, сон {sleep} ч.\nПрогноз: сейчас {now} балла, через 4 недели {after} балла.\nВклад в рост: {gains}.\nОтметок в дневнике: {logged} дн.{avg}.",
    en: "Student profile: {profile}.\nPlan (“{pace}”): study {study} h, social media {social} h, shows {netflix} h, sleep {sleep} h.\nForecast: now {now} pts, in 4 weeks {after} pts.\nGain contributions: {gains}.\nCheck-ins: {logged} days{avg}."
  },
  adv_none: { kk: "жоқ", ru: "нет", en: "none" },
  adv_avg: { kk: ", орташа нақты оқу {h} сағ", ru: ", в среднем фактическая учёба {h} ч", en: ", average actual study {h} h" },
  adv_demo: {
    kk: "**Демо режим** (API кілті жоқ) — модель негізіндегі кеңес:\n{gains}\n• Күн басында {pomo} Pomodoro сессиясын жоспарла, ең қиын пәннен баста.\n• Фокус кезінде телефонды басқа бөлмеге қой.\n• Ұйықтардан 1 сағат бұрын экранды өшір.\nЕскерту: бұл — 1000 студенттің деректеріндегі статистикалық болжам, кепілдік емес.",
    ru: "**Демо-режим** (нет API-ключа) — совет на основе модели:\n{gains}\n• В начале дня запланируй {pomo} Pomodoro-сессий, начни с самого сложного предмета.\n• Во время фокуса оставляй телефон в другой комнате.\n• Выключай экран за час до сна.\nПримечание: это статистический прогноз на данных 1000 студентов, а не гарантия.",
    en: "**Demo mode** (no API key): advice based on the model:\n{gains}\n• Plan {pomo} Pomodoro sessions at the start of the day and begin with the hardest subject.\n• Leave your phone in another room while you focus.\n• Turn screens off an hour before bed.\nNote: this is a statistical forecast from data on 1,000 students, not a guarantee."
  },
  adv_gain_line: { kk: "• {g} — болжам бойынша +{v} балл.", ru: "• {g} — по прогнозу +{v} балла.", en: "• {g}: +{v} pts by the forecast." },
  adv_keep: { kk: "• Қазіргі режимді сақта.", ru: "• Сохраняй текущий режим.", en: "• Keep your current routine." },

  /* ================= AI-КЕҢЕСШІ (HTML) ================= */
  title_assistant: { ru: "StudyFlow AI — AI-консультант", en: "StudyFlow AI — AI Advisor" },
  desc_assistant: { ru: "AI-консультант по управлению временем и учебной продуктивности на казахском, русском и английском языках.", en: "An AI advisor on time management and study productivity in Kazakh, Russian and English." },
  as_h1: { ru: 'AI-<span class="grad-text">консультант</span>', en: 'AI <span class="grad-text">Advisor</span>' },
  as_lead: { ru: "Задайте вопрос об управлении временем и учебной продуктивности — консультант ответит на русском языке.", en: "Ask about time management and study productivity, and the advisor will answer in English." },
  as_bot: { ru: "Консультант StudyFlow", en: "StudyFlow Advisor" },
  as_bot_sub: { ru: "Управление временем · Учебная продуктивность", en: "Time management · Study productivity" },
  as_quick: { ru: "Готовые вопросы", en: "Suggested questions" },
  chip1: { ru: "До экзамена 3 дня, что делать?", en: "My exam is in 3 days. What should I do?" },
  chip2: { ru: "Как найти мотивацию?", en: "How do I find motivation?" },
  chip3: { ru: "Как работает метод Pomodoro?", en: "How does the Pomodoro technique work?" },
  chip4: { ru: "Как наладить режим сна?", en: "How can I fix my sleep schedule?" },
  chip5: { ru: "Что показывают данные аналитики?", en: "What does the analytics data show?" },
  as_ph: { ru: "Напишите свой вопрос...", en: "Type your question..." },
  as_msg: { ru: "Сообщение", en: "Message" },
  as_side_h: { ru: "💡 О чём можно спросить?", en: "💡 What can I ask?" },
  as_l1: { ru: "План подготовки к экзамену", en: "An exam preparation plan" },
  as_l2: { ru: "Мотивация и борьба с прокрастинацией", en: "Motivation and beating procrastination" },
  as_l3: { ru: "Методы Pomodoro и Эйзенхауэра", en: "The Pomodoro and Eisenhower methods" },
  as_l4: { ru: "Режим сна и внимание", en: "Sleep and attention" },
  as_l5: { ru: "Управление стрессом во время учёбы", en: "Managing study stress" },
  as_l6: { ru: "Выводы из данных аналитики", en: "Insights from the analytics data" },
  as_note: { ru: "Консультант опирается на данные 1000 студентов со страницы «Аналитика» и отвечает только на эти темы. В сложных ситуациях, связанных со здоровьем, обратитесь к специалисту.", en: "The advisor draws on data for 1,000 students from the Analytics page and only answers questions on these topics. For serious health concerns, please see a professional." },

  /* ================= AI-КЕҢЕСШІ (JS) ================= */
  as_demo: { kk: "Демо режим", ru: "Демо-режим", en: "Demo mode" },
  as_demo_t: { kk: "API кілті орнатылмаған — жауаптар дайын базадан және талдау деректерінен беріледі", ru: "API-ключ не задан — ответы берутся из готовой базы и данных аналитики", en: "No API key set: answers come from a built-in knowledge base and the analytics data" },
  as_on: { kk: "AI қосулы · {p}", ru: "AI включён · {p}", en: "AI on · {p}" },
  as_listen: { kk: "🔊 Тыңдау", ru: "🔊 Прослушать", en: "🔊 Listen" },
  as_typing: { kk: "жазып жатыр…", ru: "печатает…", en: "typing…" },
  as_mic_t: { kk: "Дауыспен сұрау", ru: "Спросить голосом", en: "Ask by voice" },
  as_mic_denied: { kk: "⚠️ Микрофонға рұқсат берілмеді. Браузер баптауларын тексеріңіз.", ru: "⚠️ Нет доступа к микрофону. Проверьте настройки браузера.", en: "⚠️ Microphone access was denied. Check your browser settings." },
  as_mic_fail: { kk: "⚠️ Дауысты тану мүмкін болмады. Сұрақты мәтінмен жазып көріңіз.", ru: "⚠️ Не удалось распознать речь. Попробуйте написать вопрос текстом.", en: "⚠️ Couldn't recognise speech. Try typing your question." },
  as_greet: {
    kk: "Сәлем! Мен StudyFlow AI кеңесшісімін 👋\nУақыт басқару, емтиханға дайындық, мотивация және ұйқы режимі туралы сұрақ қойыңыз немесе төмендегі дайын сұрақтардың бірін таңдаңыз.",
    ru: "Привет! Я консультант StudyFlow AI 👋\nЗадайте вопрос об управлении временем, подготовке к экзаменам, мотивации или режиме сна — или выберите один из готовых вопросов ниже.",
    en: "Hi! I'm the StudyFlow AI advisor 👋\nAsk me about time management, exam prep, motivation or sleep, or pick one of the suggested questions below."
  },
  as_system: {
    kk: `Сен — «StudyFlow AI» веб-сервисінің AI-кеңесшісісің. Әрқашан тек қазақ тілінде жауап бер.
Тақырыбың: студенттердің уақытын басқару, оқу өнімділігі, емтиханға дайындық, мотивация, зейін, ұйқы режимі, кейінге қалдыруды жеңу, оқу кезіндегі стрессті басқару.
Егер сұрақ бұл тақырыптарға қатысы болмаса (мысалы, саясат, тамақ рецепті, бағдарламалау, үй тапсырмасын орындап беру), сыпайы түрде бас тартып, уақыт басқару туралы сұрақ қоюды ұсын.
Жауап: қысқа, нақты, практикалық — 3–6 тармақтан тұратын тізім немесе 4–6 сөйлем. Қажет болса **қалың** мәтінді қолдан.
Денсаулыққа қатысты күрделі жағдайда маманға жүгінуді ұсын.`,
    ru: `Ты — AI-консультант веб-сервиса «StudyFlow AI». Всегда отвечай только на русском языке.
Твои темы: управление временем студентов, учебная продуктивность, подготовка к экзаменам, мотивация, внимание, режим сна, борьба с прокрастинацией, управление стрессом во время учёбы.
Если вопрос не относится к этим темам (например, политика, рецепты, программирование, выполнение домашнего задания за студента), вежливо откажись и предложи задать вопрос об управлении временем.
Ответ: коротко, конкретно, практично — список из 3–6 пунктов или 4–6 предложений. При необходимости используй **жирный** текст.
В сложных ситуациях, связанных со здоровьем, советуй обратиться к специалисту.`,
    en: `You are the AI advisor of the “StudyFlow AI” web service. Always reply only in English.
Your topics: student time management, study productivity, exam preparation, motivation, focus, sleep, beating procrastination, managing study stress.
If a question is unrelated to these topics (e.g. politics, recipes, programming, doing homework for the student), politely decline and suggest asking about time management.
Answer briefly, concretely and practically: a list of 3–6 points or 4–6 sentences. Use **bold** text where helpful.
For serious health issues, recommend seeing a professional.`
  },
  as_system_data: { kk: "\n\nКеңес бергенде, орынды болса, мына нақты деректерге сілтеме жаса:\n", ru: "\n\nКогда уместно, ссылайся на эти реальные данные:\n", en: "\n\nWhere relevant, refer to these real data points:\n" },
  data_facts: {
    kk: "Талдау деректері бойынша ({count} студент, Kaggle ашық деректері):\n• оқу уақыты мен емтихан балының корреляциясы r = {rStudy} — басқа әдеттер өзгермесе, әр қосымша оқу сағаты балды орта есеппен {effStudy} балға арттырады; әлеуметтік желіге әр қосымша сағат балды {effSocial} балға төмендетеді;\n• экран уақыты (әлеуметтік желі + Netflix) орташа {avgScreen} сағат, ал оқу — {avgStudy} сағат; экран уақыты 5 сағаттан көп болса, орташа балл {scoreScreenHigh}, 3 сағаттан аз болса — {scoreScreenLow};\n• 6 сағаттан аз ұйықтайтындардың орташа балы {scoreSleepLow}, 7–9 сағат ұйықтайтындарда — {scoreSleepOk};\n• психикалық жағдайын жоғары бағалайтындардың орташа балы {scoreMentalHigh}, төмен бағалайтындарда — {scoreMentalLow}.",
    ru: "По данным аналитики ({count} студентов, открытые данные Kaggle):\n• корреляция времени учёбы и экзаменационного балла r = {rStudy} — при прочих равных каждый дополнительный час учёбы в среднем повышает балл на {effStudy}; каждый дополнительный час соцсетей снижает его на {effSocial};\n• экранное время (соцсети + Netflix) в среднем {avgScreen} ч, а учёба — {avgStudy} ч; при экранном времени больше 5 ч средний балл {scoreScreenHigh}, меньше 3 ч — {scoreScreenLow};\n• у тех, кто спит меньше 6 ч, средний балл {scoreSleepLow}, у тех, кто спит 7–9 ч, — {scoreSleepOk};\n• у тех, кто высоко оценивает своё психическое состояние, средний балл {scoreMentalHigh}, у тех, кто низко, — {scoreMentalLow}.",
    en: "According to the analytics data ({count} students, open Kaggle data):\n• the correlation between study time and exam score is r = {rStudy}: with other habits unchanged, each extra hour of study adds {effStudy} pts on average, and each extra hour of social media takes away {effSocial} pts;\n• screen time (social media + Netflix) averages {avgScreen} h versus {avgStudy} h of study; with more than 5 h of screen time the average score is {scoreScreenHigh}, with under 3 h it is {scoreScreenLow};\n• students sleeping under 6 h average {scoreSleepLow}, those sleeping 7–9 h average {scoreSleepOk};\n• students who rate their mental health highly average {scoreMentalHigh}, those who rate it low average {scoreMentalLow}."
  },
  data_more: { kk: "\nТолығырақ — «Талдау» бетінде.", ru: "\nПодробнее — на странице «Аналитика».", en: "\nMore details are on the Analytics page." },
  ans_exam: {
    kk: `Емтиханға 3 күн қалса, жүйелі әрекет етіңіз:
**1-күн:** барлық тақырыптарды тізіп, «білемін / жартылай / білмеймін» деп үшке бөліңіз. Ең әлсіз тақырыптардан бастаңыз.
**2-күн:** Pomodoro әдісімен (25/5) оқыңыз, әр блоктан кейін өзіңізге 3–5 сұрақ қойыңыз. Өткен жылдардың тест сұрақтарын шешіңіз.
**3-күн:** жаңа материал алмаңыз — тек қайталау, қысқа конспект және белсенді еске түсіру.
Ең бастысы — түнде кемінде 7 сағат ұйықтаңыз: ұйқы кезінде ақпарат есте бекиді. Планер бетіндегі «AI кесте құру» батырмасы нақты кесте жасап береді.`,
    ru: `Если до экзамена 3 дня, действуйте системно:
**День 1:** выпишите все темы и разделите их на три группы: «знаю / частично / не знаю». Начните с самых слабых.
**День 2:** занимайтесь по методу Pomodoro (25/5), после каждого блока задавайте себе 3–5 вопросов. Решите тесты прошлых лет.
**День 3:** не берите новый материал — только повторение, краткий конспект и активное припоминание.
Главное — спите ночью не меньше 7 часов: во сне информация закрепляется в памяти. Кнопка «Составить AI-расписание» на странице «Планер» сделает для вас конкретный план.`,
    en: `With 3 days to go before an exam, work systematically:
**Day 1:** list every topic and sort them into “know / partly know / don't know”. Start with the weakest ones.
**Day 2:** study with the Pomodoro method (25/5) and quiz yourself with 3–5 questions after each block. Work through past papers.
**Day 3:** no new material: only review, short summaries and active recall.
Most importantly, sleep at least 7 hours a night: sleep is when information gets consolidated. The “Build AI schedule” button on the Planner page will make you a concrete plan.`
  },
  ans_procr: {
    kk: `Кейінге қалдыруды жеңу үшін:
• Үлкен тапсырманы 25 минуттық шағын қадамдарға бөліңіз.
• Ең қиын тапсырманы таңертең орындаңыз («бақаны жеу» әдісі).
• Оқу уақытында алаңдататын қосымшаларды бұғаттаңыз.
• Өзіңізге нақты дедлайн қойып, оны планерге енгізіңіз.
• Мінсіздікке ұмтылмаңыз: орындалған «жақсы» жұмыс орындалмаған «мінсіз» жұмыстан артық.`,
    ru: `Чтобы победить прокрастинацию:
• Разбейте большую задачу на небольшие шаги по 25 минут.
• Самую трудную задачу делайте утром (метод «съесть лягушку»).
• Блокируйте отвлекающие приложения во время учёбы.
• Поставьте себе конкретный дедлайн и внесите его в планер.
• Не гонитесь за идеалом: сделанная «хорошая» работа лучше несделанной «идеальной».`,
    en: `To beat procrastination:
• Break a big task into small 25-minute steps.
• Do the hardest task in the morning (the “eat the frog” method).
• Block distracting apps while you study.
• Set yourself a concrete deadline and put it in the planner.
• Don't chase perfection: a “good” finished piece of work beats a “perfect” unfinished one.`
  },
  ans_pomo: {
    kk: `**Pomodoro әдісі** былай жұмыс істейді:
• 25 минут бір тапсырмаға толық зейін қойып жұмыс істейсіз.
• Кейін 5 минут демаласыз: орныңыздан тұрып, сергіп алыңыз.
• 4 циклден кейін 15–30 минуттық ұзақ үзіліс жасаңыз.
• Фокус кезінде телефонды алыс қойыңыз.
Планер бетіндегі таймер дәл осы әдіс бойынша жұмыс істейді.`,
    ru: `**Метод Pomodoro** работает так:
• 25 минут вы полностью сосредоточены на одной задаче.
• Затем 5 минут отдыха: встаньте и разомнитесь.
• После 4 циклов сделайте длинный перерыв на 15–30 минут.
• Во время фокуса уберите телефон подальше.
Таймер на странице «Планер» работает именно по этому методу.`,
    en: `The **Pomodoro technique** works like this:
• Work on one task with full focus for 25 minutes.
• Then rest for 5 minutes: stand up and stretch.
• After 4 cycles, take a longer 15–30 minute break.
• Keep your phone out of reach while you focus.
The timer on the Planner page works exactly this way.`
  },
  ans_motiv: {
    kk: `Мотивация көбіне әрекеттен кейін пайда болады. Мына тәсілдерді қолданып көріңіз:
• **2 минут ережесі:** тапсырманы тек 2 минутқа бастаңыз — көбіне жалғастырып кетесіз.
• **Нақты мақсат:** «көп оқимын» емес, «бүгін 2 тарау оқып, 10 есеп шығарамын».
• **Прогресті көрнекі ету:** to-do тізімінде орындалған тапсырмаларды белгілеңіз.
• **Марапат:** әр Pomodoro сериясынан кейін өзіңізге шағын сыйлық жасаңыз.
• **«Неге?» сұрағы:** бұл пән болашақ мақсатыңызға қалай көмектесетінін жазып қойыңыз.`,
    ru: `Мотивация чаще приходит после того, как вы начали действовать. Попробуйте:
• **Правило 2 минут:** начните задачу всего на 2 минуты — чаще всего вы продолжите.
• **Конкретная цель:** не «буду больше учиться», а «сегодня прочитаю 2 главы и решу 10 задач».
• **Видимый прогресс:** отмечайте выполненные задачи в to-do списке.
• **Награда:** после каждой серии Pomodoro устраивайте себе небольшой приятный бонус.
• **Вопрос «зачем?»:** запишите, как этот предмет поможет вашей будущей цели.`,
    en: `Motivation usually shows up after you start acting. Try these:
• **The 2-minute rule:** start the task for just 2 minutes; you'll often keep going.
• **A concrete goal:** not “I'll study more” but “today I'll read 2 chapters and solve 10 problems”.
• **Visible progress:** tick off finished tasks in the to-do list.
• **Rewards:** give yourself a small treat after each Pomodoro series.
• **Ask “why?”:** write down how this subject helps your future goals.`
  },
  ans_sleep: {
    kk: `Сапалы ұйқы — оқу өнімділігінің негізі:
• Күн сайын бір уақытта жатып, бір уақытта тұрыңыз (демалыс күндері де).
• Ұйықтардан 1 сағат бұрын экранға қарамаңыз.
• Кешке қарай кофе мен энергетикалық сусындардан бас тартыңыз.
• Студентке тәулігіне 7–9 сағат ұйқы қажет.
• Түні бойы оқу ұзақ мерзімді есте сақтауды нашарлатады.`,
    ru: `Качественный сон — основа учебной продуктивности:
• Ложитесь и вставайте в одно и то же время каждый день (и в выходные тоже).
• За час до сна не смотрите в экран.
• Ближе к вечеру откажитесь от кофе и энергетиков.
• Студенту нужно 7–9 часов сна в сутки.
• Учёба всю ночь напролёт ухудшает долговременную память.`,
    en: `Good sleep is the foundation of productive studying:
• Go to bed and get up at the same time every day (weekends too).
• Avoid screens for an hour before bed.
• Skip coffee and energy drinks in the evening.
• Students need 7–9 hours of sleep a night.
• All-nighters hurt long-term memory.`
  },
  ans_stress: {
    kk: `Шаршау мен стресс кезінде:
• Терең тыныс алыңыз: 4 секунд дем алу, 4 секунд ұстау, 6 секунд дем шығару — 5 рет.
• 10–15 минут таза ауада серуендеңіз.
• Барлық тапсырманы қағазға жазып шығыңыз — ойдағы «шу» азаяды.
• Ұйқы мен тамақтануды ретке келтіріңіз.
• Стресс ұзаққа созылса, университет психологына немесе жақындарыңызға жүгініңіз.`,
    ru: `При усталости и стрессе:
• Дышите глубоко: вдох 4 секунды, задержка 4 секунды, выдох 6 секунд — 5 раз.
• Прогуляйтесь 10–15 минут на свежем воздухе.
• Выпишите все задачи на бумагу — «шума» в голове станет меньше.
• Наладьте сон и питание.
• Если стресс затягивается, обратитесь к психологу университета или к близким.`,
    en: `When you feel tired or stressed:
• Breathe deeply: in for 4 seconds, hold for 4, out for 6, five times.
• Take a 10–15 minute walk outside.
• Write every task down on paper; it quiets the mental “noise”.
• Sort out your sleep and meals.
• If the stress lasts, talk to the university psychologist or someone close to you.`
  },
  ans_focus: {
    kk: `Зейінді сақтау үшін:
• Телефонды басқа бөлмеге қойыңыз немесе «Мазаламау» режимін қосыңыз.
• Бір уақытта бір ғана тапсырма орындаңыз — бірнеше іспен қатар айналысу өнімділікті төмендетеді.
• Жұмыс орныңызды таза ұстаңыз.
• Сөзсіз, тыныш фондық музыка таңдаңыз (сайттағы «Фокус музыкасы» плеері).
• Әр 25–50 минут сайын қысқа үзіліс жасаңыз.`,
    ru: `Чтобы сохранять концентрацию:
• Оставьте телефон в другой комнате или включите режим «Не беспокоить».
• Делайте одну задачу за раз — многозадачность снижает продуктивность.
• Держите рабочее место в порядке.
• Выбирайте спокойную фоновую музыку без слов (плеер «Музыка для фокуса» на сайте).
• Каждые 25–50 минут делайте короткий перерыв.`,
    en: `To stay focused:
• Put your phone in another room or turn on “Do Not Disturb”.
• Do one task at a time: multitasking lowers productivity.
• Keep your workspace tidy.
• Choose calm background music without lyrics (the site's “Focus music” player).
• Take a short break every 25–50 minutes.`
  },
  ans_plan: {
    kk: `Уақытты жоспарлаудың тиімді тәсілдері:
• **Эйзенхауэр матрицасы:** тапсырмаларды «маңызды / шұғыл» белгісі бойынша 4 топқа бөліңіз; алдымен маңызды әрі шұғыл істерді орындаңыз.
• **Кешкі жоспар:** ұйықтар алдында ертеңгі 3 басты тапсырманы жазыңыз.
• **Уақыт блоктары:** күнтізбеде оқуға нақты уақыт белгілеңіз.
• **Апталық шолу:** жексенбі күні өткен аптаны талдап, келесі аптаны жоспарлаңыз.
Планер бетіндегі «AI кесте құру» батырмасы апталық кестені автоматты түрде жасайды.`,
    ru: `Эффективные способы планировать время:
• **Матрица Эйзенхауэра:** разделите задачи на 4 группы по признакам «важно / срочно»; сначала делайте важное и срочное.
• **Вечерний план:** перед сном запишите 3 главные задачи на завтра.
• **Блоки времени:** выделите в календаре конкретное время для учёбы.
• **Недельный обзор:** в воскресенье разберите прошедшую неделю и спланируйте следующую.
Кнопка «Составить AI-расписание» на странице «Планер» автоматически создаёт недельное расписание.`,
    en: `Effective ways to plan your time:
• **The Eisenhower matrix:** sort tasks into 4 groups by “important / urgent” and do the important-and-urgent ones first.
• **An evening plan:** before bed, write down tomorrow's 3 main tasks.
• **Time blocks:** reserve specific study time in your calendar.
• **A weekly review:** on Sunday, look back at the past week and plan the next one.
The “Build AI schedule” button on the Planner page creates a weekly schedule automatically.`
  },
  ans_study: {
    kk: `Оқу өнімділігін арттырудың негізгі қағидалары:
• **Белсенді еске түсіру:** оқығаннан кейін кітапты жауып, негізгі ойды өз сөзіңізбен айтыңыз.
• **Аралықпен қайталау:** материалды 1, 3 және 7 күннен кейін қайталаңыз.
• **Pomodoro:** 25 минут фокус + 5 минут үзіліс.
• **Ұйқы:** тәулігіне 7–9 сағат.
Нақтырақ сұрақ қойсаңыз (емтихан, мотивация, ұйқы, жоспарлау), толығырақ кеңес беремін.`,
    ru: `Основные принципы продуктивной учёбы:
• **Активное припоминание:** после чтения закройте книгу и перескажите главную мысль своими словами.
• **Интервальные повторения:** повторяйте материал через 1, 3 и 7 дней.
• **Pomodoro:** 25 минут фокуса + 5 минут перерыва.
• **Сон:** 7–9 часов в сутки.
Задайте более конкретный вопрос (экзамен, мотивация, сон, планирование) — и я дам подробный совет.`,
    en: `Key principles of productive studying:
• **Active recall:** after reading, close the book and explain the main idea in your own words.
• **Spaced repetition:** review material after 1, 3 and 7 days.
• **Pomodoro:** 25 minutes of focus + a 5-minute break.
• **Sleep:** 7–9 hours a night.
Ask something more specific (exams, motivation, sleep, planning) and I'll give more detailed advice.`
  },
  ans_thanks: { kk: "Әрдайым көмектесуге дайынмын! Оқуыңызға сәттілік 💪", ru: "Всегда рад помочь! Удачи в учёбе 💪", en: "Always happy to help! Good luck with your studies 💪" },
  ans_hello: { kk: "Сәлем! Қандай сұрағыңыз бар? Емтиханға дайындық, мотивация, уақытты жоспарлау немесе ұйқы режимі туралы сұрай аласыз.", ru: "Привет! Какой у вас вопрос? Можно спросить о подготовке к экзаменам, мотивации, планировании времени или режиме сна.", en: "Hi! What's your question? You can ask about exam prep, motivation, time planning or sleep." },
  ans_offtopic: {
    kk: `Кешіріңіз, мен тек уақыт басқару және оқу өнімділігі тақырыбында кеңес беремін 🙂
Мысалы, былай сұрап көріңіз: «Емтиханға қалай дайындаламын?», «Кейінге қалдыруды қалай тоқтатамын?», «Ұйқы режимін қалай түзеймін?»`,
    ru: `Извините, я консультирую только по управлению временем и учебной продуктивности 🙂
Например, спросите: «Как подготовиться к экзамену?», «Как перестать откладывать дела?», «Как наладить режим сна?»`,
    en: `Sorry, I can only advise on time management and study productivity 🙂
For example, try: “How do I prepare for an exam?”, “How do I stop procrastinating?”, “How can I fix my sleep schedule?”`
  },

  /* ================= БІЗ ТУРАЛЫ ================= */
  title_about: { ru: "StudyFlow AI — О нас", en: "StudyFlow AI — About us" },
  desc_about: { ru: "Цель, технологии и авторы проекта StudyFlow AI.", en: "Goals, technologies and authors of the StudyFlow AI project." },
  ab_h1: { ru: 'О <span class="grad-text">нас</span>', en: 'About <span class="grad-text">us</span>' },
  ab_lead: { ru: "StudyFlow AI — учебный проект по дисциплине ИКТ (ICT).", en: "StudyFlow AI is a student project for the ICT course." },
  ab_goal_h: { ru: "🎯 Цель проекта", en: "🎯 Project goal" },
  ab_goal: { ru: "Цель проекта — создать доступный веб-сервис, который помогает студентам эффективно планировать время, сохранять баланс между учёбой и отдыхом и использовать инструменты искусственного интеллекта в повседневной учёбе.", en: "Our goal is to build an accessible web service that helps students plan their time well, keep a balance between study and rest, and use AI tools in everyday learning." },
  ab_g1: { ru: "Составление недельного расписания AI-агентом с учётом дедлайнов и сложности", en: "A weekly schedule built by an AI agent based on deadlines and difficulty" },
  ab_g2: { ru: "Персональный прогноз по собственным данным студента и отслеживание прогресса за 28 дней", en: "A personal forecast from the student's own data and 28-day progress tracking" },
  ab_g3: { ru: "AI-консультант по управлению временем на казахском, русском и английском языках", en: "An AI advisor on time management in Kazakh, Russian and English" },
  ab_g4: { ru: "Формирование ежедневных привычек фокуса с помощью метода Pomodoro и to-do списка", en: "Daily focus habits through the Pomodoro technique and a to-do list" },
  ab_tech_h: { ru: "🛠 Используемые технологии", en: "🛠 Technologies used" },
  ab_t1: { ru: "<b>HTML5</b> — семантическая структура страниц", en: "<b>HTML5</b>: semantic page structure" },
  ab_t2: { ru: "<b>CSS3</b> — Flexbox, Grid, градиенты, анимации, адаптивный дизайн", en: "<b>CSS3</b>: Flexbox, Grid, gradients, animations, responsive design" },
  ab_t3: { ru: "<b>JavaScript (ES6+)</b> — интерактивность без фреймворков", en: "<b>JavaScript (ES6+)</b>: interactivity without frameworks" },
  ab_t4: { ru: "<b>Chart.js</b> — графики, автоматически строящиеся из таблицы", en: "<b>Chart.js</b>: charts built automatically from the table" },
  ab_t5: { ru: "<b>Google Fonts (Inter)</b> — единый шрифт", en: "<b>Google Fonts (Inter)</b>: a consistent typeface" },
  ab_t6: { ru: "<b>LocalStorage</b> — хранение задач и настроек в браузере", en: "<b>LocalStorage</b>: tasks and settings saved in the browser" },
  ab_t7: { ru: "<b>Fetch API</b> — запросы к AI-сервису", en: "<b>Fetch API</b>: requests to the AI service" },
  ab_t8: { ru: "<b>Python (pandas)</b> — очистка, обработка и экспорт данных Kaggle на сайт", en: "<b>Python (pandas)</b>: cleaning, processing and exporting the Kaggle data for the site" },
  ab_t9: { ru: "<b>i18n</b> — три языковые версии сайта (казахский, русский, английский) с мгновенным переключением", en: "<b>i18n</b>: three language versions of the site (Kazakh, Russian, English) with instant switching" },
  ab_t10: { ru: '<b>Звуки природы</b> — настоящие записи: дождь и лес (pdsounds.org, общественное достояние), костёр («Bonfire burning», Work With Sounds / Werstas, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>) — Wikimedia Commons', en: '<b>Nature sounds</b> — real recordings: rain and forest (pdsounds.org, public domain), campfire (“Bonfire burning”, Work With Sounds / Werstas, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>) — Wikimedia Commons' },
  ab_ai_h: { ru: "🤖 Используемые AI-инструменты", en: "🤖 AI tools used" },
  ab_a1: { ru: "<b>Google Gemini API / Claude API</b> — AI-консультант (чат-бот) и AI-агент, составляющий недельное расписание", en: "<b>Google Gemini API / Claude API</b>: the AI advisor (chatbot) and the AI agent that builds the weekly schedule" },
  ab_a2: { ru: "<b>Claude (Anthropic)</b> — иллюстрации в галерее (сгенерированы как векторная SVG-графика)", en: "<b>Claude (Anthropic)</b>: gallery illustrations (generated as vector SVG graphics)" },
  ab_a3: { ru: "<b>Claude (Anthropic)</b> — фоновая музыка для фокуса (алгоритмический синтез на Python)", en: "<b>Claude (Anthropic)</b>: background focus music (algorithmic synthesis in Python)" },
  ab_a4: { ru: "<b>Claude (Anthropic)</b> — видео с AI-аватаром (анимация персонажа + FFmpeg)", en: "<b>Claude (Anthropic)</b>: the AI avatar video (character animation + FFmpeg)" },
  ab_a5: { ru: "<b>Claude (Anthropic)</b> — разработка и тестирование кода сайта", en: "<b>Claude (Anthropic)</b>: developing and testing the site's code" },
  ab_team: { ru: "Команда, разработавшая проект.", en: "The team behind the project." },
  ab_i1: { ru: "АА", en: "AA" },
  ab_i2: { ru: "ТБ", en: "BT" },
  ab_n1: { ru: "Акбарова Алинур", en: "Alinur Akbarova" },
  ab_r1: { ru: "Front-end разработчик, UI-дизайн", en: "Front-end developer, UI design" },
  ab_d1: { ru: "Структура и дизайн страниц, модули «Планер» и «AI-консультант».", en: "Page structure and design; the Planner and AI Advisor modules." },
  ab_n2: { ru: "Турмахан Балым", en: "Balym Turmakhan" },
  ab_r2: { ru: "Анализ данных, контент", en: "Data analysis, content" },
  ab_d2: { ru: "Страница «Моя аналитика», данные 1000 студентов и модель прогноза, AI-иллюстрации и видео.", en: "The My Analytics page, the 1,000-student data and forecasting model, AI illustrations and video." },
  ab_contact_h: { ru: "✉️ Связаться с нами", en: "✉️ Contact us" },
  c_name: { ru: "Имя и фамилия", en: "Full name" },
  c_name_ph: { ru: "Ваше имя", en: "Your name" },
  c_msg_ph: { ru: "Напишите предложение, вопрос или отзыв...", en: "Write a suggestion, question or feedback..." },
  c_err_name: { kk: "Аты-жөніңізді енгізіңіз.", ru: "Введите имя.", en: "Please enter your name." },
  c_err_email: { kk: "Email мекенжайы дұрыс емес.", ru: "Неверный адрес email.", en: "The email address is not valid." },
  c_err_msg: { kk: "Хабарлама кемінде 10 таңбадан тұруы керек.", ru: "Сообщение должно содержать не меньше 10 символов.", en: "The message must be at least 10 characters long." },
  c_sent: { kk: "Рахмет, {name}! Хабарламаңыз жіберілді.", ru: "Спасибо, {name}! Ваше сообщение отправлено.", en: "Thank you, {name}! Your message has been sent." },
  c_saved: { kk: "Рахмет, {name}! Хабарламаңыз сақталды (демо режим: серверге жіберілмейді).", ru: "Спасибо, {name}! Сообщение сохранено (демо-режим: на сервер не отправляется).", en: "Thank you, {name}! Your message was saved (demo mode: it isn't sent to a server)." },
  c_fail: { kk: "Хабарламаны жіберу мүмкін болмады. Кейінірек қайталап көріңіз.", ru: "Не удалось отправить сообщение. Попробуйте позже.", en: "Couldn't send the message. Please try again later." },

  /* ================= ТҮНГІ ТАҚЫРЫП ================= */
  theme_dark: { kk: "Түнгі режим", ru: "Тёмная тема", en: "Dark mode" },
  theme_light: { kk: "Күндізгі режим", ru: "Светлая тема", en: "Light mode" },

  /* ================= САБАҚ (ПАР) КЕСТЕСІ ================= */
  cl_h: { ru: "🎓 Расписание пар", en: "🎓 Class timetable" },
  cl_sub: { ru: "Введи свои пары в университете — недельное расписание поставит учёбу только в свободное время и покажет точные часы.", en: "Enter your university classes and the weekly schedule will put study time only into your free gaps, with exact times." },
  cl_day: { ru: "День", en: "Day" },
  cl_from: { ru: "Начало", en: "Start" },
  cl_to: { ru: "Конец", en: "End" },
  cl_name: { ru: "Предмет (необязательно)", en: "Subject (optional)" },
  cl_name_ph: { ru: "Например: Экономика", en: "E.g. Economics" },
  cl_add: { ru: "+ Добавить пару", en: "+ Add class" },
  cl_window: { ru: "Когда можно учиться:", en: "Study hours:" },
  cl_free: { kk: "бос {h} сағ", ru: "своб. {h} ч", en: "{h} h free" },
  cl_free_t: { kk: "Оқуға болатын уақыт ішіндегі бос уақыт (сабақтан кейін 15 мин үзіліс ескерілген)", ru: "Свободное время в пределах учебного окна (с учётом 15 мин после пары)", en: "Free time within your study hours (15 min after each class is kept free)" },
  cl_del: { kk: "Сабақты өшіру", ru: "Удалить пару", en: "Delete class" },
  cl_err_time: { kk: "Аяқталу уақыты басталудан кейін болуы керек.", ru: "Время окончания должно быть позже начала.", en: "The end time must be after the start time." },
  cl_err_overlap: { kk: "Бұл уақытта осы күні басқа сабақ бар.", ru: "В это время в этот день уже есть пара.", en: "There's already a class at this time on that day." },
  cl_err_max: { kk: "Ең көбі 40 сабақ қосуға болады.", ru: "Можно добавить не больше 40 пар.", en: "You can add up to 40 classes." },
  cl_err_window: { kk: "Оқуға болатын уақыт кемінде 1 сағат болуы керек.", ru: "Окно для учёбы должно быть не меньше 1 часа.", en: "Study hours must span at least 1 hour." },
  cl_added: { kk: "Сабақ қосылды: {d}, {from}–{to}.", ru: "Пара добавлена: {d}, {from}–{to}.", en: "Class added: {d}, {from}–{to}." },
  cl_ai_rebuild: { kk: "Сабақ кестесі өзгерді — бос уақытты ескеру үшін AI кестені қайта құрыңыз.", ru: "Расписание пар изменилось — пересоставьте AI-расписание, чтобы учесть свободное время.", en: "Your timetable changed: rebuild the AI schedule to use the new free time." },
  cl_plan_updated: { kk: "Апталық кесте жаңа сабақ кестесіне сай жаңартылды.", ru: "Недельное расписание обновлено под новые пары.", en: "The weekly schedule was updated for your new timetable." },
  cl_class: { kk: "Сабақ", ru: "Пара", en: "Class" },
  day_busy: { kk: "Бос уақыт жоқ — күні сабақпен толы", ru: "Свободного времени нет — день занят парами", en: "No free time: the day is full of classes" },
  aiplan_day: { kk: "{date} ({name}, ең көбі {cap} сағ)", ru: "{date} ({name}, не больше {cap} ч)", en: "{date} ({name}, at most {cap} h)" },

  /* ================= POMODORO + ФОКУС РЕЖИМІ ================= */
  pomo_task: { ru: "Над какой задачей работаешь?", en: "What are you working on?" },
  pomo_task_none: { kk: "— Тапсырмасыз —", ru: "— Без задачи —", en: "— No task —" },
  todo_pomos_t: { kk: "Осы тапсырмаға жұмсалған Pomodoro саны", ru: "Сколько Pomodoro потрачено на задачу", en: "Pomodoros spent on this task" },
  fm_open: { ru: "⛶ Режим фокуса", en: "⛶ Focus mode" },
  fm_title: { ru: "Режим фокуса", en: "Focus mode" },
  fm_exit: { ru: "Выйти (Esc)", en: "Exit (Esc)" },
  fm_exit_short: { ru: "Выйти", en: "Exit" },
  fm_hint_touch: { ru: "Чтобы выйти, нажмите «✕ Выйти» вверху или кнопку «Назад» на телефоне", en: "To exit, tap “✕ Exit” at the top or your phone's Back button" },
  fm_sound: { ru: "Фоновый звук", en: "Background sound" },
  snd_off: { ru: "🔇 Тишина", en: "🔇 Silence" },
  snd_rain: { ru: "🌧 Дождь", en: "🌧 Rain" },
  snd_white: { ru: "〰️ Белый шум", en: "〰️ White noise" },
  snd_brown: { ru: "🟤 Коричневый шум", en: "🟤 Brown noise" },
  snd_storm: { ru: "⛈ Гроза", en: "⛈ Thunderstorm" },
  snd_ocean: { ru: "🌊 Океан", en: "🌊 Ocean" },
  snd_forest: { ru: "🌲 Лес", en: "🌲 Forest" },
  snd_fire: { ru: "🔥 Костёр", en: "🔥 Campfire" },
  snd_wind: { ru: "💨 Ветер", en: "💨 Wind" },
  fm_hint: { ru: "Пробел — старт/пауза · Esc — выход", en: "Space — start/pause · Esc — exit" },
  fm_count: { kk: "Бүгін: 🍅 × {n}", ru: "Сегодня: 🍅 × {n}", en: "Today: 🍅 × {n}" },
  break_tips: {
    kk: ["🧘 Орныңнан тұрып, иығыңды 10 рет айналдыр.", "👀 20-20-20: 20 секунд бойы 6 метр алыстағы затқа қара.", "💧 Бір стақан су іш.", "🌬 4 секунд дем ал, 4 секунд ұста, 6 секунд дем шығар — 3 рет.", "🚶 Бөлмені бір айналып шық немесе терезені аш.", "📵 Үзілісте телефонды ашпа — ми шын демалсын."],
    ru: ["🧘 Встань и сделай 10 круговых движений плечами.", "👀 20-20-20: 20 секунд смотри на предмет в 6 метрах.", "💧 Выпей стакан воды.", "🌬 Вдох 4 секунды, задержка 4, выдох 6 — 3 раза.", "🚶 Пройдись по комнате или открой окно.", "📵 Не открывай телефон на перерыве — пусть мозг правда отдохнёт."],
    en: ["🧘 Stand up and roll your shoulders 10 times.", "👀 20-20-20: look at something 20 feet away for 20 seconds.", "💧 Drink a glass of water.", "🌬 Breathe in for 4 seconds, hold for 4, out for 6, three times.", "🚶 Walk around the room or open a window.", "📵 Skip the phone during the break so your brain actually rests."]
  },

  /* ================= МАҚСАТТЫ GPA ================= */
  an_jgoal: { ru: "🎯 Цель по GPA", en: "🎯 GPA goal" },
  pace3_btn: { ru: "🎯 По цели", en: "🎯 Goal-based" },
  pace3_t: { ru: "Выбери цель в разделе «Цель по GPA» ниже", en: "Pick a target in the “GPA goal” section below" },
  pace3: { kk: "Мақсат бойынша", ru: "По цели", en: "Goal-based" },
  goal_h: { ru: "🎯 Что нужно, чтобы получить нужный GPA?", en: "🎯 What does it take to reach my target GPA?" },
  goal_sub: { ru: "Выбери цель — модель рассчитает, как дойти до неё с наименьшими изменениями.", en: "Pick a target and the model works out how to reach it with the fewest changes." },
  goal_label: { ru: "Моя цель", en: "My target" },
  goal_done: { kk: "🎉 Сен бұл мақсатқа жеттің: болжамды балың {now}, ал {gpa} ({letter}) үшін жеткілікті. Жоғарырақ мақсат таңдап көр!", ru: "🎉 Цель уже достигнута: твой прогнозируемый балл {now}, этого хватает для {gpa} ({letter}). Попробуй цель повыше!", en: "🎉 You're already there: your predicted score is {now}, enough for {gpa} ({letter}). Try a higher target!" },
  goal_need: { kk: "Не өзгерту керек:", ru: "Что нужно изменить:", en: "What to change:" },
  goal_max: { kk: "Әдеттер арқылы ең көп өзгеріс:", ru: "Максимум, что дают привычки:", en: "The most your habits can do:" },
  goal_ch_study: { kk: "📚 Оқу: {a} → <b>{b} сағ/күн</b> (күніне {p} Pomodoro)", ru: "📚 Учёба: {a} → <b>{b} ч/день</b> ({p} Pomodoro в день)", en: "📚 Study: {a} → <b>{b} h/day</b> ({p} Pomodoros a day)" },
  goal_ch_social: { kk: "📱 Әлеуметтік желі: {a} → <b>{b} сағ</b>", ru: "📱 Соцсети: {a} → <b>{b} ч</b>", en: "📱 Social media: {a} → <b>{b} h</b>" },
  goal_ch_netflix: { kk: "🎬 Сериал: {a} → <b>{b} сағ</b>", ru: "🎬 Сериалы: {a} → <b>{b} ч</b>", en: "🎬 Shows: {a} → <b>{b} h</b>" },
  goal_ch_sleep: { kk: "😴 Ұйқы: {a} → <b>{b} сағ</b>", ru: "😴 Сон: {a} → <b>{b} ч</b>", en: "😴 Sleep: {a} → <b>{b} h</b>" },
  goal_ch_att: { kk: "🏫 Сабаққа қатысу: {a}% → <b>{b}%</b>", ru: "🏫 Посещаемость: {a}% → <b>{b}%</b>", en: "🏫 Attendance: {a}% → <b>{b}%</b>" },
  goal_ch_ex: { kk: "🏃 Спорт: {a} → <b>{b} күн/апта</b>", ru: "🏃 Спорт: {a} → <b>{b} дн./нед.</b>", en: "🏃 Exercise: {a} → <b>{b} days/week</b>" },
  goal_lvl_easy: { kk: "✅ Жететін мақсат", ru: "✅ Реалистичная цель", en: "✅ Realistic goal" },
  goal_lvl_mid: { kk: "💪 Батыл мақсат", ru: "💪 Амбициозная цель", en: "💪 Ambitious goal" },
  goal_lvl_hard: { kk: "🔥 Өте қиын мақсат", ru: "🔥 Очень сложная цель", en: "🔥 Very hard goal" },
  goal_result: { kk: "Осы өзгерістермен модель болжамы: <b>{score}</b> балл → GPA ≈ <b>{gpa} ({letter})</b>.", ru: "С этими изменениями прогноз модели: <b>{score}</b> балла → GPA ≈ <b>{gpa} ({letter})</b>.", en: "With these changes the model predicts <b>{score}</b> pts → GPA ≈ <b>{gpa} ({letter})</b>." },
  goal_unreach: { kk: "Тек әдеттерді өзгертіп бұл мақсатқа жету қиын: барынша <b>{score}</b> балл → GPA ≈ <b>{gpa} ({letter})</b>. Мұғаліммен кеңесу, қосымша сабақтар да көмектеседі.", ru: "Только за счёт привычек эту цель не достичь: максимум <b>{score}</b> балла → GPA ≈ <b>{gpa} ({letter})</b>. Помогут консультации с преподавателем и дополнительные занятия.", en: "Habits alone won't get you there: at most <b>{score}</b> pts → GPA ≈ <b>{gpa} ({letter})</b>. Office hours with your teacher and extra classes can help." },
  goal_note: { kk: "Өзгерістерді біртіндеп енгіз: жоспар 4 аптада әр апта 25%-ға жақындатады.", ru: "Вводи изменения постепенно: план приближает к ним на 25% каждую неделю в течение 4 недель.", en: "Make the changes gradually: the plan moves you 25% closer each week over 4 weeks." },
  goal_apply: { kk: "📌 Осы мақсатпен жоспар құру", ru: "📌 Построить план под эту цель", en: "📌 Build my plan for this goal" },
  goal_applied: { kk: "✓ Жоспар осы мақсатқа құрылған", ru: "✓ План построен под эту цель", en: "✓ Plan is set to this goal" },
  goal_applied_toast: { kk: "🎯 Жоспар мақсатқа бейімделді — 28 күндік кесте жаңартылды", ru: "🎯 План подстроен под цель — таблица на 28 дней обновлена", en: "🎯 Plan set to your goal: the 28-day table was updated" },
  gain_att: { kk: "Қатысу {a} → {b}%", ru: "Посещаемость {a} → {b}%", en: "Attendance {a} → {b}%" },
  gain_ex: { kk: "Спорт {a} → {b} күн/апта", ru: "Спорт {a} → {b} дн./нед.", en: "Exercise {a} → {b} days/wk" },
  step_att: { kk: "🏫 Сабаққа қатысу: {a}% → <b>{b}%</b> — сабақты өткізбеу", ru: "🏫 Посещаемость: {a}% → <b>{b}%</b> — не пропускать пары", en: "🏫 Attendance: {a}% → <b>{b}%</b>; don't skip classes" },
  step_ex: { kk: "🏃 Спорт: {a} → <b>{b} күн/апта</b> — 20–30 минут қозғалыс", ru: "🏃 Спорт: {a} → <b>{b} дн./нед.</b> — 20–30 минут движения", en: "🏃 Exercise: {a} → <b>{b} days/week</b>; 20–30 minutes of movement" }
};

/* ---------- Аударма функциясы ---------- */
// t("кілт", { name: "..." }) → ағымдағы тілдегі мәтін; {name} орнына мән қойылады
function t(key, params) {
  const entry = I18N[key];
  let s = entry ? (entry[LANG] ?? entry.kk) : undefined;
  if (s === undefined) return key;
  if (params && typeof s === "string") s = s.replace(/\{(\w+)\}/g, (m, k) => (k in params ? params[k] : m));
  return s;
}

// HTML-дегі data-i18n / data-i18n-attr элементтерін ағымдағы тілге ауыстыру
function applyI18n(root = document) {
  root.querySelectorAll("[data-i18n]").forEach(el => {
    if (el._kk === undefined) el._kk = el.innerHTML; // қазақша түпнұсқа беттің өзінен сақталады
    const entry = I18N[el.dataset.i18n];
    const html = LANG === "kk" ? el._kk : (entry?.[LANG] ?? el._kk);
    if (el.innerHTML !== html) el.innerHTML = html;
  });
  root.querySelectorAll("[data-i18n-attr]").forEach(el => {
    el._kkAttr = el._kkAttr || {};
    el.dataset.i18nAttr.split(",").forEach(pair => {
      const [attr, key] = pair.split(":").map(x => x.trim());
      if (!(attr in el._kkAttr)) el._kkAttr[attr] = el.getAttribute(attr);
      const val = LANG === "kk" ? el._kkAttr[attr] : (I18N[key]?.[LANG] ?? el._kkAttr[attr]);
      if (val !== null) el.setAttribute(attr, val);
    });
  });
  document.documentElement.lang = LANG;
  document.querySelectorAll(".lang-switch [data-lang]").forEach(b => {
    const on = b.dataset.lang === LANG;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
  });
}

// Тілді ауыстыру: сақтау → HTML-ді аудару → модульдерге хабарлау
function setLang(lang) {
  if (!LANGS[lang] || lang === LANG) return;
  LANG = lang;
  try { localStorage.setItem("sf_lang", lang); } catch { /* жеке режим */ }
  applyI18n();
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

document.addEventListener("click", e => {
  const btn = e.target.closest(".lang-switch [data-lang]");
  if (btn) setLang(btn.dataset.lang);
});

// Скрипт беттің соңында қосылады — DOM дайын, сондықтан бірден аударамыз (жыпылықтамау үшін)
applyI18n();
