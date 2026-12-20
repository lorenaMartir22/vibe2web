import { cssVars, googleFontsUrl, fontStack, ROLE_LABELS } from './theme.js';

const slug = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'tema';

export function toCss(theme) {
  const vars = Object.entries(cssVars(theme))
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n');
  return `/* ${theme.name}, generado con Vibe2Web */
@import url('${googleFontsUrl([theme.fonts.heading, theme.fonts.body])}');

:root {
${vars}
}

body {
  background: var(--color-background);
  color: var(--color-text);
  font-family: var(--font-body);
}

h1, h2, h3 { font-family: var(--font-heading); }

.button {
  background: var(--color-primary);
  color: var(--color-on-primary);
  border-radius: var(--radius);
  transition: transform var(--motion-duration) var(--motion-easing);
}
`;
}

export function toTailwind4(theme) {
  const c = theme.colors;
  return `/* ${theme.name}: pega esto en tu CSS principal (Tailwind v4) */
@import url('${googleFontsUrl([theme.fonts.heading, theme.fonts.body])}');
@import "tailwindcss";

@theme {
  --color-background: ${c.background};
  --color-surface: ${c.surface};
  --color-text: ${c.text};
  --color-muted: ${c.muted};
  --color-primary: ${c.primary};
  --color-on-primary: ${theme.onPrimary};
  --color-secondary: ${c.secondary};
  --color-accent: ${c.accent};
  --font-heading: ${fontStack(theme.fonts.heading)};
  --font-body: ${fontStack(theme.fonts.body)};
  --radius-theme: ${theme.radius}px;
  --ease-theme: ${theme.motion.easing};
}
`;
}

export function toTailwind3(theme) {
  const c = theme.colors;
  const config = {
    theme: {
      extend: {
        colors: {
          background: c.background,
          surface: c.surface,
          text: c.text,
          muted: c.muted,
          primary: { DEFAULT: c.primary, foreground: theme.onPrimary },
          secondary: c.secondary,
          accent: c.accent
        },
        fontFamily: {
          heading: [theme.fonts.heading, 'sans-serif'],
          body: [theme.fonts.body, 'sans-serif']
        },
        borderRadius: { theme: `${theme.radius}px` },
        transitionDuration: { theme: `${theme.motion.duration}ms` },
        transitionTimingFunction: { theme: theme.motion.easing }
      }
    }
  };
  return `// ${theme.name}: tailwind.config.js (Tailwind v3)
/** @type {import('tailwindcss').Config} */
export default ${JSON.stringify(config, null, 2)};
`;
}

export function toJson(theme) {
  const { name, description, keywords, colors, fonts, radius, motion, onPrimary, onAccent } = theme;
  return JSON.stringify({ name, description, keywords, colors: { ...colors, onPrimary, onAccent }, fonts, radius, motion }, null, 2);
}

export const FORMATS = [
  { id: 'css', label: 'CSS', file: (t) => `${slug(t.name)}.css`, build: toCss },
  { id: 'tw4', label: 'Tailwind v4', file: (t) => `${slug(t.name)}.tailwind.css`, build: toTailwind4 },
  { id: 'tw3', label: 'Tailwind v3', file: () => 'tailwind.config.js', build: toTailwind3 },
  { id: 'json', label: 'JSON', file: (t) => `${slug(t.name)}.json`, build: toJson }
];

export function downloadText(filename, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}

/** Dibuja un moodboard 1600×1000 en un canvas y lo descarga como PNG. */
export async function downloadMoodboard(theme) {
  const W = 1600;
  const H = 1000;
  const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const ctx = canvas.getContext('2d');
  const c = theme.colors;
  const heading = fontStack(theme.fonts.heading);
  const body = fontStack(theme.fonts.body);

  // Espera a que las fuentes estén cargadas para que salgan en la imagen.
  await Promise.all([
    document.fonts.load(`700 64px '${theme.fonts.heading}'`),
    document.fonts.load(`400 24px '${theme.fonts.body}'`)
  ]).catch(() => {});

  ctx.fillStyle = c.background;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = c.text;
  ctx.font = `700 88px ${heading}`;
  ctx.fillText(theme.name, 80, 170);

  ctx.fillStyle = c.muted;
  ctx.font = `400 28px ${body}`;
  wrap(ctx, theme.description || '', 80, 230, 900, 40);

  // Tiras de color
  const roles = Object.keys(c);
  const stripW = (W - 160) / roles.length;
  roles.forEach((role, i) => {
    const x = 80 + i * stripW;
    ctx.fillStyle = c[role];
    ctx.fillRect(x, 360, stripW, 380);
    ctx.fillStyle = c.text;
    ctx.font = `600 22px ${body}`;
    ctx.fillText(ROLE_LABELS[role], x, 780);
    ctx.fillStyle = c.muted;
    ctx.font = `400 22px ${body}`;
    ctx.fillText(c[role], x, 812);
  });
  ctx.strokeStyle = c.text;
  ctx.globalAlpha = 0.15;
  ctx.strokeRect(80.5, 360.5, W - 161, 379);
  ctx.globalAlpha = 1;

  // Tipografías y botón de muestra
  ctx.fillStyle = c.text;
  ctx.font = `700 40px ${heading}`;
  ctx.fillText(`Aa ${theme.fonts.heading}`, 80, 920);
  ctx.font = `400 28px ${body}`;
  ctx.fillText(`Aa ${theme.fonts.body}`, 620, 912);

  const bw = 280;
  const bx = W - 80 - bw;
  roundRect(ctx, bx, 870, bw, 70, Math.min(theme.radius, 35));
  ctx.fillStyle = c.primary;
  ctx.fill();
  ctx.fillStyle = theme.onPrimary;
  ctx.font = `700 26px ${body}`;
  ctx.textAlign = 'center';
  ctx.fillText('Empezar ahora', bx + bw / 2, 914);
  ctx.textAlign = 'left';

  const a = Object.assign(document.createElement('a'), {
    href: canvas.toDataURL('image/png'),
    download: `${slug(theme.name)}-moodboard.png`
  });
  a.click();
}

function wrap(ctx, text, x, y, maxWidth, lineHeight) {
  let line = '';
  for (const word of text.split(' ')) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = word;
      y += lineHeight;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, y);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
