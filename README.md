# Vibe2Web

**Describe how your website should feel and get a complete visual identity:** a color palette, a font pairing, a motion style and code you can paste straight into your project.

Type something like *"a cozy bookshop for young readers, autumnal, BookTok style"* and Vibe2Web turns it into design decisions, checks them for accessibility and shows them on a live sample page.

![Vibe2Web screenshot](docs/screenshot.png)

## Features

- **Vibe to theme with AI.** Gemini interprets the description and picks seven colors, two fonts, a corner radius and a motion personality.
- **Paint-chip palette.** Lock the colors you like and regenerate the rest, edit any color with a picker and copy hex codes with one click.
- **Built-in accessibility.** Every text color is checked against WCAG 2.x and darkened or lightened automatically until it reaches AA/AAA. A contrast report shows every pairing.
- **Live preview.** A sample landing page (nav, hero, cards, form) rendered with the theme through CSS custom properties.
- **Fonts and motion.** Curated Google Fonts catalog, loaded on demand. Five motion personalities (soft, elegant, energetic, playful, minimal) with adjustable duration.
- **Export.** CSS variables, Tailwind v4 `@theme`, Tailwind v3 config, JSON tokens and a PNG moodboard drawn on a canvas.
- **Works without AI.** If the API is down or there is no key, a deterministic keyword-based generator takes over, so the public demo never breaks.

## How it works

```
React client ──POST /api/generate──▶ Express server ──▶ Gemini API
     ▲                                     │
     │                         validates and sanitizes the JSON
     │                                     ▼
     └──── accessible theme ◀── contrast fixes on the client
```

Some design decisions worth mentioning:

- **The API key never reaches the browser.** The client only talks to the Express server, which holds the key in `.env`.
- **The AI cannot break the UI.** It may only choose fonts from a curated list and motion from five presets. The server validates every hex color, clamps numeric ranges and rejects incomplete answers.
- **Locks are enforced twice.** They are sent to the model as instructions and then reapplied on the server, so a locked color is never changed.
- **Rate limiting** protects the free API quota.

## Tech stack

| Part | Tools |
| --- | --- |
| Client | React 18, Vite, plain CSS with custom properties |
| Server | Node.js, Express, Gemini REST API |
| Shared | Font catalog and motion presets used by both sides |
| Tests | Node's built-in test runner |

## Getting started

Requirements: Node.js 18 or newer.

```bash
git clone https://github.com/lorenaMartir22/vibe2web.git
cd vibe2web
npm run install:all

cp server/.env.example server/.env
# add your free key from https://aistudio.google.com/apikey to server/.env

npm run dev
```

The client runs at http://localhost:5173 and the API at http://localhost:3001. Without a key, the app runs in demo mode.

Run the tests:

```bash
npm test --prefix server
npm test --prefix client
```

## Deployment

- **Server:** Render or Railway, with `server` as the root directory, `npm start` as the start command and `GEMINI_API_KEY` and `CLIENT_ORIGIN` as environment variables.
- **Client:** Vercel or Netlify, with `client` as the root directory and `VITE_API_URL` pointing to the server.
- **Static demo only:** build the client with `VITE_DEMO_ONLY=true` and host it anywhere, for example GitHub Pages.

## Project structure

```
vibe2web/
├── client/            React app
│   └── src/
│       ├── components/  Form, swatches, panels, preview, export
│       └── lib/         Color math, theme logic, exporters, demo generator
├── server/            Express API
│   ├── lib/           Prompt, Gemini client, validation, rate limit
│   └── test/
└── shared/            Font catalog and motion presets
```

## Roadmap

- Color-blindness simulator for the preview
- Save and share themes with a link
- Dark/light variant of the same theme

## Author

Made by **Lorena Mártir Moreno**, web development student (DAW) at IES Francisco Ayala, Granada.

[GitHub](https://github.com/lorenaMartir22)

## License

MIT
