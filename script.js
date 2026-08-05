(() => {
  'use strict';

  const nav = document.querySelector('#nav');
  const abrir = document.querySelector('#abrir');
  const cerrar = document.querySelector('#cerrar');
  const enlaces = nav.querySelectorAll('a');

  // Menú móvil
  const toggleMenu = (abrir) => {
    nav.classList.toggle('visible', abrir);
    document.body.style.overflow = abrir ? 'hidden' : '';
    abrir?.focus();
  };

  abrir.addEventListener('click', () => toggleMenu(true));
  cerrar.addEventListener('click', () => toggleMenu(false));
  enlaces.forEach((enlace) => enlace.addEventListener('click', () => toggleMenu(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('visible')) {
      toggleMenu(false);
    }
  });

  // Smooth scroll para anclas
  document.querySelectorAll('a[href^="#"]').forEach((ancla) => {
    ancla.addEventListener('click', (e) => {
      e.preventDefault();
      const objetivo = document.querySelector(ancla.getAttribute('href'));
      if (objetivo) {
        objetivo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Slider de productos
  const sliderInner = document.querySelector('.slider--inner');
  const imagenes = sliderInner.querySelectorAll('img');
  const dotsContainer = document.querySelector('.slider-dots');
  const prevBtn = document.querySelector('.slider-btn--prev');
  const nextBtn = document.querySelector('.slider-btn--next');
  let index = 0;
  let autoPlayInterval;

  // Crear dots
  imagenes.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('slider-dot');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Imagen ${i + 1}`);
    dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.slider-dot');

  const updateSlider = () => {
    sliderInner.style.transform = `translateX(${index * -100}%)`;
    dots.forEach((dot, i) => dot.setAttribute('aria-selected', i === index ? 'true' : 'false'));
  };

  const goToSlide = (i) => {
    index = i;
    updateSlider();
    resetAutoPlay();
  };

  const nextSlide = () => {
    index = (index + 1) % imagenes.length;
    updateSlider();
  };

  const prevSlide = () => {
    index = (index - 1 + imagenes.length) % imagenes.length;
    updateSlider();
  };

  const startAutoPlay = () => {
    autoPlayInterval = setInterval(nextSlide, 3000);
  };

  const resetAutoPlay = () => {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  };

  nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
  prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });

  // Pausar autoplay al hover
  sliderInner.closest('.slider').addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
  sliderInner.closest('.slider').addEventListener('mouseleave', startAutoPlay);

  // Touch/swipe para slider
  let touchStartX = 0;
  let touchEndX = 0;

  sliderInner.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  sliderInner.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
      resetAutoPlay();
    }
  }, { passive: true });

  startAutoPlay();

  // Header con sombra al scroll
  const header = document.getElementById('Header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    header.classList.toggle('header-scrolled', currentScroll > 50);
    lastScroll = currentScroll;
  }, { passive: true });

  // Animación de entrada al scroll (Intersection Observer)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('section').forEach((section) => {
    section.classList.add('animate-ready');
    observer.observe(section);
  });
})();
