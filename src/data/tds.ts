import manifest from './tds.json';

/* TDS unduhan per kode produk (15 Des 2026). Berkasnya dibangun
 * `npm run pdf:tds` (tools/pdf/tds.mjs) dari catalog-data.json dengan susunan
 * TDS final Adhiloka dan ditaruh di public/downloads/tds/; manifes tds.json
 * mencatat tautan dan ukurannya. Produk tanpa TDS (khusus pangan, rempah dan
 * biji kering) tetap menawarkan "Request the Specification". */
export type TdsSheet = { href: string; filename: string; bytes: number };

const sheets = manifest.sheets as Record<string, TdsSheet>;
export const tdsOf = (code: string): TdsSheet | undefined => sheets[code];
