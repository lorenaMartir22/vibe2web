import { useRef } from 'react';
import { suggestionsFor, appendIdea } from '../lib/suggestions.js';

export default function VibeForm({ vibe, setVibe, onGenerate, loading, hasTheme }) {
  const fieldRef = useRef(null);
  const { mode, items } = suggestionsFor(vibe);

  const pick = (item) => {
    setVibe(mode === 'examples' ? item : appendIdea(vibe, item));
    fieldRef.current?.focus();
  };

  const submit = (e) => {
    e.preventDefault();
    onGenerate();
  };

  return (
    <section className="intake">
      <h1>¿Cómo debe sentirse tu web?</h1>
      <form className="vibe-box" onSubmit={submit}>
        <label htmlFor="vibe" className="sr-only">Describe el estilo de tu web</label>
        <textarea
          id="vibe"
          ref={fieldRef}
          value={vibe}
          maxLength={400}
          placeholder="Por ejemplo: una floristería de pueblo, luminosa, con algo de nostalgia"
          onChange={(e) => setVibe(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit(e);
          }}
        />
        <div className="vibe-actions">
          <button className="btn" type="submit" disabled={loading || vibe.trim().length < 3}>
            {loading ? 'Generando…' : hasTheme ? 'Generar otra versión' : 'Generar identidad'}
          </button>
          <span className="shortcut">o pulsa Ctrl + Enter (Cmd + Enter en Mac)</span>
        </div>
        {items.length > 0 && (
          <div className="examples" aria-live="polite">
            <span>{mode === 'examples' ? 'Prueba con:' : 'Añade:'}</span>
            {items.map((item) => (
              <button key={item} type="button" className="chip" onClick={() => pick(item)}>
                {mode === 'add' && <span aria-hidden="true" className="chip-plus">+</span>}
                {mode === 'add' && <span className="sr-only">Añadir </span>}
                {item}
              </button>
            ))}
          </div>
        )}
      </form>

      <details className="guide">
        <summary>Cómo se usa</summary>
        <ol>
          <li>
            <strong>Describe la sensación.</strong> Di qué es, para quién y cómo debe sentirse: sector, público, época,
            adjetivos. Cuanto más concreto, mejor resultado. Las sugerencias de debajo cambian según lo que escribas.
          </li>
          <li>
            <strong>Ajusta.</strong> Bloquea los colores o fuentes que quieras conservar y pulsa “Generar otra versión”
            para cambiar solo el resto. Con el lápiz editas cualquier color a mano.
          </li>
          <li>
            <strong>Revisa.</strong> La vista previa aplica el tema a una página de ejemplo. Los textos ilegibles se
            corrigen solos y el panel de contraste marca lo que queda por debajo de AA.
          </li>
          <li>
            <strong>Exporta.</strong> Copia las variables CSS, el <code>@theme</code> de Tailwind v4, el{' '}
            <code>tailwind.config.js</code> de v3 o los tokens en JSON y pégalos en tu proyecto. Incluyen el{' '}
            <code>@import</code> de Google Fonts.
          </li>
        </ol>
      </details>
    </section>
  );
}
