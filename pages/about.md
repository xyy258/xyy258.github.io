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

<script src="{{ '/assets/js/gallery.js' | relative_url }}" defer></script>