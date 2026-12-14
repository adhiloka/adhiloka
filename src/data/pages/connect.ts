import type { LinkCard, PageIntro, Passage } from './types';

/* Menu umum "Connect" (pemilik, 13 Nov 2026): Contact tidak lagi berdiri
 * sendiri di menu, tetapi jadi salah satu isi bersama Careers, Become a
 * Supplier dan Partner with Us. "Life at Adhiloka" dilepas. Halamannya di
 * bawah /contact/ supaya remah, menu aktif dan Explore More ikut sendiri.
 * Naskah umum gaya rumah fragrance: tanpa lowongan, angka, nama atau
 * sertifikat. Tombol membawa ?kind= ke formulir kontak.
 *
 * 22 Nov 2026 (komentar pemilik): Become a Supplier digabung ke Partner with
 * Us (/contact/suppliers/ dialihkan ke /contact/partners/), dan kedua halaman
 * dipersingkat jadi satu blok saja: formalitas, tidak menjelaskan berlebihan. */

export const CONNECT_CARDS: LinkCard[] = [
  { title: 'Careers', href: '/contact/careers/', image: 'lab-technician', caption: 'technician at work in a laboratory' },
  { title: 'Partner with Us', href: '/contact/partners/', image: 'partner-hands-coffee', caption: 'four pairs of hands holding red coffee cherries' },
  { title: 'Contact Us', href: '/contact/', image: 'contact-phone-call', caption: 'smiling woman taking notes during a phone call' },
];

/* ── Careers ─────────────────────────────────────────────────────────── */

export const CAREERS_INTRO: PageIntro = {
  eyebrow: 'Connect',
  title: 'Careers',
  lede: '',
  description: 'Careers at Adhiloka Group, in natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.',
  caption: 'technician at work in a laboratory',
  image: 'lab-technician',
};

export const CAREERS_PASSAGES: Passage[] = [
  {
    id: 'working-here',
    title: 'Working at Adhiloka',
    body: 'We welcome people who share our care for quality, in every one of our businesses. Applications are open throughout the year.',
    cta: 'Send Your CV',
    href: '/contact/?kind=careers',
    caption: 'researcher at work in a bright laboratory',
    image: 'lab-woman-hall',
  },
];

/* ── Partner with Us (termasuk pemasok) ──────────────────────────────── */

export const PARTNERS_INTRO: PageIntro = {
  eyebrow: 'Connect',
  title: 'Partner with Us',
  lede: '',
  description: 'Partner with Adhiloka Group as a supplier or business partner.',
  caption: 'four pairs of hands holding red coffee cherries',
  image: 'partner-hands-coffee',
};

export const PARTNERS_PASSAGES: Passage[] = [
  {
    id: 'suppliers-partners',
    title: 'Suppliers & Partners',
    /* 7 Des 2026: umum untuk ketiga lini; "work of many hands" cukup di
       kutipan halaman People. */
    body: 'Good products begin with good partnerships. If you share our standards for quality and care, there is a place for you alongside us.',
    cta: 'Get in Touch',
    href: '/contact/?kind=partnership',
    caption: 'dried cloves in an open hand',
    image: 'cloves-in-hand',
  },
];
