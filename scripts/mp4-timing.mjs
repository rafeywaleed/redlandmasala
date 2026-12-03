// Reads frame durations from an MP4 (moov/trak/.../stts, or fragmented trun) to check for dropped or uneven frames.
import fs from 'node:fs';
const buf = fs.readFileSync(process.argv[2]); const durs = []; let timescale = 0;
function walk(s, e, depth) {
  for (let o = s; o + 8 <= e;) {
    let size = buf.readUInt32BE(o); const type = buf.toString('latin1', o + 4, o + 8); let h = 8;
    if (size === 1) { size = Number(buf.readBigUInt64BE(o + 8)); h = 16; } if (size === 0) size = e - o;
    if (['moov', 'trak', 'mdia', 'minf', 'stbl', 'moof', 'traf', 'mvex'].includes(type)) walk(o + h, o + size, depth + 1);
    if (type === 'mdhd') { const v = buf[o + h]; timescale = buf.readUInt32BE(o + h + (v ? 20 : 12)); }
    if (type === 'stts') { const n = buf.readUInt32BE(o + h + 4); for (let i = 0; i < n; i++) { const c = buf.readUInt32BE(o + h + 8 + i * 8), d = buf.readUInt32BE(o + h + 12 + i * 8); for (let k = 0; k < c; k++) durs.push(d); } }
    if (type === 'trex') globalThis.defDur = buf.readUInt32BE(o + h + 12);
    if (type === 'tfhd') { const fl = buf.readUInt32BE(o + h) & 0xffffff; let p = o + h + 8; if (fl & 1) p += 8; if (fl & 2) p += 4; globalThis.tfDur = fl & 8 ? buf.readUInt32BE(p) : undefined; }
    if (type === 'trun') { const fl = buf.readUInt32BE(o + h) & 0xffffff, n = buf.readUInt32BE(o + h + 4); let p = o + h + 8; if (fl & 1) p += 4; if (fl & 4) p += 4;
      for (let i = 0; i < n; i++) { let d = globalThis.tfDur ?? globalThis.defDur; if (fl & 0x100) { d = buf.readUInt32BE(p); p += 4; } if (fl & 0x200) p += 4; if (fl & 0x400) p += 4; if (fl & 0x800) p += 4; durs.push(d); } }
    o += size;
  }
}
walk(0, buf.length, 0);
const ms = durs.map((d) => (d / timescale) * 1000); const total = ms.reduce((a, b) => a + b, 0);
const hist = {}; ms.forEach((m) => { const k = Math.round(m); hist[k] = (hist[k] || 0) + 1; });
console.log({ frames: ms.length, seconds: +(total / 1000).toFixed(2), fps: +(ms.length / (total / 1000)).toFixed(2), durationsMs: hist });
