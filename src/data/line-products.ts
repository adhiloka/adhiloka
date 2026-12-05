import type { ImageKey } from './images';
import type { BusinessKey } from './businesses';
import { SEAFOOD_CATEGORIES, SEAFOOD_ITEMS } from './seafood';
import { PACKAGING_ITEMS } from './packaging';

/* Katalog lini Fine Seafood dan Packaging & Plastic Solutions.
 * 28 Nov 2026 (pemilik): tanpa kode produk, bentuknya seperti Ingredient
 * Catalog. Satu ITEM = satu kartu dan satu halaman (seafood: satu spesies;
 * plastik: satu jenis kemasan), tidak ada lagi halaman per kode. Tab katalog =
 * kategori (seafood: kelompok spesies, Lobster, Sea Cucumber…).
 * 5 Des 2026 (pemilik): plastik tidak lagi berbentuk katalog; tujuh produk
 * umum tampil berderet ala karyagroup.co.id (LineProducts), tanpa kategori,
 * filter, atau tabel perbandingan. */

export type LineKey = Exclude<BusinessKey, 'naturals'>;

/** `image`: foto salah satu item kategori ini yang mewakilinya (tile beranda). Kosong = item pertama. */
export type LineCategory = { key: string; label: string; body: string; image?: ImageKey };

export type LineItem = {
  line: LineKey;
  slug: string;
  name: string;
  /** Nama dagang Indonesia. */
  local?: string;
  /** Nama ilmiah (seafood). Kosong = tidak dicetak. */
  latin?: string;
  /** Kelompok di katalog (seafood). Plastik tanpa kategori. */
  category?: string;
  image: ImageKey;
  alt: string;
  /** Satu-dua kalimat untuk kartu dan kepala halaman. */
  note: string;
  usage: string;
  /** Daftar varian di bawah kalimat produk (plastik, pola karyagroup.co.id). */
  types?: string[];
  /** Tabel Specification di halaman item. */
  spec: [string, string][];
  handling: [string, string][];
};

export const LINE_CATALOG = {
  seafood: { base: '/fine-seafood/', categories: SEAFOOD_CATEGORIES, items: SEAFOOD_ITEMS, compare: null },
  packaging: { base: '/packaging-plastic-solutions/', categories: [] as LineCategory[], items: PACKAGING_ITEMS, compare: null },
} as const;

export const lineItemHref = (i: LineItem) => `${LINE_CATALOG[i.line].base}${i.slug}/`;
/** Tab kategori di katalog halaman lini. */
export const lineCategoryHref = (line: LineKey, cat: string) => `${LINE_CATALOG[line].base}?cat=${cat}#catalog`;
export const categoryLabel = (line: LineKey, cat?: string) => !cat ? '' : LINE_CATALOG[line].categories.find((c) => c.key === cat)?.label ?? cat;
export const categoryImage = (line: LineKey, cat: string): ImageKey =>
  LINE_CATALOG[line].categories.find((c) => c.key === cat)?.image ?? LINE_CATALOG[line].items.find((i) => i.category === cat)!.image;
export const lineItemsOf = (line: LineKey, cat: string) => (LINE_CATALOG[line].items as readonly LineItem[]).filter((i) => i.category === cat);
/** Semua item lini, untuk formulir kontak dan pencarian. */
export const LINE_ITEMS = [...SEAFOOD_ITEMS, ...PACKAGING_ITEMS] as LineItem[];
export const specOf = (i: LineItem, key: string) => i.spec.find(([k]) => k === key)?.[1];

/** Nama lokal item, hanya bila beda dari namanya (Lobster / Lobster tidak dicetak dua kali). */
export const localOf = (i: { name: string; local?: string }) =>
  i.local && i.local.toLowerCase() !== i.name.toLowerCase() ? i.local : undefined;

/* Facet laci Filters di katalog lini (pemilik 3 Des 2026: UI katalog lini sama
 * dengan Ingredient Catalog). Nilainya diturunkan dari `spec`, jadi tidak ada
 * data kedua yang bisa berbeda. Seafood: bentuk (Live/Dried). Plastik tanpa
 * katalog sejak 5 Des 2026, jadi tanpa facet. */
/** `sort`: pilihan diurut abjad (selain itu urut kemunculan). */
export type LineFacet = { name: string; label: string; of: (i: LineItem) => string[]; sort?: boolean };

export const LINE_FACETS: Record<LineKey, LineFacet[]> = {
  seafood: [{ name: 'form', label: 'Form', of: (i) => [/^live/i.test(specOf(i, 'Form') ?? '') ? 'Live' : 'Dried'] }],
  packaging: [],
};

/** Pilihan facet: semua nilai yang dipakai item. */
export const facetOptions = (line: LineKey, f: LineFacet) => {
  const all = [...new Set((LINE_CATALOG[line].items as readonly LineItem[]).flatMap(f.of))];
  return f.sort ? all.sort((a, b) => a.localeCompare(b)) : all;
};
