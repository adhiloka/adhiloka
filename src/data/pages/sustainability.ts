import type { LinkCard, PageIntro, Passage, Quote } from './types';

/* Naskah Sustainability. Dipangkas 12 Nov 2026 (koreksi pemilik: terlalu
 * banyak menjelaskan dan terlalu banyak tingkat judul; aturannya di skill
 * adhiloka-voice, "Hierarki naskah situs"). Tiap bagian: judul + paling
 * banyak dua kalimat. Tanpa angka, target, sertifikat, nama daerah atau
 * jumlah petani; semua itu menunggu formulir data F. */

/* ── Hub ─────────────────────────────────────────────────────────────── */

export const SUSTAINABILITY_INTRO: PageIntro = {
  eyebrow: 'Sustainability',
  title: 'Caring for nature and its people',
  metaTitle: 'Sustainability',
  lede: '',
  description:
    'Sustainability at Adhiloka Group: respect for the land and sea our products come from, and lasting relationships with the people behind them.',
  caption: 'hands holding a seedling in soil',
  image: 'hero-hands-seedling',
  focus: '50% 30%',
};

export const SUSTAINABILITY_OPENING = [
  /* Situs grup (26 Nov 2026): pembuka untuk ketiga lini. Dipadatkan 7 Des 2026. */
  'Our businesses depend on healthy land, healthy seas and the people who work them. We buy from growers and fishers we know, follow the seasons of every harvest and catch, and use materials with care.',
];

/* Nama halaman anak ditulis sama di menu, banner, kartu, chip beranda dan
   footer (audit 7 Des 2026; dulu "Driving progress for people" di menu dan
   "Progress for People" di footer). */
export const PEOPLE_TITLE = 'Driving Progress for People';

export const SUSTAINABILITY_CARDS: LinkCard[] = [
  { title: PEOPLE_TITLE, href: '/sustainability/people/', image: 'rice-planting' },
  { title: 'Responsible Sourcing', href: '/sustainability/responsible-sourcing/', image: 'rainforest-aerial' },
];

export const SUSTAINABILITY_CLOSING = 'Good products begin with respect, for nature and for people.';

/* ── Driving Progress for People ─────────────────────────────────────── */

export const PEOPLE_INTRO: PageIntro = {
  eyebrow: 'Sustainability',
  title: PEOPLE_TITLE,
  lede: '',
  description:
    'How Adhiloka Group works with the growers, fishers and partners behind its products: direct relationships, a long-term view and respect for local knowledge.',
  caption: 'planting rice by hand',
  image: 'rice-planting',
};

export const PEOPLE_PASSAGES: Passage[] = [
  {
    id: 'partnerships',
    title: 'Partnerships',
    body: 'We work side by side with the growers, gatherers and fishers behind our products. Buying close to the source keeps the chain short and the relationship personal.',
    caption: 'two growers in a field with their harvest',
    image: 'growers-field',
  },
  {
    id: 'continuity',
    title: 'Continuity',
    body: 'Our relationships last beyond one season. Suppliers who can count on us year after year can plan ahead and look after their land and waters, and quality stays steady.',
    caption: 'a tea picker at work on a hillside',
    image: 'tea-picker',
  },
  {
    /* Tombol Responsible Sourcing dilepas 7 Des 2026: tujuannya sama dengan
       kartu Explore More di bawahnya. */
    id: 'knowledge',
    title: 'Knowledge',
    body: 'When to harvest, how to dry, how to judge quality by touch and smell: this knowledge is learned in the field and at sea, and handed down between generations. We respect it and learn from it.',
    caption: 'cloves sorted by hand',
    image: 'cloves-sorting',
  },
];

export const PEOPLE_QUOTE: Quote = {
  text: 'Everything we supply carries the work of *many hands*. Each of them deserves *our respect*.',
  attribution: 'Adhiloka',
};

/* ── Responsible Sourcing ────────────────────────────────────────────── */

export const SOURCING_INTRO: PageIntro = {
  eyebrow: 'Sustainability',
  title: 'Responsible Sourcing',
  lede: '',
  description:
    'Responsible sourcing at Adhiloka: staying close to the source, knowing where ingredients come from and caring for the land.',
  image: 'rainforest-aerial',
  caption: 'rainforest seen from above',
};

/* Rantai sumber: nomor dan judul saja. */
export type Step = { n: string; title: string; body: string };

export const SOURCING_CHAIN: Step[] = [
  {
    n: '01',
    title: 'The plant',
    body: 'It starts with the plant and the place it grows. Soil, climate and care shape the character of an ingredient long before harvest.',
  },
  {
    n: '02',
    title: 'The harvest',
    body: 'Each material is gathered in its season, by growers who know when a leaf, a bud or a resin is ready. Good timing shows in the finished ingredient.',
  },
  {
    n: '03',
    title: 'The selection',
    body: 'Raw material is sorted by hand and checked by eye and by nose. Only what meets the standard moves on to processing.',
  },
  {
    n: '04',
    title: 'The process',
    body: 'Distillation or extraction turns the raw material into an ingredient. The method is chosen to keep its natural character.',
  },
  {
    n: '05',
    title: 'The evaluation',
    body: 'Each batch is analysed and smelled against its reference before it is released, so that one delivery matches the next.',
  },
  {
    n: '06',
    title: 'The delivery',
    body: 'The finished ingredient is packed, documented and shipped, then followed until it arrives with the client.',
  },
];

export const SOURCING_PASSAGES: Passage[] = [
  {
    id: 'source',
    title: 'Close to the Source',
    body: 'We stay close to the places where our ingredients grow. We know the growers, the land and the season behind each material.',
    caption: 'growers standing in their garden',
    image: 'farmers-standing',
  },
  {
    /* 7 Des 2026: tombol Our Purpose dan foto banner Our Purpose dilepas,
       karena kartu Our Purpose dengan foto yang sama ada tepat di bawahnya. */
    id: 'land',
    title: 'Land',
    body: 'Resins are tapped with care for the tree, and leaves and spices are harvested in season. We favour material grown among the forest, so the land stays alive for the next harvest.',
    caption: 'tree canopy seen from below',
    image: 'canopy-from-below',
  },
];
