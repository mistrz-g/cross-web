import type { ImageMetadata } from 'astro';

// Eagerly map every bundled image so components can look one up by its path
// relative to src/assets/images (e.g. img('portfolio/page/megaz.jpg')).
const glob = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{jpg,jpeg,png}',
  { eager: true },
);

export function img(path: string): ImageMetadata {
  const mod = glob[`/src/assets/images/${path}`];
  if (!mod) {
    throw new Error(`Image not found in src/assets/images: ${path}`);
  }
  return mod.default;
}
