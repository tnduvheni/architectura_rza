import { PROJECTS, STUDIO } from "./data.js";
import { introEnabled, runIntro, markIntroPlayed, prefersReduced } from "./intro.js";
import { initChrome, initHeaderState, initReveals } from "./nav.js";
import { initCurtain } from "./curtain.js";

/* ─── Helpers ── */
const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

/* ═══════════════════════════════════════════
   1. HERO — BOLD TYPOGRAPHIC COVER
   Static, confident, project-first. No gimmicks.
═══════════════════════════════════════════ */

/* ═══════════════════════════════════════════
   2. SELECTED WORK — featured projects + archive
═══════════════════════════════════════════ */
const FEATURED_SLUGS = [
  "house-ng",
  "mami-life",
  "stone-and-steel-house",
  "house-mpho",
];

const FEATURED = FEATURED_SLUGS
  .map((slug) => PROJECTS.find((p) => p.slug === slug))
  .filter(Boolean);

const ARCHIVE = PROJECTS.filter((p) => !FEATURED.includes(p));

const projectPlace = (p) =>
  p.location.toLowerCase().includes(p.country.toLowerCase())
    ? p.location
    : `${p.location}, ${p.country}`;

function workStrip(p, i, total) {
  const n     = String(i + 1).padStart(2, "0");
  const place = projectPlace(p);
  const desc  = Array.isArray(p.description) ? p.description[0] : p.description;

  // spec pills: category, area, year, status
  const pills = [
    p.category,
    p.area,
    p.year,
    p.status !== "Completed" ? p.status : null,
  ]
    .filter(Boolean)
    .map(v => `<span class="pf-pill">${v}</span>`)
    .join("");

  return `
  <a class="pf-strip reveal" href="./project.html?id=${p.slug}" aria-label="View project: ${p.name}">
    <div class="pf-strip-bg" style="background-image:url('${p.cover}')"></div>
    <div class="pf-strip-scrim"></div>
    <span class="pf-strip-index" aria-hidden="true">${n} / ${String(total).padStart(2,"0")}</span>
    ${p.status !== "Completed" ? `<span class="pf-strip-badge">${p.status}</span>` : ""}
    <div class="pf-strip-body">
      <p class="pf-strip-loc">${place}</p>
      <h3 class="pf-strip-name">${p.name}</h3>
      <p class="pf-strip-desc">${desc}</p>
      <div class="pf-strip-pills">${pills}</div>
    </div>
    <span class="pf-strip-cta" aria-hidden="true">View Project</span>
  </a>`;
}

function renderFeatured() {
  const grid = $("#work-grid");
  if (!grid) return;

  grid.innerHTML = FEATURED.map((p, i) => workStrip(p, i, FEATURED.length)).join("");

  const count = $("#work-count");
  if (count) count.textContent = `${FEATURED.length} featured projects`;

  const location = $("#work-location");
  if (location) {
    location.textContent = [...new Set(FEATURED.map((p) => p.country))].join(" · ");
  }
}

function archiveItem(p) {
  return `
  <a class="ar-item reveal" href="./project.html?id=${p.slug}" aria-label="View project: ${p.name}">
    <div class="ar-media">
      <img src="${p.cover}" alt="${p.name}" loading="lazy" decoding="async">
    </div>
    <div class="ar-copy">
      <p class="ar-kicker">${p.category}</p>
      <h4 class="ar-name">${p.name}</h4>
      <p class="ar-meta">${p.location} <span aria-hidden="true">/</span> ${p.year}</p>
    </div>
    <span class="ar-arrow" aria-hidden="true">↗</span>
  </a>`;
}

function renderArchive(filter = "all") {
  const grid = $("#archive-grid");
  if (!grid) return;

  const list = filter === "all"
    ? ARCHIVE
    : ARCHIVE.filter((p) => p.category.toLowerCase() === filter);

  grid.innerHTML = list.map(archiveItem).join("");

  const count = $("#archive-count");
  if (count) count.textContent = `${list.length} ${list.length === 1 ? "project" : "projects"}`;

  const location = $("#archive-location");
  if (location) {
    location.textContent = [...new Set(list.map((p) => p.country))].join(" · ");
  }

  const status = $("#archive-status");
  if (status) {
    status.textContent = filter === "all"
      ? `Showing all ${list.length} archive projects.`
      : `Showing ${list.length} ${filter} archive projects.`;
  }
}

function buildArchiveFilters() {
  const filters = $("#archive-filters");
  if (!filters) return;

  const categories = [...new Set(ARCHIVE.map((p) => p.category))];
  const options = [{ label: "All", value: "all" }].concat(
    categories.map((category) => ({
      label: category,
      value: category.toLowerCase(),
      count: ARCHIVE.filter((p) => p.category === category).length,
    }))
  );
  options[0].count = ARCHIVE.length;

  filters.innerHTML = options.map((option, i) => `
    <button class="wf-button${i === 0 ? " is-active" : ""}"
            type="button"
            data-filter="${option.value}"
            aria-pressed="${i === 0}">
      ${option.label}<span class="wf-count" aria-hidden="true">${option.count}</span>
    </button>`).join("");

  filters.addEventListener("click", (event) => {
    const button = event.target.closest(".wf-button");
    if (!button) return;

    filters.querySelectorAll(".wf-button").forEach((b) => {
      const active = b === button;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    renderArchive(button.dataset.filter);
    initReveals($("#archive-grid"));
  });
}

/* ═══════════════════════════════════════════
   CONTACT — populate menu/nav references only
═══════════════════════════════════════════ */
function populateContact() {
  const ctc = STUDIO.contact;

  const menuProjects = $("#menu-projects");
  if (menuProjects) {
    menuProjects.innerHTML = FEATURED.slice(0, 3).map(p => `
      <a class="menu-aside-project" href="./project.html?id=${p.slug}">
        ${p.name}<span>${p.location} &middot; ${p.year}</span>
      </a>`).join("");
  }
  const menuContact = $("#menu-contact");
  if (menuContact) {
    menuContact.innerHTML = `${ctc.email}<br>Johannesburg, South Africa`;
  }
}

/* ═══════════════════════════════════════════
   QUESTIONNAIRE
═══════════════════════════════════════════ */
function initQuestionnaire() {
  const wrap    = document.getElementById("cq-wrap");
  const bar     = document.getElementById("cq-bar");
  const backBtn = document.getElementById("cq-back");
  const dots    = document.querySelectorAll(".cq-dot");
  if (!wrap) return;

  const TOTAL = 5;
  let current = 1;
  const answers = {};

  function setProgress(step) {
    if (bar) bar.style.width = `${(step / TOTAL) * 100}%`;
    dots.forEach((d, i) => d.classList.toggle("active", i === step - 1));
    if (backBtn) backBtn.hidden = step <= 1;
  }

  function goTo(next) {
    const from = wrap.querySelector(".cq-step.active");
    const to   = wrap.querySelector(`[data-step="${next}"]`);
    if (!to) return;

    if (from) {
      from.classList.add("exit");
      from.classList.remove("active");
      setTimeout(() => from.classList.remove("exit"), 460);
    }

    to.classList.add("active");
    current = (next === "done") ? TOTAL + 1 : Number(next);
    setProgress(Math.min(current, TOTAL));

    // focus first interactive element in the new step
    const focusable = to.querySelector("button, input, textarea");
    if (focusable) setTimeout(() => focusable.focus(), 50);
  }

  // pill selection — auto-advance
  wrap.addEventListener("click", e => {
    const pill = e.target.closest(".cq-pill");
    if (!pill) return;
    const group = pill.closest(".cq-pills");
    group.querySelectorAll(".cq-pill").forEach(p => p.classList.remove("selected"));
    pill.classList.add("selected");
    answers[pill.dataset.name] = pill.dataset.value;
    setTimeout(() => goTo(current + 1), 320);
  });

  // location next
  const locNext = document.getElementById("cq-loc-next");
  if (locNext) {
    locNext.addEventListener("click", () => {
      const val = document.getElementById("cq-location").value.trim();
      answers.location = val;
      goTo(4);
    });
    document.getElementById("cq-location")?.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); locNext.click(); }
    });
  }

  // description next
  const descNext = document.getElementById("cq-desc-next");
  if (descNext) {
    descNext.addEventListener("click", () => {
      const val = document.getElementById("cq-desc").value.trim();
      answers.description = val;
      goTo(5);
    });
  }

  // submit
  const submitBtn = document.getElementById("cq-submit");
  const status    = document.getElementById("cq-status");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const name  = document.getElementById("cq-name").value.trim();
      const email = document.getElementById("cq-email").value.trim();

      if (!name || !email.includes("@")) {
        if (status) {
          status.textContent = "Please enter your name and a valid email.";
          status.className   = "cq-status is-error";
        }
        return;
      }

      answers.name  = name;
      answers.email = email;

      const bodyLines = [
        `Name: ${answers.name}`,
        `Email: ${answers.email}`,
        ``,
        `Project type: ${answers.type    || "—"}`,
        `Stage:        ${answers.stage   || "—"}`,
        `Location:     ${answers.location || "—"}`,
        ``,
        answers.description || "",
      ].join("\n");

      const sub  = encodeURIComponent(`Project enquiry from ${answers.name}`);
      const body = encodeURIComponent(bodyLines);
      window.location.href = `mailto:${STUDIO.contact.email}?subject=${sub}&body=${body}`;

      goTo("done");
      if (bar) bar.style.width = "100%";
      dots.forEach(d => d.classList.add("active"));
      if (backBtn) backBtn.hidden = true;
    });
  }

  // back
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      if (current > 1) goTo(current - 1);
    });
  }

  setProgress(1);
}

/* ═══════════════════════════════════════════
   BOOT
═══════════════════════════════════════════ */
function init() {
  renderFeatured();
  renderArchive();
  buildArchiveFilters();
  populateContact();
  initChrome();
  initHeaderState();
  initCurtain();
  initQuestionnaire();

  const yr = document.getElementById("footer-year");
  if (yr) yr.textContent = new Date().getFullYear();

  if (introEnabled()) {
    markIntroPlayed();
    runIntro(() => initReveals());
  } else {
    const el = document.getElementById("intro");
    if (el) el.remove();
    initReveals();
  }
}

document.readyState === "loading"
  ? document.addEventListener("DOMContentLoaded", init)
  : init();
