import { useState } from 'react';
import { FORMATS, downloadText, downloadMoodboard } from '../lib/exporters.js';

export default function ExportPanel({ theme }) {
  const [active, setActive] = useState('css');
  const [status, setStatus] = useState('');
  const format = FORMATS.find((f) => f.id === active);
  const code = format.build(theme);

  const flash = (msg) => {
    setStatus(msg);
    setTimeout(() => setStatus(''), 1500);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      flash('Código copiado');
    } catch {
      flash('No se pudo copiar: selecciona el texto a mano');
    }
  };

  return (
    <section className="panel export">
      <h2>Exportar</h2>
      <div className="tabs" role="tablist" aria-label="Formato">
        {FORMATS.map((f) => (
          <button
            key={f.id}
            role="tab"
            type="button"
            id={`tab-${f.id}`}
            aria-selected={f.id === active}
            aria-controls="export-code"
            className="tab"
            onClick={() => setActive(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <pre id="export-code" role="tabpanel" aria-labelledby={`tab-${active}`} className="code" tabIndex={0}>
        <code>{code}</code>
      </pre>
      <div className="export-actions">
        <button type="button" className="btn small" onClick={copy}>Copiar código</button>
        <button type="button" className="btn secondary small" onClick={() => downloadText(format.file(theme), code)}>
          Descargar {format.file(theme)}
        </button>
        <button type="button" className="btn secondary small" onClick={() => downloadMoodboard(theme).then(() => flash('Moodboard descargado'))}>
          Descargar moodboard PNG
        </button>
        <span className="export-status" role="status">{status}</span>
      </div>
    </section>
  );
}
