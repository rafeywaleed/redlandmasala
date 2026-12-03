# RedLand Masala: Website Redesign Plan (v2, final)

> **For the agent that builds the site.** This is an **unattended overnight build**: the user is asleep and will not answer. You never stop for approval, never ask a question and never wait for a phase sign-off. You work through `PROGRESS.md` until every box is ticked and the Definition of Done (§14) is met.
>
> **Source-of-truth order:** `DESIGN.md` (locked visual system) > this `PLAN.md` > any skill's defaults. Skills still run their checks, linters and QA loops in full. When a skill asks intake questions, answer them yourself from this plan ("go ahead" mode) and continue.

---

## 0. Autonomous run protocol (read first, every time you resume)

### 0.1 Kickoff (only on the very first "start building" message)
1. **Schedule the resume reminder.** Call `CronList`. If no job containing `RESUME-REDLAND` exists, call `CronCreate` with:
   - `cron`: `"4,19,34,49 * * * *"` (every 15 minutes, off the :00/:30 marks)
   - `recurring`: `true`
   - `prompt`: `RESUME-REDLAND: You are building the RedLand Masala website unattended. Read d:\Web\redlandmasala\PROGRESS.md and PLAN.md §0, then continue from the first unchecked task without asking anything. If every task is checked and PLAN.md §14 Definition of Done is met, write REPORT.md, call CronDelete on this job, and stop.`
   - The job only fires while the session is idle, so it restarts you whenever you stop, pause or hit a limit. It auto-expires after 30 days.
2. `git init` in `d:\Web\redlandmasala`, add a `.gitignore` (`node_modules`, `dist`, `.astro`, `source-assets/raw-video`, `*.log`), and make the first commit. **Never push and never deploy.** Hosting is decided later.
3. Tick task A1 in `PROGRESS.md` and continue.

### 0.2 On every resume (cron or otherwise)
1. Read `PROGRESS.md`, then `DECISIONS.md`, then the section of this plan for the current task.
2. Run `git status`. If there are uncommitted changes from an interrupted task, inspect them, finish or revert that task, and commit.
3. Continue from the first unchecked box. **Do not redo checked work.**

### 0.3 Working rules
- **Never ask, never wait.** Pick the sensible default, log it in `DECISIONS.md` (one line: date, decision, reason) and keep going. Anything only the owner can supply goes in `OPEN-QUESTIONS.md` and gets a tasteful placeholder in the site (never a fake fact).
- **Commit after every task** with a message like `feat(home): spice flood section`. Tick the box in `PROGRESS.md` in the same commit.
- **Blocked tools:** if a tool fails three times (Flow, Chrome, yt-dlp, a website), log it, use the fallback named in this plan and move on. Come back to it once at the end (task G9).
- **Skills you cannot invoke:** `prototype`, `pick-ui-library` and `review-animations` are user-only. Read their `SKILL.md` and reference files directly from `d:\Web\redlandmasala\.claude\skills\` and apply them by hand.
- **Context:** the conversation will be compacted during a long run. `PROGRESS.md` and `DECISIONS.md` are your memory. Keep them current.
- **Screenshots:** use Playwright (installed in A4) for the site's own screenshots and QA. Keep Chrome (Claude in Chrome) for Google Flow, marketplaces and Google Maps.
- **Honesty:** never invent prices, ratings, reviews, ingredients, certifications, awards, customer names, staff, or photos that pretend to be RedLand's own factory or people.

---

## 1. Brand facts (confirmed by the owner, 2026-12-03)

| Item | Value |
|---|---|
| Brand | **RedLand** (registered mark: "Red Land" brush script in a green-bordered box, ®) |
| Company | **Deccan Food Products** |
| Founded | **1994**. Write "since 1994". Compute any year count in code (`new Date().getFullYear() - 1994`) |
| Range | **133+ masala variants**, pure and blended (confirmed). About 45 have product pages for now. |
| Head office | 550/E, MP Road, Kohir, Sangareddy District, Telangana. Find the PIN and Google Maps link with Claude in Chrome (search "Deccan Food Products Kohir" / "RedLand Masala Kohir"). If not found, link a Maps search URL for the address. |
| Hyderabad branch | Google Maps: https://maps.app.goo.gl/B4WHakrNGg6rDEMY7 · place "RedLand Masala", lat **17.3745412**, lng **78.4710565**. Read the street address from the Maps page in Chrome; if unreadable, show "Hyderabad branch" + "Open in Google Maps". |
| Phones | +91 94416 09423 (primary) · +91 98662 49553 · +91 85019 87553 |
| **WhatsApp** | **+91 94416 09423** (`wa.me/919441609423`). Show the number visibly, not only as a button. |
| Email | dfpkohir@gmail.com |
| Opening hours | **Do not show.** |
| Prices / MRP | **Do not show** anywhere, and add no `offers` to schema. Sachet denominations (₹1, ₹5, ₹10 sachets) are pack *formats*, not price lists. They may appear only as pack names, e.g. "₹1 sachet". |
| FSSAI Lic. | 13615007000118 |
| GSTIN | 36AAFFD5514M1ZB |
| Marketplaces | RedLand is the **only and authorised seller** on Flipkart and other stores. Say "Buy on Flipkart" / "Shop on Amazon" (never "available at retailers"). |
| Wholesale enquiries | Mainly by phone and WhatsApp, with email as a second option |
| Photos | The owner has **no** photos, vector logo or print files right now. Packaging images on the old site are about 5 years old and will be replaced later, so build every image slot so that swapping one file updates the whole site. |
| Analytics | **GA4** |
| Language | English + **Telugu version** (language switch in the header) |

### Channels
- Instagram https://www.instagram.com/redland_masala/ · Facebook https://www.facebook.com/Redland-Masala-102146735263556 · X https://x.com/Redland_spices · YouTube https://www.youtube.com/channel/UCGgIWl4uMB5pp9MJDuzfKSQ
- Flipkart product URLs (verified 2026-12-03):
  - Hyderabadi Biryani Masala https://www.flipkart.com/redland-hyderabdi-biryani-masala/p/itmfe1002b104b73
  - Turmeric Powder https://www.flipkart.com/redland-turmeric-haldi-powder-500-g/p/itm126380192cdf0
  - Red Chilli Powder https://www.flipkart.com/redland-red-chilli-powder-500-g/p/itmbf95757a4960d
  - Rai (Mustard) Powder https://www.flipkart.com/redland-rai-mustard-powder-500-g/p/itm65f09796a387e
  - Chicken Masala https://www.flipkart.com/redland-chicken-masala/p/itm24abad2bdea10
  - Mutton Masala https://www.flipkart.com/redland-mutton-masala/p/itm7f7f1139d0f18
  - Chat Masala https://www.flipkart.com/redland-chat-masala/p/itm04a3cb0e2bcd5
  - Ginger Garlic Paste https://www.flipkart.com/redland-ginger-garlic-paste/p/itma03ddf8153f77
  - Premium Ginger Garlic Paste https://www.flipkart.com/redland-premium-ginger-garlic-paste/p/itm380cab3fbac69
- **Task B4** finds the rest: Flipkart search pages 2+, Amazon.in, BigBasket, JioMart, Meesho, Swiggy Instamart, Zepto and Blinkit, searched in Chrome. Add a store only when a real RedLand listing is found, and save the exact URLs in `src/config/site.ts`.
- YouTube: the known video is `YIEWvdq7Yz8`. Task B5 lists and downloads the rest.

### Old site assets (base `https://redlandmasala.com/`)
Logo `img/1.png` (150×50) · banners `img/banner/banner-1.jpg`, `-2.jpg` · `img/categories/cat-1..5.jpg` · `img/featured/01..020.jpg` (skip 404s) · `img/latest-product/lp-1..18.jpg` (lp-17 is .png) · powders `img/blog/blog-1..10.jpg`, `img/blog/SonthiPowder.jpg` · pastes `img/blog/GG-1.jpg`, `GG-2.jpg`, `GGP.jpg` · masalas `img/blog/Masalas/{MeatMasala, ChickenMasala, ChickenBiryaniMasala, PastaMasala, PaniPuriMasala, CholeyMasala, GaramMasala1, TanChicken, PaneerMasala, NihariMasala, MuttonBiryaniMasala, VegBiryani, BhojwarMasala, PavBhajiMasala, SambarMasala, SabjiMasala, TeaMasala, FishMasala, NoodlesFriedMasala, IdliKaram, HyderabadiBiryaniMasala, ChatMasala, KurkuraMasala, C65Masala, GaramMasala, SGaramMasala}.jpg`. These are low resolution (110–570 px). Use them as **references and sources only**; see §5.

Old page URLs to 301 (crawl for more): `index.html, aboutus.html, contact.html, powders.html, masalas.html, paste.html, pas.html, allmixpowders.html, privacypolicy.html, haldipowder.html, dhaniyapowder.html, mirchipowder.html, blackpepper.html, zeerapowder.html, chickenmasala.html, muttonmasala.html, hyderabadibiryanimasala.html, chatmasala.html, ggpaste.html, ggpastegold.html, ggpastepre.html`.

### Product catalogue
- **Powders:** Haldi (Turmeric), Mirchi (Red Chilli), Stemless Red Chilli, Dhaniya (Coriander), Black Pepper, White Pepper, Zeera (Cumin), Methi (Fenugreek), Sonth (Dry Ginger), Aamchoor (Dry Mango), Rai (Mustard).
- **Masalas:** Chicken, Mutton (Meat), Chicken Biryani, Mutton Biryani, Veg Biryani, Hyderabadi Biryani, Hyderabadi Traditional, Chicken 65, Tandoori Chicken, Fish, Nihari, Bhojwar, Garam, Special Garam, Shahi Garam, Non-Veg, Veg (Sabji), Paneer Butter, Choley, Pav Bhaji, Sambar, Rasam, Idli Karam, Dosa, Chat, Pani Puri, Tea, Noodles and Fried Rice (Chinese), Pasta, Fryums Kurkura, Potli.
- **Pastes:** Ginger Garlic Paste, Ginger Garlic Paste Premium, Ginger Garlic Paste Gold.
- **Blends:** Special Garam Powder, Bhojwar Powder, Garam Powder.
- Pack sizes come from the old homepage. Copy them exactly per product. Examples: Haldi in ₹1 and ₹5 sachets plus 50, 100, 200 and 500 g; Ginger Garlic Paste in ₹2, ₹3 and ₹5 sachets plus 100 g, 200 g, 500 g, 1 kg, 5 kg and 10 kg. Where a product has none listed, show "Pack sizes on request".

---

## 2. Creative direction: "Ground colour"

### 2.1 The idea
*Ground* means two things here: a ground spice, and the ground it grows in. The name RedLand points to the red earth of the Deccan. Turmeric, chilli and coriander are also natural pigments, and turmeric has been used as a dye for centuries. So the site treats **each spice as a pigment**. Its colour is the system, and painterly washes of that pigment are the art.

This is **artistic and restrained, never literal**. There are no farm photos, no map pins and no "plateau" graphics. The red earth appears only as **painted art**: loose watercolour washes and dry-brush strokes in laterite red, as if a painter had worked with spice pigment on cold-press paper. 90% of the site is clean, editorial and quiet. The painterly layer is the 10% that makes it feel made by hand.

### 2.2 Signature devices (build all of them, and nothing gimmicky beyond them)
1. **Spice colour system.** Every product has its own pigment token. Product pages, cards and the Spice Flood are tinted from it, so the catalogue reads like a paint chart.
2. **Pigment washes.** A small library of watercolour bloom and dry-brush textures, generated in Flow (Appendix A.3) in each spice colour. They sit *behind* packshots and section openings at low intensity, and are also used as **brush-stroke reveal masks** for images (CSS `mask-image` animated with `mask-position` or `mask-size`). Never more than one wash per screen.
3. **Bilingual typography.** Each product name is set in English and in large Telugu script, used as a graphic counterpart, as the real packs do. Telugu always uses `lang="te"`.
4. **Printed-label detailing**, refined and professional: product specs are set like a carton's side panel (net weight options, FSSAI line, "Manufactured by Deccan Food Products"), with hairline rules and tabular figures. It should read as precise packaging typography, never kitsch.
5. **"Sachets from ₹1 to 10 kg tubs".** One section shows the pack formats in a true-to-scale row. Real and specific: it says RedLand serves every kitchen, from home cooks to hotels.

### 2.3 Professional bar
- It must feel like a premium Indian food brand (the bar is brands like Paper Boat or The Whole Truth, a gourmet spice house, Aesop-level restraint), not a template and not a craft fair.
- Calm hierarchy, generous whitespace, one idea per screen, about 80 words per screen at most.
- No jokes or cute copy anywhere, including the 404 page.

### 2.4 Banned
- **Fonts:** Inter, Roboto, Open Sans, Lato, Poppins, Montserrat, Raleway, DM Sans, Playfair, Cormorant, Fraunces, Lora, Cairo, system-ui as a visible face.
- **Visual:** purple or blue gradients, gradient text, glassmorphism, neon, cards inside cards, emoji icons, decorative icon rows, three equal feature cards, logo walls, `rounded-2xl` + shadow on everything, pill buttons everywhere, custom cursors, magnetic buttons, endless marquees, loaders longer than 1.5 s, horizontal-scroll as the only idea.
- **Hallmark floor:** no eyebrow labels above headings; no tracked-capital or small-caps labels (labels are the body face, a step smaller, sentence case); no middle-dot-joined meta strings; no arrows glued to link text; no decorative status dots; no single italic word inside a roman heading; no `transition: all`; never animate width, height, top or left; `overflow-x: clip` (never `hidden`, never `100vw`).
- **Copy:** no em or en dashes in visible text. Never use "elevate", "unleash", "journey", "symphony", "experience the authentic", "taste the tradition", "crafted with love", "it's not just X, it's Y".
- **Images:** no stock people, no generated faces, no generated "factory" or "our team" images, no brass-and-paisley "Indian" props.

### 2.5 Copy voice
Plain, warm, exact, as a family manufacturer from Kohir with 30+ years behind it would talk. Use facts: since 1994, Kohir, 133+ variants, ₹1 sachets to 10 kg tubs, FSSAI licensed, sold by RedLand on Flipkart. Use the **copywriting** skill to write and **copy-editing** to remove AI tells. Starting hero lines to refine:
- "Masala, ground in Telangana since 1994."
- "The colour of a good kitchen."
- "From a ₹1 sachet to a 10 kg tub, the same masala."

---

## 3. Design system (also locked in `DESIGN.md`)

### 3.1 Typography (checked against Hallmark's face registry: Zodiak is clear as display)
| Role | Face | Source | Weights |
|---|---|---|---|
| Display (headings, big numerals) | **Zodiak** (variable, high-contrast serif) | Fontshare (ITF, free commercial licence); self-host the woff2 | 400 to 700, roman only (no italic words in heads) |
| Body, UI, labels | **Ranade** (humanist sans) | Fontshare; self-host | 400, 500, 600 |
| Telugu (all Telugu text, both sites) | **Anek Telugu** (variable) | `@fontsource-variable/anek-telugu` | 400 to 700 |
| Wordmark | the **real RedLand logo** (traced SVG), never typed | | |

- `font-synthesis: none`; `font-display: swap`; metric-matched fallbacks (`size-adjust`, `ascent-override`, `descent-override`) so swapping fonts does not shift the layout.
- Preload only Zodiak (the weight used in the hero) and Ranade 400.
- Use `font-variant-numeric: tabular-nums lining-nums` in spec panels.
- Telugu body line-height is **1.75** (tall glyphs), and Telugu headings 1.2. Never apply negative tracking to Telugu.

Fluid scale (360 → 1440 px, `clamp()`):
| Token | Size | Line-height | Tracking |
|---|---|---|---|
| `--fs-display` | 52 → 152 px | 0.92 | -0.025em |
| `--fs-h1` | 40 → 88 px | 0.98 | -0.02em |
| `--fs-h2` | 30 → 60 px | 1.04 | -0.015em |
| `--fs-h3` | 21 → 28 px | 1.2 | -0.01em |
| `--fs-lead` | 18 → 22 px | 1.5 | 0 |
| `--fs-body` | 16 → 18 px | 1.6 | 0 |
| `--fs-small` | 13 → 14 px | 1.45 | 0 (sentence case labels, `--ink-muted`) |

Measure: 60–72ch for body, 18ch max for display heads.

### 3.2 Colour (contrast measured, WCAG 2.2)
| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F2EADF` | main light background (limewash). Never pure white |
| `--paper-2` | `#E4D6C3` | secondary surface, dividers |
| `--ink` | `#1B110C` | text on light; dark section background ("roast") |
| `--ink-muted` | `#6B5B50` | secondary text (5.44:1 on paper, 4.56:1 on paper-2) |
| `--laterite` | `#A63A20` | **brand primary**: primary buttons, links, key accents |
| `--chilli` | `#D23A1E` | focus ring, active states; fill only with white text |
| `--haldi` | `#E3A21A` | accent on dark sections; as a fill, use ink text |
| `--leaf` | `#3E5A2B` | from the logo border: WhatsApp and "buy" contexts, success |

Allowed text/background pairs (keep to these):
| Pair | Ratio | Use |
|---|---|---|
| ink on paper | 15.56 | body |
| ink-muted on paper | 5.44 | secondary text |
| laterite on paper | 5.42 | links, headings accent |
| white on laterite | 6.47 | primary button |
| white on chilli | 4.81 | small active badges only |
| paper on leaf | 6.52 | WhatsApp button |
| paper on ink | 15.56 | dark sections |
| haldi on ink | 8.35 | accent text on dark |
| ink on haldi | 8.35 | haldi fills |
| ~~ink on chilli~~ | 3.86 | **forbidden** |
| ~~#7A6A5E on paper~~ | 4.35 | **forbidden**: the old muted grey fails |

- Non-text UI (borders of inputs, focus rings) must reach ≥ 3:1 against the background. Hairline decorative rules may be lower.
- **Per-spice tokens** in product data: `pigment` (the swatch) and `pigmentInk` (text colour on it). Starting pigments: haldi `#E3A21A`, mirchi `#B8261A`, stemless chilli `#C7361F`, dhaniya `#8A8445`, black pepper `#2A2420`, white pepper `#D9CDB8`, zeera `#8A5A2E`, methi `#C9A24A`, sonth `#CDB28A`, aamchoor `#D7B56D`, rai `#B8913A`, garam family `#6B3A22`, chicken/C65/tandoori `#C4471F`, biryani family `#9C4A1A`, mutton/nihari `#7A2E1C`, veg family `#6F7A3A`, sambar/rasam `#B5561E`, chat/pani puri `#5E6B2E`, tea `#8C5A3C`, pastes `#C9B27C`.
- `scripts/check-contrast.mjs` runs before `astro build` and **fails the build** if any `pigmentInk`/`pigment` pair is below 4.5:1, or any token pair used in CSS falls below its rule.

### 3.3 Space, grid, shape, depth
- 4 px base; scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- 12 columns ≥ 1024 px, 6 columns 640–1023 px, 4 columns < 640 px. Container capped at 1440 px and centred; gutters `clamp(16px, 4vw, 56px)`. At 1920 px only the gutters grow.
- Image grids use `minmax(0,1fr)` tracks; display heads get `overflow-wrap: break-word; min-width: 0`.
- Radius: **2 px** (labels, inputs, buttons, cards). `999px` only for the WhatsApp button and pack-size chips.
- Borders: 1 px `color-mix(in oklab, var(--ink) 14%, transparent)`.
- Shadow: one token only, `--lift: 0 24px 48px -24px rgb(27 17 12 / .35)`, for lifted packshots.
- Paper grain: one SVG noise layer at 4% opacity, `pointer-events:none`, removed under `prefers-reduced-transparency`.

### 3.4 Motion
- Easing: `--ease-out: cubic-bezier(.22,1,.36,1)`, `--ease-in-out: cubic-bezier(.65,0,.35,1)`, `--ease-press: cubic-bezier(.3,.7,.4,1)`.
- Durations: 140 ms (press), 240 ms (hover/active colour), 560 ms (reveals), 900 ms (image and wash reveals), scrubbed for pinned scenes. Nothing un-scrubbed runs longer than 1.2 s.
- **One clock:** use the awwwards engine (`~/.claude/skills/awwwards/references/engine.md`). Lenis is driven by `gsap.ticker`; there are no stray `requestAnimationFrame` loops or scroll listeners.
- GSAP animates only `transform`, `opacity`, `clip-path`, `mask-position`/`mask-size`. Never set a CSS `transform` on an element GSAP animates; use the individual `translate`/`scale`/`rotate` properties in CSS.
- Lenis runs on desktop only (`(hover:hover) and (pointer:fine)`). Touch devices keep native scrolling.
- **Reduced motion:** no Lenis, no pinning, no scrub, no parallax, no video autoplay (show posters instead), and all content visible. Only fades of 200 ms or less remain. Pages must also read fully with JS off.

---

## 4. Stack and architecture

### 4.1 Why Astro (and not a React app)
- This is a **content site** (about 100 pages in English plus about 100 in Telugu). Astro outputs plain HTML with **zero JavaScript by default**, so it gets the best Core Web Vitals and the cleanest SEO. A React SPA, or Next.js, ships a framework runtime on every page.
- It deploys as **static files to any host** (the current LiteSpeed shared hosting, Cloudflare Pages, Netlify or Vercel), which fits "hosting later".
- React is still available: any component that truly needs it can be a React island (`@astrojs/react`). Nothing in this plan needs it.
- The awwwards skill also recommends Astro for animation-led static showcases (about 75 KB of JS with the full motion engine, against about 250 KB on Next.js), and ships a tested Astro adapter.

### 4.2 Packages
Astro (latest) + TypeScript strict · **plain CSS with design tokens** (`src/styles/tokens.css` at `:root`; scoped component styles; CSS cascade layers `reset, tokens, base, components, utilities`) · GSAP (+ ScrollTrigger, SplitText) · Lenis · `@astrojs/sitemap` · `astro:assets` (`sharp`) · `@fontsource-variable/anek-telugu` · `lite-youtube-embed` · `satori` + `@resvg/resvg-js` for OG images · dev: `playwright`, `axe-core`, `@astrojs/check`, `lighthouse`.
No Tailwind: Hallmark and awwwards both want tokens in plain CSS, and Tailwind's transform utilities fight GSAP.

### 4.3 Page transitions
Use **Astro `<ClientRouter />`** with the awwwards `src/engine/astro.ts` adapter (`~/.claude/skills/awwwards/references/astro.md`). Leave/enter animations: a pigment wash wipes across in the destination page's colour (500 ms), and the content fades up. The packshot morphs from the card to the product page with `transition:name={"pack-" + slug}`. Every page-level effect is created in the engine's page hook and cleaned up on navigation.

### 4.4 File structure
```
redlandmasala/
  PLAN.md  DESIGN.md  PROGRESS.md  DECISIONS.md  OPEN-QUESTIONS.md  REPORT.md (at the end)
  .claude/skills/          # local design skills (already copied)
  source-assets/           # not shipped
    original/  (downloaded old site images + content.md + manifest.json)
    flow/      (Flow outputs, named by Appendix A IDs)
    youtube/   (downloaded owner videos)
    upscaled/  logo/
  scripts/ download-originals.mjs  crawl-old-site.mjs  check-contrast.mjs  compress-video.sh
           build-redirects.mjs  og.mjs  shoot.mjs
  public/ .htaccess robots.txt llms.txt manifest.webmanifest favicon.svg icons/ video/
  src/
    config/site.ts         # every contact, social, store URL, GA4 ID, legal number. ONE place
    i18n/en.ts te.ts index.ts   # UI strings + helpers (t(), localizedPath())
    content/config.ts       # zod schemas
    content/products/*.md   # frontmatter EN + TE fields
    content/recipes/en/*.mdx  recipes/te/*.mdx
    content/wholesale/      # wholesale sub-page copy (en/te)
    assets/products/{slug}/pack.png  (+ pack-alt.png)    # swap here to update everywhere
    assets/art/             # pigment washes, brush masks, posters
    styles/ tokens.css base.css
    engine/                 # awwwards engine + astro adapter
    lib/ centerActive.ts whatsapp.ts schema.ts analytics.ts seo.ts
    components/ Header LangSwitch MobileMenu Footer WhatsAppButton PackCard PackStage
                SpecPanel SizeChips TeluguName PigmentWash BrushReveal SpiceFlood PackScale
                CategoryRooms StoryPanel RecipeCard WhereToBuy StoreTile VideoFacade
                Breadcrumbs Seo Faq EnquiryForm ConsentNotice
    layouts/ Base.astro Product.astro Article.astro
    pages/ [...]  and  pages/te/[...]   (see §6)
```

### 4.5 Data schema (`src/content/config.ts`)
```ts
product: {
  slug: string; order: number; featured?: boolean;
  category: 'powders'|'masalas'|'pastes'|'blends';
  name: string; nameTe: string; nameHi?: string;
  pigment: string; pigmentInk: string;
  packs: { label: string; labelTe: string; kind: 'sachet'|'pouch'|'carton'|'jar'|'tub' }[];  // no prices
  summary: string; summaryTe: string;          // 2 sentences, specific
  body?: string;  bodyTe?: string;             // 80 to 150 words: taste, colour, best dishes
  uses: string[]; usesTe: string[];            // dish names
  pairsWith: string[];                         // slugs
  flipkartUrl?: string; amazonUrl?: string; otherStores?: {name:string;url:string}[];
  legacyUrl?: string;                          // old .html path for the 301 map
  image: string;                               // src/assets/products/{slug}/pack.png
  ingredients?: string[];                      // only from the owner (none yet), omit
}
```
Write product copy from general, true culinary knowledge of each spice (what it is, its flavour, which dishes use it). **Never** claim "no preservatives", "100% pure", "organic", a shelf life or ingredients until the owner supplies them.

Starter Telugu names (refine for natural usage; flag all Telugu for native review in `OPEN-QUESTIONS.md`): Haldi పసుపు పొడి · Mirchi కారం పొడి · Dhaniya ధనియాల పొడి · Zeera జీలకర్ర పొడి · Black pepper మిరియాల పొడి · Methi మెంతి పొడి · Sonth శొంఠి పొడి · Ginger garlic paste అల్లం వెల్లుల్లి పేస్ట్ · Garam masala గరం మసాలా · Chicken masala చికెన్ మసాలా · Sambar సాంబార్ పొడి · Idli karam ఇడ్లీ కారం.

---

## 5. Assets

### 5.1 Logo
1. Upscale `img/1.png` ×4 in Flow (image upscale), or with Real-ESRGAN/Upscayl if Flow can't.
2. Vectorise with `potrace` (npm `potrace`) per colour layer (red script, green border, ®). Clean the result by hand in the SVG: smooth curves, exact border rectangle.
3. Overlay the SVG on the original at the same size and check that the letterforms match. **Do not redesign the mark.**
4. Export `logo.svg` (full colour), `logo-paper.svg` (single colour for dark backgrounds) and favicon versions (script "R" mark or full lockup at 32 px, whichever reads).
5. Fallback: use the upscaled PNG at its natural sizes only. Log it in `OPEN-QUESTIONS.md` as "vector logo wanted".

### 5.2 Packshots (the highest-risk assets)
For every product, in this order:
1. **Flow image-to-image** with the old pack image as the reference (Appendix A.4). Accept **only** if the logo, product name, Telugu text and layout match the original pack.
2. Otherwise **upscale ×4** the original, remove the background (Flow edit "remove background", or `@imgly/background-removal-node`), and place it on a generated surface or a pigment wash with a matching soft shadow.
3. Save to `src/assets/products/{slug}/pack.png` (transparent PNG, ≥ 1600 px tall when possible).

No packshot may show wrong text, a wrong logo or a product that doesn't exist. Products with no usable image get a **typographic placeholder card** (pigment swatch + English and Telugu name + RedLand logo), designed to look intentional.

### 5.3 Google Flow (only this account)
- URL: **https://flow.google.com/u/2/** (premium). Never use any other Flow URL or account.
- Drive it with Claude in Chrome. Load the tools in one ToolSearch call: `tabs_context_mcp, tabs_create_mcp, navigate, computer, read_page, find, form_input, file_upload, upload_image, javascript_tool, gif_creator`. Open a new tab, and record a GIF of the first full generation.
- Use Flow's best models: for **images**, the top image model it offers (Nano Banana Pro / Imagen tier); for **video**, the top Veo tier, with audio off or muted.
- Downloads land in the Windows Downloads folder. After each batch, move them with Bash into `source-assets/flow/` and rename them to the Appendix A IDs (`H1-a.mp4`, `W-haldi-2.png`…).
- Generate 2–4 variations per prompt and keep the best one. Reject anything with text, logos, faces, extra fingers, plastic-looking food, or a CG look.
- **Fallback if Flow is unavailable:** pigment washes are made in code (SVG turbulence + displacement filters, rendered to PNG), the hero uses the best packshot on a CSS wash with no video, and the task is logged for G9.

### 5.4 YouTube
- Install yt-dlp (`pip install -U yt-dlp` or `winget install yt-dlp`). Run `yt-dlp --flat-playlist -J <channel>/videos` and `/shorts`, and save the list to `source-assets/youtube/list.json`.
- Download every owner video at the best quality ≤ 1080p into `source-assets/youtube/`. These are RedLand's own videos, so they may be used as clips.
- Use them in three ways: (a) embed the best 1–3 with `lite-youtube` on Home ("Watch") and Our Story; (b) if a video has clean 720p+ footage of products or cooking, cut 4–8 s muted loops from it (ffmpeg) for section backgrounds; (c) build `VideoObject` schema from the yt-dlp metadata.

### 5.5 Delivery
- Images go through `<Picture>` with AVIF + WebP: full-bleed widths [480, 768, 1080, 1440, 1920, 2560], cards [240, 360, 480, 720]. Always give width and height. `fetchpriority="high"` goes on the LCP image only.
- Video (`scripts/compress-video.sh`): desktop 1920 w, H.264 `-crf 26 -preset slow -an -movflags +faststart`, plus VP9 webm `-crf 34 -b:v 0`; mobile 720 w at a 4:5 crop. Hero ≤ 1.2 MB on mobile, others ≤ 800 KB. Each has an AVIF poster. `preload="none"` everywhere except the hero (`metadata`). Skip autoplay on `prefers-reduced-motion` and when `navigator.connection.saveData` is on.
- Alt text is specific and localised ("RedLand Chicken Masala carton", "రెడ్‌ల్యాండ్ చికెన్ మసాలా ప్యాకెట్").

---

## 6. Pages and information architecture
Every route exists in English at `/…` and in Telugu at `/te/…`, with the same slugs.

| Route | Purpose |
|---|---|
| `/` | Home (§7) |
| `/spices/` | All products: category filter (links, not JS-only), plus client search by English or Telugu name |
| `/spices/{category}/` ×4 | Category page: 150–250 words of real copy, grid, FAQ |
| `/spices/{category}/{slug}/` ×~46 | Product page (§8) |
| `/wholesale/` | **Wholesale hub, the main SEO landing** (§9) |
| `/wholesale/hotels-restaurants-caterers/` | Bulk packs for food service |
| `/wholesale/retailers-distributors/` | Sachet strips, cartons, dealership enquiries |
| `/wholesale/bulk-ginger-garlic-paste/` | 1, 5 and 10 kg paste for commercial kitchens |
| `/our-story/` | Since 1994, Kohir, the range, quality and FSSAI, the painted red-earth art |
| `/kitchen/` + `/kitchen/{slug}/` | 6 recipes at launch: Hyderabadi chicken biryani, chicken 65, sambar, pani puri, pav bhaji, Telangana mutton curry |
| `/where-to-buy/` | Flipkart + every verified store, WhatsApp order, call |
| `/contact/` | Phones, WhatsApp, email, Kohir head office, Hyderabad branch (static map image + "Open in Google Maps"), enquiry form |
| `/faq/` | Real questions only (ordering, wholesale, where to buy, storage basics, languages) |
| `/privacy/` `/terms/` | Updated legal pages (adapt the old privacy text; mention GA4) |
| `/404` | Professional: "We couldn't find that page", search, and 6 popular spices |

### Global UI
- **Header:** logo on the left; Spices, Wholesale, Our Story, Kitchen and Where to buy in the centre or right; then the language switch (`EN | తెలుగు`) and a WhatsApp button (leaf green, with the WhatsApp glyph and "WhatsApp"). Transparent over the hero; paper background with a hairline after it. Hides on scroll down and shows on scroll up. 72 px tall on desktop, 60 px on mobile.
- **Language switch:** links to the same page in the other language (`localizedPath`). Remember the choice in `localStorage` (no auto-redirect, for SEO). `hreflang` alternates on every page.
- **Mobile menu:** full-screen ink panel. Large Zodiak links (Telugu equivalents on `/te/`), a staggered reveal (50 ms), and a contact block at the bottom (call, WhatsApp, email). Focus is trapped, Esc and the close button work, and body scroll is locked without layout shift.
- **Floating WhatsApp button:** bottom right, 56 px, leaf green, safe-area aware. It appears after the hero, and hides while the footer is in view and while the mobile menu is open. On product pages it carries that product's message.
- **Footer (ink background):** large logo (paper version), four columns (Spices, Wholesale, Company, Contact), socials (simple, licensed SVG brand icons at 20 px), store links, FSSAI Lic. No., GSTIN, both addresses, and "© {year} Deccan Food Products". The language switch repeats here.
- **WhatsApp messages** (`lib/whatsapp.ts`, localised):
  - Product: `Hello RedLand, I would like to order {product} ({pack}). Quantity: . Delivery PIN code: .`
  - Wholesale: `Hello RedLand, I am interested in wholesale supply. Business type: . City: . Products: .`
  - General: `Hello RedLand, `

---

## 7. Homepage (one idea per screen, ≤ 80 words per screen)

1. **Hero (100svh, ink background).**
   - Left 5/12: the H1 headline (Zodiak `--fs-display`, paper colour, revealed line by line with SplitText masks, 900 ms, 90 ms stagger). One supporting sentence (Ranade lead, paper at 80%). The primary button "Explore the spices" (laterite) and a secondary "Order on WhatsApp" (outline, leaf hover).
   - Right 7/12: the **hero film** (Flow H1: chilli pigment) inside a tall frame whose edge is a **brush-stroke mask** that paints itself open on load (900 ms).
   - On top of the film sits the Chicken Masala packshot (the bestseller) with `--lift`. It drifts ±6 px with the pointer on desktop, and with scroll on mobile.
   - Fine print under the buttons, in separate lines with no dots: "Since 1994" and "FSSAI licensed".
   - The headline, sentence and primary button are all visible at 1280×800. On mobile the film sits on top (4:5) and the text below, with the buttons full-width and stacked.
2. **Statement (paper).** One sentence at `--fs-h2`, for example "133+ masalas and spice powders, ground and packed in Telangana since 1994." Words go from 25% to 100% ink opacity as you scroll (scrubbed). A haldi pigment wash blooms faintly behind it.
3. **Category rooms.** Four tall panels (Powders, Masalas, Pastes, Blends), each on its pigment wash, with a group packshot, the English and Telugu names, and the product count.
   - Desktop: the hovered panel widens with `flex-grow` (that is a layout property, so animate it with the GSAP Flip plugin, or via `scale`; **do not tween width**) and its packs rise 16 px.
   - Mobile: the panels stack vertically, and the one at the centre of the viewport gets the same `.is-active` state (§10).
4. **Spice Flood (signature scene).** A pinned scene through 6 spices: haldi, mirchi, dhaniya, black pepper, zeera, garam.
   - As you scroll, the next spice's pigment *bleeds* in from below, using a watercolour-edged mask (a Flow brush texture as `mask-image`), not a hard wipe.
   - The spice's Flow portrait (A.2) cross-fades. The English name (Zodiak display) and the Telugu name (Anek Telugu, about 60% of that size) swap with a vertical mask.
   - A small spec panel shows the Hindi name, best dishes, pack formats and a "View {name}" link.
   - Desktop: pinned for `6 × 90vh`. **Mobile: no pin.** Six 100svh snap panels (`scroll-snap-type: y proximity`), with the bleed triggered at the centre. Reduced motion: stacked colour panels.
5. **Sachets to tubs.** A true-to-scale row of the pack formats: ₹1 sachet, 50 g, 100 g, 500 g carton, jar, 1 kg, 5 kg, 10 kg tub. They rise left to right (70 ms stagger) when the row is in view. Each is labelled in small sentence case. The caption speaks to "home kitchens, shops, hotels and caterers", and a link goes to Wholesale. Formats with no photo use a fine line drawing in the pigment colour. Mobile: horizontal scroll-snap with a visible progress bar.
6. **Bestsellers.** 8 `PackCard`s (4 columns desktop, 2 tablet, 2 mobile): Chicken, Hyderabadi Biryani, Ginger Garlic Paste, Mirchi, Haldi, Garam, Chicken 65 and Sambar.
   - Card hover/active: the pack lifts 8 px and rotates -1.5°, the background tints to its pigment at 14%, a pigment wash fades in behind the pack, and the name underline draws in.
   - Buttons: "View" and a Flipkart icon link where a listing exists.
7. **Our story teaser (paper, split).**
   - Left: the **painted red-earth artwork** (Flow A.5) revealed with a brush mask.
   - Right: three short facts set large in Zodiak (since 1994; 133+ variants; Kohir, Telangana), a two-sentence paragraph, and a link to Our Story.
   - Numbers do not count up; they are just set beautifully.
8. **Wholesale band (laterite full-bleed).** "Supplying a shop, hotel or catering kitchen?" with buttons "Wholesale enquiry" (to `/wholesale/`), "Call" and "WhatsApp".
9. **From the kitchen.** 3 recipe cards (horizontal snap on mobile), each tagged with the RedLand product it uses.
10. **Watch.** The best owner video in a `lite-youtube` facade with a custom poster, plus a link to the channel.
11. **Where to buy.** Store tiles: Flipkart, plus any verified others, WhatsApp and Call. Use each marketplace's official wordmark, small and monochrome on paper, turning to colour on hover/active.
12. **Footer.**

---

## 8. Product page
- **Stage (desktop: 7 columns left, sticky):**
  - The packshot on its pigment wash, with the Telugu name very large and faint (8% ink) behind it.
  - The pack morphs in from the card (`transition:name`).
  - On first load, the wash blooms (900 ms) and the pack rises 20 px.
- **Info (desktop: 5 columns right):**
  - breadcrumbs
  - H1 name, then the Telugu name and the Hindi name
  - the 2-sentence summary
  - **size chips** (pack formats; selecting one updates the WhatsApp message)
  - buttons:
    - **Order on WhatsApp** (primary)
    - **Buy on Flipkart** / **Amazon** (only when the URL exists)
    - **Call**
- **Mobile:** stage on top (4:5), then info. A sticky bottom bar holds WhatsApp and Flipkart, and stays clear of the floating button: hide the floating button on product pages on mobile.
- **Spec panel**, set like a carton side panel: available formats, category, "Manufactured by Deccan Food Products, Kohir, Telangana", FSSAI Lic. No. 13615007000118.
- **About this masala:** 80–150 words on flavour, colour and best dishes.
- **Use it in:** dish chips, plus recipe cards linking to recipes that use it.
- **FAQ:** 3 real, answerable questions per product (how to order, sizes available, wholesale), with `FAQPage` schema.
- **Pairs well with:** 4 `PackCard`s.

---

## 9. Wholesale pages (best-in-class SEO)
- **`/wholesale/` hub.** H1 like "Wholesale masala and spice supplier in Telangana".
  - Sections: who we supply (shops and kirana stores, distributors, hotels and restaurants, caterers, institutional kitchens); formats (sachet strips ₹1/₹2/₹3/₹5/₹10, 50 g to 1 kg retail packs, 1, 5 and 10 kg paste tubs); the full range (links to categories); why RedLand (since 1994, 133+ variants, FSSAI licensed, made in Telangana); how ordering works (call or WhatsApp → share your list → we confirm availability and delivery); FAQ (8 real questions); and an enquiry block.
  - 900–1300 words; scannable, with no filler.
- **Sub-pages** (600–900 words each), each targeting its own intent, with FAQ schema, internal links back to the hub and to products, and the same enquiry block.
- **Enquiry block** (`EnquiryForm`):
  - Fields: name, business name, business type (select), city, phone, products of interest, message. Big buttons beside it: **WhatsApp** and **Call** (mobile first), and **Email**.
  - On submit: if `PUBLIC_WEB3FORMS_KEY` is set, post to Web3Forms; otherwise open WhatsApp with the form's contents formatted. Add an "or email us" `mailto:` with a prefilled subject and body.
  - Fire GA4 `generate_lead`.
- **Keywords** (one primary per page; use them naturally in the title, H1, first paragraph, one H2, alt text and meta):
  - Hub: masala wholesale supplier Telangana, spices wholesale Hyderabad, masala powder manufacturer Telangana
  - Hotels: bulk masala for hotels and restaurants Hyderabad, catering masala supplier
  - Retail: masala sachet wholesale, ₹1 masala sachet supplier, masala distributorship Telangana
  - Paste: bulk ginger garlic paste supplier Hyderabad, ginger garlic paste 10 kg
- Telugu versions target Telugu queries as well (మసాలా హోల్‌సేల్, అల్లం వెల్లుల్లి పేస్ట్ హోల్‌సేల్).

---

## 10. Interaction rules: hover on desktop = centre-of-screen on mobile
```ts
// src/lib/centerActive.ts
export function initCenterActive(root: ParentNode = document) {
  if (!matchMedia('(hover: none)').matches) return () => {};
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.target.classList.toggle('is-active', e.isIntersecting)),
    { rootMargin: '-42% 0px -42% 0px' }
  );
  root.querySelectorAll('[data-center-active]').forEach((el) => io.observe(el));
  return () => io.disconnect();   // called on page leave by the engine
}
```
```css
@media (hover: hover) { .pack-card:hover { /* state */ } }
.pack-card.is-active { /* identical state */ }
```
- Horizontal scrollers use a second observer with `root: scroller` and `rootMargin: '0px -42% 0px -42%'`.
- Every interactive element has an instant `:focus-visible` ring: 2 px `--chilli`, offset 3 px.
- Press feedback: `scale: .97` over 140 ms `--ease-press`.
- Touch targets are ≥ 44×44 px. No hover-only information anywhere.
- Default reveal: opacity 0 → 1, y 24 → 0, 560 ms `--ease-out`, once, at `top 85%`, with a 60 ms stagger inside groups. Image reveals use a brush mask (`mask-size` 0% → 220%, 900 ms) or `clip-path inset`.
- Parallax: hero and story art only, at most 6% movement, desktop only.
- Tune every interaction with **emil-design-eng**, **apple-design** and **animate**; name effects with **animation-vocabulary**.

---

## 11. Telugu version
- Build it **after** the English site is complete and passing QA (task F).
- Routes `/te/…` use the same components. All UI strings live in `src/i18n/te.ts`, content in the `*Te` fields and `recipes/te/`.
- Translate into natural, modern Telugu as spoken in Telangana. Keep spice names the way people say them (చికెన్ మసాలా, not a literal translation). Keep brand and company names in English.
- `<html lang="te">`. Anek Telugu becomes the body and heading face on `/te/`, with Zodiak kept for Latin numerals and the English names. Line heights follow §3.1.
- `hreflang`: `en-IN` ↔ `te-IN`, `x-default` → English.
- Separate sitemaps per language, each in the sitemap index.
- Add "Telugu copy needs a native speaker's review" to `OPEN-QUESTIONS.md`.

---

## 12. SEO, analytics, technical

### 12.1 Redirects
`scripts/build-redirects.mjs` generates the `.htaccess` 301 rules from every product's `legacyUrl`, plus:
- `index.html` → `/`
- `aboutus.html` → `/our-story/`
- `contact.html` → `/contact/`
- `powders.html` → `/spices/powders/`
- `masalas.html` → `/spices/masalas/`
- `paste.html` and `pas.html` → `/spices/pastes/`
- `allmixpowders.html` → `/spices/blends/`
- `privacypolicy.html` → `/privacy/`

Also force HTTPS and the non-www host, and keep trailing slashes consistent. Generate a `_redirects` file too (Netlify/Cloudflare format), so either host works.

### 12.2 On-page
- One H1 per page. Titles ≤ 60 characters, meta descriptions ≤ 155, unique on every page. Examples:
  - Home: "RedLand Masala | Masala & Spice Powders from Telangana"
  - Product: "Chicken Masala Powder | RedLand Masala"
- Canonical on every page; `hreflang` pairs.
- Breadcrumbs everywhere. Internal links: product ↔ recipe ↔ category ↔ wholesale.
- Product and category copy includes the Telugu and Hindi names (real local search terms).
- Run the skills: **site-architecture**, **seo-audit**, **programmatic-seo** (product and category templates), **schema**, **ai-seo**, **copywriting**.

### 12.3 Structured data (`lib/schema.ts`, JSON-LD)
- `Organization`: name RedLand Masala, legalName Deccan Food Products, foundingDate 1994, logo, email, telephone, sameAs (socials + Flipkart).
- `LocalBusiness` ×2 (Kohir head office, Hyderabad branch, with geo `17.3745412, 78.4710565`). **No `openingHours`.**
- `WebSite`, with `SearchAction` to `/spices/?q=`.
- `Product` per product: name, image, brand, category, description. **No `offers`, no ratings, no reviews.**
- `BreadcrumbList`, `Recipe` (full: times, yield, ingredients, steps, image), `FAQPage`, `VideoObject`, `ItemList` on category pages.
- Validate every template (schema.org validator + Rich Results Test in Chrome) and fix every error.

### 12.4 Technical
- `sitemap-index.xml` (EN + TE). `robots.txt` allows all and points to the sitemap. Designed 404. No orphan pages.
- `llms.txt` and `llms-full.txt`: factual summary, product list with URLs, wholesale info, contacts, store links.
- OG/Twitter images per page via satori: pigment field + packshot + English and Telugu names + logo, 1200×630.
- Favicons: SVG + 32 px + 180 px Apple touch + 192/512 manifest. Theme colour `#A63A20`.
- `.htaccess`: Brotli/gzip, `Cache-Control: public, max-age=31536000, immutable` for `/_astro/*` and fonts, `max-age=300` for HTML. Security headers: HSTS, `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a CSP that allows YouTube (nocookie), GA4 and Web3Forms.

### 12.5 GA4
- `PUBLIC_GA4_ID` in `.env` (placeholder `G-XXXXXXXXXX`; ask for the real ID in `OPEN-QUESTIONS.md`). The script loads only when the ID is set.
- Load gtag after first interaction or `requestIdleCallback` so it never touches LCP.
- Consent Mode v2: `analytics_storage` granted, `ad_storage`/`ad_user_data`/`ad_personalization` denied. Show a small, dismissible privacy notice (bottom-left, one line + "OK" + a privacy link) with no blocking banner.
- Events (`lib/analytics.ts`), each with `product`, `pack` and `language` params where relevant: `whatsapp_click`, `call_click`, `email_click`, `store_click` (param `store`), `generate_lead`, `video_play`, `language_switch`, `search`.
- Use the **analytics** and **conversion-tracking** skills.

---

## 13. Performance, accessibility, QA

| Budget (mobile, throttled) | Target |
|---|---|
| Lighthouse Perf / A11y / BP / SEO | ≥ 95 / 100 / 100 / 100 on Home, a product page, a category page, Wholesale and a Telugu page |
| LCP | < 2.0 s · CLS < 0.03 · INP < 150 ms |
| JS on Home (gzip) | < 90 KB |
| Home first load (mobile) | < 1.5 MB, excluding lazy video |

QA loop (task G, repeat until clean):
1. `astro check` with zero errors; `npm run build` with zero warnings that matter.
2. **Hallmark sloplint:** `node ~/.claude/skills/hallmark/scripts/sloplint.mjs dist --render` (needs `npm i -g puppeteer-core`). Fix every FAIL; fix or record a waiver for every REFLEX in `DECISIONS.md`.
3. **Awwwards QA scripts** (`shoot.mjs --crawl --nav`, `audit.mjs`) on `dist` served locally: zero FAILs, no horizontal overflow at any width.
4. axe-core on every template in both languages: zero serious or critical issues. Keyboard-only walkthrough of the header, menu, filter, form and language switch.
5. Playwright screenshots at 320, 375, 414, 768, 1024, 1280×800, 1440 and 1920, plus 375 with reduced motion and 375 in Telugu. Review every image with **design-taste-frontend**'s pre-flight and **high-end-visual-design**'s checklist. Fix anything off-grid, cramped, orphaned or misaligned.
6. Motion: **find-animation-opportunities** → **improve-animations** (audit) → apply → the **review-animations** standards (read its files) on the result.
7. **jury** on the local production build. Fix every item it scores below 8, then run jury once more.
8. Copy pass with **copy-editing**: no AI tells, no dashes, no banned words.
9. Lighthouse on the five templates; fix until budgets pass.

---

## 14. Definition of Done
- [ ] All pages in §6 exist in English **and** Telugu, linked, with no 404s (crawl `dist` and check every internal link).
- [ ] Every product from §1 has a page, a packshot (or the intentional typographic card) and correct store links.
- [ ] Hero film, Spice Flood, category rooms, sachets-to-tubs and bestsellers all work on desktop hover **and** at mobile centre-of-screen, with reduced-motion versions.
- [ ] The `.htaccess` + `_redirects` map covers every old URL.
- [ ] Schema validates; sitemap, robots, llms.txt, OG images and favicons are present.
- [ ] GA4 is wired with events (placeholder ID).
- [ ] QA loop (§13) passes: sloplint clean, axe clean, Lighthouse budgets met, jury ≥ 8 in every category.
- [ ] `REPORT.md` written: what was built, scores, screenshots folder, decisions, everything in `OPEN-QUESTIONS.md`, and how to run (`npm i`, `npm run dev`, `npm run build`) and deploy `dist/`.
- [ ] Cron job `RESUME-REDLAND` deleted.

---

## Appendix A: Flow prompt library (https://flow.google.com/u/2/)

### A.0 The look (one shoot, one light)
- **Photographic assets:** quiet, rich, editorial food still life. A single warm key light from the left at 45°, deep but open shadows, rough red laterite stone, unglazed terracotta, dark seasoned wood. The spice is the most saturated thing in frame, and one side is left as negative space for text.
- **Painted assets:** loose, confident watercolour and dry-brush on white cold-press paper. Pigment granulation, soft blooms and hard dried edges. Lots of white paper. Single pigment per piece.

**Photo style block** (put it first in every photo prompt):
> Editorial food still life photograph, single warm key light from the left at 45 degrees, soft natural falloff, deep warm shadows, rough red laterite stone and unglazed terracotta surfaces, shallow depth of field, the spice is the most saturated element, slightly desaturated surroundings, fine film grain, 100mm macro, generous empty negative space on the {left|top} for text, no text, no logos, no people, photorealistic, 4K.

**Painted style block:**
> Loose expressive watercolour on white cold-press paper, single pigment, visible granulation, soft wet-in-wet blooms with crisp dried edges, a few dry-brush strokes, lots of untouched white paper, fine art, top-down flat scan, even lighting, no text, no objects, 4K.

**Video style block:**
> Cinematic macro food film, locked-off camera or very slow push-in, single warm key light from the left, dark roasted-brown background, red laterite stone surface, extreme slow motion, seamless loop, natural physics, no text, no logos, no people, no camera shake, 8 seconds.

### A.1 Hero
| ID | Format | Prompt (after the style block) |
|---|---|---|
| H1 (video) | 16:9 and 9:16 | "Fine deep-red chilli powder pours in a thin stream onto a conical mound on red laterite stone, a slow cloud of red dust drifting through a warm beam of light, extreme slow motion, seamless loop." |
| H1-poster (image) | 16:9 and 4:5 | the same scene, still: "a tall conical mound of deep red chilli powder on red laterite stone, three whole dried long red chillies beside it, a fine haze of red dust in the light" |
| H2 (video, alternate) | 16:9 | "A spoonful of golden turmeric powder falls and blooms into a soft cloud above a mound of turmeric on dark stone, extreme slow motion, seamless loop." |
| H3 (video, alternate) | 16:9 | "Whole spices (black peppercorns, cumin seeds, coriander seeds, cloves, cardamom) tumble in slow motion onto dark stone, macro, warm rim light, seamless loop." |

### A.2 Spice portraits (Spice Flood: identical framing; 16:9 + 4:5 each)
"A centred heap of {powder} on rough red laterite stone with {whole form} beside it, same composition as a series":
- haldi: golden turmeric powder; whole fresh and dried turmeric roots
- mirchi: deep red chilli powder; whole dried long red chillies
- dhaniya: olive-tan coriander powder; whole coriander seeds
- black pepper: dark ground black pepper; whole peppercorns
- zeera: warm brown cumin powder; whole cumin seeds
- garam: dark brown garam masala; cinnamon bark, cloves, green cardamom, star anise, bay leaf

Optional videos for 3 of them: "a small burst of {powder} lifts and settles back onto the heap, slow motion, seamless loop".

### A.3 Pigment washes and brush masks (painted style block)
- `W-{spice}` ×12 (haldi, mirchi, dhaniya, pepper, zeera, garam, chicken, biryani, mutton, pastes, laterite, leaf): "a single loose watercolour bloom of {pigment description}, irregular organic shape occupying the centre 60 percent, soft blooms and crisp dried edges, lots of white paper around it". Process each in code: knock out the white paper to transparency (luminance → alpha) and save as PNG/AVIF.
- `B-1..6` brush strokes: "a single bold horizontal dry-brush stroke in black ink on white paper, ragged bristle edges, left to right" (also vertical and diagonal versions). Convert to alpha masks for the reveal animations.
- `B-edge`: "a watercolour wash with a long irregular top edge, the lower half fully saturated, the upper edge bleeding into white paper". Use it as the `mask-image` for the Spice Flood bleed.

### A.4 Packshots (image-to-image; attach the old pack image as the reference)
> "Recreate this exact product carton, keeping the logo, product name, Telugu text, colours and layout identical to the reference. Front three-quarter view, standing upright on rough red laterite stone, warm key light from the left, soft contact shadow, clean background, sharp label, product photography, 4K."

Variant for cut-outs: "…on a plain seamless warm off-white background, even soft light". **Reject anything whose text differs from the reference.** Fallback per §5.2.

Background plates for compositing: `BG-stone` "empty rough red laterite stone slab, nothing on it, warm side light, centred empty area"; `BG-paper` "plain warm limewash plaster wall meeting terracotta surface, empty, soft shadow area centred".

### A.5 Story art (painted)
- `S-earth` (21:9 + 4:5): "Loose expressive watercolour landscape of rolling red laterite earth under a pale wide sky, painted in laterite red and burnt sienna with a single thin band of green, minimal, abstract, lots of white paper, fine art, no buildings, no people."
- `S-chillies` (4:5): "Loose watercolour study of a handful of long dried red chillies, single pigment, expressive, lots of white paper."
- `S-turmeric` (4:5): the same treatment for turmeric roots.
These are the only references to land or origin on the site.

### A.6 Recipes (photo style; 45° and top-down each)
Dark clay or iron vessel, single portion, on dark wood or stone, with a small bowl of the matching RedLand spice in soft focus:
- R1 Hyderabadi chicken dum biryani in a clay handi, the dough seal partly broken
- R2 chicken 65, deep red, with fried curry leaves, in an iron kadai
- R3 sambar in a bowl beside two idli on a banana leaf
- R4 pani puri: crisp puris, one filled, a glass of green spiced water
- R5 pav bhaji with a melting cube of butter and toasted pav
- R6 Telangana mutton curry, dark red gravy, in a clay pot

### A.7 Posters and OG
- Video posters: the first frame of each final video (ffmpeg).
- OG images come from code (§12.4), not Flow.

---

## Appendix B: Motion storyboard

| Moment | Behaviour | Feel |
|---|---|---|
| First load | The page is visible immediately (no loader). The headline rises from masks, the brush frame paints open, the film fades in under it, and the pack settles last | calm, expensive |
| Scroll begins | The header tucks away; the statement inks in word by word over a faint haldi bloom | reading a printed page |
| Category rooms | One room widens toward the pointer (or the screen centre on mobile) and its packs lift | opening a cupboard |
| Spice Flood | Each pigment bleeds up through a watercolour edge; names swap; portraits cross-fade | the signature |
| Sachets to tubs | Packs stand up left to right, smallest first | precise, factual |
| Card → product | Pigment wash wipe, the pack morphs into the stage, the wash blooms behind it | continuity |
| Buttons | 140 ms press; colour shift 240 ms | tactile |
| Reduced motion | Content simply appears; fades ≤ 200 ms | respectful |
