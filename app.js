(() => {
  "use strict";

  const STORAGE_KEY = "rrm-client-prototype-v5";
  const DEMO_DATE = "2026-08-25";

  const icons = {
    today: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6.5h16v13H4zM8 3v6M16 3v6M4 10h16"/><path d="m9 15 2 2 4-4"/></svg>',
    calendar: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6.5h16v13H4zM8 3v6M16 3v6M4 10h16"/></svg>',
    work: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5h6l1 3h4v12H4V8h4l1-3Z"/><path d="m8 14 2 2 5-5"/></svg>',
    diary: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4Z"/><path d="M8 4v16M11 9h5M11 13h5"/></svg>',
    materials: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5v-16ZM20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5v-16Z"/></svg>',
    help: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.5 2.5 0 1 1 3.3 2.37c-.64.26-1 .87-1 1.55V14M12 18h.01"/></svg>',
    user: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    search: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
    plus: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  };

  const stageMeta = {
    main: {
      label: "Основная программа · этап 2",
      short: "Основная программа",
      title: "Фокус недели — говорить о важном",
      detail: "4 из 6 запланированных действий отмечены",
      progress: 67,
      next: "Сегодня: подготовить темы к сессии",
    },
    stabilization: {
      label: "Стабилизационный режим",
      short: "Стабилизация",
      title: "Фокус — опора на понятный ритм",
      detail: "2 из 3 действий на сегодня отмечены",
      progress: 66,
      next: "Сегодня: итог дня и встреча с психологом",
    },
    aftercare: {
      label: "Постлечебка · неделя 4",
      short: "Постлечебка",
      title: "Фокус — перенести навыки в обычную жизнь",
      detail: "3 из 5 недельных обязательств отмечены",
      progress: 60,
      next: "Ближайшее: онлайн-группа в четверг",
    },
    discharged: {
      label: "Программа завершена",
      short: "Выписан",
      title: "Документы после завершения программы",
      detail: "",
      progress: 100,
      next: "",
    },
  };

  const officialEvents = {
    main: [
      { id: "o1", date: DEMO_DATE, start: "09:00", end: "10:00", title: "Утренняя группа", place: "Зал групп", owner: "Программа центра" },
      { id: "o2", date: DEMO_DATE, start: "11:30", end: "12:20", title: "Сессия с Анной", place: "Кабинет 3", owner: "Психолог Анна" },
      { id: "o3", date: DEMO_DATE, start: "16:00", end: "17:00", title: "Навыки саморегуляции", place: "Зал групп", owner: "Программа центра" },
      { id: "o4", date: "2026-08-26", start: "10:00", end: "11:00", title: "Группа навыков", place: "Зал групп", owner: "Программа центра" },
      { id: "o5", date: "2026-08-27", start: "15:30", end: "16:20", title: "Плановая аналитика", place: "Учебная комната", owner: "Терапевтическая команда" },
      { id: "o6", date: "2026-08-28", start: "11:00", end: "11:30", title: "Недельная планёрка", place: "Зал групп", owner: "Программа центра" },
      { id: "o7", date: "2026-08-29", start: "12:00", end: "13:00", title: "Спортивная активность", place: "Двор", owner: "Программа центра" },
    ],
    stabilization: [
      { id: "s1", date: DEMO_DATE, start: "10:00", end: "10:30", title: "Утренний контакт", place: "Кабинет 2", owner: "Команда" },
      { id: "s2", date: DEMO_DATE, start: "15:00", end: "15:50", title: "Встреча с психологом", place: "Кабинет 3", owner: "Психолог Анна" },
      { id: "s3", date: "2026-08-27", start: "15:00", end: "15:30", title: "Контакт с командой", place: "Кабинет 2", owner: "Команда" },
    ],
    aftercare: [
      { id: "a1", date: DEMO_DATE, start: "18:30", end: "19:30", title: "Онлайн-группа постлечебки", place: "Видеовстреча", owner: "Ведущий группы" },
      { id: "a2", date: "2026-08-27", start: "18:30", end: "19:30", title: "Встреча постлечебки", place: "Видеовстреча", owner: "Ведущий группы" },
    ],
    discharged: [],
  };

  const materials = [
    { id: "m1", title: "Круг контроля", type: "Схема", category: "образовательное", topic: "Саморегуляция", duration: "7 мин", emoji: "◎", color: "blue", description: "Короткая схема о том, что зависит от меня, на что я могу влиять и что находится вне моего контроля." },
    { id: "m2", title: "Как формируются привычки", type: "Видео", category: "научно-популярное", topic: "Привычки", duration: "14 мин", emoji: "▶", color: "violet", description: "Наглядное объяснение цикла привычки и способов замечать триггеры." },
    { id: "m3", title: "Навыки саморегуляции", type: "Статья", category: "образовательное", topic: "Саморегуляция", duration: "9 мин", emoji: "≋", color: "", description: "Практический материал с простыми упражнениями на паузу и возвращение внимания." },
    { id: "m4", title: "История одного возвращения", type: "Фильм", category: "художественное", topic: "Отношения", duration: "1 ч 42 мин", emoji: "◆", color: "amber", description: "Художественная история для спокойного совместного обсуждения. Карточка демонстрационная." },
    { id: "m5", title: "Пять минут тишины", type: "Аудио", category: "развлекательное", topic: "Отдых", duration: "5 мин", emoji: "♪", color: "blue", description: "Короткая демонстрационная аудиопрактика без внешней загрузки." },
    { id: "m6", title: "Окно толерантности", type: "Рисунок", category: "научно-популярное", topic: "Эмоции", duration: "6 мин", emoji: "▱", color: "violet", description: "Иллюстрация диапазона, в котором легче думать, чувствовать и действовать осознанно." },
    { id: "m7", title: "Короткие рассказы о выборе", type: "Книга", category: "художественное", topic: "Отношения", duration: "выборочно", emoji: "▥", color: "amber", description: "Демонстрационная подборка коротких историй для личного чтения и обсуждения." },
  ];

  const baseState = {
    version: 5,
    deviceMode: "phone",
    dayFlowStep: 0,
    programFlowStage: 3,
    flowDetail: null,
    flowMood: "",
    feedMood: "",
    feedMoodShared: false,
    feedTopicIndex: 0,
    feedSelectedTopics: [],
    feedTopicsShared: false,
    feedTaskChoice: "",
    feedVoiceRecorded: false,
    feedDayMood: "",
    stage: "main",
    activeScreen: "today",
    calendarMode: "day",
    dayOffset: 0,
    weekSelectedDay: 1,
    workSection: "assignments",
    materialFilter: "Все",
    materialQuery: "",
    savedMaterials: [],
    personalEvents: [
      { id: "p1", date: DEMO_DATE, start: "14:00", end: "14:30", title: "Позвонить маме", reminder: "За 15 минут", repeat: "Не повторять", note: "Спокойно поговорить о выходных", visibility: "Только мне" },
    ],
    tasks: [
      { id: "t1", title: "Подготовить темы к сессии", assignedBy: "Психолог Анна", due: "Сегодня, 11:00", priority: "Важно", status: "not_started", relation: "Ближайшая сессия" },
      { id: "t2", title: "Выбрать два навыка для практики", assignedBy: "Ведущий группы", due: "29 августа", priority: "Планово", status: "not_started", relation: "Материал «Саморегуляция»" },
      { id: "t3", title: "Отметить вечернюю практику", assignedBy: "Ведущий группы", due: "24 августа", priority: "Планово", status: "sent", relation: "Недельный план" },
    ],
    analytics: {
      planned: "",
      personal: "Иногда я замечаю, что стараюсь всё объяснить, вместо того чтобы назвать чувство.",
      free: "",
      plannedStatus: "not_started",
      personalStatus: "draft",
      freeStatus: "draft",
    },
    topics: [
      { id: "q1", text: "Страх возвращения домой", priority: true, shared: false },
      { id: "q2", text: "Мне трудно просить о помощи", priority: false, shared: false },
    ],
    notes: [
      { id: "n1", createdAt: "Сегодня, 10:18", type: "voice", text: "После группы заметил, что мне трудно просить о помощи.", used: false },
      { id: "n2", createdAt: "Вчера, 20:42", type: "text", text: "Хочу не забыть спросить про тревогу перед звонками домой.", used: false },
    ],
    diaries: { day: "", week: "", journal: "", free: "" },
    supportRequests: [],
  };

  const navItems = [
    ["today", "Расписание", icons.calendar],
    ["work", "Мой план", icons.work],
    ["diary", "Записи", icons.diary],
    ["materials", "Материалы", icons.materials],
  ];

  const dayFlowSteps = [
    { time: "09:00", title: "ПДГ", meta: "Группа · Зал групп · 60 минут", copy: "Первый шаг дня. Зайдите в зал групп — тема и ведущий будут в карточке встречи.", action: "Открыть встречу", tone: "sage" },
    { time: "11:30", title: "Сессия с Анной", meta: "Кабинет 3 · 50 минут", copy: "Перед встречей можно быстро посмотреть свои темы и выбрать одну, с которой хочется начать.", action: "Открыть темы", tone: "violet" },
    { time: "После сессии", title: "Дневник чувств", meta: "Личная запись · 3–5 минут", copy: "Зафиксируйте, что сейчас чувствуете и что особенно хочется запомнить. Черновик остаётся на устройстве.", action: "Открыть дневник", tone: "amber" },
    { time: "До 21:30", title: "Итог дня", meta: "Короткий вечерний обзор", copy: "Соберите мысли дня и при желании вставьте заметки, которые уже успели сохранить.", action: "Подвести итог", tone: "blue" },
  ];

  const programFlowStages = [
    { id: "entry", title: "Вход и адаптация", note: "Знакомство с ритмом и командой", status: "done" },
    { id: "stabilization", title: "Стабилизация", note: "Понятный распорядок и первые опоры", status: "done" },
    { id: "main-1", title: "Основная программа · этап 1", note: "Базовые задания и регулярная работа", status: "done" },
    { id: "main-2", title: "Основная программа · этап 2", note: "Текущий фокус: говорить о важном", status: "current" },
    { id: "return", title: "Подготовка к возвращению", note: "План следующего периода", status: "upcoming" },
    { id: "aftercare", title: "Постлечебка", note: "Поддержка после основной программы", status: "upcoming" },
  ];

  const programFlowDays = [
    {
      id: "today",
      label: "Сегодня",
      date: "Вторник, 25 августа",
      items: dayFlowSteps.map((item, flowIndex) => ({ ...item, flowIndex })),
    },
    {
      id: "tomorrow",
      label: "Завтра",
      date: "Среда, 26 августа",
      items: [
        { time: "10:00", title: "Группа навыков", meta: "Зал групп · 60 минут" },
        { time: "После группы", title: "Быстрая заметка", meta: "Личная запись" },
        { time: "До 21:30", title: "Итог дня", meta: "Короткий вечерний обзор" },
      ],
    },
    {
      id: "day-after",
      label: "Послезавтра",
      date: "Четверг, 27 августа",
      items: [
        { time: "До 14:00", title: "Темы к психологу", meta: "Личная повестка" },
        { time: "15:30", title: "Плановая аналитика", meta: "Учебная комната" },
        { time: "Вечером", title: "Самоанализ", meta: "Свободная запись" },
      ],
    },
    {
      id: "friday",
      label: "Пятница",
      date: "28 августа",
      items: [
        { time: "11:00", title: "Недельная планёрка", meta: "Зал групп · 30 минут" },
        { time: "До 21:30", title: "Итог дня", meta: "Короткий вечерний обзор" },
      ],
    },
  ];

  const feedTopics = [
    { text: "Хочу домой", source: "вы добавили это сегодня" },
    { text: "Скучаю по друзьям", source: "из вашей быстрой заметки" },
    { text: "Страшно, что сорвусь", source: "из вашей личной повестки" },
    { text: "Не сплю третью ночь", source: "вы отмечали это в дневнике" },
    { text: "Злюсь на отца", source: "вы сами добавили тему к сессии" },
  ];

  let state = loadState();
  let toastTimer = null;
  let recordingTimer = null;
  let recordingStartedAt = null;
  let pendingConfirm = null;
  let lastFocusedElement = null;

  const appHeader = document.querySelector("#appHeader");
  const appShell = document.querySelector("#app");
  const screenRoot = document.querySelector("#screenRoot");
  const bottomNav = document.querySelector("#bottomNav");
  const quickNoteFab = document.querySelector("#quickNoteFab");
  const stageSelect = document.querySelector("#stageSelect");
  const demoConsole = document.querySelector(".demo-console");
  const deviceShell = document.querySelector(".device-shell");
  const sheet = document.querySelector("#bottomSheet");
  const sheetBackdrop = document.querySelector("#sheetBackdrop");
  const sheetTitle = document.querySelector("#sheetTitle");
  const sheetKicker = document.querySelector("#sheetKicker");
  const sheetBody = document.querySelector("#sheetBody");
  const toast = document.querySelector("#toast");

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.version === baseState.version) return { ...clone(baseState), ...saved };
    } catch (_) {
      // A broken local draft should never block opening the prototype.
    }
    return clone(baseState);
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function escapeHtml(value = "") {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function formatDate(offset = state.dayOffset) {
    const date = new Date(`${DEMO_DATE}T12:00:00`);
    date.setDate(date.getDate() + offset);
    return {
      iso: date.toISOString().slice(0, 10),
      weekday: new Intl.DateTimeFormat("ru-RU", { weekday: "long" }).format(date),
      long: new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long" }).format(date),
    };
  }

  function eventsFor(date = DEMO_DATE) {
    const official = officialEvents[state.stage] || [];
    const personal = state.personalEvents.map((event) => ({ ...event, personal: true, owner: event.visibility }));
    return [...official, ...personal]
      .filter((event) => event.date === date)
      .sort((a, b) => a.start.localeCompare(b.start));
  }

  function screenTitle() {
    return {
      today: "Расписание",
      work: "Мой план",
      diary: "Мои записи",
      materials: "Материалы",
    }[state.activeScreen] || "Расписание";
  }

  function render() {
    if (state.activeScreen === "calendar") state.activeScreen = "today";
    const isFlow = state.deviceMode === "flow";
    const isClaude = state.deviceMode === "claude";
    const isHybrid = state.deviceMode === "hybrid";
    const isConcept = isClaude || isHybrid;
    document.body.dataset.deviceMode = state.deviceMode;
    deviceShell.classList.toggle("tablet-mode", state.deviceMode === "tablet");
    appShell.classList.toggle("flow-mode", isFlow);
    appShell.classList.toggle("concept-mode", isConcept);
    const deviceLabel = state.deviceMode === "tablet" ? "планшетный" : isFlow ? "два потока" : isClaude ? "лента Claude" : isHybrid ? "гибрид" : "мобильный";
    deviceShell.setAttribute("aria-label", `RRM Client — ${deviceLabel} вариант`);
    document.querySelectorAll('[data-action="device-mode"]').forEach((button) => {
      const selected = button.dataset.deviceMode === state.deviceMode;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    stageSelect.value = state.stage;
    const discharged = state.stage === "discharged";
    appHeader.innerHTML = isConcept ? "" : isFlow ? `
      <div class="header-copy">
        <p class="header-context">Дни × этапы</p>
        <h1 class="header-title">Мой маршрут</h1>
      </div>
      <div class="header-actions">
        <button class="icon-button assistant-button" type="button" data-action="open-lenochka" aria-label="Леночка — помощник по плану">✦</button>
        <button class="icon-button" type="button" data-action="open-profile" aria-label="Профиль и варианты макета">${icons.user}</button>
      </div>` : `
      <div class="header-copy">
        <p class="header-context">Алексей · демо-профиль</p>
        <h1 class="header-title">${discharged ? "Мои документы" : screenTitle()}</h1>
      </div>
      <div class="header-actions">
        <button class="icon-button assistant-button" type="button" data-action="open-lenochka" aria-label="Леночка — помощник по плану">✦</button>
        <button class="icon-button" type="button" data-action="open-help" aria-label="Помощь">${icons.help}</button>
        <button class="icon-button" type="button" data-action="open-profile" aria-label="Профиль и режим макета">${icons.user}</button>
      </div>`;

    bottomNav.classList.toggle("hidden", discharged || isFlow || isConcept);
    quickNoteFab.classList.toggle("hidden", discharged || isFlow || isConcept);
    screenRoot.style.bottom = discharged || isFlow || isConcept ? "0" : "calc(73px + var(--safe-bottom))";

    if (isClaude) {
      screenRoot.innerHTML = `<div class="screen-enter concept-screen-enter">${renderClaudeFeed()}</div>`;
      bottomNav.innerHTML = "";
    } else if (isHybrid) {
      screenRoot.innerHTML = `<div class="screen-enter concept-screen-enter">${renderHybridFeed()}</div>`;
      bottomNav.innerHTML = "";
    } else if (discharged) {
      screenRoot.innerHTML = `<div class="screen-enter">${renderDischarged()}</div>`;
      bottomNav.innerHTML = "";
    } else if (isFlow) {
      screenRoot.innerHTML = `<div class="screen-enter">${renderDayFlow()}</div>`;
      bottomNav.innerHTML = "";
    } else {
      const screens = {
        today: renderToday,
        work: renderWork,
        diary: renderDiary,
        materials: renderMaterials,
      };
      screenRoot.innerHTML = `<div class="screen-enter">${(screens[state.activeScreen] || renderToday)()}</div>`;
      bottomNav.innerHTML = navItems.map(([key, label, icon]) => `
        <button class="nav-button ${state.activeScreen === key ? "active" : ""}" type="button" data-nav="${key}" aria-current="${state.activeScreen === key ? "page" : "false"}">
          ${icon}<span>${label}</span>
        </button>`).join("");
    }
    saveState();
  }

  function renderStageCard() {
    const meta = stageMeta[state.stage];
    return `
      <article class="card stage-card ${state.stage}">
        <div class="stage-top">
          <span class="pill">${escapeHtml(meta.label)}</span>
          <span class="badge">Демо</span>
        </div>
        <h2>${escapeHtml(meta.title)}</h2>
        <p>${escapeHtml(meta.next)}</p>
        <div class="progress-track" aria-label="${escapeHtml(meta.detail)}"><div class="progress-fill" style="width:${meta.progress}%"></div></div>
        <p style="margin-top:7px;font-size:10px">${escapeHtml(meta.detail)}</p>
      </article>`;
  }

  function renderConceptStageChrome(variant) {
    return `
      <div class="concept-chrome">
        <button class="concept-stage-button" type="button" data-action="concept-stage" aria-label="Этап 4 из 6 — открыть маршрут">
          <span class="concept-story-track" aria-hidden="true">${programFlowStages.map((stage) => `<i class="${stage.status}"></i>`).join("")}</span>
          <span class="concept-stage-copy"><small>${variant}</small><strong>Этап 4 · Основная программа · 38-й день</strong></span>
        </button>
        <button class="concept-help" type="button" data-action="open-help" aria-label="Помощь">?</button>
      </div>`;
  }

  function renderConceptFooter(hint = "листай вверх ↑") {
    return `<div class="concept-card-footer"><button type="button" data-action="concept-menu" aria-label="Всё остальное">⋯</button><span>${hint}</span></div>`;
  }

  function renderMoodInteraction() {
    const moods = [["Тяжело", "😖"], ["Так себе", "🙁"], ["Никак", "😐"], ["Норм", "🙂"], ["Хорошо", "😌"]];
    return `
      <div class="concept-moods">${moods.map(([label, emoji]) => `<button type="button" class="${state.feedMood === label ? "active" : ""}" data-action="feed-mood" data-feed-mood="${label}" aria-label="${label}"><span>${emoji}</span><small>${label}</small></button>`).join("")}</div>
      ${state.feedMood ? `<div class="concept-feedback"><strong>${state.feedMoodShared ? "Отправлено Анне · демо" : "Сохранено только для вас"}</strong><span>${state.feedMoodShared ? "Вы явно выбрали поделиться ответом." : "Ничего не отправляется без вашего решения."}</span>${state.feedMoodShared ? "" : '<button type="button" data-action="feed-share-mood">Поделиться с Анной</button>'}</div>` : '<p class="concept-soft-note">Один ответ — без формы и длинного дневника.</p>'}`;
  }

  function renderTopicInteraction() {
    const topicIndex = Math.min(feedTopics.length, Math.max(0, state.feedTopicIndex || 0));
    const topic = feedTopics[topicIndex];
    if (!topic) {
      return `
        <div class="concept-topic-done">
          <span>Готово</span>
          <strong>Выбрано тем: ${state.feedSelectedTopics.length}</strong>
          <p>${state.feedTopicsShared ? "Темы отправлены Анне · демонстрация." : "Пока они остаются только в вашей личной повестке."}</p>
          ${state.feedTopicsShared ? "" : '<button class="concept-primary light" type="button" data-action="feed-share-topics">Отправить темы Анне</button>'}
          <button class="concept-text-button" type="button" data-action="feed-reset-topics">Пройти ещё раз</button>
        </div>`;
    }
    return `
      <div class="concept-topic-progress"><span>Про что сегодня</span><strong>${topicIndex} из ${feedTopics.length}</strong></div>
      <div class="concept-topic-deck">
        <article><h3>${topic.text}</h3><p>${topic.source}</p></article>
        <i></i><i></i>
      </div>
      <div class="concept-choice-row">
        <button type="button" data-action="feed-topic-choice" data-feed-choice="skip">Не сейчас</button>
        <button class="primary" type="button" data-action="feed-topic-choice" data-feed-choice="select">Это про меня</button>
      </div>
      <p class="concept-soft-note">Только ваши собственные записи и темы — никаких внутренних заметок команды.</p>`;
  }

  function renderTaskInteraction() {
    if (state.feedTaskChoice) {
      const now = state.feedTaskChoice === "now";
      return `<div class="concept-feedback"><strong>${now ? "Задание открыто" : "Вернём в ленту в 20:00"}</strong><span>${now ? "Можно начать с одного короткого шага." : "Это не будет отмечено как просроченное."}</span><button type="button" data-action="feed-reset-task">Изменить решение</button></div>`;
    }
    return `<div class="concept-action-row"><button class="concept-primary" type="button" data-action="feed-task" data-feed-task="now">Сделать сейчас</button><button class="concept-secondary" type="button" data-action="feed-task" data-feed-task="later">Вечером</button></div>`;
  }

  function renderVoiceInteraction() {
    return state.feedVoiceRecorded
      ? `<div class="concept-feedback"><strong>Заметка сохранена локально</strong><span>Она остаётся вашей, пока вы сами не добавите её в дневник.</span><button type="button" data-action="feed-voice-reset">Записать заново</button></div>`
      : `<button class="concept-record" type="button" data-action="feed-voice"><span>●</span><strong>Удерживайте и говорите</strong><small>В демо достаточно нажать</small></button>`;
  }

  function renderDayMoodInteraction() {
    const moods = ["Тяжёлый", "Обычный", "Хороший"];
    return `<div class="concept-day-moods">${moods.map((mood) => `<button type="button" class="${state.feedDayMood === mood ? "active" : ""}" data-action="feed-day-mood" data-feed-day-mood="${mood}">${mood}</button>`).join("")}</div>${state.feedDayMood ? `<div class="concept-feedback"><strong>Итог сохранён только для вас</strong><span>Можно добавить голосовую заметку позже.</span></div>` : ""}`;
  }

  function renderClaudeFeed() {
    return `
      <div class="concept-feed claude-feed" aria-label="Концепция Claude — лента дня">
        <section id="claude-session" class="concept-card tone-terracotta">
          ${renderConceptStageChrome("Вариант A · Лента Claude")}
          <div class="concept-card-body"><p class="concept-kicker">Через 40 минут</p><h2>Сессия<br>с Анной</h2><p class="concept-description">Кабинет 3 · 50 минут</p><button class="concept-primary light" type="button" data-action="feed-jump" data-feed-target="claude-topics">Собрать темы →</button></div>
          ${renderConceptFooter()}
        </section>
        <section id="claude-mood" class="concept-card tone-sky">
          ${renderConceptStageChrome("Вариант A · Лента Claude")}
          <div class="concept-card-body"><p class="concept-kicker">Один вопрос</p><h2>Как вы сейчас?</h2>${renderMoodInteraction()}</div>
          ${renderConceptFooter()}
        </section>
        <section id="claude-topics" class="concept-card tone-violet">
          ${renderConceptStageChrome("Вариант A · Лента Claude")}
          <div class="concept-card-body topic-body">${renderTopicInteraction()}</div>
          ${renderConceptFooter("выбор — кнопками или свайпом")}
        </section>
        <section id="claude-task" class="concept-card tone-sage">
          ${renderConceptStageChrome("Вариант A · Лента Claude")}
          <div class="concept-card-body"><p class="concept-kicker">От команды · до пятницы</p><h2>Выбрать два навыка для практики</h2><p class="concept-description">Ведущий группы · займёт около пяти минут.</p>${renderTaskInteraction()}</div>
          ${renderConceptFooter()}
        </section>
        <section id="claude-voice" class="concept-card tone-ink">
          ${renderConceptStageChrome("Вариант A · Лента Claude")}
          <div class="concept-card-body"><p class="concept-kicker">Голосом · 20 секунд</p><h2>Как прошла группа?</h2>${renderVoiceInteraction()}</div>
          ${renderConceptFooter()}
        </section>
        <section id="claude-summary" class="concept-card tone-amber">
          ${renderConceptStageChrome("Вариант A · Лента Claude")}
          <div class="concept-card-body"><p class="concept-kicker">21:30 · итог дня</p><h2>Каким был день?</h2>${renderDayMoodInteraction()}</div>
          ${renderConceptFooter()}
        </section>
        <section id="claude-end" class="concept-card tone-cream">
          ${renderConceptStageChrome("Вариант A · Лента Claude")}
          <div class="concept-card-body end-body"><span class="concept-end-mark">✓</span><p class="concept-kicker">Дно ленты</p><h2>На сегодня всё</h2><p class="concept-description">Завтра в 10:00 — группа навыков. Больше ничего не требуется.</p><button class="concept-primary" type="button" data-action="feed-tomorrow">Что завтра</button></div>
          ${renderConceptFooter("день закончен")}
        </section>
      </div>`;
  }

  function renderHybridDayPreview(day) {
    return `<article class="hybrid-next-day"><div><span>${day.label}</span><h3>${day.date}</h3></div><strong>${day.items.length} дела</strong><div class="hybrid-next-items">${day.items.map((item) => `<button type="button" data-action="program-day-item" data-program-day="${day.id}" data-program-item="${day.items.indexOf(item)}"><span>${item.time}</span><strong>${item.title}</strong><small>${item.meta}</small></button>`).join("")}</div></article>`;
  }

  function renderHybridFeed() {
    return `
      <div class="hybrid-feed" aria-label="Гибридная концепция — лента и маршрут">
        <header class="hybrid-route">
          <div><p>Вариант B · Гибрид</p><button type="button" data-action="concept-stage"><strong>Основная программа · этап 2</strong><span>Точка 4 из 6 · впереди 2</span></button></div>
          <button class="concept-help" type="button" data-action="open-help" aria-label="Помощь">?</button>
          <div class="hybrid-stage-track" aria-hidden="true">${programFlowStages.map((stage) => `<i class="${stage.status}"></i>`).join("")}</div>
        </header>
        <div class="hybrid-day-heading"><span>Сегодня</span><h1>Вторник, 25 августа</h1><p>Лента показывает только то, что важно сейчас.</p></div>
        <section id="hybrid-session" class="hybrid-card hero"><p class="concept-kicker">Через 40 минут</p><h2>Сессия с Анной</h2><p>Кабинет 3 · 50 минут</p><button class="concept-primary" type="button" data-action="feed-jump" data-feed-target="hybrid-topics">Собрать темы →</button></section>
        <section id="hybrid-mood" class="hybrid-card mood"><p class="concept-kicker">Один вопрос</p><h2>Как вы сейчас?</h2>${renderMoodInteraction()}</section>
        <section id="hybrid-topics" class="hybrid-card topics">${renderTopicInteraction()}</section>
        <section id="hybrid-task" class="hybrid-card task"><p class="concept-kicker">От команды · до пятницы</p><h2>Выбрать два навыка для практики</h2><p>Ведущий группы · около пяти минут.</p>${renderTaskInteraction()}</section>
        <section id="hybrid-voice" class="hybrid-card voice"><p class="concept-kicker">Голосом · 20 секунд</p><h2>Как прошла группа?</h2>${renderVoiceInteraction()}</section>
        <section id="hybrid-summary" class="hybrid-card summary"><p class="concept-kicker">21:30 · итог дня</p><h2>Каким был день?</h2>${renderDayMoodInteraction()}</section>
        <section id="hybrid-end" class="hybrid-card end"><span class="concept-end-mark">✓</span><p class="concept-kicker">На сегодня всё</p><h2>День закончен</h2><p>Ниже можно спокойно посмотреть, что будет дальше.</p></section>
        <div class="hybrid-future"><div class="hybrid-future-heading"><span>↓ Следующие дни</span><small>не смешиваются с сегодняшними делами</small></div>${renderHybridDayPreview(programFlowDays[1])}${renderHybridDayPreview(programFlowDays[2])}</div>
        <button class="hybrid-more" type="button" data-action="concept-menu">⋯ Всё остальное</button>
        <p class="program-footnote">Лента отвечает на вопрос «что сейчас», маршрут — «где я», а следующие дни остаются видимыми ниже.</p>
      </div>`;
  }

  function renderDayFlow() {
    if (Number.isInteger(state.flowDetail)) return renderFlowDetail(state.flowDetail);
    const currentStageIndex = programFlowStages.findIndex((stage) => stage.status === "current");
    const selectedStageIndex = Math.min(programFlowStages.length - 1, Math.max(0, Number.isInteger(state.programFlowStage) ? state.programFlowStage : currentStageIndex));
    const selectedStage = programFlowStages[selectedStageIndex];
    const stateLabel = selectedStage.status === "done" ? "Пройдено" : selectedStage.status === "current" ? "Вы здесь" : "Впереди";
    const unavailableCopy = selectedStage.status === "done"
      ? "Этот этап завершён. Дни остаются в истории программы."
      : "Расписание появится после перехода на этот этап.";
    return `
      <div class="program-flow">
        <section class="program-stage-slider ${selectedStage.status}" data-program-stage-slider data-program-stage-index="${selectedStageIndex}" aria-label="Этап ${selectedStageIndex + 1} из ${programFlowStages.length}">
          <div class="stage-slider-top"><span>↔ Этапы программы</span><small>листайте вправо или влево</small></div>
          <div class="stage-slide-card">
            <span class="stage-slide-state">${stateLabel}</span>
            <strong>${selectedStage.title}</strong>
            <p>${selectedStage.note}</p>
            <button type="button" data-action="program-stage-info" data-program-stage="${selectedStage.id}">Подробнее об этапе</button>
          </div>
          <div class="stage-slide-controls">
            <button class="stage-slide-arrow" type="button" data-action="program-stage-step" data-program-direction="prev" ${selectedStageIndex === 0 ? "disabled" : ""} aria-label="Предыдущий этап">←</button>
            <div class="stage-slide-dots" role="group" aria-label="Выбор этапа">
              ${programFlowStages.map((programStage, stageIndex) => `<button type="button" class="${stageIndex === selectedStageIndex ? "active" : ""} ${programStage.status}" data-action="program-stage-select" data-program-index="${stageIndex}" aria-label="${programStage.title}" aria-pressed="${stageIndex === selectedStageIndex}"></button>`).join("")}
            </div>
            <span class="stage-slide-count">${selectedStageIndex + 1} / ${programFlowStages.length}</span>
            <button class="stage-slide-arrow" type="button" data-action="program-stage-step" data-program-direction="next" ${selectedStageIndex === programFlowStages.length - 1 ? "disabled" : ""} aria-label="Следующий этап">→</button>
          </div>
          <p class="stage-current-point">Ваша текущая точка — ${currentStageIndex + 1} из ${programFlowStages.length}</p>
        </section>
        <section class="vertical-days" aria-label="Дни выбранного этапа">
          <div class="vertical-days-heading"><span>↓ Дни этапа</span><small>прокручивайте вниз</small></div>
          ${programFlowDays.map((day, dayIndex) => `
            <article class="program-day-card ${day.id === "today" ? "today" : ""} ${selectedStage.status !== "current" ? "unavailable" : ""}">
              <div class="program-day-head">
                <div><span>${day.label}</span><h2>${day.date}</h2></div>
                <strong>${selectedStage.status === "current" ? `${day.items.length} ${day.items.length === 4 ? "шага" : "дела"}` : stateLabel}</strong>
              </div>
              ${selectedStage.status === "current" ? `
                <div class="program-day-items">
                  ${day.items.map((item, itemIndex) => {
                    const isTodayItem = Number.isInteger(item.flowIndex);
                    const itemState = isTodayItem ? (item.flowIndex === state.dayFlowStep ? "Сейчас" : item.flowIndex < state.dayFlowStep ? "Ранее" : "Дальше") : "";
                    return `<button class="program-day-item ${isTodayItem && item.flowIndex === state.dayFlowStep ? "active" : ""}" type="button" data-action="${isTodayItem ? "flow-open" : "program-day-item"}" ${isTodayItem ? `data-flow-index="${item.flowIndex}"` : `data-program-day="${day.id}" data-program-item="${itemIndex}"`}>
                      <span class="program-day-time">${item.time}</span>
                      <span class="program-day-copy"><strong>${item.title}</strong><small>${item.meta}</small></span>
                      ${itemState ? `<span class="program-day-state">${itemState}</span>` : '<span class="program-day-chevron">›</span>'}
                    </button>`;
                  }).join("")}
                </div>` : `
                <button class="program-day-unavailable" type="button" data-action="program-stage-info" data-program-stage="${selectedStage.id}">
                  <span>${selectedStage.status === "done" ? "✓" : "○"}</span><strong>${unavailableCopy}</strong><small>Нажмите, чтобы узнать об этапе</small>
                </button>`}
            </article>`).join("")}
        </section>
        <p class="program-footnote">По вертикали — дни выбранного этапа. По горизонтали — этапы программы. Текущий этап устанавливает команда.</p>
      </div>`;
  }

  function renderFlowDetail(index) {
    const step = dayFlowSteps[index];
    const back = `<button class="flow-back" type="button" data-action="flow-close">← К дням этапа</button>`;
    const meta = `<div class="flow-detail-meta"><span>${step.time}</span><span>${step.meta}</span></div>`;
    if (index === 0) {
      return `<div class="flow-detail"><div class="flow-detail-head">${back}<span>Шаг 1</span></div><article class="flow-detail-card sage"><p class="flow-detail-kicker">Сегодня</p><h2>ПДГ</h2>${meta}<div class="flow-detail-block"><strong>Перед началом</strong><p>Откройте карточку, чтобы быстро сверить время, место и свой вопрос на встречу.</p></div><div class="flow-detail-block"><strong>После группы</strong><p>Можно сразу перейти к следующему шагу или оставить короткую заметку для себя.</p></div><button class="flow-primary-action" type="button" data-action="flow-next-detail">Дальше: сессия</button></article></div>`;
    }
    if (index === 1) {
      const topics = state.topics.slice(0, 2);
      return `<div class="flow-detail"><div class="flow-detail-head">${back}<span>Шаг 2</span></div><article class="flow-detail-card violet"><p class="flow-detail-kicker">Подготовка</p><h2>Сессия с Анной</h2>${meta}<div class="flow-detail-block"><strong>Возьмите с собой</strong><div class="flow-topic-list">${topics.map((topic) => `<span>${escapeHtml(topic.text)}</span>`).join("")}</div></div><div class="flow-detail-block"><strong>Как начать</strong><p>Достаточно выбрать одну тему. Остальное можно оставить на следующую встречу.</p></div><button class="flow-primary-action" type="button" data-action="flow-next-detail">Дальше: дневник чувств</button></article></div>`;
    }
    if (index === 2) {
      const moods = ["Спокойно", "Напряжённо", "Устал(а)", "С интересом"];
      return `<div class="flow-detail"><div class="flow-detail-head">${back}<span>Шаг 3</span></div><article class="flow-detail-card amber"><p class="flow-detail-kicker">После встречи</p><h2>Дневник чувств</h2>${meta}<div class="flow-detail-block"><strong>Как вы сейчас?</strong><div class="flow-mood-list">${moods.map((mood) => `<button type="button" data-action="flow-mood" data-mood="${mood}" class="${state.flowMood === mood ? "active" : ""}">${mood}</button>`).join("")}</div></div><label class="flow-text-field"><span>Пара слов для себя</span><textarea id="flowDiaryText" placeholder="Что вы заметили после встречи?"></textarea></label><button class="flow-primary-action" type="button" data-action="flow-save-diary">Сохранить запись</button></article></div>`;
    }
    return `<div class="flow-detail"><div class="flow-detail-head">${back}<span>Шаг 4</span></div><article class="flow-detail-card blue"><p class="flow-detail-kicker">Вечером</p><h2>Итог дня</h2>${meta}<div class="flow-detail-block"><strong>Один короткий вопрос</strong><p>Что сегодня помогло мне остаться в контакте с собой или с другими?</p></div><label class="flow-text-field"><span>Мой ответ</span><textarea id="flowDayText" placeholder="Можно одним предложением"></textarea></label><button class="flow-primary-action" type="button" data-action="flow-save-day">Сохранить итог</button></article></div>`;
  }

  function moveFlow(direction) {
    const shift = direction === "next" ? 1 : -1;
    const next = Math.min(dayFlowSteps.length - 1, Math.max(0, (state.dayFlowStep || 0) + shift));
    if (next === state.dayFlowStep) return;
    state.dayFlowStep = next;
    render();
  }

  function selectProgramStage(index) {
    const next = Math.min(programFlowStages.length - 1, Math.max(0, Number(index)));
    if (!Number.isInteger(next) || next === state.programFlowStage) return;
    state.programFlowStage = next;
    state.flowDetail = null;
    render();
  }

  function moveProgramStage(direction) {
    const currentStageIndex = programFlowStages.findIndex((stage) => stage.status === "current");
    const selected = Number.isInteger(state.programFlowStage) ? state.programFlowStage : currentStageIndex;
    selectProgramStage(selected + (direction === "next" ? 1 : -1));
  }

  function closeFlowDetail() {
    state.flowDetail = null;
    render();
  }

  function openProgramStageInfo(id) {
    const index = programFlowStages.findIndex((stage) => stage.id === id);
    const programStage = programFlowStages[index];
    if (!programStage) return;
    const statusCopy = {
      done: ["Этап завершён", "Эта часть маршрута уже пройдена. Карточка остаётся видимой, чтобы сохранялось ощущение пути."],
      current: ["Вы здесь", "На этом этапе дни идут вертикально: сегодня, завтра и следующие даты. Сами этапы листаются по горизонтали."],
      upcoming: ["Этап впереди", "Он откроется после завершения текущей части программы и подтверждения перехода командой."],
    }[programStage.status];
    openSheet(programStage.title, `
      <div class="stack">
        <article class="program-stage-sheet ${programStage.status}">
          <span>${statusCopy[0]} · точка ${index + 1} из ${programFlowStages.length}</span>
          <p>${statusCopy[1]}</p>
        </article>
        <div class="privacy-note">Резидент не переводит себя между этапами самостоятельно. В рабочем приложении текущее положение приходит с сервера после решения команды.</div>
        <button class="button button-secondary button-wide" type="button" data-action="close-sheet">Вернуться к маршруту</button>
      </div>`, "Поток программы · демонстрация");
  }

  function openProgramDayItem(dayId, itemIndex) {
    const day = programFlowDays.find((item) => item.id === dayId);
    const item = day?.items[Number(itemIndex)];
    if (!day || !item) return;
    openSheet(item.title, `
      <div class="stack">
        <article class="program-stage-sheet current">
          <span>${day.label} · ${item.time}</span>
          <p>${item.meta}</p>
        </article>
        <div class="privacy-note">Это демонстрация будущего дня. В рабочем приложении детали и изменения расписания придут от команды.</div>
        <button class="button button-secondary button-wide" type="button" data-action="close-sheet">Вернуться к дням</button>
      </div>`, day.date);
  }

  function renderTimeline(date = DEMO_DATE, limit = Infinity) {
    const events = eventsFor(date).slice(0, limit);
    if (!events.length) {
      return `<div class="empty-state"><div><strong>На этот день событий нет</strong>Можно добавить личное событие.</div></div>`;
    }
    return `<div class="timeline">${events.map((event) => `
      <div class="timeline-row">
        <div class="timeline-time">${escapeHtml(event.start)}</div>
        <button class="timeline-event ${event.personal ? "personal" : ""}" type="button" data-action="open-event" data-event-id="${event.id}" data-event-kind="${event.personal ? "personal" : "official"}">
          <h3>${escapeHtml(event.title)}</h3>
          <p>${escapeHtml(event.end)} · ${escapeHtml(event.place || event.visibility)}</p>
          <span class="chevron" aria-hidden="true">›</span>
        </button>
      </div>`).join("")}</div>`;
  }

  function activeTasks() {
    return state.tasks.filter((task) => task.status !== "sent");
  }

  function renderTask(task) {
    const labels = { not_started: "Не начато", in_progress: "В работе", sent: "Завершено" };
    return `
      <button class="card-button assignment-row" type="button" data-action="open-task" data-task-id="${task.id}">
        <span class="assignment-icon task">✓</span>
        <span class="assignment-copy"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.due)} · ${escapeHtml(task.assignedBy)}</small><span class="badge ${task.priority === "Важно" ? "urgent" : ""}">${labels[task.status]}</span></span>
        <span class="assignment-chevron" aria-hidden="true">›</span>
      </button>`;
  }

  function weekDates() {
    const anchor = new Date(`${DEMO_DATE}T12:00:00`);
    anchor.setDate(anchor.getDate() + state.dayOffset);
    const mondayIndex = (anchor.getDay() + 6) % 7;
    anchor.setDate(anchor.getDate() - mondayIndex);
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(anchor);
      date.setDate(anchor.getDate() + index);
      return {
        date,
        iso: date.toISOString().slice(0, 10),
        day: new Intl.DateTimeFormat("ru-RU", { weekday: "short" }).format(date).replace(".", ""),
        number: date.getDate(),
        month: new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long" }).format(date).replace(/^\d+\s+/, ""),
      };
    });
  }

  function weekRangeLabel(days = weekDates()) {
    const first = days[0];
    const last = days[6];
    if (first.date.getMonth() === last.date.getMonth()) return `${first.number}–${last.number} ${last.month}`;
    return `${first.number} ${first.month} – ${last.number} ${last.month}`;
  }

  function selectedCalendarDate() {
    if (state.calendarMode === "week") {
      const days = weekDates();
      return days[Math.min(6, Math.max(0, state.weekSelectedDay || 0))].iso;
    }
    return formatDate().iso;
  }

  function renderCompactWeek() {
    const days = weekDates();
    const selectedIndex = Math.min(6, Math.max(0, state.weekSelectedDay || 0));
    const selected = days[selectedIndex];
    const selectedEvents = eventsFor(selected.iso);
    const rawSelectedLabel = new Intl.DateTimeFormat("ru-RU", { weekday: "long", day: "numeric", month: "long" }).format(selected.date);
    const selectedLabel = rawSelectedLabel.charAt(0).toUpperCase() + rawSelectedLabel.slice(1);
    return `
      <div class="week-picker" role="tablist" aria-label="Дни недели">
        ${days.map((day, index) => {
          const events = eventsFor(day.iso);
          const isToday = day.iso === DEMO_DATE;
          return `<button class="week-date ${index === selectedIndex ? "selected" : ""} ${isToday ? "today" : ""}" type="button" role="tab" aria-selected="${index === selectedIndex}" data-action="select-week-day" data-index="${index}">
            <span class="week-date-name">${escapeHtml(day.day)}</span>
            <span class="week-date-number">${day.number}</span>
            <span class="event-dots" aria-label="${events.length} событий">${events.slice(0, 3).map((event) => `<i class="event-dot ${event.personal ? "personal" : "official"}"></i>`).join("")}</span>
          </button>`;
        }).join("")}
      </div>
      <div class="week-selected-heading">
        <div><strong>${escapeHtml(selectedLabel)}</strong><span>${selectedEvents.length ? `${selectedEvents.length} ${selectedEvents.length === 1 ? "событие" : "события"}` : "Свободный день"}</span></div>
        ${selected.iso !== DEMO_DATE ? '<button class="text-link" type="button" data-action="go-today">К сегодня</button>' : '<span class="badge">Сегодня</span>'}
      </div>`;
  }

  function renderScheduleBlock() {
    const date = formatDate();
    const days = weekDates();
    const selectedIso = selectedCalendarDate();
    const dateTitle = state.calendarMode === "week" ? weekRangeLabel(days) : date.long;
    const dateSubtitle = state.calendarMode === "week" ? "Неделя" : date.weekday;
    return `
      <section class="section schedule-section">
        <div class="section-heading">
          <div><p class="section-kicker">Программа и личное</p><h2>Расписание</h2></div>
          <button class="text-link add-personal-link" type="button" data-action="add-event">＋ Личное событие</button>
        </div>
        <div class="schedule-controls">
          <div class="segmented" role="group" aria-label="Вид расписания">
            <button class="segment-button ${state.calendarMode === "day" ? "active" : ""}" type="button" data-action="calendar-mode" data-mode="day">День</button>
            <button class="segment-button ${state.calendarMode === "week" ? "active" : ""}" type="button" data-action="calendar-mode" data-mode="week">Неделя</button>
          </div>
          <div class="date-control">
            <button class="icon-button date-arrow" type="button" data-action="shift-date" data-shift="-1" aria-label="Предыдущая ${state.calendarMode === "week" ? "неделя" : "дата"}">←</button>
            <button class="date-label date-label-button" type="button" data-action="go-today" aria-label="Вернуться к сегодняшней дате"><strong>${escapeHtml(dateTitle)}</strong><span>${escapeHtml(dateSubtitle)}</span></button>
            <button class="icon-button date-arrow" type="button" data-action="shift-date" data-shift="1" aria-label="Следующая ${state.calendarMode === "week" ? "неделя" : "дата"}">→</button>
          </div>
          ${state.calendarMode === "week" ? renderCompactWeek() : ""}
        </div>
        <div class="legend"><span class="badge official">● Программа</span><span class="badge personal">● Личное</span></div>
        ${renderTimeline(selectedIso)}
        <div class="privacy-note">События программы доступны только для просмотра. Личные события можно менять и удалять.</div>
      </section>`;
  }

  function renderToday() {
    const tasks = activeTasks().slice(0, 2);
    const diaryReady = Boolean(state.diaries.day.trim());
    return `
      <div class="stack">
        ${renderStageCard()}
        ${renderScheduleBlock()}

        <section class="section">
          <div class="section-heading">
            <div><p class="section-kicker">Что нужно сделать</p><h2>Задачи · ${activeTasks().length}</h2></div>
            <button class="text-link" type="button" data-nav="work" data-work-section="assignments">Весь план</button>
          </div>
          <div class="task-list">${tasks.map(renderTask).join("")}</div>
        </section>

        <section class="section">
          <div class="section-heading"><div><p class="section-kicker">Личная работа</p><h2>Ближайшее</h2></div></div>
          <div class="metric-grid">
            <button class="card-button metric-card" type="button" data-action="open-session">
              <span class="pill violet">11:30</span>
              <strong class="metric-value">2</strong>
              <span class="metric-label">темы к сессии с Анной</span>
            </button>
            <button class="card-button metric-card" type="button" data-action="open-diary" data-diary="day">
              <span class="pill ${diaryReady ? "" : "amber"}">${diaryReady ? "Черновик" : "До 21:30"}</span>
              <strong class="metric-value">${diaryReady ? "✓" : "Итог"}</strong>
              <span class="metric-label">дня · можно вставить заметки</span>
            </button>
          </div>
        </section>
      </div>`;
  }

  function renderWork() {
    const assignments = assignmentItems();
    const activeCount = assignments.filter((item) => item.status !== "sent").length;
    const doneCount = assignments.filter((item) => item.status === "sent").length;
    const section = state.workSection || "assignments";
    return `
      <div class="stack">
        <article class="card plan-summary">
          <div><p class="section-kicker">На этой неделе</p><h2>${activeCount} активных пункта</h2><p>Ближайшее: подготовить темы к сессии до 11:00</p></div>
          <span class="plan-summary-mark">${activeCount}</span>
        </article>
        <div class="work-tabs" role="tablist" aria-label="Разделы моего плана">
          ${[["assignments", "Задания", activeCount], ["session", "К сессии", state.topics.length], ["done", "Завершено", doneCount]].map(([key, label, count]) => `<button class="work-tab ${section === key ? "active" : ""}" type="button" role="tab" aria-selected="${section === key}" data-action="work-section" data-section="${key}"><strong>${count}</strong><span>${label}</span></button>`).join("")}
        </div>
        ${section === "assignments" ? renderAssignmentsPanel(assignments) : section === "session" ? renderSessionPanel() : renderCompletedPanel(assignments)}
      </div>`;
  }

  function assignmentItems() {
    const taskItems = state.tasks.map((task) => ({ ...task, kind: "task", type: "Задача", dueGroup: task.id === "t1" ? "today" : task.status === "sent" ? "done" : "week" }));
    const analyticItems = [
      { id: "planned", kind: "analytic", type: "Аналитика", title: "Что помогает мне оставаться в контакте", assignedBy: "Программа · этап 2", due: "До 30 августа", status: state.analytics.plannedStatus, dueGroup: state.analytics.plannedStatus === "sent" ? "done" : "week" },
      { id: "personal", kind: "analytic", type: "Аналитика", title: "Мои привычные способы избегания", assignedBy: "Терапевтическая команда", due: "До пятницы", status: state.analytics.personalStatus, dueGroup: state.analytics.personalStatus === "sent" ? "done" : "week" },
    ];
    return [...taskItems, ...analyticItems];
  }

  function assignmentStatus(status) {
    return { not_started: "Не начато", in_progress: "В работе", draft: "Есть черновик", sent: "Завершено" }[status] || "Не начато";
  }

  function renderAssignmentItem(item) {
    const action = item.kind === "analytic" ? `data-action="open-analytic" data-analytic="${item.id}"` : `data-action="open-task" data-task-id="${item.id}"`;
    return `
      <button class="card-button assignment-row" type="button" ${action}>
        <span class="assignment-icon ${item.kind}">${item.kind === "analytic" ? "≋" : "✓"}</span>
        <span class="assignment-copy"><span class="assignment-type">${escapeHtml(item.type)}</span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.due)} · ${escapeHtml(item.assignedBy)}</small><span class="badge ${item.status === "draft" ? "blue" : ""}">${assignmentStatus(item.status)}</span></span>
        <span class="assignment-chevron" aria-hidden="true">›</span>
      </button>`;
  }

  function renderAssignmentGroup(title, items) {
    if (!items.length) return "";
    return `<div class="assignment-group"><div class="assignment-group-title"><h3>${title}</h3><span>${items.length}</span></div><div class="assignment-list">${items.map(renderAssignmentItem).join("")}</div></div>`;
  }

  function renderAssignmentsPanel(items) {
    const active = items.filter((item) => item.status !== "sent");
    return `<section class="section work-panel"><div class="section-heading"><div><p class="section-kicker">Назначено командой</p><h2>Мои задания</h2></div></div>${renderAssignmentGroup("Сегодня", active.filter((item) => item.dueGroup === "today"))}${renderAssignmentGroup("На этой неделе", active.filter((item) => item.dueGroup === "week"))}<div class="privacy-note">Свободный самоанализ находится в «Записях» и не считается назначенным заданием.</div></section>`;
  }

  function renderCompletedPanel(items) {
    const done = items.filter((item) => item.status === "sent");
    return `<section class="section work-panel"><div class="section-heading"><div><p class="section-kicker">История выполнения</p><h2>Завершено</h2></div></div>${done.length ? `<div class="assignment-list">${done.map(renderAssignmentItem).join("")}</div>` : '<div class="empty-state"><div><strong>Пока пусто</strong>Здесь появятся отправленные задания и аналитики.</div></div>'}</section>`;
  }

  function renderSessionPanel() {
    const priorityTopics = state.topics.filter((topic) => topic.priority);
    const otherTopics = state.topics.filter((topic) => !topic.priority);
    return `<section class="section work-panel"><button class="card-button session-summary" type="button" data-action="open-session"><span class="session-date"><strong>25</strong><small>авг</small></span><span><span class="pill violet">Сегодня · 11:30</span><h3>Сессия с Анной</h3><p>Кабинет 3 · 50 минут</p></span><span class="assignment-chevron">›</span></button>${priorityTopics.length ? `<div class="assignment-group"><div class="assignment-group-title"><h3>Особенно важно</h3><span>${priorityTopics.length}</span></div><div class="topic-list">${renderTopics(priorityTopics)}</div></div>` : ""}${otherTopics.length ? `<div class="assignment-group"><div class="assignment-group-title"><h3>Другие темы</h3><span>${otherTopics.length}</span></div><div class="topic-list">${renderTopics(otherTopics)}</div></div>` : ""}<button class="button button-soft button-wide" type="button" data-action="add-topic">${icons.plus} Добавить тему</button><p class="caption">Черновики тем видите только вы, пока сами не выберете «Поделиться с психологом».</p></section>`;
  }

  function renderTopics(topics = state.topics) {
    return topics.map((topic) => `
      <button class="card-button topic-card ${topic.priority ? "priority" : ""}" type="button" data-action="edit-topic" data-topic-id="${topic.id}">
        <span><strong>${escapeHtml(topic.text)}</strong><small>${topic.shared ? "Отправлено психологу" : "Черновик · видите только вы"}</small></span>
        <span class="assignment-chevron" aria-hidden="true">›</span>
      </button>`).join("");
  }

  function renderDiary() {
    const fillCards = [
      ["day", "Итог дня", state.diaries.day ? "Есть черновик" : "Заполнить сегодня", "☼"],
      ["week", "Мои итоги недели", state.diaries.week ? "Есть черновик" : "До воскресенья", "◫"],
    ];
    const privateCards = [
      ["journal", "Дневник", "Свободные записи", "✎"],
      ["free", "Самоанализ", "Для себя", "◇"],
    ];
    const renderDiaryCards = (cards) => cards.map(([key, title, meta, icon]) => `
      <button class="card-button diary-card" type="button" data-action="open-diary" data-diary="${key}">
        <span class="diary-icon">${icon}</span><div><h3>${title}</h3><p>${meta}</p></div>
      </button>`).join("");
    return `
      <div class="stack">
        <div class="records-intro"><p class="section-kicker">Личное пространство</p><h2>Дневники, итоги и заметки</h2><p>Здесь собраны ваши записи и опубликованные обзоры команды.</p></div>

        <section class="section records-section"><div class="section-heading"><div><p class="section-kicker">По расписанию</p><h2>Заполнить</h2></div></div><div class="diary-grid">${renderDiaryCards(fillCards)}</div></section>

        <section class="section records-section"><div class="section-heading"><div><p class="section-kicker">Личная история</p><h2>Для себя</h2></div></div><div class="diary-grid">${renderDiaryCards(privateCards)}</div></section>

        <section class="section">
          <div class="section-heading"><div><p class="section-kicker">Текст и голос</p><h2>Быстрые заметки</h2></div><button class="text-link" type="button" data-action="quick-note">＋ Добавить</button></div>
          <div class="info-box">Заметки остаются личными, пока вы сами не вставите их в дневник или итог.</div>
          <div class="note-list">${state.notes.map((note) => `
            <article class="card note-card ${note.used ? "used" : ""}">
              <blockquote>${escapeHtml(note.text)}</blockquote>
              <div class="meta-row"><span class="badge">${note.type === "voice" ? "Голос" : "Текст"} · ${escapeHtml(note.createdAt)}</span>${note.used ? '<span class="badge">Вставлено в итог</span>' : ""}</div>
            </article>`).join("")}</div>
        </section>

        <section class="section">
          <div class="section-heading"><div><p class="section-kicker">Опубликовано для вас</p><h2>От команды</h2></div></div>
          <button class="card-button team-review-card" type="button" data-action="open-team-review"><span class="review-icon">↗</span><span><span class="pill">Обзор недели</span><h3>Неделя 18–24 августа</h3><p>Фокус и наблюдения команды · только для чтения</p></span><span class="assignment-chevron">›</span></button>
        </section>
      </div>`;
  }

  function renderMaterials() {
    const categories = ["Все", "Книги", "Статьи", "Рисунки", "Фильмы", "Видео", "Художественное", "Развлекательное", "Образовательное", "Научно-популярное"];
    const typeFilters = { книги: "книга", статьи: "статья", рисунки: "рисунок", фильмы: "фильм", видео: "видео" };
    const query = state.materialQuery.trim().toLowerCase();
    const filtered = materials.filter((material) => {
      const matchQuery = !query || `${material.title} ${material.topic} ${material.type}`.toLowerCase().includes(query);
      const filter = state.materialFilter.toLowerCase();
      const matchFilter = filter === "все" || material.type.toLowerCase() === typeFilters[filter] || material.category === filter;
      return matchQuery && matchFilter;
    });
    return `
      <div class="stack">
        <div class="search-row">
          <input id="materialSearch" class="text-control" type="search" value="${escapeHtml(state.materialQuery)}" placeholder="Найти материал" aria-label="Поиск материалов" />
          <button class="icon-button" type="button" data-action="search-materials" aria-label="Искать">${icons.search}</button>
        </div>
        <div class="chip-row" aria-label="Категории материалов">
          ${categories.map((category) => `<button class="chip ${state.materialFilter === category ? "active" : ""}" type="button" data-action="material-filter" data-filter="${category}">${category}</button>`).join("")}
        </div>
        <div class="material-list">${filtered.length ? filtered.map(renderMaterial).join("") : '<div class="empty-state"><div><strong>Ничего не найдено</strong>Попробуйте другой запрос или категорию.</div></div>'}</div>
      </div>`;
  }

  function renderMaterial(material) {
    const saved = state.savedMaterials.includes(material.id);
    return `
      <button class="card-button material-card" type="button" data-action="open-material" data-material-id="${material.id}">
        <span class="material-cover ${material.color}">${material.emoji}</span>
        <span><span class="pill ${material.color || ""}">${escapeHtml(material.type)}</span><h3 style="margin-top:8px">${escapeHtml(material.title)}</h3><p>${escapeHtml(material.topic)} · ${escapeHtml(material.duration)}</p><span class="material-meta"><span class="badge">${escapeHtml(material.category)}</span>${saved ? '<span class="badge">Сохранено</span>' : ""}</span></span>
      </button>`;
  }

  function renderDischarged() {
    return `
      <div class="discharged-wrap">
        <article class="card discharge-hero">
          <div class="doc-icon">▤</div>
          <span class="pill">Опубликовано 25 августа 2026</span>
          <h2>Выписной документ</h2>
          <p>Идентификатор DEMO-2026-08-25. В прототипе открытие и скачивание документа симулируются.</p>
          <div class="button-row">
            <button class="button button-primary" type="button" data-action="view-discharge">Просмотреть</button>
            <button class="button button-secondary" type="button" data-action="download-discharge">Скачать</button>
          </div>
        </article>
        <button class="card-button compact-card" type="button" data-action="open-profile"><h3>Профиль и настройки</h3><p>Контактные данные и юридические согласия</p><span class="chevron">›</span></button>
        <div class="privacy-note">После выписки рабочие разделы программы недоступны. В демо вернуться к ним можно через переключатель режима.</div>
      </div>`;
  }

  function openSheet(title, body, kicker = "Интерактивный макет") {
    lastFocusedElement = document.activeElement;
    sheetTitle.textContent = title;
    sheetKicker.textContent = kicker;
    sheetBody.innerHTML = body;
    sheet.hidden = false;
    sheetBackdrop.hidden = false;
    document.body.classList.add("sheet-open");
    requestAnimationFrame(() => {
      const focusable = sheet.querySelector("input, textarea, select, button");
      if (focusable) focusable.focus({ preventScroll: true });
    });
  }

  function closeSheet() {
    stopRecording();
    sheet.hidden = true;
    sheetBackdrop.hidden = true;
    document.body.classList.remove("sheet-open");
    pendingConfirm = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
  }

  function openEventForm(event = null) {
    const item = event || { date: selectedCalendarDate(), start: "14:00", end: "14:30", title: "", reminder: "За 15 минут", repeat: "Не повторять", note: "", visibility: "Только мне" };
    openSheet(event ? "Изменить событие" : "Новое личное событие", `
      <form class="form-grid" data-form="event" data-event-id="${event ? event.id : ""}">
        <div class="field"><label for="eventTitle">Название *</label><input id="eventTitle" class="text-control" name="title" required maxlength="80" value="${escapeHtml(item.title)}" placeholder="Например, позвонить семье" /></div>
        <div class="field"><label for="eventDate">Дата *</label><input id="eventDate" class="text-control" type="date" name="date" required value="${escapeHtml(item.date)}" /></div>
        <div class="form-row">
          <div class="field"><label for="eventStart">Начало *</label><input id="eventStart" class="text-control" type="time" name="start" required value="${escapeHtml(item.start)}" /></div>
          <div class="field"><label for="eventEnd">Окончание *</label><input id="eventEnd" class="text-control" type="time" name="end" required value="${escapeHtml(item.end)}" /></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="eventReminder">Напоминание</label><select id="eventReminder" class="select-control" name="reminder">${["Нет", "За 15 минут", "За 1 час"].map((value) => `<option ${item.reminder === value ? "selected" : ""}>${value}</option>`).join("")}</select></div>
          <div class="field"><label for="eventRepeat">Повторение</label><select id="eventRepeat" class="select-control" name="repeat">${["Не повторять", "Каждую неделю"].map((value) => `<option ${item.repeat === value ? "selected" : ""}>${value}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label for="eventNote">Заметка</label><textarea id="eventNote" class="textarea-control" name="note" style="min-height:84px" placeholder="Необязательно">${escapeHtml(item.note)}</textarea></div>
        <div class="field"><label for="eventVisibility">Видимость</label><select id="eventVisibility" class="select-control" name="visibility">${["Только мне", "Команде видна только занятость", "Показать команде подробности"].map((value) => `<option ${item.visibility === value ? "selected" : ""}>${value}</option>`).join("")}</select><small>Это личное событие, оно не меняет официальное расписание.</small></div>
        <div class="button-row"><button class="button button-primary" type="submit">Сохранить</button>${event ? '<button class="button button-danger" type="button" data-action="delete-event" data-event-id="' + event.id + '">Удалить</button>' : '<button class="button button-secondary" type="button" data-action="close-sheet">Отмена</button>'}</div>
      </form>`, "Личный календарь");
  }

  function openOfficialEvent(event) {
    openSheet(event.title, `
      <div class="stack">
        <div class="info-box">Официальное событие программы доступно только для просмотра.</div>
        <article class="card"><div class="meta-row"><span class="badge official">Программа</span><strong>${event.start}–${event.end}</strong></div><h3>${escapeHtml(event.title)}</h3><p class="caption">${escapeHtml(event.place)} · ${escapeHtml(event.owner)}</p></article>
        <button class="button button-secondary button-wide" type="button" data-action="close-sheet">Закрыть</button>
      </div>`, "Расписание программы");
  }

  function openTask(task) {
    const statusText = { not_started: "Не начато", in_progress: "В работе", sent: "Завершено" }[task.status];
    const primaryAction = task.status === "not_started"
      ? `<button class="button button-primary" type="button" data-action="cycle-task" data-task-id="${task.id}">Начать</button>`
      : task.status === "in_progress"
        ? `<button class="button button-primary" type="button" data-action="confirm-task-send" data-task-id="${task.id}">Отправить</button>`
        : "";
    openSheet(task.title, `
      <div class="stack">
        <article class="card"><div class="meta-row"><span class="pill ${task.priority === "Важно" ? "rose" : ""}">${task.priority}</span><span class="badge">${statusText}</span></div><p class="caption" style="margin-top:12px">Назначил: ${escapeHtml(task.assignedBy)}<br>Срок: ${escapeHtml(task.due)}<br>Связано: ${escapeHtml(task.relation)}</p></article>
        <div class="button-row">${primaryAction}<button class="button button-secondary" type="button" data-action="close-sheet">Закрыть</button></div>
      </div>`, "Задача от команды");
  }

  function openAnalytic(kind) {
    const config = {
      planned: ["Что помогает мне оставаться в контакте", "Плановая аналитика этапа", "Опишите ситуации, в которых вам удаётся оставаться в контакте с собой и другими. Что этому помогает?"],
      personal: ["Мои привычные способы избегания", "Индивидуальная аналитика", "Заметьте повторяющиеся способы не встречаться с трудным чувством. Приведите 2–3 конкретных примера."],
      free: ["Свободный самоанализ", "Личная запись", "Эта запись остаётся для вас и не считается выполнением назначенной работы."],
    }[kind];
    openSheet(config[0], `
      <form class="form-grid" data-form="analytic" data-analytic="${kind}">
        <div class="info-box">${escapeHtml(config[2])}</div>
        <div class="field"><label for="analyticText">Ваш текст</label><textarea id="analyticText" class="textarea-control" name="text" placeholder="Можно начать с конкретной ситуации…">${escapeHtml(state.analytics[kind])}</textarea></div>
        <div class="button-row"><button class="button button-secondary" type="submit" value="draft">Сохранить черновик</button>${kind !== "free" ? '<button class="button button-primary" type="submit" value="send">Отправить</button>' : ""}</div>
      </form>`, config[1]);
  }

  function openTopicForm(topic = null) {
    openSheet(topic ? "Изменить тему" : "Новая тема", `
      <form class="form-grid" data-form="topic" data-topic-id="${topic ? topic.id : ""}">
        <div class="field"><label for="topicText">Что важно обсудить? *</label><textarea id="topicText" class="textarea-control" name="text" required placeholder="Напишите своими словами">${escapeHtml(topic?.text || "")}</textarea></div>
        <label class="check-card"><input type="checkbox" name="priority" ${topic?.priority ? "checked" : ""} /><span><strong>Особенно важно обсудить</strong><br><small>Тема будет заметнее в вашем списке. Это не клинический «красный флаг».</small></span></label>
        <label class="check-card"><input type="checkbox" name="shared" ${topic?.shared ? "checked" : ""} /><span><strong>Поделиться с психологом</strong><br><small>В демо отправка только симулируется.</small></span></label>
        <div class="button-row"><button class="button button-primary" type="submit">Сохранить</button><button class="button button-soft" type="button" data-action="voice-topic">🎙 Голосом</button></div>
        ${topic ? `<div class="button-row"><button class="button button-secondary" type="button" data-action="move-topic" data-topic-id="${topic.id}" data-direction="up">↑ Выше</button><button class="button button-secondary" type="button" data-action="move-topic" data-topic-id="${topic.id}" data-direction="down">↓ Ниже</button></div>` : ""}
        ${topic ? '<button class="button button-danger button-wide" type="button" data-action="delete-topic" data-topic-id="' + topic.id + '">Удалить тему</button>' : ""}
      </form>`, "К ближайшей сессии");
  }

  function openSession() {
    openSheet("Сессия с Анной", `
      <div class="stack">
        <article class="card"><div class="meta-row"><span class="pill violet">Сегодня · 11:30</span><span class="badge">50 минут</span></div><h3>Психолог Анна · кабинет 3</h3><p class="caption">В карточке нет заметок специалиста — только время и ваша повестка.</p></article>
        <div class="section-heading"><div><p class="section-kicker">Ваша повестка</p><h3>Темы · ${state.topics.length}</h3></div></div>
        <div class="topic-list">${renderTopics()}</div>
        <button class="button button-primary button-wide" type="button" data-action="add-topic">${icons.plus} Добавить тему</button>
      </div>`, "Ближайшая сессия");
  }

  function openQuickNote(mode = "text", transcript = "") {
    if (mode === "voice" && !transcript) {
      openSheet("Голосовая заметка", `
        <div class="stack">
          <div class="record-panel">
            <button class="record-button" type="button" data-action="start-recording" aria-label="Начать имитацию записи"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg></button>
            <h3>Нажмите, чтобы начать</h3><p>Это локальная имитация — доступ к микрофону не запрашивается.</p>
          </div>
          <button class="button button-secondary button-wide" type="button" data-action="quick-note-text">Напечатать вместо этого</button>
        </div>`, "Быстрая заметка");
      return;
    }
    openSheet(transcript ? "Проверьте расшифровку" : "Быстрая заметка", `
      <form class="form-grid" data-form="note" data-note-type="${transcript ? "voice" : "text"}">
        <div class="field"><label for="noteText">${transcript ? "Текст после записи" : "Что важно не забыть?"}</label><textarea id="noteText" class="textarea-control" name="text" required placeholder="Заметка для себя">${escapeHtml(transcript)}</textarea><small>Заметка остаётся личной, пока вы сами её куда-то не вставите.</small></div>
        <div class="button-row"><button class="button button-primary" type="submit">Сохранить</button>${transcript ? '<button class="button button-secondary" type="button" data-action="quick-note-voice">Записать заново</button>' : '<button class="button button-soft" type="button" data-action="quick-note-voice">🎙 Голосом</button>'}</div>
      </form>`, transcript ? "Локальная имитация голоса" : "Личная история");
  }

  function startRecording() {
    recordingStartedAt = Date.now();
    sheetBody.innerHTML = `
      <div class="record-panel">
        <button class="record-button recording" type="button" data-action="stop-recording" aria-label="Остановить запись"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1"/></svg></button>
        <h3>Запись…</h3><p>Нажмите «Стоп», когда закончите.</p><div id="recordingTimer" class="record-timer">00:00</div>
      </div>`;
    recordingTimer = setInterval(() => {
      const node = document.querySelector("#recordingTimer");
      if (!node) return;
      const seconds = Math.floor((Date.now() - recordingStartedAt) / 1000);
      node.textContent = `00:${String(seconds).padStart(2, "0")}`;
    }, 250);
  }

  function stopRecording() {
    clearInterval(recordingTimer);
    recordingTimer = null;
    recordingStartedAt = null;
  }

  function finishRecording() {
    stopRecording();
    openQuickNote("voice", "После группы заметил, что мне трудно просить о помощи.");
  }

  function openDiary(kind) {
    const labels = {
      journal: ["Дневник", "Свободная запись"],
      day: ["Итог дня", "Сегодня, 25 августа"],
      week: ["Мои итоги недели", "Неделя 24–30 августа"],
      free: ["Самоанализ", "Личная запись"],
    }[kind];
    openSheet(labels[0], `
      <form class="form-grid" data-form="diary" data-diary="${kind}">
        <div class="field"><label for="diaryText">Ваш текст</label><textarea id="diaryText" class="textarea-control" name="text" style="min-height:180px" placeholder="Что сегодня было важным?">${escapeHtml(state.diaries[kind])}</textarea></div>
        ${state.notes.length ? `<fieldset class="field"><legend>Подглядеть в быстрые заметки</legend><div class="check-list">${state.notes.map((note) => `<label class="check-card"><input type="checkbox" name="noteIds" value="${note.id}" /><span>${escapeHtml(note.text)}<br><small>${escapeHtml(note.createdAt)}${note.used ? " · уже использовано" : ""}</small></span></label>`).join("")}</div><button class="button button-soft button-wide" type="button" data-action="insert-notes">Вставить выбранное в текст</button></fieldset>` : ""}
        <div class="button-row"><button class="button button-secondary" type="submit" value="draft">Сохранить черновик</button><button class="button button-primary" type="submit" value="send">${kind === "free" || kind === "journal" ? "Сохранить" : "Отправить"}</button></div>
      </form>`, labels[1]);
  }

  function openTeamReview() {
    openSheet("Обзор недели от команды", `
      <div class="stack">
        <div class="info-box">Это опубликованный обзор команды. Он отличается от формы «Мои итоги недели» и доступен только для чтения.</div>
        <article class="card"><p class="section-kicker">Краткий итог</p><h3>Неделя 18–24 августа</h3><p class="caption">Алексей чаще замечал напряжение до того, как оно переходило в уход от контакта.</p></article>
        <article class="card"><p class="section-kicker">Что получилось</p><p class="caption">Назвать потребность в поддержке на группе и заранее подготовиться к семейному звонку.</p></article>
        <article class="card"><p class="section-kicker">Важные темы</p><p class="caption">Просьба о помощи, тревога перед возвращением домой, устойчивый ритм сна.</p></article>
        <article class="card"><p class="section-kicker">Фокус следующей недели</p><p class="caption">Продолжить замечать момент выбора и обсуждать его на индивидуальной сессии.</p></article>
        <span class="badge">Опубликовано 24 августа · демо</span>
      </div>`, "Только для чтения");
  }

  function openMaterial(id) {
    const material = materials.find((item) => item.id === id);
    const saved = state.savedMaterials.includes(id);
    if (!material) return;
    openSheet(material.title, `
      <div class="stack">
        <div class="material-cover ${material.color}" style="width:100%;height:140px;font-size:42px">${material.emoji}</div>
        <div class="legend"><span class="pill ${material.color || ""}">${escapeHtml(material.type)}</span><span class="badge">${escapeHtml(material.category)}</span><span class="badge">${escapeHtml(material.duration)}</span></div>
        <p class="caption" style="font-size:12px">${escapeHtml(material.description)}</p>
        <div class="button-row"><button class="button button-primary" type="button" data-action="start-material" data-material-id="${id}">${material.type === "Видео" || material.type === "Фильм" ? "Начать просмотр" : "Начать читать"}</button><button class="button button-secondary" type="button" data-action="save-material" data-material-id="${id}">${saved ? "Убрать" : "Сохранить"}</button></div>
        <div class="warning-box">Открытие материала в этом прототипе симулируется. Внешних ссылок и загрузки нет.</div>
      </div>`, "Библиотека · демо");
  }

  function openLenochka(intent = "start") {
    const responses = {
      start: `<p class="assistant-lead">Я могу помочь пройти шаг дня, подготовить личную тему к сессии или начать запись. Выберите, с чего начать.</p><div class="assistant-choice-list"><button type="button" data-action="lenochka-intent" data-lenochka-intent="schedule"><strong>Разобрать мой день</strong><span>Только ваше расписание и шаги программы</span></button><button type="button" data-action="lenochka-intent" data-lenochka-intent="session"><strong>Подготовиться к сессии</strong><span>Помогу сформулировать личную тему</span></button><button type="button" data-action="lenochka-intent" data-lenochka-intent="diary"><strong>Начать дневник чувств</strong><span>Один короткий вопрос для записи</span></button></div>`,
      schedule: `<div class="assistant-message"><span>Леночка</span><p>Сегодня у вас ПДГ в 09:00, сессия в 11:30 и личная запись после неё. Что хотите открыть?</p></div><div class="assistant-choice-list"><button type="button" data-action="lenochka-open-flow" data-flow-step="0"><strong>ПДГ</strong><span>Время и место встречи</span></button><button type="button" data-action="lenochka-open-flow" data-flow-step="1"><strong>Сессия</strong><span>Ваша личная повестка</span></button></div>`,
      session: `<div class="assistant-message"><span>Леночка</span><p>Перед сессией можно выбрать одну тему, с которой хочется начать. Я не вижу заметок специалистов и не даю клинических рекомендаций.</p></div><div class="assistant-topic-picks">${state.topics.slice(0, 2).map((topic) => `<button type="button" data-action="lenochka-pick-topic" data-topic-id="${topic.id}">${escapeHtml(topic.text)}</button>`).join("")}</div>`,
      diary: `<div class="assistant-message"><span>Леночка</span><p>Один вопрос для начала: что вы заметили в себе после сегодняшней встречи?</p></div><button class="button button-primary button-wide" type="button" data-action="lenochka-open-flow" data-flow-step="2">Открыть дневник чувств</button>`,
    };
    openSheet("Леночка", `<div class="assistant-sheet"><div class="assistant-identity"><span class="assistant-avatar">Л</span><div><strong>Помощник по вашему плану</strong><small>Демо · личные данные не отправляются</small></div></div>${responses[intent] || responses.start}<div class="privacy-note">Леночка работает только с тем, что опубликовано для вас: вашими шагами дня, личными темами и материалами. Она не заменяет психолога и не принимает решений о лечении.</div></div>`, "Резидентский помощник");
  }

  function openHelp() {
    const psychDisabled = state.stage === "discharged";
    const latestRequest = state.supportRequests.find((request) => !psychDisabled || request.kind === "tech");
    openSheet("Чем помочь?", `
      <div class="help-grid">
        <button class="card-button help-choice" type="button" data-action="help-tech"><span class="help-icon">⌁</span><h3>Техническая помощь</h3><p>Что-то не открывается или работает непонятно</p></button>
        ${psychDisabled ? "" : '<button class="card-button help-choice" type="button" data-action="help-psych"><span class="help-icon">♡</span><h3>Психологическая поддержка</h3><p>Написать психологу или ведущему</p></button>'}
      </div>
      ${latestRequest ? `<article class="card" style="margin-top:12px"><div class="meta-row"><div><p class="section-kicker">Последнее обращение</p><h3 style="margin:5px 0 0">${latestRequest.kind === "tech" ? "Техническая помощь" : "Психологическая поддержка"}</h3></div><span class="badge">${escapeHtml(latestRequest.status)}</span></div><button class="button button-soft button-wide" style="margin-top:12px" type="button" data-action="cycle-help-status">Показать следующий статус</button></article>` : ""}
      ${psychDisabled ? '<div class="privacy-note" style="margin-top:12px">После выписки здесь остаётся только помощь с доступом к документам и профилем.</div>' : '<div class="warning-box" style="margin-top:12px">Этот раздел не обещает экстренную или круглосуточную помощь. Кризисный маршрут будет определён отдельно.</div>'}`, "Help · два разных маршрута");
  }

  function openHelpForm(kind) {
    const technical = kind === "tech";
    openSheet(technical ? "Техническая помощь" : "Психологическая поддержка", `
      <form class="form-grid" data-form="help" data-help-kind="${kind}">
        ${technical ? "" : '<div class="field"><label for="helpRecipient">Кому</label><select id="helpRecipient" class="select-control" name="recipient"><option>Психолог Анна</option><option>Ведущий постлечебки</option></select></div>'}
        <div class="field"><label for="helpText">Сообщение *</label><textarea id="helpText" class="textarea-control" name="text" required placeholder="Опишите, что произошло или какая поддержка нужна"></textarea></div>
        ${technical ? '<button class="button button-secondary button-wide" type="button" data-action="mock-attachment">＋ Прикрепить скриншот (симуляция)</button>' : '<button class="button button-soft button-wide" type="button" data-action="voice-help">🎙 Надиктовать (симуляция)</button>'}
        <button class="button button-primary button-wide" type="submit">Отправить</button>
        <div class="privacy-note">В демо обращение не покидает браузер. После отправки будет показан только пример статуса.</div>
      </form>`, technical ? "Вопрос о работе приложения" : "Не экстренный канал связи");
  }

  function openProfile() {
    const meta = stageMeta[state.stage];
    openSheet("Профиль", `
      <div class="stack">
        <article class="card"><div class="meta-row"><span class="pill">Демо-профиль</span><span class="badge">Алексей</span></div><h3 style="margin-bottom:5px">${escapeHtml(meta.label)}</h3><p class="caption">В реальном приложении этап приходит с сервера и не переключается клиентом.</p></article>
        <div class="field"><label for="mobileStageSelect">Режим просмотра прототипа</label><select id="mobileStageSelect" class="select-control">${Object.entries(stageMeta).map(([key, item]) => `<option value="${key}" ${state.stage === key ? "selected" : ""}>${escapeHtml(item.short)}</option>`).join("")}</select></div>
        <div class="field"><span class="field-label">Вариант вёрстки</span><div class="device-switch device-switch-five" role="group" aria-label="Выбор варианта вёрстки"><button class="device-mode-button ${state.deviceMode === "phone" ? "active" : ""}" type="button" data-action="device-mode" data-device-mode="phone" aria-pressed="${state.deviceMode === "phone"}">Телефон</button><button class="device-mode-button ${state.deviceMode === "tablet" ? "active" : ""}" type="button" data-action="device-mode" data-device-mode="tablet" aria-pressed="${state.deviceMode === "tablet"}">Планшет</button><button class="device-mode-button ${state.deviceMode === "flow" ? "active" : ""}" type="button" data-action="device-mode" data-device-mode="flow" aria-pressed="${state.deviceMode === "flow"}">Два потока</button><button class="device-mode-button ${state.deviceMode === "claude" ? "active" : ""}" type="button" data-action="device-mode" data-device-mode="claude" aria-pressed="${state.deviceMode === "claude"}">Лента Claude</button><button class="device-mode-button ${state.deviceMode === "hybrid" ? "active" : ""}" type="button" data-action="device-mode" data-device-mode="hybrid" aria-pressed="${state.deviceMode === "hybrid"}">Гибрид</button></div></div>
        <button class="button button-secondary button-wide" type="button" data-action="toggle-demo-console">Показать панель демо</button>
        <button class="button button-secondary button-wide" type="button" data-action="legal-settings">Юридические настройки</button>
      </div>`, "Алексей · вымышленные данные");
  }

  function openConceptMenu() {
    openSheet("Всё остальное", `
      <div class="stack">
        <div class="field"><span class="field-label">Сравнить две концепции</span><div class="device-switch" role="group" aria-label="Сравнение концепций"><button class="device-mode-button ${state.deviceMode === "claude" ? "active" : ""}" type="button" data-action="device-mode" data-device-mode="claude">Лента Claude</button><button class="device-mode-button ${state.deviceMode === "hybrid" ? "active" : ""}" type="button" data-action="device-mode" data-device-mode="hybrid">Гибрид</button></div></div>
        <div class="concept-menu-list">
          <button type="button" data-action="concept-open-main" data-screen="today"><strong>Календарь и неделя</strong><span>Все даты и личные события</span></button>
          <button type="button" data-action="concept-open-main" data-screen="work"><strong>Мой план</strong><span>Задания, аналитики и темы к сессии</span></button>
          <button type="button" data-action="concept-open-main" data-screen="diary"><strong>Архив записей</strong><span>Дневники, заметки и обзоры команды</span></button>
          <button type="button" data-action="concept-open-main" data-screen="materials"><strong>Материалы</strong><span>Книги, видео и схемы</span></button>
        </div>
        <div class="privacy-note">Главный путь остаётся лентой. Эти разделы нужны для поиска и возвращения к прошлому, а не для ежедневного прохождения программы.</div>
      </div>`, "Меню · демонстрация");
  }

  function openFeedTomorrow() {
    const day = programFlowDays[1];
    openSheet("Завтра", `
      <div class="stack">
        <article class="program-stage-sheet current"><span>${day.date}</span><p>Три понятных шага — без смешивания с сегодняшним днём.</p></article>
        <div class="concept-menu-list">${day.items.map((item) => `<button type="button" data-action="program-day-item" data-program-day="${day.id}" data-program-item="${day.items.indexOf(item)}"><strong>${item.time} · ${item.title}</strong><span>${item.meta}</span></button>`).join("")}</div>
      </div>`, "Следующий день · демонстрация");
  }

  function openConfirm(title, message, callback) {
    pendingConfirm = callback;
    openSheet(title, `<div class="stack"><div class="warning-box">${escapeHtml(message)}</div><div class="button-row"><button class="button button-primary" type="button" data-action="confirm-proceed">Продолжить</button><button class="button button-secondary" type="button" data-action="close-sheet">Отмена</button></div></div>`, "Подтверждение");
  }

  function cycleTask(id) {
    const task = state.tasks.find((item) => item.id === id);
    if (!task || task.status === "sent") {
      showToast("Задача уже отправлена");
      return;
    }
    task.status = task.status === "not_started" ? "in_progress" : "sent";
    const message = task.status === "in_progress" ? "Задача переведена в работу" : "Отправка задачи симулирована";
    closeSheet();
    render();
    showToast(message);
  }

  function deleteEvent(id) {
    state.personalEvents = state.personalEvents.filter((event) => event.id !== id);
    closeSheet();
    render();
    showToast("Личное событие удалено");
  }

  function deleteTopic(id) {
    state.topics = state.topics.filter((topic) => topic.id !== id);
    closeSheet();
    render();
    showToast("Тема удалена");
  }

  function handleClick(event) {
    const nav = event.target.closest("[data-nav]");
    if (nav) {
      state.activeScreen = nav.dataset.nav;
      if (nav.dataset.workSection) state.workSection = nav.dataset.workSection;
      render();
      screenRoot.scrollTop = 0;
      return;
    }
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;

    if (action === "close-sheet") closeSheet();
    if (action === "open-help") openHelp();
    if (action === "open-profile") openProfile();
    if (action === "open-lenochka") openLenochka();
    if (action === "lenochka-intent") openLenochka(target.dataset.lenochkaIntent);
    if (action === "lenochka-open-flow") {
      state.deviceMode = "flow";
      state.programFlowStage = programFlowStages.findIndex((stage) => stage.status === "current");
      state.dayFlowStep = Number(target.dataset.flowStep);
      state.flowDetail = Number(target.dataset.flowStep);
      closeSheet();
      render();
    }
    if (action === "lenochka-pick-topic") {
      const topic = state.topics.find((item) => item.id === target.dataset.topicId);
      if (!topic) return;
      state.deviceMode = "flow";
      state.programFlowStage = programFlowStages.findIndex((stage) => stage.status === "current");
      state.dayFlowStep = 1;
      state.flowDetail = 1;
      closeSheet();
      render();
      showToast("Тема оставлена в вашей повестке к сессии");
    }
    if (action === "device-mode") {
      state.deviceMode = target.dataset.deviceMode;
      if (["claude", "hybrid"].includes(state.deviceMode)) state.stage = "main";
      closeSheet();
      render();
      screenRoot.scrollTop = 0;
      const modeLabels = { phone: "телефон", tablet: "планшет", flow: "два потока", claude: "лента Claude", hybrid: "гибрид" };
      showToast(`Вариант: ${modeLabels[state.deviceMode] || "телефон"}`);
    }
    if (action === "concept-stage") openProgramStageInfo("main-2");
    if (action === "concept-menu") openConceptMenu();
    if (action === "concept-open-main") {
      state.deviceMode = "phone";
      state.activeScreen = target.dataset.screen || "today";
      closeSheet(); render(); screenRoot.scrollTop = 0;
    }
    if (action === "feed-jump") document.querySelector(`#${target.dataset.feedTarget}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (action === "feed-mood") { state.feedMood = target.dataset.feedMood; state.feedMoodShared = false; render(); }
    if (action === "feed-share-mood") { state.feedMoodShared = true; render(); showToast("Отправка Анне симулирована"); }
    if (action === "feed-topic-choice") {
      const topic = feedTopics[state.feedTopicIndex];
      if (topic && target.dataset.feedChoice === "select" && !state.feedSelectedTopics.includes(topic.text)) state.feedSelectedTopics.push(topic.text);
      state.feedTopicIndex = Math.min(feedTopics.length, state.feedTopicIndex + 1);
      state.feedTopicsShared = false;
      render();
    }
    if (action === "feed-reset-topics") { state.feedTopicIndex = 0; state.feedSelectedTopics = []; state.feedTopicsShared = false; render(); }
    if (action === "feed-share-topics") { state.feedTopicsShared = true; render(); showToast("Темы отправлены · демонстрация"); }
    if (action === "feed-task") { state.feedTaskChoice = target.dataset.feedTask; render(); }
    if (action === "feed-reset-task") { state.feedTaskChoice = ""; render(); }
    if (action === "feed-voice") { state.feedVoiceRecorded = true; render(); showToast("Голосовая заметка симулирована"); }
    if (action === "feed-voice-reset") { state.feedVoiceRecorded = false; render(); }
    if (action === "feed-day-mood") { state.feedDayMood = target.dataset.feedDayMood; render(); }
    if (action === "feed-tomorrow") openFeedTomorrow();
    if (action === "program-stage-info") openProgramStageInfo(target.dataset.programStage);
    if (action === "program-stage-step") moveProgramStage(target.dataset.programDirection);
    if (action === "program-stage-select") selectProgramStage(Number(target.dataset.programIndex));
    if (action === "program-day-item") openProgramDayItem(target.dataset.programDay, target.dataset.programItem);
    if (action === "flow-step") moveFlow(target.dataset.flowDirection);
    if (action === "flow-open") {
      state.programFlowStage = programFlowStages.findIndex((stage) => stage.status === "current");
      state.dayFlowStep = Number(target.dataset.flowIndex);
      state.flowDetail = Number(target.dataset.flowIndex);
      render();
    }
    if (action === "flow-close") closeFlowDetail();
    if (action === "flow-next-detail") {
      state.flowDetail = null;
      moveFlow("next");
    }
    if (action === "flow-mood") { state.flowMood = target.dataset.mood; render(); }
    if (action === "flow-save-diary") {
      const text = document.querySelector("#flowDiaryText")?.value.trim() || "";
      state.diaries.journal = `${state.flowMood ? `${state.flowMood}. ` : ""}${text}`.trim();
      state.flowDetail = null;
      state.dayFlowStep = Math.min(dayFlowSteps.length - 1, 3);
      render();
      showToast("Запись сохранена только в этом браузере");
    }
    if (action === "flow-save-day") {
      state.diaries.day = document.querySelector("#flowDayText")?.value.trim() || "";
      state.flowDetail = null;
      render();
      showToast("Итог дня сохранён только в этом браузере");
    }
    if (action === "add-event") openEventForm();
    if (action === "open-event") {
      if (target.dataset.eventKind === "personal") openEventForm(state.personalEvents.find((item) => item.id === target.dataset.eventId));
      else openOfficialEvent((officialEvents[state.stage] || []).find((item) => item.id === target.dataset.eventId));
    }
    if (action === "delete-event") openConfirm("Удалить событие?", "Личное событие исчезнет из вашего расписания.", () => deleteEvent(target.dataset.eventId));
    if (action === "cycle-task") cycleTask(target.dataset.taskId);
    if (action === "confirm-task-send") openConfirm("Отправить задание?", "В прототипе отправка только изменит демонстрационный статус.", () => cycleTask(target.dataset.taskId));
    if (action === "open-task") openTask(state.tasks.find((item) => item.id === target.dataset.taskId));
    if (action === "calendar-mode") {
      if (state.calendarMode === "week" && target.dataset.mode === "day") {
        const selected = weekDates()[Math.min(6, Math.max(0, state.weekSelectedDay || 0))].date;
        const demo = new Date(`${DEMO_DATE}T12:00:00`);
        state.dayOffset = Math.round((selected - demo) / 86400000);
      } else if (state.calendarMode === "day" && target.dataset.mode === "week") {
        const current = new Date(`${DEMO_DATE}T12:00:00`);
        current.setDate(current.getDate() + state.dayOffset);
        state.weekSelectedDay = (current.getDay() + 6) % 7;
      }
      state.calendarMode = target.dataset.mode;
      render();
    }
    if (action === "shift-date") { state.dayOffset += Number(target.dataset.shift) * (state.calendarMode === "week" ? 7 : 1); render(); }
    if (action === "go-today") { state.dayOffset = 0; state.weekSelectedDay = 1; render(); }
    if (action === "select-week-day") { state.weekSelectedDay = Number(target.dataset.index); render(); }
    if (action === "work-section") { state.workSection = target.dataset.section; render(); }
    if (action === "open-analytic") openAnalytic(target.dataset.analytic);
    if (action === "open-session") openSession();
    if (action === "add-topic") openTopicForm();
    if (action === "edit-topic") openTopicForm(state.topics.find((item) => item.id === target.dataset.topicId));
    if (action === "delete-topic") openConfirm("Удалить тему?", "Она исчезнет из вашей повестки к сессии.", () => deleteTopic(target.dataset.topicId));
    if (action === "move-topic") {
      const index = state.topics.findIndex((item) => item.id === target.dataset.topicId);
      const next = target.dataset.direction === "up" ? Math.max(0, index - 1) : Math.min(state.topics.length - 1, index + 1);
      [state.topics[index], state.topics[next]] = [state.topics[next], state.topics[index]];
      closeSheet(); render(); showToast("Порядок тем изменён");
    }
    if (action === "voice-topic") {
      const textarea = document.querySelector("#topicText");
      if (textarea) textarea.value = "Хочу обсудить тревогу перед возвращением домой";
      showToast("Голосовой ввод симулирован");
    }
    if (action === "quick-note" || action === "quick-note-text") openQuickNote("text");
    if (action === "quick-note-voice") openQuickNote("voice");
    if (action === "start-recording") startRecording();
    if (action === "stop-recording") finishRecording();
    if (action === "open-diary") openDiary(target.dataset.diary);
    if (action === "insert-notes") {
      const selected = [...document.querySelectorAll('input[name="noteIds"]:checked')];
      const textarea = document.querySelector("#diaryText");
      if (!selected.length || !textarea) { showToast("Сначала выберите заметку"); return; }
      const texts = selected.map((input) => state.notes.find((note) => note.id === input.value)?.text).filter(Boolean);
      textarea.value = `${textarea.value}${textarea.value ? "\n\n" : ""}${texts.map((text) => `• ${text}`).join("\n")}`;
      showToast("Заметки вставлены в текст");
    }
    if (action === "open-team-review") openTeamReview();
    if (action === "material-filter") { state.materialFilter = target.dataset.filter; render(); }
    if (action === "search-materials") { state.materialQuery = document.querySelector("#materialSearch")?.value || ""; render(); }
    if (action === "open-material") openMaterial(target.dataset.materialId);
    if (action === "save-material") {
      const id = target.dataset.materialId;
      state.savedMaterials = state.savedMaterials.includes(id) ? state.savedMaterials.filter((item) => item !== id) : [...state.savedMaterials, id];
      closeSheet(); render(); showToast(state.savedMaterials.includes(id) ? "Материал сохранён" : "Материал убран из сохранённых");
    }
    if (action === "start-material") showToast("Открытие материала симулировано");
    if (action === "help-tech") openHelpForm("tech");
    if (action === "help-psych") openHelpForm("psych");
    if (action === "cycle-help-status") {
      const request = state.supportRequests.find((item) => state.stage !== "discharged" || item.kind === "tech");
      if (request) {
        const statuses = ["Отправлено · демо", "Доставлено · демо", "Просмотрено · демо"];
        request.status = statuses[Math.min(statuses.length - 1, statuses.indexOf(request.status) + 1)];
        saveState(); openHelp(); showToast(`Статус: ${request.status}`);
      }
    }
    if (action === "mock-attachment") { target.textContent = "✓ Скриншот прикреплён (демо)"; showToast("Прикрепление симулировано"); }
    if (action === "voice-help") { const input = document.querySelector("#helpText"); if (input) input.value = "Мне нужна поддержка перед разговором с семьёй."; showToast("Голосовой ввод симулирован"); }
    if (action === "toggle-demo-console") { closeSheet(); demoConsole.classList.toggle("mobile-open"); }
    if (action === "legal-settings") showToast("Юридические настройки — демонстрационный экран");
    if (action === "view-discharge") showToast("Просмотр документа симулирован");
    if (action === "download-discharge") showToast("Скачивание документа симулировано");
    if (action === "confirm-proceed" && pendingConfirm) { const callback = pendingConfirm; pendingConfirm = null; callback(); }
  }

  function handleSubmit(event) {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const type = form.dataset.form;

    if (type === "event") {
      const item = {
        id: form.dataset.eventId || `p${Date.now()}`,
        title: data.get("title").trim(),
        date: data.get("date"),
        start: data.get("start"),
        end: data.get("end"),
        reminder: data.get("reminder"),
        repeat: data.get("repeat"),
        note: data.get("note").trim(),
        visibility: data.get("visibility"),
      };
      if (item.end <= item.start) { showToast("Окончание должно быть позже начала"); return; }
      const index = state.personalEvents.findIndex((eventItem) => eventItem.id === item.id);
      if (index >= 0) state.personalEvents[index] = item;
      else state.personalEvents.push(item);
      closeSheet(); render(); showToast(index >= 0 ? "Событие обновлено" : "Личное событие добавлено");
    }

    if (type === "analytic") {
      const kind = form.dataset.analytic;
      const intent = event.submitter?.value || "draft";
      state.analytics[kind] = data.get("text").trim();
      if (intent === "send" && kind !== "free") {
        openConfirm("Отправить работу?", "После демонстрационной отправки статус изменится. Реальных данных никто не получит.", () => {
          state.analytics[kind + "Status"] = "sent";
          closeSheet(); render(); showToast("Отправка аналитики симулирована");
        });
      } else {
        state.analytics[kind + "Status"] = "draft";
        closeSheet(); render(); showToast("Черновик сохранён в этом браузере");
      }
    }

    if (type === "topic") {
      const item = { id: form.dataset.topicId || `q${Date.now()}`, text: data.get("text").trim(), priority: data.get("priority") === "on", shared: data.get("shared") === "on" };
      const index = state.topics.findIndex((topic) => topic.id === item.id);
      if (index >= 0) state.topics[index] = item; else state.topics.push(item);
      closeSheet(); render(); showToast(item.shared ? "Тема сохранена, отправка психологу симулирована" : "Тема добавлена в вашу повестку");
    }

    if (type === "note") {
      state.notes.unshift({ id: `n${Date.now()}`, createdAt: "Только что", type: form.dataset.noteType, text: data.get("text").trim(), used: false });
      closeSheet(); render(); showToast("Заметка сохранена только в этом браузере");
    }

    if (type === "diary") {
      const kind = form.dataset.diary;
      const intent = event.submitter?.value || "draft";
      state.diaries[kind] = data.get("text").trim();
      const selectedIds = data.getAll("noteIds");
      state.notes.forEach((note) => { if (selectedIds.includes(note.id)) note.used = true; });
      closeSheet(); render();
      showToast(intent === "send" && !["free", "journal"].includes(kind) ? "Отправка дневника симулирована" : "Запись сохранена в этом браузере");
    }

    if (type === "help") {
      const kind = form.dataset.helpKind;
      state.supportRequests.unshift({ kind, text: data.get("text").trim(), status: "Отправлено · демо" });
      closeSheet(); render(); showToast("Обращение отправлено · демонстрация");
    }
  }

  document.addEventListener("click", handleClick);
  document.addEventListener("submit", handleSubmit);
  sheetBackdrop.addEventListener("click", closeSheet);
  quickNoteFab.addEventListener("click", () => openQuickNote("text"));
  stageSelect.addEventListener("change", (event) => {
    state.stage = event.target.value;
    state.activeScreen = "today";
    demoConsole.classList.remove("mobile-open");
    closeSheet(); render(); showToast(`Режим макета: ${stageMeta[state.stage].short}`);
  });
  document.querySelector("#resetDemo").addEventListener("click", () => {
    state = clone(baseState);
    localStorage.removeItem(STORAGE_KEY);
    demoConsole.classList.remove("mobile-open");
    closeSheet(); render(); showToast("Демо возвращено в исходное состояние");
  });
  document.addEventListener("change", (event) => {
    if (event.target.id === "mobileStageSelect") {
      state.stage = event.target.value;
      state.activeScreen = "today";
      stageSelect.value = state.stage;
      closeSheet(); render(); showToast(`Режим макета: ${stageMeta[state.stage].short}`);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !sheet.hidden) closeSheet();
    if (event.key === "Enter" && event.target.id === "materialSearch") {
      event.preventDefault();
      state.materialQuery = event.target.value;
      render();
    }
  });

  let flowTouchStartX = null;
  screenRoot.addEventListener("touchstart", (event) => {
    const startsInsideStageSlider = event.target.closest?.("[data-program-stage-slider]");
    flowTouchStartX = state.deviceMode === "flow" && state.flowDetail === null && startsInsideStageSlider
      ? event.changedTouches[0]?.clientX ?? null
      : null;
  }, { passive: true });
  screenRoot.addEventListener("touchend", (event) => {
    if (state.deviceMode !== "flow" || state.flowDetail !== null || flowTouchStartX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? flowTouchStartX;
    const difference = endX - flowTouchStartX;
    flowTouchStartX = null;
    if (Math.abs(difference) >= 42) moveProgramStage(difference < 0 ? "next" : "prev");
  }, { passive: true });

  render();
})();
