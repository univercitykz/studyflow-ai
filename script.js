/* =========================================================
   StudyFlow AI — ортақ JavaScript (барлық беттерге бір файл)
   Мазмұны:
   1. AI баптаулары және callAI() — API шақыратын жалғыз функция
   2. Көмекші функциялар
   3. Навигация, медиа placeholder, фондық музыка (барлық беттер)
   4. Планер: AI кесте, to-do, Pomodoro
   5. Талдау: кесте, сүзгі, Chart.js графиктері
   6. AI-кеңесші (чат-бот)
   7. Байланыс формасы
   ========================================================= */

/* ---------- 1. AI БАПТАУЛАРЫ ---------- */
// AI_PROVIDER: "gemini" — Google Gemini (тегін кілт: aistudio.google.com → Get API key)
//              "anthropic" — Claude API (ақылы кілт: console.anthropic.com)
// API_KEY бос болса, сайт ДЕМО режимде жұмыс істейді: кесте жергілікті алгоритммен,
// чат-бот дайын жауаптар базасы мен талдау деректері арқылы жауап береді.
const AI_PROVIDER = "gemini";
const API_KEY = "";
const AI_MODELS = { gemini: "gemini-3.8-flash", anthropic: "claude-sonnet-5-5" };

// Байланыс формасы үшін (міндетті емес): мысалы, Formspree мекенжайы.
// Бос болса, хабарлама тек браузерде (localStorage) сақталады.
const CONTACT_ENDPOINT = "";

/**
 * AI-ға сұраныс жіберетін ЖАЛҒЫЗ функция (чат та, планер де осыны қолданады).
 * @param {string} systemPrompt — AI рөлі мен шектеулері
 * @param {Array<{role:"user"|"assistant", content:string}>} messages — диалог тарихы
 * @param {number} maxTokens — жауаптың ең ұзын көлемі
 * @returns {Promise<string>} — AI-дың мәтіндік жауабы
 */
async function callAI(systemPrompt, messages, maxTokens = 1000) {
  if (!API_KEY) {
    const err = new Error(t("err_nokey"));
    err.code = "NO_KEY";
    throw err;
  }

  // Провайдерге сай сұраныс құрамыз
  const model = AI_MODELS[AI_PROVIDER];
  const request = AI_PROVIDER === "gemini"
    ? {
        url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        headers: { "content-type": "application/json", "x-goog-api-key": API_KEY },
        body: {
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: messages.map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
          generationConfig: { maxOutputTokens: Math.max(maxTokens, 2048), temperature: 0.7 }
        }
      }
    : {
        url: "https://api.anthropic.com/v1/messages",
        headers: {
          "content-type": "application/json",
          "x-api-key": API_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true" // браузерден тікелей шақыруға рұқсат
        },
        body: { model, max_tokens: maxTokens, system: systemPrompt, messages }
      };

  let response;
  try {
    response = await fetch(request.url, { method: "POST", headers: request.headers, body: JSON.stringify(request.body) });
  } catch (e) {
    throw new Error(t("err_net"));
  }

  if (!response.ok) {
    // Қате кодтарын түсінікті қазақша хабарламаға айналдырамыз
    const detail = await response.text().catch(() => "");
    if (/API key|api_key|authentication/i.test(detail)) throw new Error(t("err_badkey"));
    const known = [400, 401, 403, 404, 429, 529];
    throw new Error(known.includes(response.status) ? t(`err_${response.status}`)
      : t(response.status >= 500 ? "err_5xx" : "err_unknown", { status: response.status }));
  }

  const data = await response.json();
  const text = AI_PROVIDER === "gemini"
    ? (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("").trim()
    : (data.content || []).filter(b => b.type === "text").map(b => b.text).join("\n").trim();
  if (!text) throw new Error(t("err_empty"));
  return text;
}

/* ---------- 2. КӨМЕКШІ ФУНКЦИЯЛАР ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// HTML инъекциясынан қорғау
function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// localStorage-пен қауіпсіз жұмыс
const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* жеке режимде сақталмауы мүмкін */ }
  }
};

// Санды форматтау: қазақша/орысша ондық бөлшек — үтір, ағылшынша — нүкте
const decSep = () => (LANG === "en" ? "." : ",");
const fmt = (n, digits = 1) => Number(n).toFixed(digits).replace(".", decSep());
const fmtHours = n => String(Math.round(n * 10) / 10).replace(".", decSep());
const pad = n => String(n).padStart(2, "0");
const avg = arr => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
const wait = ms => new Promise(r => setTimeout(r, ms));

// Күндермен жұмыс (күн атаулары ағымдағы тілде — i18n.js)
const dayName = d => t("day_names")[d.getDay()];
const toISODate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISODate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const daysBetween = (a, b) => Math.round((b - a) / 86400000);
const formatShort = d => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`;
// Қалқымалы хабарлама (toast): «Сақталды», «Қосылды» т.б.
function toast(text, ms = 2600) {
  let box = $(".toast-box");
  if (!box) { box = document.createElement("div"); box.className = "toast-box"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite"); document.body.append(box); }
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = text;
  box.append(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, ms);
}

/* ---------- 3. БАРЛЫҚ БЕТТЕРГЕ ОРТАҚ ---------- */

// Күндізгі / түнгі тақырып. Бастапқы мәнді <head>-тегі шағын скрипт қояды (жыпылықтамау үшін):
// сақталған таңдау, ол жоқ болса — құрылғының баптауы (prefers-color-scheme).
const isDark = () => document.documentElement.dataset.theme === "dark";
function initTheme() {
  const btn = $(".theme-toggle");
  if (!btn) return;
  const render = () => {
    const dark = isDark();
    btn.textContent = dark ? "☀️" : "🌙";
    const label = t(dark ? "theme_light" : "theme_dark");
    btn.setAttribute("aria-label", label);
    btn.title = label;
    btn.setAttribute("aria-pressed", String(dark));
  };
  btn.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("sf_theme", next); } catch { /* жеке режим */ }
    render();
    document.dispatchEvent(new Event("themechange")); // графиктер өз түстерін жаңартады
  });
  document.addEventListener("langchange", render);
  render();
}

// Мобильді мәзір
function initNav() {
  const toggle = $(".nav-toggle");
  const nav = $("#main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "nav_close" : "nav_open"));
  });
  document.addEventListener("langchange", () => {
    toggle.setAttribute("aria-label", t(nav.classList.contains("open") ? "nav_close" : "nav_open"));
  });
}

// Сурет/бейне файлы табылмаса — placeholder көрсету
function initMediaFallbacks() {
  $$("img[data-fallback]").forEach(img => {
    const fail = () => img.closest(".media-box")?.classList.add("no-media");
    img.addEventListener("error", fail);
    if (img.complete && img.naturalWidth === 0) fail();
  });
  $$("video[data-fallback]").forEach(video => {
    const fail = () => video.closest(".media-box")?.classList.add("no-media");
    const sources = video.querySelectorAll("source");
    if (sources.length) sources[sources.length - 1].addEventListener("error", fail);
    video.addEventListener("error", fail);
    if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) fail();
  });
}

// Фондық AI-музыка плеері. Күйі localStorage-та сақталады, бірақ автоматты қосылмайды.
function initMusicPlayer() {
  const KEY = "sf_music";
  const saved = store.get(KEY, { volume: 0.4, time: 0, playing: false });
  const audio = new Audio("focus.mp3");
  audio.loop = true;
  audio.preload = "metadata";
  audio.volume = saved.volume;

  const player = document.createElement("div");
  player.className = "music-player";
  player.setAttribute("role", "region");
  player.innerHTML = `
    <button class="mp-btn" type="button">▶</button>
    <div class="mp-info">
      <span class="mp-title"></span>
      <span class="mp-status"></span>
    </div>
    <label class="mp-vol">
      <span aria-hidden="true">🔊</span>
      <input class="mp-volume" type="range" min="0" max="1" step="0.05">
    </label>`;
  document.body.appendChild(player);

  const btn = $(".mp-btn", player);
  const status = $(".mp-status", player);
  const vol = $(".mp-volume", player);
  vol.value = saved.volume;
  let available = true;
  let failed = false; // ойнату сәтсіз болды
  let resumeHint = saved.playing && saved.time > 0; // алдыңғы бетте ойнап тұрған

  const save = () => {
    if (!available) return;
    // resumeHint: музыка бұрын ойнап тұрса, бет ауысқанда да бұл белгі сақталады
    store.set(KEY, { volume: audio.volume, time: audio.currentTime || 0, playing: !audio.paused || resumeHint });
  };
  const render = () => {
    const on = !audio.paused;
    player.classList.toggle("playing", on);
    btn.textContent = on ? "❚❚" : "▶";
    btn.setAttribute("aria-label", t(on ? "mp_stop" : "mp_play"));
    player.setAttribute("aria-label", t("mp_region"));
    $(".mp-title", player).textContent = t("mp_title");
    $(".mp-vol", player).title = t("mp_vol");
    vol.setAttribute("aria-label", t("mp_vol"));
    status.textContent = !available ? t("mp_missing") : failed && !on ? t("mp_fail")
      : on ? t("mp_on") : (resumeHint ? t("mp_resume") : t("mp_off"));
  };
  document.addEventListener("langchange", render);

  // Алдыңғы беттегі орыннан жалғастыру үшін уақытты қалпына келтіру
  audio.addEventListener("loadedmetadata", () => {
    if (saved.time > 0 && saved.time < audio.duration) audio.currentTime = saved.time;
  }, { once: true });

  btn.addEventListener("click", async () => {
    if (!available) return;
    if (audio.paused) {
      try { await audio.play(); resumeHint = false; failed = false; }
      catch { failed = true; }
    } else {
      audio.pause();
    }
    render();
    save();
  });
  audio.addEventListener("play", render);
  audio.addEventListener("pause", render);
  vol.addEventListener("input", () => { audio.volume = Number(vol.value); save(); });

  let lastSave = 0;
  audio.addEventListener("timeupdate", () => {
    if (Date.now() - lastSave > 2000) { lastSave = Date.now(); save(); }
  });
  window.addEventListener("pagehide", save);

  audio.addEventListener("error", () => {
    available = false;
    btn.disabled = true;
    player.classList.add("unavailable");
    render();
  });
  render();
}

/* ---------- 4. ПЛАНЕР ---------- */
const SUBJECT_COLORS = ["#6C5CE7", "#38BDF8", "#F472B6", "#22C55E", "#F59E0B", "#A78BFA", "#14B8A6", "#FB7185"];
let todoAPI = null; // to-do модулі планерге тапсырма қосу үшін осы арқылы ашылады

function initPlanner() {
  const form = $("#plan-form");
  const nameInput = $("#subject");
  const deadlineInput = $("#deadline");
  const diffInput = $("#difficulty");
  const diffOut = $("#difficulty-value");
  const hoursInput = $("#free-hours");
  const list = $("#subject-list");
  const msg = $("#plan-msg");
  const aiBtn = $("#ai-plan-btn");
  const result = $("#plan-result");

  let subjects = store.get("sf_subjects", []);
  const todayISO = () => toISODate(new Date());
  deadlineInput.min = todayISO();
  hoursInput.value = store.get("sf_free_hours", 4);
  diffInput.addEventListener("input", () => { diffOut.textContent = diffInput.value; });

  const showMsg = (text, type = "info") => { msg.textContent = text; msg.className = `form-msg ${type}`; };
  const saveSubjects = () => store.set("sf_subjects", subjects);

  function renderSubjects() {
    if (!subjects.length) {
      list.innerHTML = `<li class="empty">${t("pl_empty")}</li>`;
      return;
    }
    list.innerHTML = subjects.map((s, i) => {
      const expired = s.deadline < todayISO();
      return `
      <li class="subject-item" style="--c:${SUBJECT_COLORS[i % SUBJECT_COLORS.length]}">
        <div>
          <b>${escapeHTML(s.name)}</b>
          <div class="subject-meta">
            ${t("pl_deadline_lbl")}: ${formatShort(parseISODate(s.deadline))}${expired ? t("pl_expired") : ""} ·
            ${t("pl_diff_lbl")}: ${"●".repeat(s.difficulty)}${"○".repeat(5 - s.difficulty)}
          </div>
        </div>
        <button class="btn-del" type="button" data-index="${i}" aria-label="${escapeHTML(t("pl_del_aria", { name: s.name }))}">✕</button>
      </li>`;
    }).join("");
  }

  list.addEventListener("click", e => {
    const del = e.target.closest(".btn-del");
    if (!del) return;
    const [removed] = subjects.splice(Number(del.dataset.index), 1);
    saveSubjects();
    renderSubjects();
    showMsg(t("pl_removed", { name: removed.name }), "info");
  });

  // Формадағы пәнді тексеріп, тізімге қосады. Сәтті болса — true.
  function addSubjectFromForm() {
    const name = nameInput.value.trim();
    if (!name) { showMsg(t("pl_err_name"), "error"); nameInput.focus(); return false; }
    if (!deadlineInput.value) { showMsg(t("pl_err_deadline"), "error"); deadlineInput.focus(); return false; }
    if (deadlineInput.value < todayISO()) { showMsg(t("pl_err_past"), "error"); return false; }
    if (subjects.some(s => s.name.toLowerCase() === name.toLowerCase())) { showMsg(t("pl_err_dup"), "error"); return false; }
    if (subjects.length >= 8) { showMsg(t("pl_err_max"), "error"); return false; }

    subjects.push({ name, deadline: deadlineInput.value, difficulty: Number(diffInput.value) });
    saveSubjects();
    renderSubjects();
    const hoursValue = hoursInput.value; // бос сағат өрісі тазаланбауы керек
    form.reset();
    hoursInput.value = hoursValue;
    diffOut.textContent = diffInput.value;
    showMsg(t("pl_added", { name }), "success");
    nameInput.focus();
    return true;
  }

  form.addEventListener("submit", e => { e.preventDefault(); addSubjectFromForm(); });

  aiBtn.addEventListener("click", async () => {
    // Формада толтырылған пән болса, алдымен соны қосамыз
    if (nameInput.value.trim() && !addSubjectFromForm()) return;

    const hours = Number(hoursInput.value);
    if (!hours || hours < 1 || hours > 16) { showMsg(t("pl_err_hours"), "error"); return; }
    store.set("sf_free_hours", hours);

    const active = subjects.filter(s => s.deadline >= todayISO());
    if (!subjects.length) { showMsg(t("pl_err_none"), "error"); return; }
    if (!active.length) { showMsg(t("pl_err_expired"), "error"); return; }

    aiBtn.disabled = true;
    aiBtn.textContent = t("pl_building_btn");
    showMsg(t("pl_building"), "info");

    let plan, source;
    try {
      plan = await aiPlan(active, hours);
      source = "ai";
      showMsg(t("pl_ready"), "success");
    } catch (err) {
      plan = localPlan(active, hours);
      source = err.code === "NO_KEY" ? "demo" : "fallback";
      if (source === "demo") showMsg(t("pl_demo"), "info");
      else showMsg(t("pl_fallback", { msg: err.message }), "error");
    }

    // lang — кесте қай тілде құрылғаны (AI кестесі үшін белгі көрсетуге)
    store.set("sf_last_plan", { plan, source, subjects: active, lang: LANG });
    renderPlan(plan, source, active);
    aiBtn.disabled = false;
    aiBtn.textContent = t("pl_ai_btn");
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Бүгінгі кесте тапсырмаларын to-do тізіміне көшіру
  $("#plan-to-todo").addEventListener("click", () => {
    const last = store.get("sf_last_plan", null);
    const today = last?.plan.days.find(d => d.date === todayISO());
    if (!today || !today.items.length || !todoAPI) { showMsg(t("pl_no_today"), "info"); return; }
    const added = todoAPI.addMany(today.items.map(it => t("pl_todo_item", { subject: it.subject, task: taskText(it), hours: fmtHours(it.hours) })));
    showMsg(added ? t("pl_todo_added", { n: added }) : t("pl_todo_dup"), added ? "success" : "info");
  });

  // Кестені күнтізбе файлына (.ics) экспорттау: әр сабақ — жеке оқиға, 18:00-ден бастап кезекпен
  $("#plan-ics").addEventListener("click", () => {
    const last = store.get("sf_last_plan", null);
    if (!last) { showMsg(t("pl_need_plan"), "info"); return; }
    const ics = buildICS(last.plan);
    if (!ics.count) { toast(t("ics_empty")); return; }
    const url = URL.createObjectURL(new Blob([ics.text], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "studyflow-keste.ics" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(t("ics_saved", { n: ics.count }));
  });
  // Басып шығару (print стильдері тек кестені қалдырады)
  $("#plan-print").addEventListener("click", () => window.print());

  renderSubjects();
  // Соңғы құрылған кестені қайта көрсету
  const last = store.get("sf_last_plan", null);
  if (last) { renderPlan(last.plan, last.source, last.subjects); result.hidden = false; }

  // Тіл ауысқанда: пәндер тізімі мен кестені жаңа тілде қайта салу
  document.addEventListener("langchange", () => {
    renderSubjects();
    if (!aiBtn.disabled) aiBtn.textContent = t("pl_ai_btn");
    if (msg.textContent) { msg.textContent = ""; msg.className = "form-msg"; } // ескі тілдегі хабарламаны тазалау
    const saved = store.get("sf_last_plan", null);
    if (saved) renderPlan(saved.plan, saved.source, saved.subjects);
  });

  // Сабақ кестесі өзгерсе: жергілікті кестені бос уақытқа сай бірден қайта құрамыз,
  // AI кестесін қайта құруды ұсынамыз (AI-ға қайта сұраныс жібермейміз)
  document.addEventListener("classeschange", () => {
    const saved = store.get("sf_last_plan", null);
    if (!saved) return;
    if (saved.source === "ai") { showMsg(t("cl_ai_rebuild"), "info"); return; }
    const act = subjects.filter(s => s.deadline >= todayISO());
    if (!act.length) return;
    const plan = localPlan(act, Number(hoursInput.value) || store.get("sf_free_hours", 4));
    store.set("sf_last_plan", { ...saved, plan, subjects: act, lang: LANG });
    renderPlan(plan, saved.source, act);
    showMsg(t("cl_plan_updated"), "success");
  });
}

/* ---------- Сабақ (пар) кестесі және бос уақыт ---------- */
// Уақыт «ЧЧ:ММ» ↔ тәулік басынан бергі минут
const toMin = s => { const [h, m] = String(s).split(":").map(Number); return h * 60 + (m || 0); };
const fromMin = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const CLASS_BUFFER = 15; // сабақтан кейін жолға және демалысқа 15 минут
const MIN_SLOT = 30;     // 30 минуттан қысқа бос аралық есепке алынбайды
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0]; // аптаны дүйсенбіден бастаймыз
const getClasses = () => store.get("sf_classes", []);
const getStudyWindow = () => store.get("sf_window", { from: "14:00", to: "22:00" });

// Апта күнінің (0 = жексенбі) бос аралықтары: [оқуға болатын уақыт] минус [сабақтар + 15 мин].
// startMin — бүгін үшін: өткен уақытқа оқу қойылмайды.
function freeSlotsFor(dow, startMin = 0, classes = getClasses(), win = getStudyWindow()) {
  let slots = [[Math.max(toMin(win.from), startMin), toMin(win.to)]];
  classes.filter(c => c.day === dow).forEach(c => {
    const cs = toMin(c.from), ce = toMin(c.to) + CLASS_BUFFER;
    slots = slots.flatMap(([a, b]) => (ce <= a || cs >= b) ? [[a, b]] : [[a, cs], [ce, b]]);
  });
  return slots.filter(([a, b]) => b - a >= MIN_SLOT);
}
// Бос уақыт сағатпен, 0,5-ке дейін төмен дөңгелектеп
const freeHoursIn = slots => Math.floor(slots.reduce((s, [a, b]) => s + b - a, 0) / 30) / 2;
const nowStartMin = () => { const n = new Date(); return Math.ceil((n.getHours() * 60 + n.getMinutes()) / 15) * 15; };

// Күннің оқу сыйымдылығы: «күніне бос сағат» пен нақты бос уақыттың азы
function dayCapacity(date, hours) {
  const isToday = toISODate(date) === toISODate(new Date());
  const slots = freeSlotsFor(date.getDay(), isToday ? nowStartMin() : 0);
  return { slots, cap: Math.min(hours, freeHoursIn(slots)) };
}

// Күннің тапсырмаларын бос аралықтарға орналастыру: әр тапсырмаға нақты уақыт (бірнеше бөлікке бөлінуі мүмкін)
function fitDay(day, hours) {
  const date = parseISODate(day.date);
  const { slots, cap } = dayCapacity(date, hours);
  let left = cap; // AI шектен асырса — артығын қысқартамыз
  day.items = day.items.map(it => { const h = Math.min(it.hours, left); left -= h; return { ...it, hours: h }; }).filter(it => it.hours > 0);
  let si = 0, cur = slots[0]?.[0];
  day.items.forEach(it => {
    let need = Math.round(it.hours * 60);
    it.times = [];
    while (need > 0 && si < slots.length) {
      const end = slots[si][1], take = Math.min(need, end - cur);
      it.times.push([cur, cur + take]);
      cur += take; need -= take;
      if (cur >= end) { si++; cur = slots[si]?.[0]; }
    }
  });
  day.classes = getClasses().filter(c => c.day === date.getDay())
    .map(({ from, to, name }) => ({ from, to, name })).sort((a, b) => toMin(a.from) - toMin(b.from));
  day.cap = cap;
  return day;
}
const fmtTimes = times => (times || []).map(([a, b]) => `${fromMin(a)}–${fromMin(b)}`).join(", ");

// Сабақ кестесі карточкасы: қосу, өшіру, оқу уақытын баптау, апталық шолу
function initClasses() {
  const form = $("#class-form"), daySel = $("#cl-day"), fromIn = $("#cl-from"), toIn = $("#cl-to"), nameIn = $("#cl-name");
  const msg = $("#cl-msg"), week = $("#class-week"), winFrom = $("#study-from"), winTo = $("#study-to");
  if (!form) return;
  let classes = getClasses();
  const win = getStudyWindow();
  winFrom.value = win.from; winTo.value = win.to;
  const show = (text, type) => { msg.textContent = text; msg.className = `form-msg ${type}`; };
  const changed = () => { store.set("sf_classes", classes); render(); document.dispatchEvent(new Event("classeschange")); };

  function fillDays() {
    const v = daySel.value || "1";
    daySel.innerHTML = WEEK_ORDER.map(d => `<option value="${d}">${t("day_names")[d]}</option>`).join("");
    daySel.value = v;
  }

  function render() {
    week.innerHTML = WEEK_ORDER.map(d => {
      const list = classes.filter(c => c.day === d).sort((a, b) => toMin(a.from) - toMin(b.from));
      const free = freeHoursIn(freeSlotsFor(d, 0, classes));
      return `
        <div class="cw-day${list.length ? "" : " cw-empty"}">
          <div class="cw-head"><b>${t("day_short")[d]}</b><span class="cw-free" title="${escapeHTML(t("cl_free_t"))}">${t("cl_free", { h: fmtHours(free) })}</span></div>
          ${list.map(c => `
            <div class="cw-class">
              <span>${c.from}–${c.to}${c.name ? `<br><small>${escapeHTML(c.name)}</small>` : ""}</span>
              <button class="btn-del" type="button" data-id="${c.id}" aria-label="${escapeHTML(t("cl_del"))}">✕</button>
            </div>`).join("") || `<div class="cw-none">—</div>`}
        </div>`;
    }).join("");
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const day = Number(daySel.value), from = fromIn.value, to = toIn.value, name = nameIn.value.trim();
    if (!from || !to || toMin(to) <= toMin(from)) { show(t("cl_err_time"), "error"); return; }
    const overlap = classes.some(c => c.day === day && toMin(from) < toMin(c.to) && toMin(to) > toMin(c.from));
    if (overlap) { show(t("cl_err_overlap"), "error"); return; }
    if (classes.length >= 40) { show(t("cl_err_max"), "error"); return; }
    classes.push({ id: Date.now().toString(36), day, from, to, name });
    // Келесі сабақты ыңғайлы енгізу үшін: уақытты 10 минуттық үзілістен кейінге жылжытамыз
    const dur = toMin(to) - toMin(from), next = toMin(to) + 10;
    if (next + dur < 24 * 60) { fromIn.value = fromMin(next); toIn.value = fromMin(next + dur); }
    nameIn.value = "";
    show(t("cl_added", { d: t("day_names")[day], from, to }), "success");
    changed();
  });

  week.addEventListener("click", e => {
    const del = e.target.closest(".btn-del");
    if (!del) return;
    classes = classes.filter(c => c.id !== del.dataset.id);
    show("", "info");
    changed();
  });

  const saveWindow = () => {
    if (!winFrom.value || !winTo.value || toMin(winTo.value) - toMin(winFrom.value) < 60) { show(t("cl_err_window"), "error"); return; }
    store.set("sf_window", { from: winFrom.value, to: winTo.value });
    show("", "info");
    changed();
  };
  winFrom.addEventListener("change", saveWindow);
  winTo.addEventListener("change", saveWindow);

  document.addEventListener("langchange", () => { fillDays(); render(); msg.textContent = ""; });
  fillDays();
  render();
}

// Кестедегі тапсырма мәтіні: жергілікті алгоритм кодпен сақтайды (taskKey), AI — дайын мәтінмен
const taskText = it => (it.taskKey ? t(it.taskKey) : it.task);

// iCalendar (RFC 5545) форматындағы файл құру
function buildICS(plan) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const esc = t => String(t).replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");
  const dt = (d, mins) => `${toISODate(d).replace(/-/g, "")}T${pad(Math.floor(mins / 60))}${pad(mins % 60)}00`;
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//StudyFlow AI//KK", "CALSCALE:GREGORIAN"];
  let count = 0;
  plan.days.forEach(day => {
    let start = 18 * 60; // ескі кестелер үшін (уақыты жоқ): кешкі 18:00-ден кезекпен
    day.items.forEach((it, i) => {
      const dur = Math.round(it.hours * 60);
      // Жаңа кестелерде әр тапсырманың нақты уақыты бар (сабақтардан тыс бос аралықтар)
      const parts = it.times?.length ? it.times : [[start, Math.min(start + dur, 23 * 60 + 59)]];
      parts.forEach(([a, b], j) => {
        lines.push("BEGIN:VEVENT", `UID:${day.date}-${i}-${j}-${count}@studyflow.ai`, `DTSTAMP:${stamp}`,
          `DTSTART:${dt(parseISODate(day.date), a)}`, `DTEND:${dt(parseISODate(day.date), b)}`,
          `SUMMARY:${esc("📚 " + it.subject)}`, `DESCRIPTION:${esc(taskText(it) + " · StudyFlow AI, Pomodoro 25/5")}`,
          "BEGIN:VALARM", "TRIGGER:-PT10M", "ACTION:DISPLAY", `DESCRIPTION:${esc(it.subject)}`, "END:VALARM", "END:VEVENT");
        count++;
      });
      start += dur + 15; // сабақтар арасында 15 минут үзіліс
    });
  });
  lines.push("END:VCALENDAR");
  return { text: lines.join("\r\n"), count };
}

// AI-агент: пәндер бойынша апталық кесте сұрату (JSON түрінде)
async function aiPlan(subjects, hours) {
  const today = new Date();
  // Әр күнге сабақ кестесін ескерген нақты шек беріледі
  const days = [...Array(7)].map((_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    return t("aiplan_day", { date: toISODate(d), name: dayName(d), cap: dayCapacity(d, hours).cap });
  });
  // Промпт ағымдағы тілде: AI кестені сол тілде қайтарады
  const system = t("aiplan_system");
  const prompt = t("aiplan_prompt", { today: toISODate(today), hours, subjects: JSON.stringify(subjects), days: days.join(", ") });

  const text = await callAI(system, [{ role: "user", content: prompt }], 2500);
  const start = text.indexOf("{"), end = text.lastIndexOf("}");
  let plan;
  try { plan = JSON.parse(text.slice(start, end + 1)); }
  catch { throw new Error(t("aiplan_err_json")); }
  if (!Array.isArray(plan.days) || !Array.isArray(plan.priorities)) throw new Error(t("aiplan_err_struct"));

  // Деректерді тазалау: күн форматы мен сағат сандарын тексеру
  plan.days = plan.days
    .filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d.date))
    .map(d => ({ date: d.date, items: (d.items || []).map(it => ({ subject: String(it.subject), hours: Math.round((Number(it.hours) || 0) * 2) / 2, task: String(it.task || "") })).filter(it => it.hours > 0) }))
    .map(d => fitDay(d, hours)); // сабақтарға соқтығыспайтындай нақты уақыт қоямыз
  plan.tips = Array.isArray(plan.tips) ? plan.tips.map(String) : [];
  plan.priorities = plan.priorities.map(p => ({ subject: String(p.subject), level: levelCode(p.level), reason: String(p.reason || "") }));
  if (!plan.days.length) throw new Error(t("aiplan_err_empty"));
  return plan;
}

// Жергілікті алгоритм (API кілті жоқ немесе AI қате берсе)
// Басымдық балы = қиындық × 1,5 + шұғылдық (дедлайнға аз күн қалса — жоғары)
function localPlan(subjects, hours) {
  const today = parseISODate(toISODate(new Date()));
  const scored = subjects.map(s => {
    const daysLeft = daysBetween(today, parseISODate(s.deadline));
    const urgency = Math.max(1, 10 - daysLeft);
    return { ...s, daysLeft, score: s.difficulty * 1.5 + urgency };
  }).sort((a, b) => b.score - a.score);

  const level = sc => sc >= 12 ? "high" : sc >= 8 ? "mid" : "low";
  const priorities = scored.map(s => {
    const reasonKey = s.daysLeft === 0 ? "reason_today" : "reason_days";
    const reasonParams = { n: s.daysLeft, d: s.difficulty };
    return { subject: s.name, level: level(s.score), reasonKey, reasonParams, reason: t(reasonKey, reasonParams) };
  });

  // Тапсырма кодпен сақталады — тіл ауысқанда мәтіні де ауысады
  const taskFor = (s, left) =>
    left === 0 ? "task_final" :
    left <= 2 ? "task_review" :
    s.difficulty >= 4 ? "task_deep" : "task_notes";

  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const active = scored.filter(s => s.daysLeft >= i);
    const items = [];
    // Күннің сыйымдылығы сабақ кестесіне байланысты (бос уақыттан аспайды)
    const units = Math.round(dayCapacity(d, hours).cap * 2);
    if (active.length && units > 0) {
      // Уақытты 0,5 сағаттық бірліктерге бөліп, балға пропорционал үлестіреміз
      const total = active.reduce((a, s) => a + s.score, 0);
      const alloc = active.map(s => Math.floor(units * s.score / total));
      let rest = units - alloc.reduce((a, b) => a + b, 0);
      for (let k = 0; rest > 0; k = (k + 1) % active.length) { alloc[k]++; rest--; }
      active.forEach((s, k) => {
        if (alloc[k] > 0) { const key = taskFor(s, s.daysLeft - i); items.push({ subject: s.name, hours: alloc[k] / 2, taskKey: key, task: t(key) }); }
      });
    }
    days.push(fitDay({ date: toISODate(d), items, hadWork: active.length > 0 }, hours));
  }

  const tipKeys = [
    { key: "tip_top", params: { name: scored[0].name } },
    { key: "tip_pomo", params: {} },
    { key: "tip_hours", params: { h: hours } }
  ];
  const tips = tipKeys.map(k => t(k.key, k.key === "tip_hours" ? { h: fmtHours(hours) } : k.params));
  return { priorities, days, tips, tipKeys };
}

// Басымдық деңгейін кодқа келтіру (AI жауабы мен ескі сақталған кестелер үшін)
function levelCode(level) {
  const v = String(level || "").trim().toLowerCase();
  if (["high", "жоғары", "высокий", "высокая"].includes(v)) return "high";
  if (["low", "төмен", "низкий", "низкая"].includes(v)) return "low";
  return "mid";
}

// Кестені экранға шығару
function renderPlan(plan, source, subjects) {
  const colorOf = name => {
    const i = subjects.findIndex(s => s.name === name);
    return SUBJECT_COLORS[Math.max(0, i) % SUBJECT_COLORS.length];
  };
  const labels = { ai: "src_ai", demo: "src_demo", fallback: "src_fallback" };
  const levelClass = { high: "tag-high", mid: "tag-mid", low: "tag-low" };
  const todayISO = toISODate(new Date());

  // Жергілікті кесте мәтіндері кілтпен сақталған — кез келген тілде аударылады.
  // AI кестесі өзі құрылған тілде қалады (оны белгімен көрсетеміз).
  const last = store.get("sf_last_plan", null);
  const langNote = source === "ai" && last?.lang && last.lang !== LANG ? t("src_lang_note") : "";
  const reasonText = p => (p.reasonKey ? t(p.reasonKey, p.reasonParams) : p.reason || "");
  const tips = plan.tipKeys
    ? plan.tipKeys.map(k => t(k.key, k.key === "tip_hours" ? { h: fmtHours(k.params.h) } : k.params))
    : plan.tips;

  $("#plan-source").textContent = t(labels[source] || labels.demo) + langNote;
  $("#priority-list").innerHTML = plan.priorities.map(p => {
    const code = levelCode(p.level);
    return `
    <li>
      <span class="dot" style="background:${colorOf(p.subject)}"></span>
      <div>
        <b>${escapeHTML(p.subject)}</b> <span class="tag ${levelClass[code]}">${escapeHTML(t(`lvl_${code}`))}</span>
        <p>${escapeHTML(reasonText(p))}</p>
      </div>
    </li>`;
  }).join("");
  $("#plan-tips").innerHTML = tips.map(tip => `<li>${escapeHTML(tip)}</li>`).join("");

  $("#week-grid").innerHTML = plan.days.map(day => {
    const d = parseISODate(day.date);
    const total = day.items.reduce((a, it) => a + it.hours, 0);
    // Оқу мен сабақтарды уақыт бойынша бір тізімге біріктіреміз
    const entries = [
      ...day.items.map(it => ({ at: it.times?.[0]?.[0] ?? 9999, html: `
          <div class="slot" style="border-left-color:${colorOf(it.subject)}">
            ${it.times?.length ? `<span class="slot-time">🕒 ${fmtTimes(it.times)}</span>` : ""}
            <b>${escapeHTML(it.subject)} — ${fmtHours(it.hours)} ${t("hours_unit")}</b>
            <span>${escapeHTML(taskText(it))}</span>
          </div>` })),
      ...(day.classes || []).map(c => ({ at: toMin(c.from), html: `
          <div class="slot class-slot"><span class="slot-time">🎓 ${c.from}–${c.to}</span>${c.name ? `<span>${escapeHTML(c.name)}</span>` : `<span>${t("cl_class")}</span>`}</div>` }))
    ].sort((a, b) => a.at - b.at);
    const busy = !day.items.length && day.hadWork && day.cap === 0;
    const slots = (day.items.length ? "" : `<div class="slot rest">${t(busy ? "day_busy" : "day_rest")}</div>`) + entries.map(e => e.html).join("");
    return `
      <div class="day-card${day.date === todayISO ? " today" : ""}">
        <h4>${dayName(d)}${day.date === todayISO ? t("day_today") : ""}</h4>
        <div class="day-date">${formatShort(d)} · ${fmtHours(total)} ${t("hours_unit")}</div>
        ${slots}
      </div>`;
  }).join("");
}

// To-do тізімі: қосу, өшіру, орындалды деп белгілеу (localStorage-та сақталады)
function initTodo() {
  const form = $("#todo-form");
  const input = $("#todo-input");
  const list = $("#todo-list");
  const counter = $("#todo-counter");
  const msg = $("#todo-msg");
  let todos = store.get("sf_todos", []);

  // Тізім өзгергенде Pomodoro-дағы «тапсырма таңдау» тізімі де жаңарады
  const save = () => { store.set("sf_todos", todos); document.dispatchEvent(new Event("todoschange")); };
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  function render() {
    list.innerHTML = todos.length
      ? todos.map(item => `
        <li class="todo-item${item.done ? " done" : ""}" data-id="${item.id}">
          <input type="checkbox" ${item.done ? "checked" : ""} aria-label="${t("todo_done_aria")}">
          <span class="todo-text">${escapeHTML(item.text)}</span>
          ${item.pomos ? `<span class="todo-pomos" title="${escapeHTML(t("todo_pomos_t"))}">🍅 ${item.pomos}</span>` : ""}
          <button class="btn-del" type="button" aria-label="${t("todo_del_aria")}">✕</button>
        </li>`).join("")
      : `<li class="empty">${t("todo_empty")}</li>`;
    counter.textContent = t("todo_counter", { d: todos.filter(x => x.done).length, n: todos.length });
  }
  document.addEventListener("langchange", () => { render(); msg.textContent = ""; });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) { msg.textContent = t("todo_err"); input.focus(); return; }
    msg.textContent = "";
    todos.unshift({ id: newId(), text, done: false });
    save(); render();
    input.value = "";
    input.focus();
  });

  list.addEventListener("change", e => {
    if (e.target.type !== "checkbox") return;
    const item = todos.find(x => x.id === e.target.closest(".todo-item").dataset.id);
    item.done = e.target.checked;
    save(); render();
  });

  list.addEventListener("click", e => {
    if (!e.target.closest(".btn-del")) return;
    const id = e.target.closest(".todo-item").dataset.id;
    todos = todos.filter(x => x.id !== id);
    save(); render();
  });

  // Планер мен Pomodoro to-do тізімімен осы API арқылы жұмыс істейді
  todoAPI = {
    addMany(texts) {
      const fresh = texts.filter(tx => !todos.some(x => x.text === tx));
      todos = [...fresh.map(text => ({ id: newId(), text, done: false })), ...todos];
      save(); render();
      return fresh.length;
    },
    open: () => todos.filter(x => !x.done),
    get: id => todos.find(x => x.id === id),
    addPomo(id) { // аяқталған Pomodoro осы тапсырмаға жазылады
      const item = todos.find(x => x.id === id);
      if (!item) return;
      item.pomos = (item.pomos || 0) + 1;
      save(); render();
    }
  };
  render();
}

// Pomodoro таймері: 25 мин фокус / 5 мин үзіліс + толық экранды «Фокус режимі»
function initPomodoro() {
  const WORK = 25 * 60, BREAK = 5 * 60;
  const box = $("#pomodoro");
  const timeEl = $("#timer-time");
  const modeEl = $("#timer-mode");
  const ring = $("#ring-fg");
  const startBtn = $("#pomo-start");
  const pauseBtn = $("#pomo-pause");
  const resetBtn = $("#pomo-reset");
  const countEl = $("#pomo-count");
  const taskSel = $("#pomo-task");
  let baseTitle = document.title;
  const CIRC = 2 * Math.PI * 96; // шеңбер ұзындығы (r = 96)
  ring.style.strokeDasharray = CIRC;

  let mode = "work", remaining = WORK, timer = null, endAt = 0, audioCtx = null;
  const todayKey = toISODate(new Date());
  const savedCount = store.get("sf_pomo", { date: todayKey, count: 0 });
  let sessions = savedCount.date === todayKey ? savedCount.count : 0;
  let taskId = store.get("sf_pomo_task", "");

  const total = () => (mode === "work" ? WORK : BREAK);

  // --- Фокус режимі элементтері ---
  const fm = $("#focus-mode");
  const fmTime = $("#fm-time"), fmMode = $("#fm-mode"), fmBar = $("#fm-bar"), fmTask = $("#fm-task");
  const fmTip = $("#fm-tip"), fmToggle = $("#fm-toggle"), fmCount = $("#fm-count");
  let tipIndex = Math.floor(Math.random() * 100);

  // Тапсырма таңдау тізімі (орындалмаған to-do тапсырмалары)
  function fillTasks() {
    const open = todoAPI ? todoAPI.open() : [];
    if (taskId && !open.some(x => x.id === taskId)) taskId = "";
    taskSel.innerHTML = `<option value="">${escapeHTML(t("pomo_task_none"))}</option>` +
      open.map(x => `<option value="${x.id}">${escapeHTML(x.text.length > 60 ? x.text.slice(0, 57) + "…" : x.text)}${x.pomos ? ` · 🍅${x.pomos}` : ""}</option>`).join("");
    taskSel.value = taskId;
  }
  taskSel.addEventListener("change", () => { taskId = taskSel.value; store.set("sf_pomo_task", taskId); render(); });
  document.addEventListener("todoschange", () => { fillTasks(); render(); });

  function render() {
    const time = `${pad(Math.floor(remaining / 60))}:${pad(remaining % 60)}`;
    const modeText = t(mode === "work" ? "pomo_focus" : "pomo_break");
    timeEl.textContent = time;
    modeEl.textContent = modeText;
    ring.style.strokeDashoffset = CIRC * (1 - remaining / total());
    box.classList.toggle("break", mode === "break");
    startBtn.disabled = Boolean(timer);
    pauseBtn.disabled = !timer;
    startBtn.textContent = t(remaining < total() && !timer ? "pomo_resume" : "pomo_start");
    countEl.textContent = sessions;
    document.title = timer ? `${time} · ${t(mode === "work" ? "pomo_focus_short" : "pomo_break")} — StudyFlow AI` : baseTitle;

    // Фокус режимі
    if (fm && !fm.hidden) {
      fmTime.textContent = time;
      fmMode.textContent = modeText;
      fm.classList.toggle("break", mode === "break");
      fmBar.style.width = `${(1 - remaining / total()) * 100}%`;
      const task = taskId && todoAPI?.get(taskId);
      fmTask.textContent = task ? `📌 ${task.text}` : "";
      fmTip.hidden = mode !== "break";
      if (mode === "break") { const tips = t("break_tips"); fmTip.textContent = tips[tipIndex % tips.length]; }
      fmToggle.textContent = timer ? t("pomo_pause") : t(remaining < total() ? "pomo_resume" : "pomo_start");
      fmCount.textContent = t("fm_count", { n: sessions });
    }
  }
  // Тіл ауысқанда i18n.js беттің атауын жаңартып қойды — соны негізгі атау ретінде аламыз
  document.addEventListener("langchange", () => { baseTitle = document.title; fillTasks(); render(); });

  // Кезең аяқталғанда қысқа дыбыс сигналы
  function beep() {
    if (!audioCtx) return;
    [0, 0.25, 0.5].forEach(offset => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + offset + 0.2);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + offset);
      osc.stop(audioCtx.currentTime + offset + 0.2);
    });
  }

  function tick() {
    remaining = Math.max(0, Math.round((endAt - Date.now()) / 1000));
    if (remaining === 0) finish();
    render();
  }

  function start() {
    if (timer) return;
    try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); } catch { /* дыбыссыз жұмыс істейді */ }
    endAt = Date.now() + remaining * 1000; // нақты уақытпен санау (фондық қойындыда да дәл)
    timer = setInterval(tick, 250);
    render();
  }

  function pause() {
    clearInterval(timer);
    timer = null;
    render();
  }

  function reset() {
    pause();
    mode = "work";
    remaining = WORK;
    render();
  }

  function finish() {
    clearInterval(timer);
    timer = null;
    beep();
    if (mode === "work") {
      // Фокус аяқталды → үзіліс автоматты басталады
      sessions++;
      store.set("sf_pomo", { date: todayKey, count: sessions });
      // Күн сайынғы Pomodoro тарихы («Менің талдауым» күнделігі оқу уақытын осыдан алады)
      const hist = store.get("sf_pomo_hist", {});
      hist[todayKey] = sessions; store.set("sf_pomo_hist", hist);
      if (taskId) todoAPI?.addPomo(taskId); // таңдалған тапсырмаға 🍅 қосылады
      toast(t("pomo_done_toast"));
      tipIndex++;
      mode = "break";
      remaining = BREAK;
      start();
    } else {
      // Үзіліс аяқталды → келесі фокус циклін пайдаланушы өзі бастайды
      mode = "work";
      remaining = WORK;
    }
  }

  startBtn.addEventListener("click", start);
  pauseBtn.addEventListener("click", pause);
  resetBtn.addEventListener("click", reset);

  // --- Фокус режимін ашу/жабу ---
  const sound = focusSound();
  // Фокус режимі браузердің толық экранына шықпайды — таймер сайттың бүкіл бетін жабады (терезе ішінде)
  // Смартфонда «Артқа» батырмасы/қимылы фокус режимін жабуы үшін тарихқа бір жазба қосамыз
  let pushedState = false;
  function openFocus() {
    fm.hidden = false;
    document.body.classList.add("focus-open");
    render();
    fmToggle.focus();
    sound.resume();
    history.pushState({ focus: true }, "");
    pushedState = true;
  }
  function closeFocus(fromBack = false) {
    if (fm.hidden) return;
    fm.hidden = true;
    document.body.classList.remove("focus-open");
    sound.stop();
    // ✕ немесе Esc басылса — қосқан тарих жазбамызды алып тастаймыз (бет ауыспайды)
    if (pushedState && !fromBack) history.back();
    pushedState = false;
    $("#focus-open").focus();
  }
  window.addEventListener("popstate", () => { if (!fm.hidden) { pushedState = false; closeFocus(true); } });
  $("#focus-open").addEventListener("click", openFocus);
  $("#fm-close").addEventListener("click", () => closeFocus());
  fmToggle.addEventListener("click", () => (timer ? pause() : start()));
  $("#fm-reset").addEventListener("click", reset);
  document.addEventListener("keydown", e => {
    if (fm.hidden || e.target.closest("input, select, textarea")) return;
    if (e.key === "Escape") closeFocus();
    if (e.code === "Space" && !e.target.closest("button")) { e.preventDefault(); timer ? pause() : start(); }
  });

  fillTasks();
  render();
}

// Фокус режиміндегі фондық дыбыстар. Барлығы браузердің өзінде (Web Audio API) нақты уақытта
// синтезделеді — дыбыс файлдары қажет емес және дыбыс ешқашан бірдей қайталанбайды:
// негізгі «фон» (шу + сүзгілер + баяу тербелістер) үстіне кездейсоқ оқиғалар қосылады
// (тамшылар, күн күркірі, құстар, оттың шытырлауы).
function focusSound() {
  const btns = $$("#fm-sound button"), vol = $("#fm-vol");
  const saved = store.get("sf_focus_sound", { kind: "off", volume: 0.5 });
  let kind = $(`#fm-sound [data-sound="${saved.kind}"]`) ? saved.kind : "off";
  let ctx = null, master = null, current = null, schedTimer = null;
  const buffers = {};
  vol.value = saved.volume;

  const rnd = (a, b) => a + Math.random() * (b - a);

  // 10 секундтық шу буферлері; соңы басымен біртіндеп қосылады (crossfade) — қайталанған жерде «шырт» естілмейді
  function noise(type) {
    if (buffers[type]) return buffers[type];
    const sr = ctx.sampleRate, L = sr * 10, F = Math.floor(sr * 0.5);
    const raw = new Float32Array(L + F);
    let last = 0, b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < raw.length; i++) {
      const w = Math.random() * 2 - 1;
      if (type === "white") raw[i] = w;
      else if (type === "brown") { last = (last + 0.02 * w) / 1.02; raw[i] = last; }
      else { // қызғылт шу (Paul Kellet әдісі)
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
        raw[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362; b6 = w * 0.115926;
      }
    }
    const buf = ctx.createBuffer(1, L, sr), d = buf.getChannelData(0);
    let peak = 0;
    for (let i = 0; i < L; i++) {
      d[i] = i < F ? raw[i] * (i / F) + raw[L + i] * (1 - i / F) : raw[i];
      peak = Math.max(peak, Math.abs(d[i]));
    }
    for (let i = 0; i < L; i++) d[i] = (d[i] / peak) * 0.9; // деңгейін теңестіру
    return (buffers[type] = buf);
  }

  // --- Құрылыс блоктары ---
  const nodes = []; // ағымдағы дыбыстың тоқтатылатын көздері
  function loop(type, ...chain) { // шексіз шу → сүзгілер тізбегі
    // Сол және оң арнаға буфердің әр түрлі жерінен оқылады — дыбыс «бастың ортасында» емес, кеңістікте естіледі
    const merger = ctx.createChannelMerger(2);
    [0, 1].forEach(ch => {
      const s = ctx.createBufferSource();
      s.buffer = noise(type); s.loop = true;
      s.start(ctx.currentTime, ch ? rnd(5, 9) : rnd(0, 4));
      s.connect(merger, 0, ch);
      nodes.push(s);
    });
    return chain.reduce((n, next) => n.connect(next), merger);
  }
  function filter(type, freq, q = 0.7) { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f; }
  function gain(v) { const g = ctx.createGain(); g.gain.value = v; return g; }
  function lfo(freq, depth, param) { // баяу тербеліс (толқын, жел екпіні)
    const o = ctx.createOscillator(), g = gain(depth);
    o.frequency.value = freq; o.connect(g).connect(param); o.start();
    nodes.push(o);
  }
  const pan = () => (ctx.createStereoPanner ? ctx.createStereoPanner() : gain(1)); // оң/сол жақ
  // Қысқа шу «соққысы»: тамшы, шытырлау, күн күркірі
  function burst(out, t, { type = "white", dur, freq, q = 1, ftype = "bandpass", peak, attack = 0.002, p = 0 }) {
    const s = ctx.createBufferSource(); s.buffer = noise(type);
    const f = filter(ftype, freq, q), g = gain(0), pn = pan();
    if (pn.pan) pn.pan.value = p;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + dur);
    s.connect(f).connect(g).connect(pn).connect(out);
    s.start(t, rnd(0, 9)); s.stop(t + attack + dur + 0.05);
  }
  // Құстың үні: жиілігі сырғитын қысқа тондар сериясы
  function bird(out, t) {
    const notes = Math.floor(rnd(2, 7)), base = rnd(2200, 4200), p = rnd(-0.8, 0.8), loud = rnd(0.03, 0.09);
    const shape = Math.random();
    for (let i = 0; i < notes; i++) {
      const o = ctx.createOscillator(), g = gain(0), pn = pan(), d = rnd(0.05, 0.14);
      if (pn.pan) pn.pan.value = p;
      const f0 = base * rnd(0.9, 1.15), f1 = shape < 0.5 ? f0 * rnd(1.2, 1.6) : f0 * rnd(0.6, 0.85);
      o.type = "sine";
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(pn).connect(out);
      o.start(t); o.stop(t + d + 0.02);
      t += d + rnd(0.03, 0.1);
    }
  }

  // --- Дыбыстар: әрқайсысы фонды құрып, кездейсоқ оқиғалар функциясын (events) қайтарады ---
  const rainLayer = (out, heavy) => {
    loop("pink", filter("highpass", 400), filter("lowpass", heavy ? 9000 : 7000), gain(heavy ? 0.55 : 0.4), out);
    const body = gain(heavy ? 0.35 : 0.2); loop("brown", filter("lowpass", 350), body, out);
    lfo(0.11, 0.06, body.gain);
    let next = 0;
    return now => { // тамшылар: секундына ~25–60
      next = Math.max(next, now);
      while (next < now + 0.3) {
        burst(out, next, { dur: rnd(0.006, 0.025), freq: rnd(2500, 7500), q: rnd(1.5, 5), peak: rnd(0.04, heavy ? 0.3 : 0.2), p: rnd(-0.9, 0.9) });
        next += rnd(0.015, heavy ? 0.04 : 0.07);
      }
    };
  };
  const SOUNDS = {
    rain: out => rainLayer(out, false),
    storm: out => {
      const drops = rainLayer(out, true);
      let thunder = ctx.currentTime + rnd(4, 10);
      return now => {
        drops(now);
        if (thunder < now + 0.3) { // күн күркірі: 12–35 секунд сайын, алыстан гүрілдейді
          burst(out, thunder, { type: "brown", ftype: "lowpass", freq: rnd(90, 170), q: 0.5, dur: rnd(4, 8), attack: rnd(0.3, 1.2), peak: rnd(0.9, 1.6), p: rnd(-0.5, 0.5) });
          thunder += rnd(12, 35);
        }
      };
    },
    ocean: out => { // толқындар: дыбыс күші мен «жарықтығы» 8–12 секундтық циклмен тербеледі
      const lp = filter("lowpass", 600), g = gain(0.5);
      loop("brown", lp, g, out);
      lfo(0.09, 450, lp.frequency); lfo(0.09, 0.38, g.gain); lfo(0.037, 0.12, g.gain);
      const foamG = gain(0.06); loop("pink", filter("highpass", 2000), foamG, out);
      lfo(0.09, 0.05, foamG.gain);
      return null;
    },
    forest: out => { // жапырақ сыбдыры + құстар
      const bp = filter("bandpass", 900, 0.6), g = gain(0.22);
      loop("pink", bp, g, out);
      lfo(0.06, 400, bp.frequency); lfo(0.08, 0.1, g.gain);
      let next = ctx.currentTime + rnd(0.5, 2);
      return now => { if (next < now + 0.3) { bird(out, next); next += rnd(1.2, 5); } };
    },
    fire: out => { // от: төмен гуіл + шытырлау және анда-санда «бырт» еткен дыбыс
      const g = gain(0.45); loop("brown", filter("lowpass", 450), g, out);
      lfo(0.35, 0.12, g.gain);
      let next = 0;
      return now => {
        next = Math.max(next, now);
        while (next < now + 0.3) {
          if (Math.random() < 0.06) burst(out, next, { dur: rnd(0.02, 0.05), freq: rnd(500, 1200), q: 1, peak: rnd(0.4, 0.8), p: rnd(-0.4, 0.4) });
          else burst(out, next, { dur: rnd(0.002, 0.012), ftype: "highpass", freq: rnd(1500, 4000), peak: rnd(0.08, 0.45), p: rnd(-0.6, 0.6) });
          next += -Math.log(1 - Math.random()) * 0.11; // кездейсоқ (Пуассон) аралықтар
        }
      };
    },
    wind: out => { // жел екпіндері: сүзгі жиілігі мен күші баяу, біркелкі емес тербеледі
      const bp = filter("bandpass", 650, 0.9), g = gain(0.55);
      loop("pink", bp, g, out);
      lfo(0.05, 380, bp.frequency); lfo(0.13, 160, bp.frequency); lfo(0.07, 0.3, g.gain); lfo(0.023, 0.15, g.gain);
      return null;
    },
    white: out => { loop("white", filter("lowpass", 11000), gain(0.3), out); return null; },
    brown: out => { loop("brown", gain(0.85), out); return null; }
  };

  // Әр дыбыстың деңгейі: барлығы шамамен бірдей қатты естілуі үшін (өлшеп теңестірілген)
  const LEVEL = { rain: 1.9, storm: 1.15, ocean: 1, forest: 4, fire: 1.45, wind: 2.3, white: 1, brown: 0.75 };

  // Дождь, орман, алау — нақты жазбалар (audio/*.mp3, әрқайсысы < 0,6 МБ), фондық музыка сияқты кәдімгі
  // аудио ойнатқышпен ойнайды: жадқа толық жүктелмейді, сайт баяуламайды. Файл ашылмаса — синтез.
  const FILES = { rain: "rain.mp3", forest: "forest.mp3", fire: "fire.mp3" };
  const FILE_LEVEL = { rain: 0.8, forest: 0.85, fire: 1 };
  const missing = new Set();
  let rec = null; // { audio, kind } — қазір ойнап тұрған жазба
  function fade(audio, to, ms, done) { // дыбысты біртіндеп өзгерту (аудио элементте Web Audio-сыз)
    clearInterval(audio._fade);
    const from = audio.volume, steps = Math.max(1, Math.round(ms / 40)); let i = 0;
    audio._fade = setInterval(() => {
      i++; audio.volume = Math.min(1, Math.max(0, from + (to - from) * (i / steps)));
      if (i >= steps) { clearInterval(audio._fade); done?.(); }
    }, 40);
  }
  function stopRecording() {
    if (!rec) return;
    const { audio } = rec; rec = null;
    fade(audio, 0, 600, () => audio.pause());
  }
  function playRecording(k) {
    const audio = new Audio(FILES[k]);
    audio.loop = true; audio.volume = 0; audio.preload = "auto";
    rec = { audio, kind: k };
    audio.addEventListener("error", () => { // файл жоқ — синтезге ауысамыз
      missing.add(k);
      if (rec?.audio === audio) { rec = null; if (kind === k) play(); }
    }, { once: true });
    audio.play().then(() => fade(audio, Number(vol.value) * FILE_LEVEL[k], 1200)).catch(() => {});
  }

  function stop() {
    stopRecording();
    clearInterval(schedTimer); schedTimer = null;
    if (!current) return;
    const old = current; current = null;
    const t = ctx.currentTime;
    old.out.gain.cancelScheduledValues(t);
    old.out.gain.setValueAtTime(old.out.gain.value, t);
    old.out.gain.linearRampToValueAtTime(0, t + 0.6); // біртіндеп сөнеді
    setTimeout(() => { old.nodes.forEach(n => { try { n.stop(); } catch { /* тоқтаған */ } }); old.out.disconnect(); }, 800);
  }
  function play() {
    stop();
    if (kind === "off") return;
    if (FILES[kind] && !missing.has(kind)) { playRecording(kind); return; }
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      if (!master) { master = gain(Number(vol.value)); master.connect(ctx.destination); }
      const out = gain(0);
      out.connect(master);
      nodes.length = 0;
      const events = SOUNDS[kind](out);
      current = { out, nodes: [...nodes] };
      out.gain.linearRampToValueAtTime(LEVEL[kind] || 1, ctx.currentTime + 1.2); // біртіндеп күшейеді
      if (events) { events(ctx.currentTime); schedTimer = setInterval(() => events(ctx.currentTime), 100); }
    } catch { /* дыбыс қолжетімсіз — үнсіз жалғастырамыз */ }
  }
  const save = () => store.set("sf_focus_sound", { kind, volume: Number(vol.value) });
  const renderBtns = () => btns.forEach(b => { const on = b.dataset.sound === kind; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); });
  btns.forEach(b => b.addEventListener("click", () => { kind = b.dataset.sound; save(); renderBtns(); play(); }));
  vol.addEventListener("input", () => {
    if (master) master.gain.setTargetAtTime(Number(vol.value), ctx.currentTime, 0.05);
    if (rec) { clearInterval(rec.audio._fade); rec.audio.volume = Number(vol.value) * FILE_LEVEL[rec.kind]; }
    save();
  });
  renderBtns();
  return { resume: play, stop };
}

/* ---------- 5. МЕНІҢ ТАЛДАУЫМ: жеке болжам, жоспар, күнделік ---------- */
// Зерттеу деректері data.js файлынан алынады (process_data.py арқылы өңделген Kaggle деректері)
const STUDENTS = (typeof DATASET !== "undefined" ? DATASET : []).map(r => ({
  id: r[0], age: r[1], study: r[2], sleep: r[3], social: r[4], netflix: r[5], job: r[6],
  attendance: r[7], exercise: r[8], mental: r[9], score: r[10], gpa: r[11],
  screen: Math.round((r[4] + r[5]) * 10) / 10
}));

// Модельдің кіріс факторлары (жүгірткілер осы тізімнен құрылады; атауы — i18n.js: feat_<key>)
const MODEL_FEATURES = [
  { key: "study", min: 0, max: 10, step: 0.5, def: 2.5 },
  { key: "sleep", min: 3, max: 11, step: 0.5, def: 6 },
  { key: "social", min: 0, max: 8, step: 0.5, def: 3 },
  { key: "netflix", min: 0, max: 6, step: 0.5, def: 2 },
  { key: "attendance", min: 50, max: 100, step: 1, def: 85 },
  { key: "exercise", min: 0, max: 7, step: 1, def: 2 },
  { key: "mental", min: 1, max: 10, step: 1, def: 6 }
];
const featLabel = f => t(`feat_${f.key}`);
const GPA_SCALE = [[95, 4, "A"], [90, 3.67, "A−"], [85, 3.33, "B+"], [80, 3, "B"], [75, 2.67, "B−"], [70, 2.33, "C+"],
  [65, 2, "C"], [60, 1.67, "C−"], [55, 1.33, "D+"], [50, 1, "D"]];
const gpaOf = score => { const g = GPA_SCALE.find(([lo]) => score >= lo); return g ? { gpa: g[1], letter: g[2] } : { gpa: 0, letter: "F" }; };
const SCORE_GROUPS = [s => s.score >= 85, s => s.score >= 50 && s.score < 85, s => s.score < 50];

// Жоспар қарқындары: StudyFlow құралдары арқылы әдеттерді біртіндеп өзгерту (атауы — i18n.js: pace0..2)
const PACES = [
  { study: 0.5, social: 0.5, netflix: 0, sleepMin: 6.5 },
  { study: 1, social: 1, netflix: 0.5, sleepMin: 7 },
  { study: 1.5, social: 1.5, netflix: 1, sleepMin: 7.5 }
];
const paceName = i => t(`pace${i}`);
const PLAN_DAYS = 28;
const POMO_MIN = 25; // бір Pomodoro сессиясындағы фокус уақыты, минут
const shortDay = d => t("day_short")[d.getDay()];
const STATUS = { done: { order: 1 }, partial: { order: 2 }, missed: { order: 3 }, today: { order: 4 }, plan: { order: 5 } };
const statusLabel = st => t(`st_${st}`);

// Пирсон корреляция коэффициенті және сызықтық регрессия
function pearson(xs, ys) {
  if (xs.length < 3) return null;
  const mx = avg(xs), my = avg(ys);
  let num = 0, dx = 0, dy = 0;
  xs.forEach((x, i) => { num += (x - mx) * (ys[i] - my); dx += (x - mx) ** 2; dy += (ys[i] - my) ** 2; });
  return dx && dy ? num / Math.sqrt(dx * dy) : null;
}
function linreg(xs, ys) {
  const mx = avg(xs), my = avg(ys);
  let num = 0, den = 0;
  xs.forEach((x, i) => { num += (x - mx) * (ys[i] - my); den += (x - mx) ** 2; });
  const slope = den ? num / den : 0;
  return { slope, intercept: my - slope * mx };
}

// Көп факторлы сызықтық регрессия: (XᵀX)·w = Xᵀy теңдеуін Гаусс әдісімен шешу
function fitLinear(rows, keys) {
  const n = keys.length + 1;
  const A = Array.from({ length: n }, () => Array(n).fill(0));
  const b = Array(n).fill(0);
  rows.forEach(r => {
    const x = [1, ...keys.map(k => r[k])];
    for (let i = 0; i < n; i++) { b[i] += x[i] * r.score; for (let j = 0; j < n; j++) A[i][j] += x[i] * x[j]; }
  });
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
    for (let r = c + 1; r < n; r++) {
      const f = A[r][c] / A[c][c];
      for (let k = c; k < n; k++) A[r][k] -= f * A[c][k];
      b[r] -= f * b[c];
    }
  }
  const w = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let k = i + 1; k < n; k++) s -= A[i][k] * w[k]; w[i] = s / A[i][i]; }
  return w;
}
const predictWith = (w, keys, obj) => w[0] + keys.reduce((s, k, i) => s + w[i + 1] * obj[k], 0);
function evaluateModel(w, keys, rows) {
  const ys = rows.map(r => r.score), ps = rows.map(r => predictWith(w, keys, r)), my = avg(ys);
  const ssr = ys.reduce((s, y, i) => s + (y - ps[i]) ** 2, 0), sst = ys.reduce((s, y) => s + (y - my) ** 2, 0);
  return { r2: 1 - ssr / sst, mae: avg(ys.map((y, i) => Math.abs(y - ps[i]))) };
}

// Модель бір рет оқытылып, бүкіл сайтта қолданылады
let MODEL_CACHE = null;
function getModel() {
  if (MODEL_CACHE || !STUDENTS.length) return MODEL_CACHE;
  const keys = MODEL_FEATURES.map(f => f.key);
  // Сапаны әділ бағалау: әр 5-жол тестке (200), қалғаны оқытуға (800)
  const train = STUDENTS.filter((_, i) => i % 5 !== 0), test = STUDENTS.filter((_, i) => i % 5 === 0);
  const quality = evaluateModel(fitLinear(train, keys), keys, test);
  const w = fitLinear(STUDENTS, keys); // соңғы модель — барлық деректе
  const coef = Object.fromEntries(keys.map((k, i) => [k, w[i + 1]]));
  MODEL_CACHE = { keys, w, coef, quality, predict: obj => predictWith(w, keys, obj) };
  return MODEL_CACHE;
}

// Зерттеу деректерінің негізгі көрсеткіштері (талдау беті мен AI-кеңесші қолданады)
function computeInsights(all = STUDENTS) {
  const mean = (arr, k = "score") => arr.length ? avg(arr.map(s => s[k])) : 0;
  const scores = all.map(s => s.score);
  const pick = f => all.filter(f);
  const top = pick(SCORE_GROUPS[0]), low = pick(SCORE_GROUPS[2]);
  const m = getModel();
  return {
    count: all.length,
    avgStudy: mean(all, "study"), avgSleep: mean(all, "sleep"), avgScreen: mean(all, "screen"), avgScore: mean(all), avgGpa: mean(all, "gpa"),
    rStudy: pearson(all.map(s => s.study), scores), rScreen: pearson(all.map(s => s.screen), scores),
    effStudy: m.coef.study, effSocial: -m.coef.social, effNetflix: -m.coef.netflix,
    r2: m.quality.r2, mae: m.quality.mae,
    scoreBin0: mean(pick(s => s.study < 1)), scoreBin6: mean(pick(s => s.study >= 6)),
    scoreScreenHigh: mean(pick(s => s.screen >= 5)), scoreScreenLow: mean(pick(s => s.screen < 3)),
    scoreSleepLow: mean(pick(s => s.sleep < 6)), scoreSleepOk: mean(pick(s => s.sleep >= 7 && s.sleep <= 9)),
    scoreMentalHigh: mean(pick(s => s.mental >= 7)), scoreMentalLow: mean(pick(s => s.mental <= 3)),
    topStudy: mean(top, "study"), lowStudy: mean(low, "study")
  };
}

// Жоспар бойынша мақсатты әдеттер (қазіргі күн + таңдалған қарқын)
function planTarget(p, pace) {
  const c = PACES[pace];
  return {
    ...p,
    study: Math.min(10, Math.max(p.study, p.study + c.study)),
    social: Math.max(0, p.social - c.social),
    netflix: Math.max(0, p.netflix - c.netflix),
    sleep: p.sleep < c.sleepMin ? c.sleepMin : p.sleep
  };
}
// «Мақсатты GPA»: қалаған балға жету үшін әдеттерді қалай өзгерту керек (кері болжам).
// Модель сызықтық, сондықтан әр «қадамның» балға үлесі белгілі. Ашкөз (greedy) алгоритм әр жолы
// «үлес / күш» қатынасы ең жоғары қадамды таңдайды; бір әдетті көп өзгерткен сайын келесі қадам «қымбаттайды» —
// осылайша ұсыныс бір әдетке емес, бірнеше әдетке біркелкі бөлінеді.
const GOAL_LEVERS = [
  { key: "study", step: 0.5, max: 8 },
  { key: "social", step: -0.5, min: 0.5 },
  { key: "netflix", step: -0.5, min: 0 },
  { key: "sleep", step: 0.5, max: 8.5 },
  { key: "attendance", step: 5, max: 100 },
  { key: "exercise", step: 1, max: 5 }
];
const GOAL_OPTIONS = GPA_SCALE.filter(([lo]) => lo >= 60); // A … C−
function goalPlan(p, goalScore, offset, model) {
  const cur = { ...p }, used = {};
  const pred = o => model.predict(o) + offset;
  const fits = o => o.study + o.sleep + o.social + o.netflix <= 18; // тәулікте тамақ, жол, сабаққа да уақыт қалсын
  let effort = 0;
  while (pred(cur) < goalScore && effort < 80) {
    let best = null;
    GOAL_LEVERS.forEach(l => {
      const nv = Math.round((cur[l.key] + l.step) * 10) / 10;
      if ((l.max !== undefined && nv > l.max) || (l.min !== undefined && nv < l.min)) return;
      const gain = model.coef[l.key] * l.step;
      if (gain <= 0.01 || !fits({ ...cur, [l.key]: nv })) return;
      const cost = 1 + 0.6 * (used[l.key] || 0); // әр келесі қадам қиынырақ
      if (!best || gain / cost > best.ratio) best = { l, nv, ratio: gain / cost, cost };
    });
    if (!best) break;
    cur[best.l.key] = best.nv;
    used[best.l.key] = (used[best.l.key] || 0) + 1;
    effort += best.cost;
  }
  return { target: cur, effort, reached: pred(cur) >= goalScore, score: pred(cur) };
}

// Әдепкі мақсат: қазіргі бағадан бір саты жоғары баға
function defaultGoal(p, offset) {
  const now = getModel().predict(p) + offset;
  const higher = GOAL_OPTIONS.filter(([lo]) => lo > now);
  return higher.length ? higher[higher.length - 1][0] : GOAL_OPTIONS[0][0];
}

const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const pomoOf = h => Math.round(h * 60 / POMO_MIN);
const rankOf = score => Math.round(STUDENTS.filter(s => s.score < score).length / STUDENTS.length * 100);

function initAnalytics() {
  if (!STUDENTS.length) {
    $("#data-body").innerHTML = `<tr><td colspan="10" class="empty">${t("an_nodata")}</td></tr>`;
    return;
  }
  const model = getModel();
  const keys = model.keys;
  const hasChart = typeof Chart !== "undefined";
  const charts = {};
  const clamp = v => Math.max(0, Math.min(100, v));
  const todayISO = toISODate(new Date());
  const state = { sortKey: "n", dir: 1 };
  const plan = store.get("sf_plan", { started: null, pace: 1, gpa: "" });
  let logs = store.get("sf_log", {});
  let calc = null; // соңғы есептеу нәтижесі (кесте, графиктер, мәтін ортақ қолданады)

  // --- 1. Пайдаланушының күнін енгізу (жүгірткілер) ---
  const saved = store.get("sf_profile", {});
  $("#profile-inputs").innerHTML = MODEL_FEATURES.map(f => `
    <div class="slider-row">
      <label for="pf-${f.key}">${featLabel(f)}</label>
      <output id="pf-${f.key}-out"></output>
      <input id="pf-${f.key}" type="range" min="${f.min}" max="${f.max}" step="${f.step}" value="${saved[f.key] ?? f.def}">
    </div>`).join("");
  $("#my-gpa").value = plan.gpa || "";
  const readProfile = () => Object.fromEntries(keys.map(k => [k, Number($(`#pf-${k}`).value)]));

  // --- Негізгі есептеу: жоспар, күн сайынғы болжам, нақты прогресс ---
  function compute() {
    const p = readProfile();
    const base = model.predict(p);
    const offset = plan.gpa ? Math.max(-25, Math.min(25, Number(plan.gpa) - base)) : 0; // GPA бойынша бейімдеу
    // 4-қарқын — «Мақсат бойынша»: әдеттер «Мақсатты GPA» есебінен алынады
    const target = plan.pace === 3 ? goalPlan(p, Number(plan.goal || defaultGoal(p, offset)), offset, model).target : planTarget(p, plan.pace);
    const score = obj => clamp(model.predict(obj) + offset);
    const start = parseISODate(plan.started || todayISO);
    const screenShare = p.social + p.netflix ? p.social / (p.social + p.netflix) : 0.5;

    // Әр күннің жоспары: апта сайын мақсатқа 25%-дан жақындау, демалыс күндері оқу азырақ
    const planDays = Array.from({ length: PLAN_DAYS }, (_, i) => {
      const date = addDays(start, i), week = Math.floor(i / 7) + 1, r = week / 4;
      const wkEnd = [0, 6].includes(date.getDay());
      const v = k => p[k] + (target[k] - p[k]) * r;
      return { n: i + 1, date, iso: toISODate(date), week,
        habits: { ...p, study: v("study"), sleep: v("sleep"), social: v("social"), netflix: v("netflix"), attendance: v("attendance"), exercise: v("exercise") },
        study: Math.round(v("study") * (wkEnd ? 0.75 : 1.1) * 2) / 2 };
    });
    // Әдет нәтижеге бірден емес, жинақталып әсер етеді: соңғы 7 күннің орташасы алынады
    const rolling = (arr, i) => {
      const win = [];
      for (let j = i - 6; j <= i; j++) win.push(j < 0 ? p : arr[j]);
      return Object.fromEntries(keys.map(k => [k, avg(win.map(h => h[k]))]));
    };
    const planHabits = planDays.map(d => d.habits);
    // Нақты әдеттер: белгі бар күндері — белгі, жоқ күндері — бастапқы күн (өзгеріс расталмаған)
    const actualHabits = planDays.map(d => {
      const l = logs[d.iso];
      return l ? { ...p, study: l.study, sleep: l.sleep, social: l.screen * screenShare, netflix: l.screen * (1 - screenShare) } : p;
    });
    const lastLogged = planDays.reduce((m, d, i) => (logs[d.iso] && d.iso <= todayISO ? i : m), -1);

    const rows = planDays.map((d, i) => {
      const l = logs[d.iso];
      let status;
      if (d.iso > todayISO) status = "plan";
      else if (l) status = l.study >= d.study * 0.9 ? "done" : "partial";
      else status = d.iso === todayISO ? "today" : "missed";
      return {
        n: d.n, date: d.iso, week: d.week, study: d.study, pomo: pomoOf(d.study),
        sleep: Math.round(d.habits.sleep * 2) / 2, screen: Math.round((d.habits.social + d.habits.netflix) * 2) / 2,
        actual: l ? l.study : null, score: score(rolling(planHabits, i)), status, statusOrder: STATUS[status].order,
        label: `${shortDay(d.date)} ${formatShort(d.date)}`,
        actualScore: plan.started && i <= lastLogged ? score(rolling(actualHabits, i)) : null
      };
    });
    const now = score(p), after = rows[PLAN_DAYS - 1].score;
    const gains = [
      { text: t("gain_study", { h: `${target.study > p.study ? "+" : ""}${fmtHours(target.study - p.study)}` }), v: model.coef.study * (target.study - p.study) },
      { text: t("gain_sleep", { a: fmtHours(p.sleep), b: fmtHours(target.sleep) }), v: model.coef.sleep * (target.sleep - p.sleep) },
      { text: t("gain_social", { h: fmtHours(p.social - target.social) }), v: model.coef.social * (target.social - p.social) },
      { text: t("gain_netflix", { h: fmtHours(p.netflix - target.netflix) }), v: model.coef.netflix * (target.netflix - p.netflix) },
      { text: t("gain_att", { a: Math.round(p.attendance), b: Math.round(target.attendance) }), v: model.coef.attendance * (target.attendance - p.attendance) },
      { text: t("gain_ex", { a: p.exercise, b: target.exercise }), v: model.coef.exercise * (target.exercise - p.exercise) }
    ].filter(g => Math.abs(g.v) >= 0.05).sort((a, b) => b.v - a.v);
    const logged = rows.filter(r => r.actual !== null && r.date <= todayISO);
    calc = { p, target, now, after, rows, gains, logged, offset, start };
    return calc;
  }

  // --- Жоспар қадамдары мен күйі ---
  function renderPlanBox() {
    const { p, target } = calc;
    const steps = [];
    if (target.study > p.study) steps.push(t("step_study", { a: fmtHours(p.study), b: fmtHours(target.study), p: pomoOf(target.study) }));
    if (target.social < p.social) steps.push(t("step_social", { a: fmtHours(p.social), b: fmtHours(target.social) }));
    if (target.netflix < p.netflix) steps.push(t("step_netflix", { a: fmtHours(p.netflix), b: fmtHours(target.netflix) }));
    if (target.sleep > p.sleep) steps.push(t("step_sleep", { a: fmtHours(p.sleep), b: fmtHours(target.sleep) }));
    if (target.attendance > p.attendance) steps.push(t("step_att", { a: Math.round(p.attendance), b: Math.round(target.attendance) }));
    if (target.exercise > p.exercise) steps.push(t("step_ex", { a: p.exercise, b: target.exercise }));
    if (!steps.length) steps.push(t("step_ok"));
    steps.push(t("step_gradual"));
    $("#plan-steps").innerHTML = steps.map(s => `<li>${s}</li>`).join("");
    $$("#pace button").forEach(b => {
      const on = Number(b.dataset.pace) === plan.pace;
      b.classList.toggle("on", on); b.setAttribute("aria-checked", on);
    });
    if (plan.started) {
      const day = Math.floor((parseISODate(todayISO) - parseISODate(plan.started)) / 864e5) + 1;
      const d = formatShort(parseISODate(plan.started));
      $("#plan-status").textContent = day > PLAN_DAYS ? t("plan_finished", { d })
        : t("plan_running", { d, n: Math.max(1, day), total: PLAN_DAYS });
      $("#plan-start").textContent = t("plan_restart_btn");
    } else {
      $("#plan-status").textContent = t("plan_preview");
      $("#plan-start").textContent = t("plan_start_btn");
    }
  }

  // --- Нәтиже карточкалары ---
  function renderResults() {
    const { now, after } = calc;
    const g0 = gpaOf(now), g1 = gpaOf(after);
    $("#r-now").textContent = fmt(now);
    $("#r-now-gpa").textContent = `GPA ≈ ${fmt(g0.gpa, 2)} (${g0.letter})`;
    $("#r-after").textContent = fmt(after);
    $("#r-after-gpa").textContent = `GPA ≈ ${fmt(g1.gpa, 2)} (${g1.letter})`;
    $("#r-delta").textContent = `${after - now >= 0 ? "+" : ""}${fmt(after - now)}`;
    $("#r-rank").textContent = `${rankOf(now)}% → ${rankOf(after)}%`;
    $("#r-rank-sub").textContent = t("rank_sub");
  }

  // --- Графиктер ---
  function createCharts() {
    if (!hasChart) {
      $$(".chart-box").forEach(b => { b.innerHTML = `<p class="chart-error">${t("chart_err")}</p>`; });
      return;
    }
    Object.values(charts).forEach(c => c.destroy()); // тіл ауысқанда графиктер жаңа тілде қайта құрылады
    Chart.defaults.font.family = "'Inter', 'Inter Local', sans-serif";
    Chart.defaults.color = isDark() ? "#A3A8C8" : "#6B7290"; // осьтер мен жазулар тақырыпқа сай
    const grid = { color: isDark() ? "#2A2E4A" : "#EEF0FA" };
    const parts = [[t("ch_sleep"), "#38BDF8"], [t("ch_study"), "#6C5CE7"], [t("ch_screen"), "#F472B6"], [t("ch_rest"), "#CBD5E1"]];
    charts.day = new Chart($("#chart-day"), {
      type: "bar",
      data: { labels: [t("rc_now"), t("ch_withplan")], datasets: parts.map(([label, c]) => ({ label, data: [], backgroundColor: c, borderRadius: 4 })) },
      options: { indexAxis: "y", responsive: true, maintainAspectRatio: false,
        scales: { x: { stacked: true, max: 24, title: { display: true, text: t("ch_hours_axis") }, grid }, y: { stacked: true, grid: { display: false } } },
        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, padding: 10 } }, tooltip: { callbacks: { label: c => ` ${c.dataset.label}: ${fmt(c.raw)} ${t("hours_unit")}` } } } }
    });
    charts.trend = new Chart($("#chart-trend"), {
      type: "line",
      data: { labels: [], datasets: [
        { label: t("ch_plan_ds"), data: [], borderColor: "#6C5CE7", backgroundColor: "rgba(108,92,231,.12)", fill: true, tension: .3, pointRadius: 0, borderWidth: 2.5 },
        { label: t("ch_actual_ds"), data: [], borderColor: "#22C55E", backgroundColor: "#22C55E", tension: .3, pointRadius: 3, borderWidth: 2.5, spanGaps: false }
      ] },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: "index", intersect: false },
        scales: { y: { suggestedMin: 40, suggestedMax: 100, title: { display: true, text: t("ch_score_axis") }, grid }, x: { grid: { display: false }, ticks: { maxTicksLimit: 8 } } },
        plugins: { legend: { position: "bottom", labels: { boxWidth: 12 } }, tooltip: { callbacks: { label: c => c.raw === null ? null : ` ${c.dataset.label}: ${fmt(c.raw)}` } } } }
    });
    charts.gain = new Chart($("#chart-gain"), {
      type: "bar",
      data: { labels: [], datasets: [{ data: [], borderRadius: 6, backgroundColor: [] }] },
      options: { indexAxis: "y", responsive: true, maintainAspectRatio: false,
        scales: { x: { title: { display: true, text: t("ch_gain_axis") }, grid }, y: { grid: { display: false } } },
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ` ${c.raw > 0 ? "+" : ""}${fmt(c.raw)} ${t("pts")}` } } } }
    });
    const bins = Array.from({ length: 10 }, (_, i) => STUDENTS.filter(s => s.score >= i * 10 && (i === 9 ? s.score <= 100 : s.score < i * 10 + 10)).length);
    charts.rank = new Chart($("#chart-rank"), {
      type: "bar",
      data: { labels: bins.map((_, i) => `${i * 10}–${i === 9 ? 100 : i * 10 + 9}`), datasets: [{ label: t("ch_students"), data: bins, backgroundColor: [], borderRadius: 4 }] },
      options: { responsive: true, maintainAspectRatio: false,
        scales: { y: { title: { display: true, text: t("ch_students") }, grid }, x: { title: { display: true, text: t("ch_exam") }, grid: { display: false } } },
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ` ${t("ch_n_students", { n: c.raw })}` } } } }
    });
  }

  function updateCharts() {
    if (!hasChart) return;
    const { p, target, rows, gains, now, after, logged } = calc;
    const dayVals = h => { const sc = h.social + h.netflix; return [h.sleep, h.study, sc, Math.max(0, 24 - h.sleep - h.study - sc)]; };
    const a = dayVals(p), b = dayVals(target);
    charts.day.data.datasets.forEach((ds, i) => { ds.data = [+a[i].toFixed(1), +b[i].toFixed(1)]; });
    charts.day.update();
    $("#tk-day").innerHTML = t("tk_day", { a: fmtHours(b[1] - a[1]), b: fmtHours(a[2] - b[2]) });

    charts.trend.data.labels = rows.map(r => r.label);
    charts.trend.data.datasets[0].data = rows.map(r => +r.score.toFixed(1));
    charts.trend.data.datasets[1].data = rows.map(r => r.actualScore === null ? null : +r.actualScore.toFixed(1));
    charts.trend.update();
    $("#tk-trend").innerHTML = logged.length ? t("tk_trend_logged") : t("tk_trend_none", { a: fmt(now), b: fmt(after) });

    charts.gain.data.labels = gains.map(g => g.text);
    charts.gain.data.datasets[0].data = gains.map(g => +g.v.toFixed(1));
    charts.gain.data.datasets[0].backgroundColor = gains.map(g => g.v >= 0 ? "rgba(34,197,94,.8)" : "rgba(244,114,182,.9)");
    charts.gain.update();
    $("#tk-gain").innerHTML = gains.length
      ? t("tk_gain", { g: escapeHTML(gains[0].text), v: fmt(gains[0].v), t: fmt(gains.reduce((s, g) => s + g.v, 0)) })
      : t("tk_gain_none");

    const binOf = s => Math.min(9, Math.floor(s / 10));
    charts.rank.data.datasets[0].backgroundColor = charts.rank.data.labels.map((_, i) =>
      i === binOf(after) ? "rgba(34,197,94,.85)" : i === binOf(now) ? "rgba(244,114,182,.9)" : "rgba(108,92,231,.25)");
    charts.rank.update();
    $("#tk-rank").innerHTML = t("tk_rank", { now: fmt(now), after: fmt(after), r0: rankOf(now), r1: rankOf(after) });
  }

  // --- 4. Жоспар-болжам кестесі: іздеу, сүзгі, сұрыптау ---
  function getRows() {
    const q = $("#search").value.trim().toLowerCase();
    const wk = $("#filter-week").value, st = $("#filter-status").value;
    return calc.rows.filter(r =>
      (!q || `${r.label} ${statusLabel(r.status)} ${t("tb_dayn", { n: r.n })}`.toLowerCase().includes(q)) &&
      (wk === "all" || r.week === Number(wk)) &&
      (st === "all" || r.status === st || (st === "plan" && r.status === "today"))
    ).sort((a, b) => {
      const k = state.sortKey, x = a[k] ?? -1, y = b[k] ?? -1;
      return (typeof x === "string" ? x.localeCompare(y) : x - y) * state.dir;
    });
  }
  function renderTable() {
    const rows = getRows();
    $("#data-body").innerHTML = rows.length ? rows.map(r => `
      <tr class="${r.date === todayISO ? "row-today" : ""}">
        <td class="num-cell">${r.n}</td>
        <td>${r.label}</td>
        <td class="num-cell">${r.week}</td>
        <td class="num-cell">${fmtHours(r.study)}</td>
        <td class="num-cell">🍅 ${r.pomo}</td>
        <td class="num-cell">${fmtHours(r.sleep)}</td>
        <td class="num-cell">${fmtHours(r.screen)}</td>
        <td class="num-cell">${r.actual === null ? "—" : `<b>${fmtHours(r.actual)}</b>`}</td>
        <td class="num-cell">${fmt(r.score)}</td>
        <td><span class="status-pill st-${r.status}">${statusLabel(r.status)}</span></td>
      </tr>`).join("")
      : `<tr><td colspan="10" class="empty">${t("tb_empty")}</td></tr>`;
    const done = rows.filter(r => r.status === "done").length, past = rows.filter(r => ["done", "partial", "missed"].includes(r.status)).length;
    $("#data-foot").innerHTML = rows.length ? `<tr><td colspan="3">${t("tb_total")}</td>
      <td class="num-cell">${fmt(avg(rows.map(r => r.study)))}</td><td class="num-cell">${rows.reduce((s, r) => s + r.pomo, 0)}</td>
      <td class="num-cell">${fmt(avg(rows.map(r => r.sleep)))}</td><td class="num-cell">${fmt(avg(rows.map(r => r.screen)))}</td>
      <td class="num-cell">${rows.some(r => r.actual !== null) ? fmt(avg(rows.filter(r => r.actual !== null).map(r => r.actual))) : "—"}</td>
      <td class="num-cell">${fmt(avg(rows.map(r => r.score)))}</td><td>${past ? `✅ ${done}/${past}` : "—"}</td></tr>` : "";
    $("#row-count").textContent = t("tb_count", { n: rows.length, total: PLAN_DAYS, p: calc.rows.reduce((s, r) => s + r.pomo, 0) });
    $$("#plan-table ~ .card thead th, .card thead th").forEach(th => {
      const btn = $(".th-btn", th); if (!btn) return;
      const key = btn.dataset.key;
      th.setAttribute("aria-sort", key === state.sortKey ? (state.dir === 1 ? "ascending" : "descending") : "none");
      $(".arrow", th).textContent = key === state.sortKey ? (state.dir === 1 ? "▲" : "▼") : "↕";
    });
  }

  // --- 5. Жеке аналитикалық мәтін (4 абзац) ---
  function renderAnalysis() {
    const { p, target, now, after, gains, logged, rows, offset } = calc;
    const I = computeInsights();
    const cmp = (v, a) => t(v > a + 0.2 ? "cmp_more" : v < a - 0.2 ? "cmp_less" : "cmp_eq");
    const screen = p.social + p.netflix;
    // Ең әлсіз тұс: орташа студентпен салыстырғанда балды ең көп төмендететін фактор (атауы — i18n.js: weak_<key>)
    const avgOf = k => avg(STUDENTS.map(s => s[k]));
    const weak = keys.map(k => ({ k, v: model.coef[k] * (p[k] - avgOf(k)) })).sort((a, b) => a.v - b.v)[0];
    const g0 = gpaOf(now), g1 = gpaOf(after);
    const sign = v => (v >= 0 ? "+" : "");
    const paras = [
      [t("a1_h"), t("a1", {
        study: fmtHours(p.study), sleep: fmtHours(p.sleep), screen: fmtHours(screen),
        aStudy: fmt(I.avgStudy), aSleep: fmt(I.avgSleep), aScreen: fmt(I.avgScreen),
        cStudy: cmp(p.study, I.avgStudy), cScreen: cmp(screen, I.avgScreen),
        now: fmt(now), gpa: fmt(g0.gpa, 2), letter: g0.letter, rank: rankOf(now),
        offset: offset ? t("a1_offset", { v: `${sign(offset)}${fmt(offset)}` }) : ""
      })],
      [t("a2_h"), t("a2", {
        pace: paceName(plan.pace), study: fmtHours(target.study), pomo: pomoOf(target.study),
        screen: fmtHours(target.social + target.netflix),
        sleep: target.sleep > p.sleep ? t("a2_sleep", { h: fmtHours(target.sleep) }) : "",
        after: fmt(after), gpa: fmt(g1.gpa, 2), letter: g1.letter, delta: `${sign(after - now)}${fmt(after - now)}`,
        top: gains.length ? t("a2_top", { g: gains[0].text, v: fmt(gains[0].v) }) : ""
      })],
      [t("a3_h"), logged.length
        ? (() => {
          const done = logged.filter(r => r.status === "done").length;
          const last = logged[logged.length - 1];
          const plannedAvg = avg(logged.map(r => r.study)), actualAvg = avg(logged.map(r => r.actual));
          return t("a3", {
            n: logged.length, done, pct: Math.round(done / logged.length * 100),
            actual: fmtHours(actualAvg), planned: fmtHours(plannedAvg), last: fmt(last.actualScore ?? now),
            verdict: t(actualAvg >= plannedAvg * 0.9 ? "a3_good" : "a3_behind")
          });
        })()
        : t("a3_none", { p: rows.reduce((s, r) => s + r.pomo, 0) })],
      [t("a4_h"), (weak.v < -0.5 ? t("a4_weak", { name: t(`weak_${weak.k}`), v: fmt(-weak.v) }) : t("a4_ok"))
        + t("a4_tail", { effStudy: fmt(I.effStudy), effSocial: fmt(I.effSocial) })]
    ];
    $("#my-analysis").innerHTML = paras.map(([h, t]) => `<h3>${h}</h3><p>${t}</p>`).join("");
  }

  // --- Зерттеу негізіндегі сандар ---
  function fillStats() {
    const i = computeInsights();
    const meta = typeof DATASET_META !== "undefined" ? DATASET_META : {};
    const stats = {
      avgStudy: fmt(i.avgStudy), avgSleep: fmt(i.avgSleep), avgScreen: fmt(i.avgScreen), avgScore: fmt(i.avgScore),
      effStudy: fmt(i.effStudy), effSocial: fmt(i.effSocial), effNetflix: fmt(i.effNetflix),
      r2: fmt(i.r2, 2), r2pct: Math.round(i.r2 * 100), mae: fmt(i.mae),
      scoreBin0: fmt(i.scoreBin0), scoreBin6: fmt(i.scoreBin6), scoreScreenHigh: fmt(i.scoreScreenHigh), scoreScreenLow: fmt(i.scoreScreenLow),
      rowsRaw: meta.rows_raw ?? STUDENTS.length, dupes: meta.duplicates ?? 0,
      missing: meta.missing ? Object.values(meta.missing).reduce((a, b) => a + b, 0) : 0
    };
    $$("[data-stat]").forEach(el => { el.textContent = stats[el.dataset.stat] ?? ""; });
  }

  // --- 3. Күнделік: бүгінгі белгі ---
  const ciDate = $("#ci-date"), ciStudy = $("#ci-study"), ciSleep = $("#ci-sleep"), ciScreen = $("#ci-screen"), ciMsg = $("#ci-msg");
  ciDate.max = todayISO;
  function fillCheckin() {
    const d = ciDate.value || todayISO, l = logs[d];
    const pomo = store.get("sf_pomo_hist", {})[d] || 0;
    const p = readProfile();
    ciStudy.value = l ? l.study : pomo ? Math.round(pomo * POMO_MIN / 60 * 2) / 2 : "";
    ciSleep.value = l ? l.sleep : p.sleep;
    ciScreen.value = l ? l.screen : p.social + p.netflix;
    renderPomoHint();
  }
  function renderPomoHint() {
    const pomo = store.get("sf_pomo_hist", {})[ciDate.value || todayISO] || 0;
    $("#ci-pomo").textContent = pomo ? t("ci_pomo", { n: pomo, h: fmtHours(pomo * POMO_MIN / 60) }) : t("ci_nopomo");
  }
  function renderStreak() {
    const dates = Object.keys(logs);
    let streak = 0, d = new Date();
    if (!logs[todayISO]) d = addDays(d, -1); // бүгін әлі белгі жоқ болса, кешеден санаймыз
    while (logs[toISODate(d)]) { streak++; d = addDays(d, -1); }
    $("#ci-streak").textContent = t("ci_streak", { n: streak });
    $("#ci-total").textContent = dates.length ? t("ci_total", { n: dates.length }) : t("ci_none");
  }
  $("#checkin-form").addEventListener("submit", e => {
    e.preventDefault();
    const vals = [ciStudy, ciSleep, ciScreen].map(i => Number(i.value));
    const bad = [ciStudy, ciSleep, ciScreen].find(i => i.value === "" || Number(i.value) < 0 || Number(i.value) > 16);
    ciMsg.className = "form-msg error";
    if (!ciDate.value || ciDate.value > todayISO) { ciMsg.textContent = t("ci_err_date"); ciDate.focus(); return; }
    if (bad) { ciMsg.textContent = t("ci_err_range"); bad.focus(); return; }
    if (vals[0] + vals[1] + vals[2] > 24) { ciMsg.textContent = t("ci_err_24"); return; }
    logs[ciDate.value] = { study: vals[0], sleep: vals[1], screen: vals[2] };
    store.set("sf_log", logs);
    ciMsg.textContent = "";
    toast(t("ci_saved", { d: formatShort(parseISODate(ciDate.value)) }));
    refreshAll();
  });
  ciDate.addEventListener("change", fillCheckin);
  $("#ci-clear").addEventListener("click", () => {
    if (!Object.keys(logs).length || !confirm(t("ci_clear_confirm"))) return;
    logs = {}; store.set("sf_log", logs); toast(t("ci_cleared")); fillCheckin(); refreshAll();
  });
  // Қорғауда көрсету үшін: жоспар 10 күн бұрын басталғандай мысал белгілер
  $("#ci-demo").addEventListener("click", () => {
    if (!confirm(t("ci_demo_confirm"))) return;
    plan.started = toISODate(addDays(new Date(), -10)); store.set("sf_plan", plan);
    compute();
    calc.rows.filter(r => r.date < todayISO).forEach((r, i) => {
      const k = [1, 1, 0.8, 1.05, 1, 0.6, 1.1, 1, 0.95, 1.1][i % 10];
      logs[r.date] = { study: Math.round(r.study * k * 2) / 2, sleep: r.sleep, screen: Math.round((r.screen + (k < 0.9 ? 1 : 0)) * 2) / 2 };
    });
    store.set("sf_log", logs); toast(t("ci_demo_done")); fillCheckin(); refreshAll();
  });

  // --- Жалпы жаңарту ---
  function refreshAll() {
    compute();
    renderPlanBox(); renderResults(); renderGoal(); updateCharts(); renderTable(); renderAnalysis(); renderStreak();
  }

  // --- «Мақсатты GPA» карточкасы ---
  const goalSel = $("#goal-gpa"), goalOut = $("#goal-out");
  function fillGoalOptions() {
    goalSel.innerHTML = GOAL_OPTIONS.map(([lo, g, letter]) => `<option value="${lo}">${fmt(g, g === 4 ? 1 : 2)} (${letter})</option>`).join("");
  }
  function renderGoal() {
    const { p, offset, now } = calc;
    const goal = Number(plan.goal || defaultGoal(p, offset));
    goalSel.value = String(goal);
    const g = gpaOf(goal);
    if (now >= goal) {
      goalOut.innerHTML = `<p class="goal-ok">${t("goal_done", { gpa: fmt(g.gpa, 2), letter: g.letter, now: fmt(now) })}</p>`;
      return;
    }
    const res = goalPlan(p, goal, offset, model), tg = res.target;
    const lines = [];
    const h = fmtHours;
    if (tg.study !== p.study) lines.push(t("goal_ch_study", { a: h(p.study), b: h(tg.study), p: pomoOf(tg.study) }));
    if (tg.social !== p.social) lines.push(t("goal_ch_social", { a: h(p.social), b: h(tg.social) }));
    if (tg.netflix !== p.netflix) lines.push(t("goal_ch_netflix", { a: h(p.netflix), b: h(tg.netflix) }));
    if (tg.sleep !== p.sleep) lines.push(t("goal_ch_sleep", { a: h(p.sleep), b: h(tg.sleep) }));
    if (tg.attendance !== p.attendance) lines.push(t("goal_ch_att", { a: Math.round(p.attendance), b: Math.round(tg.attendance) }));
    if (tg.exercise !== p.exercise) lines.push(t("goal_ch_ex", { a: p.exercise, b: tg.exercise }));
    const rg = gpaOf(res.score);
    const level = !res.reached ? "hard" : res.effort <= 4 ? "easy" : res.effort <= 9 ? "mid" : "hard";
    const pct = Math.max(4, Math.min(100, (now / goal) * 100));
    const applied = plan.pace === 3 && Number(plan.goal) === goal;
    goalOut.innerHTML = `
      <div class="goal-progress" aria-hidden="true">
        <span class="gp-now">${fmt(now)}</span>
        <div class="gp-bar"><span style="width:${pct}%"></span></div>
        <span class="gp-goal">🎯 ${goal}</span>
      </div>
      <div class="goal-grid">
        <div>
          <h4 class="list-title">${t(res.reached ? "goal_need" : "goal_max")}</h4>
          <ul class="plan-tips goal-list">${lines.map(l => `<li>${l}</li>`).join("")}</ul>
        </div>
        <div class="goal-summary">
          <span class="goal-badge goal-${level}">${t(`goal_lvl_${level}`)}</span>
          <p>${t(res.reached ? "goal_result" : "goal_unreach", { score: fmt(res.score), gpa: fmt(rg.gpa, 2), letter: rg.letter })}</p>
          <p class="muted small">${t("goal_note")}</p>
          <button id="goal-apply" class="btn btn-primary btn-sm" type="button" ${applied ? "disabled" : ""}>${t(applied ? "goal_applied" : "goal_apply")}</button>
        </div>
      </div>`;
  }
  goalSel.addEventListener("change", () => { plan.goal = goalSel.value; store.set("sf_plan", plan); refreshAll(); });
  goalOut.addEventListener("click", e => {
    if (!e.target.closest("#goal-apply")) return;
    plan.goal = goalSel.value; plan.pace = 3; store.set("sf_plan", plan);
    refreshAll();
    toast(t("goal_applied_toast"));
    $("#my-day").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  fillGoalOptions();
  function onProfileInput() {
    const p = readProfile();
    MODEL_FEATURES.forEach(f => { $(`#pf-${f.key}-out`).textContent = fmtHours(p[f.key]); });
    store.set("sf_profile", p);
    refreshAll();
  }

  $("#profile-inputs").addEventListener("input", onProfileInput);
  $("#my-gpa").addEventListener("change", e => { plan.gpa = e.target.value; store.set("sf_plan", plan); refreshAll(); });
  $$("#pace button").forEach(b => b.addEventListener("click", () => {
    plan.pace = Number(b.dataset.pace);
    if (plan.pace === 3 && !plan.goal) plan.goal = goalSel.value; // мақсат әлі таңдалмаса — тізімдегі мән
    store.set("sf_plan", plan); refreshAll();
  }));
  $("#plan-start").addEventListener("click", () => {
    if (plan.started && !confirm(t("plan_restart_confirm"))) return;
    plan.started = todayISO; store.set("sf_plan", plan);
    toast(t("plan_started_toast"));
    refreshAll();
  });
  $$(".th-btn").forEach(btn => btn.addEventListener("click", () => {
    const key = btn.dataset.key;
    state.dir = state.sortKey === key ? -state.dir : (["n", "date", "week", "statusOrder"].includes(key) ? 1 : -1);
    state.sortKey = key;
    renderTable();
  }));
  $("#search").addEventListener("input", renderTable);
  $("#filter-week").addEventListener("change", renderTable);
  $("#filter-status").addEventListener("change", renderTable);
  $("#filter-reset").addEventListener("click", () => {
    $("#search").value = ""; $("#filter-week").value = "all"; $("#filter-status").value = "all"; renderTable();
  });

  // --- AI-дан жеке кеңес (кілт болмаса — модель негізіндегі демо кеңес) ---
  const aiBtn = $("#pred-ai"), aiOut = $("#pred-ai-out");
  aiBtn.addEventListener("click", async () => {
    const { p, target, now, after, gains, logged } = calc;
    aiOut.hidden = false; aiOut.className = "ai-out"; aiOut.textContent = t("adv_loading");
    aiBtn.disabled = true;
    const profile = MODEL_FEATURES.map(f => `${featLabel(f)}: ${p[f.key]}`).join("; ");
    const system = t("adv_system");
    const prompt = t("adv_prompt", {
      profile, pace: paceName(plan.pace), study: target.study, social: target.social, netflix: target.netflix, sleep: target.sleep,
      now: fmt(now), after: fmt(after),
      gains: gains.map(g => `${g.text} (+${fmt(g.v)})`).join("; ") || t("adv_none"),
      logged: logged.length, avg: logged.length ? t("adv_avg", { h: fmtHours(avg(logged.map(r => r.actual))) }) : ""
    });
    try {
      aiOut.innerHTML = formatMessage(await callAI(system, [{ role: "user", content: prompt }], 900));
    } catch (err) {
      if (err.code === "NO_KEY") {
        aiOut.innerHTML = formatMessage(t("adv_demo", {
          gains: gains.map(g => t("adv_gain_line", { g: g.text, v: fmt(g.v) })).join("\n") || t("adv_keep"),
          pomo: pomoOf(target.study)
        }));
      } else {
        aiOut.className = "ai-out error";
        aiOut.textContent = `⚠️ ${err.message}`;
      }
    } finally {
      aiBtn.disabled = false;
    }
  });

  // GPA тізіміндегі сандар (ондық бөлгіш тілге байланысты: 3,67 / 3.67)
  function renderGpaOptions() {
    $$("#my-gpa option").forEach(o => {
      if (!o.value) return;
      const g = gpaOf(Number(o.value));
      o.textContent = `${fmt(g.gpa, g.gpa === 4 ? 1 : 2)} (${g.letter})`;
    });
  }

  // Тіл ауысқанда: белгілер, сандар, графиктер мен мәтіндерді жаңа тілде қайта салу
  document.addEventListener("langchange", () => {
    MODEL_FEATURES.forEach(f => {
      $(`label[for="pf-${f.key}"]`).textContent = featLabel(f);
      $(`#pf-${f.key}-out`).textContent = fmtHours(Number($(`#pf-${f.key}`).value));
    });
    renderGpaOptions();
    fillGoalOptions();
    fillStats(); // data-stat сандары аударылған мәтіннің ішінде — қайта толтырамыз
    createCharts();
    renderPomoHint(); // енгізілген мәндерді өшірмей, тек мәтінді жаңартамыз
    ciMsg.textContent = "";
    if (!aiBtn.disabled) aiOut.hidden = true; // ескі тілдегі AI кеңесін жасырамыз
    refreshAll();
  });
  // Тақырып ауысқанда графиктерді жаңа түстермен қайта саламыз
  document.addEventListener("themechange", () => { createCharts(); updateCharts(); });

  // Іске қосу
  ciDate.value = todayISO;
  MODEL_FEATURES.forEach(f => { $(`#pf-${f.key}-out`).textContent = fmtHours(Number($(`#pf-${f.key}`).value)); });
  renderGpaOptions();
  fillStats();
  createCharts();
  fillCheckin();
  refreshAll();
}

/* ---------- 6. AI-КЕҢЕСШІ (ЧАТ-БОТ) ---------- */
// Жүйелік нұсқау (system prompt) ағымдағы тілде — i18n.js: as_system

// Демо режимге арналған дайын жауаптар (API кілті жоқ кезде).
// Кілт сөздер үш тілде — сұрақ кез келген тілде танылады, жауап ағымдағы тілде беріледі (i18n.js: ans_*).
const OFFLINE_ANSWERS = [
  { keys: ["емтихан", "экзамен", "сессия", "тест", "exam", "test", "midterm", "final"], answer: "ans_exam" },
  { keys: ["кейінге қалдыр", "прокрастинац", "созбалаң", "кешіктір", "откладыва", "procrastinat", "put off", "postpone"], answer: "ans_procr" },
  { keys: ["pomodoro", "помодоро", "таймер", "timer"], answer: "ans_pomo" },
  { keys: ["мотивац", "ынта", "жалқау", "ерінш", "құлшыныс", "лень", "ленюсь", "motivat", "lazy"], answer: "ans_motiv" },
  { keys: ["ұйқы", "ұйықта", "түнде", "ерте тұр", "сна", "спать", "сплю", "высып", "бессон", "sleep", "insomnia", "bedtime"], answer: "ans_sleep" },
  { keys: ["стресс", "шаршад", "шаршау", "қобалж", "күйзел", "үрей", "устал", "усталост", "тревог", "выгоран", "stress", "tired", "anxi", "burnout", "overwhelm"], answer: "ans_stress" },
  { keys: ["зейін", "фокус", "телефон", "алаңда", "концентрац", "әлеуметтік желі", "инстаграм", "тикток", "отвлека", "соцсет", "focus", "distract", "phone", "concentrat", "social media", "instagram", "tiktok"], answer: "ans_focus" },
  { keys: ["жоспар", "кесте", "уақыт", "эйзенхауэр", "басымдық", "дедлайн", "үлгермей", "план", "расписан", "время", "приоритет", "не успева", "plan", "schedul", "time", "eisenhower", "priorit", "deadline"], answer: "ans_plan" },
  { keys: ["оқу", "оқы", "сабақ", "үй жұмыс", "есте сақта", "конспект", "gpa", "баға", "өнімді", "студент", "учеб", "учит", "запомин", "оценк", "продуктив", "study", "learn", "memor", "grade", "productiv", "student"], answer: "ans_study" },
  { keys: ["рахмет", "рақмет", "спасибо", "благодар", "thanks", "thank you"], answer: "ans_thanks" },
  { keys: ["сәлем", "салем", "привет", "здравств", "қайырлы", "hello", "hi there", "good morning"], answer: "ans_hello" }
];
const DATA_KEYS = ["дерек", "статистик", "зерттеу", "талдау", "сандар", "дәлел", "данны", "исследов", "аналитик", "цифр", "data", "statistic", "research", "analytics", "numbers", "evidence"];

// Талдау деректерінен алынған қорытындылар (чат-бот деректерге сүйеніп жауап беруі үшін)
function dataFactsText() {
  if (!STUDENTS.length) return "";
  const i = computeInsights();
  const f = Object.fromEntries(["effStudy", "effSocial", "avgScreen", "avgStudy", "scoreScreenHigh", "scoreScreenLow",
    "scoreSleepLow", "scoreSleepOk", "scoreMentalHigh", "scoreMentalLow"].map(k => [k, fmt(i[k])]));
  return t("data_facts", { ...f, count: i.count, rStudy: fmt(i.rStudy, 2) });
}

function offlineReply(text) {
  const q = text.toLowerCase();
  if (DATA_KEYS.some(k => q.includes(k)) && STUDENTS.length) return dataFactsText() + t("data_more");
  const rule = OFFLINE_ANSWERS.find(r => r.keys.some(k => q.includes(k)));
  return t(rule ? rule.answer : "ans_offtopic");
}

// Қарапайым форматтау: **қалың** мәтін және жаңа жол
const formatMessage = text => escapeHTML(text).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");

function initAssistant() {
  const box = $("#chat-messages");
  const form = $("#chat-form");
  const input = $("#chat-input");
  const sendBtn = $("#chat-send");
  const chips = $$(".chip");
  const status = $("#ai-status");
  const history = []; // API-ға жіберілетін диалог тарихы
  let busy = false;

  // Жүйелік нұсқау ағымдағы тілде + талдау деректерінің қорытындылары (AI деректерге сүйенсін)
  const systemPrompt = () => t("as_system") + (STUDENTS.length ? t("as_system_data") + dataFactsText() : "");

  function renderStatus() {
    if (!API_KEY) {
      status.textContent = t("as_demo");
      status.classList.add("demo");
      status.title = t("as_demo_t");
    } else {
      status.textContent = t("as_on", { p: AI_PROVIDER === "gemini" ? "Gemini" : "Claude" });
    }
  }
  renderStatus();

  // Ағымдағы тілдегі дауыс браузерде бар болса, жауапты дауыстап оқуға болады
  let voice = null;
  const pickVoice = () => {
    const voices = window.speechSynthesis?.getVoices() || [];
    voice = voices.find(v => v.lang.toLowerCase().startsWith(LANG)) || null;
  };
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  function addMessage(role, text, isError = false) {
    const el = document.createElement("div");
    el.className = `msg ${role}${isError ? " error" : ""}`;
    const time = new Date().toLocaleTimeString(LANGS[LANG].locale, { hour: "2-digit", minute: "2-digit" });
    el.innerHTML = `${formatMessage(text)}<span class="msg-time">${time}</span>`;
    if (role === "bot" && !isError && voice) {
      const v = voice; // хабарлама қай тілде жазылса, сол дауыспен оқылады
      const sp = document.createElement("button");
      sp.type = "button"; sp.className = "speak-btn"; sp.textContent = t("as_listen");
      sp.addEventListener("click", () => {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text.replace(/\*\*/g, "").replace(/[•]/g, ""));
        u.voice = v; u.lang = v.lang;
        speechSynthesis.speak(u);
      });
      el.appendChild(sp);
    }
    box.appendChild(el);
    box.scrollTop = box.scrollHeight;
    return el;
  }

  function showTyping() {
    const el = document.createElement("div");
    el.className = "msg bot typing-msg";
    el.innerHTML = `<span class="typing" aria-hidden="true"><i></i><i></i><i></i></span> ${t("as_typing")}`;
    box.appendChild(el);
    box.scrollTop = box.scrollHeight;
    return el;
  }

  const setBusy = value => {
    busy = value;
    sendBtn.disabled = value;
    chips.forEach(c => { c.disabled = value; });
  };

  async function send(rawText) {
    const text = rawText.trim();
    if (!text || busy) return;
    setBusy(true);
    input.value = "";
    addMessage("user", text);
    history.push({ role: "user", content: text });
    const typing = showTyping();

    try {
      // Соңғы 11 хабарлама (тарих әрқашан пайдаланушы хабарламасынан басталады)
      const reply = await callAI(systemPrompt(), history.slice(-11), 800);
      history.push({ role: "assistant", content: reply });
      typing.remove();
      addMessage("bot", reply);
    } catch (err) {
      if (err.code === "NO_KEY") {
        await wait(700 + Math.random() * 600); // «жазып жатыр…» әсері
        const reply = offlineReply(text);
        history.push({ role: "assistant", content: reply });
        typing.remove();
        addMessage("bot", reply);
      } else {
        history.pop(); // сәтсіз сұрақты тарихтан алып тастаймыз
        typing.remove();
        addMessage("bot", `⚠️ ${err.message}`, true);
      }
    } finally {
      setBusy(false);
      input.focus();
    }
  }

  form.addEventListener("submit", e => { e.preventDefault(); send(input.value); });
  chips.forEach(chip => chip.addEventListener("click", () => send(chip.textContent)));

  // Дауыспен сұрау (Web Speech API, қазақ тілі) — браузер қолдаса ғана көрінеді
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    const mic = document.createElement("button");
    mic.type = "button"; mic.className = "mic-btn"; mic.textContent = "🎤";
    const micLabel = () => { mic.title = `${t("as_mic_t")} (${LANGS[LANG].name})`; mic.setAttribute("aria-label", t("as_mic_t")); };
    micLabel();
    document.addEventListener("langchange", micLabel);
    form.insertBefore(mic, sendBtn);
    let rec = null;
    mic.addEventListener("click", () => {
      if (rec) { rec.stop(); return; }
      rec = new SR();
      rec.lang = LANGS[LANG].locale; rec.interimResults = true;
      let sent = false;
      rec.onresult = e => {
        const text = [...e.results].map(r => r[0].transcript).join("");
        input.value = text;
        if (e.results[e.results.length - 1].isFinal && !sent) { sent = true; send(text); }
      };
      rec.onerror = e => addMessage("bot", t(e.error === "not-allowed" ? "as_mic_denied" : "as_mic_fail"), true);
      rec.onend = () => { rec = null; mic.classList.remove("listening"); };
      mic.classList.add("listening");
      rec.start();
    });
  }

  let greeting = addMessage("bot", t("as_greet"));

  // Тіл ауысқанда: күй белгісі, дауыс; әңгіме әлі басталмаса — сәлемдесу жаңа тілде
  document.addEventListener("langchange", () => {
    renderStatus();
    pickVoice();
    if (!history.length && greeting && box.children.length === 1) {
      greeting.remove();
      greeting = addMessage("bot", t("as_greet"));
    }
  });
}

/* ---------- 7. БАЙЛАНЫС ФОРМАСЫ ---------- */
function initContactForm() {
  const form = $("#contact-form");
  const msg = $("#contact-msg");
  const show = (text, type) => { msg.textContent = text; msg.className = `form-msg ${type}`; };

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim()
    };
    if (data.name.length < 2) { show(t("c_err_name"), "error"); form.name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { show(t("c_err_email"), "error"); form.email.focus(); return; }
    if (data.message.length < 10) { show(t("c_err_msg"), "error"); form.message.focus(); return; }

    const btn = $("button[type=submit]", form);
    btn.disabled = true;
    try {
      if (CONTACT_ENDPOINT) {
        const res = await fetch(CONTACT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error();
        show(t("c_sent", { name: data.name }), "success");
      } else {
        const saved = store.get("sf_contacts", []);
        saved.push({ ...data, date: new Date().toISOString() });
        store.set("sf_contacts", saved);
        show(t("c_saved", { name: data.name }), "success");
      }
      form.reset();
    } catch {
      show(t("c_fail"), "error");
    } finally {
      btn.disabled = false;
    }
  });
  document.addEventListener("langchange", () => { msg.textContent = ""; msg.className = "form-msg"; });
}

/* ---------- ІСКЕ ҚОСУ ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNav();
  initMediaFallbacks();
  initMusicPlayer();

  const page = document.body.dataset.page;
  if (page === "planner") { initTodo(); initClasses(); initPlanner(); initPomodoro(); }
  if (page === "analytics") initAnalytics();
  if (page === "assistant") initAssistant();
  if (page === "about") initContactForm();
});
