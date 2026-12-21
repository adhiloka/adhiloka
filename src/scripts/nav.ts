/** Header: laci mobile dan akordeon sub-menu. Mega-menu desktop dibuka murni
 *  dengan :hover/:focus-within seperti di adani.com; skrip hanya mengganti
 *  foto panel mengikuti tautan yang di-hover (megaPhotos, 22 Des 2026). */

const MOBILE = window.matchMedia('(max-width: 1026px)');

export function initNav() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const burger = header.querySelector<HTMLButtonElement>('[data-burger]')!;

  const setOpen = (open: boolean) => {
    header.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('is-locked', open);
  };

  burger.addEventListener('click', () => setOpen(!header.classList.contains('is-open')));

  // Di laci, ketukan pada menu yang punya sub-menu membuka akordeonnya alih-alih
  // pindah halaman — sama seperti laci Adani. Satu akordeon terbuka sekaligus.
  header.querySelectorAll<HTMLAnchorElement>('[data-top].has-child').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (!MOBILE.matches) return;
      e.preventDefault();
      const item = link.closest<HTMLElement>('[data-item]')!;
      const willOpen = !item.classList.contains('is-sub');
      header.querySelectorAll('[data-item].is-sub').forEach((el) => el.classList.remove('is-sub'));
      item.classList.toggle('is-sub', willOpen);
    });
  });

  megaPhotos(header);

  MOBILE.addEventListener('change', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('is-open')) setOpen(false);
  });
}

/** Foto panel mega-menu mengikuti tautan: saat satu tautan di-hover atau
 *  difokus, foto banner halamannya muncul di pelat kiri, judul pelat jadi nama
 *  tautan itu, dan klik pelat menuju halaman itu. Kembali ke foto induk saat
 *  kursor meninggalkan menu atau menyentuh baris judul panel. */
function megaPhotos(header: HTMLElement) {
  header.querySelectorAll<HTMLElement>('[data-item]').forEach((item) => {
    const feature = item.querySelector<HTMLAnchorElement>('[data-mega-feature]');
    const title = item.querySelector<HTMLElement>('[data-mega-title]');
    const photos = [...item.querySelectorAll<HTMLImageElement>('[data-mega-photo]')];
    if (!feature || !title || !photos.length) return;
    const base = { href: feature.getAttribute('href') ?? '', label: title.textContent ?? '' };
    let current = '';

    const show = (key: string, link?: HTMLAnchorElement) => {
      if (MOBILE.matches || key === current) return;
      current = key;
      photos.forEach((img) => {
        const on = img.dataset.megaPhoto === key;
        if (!on) return img.classList.remove('is-on');
        // Foto dimuat malas: tampilkan setelah benar-benar ada, supaya pelat
        // tidak sempat kosong.
        const reveal = () => current === key && img.classList.add('is-on');
        if (img.complete && img.naturalWidth) reveal();
        else {
          img.loading = 'eager';
          img.addEventListener('load', reveal, { once: true });
        }
      });
      feature.setAttribute('href', link?.getAttribute('href') ?? base.href);
      const label = link?.querySelector('span')?.textContent ?? base.label;
      if (title.textContent !== label) {
        title.textContent = label;
        title.classList.remove('is-swap');
        void title.offsetWidth;
        title.classList.add('is-swap');
      }
    };
    const reset = () => show('');

    item.querySelectorAll<HTMLAnchorElement>('[data-mega-link]').forEach((a) => {
      const key = a.dataset.megaLink ?? '';
      a.addEventListener('mouseenter', () => show(key, a));
      a.addEventListener('focus', () => show(key, a));
    });
    item.addEventListener('mouseleave', reset);
    item.querySelector('.mega__heading')?.addEventListener('mouseenter', reset);
    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget as Node | null)) reset();
    });
  });
}
