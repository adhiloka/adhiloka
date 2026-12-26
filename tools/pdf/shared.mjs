/* Bagian bersama tiga katalog PDF (bahan, hasil laut, kemasan). */

export const EDITION = '2026';
export const ISSUED = 'December 2026';
export const REVISION = '01';

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const pad = (n) => String(n).padStart(2, '0');

/* Skrip kecil di kaki tiap dokumen: mengukur blok teks yang melewati batas
   bawahnya (`data-max`, mm dari atas induk berposisi) dan halaman yang isinya
   keluar dari lembar atau dari kotaknya sendiri (`data-fit`). build.mjs membacanya lewat `chrome --dump-dom`. */
const QA = `<script>
addEventListener('load', () => {
  const mm = 96 / 25.4, out = [];
  document.querySelectorAll('.page').forEach((pg, i) => {
    const pr = pg.getBoundingClientRect();
    pg.querySelectorAll('[data-max]').forEach((el) => {
      const base = el.offsetParent.getBoundingClientRect();
      const bottom = (el.getBoundingClientRect().bottom - base.top) / mm;
      if (bottom > +el.dataset.max + 0.3) out.push({ page: i + 1, what: el.dataset.qa || el.className, over: +(bottom - el.dataset.max).toFixed(1) });
    });
    pg.querySelectorAll('[data-fit]').forEach((el) => {
      const r = el.getBoundingClientRect();
      const over = Math.max(r.bottom - pr.bottom, r.right - pr.right, el.scrollWidth - el.clientWidth, el.clientHeight ? el.scrollHeight - el.clientHeight : 0);
      if (over > 1.5) out.push({ page: i + 1, what: el.dataset.fit, over: +(over / mm).toFixed(1) });
    });
  });
  const s = document.createElement('script');
  s.type = 'application/json'; s.id = 'qa'; s.textContent = JSON.stringify(out);
  document.body.appendChild(s);
});
</script>`;

export const doc = (title, css, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<link rel="stylesheet" href="pdf.css">
<style>${css}</style>
</head>
<body>
${body}
${QA}
</body>
</html>`;
