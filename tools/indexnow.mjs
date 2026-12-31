// Memberi tahu Bing, Yandex, Naver, Seznam (protokol IndexNow) bahwa halaman
// situs berubah, supaya dirayapi ulang tanpa menunggu. Google tidak ikut
// IndexNow; Google membaca sitemap yang terdaftar di Search Console.
//
// Dijalankan SESUDAH versi baru tayang (sesudah push dan Netlify selesai):
//   npm run indexnow            semua alamat di sitemap yang tayang
//   npm run indexnow -- /fine-seafood/   hanya alamat yang memuat teks itu
//
// Kuncinya berkas public/<kunci>.txt; mesin pencari mencocokkannya dengan
// berkas yang tayang di https://adhiloka.com/<kunci>.txt.
const HOST = 'adhiloka.com';
const KEY = 'c366ee9345f32056e924e8e33cf2ae42';
const only = process.argv[2];

const xml = await (await fetch(`https://${HOST}/sitemap-0.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !only || u.includes(only));
if (!urls.length) throw new Error('Tidak ada alamat yang cocok di sitemap.');

const live = await fetch(`https://${HOST}/${KEY}.txt`);
if (!live.ok || (await live.text()).trim() !== KEY) throw new Error('Berkas kunci belum tayang di situs; push dulu.');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} alamat dikirim, jawaban ${res.status} ${res.statusText}`);
if (!res.ok && res.status !== 202) process.exit(1);
