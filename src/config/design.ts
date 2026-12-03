// Design choices for the home page.
// devTools: adds "Prototypes" to the menu and lets you try other designs in your own browser.
//           Set it to false before launch; only the hero and intro named below are then built.
export type HeroId = 'a' | 'b' | 'c';
export type IntroId = 'none' | 'minimal';

export const design: { devTools: boolean; hero: HeroId; intro: IntroId } = {
  devTools: true,
  hero: 'c',
  intro: 'none',
};

export const heroOptions: { id: HeroId; name: string; note: string }[] = [
  { id: 'a', name: 'A. Video', note: 'The first version: your video footage, a serif headline and earthy colours.' },
  { id: 'b', name: 'B. Red line-up', note: 'Solid red with five packs in a row, ginger garlic paste among them.' },
  { id: 'c', name: 'C. Spice stage', note: 'One product at a time on red stone, ginger garlic paste first. Moves by itself.' },
];

export const introOptions: { id: IntroId; name: string; note: string }[] = [
  { id: 'none', name: 'No intro', note: 'The page opens straight on the hero.' },
  { id: 'minimal', name: 'Minimal white animation', note: 'About 9 seconds, once per visit, with a skip button: ginger, garlic and spices turn into the logo.' },
];
