/* Guna-Sadhana: app logic. Quality content lives in data.js (QUALITIES_DATA). */
"use strict";

if (typeof QUALITIES_DATA === "undefined") {
  document.body.insertAdjacentHTML(
    "afterbegin",
    '<p style="padding:24px;font:600 15px sans-serif;color:#B91C1C">data.js is missing. Load it before app.js in index.html.</p>'
  );
  throw new Error("QUALITIES_DATA not found");
}

const STORAGE_KEY = "guna_sadhana_state_v1"; // unchanged, so existing progress carries over
const SVG_NS = "http://www.w3.org/2000/svg";
const CX = 260;
const CY = 260;

const PETAL_STYLES = {
  unstarted: { top: "#FFFFFF", bottom: "#DCE6F0", stroke: "#BCCADA", text: "#46596B" },
  active: { top: "#E6F6FF", bottom: "#7CCBF3", stroke: "#0284C7", text: "#075985" },
  completed: { top: "#38A9E4", bottom: "#025E91", stroke: "#025E91", text: "#FFFFFF" }
};

const defaultState = () => ({
  selectedId: 1,
  activeId: null,
  activeDay: 1,
  activeBook: "bg",
  completedIds: [],
  checkedSteps: {}, // { "1-0": true }
  notes: {} // { "1": "text" }
});

const state = loadState();
let journalShownFor = null;
let pendingNote = null;
let noteTimer;

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const quality = (id) => QUALITIES_DATA.find((q) => q.id === id) || QUALITIES_DATA[0];

function statusOf(id) {
  if (state.activeId === id) return "active";
  return state.completedIds.includes(id) ? "completed" : "unstarted";
}

function h(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function svg(tag, attrs, parent) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.keys(attrs).forEach((k) => node.setAttribute(k, attrs[k]));
  if (parent) parent.appendChild(node);
  return node;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return { ...defaultState(), ...(raw ? JSON.parse(raw) : {}) };
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    /* storage unavailable (private mode or full); the app still works for this session */
  }
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function flushNote() {
  clearTimeout(noteTimer);
  if (!pendingNote) return;
  state.notes[pendingNote.id] = pendingNote.text.trim();
  pendingNote = null;
  saveState();
}

function selectQuality(id) {
  flushNote();
  state.selectedId = id;
  saveState();
  renderAll();
}

/* ---------- 3D lotus ---------- */
function renderLotus() {
  const root = $("lotusSvg");
  root.innerHTML = "";

  const defs = svg("defs", {}, root);
  Object.keys(PETAL_STYLES).forEach((name) => {
    const g = svg("linearGradient", { id: `petal-${name}`, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    svg("stop", { offset: "0", "stop-color": PETAL_STYLES[name].top }, g);
    svg("stop", { offset: "1", "stop-color": PETAL_STYLES[name].bottom }, g);
  });

  svg("circle", { cx: CX, cy: CY, r: 246, fill: "none", stroke: "#E1E8EF", "stroke-width": 1.5, "stroke-dasharray": "4 4" }, root);

  const step = 360 / QUALITIES_DATA.length;
  QUALITIES_DATA.forEach((q, idx) => {
    const status = statusOf(q.id);
    const style = PETAL_STYLES[status];
    const selected = state.selectedId === q.id;

    const petal = svg("g", {
      class: `lotus-petal${selected ? " is-selected" : ""}`,
      transform: `rotate(${idx * step} ${CX} ${CY})`,
      tabindex: 0,
      role: "button",
      "aria-pressed": String(selected),
      "aria-label": `${q.id}. ${q.sanskrit}, ${q.english}. ${status}`
    }, root);

    svg("path", {
      d: `M ${CX} ${CY - 68} C ${CX - 21} ${CY - 125}, ${CX - 17} ${CY - 205}, ${CX} ${CY - 236}
          C ${CX + 17} ${CY - 205}, ${CX + 21} ${CY - 125}, ${CX} ${CY - 68} Z`,
      fill: `url(#petal-${status})`,
      stroke: selected ? "#0F2233" : style.stroke,
      "stroke-width": selected ? 2 : 1.2
    }, petal);

    // center ridge gives each petal a folded, dimensional look
    svg("path", {
      d: `M ${CX} ${CY - 92} L ${CX} ${CY - 224}`,
      fill: "none",
      stroke: "#FFFFFF",
      "stroke-opacity": 0.55,
      "stroke-width": 1.2,
      "stroke-linecap": "round"
    }, petal);

    const label = svg("text", {
      x: CX, y: CY - 196, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: style.text
    }, petal);
    label.textContent = q.id;

    petal.addEventListener("click", () => selectQuality(q.id));
    petal.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectQuality(q.id);
      }
    });
  });

  const current = quality(state.selectedId);
  $("centerNum").textContent = `#${current.id}`;
  $("centerLabel").textContent = current.sanskrit;
}

function initTilt() {
  const stage = document.querySelector(".lotus-wrapper");
  if (!stage || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const BASE_X = 26;
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  const tilt = (rx, ry) => {
    stage.style.setProperty("--rx", `${rx}deg`);
    stage.style.setProperty("--ry", `${ry}deg`);
  };
  const panel = stage.closest(".lotus-panel") || stage.parentElement;

  panel.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = stage.getBoundingClientRect();
    tilt(
      BASE_X - clamp((e.clientY - (r.top + r.height / 2)) / r.height) * 8,
      clamp((e.clientX - (r.left + r.width / 2)) / r.width) * 12
    );
  });
  panel.addEventListener("pointerleave", () => tilt(BASE_X, 0));
}

/* ---------- directory ---------- */
function renderDirectory() {
  const grid = $("qualityGrid");
  const query = $("searchInput").value.trim().toLowerCase();
  const filter = $("statusFilter").value;
  grid.innerHTML = "";

  const matches = QUALITIES_DATA.filter((q) => {
    const text = q.sanskrit.toLowerCase().includes(query) || q.english.toLowerCase().includes(query) || String(q.id) === query;
    return text && (filter === "all" || statusOf(q.id) === filter);
  });

  if (!matches.length) {
    const empty = h("p", "panel-desc", "No qualities match. Clear the search or change the filter.");
    empty.style.gridColumn = "1 / -1";
    grid.appendChild(empty);
    return;
  }

  matches.forEach((q) => {
    const status = statusOf(q.id);
    const chip = h("button", `quality-chip ${status}${state.selectedId === q.id ? " selected" : ""}`);
    chip.type = "button";

    const top = h("span", "chip-top");
    top.append(h("span", "", `#${q.id}`), h("span", "", status === "completed" ? "Cultivated" : status === "active" ? "Active" : ""));
    chip.append(top, h("span", "chip-sanskrit", q.sanskrit), h("span", "chip-english", q.english));

    chip.addEventListener("click", () => selectQuality(q.id));
    grid.appendChild(chip);
  });
}

/* ---------- sprint banner ---------- */
function renderActiveSprint() {
  $("overallProgressPill").textContent = `${state.completedIds.length} / ${QUALITIES_DATA.length} cultivated`;

  const hasActive = Boolean(state.activeId);
  $("sprintEmptyState").classList.toggle("hidden", hasActive);
  $("sprintActiveState").classList.toggle("hidden", !hasActive);
  if (!hasActive) return;

  const q = quality(state.activeId);
  $("activeSprintTag").textContent = `Quality #${q.id} \u2022 Day ${state.activeDay} of 3`;
  $("activeSprintTitle").textContent = `${q.sanskrit} \u2014 ${q.english}`;
  $("activeSprintEssence").textContent = q.essence;

  document.querySelectorAll(".day-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.day) === state.activeDay);
  });
}

/* ---------- detail panel ---------- */
function renderDetailPanel() {
  const q = quality(state.selectedId);
  const status = statusOf(q.id);

  $("detailNumber").textContent = `Quality ${q.id} of ${QUALITIES_DATA.length}`;
  $("detailTitle").textContent = q.sanskrit;
  $("detailSubtitle").textContent = q.english;
  $("detailEssence").textContent = q.essence;

  const startBtn = $("startFocusBtn");
  startBtn.disabled = status === "active";
  startBtn.textContent = status === "active" ? "Focus in progress" : status === "completed" ? "Practice again" : "Start 3-day focus";

  document.querySelectorAll(".book-tab").forEach((tab) => {
    const on = tab.dataset.book === state.activeBook;
    tab.classList.toggle("active", on);
    tab.setAttribute("aria-selected", String(on));
  });
  const ref = q.references[state.activeBook];
  $("verseRef").textContent = ref.ref;
  $("verseText").textContent = ref.text;

  const list = $("protocolList");
  list.innerHTML = "";
  q.days.forEach((stepText, idx) => {
    const key = `${q.id}-${idx}`;
    const checked = Boolean(state.checkedSteps[key]);
    const isToday = q.id === state.activeId && idx + 1 === state.activeDay;

    const row = h("label", `protocol-item${checked ? " checked" : ""}${isToday ? " current" : ""}`);
    const box = h("input");
    box.type = "checkbox";
    box.checked = checked;
    box.addEventListener("change", () => {
      state.checkedSteps[key] = box.checked;
      row.classList.toggle("checked", box.checked);
      saveState();
    });

    const split = stepText.indexOf(":");
    const body = h("div");
    body.append(
      h("span", "protocol-day-badge", split > -1 ? stepText.slice(0, split) : `Day ${idx + 1}`),
      h("span", "protocol-text", split > -1 ? stepText.slice(split + 1).trim() : stepText)
    );
    row.append(box, body);
    list.appendChild(row);
  });

  $("reflectionPrompt").textContent = `Reflection: ${q.prompt}`;

  // only reload the note when the quality changes, so typing is never overwritten
  if (journalShownFor !== q.id) {
    $("journalInput").value = state.notes[q.id] || "";
    $("saveStatus").textContent = state.notes[q.id] ? "Saved in this browser" : "No note yet";
    journalShownFor = q.id;
  }
}

function renderAll() {
  renderActiveSprint();
  renderLotus();
  renderDirectory();
  renderDetailPanel();
}

/* ---------- events ---------- */
function startFocus(id) {
  state.activeId = id;
  state.activeDay = 1;
  saveState();
  renderAll();
}

$("startFocusBtn").addEventListener("click", () => {
  startFocus(state.selectedId);
  showToast(`Started 3-day focus on ${quality(state.activeId).sanskrit}.`);
});

$("randomDrawBtn").addEventListener("click", () => {
  flushNote();
  let pool = QUALITIES_DATA.filter((q) => !state.completedIds.includes(q.id));
  if (!pool.length) pool = QUALITIES_DATA;
  if (pool.length > 1) pool = pool.filter((q) => q.id !== state.activeId);
  const pick = pool[Math.floor(Math.random() * pool.length)];
  state.selectedId = pick.id;
  startFocus(pick.id);
  showToast(`Drew #${pick.id} ${pick.sanskrit} for your 3-day focus.`);
});

document.querySelectorAll(".day-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.activeDay = Number(btn.dataset.day);
    saveState();
    renderActiveSprint();
    renderDetailPanel();
  });
});

$("completeCycleBtn").addEventListener("click", () => {
  if (!state.activeId) return;
  const id = state.activeId;
  if (!state.completedIds.includes(id)) state.completedIds.push(id);
  state.activeId = null;
  state.activeDay = 1;
  saveState();
  renderAll();
  showToast(`${quality(id).sanskrit} marked as cultivated.`);
});

document.querySelectorAll(".book-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.activeBook = tab.dataset.book;
    saveState();
    renderDetailPanel();
  });
});

$("journalInput").addEventListener("input", () => {
  pendingNote = { id: state.selectedId, text: $("journalInput").value };
  $("saveStatus").textContent = "Saving\u2026";
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => {
    flushNote();
    $("saveStatus").textContent = "Saved in this browser";
  }, 600);
});

$("saveJournalBtn").addEventListener("click", () => {
  pendingNote = { id: state.selectedId, text: $("journalInput").value };
  flushNote();
  $("saveStatus").textContent = "Saved in this browser";
  showToast("Note saved.");
});

$("shareCardBtn").addEventListener("click", async () => {
  const q = quality(state.selectedId);
  const ref = q.references[state.activeBook];
  const note = state.notes[q.id] ? `\nMy realization: ${state.notes[q.id]}` : "";
  const summary = `Guna-Sadhana (3-day quality practice)\nQuality #${q.id}: ${q.sanskrit} \u2014 ${q.english}\n${ref.ref}: "${ref.text}"${note}`;
  try {
    await navigator.clipboard.writeText(summary);
    showToast("Study card copied.");
  } catch (e) {
    showToast("Couldn\u2019t copy. Select the text and copy it manually.");
  }
});

$("exportDataBtn").addEventListener("click", () => {
  flushNote();
  const data = { exportedAt: new Date().toISOString(), ...state };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "guna-sadhana-journal.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Journal exported.");
});

$("searchInput").addEventListener("input", renderDirectory);
$("statusFilter").addEventListener("change", renderDirectory);
window.addEventListener("pagehide", flushNote);

/* ---------- start ---------- */
renderAll();
initTilt();
