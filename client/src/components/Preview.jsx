import { useState } from 'react';
import { cssVars } from '../lib/theme.js';

// Una landing de ejemplo con el tema aplicado, para juzgarlo en contexto real.
export default function Preview({ theme }) {
  const [replay, setReplay] = useState(0);
  const [sent, setSent] = useState(false);
  const words = theme.keywords?.length ? theme.keywords : ['Cercano', 'Cuidado', 'Propio'];

  return (
    <section className="preview-wrap" aria-label="Vista previa">
      <div className="preview-bar">
        <span>Vista previa</span>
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
    </section>
  );
}
