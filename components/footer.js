/**
 * Footer compartido para PINARMAT
 * Se inyecta en el elemento con id="footer-container"
 */
(function () {
  'use strict';

  // Prefijo para páginas en subcarpetas (ej. articles/)
  const BASE = window.location.pathname.includes('/articles/') ? '../' : '';

  function renderFooter() {
    const container = document.getElementById('footer-container');
    if (!container) return;

    const html = `
      <!-- Corporate Footer -->
      <footer class="bg-pine-deep text-paper py-16 border-t border-pine-rich">
        <div class="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div class="flex flex-col gap-3">
            <span class="font-display text-[22px] font-bold">PINARMAT</span>
            <p class="text-[13px] text-paper/75 leading-relaxed">
              Empresa de Materiales de Construcción de Pinar del Río. Producción y comercialización de materias primas, materiales y productos para la construcción.
            </p>
          </div>

          <div class="flex flex-col gap-3">
            <h3 class="font-display text-[16px] font-bold">Navegación</h3>
            <ul class="flex flex-col gap-2 text-[13px] text-paper/80">
              <li><a href="${BASE}index.html" class="hover:text-terracotta transition-colors">Inicio</a></li>
              <li><a href="${BASE}catalogo.html" class="hover:text-terracotta transition-colors">Catálogo de Productos</a></li>
              <li><a href="${BASE}servicios.html" class="hover:text-terracotta transition-colors">Servicios y Alquiler</a></li>
              <li><a href="${BASE}industria.html" class="hover:text-terracotta transition-colors">Nuestra Industria</a></li>
              <li><a href="${BASE}blog.html" class="hover:text-terracotta transition-colors">Blog</a></li>
              <li><a href="${BASE}contacto.html" class="hover:text-terracotta transition-colors">Acerca de y Contacto</a></li>
            </ul>
          </div>

          <div class="flex flex-col gap-3">
            <h3 class="font-display text-[16px] font-bold">Información de contacto</h3>
            <ul class="flex flex-col gap-2 text-[13px] text-paper/80">
              <li>Carretera a Viñales Km 4, Reparto Hermanos Cruz, Pinar del Río, Cuba</li>
              <li class="font-mono tabular-nums">+53 48 752410</li>
              <li>atencion@pinarmat.cu</li>
            </ul>
          </div>

          <div class="flex flex-col gap-3">
            <h3 class="font-display text-[16px] font-bold">Enlaces útiles</h3>
            <ul class="flex flex-col gap-2 text-[13px] text-paper/80">
              <li><a href="#" class="hover:text-terracotta transition-colors">Ministerio de la Construcción</a></li>
              <li><a href="#" class="hover:text-terracotta transition-colors">OSDE GEICON</a></li>
              <li><a href="#" class="hover:text-terracotta transition-colors">Portal del Ciudadano Pinar del Río</a></li>
            </ul>
          </div>
        </div>

        <div class="max-w-7xl mx-auto px-8 mt-12 pt-6 border-t border-paper/15 flex flex-wrap items-center justify-between gap-4 text-[12px] text-paper/65">
          <span>Copyright © 2026 — PINARMAT Pinar del Río</span>
          <span>Consulta informativa y contratación directa · Sin tienda virtual ni registro</span>
        </div>
      </footer>
    `;

    container.innerHTML = html;
  }

  // Ejecutar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderFooter);
  } else {
    renderFooter();
  }
})();