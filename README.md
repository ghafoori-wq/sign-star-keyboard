# ⭐ StarSign Keyboard

> An offline-ready Progressive Web App that turns typed English into American Sign Language (ASL) visuals — built with accessibility first.

![PWA](https://img.shields.io/badge/PWA-offline--ready-ffd700)
![Vanilla JS](https://img.shields.io/badge/JavaScript-ES6%2B-f7df1e)
![License](https://img.shields.io/badge/License-MIT-8a2be2)

---

## What it does

StarSign Keyboard is a **two-page, full-screen, touch-friendly ASL keyboard** that lets you build a sentence and instantly see it translated into sign language visuals:

1. **Page 1 — Message Builder** — type or tap the physical keyboard, the on-screen QWERTY keyboard, the **5 quick-phrase preset slots** or the **100-word Chinese-style predictive suggestion bar** to assemble a sentence.
2. **Page 2 — Sign Language Output** — press *Show Signs* and the whole sentence is rendered as a **word-by-word timeline**, each word shown as a `Word ( signs )` pill.
3. **Glowing star separators** — every word is separated by a large glowing gold star (⭐) so the sequence reads unambiguously left-to-right.
4. **Unknown words are spelled out letter-by-letter** using `assets/a.png` … `assets/z.png`.
5. **Emotional words trigger live stickers** — a full-screen glowing sticker pops up automatically for *Hello, Thank You, Help, Yes, No, Happy, Love, Sorry* and *Emergency*.

### Feature highlights

| Feature | What it does |
|---|---|
| **Two-page ASL keyboard** | A Message Builder page and a full-width Sign Language Output page, connected by *Show Signs*. |
| **100-word Chinese-style predictive bar** | As you type, the bar (and the 5 preset slots) fill with prefix matches from the 100-word essential dictionary — tap one to insert it instantly, just like a Chinese input method. |
| **Glowing ⭐ star-separator timeline** | Each word is a pill separated by an animated gold star; *Previous / Play All / Next* step through the sentence at Slow / Normal / Fast speed. |
| **Photo OCR (Tesseract.js, offline)** | *Upload/Scan Photo* extracts text from a printed note or photo using Tesseract.js and drops it straight into the Message Builder. |
| **Read Aloud (TTS)** | *🔊 Read Aloud* speaks the English message out loud via the Web Speech API for hearing conversation partners. |
| **Voice to Sign** | *🎤 Voice to Sign* listens to spoken English and live-translates it into ASL signs as you talk. |
| **Offline PWA** | Installs to the home screen / desktop and works with zero network after the first visit. |

---

## Accessibility features

StarSign is designed for people who are Deaf or hard of hearing, and for anyone who communicates better with visual language:

| Feature | Detail |
|---|---|
| **Sign-language visualization** | Each letter/number key shows its ASL hand-sign image plus a plain-English description ("Fist with thumb alongside"). |
| **Word timeline** | The full sentence is laid out as a scrollable timeline with *Previous / Play All / Next* controls for step-through pacing. |
| **Letter-by-letter fallback** | Words missing from the dictionary are never dropped — they are spelled with individual sign images. |
| **Read Aloud (TTS)** | The *🔊 Read Aloud* button uses the Web Speech API to speak the English message out loud for hearing conversation partners. |
| **Voice to Sign** | The *🎤 Voice to Sign* button listens to spoken English and live-translates it into ASL signs as you talk. |
| **Screen-reader support** | Semantic HTML5, WAI-ARIA roles/labels on every interactive control, `aria-live` output region, and `:focus-visible` outlines. |
| **Reduced motion** | All animations collapse under `@media (prefers-reduced-motion: reduce)`. |
| **High contrast** | Gold-on-navy palette chosen for readable contrast on the dark theme. |
| **Photo-to-text** | *Upload/Scan Photo* extracts text from an image (OCR via Tesseract.js) so printed notes can be converted to signs. |
| **Keyboard shortcuts** | `1`–`5` quick phrases, `Esc` clears, `Ctrl+Enter` copies, `Alt+Enter` inserts a star. |

---

## Offline PWA support

StarSign is a genuine Progressive Web App that works with **zero network connection** after the first visit:

- **`manifest.json`** declares the app name, standalone display, theme colors and icon set (the neon `assets/logo.png` used as the installed app icon) so it installs to the home screen / desktop.
- **`service-worker.js`** pre-caches the entire app shell plus **all sign assets**:
  - `/assets/logo.png` (app icon / header logo)
  - `/assets/0.png` … `/assets/9.png` (numbers)
  - `/assets/a.png` … `/assets/z.png` (letters)
  - `/js/dictionary.js`, `js/app.js`, `js/keyboard.js`, `js/pwa.js`, `js/utils.js`
  - `index.html`, `css/style.css`, `manifest.json`
- The cache-first fetch strategy serves every asset from the local cache, so sign images, spelling and translation all keep working on a plane, in a tunnel, or with Wi-Fi off.
- A versioned cache name (`starsign-keyboard-v2`) means updated assets are picked up cleanly on the next visit while old caches are purged on activation.

> **Note on the old asset:** the original build referenced a single `/assets/Asl_alphabet_gallaudet.svg`. It has been removed from the cache list and replaced with the individual `0–9` and `a–z` PNG files actually used by the UI, which is what makes the offline experience complete.

### Install it

1. Open the app in Chrome, Edge or Safari (iOS 16.4+).
2. Click **Install App** (or *Add to Home Screen*).
3. Launch it from your home screen — it runs full-screen and offline.

---

## The Show Signs sequence

When you press **Show Signs**:

- The previous single-sign view is cleared immediately.
- Every word of the sentence is rendered side-by-side in order.
- Dictionary words (from `js/dictionary.js`) show their icon + category.
- Words not in the dictionary are spelled out letter-by-letter with `assets/[a-z].png`.
- A **large glowing gold star ⭐** sits between every pair of words.
- The first emotional word in the sentence triggers its live sticker.

Use **Play All** to walk the highlight across the sequence at your chosen speed (Slow / Normal / Fast), or step through with **Previous** / **Next**.

---

## How Kiro Was Used (Specs, Steering & Hooks)

This project was built **spec-first inside Kiro**. Three artifacts in the `.kiro/` folder drove every decision — **Steering**, **Specs** and **Hooks** — and they are committed here so the process is auditable.

### 1. Steering — `.kiro/steering/project-rules.md`

The steering file acted as the standing contract for every change. It directly shaped:

- **Technology stack** — the rules mandate *HTML5 + CSS3 + Vanilla ES6+ JavaScript, no frameworks*. Every feature here (timeline, stickers, dictionary matching) is hand-written vanilla JS with no dependencies.
- **Color palette** — the gold (`#ffd700`/`#ffed4e`/`#ffaa00`) on deep-space navy (`#0a0e1a`) theme, star-white accents and cosmic purple secondary all come straight from the "Design & Theme Rules" section.
- **UI & animations** — "glowing gold borders, smooth transitions, star twinkling, constellation-like animations" is why the star separators glow, spin and pulse, and why stickers float and pop.
- **Accessibility** — "Follow WCAG 2.1 AA" and "WAI-ARIA attributes" drove the ARIA labels, `aria-live` region, `prefers-reduced-motion` support and focus styles.
- **Assets usage** — the rules originally specified the Gallaudet SVG. As the keyboard was refined to per-letter PNGs, the asset list in the service worker was updated to match the files actually shipped so offline caching stays truthful.
- **PWA requirements** — the explicit checklist (service worker, manifest, install prompt, offline fallback) is what the `service-worker.js` and `manifest.json` implement.
- **File structure & code standards** — descriptive names, commented complex logic, and the existing folder layout (`css/`, `js/`, `assets/`) were preserved rather than restructured.

In short: the steering file was the contract; the offline asset list, the word-by-word Show Signs sequence, the live sticker overlays and this documentation were all made to satisfy it without disturbing the working keyboard UI.

### 2. Specs — `.kiro/specs/starsign-keyboard/`

Kiro's spec workflow (`requirements → design → tasks`) defined the feature set before code was written:

| File | What it captures |
| ---- | ---------------- |
| [`requirements.md`](./.kiro/specs/starsign-keyboard/requirements.md) | User stories with `WHEN … THEN` acceptance criteria for the 2-way ASL keyboard, the 100-word Chinese-style predictive bar + preset slots, the star-separator word boundaries, offline Tesseract.js photo OCR and Web Speech voice-to-sign. |
| [`design.md`](./.kiro/specs/starsign-keyboard/design.md) | Architecture: Vanilla JS modules, the CSS dark starry-night theme, the PWA Service Worker caching the app shell + all 36 sign assets, and the sticker/sequence rendering model. |
| [`tasks.md`](./.kiro/specs/starsign-keyboard/tasks.md) | The ordered implementation checklist, every step marked `[x]` as completed. |

This kept requirements, design and implementation aligned: each acceptance criterion maps to a task, and each task maps to code in `js/app.js`, `js/keyboard.js`, `css/style.css` or `service-worker.js`.

**How the spec drove the shipped features:**

- **Two-page ASL keyboard** — requirements defined the Message Builder → Sign Language Output flow; `buildSignSequence()` in `js/app.js` renders it.
- **100-word Chinese-style predictive bar** — the spec's predictive-input story is met by `js/dictionary.js` (100 essential words) feeding the suggestion bar and the 5 preset slots.
- **Glowing star-separator timeline** — the word-boundary requirement is implemented by the `.star-separator` stars inserted between `.word-item` pills.
- **Offline Tesseract.js photo OCR** — the photo-to-text story maps to `extractTextFromImage()` and the Tesseract.js CDN script in `index.html`.
- **Read Aloud + Voice to Sign** — the two-way communication story maps to `speakText()` (TTS) and the Web Speech `SpeechRecognition` voice-to-sign flow.
- **Offline PWA installability** — the PWA requirement maps to `manifest.json`, `service-worker.js` and the install prompt handling.

### 3. Hooks — `.kiro/hooks/sync-pwa-assets.kiro.hook`

An agent hook fires on **every source-file save** (`PostFileSave`, matched against the app shell, service worker, manifest, CSS and JS files). It asks Kiro to verify:

- **Offline PWA integrity** — every image and file listed in `service-worker.js`'s `ASSETS_TO_CACHE` (the app-shell files plus `assets/logo.png` and all `assets/*.png` for `0–9` and `a–z`) actually exists, and icons/manifest/service-worker registration are valid.
- **Accessibility rules** — ARIA labels/roles present, focus styles and `prefers-reduced-motion` respected, no frameworks introduced, palette within WCAG 2.1 AA.

It reports a short ✅/⚠️ checklist, so the PWA stays genuinely offline-ready and accessible as the code evolves.

---

## Project structure

```
sign-star-keyboard/
├── .kiro/
│   ├── steering/
│   │   └── project-rules.md     # Development rules that guided this project
│   ├── specs/
│   │   └── starsign-keyboard/
│   │       ├── requirements.md  # User stories + acceptance criteria
│   │       ├── design.md        # Architecture (JS, theme, PWA, offline assets)
│   │       └── tasks.md         # Completed implementation checklist [x]
│   └── hooks/
│       └── sync-pwa-assets.kiro.hook  # Save-triggered PWA/accessibility check
├── assets/                      # ASL sign images + brand logo
│   ├── logo.png                 # Neon hand-and-star logo (favicon, header, app icon)
│   ├── 0.png … 9.png            # Number signs
│   └── a.png … z.png            # Letter signs
├── css/
│   └── style.css                # Theme, keyboard, timeline & sticker styles
├── js/
│   ├── app.js                   # Main app logic, sequence builder, stickers
│   ├── dictionary.js            # 100 essential words → icons/categories
│   ├── keyboard.js              # Virtual keyboard helpers
│   ├── pwa.js                   # PWA helpers
│   └── utils.js                 # Shared utilities
├── index.html                   # App shell + inline sticker SVG symbols
├── manifest.json                # PWA manifest
├── service-worker.js            # Offline caching
├── README.md
└── LICENSE
```

---

## Running locally

Because the app uses a service worker, serve it over HTTP rather than opening `index.html` directly:

```bash
# Python 3
python -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>.

---

## Browser support

Modern Chrome, Edge, Firefox and Safari. Graceful degradation for older browsers (the `:has()`-based layout fallbacks keep the sequence usable, and missing Web Speech / OCR APIs surface friendly notifications).

---

## License

Released under the [MIT License](LICENSE).

Built for the **Kiroween Costume Contest** — space, stars, and sign language. ⭐
