// Social share images (1200x630), rendered from the real fonts and pack images.  node scripts/og.mjs
import fs from 'node:fs';
import { chromium } from 'playwright';
import { products } from '../src/data/products.ts';

const uri = (f, type) => `data:${type};base64,${fs.readFileSync(f).toString('base64')}`;
const font = (name, f) => `@font-face{font-family:${name};src:url(${uri(f, 'font/woff2')});font-weight:100 800;font-stretch:75% 125%}`;
const css = font('D', 'node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-standard-normal.woff2')
  + font('T', 'node_modules/@fontsource-variable/anek-telugu/files/anek-telugu-telugu-wght-normal.woff2')
  + `*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:D,T}
  h1{position:absolute;left:72px;top:190px;width:600px;font-size:84px;line-height:1;font-weight:800;font-stretch:82%}
  p{position:absolute;left:72px;font-family:T,D;font-size:34px;font-weight:600}
  .logo{position:absolute;left:72px;top:62px;width:210px}
  .blot{position:absolute;right:-90px;top:-90px;width:780px;height:780px;-webkit-mask:var(--m) center/contain no-repeat;background:var(--c)}
  .packs{position:absolute;right:56px;bottom:52px;height:520px;width:480px;display:flex;align-items:flex-end;justify-content:center}
  .packs img{max-height:100%;max-width:100%;min-width:0;object-fit:contain;object-position:bottom;filter:drop-shadow(0 24px 24px rgb(0 0 0/.35))}
  .packs.many img{max-width:44%;margin:0 -5%}`;
const logo = uri('public/logo-paper.svg', 'image/svg+xml');
const bloom = uri('public/art/bloom-1.webp', 'image/webp');
const pack = (slug) => { const f = `src/assets/products/${slug}.png`; return fs.existsSync(f) ? uri(f, 'image/png') : null; };
const page = (title, sub, bg, ink, blot, slugs) => {
  const imgs = slugs.map(pack).filter(Boolean);
  const h = title.length > 24 ? 70 : 84;
  return `<style>${css}</style><body style="background:${bg};color:${ink}"><div class="blot" style="--c:${blot};--m:url(${bloom})"></div>
  <img class="logo" src="${logo}"><h1 style="font-size:${h}px">${title}</h1><p style="bottom:72px">${sub}</p><div class="packs ${imgs.length > 1 ? 'many' : ''}">${imgs.map((s) => `<img src="${s}">`).join('')}</div>`;
};
const b = await chromium.launch();
const tab = await b.newPage({ viewport: { width: 1200, height: 630 } });
const shot = async (html, file) => { await tab.setContent(html, { waitUntil: 'load' }); await tab.evaluate(() => document.fonts.ready); await tab.screenshot({ path: file, type: 'jpeg', quality: 84 }); };
fs.mkdirSync('public/og', { recursive: true });
await shot(page('Real masala from Telangana since 1994', 'మసాలాలు, పొడులు, అల్లం వెల్లుల్లి పేస్ట్', '#AE2A17', '#FCF7EF', '#F4B223', ['haldi', 'chicken', 'ginger-garlic-paste']), 'public/og.jpg');
for (const p of products) await shot(page(p.name, p.nameTe, '#1E120C', '#FCF7EF', p.pigment, [p.slug]), `public/og/${p.slug}.jpg`);
await b.close();
console.log(products.length + 1, 'images');
