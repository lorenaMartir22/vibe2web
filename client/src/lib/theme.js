import { contrast, ensureContrast, bestOn, rating } from './color.js';
import { findFont } from '../../../shared/fonts.js';

export const ROLE_LABELS = {
  background: 'Fondo',
  surface: 'Superficie',
  text: 'Texto',
  muted: 'Texto secundario',
  primary: 'Principal',
  secondary: 'Secundario',
  accent: 'Acento'
};

/**
 * Garantiza que el tema sea legible aunque la IA (o el modo demo) se equivoque:
 * ajusta los textos que no llegan al contraste mínimo y calcula el color sobre botones.
 * Los colores bloqueados no se tocan.
 */
export function makeAccessible(theme, lockedRoles = []) {
  const c = { ...theme.colors };
  const keep = (role) => lockedRoles.includes(role);

  if (!keep('text')) {
    const worst = contrast(c.text, c.background) < contrast(c.text, c.surface) ? c.background : c.surface;
    c.text = ensureContrast(c.text, worst, 7);
  }
  if (!keep('muted')) c.muted = ensureContrast(c.muted, c.background, 4.5);

  return withDerived({ ...theme, colors: c });
}

/** Recalcula los colores que dependen de otros (texto encima de botones). */
export function withDerived(theme) {
  return { ...theme, onPrimary: bestOn(theme.colors.primary), onAccent: bestOn(theme.colors.accent) };
}

export function contrastReport(theme) {
  const c = theme.colors;
  const pairs = [
    ['Texto sobre fondo', c.text, c.background],
    ['Texto sobre superficie', c.text, c.surface],
    ['Texto secundario sobre fondo', c.muted, c.background],
    ['Botón principal', theme.onPrimary, c.primary],
    ['Principal sobre fondo', c.primary, c.background],
    ['Acento sobre fondo', c.accent, c.background]
  ];
  return pairs.map(([label, fg, bg]) => {
    const ratio = contrast(fg, bg);
    return { label, fg, bg, ratio, rating: rating(ratio) };
  });
}

export function fontStack(family) {
  const f = findFont(family);
  return `'${family}', ${f ? f.fallback : 'sans-serif'}`;
}

export function googleFontsUrl(families) {
  const params = [...new Set(families)]
    .map((family) => {
      const f = findFont(family);
      const weights = f ? f.weights : '400;700';
      return `family=${family.replace(/ /g, '+')}:wght@${weights}`;
    })
    .join('&');
  return `https://fonts.googleapis.com/css2?${params}&display=swap`;
}

/** Variables CSS que usan la vista previa y las exportaciones. */
export function cssVars(theme) {
  const c = theme.colors;
  return {
    '--color-background': c.background,
    '--color-surface': c.surface,
    '--color-text': c.text,
    '--color-muted': c.muted,
    '--color-primary': c.primary,
    '--color-on-primary': theme.onPrimary,
    '--color-secondary': c.secondary,
    '--color-accent': c.accent,
    '--color-on-accent': theme.onAccent,
    '--font-heading': fontStack(theme.fonts.heading),
    '--font-body': fontStack(theme.fonts.body),
    '--radius': `${theme.radius}px`,
    '--motion-duration': `${theme.motion.duration}ms`,
    '--motion-easing': theme.motion.easing
  };
}
