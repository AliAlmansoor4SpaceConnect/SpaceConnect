# SETUP.md — put the site online

The site is plain static files (no build step), so any static host works. This guide uses **GitHub Pages**. Use it with your own custom domain, spaceconnect.blog.

## 0. Preview on your computer
Double-click `index.html`. Or, for a closer match to the real thing:
```
cd path/to/site
python3 -m http.server 8000      # then open http://localhost:8000
```
Phone on the same Wi-Fi: open `http://<your-computer-ip>:8000`.

## 1. Set your commit email (once)
GitHub → Settings → Emails: add and verify the new address, make it primary. To keep it private, tick "Keep my email addresses private" and use the `ID+username@users.noreply.github.com` address shown there.
```
git config --global user.name  "Your Name"
git config --global user.email "ID+username@users.noreply.github.com"
```

## 2. Put the files in a repo
Keep `index.html`, `assets/`, `content/` at the **top level** of the repo (not inside another folder).
```
git init
git add .
git commit -m "SPACECONNECT home page"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```
Tip: do this on a **test repo or branch first**, so the live site doesn't change until you are happy.

## 3. Turn on GitHub Pages
Repo → Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.
After about a minute the site is live at `https://<username>.github.io/<repo>/`.
Add an empty file named `.nojekyll` to the repo root so GitHub serves everything as-is.

## 4. Review with a friend
Send them the GitHub Pages link from step 3 (from the test repo or branch). They can open it on any phone or laptop. The preview inside Claude is private to you, so use this instead.

## 5. Use your own domain (spaceconnect.blog)
Do this only when you are ready to go live. It replaces whatever the domain points at now.
1. Repo → Settings → Pages → Custom domain: `spaceconnect.blog` → Save (this creates a `CNAME` file).
2. At your domain registrar's DNS settings, point the domain to GitHub Pages. GitHub's docs list the current addresses: https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
3. Wait for DNS to update (minutes to hours), then tick "Enforce HTTPS".

If the domain currently runs a blog on another platform, take a backup or export before changing DNS.

## 6. Updating later
Edit files in `content/`, then:
```
git add . && git commit -m "update" && git push
```
The live site updates in about a minute.

## Checklist before going live
- Open it on a phone: the top nav scrolls sideways, and the gallery and shell work by tap.
- Run through the shell commands once.
- Decide whether to keep `assets/js/demo-stranger.js`. To drop it, delete the file and its `<script>` line in `index.html`.
- Hard-refresh (or open in a private window) to check that Cascadia loads from `assets/fonts`.
