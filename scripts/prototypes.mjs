// Builds /prototypes/: each home hero version, frozen exactly as it was built, side by side for review.
// Usage: npm run build && node scripts/prototypes.mjs && npm run build
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd(), out = path.join(root, 'public', 'prototypes');
const versions = [
  { id: 'a', commit: '3dc300d', name: 'A. Video', note: 'The first version: your video footage, serif headline, earthy colours.' },
  { id: 'b', commit: 'e94bde1', name: 'B. Red line-up', note: 'Solid red, five packs in a row, ginger garlic paste among them.' },
  { id: 'c', commit: null, name: 'C. Spice stage', note: 'One product at a time on red stone, ginger garlic paste first. Moves on by itself; swipe or tap a name.' },
];

function snapshot(dist, id) {
  const dir = path.join(out, id), base = `/prototypes/${id}`;
  fs.rmSync(dir, { recursive: true, force: true });
  let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const open = html.indexOf('<main'), start = html.indexOf('<section', open);
  let depth = 0, end = -1;
  for (const m of html.slice(start).matchAll(/<(\/?)section\b[^>]*>/g)) { depth += m[1] ? -1 : 1; if (!depth) { end = start + m.index + m[0].length; break; } }
  html = html.slice(0, end) + html.slice(html.indexOf('</main>')).replace(/<footer[\s\S]*?<\/footer>/, '').replace(/<a\b[^>]*data-fab[\s\S]*?<\/a>/, '');
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    .replace(/<script\b[^>]*googletagmanager[^>]*><\/script>/g, '')
    .replace(/<link rel="(canonical|alternate|manifest)"[^>]*>/g, '')
    .replace(/<meta name="(robots|astro-view-transitions-enabled|astro-view-transitions-fallback)"[^>]*>/g, '')
    .replace('<head>', '<head><meta name="robots" content="noindex">');

  const copied = new Set();
  const rewrite = (text) => text.replace(/\/(_astro|fonts|art|video)\/([A-Za-z0-9_.@~-]+)/g, (all, folder, file) => { take(folder, file); return `${base}/${folder}/${file}`; });
  function take(folder, file) {
    const key = `${folder}/${file}`, from = path.join(dist, folder, file);
    if (copied.has(key) || !fs.existsSync(from) || !fs.statSync(from).isFile()) return;
    copied.add(key);
    const to = path.join(dir, folder, file);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    if (!/\.(css|js)$/.test(file)) return fs.copyFileSync(from, to);
    const text = fs.readFileSync(from, 'utf8');
    if (file.endsWith('.js')) for (const m of text.matchAll(/["'`]\.\/([A-Za-z0-9_.@~-]+\.js)["'`]/g)) take(folder, m[1]);
    fs.writeFileSync(to, rewrite(text));
  }
  html = rewrite(html);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log(id, copied.size, 'files');
}

for (const v of versions) {
  if (!v.commit) { snapshot(path.join(root, 'dist'), v.id); continue; }
  const tree = path.join(os.tmpdir(), `redland-proto-${v.id}`);
  execSync(`git worktree add --force --detach "${tree}" ${v.commit}`, { stdio: 'ignore' });
  try {
    fs.symlinkSync(path.join(root, 'node_modules'), path.join(tree, 'node_modules'), 'junction');
    execSync('npx astro build', { cwd: tree, stdio: 'ignore', timeout: 120000 });
    snapshot(path.join(tree, 'dist'), v.id);
  } finally {
    // drop the junction first so removing the worktree can never reach the real node_modules
    try { fs.unlinkSync(path.join(tree, 'node_modules')); } catch {}
    execSync(`git worktree remove --force "${tree}"`, { stdio: 'ignore' });
  }
}

fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Home hero options | RedLand Masala</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,sans-serif;background:#e9e4de;color:#1e120c;padding:24px 16px 64px;line-height:1.5}
header{max-width:1280px;margin:0 auto 24px;display:flex;flex-wrap:wrap;gap:16px;align-items:end;justify-content:space-between}
h1{font-size:1.5rem}h2{font-size:1.125rem}p{font-size:.875rem;color:#655348;max-width:46ch}
.seg{display:flex;gap:4px;background:#fff;padding:4px;border-radius:999px}
button{font:inherit;font-weight:600;border:0;background:none;min-height:40px;padding:0 20px;border-radius:999px;cursor:pointer;color:inherit}
button[aria-pressed=true]{background:#1e120c;color:#fff}
main{max-width:1280px;margin:0 auto;display:flex;flex-wrap:wrap;gap:32px;justify-content:center}
article{display:grid;gap:8px;align-content:start;width:min(390px,100%)}
a{color:#ae2a17;font-weight:600;font-size:.875rem}
.frame{position:relative;overflow:hidden;border-radius:24px;background:#000;height:740px;box-shadow:0 20px 40px -24px rgb(0 0 0/.5)}
iframe{border:0;display:block;width:100%;height:100%}
body.desk article{width:100%}
body.desk .frame{height:auto;aspect-ratio:1440/860;border-radius:12px}
body.desk iframe{position:absolute;top:0;left:0;width:1440px;height:860px;transform-origin:0 0;transform:scale(var(--k,1))}
</style></head><body>
<header><div><h1>Home hero options</h1><p>Each one runs live, exactly as it was built. Tell me the letter you want, or which parts to combine.</p></div>
<div class="seg" role="group" aria-label="Preview size"><button type="button" data-v="phone" aria-pressed="true">Phone</button><button type="button" data-v="desk" aria-pressed="false">Desktop</button></div></header>
<main>${versions.map((v) => `
<article><h2>${v.name}</h2><p>${v.note}</p><a href="/prototypes/${v.id}/" target="_blank">Open full screen</a><div class="frame"><iframe src="/prototypes/${v.id}/" title="${v.name}" loading="lazy"></iframe></div></article>`).join('')}
</main>
<script>
const fit=()=>document.querySelectorAll('.frame').forEach(f=>f.style.setProperty('--k',f.clientWidth/1440));
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{document.body.classList.toggle('desk',b.dataset.v==='desk');document.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x===b));fit()});
addEventListener('resize',fit);
</script></body></html>`);
console.log('prototypes written');
