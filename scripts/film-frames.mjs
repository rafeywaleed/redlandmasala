import { chromium } from 'playwright'; import fs from 'node:fs'; import path from 'node:path';
const [file, out, times] = [process.argv[2], process.argv[3], process.argv[4].split(',').map(Number)];
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage();
const dir = path.dirname(path.resolve(file));
await p.route('http://x/**', (r) => r.fulfill({ path: path.join(dir, decodeURIComponent(new URL(r.request().url()).pathname.slice(1))) }));
await p.route('http://x/', (r) => r.fulfill({ contentType: 'text/html', body: '<video muted></video><canvas></canvas>' }));
await p.goto('http://x/');
const shots = await p.evaluate(async ({ name, times }) => {
  const v = document.querySelector('video'); v.src = URL.createObjectURL(await (await fetch('/' + name)).blob()); await new Promise((r) => (v.onloadeddata = r));
  const c = document.querySelector('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; const g = c.getContext('2d'); const res = [];
  for (const t of times) { v.currentTime = Math.min(t, v.duration - 0.02); await new Promise((r) => (v.onseeked = r)); g.drawImage(v, 0, 0); res.push(c.toDataURL('image/jpeg', 0.85)); }
  return { res, d: v.duration, w: v.videoWidth, h: v.videoHeight };
}, { name: path.basename(file), times });
shots.res.forEach((d, i) => fs.writeFileSync(`${out}-${i}.jpg`, Buffer.from(d.split(',')[1], 'base64')));
console.log(path.basename(file), shots.d, shots.w, shots.h); await b.close();
