# Monster Energy Recreation - Project Plan

A premium, high-performance recreation of the Monster Energy India website with advanced animations, smooth scrolling, and mobile-first haptics.

**Project Type:** WEB (React + Vite)

## 🎯 Success Criteria
- [ ] High-fidelity recreation of the Monster Energy "vibe" (Deep blacks, vibrant greens, rugged textures).
- [ ] Silky smooth scrolling using **Lenis**.
- [ ] Advanced visual effects: Parallax, glassmorphism, and hover-triggered micro-interactions.
- [ ] Mobile-native feel with haptic feedback (custom implementation) and a "Haptics" toggle in settings.
- [ ] Full responsiveness with 60FPS transitions on mobile.
- [ ] Two core product landing pages (Monster Green, Monster Ultra White).
- [ ] Optimized assets and performance (Lighthouse score 90+).

## 🛠️ Tech Stack
- **Framework:** React 19 + Vite
- **Styling:** CSS Modules / Vanilla CSS (Modern patterns) + Tailwind CSS v4 (Internal utilities)
- **Smooth Scroll:** `@studio-freight/lenis`
- **Animations:** `Framer Motion` (Layout/UI) & `GSAP` (Complex Parallax)
- **3D Elements:** `Three.js` / `@react-three/fiber` (optional for premium product rotates)
- **Icons:** `Lucide React`

## 📁 File Structure
```text
src/
├── assets/          # Scraped + Uploaded images/videos
├── components/      # Reusable UI Blocks
│   ├── layout/      # Navbar, Footer, Transition wrappers
│   ├── ui/          # Buttons, Cards, Settings/Toggle
│   └── monster/     # Custom Monster-themed components
├── hooks/           # useHaptics, useScrollPosition, etc.
├── pages/           # Home, ProductGreen, ProductUltra
├── context/         # HapticSettingsContext
├── styles/          # Global tokens, animations.css
└── utils/           # Scraping helpers, animation variants
```

## 📝 Task Breakdown

### Phase 1: Analysis & Asset Preparation
- [ ] **Task 1.1: Web Audit & Scraping**
  - **Agent:** `@[frontend-specialist]`
  - **Input:** Monster Energy URL
  - **Output:** JSON map of sections, colors, font families, and initial scraped assets.
  - **Verify:** Audit report in `docs/audit.md`.
- [ ] **Task 1.2: Asset Organization**
  - **Agent:** `@[codearcheaologist]`
  - **Input:** User uploaded images + Scraped images.
  - **Output:** Structured `src/assets` folder with optimized webp formats.
  - **Verify:** Assets folder matches structure.

### Phase 2: Foundation & Core Layout
- [ ] **Task 2.1: Project Setup & Global Styles**
  - **Agent:** `@[frontend-specialist]`
  - **Input:** Design tokens (Green: #00FF00, Black: #000000).
  - **Output:** CSS variables, Lenis initialization, and Font loading (Monster font clones).
  - **Verify:** App renders with smooth scroll active and correct typography.
- [ ] **Task 2.2: Advanced Navigation & Settings**
  - **Agent:** `@[ui-ux-pro-max]`
  - **Input:** Requirements for settings toggle.
  - **Output:** Glassmorphic Navbar with haptic feedback settings and Menu.
  - **Verify:** Toggle state is globally accessible via Context.

### Phase 3: High-Fidelity Interaction (The "Wow" Factor)
- [ ] **Task 3.1: Parallax Hero & Product Pages**
  - **Agent:** `@[ui-ux-pro-max]`
  - **Input:** Lenis + GSAP.
  - **Output:** Home page hero with multi-layer parallax and Product landing pages for Green and Ultra.
  - **Verify:** Scroll interactions are lag-free.
- [ ] **Task 3.2: Haptic Feedback System**
  - **Agent:** `@[frontend-specialist]`
  - **Input:** Chrome/Safari vibration API.
  - **Output:** `useHaptics` hook integrated into buttons and scroll-stops.
  - **Verify:** Vibration triggers on mobile devices (when enabled).
- [ ] **Task 3.3: Scroll-to-Top Component**
  - **Agent:** `@[frontend-specialist]`
  - **Input:** Scroll position tracking.
  - **Output:** Dynamic "Back to Top" button with progress indicator.
  - **Verify:** Button appears after 300px scroll and resets position correctly.

### Phase 4: Refinement & Mobile Optimization
- [ ] **Task 4.1: Code Archaeology & Audit**
  - **Agent:** `@[codearcheaologist]`
  - **Input:** Current codebase.
  - **Output:** Refactored components, improved modularity, and dependency check.
  - **Verify:** `npm run build` succeeds without warnings.
- [ ] **Task 4.2: Performance Pass**
  - **Agent:** `@[performance-optimizer]`
  - **Input:** Lighthouse audit.
  - **Output:** Image lazy-loading, code splitting, and bundle size reduction.
  - **Verify:** Score > 90.

## 🏁 Phase X: Final Verification
- [ ] **Security:** Run `security_scan.py`
- [ ] **UX Audit:** Run `ux_audit.py`
- [ ] **Performance:** Run `lighthouse_audit.py`
- [ ] **Build:** `npm run build` succeeds
- [ ] **Mobile Touch:** Run `mobile_audit.py`
- [ ] **No Purple Ban:** Hex codes verified (Zero violet/purple)

---
*Created by Antigravity Project Planner Agent*
