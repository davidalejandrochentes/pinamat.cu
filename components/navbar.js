/**
 * Navbar compartido para PINARMAT
 * Se inyecta en el elemento con id="navbar-container"
 * La página activa se detecta automáticamente por el nombre del archivo
 */
(function () {
  'use strict';

  // Prefijo para páginas en subcarpetas (ej. articles/)
  const BASE = window.location.pathname.includes('/articles/') ? '../' : '';

  const pages = [
    { href: 'index.html', label: 'Inicio', key: 'inicio' },
    { href: 'catalogo.html', label: 'Productos', key: 'productos' },
    { href: 'servicios.html', label: 'Servicios', key: 'servicios' },
    { href: 'industria.html', label: 'Industria', key: 'industria' },
    { href: 'blog.html', label: 'Blog', key: 'blog' },
    { href: 'contacto.html', label: 'Contacto', key: 'contacto' },
  ];

  function getCurrentPageKey() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    const page = pages.find(p => p.href === filename);
    if (page) return page.key;
    return filename.startsWith('articulo') ? 'blog' : 'inicio';
  }

  function renderNavbar() {
    const container = document.getElementById('navbar-container');
    if (!container) return;

    const currentKey = getCurrentPageKey();

    const navLinks = pages.map(page => {
      const isActive = page.key === currentKey;
      const activeClass = isActive
        ? 'text-pine-rich border-b-2 border-terracotta pb-1'
        : 'text-ink-muted hover:text-ink transition-colors';
      const ariaCurrent = isActive ? ' aria-current="page"' : '';

      return `<a href="${BASE}${page.href}" class="${activeClass}"${ariaCurrent}>${page.label}</a>`;
    }).join('');

    const html = `
      <!-- Top Institutional Strip -->
      <div class="bg-pine-deep text-paper py-2 px-8 border-b border-pine-rich">
        <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[13px]">
          <div class="flex items-center gap-6">
            <span class="font-mono tabular-nums opacity-90">RNSW: N-000142 · Tomo I · Folio 045</span>
            <span class="hidden md:inline-flex items-center gap-1.5 opacity-85">
              <span class="material-symbols-outlined text-[16px] text-terracotta" aria-hidden="true">location_on</span>
              Pinar del Río, Cuba
            </span>
          </div>
          <div class="flex items-center gap-6">
            <a href="tel:+5348752410" class="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-terracotta transition-colors">
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">call</span>
              +53 48 752410
            </a>
            <a href="mailto:atencion@pinarmat.cu" class="hidden sm:inline-flex items-center gap-1.5 hover:text-terracotta transition-colors">
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">mail</span>
              atencion@pinarmat.cu
            </a>
          </div>
        </div>
      </div>

      <!-- Modern Sticky Header -->
      <header class="sticky top-0 z-30 bg-paper/95 backdrop-blur-md border-b border-hairline">
        <div class="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between gap-8">
          <a href="${BASE}index.html" class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-md bg-pine-rich flex items-center justify-center text-paper shadow-sm">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 20H21V17H3V20ZM5 15H11V9H5V15ZM13 15H19V5H13V15Z" fill="currentColor"></path>
              </svg>
            </div>
            <div class="flex flex-col">
              <span class="font-display text-[22px] font-bold tracking-tight text-ink leading-none">PINARMAT</span>
              <span class="text-[12px] font-medium text-ink-muted mt-0.5">Materiales de Construcción</span>
            </div>
          </a>

          <nav aria-label="Navegación principal" class="hidden lg:flex items-center gap-8 text-[15px] font-semibold">
            ${navLinks}
          </nav>

          <div class="flex items-center gap-3">
            <a href="${BASE}contacto.html#contacto" class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-terracotta text-paper text-[14px] font-semibold hover:bg-terracotta-hover transition-colors shadow-sm">
              <span>Contactar ventas</span>
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </div>
      </header>
    `;

    container.innerHTML = html;
  }

  // Ejecutar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNavbar);
  } else {
    renderNavbar();
  }
})();