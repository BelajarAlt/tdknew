// Unduh font Barlow (latin + latin-ext) ke public/fonts/barlow saat
// build. Berkas woff2 adalah biner dan tidak ikut push snapshot
// GitHub, jadi font diambil ulang di setiap build (pola yang sama
// dengan build-og-image.mjs). Bila berkas sudah ada, unduhan dilewati.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = join(process.cwd(), 'public/fonts/barlow');
const FILES = [
  ['barlow-400-latin.woff2', 'https://fonts.gstatic.com/s/barlow/v13/7cHpv4kjgoGqM7E_DMs5.woff2'],
  ['barlow-400-latin-ext.woff2', 'https://fonts.gstatic.com/s/barlow/v13/7cHpv4kjgoGqM7E_Ass52Hs.woff2'],
  ['barlow-500-latin.woff2', 'https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E3_-gs51os.woff2'],
  ['barlow-500-latin-ext.woff2', 'https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E3_-gs6VospT4.woff2'],
  ['barlow-600-latin.woff2', 'https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E30-8s51os.woff2'],
  ['barlow-600-latin-ext.woff2', 'https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E30-8s6VospT4.woff2'],
  ['barlow-700-latin.woff2', 'https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E3t-4s51os.woff2'],
  ['barlow-700-latin-ext.woff2', 'https://fonts.gstatic.com/s/barlow/v13/7cHqv4kjgoGqM7E3t-4s6VospT4.woff2'],
  ['barlow-condensed-600-latin.woff2', 'https://fonts.gstatic.com/s/barlowcondensed/v13/HTxwL3I-JCGChYJ8VI-L6OO_au7B4873z3bWuQ.woff2'],
  ['barlow-condensed-600-latin-ext.woff2', 'https://fonts.gstatic.com/s/barlowcondensed/v13/HTxwL3I-JCGChYJ8VI-L6OO_au7B4873z3jWuZEC.woff2'],
  ['barlow-condensed-700-latin.woff2', 'https://fonts.gstatic.com/s/barlowcondensed/v13/HTxwL3I-JCGChYJ8VI-L6OO_au7B46r2z3bWuQ.woff2'],
  ['barlow-condensed-700-latin-ext.woff2', 'https://fonts.gstatic.com/s/barlowcondensed/v13/HTxwL3I-JCGChYJ8VI-L6OO_au7B46r2z3jWuZEC.woff2'],
];

mkdirSync(OUT_DIR, { recursive: true });
for (const [name, url] of FILES) {
  const path = join(OUT_DIR, name);
  if (existsSync(path)) continue;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Gagal mengunduh font ${name}: HTTP ${res.status}`);
  writeFileSync(path, Buffer.from(await res.arrayBuffer()));
  console.log(`font ${name} diunduh`);
}
