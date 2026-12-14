# SpaceConnect site template

No build step. All text comes from small files in `content/`. Edit, save, refresh.

    content/*.js  -->  assets/js/app.js  -->  index.html (in the browser)
    you edit           renders the page       upload the folder to any static host

## Quick start
1. Open `content/site.js`: set `name`, intro words, hero text.
2. Edit each file in `content/` (placeholders say what goes where).
3. Double-click `index.html` to preview.
4. Upload the whole folder to a static host (GitHub Pages, Netlify, Cloudflare Pages, or your current host).

## Pages and the file that controls each
| Page | File | Fields |
|---|---|---|
| Home | content/site.js -> hero | kicker, title, lede, meta, figures[{art,label,caption}] |
| Gallery | content/gallery.js | pieces[{id,title,art,tag,note,locked,hint,secret}] — the heart of the site |
| Nav, footer, name | content/site.js -> site | name, title, footer, nav |
| Intro animation | content/site.js -> intro | words[2], tagline |
| Research | content/research.js | areas[{id,label,title,art,note,items[]}] |
| Projects | content/projects.js | items[{title,status,desc,art,href}] |
| Writing + reader | content/writing.js | articles[{slug,date,title,tag,summary,art,body[]}] |
| About | content/about.js | paragraphs, facts, support |
| Elsewhere (extras) | content/elsewhere.js | links[{label,href}] |

Add an article: copy one block in `articles`, give it a unique `slug`; it opens at `#a-your-slug`.

## ASCII art
Built in: galaxy cell dna net lightcurve ecg plasma swirl orbits code wave hrmini.
Add your own in `assets/js/custom-art.js` (function returning density 0..1 per cell).

## Colours and type
Top of `assets/css/style.css`: `:root` (light), dark, red. Change `--acc` to re-tint.
Fonts: Cascadia Code + Cascadia Mono, bundled in assets/fonts (SIL OFL). No CDN needed.

## Shortcuts
`d` light/dark - backtick opens the shell - `?` shows which file each section comes from - `esc` closes.

## Demo-only easter eggs
Section B of `assets/js/shell.js` (marked DEMO ONLY). Delete that block for the real site.
In the demo: `stranger things`, `warp`, `bigbang`, `make coffee`, `sudo rm -rf /`, `11`, `creature`, and the Konami code. `secrets` counts, `hint` nudges.

## Before publishing
- Replace every placeholder (search content files for "Your", "Topic", "One or two").
- Remove the DEMO ONLY block if you want a clean shell.
- Check on a phone.
