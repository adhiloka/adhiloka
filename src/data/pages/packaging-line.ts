import type { PageIntro } from './types';

/* Naskah lini Plastics (nama sejak 28 Nov 2026; dulu Plastics & Packaging, Polymers, Packaging).
 * Halaman lini (pemilik, 27 Nov 2026): banner, pembuka, lalu (5 Des 2026) daftar
 * produk berderet ala karyagroup.co.id. Fokus kemasan restoran dan toko. Rujukan isi: Formerra, Chandra Asri, Berlin Packaging
 * (market-research/references/Group site/). Tidak menyebut produksi sendiri
 * atau trading (pemilik). */

export const PACKAGING_INTRO: PageIntro = {
  title: 'Packaging & Plastic Solutions',
  metaTitle: 'Packaging & Plastic Solutions: Garbage Bags, T-Shirt Bags, Food Containers, Cups & Wraps',
  lede: '',
  description:
    'Garbage bags, T-shirt bags, kitchen bags, food bags and pouches, food containers, cups and lids, and wraps and films for food service and retail.',
  image: 'line-packaging',
  focus: '50% 75%',
  caption: 'clear plastic cups lined up on a table',
};

export const PACKAGING_OPENING = {
  title: 'Everyday Plastics for Kitchens and Shops',
  /* Naskah pemilik (komentar review 28 Nov 2026), kata per kata. */
  paragraphs: [
    'We provide plastic products and packaging solutions designed to support diverse commercial and industrial applications.',
    'With a focus on functionality, product quality, and dependable supply, we aim to meet the practical requirements of businesses across various sectors.',
  ],
};
