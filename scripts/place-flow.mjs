// Copy the chosen Flow images into src/assets/photos under the names the pages look for.
import sharp from 'sharp';
const map = ['spice-zeera', 'spice-black-pepper', 'spice-garam', 'spice-dhaniya', 'spice-mirchi', 'spice-haldi', 'story-earth', 'dish-panipuri', 'dish-mutton', 'dish-pavbhaji', 'dish-biryani', 'dish-chicken65', 'dish-sambar'];
for (const [i, name] of map.entries()) await sharp(`source-assets/flow/flow-${String(i).padStart(2, '0')}.png`).jpeg({ quality: 88, mozjpeg: true }).toFile(`src/assets/photos/${name}.jpg`);
console.log('placed', map.length);
