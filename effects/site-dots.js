(() => {
  const page = document.querySelector("body > .site-dots");
  if (!page) return;

  const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (forced-colors: none)");
  let layer = null;
  let x = 0;
  let y = 0;
  let frame = 0;
  let idleTimer = 0;

  function reset() {
    window.cancelAnimationFrame(frame);
    window.clearTimeout(idleTimer);
    frame = 0;
    layer?.removeAttribute("data-tracking");
    layer = null;
  }

  function draw() {
    frame = 0;
    const bounds = layer.getBoundingClientRect();
    layer.style.setProperty("--dot-x", `${x - bounds.left}px`);
    layer.style.setProperty("--dot-y", `${y - bounds.top}px`);
    layer.setAttribute("data-tracking", "");
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(reset, 1600);
  }

  function move(event) {
    if (event.pointerType !== "mouse") return;
    const dialog = event.target instanceof Element && event.target.closest("dialog[open]");
    const next = (dialog && dialog.querySelector(":scope > .site-dots")) || page;
    if (layer !== next) {
      reset();
      layer = next;
    }
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = window.requestAnimationFrame(draw);
  }

  function updateMotion() {
    reset();
    if (motion.matches) {
      document.addEventListener("pointermove", move, { passive: true });
    } else {
      document.removeEventListener("pointermove", move);
    }
  }

  updateMotion();
  motion.addEventListener("change", updateMotion);
  document.documentElement.addEventListener("pointerleave", reset);
  window.addEventListener("blur", reset);
})();
