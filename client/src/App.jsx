import { useState } from 'react';
import VibeForm from './components/VibeForm.jsx';
import Swatches from './components/Swatches.jsx';
import ContrastReport from './components/ContrastReport.jsx';
import FontsPanel from './components/FontsPanel.jsx';
import MotionPanel from './components/MotionPanel.jsx';
import Preview from './components/Preview.jsx';
import ExportPanel from './components/ExportPanel.jsx';
import { generateTheme } from './lib/api.js';
import { makeAccessible, withDerived } from './lib/theme.js';
import { useGoogleFonts } from './lib/useGoogleFonts.js';

export default function App() {
  const [vibe, setVibe] = useState('');
  const [theme, setTheme] = useState(null);
  const [source, setSource] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lockedRoles, setLockedRoles] = useState([]);
  const [lockedFonts, setLockedFonts] = useState([]);
  const [variation, setVariation] = useState(0);

  useGoogleFonts(theme ? [theme.fonts.heading, theme.fonts.body] : []);

  async function handleGenerate() {
    setLoading(true);
    setError('');
    const next = variation + 1;
    const locks = {
      colors: Object.fromEntries(lockedRoles.map((r) => [r, theme?.colors[r]]).filter(([, v]) => v)),
      fonts: Object.fromEntries(lockedFonts.map((k) => [k, theme?.fonts[k]]).filter(([, v]) => v))
    };
    try {
      const result = await generateTheme(vibe.trim(), locks, next);
      setTheme(makeAccessible(result.theme, lockedRoles));
      setSource(result.source);
      setVariation(next);
    } catch (err) {
      setError(err.message || 'No se pudo generar el estilo.');
    } finally {
      setLoading(false);
    }
  }

  const toggle = (setter) => (key) =>
    setter((list) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]));

  const editColor = (role, hex) => {
    setTheme((t) => withDerived({ ...t, colors: { ...t.colors, [role]: hex } }));
  };
  const editFont = (key, family) => setTheme((t) => ({ ...t, fonts: { ...t.fonts, [key]: family } }));
  const editMotion = (patch) => setTheme((t) => ({ ...t, motion: { ...t.motion, ...patch } }));

  return (
    <div className="shell">
      <header className="topbar">
        <span className="wordmark">Vibe2Web</span>
        <p>Paleta, tipografías y movimiento a partir de una descripción</p>
      </header>

      <VibeForm vibe={vibe} setVibe={setVibe} onGenerate={handleGenerate} loading={loading} hasTheme={Boolean(theme)} />

      {error && <p className="notice error" role="alert">{error}</p>}

      {theme ? (
        <main className="result" aria-busy={loading}>
          <div className="result-head">
            <div>
              <h2 className="theme-name">{theme.name}</h2>
              {theme.description && <p className="theme-desc">{theme.description}</p>}
            </div>
            {source === 'demo' && (
              <p className="notice">
                Modo demo: la IA no está conectada y el estilo sale de un generador por palabras clave.
              </p>
            )}
          </div>

          <Swatches
            colors={theme.colors}
            lockedRoles={lockedRoles}
            onToggleLock={toggle(setLockedRoles)}
            onEdit={editColor}
          />
          <p className="hint">Bloquea los colores que te gusten y pulsa “Generar de nuevo” para cambiar solo el resto.</p>

          <div className="columns">
            <div className="side">
              <FontsPanel
                fonts={theme.fonts}
                lockedFonts={lockedFonts}
                onToggleLock={toggle(setLockedFonts)}
                onChange={editFont}
              />
              <MotionPanel motion={theme.motion} color={theme.colors.primary} onChange={editMotion} />
              <ContrastReport theme={theme} />
            </div>
            <Preview theme={theme} />
          </div>

          <ExportPanel theme={theme} />
        </main>
      ) : (
        <p className="empty">Describe un estilo arriba y aquí aparecerá tu identidad visual.</p>
      )}
    </div>
  );
}
