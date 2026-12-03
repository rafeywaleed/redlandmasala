// Cut the hero loop and stills from RedLand's own YouTube videos (watermark cropped out).
import { execFileSync } from 'node:child_process';
import ff from 'ffmpeg-static'; import sharp from 'sharp'; import fs from 'node:fs';
const V = 'source-assets/youtube/YIEWvdq7Yz8.mp4';
const run = (a) => execFileSync(ff, ['-hide_banner', '-loglevel', 'error', '-y', ...a]);
fs.mkdirSync('public/video', { recursive: true }); fs.mkdirSync('src/assets/photos', { recursive: true });
const cuts = [[20.05, 0.9], [33.05, 1.9], [18.05, 1.8], [15.55, 1.35]];
const chain = (crop, size) => cuts.map(([s, d], i) => `[0:v]trim=${s}:${s + d},setpts=(PTS-STARTPTS)*1.6,${crop},scale=${size},fps=25,setsar=1[v${i}]`).join(';') + ';' + cuts.map((_, i) => `[v${i}]`).join('') + `concat=n=${cuts.length}:v=1[out]`;
for (const [name, crop, size, crf] of [['hero-wide', 'crop=1580:888:170:192', '1280:720', 31], ['hero-tall', 'crop=712:890:604:190', '600:750', 33]]) {
  run(['-i', V, '-filter_complex', chain(crop, size), '-map', '[out]', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `public/video/${name}.mp4`]);
  console.log(name, fs.statSync(`public/video/${name}.mp4`).size);
}
const stills = { hero: 20.05, 'spice-mirchi': 20.5, 'spice-haldi': 33.9, 'spice-garam': 19.1, 'spice-black-pepper': 16.2, 'spice-ginger': 0.4, 'ginger-cut': 3.1, 'garlic': 5.2, 'dish-biryani': 22.4, 'dish-chicken': 36.4, 'table': 37.8, 'curry': 39.3, 'gravy': 9.4, 'grind': 16.6, 'rice': 17.4 };
for (const [name, t] of Object.entries(stills)) {
  run(['-ss', String(t), '-i', V, '-frames:v', '1', 'source-assets/youtube/f.png']);
  await sharp('source-assets/youtube/f.png').extract({ left: 170, top: 192, width: 1580, height: 888 }).sharpen({ sigma: 0.6 }).jpeg({ quality: 86 }).toFile(`src/assets/photos/${name}.jpg`);
}
for (const [name, t] of [['pk-gold', 12.6], ['pk-biryani', 27.6], ['pk-chicken', 42.6]]) run(['-ss', String(t), '-i', V, '-frames:v', '1', `source-assets/youtube/${name}.png`]);
