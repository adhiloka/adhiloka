import type { PageIntro } from './types';

/* Halaman Our Businesses (situs grup, pemilik 26 Nov 2026), pola
 * adani.com/businesses: banner, pembuka, lalu satu blok bergambar per lini.
 * Nama, alamat, dan foto lini dari businesses.ts; di sini hanya naskahnya.
 * Menggantikan /about/our-business/ (dialihkan ke sini). */

export const OUR_BUSINESSES_INTRO: PageIntro = {
  title: 'Our Businesses',
  lede: '',
  description:
    'Adhiloka Group: natural ingredients and perfumery, fine seafood, and packaging and plastic solutions, supplied from Indonesia.',
  image: 'biz-overview',
  caption: 'container ship at sea in warm evening light',
};

export const OUR_BUSINESSES_OPENING = {
  title: 'One Group, Rooted in Indonesia',
  body: 'Adhiloka Group brings together three businesses that share one way of working. We know where every product comes from, and we stay with our customers long after the first order.',
};

/* Naskah blok tiap lini. 7 Des 2026 (audit, pemilik: "jangan double double"):
   dulu sama persis dengan naskah pembuka halaman lini (naskah pemilik), jadi
   paragraf yang sama tampil dua kali; kini ringkasan sendiri, dua kalimat,
   pola portofolio adani.com/businesses. Naskah pemilik tetap di halaman lini. */
export const BUSINESS_BODY: Record<string, string> = {
  naturals:
    'Essential oils, resinoids and extracts from resins, leaves, roots and spices, for perfumers and fragrance houses. Our perfumery also creates fragrances for fine fragrance and consumer products.',
  seafood:
    'Live lobster and the prized dried delicacies of the sea, from sea cucumber and fish maw to abalone. We select them for the dishes that mark a celebration.',
  packaging:
    'Garbage bags, carry bags, food containers, cups and wraps for the kitchens, cafés and shops that use them every day. Available in the sizes, colours and prints each business needs.',
};
