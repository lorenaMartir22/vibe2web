import { localGenerate } from './localGenerator.js';

// En producción, VITE_API_URL apunta al servidor (por ejemplo https://vibe2web-api.onrender.com).
// Sin servidor, la app funciona en modo demo con el generador local.
const API_URL = import.meta.env.VITE_API_URL ?? '';
const DEMO_ONLY = import.meta.env.VITE_DEMO_ONLY === 'true';

export async function generateTheme(vibe, locks, variation) {
  if (DEMO_ONLY) return { theme: localGenerate(vibe, locks, variation), source: 'demo' };

  try {
    const res = await fetch(`${API_URL}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vibe, locks })
    });
    const data = await res.json().catch(() => ({}));

    if (res.ok) return data;
    // Límite de peticiones o error de validación: se muestra tal cual.
    if (res.status === 429 || res.status === 400) throw new Error(data.error);
    // IA caída o sin clave: seguimos con el generador local.
    return { theme: localGenerate(vibe, locks, variation), source: 'demo' };
  } catch (err) {
    if (err instanceof TypeError) {
      return { theme: localGenerate(vibe, locks, variation), source: 'demo' };
    }
    throw err;
  }
}
