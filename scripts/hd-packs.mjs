// HD packshots cut from the end cards of RedLand's own videos (run after cutouts.mjs and media.mjs).
import sharp from 'sharp';
const shapes = {
  chicken: ['pk-chicken', '202,284 274,240 767,287 767,1001 278,1029 202,996'],
  'hyderabadi-biryani': ['pk-biryani', '172,274 252,229 762,277 762,1007 256,1034 168,994'],
  'ginger-garlic-paste-gold': ['pk-gold', '346,245 358,224 420,204 434,191 488,190 498,198 610,206 668,222 712,240 725,252 725,306 716,325 734,342 752,380 756,420 750,450 729,470 740,505 727,528 727,780 718,798 730,820 744,862 748,890 743,938 722,976 686,1004 620,1022 540,1031 470,1028 428,1020 380,999 351,970 338,930 336,872 343,832 354,800 343,780 349,515 338,495 340,470 319,420 319,372 332,336 353,314 346,304'],
};
for (const [slug, [frame, pts]] of Object.entries(shapes)) {
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><polygon points="${pts}" fill="#fff"/></svg>`);
  const cut = await sharp(`source-assets/youtube/${frame}.png`).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  const t = await sharp(cut).trim().png().toBuffer();
  await sharp(t).resize({ height: 900 }).sharpen({ sigma: 0.7 }).png({ compressionLevel: 9 }).toFile(`src/assets/products/${slug}.png`);
}
