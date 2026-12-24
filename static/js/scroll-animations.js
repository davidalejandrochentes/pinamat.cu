/**
 * Animaciones por scroll para PINARMAT
 * Aplica fade-up cuando los elementos entran al viewport,
 * y fade-in suave a las imágenes con lazy loading.
 * Respeta prefers-reduced-motion.
 */
(function () {
  'use strict';

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Elementos que entran al viewport con fade-up escalonado
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.scrollDelay || '0s';
        el.style.animationDelay = delay;
        el.classList.add('scroll-visible');
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  function initScrollAnimations() {
    if (REDUCED_MOTION.matches) {
      // Sin animaciones de entrada si el usuario prefiere menos movimiento
      document.querySelectorAll('[data-scroll]').forEach((el) => {
        el.classList.add('scroll-visible');
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    document.querySelectorAll('[data-scroll]').forEach((el) => {
      observer.observe(el);
    });
  }

  // Imágenes: fade-in suave al cargar, con lazy loading nativo
  function initImageFadeIn() {
    const images = document.querySelectorAll('img[data-fade-in]');

    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.classList.add('fade-in-visible');
          imgObserver.unobserve(img);
        }
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.1 });

    images.forEach((img) => {
      if (REDUCED_MOTION.matches) {
        img.classList.add('fade-in-visible');
      } else {
        imgObserver.observe(img);
      }
    });
  }

  // Ejecutar cuando el DOM esté listo
  function ready(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  ready(() => {
    initScrollAnimations();
    initImageFadeIn();
  });
})();
