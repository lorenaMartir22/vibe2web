import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { buildPrompt } from './lib/prompt.js';
import { askGemini, AIUnavailableError } from './lib/gemini.js';
import { sanitizeTheme, validateRequest } from './lib/validate.js';
import { rateLimit } from './lib/rateLimit.js';

const app = express();
const PORT = process.env.PORT || 3001;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((o) => o.trim());

app.set('trust proxy', 1);
app.use(cors({ origin: origins }));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, ai: Boolean(process.env.GEMINI_API_KEY), model: MODEL });
});

app.post('/api/generate', rateLimit(), async (req, res) => {
  const { vibe, locks, error } = validateRequest(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const raw = await askGemini(buildPrompt(vibe, locks), {
      apiKey: process.env.GEMINI_API_KEY,
      model: MODEL
    });
    res.json({ theme: sanitizeTheme(raw, locks), source: 'ai' });
  } catch (err) {
    console.error('[generate]', err.message);
    if (err instanceof AIUnavailableError) {
      return res.status(503).json({ error: 'La IA no está disponible ahora mismo.', code: 'ai_unavailable' });
    }
    res.status(502).json({ error: 'La IA devolvió un estilo incompleto. Prueba a generar otra vez.' });
  }
});

app.listen(PORT, () => {
  console.log(`Vibe2Web API en http://localhost:${PORT} (IA: ${process.env.GEMINI_API_KEY ? MODEL : 'sin clave'})`);
});
