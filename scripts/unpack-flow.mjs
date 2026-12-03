// Split the Google Flow bundle into PNGs and a numbered contact sheet.
import fs from 'node:fs';
import sharp from 'sharp';
const b = fs.readFileSync('source-assets/flow/redland-flow-pack.bin');
const n = b.readUInt32LE(0);
const items = JSON.parse(b.subarray(4, 4 + n).toString('utf8'));
let at = 4 + n;
const files = [];
for (const [i, it] of items.entries()) {
  const f = `source-assets/flow/flow-${String(i).padStart(2, '0')}.png`;
  fs.writeFileSync(f, b.subarray(at, at + it.size)); at += it.size;
  const m = await sharp(f).metadata();
  console.log(i, `${m.width}x${m.height}`, it.alt);
  files.push(f);
}
console.log('bytes used', at, 'of', b.length);
const tiles = await Promise.all(files.map((f) => sharp(f).resize(400, 300, { fit: 'contain', background: '#000' }).toBuffer()));
const num = (i) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="40"><rect width="60" height="40" fill="#000"/><text x="12" y="29" fill="#fff" font-size="26">${i}</text></svg>`);
await sharp({ create: { width: 1620, height: 1240, channels: 3, background: '#ff00ff' } })
  .composite(tiles.flatMap((t, i) => [{ input: t, left: (i % 4) * 405, top: Math.floor(i / 4) * 310 }, { input: num(i), left: (i % 4) * 405, top: Math.floor(i / 4) * 310 }])).jpeg({ quality: 80 }).toFile('source-assets/flow/sheet.jpg');
