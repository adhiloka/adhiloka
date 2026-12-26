/* Membangun katalog PDF dari data situs: `npm run pdf` (katalog bahan saja).
 *
 *   public/downloads/adhiloka-ingredients-catalog.pdf              katalog bahan (unduhan situs)
 *   catalog/Marine Products Catalog - Adhiloka.pdf (vault)          katalog hasil laut, pembeli lokal
 *   catalog/Packaging Catalog - Adhiloka.pdf (vault)                katalog kemasan plastik
 *   src/assets/downloads/catalog.jpg                                sampul untuk kartu unduhan
 *   src/data/downloads.json                                         manifes: tautan, halaman, ukuran
 *
 * Dua katalog lain hanya dibangun bila disebut: `npm run pdf -- packaging`, atau
 * `-- marine` (templatnya, catalog-marine.mjs, belum ditulis: PDF yang ada di vault
 * tetap yang berlaku).
 *
 * HTML dari catalog-*.mjs dicetak Chrome headless (--print-to-pdf), jadi tidak
 * ada dependensi baru. Jalankan ulang setiap kali data berubah; PDF tidak
 * dibangun otomatis saat `npm run build` karena Netlify tidak punya Chrome.
 * Hasilnya di-commit. Tiap dokumen diukur dulu (`--dump-dom`): teks yang
 * melewati batasnya dicetak sebagai MELUAP dan menggagalkan build. */

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { rolldown } from 'rolldown';
import sharp from 'sharp';
import { EDITION, ISSUED, REVISION } from './shared.mjs';
import { ingredientShots, ingredientsCatalogHtml } from './catalog-ingredients.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../..');
const VAULT = resolve(ROOT, '../../..');
const OUT = join(HERE, '.out');
const PUB = join(ROOT, 'public/downloads');
const THUMBS = join(ROOT, 'src/assets/downloads');
const ONLY = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const want = (k) => (ONLY.length ? ONLY.includes(k) : k === 'ingredients');

const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!CHROME) throw new Error('Chrome tidak ditemukan; set CHROME_PATH.');

// Data situs dibundel dulu karena impor TS di src/ tanpa ekstensi berkas.
// Sejak 22 Des 2026 memakai rolldown (bundler Vite 8): esbuild tidak lagi ikut
// terpasang sesudah pembaruan paket 15 Des 2026, jadi `npm run pdf` gagal.
mkdirSync(OUT, { recursive: true });
const dataEntry = join(OUT, 'data-entry.ts');
writeFileSync(
  dataEntry,
  `export { MATERIALS, PRODUCTS, productHref } from '../../../src/data/materials.ts';
export { INGREDIENTS_OPENING } from '../../../src/data/pages/ingredients.ts';
export { PACKAGING_ITEMS } from '../../../src/data/packaging.ts';
export { PACKAGING_OPENING } from '../../../src/data/pages/packaging-line.ts';
`,
);
const bundler = await rolldown({ input: dataEntry, platform: 'node', logLevel: 'warn' });
const { output } = await bundler.generate({ format: 'esm' });
await bundler.close();
const D = await import('data:text/javascript;base64,' + Buffer.from(output[0].code).toString('base64'));

rmSync(OUT, { recursive: true, force: true });
for (const d of [OUT, join(OUT, 'img'), PUB, THUMBS]) mkdirSync(d, { recursive: true });

/* Foto diperkecil dan dipotong dulu: Chrome menanam gambar pada resolusi aslinya.
   `src` = jalur mutlak atau kunci di src/assets/images; `box` = [lebar, tinggi] piksel hasil;
   `crop` = [kiri, atas, kanan, bawah] pecahan foto asli; `focus` = posisi potong sharp.
   `frame` = [tengah x, tengah y, perbesaran]: potongan terbesar serasio `box` di titik itu,
   tidak pernah dibesarkan melewati piksel aslinya; `tone` = pengali warna [r, g, b];
   `sat` = pengali kejenuhan warna. */
const siteImage = (key) => {
  const ext = ['.jpg', '.png', '.webp'].find((e) => existsSync(join(ROOT, 'src/assets/images', key + e)));
  if (!ext) throw new Error(`Gambar ${key} tidak ada`);
  return join(ROOT, 'src/assets/images', key + ext);
};
let seq = 0;
const picture = async (src, { box, crop, frame, tone, sat, focus = sharp.strategy.attention, quality = 80 } = {}) => {
  const file = existsSync(src) ? src : siteImage(src);
  const out = join(OUT, 'img', `${pad3(++seq)}.jpg`);
  let im = sharp(file).rotate();
  if (crop) {
    const m = await sharp(file).rotate().metadata();
    const [l, t, r, b] = crop;
    im = im.extract({ left: Math.round(m.width * l), top: Math.round(m.height * t), width: Math.round(m.width * (r - l)), height: Math.round(m.height * (b - t)) });
  }
  if (frame) {
    const m = await sharp(file).rotate().metadata();
    const [fx, fy, zoom] = frame;
    const ratio = box[0] / box[1];
    const w = Math.min(m.width, m.height * ratio) / zoom;
    const h = w / ratio;
    const at = (c, size, full) => Math.round(Math.min(Math.max(c * full - size / 2, 0), full - size));
    const [width, height] = [Math.floor(w), Math.floor(h)];
    im = im.extract({ left: at(fx, width, m.width), top: at(fy, height, m.height), width, height });
    im = im.resize({ width: Math.min(box[0], width) });
  } else {
    im = box ? im.resize({ width: box[0], height: box[1], fit: 'cover', position: focus }) : im.resize({ width: 1800, withoutEnlargement: true });
  }
  if (tone) im = im.removeAlpha().linear(tone, [0, 0, 0]);
  if (sat) im = im.modulate({ saturation: sat });
  await im.flatten({ background: '#ffffff' }).jpeg({ quality, mozjpeg: true }).toFile(out);
  return pathToFileURL(out).href;
};
const pad3 = (n) => String(n).padStart(3, '0');
const fileUrl = (p) => pathToFileURL(p).href;

const assets = { lockup: fileUrl(join(ROOT, 'public/brand/adhiloka-lockup.svg')) };
const base = fileUrl(HERE) + '/';
const withBase = (html) => html.replace('<head>', `<head>\n<base href="${base}">`);

const chrome = (args) =>
  execFileSync(
    CHROME,
    ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', `--user-data-dir=${join(OUT, 'profile')}`, '--virtual-time-budget=8000', ...args],
    { stdio: 'pipe', maxBuffer: 256 * 1024 * 1024 },
  );

let failed = false;
/** Ukur, cetak ke PDF, dan (bila diminta) potret halaman pertama untuk kartu unduhan. */
async function render(name, html, pdfPath, thumb) {
  const htmlPath = join(OUT, `${name}.html`);
  writeFileSync(htmlPath, withBase(html));
  const url = fileUrl(htmlPath);
  const dom = chrome(['--dump-dom', url]).toString();
  const qa = JSON.parse(dom.match(/<script type="application\/json" id="qa">(.*?)<\/script>/s)?.[1] ?? '[]');
  for (const q of qa) {
    failed = true;
    console.log(`  MELUAP  ${name} hlm ${q.page}: ${q.what} (+${q.over} mm)`);
  }
  chrome(['--no-pdf-header-footer', `--print-to-pdf=${pdfPath}`, url]);
  if (thumb) {
    const png = join(OUT, `${name}.png`);
    chrome([`--screenshot=${png}`, '--window-size=794,1123', '--force-device-scale-factor=2', url]);
    await sharp(png).resize({ width: 900 }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(THUMBS, `${thumb}.jpg`));
  }
  const pages = (html.match(/<section class="page/g) ?? []).length;
  const bytes = statSync(pdfPath).size;
  console.log(`${name.padEnd(12)} ${pages} hlm  ${(bytes / 1024).toFixed(0)} KB  -> ${pdfPath}`);
  return { pages, bytes };
}

const manifestPath = join(ROOT, 'src/data/downloads.json');
const manifest = existsSync(manifestPath)
  ? JSON.parse(readFileSync(manifestPath, 'utf8'))
  : { catalog: null, specs: {} };
Object.assign(manifest, { edition: EDITION, issued: ISSUED, revision: REVISION });

/* ── Katalog bahan ───────────────────────────────────────────────────── */
if (want('ingredients')) {
  /* 250 ppi pada ukuran cetaknya; pita halaman isi 52,5 dan 105 x 47 mm. */
  const BOX = { cell: [1034, 1462], wide: [2067, 1462], tall: [2067, 1850], band: [517, 463], band2: [1034, 463] };
  const image = new Map(D.MATERIALS.map((m) => [m.slug, m.image]));
  const shots = new Map();
  for (const s of ingredientShots()) shots.set(`${s.slug} ${s.as}`, await picture(image.get(s.slug), { box: BOX[s.as], frame: s.frame, tone: s.tone, sat: s.sat }));
  const rose = resolve(VAULT, 'stock-photos/flowers/pink-rose-dew-macro-9241044.jpg');
  const file = 'adhiloka-ingredients-catalog.pdf';
  const html = ingredientsCatalogHtml({
    materials: D.MATERIALS,
    products: D.PRODUCTS,
    intro: D.INGREDIENTS_OPENING,
    href: (p) => 'https://adhiloka.com' + D.productHref(p),
    shot: (slug, as) => shots.get(`${slug} ${as}`),
    cover: await picture(rose, { box: [2067, 1929], frame: [0.52, 0.5, 1.04] }),
    back: await picture(rose, { box: [2067, 1929], frame: [0.2, 0.24, 2.1] }),
    assets,
  });
  const r = await render('catalog', html, join(PUB, file), 'catalog');
  manifest.catalog = { href: `/downloads/${file}`, thumb: 'catalog', ...r };
}

/* ── Katalog Marine Products (pembeli lokal; langsung ke vault) ──────── */
if (want('marine')) {
  const { marineCatalogHtml } = await import('./catalog-marine.mjs');
  const { MARINE } = await import('./marine-data.mjs');
  const img = async (spec, box) => picture(resolve(VAULT, spec.src), { box, crop: spec.crop, focus: spec.focus ?? 'centre' });
  const html = await marineCatalogHtml({ data: MARINE, img, assets });
  await render('marine', html, join(VAULT, 'catalog/Marine Products Catalog - Adhiloka.pdf'));
}

/* ── Katalog Packaging & Plastic Solutions (langsung ke vault) ───────── */
if (want('packaging')) {
  const { packagingCatalogHtml } = await import('./catalog-packaging.mjs');
  const html = await packagingCatalogHtml({
    items: D.PACKAGING_ITEMS,
    opening: D.PACKAGING_OPENING,
    img: (spec, box) => picture(spec.src.includes('/') ? resolve(VAULT, spec.src) : spec.src, { box, crop: spec.crop, focus: spec.focus ?? 'centre' }),
    assets,
  });
  await render('packaging', html, join(VAULT, 'catalog/Packaging Catalog - Adhiloka.pdf'));
}

// Lembar spesifikasi per bahan dilepas 10 Nov 2026; `specs` di manifes
// dibiarkan supaya situs menawarkan permintaan spesifikasi lewat formulir.
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
rmSync(join(OUT, 'profile'), { recursive: true, force: true });
console.log(failed ? 'selesai, ADA YANG MELUAP' : 'selesai');
if (failed) process.exitCode = 3;
