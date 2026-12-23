/**
 * Filtro de artículos del blog por tema
 * Permite filtrar las tarjetas de artículos por categoría
 */
(function () {
  'use strict';

  const buttons = Array.from(document.querySelectorAll('.blog-filter'));
  const cards = Array.from(document.querySelectorAll('.blog-card'));

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const topic = btn.dataset.topic;

      buttons.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.className = active
          ? 'blog-filter px-4 py-2 rounded-full text-[13px] font-semibold bg-terracotta text-paper transition-colors'
          : 'blog-filter px-4 py-2 rounded-full text-[13px] font-semibold bg-pine-rich text-paper/85 hover:text-paper border border-paper/15 transition-colors';
      });

      cards.forEach((card) => {
        card.hidden = topic !== 'all' && card.dataset.topic !== topic;
      });
    });
  });
})();