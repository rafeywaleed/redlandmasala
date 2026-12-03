// Tile screenshots: node scripts/contact-sheet.mjs out.jpg cols tileWidth files...
import sharp from 'sharp';
const [, , out, cols, tw, ...files] = process.argv;
const C = +cols, W = +tw;
const bufs = await Promise.all(files.map((f) => sharp(f).resize({ width: W }).toBuffer({ resolveWithObject: true })));
const H = Math.max(...bufs.map((b) => b.info.height));
await sharp({ create: { width: (W + 10) * C, height: (H + 10) * Math.ceil(files.length / C), channels: 3, background: '#ff00ff' } })
  .composite(bufs.map((b, i) => ({ input: b.data, left: (i % C) * (W + 10), top: Math.floor(i / C) * (H + 10) }))).jpeg({ quality: 78 }).toFile(out);
