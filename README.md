# ✨ StarSign Keyboard — Bridging Silent Worlds Under a Starry Sky

> **Submitted to Kiroween 2026 (Costume Contest Category)**  
> An instant, browser-based two-way American Sign Language (ASL) communication platform that transforms text, voice, and photos into expressive sign sequences separated by glowing gold stars.

---

## 🌟 Inspiration & The Problem We Solve
Over 430 million people worldwide experience disabling hearing loss, yet daily communication between Deaf and hearing individuals often breaks down due to complex written grammar, language barriers, and fast fingerspelling where hand signs blur together without clear word boundaries.

**StarSign Keyboard** solves this directly in the browser without requiring any app downloads or accounts. By placing a **glowing gold star separator (`⭐`)** between every translated word and pairing a **Chinese-style predictive ASL keyboard** with **full-screen expressive stickers**, **client-side photo OCR**, and **real-time voice-to-sign translation**, it turns everyday conversations into clear, glowing constellations of sign language.

---

## 🚀 Key Features

* **🖐️ Two-Page Visual ASL Keyboard (`ABC` & `123`):** Every key displays both the alphanumeric character and a crisp ASL hand gesture (`0–9` and `A–Z`), complete with physical laptop keyboard bindings, number shortcuts (`1–5`), and a live **Sign Preview** panel.
* **🇨🇳 Chinese-Style Predictive 100-Word Bar:** As users type letters, a dynamic suggestion bar filters from **100 essential daily & grammatical words** (including connectors like *the, in, of, to, need, help, hospital*) so Deaf users can form complete sentences effortlessly and copy them in one tap.
* **⭐ Star-Separator Word Timeline:** Incoming messages are rendered horizontally in clean word groups (`Word ( [ASL Signs] ) ⭐`), spelling out custom names letter-by-letter while separating every word with a glowing gold star so boundaries are unmistakable.
* **🎭 Full-Screen Expressive Live Stickers:** Key emotional and urgent words (*Hello, Thank You, Help, Love, Hospital, Laugh, Cry, Yes, No*) trigger giant, full-screen glowing animations that communicate emotional tone at a glance.
* **📷 Client-Side Photo OCR (`Tesseract.js`) & 🎤 Voice-to-Sign:** Hearing users can speak directly into their microphone (`🎤 Voice to Sign`) or upload a photo of printed text (`Upload/Scan Photo`) to instantly convert it into ASL signs—plus a **`🔊 Read Aloud`** button that speaks Deaf users' typed sentences out loud.
* **🌐 Zero-Friction Instant Web Access:** Built with pure HTML5, CSS3, and Vanilla JavaScript—lightweight, responsive, and accessible instantly via a single web link on any desktop or mobile browser.

---

## 🛠️ How Kiro Was Used (Specs, Steering & Hooks)

To build a polished, accessible product on a tight deadline, I leveraged Kiro's structured AI-assisted development workflow (preserved in the `/.kiro` directory):

1. **Steering (`/.kiro/steering/project-rules.md`):** Established strict architectural guardrails from the start—enforcing pure HTML5/CSS3/Vanilla JS, a cohesive dark starry-night Costume Contest UI theme, accessibility standards, and direct mapping to our local `assets/` ASL sign library without heavy external frameworks.
2. **Specs (`/.kiro/specs/starsign-keyboard/`):** Structured the product into formal `requirements.md`, `design.md`, and `tasks.md` milestones before implementation, breaking down the 100-word predictive dictionary, horizontal star-separator timeline, and dual audio controls into testable deliverables.
3. **Hooks (`/.kiro/hooks/`):** Configured agent hooks to verify accessibility compliance (ARIA roles, keyboard focus visibility, and asset integrity) automatically upon saving source files.

---

## 📂 Project Structure

```text
sign-star-keyboard/
├── .kiro/                  # Kiro Specs, Steering Rules & Agent Hooks
├── assets/                 # Neon Logo + 36 Crisp ASL Hand Sign PNGs (0-9 & a-z)
├── css/
│   └── style.css           # Starry-night theme, responsive grid & full-screen stickers
├── js/
│   ├── app.js              # Translation engine, Star-Separator, OCR, TTS & Voice-to-Sign
│   ├── dictionary.js       # 100 essential English & grammatical words
│   └── keyboard.js         # 2-page QWERTY/123 visual keyboard & physical shortcuts
├── index.html              # Main web application interface
├── LICENSE                 # MIT Open Source License
└── README.md               # Project documentation
```

---

## 💻 How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com
   ```
2. Open the folder in **VS Code** and launch with **Live Server** (`Go Live`), or open the live deployed demo directly via **Vercel**.

---

## 📄 License
This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
