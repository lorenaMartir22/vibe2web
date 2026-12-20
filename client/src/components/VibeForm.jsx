const EXAMPLES = [
  'Librería acogedora para jóvenes, otoñal, tipo BookTok',
  'App de fitness enérgica y minimalista',
  'Joyería de lujo, nocturna y elegante',
  'Startup de IA futurista pero cercana',
  'Cafetería de barrio con aire retro'
];

export default function VibeForm({ vibe, setVibe, onGenerate, loading, hasTheme }) {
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
        <div className="examples">
          <span>Prueba con:</span>
          {EXAMPLES.map((ex) => (
            <button key={ex} type="button" className="chip" onClick={() => setVibe(ex)}>
              {ex}
            </button>
          ))}
        </div>
      </form>

      <details className="guide">
        <summary>Cómo se usa</summary>
        <ol>
          <li>
            <strong>Describe la sensación.</strong> Di qué es, para quién y cómo debe sentirse: sector, público, época,
            adjetivos. Cuanto más concreto, mejor resultado.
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
