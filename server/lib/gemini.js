// Llamada a la API REST de Gemini sin SDK, con tiempo límite.
export class AIUnavailableError extends Error {}

export async function askGemini(prompt, { apiKey, model, timeoutMs = 25000 }) {
  if (!apiKey) throw new AIUnavailableError('Falta GEMINI_API_KEY en el servidor.');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 1.1 }
        })
      }
    );

    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new AIUnavailableError(`Gemini respondió ${res.status}: ${detail.slice(0, 200)}`);
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
    return parseJson(text);
  } catch (err) {
    if (err.name === 'AbortError') throw new AIUnavailableError('Gemini tardó demasiado en responder.');
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// A veces el modelo envuelve el JSON en ```json ... ```; lo limpiamos.
export function parseJson(text) {
  const cleaned = text.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error('La respuesta de la IA no es JSON válido.');
  }
}
