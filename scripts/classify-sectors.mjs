// Klasifikasi brand galeri ke 12 bidang usaha (2026-12-18).
// Sumber: src/data/gallery.ts (nama brand, kategori, label pekerjaan)
// + klasifikasi manual analisis sektor. Output: src/data/brand-sectors.ts
// dan laporan untuk ditinjau.
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync('src/data/gallery.ts', 'utf8');

// Pisah per blok brand: pola "slug: 'x', name: 'y', cat: 'z'"
const brandRe = /slug: '([^']+)', name: '([^']+)', cat: '([^']+)'(?:, caseSlug: '([^']+)')?, photoCount: (\d+), jobCount: (\d+), regions: \[([^\]]*)\]/g;
const brands = [];
let m;
const matches = [];
while ((m = brandRe.exec(src)) !== null) matches.push(m);
for (let i = 0; i < matches.length; i++) {
  const mm = matches[i];
  const start = mm.index;
  const end = i + 1 < matches.length ? matches[i + 1].index : src.length;
  const block = src.slice(start, end);
  const labels = [...block.matchAll(/\{ label: '([^']+)'/g)].map((x) => x[1]);
  brands.push({
    slug: mm[1], name: mm[2], cat: mm[3], caseSlug: mm[4] ?? null,
    photoCount: Number(mm[5]), jobCount: Number(mm[6]),
    regions: mm[7].split(',').map((s) => s.trim().replace(/^'|'$/g, '')).filter(Boolean),
    labels,
    block,
  });
}
console.log('brands parsed:', brands.length);

// Bidang studi kasus yang sudah ada (projects.ts) untuk brand terhubung.
const proj = readFileSync('src/data/projects.ts', 'utf8');
const caseSector = {};
for (const cm of proj.matchAll(/client: '([^']+)',\n    sector: '([^']+)'/g)) {
  caseSector[cm[1].toLowerCase()] = cm[2];
}
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const caseSectorBySlug = {};
for (const [client, sector] of Object.entries(caseSector)) caseSectorBySlug[slugify(client)] = sector;

const UNCERTAIN = new Set([]);
const EXCLUDE_EVIDENCE = new Set(['kopijalu']); // foto sebelum pengerjaan (Ma)

const RULES = [
  ['ibadah', /masjid|musholla|mushola|al-jami|ar-rohman|ar-rohmaan|al-ikhlas|al-furqon|al-hidayah|gereja|vihara|pura/i],
  ['pendidikan', /smkn|sman|smk |sma |sdn|smpn|smp |mtsn|mts |sekolah|pondok pesantren|pesantren|raudhatul|learning with|jepang-indonesia|universitas|kampus|paud|madrasah/i],
  ['kesehatan', /klinik|puskesmas|apotek|dental|gigi|optik|rumah sakit|rs mata|bidan|medika|kimia farma|retina|glaukoma|bening|praktik|dokter|drg/i],
  ['keuangan', /bank|brilink|bri link|finance|fifgroup|atm|saldo|bca|bjb|woori|pegadaian|koperasi simpan/i],
  ['pemerintahan', /polda|polres|polsek|bpjs|bpbd|pmi |kodim|batalyon|kemenkumham|pengadilan|imigrasi|dinsos|pertanahan|kp\.|kampung panggang|presisi|bhayangkari|disduk|kecamatan|kelurahan|dinas |pemerintah|tni|koramil|satpol|sukahana|gapura kampung/i],
  ['industri', /pln|pertamina|krakatau|posco|flextech|indonesia power|pltu|suralaya|unity concrete|unggul indah|tirta|pabrik|gas negara|haleyora/i],
  ['properti', /residence|berlian city|senayan garden|griya|realty|abadi land|show unit|cataleya|binong|anamping|bumi mutiara|cibalung|gyan|gedung garuda|gedung cendrawasih|elok|perumahan|properti|land\b|hills/i],
  ['hotel', /hotel|losmen|kost|horison|forbis|sagara|le semar|lynn|arisu|penginapan|guest house|villa/i],
  ['wisata', /botanical|alun-alun|taman|playground|wisata|rekreasi|kebun raya/i],
  ['kuliner', /coffee|kopi|burger|chicken|ayam|roti|matcha|teh |boba|crepes|duren|food|warung|kedai|resto|cafe|kafe|bakso|geprek|taichan|almaz|bangor|mixue|janji jiwa|tomoro|westside|manna|topsu|foodpedia|jago perkasa|big burger|co\.choc|unname|golden break|xie|absolutea|ai-cha|indomie|bee |es teh|seafood|mie |sate|nasi|snack|donat|cake|bakery|juice|susu/i],
  ['ritel', /dap|artha jaya|tiki|eiger|hannochs|luxco|fdr|lotte|toko|phone|frozen|solar gard|tazbiya|sense|dealer|ekspedisi|j&t|jne|sicepat|store|mart|grosir|listrik|elektronik|fashion|kerudung|batik|distro|salon.*toko/i],
];

// Override manual dari analisis (nama brand -> bidang)
const OVERRIDES = {
  'teras': 'hotel',
  'tirta': 'industri',
  'kp-panggang': 'ibadah', // sign komunitas/desa -> Rumah Ibadah & Komunitas
  'sukahana': 'ibadah',
  'smile': 'kesehatan',
  'rs-mata-achmad-wardi': 'kesehatan',
  'optik-melawai': 'kesehatan',
  'jeremy-kost': 'hotel',
  'star-kids-playground': 'wisata',
  'taman-lansia': 'wisata',
  'alun-alun-kota-cilegon': 'wisata',
  'taman-simpang': 'wisata',
  'gedung-garuda': 'properti',
  'gedung-cendrawasih': 'properti',
  'tbs-terminal-bakauheni': 'perusahaan',
  'telkomsel-krakatau': 'perusahaan',
  'ccsi': 'perusahaan',
  'pt-sierra-produce': 'perusahaan',
  'gema-pribumi-raya': 'perusahaan',
  'syahla-studio': 'perusahaan',
  'adya-wedding': 'perusahaan',
  'martha-tilaar': 'perusahaan',
  'ahfat-gym': 'perusahaan',
  'sablon-bordir': 'perusahaan',
  'raja-photo-studio': 'perusahaan',
  'pt-deep-digital-development': 'perusahaan',
  'caramel-boba-sugar': 'kuliner',
  'fitri-frozen-food': 'ritel',
  'toko-aneka-snack': 'ritel',
  'jepang-indonesia-network': 'pendidikan',
  'griya-tunjung-teja': 'properti',
  'polres-pandeglang': 'pemerintahan',
  'pt-banten-lintas-samudera': 'perusahaan',
  'jet-express': 'ritel',
  'sidomuncul': 'industri',
  'rajen-photo': 'perusahaan',
  // Diputuskan dari bukti foto inventaris 2026-12-19 (cakupan penuh):
  'ruang-geise': 'ibadah', // Paroki Santa Maria Tak Bernoda, Rangkasbitung
  'banten': 'pemerintahan', // gedung BPJS Ketenagakerjaan Banten
  'halal-indonesia': 'pemerintahan', // logo program Halal Indonesia (BPJPH)
  'd-farm': 'perusahaan', // DD Farm Sentra Padi, Ciruas, Serang
  'jos': 'wisata', // Jangkar Offroad Sukamakmur
  'thikkaviro': 'wisata', // signage tebing air terjun buatan area rekreasi
  'spabis': 'kesehatan', // resepsionis spa
  'nature-s-cafe': 'kuliner',
  'd-besto': 'kuliner',
  'd-celup-chicken-crispy': 'kuliner',
  'klinik-pratama-bening-s': 'kesehatan',
};

function classify(b) {
  if (UNCERTAIN.has(b.slug) || EXCLUDE_EVIDENCE.has(b.slug)) return null;
  if (b.caseSlug && caseSectorBySlug[b.caseSlug]) return caseSectorBySlug[b.caseSlug];
  if (caseSectorBySlug[b.slug]) return caseSectorBySlug[b.slug];
  if (OVERRIDES[b.slug]) return OVERRIDES[b.slug];
  const hay = `${b.name} ${b.labels.join(' ')}`;
  for (const [sector, re] of RULES) {
    if (re.test(hay)) return sector;
  }
  if (b.cat === 'F&B & Franchise') return 'kuliner';
  if (b.cat === 'Retail & Jaringan Toko') return 'ritel';
  if (b.cat === 'Instansi & Pemerintahan') return 'pemerintahan';
  if (b.cat === 'Kesehatan & Pendidikan') return 'kesehatan';
  if (b.cat === 'Hotel, Venue & Hiburan') return 'hotel';
  if (b.cat === 'Perkantoran & Perusahaan' || b.cat === 'UMKM & Jasa') return 'perusahaan';
  return null;
}

const result = {};
const report = {};
for (const b of brands) {
  if (b.slug.startsWith('pengerjaan-lain')) continue;
  const s = classify(b);
  if (s) {
    result[b.slug] = s;
    (report[s] ??= []).push(`${b.name} (${b.photoCount})`);
  } else {
    (report['(tanpa bidang)'] ??= []).push(`${b.name} (${b.photoCount}) [${b.cat}] labels: ${b.labels.slice(0, 3).join(' | ')}`);
  }
}
for (const [s, list] of Object.entries(report)) {
  console.log(`\n== ${s}: ${list.length} brand`);
  console.log(list.join('\n'));
}
writeFileSync('/tmp/brand-sectors.json', JSON.stringify(result, null, 1));
console.log('\nclassified:', Object.keys(result).length);
