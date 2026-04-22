/* ============================================
   MedReport Portal - Main Script
   ============================================ */

const sections = [
  { id: "admin",      label: "Administrative",   desc: "Patient & provider details" },
  { id: "history",    label: "Patient History",  desc: "Medical background" },
  { id: "clinical",   label: "Clinical Findings",desc: "Examination & test results" },
  { id: "assessment", label: "Assessment & Plan",desc: "Diagnosis & treatment" },
  { id: "legal",      label: "Legal & Auth",     desc: "Consent & compliance" }
];

let currentIndex = 0;
const completed = new Set();

const tabList     = document.getElementById("tab-list");
const stepText    = document.getElementById("step-text");
const percentText = document.getElementById("percent-text");
const progressEl  = document.getElementById("progress-fill");
const titleEl     = document.getElementById("section-title");
const descEl      = document.getElementById("section-desc");
const prevBtn     = document.getElementById("prev-btn");
const nextBtn     = document.getElementById("next-btn");
const saveBtn     = document.getElementById("save-btn");
const toastEl     = document.getElementById("toast");

/* ---------- build tabs ---------- */
function buildTabs() {
  tabList.innerHTML = "";
  sections.forEach((s, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tab-btn" + (i === currentIndex ? " active" : "") +
                    (completed.has(s.id) ? " completed" : "");
    btn.innerHTML = `
      <span class="tab-num">${completed.has(s.id) && i !== currentIndex ? "✓" : i + 1}</span>
      <span class="tab-text">
        <strong>${s.label}</strong>
        <small>${s.desc}</small>
      </span>
    `;
    btn.addEventListener("click", () => goTo(i));
    tabList.appendChild(btn);
  });
}

/* ---------- show section ---------- */
function showSection(i) {
  currentIndex = i;
  const s = sections[i];

  document.querySelectorAll(".form-section").forEach(el => {
    el.classList.toggle("active", el.dataset.section === s.id);
  });

  titleEl.textContent = s.label;
  descEl.textContent  = s.desc;

  const pct = Math.round(((i + 1) / sections.length) * 100);
  progressEl.style.width = pct + "%";
  stepText.textContent    = `Step ${i + 1} of ${sections.length}`;
  percentText.textContent = `${pct}% complete`;

  prevBtn.disabled = i === 0;
  nextBtn.textContent = (i === sections.length - 1) ? "Submit Report ✓" : "Next Section →";
  nextBtn.classList.toggle("btn-primary", true);

  buildTabs();
}

/* ---------- navigation ---------- */
function goTo(i) {
  if (i < 0 || i >= sections.length) return;
  showSection(i);
}

prevBtn.addEventListener("click", () => goTo(currentIndex - 1));

nextBtn.addEventListener("click", () => {
  completed.add(sections[currentIndex].id);
  if (currentIndex === sections.length - 1) {
    sections.forEach(s => completed.add(s.id));
    buildTabs();
    showToast("Report submitted successfully!", "success");
  } else {
    goTo(currentIndex + 1);
  }
});

saveBtn.addEventListener("click", () => {
  showToast("Draft saved successfully", "success");
});

/* ---------- toast ---------- */
let toastTimer;
function showToast(msg, type) {
  toastEl.textContent = msg;
  toastEl.className = "toast show" + (type ? " " + type : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

/* ---------- init ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
showSection(0);
