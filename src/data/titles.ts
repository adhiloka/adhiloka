import { SITE } from './site';
import { productsOf, type Material, type Product } from './materials';

/* Judul tab halaman katalog (27 Des 2026). Mesin pencari memotong judul di
 * sekitar 60 karakter, termasuk " | Adhiloka" yang ditambahkan BaseLayout.
 * Susunan terlengkap dipakai selama muat; kalau tidak, turun ke yang lebih
 * pendek: nama + latin + asal, nama + latin, nama + asal, nama saja. */
export const TITLE_MAX = 60;
const room = TITLE_MAX - ` | ${SITE.name}`.length;
export const fitTitle = (options: string[]) => options.find((t) => t.length <= room) ?? options[options.length - 1];

const named = (name: string, latin: string, origin: string) =>
  fitTitle([`${name} (${latin}), ${origin}`, `${name} (${latin})`, `${name}, ${origin}`, name]);

export const productTitle = (p: Product, m: Material) => named(p.name, m.latin, p.origin || m.origin);

/* `types` = jenis produknya, mis. "Essential Oil & CO2 Extract". Bahan yang
 * produknya cuma satu akan berjudul sama dengan halaman produk itu; di situ
 * jenisnya dilepas supaya tiap halaman punya judul sendiri. */
export const materialTitle = (m: Material, types: string) => {
  const full = named(types ? `${m.name} ${types}` : m.name, m.latin, m.origin);
  return productsOf(m.slug).some((p) => productTitle(p, m) === full) ? named(m.name, m.latin, m.origin) : full;
};
