#!/usr/bin/env node
/**
 * Foto Our Businesses (`biz-triptych`): tiga irisan tegak dari foto ketiga
 * lini, berdampingan. `npm run triptych`.
 *
 * Foto lini = foto halaman lini (businesses.ts). Bila salah satunya diganti,
 * jalankan skrip ini supaya banner /our-businesses/, panel menu Our Businesses
 * dan kartu Explore More ikut. Irisan diambil dari berkas di src/assets/images
 * (nama berkasnya dibaca dari images.ts), disamakan tingginya, dipotong selebar
 * sepertiga bingkai di sekitar `cx` (0 = tepi kiri, 1 = tepi kanan).
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const IMG = join(ROOT, 'src/assets/images');
const W = 2400;
const H = 1600;
const GAP = 6;
/* Kunci foto lini dan titik tengah irisannya. */
const SLICES = [
  { key: 'labelled-bottles', cx: 0.3 },
  { key: 'line-seafood', cx: 0.55 },
  { key: 'line-packaging', cx: 0.5 },
];

const src = readFileSync(join(ROOT, 'src/data/images.ts'), 'utf8');
const importOf = Object.fromEntries([...src.matchAll(/^import (\w+) from '\.\.\/assets\/images\/([^']+)';/gm)].map((m) => [m[1], m[2]]));
const fileOf = Object.fromEntries([...src.matchAll(/^\s+'([a-z0-9-]+)': (\w+),/gm)].map((m) => [m[1], importOf[m[2]]]));

const sw = Math.floor((W - GAP * (SLICES.length - 1)) / SLICES.length);
const parts = [];
for (const [i, { key, cx }] of SLICES.entries()) {
  const file = fileOf[key];
  if (!file) throw new Error(`Kunci foto tidak ada di images.ts: ${key}`);
  const meta = await sharp(join(IMG, file)).metadata();
  const width = Math.round((meta.width * H) / meta.height);
  const left = Math.max(0, Math.min(width - sw, Math.round(width * cx - sw / 2)));
  const input = await sharp(join(IMG, file)).resize({ width, height: H, fit: 'fill' }).extract({ left, top: 0, width: sw, height: H }).toBuffer();
  parts.push({ input, left: i * (sw + GAP), top: 0 });
}
await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
  .composite(parts)
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(join(IMG, 'biz-triptych.jpg'));
console.log(`biz-triptych.jpg  ${W}x${H}  dari ${SLICES.map((s) => s.key).join(', ')}`);
