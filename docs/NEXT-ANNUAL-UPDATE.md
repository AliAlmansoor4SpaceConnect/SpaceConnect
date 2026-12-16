# The annual big update — notes (written 2026-12-15)

Goal: once a year, on the same date, ship a redesign. Some elements stay; the interface itself changes.

## Why
A non-programmer friend found the site cluttered. Keep the depth, but the first impression must be calm.

## The ideas (from the owner)
1. **A different intro with a seamless transition.** More modern and professional. No separate overlay that vanishes: the intro should *become* the page.
2. **Less on the home page.** Shorter everything. Fewer and smaller graphs. Anything that looks cluttered is removed.
3. **Sand theme.** ASCII symbols or dots that settle into shapes, like sand, and shape the whole site (background, transitions, hero, section headers). To be explored.
4. **Keep some of the past:** Cascadia type, the shell, the gallery and its hidden pieces, the footer creature, the light/dark/red themes, the orbit-and-cursor logo idea.
5. Add new things if needed.
6. Keep every version, so next year's change is visible against this year's.

## Suggestions to explore
- **A 5-second test.** Show the home page to a non-programmer for five seconds. They should be able to say who you are, what you do, and where to click. If not, cut more.
- **One idea per screen.** A short hero (one sentence, one picture), then one featured item per section, with "see all" for the rest. Progressive disclosure instead of everything at once.
- **One featured graph, not four.** Keep the gallery as the home of the ASCII art, and keep the rest of the pages quiet.
- **Sand engine.** Particles (dots and characters) that fall, settle into a logo or portrait, and drift when the cursor passes. The same canvas runs the intro, the hero and the section transitions, so nothing "cuts".
- **Intro as a transition.** Sand falls, forms SPACE and CONNECT, then collapses into the page's background texture while the real content fades up. About 3 seconds, skippable, and shown once per visit.
- **"Plain mode" toggle.** A switch that turns the ASCII art down to static, calm images. It's for visitors who just want your work, and it doubles as a reduced-motion fallback.
- **Clear navigation for newcomers.** A short "Start here" with three paths: Research, Projects, Contact.
- **Performance and accessibility.** Adaptive particle counts on phones, `prefers-reduced-motion` support, keyboard access, a readable contrast check.
- **Keep the hidden things hidden.** Easter eggs are for people who explore. They shouldn't take space from the main message.

## Process
1. Branch `redesign-2027`. Copy `index.html`, `assets/`, `content/` into a new `v2027/` working folder. Don't touch the live site.
2. Mock the intro and the sand engine first (these are the riskiest parts).
3. Test with friends on phones.
4. Merge on the annual date, tag `v2027.1`, write the changelog.

---

## Decisions after the first draft (2026-12-15, sand concept v0.1)
Draft: `docs/concept-sand/` (preview: https://claude.ai/artifact/EM6QJqmr1VW5FwvAdUYJQ6, owner-only).

| Topic | Decision |
|---|---|
| Sand | **Letters as grains**: every grain is an ASCII character (v0.1 only had a few as accents) |
| Intro | Keep: sand pours into SPACECONNECT, then becomes the page |
| Mood | Calm, clean and readable for anyone, with an artistic, scientific theme. Keep the current rich colours (warm paper + terracotta; night + gold) |
| Keep from the old site | The shell and commands, the gallery with hidden pieces, the footer creature and the red theme |
| Font | Keep Cascadia, add a refined display face for headings only. Don't change it much |
| Home page | Just the essentials: headline, one line, two buttons |
| Scrolling | Hybrid: snapping scenes on the home page, free scroll on content pages |
| Sand shapes | Astronomy, biology and medicine, computer science and AI, plus a second logo (to be supplied) |

## Open items
- Second logo supplied: the Project AXIOM constellation (five stars, four lines). In the draft it is a sand scene. Still to decide where it lives in the final design.
- Next draft (v0.2): letter grains, display heading font, hybrid scrolling, shell + gallery + footer creature + red theme brought in, mobile polish.
- Still to decide: the display heading font, how the gallery fits the home page, where the shell lives (key only, or a visible button).

## v0.3 outcome (2026-12-15): rejected
The owner disliked the full draft. The concept preview was rolled back to v0.2. Nothing from v0.3 is decided, so the decisions table above (letter grains, display heading font, hybrid scroll, etc.) is **to be re-confirmed** when the owner returns.

## Saved idea for the intro
**"science is my art"** — a possible line for the intro. (Owner's wording, 2026-12-15.)

## When the owner returns
Start from questions, not a build: ask what exactly felt wrong (look, density, grains, colours, fonts, scrolling), show small single-idea sketches first, and keep the live site and the home build untouched.

## Do later (homepage change, after all pages are done)
- **Default theme = dark.** First visit should open in dark mode (easier on the eyes). Light stays as an option, and the saved choice still wins on return visits. Settings page should hold the toggle.
