// Renders film/redland-minimal.html with the installed Chrome.
//   node scripts/film-minimal.mjs stills <outPrefix> 1,2.5,4   -> JPEG stills at those seconds
//   node scripts/film-minimal.mjs record                        -> source-assets/film/redland-minimal.mp4
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { mux } from './mp4-mux.mjs';

const [mode, a1, a2] = process.argv.slice(2);
const dir = path.resolve('film');
fs.copyFileSync('public/logo.svg', path.join(dir, 'logo.svg'));
const b = await chromium.launch({ channel: 'chrome', args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
let saved = null;
p.on('pageerror', (e) => console.log('page error:', e.message));
await p.route('http://localhost:7777/**', async (r) => {
  const u = new URL(r.request().url());
  if (u.pathname === '/save') { saved = r.request().postDataBuffer(); return r.fulfill({ body: 'ok' }); }
  return r.fulfill({ path: path.join(dir, u.pathname.slice(1) || 'redland-minimal.html') });
});
await p.goto('http://localhost:7777/redland-minimal.html?record');
await p.waitForFunction(() => window.ready === true, null, { timeout: 30000 });

if (mode === 'stills') {
  for (const [i, t] of a2.split(',').map(Number).entries()) {
    await p.evaluate((t) => window.render(t), t);
    fs.writeFileSync(`${a1}-${i}.jpg`, Buffer.from((await p.evaluate(() => document.querySelector('canvas').toDataURL('image/jpeg', .9))).split(',')[1], 'base64'));
  }
  console.log('stills written');
} else {
  // deterministic: frame i is drawn for time i/FPS and encoded with that exact timestamp (WebCodecs H.264)
  const FPS = +(a1 || 60);
  const meta = await p.evaluate(async (FPS) => {
    const c = document.querySelector('canvas'), W = c.width, H = c.height;
    let cfg = { codec: 'avc1.640033', width: W, height: H, bitrate: 14_000_000, framerate: FPS, avc: { format: 'avc' }, latencyMode: 'quality' };
    if (!(await VideoEncoder.isConfigSupported(cfg)).supported) cfg = { ...cfg, codec: 'avc1.64002A' };
    const parts = [], sizes = [], keys = [], ts = []; let description = null;
    const enc = new VideoEncoder({ output: (chunk, m) => { const b = new Uint8Array(chunk.byteLength); chunk.copyTo(b); if (chunk.type === 'key') keys.push(sizes.length); sizes.push(b.length); ts.push(chunk.timestamp); parts.push(b); if (m?.decoderConfig?.description) description = new Uint8Array(m.decoderConfig.description); }, error: (e) => { throw e; } });
    enc.configure(cfg);
    const n = Math.round((window.DUR + .4) * FPS);
    for (let i = 0; i < n; i++) {
      window.render(Math.min(i / FPS, window.DUR));
      const bmp = await createImageBitmap(c); const fr = new VideoFrame(bmp, { timestamp: Math.round((i * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
      enc.encode(fr, { keyFrame: i % (FPS * 2) === 0 }); fr.close(); bmp.close();
      if (enc.encodeQueueSize > 8) await new Promise((r) => setTimeout(r, 5));
    }
    await enc.flush(); enc.close();
    const all = new Uint8Array(sizes.reduce((x, y) => x + y, 0)); let o = 0; for (const b of parts) { all.set(b, o); o += b.length; }
    await fetch('/save', { method: 'POST', body: all });
    const ordered = ts.every((t, i) => !i || t > ts[i - 1]);
    return { W, H, codec: cfg.codec, sizes, keys, ordered, description: btoa(String.fromCharCode(...description)) };
  }, FPS);
  const file = mux({ width: meta.W, height: meta.H, fps: FPS, description: Buffer.from(meta.description, 'base64'), sizes: meta.sizes, keys: meta.keys, data: saved });
  const out = path.resolve('source-assets/film/redland-minimal.mp4');
  fs.writeFileSync(out, file);
  console.log({ codec: meta.codec, frames: meta.sizes.length, keyframes: meta.keys.length, inOrder: meta.ordered, mb: +(file.length / 1e6).toFixed(1) }, out);
}
await b.close();
