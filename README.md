<div align="center">
  <img src="./public/assets/images/logo.png" alt="InteractUp Logo" width="84" />
  <h1>InteractUp Nexus — Digital Experience Reimagination</h1>
  <p>
    <strong>Speak Fearlessly. Build Real Projects. Grow Together.</strong><br/>
    A complete UX audit and functional reimagination of <a href="https://interactup.in">interactup.in</a> for the <strong>InteractUp Nexus National Hackathon (Round 1)</strong>.
  </p>

  <p>
    <a href="https://unnati9319-art.github.io/interactup-nexus/">
      <img src="https://img.shields.io/badge/LIVE_PROTOTYPE-Visit_Site-5b21b6?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Prototype" />
    </a>
    <a href="https://github.com/unnati9319-art/interactup-nexus/actions/workflows/deploy.yml">
      <img src="https://img.shields.io/github/actions/workflow/status/unnati9319-art/interactup-nexus/deploy.yml?style=for-the-badge&label=GitHub%20Pages&color=065f46" alt="Deploy Status" />
    </a>
    <img src="https://img.shields.io/badge/React_18-TypeScript-0f172a?style=for-the-badge&logo=react&logoColor=61dafb" alt="React TypeScript" />
    <img src="https://img.shields.io/badge/Three.js-Web_Audio_API-ea580c?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js & Web Audio" />
  </p>

  <p>
    <a href="https://unnati9319-art.github.io/interactup-nexus/">Live Website</a> ·
    <a href="./docs/InteractUp_Nexus_Walkthrough.mp4">Walkthrough Video (MP4)</a> ·
    <a href="./docs/InteractUp_Nexus_Presentation.pdf">Presentation Deck (PDF)</a> ·
    <a href="./docs/InteractUp_Nexus_Presentation.pptx">Presentation Deck (PPTX)</a> ·
    <a href="#-previous-vs-new--visual-comparison">Before vs. After</a> ·
    <a href="#-architecture--workflow">Architecture</a> ·
    <a href="#-brand-dna-continuity">Brand DNA</a> ·
    <a href="#-local-setup">Run Locally</a>
  </p>
</div>

---

## 🎯 What InteractUp Actually Is & Why We Rebuilt It

**InteractUp** (`interactup.in`, founded by **Aditya Govil**) is a **100% free global & pan-India youth NGO ecosystem** (`6,000+` members across `45+` campuses) uniting students, founders, and young professionals around:
- **Public Speaking & Fluency:** 4-person *Fluency Chapters* (Mrs. Shweta Shukla), weekend *JAM / Turncoat / Mock Press* battles, *Theatre & Vocal Arts*, and the *30-Second Speaker Booth*.
- **Peer & Builder Circles:** *Connect Circles* (emotional & peer wellness), *Mind Nutrients* (6-person rapid teach-backs on AI/strategy), *Startup Launchpad*, and live industry audits.
- **Campuses & Governance:** *University Immersion Program* (New Delhi), *National Core Committee* (2026–2027), and verifiable `IU-CERT` credentials.

### The Core UX Problem We Diagnosed
A first-time visitor opening `interactup.in` encounters a **278 KB monolithic HTML file** with a **vague motivational quote headline**, **6 competing identities**, and **11 equal-weight sidebar tabs**—hiding the flagship Speak Booth and showing an empty Streak Arena with contradictory `"10,000 / 10,000 Capacity Reached"` text.

---

## 🧭 Architecture & Workflow

```mermaid
flowchart LR
    A["Visitor Lands on InteractUp"] --> B["5-Second Clarity Hero<br/>(Speak · Build · Grow)"]
    B --> C{"1-Click Role Switcher"}
    C -->|Student| D["Live 30s Speak Studio<br/>#speak-studio"]
    C -->|Founder / Pro| E["Circle Matchmaker & Builders<br/>#circles"]
    C -->|College / Partner| F["Immersion Estimator & Committee<br/>#leadership"]
    D --> G["Shareable Scorecard<br/>(LinkedIn & WhatsApp Loop)"]
    E --> H["Real WhatsApp & Google Forms<br/>(Zero Backend Disruption)"]
    D --> I["3D Streak Arena & IU-CERT<br/>#streak-arena"]
```

---

## 🔍 Previous vs. New — Visual Comparison

<table>
  <thead>
    <tr>
      <th width="20%">Dimension</th>
      <th width="40%">🔴 Previous (<code>interactup.in</code>)</th>
      <th width="40%">🟢 New (<code>InteractUp Nexus</code>)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>First Impression &amp; Navigation</strong></td>
      <td>Vague quote headline, 3 competing CTAs, cramped 11-tab sidebar rail, cluttered overlapping badges.</td>
      <td>Unmistakable positioning, dark 48-hour interactive proof card, 1-click Role Switcher, and <code>⌘K</code> Command Palette.</td>
    </tr>
    <tr>
      <td><strong>30s Speaker Hook</strong></td>
      <td>Buried in sub-tab (<code>#booth</code>), spacing typos, static wireframe waveform.</td>
      <td>Front-and-center <strong>Live Speak Studio</strong> with 4 formats, Web Audio spectrum, Demo Simulation &amp; shareable Scorecard.</td>
    </tr>
    <tr>
      <td><strong>Streak Arena &amp; Trust</strong></td>
      <td>Empty leaderboard, blank grid, contradictory <code>10,000 / 10,000 Capacity Reached</code> banner.</td>
      <td>Lazy-loaded <strong>60fps Three.js 3D Frontier</strong>, interactive rank inspector, 1v1 challenge flow &amp; instant <code>IU-CERT</code> verifier.</td>
    </tr>
    <tr>
      <td><strong>Campus Immersion</strong></td>
      <td>Disconnected <code>immersion.html</code> page with conflicting fonts/palette.</td>
      <td>Integrated <strong>Cohort Investment Estimator</strong> (₹3,000/student/day) + <strong>2026–27 National Core Committee</strong> grid.</td>
    </tr>
    <tr>
      <td><strong>Bundle &amp; Load Speed</strong></td>
      <td>Single 278 KB HTML + blocking scripts.</td>
      <td><strong>1.48 KB HTML</strong> + code-split Three.js chunk (only loads when opening Streak Arena).</td>
    </tr>
  </tbody>
</table>

### Side-by-Side Screenshots

<table>
  <tr>
    <th width="50%">Previous — Homepage (<code>interactup.in</code>)</th>
    <th width="50%">New — 5-Second Clarity Hero (<code>#overview</code>)</th>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/old_home.png" alt="Previous interactup.in homepage" /></td>
    <td><img src="./docs/screenshots/new_home.png" alt="New InteractUp Nexus overview" /></td>
  </tr>
  <tr>
    <th>Previous — Speaker Booth (<code>#booth</code>)</th>
    <th>New — Live 30s Speak Studio (<code>#speak-studio</code>)</th>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/old_booth.png" alt="Previous Speak Booth" /></td>
    <td><img src="./docs/screenshots/new_speak.png" alt="New 30s Speak Studio" /></td>
  </tr>
  <tr>
    <th>Previous — Streak Arena (<code>#streak</code>)</th>
    <th>New — 3D Streak Arena &amp; Cert Registry (<code>#streak-arena</code>)</th>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/old_streak.png" alt="Previous Streak Arena" /></td>
    <td><img src="./docs/screenshots/new_arena.png" alt="New 3D Streak Arena" /></td>
  </tr>
  <tr>
    <th>New — 3-Step Circle Matchmaker (<code>#circles</code>)</th>
    <th>New — Immersion Estimator &amp; Committee (<code>#leadership</code>)</th>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/new_circles.png" alt="Circle Matchmaker and Initiatives" /></td>
    <td><img src="./docs/screenshots/new_leadership.png" alt="Immersion and National Core Committee" /></td>
  </tr>
</table>

<details open>
  <summary><strong>📱 Mobile Responsiveness Comparison (390×844)</strong></summary>
  <br/>
  <table>
    <tr>
      <th width="50%">Previous Mobile</th>
      <th width="50%">New Mobile</th>
    </tr>
    <tr>
      <td align="center"><img src="./docs/screenshots/old_mobile.png" width="260" alt="Previous Mobile" /></td>
      <td align="center"><img src="./docs/screenshots/new_mobile.png" width="260" alt="New Mobile" /></td>
    </tr>
  </table>
</details>

---

## 🎨 Brand DNA Continuity

Rather than discarding InteractUp's identity, **InteractUp Nexus** unifies the exact palette extracted from `interactup.in` and `immersion.html` into one cohesive editorial design system:

| Token | Hex | Origin on `interactup.in` | Role in Reimagination |
| :--- | :--- | :--- | :--- |
| **Royal Violet** | `#5B21B6` | `--primary` in `index.css` | Primary brand CTAs, italic editorial accents, active badges |
| **Deep Emerald** | `#065F46` | `--secondary` in `index.css` | Free-access tags, live status indicators, verified `IU-CERT` states |
| **Navy Slate Ink** | `#0F172A` | `--border-bold` & `--text-primary` | High-contrast headings, dark Stage Mode islands (`Speak Studio`, `3D Arena`) |
| **Immersion Saffron** | `#EA580C` | `--brand-accent` in `immersion.html` | University Immersion Cohort Estimator & campus highlights |
| **Warm Editorial Paper** | `#FAF9F6` | Body surface in `immersion.html` | Clean reading surface replacing harsh black-bordered boxes |

---

## 🛠️ Tech Stack & Project Structure

```text
interactup-nexus/
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD
├── public/assets/                 # Official InteractUp logo, signature, committee & gallery assets
├── docs/screenshots/              # Visual audit & Before/After showcase captures
└── src/
    ├── data/interactupData.ts     # All 9 real initiatives, committee roster, prompts & official links
    ├── components/
    │   ├── Navbar.tsx             # Responsive single-line header + mobile drawer
    │   ├── CommandPalette.tsx     # Global ⌘K quick search across programs & certificates
    │   ├── HeroSection.tsx        # 5-second clarity hero + 48h interactive stage + Role Switcher
    │   ├── SpeakStudio.tsx        # Web Audio API spectrum, 4 modes, Demo Mode & Scorecard
    │   ├── CirclesHub.tsx         # 3-Step Circle Matchmaker + 9 Initiatives + Gallery Archive
    │   ├── StreakArena3D.tsx      # Lazy-loaded Three.js 3D blocks + IU-CERT Verifier
    │   ├── LeadershipPortal.tsx   # Immersion Cohort Estimator + Core Committee + Chapter Kit
    │   └── Footer.tsx             # Official links, signature & repo link
    └── App.tsx                    # Clean hash routing (#overview, #speak-studio, #circles, #streak-arena, #leadership)
```

---

## 💻 Local Setup

```bash
git clone https://github.com/unnati9319-art/interactup-nexus.git
cd interactup-nexus
npm install
npm run dev
```

Verify types and build production bundle:

```bash
npm run typecheck && npm run build
```
