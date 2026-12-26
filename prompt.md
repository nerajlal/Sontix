# SONTIX — Digital Connect | Comprehensive Engineering & Design Prompt

> **Purpose:** This document is a complete, production-ready specification prompt for designing and building the **SONTIX — Digital Connect** agency website from scratch using **React + Vite only** (no Next.js, no backend server). Every visual token, layout rule, component behavior, service deliverable, location detail, and email-routing mechanism is defined below.

---

## 1. Executive Context & Positioning
- **Brand Name:** `SONTIX`
- **Brand Sub-title:** `DIGITAL CONNECT`
- **Industry:** Full-Service Digital Marketing, Web Engineering & AI Creative Agency
- **Operating Locations:**
  1. **Dubai, United Arab Emirates (UAE)** — GCC Strategy, Client Growth & Paid Media Hub
  2. **Kerala, India** — Web Engineering, Brand Design & AI Production Studio
- **Official Contact & Quote Inbox:** `sontix2026@gmail.com`
- **Design Reference:** `https://plana.tech/en-ae`
  - Emulate Plan A's high-trust, executive tech-agency aesthetic: architectural grid precision, 1px structural hairline dividers, generous vertical rhythm (`96px` section padding), restrained accent usage, crisp hierarchy, and zero visual clutter or generic "bouncy SaaS template" gimmicks.

---

## 2. Tech Stack & Project Constraints
- **Framework:** React 18+ (`react`, `react-dom`)
- **Bundler:** Vite 6+ (`vite`, `@vitejs/plugin-react`)
- **Icons:** `lucide-react`
- **Styling:** Pure CSS with CSS Custom Properties (`src/index.css`) — no external UI component libraries required.
- **Routing / Architecture:** Single-page modular React application (`src/App.jsx`, `src/data/agencyData.js`, `src/components/*`).
- **Strictly React-Only:** Do not use Next.js, SSR frameworks, or Node backend servers.

---

## 3. Official Brand Kit & Design System Tokens

### 3.1 Brand Logo Specification (`SontixLogo.jsx`)
Based on the official **SONTIX Logo Brand Kit**:
- **Icon Mark:** Sleek horizontal infinity / Möbius ribbon SVG (`viewBox="0 0 120 60"`, `strokeWidth="10"`, `strokeLinecap="round"`, `strokeLinejoin="round"`).
  - Path geometry: `M32 10C17.5 10 8 19.2 8 30C8 40.8 17.5 50 32 50C44.5 50 53.5 39.5 60 30C66.5 20.5 75.5 10 88 10C102.5 10 112 19.2 112 30C112 40.8 102.5 50 88 50C75.5 50 66.5 39.5 60 30C53.5 20.5 44.5 10 32 10Z`
  - Linear Gradient (`#sontixInfinityGrad`, `x1="0%" y1="50%" x2="100%" y2="50%"`):
    - `0%`: `var(--logo-edge)` (`#FFFFFF` in dark mode, `#09090B` in light mode)
    - `28%`: `#F10909`
    - `50%`: `#FF2E2E`
    - `72%`: `#F10909`
    - `100%`: `var(--logo-edge)`
- **Wordmark Lockup:**
  - Primary Title: `SONTIX` in `Rhodium Libre`, `1.25rem`, `font-weight: 400`, `letter-spacing: 0.16em`.
  - Subtitle: `DIGITAL CONNECT` in `Inter`, `0.55rem`, `font-weight: 600`, `letter-spacing: 0.24em`, `color: var(--text-secondary)`.

### 3.2 Typography (`index.html` Google Fonts)
Load:
- `Rhodium Libre` (`400`) — used for the `SONTIX` brand wordmark (`--font-display: 'Rhodium Libre', Georgia, serif`).
- `Inter` (`400, 500, 600, 700`) — used for headings, UI labels, and body copy (`--font-body: 'Inter', system-ui, -apple-system, sans-serif`).

### 3.3 Color Tokens & Theme System (Default Light / White + Dark Toggle)
Implement CSS variables on `:root` (default **light**) and `[data-theme='dark']`:

| Token | Dark Mode (Default) | Light Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#07080B` | `#FFFFFF` | Main page canvas |
| `--bg-secondary` | `#0D0F14` | `#F7F8FA` | Alternating sections & footer |
| `--bg-elevated` | `#12151C` | `#FFFFFF` | Detail panels, presence cards, quote cards |
| `--bg-card` | `rgba(255,255,255,0.02)` | `#FFFFFF` | List rows, deliverable cells, chips |
| `--bg-card-hover` | `rgba(255,255,255,0.04)` | `#F9FAFB` | Hover states |
| `--border-subtle` | `rgba(255,255,255,0.08)` | `#E5E7EB` | Hairline structural dividers |
| `--border-strong` | `rgba(255,255,255,0.16)` | `#D1D5DB` | Secondary buttons |
| `--text-primary` | `#F8FAFC` | `#09090B` | Headings, primary copy |
| `--text-secondary` | `#9CA3AF` | `#4B5563` | Descriptions, labels |
| `--text-muted` | `#6B7280` | `#6B7280` | Numbers, captions |
| `--brand-red` | `#F10909` | `#F10909` | Primary brand accent, CTAs, active indicators |
| `--brand-red-soft` | `rgba(241,9,9,0.12)` | `rgba(241,9,9,0.08)` | Active pills, icon boxes, alert backgrounds |
| `--brand-red-border` | `rgba(241,9,9,0.40)` | `rgba(241,9,9,0.35)` | Active borders |
| `--status-green` | `#10B981` | `#10B981` | Live status dot, form success check |
| `--navbar-bg` | `rgba(7,8,11,0.84)` | `rgba(255,255,255,0.90)` | Sticky glassmorphic navbar |
| `--input-bg` | `#0B0D12` | `#F9FAFB` | Form inputs, selects, textareas |
| `--logo-edge` | `#FFFFFF` | `#09090B` | Outer loop stops of Sontix infinity SVG |
| `--grid-line` | `rgba(255,255,255,0.025)` | `rgba(9,9,11,0.035)` | Subtle `72px x 72px` architectural grid |

**Theme State Management (`App.jsx`):**
- Initialize `theme` state from `localStorage.getItem('sontix-theme') || 'light'`.
- On `theme` change, set `document.documentElement.setAttribute('data-theme', theme)` and persist to `localStorage`.

---

## 4. Detailed Component & Section Architecture

### 4.1 Sticky Navigation Bar (`src/components/Navbar.jsx`)
- **Height:** `76px`, `position: sticky; top: 0; z-index: 50`, `backdrop-filter: blur(16px)`.
- **Left:** `<SontixLogo compact />` linking to `#top`.
- **Center Links (`.nav-links`, hidden below `768px`):**
  1. `Capabilities` → `#capabilities`
  2. `Locations` → `#locations`
  3. `Approach` → `#approach`
  4. `Get a Quote` → `#quote`
- **Right Actions:**
  1. **Region Badge:** Green dot + `UAE & Kerala` (hidden below `768px`).
  2. **Theme Toggle Button:** `38px x 38px` icon button rendering `<Sun size={17} />` in dark mode and `<Moon size={17} />` in light mode, with descriptive `aria-label` and `title`.
  3. **Primary CTA:** `Request a Quote` linking to `#quote`.
  4. **Mobile Menu Button:** Toggles a full-width mobile drawer containing all 4 nav links plus `Operating in UAE & Kerala • sontix2026@gmail.com`.

### 4.2 Executive Hero Section (`src/components/Hero.jsx`)
- **Kicker:** `UAE & KERALA • DIGITAL MARKETING & ENGINEERING`
- **Headline (`h1`):** `Digital Systems & Performance Marketing Built for Scale.` (with `Built for Scale.` highlighted in `--brand-red`).
- **Description:**
  > Sontix Digital Connect partners with ambitious businesses across **Dubai, UAE** and **Kerala, India** to build high-converting websites, technical SEO, Google & Meta lead-generation funnels, and AI-powered video campaigns.
- **Action Buttons:**
  1. Primary: `Request a Custom Quote` → `#quote`
  2. Secondary: `Explore 10 Capabilities` → `#capabilities`
- **4-Column Trust Strip (`.hero-trust-strip`):**
  1. `UAE & Kerala` — `Dual Operational Hubs`
  2. `10 Disciplines` — `Full-Stack Digital Growth`
  3. `24h Response` — `Dedicated Quote Turnaround`
  4. `ROI-First` — `Transparent Monthly Reporting`

### 4.3 Interactive Capabilities Matrix (`src/components/ServicesSection.jsx`)
Use a **2-column architectural split** (`.matrix-layout`, `0.9fr 1.1fr` on desktop, single column on `<=1024px`):
- **Left Column (`.matrix-list`):** Vertical list of all **10 services** (`01` to `10`). Each item shows the two-digit number, service title, category subtitle, and a right chevron. Active item gets `.active` (`--brand-red-soft` background + `3px solid var(--brand-red)` left border).
- **Right Column (`.matrix-detail-card`):** Sticky detail panel (`top: 96px`) showing:
  - Icon box + `num • category` + Service Title (`h3`)
  - Executive summary paragraph
  - `Scope & Deliverables (N)` 2-column grid of all sub-deliverables with red `CheckCircle2` icons
  - Bottom bar with `Target Outcome` and a **`Get Quote for This Service`** button that sets `preselectedQuoteService` in `App.jsx` and smoothly scrolls to `#quote`.

#### Complete Service Catalog (`src/data/agencyData.js`)
Every service and sub-deliverable below must be included verbatim:

1. **`01` Website Development** (`Engineering & Web`)
   - *Summary:* High-converting corporate websites, WordPress platforms, custom-coded web apps, and scalable e-commerce storefronts built for speed and reliability.
   - *Outcome:* Fast, responsive, conversion-engineered web presence
   - *Deliverables (6):* Business & Standard Websites, WordPress Website Development, Custom-Coded Websites, E-Commerce Website Development, Responsive Website Design, Website Maintenance & Support.
2. **`02` Social Media Management** (`Social & Community`)
   - *Summary:* End-to-end Instagram, Facebook, and TikTok management combining strategic content calendars, Reels production, and active community growth.
   - *Outcome:* Consistent brand authority and audience growth
   - *Deliverables (11):* Instagram, Facebook & TikTok Management, Social Media Strategy & Planning, Content Creation & Posting, Graphic Post & Creative Design, Reels & Short Video Creation, Content Scheduling & Publishing, Audience Engagement & Community Management, Hashtag & Trend Research, Page Optimization, Social Media Growth & Brand Awareness, Monthly Performance Reports.
3. **`03` SEO Management** (`Search & Organic`)
   - *Summary:* Comprehensive technical, on-page, off-page, and local SEO engineered to rank your business at the top of Google across UAE and India.
   - *Outcome:* Sustainable top-page Google search visibility
   - *Deliverables (10):* Website SEO Optimization, Keyword Research, On-Page SEO, Technical SEO, Off-Page SEO, Local SEO, Google Search Ranking Optimization, Content SEO, SEO Audit & Competitor Analysis, Monthly SEO Monitoring & Reporting.
4. **`04` Google Ads Management** (`Performance Marketing`)
   - *Summary:* Precision-structured Search, Performance Max, Display, and YouTube campaigns designed to capture high-intent buyers and lower cost per lead.
   - *Outcome:* Qualified leads and measurable return on ad spend
   - *Deliverables (5):* Search & Performance Max Campaigns, Conversion Tracking & Tag Setup, Keyword Bidding & Negative Optimization, Ad Copy & Landing Page Alignment, Weekly ROAS & CPA Reporting.
5. **`05` Meta Ads Management & Lead Generation** (`Performance Marketing`)
   - *Summary:* Full-funnel Facebook and Instagram advertising engineered for instant lead forms, WhatsApp inquiries, and scalable e-commerce revenue.
   - *Outcome:* Predictable daily lead flow across UAE & India
   - *Deliverables (5):* Full-Funnel Meta Ad Architecture, Instant Lead & WhatsApp Campaigns, Custom & Lookalike Audience Scaling, Creative Hook & Copy A/B Testing, Pixel & Conversions API Setup.
6. **`06` Graphic Design** (`Brand & Creative`)
   - *Summary:* Cohesive campaign visuals, high-CTR ad creatives, social carousels, and corporate collateral tailored for modern digital-first brands.
   - *Outcome:* Elevated visual consistency across every touchpoint
   - *Deliverables (4):* Social Media Campaign Creatives, Performance Ad Banners & Carousels, Corporate Profiles & Pitch Decks, Digital & Print Marketing Collateral.
7. **`07` Logo Design & Branding** (`Brand & Creative`)
   - *Summary:* Distinctive brand identities, custom logo systems, typography, and brand guidelines that position your company for long-term market trust.
   - *Outcome:* Memorable, enterprise-ready brand identity
   - *Deliverables (4):* Primary & Secondary Logo Marks, Color Palette & Typography System, Comprehensive Brand Guidelines, Stationery & Digital Brand Kit.
8. **`08` Content Creation** (`Social & Community`)
   - *Summary:* Strategic copywriting, visual storytelling, and multi-platform content production crafted to educate, engage, and convert your target audience.
   - *Outcome:* Higher engagement and clear brand messaging
   - *Deliverables (4):* Monthly Content Calendars, Ad & Website Copywriting, Product & Brand Storytelling, Platform-Native Content Adaptation.
9. **`09` Video Creation & Editing** (`Video & AI`)
   - *Summary:* High-retention Reels, TikToks, corporate promos, and motion-edited commercial videos built to capture attention in the first three seconds.
   - *Outcome:* Stronger watch time and social shareability
   - *Deliverables (4):* Reels, TikTok & Shorts Editing, Motion Graphics & Dynamic Captions, Commercial & Brand Promo Cuts, Color Grading & Audio Mastering.
10. **`10` AI Video Creation & Marketing** (`Video & AI`)
    - *Summary:* Next-generation AI commercial production, multilingual presenter videos, and rapid creative variations to scale paid ad testing faster.
    - *Outcome:* Faster creative turnaround and lower production cost
    - *Deliverables (4):* AI Commercial & Product Videos, Multilingual AI Avatar Localization, Rapid Ad Hook Variations for Meta/TikTok, AI-Assisted Script-to-Video Workflows.

### 4.4 Dual-Region Presence & Delivery Approach (`src/components/WorkAndProcess.jsx`)
1. **Locations Section (`#locations`):** 2-column grid highlighting:
   - **Dubai, UAE:** `GCC Strategy, Client Growth & Paid Media Hub` — Dubai & GCC Market Strategy, High-ROAS Lead Generation, Local UAE Search Dominance.
   - **Kerala, India:** `Web Engineering, Design & AI Production Studio` — Custom & WordPress Engineering, Brand, Logo & Graphic Studio, Video & AI Creative Lab.
2. **Approach Section (`#approach`):** 4-column grid with `2px solid var(--brand-red)` top borders:
   - `PHASE 01`: Audit & Strategy
   - `PHASE 02`: Brand & Web Build
   - `PHASE 03`: Campaign Launch
   - `PHASE 04`: Scale & Reporting

### 4.5 Request a Quote Form & Email Integration (`src/components/ContactSection.jsx`)
- **Section ID:** `#quote`
- **Left Info Panel (`.quote-info-card`):**
  - Direct clickable `mailto:sontix2026@gmail.com`
  - **Dubai, UAE** and **Kerala, India** office summaries.
- **Right Interactive Quote Form (`.quote-form-card`):**
  1. **Multi-Select Service Chips:** Toggle any of the 10 services; automatically adds `preselectedService` when triggered from the Capabilities Matrix. Require at least 1 service selected.
  2. **Form Fields:**
     - `Full Name *` (`text`, required)
     - `Work Email *` (`email`, required)
     - `Phone / WhatsApp *` (`tel`, required, placeholder `+971 50 ... / +91 98 ...`)
     - `Company / Brand Name` (`text`, optional)
     - `Target Location` (`select`): `UAE (Dubai / Abu Dhabi / Sharjah)`, `Kerala, India`, `Both UAE & Kerala`, `International / GCC`
     - `Estimated Budget` (`select`): `AED 5,000 – 10,000 / ₹1L – 2.2L`, `AED 10,000 – 25,000 / ₹2.2L – 5.5L`, `AED 25,000 – 50,000 / ₹5.5L – 11L`, `AED 50,000+ / Enterprise`
     - `Preferred Timeline` (`select`): `Immediate (Within 1–2 Weeks)`, `This Month`, `1 – 3 Months`, `Flexible / Exploratory`
     - `Project Scope & Goals *` (`textarea`, required)
  3. **Email Submission Behavior:**
     - On submit, set status to `sending` and execute `fetch('https://formsubmit.co/ajax/sontix2026@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject, _template: 'table', name, email, phone, company, region, budget, timeline, services, message }) })`.
     - On `200 OK`: render a success confirmation state showing the submitted details, a `Submit Another Quote` reset button, and a `Send Copy via Email App` (`mailto:`) button.
     - On network/relay error: display a clear error banner with a pre-filled `mailto:sontix2026@gmail.com` fallback link containing all form values.

### 4.6 Executive Footer (`src/components/Footer.jsx`)
- 4-column grid:
  1. `<SontixLogo />`, agency tagline, and `sontix2026@gmail.com` link.
  2. `Core Capabilities` (services 01–05).
  3. `Creative & Video` (services 06–10).
  4. `Locations` (`Dubai, UAE` & `Kerala, India` with their respective roles).
- Bottom bar: `© 2026 SONTIX DIGITAL CONNECT. All rights reserved.` | `Dubai, UAE • Kerala, India`.

---

## 5. Responsive Breakpoints & Accessibility
- **Desktop (`> 1024px`):** Full 4-column trust strip, 2-column sticky capability matrix, 4-column process grid, 4-column footer.
- **Tablet (`<= 1024px`):** Capability matrix and quote layout stack to 1 column; trust strip, process, and footer adapt to 2 columns.
- **Mobile (`<= 768px`):** Desktop nav links and region badge hide behind the hamburger drawer; all multi-column grids collapse to 1 column; section padding tightens from `96px` to `68px`.
- **Accessibility:** Proper `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`, `<label htmlFor="...">` bindings on every form input, and clear focus outlines (`border-color: var(--brand-red)`).

---

## 6. Verification Checklist
1. Install dependencies: `npm install`
2. Run production build: `npm run build` (`vite build` must complete with 0 errors).
3. Verify light (white) mode is active by default on initial load and toggles cleanly to dark mode and back via the header icon.
4. Verify clicking any of the 10 services updates the detail panel and clicking **Get Quote for This Service** pre-selects it in `#quote`.
5. Verify submitting the Quote Form dispatches the payload to `sontix2026@gmail.com` and provides a `mailto:` fallback if offline.
