# StarSign Keyboard — Implementation Tasks

**Spec:** `starsign-keyboard`
**Related:** [requirements.md](./requirements.md) · [design.md](./design.md)

All steps below are **completed** and verified in the shipped codebase. `[x]` marks done.
Tasks are grouped by the requirement they satisfy.

---

## Foundation

- [x] Create the PWA app shell in `index.html` (header, text input, sign output, keyboard footer, sticker overlay, inline SVG symbol defs).
- [x] Define the dark starry-night theme with CSS custom properties in `css/style.css` (gold/navy/purple palette, spacing, radii, shadows, transitions).
- [x] Add fixed `.stars` and `.twinkling` SVG-noise background layers with drift/twinkle animations.
- [x] Add `manifest.json` (standalone display, icons, `#0a0e1a` theme color) and register the service worker in `index.html`.

## Req 1 — Two-way ASL keyboard

- [x] Build the QWERTY rows + number row (0–9) as CSS Grid keys in `js/app.js` / `js/keyboard.js`.
- [x] Render each key's ASL hand sign from `assets/[a-z].png` / `assets/[0-9].png` with an `onerror` fallback to `assets/a.png`.
- [x] Remove the small circular `.key-sign` wrapper and place the `<img>` directly in the key.
- [x] Size key signs at 64×64 px, `object-fit: contain`, `border-radius: 10px`, `background: #f8fafc`, `padding: 3px`; enlarge keys (`min-height: 84px`, `aspect-ratio: 1/1`) to fit.
- [x] Wire click, touch and physical-keyboard input to one insertion path with press/hover feedback.
- [x] Implement Shift / Caps Lock state and label updates.
- [x] Fix the **Sign Preview** box so the label sits below the image and never overlaps it.

## Req 2 — 100-word predictive bar & preset slots

- [x] Author `js/dictionary.js` with 100 essential everyday words (`word`, `icon`, `category`) and `getAllWords` / `searchWordsByPrefix`.
- [x] Build the Chinese-style suggestion bar and prefix filtering in `updateWordSuggestions` / `findDictionaryMatches`.
- [x] Implement the five preset quick-word slots with distinct large 32 px emojis: `👋 Hello`, `🙏 Thank you`, `🆘 Help`, `👍 / 👎 Yes/No`, `❤️ I love you`.
- [x] Remove the repeated identical images from the preset slots in `index.html`; render emojis via `renderQuickSlots`.
- [x] Map number keys `1`–`5` to the five slots.
- [x] Emit and handle the `starsign:text-changed` CustomEvent so `js/keyboard.js` and `js/app.js` keep slots in sync.

## Req 3 — Star-separator word boundaries

- [x] Implement `buildSignSequence` to render the full sentence horizontally with wrapping.
- [x] Insert a glowing `⭐` star separator between every pair of words (not before the first).
- [x] Render dictionary words as `Word ( icon )` pills and unknown words as letter-by-letter `assets/[a-z].png` signs.
- [x] Add timeline controls: Previous / Play All / Next with speed selection and scroll-into-view highlighting.
- [x] Rebuild the sequence on edit so stale output never lingers.

## Req 4 — Offline photo OCR

- [x] Add the **Upload/Scan Photo** button + hidden file input (image-only, ≤ 5 MB) with validation notifications.
- [x] Integrate Tesseract.js English OCR with a progress status (60–99 %) and success/error states.
- [x] Clean extracted text (line breaks, tabs, common OCR artifacts) and append it to the message.
- [x] Fail gracefully with a clear message when the OCR library/network is unavailable.

## Req 5 — Web Speech voice-to-sign & stickers

- [x] Implement **Speak** with `SpeechSynthesisUtterance` (`en-US`) and a "Speaking…" button state.
- [x] Build the full-screen sticker overlay with queueing, close button, backdrop and Escape dismissal.
- [x] Map emotional/daily words to unique giant 150 px glowing emoji stickers (Hello, Thank you, Laugh, Cry, Love, Help, Happy, Sorry, Yes, No, Sick, Water, Food, Tired).
- [x] Render stickers as HTML emoji (full colour) with a `stickerPopIn` pop-in animation and per-emotion accent glow.

## Req 6 — Accessibility & PWA baseline

- [x] Add ARIA labels/roles (`role="application"`, per-key `aria-label`, `aria-live` output, sticker `role="dialog"`).
- [x] Add `:focus-visible` focus styles and `prefers-reduced-motion` support.
- [x] Write `service-worker.js` that pre-caches the app shell plus all 36 sign images and serves cache-first.
- [x] Clean old caches on activate and fall back to `/` for offline navigations.

## Documentation & Kiro artifacts

- [x] Add `.kiro/steering/project-rules.md` and follow it throughout.
- [x] Add `.kiro/specs/starsign-keyboard/requirements.md` (this spec's user stories).
- [x] Add `.kiro/specs/starsign-keyboard/design.md` (architecture).
- [x] Add `.kiro/specs/starsign-keyboard/tasks.md` (this checklist).
- [x] Add `.kiro/hooks/sync-pwa-assets.kiro.hook` (save-triggered PWA/accessibility verification).
- [x] Document how Specs, Steering and Hooks guided the build in `README.md`.
