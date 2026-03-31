# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server
npm run build     # Production build
```

No lint or test commands are configured.

## Architecture

This is a single-page React 18 + Vite 6 landing page for **SODY**, a nootropic sparkling drink brand.

### Entry points
- `src/main.tsx` → `src/app/App.tsx` → `src/app/routes.tsx`
- Routes: `/` (Home), `/privacy`, `/terms`
- `src/app/Home.tsx` wraps `Desktop14` with Lenis smooth scroll

### Main page component
`src/imports/Desktop14.tsx` (~2300 lines) is the entire landing page. It contains all sections, all scroll animations, and the flavor picker integration. Sections in order:
1. Top callout banner
2. Hero
3. Scrolling marquee
4. Benefits "The Wall" (ingredients table)
5. `FlavorPickerSection` (3D can viewer)
6. Community/Socials ("HAVE YOU SEEN SODY?")
7. Pre-footer teaser + email signup
8. Footer

`FadeInView` is a reusable scroll-triggered fade-in wrapper defined at the top of this file.

### Flavor Picker (3D)
Split across three files in `src/app/components/FlavorPicker/`:
- `index.tsx` — orchestration, state, scroll sync
- `FlavorScene.tsx` — Three.js canvas (React Three Fiber), loads `/models/sody_can.glb` + per-flavor textures from `/public/textures/`
- `FlavorUI.tsx` — `FlavorDetails` and `FlavorModal` components

The `MOCK_FLAVORS` array (defined in `Desktop14.tsx`) holds all flavor data: name, color, texture URLs, nutrition facts, sweetness level, etc.

### Styling
- **Tailwind CSS v4** configured via `src/styles/tailwind.css`
- **CSS variables** in `src/styles/theme.css` — brand colors, dark scale, radii, font tokens. Always use these vars rather than hard-coded values.
- Key tokens: `--brand-yellow: #e5ef19`, `--dark-100` through `--dark-700`, `--radius-btn: 100px`
- **Fonts**: `font-primary` = Decalotype Bold (display headings), `font-secondary-regular` / `font-secondary-medium` = Neutral Sans

### Animation stack
- `motion/react` (Framer Motion v12) — most component animations, scroll-driven values
- `Lenis` — smooth scroll, initialized in `Home.tsx`
- Scroll-triggered reveals use `useInView` (react-intersection-observer) + `FadeInView`

### Copywriting workflow
`copywriting.md` at the project root is the **source of truth for all text content**. When the user edits copy there and asks to sync, find the matching strings in `Desktop14.tsx` (and other components) and update them.

### Analytics
`src/app/analytics.ts` + `src/app/components/AnalyticsTracker.tsx` — Google Analytics with page view tracking, scroll depth events, and custom checkout events.

### Other notable files
- `src/app/components/CatCursorAnimation.tsx` — pixel cat cursor that follows mouse
- `src/imports/svg-uyofz9rk2p.ts` — large SVG path data (do not edit manually)
- `public/models/` — GLB 3D models
- `public/textures/` — per-flavor can textures
