import fs from 'node:fs';
const p = (f) => fs.readFileSync(f, 'utf8');
let s = p('PROGRESS.md');
for (const id of ['A1','A2','A3','A4','A5','B1','B2','B6','B9']) s = s.replace(`- [ ] ${id} `, `- [x] ${id} `);
fs.writeFileSync('PROGRESS.md', s);
fs.appendFileSync('DECISIONS.md', `- 2026-12-03 Old product pages publish RedLand's own ingredient lists, recipes, storage note, PIN 502210 and the Begum Bazaar (Hyderabad 500012) sale depot, which matches the owner's Maps pin. Used as real content, with a "check pack label" note.
- 2026-12-03 Product data lives in src/data/products.ts (typed TS) instead of one .md file per product: one place, bilingual, type-checked.
- 2026-12-03 "Blends" lists Garam, Special Garam and Bhojwar from Masalas rather than duplicate pages.
- 2026-12-03 Packshots cut from old photos (convex-hull mask, lanczos upscale). Several packs carry the sister mark "DFP Ruchi"; shown as is.
- 2026-12-03 Pages use src/pages/[...lang]/ so English and Telugu build from one source from the start.
`);
fs.appendFileSync('OPEN-QUESTIONS.md', `8. Ingredient lists come from your old website (spelling tidied). Please confirm they are current, especially Chicken 65 (lists ajinomoto) and Rasam (lists food colour).
9. Several packs are branded "DFP Ruchi". Confirm they should appear under RedLand.
`);
