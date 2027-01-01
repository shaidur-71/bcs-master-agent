const state = {
  data: null,
  currentView: "dashboard",
  selectedWeek: 1,
  selectedDay: 1,
  activeExam: null,
  activeQIdx: 0,
  instantCheckEnabled: false,
  patternTab: "preli",
  tricksFilter: "All",
  studyFilterImp: "All",
  intelCategory: "All",
  syncingOnline: false,
  writtenSubject: "All",
  writtenSelectedId: null,
  writtenUseCustom: false,
  writtenUploadDataUrl: "",
  writtenUploadFilename: "",
  writtenTypedAnswer: "",
  writtenSubmitting: false,
  writtenLastChatPrompt: "",
  writtenLastImagePath: "",
  writtenLastError: "",
  editingQuestionId: null,
  editingBookId: null,
  editingStrategyId: null,
  _syllabusTab: "preli",
  _highlightSubject: "",
  _shelfSelectedSubject: "",
  _animateNextRender: false,
  _introOpen: true,
  _introReady: false,
  _introOpening: false,
  _searchOpen: false,
};

const ICON_PATHS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  square: '<rect x="4" y="4" width="16" height="16" rx="2"/>',
  checkSquare: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  book: '<path d="M4 19.5V5.5A1.5 1.5 0 0 1 5.5 4H19v16H5.5a1.5 1.5 0 0 1-1.5-1.5Z"/><path d="M12 4v16"/>',
  zap: '<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
  alert: '<path d="m12 9 0 4"/><path d="M12 17h.01"/><path d="M10.3 3.9 1.8 18.5A2 2 0 0 0 3.5 21h17a2 2 0 0 0 1.7-2.5L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
  sliders: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/>',
};

function icon(name, size = 15) {
  const path = ICON_PATHS[name] || "";
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

const VIEW_META = {
  dashboard: { kicker: "", title: "প্রথম পাতা", subtitle: "" },
  agent: { kicker: "মেন্টর", title: "অগ্রগতি ট্র্যাকার", subtitle: "" },
  intel: { kicker: "আপডেট", title: "অনলাইন সিঙ্ক", subtitle: "" },
  study: { kicker: "পাঠ্যসূচি", title: "৬-দিনের পাঠ", subtitle: "" },
  syllabus: { kicker: "সিলেবাস", title: "পূর্ণ সিলেবাস (২০০ + ৯০০)", subtitle: "" },
  exam: { kicker: "পরীক্ষা", title: "এক্সাম সেন্টার (-০.৫০)", subtitle: "" },
  written: { kicker: "লিখিত", title: "লিখিত ল্যাব (৯০০)", subtitle: "" },
  mistakes: { kicker: "রিভিশন", title: "ভুল নোটবুক", subtitle: "" },
  patterns: { kicker: "বিশ্লেষণ", title: "প্রশ্নের ধাঁচ", subtitle: "" },
  books: { kicker: "গ্রন্থাগার", title: "বই হাব", subtitle: "" },
  tricks: { kicker: "নোট", title: "ট্রিক ও নোট", subtitle: "" },
};

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function bnNum(val) {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(val).replace(/\d/g, (d) => digits[Number(d)]);
}

function bnImpLabel(imp) {
  if (imp === "Most Important") return "অতি গুরুত্বপূর্ণ";
  if (imp === "Important") return "গুরুত্বপূর্ণ";
  return "প্রাসঙ্গিক";
}

function bnStatusLabel(st) {
  if (st === "Strong") return "ভালো অবস্থান";
  if (st === "Needs Focus") return "মনোযোগ দরকার";
  if (st === "In Progress") return "চলমান";
  if (st === "Not Started") return "শুরু হয়নি";
  return st;
}

function bnPriorityLabel(p) {
  if (p === "Urgent") return "জরুরি";
  if (p === "High") return "উচ্চ অগ্রাধিকার";
  if (p === "Routine") return "নিয়মিত";
  return p;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add("hidden"), 3000);
}

function impBadge(imp) {
  const cls = imp === "Most Important" ? "badge-most" : imp === "Important" ? "badge-imp" : "badge-rel";
  return `<span class="badge ${cls}">${bnImpLabel(imp)}</span>`;
}

function statusBadge(st) {
  const cls = st === "Strong" ? "badge-ok" : st === "Needs Focus" ? "badge-most" : st === "In Progress" ? "badge-imp" : "badge-neutral";
  return `<span class="badge ${cls}">${escapeHtml(bnStatusLabel(st))}</span>`;
}

function progressBar(pct, label = "অগ্রগতি") {
  const safe = Math.max(0, Math.min(100, Number(pct) || 0));
  return `<div class="progress-track" role="progressbar" aria-label="${escapeHtml(label)}" aria-valuenow="${safe}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="transform:scaleX(${(safe / 100).toFixed(4)})"></div></div>`;
}

function updateThemeButton() {
  const isDark = document.body.classList.contains("theme-dark");
  const iconEl = document.getElementById("themeToggleIcon");
  const labelEl = document.getElementById("themeToggleLabel");
  if (iconEl) iconEl.innerHTML = icon(isDark ? "sun" : "moon", 14);
  if (labelEl) labelEl.textContent = isDark ? "লাইট" : "ডার্ক";
}

function updateEditionDate() {
  const el = document.getElementById("editionDateLabel");
  if (!el) return;
  try {
    el.textContent = new Intl.DateTimeFormat("bn-BD", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
  } catch {
    el.textContent = new Date().toLocaleDateString();
  }
}

function setMobileNavOpen(open) {
  const wrap = document.getElementById("primaryNavWrap");
  const backdrop = document.getElementById("navBackdrop");
  const btn = document.getElementById("mobileNavOpenBtn");
  if (!wrap || !backdrop) return;
  wrap.classList.toggle("open", open);
  backdrop.classList.toggle("hidden", !open);
  if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
}

/* ---------------- INLINE SVG EXAM SCORE TREND CHART ---------------- */
function renderScoreTrendChart() {
  const attempts = [...(state.data.attempts || [])].reverse().slice(-12);
  const w = 680, h = 190, padL = 44, padR = 18, padT = 18, padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const yFor = (pct) => padT + plotH * (1 - Math.max(0, Math.min(100, pct)) / 100);
  const cutoffY = yFor(60);

  const gridLines = [0, 25, 50, 75, 100].map((v) => {
    const y = yFor(v);
    return `<line class="trend-grid-line" x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" /><text class="trend-label" x="${padL - 8}" y="${y + 4}" text-anchor="end">${bnNum(v)}%</text>`;
  }).join("");

  if (!attempts.length) {
    return `
      <div class="trend-chart-wrap">
        <svg class="trend-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="পরীক্ষার স্কোর ট্রেন্ড চার্ট — এখনো কোনো পরীক্ষা নেই">
          ${gridLines}
          <line class="trend-cutoff-line" x1="${padL}" y1="${cutoffY}" x2="${w - padR}" y2="${cutoffY}" />
          <text class="trend-label trend-label-cutoff" x="${w - padR}" y="${cutoffY - 6}" text-anchor="end">কাট-অফ ৬০% (১২০/২০০)</text>
        </svg>
        <p class="trend-empty-note">পরীক্ষা দিলে গ্রাফ দেখাবে</p>
      </div>
    `;
  }

  const pts = attempts.map((a, idx) => {
    const pct = a.max_score ? Math.round((a.net_score / a.max_score) * 100) : 0;
    const x = attempts.length === 1 ? padL + plotW / 2 : padL + (plotW * idx) / (attempts.length - 1);
    return { x, y: yFor(pct), pct, label: `#${bnNum(idx + 1)}`, title: `${a.exam_title}: ${bnNum(a.net_score)}/${bnNum(a.max_score)} (${bnNum(pct)}%)` };
  });
  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return `
    <div class="trend-chart-wrap">
      <svg class="trend-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="সাম্প্রতিক পরীক্ষার শতাংশ গ্রাফ">
        ${gridLines}
        <line class="trend-cutoff-line" x1="${padL}" y1="${cutoffY}" x2="${w - padR}" y2="${cutoffY}" />
        <text class="trend-label trend-label-cutoff" x="${w - padR}" y="${cutoffY - 6}" text-anchor="end">কাট-অফ ৬০% (১২০/২০০)</text>
        ${pts.length > 1 ? `<path class="trend-data-line" d="${pathD}" />` : ""}
        ${pts.map((p) => `<g><title>${escapeHtml(p.title)}</title><circle class="trend-dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" /><text class="trend-label" x="${p.x.toFixed(1)}" y="${h - 12}" text-anchor="middle">${p.label}</text></g>`).join("")}
      </svg>
    </div>
  `;
}

/* ---------------- GLOBAL SEARCH MODAL ---------------- */
function openSearchModal() {
  state._searchOpen = true;
  const modal = document.getElementById("searchModal");
  const input = document.getElementById("globalSearchInput");
  if (!modal) return;
  modal.classList.remove("hidden");
  renderSearchResults("");
  if (input) {
    input.value = "";
    setTimeout(() => input.focus(), 40);
  }
}

function closeSearchModal() {
  state._searchOpen = false;
  const modal = document.getElementById("searchModal");
  if (modal) modal.classList.add("hidden");
}

function renderSearchResults(query) {
  const box = document.getElementById("searchResults");
  const meta = document.getElementById("searchMetaText");
  if (!box || !state.data) return;
  const q = (query || "").trim().toLowerCase();
  if (!q) {
    meta.textContent = "";
    box.innerHTML = "";
    return;
  }

  const hits = [];
  for (const it of getAllStudyItems()) {
    if (`${it.subject} ${it.topic} ${it.partTitle} ${it.notes}`.toLowerCase().includes(q)) {
      hits.push({ kind: "পাঠ", title: it.partTitle, sub: `${it.subject} · সপ্তাহ ${bnNum(it.week)}, দিন ${bnNum(it.day)}`, action: `closeSearchModal(); openStudyDay(${it.week}, ${it.day})` });
    }
  }
  for (const mq of state.data.questions) {
    if (`${mq.subject} ${mq.topic} ${mq.question} ${mq.correctReason}`.toLowerCase().includes(q)) {
      hits.push({ kind: "MCQ", title: mq.question, sub: `${mq.subject} · ${mq.topic}`, action: `closeSearchModal(); beginExam({ type: 'search', title: 'খুঁজে পাওয়া প্রশ্ন অনুশীলন', questions: state.data.questions.filter(x => x.id === '${mq.id}') })` });
    }
  }
  for (const s of state.data.fullPreliSyllabus || []) {
    for (const tp of s.topics || []) {
      if (`${s.subject} ${tp.name}`.toLowerCase().includes(q)) {
        hits.push({ kind: "সিলেবাস", title: tp.name, sub: `${s.subject} (${bnNum(s.marks)} নম্বর)`, action: `closeSearchModal(); openSyllabusSubject('${escapeHtml(s.subject)}')` });
      }
    }
  }
  for (const b of state.data.bookRecommendations || []) {
    if (`${b.subject} ${b.bookName} ${b.publisher} ${b.whyUse}`.toLowerCase().includes(q)) {
      hits.push({ kind: "বই", title: b.bookName, sub: `${b.subject} · ${b.publisher}`, action: `closeSearchModal(); switchView('books')` });
    }
  }
  for (const t of state.data.tricksVault || []) {
    if (`${t.subject} ${t.title} ${t.trick} ${t.detail}`.toLowerCase().includes(q)) {
      hits.push({ kind: "ট্রিক", title: t.title, sub: `${t.subject} · ${t.trick}`, action: `closeSearchModal(); switchView('tricks')` });
    }
  }

  meta.textContent = `${bnNum(hits.length)}টি ফলাফল`;
  box.innerHTML = hits.length
    ? hits.slice(0, 24).map((h) => `
      <button type="button" class="search-hit" onclick="${h.action}">
        <div class="row-between">
          <span class="badge badge-rel">${h.kind}</span>
          <span class="muted text-sm">${escapeHtml(h.sub)}</span>
        </div>
        <div class="search-hit-title">${escapeHtml(h.title)}</div>
      </button>
    `).join("")
    : `<p class="muted">‘${escapeHtml(query)}’ সম্পর্কিত কোনো ফলাফল পাওয়া যায়নি।</p>`;
}

/* ---------------- INTERACTIVE 3D BOOK-SHELF INTRO ---------------- */
function setShelfProgress(pct, statusText) {
  const bar = document.getElementById("shelfProgressBar");
  const fill = document.getElementById("shelfProgressFill");
  const status = document.getElementById("shelfStatusText");
  const safe = Math.max(0, Math.min(100, pct));
  if (bar) bar.setAttribute("aria-valuenow", String(safe));
  if (fill) fill.style.transform = `scaleX(${(safe / 100).toFixed(4)})`;
  if (status && statusText) status.textContent = statusText;
}

function openHeroBook() {
  if (!state._introOpen || state._introOpening) return;
  state._introOpening = true;
  const book = document.getElementById("heroBookBtn");
  const status = document.getElementById("shelfStatusText");
  if (status) status.textContent = "বই খোলা হচ্ছে…";
  if (book) {
    book.classList.add("pulled");
    requestAnimationFrame(() => book.classList.add("opening"));
  }
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(closeShelfIntro, prefersReduced ? 120 : 940);
}

function closeShelfIntro() {
  state._introOpen = false;
  state._introOpening = false;
  const overlay = document.getElementById("shelfIntro");
  if (overlay) overlay.classList.add("closing");
  document.body.classList.remove("intro-locked");
}

function replayShelfIntro() {
  state._introOpen = true;
  state._introOpening = false;
  const overlay = document.getElementById("shelfIntro");
  const book = document.getElementById("heroBookBtn");
  if (book) { book.classList.remove("opening"); book.classList.add("pulled"); }
  if (overlay) overlay.classList.remove("closing");
  document.body.classList.add("intro-locked");
  setShelfProgress(100, "প্রস্তুত");
  const openBtn = document.getElementById("openBookBtn");
  if (openBtn) openBtn.focus();
}

function initShelfIntro() {
  const spines = document.querySelectorAll(".book-spine");
  const caption = document.getElementById("shelfCaption");
  const subjectBtn = document.getElementById("shelfSubjectBtn");
  const heroBook = document.getElementById("heroBookBtn");
  const openBtn = document.getElementById("openBookBtn");
  const skipBtn = document.getElementById("skipIntroBtn");
  const replayBtn = document.getElementById("replayIntroBtn");
  const footerReplay = document.getElementById("footerReplayBtn");

  spines.forEach((sp) => {
    const showInfo = () => {
      if (caption) caption.textContent = `${sp.dataset.subject} (${sp.dataset.marks}) — ${sp.dataset.desc}`;
    };
    sp.addEventListener("mouseenter", showInfo);
    sp.addEventListener("focus", showInfo);
    sp.addEventListener("click", () => {
      spines.forEach((x) => x.classList.remove("selected"));
      sp.classList.add("selected");
      showInfo();
      state._shelfSelectedSubject = sp.dataset.subject || "";
      if (subjectBtn && state._shelfSelectedSubject) {
        subjectBtn.textContent = `${state._shelfSelectedSubject} কুইজ`;
        subjectBtn.classList.remove("hidden");
      }
      if (state.data && state._shelfSelectedSubject) {
        setShelfProgress(100, `${state._shelfSelectedSubject} (${sp.dataset.marks})`);
      }
    });
  });

  if (subjectBtn) {
    subjectBtn.addEventListener("click", () => {
      const subj = state._shelfSelectedSubject;
      closeShelfIntro();
      if (subj) startAgentRecoveryQuiz(subj);
    });
  }
  if (heroBook) heroBook.addEventListener("click", openHeroBook);
  if (openBtn) openBtn.addEventListener("click", openHeroBook);
  if (skipBtn) skipBtn.addEventListener("click", closeShelfIntro);
  if (replayBtn) replayBtn.addEventListener("click", replayShelfIntro);
  if (footerReplay) footerReplay.addEventListener("click", replayShelfIntro);
}

/* ---------------- API HELPERS ---------------- */
async function apiGet(url) {
  const res = await fetch(url);
  return res.json();
}
async function apiPost(url, payload) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  return res.json();
}

async function bootstrap() {
  setShelfProgress(28, "ডেটাবেজ ও সিলেবাস লোড হচ্ছে…");
  try {
    state.data = await apiGet("/api/bootstrap");
  } catch {
    setShelfProgress(100, "সার্ভার সংযোগে সমস্যা — সরাসরি ডেস্কে যেতে ক্লিক করুন");
    showToast("সার্ভার লোড করতে সমস্যা হয়েছে");
    return;
  }

  setShelfProgress(72, "১৪২+ প্রশ্ন ও লিখিত রুব্রিক সাজানো হচ্ছে…");
  const mode = state.data.settings.student_mode || "normal";
  document.getElementById("studentModeSelect").value = mode;

  const savedTheme = state.data.settings.theme;
  document.body.classList.toggle("theme-dark", savedTheme === "dark");
  document.body.classList.toggle("theme-light", savedTheme !== "dark");
  updateThemeButton();
  updateTopStats();
  renderCurrentView();
  startReminderLoop();

  setTimeout(() => {
    state._introReady = true;
    const book = document.getElementById("heroBookBtn");
    if (book) book.classList.add("pulled");
    setShelfProgress(100, "প্রস্তুত");
  }, 240);
}

function getAllStudyItems() {
  const list = [];
  for (const w of state.data.curriculum) {
    for (const d of w.days) {
      for (const item of d.items) list.push({ ...item, week: w.week, day: d.day });
    }
  }
  return list;
}

function updateTopStats() {
  const allItems = getAllStudyItems();
  const doneCount = allItems.filter((it) => state.data.progress[it.id]).length;
  const rep = state.data.agentReport || {};
  const unreadIntel = (state.data.onlineIntel || []).filter((x) => !x.is_read).length;

  document.getElementById("topStreak").textContent = `${bnNum(rep.streakDays || 0)} দিন`;
  document.getElementById("topTopicsDone").textContent = `${bnNum(doneCount)} / ${bnNum(allItems.length)}`;
  document.getElementById("topPredictedScore").textContent = `${bnNum(rep.predictedScore || 0)} / ২০০`;
  document.getElementById("mistakeCountBadge").textContent = bnNum(state.data.wrongQuestions.length);
  document.getElementById("agentActionBadge").textContent = bnNum((rep.actions || []).length);
  document.getElementById("intelUnreadBadge").textContent = bnNum(unreadIntel);
}

function openSyllabusSubject(subject) {
  state._syllabusTab = "preli";
  state._highlightSubject = subject;
  switchView("syllabus");
  setTimeout(() => {
    const target = document.querySelector(`[data-syllabus-subject="${CSS.escape(subject)}"]`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 80);
}

function switchView(view) {
  state.currentView = view;
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const active = btn.dataset.view === view;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  const meta = VIEW_META[view];
  const pageHead = document.getElementById("pageHead");
  if (pageHead) pageHead.classList.toggle("hidden", view === "dashboard");
  document.getElementById("viewKicker").textContent = meta.kicker;
  document.getElementById("viewTitle").textContent = meta.title;
  document.getElementById("viewSubtitle").textContent = meta.subtitle;
  setMobileNavOpen(false);
  state._animateNextRender = true;
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCurrentView() {
  const root = document.getElementById("contentRoot");
  if (!state.data || !root) return;
  let html = "";
  switch (state.currentView) {
    case "dashboard": html = renderDashboard(); break;
    case "agent": html = renderAgentView(); break;
    case "intel": html = renderOnlineIntelView(); break;
    case "study": html = renderStudyEngine(); break;
    case "syllabus": html = renderFullSyllabus(); break;
    case "exam": html = renderExamCenter(); break;
    case "written": html = renderWrittenLab(); break;
    case "mistakes": html = renderMistakeNotebook(); break;
    case "patterns": html = renderPatterns(); break;
    case "books": html = renderBooks(); break;
    case "tricks": html = renderTricksAndNotes(); break;
  }
  const cls = state._animateNextRender ? "container view-shell" : "container";
  state._animateNextRender = false;
  root.innerHTML = `<div class="${cls}">${html}</div>`;
}

/* ---------------- REMINDER LOOP ---------------- */
let _reminderTimer = null;
function startReminderLoop() {
  if (_reminderTimer) clearInterval(_reminderTimer);
  checkAndFireReminder();
  _reminderTimer = setInterval(checkAndFireReminder, 30000);
}
async function checkAndFireReminder() {
  if (!state.data || !state.data.settings) return;
  const s = state.data.settings;
  if (s.desktop_notify_enabled !== "1") return;
  const now = new Date();
  const todayStr = now.toISOString().slice(0, 10);
  if (s.last_reminded_date === todayStr) return;
  const [rh, rm] = (s.reminder_time || "20:00").split(":").map(Number);
  if (now.getHours() * 60 + now.getMinutes() >= (rh || 20) * 60 + (rm || 0)) {
    const rep = state.data.agentReport;
    const msg = rep.actions && rep.actions[0] ? rep.actions[0].title : `সপ্তাহ ${bnNum(rep.nextWeek)}, দিন ${bnNum(rep.nextDay)} এর মাইক্রো-পাঠ বাকি আছে`;
    await apiPost("/api/agent/notify", { title: "BCS Master Agent Reminder", message: msg, markRemindedToday: true });
    state.data.settings.last_reminded_date = todayStr;
    showToast(`রিমাইন্ডার: ${msg}`);
  }
}
async function testWindowsReminder() {
  const rep = state.data.agentReport;
  const msg = rep.actions && rep.actions[0] ? rep.actions[0].title : `সপ্তাহ ${bnNum(rep.nextWeek)}, দিন ${bnNum(rep.nextDay)} পড়ার সময় হয়েছে`;
  await apiPost("/api/agent/notify", { title: "BCS & PSC Mentor Agent", message: msg, markRemindedToday: false });
  showToast("ডেস্কটপ নোটিফিকেশন পাঠানো হয়েছে");
}

/* ---------------- AGENT ACTIONS ---------------- */
function runAgentAction(idx) {
  const act = (state.data.agentReport.actions || [])[idx];
  if (!act) return;
  if (act.actionType === "weekly_exam") return startWeeklyExam(act.week || 1);
  if (act.actionType === "mistake_retest") return startMistakeRetest();
  if (act.actionType === "recovery_quiz") return startAgentRecoveryQuiz(act.subject);
  if (act.actionType === "open_study") return openStudyDay(act.week || 1, act.day || 1);
}
async function startAgentRecoveryQuiz(subject = null) {
  const url = subject ? `/api/agent/recovery-exam?subject=${encodeURIComponent(subject)}` : "/api/agent/recovery-exam";
  const res = await apiGet(url);
  if (!res.questions || !res.questions.length) return showToast("এই বিষয়ের জন্য প্রশ্ন পাওয়া যায়নি");
  beginExam({ type: "agent_recovery", title: subject ? `রিকভারি কুইজ: ${subject}` : "স্মার্ট রিকভারি মক টেস্ট", questions: res.questions });
}
async function triggerManualSync() {
  if (state.syncingOnline) return;
  state.syncingOnline = true;
  const label = document.getElementById("topSyncLabel");
  if (label) label.textContent = "সিঙ্ক হচ্ছে…";
  try {
    const res = await apiPost("/api/agent/sync-online", { force: true });
    state.data = res.bootstrap;
    updateTopStats();
    renderCurrentView();
    const added = res.syncResult ? res.syncResult.added : 0;
    showToast(added > 0 ? `অনলাইন থেকে ${bnNum(added)}টি নতুন তথ্য যুক্ত হয়েছে` : "সিঙ্ক সম্পন্ন — কোনো নতুন তথ্য নেই");
  } catch {
    showToast("ইন্টারনেট সংযোগ পাওয়া যায়নি; অফলাইন ক্যাশ চালু আছে");
  } finally {
    state.syncingOnline = false;
    const lbl = document.getElementById("topSyncLabel");
    if (lbl) lbl.textContent = "সিঙ্ক";
  }
}

/* ---------------- DASHBOARD ---------------- */
function renderDashboard() {
  const allItems = getAllStudyItems();
  const doneCount = allItems.filter((it) => state.data.progress[it.id]).length;
  const pct = allItems.length ? Math.round((doneCount / allItems.length) * 100) : 0;
  const rep = state.data.agentReport;
  const score = Math.max(0, Math.min(200, Number(rep.predictedScore) || 0));
  const gap = (120 - score).toFixed(1).replace(/\.0$/, "");
  const scoreVerdict = score >= 130 ? "নিরাপদ জোনে আছেন (১৩০+)" : score >= 120 ? "কাট-অফ অতিক্রম করেছেন (১২০+)" : `কাট-অফ লক্ষ্যমাত্রা থেকে ${bnNum(gap)} নম্বর দূরে`;

  const currentMode = state.data.settings.student_mode || "normal";
  const modeObj = state.data.studentStrategies.modes.find((m) => m.id === currentMode) || state.data.studentStrategies.modes[0];
  const weekObj = state.data.curriculum.find((w) => w.week === rep.nextWeek) || state.data.curriculum[0];
  const dayObj = weekObj.days.find((d) => d.day === rep.nextDay) || weekObj.days[0];
  const visibleItems = currentMode === "busy_ct"
    ? dayObj.items.filter((it) => it.importance === "Most Important")
    : currentMode === "exam_sprint" ? dayObj.items.slice(0, 1) : dayObj.items;
  const unreadIntel = (state.data.onlineIntel || []).filter((x) => !x.is_read).length;

  const subjectCardsHtml = (rep.subjectBreakdown || []).map((sb) => {
    const cls = sb.status === "Needs Focus" ? "needs-focus" : sb.status === "Strong" ? "strong" : "";
    return `
      <article class="subject-tile ${cls}">
        <div class="subject-tile-head">
          <div>
            <h4 class="subject-tile-title">${escapeHtml(sb.subject)}</h4>
            <p class="muted">${bnNum(sb.weight)} নম্বর · ${bnNum(sb.studyDone)}/${bnNum(sb.studyTotal)}</p>
          </div>
          ${statusBadge(sb.status)}
        </div>
        ${progressBar(sb.studyPct, sb.subject)}
        <div class="row-between">
          <span class="text-sm">${bnNum(sb.studyPct)}%${sb.accuracy !== null ? ` · সঠিকতা ${bnNum(sb.accuracy)}%` : ""}</span>
          <div class="subject-actions">
            <button type="button" class="btn btn-outline btn-sm" onclick="openSyllabusSubject('${escapeHtml(sb.subject)}')">সিলেবাস</button>
            <button type="button" class="btn btn-slate btn-sm" onclick="startAgentRecoveryQuiz('${escapeHtml(sb.subject)}')">কুইজ</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  const recentAttemptsHtml = state.data.attempts.length
    ? `<div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>পরীক্ষা</th><th>তারিখ</th><th>ফলাফল</th><th class="num">নেট (-০.৫০)</th></tr></thead>
          <tbody>
            ${state.data.attempts.slice(0, 5).map((a) => `
              <tr>
                <td><span class="text-strong">${escapeHtml(a.exam_title)}</span></td>
                <td class="muted mono">${escapeHtml(a.created_at.slice(0, 16))}</td>
                <td><span class="badge badge-ok">${bnNum(a.correct_count)}</span> <span class="badge badge-most">${bnNum(a.wrong_count)}</span></td>
                <td class="num text-strong">${bnNum(a.net_score)} / ${bnNum(a.max_score)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>`
    : `<div class="row-between mt-3"><p class="muted">কোনো পরীক্ষা দেওয়া হয়নি</p><button type="button" class="btn btn-crimson btn-sm" onclick="startDailyExam(${rep.nextWeek}, ${rep.nextDay})">পরীক্ষা দিন</button></div>`;

  return `
    <section class="broadsheet-lead-grid" aria-label="BCS front page briefing">
      <aside class="col-dispatch">
        <div>
          <h2 class="col-heading"><span>দ্রুত শুরু</span></h2>
          <div class="launch-stack mt-3">
            <button type="button" class="btn btn-crimson full-width justify-between" onclick="openStudyDay(${rep.nextWeek}, ${rep.nextDay})"><span>আজকের পাঠ</span>${icon("arrowRight", 14)}</button>
            <button type="button" class="btn btn-ink full-width justify-between" onclick="startDailyExam(${rep.nextWeek}, ${rep.nextDay})"><span>ডেইলি এক্সাম</span>${icon("fileText", 14)}</button>
            <button type="button" class="btn btn-slate full-width justify-between" onclick="startWeeklyExam(${rep.nextWeek})"><span>সাপ্তাহিক পরীক্ষা</span>${icon("clock", 14)}</button>
            <button type="button" class="btn btn-outline full-width justify-between" onclick="switchView('mistakes')"><span>ভুল নোটবুক (${bnNum(state.data.wrongQuestions.length)})</span>${icon("target", 14)}</button>
            <button type="button" class="btn btn-outline full-width justify-between" onclick="switchView('written')"><span>লিখিত খাতা</span>${icon("upload", 14)}</button>
          </div>
        </div>
        <div>
          <h2 class="col-heading"><span>রিমাইন্ডার</span></h2>
          <div class="stack-sm mt-3">
            ${rep.reminders.length ? rep.reminders.map((r) => `
              <article class="dispatch-item">
                <span class="dispatch-kicker">${r.level === "urgent" ? "জরুরি" : "রিমাইন্ডার"}</span>
                <h3 class="dispatch-title">${escapeHtml(r.title)}</h3>
              </article>
            `).join("") : `<p class="muted">নেই</p>`}
          </div>
        </div>
        <div>
          <h2 class="col-heading"><span>পরীক্ষার নিয়ম</span></h2>
          <div class="exam-blueprint-mini mt-3">
            <div class="exam-blueprint-row"><span>প্রিলি</span><strong>২০০</strong></div>
            <div class="exam-blueprint-row"><span>লিখিত</span><strong>৯০০</strong></div>
            <div class="exam-blueprint-row"><span>নেগেটিভ</span><strong>-০.৫০</strong></div>
            <div class="exam-blueprint-row"><span>কাট-অফ</span><strong>১২০+</strong></div>
            <div class="exam-blueprint-row"><span>MCQ</span><strong>${bnNum(state.data.questions.length)}</strong></div>
            <div class="exam-blueprint-row"><span>লিখিত প্রশ্ন</span><strong>${bnNum((state.data.writtenQuestions || []).length)}</strong></div>
          </div>
        </div>
      </aside>

      <article class="col-lead">
        <div class="row-between">
          <span class="section-kicker">প্রিলিমিনারি</span>
          <span class="muted mono">${escapeHtml(state.data.settings.last_online_sync_time || "—")}</span>
        </div>
        <h1 class="lead-headline">প্রস্তুতি স্কোর</h1>
        <div class="lead-score-panel">
          <span class="lead-score-number">${bnNum(score)}</span>
          <span class="lead-score-denom">/ ২০০</span>
          <span class="badge ${score >= 120 ? "badge-ok" : "badge-most"}">${escapeHtml(scoreVerdict)}</span>
        </div>
        <div class="gauge-box">
          <div class="gauge-meta">
            <span class="text-strong">কাট-অফ ১২০</span>
            <span>নিরাপদ ১৩০+</span>
          </div>
          <div class="bullet-gauge" role="progressbar" aria-label="প্রিলিমিনারি প্রস্তুতি স্কোর" aria-valuenow="${score}" aria-valuemin="0" aria-valuemax="200">
            <div class="bullet-zone bullet-zone-1" aria-hidden="true"></div>
            <div class="bullet-zone bullet-zone-2" aria-hidden="true"></div>
            <div class="bullet-fill" style="transform:scaleX(${(score / 200).toFixed(4)})"></div>
            <div class="bullet-marker" style="left:60%" title="কাট-অফ ১২০" aria-hidden="true"></div>
          </div>
          <div class="bullet-ticks" aria-hidden="true">
            <span class="bullet-tick bullet-tick-0">০</span>
            <span class="bullet-tick bullet-tick-80">৮০</span>
            <span class="bullet-tick bullet-tick-120">১২০ কাট-অফ</span>
            <span class="bullet-tick bullet-tick-160">১৬০</span>
            <span class="bullet-tick bullet-tick-200">২০০</span>
          </div>
        </div>
        <div class="row-wrap mt-2">
          <button type="button" class="btn btn-crimson btn-lg" onclick="startAgentRecoveryQuiz()">রিকভারি টেস্ট</button>
          <button type="button" class="btn btn-ink btn-lg" onclick="switchView('agent')">মেন্টর</button>
          <button type="button" class="btn btn-outline btn-lg" onclick="switchView('syllabus')">সিলেবাস</button>
        </div>
        <div class="lead-priority-grid">
          ${rep.actions.slice(0, 2).map((a, idx) => `
            <article class="lead-priority-card">
              <div class="row-between">
                <span class="dispatch-kicker">${escapeHtml(bnPriorityLabel(a.priority))}</span>
                <button type="button" class="btn btn-crimson btn-sm" onclick="runAgentAction(${idx})">${escapeHtml(a.buttonText)}</button>
              </div>
              <h3 class="dispatch-title">${escapeHtml(a.title)}</h3>
            </article>
          `).join("")}
        </div>
      </article>

      <aside class="col-opinion">
        <div>
          <h2 class="col-heading"><span>আজকের পাঠ</span><span class="muted">স${bnNum(rep.nextWeek)} · দি${bnNum(rep.nextDay)}</span></h2>
          <div class="stack-sm mt-3">
            ${visibleItems.map((it) => `
              <article class="dispatch-item">
                <div class="row-between">
                  <span class="dispatch-kicker slate">${escapeHtml(it.subject)}</span>
                  ${impBadge(it.importance)}
                </div>
                <h3 class="dispatch-title">${escapeHtml(it.partTitle)}</h3>
                <div class="row-between">
                  <span class="muted">${bnNum(it.minutes)} মি.</span>
                  <button type="button" class="btn btn-outline btn-sm" onclick="openStudyDay(${rep.nextWeek}, ${rep.nextDay})">${state.data.progress[it.id] ? "সম্পন্ন" : "পড়ুন"}</button>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </aside>
    </section>

    <section class="kpi-ribbon" aria-label="পড়ার সারসংক্ষেপ">
      <div class="kpi-cell"><span class="kpi-label">অগ্রগতি</span><span class="kpi-num accent">${bnNum(pct)}%</span><span class="kpi-foot">${bnNum(doneCount)} / ${bnNum(allItems.length)}</span></div>
      <div class="kpi-cell"><span class="kpi-label">স্ট্রিক</span><span class="kpi-num">${bnNum(rep.streakDays)} দিন</span><span class="kpi-foot">আজ ${bnNum(rep.todayActionsCount)}টি</span></div>
      <div class="kpi-cell"><span class="kpi-label">ভুল বাকি</span><span class="kpi-num">${bnNum(state.data.wrongQuestions.length)}</span></div>
      <div class="kpi-cell"><span class="kpi-label">নতুন আপডেট</span><span class="kpi-num">${bnNum(unreadIntel)}</span></div>
    </section>

    <section class="section-block">
      <div class="section-bar">
        <h2 class="section-title">বিষয়সমূহ</h2>
        <button type="button" class="btn btn-ink" onclick="switchView('agent')">বিশ্লেষণ ${icon("arrowRight", 14)}</button>
      </div>
      <div class="subject-grid">${subjectCardsHtml}</div>
    </section>

    <section class="section-block">
      <div class="section-bar">
        <h2 class="section-title">পরীক্ষার ফলাফল</h2>
        <button type="button" class="btn btn-outline" onclick="switchView('exam')">এক্সাম সেন্টার ${icon("arrowRight", 14)}</button>
      </div>
      <div class="card stack-sm">
        ${renderScoreTrendChart()}
        ${recentAttemptsHtml}
      </div>
    </section>
  `;
}

/* ---------------- MENTOR & AGENT VIEW ---------------- */
function renderAgentView() {
  const rep = state.data.agentReport;
  const s = state.data.settings;
  return `
    <div class="stack-md">
      <div class="grid-3">
        <div class="card card-accent"><span class="muted">বর্তমান প্রস্তুতি স্কোর (২০০-তে)</span><div class="kpi-num accent mt-2">${bnNum(rep.predictedScore)} / ২০০</div><p class="muted mt-2">১০টি বিষয়ের অগ্রগতি ও সঠিকতা থেকে হিসাবকৃত</p></div>
        <div class="card card-slate"><span class="muted">নিয়মিত স্টাডি স্ট্রিক</span><div class="kpi-num mt-2">${bnNum(rep.streakDays)} দিন</div><p class="muted mt-2">আজকের লগকৃত সেশন: ${bnNum(rep.todayActionsCount)}টি</p></div>
        <div class="card"><span class="muted">পরবর্তী লক্ষ্য</span><div class="kpi-num mt-2">সপ্তাহ ${bnNum(rep.nextWeek)}, দিন ${bnNum(rep.nextDay)}</div><div class="mt-3"><button type="button" class="btn btn-crimson" onclick="openStudyDay(${rep.nextWeek}, ${rep.nextDay})">পড়া শুরু করুন ${icon("arrowRight", 14)}</button></div></div>
      </div>

      <section class="card stack-sm">
        <div class="card-header"><div><h3 class="card-title">পরীক্ষার স্কোর ট্রেন্ড (বনাম ১২০ কাট-অফ)</h3><p class="muted">সাম্প্রতিক ১২টি পরীক্ষার শতাংশ হিসাব</p></div></div>
        ${renderScoreTrendChart()}
      </section>

      <section class="card stack-sm">
        <div class="card-header">
          <h3 class="card-title">বিষয়ভিত্তিক অগ্রগতি</h3>
          <button type="button" class="btn btn-crimson" onclick="startAgentRecoveryQuiz()">মিক্সড টেস্ট</button>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>বিষয় (নম্বর)</th><th>স্টাডি অগ্রগতি</th><th>সঠিকতা</th><th class="num">ভুল বাকি</th><th>অবস্থা</th><th class="num">কুইজ</th></tr></thead>
            <tbody>
              ${rep.subjectBreakdown.map((sb) => `
                <tr>
                  <td><span class="text-strong">${escapeHtml(sb.subject)}</span> <span class="muted">(${bnNum(sb.weight)})</span></td>
                  <td style="min-width:10rem">${sb.studyTotal > 0 ? `<div class="muted mb-2">${bnNum(sb.studyDone)}/${bnNum(sb.studyTotal)} (${bnNum(sb.studyPct)}%)</div>${progressBar(sb.studyPct, sb.subject)}` : `<span class="muted">পরীক্ষা-ভিত্তিক ট্র্যাকড</span>`}</td>
                  <td>${sb.accuracy !== null ? `<span class="text-strong">${bnNum(sb.accuracy)}%</span> <span class="muted">(${bnNum(sb.qCorrect)}/${bnNum(sb.qAttempted)})</span>` : `<span class="muted">পরীক্ষা হয়নি</span>`}</td>
                  <td class="num"><span class="badge ${sb.unmasteredMistakes > 0 ? "badge-most" : "badge-ok"}">${bnNum(sb.unmasteredMistakes)}</span></td>
                  <td>${statusBadge(sb.status)}</td>
                  <td class="num"><button type="button" class="btn btn-slate btn-sm" onclick="startAgentRecoveryQuiz('${escapeHtml(sb.subject)}')">ফোকাস কুইজ</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <div class="grid-2 align-start">
        <section class="card stack-sm">
          <h3 class="card-title">এজেন্ট অ্যাকশন প্ল্যান</h3>
          ${rep.actions.length ? rep.actions.map((a, idx) => `
            <div class="note-row ${a.priority === "Urgent" ? "err" : "ok"}">
              <div class="row-between">
                <span class="badge ${a.priority === "Urgent" ? "badge-most" : a.priority === "High" ? "badge-imp" : "badge-rel"}">${escapeHtml(bnPriorityLabel(a.priority))}</span>
                <button type="button" class="btn btn-ink btn-sm" onclick="runAgentAction(${idx})">${escapeHtml(a.buttonText)}</button>
              </div>
              <div class="text-strong mt-2">${escapeHtml(a.title)}</div>
              <p class="muted">${escapeHtml(a.reason)}</p>
            </div>
          `).join("") : `<p class="muted">আপাতত সব লক্ষ্য ট্র্যাকে আছে।</p>`}
        </section>

        <section class="card stack-sm">
          <h3 class="card-title">রিমাইন্ডার ও নোটিফিকেশন সেটিংস</h3>
          <div class="grid-2">
            <div><label class="field-label" for="remTimeInput">দৈনিক রিমাইন্ডার সময়</label><input type="time" id="remTimeInput" name="remTimeInput" value="${escapeHtml(s.reminder_time || "20:00")}" /></div>
            <div><label class="field-label" for="desktopNotifySelect">ডেস্কটপ নোটিফিকেশন (macOS/Windows)</label><select id="desktopNotifySelect" name="desktopNotifySelect"><option value="1" ${s.desktop_notify_enabled === "1" ? "selected" : ""}>চালু</option><option value="0" ${s.desktop_notify_enabled === "0" ? "selected" : ""}>বন্ধ</option></select></div>
          </div>
          <div class="grid-2">
            <div><label class="field-label" for="fridayRemSelect">শুক্র/শনি পরীক্ষা অ্যালার্ট</label><select id="fridayRemSelect" name="fridayRemSelect"><option value="1" ${s.friday_exam_reminder === "1" ? "selected" : ""}>চালু</option><option value="0" ${s.friday_exam_reminder === "0" ? "selected" : ""}>বন্ধ</option></select></div>
            <div><label class="field-label" for="autoSyncSelect">দৈনিক অটো অনলাইন সিঙ্ক</label><select id="autoSyncSelect" name="autoSyncSelect"><option value="1" ${s.auto_sync_enabled === "1" ? "selected" : ""}>চালু (প্রতিদিন ১বার)</option><option value="0" ${s.auto_sync_enabled === "0" ? "selected" : ""}>ম্যানুয়াল</option></select></div>
          </div>
          <div class="row-wrap mt-2">
            <button type="button" class="btn btn-crimson" onclick="saveAgentSettings()">সেটিংস সেভ করুন</button>
            <button type="button" class="btn btn-outline" onclick="testWindowsReminder()">${icon("bell", 14)} নোটিফিকেশন টেস্ট</button>
          </div>
        </section>
      </div>
    </div>
  `;
}
async function saveAgentSettings() {
  state.data = await apiPost("/api/settings", {
    reminder_time: document.getElementById("remTimeInput").value || "20:00",
    desktop_notify_enabled: document.getElementById("desktopNotifySelect").value,
    friday_exam_reminder: document.getElementById("fridayRemSelect").value,
    auto_sync_enabled: document.getElementById("autoSyncSelect").value,
  });
  showToast("রিমাইন্ডার সেটিংস সেভ হয়েছে");
  renderCurrentView();
}

/* ---------------- ONLINE INTEL ---------------- */
function renderOnlineIntelView() {
  const categories = [
    { id: "All", label: "সব" },
    { id: "BPSC & Circular", label: "বিপিএসসি ও সার্কুলার" },
    { id: "Current Affairs", label: "সাম্প্রতিক" },
    { id: "Books & Strategy", label: "বই ও কৌশল" },
    { id: "Govt Jobs", label: "সরকারি চাকরি" },
  ];
  const items = state.intelCategory === "All" ? state.data.onlineIntel : state.data.onlineIntel.filter((it) => it.category === state.intelCategory);

  return `
    <div class="stack-md">
      <section class="card card-accent row-between">
        <div><h3 class="card-title">দৈনিক অনলাইন নলেজ সিঙ্ক</h3><p class="muted">সর্বশেষ সিঙ্ক: <span class="mono text-strong">${escapeHtml(state.data.settings.last_online_sync_time || "এখনো হয়নি")}</span></p></div>
        <button type="button" class="btn btn-crimson" onclick="triggerManualSync()">${icon("refresh", 14)} এখনই সিঙ্ক করুন</button>
      </section>
      <div class="tab-bar" role="tablist">
        ${categories.map((c) => `<button type="button" class="tab-btn ${state.intelCategory === c.id ? "active" : ""}" onclick="setIntelCategory('${escapeHtml(c.id)}')">${c.label}</button>`).join("")}
      </div>
      <div class="grid-2">
        ${items.slice(0, 30).map((it) => `
          <article class="card intel-card ${it.is_read ? "read" : "unread"}">
            <div class="row-between"><span class="badge badge-rel">${escapeHtml(it.category)}</span><span class="muted mono">${escapeHtml(it.source)} · ${escapeHtml(it.pub_date)}</span></div>
            <h3 class="card-title-sm">${escapeHtml(it.title)}</h3>
            ${it.summary ? `<p class="secondary">${escapeHtml(it.summary)}</p>` : ""}
            <div class="row-wrap mt-auto">
              ${it.url ? `<a href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-slate btn-sm" onclick="markIntelRead('${it.id}')">${icon("external", 13)} বিস্তারিত পড়ুন</a>` : ""}
              <button type="button" class="btn ${it.is_saved ? "btn-ink" : "btn-outline"} btn-sm" onclick="saveIntelToNote('${it.id}')">${it.is_saved ? `${icon("check", 13)} সেভ করা হয়েছে` : `${icon("bookmark", 13)} নোটে সেভ করুন`}</button>
            </div>
          </article>
        `).join("")}
      </div>
      <div class="grid-3">
        <div class="card stack-sm">
          <h3 class="card-title-sm">নতুন বই যোগ করুন</h3>
          <input id="nbSubject" name="nbSubject" placeholder="বিষয় (যেমন: বাংলা / English)" aria-label="বইয়ের বিষয়" />
          <input id="nbName" name="nbName" placeholder="বইয়ের নাম" aria-label="বইয়ের নাম" />
          <input id="nbPub" name="nbPub" placeholder="প্রকাশনী" aria-label="প্রকাশনী" />
          <textarea id="nbWhy" name="nbWhy" rows="2" placeholder="কেন ও কীভাবে পড়বেন" aria-label="বইয়ের বিবরণ"></textarea>
          <button type="button" class="btn btn-ink" onclick="addCustomBook()">বই যুক্ত করুন</button>
        </div>
        <div class="card stack-sm">
          <h3 class="card-title-sm">নতুন স্ট্র্যাটেজি / ট্রিক</h3>
          <input id="nsSubject" name="nsSubject" placeholder="বিষয় (যেমন: গণিত)" aria-label="স্ট্র্যাটেজির বিষয়" />
          <input id="nsTitle" name="nsTitle" placeholder="শিরোনাম" aria-label="স্ট্র্যাটেজির শিরোনাম" />
          <input id="nsTrick" name="nsTrick" placeholder="মূল সূত্র বা কৌশল" aria-label="মূল সূত্র বা কৌশল" />
          <textarea id="nsDetail" name="nsDetail" rows="2" placeholder="বিস্তারিত ব্যাখ্যা" aria-label="স্ট্র্যাটেজির ব্যাখ্যা"></textarea>
          <button type="button" class="btn btn-ink" onclick="addCustomStrategy()">স্ট্র্যাটেজি যুক্ত করুন</button>
        </div>
        <div class="card stack-sm">
          <h3 class="card-title-sm">RSS ফিড ম্যানেজার</h3>
          <div class="stack-xs feed-list-scroll">
            ${state.data.feedSources.map((f) => `<div class="row-between"><span class="text-sm text-strong">${escapeHtml(f.name)}</span><button type="button" class="btn btn-outline btn-sm" onclick="toggleFeed('${f.id}', ${!f.enabled})">${f.enabled ? "চালু" : "বন্ধ"}</button></div>`).join("")}
          </div>
          <input id="nfName" name="nfName" placeholder="ফিডের নাম" aria-label="ফিডের নাম" />
          <input id="nfUrl" name="nfUrl" placeholder="RSS Feed URL (https://...)" aria-label="RSS Feed URL" />
          <select id="nfCat" name="nfCat" aria-label="ফিডের ক্যাটাগরি">
            <option value="BPSC & Circular">বিপিএসসি ও সার্কুলার</option>
            <option value="Current Affairs">সাম্প্রতিক</option>
            <option value="Books & Strategy">বই ও কৌশল</option>
            <option value="Govt Jobs">সরকারি চাকরি</option>
          </select>
          <button type="button" class="btn btn-slate" onclick="addCustomFeed()">ফিড যোগ করুন</button>
        </div>
      </div>
    </div>
  `;
}
function setIntelCategory(c) { state.intelCategory = c; renderCurrentView(); }
async function saveIntelToNote(id) { state.data = await apiPost("/api/agent/save-intel-note", { id }); updateTopStats(); renderCurrentView(); showToast("তথ্যটি Personal Short Notes-এ সেভ হয়েছে"); }
async function markIntelRead(id) { await apiPost("/api/agent/mark-intel-read", { id }); const item = state.data.onlineIntel.find((x) => x.id === id); if (item) item.is_read = 1; updateTopStats(); }
async function addCustomBook() {
  const bookName = document.getElementById("nbName").value.trim();
  if (!bookName) return showToast("বইয়ের নাম লিখুন");
  state.data = await apiPost("/api/agent/add-book", { id: state.editingBookId || undefined, subject: document.getElementById("nbSubject").value.trim() || "General", bookName, publisher: document.getElementById("nbPub").value.trim() || "Custom", whyUse: document.getElementById("nbWhy").value.trim() || "রেফারেন্স বই", howToRead: "নির্বাচিত অধ্যায় অনুশীলন" });
  state.editingBookId = null;
  showToast("বই সংরক্ষিত হয়েছে");
  renderCurrentView();
}
async function addCustomStrategy() {
  const title = document.getElementById("nsTitle").value.trim();
  if (!title) return showToast("স্ট্র্যাটেজির শিরোনাম লিখুন");
  state.data = await apiPost("/api/agent/add-strategy", { id: state.editingStrategyId || undefined, subject: document.getElementById("nsSubject").value.trim() || "কৌশল", title, trick: document.getElementById("nsTrick").value.trim() || title, detail: document.getElementById("nsDetail").value.trim() || "" });
  state.editingStrategyId = null;
  showToast("স্ট্র্যাটেজি সংরক্ষিত হয়েছে");
  renderCurrentView();
}
async function addCustomFeed() {
  const url = document.getElementById("nfUrl").value.trim();
  if (!url) return showToast("RSS URL দিন");
  state.data = await apiPost("/api/agent/add-feed", { name: document.getElementById("nfName").value.trim() || "Custom Feed", url, category: document.getElementById("nfCat").value });
  showToast("নতুন RSS ফিড যুক্ত হয়েছে");
  renderCurrentView();
}
async function toggleFeed(id, enabled) { state.data = await apiPost("/api/agent/toggle-feed", { id, enabled }); renderCurrentView(); }

/* ---------------- 6-DAY STUDY ENGINE ---------------- */
function openStudyDay(week, day) { state.selectedWeek = week; state.selectedDay = day; switchView("study"); }
function renderStudyEngine() {
  const weekObj = state.data.curriculum.find((w) => w.week === state.selectedWeek) || state.data.curriculum[0];
  const dayObj = weekObj.days.find((d) => d.day === state.selectedDay) || weekObj.days[0];
  const weekTabs = state.data.curriculum.map((w) => `<button type="button" class="tab-btn ${w.week === state.selectedWeek ? "active" : ""}" onclick="selectWeek(${w.week})">সপ্তাহ ${bnNum(w.week)}</button>`).join("");
  const dayTabs = weekObj.days.map((d) => {
    const doneInDay = d.items.filter((it) => state.data.progress[it.id]).length;
    return `<button type="button" class="tab-btn ${d.day === state.selectedDay ? "active" : ""}" onclick="selectDay(${d.day})">দিন ${bnNum(d.day)} (${bnNum(doneInDay)}/${bnNum(d.items.length)})</button>`;
  }).join("");
  let items = dayObj.items;
  if (state.studyFilterImp !== "All") items = items.filter((it) => it.importance === state.studyFilterImp);
  const dayQuestionsCount = state.data.questions.filter((q) => q.week === weekObj.week && q.day === dayObj.day).length;

  return `
    <div class="stack-md">
      <section class="card card-accent stack-sm">
        <div class="card-header"><div><h3 class="card-title">${escapeHtml(weekObj.title)}</h3><p class="muted">${escapeHtml(weekObj.theme)}</p></div><span class="badge badge-ok">${escapeHtml(weekObj.weeklyExamDay)}</span></div>
        <div class="tab-bar">${weekTabs}</div>
        <div class="tab-bar">${dayTabs}</div>
      </section>
      <section class="card row-between">
        <div><h3 class="card-title-sm">সপ্তাহ ${bnNum(weekObj.week)} · ${escapeHtml(dayObj.label)}</h3><p class="muted">ফোকাস: ${escapeHtml(dayObj.focus)}</p></div>
        <div class="row-wrap">
          <select id="studyImpFilter" name="studyImpFilter" style="width:auto" aria-label="গুরুত্ব ফিল্টার" onchange="setStudyFilter(this.value)">
            <option value="All" ${state.studyFilterImp === "All" ? "selected" : ""}>সব গুরুত্ব</option>
            <option value="Most Important" ${state.studyFilterImp === "Most Important" ? "selected" : ""}>অতি গুরুত্বপূর্ণ</option>
            <option value="Important" ${state.studyFilterImp === "Important" ? "selected" : ""}>গুরুত্বপূর্ণ</option>
          </select>
          <button type="button" class="btn btn-crimson" onclick="startDailyExam(${weekObj.week}, ${dayObj.day})">দিন ${bnNum(dayObj.day)}-এর পরীক্ষা (${bnNum(dayQuestionsCount)})</button>
          <button type="button" class="btn btn-warn" onclick="startWeeklyExam(${weekObj.week})">সপ্তাহ ${bnNum(weekObj.week)} পরীক্ষা</button>
        </div>
      </section>
      <div class="grid-2">
        ${items.map((it) => {
          const isDone = !!state.data.progress[it.id];
          return `
            <article class="study-item ${isDone ? "done" : ""}">
              <div class="row-between">
                <div class="row-wrap"><span class="badge badge-rel">${escapeHtml(it.subject)}</span><span class="muted">${escapeHtml(it.topic)}</span></div>
                <div class="row-wrap">${impBadge(it.importance)}<span class="muted">${icon("clock", 13)} ${bnNum(it.minutes)} মিনিট</span></div>
              </div>
              <h4 class="study-title">${escapeHtml(it.partTitle)}</h4>
              <div class="book-ref">${icon("book", 14)}<span>${escapeHtml(it.bookRef)}</span></div>
              <p class="secondary">${escapeHtml(it.notes)}</p>
              <div class="trick-box"><span class="text-strong">এক্সাম ট্রিক:</span> ${escapeHtml(it.trick)}</div>
              <div class="mt-auto"><button type="button" class="btn ${isDone ? "btn-ink" : "btn-outline"}" onclick="toggleProgress('${it.id}', ${!isDone})">${icon(isDone ? "checkSquare" : "square", 15)}<span>${isDone ? "সম্পন্ন হয়েছে" : "সম্পন্ন"}</span></button></div>
            </article>
          `;
        }).join("")}
      </div>
    </div>
  `;
}
function selectWeek(w) { state.selectedWeek = w; state.selectedDay = 1; renderCurrentView(); }
function selectDay(d) { state.selectedDay = d; renderCurrentView(); }
function setStudyFilter(val) { state.studyFilterImp = val; renderCurrentView(); }
async function toggleProgress(taskKey, completed) { state.data = await apiPost("/api/progress", { taskKey, completed }); updateTopStats(); renderCurrentView(); showToast(completed ? "স্টাডি লগ ও স্ট্রিক আপডেট হয়েছে" : "টপিক অসম্পূর্ণ হিসেবে চিহ্নিত হয়েছে"); }

/* ---------------- FULL SYLLABUS ---------------- */
function setSyllabusTab(t) { state._syllabusTab = t; state._highlightSubject = ""; renderCurrentView(); }
async function toggleSyllabusTopic(topicId, completed, subject) { state.data = await apiPost("/api/syllabus-progress", { topicId, completed, subject }); updateTopStats(); renderCurrentView(); showToast(completed ? "সিলেবাস টপিক সম্পন্ন হিসেবে সংরক্ষিত হয়েছে" : "টপিক আনমার্ক করা হয়েছে"); }
function renderFullSyllabus() {
  const preli = state.data.fullPreliSyllabus || [];
  const written = state.data.fullWrittenSyllabus || { papers: [], note: "" };
  const sProg = state.data.syllabusProgress || {};
  const totalPreli = preli.reduce((acc, s) => acc + s.topics.length, 0);
  const donePreli = preli.reduce((acc, s) => acc + s.topics.filter((t) => sProg[t.id]).length, 0);
  const preliPct = totalPreli ? Math.round((donePreli / totalPreli) * 100) : 0;
  const totalWr = written.papers.reduce((acc, p) => acc + p.modules.length, 0);
  const doneWr = written.papers.reduce((acc, p) => acc + p.modules.filter((m) => sProg[m.id]).length, 0);

  return `
    <div class="stack-md">
      <section class="card card-accent row-between">
        <div><h3 class="card-title">বিসিএস সিলেবাস মাস্টার ট্র্যাকার</h3><p class="muted">প্রিলি: ${bnNum(donePreli)}/${bnNum(totalPreli)} (${bnNum(preliPct)}%) · লিখিত: ${bnNum(doneWr)}/${bnNum(totalWr)}</p></div>
        <div class="tab-bar">
          <button type="button" class="tab-btn ${state._syllabusTab === "preli" ? "active" : ""}" onclick="setSyllabusTab('preli')">প্রিলিমিনারি (২০০)</button>
          <button type="button" class="tab-btn ${state._syllabusTab === "written" ? "active" : ""}" onclick="setSyllabusTab('written')">লিখিত (৯০০)</button>
        </div>
      </section>
      ${state._syllabusTab === "preli" ? `
        <div class="grid-2">
          ${preli.map((subj) => {
            const doneHere = subj.topics.filter((t) => sProg[t.id]).length;
            const pct = subj.topics.length ? Math.round((doneHere / subj.topics.length) * 100) : 0;
            const hi = state._highlightSubject === subj.subject ? "card-accent" : "";
            return `
              <section class="card stack-sm ${hi}" data-syllabus-subject="${escapeHtml(subj.subject)}">
                <div class="card-header">
                  <div><h4 class="card-title-sm">${escapeHtml(subj.subject)}</h4><p class="muted">${bnNum(subj.marks)} নম্বর · ${escapeHtml(subj.split)}</p></div>
                  <div class="row-wrap"><span class="badge badge-ok">${bnNum(doneHere)}/${bnNum(subj.topics.length)}</span><button type="button" class="btn btn-slate btn-sm" onclick="startAgentRecoveryQuiz('${escapeHtml(subj.subject)}')">কুইজ</button></div>
                </div>
                ${progressBar(pct, subj.subject)}
                <div class="stack-xs">
                  ${subj.topics.map((tp) => {
                    const isDone = !!sProg[tp.id];
                    return `<button type="button" class="check-row ${isDone ? "done" : ""}" role="checkbox" aria-checked="${isDone}" onclick="toggleSyllabusTopic('${tp.id}', ${!isDone}, '${escapeHtml(subj.subject)}')"><span class="check-row-lead">${icon(isDone ? "checkSquare" : "square", 15)}<span>${escapeHtml(tp.name)}</span></span>${impBadge(tp.importance)}</button>`;
                  }).join("")}
                </div>
              </section>
            `;
          }).join("")}
        </div>
      ` : `
        <div class="stack-md">
          <div class="note-row accent"><span class="text-strong">সাধারণ ও কারিগরি/পেশাগত ক্যাডার:</span> ${escapeHtml(written.note)}</div>
          <div class="grid-2">
            ${written.papers.map((p) => {
              const doneM = p.modules.filter((m) => sProg[m.id]).length;
              return `
                <section class="card stack-sm">
                  <div class="card-header"><div><h4 class="card-title-sm">${escapeHtml(p.subject)}</h4><p class="muted">${bnNum(p.marks)} নম্বর · ${escapeHtml(p.technicalNote)}</p></div><span class="badge badge-imp">${bnNum(doneM)}/${bnNum(p.modules.length)}</span></div>
                  <div class="stack-xs">${p.modules.map((m) => { const isDone = !!sProg[m.id]; return `<button type="button" class="check-row ${isDone ? "done" : ""}" role="checkbox" aria-checked="${isDone}" onclick="toggleSyllabusTopic('${m.id}', ${!isDone}, '${escapeHtml(p.subject)}')"><span class="check-row-lead">${icon(isDone ? "checkSquare" : "square", 15)}<span>${escapeHtml(m.name)}</span></span></button>`; }).join("")}</div>
                </section>
              `;
            }).join("")}
          </div>
        </div>
      `}
    </div>
  `;
}

/* ---------------- EXAM CENTER + CUSTOM MCQ CRUD ---------------- */
function renderExamCenter() {
  if (state.activeExam) return renderActiveExam();
  const subjects = [...new Set(state.data.questions.map((q) => q.subject))];
  const customQs = state.data.questions.filter((q) => q.isCustom);
  const editingQ = state.editingQuestionId ? customQs.find((q) => q.id === state.editingQuestionId) : null;

  return `
    <div class="stack-md">
      <section class="card card-accent row-between">
        <h3 class="card-title">ইনস্ট্যান্ট চেক</h3>
        <button type="button" class="toggle-pill ${state.instantCheckEnabled ? "active" : ""}" aria-pressed="${state.instantCheckEnabled}" onclick="toggleDefaultInstantCheck()">
          ${icon(state.instantCheckEnabled ? "zap" : "fileText", 14)}
          <span>${state.instantCheckEnabled ? "চালু" : "বন্ধ"}</span>
        </button>
      </section>

      <div class="grid-3">
        <div class="card card-slate stack-sm">
          <h3 class="card-title-sm">দৈনিক পরীক্ষা</h3>
          <div class="grid-2">
            <select id="dailyExWeek" name="dailyExWeek" aria-label="সপ্তাহ">${state.data.curriculum.map((w) => `<option value="${w.week}" ${w.week === state.selectedWeek ? "selected" : ""}>সপ্তাহ ${bnNum(w.week)}</option>`).join("")}</select>
            <select id="dailyExDay" name="dailyExDay" aria-label="দিন">${[1, 2, 3, 4, 5, 6].map((d) => `<option value="${d}" ${d === state.selectedDay ? "selected" : ""}>দিন ${bnNum(d)}</option>`).join("")}</select>
          </div>
          <button type="button" class="btn btn-crimson mt-auto full-width" onclick="launchDailyFromSelect()">শুরু করুন</button>
        </div>
        <div class="card stack-sm">
          <h3 class="card-title-sm">সাপ্তাহিক পরীক্ষা</h3>
          <select id="weeklyExWeek" name="weeklyExWeek" aria-label="সাপ্তাহিক পরীক্ষার সপ্তাহ">${state.data.curriculum.map((w) => `<option value="${w.week}">সপ্তাহ ${bnNum(w.week)}</option>`).join("")}</select>
          <button type="button" class="btn btn-warn mt-auto full-width" onclick="startWeeklyExam(Number(document.getElementById('weeklyExWeek').value))">শুরু করুন</button>
        </div>
        <div class="card card-accent stack-sm">
          <h3 class="card-title-sm">মাসিক মক</h3>
          <div class="row-wrap mt-auto">
            <button type="button" class="btn btn-ink flex-1" onclick="startMonthlyExam(999)">পূর্ণ মক (${bnNum(state.data.questions.length)})</button>
            <button type="button" class="btn btn-slate flex-1" onclick="startAgentRecoveryQuiz()">রিকভারি</button>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card stack-sm">
          <h3 class="card-title-sm">বিষয়ভিত্তিক প্র্যাকটিস</h3>
          <div class="grid-2">
            <select id="customSubjSelect" name="customSubjSelect" aria-label="বিষয় বাছাই"><option value="All">সব বিষয়</option>${subjects.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("")}</select>
            <select id="customImpSelect" name="customImpSelect" aria-label="গুরুত্ব বাছাই"><option value="All">সব গুরুত্ব</option><option value="Most Important">অতি গুরুত্বপূর্ণ</option><option value="Important">গুরুত্বপূর্ণ</option></select>
          </div>
          <button type="button" class="btn btn-slate" onclick="startFilteredExam()">শুরু করুন</button>
        </div>
        <div class="card stack-sm">
          <h3 class="card-title-sm">কাস্টম MCQ</h3>
          <button type="button" class="btn btn-outline mt-auto" onclick="toggleCustomQForm()">${icon("plus", 14)} নতুন প্রশ্ন</button>
        </div>
      </div>

      <div id="customQFormWrap" class="card stack-sm ${editingQ ? "" : "hidden"}">
        <div class="row-between"><h3 class="card-title">${editingQ ? "MCQ সম্পাদনা করুন" : "নতুন MCQ প্রশ্ন"}</h3>${editingQ ? `<button type="button" class="btn btn-outline btn-sm" onclick="cancelEditCustomQ()">বাতিল</button>` : ""}</div>
        <div class="grid-3">
          <select id="cqWeek" name="cqWeek" aria-label="সপ্তাহ">${state.data.curriculum.map((w) => `<option value="${w.week}" ${editingQ && editingQ.week === w.week ? "selected" : ""}>সপ্তাহ ${bnNum(w.week)}</option>`).join("")}</select>
          <select id="cqDay" name="cqDay" aria-label="দিন">${[1, 2, 3, 4, 5, 6].map((d) => `<option value="${d}" ${editingQ && editingQ.day === d ? "selected" : ""}>দিন ${bnNum(d)}</option>`).join("")}</select>
          <input id="cqSubject" name="cqSubject" placeholder="বিষয়" value="${escapeHtml(editingQ ? editingQ.subject : "বাংলা")}" aria-label="বিষয়" />
        </div>
        <div class="grid-3">
          <input id="cqTopic" name="cqTopic" placeholder="টপিক" value="${escapeHtml(editingQ ? editingQ.topic : "")}" aria-label="টপিক" />
          <select id="cqImp" name="cqImp" aria-label="গুরুত্ব"><option value="Most Important" ${editingQ && editingQ.importance === "Most Important" ? "selected" : ""}>অতি গুরুত্বপূর্ণ</option><option value="Important" ${!editingQ || editingQ.importance === "Important" ? "selected" : ""}>গুরুত্বপূর্ণ</option><option value="Relevant" ${editingQ && editingQ.importance === "Relevant" ? "selected" : ""}>প্রাসঙ্গিক</option></select>
          <input id="cqSource" name="cqSource" placeholder="উৎস" value="${escapeHtml(editingQ ? editingQ.source : "বিসিএস প্রশ্নব্যাংক")}" aria-label="উৎস" />
        </div>
        <textarea id="cqQuestion" name="cqQuestion" rows="2" placeholder="প্রশ্নটি লিখুন" aria-label="প্রশ্ন">${escapeHtml(editingQ ? editingQ.question : "")}</textarea>
        <div class="grid-2">
          ${[0, 1, 2, 3].map((i) => `<input id="cqOpt${i}" name="cqOpt${i}" placeholder="অপশন ${["ক", "খ", "গ", "ঘ"][i]}" value="${escapeHtml(editingQ ? (editingQ.options[i] || "") : "")}" aria-label="অপশন ${["ক", "খ", "গ", "ঘ"][i]}" />`).join("")}
        </div>
        <div class="grid-2">
          <select id="cqCorrect" name="cqCorrect" aria-label="সঠিক উত্তর">${[0, 1, 2, 3].map((i) => `<option value="${i}" ${editingQ && editingQ.correctIndex === i ? "selected" : ""}>সঠিক উত্তর: ${["ক", "খ", "গ", "ঘ"][i]}</option>`).join("")}</select>
          <input id="cqTrick" name="cqTrick" placeholder="মনে রাখার ট্রিক (ঐচ্ছিক)" value="${escapeHtml(editingQ ? (editingQ.trick || "") : "")}" aria-label="ট্রিক" />
        </div>
        <textarea id="cqReason" name="cqReason" rows="2" placeholder="সঠিক উত্তরের মূল ব্যাখ্যা" aria-label="মূল ব্যাখ্যা">${escapeHtml(editingQ ? editingQ.correctReason : "")}</textarea>
        <div class="grid-2">
          ${[0, 1, 2, 3].map((i) => `<input id="cqNote${i}" name="cqNote${i}" placeholder="${["ক", "খ", "গ", "ঘ"][i]} অপশনের ব্যাখ্যা" value="${escapeHtml(editingQ ? ((editingQ.optionNotes || [])[i] || "") : "")}" aria-label="${["ক", "খ", "গ", "ঘ"][i]} ব্যাখ্যা" />`).join("")}
        </div>
        <div><button type="button" class="btn btn-crimson" onclick="saveCustomQuestion()">${editingQ ? "পরিবর্তন সংরক্ষণ করুন" : "ডাটাবেজে সংরক্ষণ করুন"}</button></div>
      </div>

      ${customQs.length ? `
        <section class="card stack-sm">
          <h3 class="card-title-sm">আপনার যোগ করা MCQ প্রশ্নসমূহ (${bnNum(customQs.length)})</h3>
          ${customQs.map((q) => `
            <div class="note-row accent row-between">
              <div><span class="text-strong">${escapeHtml(q.question)}</span><div class="muted text-sm">${escapeHtml(q.subject)} · সপ্তাহ ${bnNum(q.week)}, দিন ${bnNum(q.day)}</div></div>
              <div class="row-wrap">
                <button type="button" class="btn btn-outline btn-sm" onclick="editCustomQuestion('${q.id}')">${icon("edit", 13)} সম্পাদনা</button>
                <button type="button" class="btn btn-danger btn-sm" onclick="deleteCustomQuestion('${q.id}')">${icon("trash", 13)} মুছুন</button>
              </div>
            </div>
          `).join("")}
        </section>
      ` : ""}
    </div>
  `;
}

function toggleCustomQForm() { document.getElementById("customQFormWrap").classList.toggle("hidden"); }
function editCustomQuestion(id) { state.editingQuestionId = id; renderCurrentView(); const el = document.getElementById("customQFormWrap"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }
function cancelEditCustomQ() { state.editingQuestionId = null; renderCurrentView(); }
async function deleteCustomQuestion(id) { state.data = await apiPost("/api/custom-question/delete", { id }); updateTopStats(); renderCurrentView(); showToast("কাস্টম প্রশ্ন মুছে ফেলা হয়েছে"); }
async function saveCustomQuestion() {
  const options = ["cqOpt0", "cqOpt1", "cqOpt2", "cqOpt3"].map((id) => document.getElementById(id).value.trim());
  const question = document.getElementById("cqQuestion").value.trim();
  if (!question || options.some((o) => !o)) return showToast("প্রশ্ন ও ৪টি অপশন অবশ্যই পূরণ করুন");
  const resp = await apiPost("/api/custom-question", {
    id: state.editingQuestionId || undefined,
    week: Number(document.getElementById("cqWeek").value),
    day: Number(document.getElementById("cqDay").value),
    subject: document.getElementById("cqSubject").value.trim() || "বাংলা",
    topic: document.getElementById("cqTopic").value.trim() || "Custom",
    importance: document.getElementById("cqImp").value,
    source: document.getElementById("cqSource").value.trim() || "Self",
    question, options,
    correctIndex: Number(document.getElementById("cqCorrect").value),
    correctReason: document.getElementById("cqReason").value.trim() || "সঠিক উত্তর",
    optionNotes: ["cqNote0", "cqNote1", "cqNote2", "cqNote3"].map((id, i) => document.getElementById(id).value.trim() || options[i]),
    trick: document.getElementById("cqTrick").value.trim(),
  });
  state.editingQuestionId = null;
  state.data = resp.bootstrap || (await apiGet("/api/bootstrap"));
  updateTopStats();
  showToast("MCQ সংরক্ষিত হয়েছে");
  renderCurrentView();
}
function launchDailyFromSelect() { startDailyExam(Number(document.getElementById("dailyExWeek").value), Number(document.getElementById("dailyExDay").value)); }
function shuffleArr(arr) { const copy = [...arr]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; }
function beginExam({ type, title, weekNum = null, dayNum = null, questions }) {
  if (!questions.length) return showToast("এই ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি");
  clearExamTimer();
  const totalSec = Math.max(180, questions.length * 45);
  state.activeQIdx = 0;
  state.activeExam = { type, title, weekNum, dayNum, questions, answers: {}, submitted: false, instantMode: state.instantCheckEnabled, result: null, remainingSec: totalSec, totalSec, intervalId: null };
  switchView("exam");
  state.activeExam.intervalId = setInterval(() => {
    if (!state.activeExam || state.activeExam.submitted) return;
    state.activeExam.remainingSec -= 1;
    const el = document.getElementById("examTimerEl");
    if (el) el.textContent = formatSec(state.activeExam.remainingSec);
    if (state.activeExam.remainingSec <= 0) submitExam();
  }, 1000);
}
function clearExamTimer() { if (state.activeExam && state.activeExam.intervalId) clearInterval(state.activeExam.intervalId); }
function formatSec(sec) { const m = Math.floor(Math.max(0, sec) / 60); const s = Math.max(0, sec) % 60; return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`; }
function startDailyExam(week, day) { beginExam({ type: "daily", title: `সপ্তাহ ${bnNum(week)}, দিন ${bnNum(day)} — ডেইলি এক্সাম`, weekNum: week, dayNum: day, questions: state.data.questions.filter((q) => q.week === week && q.day === day) }); }
function startWeeklyExam(week) { beginExam({ type: "weekly", title: `সপ্তাহ ${bnNum(week)} — সাপ্তাহিক পরীক্ষা`, weekNum: week, questions: shuffleArr(state.data.questions.filter((q) => q.week === week)) }); }
function startMonthlyExam(limit) { const qs = shuffleArr(state.data.questions).slice(0, limit); beginExam({ type: "monthly", title: `মাসিক মেগা মক (${bnNum(qs.length)} প্রশ্ন · -০.৫০)`, questions: qs }); }
function startFilteredExam() {
  const subj = document.getElementById("customSubjSelect").value;
  const imp = document.getElementById("customImpSelect").value;
  let qs = state.data.questions;
  if (subj !== "All") qs = qs.filter((q) => q.subject === subj);
  if (imp !== "All") qs = qs.filter((q) => q.importance === imp);
  beginExam({ type: "custom", title: `কাস্টম প্র্যাকটিস: ${subj === "All" ? "সব বিষয়" : subj}`, questions: shuffleArr(qs) });
}
function startMistakeRetest() { const wrongIds = new Set(state.data.wrongQuestions.map((w) => w.question_id)); beginExam({ type: "mistake_retest", title: `ভুল নোটবুক পুনঃপরীক্ষা (${bnNum(wrongIds.size)} প্রশ্ন)`, questions: state.data.questions.filter((q) => wrongIds.has(q.id)) }); }
function toggleDefaultInstantCheck() { state.instantCheckEnabled = !state.instantCheckEnabled; renderCurrentView(); showToast(state.instantCheckEnabled ? "ইনস্ট্যান্ট চেক চালু হয়েছে" : "ইনস্ট্যান্ট চেক বন্ধ হয়েছে"); }
function toggleInstantExamMode() { if (!state.activeExam) return; state.activeExam.instantMode = !state.activeExam.instantMode; state.instantCheckEnabled = state.activeExam.instantMode; renderCurrentView(); }
function selectOption(qid, idx, qCardIdx = null) {
  if (!state.activeExam || state.activeExam.submitted) return;
  if (qCardIdx !== null) state.activeQIdx = qCardIdx;
  if (state.activeExam.instantMode && state.activeExam.answers[qid] !== undefined) return;
  if (state.activeExam.answers[qid] === idx) delete state.activeExam.answers[qid];
  else state.activeExam.answers[qid] = idx;
  renderCurrentView();
}
async function submitExam() {
  const ex = state.activeExam;
  if (!ex || ex.submitted) return;
  clearExamTimer();
  ex.submitted = true;
  let correct = 0, wrong = 0, skipped = 0;
  const wrongIds = [], masteredIds = [], answersRecord = [], subjStats = {};
  for (const q of ex.questions) {
    if (!subjStats[q.subject]) subjStats[q.subject] = { total: 0, correct: 0, wrong: 0, skipped: 0 };
    subjStats[q.subject].total += 1;
    const chosen = ex.answers[q.id];
    if (chosen === undefined) { skipped += 1; subjStats[q.subject].skipped += 1; }
    else if (chosen === q.correctIndex) { correct += 1; subjStats[q.subject].correct += 1; masteredIds.push(q.id); }
    else { wrong += 1; subjStats[q.subject].wrong += 1; wrongIds.push(q.id); }
    answersRecord.push({ qid: q.id, chosen: chosen === undefined ? null : chosen, correctIndex: q.correctIndex });
  }
  const netScore = Number((correct - wrong * 0.5).toFixed(2));
  ex.result = { correct, wrong, skipped, netScore, maxScore: ex.questions.length, subjStats };
  const resp = await apiPost("/api/exam-submit", { examType: ex.type, examTitle: ex.title, weekNum: ex.weekNum, dayNum: ex.dayNum, totalQuestions: ex.questions.length, correctCount: correct, wrongCount: wrong, skippedCount: skipped, netScore, maxScore: ex.questions.length, durationSeconds: ex.totalSec - ex.remainingSec, answers: answersRecord, wrongIds, masteredIds });
  state.data = resp.bootstrap || (await apiGet("/api/bootstrap"));
  updateTopStats();
  renderCurrentView();
  showToast(`পরীক্ষা সম্পন্ন — নেট স্কোর ${bnNum(netScore)} / ${bnNum(ex.questions.length)}`);
}
function exitExam() { clearExamTimer(); state.activeExam = null; renderCurrentView(); }

function renderActiveExam() {
  const ex = state.activeExam;
  const answeredCount = Object.keys(ex.answers).length;
  const letters = ["ক", "খ", "গ", "ঘ"];
  let resultSummaryHtml = "";
  if (ex.submitted && ex.result) {
    const r = ex.result;
    const pct = r.maxScore ? Math.round((r.netScore / r.maxScore) * 100) : 0;
    resultSummaryHtml = `
      <section class="card card-accent stack-sm mb-3">
        <div class="card-header">
          <div><h3 class="card-title">ফলাফল — ${escapeHtml(ex.title)}</h3><p class="muted">নেগেটিভ মার্কিং: ${bnNum(r.wrong)} × ০.৫০ = -${bnNum((r.wrong * 0.5).toFixed(2))}</p></div>
          <div class="row-wrap">
            <span class="badge badge-ok">নেট স্কোর ${bnNum(r.netScore)} / ${bnNum(r.maxScore)} (${bnNum(pct)}%)</span>
            <button type="button" class="btn btn-outline btn-sm no-print" onclick="window.print()">${icon("printer", 14)} প্রিন্ট</button>
            <button type="button" class="btn btn-outline btn-sm no-print" onclick="exitExam()">${icon("arrowLeft", 14)} এক্সাম সেন্টার</button>
          </div>
        </div>
        <div class="grid-4">
          <div class="note-row ok"><span class="text-strong">সঠিক:</span> ${bnNum(r.correct)} (+${bnNum(r.correct)})</div>
          <div class="note-row err"><span class="text-strong">ভুল:</span> ${bnNum(r.wrong)} (-${bnNum((r.wrong * 0.5).toFixed(2))})</div>
          <div class="note-row"><span class="text-strong">স্কিপ:</span> ${bnNum(r.skipped)} (০)</div>
          <div class="note-row accent"><span class="text-strong">পরামর্শ:</span> ${pct >= 65 ? "ধারাবাহিকতা বজায় রাখুন" : pct >= 50 ? "ভুলগুলো রিভিশন দিন" : "ভুল নোটবুক রিভিশন দিন"}</div>
        </div>
        <div class="row-wrap">${Object.entries(r.subjStats).map(([s, st]) => `<span class="badge badge-rel">${escapeHtml(s)}: ${bnNum(st.correct)}/${bnNum(st.total)}</span>`).join("")}</div>
      </section>
    `;
  }

  return `
    <div>
      <div class="exam-banner no-print">
        <div>
          <div class="card-title-sm">${escapeHtml(ex.title)}</div>
          <div class="shortcut-bar mt-2">
            <span>উত্তর: ${bnNum(answeredCount)} / ${bnNum(ex.questions.length)} · নেগেটিভ: -০.৫০</span>
            <span class="shortcut-item"><kbd class="kbd-inline">1</kbd>–<kbd class="kbd-inline">4</kbd> অপশন</span>
            <span class="shortcut-item"><kbd class="kbd-inline">J</kbd>/<kbd class="kbd-inline">K</kbd> প্রশ্ন বদলান</span>
          </div>
        </div>
        <div class="row-wrap">
          ${!ex.submitted ? `<button type="button" class="toggle-pill ${ex.instantMode ? "active" : ""}" onclick="toggleInstantExamMode()">${icon("zap", 14)} ইনস্ট্যান্ট চেক: ${ex.instantMode ? "চালু" : "বন্ধ"}</button>` : ""}
          ${!ex.submitted ? `<div class="timer-pill">${icon("clock", 15)}<span id="examTimerEl">${formatSec(ex.remainingSec)}</span></div>` : ""}
          <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">${icon("printer", 14)} প্রিন্ট</button>
          ${!ex.submitted
            ? `<button type="button" class="btn btn-crimson" onclick="submitExam()">জমা দিন</button><button type="button" class="btn btn-outline" onclick="exitExam()">বাতিল</button>`
            : `<button type="button" class="btn btn-ink" onclick="exitExam()">শেষ করুন</button>`}
        </div>
      </div>

      ${resultSummaryHtml}

      ${ex.questions.map((q, idx) => {
        const chosen = ex.answers[q.id];
        const revealNow = ex.submitted || (ex.instantMode && chosen !== undefined);
        const kbActive = !ex.submitted && idx === state.activeQIdx;
        return `
          <article class="q-card ${kbActive ? "kb-active" : ""}" data-q-idx="${idx}" onclick="state.activeQIdx = ${idx}">
            <div class="row-between">
              <div class="row-wrap"><span class="badge badge-neutral">প্রশ্ন ${bnNum(idx + 1)}</span><span class="badge badge-imp">${escapeHtml(q.subject)} · ${escapeHtml(q.topic)}</span>${impBadge(q.importance)}</div>
              <span class="muted">${escapeHtml(q.source)}</span>
            </div>
            <h3 class="q-title">${escapeHtml(q.question)}</h3>
            <div class="opt-list">
              ${q.options.map((opt, oi) => {
                let cls = "opt-btn";
                if (!revealNow) { if (chosen === oi) cls += " selected"; }
                else { if (oi === q.correctIndex) cls += " correct"; else if (chosen === oi) cls += " wrong"; }
                return `<button type="button" class="${cls}" aria-pressed="${chosen === oi}" onclick="event.stopPropagation(); selectOption('${q.id}', ${oi}, ${idx})"><span class="opt-key">${letters[oi]}</span><span>${escapeHtml(opt)}</span></button>`;
              }).join("")}
            </div>
            ${revealNow ? `
              <div class="four-option-box">
                <h4>${icon("check", 15)}<span>সঠিক উত্তর: ${letters[q.correctIndex]}) ${escapeHtml(q.options[q.correctIndex])}</span></h4>
                <p class="mb-2">${escapeHtml(q.correctReason)}</p>
                <p class="muted text-strong">৪টি অপশনের বিশ্লেষণ</p>
                ${(q.optionNotes || []).map((note, ni) => `<div class="opt-note-item ${ni === q.correctIndex ? "right-note" : ""}">${escapeHtml(note)}</div>`).join("")}
                ${q.trick ? `<div class="trick-box mt-2"><span class="text-strong">মনে রাখার কৌশল:</span> ${escapeHtml(q.trick)}</div>` : ""}
              </div>
            ` : ""}
          </article>
        `;
      }).join("")}
    </div>
  `;
}

/* ---------------- MISTAKE NOTEBOOK ---------------- */
function renderMistakeNotebook() {
  const wrongMap = new Map(state.data.wrongQuestions.map((w) => [w.question_id, w]));
  const wrongQs = state.data.questions.filter((q) => wrongMap.has(q.id));
  if (!wrongQs.length) {
    return `<div class="card empty-state">${icon("target", 28)}<h3 class="card-title">খালি</h3><p class="muted">ভুল প্রশ্ন এখানে জমা হবে</p><button type="button" class="btn btn-crimson" onclick="switchView('exam')">এক্সাম সেন্টার</button></div>`;
  }
  return `
    <div class="stack-md">
      <section class="card card-accent row-between no-print">
        <h3 class="card-title">${bnNum(wrongQs.length)}টি প্রশ্ন</h3>
        <div class="row-wrap">
          <button type="button" class="btn btn-outline" onclick="window.print()">${icon("printer", 14)} প্রিন্ট</button>
          <button type="button" class="btn btn-crimson" onclick="startMistakeRetest()">পুনঃপরীক্ষা</button>
        </div>
      </section>
      ${wrongQs.map((q) => {
        const meta = wrongMap.get(q.id);
        return `
          <article class="q-card">
            <div class="row-between">
              <div class="row-wrap"><span class="badge badge-most">ভুল ${bnNum(meta.wrong_count)} বার</span><span class="badge badge-rel">${escapeHtml(q.subject)} · ${escapeHtml(q.topic)}</span>${impBadge(q.importance)}</div>
              <button type="button" class="btn btn-ink btn-sm no-print" onclick="markWrongMastered('${q.id}')">${icon("check", 13)} আয়ত্ত হয়েছে</button>
            </div>
            <h3 class="q-title">${escapeHtml(q.question)}</h3>
            <div class="four-option-box">
              <h4>${icon("check", 15)}<span>সঠিক উত্তর: ${escapeHtml(q.options[q.correctIndex])}</span></h4>
              <p class="mb-2">${escapeHtml(q.correctReason)}</p>
              ${(q.optionNotes || []).map((note, ni) => `<div class="opt-note-item ${ni === q.correctIndex ? "right-note" : ""}">${escapeHtml(note)}</div>`).join("")}
              ${q.trick ? `<div class="trick-box mt-2"><span class="text-strong">ট্রিক:</span> ${escapeHtml(q.trick)}</div>` : ""}
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}
async function markWrongMastered(qid) { state.data = await apiPost("/api/wrong-master", { questionId: qid }); updateTopStats(); renderCurrentView(); showToast("প্রশ্নটি আয়ত্ত হিসেবে সংরক্ষিত হয়েছে"); }

/* ---------------- PATTERNS & BLUEPRINT ---------------- */
function setPatternTab(tab) { state.patternTab = tab; renderCurrentView(); }
function renderPatterns() {
  const bp = state.data.blueprint;
  const wb = state.data.writtenBlueprint;
  return `
    <div class="stack-md">
      <div class="tab-bar" role="tablist">
        <button type="button" class="tab-btn ${state.patternTab === "preli" ? "active" : ""}" onclick="setPatternTab('preli')">প্রিলি ২০০ নম্বর</button>
        <button type="button" class="tab-btn ${state.patternTab === "analyzer" ? "active" : ""}" onclick="setPatternTab('analyzer')">ফাঁদ বিশ্লেষণ</button>
        <button type="button" class="tab-btn ${state.patternTab === "written" ? "active" : ""}" onclick="setPatternTab('written')">লিখিত ৯০০ ও পিএসসি ম্যাপ</button>
      </div>
      ${state.patternTab === "preli" ? `
        <section class="card card-accent stack-sm">
          <div class="card-header"><div><h3 class="card-title">${escapeHtml(bp.title)}</h3><p class="muted">${escapeHtml(bp.note)}</p></div><span class="badge badge-ok">নিরাপদ: ${escapeHtml(bp.safeScore)}</span></div>
          <div class="table-scroll"><table class="data-table"><thead><tr><th>বিষয়</th><th class="num">নম্বর</th><th class="num">লক্ষ্য</th><th>বিন্যাস ও গুরুত্ব</th><th>অবশ্যপাঠ্য টপিক</th></tr></thead><tbody>${bp.subjects.map((s) => `<tr><td><span class="text-strong">${escapeHtml(s.name)}</span></td><td class="num">${bnNum(s.marks)}</td><td class="num"><span class="badge badge-ok">${bnNum(s.target)}+</span></td><td><div class="muted">${escapeHtml(s.split)}</div><span class="badge badge-imp mt-2">${escapeHtml(s.priority)}</span></td><td class="secondary">${s.mustTopics.map(escapeHtml).join(" · ")}</td></tr>`).join("")}</tbody></table></div>
        </section>` : ""}
      ${state.patternTab === "analyzer" ? `<div class="grid-2">${state.data.patternAnalysis.map((p) => `<article class="card card-slate stack-sm"><h3 class="card-title">${escapeHtml(p.subject)}</h3><div class="note-row ok"><span class="text-strong">প্রশ্নকর্তার দৃষ্টিভঙ্গি:</span> ${escapeHtml(p.makerMindset)}</div><div><p class="text-strong mb-2">অতি গুরুত্বপূর্ণ টপিক</p><ul class="bullet-list">${p.highYield.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul></div><div class="trick-box"><p class="text-strong mb-2">কমন ফাঁদ</p><ul class="bullet-list">${p.commonTraps.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul></div></article>`).join("")}</div>` : ""}
      ${state.patternTab === "written" ? `<div class="grid-2 align-start"><section class="card stack-sm"><h3 class="card-title">${escapeHtml(wb.title)}</h3><p class="muted">${escapeHtml(wb.passMark)}</p><div class="table-scroll"><table class="data-table"><thead><tr><th>বিষয়</th><th class="num">নম্বর</th><th>ছাত্রাবস্থায় করণীয়</th></tr></thead><tbody>${wb.subjects.map((s) => `<tr><td><span class="text-strong">${escapeHtml(s.name)}</span></td><td class="num">${bnNum(s.marks)}</td><td class="secondary">${escapeHtml(s.studentFoundation)}</td></tr>`).join("")}</tbody></table></div></section><section class="card stack-sm"><h3 class="card-title">পিএসসি ও সরকারি চাকরির সিলেবাস ওভারল্যাপ</h3>${wb.pscAndGovtOverlap.map((o) => `<div class="note-row ok"><div class="row-between"><span class="text-strong">${escapeHtml(o.exam)}</span><span class="badge badge-ok">${escapeHtml(o.overlap)}</span></div><p class="secondary mt-2">${escapeHtml(o.note)}</p></div>`).join("")}</section></div>` : ""}
    </div>
  `;
}

/* ---------------- BOOK HUB + EDIT/DELETE ---------------- */
function renderBooks() {
  const editingBook = state.editingBookId ? state.data.bookRecommendations.find((b) => b.id === state.editingBookId) : null;
  return `
    <div class="stack-md">
      <section class="card card-accent row-between">
        <h3 class="card-title">রেফারেন্স বই</h3>
        <button type="button" class="btn btn-crimson" onclick="switchView('intel')">${icon("plus", 14)} নতুন বই</button>
      </section>
      ${editingBook ? `
        <section class="card card-slate stack-sm">
          <div class="row-between"><h3 class="card-title-sm">বই সম্পাদনা করুন</h3><button type="button" class="btn btn-outline btn-sm" onclick="state.editingBookId = null; renderCurrentView()">বাতিল</button></div>
          <div class="grid-3">
            <input id="ebSubject" name="ebSubject" value="${escapeHtml(editingBook.subject)}" placeholder="বিষয়" aria-label="বিষয়" />
            <input id="ebName" name="ebName" value="${escapeHtml(editingBook.bookName)}" placeholder="বইয়ের নাম" aria-label="বইয়ের নাম" />
            <input id="ebPub" name="ebPub" value="${escapeHtml(editingBook.publisher)}" placeholder="প্রকাশনী" aria-label="প্রকাশনী" />
          </div>
          <textarea id="ebWhy" name="ebWhy" rows="2" aria-label="বিবরণ">${escapeHtml(editingBook.whyUse)}</textarea>
          <div><button type="button" class="btn btn-crimson" onclick="saveEditedBook('${editingBook.id}')">পরিবর্তন সেভ করুন</button></div>
        </section>
      ` : ""}
      <div class="grid-2">
        ${state.data.bookRecommendations.map((b) => {
          const st = state.data.booksState[b.id] || { completed_chapters: 0, notes: "" };
          const pct = Math.min(100, Math.round((st.completed_chapters / b.totalChapters) * 100));
          return `
            <article class="card card-slate stack-sm">
              <div class="row-between">
                <span class="badge badge-rel">${escapeHtml(b.subject)}</span>
                <div class="row-wrap">
                  <span class="muted">${escapeHtml(b.publisher)}</span>
                  ${b.isCustom ? `<button type="button" class="btn btn-outline btn-sm" onclick="state.editingBookId = '${b.id}'; renderCurrentView()" aria-label="বই সম্পাদনা">${icon("edit", 13)}</button><button type="button" class="btn btn-danger btn-sm" onclick="deleteCustomBook('${b.id}')" aria-label="বই মুছুন">${icon("trash", 13)}</button>` : ""}
                </div>
              </div>
              <h4 class="card-title">${escapeHtml(b.bookName)}</h4>
              <p class="secondary"><span class="text-strong">কেন পড়বেন:</span> ${escapeHtml(b.whyUse)}</p>
              <div class="note-row ok"><span class="text-strong">পড়ার কৌশল:</span> ${escapeHtml(b.howToRead)}</div>
              <p class="muted">বিকল্প: ${escapeHtml(b.alternatives)}</p>
              ${progressBar(pct, b.bookName)}
              <div class="row-between">
                <span class="muted">অধ্যায় ${bnNum(st.completed_chapters)} / ${bnNum(b.totalChapters)} (${bnNum(pct)}%)</span>
                <div class="row-wrap">
                  <button type="button" class="btn btn-outline btn-sm" aria-label="অধ্যায় কমান" onclick="updateBookChapter('${b.id}', ${Math.max(0, st.completed_chapters - 1)})">${icon("minus", 13)}</button>
                  <button type="button" class="btn btn-ink btn-sm" onclick="updateBookChapter('${b.id}', ${Math.min(b.totalChapters, st.completed_chapters + 1)})">${icon("plus", 13)} অধ্যায়</button>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </div>
  `;
}
async function saveEditedBook(id) {
  state.data = await apiPost("/api/agent/add-book", { id, subject: document.getElementById("ebSubject").value.trim() || "General", bookName: document.getElementById("ebName").value.trim(), publisher: document.getElementById("ebPub").value.trim() || "Custom", whyUse: document.getElementById("ebWhy").value.trim() });
  state.editingBookId = null;
  renderCurrentView();
  showToast("বইয়ের তথ্য আপডেট হয়েছে");
}
async function deleteCustomBook(id) { state.data = await apiPost("/api/agent/delete-book", { id }); renderCurrentView(); showToast("বই মুছে ফেলা হয়েছে"); }
async function updateBookChapter(bookId, completedChapters) { const existing = state.data.booksState[bookId] || { notes: "" }; await apiPost("/api/book-progress", { bookId, completedChapters, notes: existing.notes || "" }); state.data.booksState[bookId] = { completed_chapters: completedChapters, notes: existing.notes || "" }; renderCurrentView(); showToast("বইয়ের অগ্রগতি সেভ হয়েছে"); }

/* ---------------- TRICKS & NOTES + EDIT/DELETE ---------------- */
function setTricksFilter(s) { state.tricksFilter = s; renderCurrentView(); }
function renderTricksAndNotes() {
  const subjects = ["All", ...new Set(state.data.tricksVault.map((t) => t.subject))];
  const filteredTricks = state.tricksFilter === "All" ? state.data.tricksVault : state.data.tricksVault.filter((t) => t.subject === state.tricksFilter);
  const editingS = state.editingStrategyId ? state.data.tricksVault.find((t) => t.id === state.editingStrategyId) : null;
  return `
    <div class="stack-md">
      <section class="card card-accent row-between">
        <h3 class="card-title">মেমোরি ট্রিক</h3>
        <div class="tab-bar">${subjects.map((s) => `<button type="button" class="tab-btn ${state.tricksFilter === s ? "active" : ""}" onclick="setTricksFilter('${escapeHtml(s)}')">${s === "All" ? "সব" : escapeHtml(s)}</button>`).join("")}</div>
      </section>
      ${editingS ? `
        <section class="card card-slate stack-sm">
          <div class="row-between"><h3 class="card-title-sm">ট্রিক / স্ট্র্যাটেজি সম্পাদনা</h3><button type="button" class="btn btn-outline btn-sm" onclick="state.editingStrategyId = null; renderCurrentView()">বাতিল</button></div>
          <div class="grid-2"><input id="esSubject" name="esSubject" value="${escapeHtml(editingS.subject)}" aria-label="বিষয়" /><input id="esTitle" name="esTitle" value="${escapeHtml(editingS.title)}" aria-label="শিরোনাম" /></div>
          <input id="esTrick" name="esTrick" value="${escapeHtml(editingS.trick)}" aria-label="মূল সূত্র" />
          <textarea id="esDetail" name="esDetail" rows="2" aria-label="বিস্তারিত">${escapeHtml(editingS.detail)}</textarea>
          <div><button type="button" class="btn btn-crimson" onclick="saveEditedStrategy('${editingS.id}')">আপডেট করুন</button></div>
        </section>
      ` : ""}
      <div class="grid-2">
        ${filteredTricks.map((t) => `
          <article class="card stack-sm">
            <div class="row-between">
              <span class="badge badge-imp">${escapeHtml(t.subject)}</span>
              ${t.isCustom ? `<div class="row-wrap"><button type="button" class="btn btn-outline btn-sm" onclick="state.editingStrategyId = '${t.id}'; renderCurrentView()" aria-label="ট্রিক সম্পাদনা">${icon("edit", 13)}</button><button type="button" class="btn btn-danger btn-sm" onclick="deleteCustomStrategy('${t.id}')" aria-label="ট্রিক মুছুন">${icon("trash", 13)}</button></div>` : ""}
            </div>
            <h4 class="card-title-sm">${escapeHtml(t.title)}</h4>
            <div class="trick-box"><span class="text-strong">সূত্র / ছন্দ:</span> ${escapeHtml(t.trick)}</div>
            <p class="secondary">${escapeHtml(t.detail)}</p>
          </article>
        `).join("")}
      </div>
      <div class="grid-2 align-start">
        <section class="card stack-sm">
          <h3 class="card-title">নতুন পার্সোনাল নোট লিখুন</h3>
          <input id="noteTitle" name="noteTitle" placeholder="নোটের শিরোনাম" aria-label="নোটের শিরোনাম" />
          <input id="noteSubject" name="noteSubject" placeholder="বিষয়" value="বাংলাদেশ" aria-label="নোটের বিষয়" />
          <textarea id="noteContent" name="noteContent" rows="5" placeholder="শর্ট নোট, তারিখ বা সূত্র লিখুন" aria-label="নোটের বিবরণ"></textarea>
          <div><button type="button" class="btn btn-crimson" onclick="saveUserNote()">নোট সংরক্ষণ করুন</button></div>
        </section>
        <section class="card stack-sm">
          <h3 class="card-title">সংরক্ষিত নোটসমূহ (${bnNum(state.data.userNotes.length)})</h3>
          ${state.data.userNotes.length ? state.data.userNotes.map((n) => `
            <div class="note-row ok">
              <div class="row-between"><span class="text-strong">${escapeHtml(n.title)}</span><div class="row-wrap"><span class="badge badge-rel">${escapeHtml(n.subject)}</span><button type="button" class="btn btn-danger btn-sm" onclick="deleteUserNote(${n.id})">মুছুন</button></div></div>
              <p class="secondary pre-wrap mt-2">${escapeHtml(n.content)}</p>
            </div>
          `).join("") : `<p class="muted">এখনো কোনো ব্যক্তিগত নোট সংরক্ষিত নেই।</p>`}
        </section>
      </div>
    </div>
  `;
}
async function saveEditedStrategy(id) {
  state.data = await apiPost("/api/agent/add-strategy", { id, subject: document.getElementById("esSubject").value.trim(), title: document.getElementById("esTitle").value.trim(), trick: document.getElementById("esTrick").value.trim(), detail: document.getElementById("esDetail").value.trim() });
  state.editingStrategyId = null;
  renderCurrentView();
  showToast("ট্রিক আপডেট হয়েছে");
}
async function deleteCustomStrategy(id) { state.data = await apiPost("/api/agent/delete-strategy", { id }); renderCurrentView(); showToast("ট্রিক মুছে ফেলা হয়েছে"); }
async function saveUserNote() {
  const title = document.getElementById("noteTitle").value.trim();
  const subject = document.getElementById("noteSubject").value.trim() || "General";
  const content = document.getElementById("noteContent").value.trim();
  if (!title || !content) return showToast("নোটের শিরোনাম ও বিবরণ লিখুন");
  const res = await apiPost("/api/notes", { title, subject, content });
  state.data.userNotes = res.notes;
  renderCurrentView();
  showToast("নোট সংরক্ষিত হয়েছে");
}
async function deleteUserNote(id) { const res = await apiPost("/api/notes/delete", { id }); state.data.userNotes = res.notes; renderCurrentView(); showToast("নোট মুছে ফেলা হয়েছে"); }

/* ---------------- WRITTEN LAB ---------------- */
function renderWrittenLab() {
  const allW = state.data.writtenQuestions || [];
  const subs = state.data.writtenSubmissions || [];
  const settings = state.data.settings || {};
  const subjects = ["All", ...new Set(allW.map((q) => q.subject))];
  const filtered = allW.filter((q) => state.writtenSubject === "All" || q.subject === state.writtenSubject);
  const currentQ = filtered.find((q) => q.id === state.writtenSelectedId) || filtered[0] || allW[0];
  if (currentQ && state.writtenSelectedId !== currentQ.id && !state.writtenUseCustom) state.writtenSelectedId = currentQ.id;
  const savedKey = settings.gemini_api_key || "";
  const savedModel = settings.gemini_model || "gemini-3.8-flash";

  return `
    <div class="stack-md">
      <section class="card card-accent stack-sm">
        <div class="card-header">
          <h3 class="card-title">Gemini API সেটিংস</h3>
          <span class="badge ${savedKey ? "badge-ok" : "badge-imp"}">${savedKey ? "সংরক্ষিত" : "অফলাইন"}</span>
        </div>
        <form class="grid-3" onsubmit="event.preventDefault(); saveGeminiConfig();">
          <input id="geminiApiKeyInput" name="geminiApiKeyInput" type="password" autocomplete="off" aria-label="Gemini API Key" placeholder="${savedKey ? "নতুন key দিলে আপডেট হবে" : "Gemini API Key (ঐচ্ছিক)"}" />
          <select id="geminiModelSelect" name="geminiModelSelect" aria-label="Gemini model">
            <option value="gemini-3.8-flash" ${savedModel === "gemini-3.8-flash" ? "selected" : ""}>gemini-3.8-flash (সুপারিশকৃত)</option>
            <option value="gemini-4-hydrogen" ${savedModel === "gemini-4-hydrogen" ? "selected" : ""}>gemini-4-hydrogen (গভীর বিশ্লেষণ)</option>
          </select>
          <button type="submit" class="btn btn-slate">${icon("sliders", 14)} সেটিংস সেভ করুন</button>
        </form>
      </section>

      <div class="grid-2 align-start">
        <section class="card stack-sm">
          <div class="card-header">
            <h3 class="card-title-sm">১. প্রশ্ন বাছাই ও উত্তর জমা</h3>
            <button type="button" class="toggle-pill ${state.writtenUseCustom ? "active" : ""}" onclick="toggleWrittenCustomMode()">${state.writtenUseCustom ? `${icon("arrowLeft", 13)} প্রশ্নব্যাংকে ফিরুন` : `${icon("plus", 13)} কাস্টম প্রশ্ন`}</button>
          </div>
          ${!state.writtenUseCustom ? `
            <div class="row-wrap">${subjects.map((s) => `<button type="button" class="chip-btn ${state.writtenSubject === s ? "active" : ""}" onclick="setWrittenSubject('${escapeHtml(s)}')">${s === "All" ? "সব বিষয়" : escapeHtml(s)}</button>`).join("")}</div>
            <select id="writtenQuestionSelect" name="writtenQuestionSelect" aria-label="লিখিত প্রশ্ন নির্বাচন" onchange="selectWrittenQuestion(this.value)">
              ${filtered.map((q) => `<option value="${q.id}" ${currentQ && q.id === currentQ.id ? "selected" : ""}>[${escapeHtml(q.subject)} · ${bnNum(q.marks)} নম্বর] ${escapeHtml(q.question.slice(0, 72))}${q.question.length > 72 ? "..." : ""}</option>`).join("")}
            </select>
            ${currentQ ? `<div class="four-option-box"><div class="row-between mb-2"><span class="badge badge-imp">${escapeHtml(currentQ.paper)}</span><span class="badge badge-most">পূর্ণমান: ${bnNum(currentQ.marks)}</span></div><p class="text-strong pre-wrap">${escapeHtml(currentQ.question)}</p><details class="mt-2"><summary>${icon("chevronDown", 14)}<span>রুব্রিক ও মডেল উত্তর</span></summary><ul class="bullet-list mt-2">${(currentQ.rubric || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul><div class="trick-box pre-wrap mt-2"><span class="text-strong">মডেল উত্তর:</span>\n${escapeHtml(currentQ.sampleAnswer || "")}</div></details></div>` : ""}
          ` : `
            <div class="stack-sm">
              <div class="grid-2">
                <select id="customWrittenSubj" name="customWrittenSubj" aria-label="বিষয়"><option value="বাংলা">বাংলা (২০০)</option><option value="English">English (200)</option><option value="বাংলাদেশ বিষয়াবলি">বাংলাদেশ বিষয়াবলি (২০০)</option><option value="আন্তর্জাতিক বিষয়াবলি">আন্তর্জাতিক বিষয়াবলি (১০০)</option><option value="গাণিতিক যুক্তি">গাণিতিক যুক্তি (৫০)</option><option value="সাধারণ বিজ্ঞান ও প্রযুক্তি">সাধারণ বিজ্ঞান ও প্রযুক্তি (১০০)</option></select>
                <input id="customWrittenMarks" name="customWrittenMarks" type="number" min="1" max="50" value="15" placeholder="পূর্ণমান" aria-label="পূর্ণমান" />
              </div>
              <textarea id="customWrittenPrompt" name="customWrittenPrompt" rows="3" placeholder="যেকোনো বই বা বিগত BCS লিখিত প্রশ্ন লিখুন" aria-label="কাস্টম লিখিত প্রশ্ন"></textarea>
            </div>
          `}
          <div>
            <p class="field-label">২. হাতের লেখার ছবি আপলোড (JPG / PNG / WEBP)</p>
            <label class="upload-dropzone" for="writtenPhotoInput">
              <input id="writtenPhotoInput" name="writtenPhotoInput" type="file" accept="image/*" class="hidden" onchange="handleWrittenImageChange(event)" />
              ${state.writtenUploadDataUrl ? `<span class="badge badge-ok">${icon("check", 13)} ${escapeHtml(state.writtenUploadFilename)}</span><img src="${state.writtenUploadDataUrl}" class="upload-preview-img" alt="আপলোড করা খাতার প্রিভিউ" />` : `${icon("upload", 22)}<span class="text-strong">খাতার ছবি নির্বাচন করতে ক্লিক করুন</span><span class="muted">হাতের লেখার স্পষ্ট ছবি আপলোড করুন</span>`}
            </label>
            ${state.writtenUploadDataUrl ? `<button type="button" class="btn btn-outline btn-sm mt-2" onclick="clearWrittenImage()">${icon("x", 13)} ছবি সরান</button>` : ""}
          </div>
          <div><label class="field-label" for="writtenTypedInput">৩. অথবা উত্তর টাইপ করুন</label><textarea id="writtenTypedInput" name="writtenTypedInput" rows="5" placeholder="বাংলা বা ইংরেজিতে উত্তর লিখুন" oninput="state.writtenTypedAnswer = this.value">${escapeHtml(state.writtenTypedAnswer)}</textarea></div>
          <div class="grid-2" style="align-items:center"><input id="writtenSelfScore" name="writtenSelfScore" type="number" step="0.5" min="0" max="50" placeholder="সেল্ফ-নম্বর (ঐচ্ছিক)" aria-label="সেল্ফ-নম্বর" /><span class="muted">API ছাড়া নিজস্ব নম্বর বসাতে চাইলে</span></div>
          <div class="stack-xs">
            <button type="button" class="btn btn-crimson btn-lg" ${state.writtenSubmitting ? "disabled" : ""} onclick="submitWrittenAnswer('gemini')">${state.writtenSubmitting ? "মূল্যায়ন চলছে…" : "মূল্যায়ন করুন"}</button>
            <div class="grid-2">
              <button type="button" class="btn btn-warn" ${state.writtenSubmitting ? "disabled" : ""} onclick="submitWrittenAnswer('prepare_chat')">${icon("copy", 14)} প্রম্পট</button>
              <button type="button" class="btn btn-slate" ${state.writtenSubmitting ? "disabled" : ""} onclick="submitWrittenAnswer('self_rubric')">${icon("check", 14)} রুব্রিক সেভ</button>
            </div>
          </div>
          ${state.writtenLastError ? `<div class="note-row err"><span class="text-strong">${icon("alert", 14)} ত্রুটি:</span> ${escapeHtml(state.writtenLastError)}</div>` : ""}
        </section>

        <div class="stack-md">
          ${state.writtenLastChatPrompt ? `<section class="card card-accent stack-sm"><div class="card-header"><h3 class="card-title-sm">চ্যাট মূল্যায়ন প্রম্পট</h3><button type="button" class="btn btn-ink btn-sm" onclick="copyWrittenChatPrompt()">${icon("copy", 13)} কপি করুন</button></div>${state.writtenLastImagePath ? `<div class="note-row ok"><span class="text-strong">সেভ করা ছবির পাথ:</span> <code>${escapeHtml(state.writtenLastImagePath)}</code></div>` : ""}<div class="written-prompt-box">${escapeHtml(state.writtenLastChatPrompt)}</div></section>` : ""}
          <section class="card stack-sm">
            <h3 class="card-title-sm">মূল্যায়িত খাতার হিস্ট্রি (${bnNum(subs.length)})</h3>
            ${subs.length ? subs.map((s) => {
              const modeLabel = s.evaluator_mode === "gemini" ? "Gemini পরীক্ষক" : s.evaluator_mode === "prepare_chat" ? "চ্যাট এক্সপোর্ট" : "অফলাইন রুব্রিক";
              const pct = s.max_marks ? Math.round((s.awarded_marks / s.max_marks) * 100) : 0;
              return `
                <article class="submission-card stack-sm">
                  <div class="row-between"><div class="row-wrap"><span class="badge badge-imp">${escapeHtml(s.subject)}</span><span class="badge badge-rel">${modeLabel}</span></div><div class="row-wrap"><span class="badge ${pct >= 65 ? "badge-ok" : pct >= 45 ? "badge-imp" : "badge-most"}">${bnNum(s.awarded_marks)}/${bnNum(s.max_marks)} (${bnNum(pct)}%)</span><span class="muted mono">${escapeHtml((s.created_at || "").slice(0, 16))}</span></div></div>
                  <p class="text-strong">${escapeHtml(s.question_title)}</p>
                  ${s.imageUrl ? `<a href="${escapeHtml(s.imageUrl)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(s.imageUrl)}" class="written-thumb" alt="মূল্যায়িত খাতা" /></a>` : ""}
                  ${s.typed_answer ? `<details><summary>${icon("chevronDown", 14)}<span>টাইপ করা উত্তর</span></summary><p class="secondary pre-wrap mt-2">${escapeHtml(s.typed_answer)}</p></details>` : ""}
                  ${(s.strengths || []).length ? `<div class="note-row ok"><p class="text-strong">সঠিক দিক</p><ul class="bullet-list">${s.strengths.map((st) => `<li>${escapeHtml(st)}</li>`).join("")}</ul></div>` : ""}
                  ${(s.mistakes || []).length ? `<div class="note-row err"><p class="text-strong">ভুল ও উন্নতির জায়গা</p><ul class="bullet-list">${s.mistakes.map((mk) => `<li>${escapeHtml(mk)}</li>`).join("")}</ul></div>` : ""}
                  ${s.improvement_notes ? `<div class="trick-box pre-wrap"><span class="text-strong">রিভিশন নোটস:</span>\n${escapeHtml(s.improvement_notes)}</div>` : ""}
                  <div class="row-between"><span class="muted">${escapeHtml(s.raw_feedback || "")}</span><div class="row-wrap"><button type="button" class="btn btn-slate btn-sm" onclick="saveWrittenNote(${s.id})">${icon("bookmark", 13)} নোটে সেভ</button><button type="button" class="btn btn-danger btn-sm" aria-label="খাতা মুছুন" onclick="deleteWrittenSubmission(${s.id})">${icon("trash", 13)}</button></div></div>
                </article>
              `;
            }).join("") : `<p class="muted">এখনো কোনো লিখিত খাতা জমা দেওয়া হয়নি।</p>`}
          </section>
        </div>
      </div>
    </div>
  `;
}

function setWrittenSubject(s) { state.writtenSubject = s; state.writtenSelectedId = null; renderCurrentView(); }
function selectWrittenQuestion(id) { state.writtenSelectedId = id; state.writtenLastError = ""; renderCurrentView(); }
function toggleWrittenCustomMode() { state.writtenUseCustom = !state.writtenUseCustom; renderCurrentView(); }
function handleWrittenImageChange(event) { const file = event.target.files && event.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { state.writtenUploadDataUrl = String(reader.result || ""); state.writtenUploadFilename = file.name || "answer.jpg"; renderCurrentView(); showToast("খাতার ছবি লোড হয়েছে"); }; reader.readAsDataURL(file); }
function clearWrittenImage() { state.writtenUploadDataUrl = ""; state.writtenUploadFilename = ""; renderCurrentView(); }
async function saveGeminiConfig() { const keyInput = document.getElementById("geminiApiKeyInput"); const modelSelect = document.getElementById("geminiModelSelect"); const payload = { gemini_model: modelSelect ? modelSelect.value : "gemini-3.8-flash" }; if (keyInput && keyInput.value.trim()) payload.gemini_api_key = keyInput.value.trim(); state.data = await apiPost("/api/settings", payload); renderCurrentView(); showToast("Gemini সেটিংস সেভ হয়েছে"); }
async function submitWrittenAnswer(mode) {
  if (state.writtenSubmitting) return;
  const typedEl = document.getElementById("writtenTypedInput"); if (typedEl) state.writtenTypedAnswer = typedEl.value;
  const selfScoreEl = document.getElementById("writtenSelfScore");
  const selfScore = selfScoreEl && selfScoreEl.value !== "" ? Number(selfScoreEl.value) : null;
  let questionId = state.writtenSelectedId, customQuestion = null;
  if (state.writtenUseCustom) {
    const qText = (document.getElementById("customWrittenPrompt")?.value || "").trim();
    if (!qText) return showToast("কাস্টম লিখিত প্রশ্নটি লিখুন");
    questionId = `wr-custom-${Date.now()}`;
    customQuestion = { subject: document.getElementById("customWrittenSubj")?.value || "বাংলাদেশ বিষয়াবলি", marks: Number(document.getElementById("customWrittenMarks")?.value || 15), question: qText };
  }
  if (!state.writtenUploadDataUrl && !state.writtenTypedAnswer.trim()) return showToast("খাতার ছবি আপলোড করুন অথবা উত্তর টাইপ করুন");
  state.writtenSubmitting = true; state.writtenLastError = ""; renderCurrentView();
  try {
    const modelSel = document.getElementById("geminiModelSelect");
    const keyInput = document.getElementById("geminiApiKeyInput");
    const resp = await fetch("/api/written/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ questionId, customQuestion, typedAnswer: state.writtenTypedAnswer, imageBase64: state.writtenUploadDataUrl, imageFilename: state.writtenUploadFilename, mode, selfScore, geminiModel: modelSel ? modelSel.value : undefined, geminiApiKey: keyInput && keyInput.value.trim() ? keyInput.value.trim() : undefined }) });
    const res = await resp.json();
    if (res.chatPrompt) state.writtenLastChatPrompt = res.chatPrompt;
    if (res.imageAbsPath) state.writtenLastImagePath = res.imageAbsPath;
    if (!resp.ok || res.error) { state.writtenLastError = res.error || "মূল্যায়ন ব্যর্থ হয়েছে"; showToast("সমস্যা হয়েছে — নিচের বার্তা দেখুন"); }
    else { state.data = res.bootstrap; updateTopStats(); if (mode === "prepare_chat" && state.writtenLastChatPrompt) { try { await navigator.clipboard.writeText(state.writtenLastChatPrompt); showToast("প্রম্পট ক্লিপবোর্ডে কপি হয়েছে"); } catch { showToast("প্রম্পট তৈরি হয়েছে — ডান পাশ থেকে কপি করুন"); } } else showToast(mode === "gemini" ? "Gemini মূল্যায়ন সম্পন্ন হয়েছে" : "খাতা ও রুব্রিক চেক সেভ হয়েছে"); }
  } catch (err) { state.writtenLastError = String(err); showToast("সার্ভার সংযোগে সমস্যা হয়েছে"); }
  finally { state.writtenSubmitting = false; renderCurrentView(); }
}
async function copyWrittenChatPrompt() { if (!state.writtenLastChatPrompt) return; try { await navigator.clipboard.writeText(state.writtenLastChatPrompt); showToast("প্রম্পট ক্লিপবোর্ডে কপি হয়েছে"); } catch { showToast("টেক্সট সিলেক্ট করে Ctrl+C / Cmd+C চাপুন"); } }
async function saveWrittenNote(submissionId) { state.data = await apiPost("/api/written/save-note", { submissionId }); renderCurrentView(); showToast("লিখিত নোট My Notes-এ সেভ হয়েছে"); }
async function deleteWrittenSubmission(submissionId) { state.data = await apiPost("/api/written/delete", { submissionId }); renderCurrentView(); showToast("জমা দেওয়া খাতা মুছে ফেলা হয়েছে"); }

/* ---------------- EVENT WIRING & KEYBOARD SHORTCUTS ---------------- */
document.getElementById("navList").addEventListener("click", (e) => { const btn = e.target.closest(".nav-btn"); if (!btn) return; switchView(btn.dataset.view); });
document.getElementById("studentModeSelect").addEventListener("change", async (e) => { const mode = e.target.value; state.data = await apiPost("/api/settings", { student_mode: mode }); if (state.currentView === "dashboard") renderCurrentView(); showToast("শিডিউল মোড আপডেট হয়েছে"); });
document.getElementById("themeToggleBtn").addEventListener("click", async () => { const isDark = document.body.classList.toggle("theme-dark"); document.body.classList.toggle("theme-light", !isDark); updateThemeButton(); state.data = await apiPost("/api/settings", { theme: isDark ? "dark" : "light" }); });
document.getElementById("mobileNavOpenBtn").addEventListener("click", () => setMobileNavOpen(true));
document.getElementById("mobileNavCloseBtn").addEventListener("click", () => setMobileNavOpen(false));
document.getElementById("navBackdrop").addEventListener("click", () => setMobileNavOpen(false));
document.getElementById("globalSearchOpenBtn").addEventListener("click", openSearchModal);
document.getElementById("searchCloseBtn").addEventListener("click", closeSearchModal);
document.getElementById("searchBackdrop").addEventListener("click", closeSearchModal);
document.getElementById("globalSearchInput").addEventListener("input", (e) => renderSearchResults(e.target.value));

document.addEventListener("keydown", (e) => {
  const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
  const isTyping = tag === "input" || tag === "textarea" || tag === "select";

  if (e.key === "Escape") {
    if (state._searchOpen) closeSearchModal();
    else if (state._introOpen) closeShelfIntro();
    else setMobileNavOpen(false);
    return;
  }

  if (state._introOpen) {
    if ((e.key === "Enter" || e.key === " ") && !state._introOpening && !isTyping) {
      e.preventDefault();
      openHeroBook();
    }
    return;
  }

  if (e.key === "/" && !isTyping && !state._searchOpen) {
    e.preventDefault();
    openSearchModal();
    return;
  }

  if (state.currentView === "exam" && state.activeExam && !state.activeExam.submitted && !isTyping && !state._searchOpen) {
    const qs = state.activeExam.questions;
    if (["1", "2", "3", "4"].includes(e.key)) {
      const q = qs[state.activeQIdx];
      if (q) {
        e.preventDefault();
        selectOption(q.id, Number(e.key) - 1, state.activeQIdx);
      }
    } else if (e.key.toLowerCase() === "j" || e.key === "ArrowDown") {
      e.preventDefault();
      state.activeQIdx = Math.min(qs.length - 1, state.activeQIdx + 1);
      renderCurrentView();
      const card = document.querySelector(`[data-q-idx="${state.activeQIdx}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (e.key.toLowerCase() === "k" || e.key === "ArrowUp") {
      e.preventDefault();
      state.activeQIdx = Math.max(0, state.activeQIdx - 1);
      renderCurrentView();
      const card = document.querySelector(`[data-q-idx="${state.activeQIdx}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
});

updateEditionDate();
updateThemeButton();
initShelfIntro();
bootstrap();
