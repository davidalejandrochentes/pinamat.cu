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

        <!-- Créditos de imágenes (Wikimedia Commons) -->
        <div class="max-w-7xl mx-auto px-8 mt-10 pt-8 border-t border-paper/15">
          <h4 class="font-display text-[13px] font-bold text-paper/90 mb-4">Créditos de imágenes</h4>
          <p class="text-[11px] text-paper/60 leading-relaxed max-w-4xl">
            Imágenes obtenidas de <a href="https://commons.wikimedia.org" class="text-terracotta hover:text-pine-bright transition-colors">Wikimedia Commons</a>, usadas conforme a sus licencias libres:
          </p>
          <ul class="flex flex-wrap gap-6 mt-3 text-[10px] text-paper/50 leading-relaxed">
            <li>Cantera de áridos — <a href="https://commons.wikimedia.org/wiki/File:Cantera_de_aridos_bariay_holguin_cuba.jpg" class="hover:text-terracotta transition-colors">Irám René GD</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" class="hover:text-terracotta transition-colors">CC BY-SA 4.0</a></li>
            <li>Áridos clasificados — <a href="https://commons.wikimedia.org/wiki/File:Gravel_03375C.JPG" class="hover:text-terracotta transition-colors">Emadrazo</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" class="hover:text-terracotta transition-colors">CC BY-SA 4.0</a></li>
            <li>Mampostería de ladrillo — <a href="https://commons.wikimedia.org/wiki/File:Mamposter%C3%ADa_de_ladrillo,_Estaci%C3%B3n_de_Santa_Justa,_Sevilla,_Espa%C3%B1a,_2015.JPG" class="hover:text-terracotta transition-colors">Benjamín Núñez González</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" class="hover:text-terracotta transition-colors">CC BY-SA 4.0</a></li>
            <li>Baldosas hidráulicas — <a href="https://commons.wikimedia.org/wiki/File:Baldosas_hidr%C3%A1ulicas_en_ba%C3%B1os_01.jpg" class="hover:text-terracotta transition-colors">NaturalFloor</a> · <a href="https://creativecommons.org/licenses/by/4.0/" class="hover:text-terracotta transition-colors">CC BY 4.0</a></li>
            <li>Terrazo — <a href="https://commons.wikimedia.org/wiki/File:Terrazzo-normal.jpg" class="hover:text-terracotta transition-colors">Roll-Stone</a> · Dominio público</li>
            <li>Puertas y ventanas — <a href="https://commons.wikimedia.org/wiki/File:Casa_puerta_y_ventana_08.jpg" class="hover:text-terracotta transition-colors">Schumi4ever</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" class="hover:text-terracotta transition-colors">CC BY-SA 4.0</a></li>
            <li>Maquinaria pesada — <a href="https://commons.wikimedia.org/wiki/File:Excavadora.jpg" class="hover:text-terracotta transition-colors">Rjcastillo</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" class="hover:text-terracotta transition-colors">CC BY-SA 3.0</a></li>
            <li>Planta industrial de cemento — <a href="https://commons.wikimedia.org/wiki/File:F%C3%A1brica_de_cemento_Viacha_SOBOCE.jpg" class="hover:text-terracotta transition-colors">Caleidoscopic</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" class="hover:text-terracotta transition-colors">CC BY-SA 4.0</a></li>
            <li>Sacos de cemento/mortero — <a href="https://commons.wikimedia.org/wiki/File:Cement_bags.jpg" class="hover:text-terracotta transition-colors">StaraBlazkova</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" class="hover:text-terracotta transition-colors">CC BY-SA 3.0</a></li>
            <li>Camión de carga — <a href="https://commons.wikimedia.org/wiki/File:Volvo_truck,_construction_material_transport.jpg" class="hover:text-terracotta transition-colors">High Contrast</a> · <a href="https://creativecommons.org/licenses/by/3.0/de/" class="hover:text-terracotta transition-colors">CC BY 3.0 DE</a></li>
          </ul>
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