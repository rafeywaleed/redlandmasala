// Fails the build if a token pair or a product pigment pair drops below WCAG AA.
import fs from 'node:fs';
const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const T = Object.fromEntries([...fs.readFileSync('src/styles/tokens.css', 'utf8').matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2]]));
const pairs = [['ink', 'paper'], ['ink-muted', 'paper'], ['ink-muted', 'paper-2'], ['laterite', 'paper'], ['white', 'laterite'], ['paper', 'leaf'], ['paper', 'ink'], ['haldi', 'ink'], ['paper', 'laterite']];
const bad = pairs.filter(([a, b]) => cr(T[a], T[b]) < 4.5).map(([a, b]) => `${a} on ${b}: ${cr(T[a], T[b]).toFixed(2)}`);
for (const m of fs.readFileSync('src/data/products.ts', 'utf8').matchAll(/slug: '([\w-]+)'[\s\S]*?pigment: '(#[0-9A-Fa-f]{6})'/g)) {
  const best = Math.max(cr(m[2], '#FFFFFF'), cr(m[2], '#1B110C'));
  if (best < 4.5) bad.push(`pigment ${m[1]} ${m[2]}: ${best.toFixed(2)}`);
}
if (bad.length) { console.error('Contrast failures:\n' + bad.join('\n')); process.exit(1); }
console.log('contrast ok');
