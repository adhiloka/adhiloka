import type { ImageMetadata } from 'astro';

import heroStillHall from '../assets/images/hero-still-hall.jpg';
import heroBenzoinTears from '../assets/images/hero-benzoin-tears.jpg';
import heroAgroforest from '../assets/images/hero-agroforest.jpg';
import heroPoster from '../assets/images/hero-poster.png';
import materialBenzoin from '../assets/images/material-benzoin.jpg';
import materialPatchouli from '../assets/images/material-patchouli.png';
import materialNutmeg from '../assets/images/material-nutmeg.jpg';
import materialGinger from '../assets/images/material-ginger.jpg';
import purposeGenerations from '../assets/images/purpose-generations.jpg';
import aboutTable from '../assets/images/pexels-gabby-k-5876531.jpg';
import aboutChick from '../assets/images/pexels-lukas-kaufmann-2160154225-37752061.jpg';
import fragranceResin from '../assets/images/fragrance-resin.jpg';
import fragrancePetal from '../assets/images/fragrance-petal.jpg';
import fragranceBloom from '../assets/images/fragrance-bloom.jpg';

/* Foto stok dari stock-photos/ (Pexels/Unsplash, bebas atribusi), dipasang 12 Nov 2026. */
import rainforestSunbeams from '../assets/images/rainforest-sunbeams.jpg';
import rainforestAerial from '../assets/images/rainforest-aerial.jpg';
import canopyFromBelow from '../assets/images/canopy-from-below.jpg';
import mistyHills from '../assets/images/misty-hills.jpg';
import teaHillsDusk from '../assets/images/tea-hills-dusk.jpg';
import riceTerraces from '../assets/images/rice-terraces.jpg';
import ricePlanting from '../assets/images/rice-planting.jpg';
import jungleStream from '../assets/images/jungle-stream.jpg';
import resinOnBark from '../assets/images/resin-on-bark.jpg';
import resinPieces from '../assets/images/resin-pieces.jpg';
import resinBowl from '../assets/images/resin-bowl.jpg';
import cinnamonSticks from '../assets/images/cinnamon-sticks.jpg';
import cinnamonQuills from '../assets/images/cinnamon-quills.jpg';
import heroRoseDew from '../assets/images/hero-rose-dew.jpg';
import heroTerracesValley from '../assets/images/hero-terraces-valley.jpg';
import heroExtractionRig from '../assets/images/hero-extraction-rig.jpg';
import heroPerfumerBlending from '../assets/images/hero-perfumer-blending.jpg';
import heroTeaHills from '../assets/images/hero-tea-hills.jpg';
import heroGreenTerraces from '../assets/images/hero-green-terraces.jpg';
import heroWomanGoldenLight from '../assets/images/hero-woman-golden-light.jpg';
import heroHandsPeppercorns from '../assets/images/hero-hands-peppercorns.jpg';
import heroSmellingFlowers from '../assets/images/hero-smelling-flowers.jpg';
import heroFarmerLychees from '../assets/images/hero-farmer-lychees.jpg';
import heroMistyTerraces from '../assets/images/hero-misty-terraces.jpg';
import heroSmellingVial from '../assets/images/hero-smelling-vial.jpg';
import heroBlossomGolden from '../assets/images/hero-blossom-golden.jpg';
import heroHandsSeedling from '../assets/images/hero-hands-seedling.jpg';
import clovesDried from '../assets/images/cloves-dried.jpg';
import clovesInHand from '../assets/images/cloves-in-hand.jpg';
import clovesSorting from '../assets/images/cloves-sorting.jpg';
import nutmegMace from '../assets/images/nutmeg-mace.jpg';
import nutmegOnTree from '../assets/images/nutmeg-on-tree.jpg';
import grassBlades from '../assets/images/grass-blades.jpg';
import spicesSpoons from '../assets/images/spices-spoons.jpg';
import whiteBlossom from '../assets/images/white-blossom.jpg';
import perfumerDropper from '../assets/images/perfumer-dropper.jpg';
import perfumeWorkshop from '../assets/images/perfume-workshop.jpg';
import vialsDriedFlowers from '../assets/images/vials-dried-flowers.jpg';
import smellingFlowers from '../assets/images/smelling-flowers.jpg';
import amberBottles from '../assets/images/amber-bottles.jpg';
import amberDropper from '../assets/images/amber-dropper.jpg';
import amberBottleShelf from '../assets/images/amber-bottle-shelf.jpg';
import labFlashPoint from '../assets/images/lab-flash-point.jpg';
import copperStill from '../assets/images/copper-still.jpg';
import stillFire from '../assets/images/still-fire.jpg';
import cargoShip from '../assets/images/cargo-ship.jpg';
import burlapSacks from '../assets/images/burlap-sacks.jpg';

/* Pengganti foto yang salah isi, 13 Nov 2026; nilam dan akar wangi diganti lagi
   27 Des 2026 dengan foto CC0. */
import patchouliLeaves from '../assets/images/patchouli-leaves.jpg';
import vetiverClump from '../assets/images/vetiver-clump.jpg';
import labVials from '../assets/images/lab-vials.jpg';
import harvestSorting from '../assets/images/harvest-sorting.jpg';

/* Hero beranda, 13 Nov 2026 (pemilik: foto Our Expertise tidak profesional,
   foto The Source Collection kurang menarik). Pexels, bebas atribusi. */
import botanicalJars from '../assets/images/botanical-jars.jpg';
import spiceBox from '../assets/images/spice-box.jpg';
import labelledBottles from '../assets/images/labelled-bottles.jpg';

/* Foto bahan katalog, 13 Nov 2026 (stock-photos/). Sejak 27 Des 2026 semua foto
   bahan yang dipakai bebas kredit (Pexels, Unsplash, Pixabay, CC0). */
import blackPeppercorns from '../assets/images/black-peppercorns.jpg';
import whitePeppercorn from '../assets/images/white-peppercorn.jpg';
import fenugreekSeeds from '../assets/images/fenugreek-seeds.jpg';
import turmericRoots from '../assets/images/turmeric-roots.jpg';
import betelLeaves from '../assets/images/betel-leaves.jpg';
import basilPlant from '../assets/images/basil-plant.jpg';
import teaLeaves from '../assets/images/tea-leaves.jpg';
import coffeeCherries from '../assets/images/coffee-cherries.jpg';
import coffeeRoasted from '../assets/images/coffee-roasted.jpg';
import cocoaBeans from '../assets/images/cocoa-beans.jpg';
import tamarindPods from '../assets/images/tamarind-pods.jpg';
import vanillaBeans from '../assets/images/vanilla-beans.jpg';
import vanillaBeansWhite from '../assets/images/vanilla-beans-white.jpg';
import jasmineGrandiflorumFlowers from '../assets/images/jasmine-grandiflorum-flowers.jpg';
import jasmineSambac from '../assets/images/jasmine-sambac.jpg';
import lavenderFlowers from '../assets/images/lavender-flowers.jpg';
import roseBush from '../assets/images/rose-bush.jpg';
import cardamomPods from '../assets/images/cardamom-pods.jpg';
import corianderSeeds from '../assets/images/coriander-seeds.jpg';
import sandalwoodChips from '../assets/images/sandalwood-chips.jpg';
import lemongrassField from '../assets/images/lemongrass-field.jpg';
import gingerFresh from '../assets/images/ginger-fresh.jpg';
import gingerRoots from '../assets/images/ginger-roots.jpg';
import driedBark from '../assets/images/dried-bark.jpg';
import cubebVine from '../assets/images/cubeb-vine.jpg';
import canangaFlowers from '../assets/images/cananga-flowers.jpg';
import ylangFlowers from '../assets/images/ylang-flowers.jpg';
import citronellaGrass from '../assets/images/citronella-grass.jpg';
import kencurDried from '../assets/images/kencur-dried.jpg';
import temulawakPlant from '../assets/images/temulawak-plant.jpg';
import rhubarbPlant from '../assets/images/rhubarb-plant.jpg';
import cajeputTree from '../assets/images/cajeput-tree.jpg';
import homalomenaPlant from '../assets/images/homalomena-plant.jpg';
import dipterocarpTree from '../assets/images/dipterocarp-tree.jpg';
/* 13 Nov 2026 (koreksi pemilik): enam foto bahan yang salah atau amatir diganti. */
import whitePepperBowl from '../assets/images/white-pepper-bowl.jpg';
import fenugreekJar from '../assets/images/fenugreek-jar.jpg';
import goldenSap from '../assets/images/golden-sap.jpg';
import cubebDried from '../assets/images/cubeb-dried.jpg';
import homalomenaLeaves from '../assets/images/homalomena-leaves.jpg';
/* 27 Des 2026: foto bahan yang diperbarui bersama katalog PDF. */
import roseDamask from '../assets/images/rose-damask.jpg';
import lavenderSpikes from '../assets/images/lavender-spikes.jpg';
import lemongrassStalks from '../assets/images/lemongrass-stalks.jpg';
import coffeeCherriesBranch from '../assets/images/coffee-cherries-branch.jpg';
import cajeputFlowers from '../assets/images/cajeput-flowers.jpg';
import dipterocarpusFruits from '../assets/images/dipterocarpus-fruits.jpg';
import redGingerRhizomes from '../assets/images/red-ginger-rhizomes.jpg';
import reedDiffuserHome from '../assets/images/reed-diffuser-home.jpg';
import pepperHarvestHands from '../assets/images/pepper-harvest-hands.jpg';
import taggedSampleBottles from '../assets/images/tagged-sample-bottles.jpg';
import chiliSacks from '../assets/images/chili-sacks.jpg';
import seedSpoons from '../assets/images/seed-spoons.jpg';
import labWomanHall from '../assets/images/lab-woman-hall.jpg';
import hillsLakeView from '../assets/images/hills-lake-view.jpg';
import farmersStanding from '../assets/images/farmers-standing.jpg';
import greenHillsTea from '../assets/images/green-hills-tea.jpg';
import plantationRows from '../assets/images/plantation-rows.jpg';
import terracesMist from '../assets/images/terraces-mist.jpg';
import labTechnician from '../assets/images/lab-technician.jpg';
import labBalanceFlask from '../assets/images/lab-balance-flask.jpg';
import labScientistVial from '../assets/images/lab-scientist-vial.jpg';
import labGlassware from '../assets/images/lab-glassware.jpg';
import oilOnPalm from '../assets/images/oil-on-palm.jpg';
import brownBottlesClose from '../assets/images/brown-bottles-close.jpg';
import spiceMarketTrays from '../assets/images/spice-market-trays.jpg';
import clovesScattered from '../assets/images/cloves-scattered.jpg';
import lemongrassBasket from '../assets/images/lemongrass-basket.jpg';
import fineFragranceBottles from '../assets/images/fine-fragrance-bottles.jpg';
import deskLaptop from '../assets/images/desk-laptop.jpg';
import spiceSacks from '../assets/images/spice-sacks.jpg';
import clovesBowl from '../assets/images/cloves-bowl.jpg';
import warehouseBoxes from '../assets/images/warehouse-boxes.jpg';
import stationeryFlatlay from '../assets/images/stationery-flatlay.jpg';
import notebookPens from '../assets/images/notebook-pens.jpg';
import tobaHills from '../assets/images/toba-hills.jpg';
import jungleWaterfall from '../assets/images/jungle-waterfall.jpg';
import teaHillsMist from '../assets/images/tea-hills-mist.jpg';
import mistyPalmForest from '../assets/images/misty-palm-forest.jpg';
import growersField from '../assets/images/growers-field.jpg';
import teaPicker from '../assets/images/tea-picker.jpg';
import nutmegInHand from '../assets/images/nutmeg-in-hand.jpg';
import grainDrying from '../assets/images/grain-drying.jpg';
import farmerPortrait from '../assets/images/farmer-portrait.jpg';
import resinBarkClose from '../assets/images/resin-bark-close.jpg';
import copperDistillery from '../assets/images/copper-distillery.jpg';
import chiliPickers from '../assets/images/chili-pickers.jpg';
import starAniseMace from '../assets/images/star-anise-mace.jpg';
import herbBasket from '../assets/images/herb-basket.jpg';
import woodSlice from '../assets/images/wood-slice.jpg';
import greenLeaves from '../assets/images/green-leaves.jpg';
import cocoaPod from '../assets/images/cocoa-pod.jpg';
import temulawakRhizomes from '../assets/images/temulawak-rhizomes.jpg';
import palmarosaGrass from '../assets/images/palmarosa-grass.jpg';
import kaffirLimeLeaves from '../assets/images/kaffir-lime-leaves.jpg';
import partnerHandsCoffee from '../assets/images/partner-hands-coffee.jpg';
import contactPhoneCall from '../assets/images/contact-phone-call.jpg';
import footerLeaves from '../assets/images/footer-leaves.jpg';
// Situs grup, 26 Nov 2026: lini Seafood dan Plastics & Packaging.
import bizOverview from '../assets/images/biz-overview.jpg';
import lineSeafood from '../assets/images/line-seafood.jpg';
import linePackaging from '../assets/images/line-packaging.jpg';
import groupQuote from '../assets/images/group-quote.jpg';
import aboutSea from '../assets/images/about-sea.jpg';
import sustainSea from '../assets/images/sustain-sea.jpg';
import sustainMaterials from '../assets/images/sustain-materials.jpg';
import aboutPlastics from '../assets/images/about-plastics.jpg';
import pkProducts from '../assets/images/pk-products.jpg';
import pkGrades from '../assets/images/pk-grades.jpg';
import pkLdpe from '../assets/images/pk-ldpe.jpg';
import pkLldpe from '../assets/images/pk-lldpe.jpg';
import pkHdpe from '../assets/images/pk-hdpe.jpg';
import pkPp from '../assets/images/pk-pp.jpg';
import pkPet from '../assets/images/pk-pet.jpg';
import pkPvc from '../assets/images/pk-pvc.jpg';
import pkPs from '../assets/images/pk-ps.jpg';
import pkFilm from '../assets/images/pk-film.jpg';
import pkPouches from '../assets/images/pk-pouches.jpg';
import pkBottles from '../assets/images/pk-bottles.jpg';
import pkJars from '../assets/images/pk-jars.jpg';
import pkFood from '../assets/images/pk-food.jpg';
import pkPerfumeBottles from '../assets/images/pk-perfume-bottles.jpg';
import pkSprayers from '../assets/images/pk-sprayers.jpg';
import pkVials from '../assets/images/pk-vials.jpg';
// Katalog Fisheries dan Polymers, 27 Nov 2026.
// Foto ikan Indonesia untuk katalog Fisheries, 27 Nov 2026 (Wikimedia Commons, kredit wajib).
import fsSeaCucumber from '../assets/images/fs-sea-cucumber.jpg';
import fsFishMaw from '../assets/images/fs-fish-maw.jpg';
import fsSharkFin from '../assets/images/fs-shark-fin.jpg';
import fsPearlLobster from '../assets/images/fs-pearl-lobster.jpg';
import fsAbalone from '../assets/images/fs-abalone.jpg';
import pmCarrierBags from '../assets/images/pm-carrier-bags.jpg';
import pmClearBags from '../assets/images/pm-clear-bags.jpg';
import pmTrashBags from '../assets/images/pm-trash-bags.jpg';
import pmJumboBags from '../assets/images/pm-jumbo-bags.jpg';
import pmWovenSacks from '../assets/images/pm-woven-sacks.jpg';
// Katalog per spesies dan plastik baru, 28 Nov 2026.
import fsSandLobster from '../assets/images/fs-sand-lobster.jpg';
import fsBambooLobster from '../assets/images/fs-bamboo-lobster.jpg';
import fsBatikLobster from '../assets/images/fs-batik-lobster.jpg';
import fsScSandfish from '../assets/images/fs-sc-sandfish.jpg';
import fsScGolden from '../assets/images/fs-sc-golden.jpg';
import fsScTeatfish from '../assets/images/fs-sc-teatfish.jpg';
import fsScBlackfish from '../assets/images/fs-sc-blackfish.jpg';
import fsScStonefish from '../assets/images/fs-sc-stonefish.jpg';
import fsScCurryfish from '../assets/images/fs-sc-curryfish.jpg';
import fsFishMawBarramundi from '../assets/images/fs-fish-maw-barramundi.jpg';
import fsFishMawCatfish from '../assets/images/fs-fish-maw-catfish.jpg';
import fsAbaloneBali from '../assets/images/fs-abalone-bali.jpg';
import pmOppBags from '../assets/images/pm-opp-bags.jpg';
import pmZipperBags from '../assets/images/pm-zipper-bags.jpg';
import pmVacuumBags from '../assets/images/pm-vacuum-bags.jpg';
import pmTakeawayContainers from '../assets/images/pm-takeaway-containers.jpg';
import pmClearContainers from '../assets/images/pm-clear-containers.jpg';
import pmSauceCups from '../assets/images/pm-sauce-cups.jpg';
import pmSealableCups from '../assets/images/pm-sealable-cups.jpg';
import pmTshirtBags from '../assets/images/pm-tshirt-bags.jpg';
import pmFoodBags from '../assets/images/pm-food-bags.jpg';
import pmFoodContainers from '../assets/images/pm-food-containers.jpg';
import pmWraps from '../assets/images/pm-wraps.jpg';
/* 22 Des 2026 (pemilik: foto menu dan Join Us kurang cocok dan kurang konsisten): satu set senada
   hangat dan terang untuk Our Businesses, Media, Connect, dan kutipan beranda. */
import bizTriptych from '../assets/images/biz-triptych.jpg';
import mediaCameraGolden from '../assets/images/media-camera-golden.jpg';
import contactPhoneSmile from '../assets/images/contact-phone-bookshelf.jpg';
import careersColleagues from '../assets/images/careers-colleagues-table.jpg';
import partnerHandshake from '../assets/images/partner-handshake-close.jpg';
import quoteJarField from '../assets/images/quote-jar-field.jpg';
import socialPhoneFlowers from '../assets/images/social-phone-flowers.jpg';
/* 22 Des 2026: foto seri blog edukasi seafood (pemilik: "anggap aja ini blog"); satu foto per tulisan. */
import storySeaCucumberSeabed from '../assets/images/story-sea-cucumber-seabed.jpg';
import storySeaCucumberHand from '../assets/images/story-sea-cucumber-hand.jpg';
import storySeaCucumberBroth from '../assets/images/story-sea-cucumber-broth.jpg';
import storySeaCucumberBanquet from '../assets/images/story-sea-cucumber-banquet.jpg';
import storyLobsterTank from '../assets/images/story-lobster-tank.jpg';
import storyLobsterBananaLeaf from '../assets/images/story-lobster-banana-leaf.jpg';
import storyLobsterRocks from '../assets/images/story-lobster-rocks.jpg';
import storyFishMawSoup from '../assets/images/story-fish-maw-soup.jpg';
import storyAbaloneBraised from '../assets/images/story-abalone-braised.jpg';
import storyReunionDinner from '../assets/images/story-reunion-dinner.jpg';

/* Satu-satunya tempat berkas gambar dipetakan ke kunci yang dipakai data.
 *
 * PERINGATAN: kunci di bawah ini mewarisi nama berkas dari bundle desain, dan
 * nama itu tidak menggambarkan isi fotonya. Semuanya stok botani; tidak satu
 * pun menunjukkan pabrik, stasiun, atau orang. Yang sebenarnya terlihat:
 *
 *   hero-still-hall      mawar merah muda, makro
 *   hero-benzoin-tears   batang kayu manis / kasia
 *   hero-agroforest      anak-anak berlari di kebun berbunga — TIDAK DIPAKAI
 *   material-benzoin     tetes damar benzoin        ← satu-satunya yang cocok
 *   material-patchouli   daun hijau berbulu, berembun
 *   fragrance-petal      kelopak jingga, makro
 *   fragrance-resin      potongan rimpang kering
 *   fragrance-bloom      kembang sepatu, makro
 *   purpose-generations  dua anak berlari di padang rumput senja — TIDAK DIPAKAI sejak 14 Nov 2026; dulu
 *                        dengan pemakaiannya (pita "Our purpose")
 *   about-chick          anak ayam kuning di rumput di antara bunga buttercup
 *   about-table          tiga orang mengobrol di meja makan yang tertata —
 *                        piring, gelas anggur, hidangan. Kuncinya diberi nama
 *                        menurut isinya, bukan menurut nama berkas unduhannya.
 *
 * Sejak 12 Nov 2026 ditambah foto dari stock-photos/ (isi foto dulu, lalu
 * sumbernya). Orang di foto bukan staf/petani/pemasok Adhiloka dan damar di
 * resin-* bukan benzoin Sumatra; keterangannya dijaga netral.
 *
 *   rainforest-sunbeams  sinar matahari menembus pohon tinggi hutan hujan  [stock-photos/forest/14440966]
 *   rainforest-aerial    hutan hujan dari udara  [stock-photos/forest/7867865]
 *   canopy-from-below    tajuk pohon dilihat dari bawah  [stock-photos/forest/35459271]
 *   misty-hills          bukit hijau berkabut  [stock-photos/indonesia/37579117]
 *   tea-hills-dusk       bukit hijau di kaki gunung saat senja  [stock-photos/indonesia/31986308]
 *   rice-terraces        sawah berundak dari udara  [stock-photos/indonesia/36810327]
 *   rice-planting        orang menanam padi  [stock-photos/indonesia/unsplash-Wft59e9QNhc]
 *   jungle-stream        sungai kecil di hutan bercahaya  [stock-photos/indonesia/unsplash-Fds0AacDe90]
 *   resin-on-bark        damar amber di kulit pohon (bukan benzoin)  [stock-photos/resin/unsplash-pqY-wx1_lk0]
 *   resin-pieces         bongkah damar amber, makro (bukan benzoin)  [stock-photos/resin/unsplash-u37SOLQkxfw]
 *   resin-bowl           butir damar amber di mangkuk kayu (bukan benzoin)  [stock-photos/resin/unsplash-GpooiAnoCeE]
 *   cinnamon-sticks      batang kayu manis diikat (jenis tak diketahui)  [stock-photos/cinnamon/15486150]
 *   cinnamon-quills      tumpukan gulungan kulit kayu manis, close-up tajam, latar gelap  [stock-photos/cinnamon/beatsnoop-2eAvVfuJ64]  (standar kualitas foto pemilik)
 *   hero-rose-dew        makro mawar merah muda berembun  [stock-photos/flowers/9241044]  (standar kualitas foto pemilik)
 *   hero-terraces-valley  sawah berundak di lembah di bawah pegunungan hijau, langit biru (hero We Are Adhiloka dan halaman About)  [stock-photos/hero-2026-11-18/pexels-28938202.jpg, Pexels License]  (standar kualitas foto pemilik, 18 Nov 2026)
 *   hero-extraction-rig  close-up rangkaian alat ekstraksi kaca dan baja nirkarat di laboratorium terang (hero Our Expertise dan halaman Technology)  [stock-photos/hero-2026-11-18/pexels-10514729.jpg, Pexels License]  (standar kualitas foto pemilik, 18 Nov 2026)
 *   hero-perfumer-blending  perfumer meracik dengan pipet di botol berisi cairan amber, close-up (Fine Fragrance sejak 22 Nov 2026; bukan staf Adhiloka)  [stock-photos/hero-2026-11-18/pexels-8450352.jpg, Pexels License]  (standar kualitas foto pemilik, 18 Nov 2026)
 *   hero-tea-hills  perbukitan kebun teh hijau di bawah matahari cerah (hero The Source Collection dan Ingredient Catalog)  [stock-photos/hero-2026-11-18/pexels-6713245.jpg, Pexels License]  (standar kualitas foto pemilik, 18 Nov 2026)
 *   hero-green-terraces  sawah berundak hijau cerah di bawah langit biru (hero Growing Together dan Our Purpose)  [stock-photos/hero-2026-11-18/pexels-37432395.jpg, Pexels License]  (standar kualitas foto pemilik, 18 Nov 2026)
 *   hero-woman-golden-light  perempuan tersenyum disinari matahari sore dari belakang, latar kabur (hero We Are Adhiloka dan halaman About; bukan staf Adhiloka)  [stock-photos/hero-2026-11-21/A-woman-backlit-golden-smile-pexels-12255938.jpg, Pexels License]  (gaya dsm-firmenich, 21 Nov 2026)
 *   hero-hands-peppercorns  dua tangan menangkup lada hijau segar, latar bokeh (hero Our Expertise dan halaman Technology)  [stock-photos/hero-2026-11-21/B-hands-green-peppercorns-pexels-16238699.jpg, Pexels License]  (gaya dsm-firmenich, 21 Nov 2026)
 *   hero-smelling-flowers  pria mencium segenggam bunga kering kuning, close-up (hero Perfumery dan halaman Perfumery; bukan staf Adhiloka)  [stock-photos/hero-2026-11-21/C-man-smelling-dried-flowers-unsplash-UOT38o_Y79I.jpg, Unsplash License]  (gaya dsm-firmenich, 21 Nov 2026)
 *   hero-farmer-lychees  petani perempuan tertawa memegang tandan leci, latar kebun hijau (hero The Source Collection dan Ingredient Catalog; bukan petani Adhiloka)  [stock-photos/hero-2026-11-21/D-woman-farmer-lychees-smiling-pexels-32530102.jpg, Pexels License]  (gaya dsm-firmenich, 21 Nov 2026)
 *   hero-misty-terraces  sawah berundak keemasan dengan dua orang kecil di puncaknya, kabut tebal di lembah (hero Growing Together dan Our Purpose)  [stock-photos/hero-2026-11-21/E-misty-terraces-two-figures-pexels-34238088.jpg, Pexels License]  (gaya dsm-firmenich, 21 Nov 2026)
 *   hero-smelling-vial  perempuan memejamkan mata mencium botol kecil, cahaya jendela lembut (hero Perfumery dan halaman Perfumery; bukan staf Adhiloka)  [stock-photos/hero-2026-11-21/P-woman-smelling-vial-window-light-pexels-11401969.jpg, Pexels License]  (beranda 4 slide, 21 Nov 2026)
 *   hero-blossom-golden  kuncup bunga apel disinari matahari senja, latar keemasan (hero Ingredients dan halaman Ingredients)  [stock-photos/hero-2026-11-21/F-blossom-backlit-golden-sunset-pexels-732088.jpg, Pexels License]  (beranda 4 slide, 21 Nov 2026)
 *   hero-hands-seedling  tangan menangkup tunas di segenggam tanah, cahaya hangat (hero Sustainability dan halaman Sustainability)  [stock-photos/hero-2026-11-21/S-hands-seedling-soil-warm-pexels-12969371.jpg, Pexels License]  (beranda 4 slide, 21 Nov 2026)
 *   cloves-dried         cengkih kering, makro  [stock-photos/clove/11000777] (merahnya diturunkan ke cokelat, 27 Des 2026)
 *   cloves-in-hand       cengkih kering di telapak tangan  [stock-photos/clove/8804299]
 *   cloves-sorting       cengkih disortir di rak jemur (bukan petani Adhiloka)  [stock-photos/clove/40319393]
 *   nutmeg-mace          buah pala terbelah dengan fuli merah  [stock-photos/nutmeg/13093699] (jamur putih di latar dihapus, 27 Des 2026)
 *   nutmeg-on-tree       buah pala di pohon  [stock-photos/nutmeg/24268416]
 *   grass-blades         daun rumput tegak, makro (dipakai untuk vetiver)  [stock-photos/botanical/37969527]
 *   spices-spoons        rempah utuh di sendok kayu  [stock-photos/spices/68563]
 *   white-blossom        bunga putih, makro  [stock-photos/botanical/32316183]
 *   perfumer-dropper     perfumer meracik dengan pipet (bukan staf Adhiloka)  [stock-photos/perfumery/8450122]
 *   perfume-workshop     meja racik parfum dari atas  [stock-photos/perfumery/8450125]
 *   vials-dried-flowers  bunga kering dalam botol kaca  [stock-photos/perfumery/8450212]
 *   smelling-flowers     mencium segenggam bunga kering  [stock-photos/perfumery/unsplash-UOT38o_Y79I]
 *   amber-bottles        dua botol kaca amber  [stock-photos/perfumery/11560696]
 *   amber-dropper        minyak diteteskan ke botol amber  [stock-photos/perfumery/4021770]
 *   amber-bottle-shelf   botol amber di rak  [stock-photos/bottles/9628834]
 *   lab-flash-point      alat uji titik nyala Pensky-Martens  [stock-photos/lab/37302633]
 *   copper-still         alat suling tembaga  [stock-photos/lab/28792576]
 *   still-fire           tungku api di bawah ketel suling tradisional  [stock-photos/lab/35105788]
 *   cargo-ship           kapal kontainer di laut saat senja  [stock-photos/logistics/262353]
 *   burlap-sacks         tumpukan kain karung goni  [stock-photos/logistics/unsplash-ERB2nH1Jz3U]
 *
 * 13 Nov 2026 (pemilik: masih banyak foto yang tidak sesuai):
 *   patchouli-leaves     tanaman nilam, Pogostemon cablin  [stock-photos/botanical/patchouli-plant-daderot-DSC01147-cc0.jpg, CC0; label kebun dihapus, 27 Des 2026]
 *   vetiver-clump        rumpun akar wangi, Chrysopogon zizanioides  [stock-photos/botanical/vetiver-clump-inaturalist-739267117-cc0.jpg, CC0, 27 Des 2026]
 *   lab-vials            tangan bersarung memegang vial kaca  [stock-photos/perfumery/5922103]
 *   botanical-jars       toples kaca berisi bahan kering dan minyak kuning di meja marmer  [stock-photos/perfumery/glass-jars-botanicals-oil-8450519]
 *   spice-box            kotak kayu bersekat berisi kayu manis, jeruk kering, lada merah muda, adas bintang  [stock-photos/perfumery/29172136]
 *   labelled-bottles     tangan menata botol amber berlabel di meja marmer  [stock-photos/perfumery/8450361]
 *   harvest-sorting      TIDAK DIPAKAI sejak 13 Nov 2026: bapak tanpa baju rapi (pemilik)
 *   still-fire           TIDAK DIPAKAI sejak 13 Nov 2026: pria bertelanjang dada, tidak profesional (pemilik)
 *   harvest-sorting      petani menyortir hasil panen rimpang (bukan petani Adhiloka)  [stock-photos/markets/39932436]
 * 13 Nov 2026, foto bahan katalog baru (berkas sumber di stock-photos/):
 *   black-peppercorns  black-peppercorns-macro-8559086.jpg  [Pexels License, Frank Cone]
 *   white-peppercorn   white-peppercorn-delso.jpg  [CC BY-SA 4.0, Diego Delso]
 *   fenugreek-seeds    fenugreek-seeds-chandrakala-01.jpg  [CC BY-SA 4.0, சந்திரகலா (Chandrakala)]
 *   turmeric-roots     turmeric-roots-31346461.jpg  [Pexels License] (serat ungu dihilangkan, 27 Des 2026)
 *   betel-leaves       betel-leaves-40190512.jpg  [Pexels License]
 *   basil-plant        basil-plant-6133135.jpg  [Pexels License]
 *   tea-leaves         tea-plant-close-11669658.jpg  [Pexels License]
 *   coffee-cherries    arabica-coffee-cherries-30658799.jpg  [Pexels License]
 *   coffee-roasted     roasted-coffee-beans-30444143.jpg  [Pexels License]
 *   cocoa-beans        cocoa-beans-dry-32597040.jpg  [Pexels License]
 *   tamarind-pods      tamarind-pods-basket-11536825.jpg  [Pexels License]
 *   vanilla-beans      vanilla-beans-bundle-unsplash-fIGw-jVGy5g.jpg  [Unsplash License] (Vanilla Planifolia)
 *   vanilla-beans-white  vanilla-beans-two-white-unsplash-GA6WtJ7DtSo.jpg  [Unsplash License] (Vanilla Tahitensis; latar ditambah di atas dan bawah, 27 Des 2026)
 *   jasmine-grandiflorum-flowers  jasmine-grandiflorum-flower-and-leaves-39598411.jpg  [Pexels License] (Jasmine Grandiflorum, 27 Des 2026)
 *   jasmine-sambac     jasmine-sambac-bud-unsplash-Zqai2COyXBw.jpg  [Unsplash License] (Jasmine Sambac)
 *   lavender-flowers   lavender-bed-closeup-unsplash-bIHJ4oxQlYs.jpg  [Unsplash License] (Lavender)
 *   rose-bush          pink-roses-bush-unsplash--pldRipVgx4.jpg  [Unsplash License] (Rose)
 *   cardamom-pods      cardamom-pods-split-unsplash-bF404j83DH0.jpg  [Unsplash License] (Cardamom)
 *   coriander-seeds    coriander-seeds-bowl-unsplash-nOyjlj-dse0.jpg  [Unsplash License] (Coriander)
 *   sandalwood-chips   sandalwood-chips-unsplash-iOx1F024kXk.jpg  [Unsplash License] (Sandalwood)
 *   lemongrass-field   pexels-38004213.jpg  [Pexels License]
 *   ginger-fresh       pile-of-fresh-ginger-in-close-up-photography-7543128.jpg  [Pexels License]
 *   ginger-roots       roots-of-ginger-20234970.jpg  [Pexels License]
 *   dried-bark         dried-bark-for-herbal-tea-and-natural-remedies-36863456.jpg  [Pexels License] (dipotong ke kulit kayunya, karung dibuang, 27 Des 2026)
 *   cubeb-vine         piper-cubeba-kenraiz-kz01.jpg  [CC BY-SA 4.0, Krzysztof Ziarnek, Kenraiz]
 *   cananga-flowers    cananga-flowers-inaturalist-249495034-cc0.jpg  [CC0] (27 Des 2026)
 *   ylang-flowers      ylang-ylang-flower-cS5mycIS78Q.jpg  [Unsplash License] (27 Des 2026)
 *   citronella-grass   citronella-grass-nardus-inaturalist-74968054-cc0.jpg  [CC0] (27 Des 2026)
 *   kencur-dried       kaempferia-galanga-dried-sagisavas.jpg  [CC0, Fumikas Sagisavas]
 *   temulawak-plant    curcuma-zanthorrhiza-rahmatlahay-01.jpg  [CC BY-SA 4.0, Rahmatlahay]
 *   rhubarb-plant      rheum-officinale-flowers-commons-cc0.jpg  [CC0] (27 Des 2026)
 *   cajeput-tree       melaleuca-leucadendra-ayuwadala-1.jpg  [CC BY 4.0, Ayuwadala]
 *   homalomena-plant   homalomena-aromatica-medhijyoti.jpg  [CC BY 4.0, Medhi jyoti]
 *   dipterocarp-tree   dipterocarpus-turbinatus-anupsadi-3.jpg  [CC BY-SA 4.0, Anup Sadi]
 *   palmarosa-grass    palmarosa-grass-inaturalist-521913443-cc0.jpg  [CC0] (27 Des 2026)
 *   kaffir-lime-leaves kaffir-lime-leaves-on-white-tjG6JNTg3oA.jpg  [Unsplash License] (satu daun kecil dan noda latar dihapus, 27 Des 2026)
 * 13 Nov 2026, pengganti (koreksi pemilik: foto bahan kurang cocok). Yang lama
 * (white-peppercorn, fenugreek-seeds, dipterocarp-tree, cubeb-vine,
 * homalomena-plant, temulawak-plant) tidak dipakai lagi; berkasnya tetap di repo:
 *   white-pepper-bowl  white-pepper-bowl-pexels-10902536.jpg  [Pexels License]
 *   fenugreek-jar      fenugreek-seeds-jar-pexels-35156984.jpg  [Pexels License]
 *   golden-sap         golden-sap-dripping-pexels-28343754.jpg  [Pexels License]
 *   cubeb-dried        cubeb-tailed-pepper-pixabay-233961.jpg  [Pixabay Content License] (latar diperluas, 27 Des 2026)
 *   homalomena-leaves  homalomena-heart-leaves-29370792.jpg  [Pexels License] (27 Des 2026)
 *   temulawak-rhizomes curcuma-rhizome-slices-pixabay-3676167.jpg  [Pixabay Content License] (27 Des 2026)
 * 27 Des 2026, kunci baru (yang lama rose-bush, cajeput-tree, golden-sap, ginger-roots, lavender-flowers, lemongrass-field, coffee-cherries tidak dipakai lagi; berkasnya tetap di repo):
 *   rose-damask        damask-type-rose-soft-pink-12303832.jpg  [Pexels License] (Rose)
 *   cajeput-flowers    cajuput-flowers-inaturalist-460116584-cc0.jpg  [CC0] (Cajeput; tiga serangga di bunganya dihapus)
 *   lavender-spikes    lavender-spikes-field-pexels-6750380.jpg  [Pexels License] (Lavender; bagian atasnya, latar di atas pucuk ditambah)
 *   lemongrass-stalks  lemongrass-stalks-bundles-pexels-41283931.jpg  [Pexels License] (Lemongrass)
 *   coffee-cherries-branch  coffee-cherries-on-branch-pexels-7125409.jpg  [Pexels License] (Coffee Arabica)
 *   dipterocarpus-fruits  dipterocarpus-winged-fruits-inaturalist-366766538-cc0.jpg  [CC0] (Gurjun Balsam)
 *   red-ginger-rhizomes  a-bowl-of-ginger-10899474.jpg  [Pexels License] (Red Ginger; rimpang jahe)
 *   reed-diffuser-home reed-diffuser-home-pexels-7795650.jpg  [Pexels License] (Consumer Fragrance, ganti amber-bottles)
 *   pepper-harvest-hands  tangan memetik buah lada dari sulurnya, tegak  [stock-photos/spices/pexels-36292687, Pexels License]
 *   tagged-sample-bottles  tangan meraih botol sampel amber berlabel gantung (Connect/Contact, 15 Nov 2026)  [stock-photos/perfumery/pexels-8450361, Pexels License]
 * 15 Nov 2026, satu foto satu konteks (pemilik): foto baru untuk konteks yang dulu berbagi foto.
 * Rumah tiap foto: PHOTOS.md (node tools/photo-usage.mjs).
 *   chili-sacks  karung goni berisi cabai kering dan rempah (keluarga Spices)  [stock-photos/spices/pexels-18620484.jpg, Pexels License]
 *   seed-spoons  sendok berisi biji dan rempah kering di meja gelap (berita katalog online)  [stock-photos/spices/pexels-5669187.jpg, Pexels License]
 *   lab-woman-hall  peneliti perempuan bekerja di laboratorium terang (Working at Adhiloka)  [stock-photos/lab/unsplash-8yS04veb1TQ.jpg, Unsplash License]
 *   hills-lake-view  perbukitan hijau di tepi danau dari ketinggian (banner Our Purpose)  [stock-photos/indonesia/pexels-15901135.jpg, Pexels License]
 *   farmers-standing  tiga petani berdiri di kebun di bawah pohon (Close to the Source)  [stock-photos/indonesia/pexels-5849182.jpg, Pexels License]
 *   green-hills-tea  bukit kebun teh hijau di bawah langit cerah (penutup Sustainability)  [stock-photos/indonesia/pexels-39904893.jpg, Pexels License]
 *   plantation-rows  barisan kebun di lereng bukit (wilayah Sulawesi)  [stock-photos/indonesia/pexels-9771342.jpg, Pexels License]
 *   terraces-mist  sawah berundak di lereng berkabut (berita Where Our Ingredients Begin)  [stock-photos/indonesia/unsplash-PeRt3uMmjYM.jpg, Unsplash License]
 * 15 Nov 2026, satu foto satu konteks (pemilik): foto baru untuk konteks yang dulu berbagi foto.
 * Rumah tiap foto: PHOTOS.md (node tools/photo-usage.mjs).
 *   lab-technician  teknisi berjas lab dan penutup rambut bekerja di meja laboratorium (Working at Adhiloka)  [stock-photos/lab/pexels-15831836.jpg, Pexels License]
 *   lab-balance-flask  tangan bersarung meletakkan labu di neraca analitik (Areas of Work)  [stock-photos/lab/pexels-9629662.jpg, Pexels License]
 *   lab-scientist-vial  peneliti memeriksa vial di laboratorium (Co-development)  [stock-photos/lab/pexels-8863037.jpg, Pexels License]
 *   lab-glassware  gelas ukur dan tabung laboratorium berisi cairan merah (Research & Education)  [stock-photos/lab/pexels-9629701.jpg, Pexels License]
 *   oil-on-palm  minyak diteteskan dari botol amber ke telapak tangan (berita From Raw Material)  [stock-photos/perfumery/unsplash-0MoF-Fe0w0A.jpg, Unsplash License]
 *   brown-bottles-close  botol kaca coklat kecil, dekat (pita unduh katalog di hub Ingredients)  [stock-photos/bottles/close-up-shot-of-brown-bottles-6694146.jpg, Pexels License]
 *   spice-market-trays  deretan nampan rempah dan biji kering (berita katalog online)  [stock-photos/spices/pexels-5332489.jpg, Pexels License]
 *   cloves-scattered  cengkih kering berserakan di permukaan abu (slider Who We Are)  [stock-photos/spices/pexels-12142752.jpg, Pexels License]
 *   lemongrass-basket  batang serai di keranjang bersama sayuran hijau (keluarga Citrus)  [stock-photos/spices/pexels-37091865.jpg, Pexels License]
 * 15 Nov 2026, satu foto satu konteks (pemilik): foto baru untuk konteks yang dulu berbagi foto.
 * Rumah tiap foto: PHOTOS.md (node tools/photo-usage.mjs).
 *   fine-fragrance-bottles  deretan botol parfum kaca; JANGAN DIPAKAI: label merek Lancôme terbaca (dilepas 22 Nov 2026)  [stock-photos/perfumery/unsplash--j6LLsAehUo.jpg, Unsplash License]
 *   desk-laptop  meja kerja putih dengan laptop dan tanaman (How to Apply)  [stock-photos/textures-and-business/pexels-8473795.jpg, Pexels License]
 *   spice-sacks  karung berisi rempah dan biji kering (What We Buy)  [stock-photos/markets/diverse-assortment-of-spices-at-market-31558746.jpg, Pexels License]
 *   cloves-bowl  cengkih kering di mangkuk keramik (What We Look For)  [stock-photos/clove/dry-cloves-in-a-brown-ceramic-bowl-8804297.jpg, Pexels License]
 *   warehouse-boxes  tumpukan kardus di gudang (Distribution)  [stock-photos/logistics/stacked-boxes-in-a-warehouse-10834810.jpg, Pexels License]
 *   stationery-flatlay  buku catatan, pena dan kartu di meja putih (Media Resources)  [stock-photos/textures-and-business/pexels-7657973.jpg, Pexels License]
 *   notebook-pens  buku catatan bergaris dan dua pena (Legal)  [stock-photos/textures-and-business/pexels-867482.jpg, Pexels License]
 *   toba-hills  bukit hijau di tepi danau besar (wilayah Sumatra)  [stock-photos/indonesia/pexels-33562774.jpg, Pexels License]
 *   jungle-waterfall  hutan hujan lebat dengan air terjun kecil (wilayah Kalimantan)  [stock-photos/indonesia/unsplash-VDPFEyIrAn0.jpg, Unsplash License]
 *   tea-hills-mist  kebun teh berbukit di bawah kabut (wilayah Sulawesi)  [stock-photos/indonesia/pexels-3848200.jpg, Pexels License]
 *   misty-palm-forest  hutan berkabut dengan pohon palem (wilayah Papua)  [stock-photos/indonesia/pexels-14023085.jpg, Pexels License]
 *   growers-field  dua petani berdiri di ladang dengan hasil panen (Partnerships)  [stock-photos/indonesia/pexels-15830193.jpg, Pexels License]
 *   tea-picker  pemetik teh bercaping di kebun (Continuity)  [stock-photos/indonesia/pexels-15275060.jpg, Pexels License]
 *   nutmeg-in-hand  buah pala terbelah di telapak tangan (Close to the Source)  [stock-photos/nutmeg/close-up-of-nutmeg-fruit-in-hand-39367487.jpg, Pexels License]
 *   grain-drying  petani perempuan meratakan hasil panen yang dijemur (berita The Rhythm of the Harvest)  [stock-photos/farmers/woman-in-white-top-2371826.jpg, Pexels License]
 *   farmer-portrait  petani tua bercaping tersenyum di sawah (kutipan People)  [stock-photos/indonesia/unsplash-6ySPcMiS_rg.jpg, Unsplash License]
 *   resin-bark-close  getah damar mengeras di kulit kayu, makro (berita Benzoin; bukan benzoin)  [stock-photos/resin/close-up-of-tree-resin-on-textured-bark-35963723.jpg, Pexels License]
 *   copper-distillery  alat suling tembaga di ruang bata (berita Patchouli)  [stock-photos/distillation/copper-distillation-equipment-in-rustic-setup-28792582.jpg, Pexels License]
 *   chili-pickers  dua petani bercaping memetik cabai (Partner with Us)  [stock-photos/farmers/farmers-picking-chili-in-a-farm-12470180.jpg, Pexels License]
 *   star-anise-mace  adas bintang dan fuli di permukaan gelap (slider Who We Are)  [stock-photos/nutmeg/close-up-of-star-anise-and-mace-on-dark-surface-36745315.jpg, Pexels License]
 *   herb-basket  keranjang berisi daun herba segar di meja kayu (keluarga Herbal)  [stock-photos/botanical/unsplash-hyVPSa0DmEw.jpg, Unsplash License]
 *   wood-slice  potongan batang kayu (keluarga Woods)  [stock-photos/botanical/unsplash-2x-LQAMJ-YY.jpg, Unsplash License]
 *   green-leaves  daun hijau lebar, dekat (keluarga Leaf)  [stock-photos/botanical/pexels-36674428.jpg, Pexels License]
 *   cocoa-pod  buah kakao dan biji kakao (keluarga Gourmand)  [stock-photos/spices/cocoa-pod-beans-33662910.jpg, Pexels License]
 *   partner-hands-coffee  empat pasang tangan menangkup buah kopi merah, dari atas (Partner with Us, ganti chili-pickers; pemilik 22 Nov 2026)  [stock-photos/farmers/four-hands-coffee-cherries-27777797.jpg, Pexels License]
 *   contact-phone-call  perempuan tersenyum menelepon sambil mencatat di meja kantor terang (Contact Us, ganti tagged-sample-bottles; pemilik 22 Nov 2026)  [stock-photos/textures-and-business/woman-phone-call-notes-7793187.jpg, Pexels License]
 *   footer-leaves  daun muda hijau kekuningan disinari matahari, latar kabur (latar footer, ganti agroforest-canopy; pemilik 22 Nov 2026)  [stock-photos/botanical/green-leaves-soft-sunlight-4141393.jpg, Pexels License]
 *                         (kutipan beranda dan Our Purpose, ganti purpose-generations; pemilik, 14 Nov 2026)
 * Dilepas dari halaman: material-patchouli (tetes air di daun, bukan nilam),
 * grass-blades (rumput biasa), fragrance-resin (rimpang kering berlabel
 * resin), hero-benzoin-tears (kayu manis berlabel benzoin), about-table
 * (orang makan malam). Berkasnya tetap di repo.
 *
 * Caption di seluruh situs sudah disetel ke apa yang benar-benar terlihat.
 * Tempat yang butuh foto pabrik, stasiun, atau orang memakai pelat hatch
 * dengan keterangan foto yang dibutuhkan — itu keadaan yang sah di sistem
 * desain ini, bukan tambalan. Begitu fotografi sungguhan ada, daftarkan di
 * sini lalu pasang kunci `image` pada entri data yang captionnya menyebut
 * tempat.
 *
 * 26 Nov 2026, situs grup (lini Seafood dan Plastics & Packaging), semua Pexels License.
 *   biz-overview  kapal kontainer di laut saat senja (Our Businesses)  [stock-photos/group/container-ship-sunset-pexels-14392678.jpg, Pexels License]
 *   line-seafood  lobster mutiara hidup di akuarium, close-up, keemasan (lini Fine Seafood, sejak 28 Nov 2026 malam; pemilik: lobster hidup close-up, bukan yang sudah dimasak; sebelumnya lobster tersaji)  [stock-photos/seafood/spiny-lobsters-aquarium-pexels-248455.jpg, Pexels License]
 *   line-packaging  deretan gelas plastik bening di meja, tirai keemasan di belakang (lini Packaging & Plastic Solutions, sejak 5 Des 2026; pemilik: foto harus jelas plastik seperti karyagroup.co.id, roti ditolak)  [stock-photos/plastics-packaging/clear-disposable-cups-pexels-7829819.jpg, Pexels License]
 *   group-quote  tangan chef menata hidangan di piring, nuansa krem hangat, tegak, tulisan di celemek dipotong (kutipan grup, sejak 28 Nov 2026 malam; sebelumnya perahu nelayan)  [stock-photos/group/chef-plating-warm-plate-pexels-28445970.jpg, Pexels License]
 *   sustain-sea  ombak lembut di pasir keemasan saat senja, close-up (panel Sea akordeon keberlanjutan beranda, 3 Des 2026)  [stock-photos/group/golden-wave-on-sand-pexels-13416083.jpg, Pexels License]
 *   sustain-materials  tangan menutup mangkuk dengan cling film di meja kayu, hangat (panel Materials akordeon keberlanjutan beranda, 3 Des 2026)  [stock-photos/plastics-packaging/hands-cling-film-bowl-pexels-7322628.jpg, Pexels License]
 *   about-sea  perahu kecil di air tenang di bawah langit senja (slider Who We Are)  [stock-photos/group/boats-calm-water-evening-pexels-33167436.jpg, Pexels License]
 *   about-plastics  stroberi dalam wadah plastik bening (slider Who We Are, sejak 28 Nov 2026; dulu biji plastik)  [stock-photos/plastics-packaging/strawberries-clear-plastic-punnets-pexels-175728.jpg, Pexels License]
 *   pk-products  krat plastik biru bertumpuk (banner Plastics & Packaging Products)  [stock-photos/plastics-packaging/blue-plastic-crates-pexels-24517725.jpg, Pexels License]
 *   pk-grades  botol bergerak di jalur mesin pengisian (The Right Grade for the Process)  [stock-photos/plastics-packaging/bottle-filling-line-pexels-18631423.jpg, Pexels License]
 *   pk-ldpe  sayuran di nampan berbalut film plastik bening (LDPE)  [stock-photos/plastics-packaging/vegetables-cling-film-pexels-30893267.jpg, Pexels License]
 *   pk-lldpe  palet barang berbalut stretch film di gudang (LLDPE)  [stock-photos/plastics-packaging/pallets-stretch-film-pexels-17229385.jpg, Pexels License]
 *   pk-hdpe  krat plastik merah dan jingga bertumpuk (HDPE)  [stock-photos/plastics-packaging/stacked-plastic-crates-pexels-18502967.jpg, Pexels License]
 *   pk-pp  wadah makanan plastik bening bertumpuk (PP)  [stock-photos/plastics-packaging/plastic-food-containers-stack-pexels-4096909.jpg, Pexels License]
 *   pk-pet  preform botol PET bening di krat (PET)  [stock-photos/plastics-packaging/pet-preforms-pexels-9259978.jpg, Pexels License]
 *   pk-pvc  tumpukan pipa PVC abu-abu (PVC)  [stock-photos/plastics-packaging/pvc-pipes-pexels-29301874.jpg, Pexels License]
 *   pk-ps  deretan gelas plastik sekali pakai bening (PS)  [stock-photos/plastics-packaging/clear-disposable-cups-pexels-7829819.jpg, Pexels License]
 *   pk-film  gulungan film dan mesin shrink film di gudang (Polyethylene Film)  [stock-photos/plastics-packaging/shrink-film-line-pexels-36423819.jpg, Pexels License]
 *   pk-pouches  dua standing pouch putih polos (Bags & Pouches)  [stock-photos/plastics-packaging/white-stand-up-pouches-pexels-12024976.jpg, Pexels License]
 *   pk-bottles  botol PET bening kosong berjajar (Plastic Bottles)  [stock-photos/plastics-packaging/clear-pet-bottles-pexels-5719837.jpg, Pexels License]
 *   pk-jars  tiga jar kosmetik kecil bertutup metalik (Jars & Closures)  [stock-photos/plastics-packaging/cosmetic-jars-pexels-36437998.jpg, Pexels License]
 *   pk-food  wadah clamshell plastik bening (Food Containers)  [stock-photos/plastics-packaging/clear-clamshell-container-pexels-37851490.jpg, Pexels License]
 *   pk-perfume-bottles  deretan botol parfum kaca kosong (Perfume Bottles)  [stock-photos/plastics-packaging/empty-perfume-bottles-pexels-14696052.jpg, Pexels License]
 *   pk-sprayers  jari menekan pompa semprot botol parfum (Sprayers & Caps)  [stock-photos/plastics-packaging/perfume-spray-pump-pexels-7033934.jpg, Pexels License]
 *   pk-vials  deretan vial kaca kecil (Sample Vials)  [stock-photos/plastics-packaging/glass-vials-row-pexels-9259964.jpg, Pexels License]
 * 27 Nov 2026, katalog Fisheries dan Polymers, semua Pexels License.
 * 27 Nov 2026, foto ikan Indonesia pengganti foto ikan non-Asia (pemilik: "ikan Indonesia, jangan yang aneh-aneh"). Wikimedia Commons, kredit wajib:
 *   fs-sea-cucumber  teripang duri kering, close-up (Sea Cucumber; sama dengan katalog PDF Marine Products, 28 Nov 2026)  [stock-photos/seafood/dried-sea-cucumber-close-unsplash-IF80KwHVh6Y.jpg, Unsplash License]
 *   fs-fish-maw  satu fish maw kering, dipotong ke teksturnya seperti katalog PDF (Fish Maw)  [stock-photos/seafood/fish-maw-single-commons-yuentung.jpg, Wikimedia Commons]
 *   fs-shark-fin  satu sirip hiu kering diperbesar seperti katalog PDF (Shark Fin)  [stock-photos/seafood/hk-skd-tko-tseung-kwan-o-lohas-park-mall-shop-kwon-commons-5ce0a949.jpg, CC BY-SA 4.0, Yuentung Kinmoralds]
 *   fs-pearl-lobster  lobster mutiara di papan kayu (Lobster; sampul katalog PDF)  [stock-photos/seafood/csiro-scienceimage-2518-ornate-lobster-jpg-commons-503c6e75.jpg, CC BY 3.0, CSIRO]
 *   fs-abalone  abalon kering bertumpuk (Abalone)  [stock-photos/seafood/dalian-dried-abalones-commons-cc0.jpg, CC0]
 *   pm-carrier-bags  kantong kresek bening berisi belanjaan di meja (Carrier Bags)  [stock-photos/plastics-packaging/cabbage-plastic-bags-pexels-5900192.jpg, Pexels License]
 *   pm-clear-bags  bawang putih dalam kantong plastik bening di latar putih (Clear Bags)  [stock-photos/plastics-packaging/garlic-clear-bag-pexels-4084642.jpg, Pexels License]
 *   pm-trash-bags  kantong sampah plastik hitam terikat (Trash Bags)  [stock-photos/plastics-packaging/black-garbage-bag-pexels-5994772.jpg, Pexels License]
 *   pm-jumbo-bags  pekerja mengangkat jumbo bag putih di pabrik (Jumbo Bags)  [stock-photos/plastics-packaging/jumbo-bag-factory-pexels-36423786.jpg, Pexels License]
 *   pm-woven-sacks  karung plastik anyaman bertumpuk, dekat (Woven Sacks)  [stock-photos/plastics-packaging/woven-sandbags-pexels-35972270.jpg, Pexels License]
 * 28 Nov 2026 malam, katalog Fine Seafood per spesies (pemilik: pemisahnya spesies) dan plastik baru.
 * Foto spesies dari Wikimedia Commons (CC BY / CC BY-SA; kredit belum dipasang di situs sesuai keputusan
 * pemilik 14 Nov 2026, daftar ini sumbernya). Teripang dan lobster difoto hidup, seperti foto tanaman di
 * katalog bahan.
 *   fs-sand-lobster  lobster pasir pucat di akuarium berbatu (Sand Lobster)  [stock-photos/seafood/panulirus-homarus-130-jpg-commons-efea9055.jpg, CC BY-SA 3.0, Vengolis]
 *   fs-bamboo-lobster  lobster bambu berantena putih di antara karang (Bamboo Lobster)  [stock-photos/seafood/langosta-pintada-panulirus-versicolor-ambalihabe-m-commons-a8171f85.jpg, CC BY-SA 4.0, Diego Delso]
 *   fs-batik-lobster  lobster batik berbintik putih di akuarium (Batik Lobster)  [stock-photos/seafood/panulirus-longipes-muroto2-jpg-commons-20c182d1.jpg, CC BY-SA 4.0, Totti]
 *   fs-sc-sandfish  teripang pasir di dasar berpasir (Sandfish Sea Cucumber)  [stock-photos/seafood/holothuria-scabra-obs-169112195-inat-a7967037.jpg, CC BY, Leon Perrie]
 *   fs-sc-golden  teripang cokelat keemasan di tangan, latar laut (Golden Sandfish; spesies di foto belum dipastikan, ganti bila ada foto H. lessoni yang layak)  [stock-photos/seafood/sea-cucumber-hand-pexels-8824660.jpg, Pexels License]
 *   fs-sc-teatfish  teripang susu di dasar karang (White Teatfish)  [stock-photos/seafood/holothuria-fuscogilva-mayotte-jpg-commons-e34761c8.jpg, CC BY-SA 4.0, Frederic Ducarme]
 *   fs-sc-blackfish  teripang lotong hitam di pasir karang (Blackfish)  [stock-photos/seafood/actinopyga-miliaris-jpg-commons-b47a9d50.jpg, CC BY-SA 4.0, Julien Bidet]
 *   fs-sc-stonefish  teripang batu berbercak jingga di tangan, latar karang (Stonefish)  [stock-photos/seafood/actinopyga-lecanora-obs-313283496-inat-c6b16033.jpg, CC BY, Debra Baker]
 *   fs-sc-curryfish  teripang gamat di pasir (Curryfish)  [stock-photos/seafood/stichopus-herrmanni-landaagiraavaru-jpg-commons-fdc14d9b.jpg, CC BY-SA 4.0, Frederic Ducarme]
 *   fs-fish-maw-barramundi  fish maw kering berjajar di toko (Barramundi Fish Maw)  [stock-photos/seafood/a-fish-maws-from-tai-o-jpg-commons-671b0893.jpg, Wikimedia Commons]
 *   fs-fish-maw-catfish  dua fish maw kering di rak pajang (Catfish Fish Maw)  [stock-photos/seafood/hk-skd-tko-tseung-kwan-o-lohas-park-mall-shop-kwon-commons-2582b811.jpg, CC BY-SA 4.0, Yuentung Kinmoralds]
 *   fs-abalone-bali  cangkang abalon Bali, sisi luar dan dalam (Bali Abalone)  [stock-photos/seafood/haliotis-diversicolor-squamata-01-jpg-commons-ad8e781e.jpg, CC BY-SA 3.0, H. Zell]
 *   pm-opp-bags  muffin dibungkus satu per satu dalam plastik OPP (OPP Bags)  [stock-photos/plastics-packaging/muffins-opp-bags-pexels-7694561.jpg, Pexels License]
 *   pm-zipper-bags  tangan memegang plastik klip berisi buah (Zipper Bags)  [stock-photos/plastics-packaging/ziplock-bag-fruit-pexels-7890067.jpg, Pexels License]
 *   pm-vacuum-bags  potongan daging dalam plastik vakum (Vacuum Bags)  [stock-photos/plastics-packaging/vacuum-packed-meats-pexels-12246958.jpg, Pexels License]
 *   pm-takeaway-containers  wadah takeaway PP bertumpuk berisi nasi dan sayur (Takeaway Containers)  [stock-photos/plastics-packaging/meal-prep-containers-stack-pexels-30635719.jpg, Pexels License]
 *   pm-clear-containers  dua donat dalam mika engsel bening (Clear Containers)  [stock-photos/plastics-packaging/donuts-clear-hinged-container-pexels-1028431.jpg, Pexels License]
 *   pm-sauce-cups  tangan memegang cup saus kecil, dipotong mendatar (Sauce Cups)  [stock-photos/plastics-packaging/hands-sauce-portion-cups-pexels-5056828.jpg, Pexels License]
 *   pm-sealable-cups  tiga gelas bubble tea bersegel di meja (Sealable Cups)  [stock-photos/plastics-packaging/three-bubble-tea-sealed-cups-pexels-12666797.jpg, Pexels License]
 *   pm-tshirt-bags  tangan memegang kantong kresek kuning di latar putih (T-Shirt Bags)  [stock-photos/plastics-packaging/yellow-tshirt-bag-white-pexels-9902698.jpg, Pexels License]
 *   pm-food-bags  deretan plastik klip berisi camilan dan buah di latar putih (Food Bags & Pouches)  [stock-photos/plastics-packaging/snacks-zipper-bags-flatlay-pexels-10361128.jpg, Pexels License]
 *   pm-food-containers  wadah takeaway engsel hitam terbuka di latar putih (Food Containers)  [stock-photos/plastics-packaging/black-takeaway-clamshell-white-pexels-38215430.jpg, Pexels License]
 *   pm-wraps  tangan membuka plastik wrap dari nampan adonan di dapur (Wraps & Films)  [stock-photos/plastics-packaging/chef-plastic-wrap-dough-pexels-32293383.jpg, Pexels License]
 * 22 Des 2026, set foto menu, Connect, dan kutipan beranda (pemilik: kurang cocok dan kurang konsisten). Semua Pexels License.
 *   biz-triptych  tiga irisan tegak foto ketiga lini: botol amber berlabel, lobster mutiara, gelas plastik bening (Our Businesses; disusun dari labelled-bottles, line-seafood, line-packaging)  [src/assets/images, susunan sendiri]
 *   media-camera-golden  tangan memegang kamera di depan dedaunan keemasan, latar kabur (Media)  [stock-photos/group/media-hands-camera-golden-foliage-pexels-38329069.jpg, Pexels License]
 *   contact-phone-smile  perempuan berdiri menelepon di samping rak buku, ruang terang (Contact Us; sejak 22 Des 2026 sore, pengganti foto close-up yang terpotong di kartu)  [stock-photos/group/contact-woman-phone-bookshelf-standing-pexels-8837456.jpg, Pexels License]
 *   careers-colleagues  dua rekan kerja tersenyum di meja, dinding kayu hangat (Careers; bukan staf Adhiloka)  [stock-photos/group/careers-smiling-colleagues-wood-wall-pexels-5429006.jpg, Pexels License]
 *   partner-handshake  jabat tangan dari dekat, latar terang polos (Partner with Us; bukan mitra Adhiloka)  [stock-photos/group/partner-handshake-close-bright-pexels-9301860.jpg, Pexels License]
 * 22 Des 2026, seri blog edukasi seafood. Semua Pexels License.
 *   story-sea-cucumber-seabed  teripang hidup di dasar pasir putih di samping karang (tulisan What Is Sea Cucumber?)  [stock-photos/seafood/sea-cucumber-on-seabed-sand-pexels-16125716.jpg, Pexels License]
 *   story-sea-cucumber-hand  teripang berbintil dipegang tangan di atas laut (tulisan Sea Cucumber by Name)  [stock-photos/seafood/sea-cucumber-warty-held-in-hand-pexels-8824652.jpg, Pexels License]
 *   story-sea-cucumber-broth  teripang dalam kuah bening di mangkuk bertutup (tulisan How to Soak Dried Sea Cucumber)  [stock-photos/seafood/sea-cucumber-in-broth-lidded-bowl-pexels-27381538.jpg, Pexels License]
 *   story-sea-cucumber-banquet  teripang dalam saus keemasan di piring putih di meja perjamuan (tulisan Sea Cucumber in the Kitchen)  [stock-photos/seafood/sea-cucumber-dish-banquet-table-pexels-32860315.jpg, Pexels License]
 *   story-lobster-tank  lobster hidup berantena panjang di akuarium, dekat (tulisan Spiny Lobster: Pearl, Sand, Bamboo and Batik)  [stock-photos/seafood/spiny-lobster-live-tank-close-pexels-5147257.jpg, Pexels License]
 *   story-lobster-banana-leaf  lobster matang jingga di atas daun pisang dengan nasi (tulisan Spiny Lobster on the Table)  [stock-photos/seafood/spiny-lobsters-cooked-banana-leaf-pexels-29838572.jpg, Pexels License]
 *   story-lobster-rocks  lobster hidup merah muda di batu akuarium (tulisan Live Lobster, From Sea to Tank; pengganti foto pasar yang ternyata lobster bercapit)  [stock-photos/seafood/spiny-lobster-live-rocks-aquarium-pexels-13446484.jpg, Pexels License]
 *   story-fish-maw-soup  lembaran fish maw bening dalam kuah keemasan dengan biji teratai (tulisan What Is Fish Maw?)  [stock-photos/seafood/fish-maw-style-soup-golden-broth-pexels-27039903.jpg, Pexels License]
 *   story-abalone-braised  abalon braise utuh dengan pakcoy dan wortel di piring putih (tulisan Dried Abalone, a Short Guide)  [stock-photos/seafood/braised-abalone-bok-choy-plate-pexels-20943920.jpg, Pexels License]
 *   story-reunion-dinner  keluarga makan bersama di meja penuh hidangan perayaan (tulisan The Dried Treasures of the Lunar New Year Table)  [stock-photos/seafood/family-reunion-dinner-festive-table-pexels-7363743.jpg, Pexels License]
 *   social-phone-flowers  tangan memotret bunga lili merah muda dengan ponsel, latar kabur (Social Media)  [stock-photos/group/social-phone-photographing-lilies-pexels-34480849.jpg, Pexels License]
 *   quote-jar-field  tangan memegang stoples kaca kecil di depan ladang bercahaya lembut, tegak (kutipan grup)  [stock-photos/group/quote-hand-glass-jar-field-pexels-10536606.jpg, Pexels License]
 */
export const images = {
  'hero-still-hall': heroStillHall,
  'hero-benzoin-tears': heroBenzoinTears,
  'hero-agroforest': heroAgroforest,
  'hero-poster': heroPoster,
  /* Alias untuk berkas yang sama. `hero-poster` menamai perannya (bingkai
     pertama video hero); yang terlihat di dalamnya adalah tajuk pohon hijau
     dilihat dari bawah — persis foto yang diminta setiap keterangan
     "kemenyan agroforest canopy" di situs ini. Dua nama supaya data tidak
     perlu menyebut poster video di tempat yang bicara soal kebun. */
  'agroforest-canopy': heroPoster,
  'material-benzoin': materialBenzoin,
  'material-patchouli': materialPatchouli,
  'material-nutmeg': materialNutmeg,
  'material-ginger': materialGinger,
  'purpose-generations': purposeGenerations,
  'about-table': aboutTable,
  'about-chick': aboutChick,
  'fragrance-resin': fragranceResin,
  'fragrance-petal': fragrancePetal,
  /* Magenta di foto ini sangat jenuh dan melawan aturan sistem bahwa satu-satunya
     rona jenuh adalah emas antik. Dipakai hanya di satu blok; kalau terlihat
     menabrak palet, ganti dengan foto lain. */
  'fragrance-bloom': fragranceBloom,
  'rainforest-sunbeams': rainforestSunbeams,
  'rainforest-aerial': rainforestAerial,
  'canopy-from-below': canopyFromBelow,
  'misty-hills': mistyHills,
  'tea-hills-dusk': teaHillsDusk,
  'rice-terraces': riceTerraces,
  'rice-planting': ricePlanting,
  'jungle-stream': jungleStream,
  'resin-on-bark': resinOnBark,
  'resin-pieces': resinPieces,
  'resin-bowl': resinBowl,
  'cinnamon-sticks': cinnamonSticks,
  'cinnamon-quills': cinnamonQuills,
  'hero-rose-dew': heroRoseDew,
  'hero-terraces-valley': heroTerracesValley,
  'hero-extraction-rig': heroExtractionRig,
  'hero-perfumer-blending': heroPerfumerBlending,
  'hero-tea-hills': heroTeaHills,
  'hero-green-terraces': heroGreenTerraces,
  'hero-woman-golden-light': heroWomanGoldenLight,
  'hero-hands-peppercorns': heroHandsPeppercorns,
  'hero-smelling-flowers': heroSmellingFlowers,
  'hero-farmer-lychees': heroFarmerLychees,
  'hero-misty-terraces': heroMistyTerraces,
  'hero-smelling-vial': heroSmellingVial,
  'hero-blossom-golden': heroBlossomGolden,
  'hero-hands-seedling': heroHandsSeedling,
  'cloves-dried': clovesDried,
  'cloves-in-hand': clovesInHand,
  'cloves-sorting': clovesSorting,
  'nutmeg-mace': nutmegMace,
  'nutmeg-on-tree': nutmegOnTree,
  'grass-blades': grassBlades,
  'spices-spoons': spicesSpoons,
  'white-blossom': whiteBlossom,
  'perfumer-dropper': perfumerDropper,
  'perfume-workshop': perfumeWorkshop,
  'vials-dried-flowers': vialsDriedFlowers,
  'smelling-flowers': smellingFlowers,
  'amber-bottles': amberBottles,
  'amber-dropper': amberDropper,
  'amber-bottle-shelf': amberBottleShelf,
  'lab-flash-point': labFlashPoint,
  'copper-still': copperStill,
  'still-fire': stillFire,
  'cargo-ship': cargoShip,
  'burlap-sacks': burlapSacks,
  'patchouli-leaves': patchouliLeaves,
  'vetiver-clump': vetiverClump,
  'lab-vials': labVials,
  'harvest-sorting': harvestSorting,
  'botanical-jars': botanicalJars,
  'spice-box': spiceBox,
  'labelled-bottles': labelledBottles,
  'palmarosa-grass': palmarosaGrass,
  'kaffir-lime-leaves': kaffirLimeLeaves,
  'black-peppercorns': blackPeppercorns,
  'white-peppercorn': whitePeppercorn,
  'fenugreek-seeds': fenugreekSeeds,
  'turmeric-roots': turmericRoots,
  'betel-leaves': betelLeaves,
  'basil-plant': basilPlant,
  'tea-leaves': teaLeaves,
  'coffee-cherries': coffeeCherries,
  'coffee-roasted': coffeeRoasted,
  'cocoa-beans': cocoaBeans,
  'tamarind-pods': tamarindPods,
  'vanilla-beans': vanillaBeans,
  'vanilla-beans-white': vanillaBeansWhite,
  'jasmine-grandiflorum-flowers': jasmineGrandiflorumFlowers,
  'jasmine-sambac': jasmineSambac,
  'lavender-flowers': lavenderFlowers,
  'rose-bush': roseBush,
  'cardamom-pods': cardamomPods,
  'coriander-seeds': corianderSeeds,
  'sandalwood-chips': sandalwoodChips,
  'lemongrass-field': lemongrassField,
  'ginger-fresh': gingerFresh,
  'ginger-roots': gingerRoots,
  'dried-bark': driedBark,
  'cubeb-vine': cubebVine,
  'cananga-flowers': canangaFlowers,
  'ylang-flowers': ylangFlowers,
  'citronella-grass': citronellaGrass,
  'kencur-dried': kencurDried,
  'temulawak-plant': temulawakPlant,
  'rhubarb-plant': rhubarbPlant,
  'cajeput-tree': cajeputTree,
  'homalomena-plant': homalomenaPlant,
  'dipterocarp-tree': dipterocarpTree,
  'white-pepper-bowl': whitePepperBowl,
  'fenugreek-jar': fenugreekJar,
  'golden-sap': goldenSap,
  'cubeb-dried': cubebDried,
  'homalomena-leaves': homalomenaLeaves,
  'rose-damask': roseDamask,
  'lavender-spikes': lavenderSpikes,
  'lemongrass-stalks': lemongrassStalks,
  'coffee-cherries-branch': coffeeCherriesBranch,
  'cajeput-flowers': cajeputFlowers,
  'dipterocarpus-fruits': dipterocarpusFruits,
  'red-ginger-rhizomes': redGingerRhizomes,
  'temulawak-rhizomes': temulawakRhizomes,
  'reed-diffuser-home': reedDiffuserHome,
  'pepper-harvest-hands': pepperHarvestHands,
  'tagged-sample-bottles': taggedSampleBottles,
  'chili-sacks': chiliSacks,
  'seed-spoons': seedSpoons,
  'lab-woman-hall': labWomanHall,
  'hills-lake-view': hillsLakeView,
  'farmers-standing': farmersStanding,
  'green-hills-tea': greenHillsTea,
  'plantation-rows': plantationRows,
  'terraces-mist': terracesMist,
  'lab-technician': labTechnician,
  'lab-balance-flask': labBalanceFlask,
  'lab-scientist-vial': labScientistVial,
  'lab-glassware': labGlassware,
  'oil-on-palm': oilOnPalm,
  'brown-bottles-close': brownBottlesClose,
  'spice-market-trays': spiceMarketTrays,
  'cloves-scattered': clovesScattered,
  'lemongrass-basket': lemongrassBasket,
  'fine-fragrance-bottles': fineFragranceBottles,
  'desk-laptop': deskLaptop,
  'spice-sacks': spiceSacks,
  'cloves-bowl': clovesBowl,
  'warehouse-boxes': warehouseBoxes,
  'stationery-flatlay': stationeryFlatlay,
  'notebook-pens': notebookPens,
  'toba-hills': tobaHills,
  'jungle-waterfall': jungleWaterfall,
  'tea-hills-mist': teaHillsMist,
  'misty-palm-forest': mistyPalmForest,
  'growers-field': growersField,
  'tea-picker': teaPicker,
  'nutmeg-in-hand': nutmegInHand,
  'grain-drying': grainDrying,
  'farmer-portrait': farmerPortrait,
  'resin-bark-close': resinBarkClose,
  'copper-distillery': copperDistillery,
  'chili-pickers': chiliPickers,
  'star-anise-mace': starAniseMace,
  'herb-basket': herbBasket,
  'wood-slice': woodSlice,
  'green-leaves': greenLeaves,
  'cocoa-pod': cocoaPod,
  'partner-hands-coffee': partnerHandsCoffee,
  'contact-phone-call': contactPhoneCall,
  'footer-leaves': footerLeaves,
  'biz-overview': bizOverview,
  'line-seafood': lineSeafood,
  'line-packaging': linePackaging,
  'group-quote': groupQuote,
  'about-sea': aboutSea,
  'sustain-sea': sustainSea,
  'sustain-materials': sustainMaterials,
  'about-plastics': aboutPlastics,
  'pk-products': pkProducts,
  'pk-grades': pkGrades,
  'pk-ldpe': pkLdpe,
  'pk-lldpe': pkLldpe,
  'pk-hdpe': pkHdpe,
  'pk-pp': pkPp,
  'pk-pet': pkPet,
  'pk-pvc': pkPvc,
  'pk-ps': pkPs,
  'pk-film': pkFilm,
  'pk-pouches': pkPouches,
  'pk-bottles': pkBottles,
  'pk-jars': pkJars,
  'pk-food': pkFood,
  'pk-perfume-bottles': pkPerfumeBottles,
  'pk-sprayers': pkSprayers,
  'pk-vials': pkVials,
  'fs-sea-cucumber': fsSeaCucumber,
  'fs-fish-maw': fsFishMaw,
  'fs-shark-fin': fsSharkFin,
  'fs-pearl-lobster': fsPearlLobster,
  'fs-abalone': fsAbalone,
  'pm-carrier-bags': pmCarrierBags,
  'pm-clear-bags': pmClearBags,
  'pm-trash-bags': pmTrashBags,
  'pm-jumbo-bags': pmJumboBags,
  'pm-woven-sacks': pmWovenSacks,
  'fs-sand-lobster': fsSandLobster,
  'fs-bamboo-lobster': fsBambooLobster,
  'fs-batik-lobster': fsBatikLobster,
  'fs-sc-sandfish': fsScSandfish,
  'fs-sc-golden': fsScGolden,
  'fs-sc-teatfish': fsScTeatfish,
  'fs-sc-blackfish': fsScBlackfish,
  'fs-sc-stonefish': fsScStonefish,
  'fs-sc-curryfish': fsScCurryfish,
  'fs-fish-maw-barramundi': fsFishMawBarramundi,
  'fs-fish-maw-catfish': fsFishMawCatfish,
  'fs-abalone-bali': fsAbaloneBali,
  'pm-opp-bags': pmOppBags,
  'pm-zipper-bags': pmZipperBags,
  'pm-vacuum-bags': pmVacuumBags,
  'pm-takeaway-containers': pmTakeawayContainers,
  'pm-clear-containers': pmClearContainers,
  'pm-sauce-cups': pmSauceCups,
  'pm-sealable-cups': pmSealableCups,
  'pm-tshirt-bags': pmTshirtBags,
  'pm-food-bags': pmFoodBags,
  'pm-food-containers': pmFoodContainers,
  'pm-wraps': pmWraps,
  'biz-triptych': bizTriptych,
  'media-camera-golden': mediaCameraGolden,
  'contact-phone-smile': contactPhoneSmile,
  'careers-colleagues': careersColleagues,
  'partner-handshake': partnerHandshake,
  'quote-jar-field': quoteJarField,
  'social-phone-flowers': socialPhoneFlowers,
  'story-sea-cucumber-seabed': storySeaCucumberSeabed,
  'story-sea-cucumber-hand': storySeaCucumberHand,
  'story-sea-cucumber-broth': storySeaCucumberBroth,
  'story-sea-cucumber-banquet': storySeaCucumberBanquet,
  'story-lobster-tank': storyLobsterTank,
  'story-lobster-banana-leaf': storyLobsterBananaLeaf,
  'story-lobster-rocks': storyLobsterRocks,
  'story-fish-maw-soup': storyFishMawSoup,
  'story-abalone-braised': storyAbaloneBraised,
  'story-reunion-dinner': storyReunionDinner,
} satisfies Record<string, ImageMetadata>;

export type ImageKey = keyof typeof images;

export const getImageFor = (key?: ImageKey | null): ImageMetadata | null =>
  key ? images[key] : null;
