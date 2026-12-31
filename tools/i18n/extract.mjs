// Mengumpulkan naskah halaman /id/ hasil build (dist/id) yang belum punya
// terjemahan: teks utuh tiap elemen, judul tab, dan meta description.
//   node tools/i18n/extract.mjs            ringkasan
//   node tools/i18n/extract.mjs --json F   tulis daftar ke berkas F
import fs from 'node:fs';
import path from 'node:path';

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []));
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(?:39|x27);|&apos;/g, "'");
const text = new Map(); // naskah → halaman pertama
const head = new Map();
for (const f of walk('dist/id')) {
  const url = '/' + path.relative('dist', path.dirname(f)).replaceAll('\\', '/') + '/';
  const html = fs.readFileSync(f, 'utf8');
  const lang = (html.match(/<html lang="([^"]*)"/) || [])[1];
  if (lang !== 'id') continue;
  const t = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const d = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (t) head.set(decode(t).replace(/ \| Adhiloka$/, ''), url);
  if (d) head.set(decode(d), url);
  const body = html.replace(/<(script|style|svg|head)\b[\s\S]*?<\/\1>/gi, '');
  for (const m of body.matchAll(/>([^<>]+)</g)) {
    const s = decode(m[1].trim());
    if (s.length > 1 && /[A-Za-z]{2}/.test(s) && !text.has(s)) text.set(s, url);
  }
}
const words = (s) => s.split(/\s+/).length;
const long = [...text].filter(([s]) => words(s) >= 6);
const short = [...text].filter(([s]) => words(s) < 6);
console.log(`head ${head.size} · naskah ≥6 kata ${long.length} (${long.reduce((n, [s]) => n + words(s), 0)} kata) · pendek ${short.length}`);
const i = process.argv.indexOf('--json');
if (i > 0) fs.writeFileSync(process.argv[i + 1], JSON.stringify({ head: [...head], long, short }, null, 1));
