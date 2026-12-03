// Local structured-data check: required properties per type, no offers or ratings, absolute URLs resolve in dist.
import fs from 'node:fs';
import path from 'node:path';
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const need = {
  Organization: ['name', 'url', 'logo'], LocalBusiness: ['name', 'address', 'telephone'], WebSite: ['url', 'name'], Product: ['name', 'description', 'brand'],
  BreadcrumbList: ['itemListElement'], Recipe: ['name', 'image', 'recipeIngredient', 'recipeInstructions'], FAQPage: ['mainEntity'], ItemList: ['itemListElement'],
  VideoObject: ['name', 'thumbnailUrl', 'uploadDate', 'description'], Service: ['name', 'provider'],
};
const seen = {}, probs = [];
const local = (u) => { if (!u.startsWith('https://redlandmasala.com')) return true; const p = decodeURIComponent(new URL(u).pathname); return fs.existsSync(path.join('dist', p.endsWith('/') ? p + 'index.html' : p)); };
const urls = (v, out = []) => { if (typeof v === 'string') { if (v.startsWith('https://redlandmasala.com') && !v.includes('#') && !v.includes('{')) out.push(v); } else if (v && typeof v === 'object') Object.values(v).forEach((x) => urls(x, out)); return out; };
for (const f of walk('dist').filter((f) => f.endsWith('.html')).filter((f) => !f.includes("prototypes"))) {
  const id = f.split(path.sep).join('/').slice(4);
  for (const m of fs.readFileSync(f, 'utf8').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(m[1]);
    for (const n of data['@graph']) {
      const t = n['@type']; seen[t] = (seen[t] || 0) + 1;
      for (const k of need[t] ?? []) if (n[k] === undefined || n[k] === '' || (Array.isArray(n[k]) && !n[k].length)) probs.push(`${id} ${t} missing ${k}`);
      if (!need[t]) probs.push(`${id} unexpected type ${t}`);
      if (n.offers || n.aggregateRating || n.review || n.openingHours) probs.push(`${id} ${t} has a forbidden property`);
      for (const u of urls(n)) if (!local(u)) probs.push(`${id} ${t} dead URL ${u}`);
    }
  }
}
console.log(seen);
console.log(probs.length, 'problems');
console.log([...new Set(probs)].slice(0, 30).join('\n'));
