# Portfolio Speed & Smoothness Optimization Design

## Intent & Why
Make every route of the portfolio (`index.html`, `projects/`, `experience/`, `about/`, `blog/`, `contact/`, `404.html`) load faster and animate without main-thread stalls or GPU jank while keeping the current visual design, layout, and transition timings unchanged.

## Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Cut image and video transfer sizes via WebP conversion and video tuning.
  - Eliminate render-blocking font/script loading and oversized icon bundle parsing (`lucide.min.js`).
  - Remove layout thrashing, unthrottled scroll work, full-DOM icon re-scans, and off-screen animation/video overhead.
  - Replace GPU-expensive live blur/drop-shadow filters with visually equivalent CSS.
- **Non-Goals:**
  - Rewriting the static multi-page site into an SPA or adding client-side page routing.
  - Changing visual styling, typography, card layouts, or copy.
  - Shortening intentional dramatic timings (such as the 1,900 ms profile-gate transition synced with `netflix-sound.mp3`), unless a specific transition causes measurable lag.
- **Anti-Goals:**
  - Breaking Open Graph / Twitter Card `og:image` / `twitter:image` compatibility (keep PNG/JFIF meta image paths valid).
  - Duplicating HTML markup across `app.js` and subpage HTML files.

## Constraints
- Static HTML/CSS/vanilla JS site with no build step; optimizations must run cleanly from static files.
- Keep `window.lucide.createIcons(...)` compatible so `app.js` and `404.html` continue working cleanly.
- Keep root directory clean (any helper scripts go in `temp/`).

## Approaches Considered
1. **Approach 1 — Full Compression + Render-Path + JS/CSS Tuning (Selected):**
   Compress UI images to WebP, optimize background videos (`preload="metadata"`), trim `sw.js` precache, move Google Fonts to HTML `<link rel="preconnect">` + stylesheet links, subset `lucide` to used icons, add `defer`, scope `iconify(root)`, remove forced reflows and unthrottled listeners, pause off-screen media/animations, and swap heavy CSS filters/blurs for GPU-cheap equivalents.
   *Why selected:* Addresses both network payload (MBs of unoptimized PNGs/JS) and runtime frame-time bottlenecks without altering the site's architecture or look.
2. **Approach 2 — JS/CSS Runtime Tuning Only:**
   Skip image/video compression and only optimize scripts and styles.
   *Why rejected:* Leaves ~8–10 MB of unoptimized PNGs and videos on the network path.
3. **Approach 3 — Static Pre-rendering + Critical CSS Inlining:**
   Pre-render `#site` HTML into all 6 route files and inline critical CSS per page.
   *Why rejected:* Duplicates markup between `app.js` and HTML pages and complicates maintenance.

## Architectural & Implementation Decisions
- **Media & Service Worker:**
  - Convert UI PNGs (`assets/images/projects/*.png`, `assets/images/profile/*.png`, `assets/images/certificates/*.png`, `assets/icons/logo.PNG`) to `.webp` via `ffmpeg` (keeping originals intact where referenced by `og:image` / `twitter:image` / `apple-touch-icon` / `manifest.json` or fallback).
  - Re-encode/verify `.webm` background videos for smooth playback, switch `<video>` elements in `app.js` to `preload="metadata"`, and pause background videos when scrolled off-screen or when `document.hidden` is true.
  - Trim `sw.js` `PRECACHE_URLS` to the core shell (`.css`, `.js`, logo, core profile assets) and bump cache/query versions consistently (`?v=40`, `az-portfolio-v40`).
- **Critical Render Path & Icons:**
  - Remove `@import` from `assets/css/styles.css` line 1 and add `<link rel="preconnect">` + Google Fonts `<link rel="stylesheet">` to the 7 HTML pages.
  - Generate `assets/vendor/lucide-subset.min.js` containing only the ~45–50 icons used across `app.js` and `404.html`, keeping the same `lucide.createIcons({ attrs, root })` interface, and load scripts with `defer`.
  - Add `decoding="async"` on rendered `<img>` tags and `fetchpriority="high"` on critical hero/profile images.
- **JS Runtime & Layout:**
  - Update `iconify(root = document)` to scan only the changed container (falling back cleanly to `document`).
  - Replace synchronous `void el.offsetWidth` in `staggerStageItems` with double-`requestAnimationFrame`.
  - Fix `bindRailInteractions` drag `mousemove` layout thrashing by caching `railRectLeft` on `mousedown` and batching `scrollLeft` + `updateArrows` in `requestAnimationFrame`.
  - Throttle `window` scroll (`netflix-nav`) and `#article-modal` scroll progress via `requestAnimationFrame` with `{ passive: true }`.
  - Pause off-screen `.skills-marquee-track` and off-screen `.title-rail` teaser animations via `IntersectionObserver` + `visibilitychange`.
- **CSS Compositor & Paint:**
  - Replace `filter: blur(65px)` on `.eledra-ambient-glow` with an equivalent multi-stop `radial-gradient` (no live blur pass).
  - Replace `filter: drop-shadow(...)` on `.title-card:hover` with GPU-friendly `box-shadow` and add `contain: layout style` on cards/rails.
  - Add `content-visibility: auto` (with `contain-intrinsic-size`) on below-the-fold sections (`.episodes`, `.catalog`, `.blog-feed-section`, `.eledra-footer`).
  - Limit `scroll-behavior: smooth` to user/programmatic triggers where needed without fighting drag-to-scroll.

## Left to Implementation Plan
Exact target pixel dimensions/quality settings per image category, exact list of Lucide icon names extracted from `app.js` and `404.html`, and browser verification steps (DevTools performance/console/network checks across pages).
