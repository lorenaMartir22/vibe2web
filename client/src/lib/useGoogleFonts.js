import { useEffect } from 'react';
import { googleFontsUrl } from './theme.js';

// Carga en la página las fuentes de Google que necesite el tema actual.
export function useGoogleFonts(families) {
  const key = families.filter(Boolean).join('|');

  useEffect(() => {
    if (!key) return;
    const href = googleFontsUrl(key.split('|'));
    if (document.querySelector(`link[data-vibe-fonts][href="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.dataset.vibeFonts = '';
    document.head.appendChild(link);
  }, [key]);
}
