import type { ImageMetadata } from 'astro';
const fresh = import.meta.glob<{ default: ImageMetadata }>('../assets/fresh/*.webp', { eager: true });
const packs = import.meta.glob<{ default: ImageMetadata }>('../assets/products/*.png', { eager: true });
const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });
const find = (set: Record<string, { default: ImageMetadata }>, name: string) =>
  Object.entries(set).find(([k]) => k.split('/').pop()!.replace(/\.\w+$/, '') === name)?.[1].default;
/** Pack image for a product slug. Replace src/assets/products/{slug}.png to update the whole site. */
export const packImage = (slug: string) => find(fresh, slug) ?? find(packs, slug);
/** Optional editorial photography, e.g. src/assets/photos/hero.jpg or spice-haldi.jpg */
export const photo = (name: string) => find(photos, name);
