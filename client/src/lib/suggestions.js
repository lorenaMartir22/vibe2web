// Sugerencias que cambian según lo que se escribe en la descripción.
// Cada grupo tiene palabras clave (inicio de palabra) y matices para completar el vibe.

export const STARTER_EXAMPLES = [
  'Librería acogedora para jóvenes, otoñal, tipo BookTok',
  'App de fitness enérgica y minimalista',
  'Joyería de lujo, nocturna y elegante',
  'Startup de IA futurista pero cercana',
  'Cafetería de barrio con aire retro'
];

const GROUPS = [
  { keys: ['café', 'cafe', 'cafetería', 'cafeteria', 'panader', 'pastel', 'brunch', 'bakery', 'coffee'], ideas: ['de especialidad', 'con aire nórdico', 'acogedora y de barrio', 'con madera y plantas', 'con aire retro'] },
  { keys: ['librer', 'libro', 'lectur', 'editorial', 'book', 'novela', 'cómic', 'comic'], ideas: ['para jóvenes tipo BookTok', 'independiente y con encanto', 'como una biblioteca clásica', 'otoñal y acogedora', 'atrevida y llena de color'] },
  { keys: ['fitness', 'gym', 'gimnas', 'deport', 'entren', 'running', 'crossfit'], ideas: ['enérgica y minimalista', 'oscura y potente', 'cercana y motivadora', 'de yoga, tranquila', 'con colores intensos'] },
  { keys: ['tech', 'tecnol', 'startup', 'ia', 'ai', 'saas', 'app', 'software', 'cripto', 'datos'], ideas: ['futurista pero cercana', 'seria y fiable para empresas', 'oscura con acentos vivos', 'divertida y colorida', 'minimalista y técnica'] },
  { keys: ['lujo', 'joyer', 'moda', 'premium', 'perfum', 'boutique', 'luxury'], ideas: ['nocturna y elegante', 'minimalista y premium', 'con aire parisino', 'atrevida y moderna', 'en tonos dorados'] },
  { keys: ['restaur', 'comida', 'bar', 'tapas', 'cocina', 'pizz', 'sushi', 'food'], ideas: ['mediterránea y luminosa', 'japonesa y minimalista', 'alegre y de tapas', 'elegante para cenas', 'callejera y desenfadada'] },
  { keys: ['portfolio', 'portafolio', 'personal', 'freelance', 'currículum', 'curriculum', 'cv', 'desarroll', 'diseñador', 'diseñadora'], ideas: ['limpio y técnico', 'creativo y atrevido', 'minimalista en blanco y negro', 'con mucho color', 'cercano y personal'] },
  { keys: ['niñ', 'infantil', 'kids', 'juguet', 'escuela', 'colegio', 'guardería'], ideas: ['alegre y colorida', 'educativa y tranquila', 'para familias, cercana', 'con formas redondeadas'] },
  { keys: ['salud', 'clínic', 'clinic', 'médic', 'medic', 'dental', 'spa', 'yoga', 'bienestar', 'psicolog', 'fisio'], ideas: ['tranquila y natural', 'profesional y fiable', 'cálida y humana', 'luminosa y limpia'] },
  { keys: ['música', 'musica', 'festival', 'concierto', 'banda', 'club', 'fiesta', 'dj'], ideas: ['de verano, vibrante', 'nocturna y electrónica', 'indie, con aire de fanzine', 'retro de los 80'] },
  { keys: ['viaj', 'hotel', 'turism', 'apartament', 'camping', 'rural', 'playa'], ideas: ['mediterránea', 'rural con encanto', 'de lujo junto al mar', 'de aventura y montaña'] },
  { keys: ['eco', 'ecol', 'natur', 'planta', 'jardín', 'jardin', 'sostenib', 'florister', 'huerto'], ideas: ['sostenible y honesta', 'con verdes profundos', 'artesanal', 'luminosa y fresca'] },
  { keys: ['arte', 'galer', 'museo', 'fotograf', 'ilustra', 'tatuaj'], ideas: ['experimental y atrevida', 'sobria para que destaque la obra', 'con aire de revista', 'oscura y misteriosa'] },
  { keys: ['gaming', 'videojueg', 'juego', 'esports', 'gamer', 'streamer'], ideas: ['neón y nocturna', 'pixel art retro', 'épica y oscura', 'divertida y desenfadada'] },
  { keys: ['ong', 'asociaci', 'fundaci', 'voluntari', 'solidari'], ideas: ['cálida y esperanzadora', 'seria y transparente', 'joven y comprometida'] }
];

const GENERIC = ['para un público joven', 'minimalista', 'con aire retro', 'cálida y cercana', 'oscura y elegante', 'luminosa y mediterránea'];

const words = (text) => text.toLowerCase().split(/[^\p{L}\d]+/u).filter(Boolean);

function matches(textWords, key) {
  return textWords.some((w) => (key.length <= 3 ? w === key : w.startsWith(key)));
}

/**
 * Devuelve las sugerencias para el texto actual.
 * mode 'examples': texto vacío, ejemplos completos que sustituyen el texto.
 * mode 'add': matices que se añaden al final de lo que ya hay escrito.
 */
export function suggestionsFor(text, max = 5) {
  const clean = text.trim();
  if (clean.length < 3) return { mode: 'examples', items: STARTER_EXAMPLES };

  const textWords = words(clean);
  const lower = clean.toLowerCase();
  const found = GROUPS.filter((g) => g.keys.some((k) => matches(textWords, k)));
  const pool = found.length ? found.flatMap((g) => g.ideas) : GENERIC;

  // Quita las que ya están escritas (o casi) y las repetidas.
  const fresh = [...new Set(pool)].filter((idea) => {
    const ideaWords = words(idea).filter((w) => w.length > 3);
    return !ideaWords.some((w) => lower.includes(w));
  });

  return { mode: 'add', items: fresh.slice(0, max), matched: found.length > 0 };
}

export function appendIdea(text, idea) {
  const base = text.trim().replace(/[,.;\s]+$/, '');
  return base ? `${base}, ${idea}` : idea;
}
