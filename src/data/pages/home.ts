import type { ImageKey } from '../images';
import { businessByKey } from '../businesses';
import { LINE_CATALOG, lineCategoryHref, lineItemHref } from '../line-products';

/* Naskah beranda, disusun menurut urutan section adani.com:
 * hero slider → kutipan terbelah → Our Business → akordeon keberlanjutan →
 * Latest News → Join Us → kotak peringatan. Section Business dan News
 * mengambil isinya langsung dari materials.ts dan media.ts.
 *
 * Naskah beranda asli sejak 18 Okt 2026; halaman lain menyusul 10 Nov 2026.
 * Batasnya (tanpa klaim yang belum terbukti) dijelaskan di README. */

/* ── Hero slider ─────────────────────────────────────────────────────── */

/* Naskah asli sejak 18 Okt 2026 (disetujui pemilik), bergaya hero situs
 * fragrance seperti Givaudan, Robertet dan dsm-firmenich: tanpa angka atau
 * klaim yang belum terbukti. Yang dijaga adalah takaran slider adani.com — judul dua baris
 * dengan pemisah baris eksplisit (panjang tiap baris setara judul Adani),
 * lalu satu baris pendek di bawahnya, setara nama anak usaha di Adani
 * ("Adani Power Ltd", "Natural Resources"). Enam slide seperti Adani, supaya
 * deret kartunya berisi tiga kartu dan satu kartu terpotong di tepi layar.
 *
 * Judul slide 2–5 diganti 18 Okt 2026 (permintaan pemilik) ke sudut "peran di
 * hulu": tidak lagi menyebut Indonesia/kepulauan karena Adhiloka akan memasok
 * bahan dari banyak daerah, dan menghindari "field to …" (dipakai Biolandes)
 * serta akhiran "by nature" (dipakai Givaudan, Robertet, Eurofragance). */

export type HeroSlide = {
  /** Judul, satu atau dua baris; tiap elemen dicetak di barisnya sendiri. */
  title: string[];
  /** Baris pendek di bawah judul; boleh dua baris seperti tagar slide 1 Adani. */
  line: string[];
  href: string;
  image: ImageKey;
  /** Keterangan isi foto yang sebenarnya, untuk alt. */
  alt: string;
  /** Titik fokus foto (object-position) bila subjek tidak di tengah; terasa di layar tegak (HP). */
  focus?: string;
};

/* Hero empat slide naturals (final 21 Nov 2026) dilepas 27 Nov 2026: halaman
 * lini kini sub-halaman berbanner (pemilik). Isinya ada di riwayat git. */

/* ── Kutipan terbelah ────────────────────────────────────────────────── */

/* Kata yang diapit *bintang* dicetak tebal, seperti kata kunci pada kutipan
   di beranda Adani. Kutipan naturals (HOME_QUOTE) dilepas 27 Nov 2026
   bersama beranda lini; kutipan grup di GROUP_QUOTE. */

/* ── Akordeon keberlanjutan ──────────────────────────────────────────── */

export type Pillar = {
  label: string;
  /** Judul besar panel, satu elemen per baris. */
  headline: string[];
  stat: string;
  cta: string;
  href: string;
  image: ImageKey;
  alt: string;
};

/* Judul besar di panel yang terbuka, tanpa angka target. 3 Des 2026
 * (komentar pemilik: naskah dan foto hijau semua "kayak usaha pertanian",
 * tidak nyambung dengan bisnis grup): tiga pilar = sumber daya tiga lini,
 * Land (bahan alami), Sea (hasil laut), Materials (kemasan); foto hangat
 * keemasan, bukan hutan atau sawah. Pola lama Nature / People / Communities
 * (Givaudan, 18 Okt 2026) hanya cocok untuk lini bahan alami. Naskah
 * diparafrase 3 Des 2026 (pemilik: lebih persuasif, luwes, ada hook):
 * tiap panel satu kalimat pendek. Dipersingkat lagi hari itu; judul besar
 * per panel (pemilik: "kok tiap slide judulnya sama"). */

export const PILLARS: Pillar[] = [
  {
    label: 'Land',
    headline: ['From', 'the land'],
    stat: 'Gathered when the plant is ready',
    cta: 'How We Source',
    href: '/sustainability/responsible-sourcing/',
    image: 'spice-box',
    alt: 'Wooden box of cinnamon, dried citrus, pink pepper and star anise',
  },
  {
    label: 'Sea',
    headline: ['From', 'the sea'],
    stat: 'Guided by the ocean’s seasons',
    cta: 'Our Approach',
    href: '/sustainability/',
    image: 'sustain-sea',
    alt: 'Gentle wave on golden sand at sunset',
  },
  {
    label: 'Materials',
    headline: ['For every', 'table'],
    stat: 'Fresh food, less waste',
    cta: 'Explore Our Packaging',
    href: '/packaging-plastic-solutions/',
    image: 'sustain-materials',
    alt: 'Hands covering a bowl with cling film',
  },
];

/* ── Our Business ────────────────────────────────────────────────────── */

/* Our Business (pemilik, 22 Nov 2026): bentuk tile + foto besar ("overview")
 * tetap, tapi tanpa tab Ingredients/Perfumery; cukup empat tile. Fotonya
 * ditetapkan pemilik: mawar merah muda untuk Natural Ingredients, foto
 * perfumery close-up (bukan foto hero) untuk Perfumery, alat lab close-up
 * untuk Technology, alam untuk Sustainability. `href` = tujuan Explore More
 * yang ditetapkan pemilik; chip = bagian di halaman tujuan. */
export type BusinessPane = {
  key: string;
  label: string;
  image: ImageKey;
  /** object-position foto, bila subjek tidak di tengah. */
  focus?: string;
  chips: { label: string; href: string }[];
  href: string;
};

/* Situs grup: empat tile di bawah ini (final 22 Nov 2026) pindah apa adanya
 * ke beranda lini naturals; sejak 27 Nov 2026 jadi tab Fragrance di
 * Our Businesses beranda grup (GROUP_PANES). */
export const NATURALS_PANES: BusinessPane[] = [
  {
    key: 'ingredients',
    label: 'Natural Ingredients',
    image: 'hero-rose-dew',
    chips: [
      { label: 'Resins', href: '/ingredients/catalog/?family=Resin' },
      { label: 'Woods', href: '/ingredients/catalog/?family=Wood' },
      { label: 'Roots', href: '/ingredients/catalog/?family=Root' },
      { label: 'Leaf Oils', href: '/ingredients/catalog/?family=Leaf' },
      { label: 'Spices', href: '/ingredients/catalog/?family=Spice' },
    ],
    href: '/ingredients/catalog/',
  },
  {
    key: 'perfumery',
    label: 'Perfumery',
    image: 'hero-perfumer-blending',
    chips: [
      { label: 'Fine Fragrance', href: '/perfumery/#fine-fragrance' },
      { label: 'Consumer Fragrance', href: '/perfumery/#consumer-fragrance' },
      { label: 'Fragrance Innovation', href: '/perfumery/#innovation' },
      { label: 'Our Palette', href: '/perfumery/#palette' },
    ],
    href: '/perfumery/#fine-fragrance',
  },
  {
    key: 'technology',
    label: 'Technology',
    image: 'hero-extraction-rig',
    chips: [
      { label: 'Extraction & Distillation', href: '/ingredients/technology/#routes' },
      { label: 'Science & Renewables', href: '/ingredients/technology/#science' },
      { label: 'What We Produce', href: '/ingredients/technology/#range' },
      { label: 'Quality', href: '/ingredients/technology/#quality' },
    ],
    href: '/ingredients/technology/',
  },
  {
    key: 'sustainability',
    label: 'Sustainability',
    image: 'hero-tea-hills',
    chips: [
      { label: 'Responsible Sourcing', href: '/sustainability/responsible-sourcing/' },
      { label: 'Driving Progress for People', href: '/sustainability/people/' },
      { label: 'Partnerships', href: '/sustainability/people/#partnerships' },
    ],
    href: '/sustainability/',
  },
];

/* ── Beranda grup (situs grup, pemilik 26 Nov 2026) ──────────────────── */

/* Hero grup, takaran sama dengan hero naturals: judul pendek dua baris, satu
 * baris kecil. Foto slide lini = foto halaman lini itu (businesses.ts).
 * 28 Nov 2026 (pemilik): baris slide 1 tidak lagi mendaftar nama lini;
 * judul dan baris slide 2 diganti; slide laut "Treasures of the Sea"
 * ; lini Fisheries jadi Marine Delicacies, Polymers jadi Plastics. Putaran 2
 * (pemilik): foto ikan diganti lobster di terumbu; foto Plastics bertema
 * plastik (gelas plastik bening), bukan gelas kertas.
 * Putaran 3 (pemilik, 28 Nov 2026, final): judul dan baris keempat slide
 * ditetapkan pemilik kata per kata, termasuk tanda titiknya; jangan diubah
 * kecuali pemilik sendiri yang menyuruh. Pemisah baris judul hanya tata letak. */
export const GROUP_HERO_SLIDES: HeroSlide[] = [
  {
    title: ['Beyond Boundaries,', 'Building Possibilities'],
    line: ['Adhiloka Group'],
    href: '/about/',
    image: 'hero-woman-golden-light',
    focus: '72% 50%',
    alt: 'Smiling woman lit by the late afternoon sun',
  },
  {
    title: ['The Essence', 'of Nature.'],
    line: ['Natural Ingredients & Perfumery'],
    href: '/natural-ingredients-perfumery/',
    image: 'labelled-bottles',
    alt: 'Hands arranging labelled amber bottles on a marble table',
  },
  {
    title: ['Treasures', 'of the Ocean.'],
    line: ['Fine Seafood'],
    href: '/fine-seafood/',
    image: 'line-seafood',
    focus: '55% 55%',
    alt: 'Live pearl lobsters close up in a seawater tank',
  },
  {
    title: ['Designed to Protect.', 'Made to Perform.'],
    line: ['Packaging & Plastic Solutions'],
    href: '/packaging-plastic-solutions/',
    image: 'line-packaging',
    focus: '50% 75%',
    alt: 'Clear plastic cups lined up on a table',
  },
];

/* Kutipan grup, pola pernyataan tujuan satu kalimat. */
/* Kutipan grup. 28 Nov 2026 malam (pemilik: "quotes diganti sama konteks yang
   pas dengan business kita sekarang", foto juga diganti): kalimat pertama
   menggemakan baris slide hero ketiga lini, kalimat kedua satu ukuran mutu
   untuk ketiganya. Foto = tangan chef menata hidangan (meja yang dilayani
   ketiga lini), tanpa menyebut hotel atau restoran. */
/* 22 Des 2026 (pemilik: "yang quotes pun gambarnya masih kurang cocok"): foto
   chef menata piring terbaca usaha restoran. Kini tangan memegang stoples kaca
   kecil di depan ladang bercahaya lembut: hasil alam, dalam wadah, dipegang
   dengan hati-hati (alam, kemasan, satu ukuran mutu); senada dengan foto hero. */
export const GROUP_QUOTE = {
  text: 'The essence of nature, the treasures of the ocean and packaging made to perform. *Three businesses*, held to *one standard*.',
  cta: 'Discover More',
  href: '/about/',
  image: 'quote-jar-field' as ImageKey,
  alt: 'Hand holding a small glass jar in front of a sunlit field',
  focus: '72% 60%',
};

/* Our Businesses beranda grup. 28 Nov 2026 malam (pemilik: "yang tab
 * vertical sama product nya dihapus aja"): tanpa tab, satu set empat tile
 * 2 x 2 + foto besar berchip (bentuk tile Adani tetap): tiga lini +
 * Sustainability. Foto = foto halaman tujuan (lini: businesses.ts), chip = isi
 * lini (kategori katalog untuk laut; produk untuk kemasan sejak 5 Des 2026). */
const catChips = (line: 'seafood' | 'packaging') =>
  line === 'packaging'
    ? LINE_CATALOG.packaging.items.map((i) => ({ label: i.name, href: lineItemHref(i) }))
    : LINE_CATALOG[line].categories.map((c) => ({ label: c.label, href: lineCategoryHref(line, c.key) }));

const linePane = (line: 'seafood' | 'packaging'): BusinessPane => {
  const b = businessByKey(line);
  /* Foto kemasan: gelas plastik ada di sepertiga bawah bingkai. */
  return { key: `v-${line}`, label: b.name, image: b.image, focus: line === 'packaging' ? '50% 80%' : undefined, chips: catChips(line), href: b.href };
};

const fragrance = businessByKey('naturals');
const paneOf = (key: string) => NATURALS_PANES.find((p) => p.key === key)!;

export const GROUP_PANES: BusinessPane[] = [
  {
    key: 'v-fragrance',
    label: fragrance.name,
    image: fragrance.image,
    chips: [
      { label: 'Ingredients', href: '/ingredients/' },
      { label: 'Perfumery', href: '/perfumery/' },
      { label: 'Ingredient Catalog', href: '/ingredients/catalog/' },
      { label: 'Technology', href: '/ingredients/technology/' },
    ],
    href: fragrance.href,
  },
  linePane('seafood'),
  linePane('packaging'),
  paneOf('sustainability'),
];

/* ── Join Us ─────────────────────────────────────────────────────────── */

/* Naskah disetujui pemilik 18 Okt 2026 (gaya Symrise/Ventós). Sejak 13 Nov
 * 2026 kartu menuju halamannya sendiri di menu Connect; "Life at Adhiloka"
 * dilepas. Become a Supplier dan Partner with Us digabung jadi Partner with Us
 * (pemilik, 22 Nov 2026), jadi tinggal dua kartu.
 * 22 Des 2026 (pemilik: Careers dan Partner with Us "nggak nyambung",
 * "bagusnya ada 3 kartu"): tiga kartu = tiga halaman menu Connect, judul
 * ikut menunya, fotonya satu set senada (foto banner tiap halaman). Contact
 * Us di depan dan lebar sejak awal: itu yang dicari pembeli. `focus` =
 * object-position, supaya wajah dan tangan tetap masuk saat kartu sempit.
 * 22 Des 2026 sore (pemilik: "terpotong-potong, ada space kosong, mukanya
 * terpotong banyak, fotonya kebesaran"; diukur ke Join Us adani.com: kartu
 * sempit hanya memperlihatkan sepertiga tengah foto, dan foto Adani semuanya
 * bidikan sedang dengan orang utuh di tengah): foto kartu = bidikan sedang,
 * subjek utuh di sepertiga tengah bingkai, bukan close-up wajah dan bukan
 * dua orang di tepi kiri dan kanan. */

export const JOIN_US = {
  title: 'Connect With Us',
  cards: [
    { label: 'Contact Us', href: '/contact/', image: 'contact-phone-smile' as ImageKey, alt: 'Woman on a phone call beside a bookshelf', focus: '50% 50%' },
    { label: 'Partner with Us', href: '/contact/partners/', image: 'partner-handshake' as ImageKey, alt: 'Two people shaking hands', focus: '44% 50%' },
    { label: 'Careers', href: '/contact/careers/', image: 'careers-colleagues' as ImageKey, alt: 'Colleagues smiling at a shared table', focus: '42% 50%' },
  ],
};

/* ── Kotak peringatan ────────────────────────────────────────────────── */

/* Disetujui pemilik 18 Okt 2026, pola peringatan Symrise/IFF. Sampel sengaja
   tidak disebut: kebijakan biaya sampel belum diputuskan. */

export const NOTICE = {
  title: 'NOTICE: Beware of fraudulent communications',
  paragraphs: [
    'Fraudsters may use the Adhiloka name, logo and images to contact job seekers, suppliers and buyers with offers that are not ours. These messages may promise jobs, supply contracts or orders, and often ask for money or personal details.',
    'Adhiloka never charges a fee to apply for a job, to register as a supplier or to receive a quotation. We do not ask for bank or card details by chat or social media, and we do not make job offers without an interview. Official correspondence comes only from an @adhiloka.com email address.',
    'If a message seems suspicious, do not send money or personal information. Write to us first at info@adhiloka.com and we will confirm whether it is genuine.',
  ],
};
