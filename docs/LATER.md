# Things to come back to (after the site is finished)

## Links that could not be added yet
- **Zooniverse**: only the homepage (https://www.zooniverse.org/) was given. A profile link looks like `https://www.zooniverse.org/users/<username>`. Its card is already on the Connect page as "Coming soon"; in `content/connect.js` replace `soon:true` with the `url`.
- **arXiv**: the link given (`https://arxiv.org/user/`) is incomplete. It needs the author page, usually `https://arxiv.org/a/<name>` or `https://arxiv.org/user/<id>`. Its card is already on the Connect page as "Coming soon"; replace `soon:true` with the `url`. Note: an arXiv author page only exists once you have submitted a paper.
- **GitHub and Hugging Face** were added as given (`AliAlmansoor4SpaceConnect`). They could not be opened from the build environment, so open both once to confirm they load.

## Contact
- **Email**: currently `ali.almansoor.cs@gmail.com`. If it moves to Zoho, change `user` and `host` in `content/links.js`.

## Pages
- **Support page** (last page): then add its link to the FAQ answer "Can I support your work?" and the About page QR/support block.
- **Yearly rewind**: add each PDF to `assets/rewind/` and one line in `content/about.js`.
- Remaining Elsewhere pages: Library, Setup & equipment, Fitness, Hobbies.

## Decisions still open
- Keep or delete `assets/js/demo-stranger.js` (generic Stranger Things demo) before the final site.
- Project AXIOM: whether and how it appears on the site.
- Profile picture for the About page (`about.js` -> `image`).
- Future-update pipeline and the easy "add my stuff" workflow: only after you say "we finished".

## Fitness
- Sports are left out on purpose. To add them later: add `'Sports'` to `categories` in the `fitness` block of `content/collections.js` and add items with `category:'Sports'`.

## Still needed from you (for the recap)
- **ORCID iD**: needed for the Connect page and the About/research side. Format: `https://orcid.org/0000-0000-0000-0000`. Register free at orcid.org if you do not have one. Add it to `content/connect.js` (group "Code and research") and `content/links.js`.
- **Payment provider** (most important): decide which provider to use, then paste the three payment links (5, 10, 15) into `content/support.js` -> `tiers[].url`. See `docs/PAYMENTS.md` for the options and the steps.
- Zooniverse profile URL and arXiv author page URL (cards are on Connect as "Coming soon").
- Zoho email (if it replaces Gmail): two lines in `content/links.js`.
- Check the Arabic text (`content/ar.js`) with your own eyes.
- Decide: keep or delete `assets/js/demo-stranger.js`; Project AXIOM on the site; profile picture; real Library / Setup / Fitness entries.
- Check the Hugging Face and GitHub (AliAlmansoor4SpaceConnect) links open correctly.
