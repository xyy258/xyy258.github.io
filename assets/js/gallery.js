(() => {
  // ---- SETTINGS: adjust these ----
  const SIDEBAR_VW = 23; // sidebar width as a % of the window (ignored on phones)
  const DRIFT = 30;      // px per second while idle; 0 turns drifting off, negative drifts right
  const IDLE = 2000;     // ms without interaction before drifting resumes
  const SNAP = 500;      // ms for each move to a photo; higher is a softer glide
  // --------------------------------

  const gallery = document.querySelector(".gallery");
  if (!gallery) return;

  const track = gallery.querySelector(".gallery__track");
  const prev = gallery.querySelector(".gallery__prev");
  const next = gallery.querySelector(".gallery__next");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Place the carousel to the right of the sidebar
  function placeGallery() {
    const sidebar = innerWidth > 800 ? innerWidth * SIDEBAR_VW / 100 : 0;
    gallery.style.width = innerWidth - sidebar + "px";
    gallery.style.marginLeft = "0px";
    gallery.style.marginLeft = sidebar - gallery.getBoundingClientRect().left + "px";
  }
  placeGallery();
  addEventListener("resize", placeGallery);

  // Add copies before and after the photos so the loop has room either way
  const originals = [...track.children];
  const n = originals.length;
  const copies = () => originals.map(el => {
    const c = el.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    return c;
  });
  track.prepend(...copies());
  track.append(...copies());

  // Position state. `pos` is always kept inside the middle copy.
  let w = 0;         // width of one photo
  let pos = 0;       // current scroll position
  let tween = null;  // { from, to, start } while gliding to a photo
  let dragging = false;
  let dragX = 0;
  let dragStart = 0;
  let lastActive = performance.now();
  let hovering = false;
  let focused = false;
  let scrollTimer;

  const measure = () => { w = track.children[0].offsetWidth; };
  const render = () => { track.scrollLeft = pos; };
  const activity = () => { lastActive = performance.now(); };
  const ease = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

  // Wrap any position back into the middle copy. The copies are identical, so this is invisible.
  function wrap(p) {
    const L = n * w;
    return L + ((((p - L) % L) + L) % L);
  }

  function glideTo(target) {
    activity();
    if (reduce) { tween = null; pos = wrap(target); render(); return; }
    tween = { from: pos, to: target, start: performance.now() };
  }

  // Arrow buttons move one photo from the nearest one
  const step = dir => glideTo((Math.round((tween ? tween.to : pos) / w) + dir) * w);
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));

  // Touch and trackpad scrolling: adopt the new position, then glide to the nearest photo
  track.addEventListener("scroll", () => {
    if (Math.abs(track.scrollLeft - pos) < 3) return; // ignore our own movement
    tween = null;
    pos = wrap(track.scrollLeft);
    render();
    activity();
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => glideTo(Math.round(pos / w) * w), 150);
  });
  track.addEventListener("wheel", activity, { passive: true });
  track.addEventListener("touchstart", activity, { passive: true });

  // Mouse click-and-drag
  track.addEventListener("pointerdown", e => {
    activity();
    if (e.pointerType !== "mouse") return;
    dragging = true;
    tween = null;
    clearTimeout(scrollTimer);
    dragX = e.clientX;
    dragStart = pos;
  });
  addEventListener("pointermove", e => {
    if (!dragging) return;
    pos = wrap(dragStart - (e.clientX - dragX));
    render();
  });
  addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    glideTo(Math.round(pos / w) * w);
  });

  // Pause drifting while the mouse is over the carousel or a button has keyboard focus
  gallery.addEventListener("pointerenter", () => hovering = true);
  gallery.addEventListener("pointerleave", () => hovering = false);
  gallery.addEventListener("focusin", () => focused = true);
  gallery.addEventListener("focusout", () => focused = false);

  // Animation loop: glide if a move is underway, otherwise drift slowly when idle
  let last = performance.now();
  function frame(t) {
    const dt = (t - last) / 1000;
    last = t;

    if (tween) {
      const p = Math.min(1, (t - tween.start) / SNAP);
      pos = wrap(tween.from + (tween.to - tween.from) * ease(p));
      if (p === 1) tween = null;
      render();
    } else if (!reduce && !dragging && !hovering && !focused && t - lastActive > IDLE) {
      pos = wrap(pos + DRIFT * dt);
      render();
    }

    requestAnimationFrame(frame);
  }

  // Keep the same place in the carousel when the window size changes
  addEventListener("resize", () => {
    const ratio = pos / w;
    measure();
    tween = null;
    pos = wrap(ratio * w);
    render();
  });

  measure();
  pos = n * w; // start on the middle copy, with the first photo centred
  render();
  requestAnimationFrame(frame);
})();