# InteractUp Nexus — Digital Experience Reimagination

A modern, high-clarity web platform reimagining **InteractUp** (`interactup.in`)—built to turn first-time confusion into immediate understanding, hands-on speaking practice, and measurable community growth.

---

## Why This Redesign Works (UX Diagnosis → Solution)

| Friction on `interactup.in` | Reimagined Solution |
| :--- | :--- |
| **Vague quote headline** (*"You don't have to be great..."*) leaves first-time visitors unsure what InteractUp actually offers | **5-Second Clarity Hero:** *"Speak Fearlessly. Build Real Projects. Grow Together."* + 1-click **Audience Path Switcher** (`Students`, `Founders & Pros`, `Colleges & Partners`) |
| **11 collapsed sidebar tabs** inside a single 278 KB monolithic HTML page | **4 Clear Pillars + `⌘K` Command Palette:** Instant search and clean shareable routes (`#overview`, `#speak-studio`, `#circles`, `#streak-arena`, `#leadership`) |
| **Buried 30-Second Speaker Booth** with basic waveform & empty defaults | **Live Speak Studio:** Real Web Audio API (`MediaRecorder` + `AnalyserNode`) frequency spectrum, 4 debate/pitch modes, deterministic WPM & filler diagnostics, 1-click Demo Mode, and shareable Scorecard |
| **Empty/contradictory Streak Arena** & fragmented Certificate Portal | **60fps 3D Streak Arena & Instant Registry:** Code-split Three.js interactive block conquest landmass, ranked leaderboard, 1v1 challenge dispatch, and instant `IU-CERT` verification |
| **Disconnected Immersion page** (`immersion.html`) using a separate design system | **Unified Leadership & Campus Hub:** Integrated New Delhi University Immersion Cohort Investment Estimator + 2026–2027 National Core Committee roster |

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS, Framer Motion, Lucide Icons
- **3D Engine:** Three.js (lazy-loaded & code-split for fast initial paint)
- **Browser Audio & Speech:** Web Audio API (`AudioContext`, `AnalyserNode`, `MediaRecorder`) + Web Speech API (`SpeechRecognition` with full interactive Demo Simulation fallback)
- **Deployment:** Static build deployed via GitHub Actions to GitHub Pages (zero backend cold starts; all real InteractUp WhatsApp communities & Google Forms preserved)

---

## Local Development

```bash
npm install
npm run dev
```

Build and type-check:

```bash
npm run typecheck
npm run build
```
