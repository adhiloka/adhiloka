import type { ImageKey } from './images';
import type { LineItem } from './line-products';

/* Produk lini Packaging & Plastic Solutions.
 * 5 Des 2026 (pemilik): "kebanyakan produknya… digeneralkan, jangan yang
 * pisah-pisah"; halaman produk ditiru dari karyagroup.co.id/products
 * (design-references/website-photos/karyagroup/): sedikit produk umum, tiap
 * produk satu foto plastik yang jelas, satu kalimat, lalu daftar varian.
 * Empat belas item lama (kresek, OPP, klip, standing pouch, vakum, thinwall,
 * mika, cup saus, gelas PET, gelas sealer, wrap, stretch) dilebur jadi tujuh;
 * Garbage, T-Shirt dan Kitchen Bags mengikuti nama produk Karya. Alamat item
 * lama dialihkan di public/_redirects.
 *
 * Hanya kebutuhan plastik dapur, kafe, dan toko (tanpa biji plastik, karung,
 * jumbo bag, jeriken, tutup atau sprayer parfum). Nilai = rentang tipikal
 * dagang, bukan sertifikat; tanpa klaim food-contact bersertifikat. Situs tidak
 * menyebut produksi sendiri atau trading. */

const I = (i: Omit<LineItem, 'line'>): LineItem => ({ ...i, line: 'packaging' });

const STORE: [string, string] = ['Storage', 'Dry, covered, away from direct sun'];

export const PACKAGING_ITEMS: LineItem[] = [
  I({
    slug: 'garbage-bags',
    name: 'Garbage Bags',
    local: 'Kantong Sampah',
    image: 'pm-trash-bags' as ImageKey,
    alt: 'Black garbage bag tied at the top',
    note: 'Bin liners for kitchens, dining areas and back of house, used every day and always in demand.',
    usage: 'Kitchens, dining rooms, rooms and public areas, back of house and waste stations.',
    types: ['Sizes from 10 to 150 L', 'Black, clear or colour-coded', 'Printed or plain', 'Co-extruded or single-layer film', 'Flat or star-sealed', 'Flat packs or rolls'],
    spec: [
      ['Material', 'HDPE · LDPE'],
      ['Style', 'Flat or star-sealed, with or without ties'],
      ['Sizes', '10–150 L (45 × 55 cm to 120 × 140 cm)'],
      ['Thickness', '12–60 µm'],
      ['Colours', 'Black, clear or colour-coded'],
      ['Printing', 'Up to 4 colours'],
      ['Clarity', 'Opaque or clear'],
    ],
    handling: [STORE, ['Packing', 'Flat packs or rolls, in cartons']],
  }),
  I({
    slug: 't-shirt-bags',
    name: 'T-Shirt Bags',
    local: 'Kantong Kresek',
    image: 'pm-tshirt-bags' as ImageKey,
    alt: 'Hand holding a yellow T-shirt plastic bag on a white background',
    note: 'All-purpose carry bags, made to the size, colour and print you need.',
    usage: 'Shop counters, markets, takeaway and delivery.',
    types: ['T-shirt or die-cut handle', 'HDPE or LDPE', 'Sizes from 15 × 30 cm to 50 × 85 cm', 'White, black, clear or custom colours', 'Printed with your logo, up to 4 colours'],
    spec: [
      ['Material', 'HDPE · LDPE'],
      ['Style', 'T-shirt (singlet) or die-cut handle'],
      ['Sizes', '15 × 30 cm to 50 × 85 cm'],
      ['Thickness', '10–80 µm'],
      ['Colours', 'White, black, clear or custom'],
      ['Printing', 'Up to 4 colours'],
      ['Heat resistance', 'HDPE 110 °C · LDPE 80 °C'],
      ['Cold resistance', '−40 °C'],
      ['Clarity', 'Translucent'],
    ],
    handling: [STORE, ['Packing', '100 bags per pack, packs in cartons']],
  }),
  I({
    slug: 'kitchen-bags',
    name: 'Kitchen Bags',
    local: 'Kantong Plastik Dapur',
    image: 'pm-clear-bags' as ImageKey,
    alt: 'Garlic bulbs in a clear plastic bag',
    note: 'Handy, practical bags for portioning, storing and packing food at any time of day.',
    usage: 'Portioning in the kitchen, packing produce and bakery, and lining boxes and crates.',
    types: ['Poly-tissue bags in a pull-out box', 'Sink drain bags', 'Standard flat bags in set sizes', 'Clear or white'],
    spec: [
      ['Material', 'HDPE · LDPE'],
      ['Style', 'Poly-tissue, drain bag or flat open-top bag'],
      ['Sizes', '8 × 15 cm to 60 × 90 cm'],
      ['Thickness', '8–100 µm'],
      ['Colours', 'Clear or white'],
      ['Heat resistance', 'HDPE 110 °C · LDPE 80 °C'],
      ['Cold resistance', '−40 °C'],
      ['Microwave', 'No'],
      ['Freezer', 'Yes'],
      ['Clarity', 'HDPE translucent · LDPE clear'],
    ],
    handling: [STORE, ['Packing', 'Boxes, packs of 100 or by weight']],
  }),
  I({
    slug: 'food-bags-pouches',
    name: 'Food Bags & Pouches',
    local: 'Plastik Kemasan Makanan',
    image: 'pm-food-bags' as ImageKey,
    alt: 'Zipper bags of snacks and fruit laid out on a white table',
    note: 'Clear bags and pouches that keep food fresh and on show.',
    usage: 'Cookies, cakes and sweets, dry goods, coffee and snacks, frozen portions, meat and seafood.',
    types: ['OPP bags, plain or self-seal', 'Zipper bags', 'Stand-up pouches, plain, window or printed', 'Vacuum bags for sealers'],
    spec: [
      ['Material', 'OPP · LDPE · PET/PE · PA/PE'],
      ['Style', 'Flat, self-seal, zipper, stand-up or vacuum'],
      ['Sizes', '5 × 8 cm to 40 × 60 cm'],
      ['Thickness', '25–150 µm'],
      ['Printing', 'Up to 8 colours on pouches'],
      ['Heat resistance', 'OPP 120 °C · LDPE 80 °C · PA/PE 100 °C, boil-in'],
      ['Cold resistance', 'To −60 °C'],
      ['Freezer', 'Zipper and vacuum bags'],
      ['Clarity', 'Glass-clear, window or opaque'],
    ],
    handling: [STORE, ['Packing', '50 or 100 bags per pack']],
  }),
  I({
    slug: 'food-containers',
    name: 'Food Containers',
    local: 'Thinwall & Mika',
    image: 'pm-food-containers' as ImageKey,
    alt: 'Black hinged takeaway container open on a white background',
    note: 'Takeaway boxes and portion cups with lids that close tight.',
    usage: 'Takeaway, delivery, meal prep, cakes and salads, sauces and dressings.',
    types: ['Thinwall boxes, 300–1,500 ml', 'Clear hinged containers', 'Sauce cups, 1–4 oz', 'Round, rectangular or with compartments'],
    spec: [
      ['Material', 'PP · OPS · A-PET'],
      ['Style', 'Box with lid, hinged clamshell or portion cup'],
      ['Sizes', '30–1,500 ml'],
      ['Colours', 'Clear, white or black'],
      ['Heat resistance', 'PP 110 °C · OPS 80 °C · A-PET 60 °C'],
      ['Cold resistance', '−20 °C'],
      ['Microwave', 'PP only'],
      ['Freezer', 'PP, short term'],
      ['Clarity', 'Translucent or glass-clear'],
    ],
    handling: [STORE, ['Packing', '25, 50 or 100 sets per pack']],
  }),
  I({
    slug: 'cups-lids',
    name: 'Cups & Lids',
    local: 'Gelas Plastik',
    image: 'pm-sealable-cups' as ImageKey,
    alt: 'Three sealed plastic cups of bubble tea on a counter',
    note: 'Clear cups for cold drinks and desserts, with lids for the road.',
    usage: 'Iced coffee and tea, juice, bubble tea, smoothies and layered desserts.',
    types: ['PET clear cups, 12–24 oz', 'PP cups for sealing machines', 'Flat or dome lids, or sealing film', 'Printed with your logo'],
    spec: [
      ['Material', 'PET · PP'],
      ['Style', 'Flat or dome lid, or sealing film'],
      ['Sizes', '12–24 oz (360–700 ml), 90 or 95 mm rim'],
      ['Printing', 'Up to 4 colours'],
      ['Heat resistance', 'PET 60 °C · PP 100 °C'],
      ['Cold resistance', '−20 °C'],
      ['Microwave', 'No'],
      ['Clarity', 'PET glass-clear · PP translucent'],
    ],
    handling: [STORE, ['Packing', '50 cups per sleeve, sleeves in cartons']],
  }),
  I({
    slug: 'wraps-films',
    name: 'Wraps & Films',
    local: 'Plastik Wrap & Stretch',
    image: 'pm-wraps' as ImageKey,
    alt: 'Hand lifting clear plastic wrap from a tray of dough',
    note: 'Cling wrap for the kitchen and stretch film for cartons and pallets.',
    usage: 'Covering bowls and trays, wrapping prepped food, bundling cartons and wrapping pallets.',
    types: ['Cling wrap, 30 or 45 cm wide, in a cutter box', 'Stretch film, hand or machine roll', 'Clear or black'],
    spec: [
      ['Material', 'PE · PVC · LLDPE'],
      ['Style', 'Roll in a cutter box, hand roll or machine roll'],
      ['Sizes', 'Cling 30 or 45 cm × 100–500 m · stretch 50 cm × 200–300 m'],
      ['Thickness', 'Cling 8–12 µm · stretch 15–25 µm'],
      ['Heat resistance', 'PE 110 °C · PVC 130 °C'],
      ['Cold resistance', '−60 °C'],
      ['Clarity', 'Clear or black'],
    ],
    handling: [STORE, ['Packing', 'Rolls in cartons']],
  }),
];
