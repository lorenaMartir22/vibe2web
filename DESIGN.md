---
name: Vibe2Web
description: The press proof you sign before a website goes to production.
colors:
  proof-paper: "#FBFBF9"
  plate: "#F0F0EC"
  plate-strong: "#E4E4DF"
  ink: "#000000"
  ink-soft: "#4A4A46"
  rule: "#D2D2CC"
  process-cyan: "#00A0DC"
  process-magenta: "#E6007E"
  magenta-text: "#C4006B"
  process-yellow: "#FFE500"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 8vw, 5.6rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 68"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.2rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    lineHeight: 1.1
    fontVariation: "'wdth' 75"
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'tnum'"
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "3px"
  md: "4px"
spacing:
  xs: "0.35rem"
  sm: "0.75rem"
  md: "1.1rem"
  lg: "1.5rem"
  gap: "clamp(1rem, 2.5vw, 2rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.proof-paper}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.3rem"
  button-secondary:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.3rem"
  input-vibe:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "1rem 1.1rem"
  panel:
    backgroundColor: "{colors.plate}"
    rounded: "{rounded.md}"
    padding: "1.1rem 1.2rem 1.25rem"
  chip:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.3rem 0.7rem"
  stamp-approved:
    textColor: "{colors.magenta-text}"
    rounded: "{rounded.md}"
---

# Design System: Vibe2Web

## Overview

**Creative North Star: "The Press Proof"**

Vibe2Web is the proof sheet a print shop hands you before the run: plain paper, black ink, and the four process colours used only where the press itself would use them, in marks, bars and stamps. The interface is a working tool, so the world lends type, palette, density and one signature move, while controls stay the ordinary ones people already know.

The user's generated palette is the only large colour on screen. Everything the tool owns is paper, ink or a small process mark, so a muddy or loud palette is always the user's, never the chrome's. Checking is part of the ritual: the contrast readings end in a stamp, the way a proof ends in a signature.

Rejected on purpose: the dark "AI magic" generator with neon glows, and the grey minimal utility the first version shipped.

**Key Characteristics:**
- Proof-paper ground and true black ink.
- Cyan, magenta, yellow and black appear as marks, bars, focus and stamps, never as panel fills.
- One family, Archivo, with its width axis doing the hierarchy work.
- Tinted plates instead of outlined cards.
- The palette prints in once, left to right; nothing else moves on its own.

## Colors

Paper, ink and the four process colours; the user's palette supplies every other colour on the page.

### Primary
- **Ink** (#000000): all text, primary buttons, selected tabs and toggles, crop and registration marks.
- **Proof paper** (#FBFBF9): the page ground. Cool white, never cream.

### Neutral
- **Plate** (#F0F0EC): panels and empty states.
- **Plate strong** (#E4E4DF): tracks inside panels (the motion demo).
- **Ink soft** (#4A4A46): secondary text, hints, slug line.
- **Rule** (#D2D2CC): chip, tool and notice borders.

### Process
- **Process cyan** (#00A0DC): header process bar only.
- **Process magenta** (#E6007E): header bar and the focus ring (3px, 2px offset).
- **Magenta text** (#C4006B): the "Visto bueno" stamp and error text, where magenta must read as text.
- **Process yellow** (#FFE500): text selection, the contrast warning icon and failing contrast badges.

### Named Rules
**The Press Owns The Colour Rule.** Process colours appear only where a press would print them: marks, bars, stamps, selection and focus. A process colour filling a panel is a defect.

**The User Is The Ink Rule.** The only large areas of colour on screen are the user's generated palette and preview.

## Typography

**Display, Body and Label Font:** Archivo Variable (self-hosted, `wdth` 62–125), falling back to Archivo and system-ui. Condensed widths read as print-shop headline type; normal width carries the interface.

### Hierarchy
- **Display** (900, clamp(2.6rem, 8vw, 5.6rem), 0.92, width 68%): the one question on the page.
- **Headline** (900, clamp(2rem, 4.5vw, 3.2rem), 1, width 72%): the name of the generated identity.
- **Title** (800, 1.35rem, 1.1, width 75%): panel names.
- **Body** (400, 1rem, 1.55, tabular numerals): interface text; hex values and ratios align.
- **Label** (400, 0.85–0.92rem): hints, chips, slug line. Sentence case, never tracked caps.

## Layout

Single column up to 1320px with a fluid gutter (clamp(1rem, 2.5vw, 2rem)). The result area is a one-column grid (`minmax(0, 1fr)`) so long export lines can never widen the page. Below the colour strip, a two-column split: settings plates at 280–380px and the preview filling the rest; it collapses to one column under 960px. The colour strip is eight columns (seven patches and the overprint sample) and becomes stacked rows under 760px.

## Elevation & Depth

Flat with tonal layering: plates sit on paper by tone alone. The only shadow is under the preview page, which reads as a sheet lying on the proof (`0 1px 2px rgba(0,0,0,0.08), 0 8px 24px -12px rgba(0,0,0,0.18)`). Patches carry a 1px inset hairline so pale colours keep their edge.

## Shapes

Square-ish corners: 4px for controls and plates, 3px for badges and small samples. The stamp is the one rotated element (-4deg). The user's own radius applies only inside the preview and the overprint sample.

## Components

**Buttons.** Solid ink with paper text for the main action; white with an ink border for secondary. 2px border, 4px radius, weight 700. Hover darkens or tints to plate; disabled drops to 55% opacity.

**Vibe field.** White, 2px ink border, 1.1–1.4rem text, magenta caret. Ctrl/Cmd + Enter submits; the hint hides on touch screens.

**Colour control strip (signature).** Each patch is a solid block with its role name and copyable hex, a row of 75/50/25% tint steps, and two square tools (edit, lock). Locked tools invert to ink. The overprint sample layers background, surface, primary and accent. On each new version the strip prints in left to right (620ms, 70ms stagger).

**Proof frame (signature).** The preview sits inside crop marks at the four corners and registration targets top and bottom, with a slug line giving proof number, identity name and a mini colour bar.

**Stamp and warning.** "Visto bueno" in magenta outline when every text pairing passes AA. When one does not, a small warning triangle (yellow fill, ink outline, drawn in SVG, with an accessible label) sits right after the "Contraste" title instead of a stamp.

**Plates.** Panels for fonts, motion, contrast and export: plate background, no border, title in condensed 800.

**Chips, tabs and toggles.** White with a rule border; selected states invert to ink.

## Do's and Don'ts

### Do:
- **Do** keep the ground at proof paper (#FBFBF9) and text in true ink (#000000).
- **Do** use process colours only for marks, bars, focus, selection and stamps.
- **Do** set panel and identity names in Archivo at condensed widths (68–75%).
- **Do** keep the strip's print-in as the only automatic motion, and respect reduced motion.

### Don't:
- **Don't** fill panels, buttons or backgrounds with cyan, magenta or yellow.
- **Don't** add eyebrow labels, tracked caps or section numbers.
- **Don't** mark state with a coloured bar down one side of a box; use a full border, tint or stamp.
- **Don't** add a second typeface to the interface.
