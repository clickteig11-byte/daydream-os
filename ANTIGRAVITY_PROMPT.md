# ANTIGRAVITY BUILD SPEC — 05: DAYDREAM VISUAL OS (SURREAL SAAS LANDING PAGE)

## Target Stack & Hydrogen-Safe Constraints
- Build a standalone Vite + React + Tailwind CSS (or single-file HTML/CSS/JS) surreal editorial SaaS landing page in `05-daydream-saas/`.
- **CRITICAL:** Do NOT render a cluttered SaaS dashboard UI or dark-mode neon boxes. Keep the hero luminous, airy, surreal, and editorial—inspired by René Magritte daylight skies and top Pinterest editorial product launches.
- Load Google Fonts: `Fraunces` (800/900, optical size, tight `-0.03em` tracking) for the commanding centered editorial serif headline and `Plus Jakarta Sans` (400, 500, 600, 700) for the command pill and UI.

## Visual Reference & Assets (`/public/assets/`)
- **Visual Design Reference:** `/public/assets/hero-keyframe-ref.jpg` (match the luminous sunlit sky, centered `Fraunces` serif headline `THINK OUT OF THIS WORLD.`, floating white prompt/launch bar, travertine staircase & archway, and surreal floating creative artifacts).
- **Multi-Plane Parallax Assets (Generate these in Antigravity):**
  1. `bg-surreal-sky-arch.jpg` — Clean sunlit sky, cumulus clouds, and travertine staircase + archway backdrop (16:9).
  2. `prop-chrome-plane.png` — Glossy chrome paper airplane isolated on transparent background.
  3. `prop-glass-sphere.png` — Iridescent blue-and-gold glass sphere isolated on transparent background.
  4. `prop-moodboard-cluster.png` — Floating polaroids, pushpins, and cream paper ribbon isolated on transparent background.

## Color Tokens
- Sunlit Sky Horizon: `#DCEBFA` → Upper Azure `#5B9BD5`
- Editorial Charcoal Ink: `#121821`
- Tangerine Action Pill: `#FF5A1F`
- Pure Cloud White Surface: `#FFFFFF`

## Page Sections & Interactive Mechanics
1. **Top Floating Frosted Pill Navbar:** Centered translucent white pill (`backdrop-filter: blur(12px)`, `rgba(255,255,255,0.78)`) with cloud-spark logo + `DAYDREAM` left, `Product / Templates / Customers / Pricing` center, and ink-black pill button `Get Started Free` right.
2. **240vh Sticky 2.5D Surreal Sky Hero Stage:**
   - **Plane 1 (Backdrop, `0.2x` scroll speed):** Full-bleed `bg-surreal-sky-arch.jpg` slowly zooming (`scale(1 → 1.08)`) as the user scrolls toward the archway.
   - **Plane 2 (Centered Editorial Hero Block, `z-index: 20`):**
     - Micro pill badge: `✦ THE VISUAL OS FOR CREATIVE MINDS`
     - Massive centered `Fraunces` 800 serif headline: `THINK OUT OF THIS WORLD.` (`clamp(3.2rem, 6.2vw, 6rem)`, `line-height: 0.96`, `#121821`)
     - Concise centered subheadline: `The collaborative visual workspace where scattered inspiration becomes reality. Built for teams who think in pictures.`
     - **Interactive Floating Command Pill:** Pure white elevated search/prompt bar (`Start a blank canvas...` with live interactive template suggestions when focused, e.g., *"Spring Campaign Moodboard"*, *"3D Product Launch Deck"*, *"Brand Identity System"*) + vibrant `#FF5A1F` pill button `LAUNCH STUDIO →`.
   - **Plane 3 (Surreal Floating Parallax Props, `z-index: 15` & `z-index: 25`):**
     - Left: `prop-chrome-plane.png` gliding upward and rightward (`1.3x` scroll speed + gentle float).
     - Right: `prop-glass-sphere.png` drifting upward (`1.1x` scroll speed).
     - Mid-foreground around the staircase: `prop-moodboard-cluster.png` with subtle multiplayer cursor pills (`@maya pinning ✦`, `@leo editing ✎`) drifting on scroll.
3. **Interactive Template Worlds & Pricing Section (Below Fold):**
   - Clean sunlit `#F7FAFC` editorial section showcasing 3 interactive starter canvas cards (Moodboards, Spatial Decks, Asset Libraries) with one-click preview modals, followed by a crisp 3-tier transparent pricing table (`Starter Free`, `Pro $18/mo`, `Studio $45/mo`) with monthly/annual toggle.
