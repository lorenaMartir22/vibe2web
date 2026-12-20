import { contrastReport } from '../lib/theme.js';

export default function ContrastReport({ theme }) {
  const rows = contrastReport(theme);
  const failing = rows.filter((r) => r.ratio < 4.5).length;

  return (
    <section className="panel">
      <div className="contrast-head">
        <h2>Contraste</h2>
        {failing === 0 ? (
          <span className="stamp ok">Visto bueno</span>
        ) : (
          <span className="stamp review">Revisar</span>
        )}
      </div>
      <p className="panel-note">
        {failing === 0
          ? 'Todos los textos cumplen el nivel AA de accesibilidad: la prueba está lista para producción.'
          : `${failing} ${failing === 1 ? 'combinación queda' : 'combinaciones quedan'} por debajo de 4.5:1. Úsalas solo en textos grandes o decorativos.`}
      </p>
      <ul className="contrast-list">
        {rows.map((r) => (
          <li key={r.label}>
            <span className="contrast-sample" style={{ background: r.bg, color: r.fg }} aria-hidden="true">Aa</span>
            <span>{r.label}</span>
            <span className="contrast-ratio">{r.ratio.toFixed(1)}:1</span>
            <span className={`badge ${r.ratio >= 4.5 ? 'ok' : 'warn'}`}>{r.rating}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
