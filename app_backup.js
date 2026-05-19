// ====== Config & Helpers ======
const TZ = "Asia/Karachi";
const YEARS = 4;
const MS_DAY = 24 * 60 * 60 * 1000;
const START_DATE = new Date(2026, 0, 1); // January 1, 2026
START_DATE.setHours(0, 0, 0, 0);

const WEEK_RHYTHM = {
  1: "Programming & Math",
  2: "Deep Learning",
  3: "NLP & LLMs",
  4: "Computer Vision",
  5: "Neuroscience & SNNs",
  6: "RL & Integration",
  0: "Review & Projects",
};


const PHASES = [
  { year: 1, title: "Foundations: Python, Math, Neural Networks, Intro Neuroscience" },
  { year: 2, title: "Advanced AI: Transformers, LLMs, Vision, RL, Neuroscience" },
  { year: 3, title: "Integration: SNNs, Hybrid Systems, Memory, Synthetic Cortex" },
  { year: 4, title: "Synthetic Brain v2: Neuromorphic, Long-term Memory, Dreaming" },
];

const CURRICULUM = {
  "Programming & Math": [
    "Python: data types, loops, functions, OOP",
    "Data structures & algorithms",
    "Linear algebra (3Blue1Brown)",
    "Calculus (Khan Academy)",
    "Probability & statistics (StatQuest)",
    "NumPy & Pandas basics",
    "Matplotlib & visualization",
    "Git & version control",
    "Jupyter notebooks workflow",
    "Linux command line",
    "Python for scientific computing",
    "Mathematical reasoning practice",
  ],
  "Deep Learning": [
    "Neural network architecture basics",
    "Forward propagation",
    "Backpropagation algorithm",
    "Gradient descent & optimization",
    "Activation functions (ReLU, sigmoid)",
    "Loss functions (MSE, cross-entropy)",
    "Regularization (dropout, L1/L2)",
    "Batch normalization",
    "Build NN from scratch (NumPy)",
    "PyTorch fundamentals",
    "Training & validation loops",
    "Hyperparameter tuning",
  ],
  "NLP & LLMs": [
    "Tokenization & preprocessing",
    "Word embeddings (Word2Vec, GloVe)",
    "RNNs & LSTMs",
    "Transformer architecture",
    "Self-attention mechanism",
    "BERT & encoder models",
    "GPT & decoder models",
    "Fine-tuning pretrained models",
    "HuggingFace Transformers library",
    "Prompt engineering",
    "LLM evaluation metrics",
    "Build mini language model",
  ],
  "Computer Vision": [
    "Image fundamentals (pixels, channels)",
    "Convolution operation",
    "CNN architectures (AlexNet, ResNet)",
    "Pooling & feature extraction",
    "Image preprocessing & augmentation",
    "Transfer learning for vision",
    "Vision Transformers (ViT)",
    "Object detection (YOLO, R-CNN)",
    "Semantic segmentation",
    "Instance segmentation",
    "Build CNN from scratch",
    "Real-time vision applications",
  ],
  "Neuroscience & SNNs": [
    "Neuron anatomy & physiology",
    "Action potentials & impulses",
    "Synaptic transmission",
    "Synaptic plasticity (LTP, LTD)",
    "Brain regions & functions",
    "Spike timing-dependent plasticity (STDP)",
    "Spiking neuron models",
    "Neuromorphic encoding",
    "SNN simulation (Brian2, Norse)",
    "Biological plausibility in AI",
    "Integrate SNNs with deep learning",
    "Neuromorphic hardware basics",
  ],
  "RL & Integration": [
    "RL fundamentals (MDPs, policy, value)",
    "Q-learning & DQN",
    "Policy gradient methods (REINFORCE)",
    "Actor-critic methods",
    "PPO (Proximal Policy Optimization)",
    "SAC (Soft Actor-Critic)",
    "Environment design (gym)",
    "Reward shaping",
    "Exploration vs exploitation",
    "RL agent evaluation",
    "Combine RL with neural networks",
    "Agentic AI basics",
  ],
  "Review & Projects": [
    "Weekly review: concepts learned",
    "Run practice problems & exercises",
    "Read papers & research",
    "Build mini project (week's topic)",
    "Debug & refactor code",
    "Document learnings & notes",
    "Peer review / discussion",
    "Plan next week topics",
    "Reflect on progress",
    "Update project portfolio",
    "Networking & community",
    "Rest & reflection",
  ],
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
  const track = WEEK_RHYTHM[date.getDay()];
  const weekIndex = Math.floor((date - START_DATE) / MS_DAY / 7);
  const modules = CURRICULUM[track] || [];
  const mA = modules.length
    ? modules[weekIndex % modules.length]
    : "Focus block";
  const mB = modules.length
    ? modules[(weekIndex + 1) % modules.length]
    : "Implementation";

  const learn = `LEARN: ${mA}`;
  const build = `BUILD: ${
    track.includes("Programming")
      ? "Code exercise / implement algorithm"
      : track.includes("Deep Learning")
      ? "Build neural network component"
      : track.includes("NLP")
      ? "Implement NLP task or model"
      : track.includes("Vision")
      ? "Vision model / image processing task"
      : track.includes("Neuroscience")
      ? "SNN simulation or neuromorphic design"
      : track.includes("RL")
      ? "Build RL agent or environment"
      : "Document & reflect on progress"
  }`;
  const project =
    phaseIdx === 0
      ? "PROJECT: Neural network from scratch"
      : phaseIdx === 1
      ? "PROJECT: Build transformer or RL agent"
      : phaseIdx === 2
      ? "PROJECT: Synthetic neuron module"
      : "PROJECT: Synthetic Brain v2 component";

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
    cell.innerHTML = `<div class="row" style="justify-content:space-between"><span class="dnum">${d}</span><span class="track">${
      WEEK_RHYTHM[date.getDay()]
    }</span></div>`;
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
}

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
            <div class="text-sm text-muted mt-1">Track: ${WEEK_RHYTHM[date.getDay()]}</div>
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

// --- Study Resources: persistence and UI wiring ---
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
function renderStudyList() {
  const list = loadStudyResources();
  const container = document.getElementById('studyList');
  if (!container) return;
  container.innerHTML = '';
  list.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'study-item';
    el.style.display = 'flex';
    el.style.justifyContent = 'space-between';
    el.style.alignItems = 'center';
    el.style.gap = '8px';

    const left = document.createElement('div');
    left.style.flex = '1';
    left.style.overflow = 'hidden';
    left.style.textOverflow = 'ellipsis';
    left.style.whiteSpace = 'nowrap';
    left.textContent = item.title || item.url;

    const openBtn = document.createElement('button');
    openBtn.className = 'btn small';
    openBtn.textContent = 'Open';
    openBtn.addEventListener('click', () => openStudyResource(item));

    const delBtn = document.createElement('button');
    delBtn.className = 'btn small danger';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      const copy = loadStudyResources();
      copy.splice(idx, 1);
      saveStudyResources(copy);
      renderStudyList();
    });

    el.appendChild(left);
    el.appendChild(openBtn);
    el.appendChild(delBtn);
    container.appendChild(el);
  });
}

function normalizeUrlText(raw) {
  const input = (raw || '').trim();
  if (!input) return null;

  // If input looks like a plain search (contains spaces or no dot), treat as a search query
  const isLikelySearch = /\s/.test(input) || (!input.includes('.') && !input.startsWith('http') && !input.startsWith('www'));
  if (isLikelySearch) {
    // Use Google search as default
    return 'https://www.google.com/search?q=' + encodeURIComponent(input);
  }

  // If it starts with www. or contains a dot but no protocol, add https://
  const maybeUrl = input.includes('://') ? input : (input.startsWith('www.') ? 'https://' + input : input.includes('.') ? 'https://' + input : input);
  try {
    const u = new URL(maybeUrl);
    return u.href;
  } catch (e) {
    // Fallback to search
    return 'https://www.google.com/search?q=' + encodeURIComponent(input);
  }
}

function openStudyResource(item) {
  let url = item && item.url ? item.url : item;
  if (!url) return;

  // If the URL is a search results page, open in a new tab directly
  try {
    const parsed = new URL(url);
    const isSearch = parsed.hostname.includes('google.') && parsed.searchParams.has('q');
    if (isSearch) {
      window.open(url, '_blank');
      return;
    }
  } catch (e) {
    // ignore
  }

  // Attempt to embed in an iframe modal; fallback to new tab if framing is blocked
  const iframeModal = document.createElement('div');
  iframeModal.className = 'modal overlay';
  iframeModal.style.display = 'flex';
  iframeModal.style.alignItems = 'center';
  iframeModal.style.justifyContent = 'center';
  iframeModal.innerHTML = `
    <div style="width:90%;height:90%;background:var(--dayCard-color);border-radius:8px;overflow:hidden;display:flex;flex-direction:column;">
      <div style="padding:8px;background:var(--muted);display:flex;justify-content:space-between;align-items:center;">
        <div style="font-weight:600;">Resource</div>
        <button id="closeIframeBtn" class="btn small">Close</button>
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
}

function setupStudyControls() {
  const addBtn = document.getElementById('addStudyBtn');
  const input = document.getElementById('studyInput');
  if (!addBtn || !input) return;
  addBtn.addEventListener('click', () => {
    const raw = input.value || '';
    const url = normalizeUrlText(raw);
    if (!url) return alert('Please paste a valid URL or search term');
    const list = loadStudyResources();
    list.unshift({url, title: raw || url});
    saveStudyResources(list);
    renderStudyList();
    input.value = '';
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
