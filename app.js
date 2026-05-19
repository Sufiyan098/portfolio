// ====== Config & Helpers ======
const TZ = "Asia/Karachi";
const YEARS = 3;
const MS_DAY = 24 * 60 * 60 * 1000;
const START_DATE = new Date(2026, 3, 1); // April 1, 2026
START_DATE.setHours(0, 0, 0, 0);

const TRACK_SEQUENCE = [
  "Frontend Mastery",
  "Backend Architecture",
  "Databases & Services",
  "MERN Assembly",
  "DevOps & Reliability",
  "DSA & Quant Aptitude",
  "AI & Agentic Systems",
];

function getTrackForDate(date) {
  const dayIndex = Math.floor((date - START_DATE) / MS_DAY);
  const normalized = ((dayIndex % TRACK_SEQUENCE.length) + TRACK_SEQUENCE.length) % TRACK_SEQUENCE.length;
  return TRACK_SEQUENCE[normalized];
}

const PHASES = [
  {
    year: 1,
    title:
      "Year 1 (Apr 2026 – Mar 2027): Sequential Frontend → Backend → Databases → MERN assembly with agentic UX checkpoints",
  },
  {
    year: 2,
    title:
      "Year 2 (Apr 2027 – Mar 2028): DevOps & reliability, C++ foundations, and quant aptitude fundamentals tied to the stack",
  },
  {
    year: 3,
    title:
      "Year 3 (Apr 2028 – Mar 2029): C++ DSA mastery, Quant prep, and AI/agentic system production readiness",
  },
];

const CURRICULUM = {
  "Frontend Mastery": [
    "HTML semantic layout, responsive grids, and inclusive design",
    "CSS patterns: variables, flexbox, grid, and animation principles",
    "Modern JavaScript (ES2023) with fetch / async flows",
    "React / Preact fundamentals, component breakdown, props",
    "Design tokens, Storybook docs, and UI prototyping",
    "Browser tooling: devtools, Accessibility tree, Lighthouse",
    "Agentic prompt UI review: map front-end flows to agentic hooks",
    "Micro-interactions for prompts & response affirmations",
    "Motion and feedback loops to reinforce agentic guidance",
    "Document UX decisions + pair/stakeholder notes",
  ],
  "Backend Architecture": [
    "Node.js + Express or Fastify service wiring",
    "API contract design with OpenAPI / JSON Schema",
    "JWT / OAuth flows and session management",
    "Middleware patterns, logging, and structured errors",
    "Integrate agentic reasoning services (prompt orchestration hooks)",
    "Request tracing + performance budgets for prompt pipelines",
    "Feature toggles for agentic pathways and fallbacks",
    "Backend unit & integration tests (Jest / Supertest)",
    "Security hardening: rate limiting, sanitization",
    "Collaborate with frontend on state + prompt requirements",
  ],
  "Databases & Services": [
    "Relational schema design with Postgres / MySQL",
    "NoSQL modeling for flexible prompt metadata (MongoDB)",
    "Data pipelines: ingestion, normalization, validation",
    "Indexes, transactions, backups, and read replicas",
    "Vector search + embeddings for agentic context stores",
    "Caching layers (Redis) for fast agentic session recall",
    "Observability over query performance + cold starts",
    "Role-based access + audit trails",
    "ETL jobs for training datasets + evaluation logs",
    "Document data contracts for full-stack handoff",
  ],
  "MERN Assembly": [
    "Connect React UI with Express APIs end-to-end",
    "State syncing, optimistic UI updates, and caching",
    "File uploads, media pipelines, and S3 integration",
    "Payments, webhooks, and transactional notifications",
    "Real-time WebSockets events and agentic action broadcast",
    "Event-driven architecture + pub/sub (Redis / Kafka)",
    "Project: Airbnb-style listing and booking flow",
    "Project: LinkedIn-style professional feed",
    "CI hooks + linting + bundler fine-tuning",
    "Document deployment steps and rollback plan",
  ],
  "DevOps & Reliability": [
    "Docker containers, Compose, and custom tooling",
    "Kubernetes basics and local micro-cluster setup",
    "CI/CD pipelines with GitHub Actions / Jenkins",
    "Monitoring (Prometheus, Grafana) + alerting thresholds",
    "Deploy agentic backends with health checks",
    "Secrets management, config drift, and policy-as-code",
    "Load balancing, autoscaling, and performance tuning",
    "Chaos experiments on critical routes + agentic responses",
    "Documentation of SLOs + incident runbooks",
    "Cost monitoring and observability-playbook reviews",
  ],
  "DSA & Quant Aptitude": [
    "C++ core syntax, memory, and object-oriented patterns",
    "Arrays, strings, linked lists, trees, and graph traversals in C++",
    "Dynamic programming, greedy, and recursion using C++ STL",
    "Quant aptitude: number sense, business math, time-speed-distance",
    "Data interpretation, probability, permutations/combinations drills",
    "Mock interviews: whiteboard DSA + explainable proofs",
    "Agentic reasoning for DSA: prompt-engineered problem solvers",
    "Competitive programming rhythm + contest post-mortems",
    "Quant mindset: puzzles, estimation, and risk-weighted choices",
    "Document solution approaches and share with copilots",
  ],
  "AI & Agentic Systems": [
    "Python for AI, pandas, NumPy, and data wrangling",
    "Machine learning algorithms and evaluation loops",
    "Deep learning (PyTorch / TensorFlow) model basics",
    "Transformer architecture, attention, and fine-tuning",
    "NLP fundamentals, datasets, metrics, bias audits",
    "Agentic orchestration: multi-step planning + tool use",
    "RAG + vector search + LangChain / LlamaIndex labs",
    "Build ChatGPT-style clone with RAG + agentic triggers",
    "Prototype AI SaaS + healthcare agent assistant flows",
    "Production readiness: cost, latency, guardrails, bias",
  ],
};

const BUILD_PROMPTS = {
  "Frontend Mastery": "Ship a responsive UI slice or prototype prompt experience and document UX trade-offs",
  "Backend Architecture": "Deliver an API route or background job with validation, logging, and agentic annotations",
  "Databases & Services": "Model data/storage for a feature and prove queries + agentic cache flows",
  "MERN Assembly": "Link React → Express → DB for a feature (payments, uploads, real-time, agents)",
  "DevOps & Reliability": "Automate a deployment, monitoring, or incident drill with agentic observability",
  "DSA & Quant Aptitude": "Solve a C++ DSA challenge plus quant puzzle while narrating the reasoning",
  "AI & Agentic Systems": "Prototype an agentic AI action flow with RAG, LangChain, or GPT endpoints",
};

function isoDate(d) {
  const dt = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  return dt.toISOString().slice(0, 10);
}
function startOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function endOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}
function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
function hashId(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return (h >>> 0).toString(36);
}
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\n/g, '<br>');
}

function debounce(fn, ms) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), ms);
  };
}

// ====== Storage ======
const LS_KEY = "bmi_5y_planner_state_v1";
function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : { done: {}, custom: {} };
  } catch {
    return { done: {}, custom: {} };
  }
}
function saveState(s) {
  localStorage.setItem(LS_KEY, JSON.stringify(s));
}
let STATE = loadState();

// ====== Task generation ======
function buildTasksForDay(date) {
  const yearDiff = date.getFullYear() - START_DATE.getFullYear();
  const phaseIdx = Math.min(Math.max(0, yearDiff), PHASES.length - 1);
  const track = getTrackForDate(date);
  const weekIndex = Math.floor((date - START_DATE) / MS_DAY / 7);
  const modules = CURRICULUM[track] || [];
  const mA = modules.length
    ? modules[weekIndex % modules.length]
    : "Focus block";
  const mB = modules.length
    ? modules[(weekIndex + 1) % modules.length]
    : "Implementation";

  const learn = `LEARN: ${mA}`;
  const buildPrompt =
    BUILD_PROMPTS[track] || "Work on a focused implementation plus reflection";
  const build = `BUILD: ${buildPrompt}`;
  const project =
    phaseIdx === 0
      ? "PROJECT: Deliver a sequential MERN MVP that ties frontend, backend, and agentic UX flows together"
      : phaseIdx === 1
      ? "PROJECT: Harden a resilient DevOps/reliability pipeline with C++ DSA tooling and quant observability"
      : "PROJECT: Ship a C++ DSA + Quant aptitude lab plus AI/agentic system production bundle";

  const idBase = isoDate(date);
  return [learn, `DO: ${mB}`, build, project].map((t, i) => ({
    id: hashId(idBase + ":" + i + ":" + t),
    text: t,
  }));
}

// ====== Calendar rendering ======
const monthTitle = document.getElementById("monthTitle");
const calGrid = document.getElementById("calGrid");
const dowRow = document.getElementById("dowRow");
["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((d) => {
  const el = document.createElement("div");
  el.className = "dow";
  el.textContent = d;
  dowRow.appendChild(el);
});

let currentMonth = startOfMonth(START_DATE);
let selectedDate = new Date(START_DATE);

function dayProgress(d) {
  const base = 4;
  const key = isoDate(d);
  const done = Object.values(STATE.done[key] || {}).filter(Boolean).length;
  const total = base + (STATE.custom[key] || []).length;
  return Math.min(100, Math.round((done / Math.max(1, total)) * 100));
}

function renderCalendar() {
  monthTitle.textContent = currentMonth.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
  calGrid.innerHTML = "";
  const start = startOfMonth(currentMonth);
  const end = endOfMonth(currentMonth);
  const firstDow = start.getDay();
  for (let i = 0; i < firstDow; i++) {
    const blank = document.createElement("div");
    calGrid.appendChild(blank);
  }
  for (let d = 1; d <= end.getDate(); d++) {
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      d
    );
    const cell = document.createElement("button");
    cell.className = "day";
    if (isSameDay(date, selectedDate)) cell.classList.add("selected");
    const trackLabel = getTrackForDate(date);
    cell.innerHTML = `<div class="row" style="justify-content:space-between"><span class="dnum">${d}</span><span class="track">${trackLabel}</span></div>`;
    const bar = document.createElement("div");
    bar.className = "bar";
    const fill = document.createElement("span");
    fill.style.width = dayProgress(date) + "%";
    bar.appendChild(fill);
    cell.appendChild(bar);
    cell.addEventListener("click", () => {
      selectedDate = date;
      renderCalendar();
      renderTasks();
    });
    calGrid.appendChild(cell);
  }
}

// ====== Tasks rendering ======
const taskTitle = document.getElementById("taskTitle");
const taskList = document.getElementById("taskList");
const customInput = document.getElementById("customInput");
const addCustomBtn = document.getElementById("addCustom");
const completeAllBtn = document.getElementById("completeAll");
const clearChecksBtn = document.getElementById("clearChecks");

function renderTasks() {
  taskTitle.textContent = `${selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })}`;
  const gen = buildTasksForDay(selectedDate);
  const key = isoDate(selectedDate);
  const done = STATE.done[key] || {};
  const custom = STATE.custom[key] || [];

  taskList.innerHTML = "";
  [...gen, ...custom].forEach((t) => {
    const row = document.createElement("div");
    row.className = "task";
    if (done[t.id]) row.classList.add("done");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !!done[t.id];
    cb.addEventListener("change", () => {
      STATE.done[key] = {
        ...(STATE.done[key] || {}),
        [t.id]: cb.checked,
      };
      saveState(STATE);
      renderTasks();
      renderCalendar();
      updateOverall();
    });
    const label = document.createElement("label");
    label.textContent = t.text;
    row.appendChild(cb);
    row.appendChild(label);
    // show delete for custom items
    if (custom.find((c) => c.id === t.id)) {
      const del = document.createElement("button");
      del.className = "del";
      del.title = "Remove";
      del.textContent = "✕";
      del.addEventListener("click", () => {
        STATE.custom[key] = (STATE.custom[key] || []).filter(
          (x) => x.id !== t.id
        );
        if (STATE.done[key]) delete STATE.done[key][t.id];
        saveState(STATE);
        renderTasks();
        renderCalendar();
        updateOverall();
      });
      row.appendChild(del);
    }
    taskList.appendChild(row);
  });
}

addCustomBtn.addEventListener("click", () => {
  const text = (customInput.value || "").trim();
  if (!text) return;
  const key = isoDate(selectedDate);
  const list = STATE.custom[key] ? [...STATE.custom[key]] : [];
  const item = {
    id: hashId(key + ":custom:" + text + ":" + list.length),
    text,
  };
  list.push(item);
  STATE.custom[key] = list;
  saveState(STATE);
  customInput.value = "";
  renderTasks();
  renderCalendar();
  updateOverall();
});
customInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addCustomBtn.click();
  }
});

completeAllBtn.addEventListener("click", () => {
  const key = isoDate(selectedDate);
  const gen = buildTasksForDay(selectedDate);
  const custom = STATE.custom[key] || [];
  STATE.done[key] = STATE.done[key] || {};
  [...gen, ...custom].forEach((t) => (STATE.done[key][t.id] = true));
  saveState(STATE);
  renderTasks();
  renderCalendar();
  updateOverall();
});
clearChecksBtn.addEventListener("click", () => {
  const key = isoDate(selectedDate);
  STATE.done[key] = {};
  saveState(STATE);
  renderTasks();
  renderCalendar();
  updateOverall();
});

// ====== Progress ======
const overallBar = document.getElementById("overallBar");
const overallNums = document.getElementById("overallNums");
function updateOverall() {
  // compute for 5 years range
  const end = new Date(START_DATE);
  end.setDate(end.getDate() + YEARS * 365);
  const totalDays = Math.ceil((end - START_DATE) / MS_DAY);
  const baseTasks = totalDays * 4;
  let completed = 0;
  Object.values(STATE.done).forEach((day) => {
    completed += Object.values(day || {}).filter(Boolean).length;
  });
  const pct = Math.min(
    100,
    Math.round((completed / Math.max(1, baseTasks)) * 100)
  );
  overallBar.style.width = pct + "%";
  overallNums.textContent = `${completed.toLocaleString()} done • ${pct}%`;
  // streak feature removed
}

// streak feature removed

// ====== Export / Import / Reset ======
const exportBtn = document.getElementById("exportBtn");
const importFile = document.getElementById("importFile");
const resetBtn = document.getElementById("resetBtn");
const resetBtn2 = document.getElementById("resetBtn2");



exportBtn.addEventListener("click", () => {
  const payload = JSON.stringify(STATE, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `bmi-planner-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

importFile.addEventListener("change", (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      STATE = JSON.parse(rd.result);
      saveState(STATE);
      renderTasks();
      renderCalendar();
      updateOverall();
      alert("Import OK");
    } catch {
      alert("Invalid JSON");
    }
  };
  rd.readAsText(f);
});

// Show reset modal instead of native confirm
const resetModal = document.getElementById('resetModal');
const confirmResetBtn = document.getElementById('confirmReset');
const cancelResetBtn = document.getElementById('cancelReset');
const closeResetModalBtn = document.getElementById('closeResetModal');

function openResetModal() {
  if (!resetModal) return;
  resetModal.classList.remove('hidden');
}

function closeResetModal() {
  if (!resetModal) return;
  resetModal.classList.add('hidden');
}

function showNotification(text) {
  const notification = document.createElement('div');
  notification.textContent = text;
  notification.style.position = 'fixed';
  notification.style.bottom = '20px';
  notification.style.right = '20px';
  notification.style.background = 'var(--ok)';
  notification.style.color = '#fff';
  notification.style.padding = '12px 16px';
  notification.style.borderRadius = '8px';
  notification.style.zIndex = '9999';
  notification.style.fontSize = '14px';
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 2500);
}

// Use event delegation for controls that might be re-rendered by other scripts (themes)
document.addEventListener('click', (e) => {
  const target = e.target;
  // open reset modal when resetBtn or resetBtn2 (or their children) are clicked
  if (target.closest && target.closest('#resetBtn, #resetBtn2')) {
    e.preventDefault();
    openResetModal();
    return;
  }
  // cancel reset
  if (target.closest && target.closest('#cancelReset')) {
    e.preventDefault();
    closeResetModal();
    return;
  }
  // close modal via top-right close button
  if (target.closest && target.closest('#closeResetModal')) {
    e.preventDefault();
    closeResetModal();
    return;
  }
  // confirm reset
  if (target.closest && target.closest('#confirmReset')) {
    e.preventDefault();
    // Close modal immediately and perform reset with delay
    closeResetModal();
    // disable the clicked element if possible
    const btn = target.closest('#confirmReset');
    if (btn) btn.disabled = true;
    setTimeout(() => {
      STATE = { done: {}, custom: {} };
      saveState(STATE);
      try { localStorage.removeItem('bmi_notes_v1'); } catch {}
      try { localStorage.removeItem('bmi_day_notes_v1'); } catch {}
      // streak data removed; nothing to clear
      try { localStorage.removeItem('bmi_video_progress_v1'); } catch {}
      renderTasks();
      renderCalendar();
      updateOverall();
      showNotification('All progress reset');
      if (btn) btn.disabled = false;
    }, 2000);
    return;
  }
});

if (confirmResetBtn) confirmResetBtn.addEventListener('click', () => {
  // Close modal immediately for smooth transition
  closeResetModal();

  // Disable the confirm button to prevent duplicate clicks (if still in DOM)
  try { confirmResetBtn.disabled = true; } catch {}

  // Perform reset after 2s delay
  setTimeout(() => {
    STATE = { done: {}, custom: {} };
    saveState(STATE);
    // also clear notes
    try { localStorage.removeItem('bmi_notes_v1'); } catch {}
    try { localStorage.removeItem('bmi_day_notes_v1'); } catch {}
    // streak data removed; nothing to clear
    try { localStorage.removeItem('bmi_video_progress_v1'); } catch {}
    renderTasks();
    renderCalendar();
    updateOverall();
    showNotification('All progress reset');
    try { confirmResetBtn.disabled = false; } catch {}
  }, 2000);
});

// ====== Phases list ======
const phaseList = document.getElementById("phaseList");
PHASES.forEach((p) => {
  const li = document.createElement("li");
  li.textContent = `${p.year}. ${p.title}`;
  phaseList.appendChild(li);
});

// ====== Month nav ======
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
prevMonthBtn.addEventListener("click", () => {
  currentMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() - 1,
    1
  );
  renderCalendar();
});
nextMonthBtn.addEventListener("click", () => {
  currentMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    1
  );
  renderCalendar();
});

// ====== Week View ======
let weekViewMode = false;
let weekStartDate = new Date();
weekStartDate.setDate(weekStartDate.getDate() - weekStartDate.getDay());
weekStartDate.setHours(0, 0, 0, 0);

function renderWeekView() {
  const monthViewContainer = document.getElementById('monthViewContainer');
  const weekViewContainer = document.getElementById('weekViewContainer');
  const weekRangeDisplay = document.getElementById('weekRangeDisplay');
  const weekGrid = document.getElementById('weekGrid');
  
  if (weekViewMode) {
    monthViewContainer.style.display = 'none';
    weekViewContainer.style.display = 'block';
    
    const weekEndDate = new Date(weekStartDate);
    weekEndDate.setDate(weekEndDate.getDate() + 6);
    
    const formatRange = `${weekStartDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekEndDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
    weekRangeDisplay.textContent = formatRange;
    
    weekGrid.innerHTML = '';
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStartDate);
      date.setDate(date.getDate() + i);
      const key = isoDate(date);
      const done = STATE.done[key] || {};
      const gen = buildTasksForDay(date);
      const custom = STATE.custom[key] || [];
      const total = gen.length + custom.length;
      const completed = Object.values(done).filter(Boolean).length;
      
      const dayEl = document.createElement('div');
      dayEl.style.padding = '12px';
      dayEl.style.borderRadius = '8px';
      dayEl.style.background = 'rgba(255,255,255,0.02)';
      dayEl.style.border = '1px solid rgba(255,255,255,0.05)';
      dayEl.style.textAlign = 'center';
      dayEl.style.cursor = 'pointer';
      dayEl.style.transition = 'all 0.2s';
      
      if (isSameDay(date, selectedDate)) {
        dayEl.style.border = '2px solid var(--ok)';
      }
      
      dayEl.addEventListener('mouseenter', () => {
        dayEl.style.background = 'rgba(255,255,255,0.08)';
      });
      dayEl.addEventListener('mouseleave', () => {
        dayEl.style.background = 'rgba(255,255,255,0.02)';
      });
      
      dayEl.addEventListener('click', () => {
        selectedDate = date;
        renderTasks();
        renderWeekView();
      });
      
      const dayName = document.createElement('div');
      dayName.style.fontSize = '12px';
      dayName.style.color = 'var(--muted)';
      dayName.textContent = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      const dayNum = document.createElement('div');
      dayNum.style.fontSize = '24px';
      dayNum.style.fontWeight = '900';
      dayNum.style.color = 'var(--text)';
      dayNum.style.margin = '4px 0';
      dayNum.textContent = date.getDate();
      
      const progressEl = document.createElement('div');
      progressEl.style.fontSize = '14px';
      progressEl.style.fontWeight = '600';
      progressEl.style.color = completed === total && total > 0 ? 'var(--ok)' : 'var(--warn)';
      progressEl.textContent = `${completed}/${total}`;
      
      dayEl.appendChild(dayName);
      dayEl.appendChild(dayNum);
      dayEl.appendChild(progressEl);
      weekGrid.appendChild(dayEl);
    }
  } else {
    monthViewContainer.style.display = 'block';
    weekViewContainer.style.display = 'none';
  }
}

const toggleWeekViewBtn = document.getElementById('toggleWeekView');
const prevWeekBtn = document.getElementById('prevWeek');
const nextWeekBtn = document.getElementById('nextWeek');

toggleWeekViewBtn.addEventListener('click', () => {
  weekViewMode = !weekViewMode;
  renderWeekView();
});

prevWeekBtn.addEventListener('click', () => {
  weekStartDate.setDate(weekStartDate.getDate() - 7);
  renderWeekView();
});

nextWeekBtn.addEventListener('click', () => {
  weekStartDate.setDate(weekStartDate.getDate() + 7);
  renderWeekView();
});

// ====== Init ======
renderCalendar();
renderTasks();
updateOverall();

// accordion js by Nazish

document.addEventListener("DOMContentLoaded", () => {
  const headers = document.querySelectorAll(".accordion-header");

  headers.forEach((header) => {
    header.addEventListener("click", () => {
      const targetId = header.getAttribute("data-target");
      const content = document.querySelector(targetId);
      const icon = header.querySelector("i");

      document.querySelectorAll(".accordion-content").forEach((c) => {
        if (c !== content) c.classList.add("hidden");
      });
      document.querySelectorAll(".accordion-header i").forEach((i) => {
        if (i !== icon) i.classList.remove("rotate-180");
      });

      content.classList.toggle("hidden");
      icon.classList.toggle("rotate-180");
    });
  });

  const firstContent = document.querySelector(".accordion-content");
  const firstIcon = document.querySelector(".accordion-header i");
  firstContent.classList.remove("hidden");
  firstIcon.classList.add("rotate-180");
});
// ====== Theme Management by Sufiyan ======
const THEME_KEY = "app_theme";

// ===== Theme Load/Save =====
function loadTheme() {
  return localStorage.getItem(THEME_KEY) || "dark";
}

function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

// ===== Apply Theme =====
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  updateDropdownButtons(theme);
}

// ===== Update Both Dropdown Buttons =====
function updateDropdownButtons(theme) {
  const themeConfig = {
    dark: { icon: "far fa-moon", text: "Dark" },
    light: { icon: "far fa-sun", text: "Light" },
    ocean: { icon: "fas fa-water", text: "Ocean" },
    sunset: { icon: "fas fa-cloud-sun", text: "Sunset" },
    forest: { icon: "fas fa-tree", text: "Forest" },
    royal: { icon: "fas fa-crown", text: "Royal" },
    cyber: { icon: "fas fa-bolt", text: "Cyber" },
  };

  const config = themeConfig[theme];
  if (!config) return;

  ["dropdownButton", "dropdownButton2"].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.innerHTML = `
      <span class="flex items-center gap-2">
          <i class="${config.icon}"></i> ${config.text}
      </span>
      <i class="fa-solid fa-chevron-down ml-2 text-gray-500"></i>
    `;
  });
}

// ===== Setup Dropdowns =====
function setupDropdowns() {
  const dropdowns = [
    { btn: document.getElementById("dropdownButton"), menu: document.getElementById("dropdownMenu") },
    { btn: document.getElementById("dropdownButton2"), menu: document.getElementById("dropdownMenu2") },
  ];

  dropdowns.forEach(({ btn, menu }) => {
    if (!btn || !menu) return;

    // Toggle menu
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      menu.classList.toggle("hidden");
    });

    // Theme selection
    menu.querySelectorAll("li").forEach((item) => {
      item.addEventListener("click", () => {
        const theme = item.getAttribute("data-value");
        applyTheme(theme);
        saveTheme(theme);
        menu.classList.add("hidden");

        document.body.classList.add("theme-transition");
        setTimeout(() => document.body.classList.remove("theme-transition"), 500);
      });
    });

    // Click outside closes
    document.addEventListener("click", () => menu.classList.add("hidden"));
    menu.addEventListener("click", (e) => e.stopPropagation());
  });
}

// ===== Initialize =====
function initializeTheme() {
  const currentTheme = loadTheme();
  applyTheme(currentTheme);
  setupDropdowns();
}

document.addEventListener("DOMContentLoaded", initializeTheme);
if (document.readyState !== "loading") initializeTheme();

// ====== Notes feature ======
const NOTES_KEY = "bmi_notes_v1";

function loadNotes() {
  try {
    return localStorage.getItem(NOTES_KEY) || "";
  } catch {
    return "";
  }
}

function saveNotes(text) {
  try {
    localStorage.setItem(NOTES_KEY, text);
  } catch (e) {
    console.warn('Could not save notes', e);
  }
}

function setupNotes() {
  const notesBtn = document.getElementById("notesBtn");
  const notesBtn2 = document.getElementById("notesBtn2");
  const notesModal = document.getElementById("notesModal");
  const notesTextarea = document.getElementById("notesTextarea");
  const saveNotesBtn = document.getElementById("saveNotes");
  const clearNotesBtn = document.getElementById("clearNotes");
  const closeNotesBtn = document.getElementById("closeNotes");

  if (!notesModal) return; // modal not present

  function openNotes() {
    notesTextarea.value = loadNotes();
    notesModal.classList.remove('hidden');
    setTimeout(() => notesTextarea.focus(), 150);
  }

  function closeNotes() {
    notesModal.classList.add('hidden');
  }

  if (notesBtn) notesBtn.addEventListener('click', openNotes);
  if (notesBtn2) notesBtn2.addEventListener('click', openNotes);
  if (closeNotesBtn) closeNotesBtn.addEventListener('click', closeNotes);
  if (saveNotesBtn) saveNotesBtn.addEventListener('click', () => {
    saveNotes(notesTextarea.value || "");
    showNotification('Notes saved');
  });
  if (clearNotesBtn) clearNotesBtn.addEventListener('click', () => {
    if (confirm('Clear all notes?')) {
      notesTextarea.value = '';
      saveNotes('');
    }
  });

  if (notesTextarea) {
    notesTextarea.value = loadNotes();
    const deb = debounce(() => saveNotes(notesTextarea.value || ''), 800);
    notesTextarea.addEventListener('input', deb);
  }

  // Close modal on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && notesModal && !notesModal.classList.contains('hidden')) {
      closeNotes();
    }
  });
}

document.addEventListener('DOMContentLoaded', setupNotes);
if (document.readyState !== 'loading') setupNotes();

// ===== Drawer =====
const hamburger = document.querySelector('.hamburger');
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeDrawer');

hamburger.addEventListener('click', () => {
  drawer.classList.remove('translate-x-full');
  overlay.classList.remove('hidden');
});

closeBtn.addEventListener('click', () => {
  drawer.classList.add('translate-x-full');
  overlay.classList.add('hidden');
});

overlay.addEventListener('click', () => {
  drawer.classList.add('translate-x-full');
  overlay.classList.add('hidden');
});

// ====== Enhanced GitHub-style Contribution Heatmap ======

class EnhancedHeatmap {
  constructor() {
    this.heatmapGraph = document.getElementById("heatmapGraph");
    this.monthsRow = document.getElementById("monthsRow");
    this.yearSelector = document.getElementById("yearSelector");
    this.yearNavigation = document.getElementById("yearNavigation");
    this.currentYearDisplay = document.getElementById("currentYearDisplay");
    this.prevYearBtn = document.getElementById("prevYear");
    this.nextYearBtn = document.getElementById("nextYear");
    this.dayDetails = document.getElementById("dayDetails");
    this.dayDetailsTitle = document.getElementById("dayDetailsTitle");
    this.dayDetailsContent = document.getElementById("dayDetailsContent");
    this.closeDayDetails = document.getElementById("closeDayDetails");
    this.tooltip = document.getElementById("heatmapTooltip");
    this.heatmapInfo = document.getElementById("heatmapInfo");
    
    this.currentViewYear = new Date().getFullYear();
    this.selectedDate = null;
    this.viewMode = "current"; // "current" or "all"
    
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderHeatmap();
    this.updateLegend();
  }

  setupEventListeners() {
    // Year selector
    this.yearSelector.addEventListener("change", (e) => {
      this.viewMode = e.target.value;
      if (this.viewMode === "all") {
        this.yearNavigation.classList.remove("hidden");
      } else {
        this.yearNavigation.classList.add("hidden");
        this.currentViewYear = new Date().getFullYear();
      }
      this.renderHeatmap();
    });

    // Year navigation
    this.prevYearBtn.addEventListener("click", () => {
      if (this.currentViewYear > START_DATE.getFullYear()) {
        this.currentViewYear--;
        this.renderHeatmap();
      }
    });

    this.nextYearBtn.addEventListener("click", () => {
      const maxYear = START_DATE.getFullYear() + YEARS - 1;
      if (this.currentViewYear < maxYear) {
        this.currentViewYear++;
        this.renderHeatmap();
      }
    });

    // Close day details
    this.closeDayDetails.addEventListener("click", () => {
      this.hideDayDetails();
    });

    // Info button
    this.heatmapInfo.addEventListener("click", () => {
      alert(`Activity Heatmap Guide:

🟦 Darker colors = More tasks completed
🔥 Each box represents one day
📊 0-4 tasks per day shown as different intensities
📅 Click any day to see detailed task breakdown
🗓️ Use the dropdown to switch between current year and 5-year view

Color levels:
• No color: 0 tasks completed
• Light: 1 task completed  
• Medium: 2 tasks completed
• Dark: 3 tasks completed
• Darkest: 4+ tasks completed`);
    });

    // Global click to hide tooltip
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".contrib-box")) {
        this.hideTooltip();
      }
    });
  }

  tasksCompletedOn(date) {
    const key = isoDate(date);
    return Object.values(STATE.done[key] || {}).filter(Boolean).length;
  }

  totalTasksOn(date) {
    const key = isoDate(date);
    const base = 4; // base generated tasks
    const custom = STATE.custom[key] || [];
    return base + custom.length;
  }

  getActivityLevel(completed, total) {
    if (completed === 0) return 0;
    if (completed === 1) return 1;
    if (completed === 2) return 2;
    if (completed === 3) return 3;
    return 4; // 4 or more
  }

  renderHeatmap() {
    this.clearHeatmap();
    
    let startDate, endDate;
    
    if (this.viewMode === "current") {
      // Current year view
      const now = new Date();
      startDate = new Date(now.getFullYear(), 0, 1); // Jan 1 of current year
      endDate = new Date(now.getFullYear(), 11, 31); // Dec 31 of current year
    } else {
      // Specific year view
      startDate = new Date(this.currentViewYear, 0, 1);
      endDate = new Date(this.currentViewYear, 11, 31);
      this.currentYearDisplay.textContent = this.currentViewYear;
    }

    // Adjust start to nearest previous Sunday
    const adjustedStart = new Date(startDate);
    adjustedStart.setDate(adjustedStart.getDate() - adjustedStart.getDay());

    this.renderMonths(adjustedStart, endDate);
    this.renderDays(adjustedStart, endDate);
  }

  renderMonths(startDate, endDate) {
    this.monthsRow.innerHTML = "";
    
    let currentDate = new Date(startDate);
    let weekIndex = 0;
    let lastMonth = -1;

    while (currentDate <= endDate) {
      if (currentDate.getDay() === 0) {
        weekIndex++;
        
        const endOfWeek = new Date(currentDate);
        endOfWeek.setDate(endOfWeek.getDate() + 6);
        
        const month = endOfWeek <= endDate ? endOfWeek.getMonth() : currentDate.getMonth();
        
        if (month !== lastMonth && weekIndex > 1) {
          const label = document.createElement("span");
          label.classList.add("month-label");
          label.style.gridColumn = weekIndex;
          label.textContent = new Date(currentDate.getFullYear(), month).toLocaleString("default", { month: "short" });
          this.monthsRow.appendChild(label);
          lastMonth = month;
        }
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
  }

  renderDays(startDate, endDate) {
    this.heatmapGraph.innerHTML = "";
    
    let currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
      const completed = this.tasksCompletedOn(currentDate);
      const total = this.totalTasksOn(currentDate);
      const level = this.getActivityLevel(completed, total);
      
      const box = document.createElement("div");
      box.classList.add("contrib-box", `level-${level}`);
      box.dataset.date = isoDate(currentDate);
      box.dataset.completed = completed;
      box.dataset.total = total;
      
      // Add hover and click events
      box.addEventListener("mouseenter", (e) => this.showTooltip(e, currentDate, completed));
      box.addEventListener("mouseleave", () => this.hideTooltip());
      box.addEventListener("click", (e) => {
        e.stopPropagation();
        this.showDayDetails(currentDate, completed, total);
      });
      
      this.heatmapGraph.appendChild(box);
      currentDate.setDate(currentDate.getDate() + 1);
    }
  }

  showTooltip(event, date, completed) {
    const tooltipContent = this.tooltip.querySelector(".tooltip-content");
    const formattedDate = date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric", 
      month: "long",
      day: "numeric"
    });
    
    const taskText = completed === 1 ? "task" : "tasks";
    tooltipContent.textContent = `${completed} ${taskText} completed on ${formattedDate}`;
    
    this.tooltip.classList.remove("hidden");
    
    // Position tooltip
    const rect = event.target.getBoundingClientRect();
    const tooltipRect = this.tooltip.getBoundingClientRect();
    
    let left = rect.left + rect.width / 2 - tooltipRect.width / 2;
    let top = rect.top - tooltipRect.height - 8;
    
    // Adjust if tooltip goes off-screen
    if (left < 8) left = 8;
    if (left + tooltipRect.width > window.innerWidth - 8) {
      left = window.innerWidth - tooltipRect.width - 8;
    }
    if (top < 8) {
      top = rect.bottom + 8;
    }
    
    this.tooltip.style.left = left + "px";
    this.tooltip.style.top = top + "px";
  }

  hideTooltip() {
    this.tooltip.classList.add("hidden");
  }

  showDayDetails(date, completed, total) {
    this.selectedDate = date;
    const key = isoDate(date);
    
    // Generate tasks for this day
    const generatedTasks = buildTasksForDay(date);
    const customTasks = STATE.custom[key] || [];
    const doneTasks = STATE.done[key] || {};
    
    const allTasks = [...generatedTasks, ...customTasks];
    
    // Update title
    const formattedDate = date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long", 
      day: "numeric"
    });
    this.dayDetailsTitle.textContent = formattedDate;
    
    // Build details content
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    this.dayDetailsContent.innerHTML = `
      <div class="day-details-grid">
        <div class="day-summary">
          <h3 class="font-semibold mb-4">Day Summary</h3>
          <div class="completion-ring">
            <div style="
              width: 60px; 
              height: 60px; 
              border-radius: 50%; 
              background: conic-gradient(var(--ok) ${completionPercentage * 3.6}deg, var(--border) 0deg);
              display: flex;
              align-items: center;
              justify-content: center;
              margin: 0 auto;
            ">
              <div style="
                width: 45px; 
                height: 45px; 
                border-radius: 50%; 
                background: var(--brand); 
                display: flex; 
                align-items: center; 
                justify-content: center;
                font-weight: bold;
                color: var(--text);
              ">
                ${completionPercentage}%
              </div>
            </div>
          </div>
          <div class="text-center">
            <div class="font-semibold">${completed}/${total} Tasks Completed</div>
            <div class="text-sm text-muted mt-1">Track: ${getTrackForDate(date)}</div>
          </div>
        </div>
        
        <div class="tasks-overview">
          <h3 class="font-semibold mb-4">Tasks Breakdown</h3>
          <div class="tasks-list">
            ${allTasks.map(task => {
              const isCompleted = doneTasks[task.id];
              return `
                <div class="task-item ${isCompleted ? 'completed' : ''}">
                  <div class="task-icon ${isCompleted ? 'completed' : 'pending'}">
                    ${isCompleted ? '✓' : '○'}
                  </div>
                  <span>${task.text}</span>
                </div>
              `;
            }).join('')}
          </div>
          ${allTasks.length === 0 ? '<p class="text-muted text-center">No tasks for this day</p>' : ''}
        </div>
      </div>
    `;

    // add a 'View Notes' button into dayDetailsContent for this date
    const vd = document.createElement('div');
    vd.style.marginTop = '12px';
    const viewBtn = document.createElement('button');
    viewBtn.className = 'btn ghost';
    viewBtn.textContent = 'View Notes for this day';
    viewBtn.addEventListener('click', () => {
      openDayNotesModal(date);
    });
    this.dayDetailsContent.appendChild(vd);
    vd.appendChild(viewBtn);
  // Insert day note excerpt below the button (if any)
  const noteExcerpt = document.createElement('div');
  noteExcerpt.id = 'dayNoteExcerpt';
  noteExcerpt.style.marginTop = '10px';
  noteExcerpt.style.padding = '10px';
  noteExcerpt.style.borderRadius = '8px';
  noteExcerpt.style.background = 'rgba(255,255,255,0.03)';
  noteExcerpt.style.color = 'var(--sub)';
  const noteText = loadDayNoteByIso(key) || '';
  noteExcerpt.innerHTML = noteText ? `<strong>Note:</strong><div style="margin-top:6px;white-space:pre-wrap">${escapeHtml(noteText)}</div>` : '<small class="muted">No note for this day</small>';
  this.dayDetailsContent.appendChild(noteExcerpt);
    
    // Show with animation
    this.dayDetails.classList.remove("hidden");
    setTimeout(() => {
      this.dayDetails.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  }

  hideDayDetails() {
    this.dayDetails.classList.add("hidden");
    this.selectedDate = null;
  }

  updateLegend() {
    // Legend boxes already have proper CSS classes applied
    const legendBoxes = document.querySelectorAll(".legend-box");
    legendBoxes.forEach((box, index) => {
      box.classList.add(`level-${index}`);
    });
  }

  clearHeatmap() {
    this.heatmapGraph.innerHTML = "";
    this.monthsRow.innerHTML = "";
  }

  // Public method to refresh heatmap when tasks change
  refresh() {
    this.renderHeatmap();
  }
}

// Initialize enhanced heatmap
let enhancedHeatmap;

// Initialize after DOM is ready
function initializeEnhancedHeatmap() {
  enhancedHeatmap = new EnhancedHeatmap();
}

// Call initialization
if (document.readyState !== "loading") {
  initializeEnhancedHeatmap();
} else {
  document.addEventListener("DOMContentLoaded", initializeEnhancedHeatmap);
}

// Update heatmap when tasks change (integrate with existing functions)
const originalSaveState = saveState;
window.saveState = function(state) {
  originalSaveState(state);
  if (enhancedHeatmap) {
    enhancedHeatmap.refresh();
  }
};

// ====== Day-specific notes (per-date) ======
const DAY_NOTES_KEY = 'bmi_day_notes_v1';
function loadDayNotesMap() {
  try {
    const raw = localStorage.getItem(DAY_NOTES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}
function saveDayNotesMap(map) {
  try { localStorage.setItem(DAY_NOTES_KEY, JSON.stringify(map)); } catch {}
}
function loadDayNoteFor(date) {
  const key = isoDate(date);
  return loadDayNoteByIso(key);
}
function saveDayNoteFor(date, text) {
  const key = isoDate(date);
  return saveDayNoteByIso(key, text);
}
function deleteDayNoteFor(date) {
  const key = isoDate(date);
  return deleteDayNoteByIso(key);
}

function loadDayNoteByIso(iso) {
  const m = loadDayNotesMap();
  return m[iso] || '';
}
function saveDayNoteByIso(iso, text) {
  const m = loadDayNotesMap();
  if (text && text.trim()) m[iso] = text;
  else delete m[iso];
  saveDayNotesMap(m);
}
function deleteDayNoteByIso(iso) {
  const m = loadDayNotesMap();
  delete m[iso];
  saveDayNotesMap(m);
}

function updateDayDetailsNote(iso) {
  try {
    const excerpt = document.getElementById('dayNoteExcerpt');
    if (!excerpt) return;
    const note = loadDayNoteByIso(iso) || '';
    if (note) {
      excerpt.innerHTML = `<strong>Note:</strong><div style="margin-top:6px;white-space:pre-wrap">${escapeHtml(note)}</div>`;
    } else {
      excerpt.innerHTML = '<small class="muted">No note for this day</small>';
    }
  } catch (e) {
    // ignore
  }
}

// Day notes modal wiring
function openDayNotesModal(date) {
  const modal = document.getElementById('dayNotesModal');
  const dateLabel = document.getElementById('dayNotesDate');
  const ta = document.getElementById('dayNotesTextarea');
  if (!modal || !ta || !dateLabel) return;
  const iso = isoDate(date);
  dateLabel.textContent = date.toLocaleDateString();
  ta.value = loadDayNoteByIso(iso) || '';
  modal.classList.remove('hidden');
  setTimeout(() => ta.focus(), 150);
  // remember which date iso is open
  modal.dataset.iso = iso;
}

function closeDayNotesModal() {
  const modal = document.getElementById('dayNotesModal');
  if (!modal) return;
  // flush/save current textarea before closing to avoid losing quick edits
  try {
    const iso = modal.dataset.iso;
    const ta = document.getElementById('dayNotesTextarea');
    if (iso && ta) saveDayNoteByIso(iso, ta.value || '');
    if (iso) updateDayDetailsNote(iso);
  } catch (e) {
    // ignore
  }
  delete modal.dataset.iso;
  modal.classList.add('hidden');
}

// attach modal controls after DOM ready (also call immediately if already loaded)
function setupDayNotesModalControls() {
  const saveBtn = document.getElementById('saveDayNote');
  const delBtn = document.getElementById('deleteDayNote');
  const closeBtn = document.getElementById('closeDayNote');
  const ta = document.getElementById('dayNotesTextarea');
  const dayNotesBtn = document.getElementById('dayNotesBtn');

  if (dayNotesBtn) {
    dayNotesBtn.addEventListener('click', () => {
      openDayNotesModal(selectedDate);
    });
  }

  if (saveBtn) saveBtn.addEventListener('click', () => {
    const modal = document.getElementById('dayNotesModal');
    if (!modal) return;
    const iso = modal.dataset.iso;
    if (!iso) return;
    saveDayNoteByIso(iso, ta.value || '');
    showNotification('Day note saved');
    updateDayDetailsNote(iso);
  });

  if (delBtn) delBtn.addEventListener('click', () => {
    if (!confirm('Delete this day note?')) return;
    const modal = document.getElementById('dayNotesModal');
    if (!modal) return;
    const iso = modal.dataset.iso;
    if (!iso) return;
    deleteDayNoteByIso(iso);
    const taEl = document.getElementById('dayNotesTextarea');
    if (taEl) taEl.value = '';
    showNotification('Day note deleted');
    updateDayDetailsNote(iso);
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDayNotesModal);

  if (ta) {
    const deb = debounce(() => {
      const modal = document.getElementById('dayNotesModal');
      if (!modal || !modal.dataset.iso) return;
      const iso = modal.dataset.iso;
      saveDayNoteByIso(iso, ta.value || '');
    }, 700);
    ta.addEventListener('input', deb);
  }
}

document.addEventListener('DOMContentLoaded', setupDayNotesModalControls);
if (document.readyState !== 'loading') setupDayNotesModalControls();

// --- Study Resources: Complete Enhanced Version ---
const STUDY_KEY = 'bmi_study_resources_v1';
function loadStudyResources() {
  try {
    const raw = localStorage.getItem(STUDY_KEY) || '[]';
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}
function saveStudyResources(list) {
  localStorage.setItem(STUDY_KEY, JSON.stringify(list || []));
}

function extractYouTubeVideoId(url) {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s?]+)/,
    /youtube\.com\/embed\/([^\?\s]+)/,
    /youtube\.com\/v\/([^\?\s]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

function renderStudyList() {
  const list = loadStudyResources();
  const container = document.getElementById('studyList');
  if (!container) return;
  container.innerHTML = '';
  
  if (list.length === 0) {
    container.innerHTML = '<small class="muted">No resources added yet. Paste a YouTube link, website, or search term to get started.</small>';
    return;
  }
  
  list.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'study-item';
    el.style.display = 'flex';
    el.style.justifyContent = 'space-between';
    el.style.alignItems = 'center';
    el.style.gap = '8px';

    const iconEl = document.createElement('div');
    iconEl.className = 'study-item-icon';
    // insert platform SVG icon
    try {
      iconEl.innerHTML = getResourceIcon(item.url);
    } catch (e) {
      iconEl.textContent = '';
    }

    const left = document.createElement('div');
    left.style.flex = '1';
    left.style.overflow = 'hidden';
    left.style.textOverflow = 'ellipsis';
    left.style.whiteSpace = 'nowrap';
    left.style.fontSize = '14px';
    left.textContent = item.title || item.url;
    left.title = item.title || item.url;

    const openBtn = document.createElement('button');
    openBtn.className = 'btn small';
    openBtn.textContent = 'Open';
    openBtn.style.padding = '4px 8px';
    openBtn.style.fontSize = '12px';
    openBtn.addEventListener('click', () => openStudyResource(item));

    const delBtn = document.createElement('button');
    delBtn.className = 'btn small';
    delBtn.style.padding = '4px 8px';
    delBtn.style.fontSize = '12px';
    delBtn.style.color = '#ef4444';
    delBtn.textContent = '✕';
    delBtn.title = 'Delete this resource';
    delBtn.addEventListener('click', () => {
      const copy = loadStudyResources();
      copy.splice(idx, 1);
      saveStudyResources(copy);
      renderStudyList();
    });

    el.appendChild(iconEl);
    el.appendChild(left);
    el.appendChild(openBtn);
    el.appendChild(delBtn);
    container.appendChild(el);
  });
}

function normalizeUrlText(raw) {
  const input = (raw || '').trim();
  if (!input) return null;

  if (input.includes('youtube.com') || input.includes('youtu.be')) {
    return input.includes('://') ? input : 'https://' + input;
  }

  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
    return 'https://www.youtube.com/watch?v=' + input;
  }

  const isLikelySearch = /\s/.test(input) || (!input.includes('.') && !input.startsWith('http') && !input.startsWith('www'));
  if (isLikelySearch) {
    return 'https://duckduckgo.com/?q=' + encodeURIComponent(input);
  }

  const maybeUrl = input.includes('://') ? input : (input.startsWith('www.') ? 'https://' + input : input.includes('.') ? 'https://' + input : input);
  try {
    const u = new URL(maybeUrl);
    return u.href;
  } catch (e) {
    return 'https://duckduckgo.com/?q=' + encodeURIComponent(input);
  }
}

function getResourceIcon(url) {
  const urlLower = url.toLowerCase();
  
  if (urlLower.includes('youtube.com') || urlLower.includes('youtu.be')) return '▶️';
  if (urlLower.includes('edx.org') || urlLower.includes('edx.')) return '📚';
  if (urlLower.includes('coursera.org') || urlLower.includes('coursera.')) return '🎓';
  if (urlLower.includes('udemy.com') || urlLower.includes('udemy.')) return '💻';
  if (urlLower.includes('khan')) return '✏️';
  if (urlLower.includes('freecodecamp')) return '⚙️';
  if (urlLower.includes('github.com') || urlLower.includes('github.')) return '🐙';
  if (urlLower.includes('stackoverflow')) return '💬';
  if (urlLower.includes('medium.com') || urlLower.includes('medium.')) return '📖';
  if (urlLower.includes('skillshare')) return '🎨';
  if (urlLower.includes('pluralsight')) return '🔷';
  if (urlLower.includes('linkedin') || urlLower.includes('linkedin')) return '💼';
  if (urlLower.includes('datacamp')) return '📊';
  if (urlLower.includes('duckduckgo.') || urlLower.includes('google.')) return '🔍';
  
  return '🔗';
}

function getResourceType(url) {
  const urlLower = url.toLowerCase();
  
  if (urlLower.includes('youtube.com') || urlLower.includes('youtu.be')) return 'YouTube';
  if (urlLower.includes('edx.org') || urlLower.includes('edx.')) return 'edX';
  if (urlLower.includes('coursera.org') || urlLower.includes('coursera.')) return 'Coursera';
  if (urlLower.includes('udemy.com') || urlLower.includes('udemy.')) return 'Udemy';
  if (urlLower.includes('khan')) return 'Khan Academy';
  if (urlLower.includes('freecodecamp')) return 'freeCodeCamp';
  if (urlLower.includes('github.com') || urlLower.includes('github.')) return 'GitHub';
  if (urlLower.includes('stackoverflow')) return 'Stack Overflow';
  if (urlLower.includes('medium.com') || urlLower.includes('medium.')) return 'Medium';
  if (urlLower.includes('skillshare')) return 'Skillshare';
  if (urlLower.includes('pluralsight')) return 'Pluralsight';
  if (urlLower.includes('linkedin')) return 'LinkedIn Learning';
  if (urlLower.includes('datacamp')) return 'DataCamp';
  if (urlLower.includes('duckduckgo.') || urlLower.includes('google.')) return 'Search';
  
  return 'Resource';
}

// ====== Video Progress Tracking ======
const VIDEO_PROGRESS_KEY = 'bmi_video_progress_v1';

function loadVideoProgress() {
  try {
    const raw = localStorage.getItem(VIDEO_PROGRESS_KEY) || '{}';
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveVideoProgress(progress) {
  localStorage.setItem(VIDEO_PROGRESS_KEY, JSON.stringify(progress));
}

function getVideoProgress(videoId) {
  const progress = loadVideoProgress();
  return progress[videoId] || 0;
}

function setVideoProgress(videoId, seconds) {
  const progress = loadVideoProgress();
  progress[videoId] = Math.floor(seconds);
  saveVideoProgress(progress);
}

function isEmbeddingBlockedPlatform(url) {
  const urlLower = url.toLowerCase();
  const blockedPlatforms = ['edx', 'coursera', 'udemy', 'pluralsight', 'datacamp', 'skillshare', 'linkedin'];
  return blockedPlatforms.some(platform => urlLower.includes(platform));
}

function openStudyResource(item) {
  let url = item && item.url ? item.url : item;
  if (!url) return;

  const videoId = extractYouTubeVideoId(url);
  if (videoId) {
    const savedProgress = getVideoProgress(videoId);
    const iframeModal = document.createElement('div');
    iframeModal.className = 'modal overlay';
    iframeModal.style.display = 'flex';
    iframeModal.style.alignItems = 'center';
    iframeModal.style.justifyContent = 'center';
    iframeModal.innerHTML = `
      <div style="width:95%;height:95%;max-width:900px;background:var(--dayCard-color);border-radius:8px;overflow:hidden;display:flex;flex-direction:column;">
        <div style="padding:10px;background:var(--muted);display:flex;justify-content:space-between;align-items:center;">
          <div style="font-weight:600;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${item.title || 'YouTube Video'}</div>
          <small style="color:var(--muted);margin-right:12px;font-size:12px;" id="progressDisplay"></small>
          <button id="closeIframeBtn" class="btn small" style="margin-left:8px;">Close</button>
        </div>
        <!-- Use privacy-enhanced domain and explicit allow attributes. Autoplay is disabled by default; player can be started by the user. -->
        <iframe id="studyFrame" src="https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&start=${Number(savedProgress) || 0}&autoplay=0" style="flex:1;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
      </div>
    `;
    document.body.appendChild(iframeModal);
    
    const closeBtn = iframeModal.querySelector('#closeIframeBtn');
    const progressDisplay = iframeModal.querySelector('#progressDisplay');
    const iframe = iframeModal.querySelector('#studyFrame');
    // Show resume time if available
    if (savedProgress && Number(savedProgress) > 0) {
      const mins = Math.floor(Number(savedProgress) / 60);
      const secs = Math.floor(Number(savedProgress) % 60);
      progressDisplay.textContent = `Resume ${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    // Track video progress (best-effort; cross-origin access may be blocked)
    const trackProgress = setInterval(() => {
      try {
        const currentTime = iframe.contentWindow.document.querySelector('video')?.currentTime || 0;
        if (currentTime > 0) {
          setVideoProgress(videoId, currentTime);
          const mins = Math.floor(currentTime / 60);
          const secs = Math.floor(currentTime % 60);
          progressDisplay.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        }
      } catch (e) {
        // YouTube embed doesn't expose video object directly in cross-origin iframes.
      }
    }, 5000);

    // Fallback: if iframe doesn't load within a short timeout, open the video in a new tab
    let _embedLoaded = false;
    const _fallbackTimer = setTimeout(() => {
      if (!_embedLoaded) {
        showNotification('Embedded player failed — opening in new tab');
        window.open('https://www.youtube.com/watch?v=' + videoId, '_blank');
        try { if (document.body.contains(iframeModal)) document.body.removeChild(iframeModal); } catch {}
        clearInterval(trackProgress);
      }
    }, 3000);

    iframe.addEventListener('load', () => {
      _embedLoaded = true;
      clearTimeout(_fallbackTimer);
    });

    const cleanup = () => {
      clearInterval(trackProgress);
      clearTimeout(_fallbackTimer);
      try { document.body.removeChild(iframeModal); } catch {}
    };
    
    closeBtn.addEventListener('click', cleanup);
    
    const escHandler = (e) => {
      if (e.key === 'Escape') {
        cleanup();
        document.removeEventListener('keydown', escHandler);
      }
    };
    document.addEventListener('keydown', escHandler);
    return;
  }

  try {
    const parsed = new URL(url);
    const isSearch = (parsed.hostname.includes('duckduckgo.') || parsed.hostname.includes('google.')) && (parsed.searchParams.has('q') || parsed.search.includes('='));
    if (isSearch) {
      window.open(url, '_blank');
      return;
    }
  } catch (e) {
    // ignore
  }

  if (isEmbeddingBlockedPlatform(url)) {
    window.open(url, '_blank');
    showNotification(`Opening ${getResourceType(url)} in new tab...`);
    return;
  }

  const iframeModal = document.createElement('div');
  iframeModal.className = 'modal overlay';
  iframeModal.style.display = 'flex';
  iframeModal.style.alignItems = 'center';
  iframeModal.style.justifyContent = 'center';
  iframeModal.innerHTML = `
    <div style="width:95%;height:95%;background:var(--dayCard-color);border-radius:8px;overflow:hidden;display:flex;flex-direction:column;">
      <div style="padding:10px;background:var(--muted);display:flex;justify-content:space-between;align-items:center;">
        <div style="font-weight:600;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${item.title || 'Resource'}</div>
        <button id="closeIframeBtn" class="btn small" style="margin-left:8px;">Close</button>
      </div>
      <iframe id="studyFrame" src="${url}" style="flex:1;border:0;"></iframe>
    </div>
  `;
  document.body.appendChild(iframeModal);
  const closeBtn = iframeModal.querySelector('#closeIframeBtn');
  closeBtn.addEventListener('click', () => { try { document.body.removeChild(iframeModal); } catch {} });

  const iframe = iframeModal.querySelector('#studyFrame');
  let loaded = false;
  const timer = setTimeout(() => {
    if (!loaded) {
      window.open(url, '_blank');
      try { if (document.body.contains(iframeModal)) document.body.removeChild(iframeModal); } catch {}
    }
  }, 1200);
  iframe.addEventListener('load', () => {
    loaded = true;
    clearTimeout(timer);
  });
  const escHandler = (e) => {
    if (e.key === 'Escape') {
      try { document.body.removeChild(iframeModal); } catch {}
      document.removeEventListener('keydown', escHandler);
    }
  };
  document.addEventListener('keydown', escHandler);
}

function renderStudyList() {
  const list = loadStudyResources();
  const container = document.getElementById('studyList');
  const emptyState = document.getElementById('studyEmpty');
  if (!container || !emptyState) return;
  container.innerHTML = '';
  
  if (list.length === 0) {
    emptyState.style.display = 'block';
    return;
  }
  
  emptyState.style.display = 'none';
  
  list.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'study-item';

    const iconEl = document.createElement('div');
    iconEl.className = 'study-item-icon';
    iconEl.textContent = getResourceIcon(item.url);
    iconEl.title = getResourceType(item.url);

    const contentEl = document.createElement('div');
    contentEl.className = 'study-item-content';
    contentEl.style.cursor = 'pointer';
    contentEl.addEventListener('click', () => openStudyResource(item));
    
    const nameEl = document.createElement('div');
    nameEl.className = 'study-item-name';
    nameEl.textContent = item.title || 'Untitled Resource';
    nameEl.title = `${item.title || 'Resource'}\n\n${getResourceType(item.url)}\n${item.url}`;
    
    contentEl.appendChild(nameEl);

    const actionsEl = document.createElement('div');
    actionsEl.className = 'study-item-actions';

    const openBtn = document.createElement('button');
    openBtn.className = 'btn small';
    openBtn.textContent = 'Open';
    openBtn.addEventListener('click', () => openStudyResource(item));

    const delBtn = document.createElement('button');
    delBtn.className = 'btn small';
    delBtn.style.color = '#ef4444';
    delBtn.textContent = '✕';
    delBtn.title = 'Delete this resource';
    delBtn.addEventListener('click', () => {
      const copy = loadStudyResources();
      copy.splice(idx, 1);
      saveStudyResources(copy);
      renderStudyList();
    });

    actionsEl.appendChild(openBtn);
    actionsEl.appendChild(delBtn);
    el.appendChild(iconEl);
    el.appendChild(contentEl);
    el.appendChild(actionsEl);
    container.appendChild(el);
  });
}

function setupStudyControls() {
  const toggleBtn = document.getElementById('toggleAddForm');
  const form = document.getElementById('addResourceForm');
  const titleInput = document.getElementById('studyTitle');
  const urlInput = document.getElementById('studyUrl');
  const saveBtn = document.getElementById('saveStudyResource');
  const cancelBtn = document.getElementById('cancelStudyForm');
  
  if (!toggleBtn || !form) return;
  
  const showForm = () => {
    form.style.display = 'block';
    toggleBtn.style.display = 'none';
    titleInput.focus();
  };
  
  const hideForm = () => {
    form.style.display = 'none';
    toggleBtn.style.display = 'block';
    titleInput.value = '';
    urlInput.value = '';
  };
  
  const addResource = () => {
    const title = (titleInput.value || '').trim();
    const rawUrl = (urlInput.value || '').trim();
    
    if (!title) return alert('Please enter a resource name');
    if (!rawUrl) return alert('Please paste a link or search term');
    
    const url = normalizeUrlText(rawUrl);
    if (!url) return alert('Please paste a valid URL or search term');
    
    const list = loadStudyResources();
    list.unshift({url, title});
    saveStudyResources(list);
    renderStudyList();
    hideForm();
  };
  
  toggleBtn.addEventListener('click', showForm);
  cancelBtn.addEventListener('click', hideForm);
  saveBtn.addEventListener('click', addResource);
  
  urlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addResource();
    }
  });
  
  renderStudyList();
}

document.addEventListener('DOMContentLoaded', setupStudyControls);
if (document.readyState !== 'loading') setupStudyControls();

// Integrate with heatmap clicks: when a contrib-box is clicked, show details and allow opening notes
document.addEventListener('click', (e) => {
  const box = e.target.closest && e.target.closest('.contrib-box');
  if (box && box.dataset && box.dataset.date) {
    // open day notes for that date when user ctrl/cmd+click or just provide icon elsewhere.
    // We'll open notes if user altKey is pressed, otherwise heatmap shows tooltip/day details as before.
    if (e.altKey) {
      const d = new Date(box.dataset.date);
      openDayNotesModal(d);
    }
  }
});

