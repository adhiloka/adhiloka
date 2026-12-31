// Membuat pembungkus halaman Indonesia di src/pages/id/ dari halaman Inggris.
// Tiap pembungkus hanya mengimpor halaman aslinya; bahasa dibaca dari alamat
// (/id/…) oleh BaseLayout dan middleware. Dijalankan sebelum build
// (`npm run build`) dan boleh dijalankan kapan saja: hasilnya selalu sama.
//
// Tanpa kembaran (tetap Inggris): katalog bahan dan halamannya, halaman item
// kemasan, Legal, 404, under-construction, halaman berawalan "_" (diparkir).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'src/pages';
const OUT = path.join(ROOT, 'id');
const SKIP = [/^id\//, /(^|\/)_/, /^404\.astro$/, /^legal\.astro$/, /^under-construction\.astro$/, /^ingredients\/catalog(\.astro$|\/)/, /^packaging-plastic-solutions\/\[slug\]\.astro$/];

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const pages = walk(ROOT)
  .map((f) => path.relative(ROOT, f).replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.astro') && !SKIP.some((re) => re.test(f)));

fs.rmSync(OUT, { recursive: true, force: true });
for (const rel of pages) {
  const out = path.join(OUT, rel);
  const from = path.relative(path.dirname(out), path.join(ROOT, rel)).replaceAll('\\', '/');
  const dynamic = rel.includes('[');
  // Hasil laut: hanya halaman kategori yang punya kembaran; halaman item = katalog.
  const paths = rel === 'fine-seafood/[slug].astro' ? 'source().filter((p) => p.props.category)' : 'source()';
  const body = dynamic
    ? `---
/* Dibuat tools/i18n/pages.mjs dari src/pages/${rel}. Jangan disunting. */
import Page, { getStaticPaths as source } from '${from}';

export function getStaticPaths() {
  return ${paths};
}
---

<Page {...Astro.props} />
`
    : `---
/* Dibuat tools/i18n/pages.mjs dari src/pages/${rel}. Jangan disunting. */
import Page from '${from}';
---

<Page />
`;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, body);
}
console.log(`i18n: ${pages.length} pembungkus halaman Indonesia di ${OUT.replaceAll('\\', '/')}`);
