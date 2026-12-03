// node scripts/shoot.mjs <outDir> [path ...]   screenshots at desktop and phone, scrolling first so reveals fire.
import { chromium, devices } from 'playwright';
import fs from 'node:fs';
const [, , out, ...paths] = process.argv;
fs.mkdirSync(out, { recursive: true });
const base = process.env.BASE || 'http://localhost:4321';
const b = await chromium.launch();
const profiles = { d: { viewport: { width: 1440, height: 860 } }, m: { ...devices['iPhone 13'], defaultBrowserType: undefined } };
const only = process.env.ONLY?.split(',') ?? ['d', 'm'];
for (const key of only) {
  const ctx = await b.newContext(profiles[key]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1400);
    const name = (p.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home') + '-' + key;
    await page.screenshot({ path: `${out}/${name}-fold.jpg`, quality: 70, type: 'jpeg' });
    const vh = page.viewportSize().height;
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    let n = 0;
    for (let y = vh * 0.9; y < h; y += vh * 0.9) {
      await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), y);
      await page.waitForTimeout(650);
      if (n < 40) await page.screenshot({ path: `${out}/${name}-${String(++n).padStart(2, '0')}.jpg`, quality: 60, type: 'jpeg' });
    }
    const over = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 2 && !e.closest('[data-hscroll],[data-flood],.recs,.wash,.film,.band,.statement,.page-head,.stage,.map,.stores')).slice(0, 5).map((e) => e.className || e.tagName));
    console.log(name, 'height', h, 'shots', n, 'docW', await page.evaluate(() => document.documentElement.scrollWidth), over.length ? 'overflow: ' + over.join(' | ') : '');
  }
  if (errors.length) console.log(key, 'errors:', [...new Set(errors)].slice(0, 8));
  await ctx.close();
}
await b.close();
