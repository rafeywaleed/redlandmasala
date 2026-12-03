// Watercolour blooms and brush masks rendered as alpha masks (white = pigment).
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
fs.mkdirSync('public/art', { recursive: true });
const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

function bloom(seed) {
  const r = rnd(seed);
  const blobs = Array.from({ length: 7 }, (_, i) => {
    const cx = 500 + (r() - 0.5) * 300, cy = 500 + (r() - 0.5) * 260, rx = 120 + r() * 200, ry = 100 + r() * 180;
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" fill-opacity="${0.2 + r() * 0.28}" filter="url(#${i % 2 ? 'a' : 'b'})"/>`;
  }).join('');
  const dots = Array.from({ length: 46 }, () => { const a = r() * 6.28, d = 300 + r() * 170; return `<circle cx="${500 + Math.cos(a) * d}" cy="${500 + Math.sin(a) * d * 0.85}" r="${1 + r() * r() * 14}" fill="#000" fill-opacity="${0.2 + r() * 0.5}" filter="url(#c)"/>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000"><defs>
  <filter id="a" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="5" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="170" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feMorphology in="d" operator="erode" radius="5" result="in"/><feComposite in="d" in2="in" operator="out" result="edge"/><feGaussianBlur in="edge" stdDeviation="1.2" result="e2"/>
    <feMerge><feMergeNode in="d"/><feMergeNode in="e2"/><feMergeNode in="e2"/></feMerge></filter>
  <filter id="b" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="4" seed="${seed + 9}"/><feDisplacementMap in="SourceGraphic" scale="120" xChannelSelector="G" yChannelSelector="B"/><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="c"><feTurbulence type="fractalNoise" baseFrequency=".08" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter>
  <filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="3" seed="${seed}" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.1 1.45" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
  </defs><g filter="url(#g)">${blobs}</g>${dots}</svg>`;
}
function stroke(seed) {
  const r = rnd(seed);
  const hairs = Array.from({ length: 170 }, () => {
    const y = 90 + r() * 220 + (r() - 0.5) * 30, x0 = 20 + r() * 90, x1 = 880 + r() * 110;
    return `<path d="M${x0} ${y} C ${300} ${y - 25 + r() * 20}, ${650} ${y + 18 - r() * 20}, ${x1} ${y - 8}" stroke="#000" stroke-width="${2 + r() * 13}" stroke-linecap="round" fill="none" stroke-opacity="${0.45 + r() * 0.55}"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="400"><filter id="f"><feTurbulence type="fractalNoise" baseFrequency=".006 .09" numOctaves="3" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="34"/></filter><g filter="url(#f)">${hairs}</g></svg>`;
}
// tall wash with a ragged bleeding top edge: used for the Spice Flood
function edge(seed) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600"><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".006 .01" numOctaves="5" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="260" yChannelSelector="G" xChannelSelector="R"/></filter>
  <rect x="-200" y="330" width="1600" height="1500" filter="url(#f)" fill="#000" fill-opacity=".55"/><rect x="-200" y="410" width="1600" height="1500" filter="url(#f)" fill="#000"/><rect x="-10" y="640" width="1220" height="970" fill="#000"/></svg>`;
}
const b = await chromium.launch();
const page = await b.newPage();
async function render(name, svg, w, h, outW) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<style>html,body{margin:0;background:transparent}</style>${svg}`);
  const png = await page.screenshot({ omitBackground: true });
  await sharp(png).resize(outW).webp({ quality: 72, alphaQuality: 80 }).toFile(`public/art/${name}.webp`);
}
for (const [i, s] of [11, 47, 93, 151].entries()) await render(`bloom-${i + 1}`, bloom(s), 1000, 1000, 900);
for (const [i, s] of [5, 29].entries()) await render(`brush-${i + 1}`, stroke(s), 1000, 400, 1000);
await render('edge', edge(7), 1200, 1600, 900);
await b.close();
console.log(fs.readdirSync('public/art').map((f) => f + ' ' + fs.statSync('public/art/' + f).size));
