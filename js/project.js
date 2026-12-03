import { getProject, nextProject, PROJECTS } from "./data.js";
import { initChrome, initHeaderState, initReveals } from "./nav.js";

/* seeded PRNG for deterministic floor plans */
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function planSVG({ rooms, seed }) {
  const rnd = mulberry32(seed);
  const W = 980, H = 580, M = 28;
  let x = M;
  const parts = [];
  for (let i = 0; i < rooms; i++) {
    const w  = M + Math.round(rnd() * (W / rooms) * 1.5);
    const wc = Math.min(w, W - M - x);
    if (wc < 45) break;
    const h = Math.round(H * (.35 + rnd() * .65));
    const y = rnd() > .5 ? M : H - M - h;
    parts.push(`<rect x="${x}" y="${y}" width="${wc}" height="${h}" rx="1"/>`);
    x += wc + 12;
  }
  return `<svg viewBox="0 0 ${W} ${H}" class="plan-drawing" role="img"
    aria-label="Schematic floor plan" preserveAspectRatio="xMidYMid meet">
    <rect x="0" y="0" width="${W}" height="${H}" fill="none"/>
    <g fill="none" stroke="currentColor" stroke-width="1.2" vector-effect="non-scaling-stroke">
      <rect x="${M}" y="${M}" width="${W - 2*M}" height="${H - 2*M}"/>
      ${parts.join("")}
    </g>
  </svg>`;
}

function render() {
  const slug = new URLSearchParams(location.search).get("id");
  const p    = getProject(slug);

  document.title = `${p.name} — ARQ`;

  /* Hero */
  const hero = document.getElementById("p-hero");
  const bg   = document.createElement("div");
  bg.className           = "p-hero-bg";
  bg.style.backgroundImage = `url('${p.cover}')`;
  hero.prepend(bg);
  requestAnimationFrame(() => hero.classList.add("is-ready"));

  document.getElementById("p-eyebrow").textContent  = `Selected project / ${p.category}`;
  document.getElementById("p-name").textContent     = p.name;
  document.getElementById("p-location").textContent = `${p.location}, ${p.country}`;
  document.getElementById("p-year").textContent     = p.year;

  /* Facts */
  document.getElementById("p-facts").innerHTML = [
    ["Category", p.category],
    ["Location", `${p.location}, ${p.country}`],
    ["Year",     p.year],
    ["Area",     p.area],
    ["Status",   p.status],
    ["Client",   p.client],
  ].map(([k, v]) => `<div class="fact"><dt>${k}</dt><dd>${v}</dd></div>`).join("");

  /* Text */
  document.getElementById("p-text").innerHTML =
    p.description.map(t => `<p class="reveal">${t}</p>`).join("");

  const quote = document.getElementById("p-quote");
  if (quote) quote.textContent = p.quote;

  /* Gallery */
  const photoLabel = document.getElementById("p-photo-label");
  if (photoLabel) photoLabel.textContent = `Photography / ${p.images.length} images`;

  document.getElementById("p-gallery").innerHTML = p.images.map((img, i) => `
    <figure class="pg pg--${img.span} reveal">
      <div class="pg-media">
        <img class="pg-inner" src="${img.src}" alt="${img.alt}" loading="lazy" decoding="async">
      </div>
      <figcaption><span>Fig. ${String(i+1).padStart(2,"0")}</span>${img.alt}</figcaption>
    </figure>`).join("");

  /* Drawings */
  const planEl  = document.getElementById("p-plan");
  const planCap = document.getElementById("p-plan-caption");
  const planSec = planEl?.closest("section");
  if (p.plan) {
    planEl.innerHTML    = planSVG(p.plan);
    planCap.textContent = `${p.name} — schematic plan, not to scale`;
  } else if (planSec) {
    planSec.hidden = true;
  }

  /* Next */
  const nx   = nextProject(p.slug);
  const nxEl = document.getElementById("p-next");
  nxEl.href = `./project.html?id=${nx.slug}`;
  nxEl.querySelector(".pn-name").textContent = nx.name;
  nxEl.querySelector(".pn-meta").textContent = `${nx.location}, ${nx.year} · ${nx.category}`;

  /* Rail */
  document.getElementById("p-rail").innerHTML = PROJECTS.map(pr => `
    <a href="./project.html?id=${pr.slug}"${pr.slug === p.slug ? ' aria-current="page" class="is-current"' : ""}>
      ${pr.name}<span>${pr.location}, ${pr.year}</span>
    </a>`).join("");
}

function boot() {
  render();
  initChrome();
  initHeaderState();

  const yr = document.getElementById("footer-year");
  if (yr) yr.textContent = new Date().getFullYear();

  requestAnimationFrame(() => initReveals());
}

document.readyState === "loading"
  ? document.addEventListener("DOMContentLoaded", boot)
  : boot();
