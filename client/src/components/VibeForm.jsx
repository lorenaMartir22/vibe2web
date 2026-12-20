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
    </section>
  );
}
