import { defineMiddleware } from 'astro:middleware';
import { langOf, localizeHtml } from './i18n';

/* Halaman /id/: naskah diganti dari kamus dan tautan dalam diarahkan ke
 * kembaran Indonesianya (lihat src/i18n/index.ts). Jalan saat build untuk
 * halaman statis dan saat `astro dev`. */
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (langOf(context.url) !== 'id') return response;
  if (!(response.headers.get('content-type') ?? '').includes('text/html')) return response;
  return new Response(localizeHtml(await response.text()), { status: response.status, headers: response.headers });
});
