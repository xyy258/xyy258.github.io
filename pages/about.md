---
layout: about
title: About
---

My name is Xing Yu Yi (伊星宇), and I'm currently a student at the University of Cambridge studying maths at King's College, mostly interested in various areas of applied mathematics and theoretical physics, although I do still like to dabble around in areas of pure maths (when I can still understand what's going on)!

Outside of maths, I enjoy immersing myself in the world of music 🎶, and taking photos of the world around me with my phone... 📸

Feel free to explore, and have a look around my website, with some links below to get started!

* **[Projects](/pages/projects/)**
* **[Notes](/pages/notes/)**

<div class="about-carousel" aria-roledescription="carousel" aria-label="Photo gallery">
  <div class="about-carousel__slides">
    <figure class="about-carousel__slide">
      <img src="/assets/img/gallery/chapel_roof.jpg" alt="King's College Chapel roof">
    </figure>
    <figure class="about-carousel__slide">
      <img src="/assets/img/gallery/tube.jpg" alt="London Underground train">
    </figure>
    <figure class="about-carousel__slide">
      <img src="/assets/img/gallery/bench.jpg" alt="Bench in field">
    </figure>
    <figure class="about-carousel__slide">
      <img src="/assets/img/gallery/turnham.jpg" alt="Sunny park view">
    </figure>

    <!-- To add a photo, copy one of the blocks above and change the src and alt -->

  </div>

  <button class="about-carousel__previous" type="button" aria-label="Previous photo">‹</button>
  <button class="about-carousel__next" type="button" aria-label="Next photo">›</button>
</div>

<style>
  .about-carousel {
    position: relative;
    width: 60%;
    margin: 1rem auto;
    overflow: hidden;
  }

  .about-carousel__slides {
    display: flex;
  }

  .about-carousel__slide {
    flex: 0 0 100%;
    margin: 0;
  }

  .about-carousel__slide img {
    display: block;
    width: 100%;
  }

  .about-carousel__previous,
  .about-carousel__next {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 2.5rem;
    height: 2.5rem;
    border: 0;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    color: white;
    font-size: 2rem;
    line-height: 1;
    cursor: pointer;
  }

  .about-carousel__previous {
    left: 0.75rem;
  }

  .about-carousel__next {
    right: 0.75rem;
  }

  @media (max-width: 800px) {
    .about-carousel {
      width: 100%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .about-carousel__slides {
      scroll-behavior: auto;
    }
  }
</style>

<script>
  (() => {
    const carousel = document.querySelector(".about-carousel");
    if (!carousel) return;

    const slides = carousel.querySelector(".about-carousel__slides");
    const slideCount = slides.children.length;
    let index = 0;
    let timer;

    function showSlide(nextIndex) {
      index = (nextIndex + slideCount) % slideCount;
      slides.style.transform = `translateX(-${index * 100}%)`;
    }

    function startRotation() {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        timer = window.setInterval(() => showSlide(index + 1), 4000);
      }
    }

    carousel.querySelector(".about-carousel__previous").addEventListener("click", () => {
      showSlide(index - 1);
      window.clearInterval(timer);
      startRotation();
    });

    carousel.querySelector(".about-carousel__next").addEventListener("click", () => {
      showSlide(index + 1);
      window.clearInterval(timer);
      startRotation();
    });

    slides.style.display = "flex";
    slides.style.transition = "transform 0.6s ease";
    startRotation();
  })();
</script>