# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: web development students and junior developers starting a project (a class assignment, a first freelance site, a portfolio piece) who know what they want the site to feel like but not how to turn that feeling into colours, fonts and motion. They use it on a laptop, usually mid-project, and want something they can paste into their code the same day.

Secondary: recruiters and teachers opening the author's portfolio, who need to understand what the tool does within about ten seconds.

## Product Purpose
Vibe2Web turns a written description of how a website should feel into a complete visual identity: a seven-role colour palette, a heading and body font pairing, a corner radius and a motion personality. It shows the result on a sample page and exports it as CSS variables, Tailwind v3/v4 config, JSON tokens or a PNG moodboard. Success: the user leaves with code they paste into a real project, and the identity is readable and accessible without them having to check it.

## Positioning
You describe a feeling in words, not pick colours; you get the whole identity (colour, type and motion together), with accessibility guaranteed by automatic contrast correction, and code ready to paste. Free, no account.

## Operating Context
Used alongside a code editor while starting or restyling a project. Typical loop: describe, generate, lock the colours or fonts worth keeping, regenerate the rest, tweak by hand, check the preview and contrast report, export. Works with Gemini through a small Express server, or fully offline in demo mode with a keyword-based generator.

## Capabilities and Constraints
- Lock any colour or font and regenerate only the rest; edit colours with a picker; copy hex values.
- Contrast report (WCAG 2.x) for every text pairing; unreadable text colours are fixed automatically, locked colours are never changed.
- Fonts come only from a curated Google Fonts catalogue; motion from five presets (suave, elegante, enérgica, juguetona, mínima).
- Interface language: Spanish. Code and repository: English.
- Must work without AI (demo mode) and without an account.
- The server (`server/`) is out of scope for the redesign.

## Brand Commitments
- Name: Vibe2Web.
- The colours each person generates are the protagonist; the interface must never compete with them.

## Evidence on Hand
No users, testimonials or metrics yet. Do not invent any. Example vibes in the form are illustrative.

## Product Principles
1. The user's generated identity is the hero; the tool's chrome serves it.
2. Accessibility is built in, not an extra step.
3. Every result ends in something usable: code to paste.
4. Never break: if the AI is unavailable, the demo generator keeps the tool working.

## Accessibility & Inclusion
The interface itself meets WCAG 2.x AA: contrast, full keyboard use, visible focus, reduced motion respected, usable on mobile.
