/**
 * Filtro de chips para el catálogo de productos
 * Permite filtrar las secciones de productos por categoría
 */
(function () {
  'use strict';

  const chips = document.querySelectorAll('.filter-chip');
  const sections = document.querySelectorAll('.product-section');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const target = chip.getAttribute('data-filter');

      chips.forEach((c) => {
        const active = c === chip;
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
        c.classList.toggle('bg-terracotta', active);
        c.classList.toggle('bg-paper/10', !active);
        c.classList.toggle('border', !active);
        c.classList.toggle('border-paper/20', !active);
      });

      sections.forEach((sec) => {
        const match = target === 'all' || sec.getAttribute('data-category') === target;
        sec.classList.toggle('hidden', !match);
      });
    });
  });
})();