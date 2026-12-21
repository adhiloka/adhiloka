import { NAV, type NavLink } from './site';
import type { ImageKey } from './images';

/* Isi mega-menu. Sejak 13 Nov 2026 (pemilik) tidak ada sub-menu, kepala
 * kolom atau label grup: panel hanya baris judul (menuju halaman induk) lalu
 * daftar tautan datar dari `NAV[].panel.links` di site.ts, satu-satunya
 * sumber isi menu. SiteHeader menyusunnya 3 ke bawah, sisanya ke kolom kanan.
 * Produk tidak pernah masuk menu; daftar lengkapnya hanya di katalog.
 *
 * 22 Des 2026: tiap tautan membawa foto halaman tujuannya; panel
 * menampilkannya saat tautan di-hover atau difokus (foto menu = foto
 * halaman, pemilik 15 Nov 2026). Tautan ke jangkar (Our Values) tidak punya
 * `image` sendiri: fotonya diambil dari tautan ke halaman yang sama. */

export type MenuLink = NavLink & { photo?: { image: ImageKey; shot: string } };

/** Satu panel mega-menu: baris judul panel lalu tautan datar. */
export type MenuPanel = { heading: NavLink; links: MenuLink[] };

const pageOf = (href: string) => href.split('#')[0];

const withPhoto = (links: NavLink[]): MenuLink[] =>
  links.map((l) => {
    const src = l.image ? l : links.find((o) => o.image && pageOf(o.href) === pageOf(l.href));
    return src?.image ? { ...l, photo: { image: src.image, shot: src.shot ?? src.label } } : l;
  });

export const MEGA: Record<string, MenuPanel> = Object.fromEntries(
  NAV.filter((item) => item.panel?.links.length).map((item) => [
    item.href,
    { heading: { label: item.label, href: item.href }, links: withPhoto(item.panel!.links) },
  ]),
);

export const MENU = NAV.map((item) => ({ ...item, mega: MEGA[item.href] }));
