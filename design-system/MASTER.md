# Rank Up Digitaly — Design System (Master)

Derived from the UI UX Pro Max database: product profile **Coding Bootcamp** (#79) — the closest
match to an institute that teaches web development, digital marketing and AI.

| Decision | Choice | Source in the skill data |
|---|---|---|
| Landing pattern | Feature-rich showcase + social proof (curriculum, career outcomes must be visible) | `products.csv` #79, `ui-reasoning.csv` #79 |
| Style | Dark Mode (OLED) + minimal, with restrained neon glow | `styles.csv` "Dark Mode (OLED)" |
| Brand colour | Neon green `#39ff14` (kept from the existing site) on deep black | existing site + `styles.csv` accent list |
| Accent | Lime `#b6f500` (existing Patiala pages) | existing site |
| Type | Space Grotesk (headings) + DM Sans (body) | `typography.csv` #3 "Tech Startup" |
| Motion | GSAP ScrollTrigger "Scroll Reveal — Standard": 400–600 ms, `power2.out`, stagger ≤ 0.08 s, ≤ 8 children | `motion.csv` #5 |
| Background | Subtle particle network (tsParticles) + parallax glow, decorative only | `motion.csv` #13 (parallax on background only) |

## Tokens (see `app/globals.css`)

- `--bg #030503`, `--surface #0a100a`, `--surface-2 #101810`, `--line rgba(57,255,20,.14)`
- `--text #f1f7ee`, `--muted #a9b8a5` (≥ 4.5:1 on `--bg`), `--brand #39ff14`, `--accent #b6f500`
- Radius 14 / 20 / 28 px · spacing 4-pt scale · container 1200 px with 16 px mobile gutter

## Rules

1. **SEO first** — every word of copy is server-rendered HTML. Animations only *enhance*: content is
   visible without JavaScript and reveals never start from `display:none` (skill rule: don't hide
   crawler-needed content behind JS).
2. One `<h1>` per page; old section "titles" that were `<h1>` render as `<h2>`.
3. `prefers-reduced-motion` disables Lenis smooth scroll, particles and reveals.
4. Icons are SVG (lucide), never emoji, for UI chrome. Emoji that are part of copy stay.
5. Touch targets ≥ 44 px, visible focus rings in brand green, contrast ≥ 4.5:1.
6. Images are pre-compressed WebP with explicit width/height (no layout shift).
