import type { LinkCard, PageIntro } from './types';
import type { ImageKey } from '../images';

/* Naskah Media ditulis 10 Nov 2026 (permintaan pemilik: ringkas). Halaman
 * Social Media diparkir (pages/media/_social-media.astro) sampai akun resmi
 * ada: handle lama hanya contoh dan tautannya menuju beranda platform. */

/* ── Hub ─────────────────────────────────────────────────────────────── */

export const MEDIA_INTRO: PageIntro = {
  eyebrow: 'Media',
  title: 'News and stories from Adhiloka',
  metaTitle: 'Media',
  lede: 'News, stories and resources from the world of Adhiloka.',
  description:
    'News, stories and media resources from Adhiloka Group: natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.',
  image: 'media-camera-golden',
  focus: '50% 40%',
  caption: 'hands holding a camera in front of golden foliage',
};

/* Foto kartu = foto banner halaman yang dituju (pemilik, 15 Nov 2026). */
export const MEDIA_CARDS: LinkCard[] = [
  {
    title: 'News & Stories',
    href: '/media/news/',
    image: 'hero-still-hall',
  },
  {
    title: 'Media Resources',
    href: '/media/media-resources/',
    image: 'stationery-flatlay',
  },
  {
    title: 'Social Media',
    href: '/media/social-media/',
    image: 'social-phone-flowers',
    caption: 'hand photographing pink lilies with a phone',
  },
];

export const MEDIA_CONTACT = {
  title: 'Press enquiries',
  email: 'info@adhiloka.com', // DATA: I4
};

/* ── News ────────────────────────────────────────────────────────────── */

/* 22 Des 2026 (pemilik: "apa medianya itu bagus, blog atau news"): isinya
   memang cerita bahan dan kabar perusahaan, jadi labelnya News & Stories
   (Robertet menyebutnya News, alamatnya /blog/; Givaudan memisah Media
   releases dan Our stories). Alamat /media/news/ tidak diubah. */
export const NEWS_INTRO: PageIntro = {
  eyebrow: 'Media',
  title: 'News & Stories',
  lede: 'News and stories from Adhiloka.',
  description:
    'News and stories from Adhiloka Group and its businesses.',
  caption: 'a rose with water drops, close',
  image: 'hero-still-hall',
};

export type Article = {
  slug: string;
  date: string;
  category: 'Harvest' | 'Works' | 'Sourcing' | 'Perfumery' | 'Company';
  title: string;
  standfirst: string;
  body: string[];
  shot: string;
  image: ImageKey;
  /** Tulisan bahan: satu tautan ke halaman bahannya di katalog. */
  link?: { label: string; href: string };
};

/* Enam cerita umum bergaya "stories" situs fragrance (Symrise, Givaudan).
   Tiga di antaranya disetujui pemilik 18 Okt 2026; tanggalnya disebar dari
   Februari 2025 sampai November 2026 dan tiga cerita ditambah (pemilik, 15
   Nov 2026). Sengaja tanpa kejadian, angka, atau detail teknis yang belum
   terbukti; kabar perusahaan sungguhan ditambahkan di sini saat ada. */
export const NEWS: Article[] = [
  /* Tulisan bahan (15 Des 2026, proyek Website for overseas buyers): satu
     bahan per tulisan, isinya pengetahuan umum bahan itu dan bentuk yang ada
     di katalog. Sumber benzoin: FAO 2001 (Kashio & Johnson), catatan vault
     learning/benzoin/. Tanpa angka, tanpa cara kerja kami, asal "Indonesia". */
  {
    slug: 'benzoin-sumatra-from-tears-to-resinoid',
    date: '2026-12-15',
    category: 'Perfumery',
    title: 'Benzoin Sumatra, From Tears to Resinoid',
    standfirst: 'The character of Benzoin Sumatra, the forms it takes and where perfumers use it.',
    body: [
      'Two benzoins reach perfumery. Benzoin Sumatra comes from Styrax benzoin and Styrax paralleloneurum, grown in Indonesia. Benzoin Siam comes from Styrax tonkinensis, grown in Laos and Vietnam.',
      'They do not smell the same. Sumatra is rich in cinnamic acid and its esters, warm, spicy and balsamic with a powdery side. Siam is richer in benzoic acid, softer and closer to vanilla.',
      'The resin leaves the tree as pale tears, graded in the trade by size and colour.',
      'Perfumery takes it as a resinoid. Our range covers solvent-free crystals, resinoids in benzyl benzoate, dipropylene glycol, diethyl phthalate, propylene glycol and ethanol, and an absolute.',
      'Benzoin Sumatra is a base note and a fixative. It holds the lighter notes of a formula in place and brings warmth to amber, oriental, spicy and floral-balsamic accords.',
      'Beyond fine fragrance it scents soaps, shampoos, lotions and home fragrance, and it remains one of the classic materials of incense.',
    ],
    shot: 'amber resin on tree bark, close',
    image: 'resin-on-bark',
    link: { label: 'Benzoin Sumatra', href: '/ingredients/catalog/benzoin-sumatra/' },
  },
  {
    slug: 'our-ingredient-catalog-now-online',
    date: '2026-11-10',
    category: 'Company',
    title: 'Our Ingredient Catalog, Now Online',
    standfirst: 'Every Adhiloka ingredient, with its scent and the products we make from it, now in one place.',
    body: [
      'Our ingredient catalog is now online. Each ingredient has its own page, with its scent, its place in perfumery and the products we make from it.',
      'Perfumers and buyers can search by name, product code or scent.',
      'A PDF edition of the catalog is available to download.',
    ],
    shot: 'spoons of seeds and dried spices',
    image: 'seed-spoons',
  },
  {
    slug: 'from-raw-material-to-fragrance',
    date: '2026-06-16',
    category: 'Perfumery',
    title: 'From Raw Material to Fragrance',
    standfirst:
      'How a natural ingredient finds its place in a perfume, from the first sample to the final formula.',
    body: [
      "A natural ingredient begins its life in perfumery as a small sample on a perfumer's bench.",
      'There it is smelled, studied and tried alongside other materials, to find the role it plays best: a bright opening, a warm heart or a lasting base.',
      'Our own perfumery follows the same path, working with the materials we supply to understand them from the inside of a formula.',
    ],
    shot: 'oil dropped from an amber bottle onto a palm',
    image: 'oil-on-palm',
  },
  {
    slug: 'where-our-ingredients-begin',
    date: '2026-02-24',
    category: 'Sourcing',
    title: 'Where Our Ingredients Begin',
    standfirst:
      'A look at the forests, fields and growers behind the natural materials we bring to perfumery.',
    body: [
      'Every ingredient we offer starts long before it reaches a laboratory. It begins with a tree, a field or a leaf, and with the people who know how to look after them.',
      "Indonesia's islands are home to some of the most familiar materials in perfumery: resins, woods, roots, leaves and spices. Each comes from its own landscape, with its own season.",
      'We work close to that source, and what reaches the perfumer still carries the character of where it grew.',
    ],
    shot: 'terraced fields seen from above',
    image: 'rice-terraces',
  },
  {
    slug: 'the-rhythm-of-the-harvest',
    date: '2025-10-07',
    category: 'Harvest',
    title: 'The Rhythm of the Harvest',
    standfirst:
      'Every natural ingredient follows the seasons, and timing matters as much as care.',
    body: [
      'Each natural ingredient follows its own season, set by rain, sun and the life of the plant.',
      'Knowing when to gather a leaf, a seed or a resin is knowledge passed between growers, and it shapes the character of what we receive.',
      'We follow those seasons alongside them, year after year.',
    ],
    shot: 'a grower spreading the harvest to dry',
    image: 'grain-drying',
  },
  {
    slug: 'patchouli-from-leaf-to-oil',
    date: '2025-06-10',
    category: 'Works',
    title: 'Patchouli, From Leaf to Oil',
    standfirst: 'One of the few essential oils that grows better with age, and a base note perfumers return to again and again.',
    body: [
      'Patchouli begins in the leaf. The leaves are harvested, dried and left to rest before they go to the still.',
      'Distillation draws out a dark, earthy oil with a sweet, woody depth. With time its rough edges soften and the character rounds out.',
      'Perfumers use it to anchor chypre, woody and oriental accords, where a little goes a long way.',
    ],
    shot: 'copper distillation equipment',
    image: 'copper-distillery',
  },
  {
    slug: 'benzoin-tapped-from-living-trees',
    date: '2025-02-18',
    category: 'Harvest',
    title: 'Benzoin, Tapped From Living Trees',
    standfirst: 'A warm, balsamic resin that has scented incense and perfume for centuries.',
    body: [
      'Benzoin forms where the bark of a Styrax tree is carefully cut. The tree seals the cut with a pale resin that slowly hardens into tears.',
      'Its scent is warm and sweet, with hints of vanilla and balsam. In perfumery it softens and fixes amber, oriental and gourmand accords.',
      'The tears are gathered by hand and sorted by colour and size before they are prepared for perfumery.',
    ],
    shot: 'resin hardening on tree bark, close',
    image: 'resin-bark-close',
  },
];

/* Terbaru dulu; tanggal sama: urutan larik dipertahankan (sort stabil). */
export const byDate = (a: Article, b: Article) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/* ── Media Resources ─────────────────────────────────────────────────── */

/* Media Resources (dirombak 15 Nov 2026, pemilik: logo dan simbol dicoret,
   isinya dipikir ulang). Rujukan: Robertet Media ressources, Symrise Media
   assets, dsm-firmenich Media downloads (market-research/references/).
   Mereka memuat logo, pustaka foto (pimpinan, pabrik, bahan baku) dan dokumen
   (fact sheet, boilerplate). Logo dilepas atas keputusan pemilik; foto kita
   masih foto stok, jadi tidak ditawarkan sebagai milik Adhiloka. Yang tersisa:
   paragraf "About Adhiloka" siap kutip (boilerplate), unduhan katalog PDF
   (dari data/downloads.ts) dan kontak pers. */
export const RESOURCES_INTRO: PageIntro = {
  eyebrow: 'Media',
  title: 'Media Resources',
  lede: 'Company information and documents, for press and partners.',
  description:
    'Adhiloka media resources: company information and the ingredients catalog, for press and partners.',
  caption: 'notebooks and pens on a white desk',
  image: 'stationery-flatlay',
};

/** Paragraf baku tentang perusahaan, untuk dikutip pers apa adanya. */
export const BOILERPLATE = {
  title: 'About Adhiloka',
  body: 'Adhiloka Group is a family of businesses in Indonesia. It supplies natural aromatic ingredients and creates fragrances, offers live lobster and dried delicacies of the sea, and provides plastic packaging for food service and retail.',
};

/* ── Social Media ────────────────────────────────────────────────────── */

/* Terbit 22 Des 2026 (pemilik: tiru Robertet, yang menyambungkan Instagram
   dengan situsnya). Rujukan: robertet.com/en/social-media/ (vault
   market-research/references/Web social-media - Robertet - 2026): judul
   "Follow us on Instagram", nama akun di kanan, lalu grid posting tiga kolom.
   Robertet memuat feed lewat Juicer (skrip pihak ketiga, bercookie); di sini
   posting diambil saat build dari vault (tools/instagram/sync.mjs →
   data/instagram.json), tanpa skrip luar dan tanpa cookie. Akun: SOCIAL di
   site.ts. */
export const SOCIAL_INTRO: PageIntro = {
  eyebrow: 'Media',
  title: 'Social Media',
  lede: '',
  description: 'Follow Adhiloka Group on Instagram: natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.',
  caption: 'hand photographing pink lilies with a phone',
  image: 'social-phone-flowers',
  focus: '50% 45%',
};
