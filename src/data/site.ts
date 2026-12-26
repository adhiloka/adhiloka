import type { ImageKey } from './images';
import { BUSINESSES, BUSINESS_LINKS } from './businesses';

export const SITE = {
  name: 'Adhiloka',
  legalName: 'Adhiloka Group',
  /** Judul tab beranda; kalimat hero pemilik. Ketiga nama lini tidak muat di 60
   *  karakter, jadi disebut di deskripsi (27 Des 2026). */
  tagline: 'Beyond Boundaries, Building Possibilities',
  description:
    'Adhiloka Group is a family of businesses in Indonesia: natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.',
  locale: 'en_ID',
  lang: 'en',
  email: 'info@adhiloka.com',
  region: 'Indonesia (English)',
} as const;

export type NavLink = {
  label: string;
  href: string;
  /** Foto banner halaman yang dituju. Panel menu menampilkannya saat tautan
   *  ini di-hover atau difokus (22 Des 2026). Tautan ke jangkar halaman yang
   *  sama tidak mengisinya: menu.ts mengambil foto halaman induknya. */
  image?: ImageKey;
  /** Isi foto, untuk alt. */
  shot?: string;
};

export type NavItem = {
  label: string;
  href: string;
  /** Awalan jalur lain yang membuat menu ini aktif. */
  match?: string[];
  /** Kalimat pengantar mega panel desain lama; tidak dirender di desain Adani. */
  blurb?: string;
  /** Tanpa panel, tautannya langsung — dipakai Contact. */
  panel?: {
    title: string;
    shot: string;
    image?: ImageKey;
    links: NavLink[];
  };
};

/* Foto panel = foto banner halaman induknya (pemilik, 15 Nov 2026): menu
   About Us, Our Businesses, Sustainability, Media dan Connect menampilkan
   foto yang sama dengan banner halaman yang dituju. Ganti keduanya bersamaan.
   Lima menu utama sejak situs jadi situs grup (pemilik, 26 Nov 2026), urutan
   kiri ke kanan di header. Perfumery dan Ingredients pindah ke bilah
   sub-menu lini Natural Ingredients & Perfumery (businesses.ts). `panel.links` adalah isi
   dropdown, daftar datar tanpa sub-menu atau label grup (pemilik, 13 Nov
   2026): panel mengisinya 3 ke bawah lalu pindah ke kolom kanan. Juga sumber
   remah roti, indeks pencarian dan 404. Tidak ada nama produk di sini:
   produk hanya di katalog. Menu terakhir "Connect" (pemilik, 13 Nov 2026)
   menggantikan Contact yang berdiri sendiri: Careers, Partner with Us dan
   Contact Us dalam satu panel (Become a Supplier digabung ke Partner with Us,
   pemilik 22 Nov 2026).
   22 Des 2026 (pemilik: menu bar masih banyak yang bisa diperbaiki, fotonya
   kurang cocok dan kurang konsisten): tiap tautan membawa foto banner
   halamannya (`image`), dan panel menampilkannya saat tautan di-hover; foto
   panel Our Businesses, Media dan Connect diganti satu set senada hangat;
   About Us ditambah Our Values (panel satu tautan terlihat kosong); Media
   ditambah Social Media (pola menu Media robertet.com). */
export const NAV: NavItem[] = [
  {
    label: 'About Us',
    href: '/about/',
    blurb: 'Adhiloka Group, a family of businesses rooted in Indonesia.',
    panel: {
      title: 'About Us',
      shot: 'smiling woman in late afternoon sun',
      image: 'hero-woman-golden-light',
      links: [
        { label: 'Our Purpose', href: '/about/our-purpose/', image: 'hero-misty-terraces', shot: 'golden terraced fields in morning mist' },
        { label: 'Our Values', href: '/about/our-purpose/#values' },
      ],
    },
  },
  {
    /* Satu menu untuk ketiga lini (pemilik, 26 Nov 2026), pola "Businesses"
       adani.com. Sub-halaman tiap lini ada di bilah sub-menu halaman lini
       (BusinessSubnav), bukan di sini. `match`: menu tetap aktif di halaman
       mana pun di dalam lini. */
    label: 'Our Businesses',
    href: '/our-businesses/',
    match: BUSINESSES.flatMap((b) => b.paths),
    blurb: 'Natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.',
    panel: {
      title: 'Our Businesses',
      shot: 'amber sample bottles, a live pearl lobster and clear plastic cups, side by side',
      image: 'biz-triptych',
      links: BUSINESSES.map((b) => ({ label: b.name, href: b.href, image: b.image, shot: b.alt })),
    },
  },
  {
    label: 'Sustainability',
    href: '/sustainability/',
    blurb: 'Caring for nature and for the people who tend it.',
    panel: {
      title: 'Sustainability',
      shot: 'hands holding a seedling in soil',
      image: 'hero-hands-seedling',
      links: [
        { label: 'Driving Progress for People', href: '/sustainability/people/', image: 'rice-planting', shot: 'grower planting rice by hand' },
        { label: 'Responsible Sourcing', href: '/sustainability/responsible-sourcing/', image: 'rainforest-aerial', shot: 'rainforest seen from above' },
      ],
    },
  },
  {
    label: 'Media',
    href: '/media/',
    blurb: 'News, stories and resources from Adhiloka.',
    panel: {
      title: 'Media',
      shot: 'hands holding a camera in front of golden foliage',
      image: 'media-camera-golden',
      links: [
        { label: 'News & Stories', href: '/media/news/', image: 'hero-still-hall', shot: 'a rose with water drops, close' },
        { label: 'Media Resources', href: '/media/media-resources/', image: 'stationery-flatlay', shot: 'notebooks and pens on a white desk' },
        { label: 'Social Media', href: '/media/social-media/', image: 'social-phone-flowers', shot: 'hand photographing pink lilies with a phone' },
      ],
    },
  },
  {
    label: 'Connect',
    href: '/contact/',
    blurb: 'Careers, suppliers, partners and enquiries.',
    panel: {
      title: 'Connect',
      shot: 'woman on a phone call beside a bookshelf',
      image: 'contact-phone-smile',
      links: [
        { label: 'Careers', href: '/contact/careers/', image: 'careers-colleagues', shot: 'colleagues smiling at a shared table' },
        { label: 'Partner with Us', href: '/contact/partners/', image: 'partner-handshake', shot: 'two people shaking hands' },
        { label: 'Contact Us', href: '/contact/', image: 'contact-phone-smile', shot: 'woman on a phone call beside a bookshelf' },
      ],
    },
  },
];

/** Semua tautan navigasi yang ada, rata — dipakai indeks pencarian dan 404. */
export const NAV_LINKS: NavLink[] = [
  ...NAV.flatMap((item) => [{ label: item.label, href: item.href }, ...(item.panel?.links ?? [])]),
  ...BUSINESS_LINKS,
];

/* Akun media sosial resmi. Instagram @adhiloka.group tayang sejak 17 Des 2026
   (vault: brand/instagram/Instagram content plan.md); dipasang di sini 22 Des
   2026, jadi ikon footer, halaman Social Media dan `sameAs` JSON-LD ikut.
   Isi dengan { label, href, handle }; label yang dikenal footer: Facebook,
   Instagram, YouTube, LinkedIn, X. */
export const SOCIAL: { label: string; href: string; handle: string }[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/adhiloka.group/', handle: '@adhiloka.group' },
];

/* WhatsApp usaha (pemilik, 22 Des 2026: "boleh pakai WhatsApp, buat aja icon
   WhatsApp, masukkan aja di situ"). Nomor = nomor baku perusahaan di brand
   guideline (+62 822 222 067), sama dengan tautan wa.me di email penawaran.
   Tampil sebagai ikon di footer (di samping Instagram) dan di halaman Contact;
   bukan profil sosial, jadi tidak masuk `sameAs`. */
export const WHATSAPP = {
  label: 'WhatsApp',
  number: '+62 822 222 067',
  href: 'https://wa.me/62822222067',
} as const;

export const SEARCH_SUGGESTIONS = [
  { label: 'Benzoin Sumatra', href: '/ingredients/catalog/benzoin-sumatra/' },
  { label: 'Patchouli', href: '/ingredients/catalog/patchouli/' },
  { label: 'Fine Seafood', href: '/fine-seafood/' },
  { label: 'Packaging & Plastic Solutions', href: '/packaging-plastic-solutions/' },
  { label: 'Perfumery', href: '/perfumery/' },
  { label: 'Sample request', href: '/contact/?kind=sample' },
];
