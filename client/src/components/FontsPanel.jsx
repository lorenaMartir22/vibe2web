import { HEADING_FONTS, BODY_FONTS } from '../../../shared/fonts.js';
import { fontStack } from '../lib/theme.js';

const ROWS = [
  { key: 'heading', label: 'Títulos', list: HEADING_FONTS, sample: 'Historias que se quedan' },
  { key: 'body', label: 'Texto', list: BODY_FONTS, sample: 'Un párrafo de prueba para ver cómo respira el texto largo en pantalla.' }
];

export default function FontsPanel({ fonts, lockedFonts, onToggleLock, onChange }) {
  return (
    <section className="panel">
      <h2>Tipografías</h2>
      <div className="font-rows">
        {ROWS.map(({ key, label, list, sample }) => {
          const locked = lockedFonts.includes(key);
          return (
            <div key={key} className="font-row">
              <div className="font-row-head">
                <label htmlFor={`font-${key}`}>{label}</label>
                <select id={`font-${key}`} value={fonts[key]} onChange={(e) => onChange(key, e.target.value)}>
                  {list.map((f) => (
                    <option key={f.family} value={f.family}>{f.family}</option>
                  ))}
                </select>
                <button
                  type="button"
                  className="text-toggle"
                  aria-pressed={locked}
                  onClick={() => onToggleLock(key)}
                >
                  {locked ? 'Bloqueada' : 'Bloquear'}
                </button>
              </div>
              <p className={`font-sample ${key}`} style={{ fontFamily: fontStack(fonts[key]) }}>{sample}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
