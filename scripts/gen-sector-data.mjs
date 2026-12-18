// Generator data sektor 12 bidang (2026-12-18):
// 1) src/data/brand-sectors.ts dari /tmp/brand-sectors.json
// 2) Cetak detail brand kandidat studi kasus baru untuk penulisan desc.
import { readFileSync, writeFileSync } from 'node:fs';

const sectors = JSON.parse(readFileSync('/tmp/brand-sectors.json', 'utf8'));
const lines = Object.entries(sectors)
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([slug, s]) => `  '${slug}': '${s}',`)
  .join('\n');
writeFileSync(
  'src/data/brand-sectors.ts',
  `// Bidang usaha per brand galeri (12 bidang, 2026-12-18).
// Klasifikasi dari nama brand, kategori galeri, dan label pekerjaan
// fotonya; brand studi kasus mengikuti bidang kasusnya. Brand yang
// bidangnya tidak yakin dan Kopijalu (foto sebelum pengerjaan menurut
// Ma) sengaja tidak dimasukkan agar tidak tampil sebagai bukti bidang.
// Dihasilkan scripts/classify-sectors.mjs + scripts/gen-sector-data.mjs.
import type { SectorId } from './projects';

export const BRAND_SECTORS: Record<string, SectorId> = {
${lines}
};
`,
);
console.log('brand-sectors.ts written:', Object.keys(sectors).length);

// Detail kandidat studi kasus
const src = readFileSync('src/data/gallery.ts', 'utf8');
const brandRe = /slug: '([^']+)', name: '([^']+)', cat: '([^']+)'(?:, caseSlug: '([^']+)')?, photoCount: (\d+), jobCount: (\d+), regions: \[([^\]]*)\]/g;
const matches = [...src.matchAll(brandRe)];
const bySlug = new Map();
matches.forEach((mm, i) => {
  const end = i + 1 < matches.length ? matches[i + 1].index : src.length;
  bySlug.set(mm[1], { name: mm[2], regions: mm[7], block: src.slice(mm.index, end) });
});

const CANDIDATES = ['berlian-city', 'upt-puskesmas-petir', 'klinik-bilal-medika', 'bpbd', 'kantor-pertanahan-kota-serang', 'smkn-1-gunungkencana', 'pt-flextech-packaging-indonesia', 'krakatau-posco'];
for (const slug of CANDIDATES) {
  const b = bySlug.get(slug);
  if (!b) { console.log('NOT FOUND', slug); continue; }
  console.log(`\n=== ${slug} | ${b.name} | regions: ${b.regions}`);
  for (const jm of b.block.matchAll(/\{ label: '([^']+)', regions: \[([^\]]*)\], photos: \[([\s\S]*?)\] \}/g)) {
    const photos = [...jm[3].matchAll(/\{ k: '([^']+)', alt: '([^']+)', w: (\d+), h: (\d+), fx: ([\d.]+), fy: ([\d.]+)(?:, region: '([^']+)')?(?:, evidence: '([^']*)')?/g)];
    console.log(` job: ${jm[1]} [${jm[2]}]`);
    for (const p of photos) console.log(`   ${p[1]} ${p[3]}x${p[4]} fx${p[5]} fy${p[6]} ${p[7] ?? ''} | ${p[2]}${p[8] ? ' | ev: ' + p[8].slice(0, 90) : ''}`);
  }
}
