# CODEBASE.md — map for future-you (and for an AI helping you)

No build step, no framework. Plain scripts loaded in order by `index.html`. Everything hangs off one global, `window.SC`.

## Reading order (easiest first)
1. `content/site.js` — plain data. Name, nav, hero.
2. `content/gallery.js` — the gallery list. Each piece = `{id,title,art,tag,note}`; hidden ones add `locked:true,hint` and optionally `secret:'words'`.
3. `assets/js/custom-art.js` — where your own art goes (a small function).
4. `assets/js/fields.js`, `fields-extra.js` — worked art examples. An art is `c => density 0..1`.
5. `assets/js/gallery.js` — a small app: state, render list, select/morph, unlock (saved in localStorage `sc.unlocked`).
6. `assets/js/shell.js` → `eggs.js` → `demo-stranger.js` — the terminal and its hidden commands.
7. `assets/js/app.js` — fills the page from content, modes, routing, keys.
8. `assets/js/engine.js` — the canvas ASCII renderer. Touch last.

## Load order (index.html)
content/*.js → engine → fields → fields-extra → custom-art → intro → app → gallery → shell → eggs → demo-stranger

## Glossary
- **art** — function of one character cell, returns brightness 0..1. Registered as `SC.art.name`.
- **cell fields (`c`)** — `x,y` (aspect-corrected, y −1..1), `u,v` (0..1), `i,j` (column,row), `C,R` (grid size), `t` (seconds), `dx,dy` (cell size in x/y units), `ar` (half-width in x units). Set `c.acc=true` for accent colour, `c.chr='X'` to draw an exact character.
- **mount** — `SC.mount(canvas, artOrName, opts)` starts animating a canvas (only while visible).
- **FX** — `SC.FX={noise,speed}` global effects used by eggs.
- **mode** — `data-mode` on `<html>`: light | dark | red. Colours are CSS variables at the top of `style.css`.
- **egg** — a shell command registered in `SC.eggs`. **secret** — a no-code egg set in `gallery.js` content.

## Where to change what
| I want to… | Edit |
|---|---|
| change text | `content/*.js` |
| add a gallery piece | `content/gallery.js` (+ art in `custom-art.js` if new) |
| add a hidden piece unlocked by a word | `content/gallery.js` with `secret:'word'` |
| change colours / sizes | `assets/css/style.css` (top blocks) |
| remove the Stranger Things demo | delete `assets/js/demo-stranger.js` and its `<script>` line |

## Asking an AI to change things
Say which page and what you want in plain words. Ask it to name the files it touched. Content requests should only touch `content/`; look requests only `style.css`; art only `custom-art.js`. If it wants to edit `engine.js` or `app.js`, ask why. Always keep a copy of the folder before a big change.
