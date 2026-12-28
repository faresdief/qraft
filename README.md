# Qraft

A quiet QR studio: a small static site that turns a link, a Wi-Fi network, text, an email, a phone number or an SMS into a styled QR code you can download as PNG or SVG.

- Light, cool-toned interface built on Apple-ish design principles: one accent color, generous spacing, system typography.
- Arabic and English, with a real RTL layout and a language switch in the header.
- Dot and corner shapes, color presets, gradients, custom colors.
- Keyboard and screen-reader friendly: roving tabindex on the tab strip and the shape/color groups, labelled panels, a live region for status messages.
- Contrast guard, inverted-code warning, and a byte counter that stops you before a payload is too big for one code.
- Everything runs in the browser. No backend, no tracking, nothing uploaded.
- Pure static files, served with GitHub Pages.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## How it is built

- `index.html`, `styles.css`, `app.js` — the site, no build step.
- `qr-code-styling.js` — [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) v1.9.2 (MIT), vendored so the site works offline.
- `cairo-arabic.woff2` — Cairo Arabic subset (SIL Open Font License 1.1), loaded with `font-display: swap` after the system Arabic fonts.
- `og-image.png` — social preview image.

Third-party notices are in `LICENSE-third-party.md`.

## Encoding notes

- Text is encoded as UTF-8 bytes in byte mode, so Arabic, emoji and other non-Latin text decode correctly on phones.
- Error correction is level Q. Capacity is 1663 bytes; the counter in the preview shows where you are.
- Wi-Fi payloads follow the `WIFI:T:...;S:...;P:...;;` convention and escape `\ ; , : "` inside the SSID and password.
- SMS uses `SMSTO:number:message`, and switches to the `sms:` URI with a percent-encoded body when the message contains `:` or `;`, so nothing has to be escaped inside the text.

MIT licensed.
