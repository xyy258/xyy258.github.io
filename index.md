---
layout: page
title: Home
---

Hello, and welcome aboard to my world!

I'm Xing, and this website will hopefully be a nice blend of things I've done during my finite lifetime!

Have a wander through some of my webpages, and hope you enjoy; suggestions are also welcome too!

* **[Projects](/pages/projects/)**
* **[Notes](/pages/notes/)**
* **[Resumé](/pages/resume/)**


<div class="gallery" aria-roledescription="carousel" aria-label="Photo gallery">
  <div class="gallery__track">
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/kings.jpg" alt="King's College">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/chapel_roof.jpg" alt="King's College Chapel roof">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/cmsrooftop.jpg" alt="CMS rooftop">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/bench.jpg" alt="Bench in field">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/punts.jpg" alt="Punts by Trinity Hall">
    </figure>
    <figure class="gallery__slide">
      <img src="/assets/img/gallery/amsterdam.jpg" alt="Amsterdam Centraal station across water">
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