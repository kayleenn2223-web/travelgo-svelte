<<<<<<< HEAD
# TravelGO — Secluded Wilderness Retreats

A responsive, dark-luxury single-page travel & hospitality web application built with **SvelteKit (Svelte 5 Runes)** and **Tailwind CSS v4**. The experience flows continuously across four integrated sections with smooth anchor navigation, scroll-triggered reveals, interactive lodge filtering, a custom dark topographic map, and a reactive reservation calculator.

---

## Technology Stack

- **Framework:** SvelteKit (`@sveltejs/kit` v3) + Svelte 5 (runes mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`, `@tailwindcss/forms`)
- **Language:** JavaScript with JSDoc type annotations
- **Typography:** Cormorant Garamond, EB Garamond, Lato, Inter, Spline Sans Mono & Material Symbols Outlined
- **Runtime / Package Manager:** Node.js & npm

---

## Installation & Development Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run type and Svelte template checks
npm run check

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Folder Structure

```text
src/
├── app.html                         # Root HTML shell, Google Fonts, smooth scroll & dark defaults
├── lib/
│   ├── components/
│   │   ├── Navbar.svelte            # Fixed luxury glass header (`backdrop-blur-xl bg-black/60`) + gold CTA
│   │   ├── Hero.svelte              # Section 1: Multi-layer parallax hero, Svelte fade/fly reveal & gold search bar
│   │   ├── CuratedEscapes.svelte    # Section 2: Dawn forest parallax divider, quick search & horizontal carousel
│   │   ├── CatalogMap.svelte        # Section 3: Advanced filters, 60/40 lodge grid & interactive dark SVG map
│   │   ├── LodgeDetail.svelte       # Section 4: 5-photo mosaic, lightbox, reviews & sticky booking card
│   │   └── Footer.svelte            # Minimal editorial footer with quick section links
│   ├── data/
│   │   └── lodges.js                # Structured lodge catalog, suites, amenities & guest review data
│   ├── styles/
│   │   └── animations.css           # Keyframes, scroll reveal classes & prefers-reduced-motion rules
│   └── utils/
│       └── reveal.js                # Reusable Intersection Observer Svelte action (use:reveal)
└── routes/
    ├── +layout.svelte               # Imports global Tailwind CSS and favicon
    ├── +page.svelte                 # Single-page orchestrator connecting all 4 sections & shared state
    └── layout.css                   # Tailwind v4 @theme palette, fonts, spacing & animation imports
static/
└── images/                          # Local high-resolution dark luxury cabin photography
```

---

## Major Components Overview

- **`Navbar.svelte`**: Fixed luxury glass header (`backdrop-blur-xl bg-black/60 border-b border-white/10 z-50`) with a glowing metallic gold CTA button (`#c5a059`).
- **`Hero.svelte`**: Uses Svelte `fade` and `fly` transitions for staggered entrance animations on page load, multi-layer background parallax, and a gold-accented glassmorphic search bar.
- **`CuratedEscapes.svelte`**: Features a scroll-parallax forest divider, quick filter bar, and a horizontal snap-scroll carousel with Prev/Next arrows, mouse-drag panning, custom gold scrollbar, and `duration-700` hover zoom with inner shadow glow.
- **`CatalogMap.svelte`**: Provides live filtering by date, guest capacity, max price slider, amenity pills, and sort order. Pairs the filtered grid with an interactive dark SVG topographic map with zoom controls, gold price pins, and a live preview card.
- **`LodgeDetail.svelte`**: Displays a parallax forest header, 5-image mosaic with `duration-700` hover zoom (plus a keyboard-accessible photo lightbox), architectural details, rating breakdown bars, guest reviews, and a sticky booking card that recalculates nightly totals dynamically.

---

## Animation Implementation Overview

1. **CSS Keyframes (`src/lib/styles/animations.css`)**: Hero entrance animations (`sylvan-fade-up`, `sylvan-fade-in`) and the floating scroll cue (`sylvan-float-arrow`) use GPU-friendly `opacity` and `transform` properties only.
2. **Intersection Observer Action (`src/lib/utils/reveal.js`)**: Any element tagged with `use:reveal={{ delay: 100 }}` remains hidden until intersecting the viewport, animates in once, and unobserves itself immediately so animations do not replay unnecessarily.
3. **Accessibility (`prefers-reduced-motion`)**: Both `reveal.js` and `animations.css` disable scroll-reveal transitions, parallax motion, and smooth scrolling when the user's OS prefers reduced motion.
=======
# travelgo-svelte
>>>>>>> 322d33501ec2e133bcd81ce60e08df148affdb9d
