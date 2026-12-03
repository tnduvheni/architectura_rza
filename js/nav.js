import { PROJECTS } from "./data.js";

export const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initChrome() {
  initCursor();
  initMenu();
}

/* ── CUSTOM CURSOR ── */
function initCursor() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.body.classList.add("has-cursor");
  const wrap = document.createElement("div");
  wrap.id = "cursor";
  wrap.innerHTML = `<div id="cursor-dot"></div><div id="cursor-ring"></div>`;
  document.body.appendChild(wrap);

  document.addEventListener("mousemove", e => {
    wrap.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });

  const sel = "a, button, .pf-link, .h-link, .btn-primary, .btn-outline, .wf-button, .p-next, .p-rail a";
  document.addEventListener("mouseover", e => {
    if (e.target.closest(sel)) document.body.classList.add("cur-hover");
  });
  document.addEventListener("mouseout", e => {
    if (e.target.closest(sel)) document.body.classList.remove("cur-hover");
  });
}

/* ── MENU OVERLAY ── */
function initMenu() {
  const toggle  = document.getElementById("menu-toggle");
  const overlay = document.getElementById("menu-overlay");
  if (!toggle || !overlay) return;

  const onHome = Boolean(document.querySelector("#hero"));
  const onArchive = Boolean(document.querySelector("#archive-grid"));
  const home = onHome ? "" : "./index.html";

  const navItems = [
    { label: "Work",     href: `${home}#work` },
    { label: "Archive",  href: onArchive ? "#archive" : "./archive.html" },
    { label: "Studio",   href: `${home}#studio` },
    { label: "Approach", href: `${home}#approach` },
    { label: "Contact",  href: `${home}#contact` },
  ];

  const list = document.getElementById("menu-list");
  if (list) {
    list.innerHTML = navItems.map((it, i) => `
      <li>
        <a class="menu-link" href="${it.href}">
          <span class="menu-num">0${i + 1}</span>${it.label}
        </a>
      </li>`).join("");
  }

  let open = false;

  const show = () => {
    open = true;
    toggle.setAttribute("aria-expanded", "true");
    overlay.hidden = false;
  };

  const hide = () => {
    open = false;
    toggle.setAttribute("aria-expanded", "false");
    overlay.hidden = true;
  };

  toggle.addEventListener("click",     () => (open ? hide() : show()));
  overlay.addEventListener("click",    e  => { if (e.target.tagName === "A") hide(); });
  document.addEventListener("keydown", e  => { if (e.key === "Escape" && open) hide(); });
}

/* ── SCROLL REVEALS ── */
export function initReveals(root = document) {
  const els = root.querySelectorAll(".reveal:not(.is-visible)");
  const io = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    }),
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );
  els.forEach(el => io.observe(el));
}

/* ── STICKY HEADER ── */
export function initHeaderState() {
  const h = document.querySelector(".site-header");
  if (!h) return;

  const exactHero = document.querySelector(".hero-exact");
  const scrollSignal = document.querySelector(".hero-scroll");
  const threshold = () => exactHero
    ? Math.max(80, exactHero.offsetHeight - 72)
    : 80;

  const update = () => {
    h.classList.toggle("is-solid", window.scrollY > threshold());
    scrollSignal?.classList.toggle("is-hidden", window.scrollY > 24);
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}
