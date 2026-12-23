/**
 * Configuración global de Tailwind CSS para PINARMAT
 * Debe cargarse DESPUÉS del script del CDN de Tailwind
 * y ANTES de que se procese el DOM.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'canvas': '#F6F7F4',
        'paper': '#FFFFFF',
        'stone-soft': '#ECEEE8',
        'pine-deep': '#0E2419',
        'pine-rich': '#15472E',
        'pine-bright': '#217A4B',
        'terracotta': '#B84B10',
        'terracotta-hover': '#9B3D0A',
        'ochre-soft': '#FDF0E6',
        'ink': '#121815',
        'ink-muted': '#4D5952',
        'hairline': '#D8DDD6',
      },
      fontFamily: {
        'display': ['"Outfit"', 'sans-serif'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
        'mono': ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        'sm': '8px',
        'md': '14px',
        'lg': '20px',
        'xl': '28px',
        'full': '9999px',
      }
    }
  }
};
