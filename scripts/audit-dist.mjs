// Static checks on dist: internal links, one h1, title/description length and uniqueness, JSON-LD parses, no dashes in copy.
import fs from 'node:fs';
import path from 'node:path';
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const pages = walk('dist').filter((f) => f.endsWith('.html') && !f.includes('prototypes') && !f.split(path.sep).includes('intro'));
const probs = [], titles = new Map(), descs = new Map();
const exists = (u) => { const p = decodeURIComponent(u.split(/[?#]/)[0]); return fs.existsSync(path.join('dist', p.endsWith('/') ? p + 'index.html' : p)); };
for (const f of pages) {
  const h = fs.readFileSync(f, 'utf8').replace(/<template[\s\S]*?<\/template>/g, ''), id = f.split(path.sep).join('/').replace('dist', '').replace('index.html', '');
  if (!/<html/.test(h)) continue;
  const dec = (s) => (s ?? '').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  const t = dec(h.match(/<title>([^<]*)/)?.[1]), d = dec(h.match(/name="description" content="([^"]*)/)?.[1]);
  if ((h.match(/<h1[\s>]/g) ?? []).length !== 1) probs.push(`${id} h1 count`);
  if (!id.startsWith('/te/') && t.length > 60) probs.push(`${id} title ${t.length}: ${t}`);
  if (!id.startsWith('/te/') && (d.length > 155 || d.length < 40)) probs.push(`${id} description ${d.length}`);
  (titles.get(t) ?? titles.set(t, []).get(t)).push(id); (descs.get(d) ?? descs.set(d, []).get(d)).push(id);
  for (const m of h.matchAll(/(?:href|src)="(\/[^"/][^"]*|\/)"/g)) if (!exists(m[1])) probs.push(`${id} broken ${m[1]}`);
  for (const m of h.matchAll(/property="og:image" content="https:\/\/redlandmasala\.com([^"]+)/g)) if (!exists(m[1])) probs.push(`${id} og ${m[1]}`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(m[1]); } catch { probs.push(`${id} bad JSON-LD`); }
  const text = h.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  const dash = text.match(/.{20}[—–].{20}/); if (dash) probs.push(`${id} dash: ${dash[0]}`);
}
for (const [k, v] of titles) if (v.length > 1) probs.push(`duplicate title "${k}": ${v.join(' ')}`);
for (const [k, v] of descs) if (v.length > 1) probs.push(`duplicate description: ${v.join(' ')}`);
console.log(pages.length, 'pages,', probs.length, 'problems');
console.log(probs.slice(0, 60).join('\n'));
