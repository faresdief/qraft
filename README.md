# Qraft

A quiet QR studio: a small static site that turns a link, a Wi-Fi network, text, an email, a phone number or an SMS into a styled QR code you can download as PNG or SVG.

- Light, cool-toned interface built on Apple-ish design principles: one accent color, generous spacing, system typography.
- Dot and corner shapes, color presets, gradients, custom colors.
- Everything runs in the browser. No backend, no tracking, nothing uploaded.
- Pure static files, served with GitHub Pages.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## How it is built

- `index.html`, `styles.css`, `app.js` — the site, no build step.
- `qr-code-styling.js` — [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) (MIT), vendored so the site works offline.

MIT licensed.
