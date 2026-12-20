// Límite sencillo en memoria: protege la cuota gratuita de la API de IA.
export function rateLimit({ windowMs = 60_000, max = 15 } = {}) {
  const hits = new Map();

  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip;
    const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);

    if (recent.length >= max) {
      const retry = Math.ceil((windowMs - (now - recent[0])) / 1000);
      res.set('Retry-After', String(retry));
      return res.status(429).json({ error: `Demasiadas peticiones. Vuelve a probar en ${retry} s.` });
    }

    recent.push(now);
    hits.set(key, recent);
    next();
  };
}
