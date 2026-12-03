// Joins the Flow shots into one intro film with dissolves, using the installed Chrome (H.264 decode + MediaRecorder).
// Usage: node scripts/film-render.mjs  ->  source-assets/film/redland-intro.mp4 (or .webm)
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('source-assets/film');
const FADE = 0.6, HOLD = 2.2, W = 1280, H = 720;
// [file, in, out] in seconds; each shot dissolves into the next over FADE
const cut = [
  ['shot1-ginger-garlic.mp4', 0.0, 8.0],
  ['shot2-chilli.mp4', 0.6, 8.0],
  ['shot3-turmeric.mp4', 0.0, 7.6],
  ['shot4-pepper.mp4', 0.4, 7.4],
  ['shot5-logo.mp4', 0.0, 8.02],
];

const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
const p = await b.newPage();
let saved = null;
await p.route('http://x/**', async (r) => {
  const u = new URL(r.request().url());
  if (u.pathname === '/save') { saved = r.request().postDataBuffer(); return r.fulfill({ body: 'ok' }); }
  if (u.pathname === '/') return r.fulfill({ contentType: 'text/html', body: `<canvas width="${W}" height="${H}"></canvas>` });
  return r.fulfill({ path: path.join(dir, decodeURIComponent(u.pathname.slice(1))) });
});
await p.goto('http://x/');
p.on('console', (m) => console.log('page:', m.text()));

const result = await p.evaluate(async ({ cut, FADE, HOLD, W, H }) => {
  const vids = await Promise.all(cut.map(async ([f, a]) => {
    const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.src = URL.createObjectURL(await (await fetch('/' + f)).blob());
    await new Promise((r) => (v.oncanplaythrough = r)); v.currentTime = a; await new Promise((r) => (v.onseeked = r));
    return v;
  }));
  // timeline: start of each shot on the master clock
  const starts = []; let t = 0;
  cut.forEach(([, a, z], i) => { starts.push(t); t += z - a - (i < cut.length - 1 ? FADE : 0); });
  const total = t + HOLD;
  const c = document.querySelector('canvas'), g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const types = ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9'];
  const mime = types.find((m) => MediaRecorder.isTypeSupported(m));
  const rec = new MediaRecorder(c.captureStream(30), { mimeType: mime, videoBitsPerSecond: 16_000_000 });
  const chunks = []; rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.start(1000);
  const t0 = performance.now(); const playing = new Set();
  await new Promise((done) => {
    const frame = () => {
      const now = (performance.now() - t0) / 1000;
      if (now >= total) return done();
      g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      cut.forEach(([, a, z], i) => {
        const s = starts[i], e = s + (z - a);
        const v = vids[i];
        if (now >= s && !playing.has(i)) { playing.add(i); v.play(); }
        if (i === cut.length - 1 && now >= e) { v.pause(); }
        if (now < s || (now > e && i < cut.length - 1)) { if (now > e) v.pause(); return; }
        let alpha = 1;
        if (i > 0 && now < s + FADE) alpha = (now - s) / FADE;          // dissolve in over the previous shot
        if (i === 0 && now < 0.5) alpha = now / 0.5;                      // open from black
        g.globalAlpha = Math.max(0, Math.min(1, alpha)); g.drawImage(v, 0, 0, W, H);
      });
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
  rec.stop(); await new Promise((r) => (rec.onstop = r));
  const blob = new Blob(chunks, { type: mime });
  await fetch('/save', { method: 'POST', body: blob });
  return { mime, total, starts, size: blob.size };
}, { cut, FADE, HOLD, W, H });

const ext = result.mime.includes('mp4') ? 'mp4' : 'webm';
const out = path.join(dir, `redland-intro.${ext}`);
fs.writeFileSync(out, saved);
console.log(result, out);
await b.close();
