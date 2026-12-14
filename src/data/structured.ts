import { SITE } from './site';
import { materialHref, productHref, productsOf, type Material, type Product } from './materials';
import { categoryLabel, lineItemHref, type LineItem } from './line-products';
import type { Article } from './pages/media';

/* Data terstruktur (schema.org) dan meta halaman katalog (15 Des 2026).
 * Dibaca mesin pencari dan mesin AI, tidak tampil di halaman. Isinya hanya
 * yang sudah tampil di halaman itu: nama, kode, jenis, nama botani, CAS, INCI.
 * Tanpa harga, stok, ulasan, atau sertifikat. BaseLayout menambahkan foto
 * halaman ke entitas yang belum punya `image`. */

const base = import.meta.env.SITE ?? 'https://adhiloka.com';
export const absUrl = (href: string) => new URL(href, base).toString();

type Ld = Record<string, unknown>;
const brand = { '@type': 'Organization', name: SITE.legalName, url: absUrl('/') };
const prop = (name: string, value?: string) =>
  value && value !== 'None' ? [{ '@type': 'PropertyValue', name, value }] : [];
const lower = (t: string) => t.toLowerCase().replace(/\bco2\b/g, 'CO2');
const sentence = (t: string) => (/[.!?]$/.test(t.trim()) ? t.trim() : `${t.trim()}.`);

/* ── Meta description: kata yang diketik pembeli ada di kalimat pertama ── */
export const productDescription = (p: Product, m: Material) =>
  [
    `${p.name} (${m.latin}), ${lower(p.type)} from ${p.origin || m.origin}.`,
    sentence(p.odour),
    p.cas ? `CAS ${p.cas}.` : '',
    'Bulk supply from Adhiloka.',
  ]
    .filter(Boolean)
    .join(' ');

export const materialDescription = (m: Material) => {
  // Paling banyak tiga jenis: deskripsi yang panjang dipotong mesin pencari.
  const types = [...new Set(productsOf(m.slug).map((p) => lower(p.type)))].slice(0, 3);
  return [
    `${m.name} (${m.latin}) from ${m.origin}${types.length ? `: ${types.join(', ')}` : ''}.`,
    sentence(m.note),
    'Bulk supply from Adhiloka.',
  ].join(' ');
};

/* ── Entitas ─────────────────────────────────────────────────────────── */
export const productLd = (p: Product, m: Material): Ld => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: p.name,
  sku: p.code,
  url: absUrl(productHref(p)),
  description: productDescription(p, m),
  category: p.type,
  brand,
  countryOfOrigin: { '@type': 'Country', name: p.origin || m.origin },
  isVariantOf: { '@type': 'ProductGroup', name: m.name, url: absUrl(materialHref(m.slug)) },
  additionalProperty: [
    ...prop('Botanical name', m.latin),
    ...prop('Plant part', p.part),
    ...prop('Process', p.process),
    ...prop('INCI name', p.inci),
    ...prop('CAS No.', p.cas),
    ...prop('EC No.', p.ec),
    ...prop('FEMA No.', p.fema),
    ...prop('Odour', p.odour),
  ],
});

export const materialLd = (m: Material): Ld => ({
  '@context': 'https://schema.org',
  '@type': 'ProductGroup',
  name: m.name,
  ...(m.aka ? { alternateName: m.aka.split(',').map((x) => x.trim()) } : {}),
  url: absUrl(materialHref(m.slug)),
  description: materialDescription(m),
  category: m.family,
  brand,
  countryOfOrigin: { '@type': 'Country', name: m.origin },
  additionalProperty: [...prop('Botanical name', m.latin), ...prop('Plant part', m.part), ...prop('Scent', m.notes)],
  hasVariant: productsOf(m.slug).map((p) => ({
    '@type': 'Product',
    name: p.name,
    sku: p.code,
    category: p.type,
    url: absUrl(productHref(p)),
  })),
});

export const lineItemLd = (i: LineItem, lineName: string): Ld => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: i.name,
  url: absUrl(lineItemHref(i)),
  description: sentence(i.note),
  category: categoryLabel(i.line, i.category) || lineName,
  brand,
  additionalProperty: [...prop('Scientific name', i.latin), ...prop('Local name', i.local)],
});

export const articleLd = (a: Article): Ld => ({
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  headline: a.title,
  description: a.standfirst,
  datePublished: a.date,
  articleSection: a.category,
  url: absUrl(`/media/news/${a.slug}/`),
  author: brand,
  publisher: brand,
});

/** Daftar isi katalog: nama dan alamat tiap item, urut seperti di halaman. */
export const itemListLd = (name: string, items: { name: string; href: string }[]): Ld => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  itemListElement: items.map((it, n) => ({
    '@type': 'ListItem',
    position: n + 1,
    name: it.name,
    url: absUrl(it.href),
  })),
});
