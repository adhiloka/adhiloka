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
  category: 'Harvest' | 'Works' | 'Sourcing' | 'Perfumery' | 'Company' | 'Seafood' | 'Packaging';
  title: string;
  standfirst: string;
  /** Paragraf; nama ilmiah diapit *bintang* dicetak miring di halaman artikel. */
  body: string[];
  shot: string;
  image: ImageKey;
  /** Tulisan bahan: satu tautan ke halaman bahannya di katalog. */
  link?: { label: string; href: string };
  /** object-position foto di banner artikel, bila subjeknya tidak di tengah. */
  focus?: string;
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
      'Two benzoins reach perfumery. Benzoin Sumatra comes from *Styrax benzoin* and *Styrax paralleloneurum*, grown in Indonesia. Benzoin Siam comes from *Styrax tonkinensis*, grown in Laos and Vietnam.',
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
    date: '2026-02-17',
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
    date: '2025-10-21',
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
    date: '2025-06-17',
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
      'Benzoin forms where the bark of a *Styrax* tree is carefully cut. The tree seals the cut with a pale resin that slowly hardens into tears.',
      'Its scent is warm and sweet, with hints of vanilla and balsam. In perfumery it softens and fixes amber, oriental and gourmand accords.',
      'The tears are gathered by hand and sorted by colour and size before they are prepared for perfumery.',
    ],
    shot: 'resin hardening on tree bark, close',
    image: 'resin-bark-close',
  },
  /* ── Seri edukasi (22 Des 2026, pemilik: "anggap aja ini blog", edukasi
     seafood: apa itu teripang, lobster). Satu topik per tulisan, isinya
     pengetahuan umum barang itu dan cara dapur memakainya; sumbernya catatan
     vault learning/sea-cucumber, learning/fish-maw, kartu Lobster dan Product
     gallery. Tanpa harga, tanpa cara kerja kami, tanpa klaim khasiat. Jenis
     yang masuk CITES tidak diangkat sebagai topik. Jadwal terbit seluruh
     daftar: Selasa ketiga tiap bulan genap. ── */
  {
    slug: 'what-is-sea-cucumber',
    date: '2024-02-20',
    category: 'Seafood',
    title: 'What Is Sea Cucumber?',
    standfirst: 'A soft-bodied animal of the seabed, dried and prized in Chinese cooking for its texture.',
    body: [
      'Sea cucumber is a marine animal, a relative of the starfish and the sea urchin. It lives on the seabed, on sand, seagrass and reef, where it feeds on the sediment.',
      'The part that is eaten is the body wall, a thick layer rich in collagen. Fresh, it is mostly water.',
      'For the kitchen it is gutted, boiled and dried until hard as stone. In this form it is known as bêche-de-mer or trepang, hai shen in Chinese cooking and haisom in Indonesia.',
      'Soaked again, it swells to several times its dried size and turns tender and springy. Its taste is mild, and it takes on the flavour of the stock or sauce it is cooked in.',
      'It is high in protein and low in fat.',
    ],
    shot: 'sea cucumber resting on white sand beside coral',
    image: 'story-sea-cucumber-seabed',
    link: { label: 'Sea Cucumber', href: '/fine-seafood/?cat=sea-cucumber#catalog' },
  },
  {
    slug: 'spiny-lobster-pearl-sand-bamboo-batik',
    date: '2024-04-16',
    category: 'Seafood',
    title: 'Spiny Lobster: Pearl, Sand, Bamboo and Batik',
    standfirst: 'Four tropical spiny lobsters of Indonesian waters, and how to tell them apart.',
    body: [
      'Tropical spiny lobsters have no claws. They carry two long antennae and a patterned shell, and each kind has markings of its own.',
      'Pearl lobster (*Panulirus ornatus*) is the largest. Its shell is blue-green and patterned, and its legs are banded dark and cream.',
      'Sand lobster (*Panulirus homarus*) is olive green to brown, with fine white spots and scalloped grooves across the tail.',
      'Bamboo lobster (*Panulirus versicolor*) is dark green-blue with white and black markings. A white band crosses each segment of the tail, the legs are striped along their length and the antennae are pink at the base.',
      'Batik lobster (*Panulirus longipes*) is dark reddish brown and covered in white spots.',
    ],
    shot: 'live spiny lobster with long antennae in a seawater tank',
    image: 'story-lobster-tank',
    link: { label: 'Lobster', href: '/fine-seafood/?cat=lobster#catalog' },
  },
  {
    slug: 'what-is-fish-maw',
    date: '2024-06-18',
    category: 'Seafood',
    title: 'What Is Fish Maw?',
    standfirst: 'The dried swim bladder of fish, valued for a soft, silky texture that soaks up a good broth.',
    body: [
      'Fish maw is the swim bladder of a fish, the organ that keeps it afloat. It is cleaned and dried, and sold as flat sheets or tubes.',
      'In Chinese cooking it goes into soups, braises and stews. Its own taste is mild. Once soaked it turns soft and silky and takes up the flavour of the broth.',
      'Fish maw is almost all protein, most of it collagen, with very little fat.',
      'A good fish maw is thick, golden and fully dry. It is clean, free of stains, never sticky and carries no fishy smell. Larger and thicker pieces are prized, and maw that has been kept for some years is valued above the new.',
      'Fish maw is named after the fish it comes from. Croaker, barramundi and sea catfish are among the kinds in our range.',
    ],
    shot: 'sheets of fish maw in a golden broth with lotus seeds',
    image: 'story-fish-maw-soup',
    link: { label: 'Fish Maw', href: '/fine-seafood/?cat=fish-maw#catalog' },
  },
  {
    slug: 'sea-cucumber-by-name',
    date: '2024-08-20',
    category: 'Seafood',
    title: 'Sea Cucumber by Name',
    standfirst: 'The trade names of dried sea cucumber and the species behind them.',
    body: [
      'Dried sea cucumber is sold under trade names, and one name can cover more than one species. The scientific name settles which animal is meant.',
      'Sandfish (*Holothuria scabra*) is the best known of the tropical kinds. Its chalky skin is rubbed clean after boiling, which gives it a smooth grey body and its Indonesian name, teripang gosok.',
      'Curryfish (*Stichopus herrmanni*), or teripang gamat, is large and soft, with ochre skin.',
      'Blackfish (*Actinopyga miliaris*) and stonefish (*Actinopyga lecanora*) are dark, round and compact. Buyers look for a full, round shape.',
      'Spiky sea cucumber (*Stichopus horrens*), or teripang duri, keeps its natural spikes after drying.',
      'Value follows the species, the size and the care taken in drying.',
    ],
    shot: 'warty sea cucumber held in the hand above the sea',
    image: 'story-sea-cucumber-hand',
    link: { label: 'Sea Cucumber', href: '/fine-seafood/?cat=sea-cucumber#catalog' },
  },
  {
    slug: 'dried-abalone-a-short-guide',
    date: '2024-10-15',
    category: 'Seafood',
    title: 'Dried Abalone, a Short Guide',
    standfirst: 'A shellfish dried for the slow-braised dishes of the celebration table.',
    body: [
      'Abalone is a sea snail. It lives pressed to the rock under a single ear-shaped shell lined with mother-of-pearl, and the part that is eaten is its broad, muscular foot.',
      'Drying concentrates its flavour and gives it a firm, dense bite.',
      'In the kitchen it is soaked until it softens, then braised slowly until tender. It is served whole as a centrepiece or sliced into soups and festive platters.',
      'Dried abalone is sold by count. The fewer the pieces to the kilo, the larger the abalone and the higher its value.',
      'Donkey’s ear abalone (*Haliotis asinina*) is long and oval. Bali abalone (*Haliotis squamata*) is rounder.',
    ],
    shot: 'whole braised abalone with bok choy and carrot on a white plate',
    image: 'story-abalone-braised',
    link: { label: 'Abalone', href: '/fine-seafood/?cat=abalone#catalog' },
  },
  {
    slug: 'how-to-soak-dried-sea-cucumber',
    date: '2024-12-17',
    category: 'Seafood',
    title: 'How to Soak Dried Sea Cucumber',
    standfirst: 'Dried sea cucumber is bought for what it becomes in water.',
    body: [
      'Before cooking, dried sea cucumber is soaked and simmered until soft and springy.',
      'Start with clean, cold water. Soak for one to two days in the refrigerator and change the water every day.',
      'Slit the body, then rinse away the sand and the chalky ring at the mouth.',
      'Simmer gently for twenty to thirty minutes and leave it to cool in the water. Repeat the soak and the simmer until it is tender through.',
      'Sea cucumber dried without salt swells more than salted sea cucumber, and it needs fewer changes of water.',
    ],
    shot: 'sea cucumber in clear broth in a lidded porcelain bowl',
    image: 'story-sea-cucumber-broth',
    link: { label: 'Sea Cucumber', href: '/fine-seafood/?cat=sea-cucumber#catalog' },
  },
  {
    slug: 'signs-of-a-lively-lobster',
    date: '2025-04-15',
    category: 'Seafood',
    title: 'Signs of a Lively Lobster',
    standfirst: 'What to look for in a live spiny lobster.',
    body: [
      'Spiny lobster is at its best alive. It is kept in seawater until the moment it is cooked.',
      'A lively lobster moves its legs and antennae when lifted and holds its tail curled beneath it. Its shell is hard, and its legs and antennae are complete.',
    ],
    shot: 'live spiny lobster on the rocks of a seawater tank',
    image: 'story-lobster-rocks',
    link: { label: 'Lobster', href: '/fine-seafood/?cat=lobster#catalog' },
  },
  {
    slug: 'pp-pet-or-ops-choosing-a-food-container',
    date: '2025-08-19',
    category: 'Packaging',
    title: 'PP, PET or OPS: Choosing a Food Container',
    standfirst: 'Most takeaway containers are made of PP, PET or OPS. Each suits a different dish.',
    body: [
      'PP carries hot rice, soups and sauces, and it is the one to choose for the microwave. It comes translucent, white or black.',
      'PET is as clear as glass. It suits cold dishes, salads and iced drinks.',
      'OPS is clear and crisp, the familiar hinged box for cakes, pastries and sushi. It is kept away from heat.',
    ],
    shot: 'stacked takeaway containers filled with rice and vegetables',
    image: 'pm-takeaway-containers',
    link: { label: 'Food Containers', href: '/packaging-plastic-solutions/food-containers/' },
  },
  {
    slug: 'dried-treasures-of-the-lunar-new-year-table',
    date: '2025-12-16',
    category: 'Seafood',
    title: 'The Dried Treasures of the Lunar New Year Table',
    standfirst: 'Sea cucumber, fish maw and abalone, and the dishes that bring them together.',
    body: [
      'The reunion dinner on the eve of the Lunar New Year gathers the family around the table, and the most prized dishes of the year are saved for it.',
      'Sea cucumber, fish maw and abalone are soaked for days and cooked slowly.',
      'Poon choi layers them in one great basin, to be shared from the centre of the table. Buddha Jumps Over the Wall simmers them for hours in a rich stock.',
      'On their own they are slow-braised, or served in a clear broth.',
    ],
    shot: 'family sharing a festive dinner at a table full of dishes',
    image: 'story-reunion-dinner',
    focus: '50% 26%',
    link: { label: 'Fine Seafood', href: '/fine-seafood/#catalog' },
  },
  {
    slug: 'spiny-lobster-on-the-table',
    date: '2026-04-21',
    category: 'Seafood',
    title: 'Spiny Lobster on the Table',
    standfirst: 'Steamed, grilled, baked or simmered: the ways a spiny lobster is served.',
    body: [
      'Spiny lobster has sweet, firm meat in the tail, and the kitchen keeps its cooking simple.',
      'Steaming keeps the meat sweet and clean, with ginger and spring onion or a light soy.',
      'Grilling over charcoal adds smoke, and a brush of butter and garlic.',
      'Baked with cheese, it is a favourite of the banquet table.',
      'The head and shell go into the pot for a rich stock, and the stock becomes porridge or noodles.',
    ],
    shot: 'cooked spiny lobsters on a banana leaf with rice',
    image: 'story-lobster-banana-leaf',
    link: { label: 'Lobster', href: '/fine-seafood/?cat=lobster#catalog' },
  },
  {
    slug: 'clear-bags-for-food-opp-zipper-vacuum',
    date: '2026-08-18',
    category: 'Packaging',
    title: 'Clear Bags for Food: OPP, Zipper and Vacuum',
    standfirst: 'OPP, zipper and vacuum bags, and what each is used for.',
    body: [
      'A clear bag shows the food and keeps it fresh.',
      'OPP bags are crisp and glass-clear. They wrap bread, cookies and dry goods, plain or with a self-seal strip.',
      'Zipper bags open and close again. They hold portions, snacks and cut fruit. They go into the freezer.',
      'Vacuum bags are made for the sealer. With the air drawn out, meat and seafood keep longer, chilled or frozen.',
    ],
    shot: 'muffins wrapped one by one in clear OPP bags',
    image: 'pm-opp-bags',
    link: { label: 'Food Bags & Pouches', href: '/packaging-plastic-solutions/food-bags-pouches/' },
  },
  {
    slug: 'sea-cucumber-in-the-kitchen',
    date: '2026-10-20',
    category: 'Seafood',
    title: 'Sea Cucumber in the Kitchen',
    standfirst: 'How the kitchen cooks and serves sea cucumber.',
    body: [
      'Sea cucumber is judged by its texture. Well soaked, it is soft and springy, and it holds its shape through a long braise.',
      'Its own flavour is mild. It takes up the stock, the soy and the mushrooms it is cooked with.',
      'The classic dish is the braise, with mushrooms and greens in a glossy sauce. It is also simmered in a rich golden broth, or sliced into soups.',
      'Large sea cucumber is served whole, one to a guest, at banquets. Smaller sizes go into shared dishes.',
    ],
    shot: 'sea cucumber in a golden sauce on a white plate at a banquet table',
    image: 'story-sea-cucumber-banquet',
    link: { label: 'Sea Cucumber', href: '/fine-seafood/?cat=sea-cucumber#catalog' },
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
