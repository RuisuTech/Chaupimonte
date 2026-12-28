(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ============ Header + volver arriba ============ */

  const header = document.getElementById('Header');
  const backToTop = document.querySelector('.fixed-arrow');

  const onScroll = () => {
    const currentScroll = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('header-scrolled', currentScroll > 50);
    }

    if (backToTop) {
      backToTop.classList.toggle('is-visible', currentScroll > 500);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ============ Menú móvil ============ */

  const nav = document.querySelector('#nav');
  const openBtn = document.querySelector('#abrir');
  const closeBtn = document.querySelector('#cerrar');
  const navLinks = nav ? Array.from(nav.querySelectorAll('a')) : [];
  const main = document.querySelector('main');
  const footer = document.querySelector('footer');
  let menuOpen = false;

  const getFocusableInNav = () =>
    Array.from(nav.querySelectorAll('a[href], button:not([disabled])')).filter(
      (el) => getComputedStyle(el).visibility !== 'hidden'
    );

  const setMenu = (open) => {
    if (!nav || !openBtn || menuOpen === open) return;
    menuOpen = open;
    nav.classList.toggle('visible', open);
    document.body.classList.toggle('menu-open', open);
    openBtn.setAttribute('aria-expanded', String(open));

    if (main && 'inert' in main) main.inert = open;
    if (footer && 'inert' in footer) footer.inert = open;

    if (open) {
      closeBtn?.focus();
    } else {
      openBtn.focus();
    }
  };

  if (nav && openBtn) {
    openBtn.addEventListener('click', () => setMenu(true));
    closeBtn?.addEventListener('click', () => setMenu(false));

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (menuOpen) setMenu(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenu(false);
        return;
      }

      if (event.key === 'Tab' && menuOpen) {
        const focusables = getFocusableInNav();
        if (!focusables.length) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        } else if (!nav.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 981px)');
    const handleDesktopChange = (event) => {
      if (event.matches && menuOpen) setMenu(false);
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ============ Scroll suave + foco en destino ============ */

  const scrollToTarget = (target) => {
    const behavior = prefersReducedMotion.matches ? 'auto' : 'smooth';
    target.scrollIntoView({ behavior, block: 'start' });

    if (target.matches('main, section')) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      let target = null;
      try {
        target = document.querySelector(hash);
      } catch (error) {
        return;
      }
      if (!target) return;

      event.preventDefault();
      scrollToTarget(target);

      if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState(null, '', hash);
      }
    });
  });

  /* ============ Carrusel de productos ============ */

  const sliderComponent = document.querySelector('.slider-component');
  const sliderInner = document.querySelector('.slider--inner');
  const images = sliderInner ? Array.from(sliderInner.querySelectorAll('img')) : [];
  const dotsContainer = document.querySelector('.slider-dots');
  const prevBtn = document.querySelector('.slider-btn--prev');
  const nextBtn = document.querySelector('.slider-btn--next');
  const toggleBtn = document.querySelector('.slider-btn--toggle');

  if (
    sliderComponent &&
    sliderInner &&
    images.length &&
    dotsContainer &&
    prevBtn &&
    nextBtn &&
    toggleBtn
  ) {
    const dots = [];
    let index = 0;
    let autoplayId = null;
    let isPlaying = !prefersReducedMotion.matches;
    let isInView = true;
    const AUTOPLAY_DELAY = 5000;

    images.forEach((img, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot';
      dot.setAttribute('aria-label', `Ver imagen ${i + 1} de ${images.length}: ${img.alt}`);
      dot.setAttribute('aria-current', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
      dots.push(dot);
    });

    function updateSlider() {
      sliderInner.style.transform = `translateX(${-index * 100}%)`;
      dots.forEach((dot, i) => {
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    }

    function nextSlide() {
      index = (index + 1) % images.length;
      updateSlider();
    }

    function prevSlide() {
      index = (index - 1 + images.length) % images.length;
      updateSlider();
    }

    function stopAutoplay() {
      if (autoplayId !== null) {
        clearInterval(autoplayId);
        autoplayId = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (!isPlaying || document.hidden || !isInView) return;
      autoplayId = setInterval(nextSlide, AUTOPLAY_DELAY);
    }

    function goToSlide(i) {
      index = ((i % images.length) + images.length) % images.length;
      updateSlider();
      startAutoplay();
    }

    function updateToggleUI() {
      toggleBtn.dataset.playing = String(isPlaying);
      toggleBtn.setAttribute(
        'aria-label',
        isPlaying ? 'Pausar reproducción automática' : 'Reanudar reproducción automática'
      );
    }

    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoplay();
    });

    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoplay();
    });

    toggleBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      updateToggleUI();
      if (isPlaying) startAutoplay();
      else stopAutoplay();
    });

    sliderComponent.addEventListener('mouseenter', stopAutoplay);
    sliderComponent.addEventListener('mouseleave', startAutoplay);
    sliderComponent.addEventListener('focusin', stopAutoplay);

    sliderComponent.addEventListener('focusout', (event) => {
      if (!sliderComponent.contains(event.relatedTarget)) startAutoplay();
    });

    sliderComponent.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevSlide();
        startAutoplay();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextSlide();
        startAutoplay();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });

    const handleReducedMotionChange = (event) => {
      isPlaying = !event.matches;
      updateToggleUI();
      startAutoplay();
    };

    if (typeof prefersReducedMotion.addEventListener === 'function') {
      prefersReducedMotion.addEventListener('change', handleReducedMotionChange);
    } else if (typeof prefersReducedMotion.addListener === 'function') {
      prefersReducedMotion.addListener(handleReducedMotionChange);
    }

    if ('IntersectionObserver' in window) {
      const carouselObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInView = entry.isIntersecting;
            startAutoplay();
          });
        },
        { threshold: 0.2 }
      );
      carouselObserver.observe(sliderComponent);
    }

    let touchStartX = 0;
    sliderInner.addEventListener(
      'touchstart',
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );

    sliderInner.addEventListener(
      'touchend',
      (event) => {
        const diff = touchStartX - event.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) nextSlide();
          else prevSlide();
          startAutoplay();
        }
      },
      { passive: true }
    );

    updateSlider();
    updateToggleUI();
    startAutoplay();
  }

  /* ============ Lightbox de galería ============ */

  const lightbox = document.getElementById('lightbox');
  const galleryButtons = Array.from(document.querySelectorAll('.gallery-btn'));

  if (lightbox && galleryButtons.length) {
    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbPrev = lightbox.querySelector('.lightbox-prev');
    const lbNext = lightbox.querySelector('.lightbox-next');
    let current = 0;
    let trigger = null;

    const renderLightbox = (i) => {
      current = ((i % galleryButtons.length) + galleryButtons.length) % galleryButtons.length;
      const img = galleryButtons[current].querySelector('img');
      if (!img || !lbImg) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      if (lbCaption) lbCaption.textContent = img.alt;
      if (lbCounter) lbCounter.textContent = `${current + 1} / ${galleryButtons.length}`;
    };

    const openLightbox = (i, button) => {
      trigger = button;
      renderLightbox(i);
      document.body.classList.add('lightbox-open');
      if (typeof lightbox.showModal === 'function') {
        lightbox.showModal();
      } else {
        lightbox.setAttribute('open', '');
      }
    };

    const closeLightbox = () => {
      if (typeof lightbox.close === 'function') {
        lightbox.close();
      } else {
        lightbox.removeAttribute('open');
        document.body.classList.remove('lightbox-open');
        trigger?.focus();
      }
    };

    galleryButtons.forEach((button, i) => {
      button.addEventListener('click', () => openLightbox(i, button));
    });

    lbClose?.addEventListener('click', closeLightbox);
    lbPrev?.addEventListener('click', () => renderLightbox(current - 1));
    lbNext?.addEventListener('click', () => renderLightbox(current + 1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderLightbox(current - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderLightbox(current + 1);
      }
    });

    lightbox.addEventListener('close', () => {
      document.body.classList.remove('lightbox-open');
      trigger?.focus();
    });
  }

  /* ============ Scrollspy de navegación ============ */

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navAnchors = Array.from(document.querySelectorAll('.nav-list a[href^="#"]'));

  if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    const setActive = (id) => {
      navAnchors.forEach((anchor) => {
        if (anchor.getAttribute('href') === `#${id}`) {
          anchor.setAttribute('aria-current', 'true');
        } else {
          anchor.removeAttribute('aria-current');
        }
      });
    };

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ============ Animación de entrada ============ */

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('main section').forEach((section) => {
      section.classList.add('animate-ready');
      revealObserver.observe(section);
    });
  }
})();
