/* Kamus Indonesia (pemilik, 31 Des 2026). Kuncinya naskah Inggris persis
 * seperti di src/data/; nilainya naskah Indonesia. Yang tidak ada di sini
 * tampil Inggris, dan itu disengaja: menu, judul section, tombol, nama lini,
 * nama produk, kartu katalog, tabel, dan Legal tetap Inggris.
 *
 * ID_HEAD: judul tab (paling panjang 49 huruf sebelum " | Adhiloka", tidak
 *   kembar dengan judul Inggrisnya) dan meta description. Hanya dipakai di
 *   <head>, jadi kata pendek seperti "Media" aman di sini.
 * ID_TEXT: naskah isi. Middleware mengganti teks UTUH satu elemen; kunci
 *   pendek di sini akan mengganti semua elemen yang teksnya persis sama.
 *
 * Gaya: Indonesia sehari-hari yang rapi, "kami", kalimat pendek; istilah kerja
 * industri tetap Inggris (fine fragrance, personal care, accord, base note,
 * food service). Nama dagang hasil laut memakai nama Indonesianya (teripang
 * gosok, lobster mutiara, hupio), dari vault seafood/species/*trade names.md.
 * Aturan naskah tetap adhiloka-voice: menyatakan, tidak menerangkan.
 *
 * Sesudah mengubah naskah Inggris: `npm run i18n` menyebut kunci yang sudah
 * tidak cocok dengan naskah mana pun. */

export const ID_HEAD: Record<string, string> = {
  /* ── Judul tab ─────────────────────────────────────────────────────── */
  'Adhiloka Group | Beyond Boundaries, Building Possibilities': 'Adhiloka Group | Bahan Alami, Seafood, Kemasan Plastik',
  About: 'Tentang Adhiloka Group',
  'Our Purpose': 'Tujuan dan Nilai Kami',
  Careers: 'Karier di Adhiloka',
  Contact: 'Hubungi Kami',
  'Partner with Us': 'Menjadi Mitra dan Pemasok',
  'Our Businesses': 'Lini Usaha Adhiloka Group',
  'Natural Ingredients & Perfumery': 'Bahan Aromatik Alami & Perfumery',
  Ingredients: 'Bahan Aromatik Alami',
  'Natural Ingredients': 'Bahan Alami: Minyak Atsiri, Resinoid, Ekstrak',
  'Ingredients Map': 'Peta Asal Bahan',
  Technology: 'Teknologi Ekstraksi dan Distilasi',
  Perfumery: 'Perfumery: Kreasi Wewangian',
  'Fine Seafood: Lobster, Sea Cucumber & Fish Maw': 'Fine Seafood: Lobster, Teripang, Fish Maw',
  'Live Spiny Lobster: Pearl, Sand, Bamboo & Batik': 'Lobster Hidup: Mutiara, Pasir, Bambu, Batik',
  'Dried Sea Cucumber (Bêche-de-Mer) from Indonesia': 'Teripang Kering (Haisom) dari Indonesia',
  'Dried Fish Maw, Indonesia: Croaker & Barramundi': 'Fish Maw Kering (Hupio, Gelembung Ikan)',
  'Dried Abalone, Indonesia: Donkey’s Ear & Bali': 'Abalon Kering: Mata Tujuh dan Abalon Bali',
  'Packaging & Plastic Solutions: Bags, Cups & Wraps': 'Kemasan Plastik: Kantong, Gelas, Wadah, Wrap',
  Sustainability: 'Keberlanjutan',
  'Driving Progress for People': 'Tumbuh Bersama Petani dan Nelayan',
  'Responsible Sourcing': 'Sumber yang Bertanggung Jawab',
  Media: 'Media dan Berita',
  'News & Stories': 'Berita dan Cerita',
  'Media Resources': 'Bahan untuk Media',
  'Social Media': 'Media Sosial',

  /* ── Meta description ──────────────────────────────────────────────── */
  'Adhiloka Group is a family of businesses in Indonesia: natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.':
    'Adhiloka Group adalah kelompok usaha di Indonesia: bahan aromatik alami dan perfumery, fine seafood (lobster, teripang, fish maw), serta kemasan plastik.',
  'Adhiloka Group brings together natural ingredients and perfumery, fine seafood, and packaging and plastic solutions, from Indonesia.':
    'Adhiloka Group menaungi bahan aromatik alami dan perfumery, fine seafood, serta kemasan plastik, dari Indonesia.',
  'The purpose and values of Adhiloka Group: growing together with nature, and caring for the people and places behind our products.':
    'Tujuan dan nilai Adhiloka Group: tumbuh bersama alam, dan menjaga orang-orang serta tempat di balik produk kami.',
  'Careers at Adhiloka Group, in natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.':
    'Karier di Adhiloka Group, di lini bahan aromatik alami dan perfumery, fine seafood, serta kemasan plastik.',
  'Contact Adhiloka Group for natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.':
    'Hubungi Adhiloka Group untuk bahan aromatik alami dan perfumery, hasil laut (lobster, teripang, fish maw), serta kemasan plastik.',
  'Partner with Adhiloka Group as a supplier or business partner.': 'Bermitra dengan Adhiloka Group sebagai pemasok atau mitra usaha.',
  'Adhiloka Group: natural ingredients and perfumery, fine seafood, and packaging and plastic solutions, supplied from Indonesia.':
    'Lini usaha Adhiloka Group: bahan aromatik alami dan perfumery, fine seafood, serta kemasan plastik, dari Indonesia.',
  'Adhiloka supplies natural aromatic ingredients from Indonesia, from benzoin and patchouli to roots and spices, and creates fragrances in its own perfumery.':
    'Adhiloka menyediakan bahan aromatik alami dari Indonesia, dari benzoin (kemenyan) dan nilam sampai akar dan rempah, dan menciptakan fragrance di perfumery-nya sendiri.',
  'Natural aromatic ingredients by Adhiloka: resins, leaves, roots and spices, selected and prepared for perfumery.':
    'Bahan aromatik alami dari Adhiloka: resin, daun, akar, dan rempah, dipilih dan disiapkan untuk perfumery.',
  'Natural ingredients by Adhiloka: essential oils, resinoids and extracts from resins, leaves, roots and spices.':
    'Bahan alami dari Adhiloka: minyak atsiri, resinoid, dan ekstrak dari resin, daun, akar, dan rempah.',
  'Where Adhiloka ingredients grow: resins, leaves, roots and spices from Sumatra, Java, Sulawesi and Maluku.':
    'Tempat bahan Adhiloka tumbuh: resin, daun, akar, dan rempah dari Sumatra, Jawa, Sulawesi, dan Maluku.',
  'Adhiloka ingredient technology: steam distillation, solvent extraction, supercritical CO₂ extraction, molecular and fractional distillation, headspace analysis, biotechnology and green chemistry.':
    'Teknologi ingredient Adhiloka: distilasi uap, ekstraksi pelarut, ekstraksi CO₂ superkritis, distilasi molekuler dan fraksinasi, analisis headspace, bioteknologi, dan green chemistry.',
  'Adhiloka perfumery: fragrance creation for fine fragrance, personal care, home care and fabric care, backed by fragrance technology and a full palette of naturals and molecules.':
    'Perfumery Adhiloka: kreasi fragrance untuk fine fragrance, personal care, home care, dan fabric care, didukung teknologi fragrance dan palet lengkap bahan alami dan molekul.',
  'Live lobster and dried delicacies of the sea from Indonesia: sea cucumber, fish maw, shark fin and abalone.':
    'Lobster hidup dan hasil laut kering dari Indonesia: teripang (haisom), fish maw (hupio), sirip hiu (hisit), dan abalon.',
  'Live tropical spiny lobster from Indonesia: pearl lobster, sand lobster, bamboo lobster and batik lobster, supplied live.':
    'Lobster laut hidup dari Indonesia: lobster mutiara, lobster pasir, lobster bambu, dan lobster batik.',
  'Dried sea cucumber (bêche-de-mer, trepang) from Indonesia: sandfish, golden sandfish, white teatfish, blackfish, stonefish, curryfish and spiky sea cucumber.':
    'Teripang kering (haisom, hoisom, 海參) dari Indonesia: teripang gosok (pasir), emas, susu, lotong, batu, gamat, dan duri.',
  'Dried fish maw from Indonesia: croaker, barramundi and sea catfish maw, sun-dried whole.':
    'Fish maw kering (hupio, 魚鰾, gelembung ikan) dari Indonesia: fish maw gulama, kakap putih, dan manyung, dijemur utuh.',
  'Dried abalone from Indonesia: donkey’s ear abalone (Haliotis asinina) and Bali abalone (Haliotis squamata), dried whole.':
    'Abalon kering dari Indonesia: abalon mata tujuh (Haliotis asinina) dan abalon Bali (Haliotis squamata), dikeringkan utuh.',
  'Garbage bags, T-shirt bags, kitchen bags, food bags and pouches, food containers, cups and lids, and wraps and films for food service and retail.':
    'Kantong sampah, kantong kresek, kantong dapur, plastik dan pouch makanan, wadah makanan (thinwall), gelas plastik dan tutupnya, serta wrap dan film untuk food service dan ritel.',
  'Sustainability at Adhiloka Group: respect for the land and sea our products come from, and lasting relationships with the people behind them.':
    'Keberlanjutan di Adhiloka Group: menghormati darat dan laut asal produk kami, dan hubungan panjang dengan orang-orang di baliknya.',
  'How Adhiloka Group works with the growers, fishers and partners behind its products: direct relationships, a long-term view and respect for local knowledge.':
    'Cara Adhiloka Group bekerja dengan petani, nelayan, dan mitra di balik produknya: hubungan langsung, pandangan jangka panjang, dan hormat pada pengetahuan lokal.',
  'Responsible sourcing at Adhiloka: staying close to the source, knowing where ingredients come from and caring for the land.':
    'Sumber yang bertanggung jawab di Adhiloka: dekat dengan sumbernya, tahu dari mana bahan berasal, dan menjaga tanahnya.',
  'News, stories and media resources from Adhiloka Group: natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.':
    'Berita, cerita, dan bahan media dari Adhiloka Group: bahan aromatik alami dan perfumery, fine seafood, serta kemasan plastik.',
  'News and stories from Adhiloka Group and its businesses.':
    'Berita dan cerita dari Adhiloka Group dan lini usahanya: teripang, lobster, fish maw, bahan aromatik, dan kemasan.',
  'Adhiloka media resources: company information and the ingredients catalog, for press and partners.':
    'Bahan media Adhiloka: informasi perusahaan dan katalog ingredient, untuk pers dan mitra.',
  'Follow Adhiloka Group on Instagram: natural ingredients and perfumery, fine seafood, and packaging and plastic solutions.':
    'Ikuti Adhiloka Group di Instagram: bahan aromatik alami dan perfumery, fine seafood, serta kemasan plastik.',
};

export const ID_TEXT: Record<string, string> = {
  /* ── About ─────────────────────────────────────────────────────────── */
  'Adhiloka Group is a diversified business group engaged in the sourcing, trading, and supply of products across multiple industries.':
    'Adhiloka Group adalah grup usaha yang bergerak di bidang sourcing, perdagangan, dan supply produk untuk berbagai industri.',
  'With business interests spanning natural ingredients and perfumery, fine seafood, and plastic solutions, we connect quality products with the businesses and industries that rely on them.':
    'Dengan lini usaha natural ingredients dan perfumery, fine seafood, serta plastic solutions, kami menghubungkan produk bermutu dengan bisnis dan industri yang membutuhkannya.',
  'Built on a commitment to quality, reliability, and lasting partnerships, we seek to create meaningful value through every product we source and every relationship we build.':
    'Berpegang pada mutu, keandalan, dan kemitraan jangka panjang, kami menciptakan nilai lewat setiap produk yang kami sediakan dan setiap hubungan yang kami bangun.',

  /* ── Our Purpose ───────────────────────────────────────────────────── */
  'Everything we supply begins in nature, on land or at sea, and with the people who work there. We look after both, and give every product the care it deserves.':
    'Semua yang kami sediakan berawal dari alam, di darat maupun di laut, dan dari orang-orang yang bekerja di sana. Kami menjaga keduanya, dan merawat setiap produk sebagaimana mestinya.',
  'To grow together with nature, and to share what it gives with care.': 'Tumbuh bersama alam, dan membagikan apa yang diberinya dengan penuh perhatian.',
  'We take from the land and the sea only what they can give. Every harvest and every catch follows its season.':
    'Kami mengambil dari darat dan laut sebatas yang sanggup mereka beri. Setiap panen dan setiap tangkapan mengikuti musimnya.',
  'We keep fair, lasting relationships with the growers, fishers and partners behind our products. We value what they know and grow with them.':
    'Kami menjaga hubungan yang adil dan panjang dengan petani, nelayan, dan mitra di balik produk kami. Kami menghargai pengetahuan mereka dan tumbuh bersama mereka.',
  'Quality comes first in everything we supply. The same standard holds for an essential oil, a lobster or a food container.':
    'Mutu didahulukan dalam semua yang kami sediakan. Standarnya sama untuk minyak atsiri, lobster, maupun wadah makanan.',
  'We keep our word on quality, quantity and timing. Customers and partners know what to expect from us, order after order.':
    'Kami menepati janji soal mutu, jumlah, dan waktu. Pelanggan dan mitra tahu apa yang mereka dapat dari kami, dari satu pesanan ke pesanan berikutnya.',

  /* ── Connect ───────────────────────────────────────────────────────── */
  'We welcome people who share our care for quality, in every one of our businesses. Applications are open throughout the year.':
    'Kami terbuka bagi siapa pun yang sama pedulinya pada mutu, di semua lini usaha kami. Lamaran diterima sepanjang tahun.',
  'Thank you. We will reply by email.': 'Terima kasih. Kami akan membalas lewat email.',
  'Samples, quotations, partnerships and press, for all our businesses.': 'Sampel, penawaran harga, kemitraan, dan media, untuk semua lini usaha kami.',
  'Good products begin with good partnerships. If you share our standards for quality and care, there is a place for you alongside us.':
    'Produk yang baik berawal dari kemitraan yang baik. Bila standar mutu Anda sejalan dengan kami, ada tempat untuk Anda bersama kami.',

  /* ── Beranda dan Our Businesses ────────────────────────────────────── */
  'The essence of nature, the treasures of the ocean and packaging made to perform. Three businesses, held to one standard.':
    'Sari alam, kekayaan laut, dan kemasan yang bisa diandalkan. Tiga lini usaha, satu standar.',
  'Adhiloka Group works across three industries, each with its own customers and its own craft. The same care goes into everything we supply.':
    'Adhiloka Group bergerak di tiga industri, masing-masing dengan pelanggan dan keahliannya sendiri. Semua yang kami sediakan ditangani dengan perhatian yang sama.',
  'Essential oils, resinoids and extracts from resins, leaves, roots and spices, for perfumers and fragrance houses. Our perfumery also creates fragrances for fine fragrance and consumer products.':
    'Minyak atsiri, resinoid, dan ekstrak dari resin, daun, akar, dan rempah, untuk perfumer dan fragrance house. Perfumery kami juga menciptakan fragrance untuk fine fragrance dan produk konsumen.',
  'Live lobster and the prized dried delicacies of the sea, from sea cucumber and fish maw to abalone. We select them for the dishes that mark a celebration.':
    'Lobster hidup dan hasil laut kering pilihan, dari teripang (haisom) dan fish maw sampai abalon. Kami memilihnya untuk hidangan yang menandai sebuah perayaan.',
  'Garbage bags, carry bags, food containers, cups and wraps for the kitchens, cafés and shops that use them every day. Available in the sizes, colours and prints each business needs.':
    'Kantong sampah, kantong kresek, wadah makanan, gelas plastik, dan wrap untuk dapur, kafe, dan toko yang memakainya setiap hari. Tersedia dalam ukuran, warna, dan cetakan sesuai kebutuhan tiap usaha.',

  /* ── Fine Seafood: halaman lini dan kategori ───────────────────────── */
  'We source and supply selected seafood delicacies for the hospitality and food service industry.':
    'Kami menyediakan hasil laut pilihan untuk industri hospitality dan food service.',
  'Our range includes distinctive marine products such as lobster, sea cucumber, and other specialty seafood, serving the needs of hotels, restaurants, and culinary establishments.':
    'Produk kami mencakup lobster, teripang (haisom), dan hasil laut istimewa lainnya, untuk kebutuhan hotel, restoran, dan usaha kuliner.',
  // Judul banner dan judul blok empat halaman kategori memuat kata yang
  // diketik orang Indonesia, jadi keduanya ikut diterjemahkan.
  'Live Lobster': 'Lobster Hidup',
  'Dried Sea Cucumber': 'Teripang Kering',
  'Dried Fish Maw': 'Fish Maw Kering',
  'Dried Abalone': 'Abalon Kering',
  'Tropical Spiny Lobster, Live': 'Mutiara, Pasir, Bambu, Batik',
  'Dried for the Banquet Table': 'Teripang, Dikenal sebagai Haisom',
  'Sun-Dried, Soft and Silky': 'Hupio, Gelembung Ikan Kering',
  'Dried Whole, Braised Slow': 'Abalon Utuh untuk Masakan Tim',
  'Tropical spiny lobster in four kinds, each named for its shell: pearl, sand, bamboo and batik. We supply them live, prized for their colour and sweet, firm meat.':
    'Lobster laut tropis dalam empat jenis, dinamai dari corak cangkangnya: lobster mutiara, pasir, bambu, dan batik. Kami menyediakannya dalam keadaan hidup, dengan warna yang indah dan daging yang manis dan padat.',
  'Dried sea cucumber, known in the trade as trepang or bêche-de-mer. We supply sandfish, teatfish, curryfish and the other tropical kinds prized for banquet dishes, soups and braises.':
    'Teripang kering, dikenal juga sebagai haisom atau hoisom (海參). Kami menyediakan teripang gosok, susu, gamat, duri, dan jenis tropis lainnya untuk hidangan perjamuan, sup, dan masakan tim.',
  'Fish maw is the dried swim bladder of the fish. We supply croaker, barramundi and sea catfish maw, sun-dried whole, with a soft, silky texture once soaked.':
    'Fish maw adalah gelembung renang ikan yang dikeringkan, dikenal juga sebagai hupio (魚鰾). Kami menyediakan fish maw gulama, kakap putih, dan manyung, dijemur utuh, bertekstur lembut dan halus setelah direndam.',
  'Dried abalone with a firm bite and deep, savoury flavour. We supply donkey’s ear abalone and the rounder Bali abalone for slow braises and festive platters.':
    'Abalon kering dengan gigitan padat dan rasa gurih yang dalam. Kami menyediakan abalon mata tujuh dan abalon Bali yang lebih bulat, untuk masakan tim dan hidangan perayaan.',

  /* ── Natural Ingredients & Perfumery: halaman lini ─────────────────── */
  'We source and supply natural aromatic ingredients and perfumery materials, connecting distinctive botanical resources with the world of fragrance creation.':
    'Kami menyediakan bahan aromatik alami dan bahan perfumery, menghubungkan kekayaan botani yang khas dengan dunia kreasi fragrance.',
  'From natural resins to aromatic extracts, we focus on quality, authenticity, and the unique character of every ingredient.':
    'Dari resin alami sampai ekstrak aromatik, kami mengutamakan mutu, keaslian, dan karakter khas tiap ingredient.',

  /* ── Ingredients ───────────────────────────────────────────────────── */
  'Resins, leaves, roots and spices have shaped perfumery for generations. We follow each one from the plant to the finished ingredient, for fine fragrance, personal care and home care.':
    'Resin, daun, akar, dan rempah telah membentuk dunia perfumery selama beberapa generasi. Kami mengikuti tiap bahan dari tanamannya sampai menjadi ingredient jadi, untuk fine fragrance, personal care, dan home care.',
  'Resins, bark and leaves from forest and highland.': 'Resin, kulit kayu, dan daun dari hutan dan dataran tinggi.',
  'Roots and spices from volcanic soil.': 'Akar dan rempah dari tanah vulkanik.',
  'Balsams and pepper from the lowland forest.': 'Balsam dan lada dari hutan dataran rendah.',
  'Leaves and buds from the hills.': 'Daun dan kuncup dari perbukitan.',
  'Aromatic bark from the eastern forests.': 'Kulit kayu aromatik dari hutan di timur.',
  'Warm, balsamic materials tapped from the bark of living trees. Resins bring depth, sweetness and lasting power to amber, oriental and gourmand accords.':
    'Bahan hangat dan balsamic yang disadap dari kulit pohon hidup. Resin memberi kedalaman, rasa manis, dan daya tahan pada accord amber, oriental, dan gourmand.',
  'Earthy, woody materials from the roots of aromatic plants. They give structure and elegance to the base of a fragrance.':
    'Bahan earthy dan woody dari akar tanaman aromatik. Memberi struktur dan keanggunan pada base sebuah fragrance.',
  'Green, deep and lasting materials distilled from dried leaves. They anchor chypre and woody compositions and grow richer as they dry down.':
    'Bahan hijau, dalam, dan tahan lama yang disuling dari daun kering. Menjadi jangkar komposisi chypre dan woody, dan makin kaya saat dry down.',
  'Sandalwood, barks and woody materials with a creamy or earthy depth. They give body and softness to the heart and base of a composition.':
    'Cendana, kulit kayu, dan bahan woody dengan kedalaman yang creamy atau earthy. Memberi isi dan kelembutan pada heart dan base sebuah komposisi.',
  'Warm, vivid materials from buds, seeds, barks, arils and rhizomes. Spices add brightness to an opening and warmth to the heart of a fragrance.':
    'Bahan hangat dan hidup dari kuncup, biji, kulit kayu, fuli, dan rimpang. Rempah memberi kecerahan pada pembuka dan kehangatan pada heart sebuah fragrance.',
  'Oils and absolutes from rose, jasmine and other fresh flowers. They bring radiance, creaminess and a natural floral heart.':
    'Minyak dan absolute dari mawar, melati, dan bunga segar lainnya. Memberi kilau, kesan creamy, dan heart floral yang alami.',
  'Fresh, zesty materials from leaves and grasses rich in citral and citronellal. They lift the opening and bring a clean, bright energy.':
    'Bahan segar dan zesty dari daun dan rumput yang kaya citral dan citronellal. Mengangkat pembuka dan memberi energi yang bersih dan cerah.',
  'Green, aromatic and camphoraceous materials from leaves and roots. They add freshness and a natural herbal character to fragrance and care products.':
    'Bahan hijau, aromatik, dan camphoraceous dari daun dan akar. Memberi kesegaran dan karakter herbal alami pada fragrance dan produk perawatan.',
  'Vanilla, cocoa, coffee and tamarind with a creamy, roasted or tangy character. They bring natural depth to gourmand fragrances and flavours.':
    'Vanili, kakao, kopi, dan asam jawa dengan karakter creamy, sangrai, atau asam segar. Memberi kedalaman alami pada fragrance gourmand dan flavour.',
  'Every ingredient in our range, with its botanical name, olfactive profile and place in perfumery.':
    'Semua ingredient kami, lengkap dengan nama botani, profil olfaktori, dan perannya dalam perfumery.',

  /* ── Technology ────────────────────────────────────────────────────── */
  'The classic route to essential oils from leaves, roots, woods, barks and spices. Each material is distilled on its own terms, for oils that are clear and true to the plant.':
    'Jalur klasik menuju minyak atsiri dari daun, akar, kayu, kulit kayu, dan rempah. Tiap bahan disuling dengan caranya sendiri, menghasilkan minyak yang jernih dan setia pada tanamannya.',
  'Concretes, absolutes and resinoids from flowers and resins. Rich and deep, they give a fragrance warmth and body.':
    'Concrete, absolute, dan resinoid dari bunga dan resin. Kaya dan dalam, memberi kehangatan dan isi pada sebuah fragrance.',
  'Extracts that stay close to the living material, with their most delicate notes intact. A natural choice for clean formulas.':
    'Ekstrak yang tetap dekat dengan bahan hidupnya, dengan nota paling halusnya tetap utuh. Pilihan alami untuk formula yang bersih.',
  'Oils and absolutes that are lighter in colour and cleaner in profile, with all their character. Refined for fine fragrance and delicate bases.':
    'Minyak dan absolute yang lebih terang warnanya dan lebih bersih profilnya, dengan karakter yang tetap utuh. Dimurnikan untuk fine fragrance dan base yang halus.',
  'A single facet, a heart or a natural isolate, taken from the whole oil. Fractions give the perfumer greater precision in the formula.':
    'Satu sisi, satu heart, atau satu isolat alami yang diambil dari minyak utuhnya. Fraksi memberi perfumer ketepatan lebih dalam formula.',
  'Citrus oils with all their bright, sparkling freshness. They give the lift and radiance that open so many fragrances, from colognes to modern florals.':
    'Minyak citrus dengan seluruh kesegarannya yang cerah dan berkilau. Memberi daya angkat dan kilau yang membuka begitu banyak fragrance, dari cologne sampai floral modern.',
  'Soft, rounded materials with a texture of their own. Tinctures and infusions are prized in fine fragrance for their warmth and natural feel.':
    'Bahan yang lembut dan bulat dengan teksturnya sendiri. Tincture dan infusion disukai di fine fragrance untuk kehangatan dan kesan alaminya.',
  'Two materials distilled together become one ingredient with a character of its own: a natural accord that neither could give alone.':
    'Dua bahan yang disuling bersama menjadi satu ingredient dengan karakternya sendiri: accord alami yang tidak bisa diberikan salah satunya sendirian.',
  'Dark, smoky and leathery notes from woods and resins. In small touches, they add depth and a tactile warmth to woody, amber and leather accords.':
    'Nota gelap, smoky, dan leathery dari kayu dan resin. Dalam sentuhan kecil, memberi kedalaman dan kehangatan pada accord woody, amber, dan leather.',
  'The scent of a living flower, captured as it is in nature. Headspace gives perfumers notes that no extraction can reach.':
    'Wangi bunga hidup, ditangkap sebagaimana adanya di alam. Headspace memberi perfumer nota yang tidak bisa dijangkau ekstraksi mana pun.',
  'Fragrance ingredients from fermentation, made with renewable feedstocks. They open new notes to the perfumer and ease the pressure on scarce natural resources.':
    'Ingredient fragrance dari fermentasi, dibuat dengan bahan baku terbarukan. Membuka nota baru bagi perfumer dan meringankan tekanan pada sumber daya alam yang langka.',
  'Molecules designed around renewable carbon and made to biodegrade. In the formula, they perform as a perfumer expects.':
    'Molekul yang dirancang dari karbon terbarukan dan dibuat terurai secara hayati. Di dalam formula, kinerjanya sesuai harapan perfumer.',
  'New naturals from the by-products of the food and spice trades. A second life for the material, and a lighter footprint for the palette.':
    'Bahan alami baru dari hasil samping industri pangan dan rempah. Hidup kedua bagi bahannya, dan jejak yang lebih ringan bagi palet.',
  'Every ingredient is held to its specification, batch after batch. Perfumers and regulatory teams can rely on what arrives.':
    'Setiap ingredient dijaga sesuai spesifikasinya, batch demi batch. Perfumer dan tim regulatory bisa mengandalkan barang yang datang.',

  /* ── Perfumery ─────────────────────────────────────────────────────── */
  'Scent stirs memory and gives a product its character. Our perfumers bring naturals and molecules together in fragrances people remember.':
    'Wangi membangkitkan ingatan dan memberi karakter pada sebuah produk. Perfumer kami memadukan bahan alami dan molekul menjadi fragrance yang diingat orang.',
  'Perfumes with a signature of their own, composed hand in hand with each brand. Naturals give them depth and a sense of life on the skin.':
    'Parfum dengan signature-nya sendiri, digubah bersama tiap brand. Bahan alami memberinya kedalaman dan kesan hidup di kulit.',
  'We create scents for personal care, home care and fabric care that stay true in use.':
    'Kami menciptakan wangi untuk personal care, home care, dan fabric care yang tetap setia saat dipakai.',
  'Fragrance that stays on skin, hair and fabric, and comes alive with movement and touch throughout the day.':
    'Fragrance yang bertahan di kulit, rambut, dan kain, dan hidup kembali oleh gerak dan sentuhan sepanjang hari.',
  'A fragrance that opens at the right moment: as a shampoo lathers, a candle warms or laundry is unfolded.':
    'Fragrance yang terbuka di saat yang tepat: ketika sampo berbusa, lilin menghangat, atau cucian dibentangkan.',
  'Unwanted odours in the home, on fabric and on the body are neutralised at the source. The fragrance is enjoyed on a clean background.':
    'Bau tak sedap di rumah, di kain, dan di tubuh dinetralkan dari sumbernya. Fragrance dinikmati di atas latar yang bersih.',
  'Scent acts directly on mood. We create fragrances that calm, refresh or lift the spirit.':
    'Wangi bekerja langsung pada suasana hati. Kami menciptakan fragrance yang menenangkan, menyegarkan, atau membangkitkan semangat.',
  'Data and AI at the perfumer’s side, opening new directions in creation.': 'Data dan AI di sisi perfumer, membuka arah baru dalam kreasi.',
  'Fragrances built with biodegradable and renewable ingredients, in concentrated formats that use less material and less packaging.':
    'Fragrance dari ingredient yang terurai hayati dan terbarukan, dalam format konsentrat yang memakai lebih sedikit bahan dan kemasan.',
  'Essential oils, absolutes, resinoids and extracts sit alongside fragrance molecules and specialty bases. A full palette, for fragrances with depth, lift and a character of their own.':
    'Minyak atsiri, absolute, resinoid, dan ekstrak berdampingan dengan molekul fragrance dan specialty base. Palet yang lengkap, untuk fragrance dengan kedalaman, daya angkat, dan karakternya sendiri.',

  /* ── Packaging & Plastic Solutions ─────────────────────────────────── */
  'We provide plastic products and packaging solutions designed to support diverse commercial and industrial applications.':
    'Kami menyediakan produk plastik dan kemasan untuk beragam kebutuhan komersial dan industri.',
  'With a focus on functionality, product quality, and dependable supply, we aim to meet the practical requirements of businesses across various sectors.':
    'Dengan mengutamakan fungsi, mutu produk, dan pasokan yang bisa diandalkan, kami memenuhi kebutuhan praktis usaha di berbagai sektor.',
  'Bin liners for kitchens, dining areas and back of house.': 'Kantong sampah untuk dapur, area makan, dan back of house.',
  'All-purpose carry bags, made to the size, colour and print you need.': 'Kantong kresek serbaguna, dibuat dengan ukuran, warna, dan cetakan sesuai kebutuhan.',
  'Handy, practical bags for portioning, storing and packing food at any time of day.': 'Kantong praktis untuk menakar, menyimpan, dan mengemas makanan kapan saja.',
  'Clear bags and pouches that keep food fresh and on show.': 'Plastik bening dan pouch yang menjaga makanan tetap segar dan terlihat.',
  'Takeaway boxes and portion cups with lids that close tight.': 'Kotak takeaway (thinwall) dan cup porsi dengan tutup yang rapat.',
  'Clear cups for cold drinks and desserts, with lids for the road.': 'Gelas plastik bening untuk minuman dingin dan dessert, lengkap dengan tutupnya.',
  'Cling wrap for the kitchen and stretch film for cartons and pallets.': 'Cling wrap untuk dapur dan stretch film untuk karton dan palet.',

  /* ── Sustainability ────────────────────────────────────────────────── */
  'Our businesses depend on healthy land, healthy seas and the people who work them. We stay close to all three, and treat what they give us with care.':
    'Usaha kami bergantung pada tanah yang sehat, laut yang sehat, dan orang-orang yang menggarapnya. Kami dekat dengan ketiganya, dan merawat apa yang mereka beri.',
  'We work side by side with the growers, gatherers and fishers behind our products. They are partners in everything we supply.':
    'Kami bekerja berdampingan dengan petani, pengumpul, dan nelayan di balik produk kami. Mereka mitra dalam semua yang kami sediakan.',
  'We build relationships for the long term. The people we work with grow with us, harvest after harvest and catch after catch.':
    'Kami membangun hubungan untuk jangka panjang. Orang-orang yang bekerja bersama kami tumbuh bersama kami, dari panen ke panen dan dari tangkapan ke tangkapan.',
  'The skills behind our products are learned in the field and at sea, and handed down through generations. We honour that knowledge and learn from it every day.':
    'Keterampilan di balik produk kami dipelajari di ladang dan di laut, dan diwariskan turun-temurun. Kami menghormati pengetahuan itu dan belajar darinya setiap hari.',
  'Everything we supply carries the work of many hands. Each of them deserves our respect.':
    'Semua yang kami sediakan adalah hasil kerja banyak tangan. Masing-masing layak kami hormati.',
  'It starts with the plant and the place it grows. Soil, climate and care shape the character of an ingredient long before harvest.':
    'Semuanya berawal dari tanaman dan tempat tumbuhnya. Tanah, iklim, dan perawatan membentuk karakter sebuah ingredient jauh sebelum panen.',
  'Each material is gathered in its season, by growers who know when a leaf, a bud or a resin is ready.':
    'Tiap bahan dipanen pada musimnya, oleh petani yang tahu kapan daun, kuncup, atau resin sudah siap.',
  'We select each harvest for the character perfumers look for: clean, rich and true to the plant.':
    'Kami memilih tiap panen untuk karakter yang dicari perfumer: bersih, kaya, dan setia pada tanamannya.',
  'Distillation and extraction turn the raw material into essential oils, resinoids and extracts, each true to the plant it came from.':
    'Distilasi dan ekstraksi mengubah bahan baku menjadi minyak atsiri, resinoid, dan ekstrak, masing-masing setia pada tanaman asalnya.',
  'The same character in every delivery. Perfumers can build a formula on our ingredients and return to them with confidence.':
    'Karakter yang sama di setiap pengiriman. Perfumer bisa membangun formula di atas ingredient kami dan kembali memakainya dengan yakin.',
  'Each ingredient reaches the perfumer ready for the formula, wherever the fragrance is made.':
    'Tiap ingredient sampai ke perfumer dalam keadaan siap masuk formula, di mana pun fragrance itu dibuat.',
  'We stay close to the places where our ingredients grow. We know the growers, the land and the season behind each material.':
    'Kami dekat dengan tempat ingredient kami tumbuh. Kami mengenal petaninya, tanahnya, dan musim di balik tiap bahan.',
  'Resins are tapped with care for the tree, and leaves and spices are harvested in their season. The land that gives today is left ready to give again.':
    'Resin disadap dengan menjaga pohonnya, daun dan rempah dipanen pada musimnya. Tanah yang memberi hari ini tetap siap memberi lagi.',

  /* ── Media Resources ───────────────────────────────────────────────── */
  'Adhiloka Group is a family of businesses in Indonesia. It supplies natural aromatic ingredients and creates fragrances, offers live lobster and dried delicacies of the sea, and provides plastic packaging for food service and retail.':
    'Adhiloka Group adalah kelompok usaha di Indonesia. Adhiloka menyediakan bahan aromatik alami dan menciptakan fragrance, menawarkan lobster hidup dan hasil laut kering, serta menyediakan kemasan plastik untuk food service dan ritel.',
  'Our range of natural ingredients from Indonesia.': 'Rangkaian bahan alami kami dari Indonesia.',

  /* ══ News & Stories: judul, ringkasan, dan isi tiap tulisan ══════════ */
  /* Benzoin Sumatra, From Tears to Resinoid */
  'Benzoin Sumatra, From Tears to Resinoid': 'Benzoin Sumatra, dari Butir Getah ke Resinoid',
  'The character of Benzoin Sumatra, the forms it takes and where perfumers use it.': 'Karakter Benzoin Sumatra, bentuk-bentuknya, dan di mana perfumer memakainya.',
  'Two benzoins reach perfumery. Benzoin Sumatra comes from *Styrax benzoin* and *Styrax paralleloneurum*, grown in Indonesia. Benzoin Siam comes from *Styrax tonkinensis*, grown in Laos and Vietnam.':
    'Dua benzoin sampai ke dunia perfumery. Benzoin Sumatra berasal dari *Styrax benzoin* dan *Styrax paralleloneurum*, yang tumbuh di Indonesia. Benzoin Siam berasal dari *Styrax tonkinensis*, yang tumbuh di Laos dan Vietnam.',
  'They do not smell the same. Sumatra is rich in cinnamic acid and its esters, warm, spicy and balsamic with a powdery side. Siam is richer in benzoic acid, softer and closer to vanilla.':
    'Wanginya tidak sama. Sumatra kaya asam sinamat dan esternya, hangat, spicy, dan balsamic dengan sisi powdery. Siam lebih kaya asam benzoat, lebih lembut dan lebih dekat ke vanili.',
  'The resin leaves the tree as pale tears, graded in the trade by size and colour.':
    'Resin keluar dari pohon sebagai butir getah pucat, yang dalam perdagangan digolongkan menurut ukuran dan warna.',
  'Perfumery takes it as a resinoid. Our range covers solvent-free crystals, resinoids in benzyl benzoate, dipropylene glycol, diethyl phthalate, propylene glycol and ethanol, and an absolute.':
    'Perfumery memakainya sebagai resinoid. Rangkaian kami mencakup kristal bebas pelarut, resinoid dalam benzyl benzoate, dipropylene glycol, diethyl phthalate, propylene glycol, dan etanol, serta absolute.',
  'Benzoin Sumatra is a base note and a fixative. It holds the lighter notes of a formula in place and brings warmth to amber, oriental, spicy and floral-balsamic accords.':
    'Benzoin Sumatra adalah base note dan fixative. Ia menahan nota-nota ringan dalam formula dan memberi kehangatan pada accord amber, oriental, spicy, dan floral-balsamic.',
  'Beyond fine fragrance it scents soaps, shampoos, lotions and home fragrance, and it remains one of the classic materials of incense.':
    'Di luar fine fragrance, benzoin mengharumkan sabun, sampo, losion, dan pewangi ruangan, dan tetap menjadi salah satu bahan klasik dupa.',

  /* Benzoin, Tapped From Living Trees */
  'Benzoin, Tapped From Living Trees': 'Benzoin (Kemenyan), Disadap dari Pohon Hidup',
  'A warm, balsamic resin that has scented incense and perfume for centuries.': 'Resin hangat dan balsamic yang telah mengharumkan dupa dan parfum selama berabad-abad.',
  'Benzoin forms where the bark of a *Styrax* tree is carefully cut. The tree seals the cut with a pale resin that slowly hardens into tears.':
    'Benzoin, di Indonesia disebut kemenyan, terbentuk di tempat kulit pohon *Styrax* disayat dengan hati-hati. Pohon menutup sayatan itu dengan resin pucat yang perlahan mengeras menjadi butir-butir getah.',
  'Its scent is warm and sweet, with hints of vanilla and balsam. In perfumery it softens and fixes amber, oriental and gourmand accords.':
    'Wanginya hangat dan manis, dengan sentuhan vanili dan balsam. Dalam perfumery, benzoin melembutkan dan mengikat accord amber, oriental, dan gourmand.',
  'The tears are gathered by hand and sorted by colour and size before they are prepared for perfumery.':
    'Butir getah dikumpulkan dengan tangan dan disortir menurut warna dan ukuran sebelum disiapkan untuk perfumery.',

  /* Clear Bags for Food */
  'Clear Bags for Food: OPP, Zipper and Vacuum': 'Plastik Bening untuk Makanan: OPP, Zipper, Vakum',
  'OPP, zipper and vacuum bags, and what each is used for.': 'Plastik OPP, zipper, dan vakum, dan kegunaannya masing-masing.',
  'A clear bag shows the food and keeps it fresh.': 'Plastik bening memperlihatkan makanan dan menjaganya tetap segar.',
  'OPP bags are crisp and glass-clear. They wrap bread, cookies and dry goods, plain or with a self-seal strip.':
    'Plastik OPP kaku dan sebening kaca. Dipakai membungkus roti, kue kering, dan makanan kering, polos atau dengan perekat.',
  'Zipper bags open and close again. They hold portions, snacks and cut fruit. They go into the freezer.':
    'Plastik zipper (klip) bisa dibuka dan ditutup lagi. Cocok untuk porsi, camilan, dan buah potong, dan bisa masuk freezer.',
  'Vacuum bags are made for the sealer. With the air drawn out, meat and seafood keep longer, chilled or frozen.':
    'Plastik vakum dibuat untuk mesin sealer. Dengan udara disedot keluar, daging dan seafood lebih awet, dingin maupun beku.',

  /* Dried Abalone, a Short Guide */
  'Dried Abalone, a Short Guide': 'Abalon Kering, Panduan Singkat',
  'A shellfish dried for the slow-braised dishes of the celebration table.': 'Kerang yang dikeringkan untuk masakan tim di meja perayaan.',
  'Abalone is a sea snail. It lives pressed to the rock under a single ear-shaped shell lined with mother-of-pearl, and the part that is eaten is its broad, muscular foot.':
    'Abalon adalah siput laut. Ia hidup menempel di batu di bawah satu cangkang berbentuk telinga yang berlapis mutiara, dan bagian yang dimakan adalah kakinya yang lebar dan berotot.',
  'Drying concentrates its flavour and gives it a firm, dense bite.': 'Pengeringan memekatkan rasanya dan memberinya gigitan yang padat.',
  'In the kitchen it is soaked until it softens, then braised slowly until tender. It is served whole as a centrepiece or sliced into soups and festive platters.':
    'Di dapur, abalon direndam sampai lunak, lalu ditim perlahan sampai empuk. Disajikan utuh sebagai hidangan utama atau diiris ke dalam sup dan hidangan perayaan.',
  'Dried abalone is sold by count. The fewer the pieces to the kilo, the larger the abalone and the higher its value.':
    'Abalon kering dijual menurut jumlah ekor per kilo. Makin sedikit ekornya, makin besar abalonnya dan makin tinggi nilainya.',
  'Donkey’s ear abalone (*Haliotis asinina*) is long and oval. Bali abalone (*Haliotis squamata*) is rounder.':
    'Abalon mata tujuh (*Haliotis asinina*) lonjong memanjang. Abalon Bali (*Haliotis squamata*) lebih bulat.',

  /* The Dried Treasures of the Lunar New Year Table */
  'The Dried Treasures of the Lunar New Year Table': 'Hidangan Kering Istimewa di Meja Imlek',
  'Sea cucumber, fish maw and abalone, and the dishes that bring them together.': 'Teripang, fish maw, dan abalon, dan hidangan yang mempertemukan ketiganya.',
  'The reunion dinner on the eve of the Lunar New Year gathers the family around the table, and the most prized dishes of the year are saved for it.':
    'Makan malam reuni di malam Tahun Baru Imlek mengumpulkan keluarga di satu meja, dan hidangan paling istimewa sepanjang tahun disimpan untuk malam itu.',
  'Sea cucumber, fish maw and abalone are soaked for days and cooked slowly.': 'Teripang, fish maw, dan abalon direndam berhari-hari dan dimasak perlahan.',
  'Poon choi layers them in one great basin, to be shared from the centre of the table. Buddha Jumps Over the Wall simmers them for hours in a rich stock.':
    'Poon choi menyusun semuanya berlapis dalam satu baskom besar, untuk dinikmati bersama dari tengah meja. Buddha Jumps Over the Wall merebusnya berjam-jam dalam kaldu yang kaya.',
  'On their own they are slow-braised, or served in a clear broth.': 'Disajikan sendiri-sendiri, ketiganya ditim perlahan atau dihidangkan dalam kuah bening.',

  /* From Raw Material to Fragrance */
  'From Raw Material to Fragrance': 'Dari Bahan Baku Menjadi Parfum',
  'How a natural ingredient finds its place in a perfume, from the first sample to the final formula.':
    'Bagaimana sebuah bahan alami menemukan tempatnya dalam parfum, dari sampel pertama sampai formula akhir.',
  "A natural ingredient begins its life in perfumery as a small sample on a perfumer's bench.":
    'Sebuah bahan alami memulai hidupnya di perfumery sebagai sampel kecil di meja perfumer.',
  'There it is smelled, studied and tried alongside other materials, to find the role it plays best: a bright opening, a warm heart or a lasting base.':
    'Di sana ia dicium, dipelajari, dan dicoba bersama bahan lain, untuk menemukan peran terbaiknya: pembuka yang cerah, heart yang hangat, atau base yang tahan lama.',
  'Our own perfumery follows the same path, working with the materials we supply to understand them from the inside of a formula.':
    'Perfumery kami menempuh jalan yang sama, bekerja dengan bahan yang kami sediakan untuk memahaminya dari dalam formula.',

  /* How to Soak Dried Sea Cucumber */
  'How to Soak Dried Sea Cucumber': 'Cara Merendam Teripang Kering',
  'Dried sea cucumber is bought for what it becomes in water.': 'Teripang kering dibeli untuk apa jadinya setelah direndam.',
  'Before cooking, dried sea cucumber is soaked and simmered until soft and springy.': 'Sebelum dimasak, teripang kering direndam dan direbus perlahan sampai lunak dan kenyal.',
  'Start with clean, cold water. Soak for one to two days in the refrigerator and change the water every day.':
    'Mulai dengan air bersih yang dingin. Rendam satu sampai dua hari di kulkas dan ganti airnya setiap hari.',
  'Slit the body, then rinse away the sand and the chalky ring at the mouth.': 'Belah badannya, lalu bilas pasir dan cincin kapur di bagian mulutnya.',
  'Simmer gently for twenty to thirty minutes and leave it to cool in the water. Repeat the soak and the simmer until it is tender through.':
    'Rebus dengan api kecil dua puluh sampai tiga puluh menit dan biarkan dingin di dalam airnya. Ulangi rendam dan rebus sampai empuk merata.',
  'Sea cucumber dried without salt swells more than salted sea cucumber, and it needs fewer changes of water.':
    'Teripang yang dikeringkan tanpa garam mengembang lebih besar daripada teripang asin, dan perlu lebih sedikit ganti air.',

  /* Our Ingredient Catalog, Now Online */
  'Our Ingredient Catalog, Now Online': 'Katalog Bahan Kami Kini Online',
  'Every Adhiloka ingredient, with its scent and the products we make from it, now in one place.':
    'Semua ingredient Adhiloka, dengan wanginya dan produk yang kami buat darinya, kini di satu tempat.',
  'Our ingredient catalog is now online. Each ingredient has its own page, with its scent, its place in perfumery and the products we make from it.':
    'Katalog ingredient kami kini online. Tiap ingredient punya halamannya sendiri, dengan wanginya, perannya dalam perfumery, dan produk yang kami buat darinya.',
  'Perfumers and buyers can search by name, product code or scent.': 'Perfumer dan buyer bisa mencari menurut nama, kode produk, atau wangi.',
  'A PDF edition of the catalog is available to download.': 'Edisi PDF katalognya bisa diunduh.',

  /* Patchouli, From Leaf to Oil */
  'Patchouli, From Leaf to Oil': 'Nilam, dari Daun Menjadi Minyak',
  'One of the few essential oils that grows better with age, and a base note perfumers return to again and again.':
    'Salah satu dari sedikit minyak atsiri yang makin baik seiring usia, dan base note yang selalu dicari perfumer.',
  'Patchouli begins in the leaf. The leaves are harvested, dried and left to rest before they go to the still.':
    'Nilam (patchouli) bermula dari daun. Daunnya dipanen, dikeringkan, dan didiamkan sebelum masuk ketel suling.',
  'Distillation draws out a dark, earthy oil with a sweet, woody depth. With time its rough edges soften and the character rounds out.':
    'Penyulingan menghasilkan minyak gelap dan earthy dengan kedalaman yang manis dan woody. Seiring waktu, sisi kasarnya melunak dan karakternya membulat.',
  'Perfumers use it to anchor chypre, woody and oriental accords, where a little goes a long way.':
    'Perfumer memakainya sebagai jangkar accord chypre, woody, dan oriental, dan sedikit saja sudah terasa.',

  /* PP, PET or OPS */
  'PP, PET or OPS: Choosing a Food Container': 'PP, PET, atau OPS: Memilih Wadah Makanan',
  'Most takeaway containers are made of PP, PET or OPS. Each suits a different dish.':
    'Kebanyakan wadah takeaway terbuat dari PP, PET, atau OPS. Masing-masing cocok untuk hidangan yang berbeda.',
  'PP carries hot rice, soups and sauces, and it is the one to choose for the microwave. It comes translucent, white or black.':
    'PP dipakai untuk nasi panas, sup, dan saus, dan inilah pilihan untuk microwave. Tersedia bening buram, putih, atau hitam.',
  'PET is as clear as glass. It suits cold dishes, salads and iced drinks.': 'PET sebening kaca. Cocok untuk hidangan dingin, salad, dan minuman es.',
  'OPS is clear and crisp, the familiar hinged box for cakes, pastries and sushi. It is kept away from heat.':
    'OPS bening dan kaku, kotak bertutup engsel (mika) yang biasa dipakai untuk kue, pastry, dan sushi. Dijauhkan dari panas.',

  /* Sea Cucumber by Name */
  'Sea Cucumber by Name': 'Nama-Nama Dagang Teripang',
  'The trade names of dried sea cucumber and the species behind them.': 'Nama dagang teripang kering dan spesies di baliknya.',
  'Dried sea cucumber is sold under trade names, and one name can cover more than one species. The scientific name settles which animal is meant.':
    'Teripang kering dijual dengan nama dagang, dan satu nama bisa mencakup lebih dari satu spesies. Nama ilmiahnya yang memastikan hewan mana yang dimaksud.',
  'Sandfish (*Holothuria scabra*) is the best known of the tropical kinds. Its chalky skin is rubbed clean after boiling, which gives it a smooth grey body and its Indonesian name, teripang gosok.':
    'Teripang pasir (*Holothuria scabra*), sandfish, paling dikenal di antara jenis tropis. Kulitnya yang berkapur digosok bersih setelah direbus, jadi badannya abu-abu halus, dan dari situ nama dagangnya: teripang gosok.',
  'Curryfish (*Stichopus herrmanni*), or teripang gamat, is large and soft, with ochre skin.':
    'Teripang gamat (*Stichopus herrmanni*), curryfish, besar dan lunak, dengan kulit kuning kecokelatan.',
  'Blackfish (*Actinopyga miliaris*) and stonefish (*Actinopyga lecanora*) are dark, round and compact. Buyers look for a full, round shape.':
    'Teripang lotong (*Actinopyga miliaris*) dan teripang batu (*Actinopyga lecanora*) gelap, bulat, dan padat. Pembeli mencari bentuk yang penuh dan bulat.',
  'Spiky sea cucumber (*Stichopus horrens*), or teripang duri, keeps its natural spikes after drying.':
    'Teripang duri (*Stichopus horrens*), dikenal juga sebagai gondrong, tetap berduri setelah dikeringkan.',
  'Value follows the species, the size and the care taken in drying.': 'Nilainya mengikuti spesies, ukuran, dan ketelitian pengeringannya.',

  /* Sea Cucumber in the Kitchen */
  'Sea Cucumber in the Kitchen': 'Teripang di Dapur',
  'How the kitchen cooks and serves sea cucumber.': 'Cara dapur memasak dan menyajikan teripang.',
  'Sea cucumber is judged by its texture. Well soaked, it is soft and springy, and it holds its shape through a long braise.':
    'Teripang dinilai dari teksturnya. Bila direndam dengan baik, teripang lunak dan kenyal, dan bentuknya bertahan sepanjang proses tim yang lama.',
  'Its own flavour is mild. It takes up the stock, the soy and the mushrooms it is cooked with.':
    'Rasanya sendiri ringan. Teripang menyerap kaldu, kecap, dan jamur yang dimasak bersamanya.',
  'The classic dish is the braise, with mushrooms and greens in a glossy sauce. It is also simmered in a rich golden broth, or sliced into soups.':
    'Hidangan klasiknya teripang tim, dengan jamur dan sayuran hijau dalam saus yang mengilap. Teripang juga direbus dalam kaldu keemasan yang kaya, atau diiris ke dalam sup.',
  'Large sea cucumber is served whole, one to a guest, at banquets. Smaller sizes go into shared dishes.':
    'Teripang besar disajikan utuh, satu untuk tiap tamu, di perjamuan. Ukuran yang lebih kecil masuk ke hidangan bersama.',

  /* Signs of a Lively Lobster */
  'Signs of a Lively Lobster': 'Ciri Lobster Hidup yang Segar',
  'What to look for in a live spiny lobster.': 'Yang perlu diperhatikan pada lobster laut hidup.',
  'Spiny lobster is at its best alive. It is kept in seawater until the moment it is cooked.':
    'Lobster laut paling nikmat dalam keadaan hidup. Lobster dijaga dalam air laut sampai saat dimasak.',
  'A lively lobster moves its legs and antennae when lifted and holds its tail curled beneath it. Its shell is hard, and its legs and antennae are complete.':
    'Lobster yang segar menggerakkan kaki dan antenanya saat diangkat dan melipat ekornya ke bawah. Cangkangnya keras, kaki dan antenanya lengkap.',

  /* Spiny Lobster on the Table */
  'Spiny Lobster on the Table': 'Lobster di Meja Makan',
  'Steamed, grilled, baked or simmered: the ways a spiny lobster is served.': 'Dikukus, dibakar, dipanggang, atau direbus: cara lobster disajikan.',
  'Spiny lobster has sweet, firm meat in the tail, and the kitchen keeps its cooking simple.':
    'Lobster laut punya daging ekor yang manis dan padat, dan dapur memasaknya dengan sederhana.',
  'Steaming keeps the meat sweet and clean, with ginger and spring onion or a light soy.':
    'Dikukus, dagingnya tetap manis dan bersih, dengan jahe dan daun bawang atau kecap asin ringan.',
  'Grilling over charcoal adds smoke, and a brush of butter and garlic.': 'Dibakar di atas arang, ia mendapat aroma asap, dengan olesan mentega dan bawang putih.',
  'Baked with cheese, it is a favourite of the banquet table.': 'Dipanggang dengan keju, lobster jadi favorit meja perjamuan.',
  'The head and shell go into the pot for a rich stock, and the stock becomes porridge or noodles.':
    'Kepala dan cangkangnya masuk panci untuk kaldu yang kaya, dan kaldunya menjadi bubur atau mi.',

  /* Spiny Lobster: Pearl, Sand, Bamboo and Batik */
  'Spiny Lobster: Pearl, Sand, Bamboo and Batik': 'Lobster Mutiara, Pasir, Bambu, dan Batik',
  'Four tropical spiny lobsters of Indonesian waters, and how to tell them apart.': 'Empat lobster laut tropis dari perairan Indonesia, dan cara membedakannya.',
  'Tropical spiny lobsters have no claws. They carry two long antennae and a patterned shell, and each kind has markings of its own.':
    'Lobster laut tropis tidak bercapit. Ia punya dua antena panjang dan cangkang bercorak, dan tiap jenis punya coraknya sendiri.',
  'Pearl lobster (*Panulirus ornatus*) is the largest. Its shell is blue-green and patterned, and its legs are banded dark and cream.':
    'Lobster mutiara (*Panulirus ornatus*) paling besar. Cangkangnya biru kehijauan dan bercorak, kakinya belang gelap dan krem.',
  'Sand lobster (*Panulirus homarus*) is olive green to brown, with fine white spots and scalloped grooves across the tail.':
    'Lobster pasir (*Panulirus homarus*) hijau zaitun sampai cokelat, dengan bintik putih halus dan alur bergerigi melintang di ekornya.',
  'Bamboo lobster (*Panulirus versicolor*) is dark green-blue with white and black markings. A white band crosses each segment of the tail, the legs are striped along their length and the antennae are pink at the base.':
    'Lobster bambu (*Panulirus versicolor*) hijau kebiruan gelap dengan corak putih dan hitam. Tiap ruas ekornya dilintasi garis putih, kakinya bergaris memanjang, dan pangkal antenanya merah muda.',
  'Batik lobster (*Panulirus longipes*) is dark reddish brown and covered in white spots.':
    'Lobster batik (*Panulirus longipes*) cokelat kemerahan gelap dan penuh bintik putih.',

  /* The Rhythm of the Harvest */
  'The Rhythm of the Harvest': 'Irama Panen',
  'Every natural ingredient follows the seasons, and timing matters as much as care.': 'Setiap bahan alami mengikuti musim, dan waktu sama pentingnya dengan perawatan.',
  'Each natural ingredient follows its own season, set by rain, sun and the life of the plant.':
    'Tiap bahan alami mengikuti musimnya sendiri, yang ditentukan hujan, matahari, dan hidup tanamannya.',
  'Knowing when to gather a leaf, a seed or a resin is knowledge passed between growers, and it shapes the character of what we receive.':
    'Tahu kapan memetik daun, biji, atau resin adalah pengetahuan yang diteruskan antarpetani, dan itu membentuk karakter bahan yang kami terima.',
  'We follow those seasons alongside them, year after year.': 'Kami mengikuti musim itu bersama mereka, tahun demi tahun.',

  /* What Is Fish Maw? */
  'What Is Fish Maw?': 'Apa Itu Fish Maw (Hupio)?',
  'The dried swim bladder of fish, valued for a soft, silky texture that soaks up a good broth.':
    'Gelembung renang ikan yang dikeringkan, dihargai untuk teksturnya yang lembut dan halus dan menyerap kaldu.',
  'Fish maw is the swim bladder of a fish, the organ that keeps it afloat. It is cleaned and dried, and sold as flat sheets or tubes.':
    'Fish maw adalah gelembung renang ikan, organ yang membuatnya mengapung. Fish maw dibersihkan dan dikeringkan, lalu dijual berbentuk lembaran pipih atau tabung.',
  'In Chinese cooking it goes into soups, braises and stews. Its own taste is mild. Once soaked it turns soft and silky and takes up the flavour of the broth.':
    'Dalam masakan Tionghoa, fish maw masuk ke sup, masakan tim, dan semur. Rasanya sendiri ringan. Setelah direndam, fish maw menjadi lembut dan halus dan menyerap rasa kaldunya.',
  'Fish maw is almost all protein, most of it collagen, with very little fat.': 'Fish maw hampir seluruhnya protein, sebagian besar kolagen, dengan sangat sedikit lemak.',
  'A good fish maw is thick, golden and fully dry. It is clean, free of stains, never sticky and carries no fishy smell. Larger and thicker pieces are prized, and maw that has been kept for some years is valued above the new.':
    'Fish maw yang baik tebal, keemasan, dan kering sempurna. Bersih, bebas noda, tidak lengket, dan tidak berbau amis. Potongan yang lebih besar dan tebal lebih dihargai, dan fish maw yang sudah disimpan beberapa tahun dinilai lebih tinggi daripada yang baru.',
  'Fish maw is named after the fish it comes from. Croaker, barramundi and sea catfish are among the kinds in our range.':
    'Fish maw dinamai menurut ikan asalnya. Gulama, kakap putih, dan manyung termasuk jenis yang kami sediakan.',

  /* What Is Sea Cucumber? */
  'What Is Sea Cucumber?': 'Apa Itu Teripang (Haisom)?',
  'A soft-bodied animal of the seabed, dried and prized in Chinese cooking for its texture.':
    'Hewan bertubuh lunak dari dasar laut, dikeringkan dan dihargai dalam masakan Tionghoa untuk teksturnya.',
  'Sea cucumber is a marine animal, a relative of the starfish and the sea urchin. It lives on the seabed, on sand, seagrass and reef, where it feeds on the sediment.':
    'Teripang adalah hewan laut, kerabat bintang laut dan bulu babi. Teripang hidup di dasar laut, di pasir, padang lamun, dan karang, dan makan dari sedimennya.',
  'The part that is eaten is the body wall, a thick layer rich in collagen. Fresh, it is mostly water.':
    'Bagian yang dimakan adalah dinding tubuhnya, lapisan tebal yang kaya kolagen. Dalam keadaan segar, sebagian besar isinya air.',
  'For the kitchen it is gutted, boiled and dried until hard as stone. In this form it is known as bêche-de-mer or trepang, hai shen in Chinese cooking and haisom in Indonesia.':
    'Untuk dapur, teripang dibuang isi perutnya, direbus, dan dikeringkan sampai sekeras batu. Dalam bentuk ini teripang dikenal sebagai bêche-de-mer atau trepang, hai shen dalam masakan Tionghoa, dan haisom di Indonesia.',
  'Soaked again, it swells to several times its dried size and turns tender and springy. Its taste is mild, and it takes on the flavour of the stock or sauce it is cooked in.':
    'Direndam lagi, teripang mengembang beberapa kali ukuran keringnya dan menjadi empuk dan kenyal. Rasanya ringan, dan teripang menyerap rasa kaldu atau saus yang dimasak bersamanya.',
  'It is high in protein and low in fat.': 'Teripang tinggi protein dan rendah lemak.',

  /* Where Our Ingredients Begin */
  'Where Our Ingredients Begin': 'Tempat Bahan Kami Bermula',
  'A look at the forests, fields and growers behind the natural materials we bring to perfumery.':
    'Sekilas tentang hutan, ladang, dan petani di balik bahan alami yang kami bawa ke perfumery.',
  'Every ingredient we offer starts long before it reaches a laboratory. It begins with a tree, a field or a leaf, and with the people who know how to look after them.':
    'Setiap ingredient yang kami tawarkan bermula jauh sebelum sampai di laboratorium. Ia bermula dari sebatang pohon, sebidang ladang, atau sehelai daun, dan dari orang-orang yang tahu cara merawatnya.',
  "Indonesia's islands are home to some of the most familiar materials in perfumery: resins, woods, roots, leaves and spices. Each comes from its own landscape, with its own season.":
    'Kepulauan Indonesia adalah rumah bagi beberapa bahan yang paling dikenal dalam perfumery: resin, kayu, akar, daun, dan rempah. Masing-masing berasal dari bentang alamnya sendiri, dengan musimnya sendiri.',
  'We work close to that source, and what reaches the perfumer still carries the character of where it grew.':
    'Kami bekerja dekat dengan sumber itu, dan apa yang sampai ke perfumer masih membawa karakter tempat tumbuhnya.',
};
