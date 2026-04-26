@AGENTS.md

# Portfolio — Project Conventions

## Stack
Next.js 16 (App Router, Turbopack, React Compiler enabled), React 19.2, TypeScript, Tailwind v4, pnpm.
3D: @react-three/fiber v9 + drei v10 + postprocessing (hero only, lazy-loaded via `next/dynamic`).
Animation: GSAP + ScrollTrigger for scroll choreography, motion (Framer Motion v12) for component micro-interactions.
State: Zustand (`lib/store.ts`). Forms: react-hook-form + zod. Email: Resend.

## Package Manager
Use **pnpm** for everything. Never npm or yarn. Never suggest installing a package without asking first.

## Design System

### Persona
Name: **Vikas Singh Rawat** — vsr.dev (nav brand)

### Color Tokens (CSS custom properties)
```
--color-canvas:   #08080C  (bg-canvas)
--color-canvas-2: #0B0B11
--color-surface:  #0F0F14  (bg-surface)
--color-raised:   #16161E  (bg-raised)
--color-fg:       #F5F5F7  (text-fg)
--color-muted:    #A0A0AA  (text-muted)
--color-subtle:   #60606A  (text-subtle)
--color-g1:       #FF7A3D  (orange)
--color-g2:       #E11D74  (magenta)
--color-g3:       #5B3DF5  (indigo)
--border:         rgba(255,255,255,0.08)
--border-strong:  rgba(255,255,255,0.14)
```

### Gradient Strings (not Tailwind utilities — use in style prop or CSS)
```
--grad:      linear-gradient(120deg, #FF7A3D 0%, #E11D74 50%, #5B3DF5 100%)
--grad-soft: linear-gradient(120deg, rgba(255,122,61,.15) ...)
--grad-text: linear-gradient(120deg, #FFB088 0%, #FF6BAA 45%, #8B7BFF 100%)
```

### Utility Classes (defined in globals.css)
- `.gradient-text` — gradient text clip
- `.gradient-bg` — full gradient background
- `.gradient-border` — pseudo-element gradient border (set `border-radius: inherit` on element)

### Typography
```
--font-display: Space Grotesk  →  font-display class
--font-body:    Inter           →  font-body class (default body)
--font-mono:    JetBrains Mono  →  font-mono class
```

### Radius
```
rounded-sm:   6px
rounded-md:   12px
rounded-lg:   20px
rounded-pill: 9999px
```

### Easing (use in GSAP / style props)
```
--ease-expo:  cubic-bezier(0.16, 1, 0.3, 1)
--ease-quart: cubic-bezier(0.76, 0, 0.24, 1)
```

## File Structure
```
app/
  globals.css          ← design tokens, Tailwind @theme, base styles
  layout.tsx           ← fonts (Space Grotesk, Inter, JetBrains Mono), metadata
  page.tsx             ← assembles all sections
  api/contact/route.ts ← Resend email endpoint

components/
  layout/
    Nav.tsx                   ← floating pill nav (client)
    ScrollProgress.tsx        ← top bar (client)
    ScrollRail.tsx            ← right dots (client)
    ActiveSectionTracker.tsx  ← IntersectionObserver → Zustand (client, renders null)
    EasterEgg.tsx             ← Konami code gradient flip (client)
  sections/
    HeroSection.tsx     ← hero text + dynamic HeroBlob (client)
    AboutSection.tsx    ← bio + metadata card (client)
    WorkSection.tsx     ← work rows + cursor follower (client)
    StackSection.tsx    ← stack chips + tooltips (client)
    ContactSection.tsx  ← form + direct links (client)
    FooterSection.tsx   ← footer (RSC)
  three/
    HeroBlob.tsx        ← R3F canvas, custom GLSL shader blob (client)

lib/
  cn.ts        ← clsx + tailwind-merge
  constants.ts ← PROJECTS, STACK_CATEGORIES, SECTIONS
  store.ts     ← Zustand: activeSection

hooks/
  useReducedMotion.ts ← prefers-reduced-motion
```

## Component Conventions
- React Server Components by default. Mark `'use client'` only where needed.
- Currently: HeroSection, AboutSection, WorkSection, StackSection, ContactSection, all layout/ — all client (need GSAP/motion/state).
- FooterSection is RSC.
- Tailwind only — no CSS modules, no styled-components, no inline style objects (exception: design token CSS vars that can't be expressed as Tailwind utilities, e.g. gradient strings).
- Use `cn()` for conditional classes.
- Never hardcode colors, spacing, durations, or easing — pull from design tokens.

## CSS Cascade Layer Warning
Tailwind v4 puts utilities in `@layer utilities`. ANY CSS rule outside a `@layer` block is "unlayered" and beats ALL layered styles in the cascade (CSS Cascade Level 5 spec). This means an unlayered `* { margin: 0; padding: 0 }` silently overrides `mx-auto`, `px-*`, etc. everywhere.

**Rule**: All base resets MUST live inside `@layer base { }`. All custom utility classes MUST live inside `@layer utilities { }`. The `globals.css` is already structured this way — do not add any CSS outside a `@layer`.

## Container Convention
All sections use the same inner container: `<div className="max-w-[1100px] mx-auto px-6 md:px-8">`.
- `max-w-[1100px]`: constrains to 1100px (creates visible 90px+ side margins at 1280px viewports, 170px at 1440px).
- `px-6 md:px-8`: 24px base horizontal padding, 32px at md+.
- Do NOT use `max-w-[1280px]` — that's too wide and creates no visible margin at common laptop widths.

## Scroll System
- Native scroll only — no Lenis, no smooth scroll library.
- GSAP + ScrollTrigger for all scroll-choreography (reveals, parallax, work row slides).
- `ActiveSectionTracker`: uses `window.scrollY + innerHeight * 0.4` threshold per section offsetTop.
- `scrollTo` helper in Nav/ScrollRail: `window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })`.
- All section elements have `id="hero|about|work|stack|contact"`.

## Reveal System
- `.reveal` class: `opacity: 0; transform: translateY(40px)` (defined in globals.css).
- `[data-reveal-hero]`: hero-specific, animated on mount (not scroll-triggered).
- `data-delay="0.1"` attribute: parsed as GSAP delay seconds.
- `prefers-reduced-motion`: skips GSAP; CSS forces `.reveal` to `opacity:1; transform:none`.

## 3D Hero
- `HeroBlob.tsx`: R3F Canvas with icosahedron geometry (subdivision 64).
- Two meshes: gradient shader blob + transparent wireframe shell.
- Uniforms: `uTime`, `uDistort` (0.42 base), `uScrollMorph` (0→1 as hero scrolls out), `uColorA/B/C`.
- Mouse tracking relative to container rect, smoothed `mx += (target - mx) * 0.05`.
- Lazy-loaded via `next/dynamic({ ssr: false })` in HeroSection.

## Performance Budgets (non-negotiable)
- 60fps on M1 Air, 30fps on Pixel 6a
- LCP < 2.0s, TBT < 150ms
- Initial JS < 250KB gzipped (3D lazy-loads after hero text paints)
- Images via `next/image`, fonts via `next/font`

## Accessibility (non-negotiable)
- Full `prefers-reduced-motion` support — skip GSAP animations, 3D still loads but stops animating.
- Keyboard accessible everything, visible focus rings.
- AAA contrast (≥7:1) on body text.
- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<article>`, `<form>` with labels.
- Skip-to-content link in layout.

## Don't
- No Lenis or smooth-scroll libraries — native scroll only.
- No glassmorphism / heavy backdrop-blur (existing nav blur is fine).
- No new colors outside the gradient system.
- No physics libraries.
- No new dependencies without asking.
- No `any` types.
- Never run git commands — user handles all VCS manually.

## Build Order
hero text → hero 3D → scroll system → about → work → stack → contact → footer → nav → polish.
Get a v1 of every section before polishing any of them. ✓ v1 complete.

## When Unsure
Ask before guessing. Especially on: spacing not in tokens, animation timings, 3D shader decisions, RSC vs Client boundaries.
