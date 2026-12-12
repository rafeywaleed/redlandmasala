// Design choices for the home page.
// devTools: adds "Prototypes" to the menu and lets you try other designs in your own browser.
//           Set it to false before launch; only the hero and intro named below are then built.
export type HeroId = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
export type IntroId = 'none' | 'minimal' | 'original';

export const design: { devTools: boolean; hero: HeroId; intro: IntroId } = {
  devTools: import.meta.env.REDLAND_RELEASE !== '1',
  hero: import.meta.env.REDLAND_RELEASE === '1' ? 'f' : 'd',
  intro: 'minimal',
};

export const heroOptions: { id: HeroId; name: string; note: string }[] = [
  { id: 'f', name: 'F. From the sun to the shelf', note: 'Scroll past the hero to watch its ingredients fill the three category cards.' },
  { id: 'e', name: 'E. From whole to packed', note: 'Scroll through three ingredients becoming three products. Try the stage buttons to jump between steps.' },
  { id: 'd', name: 'D. Telangana sun', note: 'Three signature packs against a saffron sun, with direct links to each product.' },
  { id: 'a', name: 'A. Video', note: 'The first version: your video footage, a serif headline and earthy colours.' },
  { id: 'b', name: 'B. Red line-up', note: 'Solid red with five packs in a row, ginger garlic paste among them.' },
  { id: 'c', name: 'C. Spice stage', note: 'One product at a time on red stone, ginger garlic paste first. Moves by itself.' },
];

export const introOptions: { id: IntroId; name: string; note: string }[] = [
  { id: 'none', name: 'No intro', note: 'The page opens straight on the hero.' },
  { id: 'original', name: 'Original white animation', note: 'The original pestle, chilli, turmeric and pepper sequence.' },
  { id: 'minimal', name: 'Mortar and spices', note: 'About 3.8 seconds, once per visit, with a skip button: ginger, garlic and spices turn into the logo.' },
];

// ───── Design lab: every other choice the home page and the whole site can switch between.
// Each axis is stored per browser (key rl-lab) while devTools is on. `def` is what every visitor gets.
export type LabAxis = { key: string; title: string; why: string; def: string; options: { id: string; name: string; note: string }[] };
export const labAxes: LabAxis[] = [
  { key: 'type', title: 'Fonts', def: 'a', why: 'Headings carry the brand. Telugu always uses Anek Telugu.', options: [
    { id: 'a', name: 'A. Anek + Hanken', note: 'Default. Anek headings and Hanken body text.' },
    { id: 'b', name: 'B. Fraunces serif', note: 'Warm editorial serif for headings, the look of premium food brands and cookbooks.' },
    { id: 'c', name: 'C. Bricolage bold', note: 'Characterful, chunky grotesk. Loud on shelves, great on phones.' },
  ] },
  { key: 'pal', title: 'Colours', def: 'b', why: 'Red stays the brand. The rest changes the mood.', options: [
    { id: 'a', name: 'A. Current', note: 'Cream paper, laterite red, turmeric yellow.' },
    { id: 'b', name: 'B. Kumkum and cream', note: 'Deeper red, richer saffron, softer cream. More premium.' },
    { id: 'c', name: 'C. Fresh market', note: 'Brighter red and leaf green on warm white. Lighter, more everyday.' },
  ] },
  { key: 'surface', title: 'Card style', def: 'a', why: 'How product and category cards sit on the page.', options: [
    { id: 'a', name: 'A. Flat', note: 'Current soft cards.' },
    { id: 'b', name: 'B. Bezel', note: 'A fine outer frame around each card, like a pack in a display tray.' },
  ] },
  { key: 'grain', title: 'Paper texture', def: 'off', why: 'A very light grain over the page, like printed packaging.', options: [
    { id: 'off', name: 'Off', note: 'Clean.' }, { id: 'on', name: 'On', note: 'Subtle paper grain.' },
  ] },
  { key: 'cats', title: 'Category showcase', def: 'a', why: 'The first thing under the hero: Powders, Masalas, Pastes, Blends.', options: [
    { id: 'a', name: 'A. Four cards', note: 'Current: three packs and a watercolour blot per card.' },
    { id: 'b', name: 'B. Big index', note: 'Large numbered rows. Hover or scroll and the packs rise. Reads like a menu.' },
    { id: 'c', name: 'C. Colour mosaic', note: 'One tall tile in each category colour, packs fanned out, uneven sizes.' },
  ] },
  { key: 'promise', title: 'Pure promise (no ajinomoto)', def: 'b', why: 'Says clearly what is not in the pack.', options: [
    { id: 'a', name: 'A. None', note: 'No promise section.' },
    { id: 'b', name: 'B. Three-line banner', note: 'Big, short and bold: no ajinomoto, no tasting salt, only spices.' },
    { id: 'c', name: 'C. Story panel', note: 'Larger panel with a headline and the reasons to trust the pack.' },
  ] },
  { key: 'watch', title: 'Video block', def: 'a', why: 'YouTube loads only when pressed, so the page stays fast.', options: [
    { id: 'a', name: 'A. Side by side', note: 'Current: text left, shadowed poster with play button right.' },
    { id: 'b', name: 'B. Full-bleed cinema', note: 'A wide dark poster across the page with a large play button.' },
  ] },
];
export const labDefaults = Object.fromEntries(labAxes.map((a) => [a.key, a.def])) as Record<string, string>;
