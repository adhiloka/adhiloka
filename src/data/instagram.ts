import type { ImageMetadata } from 'astro';
import posts from './instagram.json';
import { SOCIAL } from './site';

/* Posting Instagram yang tampil di /media/social-media/ (22 Des 2026, pola
 * robertet.com/en/social-media/). Isinya ditulis `npm run instagram`
 * (tools/instagram/sync.mjs) dari vault brand/instagram/posts/: jangan
 * menyunting instagram.json atau src/assets/instagram/ dengan tangan. */

export type InstagramPost = {
  id: string;
  date: string;
  /** Judul posting (nama foldernya di vault). */
  title: string;
  caption: string;
  url: string;
  /** Jumlah slide; lebih dari satu = carousel. */
  slides: number;
  image: ImageMetadata;
};

const files = import.meta.glob<ImageMetadata>('../assets/instagram/*.jpg', { eager: true, import: 'default' });

export const INSTAGRAM = SOCIAL.find((s) => s.label === 'Instagram')!;

export const INSTAGRAM_POSTS: InstagramPost[] = posts.map((p) => {
  const image = files[`../assets/instagram/${p.image}`];
  if (!image) throw new Error(`Foto Instagram tidak ada: ${p.image}. Jalankan npm run instagram.`);
  return { ...p, image };
});
