/* Daftar permintaan (15 Des 2026): pengunjung menandai beberapa produk di
 * halaman produknya, lalu mengirim satu permintaan sampel atau penawaran.
 * Pola keranjang sampel katalog bahan (dsm-firmenich Studio "Request sample"),
 * dengan bilah bawah seperti tabel perbandingan (CompareBar).
 *
 * Markup yang dibaca:
 *   button[data-enquiry-add][data-code][data-name][data-href]   di halaman produk
 *   [data-enquiry-bar]                                          bilah bawah (EnquiryBar.astro)
 * Disimpan di localStorage supaya bertahan antarhalaman dan antarkunjungan.
 * Tanpa hitungan yang tampil (aturan situs). Formulir kontak membacanya lewat
 * ?enquiry=1 (contact-form.ts) dan mengosongkannya sesudah terkirim. */

export type EnquiryItem = { code: string; name: string; href: string };

const KEY = 'adh-enquiry';
const MAX = 20;

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function readEnquiry(): EnquiryItem[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]') as EnquiryItem[];
    return Array.isArray(list) ? list.filter((i) => i && i.code && i.name).slice(0, MAX) : [];
  } catch {
    return [];
  }
}

export function writeEnquiry(items: EnquiryItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX)));
  } catch {
    /* penyimpanan tidak tersedia: daftar hanya bertahan di halaman ini */
  }
  document.dispatchEvent(new CustomEvent('enquiry:change'));
}

export function initEnquiry() {
  const bar = document.querySelector<HTMLElement>('[data-enquiry-bar]');
  const adds = [...document.querySelectorAll<HTMLButtonElement>('[data-enquiry-add]')];
  if (!bar && !adds.length) return;
  const list = bar?.querySelector<HTMLElement>('[data-enquiry-list]');
  // Bilah hanya di katalog bahan; di halaman lain daftar tetap tersimpan.
  const here = location.pathname.startsWith('/ingredients/');

  const render = () => {
    const items = readEnquiry();
    adds.forEach((b) => {
      const on = items.some((i) => i.code === b.dataset.code);
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
      const label = b.querySelector<HTMLElement>('[data-enquiry-label]');
      if (label) label.textContent = on ? 'Added to Enquiry' : 'Add to Enquiry';
    });
    if (bar && list) {
      list.innerHTML = items
        .map(
          (i) =>
            `<li><a href="${esc(i.href)}">${esc(i.name)}</a><button type="button" data-enquiry-remove="${esc(i.code)}" aria-label="Remove ${esc(i.name)}"><svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="m1 1 10 10M11 1 1 11" stroke="currentColor" stroke-width="1.5"/></svg></button></li>`,
        )
        .join('');
      bar.hidden = !here || items.length === 0;
    }
  };

  adds.forEach((b) =>
    b.addEventListener('click', () => {
      const { code = '', name = '', href = '' } = b.dataset;
      const items = readEnquiry();
      writeEnquiry(items.some((i) => i.code === code) ? items.filter((i) => i.code !== code) : [...items, { code, name, href }]);
    }),
  );
  list?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-enquiry-remove]');
    if (btn) writeEnquiry(readEnquiry().filter((i) => i.code !== btn.dataset.enquiryRemove));
  });
  bar?.querySelector('[data-enquiry-clear]')?.addEventListener('click', () => writeEnquiry([]));

  document.addEventListener('enquiry:change', render);
  // Tab lain mengubah daftar: ikut.
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) render();
  });
  render();
}
