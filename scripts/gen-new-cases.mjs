// Generator studi kasus baru dari arsip galeri (2026-12-18).
// Menghasilkan: entri CASE_STUDIES (dicetak), entri CASE_EXTRA_PHOTOS
// (ditulis ke /tmp), dan sisipan caseSlug di gallery.ts.
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync('src/data/gallery.ts', 'utf8');
const brandRe = /slug: '([^']+)', name: '([^']+)', cat: '([^']+)'(?:, caseSlug: '([^']+)')?, photoCount: (\d+), jobCount: (\d+), regions: \[([^\]]*)\]/g;
const matches = [...src.matchAll(brandRe)];
const bySlug = new Map();
matches.forEach((mm, i) => {
  const end = i + 1 < matches.length ? matches[i + 1].index : src.length;
  const block = src.slice(mm.index, end);
  const photos = [];
  for (const jm of block.matchAll(/\{ label: '([^']+)', regions: \[([^\]]*)\], photos: \[([\s\S]*?)\] \}/g)) {
    for (const p of jm[3].matchAll(/\{ k: '([^']+)', alt: '([^']+)', w: (\d+), h: (\d+), fx: ([\d.]+), fy: ([\d.]+)(?:, region: '([^']+)')?/g)) {
      photos.push({ k: p[1], alt: p[2], w: +p[3], h: +p[4], fx: +p[5], fy: +p[6], region: p[7] ?? null });
    }
  }
  bySlug.set(mm[1], { name: mm[2], caseSlug: mm[4] ?? null, photos });
});

const CASES = [
  {
    slug: 'berlian-city', client: 'Berlian City', sector: 'properti', region: '',
    title: 'Berlian City, huruf timbul gerbang kawasan perumahan',
    type: 'Huruf timbul LED gerbang kawasan, logo dinding backlit',
    desc: 'Untuk kawasan Berlian City, Talenta mengerjakan huruf timbul LED pada gerbang dan sign kawasan yang menyala di malam hari, serta logo dinding backlit di kantor pemasarannya. Sign kawasan yang terbaca dari jalan membantu calon penghuni dan tamu menemukan gerbang kawasan dengan mudah.',
    collageKeys: ['g1078', 'g1082', 'g1758'],
  },
  {
    slug: 'upt-puskesmas-petir', client: 'UPT Puskesmas Petir', sector: 'kesehatan', region: 'Kabupaten Serang',
    title: 'UPT Puskesmas Petir, totem informasi dan penanda UGD 24 Jam',
    type: 'Totem informasi, huruf timbul loket, papan ruangan',
    desc: 'Di UPT Puskesmas Petir, Talenta mengerjakan totem informasi termasuk penanda UGD 24 Jam, huruf timbul di loket pendaftaran, dan papan ruangan di koridor. Penanda yang jelas membantu pasien menemukan layanan sejak dari halaman sampai ke ruang tujuan.',
    collageKeys: ['g1747', 'g1712', 'g1714'],
  },
  {
    slug: 'klinik-bilal-medika', client: 'Klinik Bilal Medika', sector: 'kesehatan', region: '',
    title: 'Klinik Bilal Medika, huruf timbul LED atap klinik',
    type: 'Huruf timbul LED atap klinik, papan nama praktik',
    desc: 'Klinik Bilal Medika memakai huruf timbul LED di atap bangunannya agar nama klinik terbaca dari jalan pada malam hari, dilengkapi papan nama praktik di depan klinik. Identitas yang menyala membuat klinik mudah ditemukan pasien yang datang di luar jam terang.',
    collageKeys: ['g0758', 'g1692'],
  },
  {
    slug: 'bpbd', client: 'BPBD', sector: 'pemerintahan', region: 'Cilegon',
    title: 'BPBD Kota Cilegon, neon box bulat logo dan huruf Pusdalops',
    type: 'Neon box bulat logo, huruf timbul stainless',
    desc: 'Untuk BPBD Kota Cilegon, Talenta memasang neon box bulat berlogo BPBD dan huruf timbul stainless Pusdalops Kota Cilegon. Dokumentasinya termasuk foto saat pemasangan logo di lokasi.',
    collageKeys: ['g0476', 'g0484', 'g0480'],
  },
  {
    slug: 'kantor-pertanahan-kota-serang', client: 'Kantor Pertanahan Kota Serang', sector: 'pemerintahan', region: 'Kota Serang',
    title: 'Kantor Pertanahan Kota Serang, huruf timbul fasad dan logo dinding',
    type: 'Huruf timbul fasad, logo dinding stainless',
    desc: 'Kantor Pertanahan Kota Serang memakai huruf timbul pada fasad gedungnya dan logo dinding stainless di area layanannya. Signage instansi yang rapi dan terbaca jelas membantu masyarakat mengenali kantor dan menemukan titik layanan pertanahan.',
    collageKeys: ['g1430', 'g1433'],
  },
  {
    slug: 'smkn-1-gunungkencana', client: 'SMKN 1 Gunungkencana', sector: 'pendidikan', region: 'Lebak (Rangkasbitung)',
    title: 'SMKN 1 Gunungkencana, huruf timbul nama sekolah',
    type: 'Huruf timbul nama sekolah, huruf LED',
    desc: 'SMKN 1 Gunungkencana di Lebak memakai huruf timbul nama sekolah di pagar dan atap bangunannya, termasuk huruf LED yang menyala di malam hari. Dokumentasinya mencakup foto saat pemasangan huruf sekolah di lokasi.',
    collageKeys: ['g1097', 'g1096'],
  },
  {
    slug: 'pt-flextech-packaging-indonesia', client: 'PT Flextech Packaging Indonesia', sector: 'industri', region: '',
    title: 'PT Flextech Packaging Indonesia, huruf timbul fasad pabrik',
    type: 'Huruf timbul fasad pabrik, huruf LED dinding pagar',
    desc: 'PT Flextech Packaging Indonesia memakai huruf timbul pada fasad pabriknya dan huruf LED di dinding pagar kawasan pabrik. Identitas perusahaan yang besar dan terbaca dari jalan memudahkan tamu, pemasok, dan armada logistik menemukan gerbang yang benar.',
    collageKeys: ['g1452', 'g1473'],
  },
  {
    slug: 'krakatau-posco', client: 'Krakatau Posco', sector: 'industri', region: '',
    title: 'Krakatau Posco, huruf timbul stainless Energy Center',
    type: 'Huruf timbul stainless',
    desc: 'Di Krakatau Posco, Talenta mengerjakan huruf timbul stainless untuk Energy Center. Huruf stainless memberi identitas fasilitas yang tegas dan tahan cuaca untuk lingkungan industri baja.',
    collageKeys: ['g1354', 'g1355'],
  },
];

let casesText = '';
let extrasText = '';
for (const c of CASES) {
  const b = bySlug.get(c.slug);
  if (!b) throw new Error('brand not found ' + c.slug);
  const photoByKey = new Map(b.photos.map((p) => [p.k, p]));
  const collage = c.collageKeys.map((k) => {
    const p = photoByKey.get(k);
    if (!p) throw new Error(`photo ${k} not in ${c.slug}`);
    return `      { key: '${k}', alt: '${p.alt}', w: ${p.w}, h: ${p.h}, fx: ${p.fx}, fy: ${p.fy} },`;
  }).join('\n');
  casesText += `  {
    title: '${c.title}',
    client: '${c.client}',
    sector: '${c.sector}',
    region: '${c.region}',
    type: '${c.type}',
    desc: '${c.desc}',
    collage: [
${collage}
    ],
  },
`;
  const extras = b.photos.filter((p) => !c.collageKeys.includes(p.k));
  extrasText += `  '${c.slug}': [\n` + extras.map((p) => `    { key: '${p.k}', alt: '${p.alt}', w: ${p.w}, h: ${p.h}, fx: ${p.fx}, fy: ${p.fy}${p.region ? `, region: '${p.region}'` : ''} },`).join('\n') + `\n  ],\n`;
  console.log(c.slug, 'photos', b.photos.length, 'extras', extras.length);
}
writeFileSync('/tmp/new-cases.txt', casesText);
writeFileSync('/tmp/new-extras.txt', extrasText);

// Sisipan caseSlug di gallery.ts untuk brand kasus baru + SMKN 3
let g = src;
const linkSlugs = [...CASES.map((c) => c.slug), 'smkn-3-kota-serang'];
for (const slug of linkSlugs) {
  const b = bySlug.get(slug);
  if (!b) throw new Error('link brand missing ' + slug);
  if (b.caseSlug) { console.log('already linked', slug); continue; }
  const re = new RegExp(`(slug: '${slug}', name: '[^']+', cat: '[^']+'), photoCount:`);
  if (!re.test(g)) throw new Error('anchor missing ' + slug);
  g = g.replace(re, `$1, caseSlug: '${slug}', photoCount:`);
  console.log('linked', slug);
}
writeFileSync('src/data/gallery.ts', g);
console.log('done');
