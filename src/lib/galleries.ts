import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

export type Photo = { thumb: string; src: string; srcset: string; w: number; h: number };

const files = import.meta.glob<ImageMetadata>(
  '/src/content/blog/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { import: 'default' },
);

/** Resolves each `gallery:` name in a post to optimised thumbnails and full-size photos. */
export async function loadGalleries(postFile: string, names: string[]) {
  const postFolder = '/' + postFile.replace(/[^/]+$/, '');
  const result: Record<string, Photo[]> = {};

  for (const name of names) {
    const path = postFolder + name;
    // `gallery:folder` is every photo in the folder, `gallery:photo.jpg` is just that one.
    const matches = Object.keys(files)
      .filter((file) => file === path || file.startsWith(path + '/'))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    if (matches.length === 0) {
      throw new Error(`gallery:${name} in ${postFile}: no photos found at ${path}`);
    }
    result[name] = await Promise.all(matches.map(async (file) => toPhoto(await files[file]())));
  }
  return result;
}

async function toPhoto(image: ImageMetadata): Promise<Photo> {
  const { width: w, height: h } = image;
  const full = Math.min(w, 2000);
  const [thumb, large] = await Promise.all([
    getImage({ src: image, height: Math.min(h, 400), width: Math.round((Math.min(h, 400) * w) / h), format: 'webp', quality: 72 }),
    getImage({ src: image, width: full, widths: full > 1000 ? [1000, full] : [full], format: 'webp', quality: 82 }),
  ]);
  return { thumb: thumb.src, src: large.src, srcset: large.srcSet.attribute, w, h };
}
