import { useState } from 'react';
import { cssVars } from '../lib/theme.js';

// Una landing de ejemplo con el tema aplicado, para juzgarlo en contexto real.
function RegMark({ className }) {
  return (
    <svg className={className} viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="#000" strokeWidth="1">
      <circle cx="9" cy="9" r="5" />
      <path d="M9 0v18M0 9h18" />
    </svg>
  );
}

export default function Preview({ theme, proofNumber }) {
  const [replay, setReplay] = useState(0);
  const [sent, setSent] = useState(false);
  const words = theme.keywords?.length ? theme.keywords : ['Cercano', 'Cuidado', 'Propio'];

  return (
    <section className="proof" aria-label="Vista previa">
      <span className="crop tl" aria-hidden="true" />
      <span className="crop tr" aria-hidden="true" />
      <span className="crop bl" aria-hidden="true" />
      <span className="crop br" aria-hidden="true" />
      <RegMark className="reg top" />
      <RegMark className="reg bottom" />

      <div className="proof-bar">
        <span>Vista previa de una página con tu identidad</span>
        <button type="button" className="btn secondary small" onClick={() => setReplay((n) => n + 1)}>
          Repetir entrada
        </button>
      </div>

      <div className="pv" style={cssVars(theme)} key={replay}>
        <nav className="pv-nav">
          <strong className="pv-logo">{theme.name}</strong>
          <span className="pv-links">
            <a href="#pv" onClick={(e) => e.preventDefault()}>Inicio</a>
            <a href="#pv" onClick={(e) => e.preventDefault()}>Catálogo</a>
            <a href="#pv" onClick={(e) => e.preventDefault()}>Contacto</a>
          </span>
        </nav>

        <header className="pv-hero">
          <h3 className="pv-enter">{theme.name}</h3>
          <p className="pv-enter pv-lead">
            {theme.description || 'Así se vería la portada de tu web con esta identidad visual.'}
          </p>
          <div className="pv-enter pv-ctas">
            <button type="button" className="pv-btn">Empezar ahora</button>
            <button type="button" className="pv-btn ghost">Ver más</button>
          </div>
        </header>

        <div className="pv-cards">
          {words.slice(0, 3).map((w, i) => (
            <article key={w + i} className="pv-card">
              <span className="pv-tag">{w}</span>
              <h4>{['Lo que nos mueve', 'Cómo trabajamos', 'Para quién'][i]}</h4>
              <p>Texto de ejemplo para ver la superficie, el texto secundario y el radio de las esquinas.</p>
            </article>
          ))}
        </div>

        <form
          className="pv-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label htmlFor="pv-email">Recibe novedades</label>
          <div>
            <input id="pv-email" type="email" placeholder="tu@correo.com" />
            <button type="submit" className="pv-btn">{sent ? 'Suscrita' : 'Suscribirme'}</button>
          </div>
        </form>

        <footer className="pv-foot">Hecho con {theme.fonts.heading} y {theme.fonts.body}</footer>
      </div>

      <div className="slug" aria-hidden="true">
        <span>Vibe2Web / prueba {proofNumber} / {theme.name}</span>
        <span className="slug-bar">
          {Object.values(theme.colors).map((hex, i) => (
            <i key={i} style={{ background: hex }} />
          ))}
        </span>
      </div>
    </section>
  );
}
