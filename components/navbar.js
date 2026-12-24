/**
 * Navbar compartido para PINARMAT
 * Se inyecta en el elemento con id="navbar-container"
 * La página activa se detecta automáticamente por el nombre del archivo
 * Incluye menú desplegable para móvil y tableta (por debajo de 1024 px)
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

  function navLinkHtml(page, isActive) {
    const activeClass = isActive
      ? 'text-pine-rich border-b-2 border-terracotta pb-1'
      : 'text-ink-muted hover:text-ink transition-colors';
    const ariaCurrent = isActive ? ' aria-current="page"' : '';
    return `<a href="${BASE}${page.href}" class="${activeClass}"${ariaCurrent}>${page.label}</a>`;
  }

  function mobileLinkHtml(page, isActive) {
    const activeClass = isActive
      ? 'text-pine-rich bg-ochre-soft'
      : 'text-ink hover:text-pine-bright hover:bg-paper/50 transition-colors';
    const ariaCurrent = isActive ? ' aria-current="page"' : '';
    return `<a href="${BASE}${page.href}" class="block px-6 py-3.5 text-[14px] font-semibold ${activeClass}"${ariaCurrent}>${page.label}</a>`;
  }

  function renderNavbar() {
    const container = document.getElementById('navbar-container');
    if (!container) return;

    const currentKey = getCurrentPageKey();

    const navLinks = pages.map(page => navLinkHtml(page, page.key === currentKey)).join('');
    const mobileLinks = pages.map(page => mobileLinkHtml(page, page.key === currentKey)).join('');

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
            <a href="tel:+534****2410" class="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-terracotta transition-colors">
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
          <!-- Menú móvil: solo visible en tableta y menor -->
          <button
            id="mobile-menu-button"
            class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md text-ink hover:bg-stone-soft transition-colors"
            aria-controls="mobile-menu"
            aria-expanded="false"
            aria-label="Abrir menú de navegación"
          >
            <span id="mobile-menu-icon" class="material-symbols-outlined text-[24px]" aria-hidden="true">menu</span>
          </button>
          <!-- Contactar ventas solo fuera del menú en escritorio; en móvil/tableta vive dentro del panel -->
          <a href="${BASE}contacto.html#contacto" class="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-terracotta text-paper text-[14px] font-semibold hover:bg-terracotta-hover transition-colors shadow-sm">
            <span>Contactar ventas</span>
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </a>
          </div>
        </div>
      </header>

      <!-- Panel desplegable del menú móvil -->
      <div
        id="mobile-menu"
        class="mobile-panel fixed inset-x-0 top-20 bg-paper border-b border-hairline shadow-2xl z-[50] lg:hidden"
      >
        <div class="px-6 pb-6">
          <button
            id="mobile-menu-close"
            class="absolute right-6 top-6 w-8 h-8 rounded-md text-ink hover:bg-stone-soft transition-colors"
            aria-label="Cerrar menú"
          >
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">close</span>
          </button>
          <nav class="flex flex-col gap-1 pt-1" aria-label="Menú móvil">
            ${mobileLinks}
          </nav>
          <div class="mt-6 pt-6 border-t border-hairline">
            <a
              href="${BASE}contacto.html#contacto"
              class="block px-6 py-3.5 inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta text-paper text-[14px] font-semibold hover:bg-terracotta-hover transition-colors shadow-sm"
            >
              <span>Contactar ventas</span>
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    `;

    container.innerHTML = html;
    setupMobileMenu();
  }

  function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-button');
    const panel = document.getElementById('mobile-menu');
    if (!btn || !panel) return;

    function isOpen() {
      return btn.getAttribute('aria-expanded') === 'true';
    }

    function open() {
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (icon) icon.textContent = 'close';
    }

    function close() {
      btn.setAttribute('aria-expanded', 'false');
      panel.classList.remove('open');
      document.body.style.overflow = '';
      if (icon) icon.textContent = 'menu';
    }

    const icon = btn.querySelector('#mobile-menu-icon');

    btn.addEventListener('click', () => (isOpen() ? close() : open()));

    // Cerrar con el botón X dentro del panel
    const closeBtn = document.getElementById('mobile-menu-close');
    if (closeBtn) closeBtn.addEventListener('click', close);

    // Cerrar al hacer clic en cualquier enlace del panel
    panel.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', close);
    });

    // Cerrar con tecla Escape
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen()) close();
    });
  }

  // Ejecutar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNavbar);
  } else {
    renderNavbar();
  }
})();