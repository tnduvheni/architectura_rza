const DESKTOP = "(min-width: 901px)";

/*
  Curtain scrolling — each homepage section pins as a panel and the next
  section slides over it. Tall sections pin with their bottom aligned to the
  viewport so no content becomes unreachable.
*/
export function initCurtain() {
  const main = document.querySelector("main");
  if (!main || !document.querySelector("#hero")) return;

  const panels = Array.from(main.querySelectorAll(":scope > section"));
  if (panels.length < 2) return;

  const desktop = window.matchMedia(DESKTOP);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;

  const reset = () => {
    panels.forEach((panel) => {
      panel.classList.remove("curtain-panel");
      panel.style.position = "";
      panel.style.top = "";
      panel.style.zIndex = "";
    });
  };

  const apply = () => {
    if (!desktop.matches || reduced.matches) {
      reset();
      return;
    }

    const vh = window.innerHeight;

    panels.forEach((panel, index) => {
      const height = panel.getBoundingClientRect().height;
      const top = height > vh ? vh - height : 0;

      panel.classList.add("curtain-panel");
      panel.style.position = "sticky";
      panel.style.top = `${Math.round(top)}px`;
      panel.style.zIndex = String(index + 1);
    });
  };

  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(apply);
  };

  const listen = (mq) => {
    if (mq.addEventListener) mq.addEventListener("change", schedule);
    else mq.addListener(schedule);
  };

  apply();
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("orientationchange", schedule, { passive: true });
  window.addEventListener("load", schedule, { once: true });

  if (document.fonts?.ready) {
    document.fonts.ready.then(schedule).catch(() => {});
  }

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(schedule);
    panels.forEach((panel) => observer.observe(panel));
  }

  listen(desktop);
  listen(reduced);
}
