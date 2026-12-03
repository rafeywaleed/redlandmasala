# Design: RedLand Masala

The locked system. Every skill run (Hallmark, awwwards, design-taste-frontend, high-end-visual-design, landing-page-design) reads this first, and every page shares it. Change it on purpose; this file is the rule. Full rationale is in PLAN.md §2–§3.

## System
- Genre: editorial (premium consumer food brand)
- Theme: custom (vibe: "spice as pigment, painted, quiet, precise")
- Concept: "Ground colour": each spice is a pigment; painterly watercolour washes and brush masks are the art layer (≤ 1 per screen); 90% clean editorial
- Bilingual: English + Telugu (`/te/`), Telugu set large as a graphic counterpart

## Tokens (`src/styles/tokens.css` is the source of truth)
```css
:root {
  --paper: #F2EADF; --paper-2: #E4D6C3; --ink: #1B110C; --ink-muted: #6B5B50;
  --laterite: #A63A20; --chilli: #D23A1E; --haldi: #E3A21A; --leaf: #3E5A2B;
  --rule: color-mix(in oklab, var(--ink) 14%, transparent);
  --font-display: "Zodiak", ui-serif, serif;          /* roman only in heads */
  --font-body: "Ranade", ui-sans-serif, sans-serif;
  --font-telugu: "Anek Telugu Variable", "Ranade", sans-serif;
  --fs-display: clamp(52px, 4.6vw + 35px, 152px);
  --fs-h1: clamp(40px, 4.4vw + 24px, 88px);
  --fs-h2: clamp(30px, 2.8vw + 20px, 60px);
  --fs-h3: clamp(21px, .65vw + 19px, 28px);
  --fs-lead: clamp(18px, .37vw + 17px, 22px);
  --fs-body: clamp(16px, .19vw + 15.3px, 18px);
  --fs-small: clamp(13px, .1vw + 12.6px, 14px);
  --radius: 2px; --radius-pill: 999px;
  --lift: 0 24px 48px -24px rgb(27 17 12 / .35);
  --ease-out: cubic-bezier(.22,1,.36,1); --ease-in-out: cubic-bezier(.65,0,.35,1); --ease-press: cubic-bezier(.3,.7,.4,1);
  --t-press: 140ms; --t-state: 240ms; --t-reveal: 560ms; --t-art: 900ms;
  --container: 1440px; --gutter: clamp(16px, 4vw, 56px);
}
```
Per-product `pigment` / `pigmentInk` live in product data and are contrast-checked at build (≥ 4.5:1).

## Allowed text pairs
ink/paper 15.56 · ink-muted/paper 5.44 · laterite/paper 5.42 · white/laterite 6.47 · paper/leaf 6.52 · paper/ink 15.56 · haldi/ink 8.35 · ink/haldi 8.35 · white/chilli 4.81 (small badges only). Forbidden: ink/chilli (3.86), #7A6A5E/paper (4.35).

## Rules
- Labels: body face, one step smaller, sentence case, `--ink-muted`. Never tracked capitals, never eyebrows above headings.
- No middle-dot meta strings, no em/en dashes in visible copy, no italic word inside a roman heading.
- Grid 12/6/4 columns; container capped at 1440px and centred; `overflow-x: clip` on html and body.
- Radius 2px everywhere; pill only for the WhatsApp button and size chips. One shadow token (`--lift`).
- Motion: GSAP ticker is the only clock (Lenis on fine pointers only). Animate transform, opacity, clip-path, mask only. Hover states mirrored by `.is-active` at mobile screen centre. Full reduced-motion path; content visible with JS off.
- Imagery: one light (warm key from the left, laterite stone); painted art is single-pigment watercolour on white paper. No people, no faces, no stock, no generated "factory".

## Exports
Fonts: Zodiak, Ranade (Fontshare, self-hosted woff2); Anek Telugu (@fontsource-variable). Logo: traced faithful SVG of the registered RedLand mark.
