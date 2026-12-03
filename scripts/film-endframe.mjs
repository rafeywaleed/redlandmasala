// Final frame for the intro film: the exact traced RedLand logo, recoloured as spices.
// Chilli red lettering, turmeric gold frame, on black-pepper ground. Shapes are untouched; only fills change.
import fs from 'node:fs';
import sharp from 'sharp';

const svg = fs.readFileSync('public/logo.svg', 'utf8');
const paths = [...svg.matchAll(/<path fill="([^"]+)" fill-rule="evenodd" d="([^"]+)"/g)].map((m) => m[2]);
const [frame, letters] = paths;
const W = 1920, H = 1080, LW = 1180, s = LW / 1500, x = (W - LW) / 2, y = (H - 500 * s) / 2 - 10;

// powder grain: turbulence lightens and darkens the fill a little, the silhouette stays exact
const grain = (id, seed) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="${seed}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 0 1" result="g"/><feComposite in="SourceGraphic" in2="g" operator="arithmetic" k1="0.5" k2="0.72" k3="0" k4="0" result="t"/><feComposite in="t" in2="SourceGraphic" operator="in"/></filter>`;

const out = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <radialGradient id="bg" cx="50%" cy="48%" r="75%"><stop offset="0" stop-color="#2A1610"/><stop offset=".55" stop-color="#160C08"/><stop offset="1" stop-color="#070404"/></radialGradient>
  <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#B8321C" stop-opacity=".28"/><stop offset="1" stop-color="#B8321C" stop-opacity="0"/></radialGradient>
  <filter id="stone"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .35  0 0 0 0 .25  0 0 0 .10 0"/></filter>
  <filter id="shadow" x="-10%" y="-10%" width="120%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="9"/><feOffset dy="8"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .6 0"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  ${grain('gr', 3)}${grain('gg', 11)}
  <linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8441F"/><stop offset="1" stop-color="#B9220F"/></linearGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8C23A"/><stop offset="1" stop-color="#D9921A"/></linearGradient>
</defs>
<rect width="100%" height="100%" fill="url(#bg)"/>
<rect width="100%" height="100%" filter="url(#stone)"/>
<ellipse cx="${W / 2}" cy="${H / 2}" rx="820" ry="420" fill="url(#glow)"/>
<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shadow)">
  <path fill="url(#gold)" fill-rule="evenodd" filter="url(#gg)" d="${frame}"/>
  <path fill="url(#red)" fill-rule="evenodd" filter="url(#gr)" d="${letters}"/>
  <g fill="none" stroke="#F4E6CF" stroke-width="9"><circle cx="1438" cy="62" r="46"/><path d="M1422 90V35h20q16 0 16 14t-16 14h-20m20 0 18 27"/></g>
</g>
</svg>`;
fs.mkdirSync('source-assets/film', { recursive: true });
fs.writeFileSync('source-assets/film/endframe.svg', out);
await sharp(Buffer.from(out)).png().toFile('source-assets/film/endframe.png');
console.log('source-assets/film/endframe.png');
