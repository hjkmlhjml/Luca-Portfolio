# Luca Portfolio

One-page portfolio for Luca Shapiro, a computer science student at Baruch College looking for an entry-level software engineering role.

Live site: https://hjkmlhjml.github.io/Luca-Portfolio/

## What this is

A single static page: plain HTML, CSS, and a small JavaScript file for the light/dark theme toggle, phone copy button, and active section highlight in the nav. No build step, no framework, no package installs, and no external network requests. Fonts are self-hosted.

## Files

- `index.html` — all page content (text, links, and small inline SVG marks and dividers)
- `tokens.css` — colours, fonts, spacing, radius, and both light and dark theme values
- `styles.css` — layout and component styles (uses the variables from `tokens.css`)
- `main.js` — light/dark theme toggle (remembers the choice), copy phone number button, and active section highlight
- `assets/fonts/` — WOFF2 font files plus the SIL Open Font License texts
- `assets/favicon.svg` — the site icon (the same monogram appears inline in the header and footer)
- `assets/CREDITS.md` — where every asset came from and its licence

## First-time setup (clone and run locally)

You need Git installed. Nothing else is required.

1. Open a terminal and pick a folder, for example:
   `cd ~/Projects` (create it with `mkdir -p ~/Projects` if it does not exist)
2. Clone the repo:
   `git clone https://hjkmlhjml.github.io/Luca-Portfolio/
3. Go into the folder:
   `cd Luca-Portfolio`
4. Open the page in your browser:
   - macOS: `open index.html`
   - Windows: `start index.html`
   - Linux: `xdg-open index.html`

Or serve it over a local web server (closer to production):

`python3 -m http.server 8000`

Then visit http://localhost:8000 in your browser. Stop the server with `Ctrl+C`.

## Making edits

1. Open `index.html` in any editor (VS Code is fine). Text in the page lives between the HTML tags.
2. Change colours, fonts, and spacing in `tokens.css`. Dark-theme values are in the `:root[data-theme="dark"]` block and the `prefers-color-scheme: dark` block below it — update both if you change a semantic colour.
3. Change layout and component styling in `styles.css`.
4. Refresh the browser to see changes. If you served it locally, just refresh; no rebuild is needed.

If you edit `styles.css` or `main.js` and the live site still shows the old version after deploying, bump the `?v=` number on those links near the top of `index.html` (for example `styles.css?v=4` to `styles.css?v=5`) to force browsers to fetch the new file.

### Editing checklist

- Keep text plain and specific. No emojis, no fake statistics, no invented testimonials or projects.
- Do not publish Luca's street address. Contact details on the page are New York, NY and (347) 971-1625.
- Do not centre everything; the page is left-aligned on purpose.
- Do not add drop shadows, gradients, pill-shaped labels, or rounded capsule buttons.
- Keep the page to one focus. If you add something big, remove something else.
- Use fonts already in the project (Public Sans and JetBrains Mono). Do not link external fonts.
- If you add an image, put it in `assets/` and record its source and licence in `assets/CREDITS.md`.
- Check the page at a phone width (around 390 px) and in both light and dark themes.

## Publishing (deploy)

The site is hosted for free on GitHub Pages and deploys automatically from the `main` branch. There is no separate build command and no deploy step.

1. Make your edits.
2. Check what changed: `git status` then `git diff`
3. Stage and commit:
   `git add -A`
   `git commit -m "Describe the change in plain words"`
4. Push to GitHub:
   `git push`

GitHub Pages rebuilds in about 1–2 minutes. Refresh https://hjkmlhjml.github.io/Luca-Portfolio/ to see it live. If you do not see the change, wait a minute and hard-refresh the browser; if it still looks old, bump the `?v=` number on the CSS and JS links in `index.html` and push again.

### If you do not have write access to the repo

1. Fork the repo on GitHub (use the Fork button on the repo page).
2. Clone your fork instead: `git clone https://github.com/<your-username>/Luca-Portfolio.git`
3. Create a branch: `git checkout -b my-change`
4. Commit and push as above, then open a Pull Request on the original repo.
5. Ask Patrick to review and merge it. Merging to `main` publishes it.

## Checking a change before pushing

If you have the AI Rules repo cloned next to this one, run the policy check (optional, used during review):

`bash ../hjkmlhjml-Agent-Standards/configs/ci-policy-check.sh`

## Where things live

- Page content: `index.html`
- Theme colours and fonts: `tokens.css`
- Layout and component styles: `styles.css`
- Theme switch, copy button, and nav highlight behaviour: `main.js`
- Asset notes: `assets/CREDITS.md`

## Common tasks

**Change the orange accent colour:** open `tokens.css`, edit `--color-orange-700` (light theme) and `--color-orange-300` (dark theme), and make sure the dark button text (`--accent-contrast`) still has enough contrast. The favicon and the small inline monogram in `index.html` use the same orange fills, so update those hex values too.

**Add a section:** copy an existing `<section class="section wrap" ...>` block in `index.html`, give it a new `id`, add a link in the header `<nav>`, and write new content inside. Keep the nav labels short so all four stay on one row on a phone.

**Add a link to the contact section:** edit the `<div class="contact-band">` in `index.html`. Use a full `https://` address for outside links.

**Change the page title or description:** edit the `<title>` and `<meta name="description">` tags near the top of `index.html`.

## Privacy note

The street address from the source resume is deliberately not published. Contact details on the page are New York, NY and (347) 971-1625.

## Need help?

Ask Patrick, or open an issue on the repo. A useful issue includes what you tried, what you expected, and what happened instead.
