# CHANGELOG

Versions: `v2.0` is the old multi-page site (October 2025). `v2.1` is the SPACECONNECT redesign. Small updates (about every 3 to 4 months) bump the last number (`v2.2`, `v2.3`); the big yearly redesign bumps the first (`v3.0`).
Every release is also a git tag and a GitHub Release, so any version can be restored.

## v2.1 — 2026-12-16 · SPACECONNECT redesign
- New design: dark by default (light optional), fluid sizing, smooth motion, window-style panels.
- Home: ASCII hero figure, ASCII gallery (20 visible, 10 hidden pieces), research / projects / writing sections with empty states, About card, yearly rewind strip.
- Intro plays once per browser (`play intro` in the shell replays it). Tagline: "science is my art".
- Pages: About (card, facts, animated ASCII timeline, yearly rewind), FAQ, Connect, Settings, Support (payments not open yet), Library, Setup & equipment, Fitness, Hobbies.
- Settings: language (English / Arabic with full right-to-left layout), theme, accent colour, ASCII speed, reduce motion.
- Shell and easter eggs, including the demo-only Stranger Things theme (generic, deletable: `assets/js/demo-stranger.js`).
- Added `404.html`, `robots.txt`, `sitemap.xml` and page description tags.
- Replaces v2.0. Old pages (Articles, Research, Github, Socials ...) are gone from the live site; v2.0 stays available as a tag.

## v2.0 — 2025-10 · old multi-page site
- Original HTML/CSS pages (Updates, Articles, Tech equipment, Library, Workouts, Sports, Documentaries, Hobbies, Socials, Food menu, Settings, Github, FAQ, Support, Research, Projects). Kept in the repo as the `v2.0` tag.

## Next
- v2.2: payments (Support page), ORCID, more entries (see `docs/LATER.md`).
- The annual redesign: see `docs/NEXT-ANNUAL-UPDATE.md`.

## Concept (not released) — sand redesign draft v0.1, 2026-12-15
- Sand particle intro and scenes (dunes + ringed planet, DNA helix, galaxy, light curve). Kept in `docs/concept-sand/`.

## Concept (not released) — sand redesign draft v0.3, 2026-12-15 — REJECTED
- Full draft with letter grains, hybrid scroll, shell, gallery and footer creature. The owner did not like it ("so bad"), so the preview was rolled back to v0.2. The v0.3 zip was sent to the owner; it is not in the repo.
- Lesson: ask more about look and feel before building a full draft. Do not touch the live site or the home build.
