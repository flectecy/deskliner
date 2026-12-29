# Design: Deskliner

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the home page (27 Dec 2026): headline over the rising desktop, departures board, a flight you fly by scrolling, a full-width day of sky, the logbook career, the landing game, one gold room with the boarding pass, questions, a row of cabin windows. Space separates sections, not hairlines.
- Theme: custom (vibe: "Specimen type on the Deskliner navy and gold"); the brand colours are fixed, the type comes from Specimen
- Axes: dark/high-contrast-serif/warm · posture: restrained

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(15.5% 0.03 262);  --color-paper-2: oklch(19% 0.032 262);  --color-paper-3: oklch(23.5% 0.034 262);
  --color-ink: oklch(95.5% 0.008 262);  --color-ink-2: oklch(82% 0.016 262);  --color-muted: oklch(70% 0.022 262);  --color-rule: oklch(31% 0.028 262);
  --color-accent: oklch(79% 0.15 70);  --color-accent-ink: oklch(20% 0.045 70);  --color-focus: oklch(81% 0.18 72);
  --font-display: "Bodoni Moda", ui-serif, Georgia, serif;  --font-body: "Geist", "Segoe UI", system-ui, sans-serif;  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 14px;  --radius-input: 12px;  --radius-pill: 999px;  --rule-hair: 1px;  --shadow-card: none;
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`.

Project rules:
- Navy and gold are the brand and never change; a new page uses these tokens, not a dealt theme's palette.
- Bodoni Moda 400 only, for h1, h2 and the boarding pass sentence, `"opsz" 40`; never for small headings, its hairlines vanish. Geist for everything else, h3 at 500; Geist Mono only on the split-flap tiles. Fonts and libraries are self-hosted (`fonts/`, `vendor/`): the privacy page promises it.
- Gold goes on actions, sliders, the board's selected row, the progress line and the Captain date; never on body text. The boarding pass section is the one gold surface of the page. There is only one.
- The instruments (departures board, navigation display, sky frame) sit on `--color-screen`, a deeper navy.
- Product pictures print in true colour. The boarding pass is a cream ticket with a navy stub, on gold.

## Controls
- Primary: gold fill, dark gold text · pill · 48px
- Secondary: 1px outline in `--color-rule-2`, ink text · pill · 48px
- Chips and toggles: pills, the pressed one fills ink

## Motion
- The one scroll moment (GSAP ScrollTrigger + Lenis, desktop only): the desktop capture slides away and the text fades; the headline flips over letter by letter like split-flap cards and the tiles of a small departures board flip open in the same wave; the board moves to the centre and its letters rattle from FLY THROUGH / YOUR TO-DO LIST to KS 381 PARIS / 42 MIN BOARDING (the selected flight of the real board, second row in gold); as the departures section slides up, the small board becomes the real board: its header folds away, its panel stretches to the size of the real board, and its 30 tiles fly one by one into the cells of the gold row (riding along with the sheet in the last stretch so they land exactly); then the other flights, the column labels and the clock flip in around them and the selected row lights up once. One board from start to finish, never two. The desktop capture leaves quietly: it shrinks a little and fades. Calm on purpose: one board, the only things that fly are its own tiles. Off below 60rem and under reduced motion. Without the libraries the page simply scrolls.
- Character: calm; only state moves (the split-flap letters, the compass turn, the window shade, clouds in the window). One reveal at most; under reduced motion everything ends at once.
- How it works (`#flight`): scrolling flies flight.mp4 (19.8 s, a keyframe every 6 frames so it can seek) from gate to gate, with four legs filling under it. During Do your work a document window opens over the sky: it shows that Deskliner lives behind your windows, and it hides the time jump in the film. Fictional Kestrel Atlantic livery, never a real airline. On small screens the film loops; under reduced motion it is a still.
- The sky: five pictures of the same takeoff, blended by one 24-hour slider that starts at the visitor's own time. The hours match the app.
- The hero desktop is alive: cruise.mp4, 12 s of level cruise from the real app, looped without a seam, muted, 0.4 MB, loaded after the page. The still (cruise.webp) stays under reduced motion or data saving.
- The passport: cream paper with real ink colours; eleven stamps come down on arrival, any airport can be stamped. The 22 airports are the app's own list (AP).
- The logbook: the ranks and hours are the app's own (Captain at 40 h). If RANKS changes in the app, change `data-h` in index.html.
- The cabin windows share one sky and one wing; each shade is a slider you can drag or tap.
- The promo film (film.mp4, 33 s, with music) opens from Watch the film in the hero, in a dialog, with sound. It loads only on that click; Esc, the close button or a click outside closes and pauses it.
- Try it is a game, not a second film: live/land.html runs the real app's landing practice. The visitor takes the controls on final with Pull up / Push down (or the arrow keys) and gets a grade, a score out of 100 and a Fly again button. Watching is the film's job, doing is this section's job.

## Exports
`tokens.css` in this project. Tailwind, DTCG or shadcn blocks are added here on request, per `export-formats.md`.

## The 3D flight (the homepage since 29 December 2026)
The page is `docs/index.html`, its script, styles and textures live in `docs/3d/`. The earlier homepage is kept at `docs/classic.html` (not indexed). `docs/3d/index.html` only forwards. To go back: `git mv` classic.html over index.html, or the tag `site-voor-3d-hoofdpagina`.

One fixed three.js world, driven by scroll. Source in `site3d/src`, build with `npm i && npm run build` in `site3d/` (writes `docs/3d/app.js`, bump `?v=`).
- `main.js`: flight plan (FLY), camera (CAM), windows (SLOTS), render passes, scroll, sound. `sky.js`: colours per moment. `plane.js`: the airliner, modelled in code. `clouds.js`: volumetric clouds. `world.js`: ground, runways, city, frosted windows.
- Detail steps down by itself when frames take longer than 24 ms (`?q=0` best to `?q=4` lightest). No WebGL2 or reduced motion: the same words on a still page.
- Text is always real HTML. Left (phone: bottom) is darkened by day so it stays readable.
- Scroll has three clocks: `s` (scroll), `p` (flight) and `c` (the visit to the cabin, where the flight pauses). `cabin.js` is the seat and the laptop; the screen is `docs/live/laptop.html`, the real app in a frame laid exactly over it.
- `trace.js`: per-pixel ray traced reflections on paint and metal (hull, engines, wings, clouds, runway, sky). Off from detail level 3.
- Photo mode: orbit, four places, a sky slider, saves 2560x1440 and 1170x2532 with the mark.
- The page after the landing is copied from `docs/index.html` by `site3d/after.py`; its styles are `style.css` scoped to `.after`.
- Around the cabin the camera never jumps: the flight eases to a stop (`EASE`), the cabin hangs behind the camera, and the big move to the sunset side happens while you sit (offset on `CAM`). Lamps are dimmed, not removed, and every material is built behind the loader.
- `makeAirport`, `makeSkyline`, `makeTrails` in `world.js`; mountains and moon are drawn in the sky shader. Trails are drawn after the clouds, with their own depth test.
- Pointer: hull, wings and tail are cut into panels (`panels()` in `plane.js`); up to eight touches (`uHits`) lift them over a gold frame. On the wet runway the pointer leaves rings (`uRip`). Both live in `feel()` in `main.js`, work on touch as a tap, and stop in the cabin.
- Click an engine (`startEngine` / `engineShow` in `main.js`): 6.2 s, spool up, cowling doors open on their top hinge, the core spreads, everything shuts, then jet, rings (`makeBlast`) and a wave of hull panels. Text and bars step aside with the class `show`; scrolling ends it early. Works in photo mode when you click without dragging.

### Motion round (29 December 2026)

- Opening (`boot` in `main.js`, 5 s): dark airport, runway and terminal lights in order, cabin wave, landing lights, then the text. Any wheel, key or tap speeds it up. `?nointro` skips it.
- Take-off: nose dip, wheel pistons, wing flex, flaps, each gear leg with its own doors. Landing: spring on touchdown, spoilers, reverse thrust spray (`makeReverse`).
- Cloud passage: `uAir` in the final pass (wisps, lens drops, short soft flash).
- Headlines (h1, h2 in the flight only) turn like a departures board (`flap`). The `aria-label` holds the real text.
- Clicks: tail = paint wave to the next app livery (`repaint`, `LIV`), sky = lightning (`lightning`, `makeBolt`), gold mark after landing = fireworks (`uBurst`), engine = engine show. No real airline liveries.
- Reduced motion or no WebGL2: none of this runs.
- Clicks, second set: hull in the air = barrel roll with two vapour ribbons (`barrel`, `makeRibbon`; `rollAt` and the shader's `A()` must stay equal), hull on the ground = wave through the cabin lights (`cabinWave`), runway = ring of light over the wet surface and the runway lights (`runwayWave`, `uWv`). The hull tooltip shows until it has been used once. A roll finishes five times faster when the visitor scrolls into the cabin or near the ground.
- Engine: opens and stays open (`en.hold`) with a name on each part (`#engparts`, `engineLabels`). Click, Escape, Enter or space closes it (`release`) and the bang follows; scrolling away closes it fast.
- Weather (`weather`, `weatherDraw`, `makeWeather`): clear, rain, snow, from the header button and photo mode. It only exists below the clouds, except in photo mode. Snow settles on the ground (`uSnow`), rain makes rings in the puddles (`uRain`). Phones have it in photo mode only.
- Finds: seven click effects, kept in `localStorage.dsk3d`. All seven unlock the gold livery (`GOLD`, `LIV[3]`). The counter on the flight plan stays hidden until the first find.
- Sunset (`DAY` .68 to .80): gold and orange under blue. No pink or purple.
- Gold livery: the whole aircraft becomes polished gold (`uGA`, `uGB`, `lvG`, `lvC` in `trace.js`), with the name in dark bronze. Without ray tracing it mirrors the sky only.
- Landing gear: the piston (`pis`) belongs to the leg, never to the wheel group, because that group spins.
- Name on the hull (`P.write`, `nameIt`): 16 characters, typed in photo mode or from "Put your name on it" after the landing, kept in `dsk3d.n`. `?for=Name` carries it in a link and shows one line in the hero. The text only ever goes through `textContent` and canvas.
- Northern lights (`uAur`, `uAst` steps in `makeSky`): only with full night, gone under bad weather. Green to teal, never purple.
- Loading: every shader starts compiling at the same time before the first frame. Add new full-screen passes to that list.
