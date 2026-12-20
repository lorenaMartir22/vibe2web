import { useState } from 'react';
import VibeForm from './components/VibeForm.jsx';
import { generateTheme } from './lib/api.js';
import { makeAccessible } from './lib/theme.js';

export default function App() {
  const [vibe, setVibe] = useState('');
  const [theme, setTheme] = useState(null);
  const [source, setSource] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate() {
    setLoading(true);
    setError('');
    try {
      const result = await generateTheme(vibe.trim(), {}, 0);
      setTheme(makeAccessible(result.theme));
      setSource(result.source);
    } catch (err) {
      setError(err.message || 'No se pudo generar el estilo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="shell">
      <header className="topbar">
        <span className="wordmark">Vibe2Web</span>
        <p>Paleta, tipografías y movimiento a partir de una descripción</p>
      </header>

      <VibeForm vibe={vibe} setVibe={setVibe} onGenerate={handleGenerate} loading={loading} hasTheme={Boolean(theme)} />

      {error && <p className="notice error" role="alert">{error}</p>}

      {theme ? (
        <pre>{JSON.stringify({ source, theme }, null, 2)}</pre>
      ) : (
        <p className="empty">Describe un estilo arriba y aquí aparecerá tu identidad visual.</p>
      )}
    </div>
  );
}
