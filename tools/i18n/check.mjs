// Memeriksa kamus Indonesia (src/i18n/id.ts) terhadap hasil build.
//   node tools/i18n/check.mjs      (sesudah `npm run build`)
// Melaporkan:
//  1. kunci basi: naskah Inggrisnya sudah berubah, jadi terjemahannya tidak
//     terpakai lagi dan halaman Indonesia diam-diam kembali Inggris;
//  2. judul tab halaman Indonesia yang masih sama dengan judul Inggrisnya
//     (judul kembar) atau lebih dari 60 huruf;
//  3. paragraf (≥ 12 kata) di halaman Indonesia yang belum diterjemahkan,
//     di luar kartu katalog dan posting Instagram yang memang tetap Inggris.
// Kode keluar 1 bila ada temuan 1 atau 2.
import fs from 'node:fs';
import path from 'node:path';

const src = fs.readFileSync('src/i18n/id.ts', 'utf8').replace(/: Record<string, string>/g, '');
const { ID_HEAD, ID_TEXT } = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(src));
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])) : []);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(?:39|x27);|&apos;/g, "'");

// Semua naskah Inggris: string di src/data dan src/pages, plus teks halaman Inggris hasil build.
const english = new Set();
for (const f of walk('src').filter((f) => /\.(ts|astro|json)$/.test(f) && !f.replaceAll('\\', '/').includes('/i18n/'))) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)) english.add((m[1] ?? m[2] ?? m[3]).replace(/\\(['"`])/g, '$1'));
}
const pages = walk('dist').filter((f) => f.endsWith('index.html'));
const read = (f) => {
  const html = fs.readFileSync(f, 'utf8');
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [, ''])[1]);
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [, ''])[1]);
  const body = html.replace(/<(script|style|svg|head)\b[\s\S]*?<\/\1>/gi, '');
  return { url: '/' + path.relative('dist', path.dirname(f)).replaceAll('\\', '/') + '/', title, desc, nodes: [...body.matchAll(/>([^<>]+)</g)].map((m) => decode(m[1].trim())).filter(Boolean), html };
};
const all = pages.map(read);
for (const p of all.filter((p) => !p.url.startsWith('/id/'))) {
  english.add(p.title.replace(/ \| Adhiloka$/, ''));
  english.add(p.title);
  english.add(p.desc);
  p.nodes.forEach((n) => english.add(n));
}

let bad = 0;
const stale = [...Object.keys(ID_HEAD), ...Object.keys(ID_TEXT)].filter((k) => !english.has(k));
for (const k of stale) console.log('BASI   |', k.slice(0, 110));
bad += stale.length;

const byUrl = new Map(all.map((p) => [p.url.replace(/^\.\//, '/'), p]));
const idPages = all.filter((p) => p.url.startsWith('/id/'));
for (const p of idPages) {
  const en = byUrl.get(p.url.replace(/^\/id/, ''));
  if (en && en.title === p.title) { console.log('JUDUL  | sama dengan Inggris:', p.url, '·', p.title); bad++; }
  if (p.title.length > 60) { console.log('JUDUL  | lebih dari 60 huruf:', p.url, '·', p.title); bad++; }
}

const SKIP = /^\/id\/media\/social-media\/$/; // posting Instagram: caption aslinya Inggris
const known = new Set(Object.values(ID_TEXT));
const left = new Map();
for (const p of idPages) {
  if (SKIP.test(p.url)) continue;
  // kartu katalog (.lc__desc) dan slider item tetap Inggris
  const html = p.html.replace(/<p class="lc__desc"[^>]*>[^<]*<\/p>/g, '');
  for (const m of html.replace(/<(script|style|svg|head)\b[\s\S]*?<\/\1>/gi, '').matchAll(/>([^<>]+)</g)) {
    const t = decode(m[1].trim());
    if (t.split(/\s+/).length >= 12 && !known.has(t) && english.has(t) && !left.has(t)) left.set(t, p.url);
  }
}
for (const [t, u] of left) console.log('BELUM  |', u, '·', t.slice(0, 100));
console.log(`i18n: ${Object.keys(ID_HEAD).length + Object.keys(ID_TEXT).length} kunci · ${stale.length} basi · ${idPages.length} halaman Indonesia · ${left.size} paragraf belum diterjemahkan`);
process.exit(bad ? 1 : 0);
