import type { PageIntro } from './types';

export const CONTACT_INTRO: PageIntro = {
  eyebrow: 'Contact',
  title: 'Contact',
  metaTitle: 'Contact',
  lede: '',
  description:
    'Contact Adhiloka Group for natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.',
  caption: 'woman on a phone call beside a bookshelf',
  image: 'contact-phone-smile',
  focus: '50% 24%',
};

/* Satu-satunya kontak yang sudah pasti (2 Okt 2026). Alamat, nomor dan kantor
   lain menyusul dari formulir data A3–A6; empat kantor lama karangan dan
   sudah dicabut. */
export const OFFICES = [
  {
    role: 'General enquiries',
    city: 'Adhiloka Group',
    address: 'Samples, quotations, partnerships and press, for all our businesses.',
    contact: 'info@adhiloka.com',
    href: 'mailto:info@adhiloka.com',
    /* WhatsApp usaha (pemilik, 22 Des 2026); nomor dari WHATSAPP di site.ts. */
    whatsapp: true,
  },
];

/* Jenis permintaan B2B. Tiga yang pertama juga dipilih otomatis lewat
   ?kind=sample|specification|quotation dari halaman bahan (contact-form.ts). */
export const ENQUIRY_KINDS = [
  'Sample request',
  'Specification & documents',
  'Quotation',
  'Bespoke fragrance',
  'Supplier registration',
  'Partnership',
  'Careers',
  'Press',
  'Other',
];
