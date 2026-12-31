import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { BUSINESSES } from '../data/businesses';
import { MATERIALS, materialHref, productHref, productsOf } from '../data/materials';
import { LINE_CATALOG, lineCategoryHref, lineItemHref, namesOf, type LineItem } from '../data/line-products';
import { CATALOG_DOWNLOAD } from '../data/downloads';
import { absUrl } from '../data/structured';
import { tdsOf } from '../data/tds';

/* /llms.txt (15 Des 2026): ringkasan situs untuk mesin AI, format llmstxt.org.
 * Dibangun dari data yang sama dengan katalog, jadi ikut berubah saat data
 * bahan berubah. Isinya hanya yang sudah tampil di situs. */
const link = (label: string, href: string, note = '') => `- [${label}](${absUrl(href)})${note ? `: ${note}` : ''}`;
const lower = (t: string) => t.toLowerCase().replace(/\bco2\b/g, 'CO2');

export const GET: APIRoute = () => {
  const lines: string[] = [
    `# ${SITE.legalName}`,
    '',
    `> ${SITE.description}`,
    '',
    `Enquiries, samples and quotations: ${SITE.email} or ${absUrl('/contact/')}`,
    '',
    '## Businesses',
    ...BUSINESSES.map((b) => link(b.name, b.href, b.line)),
    '',
    '## Natural ingredients',
    'Essential oils, absolutes, resinoids and extracts from Indonesia. Each product page gives the specification, INCI name and CAS number.',
    '',
  ];

  for (const m of MATERIALS) {
    lines.push(`### ${m.name} (${m.latin})`);
    lines.push(link(m.name, materialHref(m.slug), m.note + (m.aka ? ` Also known as: ${m.aka}.` : '')));
    for (const p of productsOf(m.slug)) {
      const facts = [lower(p.type), p.inci && `INCI ${p.inci}`, p.cas && `CAS ${p.cas}`, `product code ${p.code}`].filter(Boolean);
      const tds = tdsOf(p.code);
      lines.push(link(p.name, productHref(p), facts.join(', ')) + (tds ? `. [TDS (PDF)](${absUrl(tds.href)})` : ''));
    }
    lines.push('');
  }

  for (const key of ['seafood', 'packaging'] as const) {
    const biz = BUSINESSES.find((b) => b.key === key)!;
    lines.push(`## ${biz.name}`);
    for (const c of LINE_CATALOG[key].categories) if (c.page) lines.push(link(c.page.title, lineCategoryHref(key, c.key), c.page.description));
    for (const i of LINE_CATALOG[key].items as readonly LineItem[]) {
      const names = namesOf(i);
      lines.push(link(i.name, lineItemHref(i), [i.latin, i.note].filter(Boolean).join('. ') + (names.length ? ` Also known as: ${names.join(', ')}.` : '')));
    }
    lines.push('');
  }

  lines.push(
    '## Company',
    link('About Us', '/about/'),
    link('Sustainability', '/sustainability/'),
    link('News & Stories', '/media/news/'),
    link('Contact Us', '/contact/'),
    link(`${CATALOG_DOWNLOAD.kind} (PDF)`, CATALOG_DOWNLOAD.href),
    '',
  );

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
