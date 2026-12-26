# SONTIX — Digital Connect

Official web application for **SONTIX — Digital Connect**, a digital marketing, web engineering, and AI creative agency operating across **Dubai, UAE** and **Kerala, India**.

---

## Routes

| Route | Description | Source |
| :--- | :--- | :--- |
| `/` | Main SONTIX agency site (Light/Dark theme, interactive capability matrix, UAE & Kerala hubs, Request a Quote form) | `src/` |
| `/claude` | Alternative editorial studio build with interactive lattice hero, services ticker, and live Dubai/Kerala clocks | `sontix-website-claude/` → `public/claude/` |

---

## Key Features

- **Brand Kit & Theme System:** Built around the official SONTIX infinity logo, `#F10909` crimson accent, `Rhodium Libre` + `Inter` typography, **Light (White) default theme**, and a header Dark/Light toggle persisted in `localStorage`.
- **10 Core Capabilities:** Interactive 2-column capability matrix covering:
  1. Website Development
  2. Social Media Management
  3. SEO Management
  4. Google Ads Management
  5. Meta Ads Management & Lead Generation
  6. Graphic Design
  7. Logo Design & Branding
  8. Content Creation
  9. Video Creation & Editing
  10. AI Video Creation & Marketing
- **Dual Operational Hubs:** Dedicated sections for **Dubai, UAE** (GCC Strategy, Client Growth & Paid Media) and **Kerala, India** (Web Engineering, Design & AI Production Studio).
- **Motion & Photography:** 60fps HTML5 `<canvas>` Hero network backdrop, continuous capabilities ticker, scroll-reveal animations, and local photography assets in `public/images/`.
- **Request a Quote Form:** Multi-service selector, region/budget/timeline fields, and direct email dispatch to `sontix2026@gmail.com` via FormSubmit (`https://formsubmit.co/ajax/sontix2026@gmail.com`) with an automatic `mailto:` fallback.

---

## Tech Stack

- **React 18** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Lucide React** (`lucide-react`)
- **CSS Custom Properties** (`src/index.css`)

---

## Project Structure

```text
Sontix/
├── index.html                  # Main HTML entry (Rhodium Libre & Inter fonts)
├── package.json                # Root scripts (dev, build, build:claude, preview)
├── vite.config.js              # Vite config + /claude route rewrite middleware
├── details.md                  # Raw agency services & contact brief
├── prompt.md                   # Detailed engineering & design specification
├── public/
│   ├── images/                 # Local photography assets (hero, Dubai, Kerala)
│   └── claude/                 # Built output for /claude route
├── src/
│   ├── App.jsx                 # Root state, theme persistence, scroll reveal
│   ├── index.css               # Light/Dark tokens, layout, and animations
│   ├── data/agencyData.js      # Services, deliverables, locations, methodology
│   └── components/             # Navbar, Hero, AmbientMotionBg, ServicesSection, WorkAndProcess, ContactSection, Footer, SontixLogo
└── sontix-website-claude/      # Source for the /claude sub-site
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:5173 and http://localhost:5173/claude)
npm run dev

# 3. Build both /claude and the main app for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Contact

- **Email:** [sontix2026@gmail.com](mailto:sontix2026@gmail.com)
- **Locations:** Dubai, UAE • Kerala, India
