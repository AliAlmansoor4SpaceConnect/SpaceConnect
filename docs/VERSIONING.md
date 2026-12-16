# Keeping versions on GitHub

Scheme: `v2.0` = old multi-page site, `v2.1` = SPACECONNECT redesign. Small updates (about every 3 to 4 months): `v2.2`, `v2.3`... The big yearly update: `v3.0`.

**1. Tags and releases (restore any version).** After each upload:
```
git tag -a v2.2 -m "Short description"
git push origin v2.2
```
On GitHub: Releases -> Draft a new release -> choose the tag -> paste the matching entry from `CHANGELOG.md`. Attach the zip of that version if you want a download.

**2. Changelog.** Every change gets a line in `CHANGELOG.md`. Also change `version` in `content/site.js` (the small tag in the footer).

**3. The yearly redesign.** Use a branch (`redesign-2027`) and a Pull Request. The PR page then shows exactly what changed from the year before. Merge it on the annual date.

**4. Browse old versions.** In the repo, switch the branch/tag dropdown to `v2.0` to see the site as it was.

**5. Without the command line.** Releases -> Draft a new release -> type a new tag such as `v2.2`. GitHub creates it for you.
