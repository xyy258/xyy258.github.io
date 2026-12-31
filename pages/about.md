---
layout: about
title: About
---

My name is Xing Yu Yi (伊星宇), and I'm currently a student at the University of Cambridge studying maths at King's College, mostly interested in various areas of applied mathematics and theoretical physics, although I do still like to dabble around in areas of pure maths (when I can still understand what's going on)!

Outside of maths, I enjoy immersing myself in the world of music 🎶, and taking photos of the world around me with my phone... 📸

Feel free to explore, and have a look around my website, with some links below to get started!

* **[Projects](/pages/projects/)**
* **[Notes](/pages/notes/)**
* **[Resumé](/pages/resume/)**


<div class="gallery" aria-roledescription="carousel" aria-label="Photo gallery">
  <div class="gallery__track">
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/tube.jpg" alt="London Underground train">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/turnham.jpg" alt="Sunny park view">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/holly.jpg" alt="Sunlight through holly">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/clare_bridge.jpg" alt="Clare Bridge view from King's">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/cmscat.jpg" alt="Cat in CMS at night">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/catam.jpg" alt="CATAM (the cat)">
    </figure>
  </div>

  <div class="gallery__controls">
    <button class="gallery__prev" type="button" aria-label="Previous photo">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    <button class="gallery__next" type="button" aria-label="Next photo">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  </div>
</div>

<style>
  .gallery {
    --slide: 22vw; /* width of each photo */
    margin: 3rem 0 1rem 0;
    user-select: none;
  }

  .gallery__track {
    display: flex;
    overflow-x: auto;
    scrollbar-width: none;
    padding-inline: calc((100% - var(--slide)) / 2); /* centres the middle photo */
    cursor: grab;
    -webkit-mask-image: linear-gradient(to right, transparent, #000 15%, #000 85%, transparent);
    mask-image: linear-gradient(to right, transparent, #000 15%, #000 85%, transparent);
  }

  .gallery__track::-webkit-scrollbar { display: none; }
  .gallery__track:active { cursor: grabbing; }

  .gallery__slide {
    flex: 0 0 var(--slide);
    box-sizing: border-box;
    padding: 0 0.5vw;
    margin: 0;
  }

  .gallery__slide img {
    display: block;
    width: 100%;
    height: auto;
    pointer-events: none;
  }

  .gallery__controls {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-top: 1rem;
  }

  .gallery__controls button {
    width: 2.5rem;
    height: 2.5rem;
    padding: 0;
    display: grid;
    place-items: center;
    border: 0;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    color: white;
    cursor: pointer;
  }

  .gallery__controls svg {
    width: 1.25rem;
    height: 1.25rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  @media (max-width: 800px) {
    .gallery { --slide: 46vw; }
  }
</style>

<script>
  (() => {
    // ---- SETTINGS: adjust these ----
    const SIDEBAR_VW = 23; // sidebar width as a % of the window (ignored on phones)
    const DRIFT = 30;      // px per second while idle; 0 turns drifting off, negative drifts right
    const IDLE = 1000;     // ms without interaction before drifting resumes
    const SNAP = 550;      // ms for each move to a photo; higher is a softer glide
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
    let w = 0;             // width of one photo
    let pos = 0;           // current scroll position
    let tween = null;      // { from, to, start } while gliding to a photo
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
</script>