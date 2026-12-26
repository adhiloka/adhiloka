/* Membangun TDS unduhan per kode produk: `npm run pdf:tds`.
 *
 *   public/downloads/tds/<slug>-<kode>-tds.pdf    satu TDS per produk (2 halaman A4)
 *   src/data/tds.json                             manifes: kode -> tautan, ukuran
 *
 * Susunan dan gayanya = TDS final Adhiloka (vault, skill adhiloka-brand:
 * applications/tds.md, templates/tds.html, templates/document.css). Jangan
 * mengubah susunan di sini; ubah aturannya di sana dulu.
 * Isinya dari src/data/catalog-data.json (master database produk), angka yang
 * sama dengan halaman produk. Yang dibuat hanya bahan parfum dan kosmetik
 * (apps memuat Fragrance atau Cosmetic); produk khusus pangan dan rempah atau
 * biji kering belum punya bentuk lembarnya.
 * Jalankan ulang setiap kali data produk berubah, lalu commit hasilnya
 * (Netlify tidak punya Chrome). Berkas ini berdiri sendiri, terpisah dari
 * build.mjs (katalog). */

import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../..');
const VAULT = resolve(ROOT, '../../..');
const OUT = join(HERE, '.out', 'tds');
const PUB = join(ROOT, 'public/downloads/tds');
const BRAND = join(VAULT, '.claude/skills/adhiloka-brand/templates');
const LOCKUP = join(VAULT, 'brand/web/lockup/adhiloka-lockup.svg');
for (const p of [join(BRAND, 'document.css'), LOCKUP]) if (!existsSync(p)) throw new Error(`Tidak ada: ${p}`);

const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!CHROME) throw new Error('Chrome tidak ditemukan; set CHROME_PATH.');

const data = JSON.parse(readFileSync(join(ROOT, 'src/data/catalog-data.json'), 'utf8'));
const ingredientOf = Object.fromEntries(data.ingredients.map((i) => [i.slug, i]));

const only = process.argv.slice(2).filter((a) => /^\d{6}$/.test(a));
const RAW = new Set(['Dried spice', 'Cured beans', 'Cured beans, cut', 'Ground beans']);
export const inScope = (p) => !RAW.has(p.type) && /Fragrance|Cosmetic/.test(p.apps);
const products = data.products.filter(inScope);

const now = new Date();
const ISSUED = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
const YEAR = now.getFullYear();

/* ── Format (applications/tds.md, "Bahasa") ──────────────────────────── */
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fix = (t, n) => t.replace(/\d+(?:\.\d+)?/g, (x) => Number(x).toFixed(n));
/** "0.904 – 0.925" -> "0.9040–0.9250"; "≤ 1.0" -> "Max 1.00"; "max 20" -> "Max 20.00". */
const range = (t, n) =>
  fix(
    t
      .trim()
      .replace(/\s*–\s*/g, '–')
      .replace(/^(?:≤|max)\s*/i, 'Max ')
      .replace(/^(?:≥|min)\s*/i, 'Min '),
    n,
  );
const acid = (t) => {
  const v = range(t.replace(/\s*mg KOH\/g$/, ''), 2);
  return `${v} mg KOH/g`;
};

/** Kolom `other` di master database: hanya butir analitik yang dikenal yang dicetak. */
const OTHER = [
  [/^Ester value (.+?)(?: \(.*\))?$/i, 'Ester Value', (v) => range(v, 2)],
  [/^Congealing point (.+)$/i, 'Congealing Point', (v) => v],
  [/^Iron (.+?) mg\/kg$/i, 'Iron', (v) => `${range(v, 2)} mg/kg`],
  [/^Residual ethanol (.+?)%$/i, 'Residual Ethanol', (v) => `${range(v, 2)}%`],
  [/^Residual solvent (.+?) mg\/kg$/i, 'Residual Solvent', (v) => `${range(v, 2)} mg/kg`],
  [/^pH (.+)$/i, 'pH', (v) => range(v, 2)],
  [/^Melts at about (.+)$/i, 'Melting Point', (v) => `About ${v}`],
  [/^Melting range (.+)$/i, 'Melting Range', (v) => v.replace(/\s*–\s*/g, '–')],
  [/^Ethanol (\d+% v\/v)$/i, 'Ethanol Content', (v) => v],
];
const otherRows = (t) =>
  t
    .split(';')
    .map((s) => s.trim())
    .flatMap((s) => {
      for (const [re, label, f] of OTHER) {
        const m = s.match(re);
        if (m) return [[label, f(m[1])]];
      }
      return [];
    });

/* ── Komposisi ───────────────────────────────────────────────────────── */
const CARRIER = {
  'benzyl benzoate': ['Benzyl benzoate', 'Benzyl Benzoate', '120-51-4', '204-402-9'],
  'diethyl phthalate': ['Diethyl phthalate', 'Diethyl Phthalate', '84-66-2', '201-550-6'],
  'dipropylene glycol': ['Dipropylene glycol', 'Dipropylene Glycol', '25265-71-8', '246-770-3'],
  'propylene glycol': ['Propylene glycol', 'Propylene Glycol', '57-55-6', '200-338-0'],
  ethanol: ['Ethanol', 'Alcohol', '64-17-5', '200-578-6'],
  water: ['Water', 'Aqua', '7732-18-5', '231-791-2'],
  glycerin: ['Glycerin', 'Glycerin', '56-81-5', '200-289-5'],
};
/** Nama komponen utama: nama produk tanpa keterangan pelarutnya. */
const mainName = (p) =>
  p.name
    .replace(/,.*$/, '')
    .replace(/\s+\d+% in .+$/i, '')
    .replace(/\s+in (PG|DPG|DEP|Ethanol|Glycerin|Propylene Glycol)$/i, '');
/** INCI komponen utama tanpa INCI pembawanya (pembawa punya barisnya sendiri). */
const mainInci = (p) => {
  const carriers = new Set(Object.values(CARRIER).map((c) => c[1].toLowerCase()));
  const kept = p.inci.split(',').map((x) => x.trim()).filter((x) => !carriers.has(x.toLowerCase()));
  return (kept.length ? kept : [p.inci]).join(', ');
};

function composition(p) {
  const diluted = !(/^none/i.test(p.solvent.trim()) || /removed$/i.test(p.solvent.trim()));
  const main = (pct) => [mainName(p), diluted ? mainInci(p) : p.inci, p.cas, p.ec, pct];
  const s = p.solvent.trim();
  if (/^none/i.test(s) || /removed$/i.test(s)) return [main('100')];
  const withPct = s.match(/^(.+?) \((\d+)%\)$/);
  if (withPct) {
    const c = CARRIER[withPct[1].toLowerCase()];
    if (!c) throw new Error(`${p.code}: pelarut tidak dikenal "${s}"`);
    return [main(String(100 - Number(withPct[2]))), [...c, withPct[2]]];
  }
  // Pembawa tanpa kadar di master database: komponennya didaftar, kadarnya tidak dikarang.
  const parts = s.split(' / ').map((x) => x.trim().toLowerCase().replace(/ (?:≥ )?\d+% v\/v$/, ''));
  return [
    main('–'),
    ...parts.map((x) => {
      const c = CARRIER[x];
      if (!c) throw new Error(`${p.code}: pelarut tidak dikenal "${s}"`);
      return [...c, '–'];
    }),
  ];
}

/* ── Baris ───────────────────────────────────────────────────────────── */
const row = (label, value, cls = '') => `    <div class="row${cls ? ` ${cls}` : ''}"><span>${label}</span><span>${value}</span></div>`;
/** Nomor CAS dan EC tidak putus di tengah angka; garis miring ikut nomor di depannya. */
const numbers = (t) =>
  esc(t || '–')
    .split(' / ')
    .map((x, i, all) => `<bdi style="white-space:nowrap">${x}${i < all.length - 1 ? ' /' : ''}</bdi>`)
    .join(' ');
/** Kelompok baris: yang pertama diberi `gap` (kecuali kelompok pertama), yang terakhir `end`. */
const groups = (list, closeLast = false) =>
  list
    .map((g) => g.filter(([, v]) => v))
    .filter((g) => g.length)
    .map((g, gi, all) =>
      g
        .map(([l, v], i) => {
          const cls = [gi > 0 && i === 0 ? 'gap' : '', i === g.length - 1 && (gi < all.length - 1 || closeLast) ? 'end' : ''].filter(Boolean).join(' ');
          return row(l, v, cls);
        })
        .join('\n'),
    )
    .join('\n');

const RI_LABEL =
  'Refractive Index (<i>n</i><span style="display:inline-block;vertical-align:-3px;margin:0 1px 0 0.5px;font-size:8px;line-height:8px"><span style="display:block">20</span><span style="display:block">D</span></span>)';

function typeOf(p) {
  const g = p.grade.trim();
  if (!g || g === 'Standard' || /resinoid|^extract in /i.test(g)) return p.type;
  // Kata yang sudah ada di jenis produk tidak diulang ("Rectified essential oil, rectified, …").
  const typeWords = new Set(p.type.toLowerCase().split(/\s+/));
  const tokens = g
    .split(',')
    .map((t) =>
      t
        .trim()
        .split(/\s+/)
        .filter((w) => !typeWords.has(w.toLowerCase()))
        .join(' '),
    )
    .filter((t) => t && t.toLowerCase() !== 'solvent')
    .map((t) => (/^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t).replace(/\s*–\s*/g, '–'));
  return tokens.length ? `${p.type}, ${tokens.join(', ')}` : p.type;
}

const head = (p, tag) => `  <header>
    <div class="head">
      <div class="label">Technical Data Sheet</div>
      <img src="${pathToFileURL(LOCKUP).href}" alt="Adhiloka">
    </div>
    <div class="title-block">
      <${tag} class="title">${esc(p.name)}</${tag}>
      <div class="code">${p.code}</div>
    </div>
  </header>`;
const foot = (n) => `  <footer class="foot">
    <span>© ${YEAR} Adhiloka Group Indonesia</span>
    <span>Page ${n} of 2</span>
    <span>Date of Issue: ${ISSUED}</span>
  </footer>`;
const sec = (n, title, body) => `  <section class="sec">
    <div class="sec-h"><span class="n">${n}</span><h2>${title}</h2></div>
${body}
  </section>`;

function pages(p) {
  const m = ingredientOf[p.ingredient];
  if (!m) throw new Error(`${p.code}: bahan ${p.ingredient} tidak ada`);
  const flash = Number((p.flash.match(/(\d+(?:\.\d+)?) °C/) ?? [])[1]);
  const moisture = /moisture/i.test(p.storage);
  const temp = /^Below 25/.test(p.storage) ? 'Below 25 °C' : '15–25 °C';
  const precautions = `Protect from air, light, ${moisture ? 'heat, and moisture' : 'and heat'}.${flash <= 60 ? ' Keep away from sources of ignition.' : ''}`;

  const s01 = groups(
    [
      [
        ['Type of Product', esc(typeOf(p))],
        ['Botanical Name', `<i>${esc(m.latin)}</i>`],
        ['Botanical Family', esc(m.plantFamily)],
        ['Plant Part Used', esc(p.part)],
        ['Country of Origin', 'Indonesia'],
      ],
      [
        ['Process', esc(p.process)],
        ['Preservative', 'None'],
        ['Country of Manufacture', 'Indonesia'],
      ],
    ],
    true,
  );
  const comp = composition(p);
  const s02 = [
    '    <div class="row th cols-5"><span>Component</span><span>INCI Name</span><span>CAS No.</span><span>EC No.</span><span class="r">% w/w</span></div>',
    ...comp.map(
      (c, i) =>
        `    <div class="row cols-5${i === comp.length - 1 ? ' end' : ''}"><span>${esc(c[0])}</span><span>${esc(c[1])}</span><span>${numbers(c[2])}</span><span>${numbers(c[3])}</span><span class="r">${c[4]}</span></div>`,
    ),
  ].join('\n');
  const s03 = groups([
    [
      ['Appearance', esc(p.appearance)],
      ['Color', esc(p.colour)],
      ['Odor Family', esc(m.notes.split(' · ').map((n, i) => (i ? n.toLowerCase() : n)).join(', '))],
      ['Odor', esc(p.odour)],
      ['Perfumery Role', /Fragrance/.test(p.apps) ? `${p.notePos} note` : ''],
    ],
    [
      ['Specific Gravity (20 °C)', p.sg && range(p.sg, 4)],
      [RI_LABEL, p.ri && range(p.ri, 4)],
      ['Optical Rotation (20 °C)', esc(p.rot)],
      ['Acid Value', p.acid && acid(p.acid)],
      ...otherRows(p.other).map(([l, v]) => [l, esc(v)]),
    ],
    [
      ['Solubility', esc(p.solubility)],
      ['Flash Point (Closed Cup)', esc(p.flash)],
    ],
  ]);
  const s04 = groups([
    [
      ['Halal Certification', 'Not certified'],
      ['Kosher Certification', 'Not certified'],
      ['Other Certifications', 'None'],
    ],
    [
      ['Natural Origin Index (ISO 16128-2)', 'Not determined'],
      ['Biobased Content (ASTM D6866)', 'Not determined'],
      ['Vegan Certification', 'Not certified'],
      ['IFRA Conformity Certificate', 'Available upon request'],
      ['Allergen Declaration (EC 1223/2009)', 'Available upon request'],
    ],
  ]);
  const s05 = groups([
    [
      ['Fragrance', /Fragrance/.test(p.apps) ? 'Suitable' : 'Not suitable'],
      ['Cosmetics and Personal Care', 'Suitable'],
      ['Ingestible Products', 'Not suitable'],
    ],
  ]);
  const s06 = groups([
    [
      ['Shelf Life', `${esc(p.shelf)} from the date of manufacture when stored unopened`],
      ['Recommended Storage Temperature', temp],
      ['Container', 'Keep in the original container, tightly closed.'],
      ['Storage Precautions', precautions],
    ],
  ]);

  return `<div class="page">
${head(p, 'h1')}

${sec('01', 'Identification', s01)}

${sec('02', 'Composition', s02)}

${sec('03', 'Organoleptic &amp; Analytical Data', s03)}

  <div class="spacer"></div>
${foot(1)}
</div>

<div class="page tight">
${head(p, 'div')}

${sec('04', 'Certification &amp; Compliance', s04)}

${sec('05', 'Applications', s05)}

${sec('06', 'Stability &amp; Storage', s06)}

  <section class="sec">
    <div class="sec-h"><span class="n">07</span><h2>Safety</h2></div>
    <p class="para">Avoid ingestion and direct contact with the eyes and skin. Use appropriate personal protective equipment when handling the product, and follow good personal hygiene practices.</p>
    <p class="para">Refer to the applicable Safety Data Sheet (SDS) for detailed information on hazards, handling, storage, and emergency measures.</p>
  </section>

  <div class="spacer"></div>
  <div class="disclaimer">
    <p>The information and recommendations in this document are based on data believed to be reliable and are provided in good faith. However, no guarantee is given as to their accuracy or completeness, since the conditions and methods of storage, handling, and use of the product by the customer are beyond the reasonable control of Adhiloka.</p>
    <p>Adhiloka makes no warranty, express or implied, as to the accuracy, suitability, or applicability of this information, including any implied warranty of fitness for a particular purpose. Users should independently determine the suitability of the product for their intended applications and obtain any necessary regulatory approvals prior to use.</p>
    <p>Suggested applications and references to patents in this document shall not be construed as a recommendation to use the product in any way that infringes any patent, nor as a license to use any patent owned by Adhiloka or any third party. Users are responsible for ensuring that their use of the product does not infringe the rights of others.</p>
    <p>The analytical data in this document are typical values and do not constitute a product specification. Batch-specific data can be confirmed upon request. This document is subject to change without prior notice. Please contact Adhiloka for further information. This document has been generated automatically and does not require a signature.</p>
  </div>
${foot(2)}
</div>`;
}

const doc = (title, body, extra = '') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${pathToFileURL(join(BRAND, 'document.css')).href}">
</head>
<body>

${body}
${extra}
</body>
</html>
`;

/* ── Bangun ──────────────────────────────────────────────────────────── */
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
mkdirSync(PUB, { recursive: true });

const chrome = (profile, args) =>
  run(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', `--user-data-dir=${join(OUT, profile)}`, '--virtual-time-budget=8000', ...args], {
    maxBuffer: 64 * 1024 * 1024,
  });

const fileOf = (p) => `${p.slug}-${p.code}-tds.pdf`;
const list = only.length ? products.filter((p) => only.includes(p.code)) : products;
if (!list.length) throw new Error('Tidak ada produk yang cocok.');

// 1. Semua halaman dalam satu berkas: periksa halaman yang isinya meluap.
const PROBE = `<pre id="probe"></pre><script>window.addEventListener('load',function(){document.fonts.ready.then(function(){
var o=[];document.querySelectorAll('.page').forEach(function(p,i){
var d=Math.max(p.scrollHeight-p.clientHeight,p.scrollWidth-p.clientWidth);if(d>1)o.push(i+':'+d);});
document.getElementById('probe').textContent='PROBE['+o.join(',')+']';});});</script>`;
const allPath = join(OUT, 'all.html');
writeFileSync(allPath, doc('TDS', list.map(pages).join('\n\n'), PROBE));
const { stdout } = await chrome('probe', ['--dump-dom', pathToFileURL(allPath).href]);
const probe = stdout.match(/PROBE\[([^\]]*)\]/);
if (!probe) throw new Error('Pemeriksaan luapan tidak jalan.');
const over = probe[1] ? probe[1].split(',').map((x) => x.split(':').map(Number)) : [];
if (over.length) {
  for (const [i, d] of over) console.error(`MELUAP ${d}px: ${list[Math.floor(i / 2)].code} ${list[Math.floor(i / 2)].name}, halaman ${(i % 2) + 1}`);
  process.exit(3);
}

// 2. Satu PDF per produk, empat sekaligus.
if (!only.length) for (const f of readdirSync(PUB)) if (f.endsWith('-tds.pdf')) rmSync(join(PUB, f));
const queue = [...list];
const sheets = {};
await Promise.all(
  [0, 1, 2, 3].map(async (w) => {
    for (let p = queue.shift(); p; p = queue.shift()) {
      const html = join(OUT, `${p.code}.html`);
      const pdf = join(PUB, fileOf(p));
      writeFileSync(html, doc(`TDS ${p.name} ${p.code} - Adhiloka`, pages(p)));
      await chrome(`w${w}`, ['--no-pdf-header-footer', `--print-to-pdf=${pdf}`, pathToFileURL(html).href]);
      if (!existsSync(pdf)) throw new Error(`${p.code}: PDF tidak jadi`);
      sheets[p.code] = { href: `/downloads/tds/${fileOf(p)}`, filename: `TDS ${p.name.replace(/[\\/:*?"<>|]/g, '')} ${p.code} - Adhiloka.pdf`, bytes: statSync(pdf).size };
    }
  }),
);

// 3. Manifes (urut kode supaya diff-nya tenang). Bangun sebagian tidak menulis manifes.
if (!only.length) {
  const sorted = Object.fromEntries(Object.keys(sheets).sort().map((k) => [k, sheets[k]]));
  writeFileSync(join(ROOT, 'src/data/tds.json'), JSON.stringify({ issued: ISSUED, sheets: sorted }, null, 2) + '\n');
}
const total = Object.values(sheets).reduce((n, s) => n + s.bytes, 0);
console.log(`TDS: ${Object.keys(sheets).length} berkas, ${(total / 1024 / 1024).toFixed(1)} MB, ${ISSUED}`);
