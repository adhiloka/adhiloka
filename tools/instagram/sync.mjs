#!/usr/bin/env node
/**
 * Sambungan Instagram → situs: `npm run instagram`.
 *
 * Membaca posting yang sudah tayang di vault (brand/instagram/posts/<tanggal
 * nomor judul>/caption.md: `status: posted` dan `url`), lalu menulis
 *   src/assets/instagram/<berkas>.jpg   slide pertama tiap posting, 1080 px
 *   src/data/instagram.json             daftar posting, terbaru dulu
 * Halaman /media/social-media/ dibangun dari dua keluaran itu (pola
 * robertet.com/en/social-media/, tetapi tanpa skrip pihak ketiga dan tanpa
 * cookie: fotonya milik situs sendiri, tiap kotak menaut ke postingnya).
 *
 * Jalankan tiap ada posting baru yang tayang, lalu commit hasilnya (Netlify
 * tidak punya vault, sama seperti katalog PDF). Posting tanpa `url` atau
 * berstatus selain posted dilewati. Berkas foto yang postingnya sudah tidak
 * ada dihapus dari src/assets/instagram/.
 *
 *   node tools/instagram/sync.mjs            tulis ulang semuanya
 *   node tools/instagram/sync.mjs --check    hanya periksa: keluar 3 bila vault dan situs berbeda
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const VAULT = resolve(ROOT, '../../..');
const POSTS = join(VAULT, 'brand/instagram/posts');
const OUT_IMG = join(ROOT, 'src/assets/instagram');
const OUT_JSON = join(ROOT, 'src/data/instagram.json');
const CHECK = process.argv.includes('--check');

if (!existsSync(POSTS)) {
  console.error(`Folder posting tidak ada: ${POSTS}`);
  process.exit(1);
}

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Frontmatter sederhana `kunci: nilai` dan isi di bawahnya. */
function parse(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: md };
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].trim();
  }
  return { meta, body: m[2] };
}

/** Caption untuk situs: paragraf pertama saja, karena tampil di atas foto grid
 *  (caption bab pengetahuan bisa beberapa paragraf). Baris tagar dan baris kredit
 *  foto (tidak tampil di situs: slide pertama saja yang dipakai) dibuang. */
const captionOf = (body) =>
  body
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p && !p.startsWith('#') && !/^Photo \d/i.test(p))
    .at(0) ?? '';

const posts = [];
for (const dir of readdirSync(POSTS).sort()) {
  const full = join(POSTS, dir);
  if (!statSync(full).isDirectory()) continue;
  const name = dir.match(/^(\d{4}-\d{2}-\d{2})\s+(\d+)\s+(.+)$/);
  const captionFile = join(full, 'caption.md');
  const first = join(full, '01.jpg');
  if (!name || !existsSync(captionFile) || !existsSync(first)) continue;
  const { meta, body } = parse(readFileSync(captionFile, 'utf8'));
  if (meta.status !== 'posted' || !/^https:\/\/www\.instagram\.com\//.test(meta.url ?? '')) continue;
  const [, date, no, title] = name;
  posts.push({
    id: `${date}-${no}`,
    date: meta.date || date,
    order: Number(no),
    title,
    caption: captionOf(body),
    url: meta.url,
    slides: Number(meta.slides) || 1,
    image: `${date}-${no}-${slugify(title)}.jpg`,
    source: first,
  });
}
// Terbaru dulu; di hari yang sama nomor terbesar terbit paling akhir.
posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.order - a.order));

const data = posts.map(({ source, order, ...p }) => p);
const json = `${JSON.stringify(data, null, 2)}\n`;

if (CHECK) {
  const current = existsSync(OUT_JSON) ? readFileSync(OUT_JSON, 'utf8').replace(/\r\n/g, '\n') : '';
  const missing = posts.filter((p) => !existsSync(join(OUT_IMG, p.image))).map((p) => p.image);
  const same = current === json && !missing.length;
  console.log(same ? `instagram  ${posts.length} posting, situs sama dengan vault` : `instagram  BERBEDA: jalankan npm run instagram${missing.length ? ` (foto belum ada: ${missing.join(', ')})` : ''}`);
  process.exit(same ? 0 : 3);
}

mkdirSync(OUT_IMG, { recursive: true });
const keep = new Set(posts.map((p) => p.image));
for (const f of readdirSync(OUT_IMG)) if (!keep.has(f)) rmSync(join(OUT_IMG, f));
for (const p of posts) {
  await sharp(p.source).resize({ width: 1080, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(OUT_IMG, p.image));
}
writeFileSync(OUT_JSON, json);
console.log(`instagram  ${posts.length} posting -> src/data/instagram.json, src/assets/instagram/`);
for (const p of posts) console.log(`  ${p.id}  ${p.title}`);
