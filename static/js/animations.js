/** 
 * Animaciones por scroll para PINARMAT
 * - Intersection Observer activa .visible en elementos .scroll-reveal al entrar al viewport
 * - Fade-in de imágenes .scroll-reveal-img al cargar
 * - Respeta prefers-reduced-motion (gestionado desde CSS)
 */
(function () {
  'use strict';

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observar todos los elementos con clase scroll-reveal
  document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
  });

  // Fade-in de imágenes al cargar
  document.querySelectorAll('.scroll-reveal-img').forEach(img => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => {
        img.classList.add('loaded');
      });
    }
  });
})();
