# StarSign Keyboard — Design

**Spec:** `starsign-keyboard`
**Related:** [requirements.md](./requirements.md) · [tasks.md](./tasks.md)

This document records the architecture that satisfies the requirements: a dependency-free
Vanilla ES6+ app, the dark starry-night theme, the PWA service worker, and a fully offline
sign-asset set. It is descriptive of what is actually shipped in this repository.

---

## 1. High-level architecture

```
┌───────────────────────────────────────────────────────────────┐
│                         index.html (app shell)                │
│  Header · Text Input · Sign Language Output · Keyboard Footer  │
│  Full-screen sticker overlay + inline SVG symbol defs          │
└───────────────▲─────────────────────────────▲─────────────────┘
                │ DOM / events                │ DOM / events
        ┌───────┴────────┐            ┌────────┴─────────┐
        │    js/app.js   │            │  js/keyboard.js  │
        │  main logic    │            │  keyboard helper │
        │  sequence      │            │  + standalone    │
        │  stickers      │◄── CustomEvent ── typing path │
        │  suggestions   │   starsign:text-changed       │
        └───┬────────┬───┘            └─────────┬────────┘
            │        │                          │
   ┌────────▼──┐ ┌──▼─────────────┐   ┌─────────▼─────────┐
   │dictionary │ │ pwa.js/utils.js│   │  service-worker.js│
   │ 100 words │ │ install prompt │   │  offline caching  │
   └───────────┘ └────────────────┘   └───────────────────┘
                                        cache: app shell +
                                        assets/[a-z0-9].png
```

### Modules

| Module | Responsibility |
| ------ | -------------- |
| `js/app.js` | App state, text insertion, dictionary suggestions, horizontal **Sign Language Sequence** builder, word timeline controls, full-screen emoji stickers, photo OCR wiring, speech, quick preset slots. |
| `js/keyboard.js` | Standalone virtual keyboard path; builds keys with large sign images and dispatches `starsign:text-changed` so the five quick slots stay synchronised with `app.js`. |
| `js/dictionary.js` | The 100-word everyday dictionary (`getAllWords`, `searchWordsByPrefix`) — each entry `{ word, icon, category }`. |
| `js/pwa.js` | Install prompt / PWA lifecycle helpers. |
| `js/utils.js` | Shared small helpers. |
| `service-worker.js` | Pre-caches the app shell plus all 36 sign images; cache-first fetch with network fallback. |

### Data flow

1. A key tap, physical keystroke, preset slot, suggestion or OCR result all funnel through a
   single insertion path in `js/app.js` (`insertText`).
2. Insertion fires the textarea `input` event → `handleTextInput` → `updateWordSuggestions`
   and `updateQuickSlotsFromInput`.
3. Quick-slot re-filtering also listens to the `starsign:text-changed` CustomEvent so the
   `js/keyboard.js` path behaves identically.
4. **Show Signs** calls `buildSignSequence`, which analyses each word, places glowing `⭐`
   separators between words, and appends a *Word ( signs )* pill per word into the
   horizontal `.sign-sequence` row.
5. Emotional words found in the sentence (or during **Play All**) enqueue a sticker that is
   rendered as a 150 px HTML emoji in the fixed overlay.

---

## 2. Layout & visual design

* **Theme:** dark starry-night — deep navy `#0a0e1a` base, gold `#ffd700` → `#ffaa00`
  primary, cosmic purple `#8a2be2` secondary, star-white accents, implemented with CSS
  custom properties in `:root` (`css/style.css`).
* **Background:** two fixed SVG-noise layers (`.stars`, `.twinkling`) drift and twinkle.
* **Keyboard:** CSS Grid, `repeat(10, 1fr)` for numbers/QWERTY rows, larger keys
  (`min-height: 84px`, `aspect-ratio: 1/1`) so each hand sign `<img>` can render sharp at
  **64×64 px** (`object-fit: contain`, `border-radius: 10px`, `background: #f8fafc`,
  `padding: 3px`) directly in the key — no shrinking circular wrapper.
* **Sign Preview:** flex column inside `.sign-image-container`; the 120 px preview image sits
  above and the **Sign Preview** label below it, so the text never overlaps the image.
* **Quick-word slots:** five `.number-key` buttons below the keyboard, each showing a large
  distinct 32 px emoji and its label (`👋 Hello`, `🙏 Thank you`, `🆘 Help`, `👍 / 👎 Yes/No`,
  `❤️ I love you`).
* **Sign Language Sequence:** a horizontal, wrapping flex row (`.sign-sequence`) of
  `.word-pill`s separated by animated `.star-separator` stars. Each pill stays on one line:
  `Word ( sign … sign )`.
* **Stickers:** fixed overlay, radial halo, `stickerPopIn` spring animation, a 150 px emoji
  with layered drop-shadow glow for a 3D feel.

### Animation system

Gold glow pulses (`pulse-glow`, `subtle-glow`), star twinkle (`twinkle`), star sparkle
(`starGlow`), word slide-in (`wordSlideIn`), sticker float/pulse (`stickerFloat`,
`stickerPulse`) and the spring pop-in (`stickerPopIn`). All are disabled under
`@media (prefers-reduced-motion: reduce)`.

---

## 3. PWA & offline strategy

* **Manifest** (`manifest.json`): name, icons, display/standalone, theme color `#0a0e1a`.
* **Service worker** (`service-worker.js`):
  * `CACHE_NAME = 'starsign-keyboard-v2'`.
  * Pre-cache list = app shell (`/`, `index.html`, `css/style.css`, `manifest.json`,
    `js/*.js`) **plus** every sign image generated programmatically
    (`assets/0…9.png` and `assets/a…z.png`).
  * `install` → `cache.addAll` + `skipWaiting`; `activate` → delete old caches +
    `clients.claim`; `fetch` → cache-first, fall back to network, then to `/` for
    navigations.
* **Result:** once installed, the keyboard, all signs and the sequence output work with no
  network. Photo OCR (Tesseract.js) is the only feature that benefits from a connection and
  fails gracefully when it cannot load.

---

## 4. Accessibility design

* ARIA roles/labels on keyboard (`role="application"`), keys (`aria-label` per letter),
  the output region (`aria-live="polite"`), the sticker dialog (`role="dialog"`) and every
  button.
* `:focus-visible` outline using the gold accent; `prefers-reduced-motion` guard.
* Colour contrast kept within WCAG 2.1 AA by using light text on dark panels and bright
  gold accents for emphasis only.
* Decorative emojis/stars marked `aria-hidden="true"`.

---

## 5. Key decisions & trade-offs

* **Vanilla only** — no framework; keeps the bundle tiny and offline-friendly, per the
  steering rules.
* **HTML emoji stickers instead of SVG `<text>`** — HTML emoji render in full colour on all
  browsers, whereas SVG `<text>` emoji often render monochrome; the overlay is sized to the
  emoji, so the picture stays crisp and "3D-glowy".
* **Single insertion path** — app.js and keyboard.js both converge on one event contract
  (`starsign:text-changed`) so the quick slots can never drift from the textarea.
* **Asset list kept truthful** — the service worker caches exactly the PNGs that exist
  (`a–z`, `0–9`) rather than a hypothetical SVG, keeping offline mode honest.
