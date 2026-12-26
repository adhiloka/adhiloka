/* Katalog bahan (Ingredients Catalog): templat HTML untuk `npm run pdf -- ingredients`.
 *
 * Disusun ulang 27 Des 2026: foto bahan utuh sampai tepi, nama tebal di atas
 * putih, warna aksen dari fotonya, kode dan nama produk tanpa hiasan. Aturan dan
 * rujukannya di vault, skill adhiloka-brand, applications/catalog.md bagian B.
 *
 * Gagasan
 *   Kalimat yang diingat : bahannya terlihat dulu, baru dibaca.
 *   Unsur utama          : satu foto bahan nyata per bahan, menyentuh dua tepi
 *                          atau lebih; sampul = mawar berembun.
 *   Pola                 : halaman dibagi 2 x 2 petak; foto dan teks bertukar petak.
 *
 * Takaran (A4 tegak, mm)
 *   1  Format      210 x 297, 28 halaman (kelipatan empat)
 *   2  Tepi        petak teks: atas 13, samping 12, bawah 17 (petak bawah 22)
 *   3  Kolom       dua petak 105; baris petak 148,5
 *   4  Kepala      tidak ada
 *   5  Kaki        nomor + nama bab 7,5 pt di sudut bawah luar, 10 dari tepi bawah
 *   6  Huruf       sampul Rubik 700 100 pt; nama Rubik 600 24 pt (sehalaman 34 pt),
 *                  -0,022em; latin Crimson miring 12 pt; nota Crimson 15 pt
 *                  (sehalaman 20 pt); isi dan produk Rubik 9,2 pt; huruf terbesar
 *                  : isi = 11 kali
 *   7  Warna       putih, tinta #1f2a27, satu aksen per bahan dari fotonya (≥ 4,5:1)
 *   8  Garis       tidak ada
 *   9  Bidang      tidak ada bidang berwarna
 *  10  Gambar      105 x 148,5, 210 x 148,5, atau 210 x 188, sampai tepi, ≥ 190 ppi
 *  11  Jarak       nama-latin 1,8; latin-nota 5; nota-isi 5; antarparagraf 2,6
 *  12  Slot        nama · latin, bagian tanaman · nota · pemakaian · fakta · produk
 *  13  Perlakuan   foto dipotong per bahan (FRAMES); latar putih dihangatkan
 *                  (TONE); warna yang menyala diredam (SAT)
 *  14  Kunci visual: makro mawar berembun, cahaya samping lunak, dari dekat;
 *                  huruf di bidang putih di bawahnya. Sampul belakang = kelopak
 *                  dari foto yang sama.
 *
 * Isi tetap dari src/data/materials.ts (master Excel). Tidak dicetak: jumlah
 * bahan, asal per bahan, keluarga dan nota berulang, pita spesifikasi, Working
 * With Us, indeks kedua (pemilik, 15 dan 27 Nov, 27 Des 2026). */

import { EDITION, esc, doc } from './shared.mjs';

/* Bab, urutan bahan, dan susunan tiap halaman. Halaman genap di kiri, ganjil di
 * kanan; petak kiri/kanan bawah di sisi luar selalu petak teks (nomor halaman).
 *   cross-l  foto kiri atas dan kanan bawah   (genap)
 *   cross-r  foto kanan atas dan kiri bawah   (ganjil)
 *   stack-l  dua foto bertumpuk di kiri       (ganjil)
 *   stack-r  dua foto bertumpuk di kanan      (genap)
 *   list     satu bahan, daftar produknya panjang
 *   few      satu bahan, produknya sedikit: foto setinggi 188 mm (tinggi foto
 *            sampul), teksnya satu blok; few-b = fotonya di bawah */
const PLAN = [
  ['Flowers', [
    ['cross-r', 'cananga', 'jasmine-grandiflorum'],
    ['stack-r', 'jasmine-sambac', 'lavender'],
    ['stack-l', 'rose', 'ylang-ylang'],
  ]],
  ['Leaves & Grasses', [
    ['cross-l', 'betel-leaf', 'cajeput'],
    ['cross-r', 'kaffir-lime-leaf', 'sweet-basil'],
    ['list', 'patchouli'],
    ['stack-l', 'tea', 'citronella-java'],
    ['cross-l', 'lemongrass', 'palmarosa'],
  ]],
  ['Spices & Seeds', [
    ['cross-r', 'black-pepper', 'cardamom'],
    ['list', 'clove'],
    ['cross-r', 'coriander', 'cubeb'],
    ['few', 'nutmeg-mace'],
    ['stack-l', 'fenugreek', 'white-pepper'],
  ]],
  ['Resins & Balsams', [
    ['list', 'benzoin-sumatra'],
    ['few-b', 'gurjun-balsam'],
  ]],
  ['Barks & Woods', [
    ['few', 'cinnamon-kerinci'],
    ['cross-r', 'massoia', 'sandalwood'],
  ]],
  ['Roots & Rhizomes', [
    ['stack-r', 'rhubarb', 'vetiver-java'],
    ['stack-l', 'ginger', 'homalomena'],
    ['cross-l', 'kencur', 'red-ginger'],
    ['cross-r', 'temulawak', 'turmeric'],
  ]],
  ['Beans & Pods', [
    ['stack-r', 'cocoa', 'coffee-arabica'],
    ['stack-l', 'coffee-robusta', 'tamarind'],
    ['list', 'vanilla-planifolia'],
    ['few-b', 'vanilla-tahitensis'],
  ]],
];
const FIRST = 3; // sampul, isi
const WIDE = new Set(['list', 'few', 'few-b']);
/* Foto terang di few-b: nomor halamannya tinta, bukan putih. */
const LIGHT = new Set(['vanilla-tahitensis']);

/* Foto wakil tiap bab di halaman isi (foto bahan bab itu sendiri). */
const BAND = ['lavender', 'betel-leaf', 'clove', 'benzoin-sumatra', 'cinnamon-kerinci', 'turmeric', 'cocoa'];

/* Bingkai tiap foto: [titik tengah x, titik tengah y, perbesaran]; pecahan foto. */
const FRAMES = {
  cananga: [0.45, 0.5, 1],
  'jasmine-grandiflorum': [0.5, 0.52, 1.3],
  'jasmine-sambac': [0.535, 0.5, 1.06],
  lavender: [0.445, 0.5, 1],
  rose: [0.335, 0.5, 1],
  'ylang-ylang': [0.4395, 0.6, 1.15],
  'betel-leaf': [0.42, 0.5, 1],
  cajeput: [0.42, 0.5, 1],
  'kaffir-lime-leaf': [0.3856, 0.496, 1.26],
  patchouli: [0.5, 0.5, 1],
  'sweet-basil': [0.5, 0.5, 1],
  tea: [0.37, 0.5, 1],
  'citronella-java': [0.72, 0.5, 1],
  lemongrass: [0.47, 0.5, 1],
  palmarosa: [0.45, 0.5, 1],
  'black-pepper': [0.5, 0.5, 1.1],
  cardamom: [0.58, 0.5, 1],
  clove: [0.5, 0.5, 1],
  coriander: [0.52, 0.5, 1],
  cubeb: [0.573, 0.49, 1.4],
  fenugreek: [0.533, 0.505, 1.95],
  'nutmeg-mace': [0.417, 0.5, 1],
  'white-pepper': [0.49, 0.48, 1.1],
  'benzoin-sumatra': [0.5, 0.64, 1],
  'gurjun-balsam': [0.554, 0.5, 1],
  'cinnamon-kerinci': [0.47, 0.5, 1],
  massoia: [0.52, 0.5, 1],
  sandalwood: [0.65, 0.5, 1],
  rhubarb: [0.62, 0.5, 1],
  'vetiver-java': [0.52, 0.5, 1],
  ginger: [0.42, 0.5, 1],
  homalomena: [0.52, 0.5, 1],
  kencur: [0.45, 0.5, 1.05],
  'red-ginger': [0.48, 0.5, 1],
  temulawak: [0.5, 0.5, 1],
  turmeric: [0.5, 0.5, 1],
  cocoa: [0.5, 0.5, 1],
  'coffee-arabica': [0.56, 0.54, 1.087],
  'coffee-robusta': [0.64, 0.5, 1],
  tamarind: [0.62, 0.5, 1],
  'vanilla-planifolia': [0.5, 0.5, 1],
  'vanilla-tahitensis': [0.5, 0.5, 1],
};
/* Foto berlatar putih dihangatkan supaya petaknya terbaca di halaman putih. */
const TONE = { 'kaffir-lime-leaf': [0.95, 0.932, 0.89], cardamom: [0.965, 0.945, 0.9], 'vanilla-tahitensis': [0.965, 0.935, 0.885] };

/* Foto yang warnanya menyala diredam supaya setara halaman lain. */
const SAT = { homalomena: 0.8, sandalwood: 0.8, turmeric: 0.84 };

/* Nama botani di dalam kalimat juga miring. */
const BOTANICAL = /\b(?:Jasminum sambac|Vanilla planifolia|Vanilla odorata|Styrax)\b/g;

/* Aksen tiap bahan, diambil dari fotonya dan digelapkan sampai ≥ 4,5:1 di putih. */
const ACCENT = {
  cananga: '#6f7000', 'jasmine-grandiflorum': '#2f6b34', 'jasmine-sambac': '#2b6a48', lavender: '#65509a', rose: '#ad3577', 'ylang-ylang': '#866800',
  'betel-leaf': '#3c6e3c', cajeput: '#2166ab', 'kaffir-lime-leaf': '#1e5a36', patchouli: '#37695a', 'sweet-basil': '#2a6d20', tea: '#56760f',
  'citronella-java': '#587126', lemongrass: '#2a6a4c', palmarosa: '#467516',
  'black-pepper': '#7a5232', cardamom: '#636f0e', clove: '#8f4a2e', coriander: '#776627', cubeb: '#5c4a40', fenugreek: '#836310', 'nutmeg-mace': '#b41f2b', 'white-pepper': '#8a5f35',
  'benzoin-sumatra': '#a65c14', 'gurjun-balsam': '#b63a1e', 'cinnamon-kerinci': '#96502c', massoia: '#8a4629', sandalwood: '#84662a',
  rhubarb: '#9a4228', 'vetiver-java': '#4b7033', ginger: '#8a612a', homalomena: '#2c782a', kencur: '#8d593a', 'red-ginger': '#954f30', temulawak: '#b14d0d', turmeric: '#916000',
  cocoa: '#7d4438', 'coffee-arabica': '#a52a2e', 'coffee-robusta': '#744522', tamarind: '#8b5d1c', 'vanilla-planifolia': '#775a26', 'vanilla-tahitensis': '#5b4736',
};

const CSS = `
/* design-allow: ${[...new Set(['#8c1239', ...Object.values(ACCENT)])].join('; ')}; Crimson */
.ic { color: #1f2a27; font-size: 9.2pt; line-height: 1.5; font-kerning: normal; font-feature-settings: 'kern', 'liga'; }
.ic img { width: 100%; height: 100%; object-fit: cover; }
.ph, .tx { position: absolute; width: 105mm; height: 148.5mm; overflow: hidden; }
.tl { left: 0; top: 0; } .tr { left: 105mm; top: 0; } .bl { left: 0; top: 148.5mm; } .br { left: 105mm; top: 148.5mm; }
.ph--w { width: 210mm; left: 0; }
.tx { display: flex; flex-direction: column; padding: 13mm 12mm 17mm; }
.bl.tx, .br.tx { padding-bottom: 22mm; } /* daftar kode tidak menempel ke nomor halaman */
.tx h2 { font-weight: 600; font-size: 24pt; line-height: 1.03; letter-spacing: -.022em; text-wrap: balance; }
.lat { margin-top: 1.8mm; font-family: 'Crimson', serif; font-size: 12pt; line-height: 1.2; }
.lat i { font-style: italic; }
.lat span { display: inline-block; } /* bagian tanaman turun utuh ke baris kedua */
.note { margin-top: 5mm; font-family: 'Crimson', serif; font-size: 15pt; line-height: 1.2; color: var(--a); text-wrap: balance; }
.b { margin-top: 5mm; text-wrap: pretty; hyphens: none; }
.b + .b { margin-top: 2.6mm; }
.b i { padding-right: .09em; font-family: 'Crimson', serif; font-style: italic; font-size: 1.12em; line-height: 1; }
.nw { white-space: nowrap; }
.pl { margin-top: auto; padding-top: 5mm; list-style: none; }
.pl li { display: grid; grid-template-columns: 14mm 1fr; padding: .54mm 0; line-height: 1.3; white-space: nowrap; }
.pl li:last-child { padding-bottom: 0; }
.pl b { font-weight: 500; color: var(--a); font-variant-numeric: tabular-nums lining-nums; }
.pl span { min-width: 0; }
.pl a { color: inherit; text-decoration: none; }

/* Satu bahan sehalaman: nama lebih besar, kode produk menggantung ke kiri kolom. */
.tx--big h2 { font-size: 34pt; line-height: 1; letter-spacing: -.028em; }
.tx--big .lat { margin-top: 2.6mm; }
.few .note { margin-top: 7mm; font-size: 20pt; line-height: 1.18; }
.few .ph--w { height: 188mm; }
.few .tx { height: 109mm; }
.few .bl, .few .br { top: 188mm; }
.few--b .ph--w { top: 109mm; }
.tx--side { overflow: visible; }
.few .tx--side { left: 91mm; width: 119mm; }
.few .tx--side .b:first-child { margin-top: .8mm; }
.few .tx--side .pl { margin-top: 0; padding-top: 6mm; }
.list .tx--side .pl { margin: 0 0 0 -14mm; padding-top: .6mm; }

.no { position: absolute; bottom: 10mm; font-size: 7.5pt; line-height: 1; white-space: pre; }
.no b { font-weight: 600; font-variant-numeric: tabular-nums lining-nums; }
.no--l { left: 12mm; } .no--r { right: 12mm; }
.no--w { color: #fff; }

/* Isi. */
.ct__h { position: absolute; left: 12mm; top: 12.6mm; width: 92mm; font-weight: 600; font-size: 34pt; line-height: 1; letter-spacing: -.028em; }
.ct__p { position: absolute; left: 117mm; top: 13.6mm; width: 81mm; font-family: 'Crimson', serif; font-size: 15pt; line-height: 1.2; text-wrap: pretty; }
.ct__ph { position: absolute; height: 47mm; overflow: hidden; }
.ct__g { position: absolute; }
.ct__g h3 { margin-bottom: 1.6mm; font-weight: 600; font-size: 9.2pt; line-height: 1.3; white-space: nowrap; }
.ct__g ul { list-style: none; }
.ct__g li { line-height: 1.3; }
.ct__g a { display: grid; grid-template-columns: 5.8mm 1fr; padding: .54mm 0; color: inherit; text-decoration: none; white-space: nowrap; }
.ct__g a b { font-weight: 400; color: #8c1239; font-variant-numeric: tabular-nums lining-nums; }

/* Sampul dan sampul belakang: sepasang, foto mawar yang sama. */
.cv__ph { position: absolute; left: 0; top: 0; width: 210mm; height: 188mm; overflow: hidden; }
.cv__t { position: absolute; left: 9.6mm; top: 190mm; font-weight: 700; font-size: 100pt; line-height: 1; letter-spacing: -.045em; color: #8c1239; white-space: nowrap; }
.ic .cv__l { position: absolute; left: 12mm; bottom: 12mm; width: 50mm; height: auto; object-fit: contain; }
.cv__y { position: absolute; right: 12mm; bottom: 12.4mm; font-weight: 600; font-size: 24pt; line-height: .8; letter-spacing: -.02em; font-variant-numeric: lining-nums; }
.bk__m { position: absolute; left: 12mm; top: 200mm; }
.bk__m a { display: block; margin-top: .6mm; font-weight: 600; font-size: 24pt; line-height: 1.1; letter-spacing: -.022em; color: #8c1239; text-decoration: none; }
.bk__c { position: absolute; right: 12mm; bottom: 12mm; font-size: 7.5pt; line-height: 1; }
`;

const SHOT = (kind) => (kind === 'list' ? 'wide' : WIDE.has(kind) ? 'tall' : 'cell');
/** Foto yang perlu disiapkan build.mjs: petak (`cell`), selebar halaman (`wide`, `tall`), dan pita isi (`band`). */
export const ingredientShots = () => [
  ...PLAN.flatMap(([, pages]) => pages.flatMap(([kind, ...slugs]) => slugs.map((slug) => ({ slug, as: SHOT(kind), frame: FRAMES[slug], tone: TONE[slug], sat: SAT[slug] })))),
  ...BAND.map((slug, i) => ({ slug, as: i === BAND.length - 1 ? 'band2' : 'band', frame: BAND_FRAMES[slug] ?? FRAMES[slug], sat: SAT[slug] })),
];
const BAND_FRAMES = {
  lavender: [0.46, 0.34, 1.5], 'betel-leaf': [0.45, 0.48, 1.6], clove: [0.6, 0.416, 1.2], 'benzoin-sumatra': [0.5, 0.78, 1.5],
  'cinnamon-kerinci': [0.42, 0.62, 1.7], turmeric: [0.5, 0.5, 1.7], cocoa: [0.45, 0.5, 1.4],
};

/**
 * @param {{ materials: any[], products: any[], intro: string[], href: (p:any)=>string,
 *   shot: (slug:string, as:string)=>string, cover: string, back: string, assets: {lockup:string} }} o
 */
export function ingredientsCatalogHtml({ materials, products, intro, href, shot, cover, back, assets }) {
  const M = new Map(materials.map((m) => [m.slug, m]));
  const planned = PLAN.flatMap(([, pages]) => pages.flatMap(([, ...s]) => s));
  const lost = [...M.keys()].filter((s) => !planned.includes(s)).concat(planned.filter((s, i) => !M.has(s) || planned.indexOf(s) !== i));
  if (lost.length) throw new Error(`Susunan katalog (PLAN) tidak cocok dengan data bahan: ${lost.join(', ')}`);

  const no = (n, label, white) =>
    `<p class="no no--${n % 2 ? 'r' : 'l'}${white ? ' no--w' : ''}">${n % 2 ? `${esc(label)}   <b>${n}</b>` : `<b>${n}</b>   ${esc(label)}`}</p>`;
  const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  /* "forma", "var.", "spp.", dan tanda silang bukan bagian nama yang dimiringkan. */
  const latin = (m) => `<p class="lat"><i>${esc(m.latin).replace(/ (forma|var\.|spp\.|×)(?= |$)/g, '</i> $1<i>')}</i>, <span>${esc(lower(m.part))}</span></p>`;
  const list = (m) =>
    `<ul class="pl">${products
      .filter((p) => p.ingredient === m.slug)
      .map((p) => `<li><b>${esc(p.code)}</b><span data-fit="${esc(p.name)}"><a href="${href(p)}">${esc(p.name)}</a></span></li>`)
      .join('')}</ul>`;
  const head = (m) => `<h2 id="${m.slug}">${esc(m.name)}</h2>${latin(m)}`;
  /* Kata bertanda hubung tidak dipenggal di ujung baris. */
  const whole = (t) => t.replace(/[\w’]+-[\w’-]+/g, '<span class="nw">$&</span>');
  /* Kata sandang tidak ditinggal di ujung baris. */
  const note = (m) => `<p class="note">${whole(esc(m.note)).replace(/ (an?) /g, ' $1&nbsp;')}</p>`;
  const body = (m) => [m.usage, m.know].map((t) => `<p class="b">${whole(esc(t)).replace(BOTANICAL, '<i>$&</i>')}</p>`).join('');

  const ph = (m, at) => `<div class="ph ${at}"><img src="${shot(m.slug, 'cell')}" alt="${esc(m.shot)}"></div>`;
  const tx = (m, at) =>
    `<article class="tx ${at}" style="--a:${ACCENT[m.slug]}" data-fit="teks ${m.slug}">${head(m)}${note(m)}${body(m)}${list(m)}</article>`;

  const PAIR = {
    'cross-l': (a, b) => ph(a, 'tl') + tx(a, 'tr') + tx(b, 'bl') + ph(b, 'br'),
    'cross-r': (a, b) => tx(a, 'tl') + ph(a, 'tr') + ph(b, 'bl') + tx(b, 'br'),
    'stack-l': (a, b) => ph(a, 'tl') + tx(a, 'tr') + ph(b, 'bl') + tx(b, 'br'),
    'stack-r': (a, b) => tx(a, 'tl') + ph(a, 'tr') + tx(b, 'bl') + ph(b, 'br'),
  };
  const single = (kind, m) => {
    const [p, l, r] = kind === 'few-b' ? ['bl', 'tl', 'tr'] : ['tl', 'bl', 'br'];
    const at = `style="--a:${ACCENT[m.slug]}" data-fit="teks ${m.slug}"`;
    return `<div class="ph ph--w ${p}"><img src="${shot(m.slug, SHOT(kind))}" alt="${esc(m.shot)}"></div>
  <article class="tx tx--big ${l}" ${at}>${head(m)}${note(m)}${kind === 'list' ? body(m) : ''}</article>
  <div class="tx tx--side ${r}" ${at}>${kind === 'list' ? '' : body(m)}${list(m)}</div>`;
  };

  let n = FIRST;
  const pageOf = new Map();
  const sheets = PLAN.flatMap(([label, pages]) =>
    pages.map(([kind, ...slugs]) => {
      const ms = slugs.map((s) => M.get(s));
      const side = n % 2 ? ['cross-l', 'stack-r'] : ['cross-r', 'stack-l'];
      if (side.includes(kind)) throw new Error(`Halaman ${n}: susunan ${kind} menaruh foto di sudut nomor halaman`);
      ms.forEach((m) => pageOf.set(m.slug, n));
      const inner = WIDE.has(kind) ? single(kind, ms[0]) : PAIR[kind](...ms);
      return `
<section class="page ic ${WIDE.has(kind) ? kind.replace('few-b', 'few few--b') : ''}">
  ${inner}
  ${no(n++, label, kind === 'few-b' && !LIGHT.has(slugs[0]))}
</section>`;
    }),
  );

  /* Isi: tujuh bab, pita foto selebar halaman, daftar di bawah fotonya. */
  const COL = 52.5;
  const slot = (i) => (i < 4 ? { x: i * COL, y: 59, w: COL } : { x: (i - 4) * COL, y: 172, w: i === 6 ? COL * 2 : COL });
  const contents = `
<section class="page ic">
  <h2 class="ct__h">Natural<br>ingredients<br>from Indonesia</h2>
  <p class="ct__p">${intro.map(esc).join(' ')}</p>
  ${PLAN.map(([label, pages], i) => {
    const s = slot(i);
    const items = pages.flatMap(([, ...slugs]) => slugs.map((x) => M.get(x)));
    return `<div class="ct__ph" style="left:${s.x}mm;top:${s.y}mm;width:${s.w}mm"><img src="${shot(BAND[i], i === 6 ? 'band2' : 'band')}" alt=""></div>
  <div class="ct__g" style="left:${s.x + 12}mm;top:${s.y + 51.5}mm;width:${COL - 12}mm"><h3>${esc(label)}</h3><ul>${items
      .map((m) => `<li><a href="#${m.slug}" data-fit="isi ${esc(m.name)}"><b>${pageOf.get(m.slug)}</b><span>${esc(m.name)}</span></a></li>`)
      .join('')}</ul></div>`;
  }).join('')}
  ${no(2, 'Contents')}
</section>`;

  const front = `
<section class="page ic">
  <div class="cv__ph"><img src="${cover}" alt="pink rose petals with dew, close"></div>
  <h1 class="cv__t">Ingredients<br>Catalog</h1>
  <img class="cv__l" src="${assets.lockup}" alt="Adhiloka">
  <p class="cv__y">${EDITION}</p>
</section>`;
  const rear = `
<section class="page ic">
  <div class="cv__ph"><img src="${back}" alt=""></div>
  <p class="bk__m">Enquiries<a href="mailto:info@adhiloka.com">info@adhiloka.com</a></p>
  <img class="cv__l" src="${assets.lockup}" alt="Adhiloka">
  <p class="bk__c">© ${EDITION} Adhiloka Group.</p>
</section>`;

  return doc(`Adhiloka · Ingredients Catalog ${EDITION}`, CSS, front + contents + sheets.join('') + rear);
}
