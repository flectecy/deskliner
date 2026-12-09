# Design: Deskliner

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Feature Stack (hero Counter, slab nav, letter-close footer)
- Theme: Specimen (deal 1/3, seed deskliner-windows-focus-app-4896·cdc547c5·2026-12-09·r0)
- Axes: light/high-contrast-serif/cool · posture: restrained

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(96.5% 0.016 82);  --color-paper-2: oklch(93.5% 0.02 80);  --color-paper-3: oklch(89% 0.024 78);
  --color-ink: oklch(17% 0.012 60);  --color-ink-2: oklch(28% 0.014 60);  --color-muted: oklch(49% 0.014 65);  --color-rule: oklch(80% 0.018 75);
  --color-accent: oklch(45% 0.18 262);  --color-accent-ink: oklch(97% 0.012 82);  --color-focus: oklch(50% 0.18 262);
  --font-display: "Bodoni Moda", ui-serif, Georgia, serif;  --font-body: "Geist", ui-sans-serif, system-ui, sans-serif;  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 0;  --radius-pill: 0;  --rule-hair: 1px;  --shadow-card: none;
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`.

Project roles on top of the theme:
- Instruments (`--color-screen`, `--color-screen-ink`, `--color-screen-muted`, `--color-flap`): the departures board, the navigation display and the sky frame stay dark ink objects on the oat paper.
- Product pictures print in true colour; the theme's duotone is for photographs only, and this site has none.
- Bodoni Moda 400 only, `"opsz" 96` on h1 and h2; Geist Mono only on the split-flap board and figures that compare.
- Ink blue stays under 5% of a screen: links, focus, the selected board row, the progress hairline.

## Controls
- Primary: ink fill, paper text · square · 48px
- Secondary: 1px ink outline, ink text · square · 48px
- Chips and toggles: square, the pressed one fills ink

## Motion
- Character: still; only state moves (the split-flap letters, the compass turn, the window shade). One reveal at most; under reduced motion everything ends at once.

## Exports
`tokens.css` in this project. Tailwind, DTCG or shadcn blocks are added here on request, per `export-formats.md`.
