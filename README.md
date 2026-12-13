# Mahmoud Hazem — portfolio

A static, hand-written portfolio. One HTML file, one CSS file, one small JS file, and an `assets/` folder. No build step, no framework, no trackers, no cookies. It works from a plain file, from GitHub Pages, from Cloudflare Pages, or from any static host.

```
portfolio/
├── index.html
├── README.md
├── assets/
│   ├── styles.css
│   ├── script.js
│   ├── favicon.svg
│   ├── og.png          ← link preview image (already generated)
│   ├── portrait.jpg    ← add your photo here (head and shoulders)
│   └── avatar.png      ← add the circular header avatar here
└── tools/
    └── og.html         ← the page that renders og.png
```

## Before publishing: the photo

Save the head-and-shoulders photo as `assets/portrait.jpg` (portrait crop, roughly 4:5, 800×1000 px or larger, under ~500 KB) and the round version as `assets/avatar.png` (square, 512×512, head centred). Nothing else to change: the page picks both up automatically. Until they are there it shows a clean "MH" monogram, so it never looks broken.

Optional: the contact email `hoda01096332478@gmail.com` appears twice (the "Send an email" button and the address in the contact panel). Search and replace if it ever changes. The LinkedIn URL is in the contact panel and is set.

## What is on the page

- **Hero** — name, one-line position, a portrait card, three facts, and a dot field that follows the pointer (canvas, a few hundred dots, no library).
- **01 Selected work** — TBD and Voice Left, each with what it does, the design decisions worth reading, the measured numbers, the stack, the licence and the links; then the two product sites he built, as their own entry.
- **02 Inside the build** — two hand-drawn SVG diagrams: the Voice Left audio pipeline end to end, and TBD's path from signal to action with the acting switched off.
- **03 How I build** — three rules, in the same voice as the projects.
- **04 About** — three paragraphs and a grouped toolbox.
- **05 Contact** — email button, copy-address button, GitHub, LinkedIn.
- **Bilingual** — the العربية / English button switches the whole page, including right-to-left layout and an Arabic font. The choice is remembered in `localStorage`.
- **Motion** — scroll reveals, a scroll-progress line, active-section nav, animated diagram dashes, the pointer-reactive dot field, and a slow technology ticker. All of it switches off under `prefers-reduced-motion`.
- **Accessibility** — skip link, visible focus rings, real landmarks, labelled diagrams, print styles.

Everything the page claims about TBD and Voice Left comes from the public repos and their own sites: platform lists, stack, licences, and the measured figures (20.9 MB idle, 0.0% idle CPU, 56.6 MB/s scan, 372 tests, commit cbef17c; 111 ms added, 3.7–6.8 ms per 10 ms, 0 network requests).

## Publish on GitHub Pages

The free `username.github.io` site is the simplest route.

```bash
# from inside this folder
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/Mahm0udhazem/mahm0udhazem.github.io.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save.** The site goes live at `https://mahm0udhazem.github.io` in a minute or two.

To keep it in a normal repo (for example `portfolio`), push it there and set Pages to the same branch. The site then lives at `https://mahm0udhazem.github.io/portfolio/`.

### Custom domain later

1. Buy the domain.
2. Add a file named `CNAME` in this folder containing just the domain, for example `mahmoudhazem.is-a.dev`.
3. In the domain's DNS, point `A` records at `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (or a `CNAME` record to `mahm0udhazem.github.io` for a subdomain).
4. Settings → Pages → Custom domain → enter it → tick **Enforce HTTPS**.
5. Update `<link rel="canonical">` and the `og:` URLs in `index.html` to the real domain.

## Editing the words

All English copy lives in `index.html`. The Arabic copy lives in the `AR` object at the top of `assets/script.js`. Both use the same `data-i18n` keys, so if you change an English sentence, change the Arabic one with the same key in that object.

## Regenerate the link preview

```bash
google-chrome --headless=new --window-size=1200,630 \
  --screenshot=assets/og.png tools/og.html
```

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly also works; a local server just matches the real hosting more closely.
