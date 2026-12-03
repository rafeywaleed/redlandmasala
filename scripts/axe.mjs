// axe-core over key templates at phone and desktop widths. Needs a preview server (BASE).
import fs from 'node:fs';
import { chromium } from 'playwright';
const base = process.env.BASE || 'http://localhost:4321';
const src = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const paths = ['/', '/te/', '/spices/', '/spices/masalas/', '/spices/masalas/chicken/', '/wholesale/', '/our-story/', '/kitchen/', '/kitchen/chicken-65/', '/where-to-buy/', '/contact/', '/faq/', '/privacy/', '/404.html'];
const b = await chromium.launch();
for (const [w, h] of [[390, 844], [1440, 860]]) {
  const page = await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })).newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.addScriptTag({ content: src });
    const r = await page.evaluate(async () => (await window.axe.run(document, { resultTypes: ['violations'] })).violations.map((v) => `${v.impact} ${v.id} x${v.nodes.length}: ${v.nodes[0].target.join(' ')}`));
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (r.length || over > 0) console.log(w, p, over > 0 ? `overflow ${over}` : '', '\n  ' + r.join('\n  '));
  }
}
console.log('done');
await b.close();
