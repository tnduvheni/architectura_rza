export function introEnabled() {
  const forced = new URLSearchParams(location.search).has("intro");
  const played = sessionStorage.getItem("arq-intro") === "played";
  return !played || forced;
}

export function prefersReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function markIntroPlayed() {
  sessionStorage.setItem("arq-intro", "played");
}

/*
  Minimal typewriter intro:
  1. Types first sentence.
  2. Pauses, then deletes it.
  3. Types second sentence.
  4. Pauses, fades out, removes overlay.
*/
export function runIntro(onComplete) {
  const intro = document.getElementById("intro");
  const text  = document.getElementById("intro-text");
  if (!intro || !text) { onComplete?.(); return; }

  document.body.style.overflow = "hidden";

  const first  = "Designing spaces with intent.";
  const second = "Architecture rooted in place.";
  const timers = new Set();
  let done = false;

  const wait = ms => new Promise(resolve => {
    const id = setTimeout(() => { timers.delete(id); resolve(); }, ms);
    timers.add(id);
  });

  const type = async (str, speed = 42) => {
    text.textContent = "";
    for (const ch of str) {
      if (done) return;
      text.textContent += ch;
      await wait(speed + (ch === " " ? 18 : 0));
    }
  };

  const erase = async (speed = 24) => {
    while (text.textContent.length && !done) {
      text.textContent = text.textContent.slice(0, -1);
      await wait(speed);
    }
  };

  const finish = () => {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    timers.clear();
    intro.classList.add("is-leaving");
    const remove = () => {
      intro.removeEventListener("transitionend", remove);
      if (intro.parentNode) intro.remove();
      document.body.style.overflow = "";
      onComplete?.();
    };
    intro.addEventListener("transitionend", remove);
    setTimeout(remove, 800); // fallback if transition is suppressed
  };

  // Safety fallback: never trap the page.
  const fallback = setTimeout(finish, 8000);
  timers.add(fallback);

  if (prefersReduced()) {
    text.textContent = second;
    setTimeout(finish, 700);
    return;
  }

  (async () => {
    await wait(350);
    await type(first, 44);
    await wait(900);
    await erase(22);
    await wait(260);
    await type(second, 44);
    await wait(1100);
    finish();
  })();
}
