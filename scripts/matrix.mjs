// Horizontal overflow at every width on key templates, plus a keyboard pass on the home page. Needs a preview server.
import { chromium } from 'playwright';
const base = process.env.BASE || 'http://localhost:4321';
const paths = ['/', '/te/', '/spices/', '/spices/masalas/chicken/', '/te/spices/pastes/ginger-garlic-paste/', '/wholesale/', '/our-story/', '/kitchen/chicken-65/', '/where-to-buy/', '/contact/', '/te/wholesale/'];
const b = await chromium.launch();
const page = await (await b.newContext()).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const bad = [];
for (const w of [320, 360, 390, 430, 768, 1024, 1280, 1920]) {
  await page.setViewportSize({ width: w, height: 800 });
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      window.scrollTo(100, 0);
      const x = scrollX, doc = document.documentElement.scrollWidth - innerWidth;
      const cut = [...document.querySelectorAll('h1,h2,.btn,.buy a,.title,.name')].filter((e) => e.clientWidth && e.scrollWidth > e.clientWidth + 2).map((e) => e.className || e.tagName).slice(0, 3);
      return { x, doc, cut };
    });
    if (r.x || r.doc > 0 || r.cut.length) bad.push(`${w} ${p} scrollX ${r.x} extra ${r.doc} clipped ${r.cut}`);
  }
}
await page.setViewportSize({ width: 1440, height: 860 });
await page.goto(base + '/', { waitUntil: 'networkidle' });
const seen = [];
for (let i = 0; i < 16; i++) {
  await page.keyboard.press('Tab');
  seen.push(await page.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e); return `${(e.textContent || e.ariaLabel || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 26)} [${s.outlineStyle}]`; }));
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base + '/', { waitUntil: 'networkidle' });
await page.click('[data-menu-open]'); await page.keyboard.press('Escape');
const menuClosed = await page.evaluate(() => document.querySelector('[data-menu]').hidden && document.activeElement.matches('[data-menu-open]'));
console.log(bad.join('\n') || 'no overflow or clipping');
console.log(seen.join(' | '));
console.log('menu esc returns focus:', menuClosed, 'errors:', errors.slice(0, 5));
await b.close();
