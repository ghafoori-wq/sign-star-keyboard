# StarSign Keyboard — Requirements

**Spec:** `starsign-keyboard`
**Project:** StarSign Keyboard (Kiroween 2026 entry)
**Type:** Offline-ready Progressive Web App (PWA)
**Status:** Implemented

This document captures the user stories that define the product. Each requirement follows
the Kiro convention: a user story plus acceptance criteria written as `WHEN … THEN …`
(`SHALL` / `IF` rules), so every line maps to testable behaviour in `js/app.js`,
`js/keyboard.js`, `css/style.css` and `service-worker.js`.

---

## Requirement 1 — Two-way ASL keyboard

**User story:** As a Deaf or hard-of-hearing user (or a hearing person communicating with
them), I want a visual keyboard where every key shows the ASL hand sign for its letter or
number, so that I can build messages that are presented visually rather than only as text.

### Acceptance criteria

1. WHEN the app loads THEN the keyboard SHALL render a full QWERTY layout (3 rows) plus a
   number row (0–9), with every key showing the corresponding hand sign image from
   `assets/[a-z].png` and `assets/[0-9].png`.
2. WHEN the user taps a key THEN the tapped letter SHALL be inserted into the message
   builder textarea, the typed word SHALL be re-filtered against the dictionary, and the
   key SHALL give visual press feedback.
3. WHEN the user presses a physical letter key THEN the matching virtual key SHALL be
   highlighted and the same insertion logic SHALL run, so hardware and on-screen input
   behave identically.
4. WHEN the user activates Shift or Caps Lock THEN upper/lower case SHALL be reflected in
   the inserted text and the visible key labels.
5. WHEN a hand sign image fails to load THEN the key SHALL fall back to `assets/a.png`
   without breaking the keyboard.
6. WHEN the user hovers a key THEN the sign image SHALL enlarge smoothly and the key
   description SHALL appear, so the gesture remains sharp and legible at every size.

---

## Requirement 2 — 100-word Chinese-style predictive bar & quick preset slots

**User story:** As a user writing short daily messages, I want frequent words offered as
one-tap suggestions above the keyboard (like a Chinese input method), so that I can build
sentences quickly without spelling every letter.

### Acceptance criteria

1. WHEN the app starts THEN `js/dictionary.js` SHALL expose 100 essential everyday words,
   each with an icon and a category.
2. WHEN the user types a prefix THEN the suggestion bar SHALL list matching dictionary words,
   filtered to the current word being typed and ordered shortest-first.
3. WHEN the user taps a suggestion THEN that word SHALL replace the current partial word
   and the matching sign SHALL be shown.
4. WHEN the message is empty or a new word begins THEN the five preset quick-word slots
   SHALL display their default distinct emojis:
   `1: 👋 Hello`, `2: 🙏 Thank you`, `3: 🆘 Help`, `4: 👍 Yes / 👎 No`, `5: ❤️ I love you`.
5. WHEN the user presses keys `1`–`5` THEN the corresponding preset or filtered suggestion
   SHALL be inserted, and the slot SHALL show press feedback.
6. WHEN the user types in the app (`js/app.js`) or the standalone keyboard (`js/keyboard.js`)
   THEN both code paths SHALL fire the same `starsign:text-changed` event so the five slots
   always stay in sync with the textarea.

---

## Requirement 3 — Star-separator word boundaries

**User story:** As a viewer of the sign output, I want clear visual boundaries between
words, so that I can follow the sequence without losing my place.

### Acceptance criteria

1. WHEN the user presses **Show Signs** THEN the output SHALL render the full sentence as a
   horizontal, wrapping **Sign Language Sequence** of word pills.
2. WHEN two or more words are displayed THEN a glowing gold star separator (`⭐`) SHALL be
   placed between every pair of words (never before the first word).
3. WHEN a word exists in the dictionary THEN its pill SHALL show the word label, its
   dictionary icon in parentheses, and its category.
4. WHEN a word is not in the dictionary THEN its pill SHALL spell it letter-by-letter using
   the `assets/[a-z].png` hand signs inside the parentheses.
5. WHEN the user presses **Next** / **Previous** / **Play All** THEN the active word pill
   SHALL highlight and scroll into view, at the selected animation speed.
6. WHEN the user edits the message after signs are shown THEN the sequence SHALL rebuild so
   no stale output lingers.

---

## Requirement 4 — Offline Tesseract.js photo OCR

**User story:** As a user holding a printed sign, note or menu, I want to upload or scan a
photo and extract its text, so that I can translate it to signs without retyping.

### Acceptance criteria

1. WHEN the user chooses **Upload/Scan Photo** THEN a file picker SHALL accept image files
   up to 5 MB and reject other types with a clear notification.
2. WHEN a valid image is selected THEN Tesseract.js SHALL run English OCR and the extracted
   text SHALL be cleaned (line breaks, OCR artifacts) and appended to the message.
3. WHEN OCR is running THEN a progress status SHALL show progress between 60 % and 99 %
   and report success or error afterwards.
4. IF the OCR library is unavailable or the network fails THEN the app SHALL show a clear
   error message and SHALL NOT crash the keyboard.
5. WHEN text is extracted THEN the message builder SHALL be updated and the five quick slots
   SHALL re-filter exactly as for typed input.

> _Note on "offline":_ Tesseract.js is the OCR library that performs the recognition. The
> recognition runs in the browser; the library itself is loaded from the CDN in
> `index.html`. The app shell and all sign assets remain offline-cacheable through
> `service-worker.js`, and OCR degrades gracefully with a message when unavailable.

---

## Requirement 5 — Web Speech voice-to-sign

**User story:** As a user who prefers speaking, I want to hear my message read aloud and see
expressive stickers, so that the app supports two-way, multi-modal communication.

### Acceptance criteria

1. WHEN the user presses **Speak** THEN the current message SHALL be spoken using the Web
   Speech API (`SpeechSynthesisUtterance`, `en-US`).
2. WHEN speech starts THEN the button SHALL show a "Speaking…" state and restore afterwards.
3. IF speech synthesis is unsupported THEN the user SHALL be told so with a notification.
4. WHEN the message contains an emotional or daily-concept word (Hello, Thank you, Laugh,
   Cry, Love, Help, Happy, Sorry, Yes, No, Sick, Water, Food, Tired) THEN a full-screen,
   giant glowing 3D-style emoji sticker (150 px) SHALL pop in with an animation.
5. WHEN a sticker is showing THEN the user SHALL be able to dismiss it with the close button,
   the backdrop, or Escape; queued stickers SHALL then display in turn.

---

## Requirement 6 — Accessibility & PWA baseline

**User story:** As any user, I want the app to be keyboard-accessible, screen-reader friendly
and installable/offline, so that it works in low-connectivity real-world situations.

### Acceptance criteria

1. WHEN any interactive element is used THEN it SHALL expose an appropriate `aria-label` and
   visible focus style.
2. WHEN the OS requests reduced motion THEN all animations SHALL be effectively disabled.
3. WHEN the app is installed or revisited offline THEN the service worker SHALL serve the
   app shell and every sign image from cache.
