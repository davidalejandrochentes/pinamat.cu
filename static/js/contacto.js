/**
 * Manejo del formulario de contacto
 * Muestra feedback al enviar (placeholder hasta conectar backend)
 */
(function () {
  'use strict';

  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.classList.remove('hidden');
      form.reset();
    });
  }
})();
