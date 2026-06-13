## Vision

A dark, cinematic landing for a heritage kundan/polki gold necklace brand. Charcoal (#0d0d0d) base with rose-gold accents (#e8b4a0 / #f4d4c4), generous spacing, oversized serif display type, and slow, premium motion. Feels like an Apple product page rendered in jewelry-house craft.

Since true GLB jewelry models are heavyweight and need supplied assets, we'll deliver a **photoreal experience using AI-generated 4K renders driven by parallax, scroll, and lighting** — visually equivalent to a 3D hero on Awwwards, without the GLB asset dependency.

## Stack

TanStack Start (React 19 + TS + Vite 7) — equivalent to Next.js for this purpose. Tailwind v4, Framer Motion, GSAP ScrollTrigger, Lenis smooth scroll. R3F kept available for the floating particles canvas only (lightweight).

## Sections

1. **Hero** — full-viewport necklace render, layered parallax (necklace, glow, dust particles, vignette), mouse parallax, animated headline ("Heritage, forged in gold"), dual CTA.
2. **Marquee** — slow infinite scroll of artisan keywords (Kundan · Polki · 22K · Jaipur · …).
3. **Features** — 3 glass cards (Hand-set Kundan, 22K Gold, Lifetime Craft) with hover tilt and rose-gold iconography.
4. **Scroll Storytelling / Benefits** — pinned section, image swaps as user scrolls through 3 craft stages (Cutting → Setting → Polishing), animated illustrative captions.
5. **360° Showcase** — frame-sequence viewer (drag/scroll rotates necklace through ~36 pre-rendered angles) with interactive hotspots (Meenakari back, Polki centerpiece, Pearl drop).
6. **Testimonials** — premium carousel, large pull-quote, brand badges.
7. **Comparison** — Our craft vs Mass-market table, animated row reveals.
8. **FAQ** — accordion, staggered reveal.
9. **Final CTA** — oversized headline, single gold button, gradient halo.
10. **Footer** — minimal, three columns + newsletter.

## Motion system

- Lenis smooth scroll wired globally.
- Framer Motion variants for staggered reveals (used everywhere section-level).
- GSAP ScrollTrigger only for: hero parallax layers, pinned storytelling, 360° scroll-rotate.
- Mouse parallax via `useMotionValue` + spring.
- Reduced-motion respected: disables pin/parallax, keeps fades.

## File structure

```text
src/
  routes/
    index.tsx                  // composes sections, SEO head
  components/
    landing/
      Hero.tsx
      Marquee.tsx
      Features.tsx
      Storytelling.tsx
      Showcase360.tsx
      Testimonials.tsx
      Comparison.tsx
      FAQ.tsx
      FinalCTA.tsx
      Footer.tsx
      Nav.tsx
      shared/
        SectionHeading.tsx
        GlassCard.tsx
        GoldButton.tsx
        Reveal.tsx           // Framer Motion reveal wrapper
        ParticleField.tsx    // R3F particles
        MouseParallax.tsx
    smooth-scroll/
      LenisProvider.tsx
  hooks/
    useScrollProgress.ts
    usePrefersReducedMotion.ts
  lib/
    motion.ts                // shared easings, variants
  assets/                    // .asset.json pointers to AI renders
```

Every section is a self-contained component with a typed `content` prop default-exported from a sibling `*.content.ts`, so copy/images are editable in one place.

## Assets (AI-generated, uploaded via lovable-assets)

- Hero necklace on black velvet, dramatic rim light (4K).
- 3 craft-stage stills (cutting gems, setting kundan, polishing).
- ~36-frame 360° sequence of the necklace (lower-res, ~1200px wide each, lazy-loaded after hero).
- 3 testimonial portraits.
- Subtle noise + gold dust overlays (PNG).

All generated at premium quality, uploaded to CDN as `.asset.json` pointers — repo stays light.

## Theme tokens (src/styles.css)

```text
--background: oklch(0.14 0.005 30)     /* charcoal #0d0d0d */
--surface:    oklch(0.20 0.01 30)      /* #1f1a1a */
--foreground: oklch(0.96 0.01 60)
--muted-foreground: oklch(0.70 0.02 40)
--primary:    oklch(0.80 0.07 40)      /* rose gold #e8b4a0 */
--primary-glow: oklch(0.90 0.05 60)    /* champagne #f4d4c4 */
--border:     oklch(1 0 0 / 8%)
--gradient-gold: linear-gradient(135deg, #e8b4a0, #f4d4c4)
--shadow-luxe:  0 30px 80px -20px color-mix(in oklab, #e8b4a0 25%, transparent)
```

Display font: **Cormorant Garamond** (serif, large). Body: **Inter Tight**. Loaded via `<link>` in `__root.tsx`.

## SEO

Per-route `head()` on index with title "Aurelia — Heritage Kundan Necklaces", meta description, OG + Twitter card using the hero render as og:image, JSON-LD `Product` schema.

## Performance

- Hero image preloaded; 360° frames lazy + decoded on idle.
- Particle canvas capped at 60fps and pauses off-screen.
- `content-visibility: auto` on below-fold sections.
- Reduced-motion fallback.

## Out of scope (call out)

- Real GLB jewelry model (would need user-supplied asset).
- E-commerce / cart (visual landing only).
- CMS — content lives in typed `*.content.ts` files for easy editing.

## Build order

1. Theme tokens + fonts + Lenis + shared primitives (GoldButton, GlassCard, Reveal).
2. Generate all AI assets in parallel, upload via lovable-assets.
3. Hero + Nav + Footer (visible above fold).
4. Features, Storytelling, 360° showcase.
5. Testimonials, Comparison, FAQ, Final CTA.
6. Polish pass: motion timing, responsive checks at 375 / 768 / 1440, reduced-motion.
