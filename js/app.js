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
   CONTACT
═══════════════════════════════════════════ */
function populateContact() {
  const ctc = STUDIO.contact;

  const emailEl = $("#contact-email");
  if (emailEl) { emailEl.textContent = ctc.email; emailEl.href = `mailto:${ctc.email}`; }

  const phoneEl  = $("#contact-phone");
  const phoneRow = $("#contact-phone-row");
  if (ctc.phone && phoneEl) {
    phoneEl.textContent = ctc.phone;
    phoneEl.href = `tel:${ctc.phone.replace(/\s/g, "")}`;
  } else if (phoneRow) {
    phoneRow.hidden = true;
  }

  const hoursEl = $("#contact-hours");
  if (hoursEl) hoursEl.textContent = ctc.hours;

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
   CONTACT FORM
═══════════════════════════════════════════ */
function initContactForm() {
  const form   = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const fd      = new FormData(form);
    const name    = String(fd.get("name")    || "").trim();
    const email   = String(fd.get("email")   || "").trim();
    const message = String(fd.get("message") || "").trim();

    if (!name || !email.includes("@") || !message) {
      status.textContent = "Please fill all fields correctly.";
      status.className   = "form-status is-error";
      return;
    }

    const sub  = encodeURIComponent(`Enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${STUDIO.contact.email}?subject=${sub}&body=${body}`;
    status.textContent = "Opening your email client…";
    status.className   = "form-status is-ok";
    form.reset();
  });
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
  initContactForm();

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
