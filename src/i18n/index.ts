import { ID_HEAD, ID_TEXT } from './id';
import { SEAFOOD_CATEGORIES } from '../data/seafood';

/* Versi Indonesia situs (pemilik, 31 Des 2026): tombol ENG/IND di header.
 *
 * - Halaman Indonesia = kembaran halaman Inggris di bawah /id/, alamat sisanya
 *   sama (/about/ ↔ /id/about/). Berkasnya pembungkus tipis di src/pages/id/
 *   yang dibuat tools/i18n/pages.mjs; isi halaman tetap satu sumber.
 * - Yang diterjemahkan hanya naskah dan caption: paragraf, deskripsi, tulisan
 *   News, judul tab dan meta description. Menu, judul section, tombol, nama
 *   lini, nama produk, dan tabel tetap Inggris (pemilik: "beberapa hal
 *   sebaiknya dibiarkan aja english").
 * - Katalog (Ingredient Catalog, halaman bahan dan produk, halaman item hasil
 *   laut dan kemasan), Legal, dan PDF tidak punya kembaran: bentuk resmi
 *   Adhiloka, tetap Inggris. Tautan ke sana dari halaman Indonesia menuju
 *   halaman Inggrisnya.
 * - Terjemahan = kamus berkunci naskah Inggris (src/i18n/id.ts). Naskah yang
 *   tidak ada di kamus tampil Inggris. src/middleware.ts mengganti teks utuh
 *   satu elemen di halaman /id/ dan mengarahkan tautan dalam ke /id/. */

export type Lang = 'en' | 'id';
export const ID_PREFIX = '/id';

type UrlLike = URL | string;
const pathOf = (u: UrlLike) => (typeof u === 'string' ? u : u.pathname);

export const langOf = (u: UrlLike): Lang => (/^\/id(\/|$)/.test(pathOf(u)) ? 'id' : 'en');
/** Jalur tanpa awalan bahasa: untuk menu aktif, remah, dan pencocokan halaman. */
export const stripLang = (u: UrlLike) => pathOf(u).replace(/^\/id(?=\/|$)/, '') || '/';

const EN_ONLY = [/^\/ingredients\/catalog\//, /^\/legal\//, /^\/under-construction\//, /^\/404/, /^\/packaging-plastic-solutions\/[^/]+\//];
const SEAFOOD_PAGES = new Set(SEAFOOD_CATEGORIES.filter((c) => c.page).map((c) => c.key));

/** Halaman ini punya kembaran Indonesia? `path` tanpa awalan bahasa. */
export const hasId = (path: string) => {
  const p = path.split(/[?#]/)[0];
  if (!p.startsWith('/') || !p.endsWith('/') || p.startsWith('/id/') || p.startsWith('/_')) return false;
  if (EN_ONLY.some((re) => re.test(p))) return false;
  const item = p.match(/^\/fine-seafood\/([^/]+)\/$/);
  return !item || SEAFOOD_PAGES.has(item[1]);
};

/** Alamat halaman yang sama di bahasa `lang`; halaman tanpa kembaran tetap Inggris. */
export const localHref = (href: string, lang: Lang) => (lang === 'id' && hasId(href) ? `${ID_PREFIX}${href}` : href);

/** Naskah isi halaman. */
export const tr = (text: string, lang: Lang) => (lang === 'id' ? ID_TEXT[text] ?? text : text);
/** Judul tab dan meta description. */
export const trHead = (text: string, lang: Lang) => (lang === 'id' ? ID_HEAD[text] ?? ID_TEXT[text] ?? text : text);

/* ── Pengganti di HTML jadi (dipakai middleware) ───────────────────────── */
const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(?:39|x27);|&apos;/g, "'");
const encode = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const localizeHtml = (html: string) =>
  html
    // Teks utuh satu elemen yang ada di kamus.
    .replace(/>([^<>]+)</g, (m, raw: string) => {
      const text = raw.trim();
      if (text.length < 2) return m;
      const hit = ID_TEXT[decode(text)];
      return hit ? `>${raw.replace(text, () => encode(hit))}<` : m;
    })
    // Tautan dalam menuju kembaran Indonesianya; tombol bahasa (hreflang) dibiarkan.
    .replace(/<a\b[^>]*>/g, (tag) =>
      tag.includes('hreflang=') ? tag : tag.replace(/(\shref=")(\/[^"]*)(")/, (m, a: string, href: string, z: string) => (hasId(href) ? `${a}${ID_PREFIX}${href}${z}` : m)),
    );
