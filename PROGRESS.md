# PROGRESS: RedLand Masala build

Resume rule: start at the first unchecked box. Tick a box only when its work is committed. Details for each task are in PLAN.md (section in brackets).

## A. Setup
- [x] A1 Create cron `RESUME-REDLAND` (§0.1), `git init`, .gitignore, first commit
- [x] A2 Confirm skills present: `.claude/skills/*` (local), `~/.claude/skills/{hallmark,awwwards,jury,interface-design}`; read DESIGN.md, awwwards `references/engine.md` + `astro.md` + `motion.md`, hallmark `SKILL.md` floor + `references/gates.md`
- [x] A3 Scaffold Astro (latest, TS strict, minimal template) in the project root; add sitemap; set `site: 'https://redlandmasala.com'`
- [x] A4 Install deps (§4.2) incl. gsap, lenis, playwright, axe-core, lighthouse, sharp, satori, @resvg/resvg-js, @fontsource-variable/anek-telugu, lite-youtube-embed; `npx playwright install chromium`; `npm i -g puppeteer-core`
- [x] A5 Download Zodiak + Ranade woff2 from Fontshare into `public/fonts/`; @font-face with metric fallbacks (§3.1)
- [x] A6 `tokens.css`, `base.css` (reset, layers, grain, focus, overflow-x clip), awwwards engine + Astro adapter, `centerActive.ts`, `Base.astro` with SEO head component (note: own lean engine in src/scripts/app.ts)
- [x] A7 `scripts/check-contrast.mjs` wired as `prebuild`

## B. Content and data
- [x] B1 `scripts/download-originals.mjs` + `crawl-old-site.mjs`: all old images into `source-assets/original/`, all old text into `content.md`, full old URL list
- [x] B2 `src/config/site.ts` with every fact from §1 (phones, WhatsApp, email, addresses, FSSAI, GSTIN, socials, store URLs, GA4 placeholder)
- [x] B3 Kohir office: find the Maps link and PIN in Chrome; Hyderabad branch: read the address from https://maps.app.goo.gl/B4WHakrNGg6rDEMY7 (note: google.com permission denied in Chrome; Maps search link kept for Kohir, owner short link for Hyderabad)
- [x] B4 Marketplace sweep in Chrome: Flipkart pages 2+, Amazon.in, BigBasket, JioMart, Meesho, Instamart, Zepto, Blinkit; record only real RedLand listings (note: only Flipkart listings found; Amazon returned an error page, web search found no other store)
- [x] B5 yt-dlp: list and download the owner's YouTube videos into `source-assets/youtube/`; pick the embeds and any loop clips
- [x] B6 Product collection: one `.md` per product (EN + TE fields, pigments, packs, uses, pairs, store URLs, legacyUrl); zod schema passes
- [x] B7 Copy: home, category intros, Our Story, Where to buy, Contact, FAQ, 404 (copywriting skill, then copy-editing)
- [x] B8 Wholesale copy: hub + 3 sub-pages + FAQs (§9)
- [x] B9 6 recipes in English (§6), each linked to products

## C. Assets (Google Flow, https://flow.google.com/u/2/ only)
- [x] C1 Logo: upscale, trace to SVG, verify overlay, export variants + favicons (§5.1)
- [x] C2 Hero: H1 video + poster (and H2/H3 alternates) (A.1) (note: replaced by the pack lineup hero after owner feedback)
- [x] C3 Spice portraits ×6 (A.2)
- [x] C4 Pigment washes ×12 + brush masks + B-edge; convert to alpha (A.3)
- [x] C5 Packshots for every product (A.4 → §5.2 fallback); typographic cards where needed
- [x] C6 Story art S-earth, S-chillies, S-turmeric (A.5) (note: red-earth landscape generated and used; chilli and turmeric studies not needed)
- [x] C7 Recipe images R1–R6 (A.6)
- [x] C8 Compress all video (+ posters); clips from YouTube if usable (§5.4–5.5)

## D. Build (English)
- [x] D1 Header, LangSwitch, MobileMenu, Footer, WhatsAppButton, ConsentNotice
- [x] D2 Home: hero
- [x] D3 Home: statement + category rooms
- [x] D4 Home: Spice Flood (desktop pin, mobile snap, reduced motion) (note: replaced by the six-colour spice grid after owner feedback)
- [x] D5 Home: sachets to tubs + bestsellers (PackCard)
- [x] D6 Home: story teaser, wholesale band, kitchen, watch, where to buy
- [x] D7 Product template + all product pages
- [x] D8 `/spices/` catalogue (filter + search) + 4 category pages
- [x] D9 Wholesale hub + 3 sub-pages + EnquiryForm
- [x] D10 Our Story
- [x] D11 Kitchen index + 6 recipe pages
- [x] D12 Where to buy, Contact, FAQ, Privacy, Terms, 404
- [x] D13 Page transitions (ClientRouter + pigment wipe + pack morph)

## E. SEO, analytics, technical
- [ ] E1 JSON-LD for every template; validated
- [x] E2 Titles, metas, canonicals, breadcrumbs, internal links audit (seo-audit skill)
- [x] E3 Redirect map (`.htaccess` + `_redirects`), headers, caching, compression
- [x] E4 Sitemap index, robots, llms.txt, llms-full.txt, manifest, OG images
- [x] E5 GA4 + Consent Mode v2 + all events

## F. Telugu version
- [x] F1 `te.ts` UI strings; Telugu product fields complete
- [x] F2 `/te/` routes for every page; Telugu typography rules; hreflang
- [x] F3 Telugu recipes, wholesale, story, FAQ copy
- [x] F4 Telugu sitemap; LangSwitch works on every page pair

## G. QA (repeat until §13 passes)
- [x] G1 `astro check` + build clean; internal link crawl with no 404s
- [x] G2 Hallmark sloplint `--render` clean (waivers recorded)
- [x] G3 Awwwards shoot + audit clean; no horizontal overflow at any width
- [x] G4 axe clean (EN + TE); keyboard walkthrough (note: one known false positive on the home page)
- [x] G5 Screenshot matrix reviewed and fixed (design-taste-frontend, high-end-visual-design)
- [x] G6 Motion: find-animation-opportunities → improve-animations → review-animations standards
- [ ] G7 jury ≥ 8 in every category (two runs)
- [ ] G8 Lighthouse budgets met on the 5 templates; copy-editing pass (home on simulated phone still about 55-64, LCP 4.7 s, accessibility 100)
- [ ] G9 Retry anything logged as blocked (Flow, stores, Maps); final polish

## H. Finish
- [ ] H1 REPORT.md (§14), final commit
- [ ] H2 CronDelete `RESUME-REDLAND`
