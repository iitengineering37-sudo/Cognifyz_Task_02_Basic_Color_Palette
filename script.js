"use strict";

const STORAGE_KEY = "studyflow.tasks.v1";
const palette = {
  blue: "#2563EB",
  navy: "#0F172A",
  white: "#F8FAFC"
};
const defaultTasks = [
  { id: "maths", title: "Engineering Mathematics", detail: "Differential equations · 45 min", done: false },
  { id: "programming", title: "Programming Practice", detail: "Arrays & problem solving · 30 min", done: false },
  { id: "gate", title: "GATE Preparation", detail: "Computer Science · 1 hour", done: false }
];

const taskList = document.querySelector("#task-list");
const taskForm = document.querySelector("#add-task-form");
const taskInput = document.querySelector("#new-task");
const plannerStatus = document.querySelector("#planner-status");
const storageNote = document.querySelector("#storage-note");
let tasks = loadTasks();

function isTask(value) {
  return value !== null &&
    typeof value === "object" &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    value.title.trim().length > 0 &&
    typeof value.done === "boolean" &&
    (value.detail === undefined || typeof value.detail === "string");
}

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return defaultTasks.map((task) => ({ ...task }));
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || !parsed.every(isTask)) {
      throw new Error("Saved planner data has an unexpected format.");
    }
    return parsed.map((task) => ({ ...task, detail: task.detail || "" }));
  } catch (error) {
    console.error("StudyFlow could not load saved tasks:", error);
    if (plannerStatus) plannerStatus.textContent = "Saved tasks could not be read. A fresh plan is shown for this visit.";
    if (storageNote) storageNote.textContent = "Saved data could not be read; this fresh plan may not include your previous tasks.";
    return defaultTasks.map((task) => ({ ...task }));
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    storageNote.textContent = "Your tasks stay on this device.";
    return true;
  } catch (error) {
    console.error("StudyFlow could not save tasks:", error);
    storageNote.textContent = "Could not save on this device. Your changes remain until this page is closed.";
    plannerStatus.textContent = "Task updated for this visit, but saving to this device failed.";
    return false;
  }
}

function renderTasks() {
  taskList.replaceChildren();

  if (tasks.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "task-empty";
    emptyItem.textContent = "Your plan is clear. Add a task when you’re ready.";
    taskList.append(emptyItem);
  }

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.className = "task-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.id = `task-${task.id}`;
    checkbox.setAttribute("aria-label", `${task.done ? "Mark incomplete" : "Complete"}: ${task.title}`);
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      updateProgress();
      plannerStatus.textContent = checkbox.checked ? `${task.title} marked complete.` : `${task.title} marked incomplete.`;
      renderTasks();
    });

    const copy = document.createElement("label");
    copy.className = "task-copy";
    copy.htmlFor = checkbox.id;
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    copy.append(title);
    if (task.detail) {
      const detail = document.createElement("span");
      detail.className = "task-detail";
      detail.textContent = task.detail;
      copy.append(detail);
    }

    const bullet = document.createElement("span");
    bullet.className = "task-bullet";
    bullet.setAttribute("aria-hidden", "true");
    item.append(checkbox, copy, bullet);
    taskList.append(item);
  });
  updateProgress();
}

function updateProgress() {
  const completed = tasks.filter((task) => task.done).length;
  const percent = tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);
  document.querySelector("#progress-count").textContent = `${completed} of ${tasks.length}`;
  document.querySelector("#progress-percent").textContent = `${percent}%`;
  document.querySelector("#progress-ring").style.setProperty("--progress", `${percent}%`);
  document.querySelector("#progress-ring").setAttribute("aria-valuenow", String(percent));
  document.querySelector("#progress-ring").setAttribute("aria-valuetext", `${completed} of ${tasks.length} tasks complete`);
  document.querySelector("#progress-message").textContent =
    tasks.length > 0 && completed === tasks.length
      ? "Every task complete. Great work!"
      : completed > 0
        ? "Nice momentum. Keep going."
        : "You’ve got this. Start with one task.";
}

function addTask(event) {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    taskInput.focus();
    plannerStatus.textContent = "Enter a task name before adding it.";
    return;
  }
  tasks.push({
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    detail: "Added to today’s plan",
    done: false
  });
  saveTasks();
  renderTasks();
  taskForm.reset();
  taskInput.focus();
  plannerStatus.textContent = `${title} added to today’s plan.`;
}

function relativeLuminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map((channel) => parseInt(channel, 16) / 255);
  const linear = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(colorA, colorB) {
  const luminanceA = relativeLuminance(colorA);
  const luminanceB = relativeLuminance(colorB);
  const lighter = Math.max(luminanceA, luminanceB);
  const darker = Math.min(luminanceA, luminanceB);
  return (lighter + 0.05) / (darker + 0.05);
}

function renderContrastResults() {
  const results = document.querySelector("#contrast-results");
  const pairs = [
    { foreground: palette.navy, background: palette.white, label: "Navy on Soft White" },
    { foreground: palette.blue, background: palette.white, label: "Blue on Soft White" },
    { foreground: palette.white, background: palette.blue, label: "Soft White on Blue" },
    { foreground: palette.white, background: palette.navy, label: "Soft White on Navy" },
    { foreground: palette.blue, background: palette.navy, label: "Blue on Navy" }
  ];
  results.replaceChildren();

  pairs.forEach((pair) => {
    const ratio = contrastRatio(pair.foreground, pair.background);
    const passes = ratio >= 4.5;
    const row = document.createElement("div");
    row.className = "contrast-row";

    const label = document.createElement("span");
    label.className = "contrast-pair";
    const foregroundChip = document.createElement("span");
    foregroundChip.className = "contrast-chip";
    foregroundChip.style.backgroundColor = pair.foreground;
    foregroundChip.setAttribute("aria-hidden", "true");
    const backgroundChip = document.createElement("span");
    backgroundChip.className = "contrast-chip";
    backgroundChip.style.backgroundColor = pair.background;
    backgroundChip.setAttribute("aria-hidden", "true");
    label.append(foregroundChip, backgroundChip, document.createTextNode(pair.label));

    const ratioText = document.createElement("span");
    ratioText.className = "contrast-ratio";
    ratioText.textContent = `${ratio.toFixed(2)}:1`;

    const status = document.createElement("span");
    status.className = `contrast-status${passes ? "" : " fail"}`;
    status.textContent = passes ? "PASS" : "FAIL";
    status.setAttribute("aria-label", passes ? "Passes WCAG AA for normal text" : "Fails WCAG AA for normal text");
    row.append(label, ratioText, status);
    results.append(row);
  });
}

function copyHex(event) {
  const button = event.currentTarget;
  const hex = button.dataset.color;
  navigator.clipboard.writeText(hex).then(() => {
    document.querySelector("#copy-status").textContent = `${hex} copied to clipboard.`;
    button.setAttribute("aria-label", `${hex} copied to clipboard`);
  }).catch((error) => {
    console.error("StudyFlow could not copy the color value:", error);
    document.querySelector("#copy-status").textContent = `Could not copy ${hex}. Select the displayed value and copy it manually.`;
  });
}

const dateFormatter = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" });
document.querySelector("#today-date").textContent = dateFormatter.format(new Date()).toUpperCase();
taskForm.addEventListener("submit", addTask);
document.querySelectorAll(".copy-color").forEach((button) => button.addEventListener("click", copyHex));
renderTasks();
renderContrastResults();