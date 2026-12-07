# RedLand Masala: build report (interim, 2026-12-03)

## Built
Static Astro site, 137 pages, English and Telugu: home, catalogue with search, 4 categories, about 45 products, wholesale hub and 3 sub-pages, our story, 6 recipes, where to buy, contact, FAQ, privacy, terms, 404.
SEO: JSON-LD, sitemap, robots, llms.txt, llms-full.txt, share images, redirects for all old .html addresses, manifest.
GA4 with consent mode is wired and stays off until `PUBLIC_GA4_ID` is set.

Images: 6 recipe photos, 6 spice photos and a red-earth watercolour were generated in Google Flow and are on the home, kitchen, spice and story pages. They are AI-generated illustrations, and some carry Google's small AI watermark, left in place.

## Checks
| Check | Result |
|---|---|
| Internal links, titles, descriptions, headings | no problems (`node scripts/audit-dist.mjs`) |
| Site audit (awwwards audit.mjs, 60 pages) | 0 fail, 93 warnings, mainly repeated pack-size lines |
| axe, sampled templates | one contrast warning on home, believed to be a false positive |
| Horizontal overflow, 320 to 1920 px | none (`node scripts/matrix.mjs`) |
| Lighthouse, home desktop | performance 90 |
| Lighthouse, home on simulated phone | performance about 60, LCP about 5 s after trimming fonts. Below budget |
| Lighthouse on simulated phone: product, recipe, wholesale, catalogue | performance 95, 99, 90, 73 (accessibility and SEO 100 on all four). Catalogue and home are below budget |

## Not done
- Structured data not run through Google's Rich Results Test (needs a public address).
- Design lint passes on the served home page with recorded waivers (DECISIONS.md); independent jury scoring not run.
- Kohir map link is a search link; Google Maps access was declined in the browser.
- Only Flipkart listings were found.

## Since the interim report
- New phone-first home hero with ginger garlic paste first (its still life is AI generated in Google Flow); slideshow advances by itself, with pause.
- Mobile menu rebuilt: language switch, search, category tiles, page links, WhatsApp, call and email.
- Three hero versions are kept at /prototypes/ for the owner to choose. Delete public/prototypes before going live.
- Published privately to github.com/rafeywaleed/redlandmasala, branch redesign.
- English copy edit of the main pages. Home on a simulated phone is still below the speed budget (performance about 51 to 64, LCP about 4.7 s); accessibility 100.

## Run
`npm i`, `npm run dev`, `npm run build`, then upload `dist/` to the host. Nothing has been deployed.

## Needs the owner
See OPEN-QUESTIONS.md.

## Refinement implementation, 8 December 2026

Implemented the light paste-first hero, Hanken English headings, neutral surfaces, compact homepage hierarchy, restrained product/spice effects and native scrolling. Added /prototypes/refinement/ for light, dark and Telugu comparison. Catalogue now exposes result count and clear search. Touch centre activation, menu focus containment, safe-area product actions and enquiry channel handling were updated.

Validation on this branch completed with zero TypeScript diagnostics, a successful 138-page production build, 137 audited production pages with zero link/heading problems, and zero schema problems. The prototype page is excluded from production audit enumeration and sitemap.

Fresh browser screenshots, axe, interaction matrix and Lighthouse remain pending. The planning environment's browser download was blocked and no working local browser was available. Visual choices use the documented light-hero/Hanken defaults. Translation review, owner content questions and a rendered design review remain required before release.
