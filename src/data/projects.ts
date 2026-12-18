// Studi kasus nyata dari portofolio foto Talenta: carousel "TALENTA PORTO",
// foto proyek asli dari Ma, dan folder Drive pengerjaan CV. TDK yang Ma
// bagikan pada 2026-12-14 (folder good dan panel desain TDK Design gmaps).
// Setiap kasus di bawah menampilkan foto asli pekerjaannya; tidak ada foto
// stok yang seolah-olah proyek kami.
//
// Kolase per brand (arahan Ma, 2026-12-14, label diperbaiki Putaran 17):
// brand dengan pengerjaan lebih dari satu (DAP, Bee Crepes, Es Teh
// Indonesia, dan lain-lain) ditampilkan sebagian pengerjaannya dalam
// kolase foto, karena pengerjaan sebenarnya bisa jauh lebih banyak
// daripada yang tampil. Field collage berisi foto asli per pengerjaan
// dari src/data/photos/ (<brand>-p<n>.ts); rendering menampilkan kolase
// berlabel "Beberapa hasil pengerjaan kami" bila berisi 2 foto atau lebih.

import { PHOTO_DIMS } from './photo-dims';
import { CASE_EXTRA_PHOTOS } from './case-extra-photos';

export interface CollagePhoto {
  // Kunci foto: nama berkas di src/data/photos/ tanpa ekstensi.
  // Data URI foto dimuat malas per kunci (code-split) oleh
  // src/lib/photo-loader.ts, bukan tertanam di HTML.
  key: string;
  alt: string;
  w: number;
  h: number;
  // Titik fokus subjek signage (0..1) untuk object-position agar subjek
  // selalu utuh dan terpusat pada bingkai crop. Diisi dari QC foto
  // Putaran 17; kosong berarti tengah (0.5, 0.5).
  fx?: number;
  fy?: number;
  // Wilayah pemasangan dari bukti foto (Putaran 18); kosong bila foto
  // tidak memuat bukti lokasi.
  region?: string;
}

// Bidang usaha klien, dipakai section sektor di beranda (Putaran 17).
// Hanya bidang yang benar-benar pernah dikerjakan, dibuktikan kasusnya.
export type SectorId =
  | 'kuliner'
  | 'ritel'
  | 'keuangan'
  | 'pemerintahan'
  | 'pendidikan'
  | 'kesehatan'
  | 'hotel'
  | 'industri'
  | 'properti'
  | 'perusahaan'
  | 'wisata'
  | 'ibadah';

export const SECTORS: { id: SectorId; label: string; blurb: string }[] = [
  { id: 'kuliner', label: 'Kuliner & F&B', blurb: 'Kedai minuman, kopi, restoran, dan brand makanan' },
  { id: 'ritel', label: 'Ritel & Jaringan Toko', blurb: 'Toko, jaringan gerai, dan distribusi' },
  { id: 'keuangan', label: 'Perbankan & Keuangan', blurb: 'Kantor cabang bank dan perusahaan pembiayaan' },
  { id: 'pemerintahan', label: 'Pemerintahan & Instansi', blurb: 'Kepolisian, TNI, dan lembaga layanan publik' },
  { id: 'pendidikan', label: 'Pendidikan', blurb: 'Sekolah dan fasilitas pendidikan' },
  { id: 'kesehatan', label: 'Kesehatan', blurb: 'Klinik, apotek, dan praktik kesehatan' },
  { id: 'hotel', label: 'Hotel & Hospitality', blurb: 'Hotel, function hall, dan venue acara' },
  { id: 'industri', label: 'Industri & Energi', blurb: 'Pabrik, BUMN energi, dan fasilitas utilitas' },
  { id: 'properti', label: 'Properti & Perumahan', blurb: 'Gerbang kawasan, show unit, dan kantor pemasaran perumahan' },
  { id: 'perusahaan', label: 'Perusahaan & Jasa', blurb: 'Kantor perusahaan dan usaha jasa' },
  { id: 'wisata', label: 'Wisata, Taman & Ruang Publik', blurb: 'Kawasan wisata, taman kota, dan ruang publik' },
  { id: 'ibadah', label: 'Rumah Ibadah & Komunitas', blurb: 'Masjid, musholla, dan sign komunitas warga' },
];

export interface CaseStudy {
  title: string;
  client: string;
  sector: SectorId;
  region: string;
  type: string;
  desc: string;
  photoKey?: string;
  photoAlt?: string;
  // Titik fokus subjek untuk foto tunggal (lihat CollagePhoto.fx/fy).
  photoFx?: number;
  photoFy?: number;
  // Kolase pengerjaan satu brand: daftar foto asli (data URI dari
  // src/data/photos/) untuk brand dengan lebih dari satu pengerjaan.
  // Bila terisi 2 foto atau lebih, kolase menggantikan foto tunggal.
  collage?: CollagePhoto[];
  // Foto pengerjaan tambahan di luar kolase utama (Putaran 18: galeri
  // penuh dari folder Drive). Pipeline-nya sama: satu chunk WebP per
  // foto di src/data/photos/, dimensi di photo-dims.ts, titik fokus
  // fx/fy per foto. Rendering galeri penuh memakai allCasePhotos();
  // kartu dan carousel tetap memakai caseStudyPhotos() agar ringkas.
  extraPhotos?: CollagePhoto[];
}

// Daftar foto efektif sebuah kasus: kolase bila tersedia, jika tidak
// foto tunggal, jika tidak ada keduanya daftar kosong (label menyusul).
// Seluruh foto sebuah kasus termasuk foto galeri tambahan. Dipakai
// halaman galeri penuh (Putaran 18); jumlahnya bisa ratusan, jadi
// pemanggil wajib memakai pemuatan malas per foto seperti sekarang.
export function allCasePhotos(cs: CaseStudy): CollagePhoto[] {
  return [...caseStudyPhotos(cs), ...(cs.extraPhotos ?? [])];
}

export function caseStudyPhotos(cs: CaseStudy): CollagePhoto[] {
  if (cs.collage && cs.collage.length > 0) return cs.collage;
  if (cs.photoKey) {
    const d = PHOTO_DIMS[cs.photoKey] ?? { w: 800, h: 600 };
    return [{ key: cs.photoKey, alt: cs.photoAlt ?? `Foto proyek ${cs.client}`, w: d.w, h: d.h, fx: cs.photoFx, fy: cs.photoFy }];
  }
  return [];
}

// Gaya bingkai foto (Putaran 17, QC foto): aspek bingkai mengikuti aspek
// asli foto agar subjek signage tidak terpotong crop. Aspek dibatasi
// 0,75 sampai 2,0 (kolase) atau 1,9 (foto tunggal) agar bingkai tidak
// ekstrem; sisa crop pada foto di luar batas diarahkan titik fokus
// fx/fy lewat object-position.
export function photoFrameStyle(p: CollagePhoto): string {
  const asp = Math.min(2, Math.max(0.75, p.w / p.h));
  let s = `aspect-ratio:${asp.toFixed(3)}`;
  if (p.fx !== undefined || p.fy !== undefined) {
    s += `;object-position:${Math.round((p.fx ?? 0.5) * 100)}% ${Math.round((p.fy ?? 0.5) * 100)}%`;
  }
  return s;
}

export function singleSlotStyle(p: CollagePhoto): string {
  const asp = Math.min(1.9, Math.max(0.75, p.w / p.h));
  return `aspect-ratio:${asp.toFixed(3)}`;
}

export function singleImgStyle(p: CollagePhoto): string {
  if (p.fx === undefined && p.fy === undefined) return '';
  return `object-position:${Math.round((p.fx ?? 0.5) * 100)}% ${Math.round((p.fy ?? 0.5) * 100)}%`;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'Es Teh Indonesia, vendor signage di Banten',
    client: 'Es Teh Indonesia',
    sector: 'kuliner',
    region: 'Banten',
    type: 'Huruf timbul 3D, neon box bulat dua sisi, panel backlit',
    desc: 'Talenta menjadi vendor signage Es Teh Indonesia di Banten, mengerjakan huruf timbul untuk tampak depan outlet, neon box bulat dua sisi yang terbaca dari dua arah jalan, dan panel interior. Foto-foto ini menampilkan sebagian pengerjaan kami untuk brand minuman ini, dari panel huruf timbul hingga neon box bulat yang menyala di malam hari.',
    collage: [
      { key: 'es-teh-indonesia-p1', alt: 'Huruf timbul Es Teh Indonesia pada panel marmer gelap di interior outlet', w: PHOTO_DIMS['es-teh-indonesia-p1'].w, h: PHOTO_DIMS['es-teh-indonesia-p1'].h },
      { key: 'es-teh-indonesia-p2', alt: 'Huruf timbul Es Teh Indonesia pada panel dinding outlet', w: PHOTO_DIMS['es-teh-indonesia-p2'].w, h: PHOTO_DIMS['es-teh-indonesia-p2'].h },
      { key: 'es-teh-indonesia-p3', alt: 'Panel huruf timbul Es Teh Indonesia terpasang di dinding outlet', w: PHOTO_DIMS['es-teh-indonesia-p3'].w, h: PHOTO_DIMS['es-teh-indonesia-p3'].h },
      { key: 'es-teh-indonesia-p4', alt: 'Huruf timbul Es Teh Indonesia pada panel marmer gelap', w: PHOTO_DIMS['es-teh-indonesia-p4'].w, h: PHOTO_DIMS['es-teh-indonesia-p4'].h },
      { key: 'es-teh-indonesia-p5', alt: 'Fasad outlet Es Teh Indonesia dengan signage huruf timbul', w: PHOTO_DIMS['es-teh-indonesia-p5'].w, h: PHOTO_DIMS['es-teh-indonesia-p5'].h },
      { key: 'es-teh-indonesia-p6', alt: 'Tampak depan outlet Es Teh Indonesia dengan papan nama terpasang', w: PHOTO_DIMS['es-teh-indonesia-p6'].w, h: PHOTO_DIMS['es-teh-indonesia-p6'].h },
      { key: 'es-teh-indonesia-p7', alt: 'Fasad outlet Es Teh Indonesia dengan huruf timbul dan neon box', w: PHOTO_DIMS['es-teh-indonesia-p7'].w, h: PHOTO_DIMS['es-teh-indonesia-p7'].h },
      { key: 'es-teh-indonesia-p8', alt: 'Neon box bulat Es Teh Indonesia menyala di fasad outlet', w: PHOTO_DIMS['es-teh-indonesia-p8'].w, h: PHOTO_DIMS['es-teh-indonesia-p8'].h },
    ],
  },
  {
    title: 'Mixue, signage outlet dan neon box',
    client: 'Mixue',
    sector: 'kuliner',
    region: 'Banten',
    type: 'Neon box, papan fasad, panel interior',
    desc: 'Untuk Mixue, Talenta membuat signage fasad outlet, neon box yang menonjol di tepi jalan, serta panel interior. Foto-foto ini menampilkan sebagian pengerjaan kami di beberapa outlet, membantu setiap gerai terlihat dari kejauhan dan memperkuat tampilan brand di dalam ruangan.',
    collage: [
      { key: 'mixue-p1', alt: 'Fasad outlet Mixue dengan signage terpasang', w: PHOTO_DIMS['mixue-p1'].w, h: PHOTO_DIMS['mixue-p1'].h },
      { key: 'mixue-p2', alt: 'Panel interior Mixue dengan logo dan huruf timbul', w: PHOTO_DIMS['mixue-p2'].w, h: PHOTO_DIMS['mixue-p2'].h },
      { key: 'mixue-p3', alt: 'Papan fasad Mixue terpasang di tampak depan outlet', w: PHOTO_DIMS['mixue-p3'].w, h: PHOTO_DIMS['mixue-p3'].h },
      { key: 'mixue-p4', alt: 'Signage Mixue terpasang di fasad gerai', w: PHOTO_DIMS['mixue-p4'].w, h: PHOTO_DIMS['mixue-p4'].h },
      { key: 'mixue-p5', alt: 'Interior outlet Mixue dengan panel signage', w: PHOTO_DIMS['mixue-p5'].w, h: PHOTO_DIMS['mixue-p5'].h },
      { key: 'mixue-p6', alt: 'Neon box Mixue terpasang di gerai', w: PHOTO_DIMS['mixue-p6'].w, h: PHOTO_DIMS['mixue-p6'].h },
    ],
  },
  {
    title: 'Bee Crepes, huruf timbul menyala di banyak outlet',
    client: 'Bee Crepes',
    sector: 'kuliner',
    region: 'Banten',
    type: 'Huruf timbul menyala, signage gerai',
    desc: 'Bee Crepes termasuk brand F&B yang signage-nya dikerjakan Talenta di Banten. Foto-foto ini menampilkan sebagian pengerjaan kami, berupa huruf timbul menyala dan signage gerai Bee Crepes di beberapa outlet, termasuk pengerjaan yang terdokumentasi saat pemasangan.',
    collage: [
      { key: 'beecrepes-p1', alt: 'Huruf timbul menyala Bee Crepes di fasad gerai', w: PHOTO_DIMS['beecrepes-p1'].w, h: PHOTO_DIMS['beecrepes-p1'].h },
      { key: 'beecrepes-p2', alt: 'Signage Bee Crepes menyala di malam hari', w: PHOTO_DIMS['beecrepes-p2'].w, h: PHOTO_DIMS['beecrepes-p2'].h },
      { key: 'beecrepes-p3', alt: 'Huruf timbul Bee Crepes terpasang di gerai', w: PHOTO_DIMS['beecrepes-p3'].w, h: PHOTO_DIMS['beecrepes-p3'].h },
      { key: 'beecrepes-p4', alt: 'Fasad gerai Bee Crepes dengan huruf timbul', w: PHOTO_DIMS['beecrepes-p4'].w, h: PHOTO_DIMS['beecrepes-p4'].h },
      { key: 'beecrepes-p5', alt: 'Huruf menyala Bee Crepes pada malam hari', w: PHOTO_DIMS['beecrepes-p5'].w, h: PHOTO_DIMS['beecrepes-p5'].h },
      { key: 'beecrepes-p6', alt: 'Signage gerai Bee Crepes terpasang', w: PHOTO_DIMS['beecrepes-p6'].w, h: PHOTO_DIMS['beecrepes-p6'].h },
    ],
  },
  {
    title: 'PLN, monumen UPT Cilegon dan papan nama kantor',
    client: 'PLN',
    sector: 'industri',
    region: 'Cilegon dan Serang',
    type: 'Monumen papan nama, papan nama dan huruf timbul',
    desc: 'Pekerjaan untuk PLN yang terdokumentasi di foto kami meliputi monumen papan nama gerbang UPT Cilegon, papan nama dan huruf timbul Sawarna Creativity Lounge UPT Cilegon, serta papan nama Kantor Perwakilan Serang. Signage perusahaan listrik ini dibuat rapi dan terbaca jelas untuk identitas kawasan dan gedung.',
    collage: [
      { key: 'pln-p1', alt: 'Monumen papan nama PLN UPT Cilegon di gerbang kawasan', w: PHOTO_DIMS['pln-p1'].w, h: PHOTO_DIMS['pln-p1'].h },
      { key: 'pln-p2', alt: 'Papan nama dan huruf timbul Sawarna Creativity Lounge PLN UPT Cilegon menyala di malam hari', w: PHOTO_DIMS['pln-p2'].w, h: PHOTO_DIMS['pln-p2'].h },
      { key: 'pln-p3', alt: 'Papan nama PLN Kantor Perwakilan Serang', w: PHOTO_DIMS['pln-p3'].w, h: PHOTO_DIMS['pln-p3'].h },
    ],
  },
  {
    title: 'Bank BJB, signage KC Pandeglang dan KCK Banten',
    client: 'Bank BJB',
    sector: 'keuangan',
    region: 'Pandeglang dan Banten',
    type: 'Huruf timbul dan signage gedung bank',
    desc: 'Talenta mengerjakan signage Bank BJB untuk KC Pandeglang dan KCK Banten, sebagaimana terlihat pada foto-foto ini. Signage gedung perbankan menuntut tampilan kokoh dan profesional yang sesuai untuk identitas kantor cabang, sekaligus tahan cuaca untuk pemakaian outdoor.',
    collage: [
      { key: 'bank-bjb-p1', alt: 'Signage Bank BJB KC Pandeglang terpasang di gedung cabang', w: PHOTO_DIMS['bank-bjb-p1'].w, h: PHOTO_DIMS['bank-bjb-p1'].h },
      { key: 'bank-bjb-p2', alt: 'Signage Bank BJB KCK Banten di fasad gedung', w: PHOTO_DIMS['bank-bjb-p2'].w, h: PHOTO_DIMS['bank-bjb-p2'].h },
      { key: 'bank-bjb-p3', alt: 'Huruf timbul Bank BJB KCK Banten dari sudut lain', w: PHOTO_DIMS['bank-bjb-p3'].w, h: PHOTO_DIMS['bank-bjb-p3'].h },
      { key: 'bank-bjb-p4', alt: 'Papan nama Bank BJB terpasang di gedung', w: PHOTO_DIMS['bank-bjb-p4'].w, h: PHOTO_DIMS['bank-bjb-p4'].h },
    ],
  },
  {
    title: 'BPJS Ketenagakerjaan, totem sign Kantor Wilayah Banten',
    client: 'BPJS Ketenagakerjaan',
    sector: 'pemerintahan',
    region: 'Serang',
    type: 'Totem sign menyala',
    desc: 'Totem sign hijau menyala untuk Kantor Wilayah Banten BPJS Ketenagakerjaan di Serang, dengan logo lingkaran dan aksen diagonal pada panelnya. Panel vertikal yang bercahaya ini terbaca jelas pada malam hari sebagai penanda kantor dari jalan.',
    photoKey: 'bpjs-totem',
    photoAlt: 'Totem sign hijau menyala BPJS Ketenagakerjaan Kantor Wilayah Banten di Serang pada malam hari, dengan logo lingkaran dan aksen diagonal',
  },
  {
    title: 'BCA Finance, papan nama fasad dua gedung',
    client: 'BCA Finance',
    sector: 'keuangan',
    region: '',
    type: 'Papan nama fasad huruf timbul',
    desc: 'Talenta mengerjakan papan nama fasad huruf timbul untuk BCA Finance di dua gedung berbeda, sebagaimana terlihat pada kedua foto ini. Huruf timbul fasad memberi identitas kantor yang jelas terbaca dari jalan pada siang hari.',
    collage: [
      { key: 'bca-finance-p1', alt: 'Papan nama fasad huruf timbul BCA Finance pada gedung kantor', w: PHOTO_DIMS['bca-finance-p1'].w, h: PHOTO_DIMS['bca-finance-p1'].h },
      { key: 'bca-finance-p2', alt: 'Papan nama fasad BCA Finance Grup BCA pada gedung lain', w: PHOTO_DIMS['bca-finance-p2'].w, h: PHOTO_DIMS['bca-finance-p2'].h },
    ],
  },
  {
    title: 'Bank Woori Saudara, neon box fasad dua kantor',
    client: 'Bank Woori Saudara',
    sector: 'keuangan',
    region: 'Pandeglang dan Serang',
    type: 'Neon box fasad',
    desc: 'Neon box fasad untuk Bank Woori Saudara KCP Pandeglang dan KCP Serang. Neon box menyala membuat kantor cabang bank mudah dikenali pada malam hari, termasuk foto pengerjaan saat pemasangan di KCP Pandeglang.',
    collage: [
      { key: 'bank-woori-saudara-p2', alt: 'Neon box fasad Bank Woori Saudara KCP Pandeglang saat proses pemasangan', w: PHOTO_DIMS['bank-woori-saudara-p2'].w, h: PHOTO_DIMS['bank-woori-saudara-p2'].h },
      { key: 'g0676', alt: 'Neon box fasad Bank Woori Saudara KCP Serang menyala di malam hari', w: PHOTO_DIMS['g0676'].w, h: PHOTO_DIMS['g0676'].h, fx: 0.438, fy: 0.575 },
    ],
  },
  {
    title: 'PMI Banten, papan nama gedung dan neon box podcast',
    client: 'PMI Banten',
    sector: 'pemerintahan',
    region: 'Banten',
    type: 'Papan nama menyala, neon box custom interior',
    desc: 'Untuk PMI Provinsi Banten, Talenta mengerjakan papan nama menyala Gedung Serbaguna Pusdiklat dan TUK LSP PMI serta neon box custom interior untuk PMI Banten Podcast. Keduanya membantu pengunjung dan peserta kegiatan menemukan fasilitas PMI dengan mudah.',
    collage: [
      { key: 'pmi-banten-p1', alt: 'Papan nama menyala Gedung Serbaguna Pusdiklat dan TUK LSP PMI Provinsi Banten di malam hari', w: PHOTO_DIMS['pmi-banten-p1'].w, h: PHOTO_DIMS['pmi-banten-p1'].h, fx: 0.2 },
      { key: 'pmi-banten-p2', alt: 'Neon box custom interior PMI Banten Podcast', w: PHOTO_DIMS['pmi-banten-p2'].w, h: PHOTO_DIMS['pmi-banten-p2'].h },
    ],
  },
  {
    title: 'Polda Banten dan Polres Cilegon, signage instansi kepolisian',
    client: 'Polda Banten, Polres Cilegon',
    sector: 'pemerintahan',
    region: 'Serang dan Cilegon',
    type: 'Huruf menyala, papan informasi, emblem dan signage layanan',
    desc: 'Untuk Polda Banten dan Polres Cilegon, Talenta mengerjakan signage layanan seperti SPKT Polda Banten, Direktorat Reserse Kriminal Khusus, Regident, serta papan informasi dan signage Pusat Pelayanan Terpadu Polres Cilegon. Signage instansi kepolisian menuntut kerapian dan keterbacaan tinggi agar masyarakat mudah menemukan layanan yang dituju.',
    collage: [
      { key: 'polda-banten-p1', alt: 'Signage SPKT Polda Banten terpasang', w: PHOTO_DIMS['polda-banten-p1'].w, h: PHOTO_DIMS['polda-banten-p1'].h },
      { key: 'polda-banten-p2', alt: 'Papan Direktorat Reserse Kriminal Khusus Polda Banten', w: PHOTO_DIMS['polda-banten-p2'].w, h: PHOTO_DIMS['polda-banten-p2'].h },
      { key: 'polda-banten-p3', alt: 'Signage Pusat Pelayanan Terpadu Polres Cilegon', w: PHOTO_DIMS['polda-banten-p3'].w, h: PHOTO_DIMS['polda-banten-p3'].h },
      { key: 'polda-banten-p4', alt: 'Signage Presisi kepolisian terpasang', w: PHOTO_DIMS['polda-banten-p4'].w, h: PHOTO_DIMS['polda-banten-p4'].h },
      { key: 'polda-banten-p5', alt: 'Signage Regident kepolisian terpasang', w: PHOTO_DIMS['polda-banten-p5'].w, h: PHOTO_DIMS['polda-banten-p5'].h, fx: 0.45 },
      { key: 'polda-banten-p6', alt: 'Signage Masjid Al-Hidayah Polres Cilegon', w: PHOTO_DIMS['polda-banten-p6'].w, h: PHOTO_DIMS['polda-banten-p6'].h },
    ],
  },
  {
    title: 'Kodim 0602 Serang, huruf timbul instansi',
    client: 'Kodim 0602 Serang',
    sector: 'pemerintahan',
    region: 'Serang',
    type: 'Huruf timbul instansi',
    desc: 'Huruf timbul berwarna hijau untuk Kodim 0602 Serang, terdokumentasi saat proses pemasangan. Huruf timbul instansi militer dibuat tegas dan terbaca jelas sebagai identitas satuan.',
    photoKey: 'kodim-0602-serang',
    photoAlt: 'Huruf timbul hijau Kodim 0602 Serang saat proses pemasangan',
  },
  {
    title: 'SMKN 3 Kota Serang, signage sekolah',
    client: 'SMKN 3 Kota Serang',
    sector: 'pendidikan',
    region: 'Kota Serang',
    type: 'Signage sekolah',
    desc: 'Signage untuk SMKN 3 Kota Serang dari portofolio pekerjaan Talenta. Papan nama sekolah yang jelas membantu siswa, orang tua, dan tamu menemukan lokasi sekolah dengan mudah.',
    photoKey: 'smkn-3-kota-serang',
    photoAlt: 'Signage SMKN 3 Kota Serang terpasang',
  },
  {
    title: 'Pertamina Gas Negara, fasad gedung dan Stasiun Gas Bojonegara',
    client: 'Pertamina Gas Negara',
    sector: 'industri',
    region: 'Bojonegara, Kabupaten Serang',
    type: 'Logo dan huruf timbul fasad, logo interior, papan area stasiun gas',
    desc: 'Pekerjaan untuk Pertamina Gas Negara meliputi logo dan huruf timbul pada fasad gedung, logo interior, serta papan selamat datang area Stasiun Gas Bojonegara. Signage di fasilitas energi harus terbaca jelas dan tahan lingkungan operasional, sehingga material dan finishing dipilih mengikuti kebutuhan lokasi.',
    collage: [
      { key: 'pertamina-gas-negara-p1', alt: 'Logo dan huruf timbul Pertamina Gas Negara pada fasad gedung', w: PHOTO_DIMS['pertamina-gas-negara-p1'].w, h: PHOTO_DIMS['pertamina-gas-negara-p1'].h },
      { key: 'pertamina-gas-negara-p2', alt: 'Logo Pertamina Gas Negara pada interior gedung', w: PHOTO_DIMS['pertamina-gas-negara-p2'].w, h: PHOTO_DIMS['pertamina-gas-negara-p2'].h },
      { key: 'pertamina-gas-negara-p3', alt: 'Papan selamat datang area Stasiun Gas Bojonegara Pertamina Gas Negara', w: PHOTO_DIMS['pertamina-gas-negara-p3'].w, h: PHOTO_DIMS['pertamina-gas-negara-p3'].h },
    ],
  },
  {
    title: 'DAP / PT Era National Totalindo, signage toko HP se-Banten',
    client: 'DAP (PT Era National Totalindo)',
    sector: 'ritel',
    region: 'Seluruh Banten',
    type: 'Papan nama toko, neon box tiang',
    desc: 'Talenta menjadi vendor signage DAP/PT Era National Totalindo untuk toko-toko HP di Banten. Foto-foto ini menampilkan sebagian kecil pengerjaan kami: papan nama ONEDATTA CELL, neon box tiang Al Fatih Cell, serta signage Citra Cell Robotan, Zahira Cell, dan Sahabat Cell. Pengerjaan kami untuk DAP sebenarnya jauh lebih banyak daripada yang tampil di sini, dan skala pekerjaan berulang ini menunjukkan kemampuan produksi dan pemasangan dengan standar tampilan yang sama di banyak titik.',
    collage: [
      { key: 'dap-toko', alt: 'Papan nama toko ONEDATTA CELL terpasang di fasad toko HP, pekerjaan signage Talenta untuk DAP PT Era National Totalindo', w: PHOTO_DIMS['dap-toko'].w, h: PHOTO_DIMS['dap-toko'].h, fx: 0.4 },
      { key: 'dap-p1', alt: 'Neon box tiang hijau Al Fatih Cell jaringan DAP saat proses pemasangan', w: PHOTO_DIMS['dap-p1'].w, h: PHOTO_DIMS['dap-p1'].h },
      { key: 'dap-p2', alt: 'Signage DAP Citra Cell Robotan terpasang di toko', w: PHOTO_DIMS['dap-p2'].w, h: PHOTO_DIMS['dap-p2'].h },
      { key: 'dap-p3', alt: 'Neon box DAP Zahira Cell menyala di malam hari', w: PHOTO_DIMS['dap-p3'].w, h: PHOTO_DIMS['dap-p3'].h },
      { key: 'dap-p4', alt: 'Panel neon box DAP Sahabat Cell terpasang', w: PHOTO_DIMS['dap-p4'].w, h: PHOTO_DIMS['dap-p4'].h },
    ],
  },
  {
    title: 'FDR, papan nama toko ban dan motor',
    client: 'FDR',
    sector: 'ritel',
    region: '',
    type: 'Papan nama toko',
    desc: 'Papan nama untuk toko ban dan motor jaringan FDR, sebagaimana terlihat pada foto-foto ini. Papan nama toko yang terbaca jelas dari jalan membantu pengendara menemukan bengkel dan toko ban dengan cepat.',
    collage: [
      { key: 'fdr-p1', alt: 'Papan nama toko ban dan motor FDR terpasang', w: PHOTO_DIMS['fdr-p1'].w, h: PHOTO_DIMS['fdr-p1'].h },
      { key: 'fdr-p2', alt: 'Signage toko FDR terpasang di fasad toko', w: PHOTO_DIMS['fdr-p2'].w, h: PHOTO_DIMS['fdr-p2'].h },
      { key: 'fdr-p3', alt: 'Papan nama FDR pada toko motor', w: PHOTO_DIMS['fdr-p3'].w, h: PHOTO_DIMS['fdr-p3'].h },
      { key: 'fdr-p4', alt: 'Signage FDR terpasang di tampak depan toko', w: PHOTO_DIMS['fdr-p4'].w, h: PHOTO_DIMS['fdr-p4'].h },
    ],
  },
  {
    title: 'TIKI, neon box beberapa cabang',
    client: 'TIKI',
    sector: 'ritel',
    region: 'Kedaton, Saketi dan Maja (Lebak)',
    type: 'Neon box',
    desc: 'Talenta membuat neon box untuk TIKI di Azalea Kedaton, Saketi, dan Cabang Maja, Lebak. Foto-foto ini menampilkan sebagian pengerjaan multi-cabang kami yang menuntut tampilan seragam mengikuti standar brand, termasuk untuk cabang di wilayah Lebak.',
    collage: [
      { key: 'tiki-p1', alt: 'Neon box TIKI Azalea Kedaton terpasang', w: PHOTO_DIMS['tiki-p1'].w, h: PHOTO_DIMS['tiki-p1'].h },
      { key: 'tiki-p2', alt: 'Neon box TIKI terpasang di cabang', w: PHOTO_DIMS['tiki-p2'].w, h: PHOTO_DIMS['tiki-p2'].h },
      { key: 'tiki-p3', alt: 'Signage TIKI Saketi terpasang', w: PHOTO_DIMS['tiki-p3'].w, h: PHOTO_DIMS['tiki-p3'].h },
      { key: 'tiki-p4', alt: 'Neon box TIKI Cabang Maja Lebak', w: PHOTO_DIMS['tiki-p4'].w, h: PHOTO_DIMS['tiki-p4'].h },
      { key: 'tiki-p5', alt: 'Neon box TIKI menyala di malam hari', w: PHOTO_DIMS['tiki-p5'].w, h: PHOTO_DIMS['tiki-p5'].h },
      { key: 'tiki-p6', alt: 'Papan tiang TIKI saat proses pemasangan', w: PHOTO_DIMS['tiki-p6'].w, h: PHOTO_DIMS['tiki-p6'].h },
    ],
  },
  {
    title: 'Artha Jaya, banner supermarket bahan bangunan',
    client: 'Artha Jaya',
    sector: 'ritel',
    region: 'Kramatwatu (Serang) dan Rangkasbitung',
    type: 'Billboard dan banner',
    desc: 'Untuk Artha Jaya, Talenta mengerjakan billboard supermarket bahan bangunan di Kramatwatu dan Rangkasbitung. Foto ini menampilkan banner Artha Jaya dari portofolio pekerjaan kami. Media berukuran besar membantu toko bahan bangunan terlihat jelas dari jalan utama oleh pelanggan dan pengendara yang melintas.',
    photoKey: 'artha-jaya',
    photoAlt: 'Banner Artha Jaya supermarket bahan bangunan dari portofolio pekerjaan Talenta',
  },
  {
    title: 'Eiger, banner promosi Eiger Vaganza',
    client: 'Eiger',
    sector: 'ritel',
    region: 'Serang',
    type: 'Banner vertikal promosi',
    desc: 'Foto ini menampilkan banner vertikal promosi Eiger Vaganza yang dikerjakan Talenta untuk Eiger di Serang. Banner promosi berukuran besar membantu program toko terbaca jelas oleh pengendara dan pejalan kaki yang melintas.',
    photoKey: 'eiger',
    photoAlt: 'Banner vertikal promosi Eiger Vaganza terpasang, pekerjaan Talenta untuk Eiger',
  },
  {
    title: 'Indomie, branding acara',
    client: 'Indomie',
    sector: 'kuliner',
    region: '',
    type: 'Branding acara dan signage event',
    desc: 'Branding acara untuk Indomie, berupa tenda dan signage event sebagaimana terlihat pada foto-foto ini. Branding acara yang konsisten membuat area kegiatan brand mudah dikenali pengunjung dari kejauhan.',
    collage: [
      { key: 'indomie-p1', alt: 'Tenda branding acara Indomie terpasang', w: PHOTO_DIMS['indomie-p1'].w, h: PHOTO_DIMS['indomie-p1'].h },
      { key: 'indomie-p2', alt: 'Signage event Indomie pada area acara', w: PHOTO_DIMS['indomie-p2'].w, h: PHOTO_DIMS['indomie-p2'].h },
      { key: 'indomie-p3', alt: 'Branding acara Indomie terpasang di lokasi kegiatan', w: PHOTO_DIMS['indomie-p3'].w, h: PHOTO_DIMS['indomie-p3'].h },
      { key: 'indomie-p4', alt: 'Tenda dan signage branding Indomie', w: PHOTO_DIMS['indomie-p4'].w, h: PHOTO_DIMS['indomie-p4'].h },
    ],
  },
  {
    title: 'Xie Boba, Absolutea, dan ELA! Greek Doughnuts, signage gerai F&B',
    client: 'Xie Boba, Absolutea, ELA! Greek Doughnuts',
    sector: 'kuliner',
    region: '',
    type: 'Huruf timbul dan neon box gerai F&B',
    desc: 'Signage gerai F&B untuk Xie Boba (Xi Bo Ba), Absolutea, dan ELA! Greek Doughnuts. Foto-foto ini menampilkan sebagian pengerjaan kami: gerai gabungan ELA! dan Absolutea, huruf timbul Absolutea, serta neon box bulat Xi Bo Ba yang menyala sebagai penanda gerai.',
    collage: [
      { key: 'xieboba-absolutea-ela-p1', alt: 'Gerai ELA! Greek Doughnuts dan Absolutea dengan signage terpasang', w: PHOTO_DIMS['xieboba-absolutea-ela-p1'].w, h: PHOTO_DIMS['xieboba-absolutea-ela-p1'].h },
      { key: 'xieboba-absolutea-ela-p2', alt: 'Huruf timbul Absolutea terpasang di gerai', w: PHOTO_DIMS['xieboba-absolutea-ela-p2'].w, h: PHOTO_DIMS['xieboba-absolutea-ela-p2'].h },
      { key: 'xieboba-absolutea-ela-p3', alt: 'Neon box bulat Xi Bo Ba menyala di gerai', w: PHOTO_DIMS['xieboba-absolutea-ela-p3'].w, h: PHOTO_DIMS['xieboba-absolutea-ela-p3'].h, fy: 0.3 },
      { key: 'xieboba-absolutea-ela-p4', alt: 'Neon signage ELA! dan Xi Bo Ba terpasang', w: PHOTO_DIMS['xieboba-absolutea-ela-p4'].w, h: PHOTO_DIMS['xieboba-absolutea-ela-p4'].h },
    ],
  },
  {
    title: 'Tomoro Coffee, huruf timbul LED menyala',
    client: 'Tomoro Coffee',
    sector: 'kuliner',
    region: '',
    type: 'Huruf timbul LED',
    desc: 'Huruf timbul LED Tomoro Coffee yang menyala di malam hari. Huruf timbul berlampu membuat nama kedai kopi terbaca jelas setelah gelap dan menjadi penanda gerai dari jalan.',
    photoKey: 'tomoro-coffee',
    photoAlt: 'Huruf timbul LED Tomoro Coffee menyala di malam hari',
  },
  {
    title: 'Janji Jiwa, neon box bulat gerai kopi',
    client: 'Janji Jiwa',
    sector: 'kuliner',
    region: '',
    type: 'Neon box bulat dan signage gerai kopi',
    desc: 'Neon box bulat dan signage gerai kopi Janji Jiwa dari portofolio pekerjaan Talenta. Neon box bulat dua sisi membantu gerai kopi dikenali dari dua arah jalan.',
    photoKey: 'janji-jiwa',
    photoAlt: 'Neon box bulat Janji Jiwa terpasang di gerai kopi',
    photoFy: 0.05,
  },
  {
    title: 'Ai-CHA, neon box gerai minuman',
    client: 'Ai-CHA',
    sector: 'kuliner',
    region: '',
    type: 'Neon box gerai minuman',
    desc: 'Neon box gerai minuman Ai-CHA yang menyala di malam hari. Neon box fasad yang bercahaya membuat gerai minuman mudah ditemukan pelanggan setelah gelap.',
    photoKey: 'ai-cha',
    photoAlt: 'Neon box Ai-CHA menyala di fasad gerai minuman pada malam hari',
  },
  {
    title: 'Kimia Farma, papan nama apotek dan klinik',
    client: 'Kimia Farma',
    sector: 'kesehatan',
    region: '',
    type: 'Papan nama apotek dan klinik',
    desc: 'Papan nama Kimia Farma Apotek dan Klinik dari portofolio pekerjaan Talenta. Papan nama fasilitas kesehatan yang jelas membantu masyarakat menemukan apotek dan layanan klinik dengan cepat.',
    photoKey: 'kimia-farma',
    photoAlt: 'Papan nama Kimia Farma Apotek dan Klinik terpasang',
  },
  {
    title: 'Klinik Utama Sentra Medika, huruf timbul LED',
    client: 'Klinik Utama Sentra Medika',
    sector: 'kesehatan',
    region: '',
    type: 'Huruf timbul LED fasad klinik',
    desc: 'Huruf timbul LED Klinik Utama Sentra Medika, terdokumentasi saat proses pemasangan di malam hari. Huruf timbul berlampu pada fasad klinik membuat nama fasilitas kesehatan terbaca jelas kapan pun pasien datang.',
    photoKey: 'klinik-sentra-medika',
    photoAlt: 'Huruf timbul LED Klinik Utama Sentra Medika saat proses pemasangan di malam hari',
  },
  {
    title: 'Forbis Hotel, signage hotel',
    client: 'Forbis Hotel',
    sector: 'hotel',
    region: '',
    type: 'Signage hotel',
    desc: 'Signage Forbis Hotel dari portofolio pekerjaan Talenta, termasuk huruf timbul LED nama hotel yang menyala di malam hari. Signage hotel yang terbaca jelas membantu tamu menemukan lokasi penginapan, terutama pada malam hari.',
    photoKey: 'forbis-hotel',
    photoAlt: 'Huruf timbul LED Forbis Hotel terpasang menyala di malam hari',
  },
  {
    title: 'Bogor Botanical Garden, signage kawasan wisata',
    client: 'Bogor Botanical Garden',
    sector: 'wisata',
    region: 'Bogor, Jawa Barat',
    type: 'Signage kawasan wisata',
    desc: 'Signage untuk Bogor Botanical Garden di Bogor, Jawa Barat, dari portofolio pekerjaan Talenta. Pekerjaan di Jawa Barat ini menunjukkan jangkauan pemasangan kami melampaui Banten untuk kawasan wisata dan fasilitas publik.',
    photoKey: 'bogor-botanical-garden',
    photoAlt: 'Signage Bogor Botanical Garden terpasang di kawasan wisata',
  },
  {
    title: 'Golden Break Billiard & Cafe, huruf timbul dan logo menyala',
    client: 'Golden Break Billiard & Cafe',
    sector: 'kuliner',
    region: '',
    type: 'Huruf timbul akrilik dan logo neon box custom',
    desc: 'Huruf kuning besar dua baris bertuliskan nama Golden Break Billiard & Cafe terpasang menyala di fasad biru, disertai logo maskot neon box custom di sisinya. Kombinasi huruf timbul akrilik dan logo bercahaya membuat fasad tempat biliar dan kafe ini menonjol pada malam hari.',
    photoKey: 'golden-break',
    photoAlt: 'Huruf timbul akrilik kuning besar dua baris Golden Break Billiard & Cafe dan logo maskot menyala di fasad biru',
  },
  {
    title: 'Klinik Gigi Widjaja, papan nama praktik tiang dua sisi',
    client: 'Klinik Gigi Widjaja',
    sector: 'kesehatan',
    region: '',
    type: 'Papan nama praktik tiang dua sisi',
    desc: 'Papan nama praktik tiang dua sisi dengan panel putih empat bidang berisi nama klinik dan nama dokter, dilengkapi lampu di atas tiang. Papan ini terpasang di trotoar depan ruko sehingga terbaca oleh pejalan kaki dan pengendara yang lewat.',
    photoKey: 'klinik-widjaja',
    photoAlt: 'Papan nama praktik tiang dua sisi Klinik Gigi Widjaja di trotoar depan ruko, panel putih empat bidang berisi nama klinik dan dokter dengan lampu di atas tiang',
  },
  {
    title: 'Hannochs, branding toko lampu',
    client: 'Hannochs',
    sector: 'ritel',
    region: '',
    type: 'Branding toko',
    desc: 'Branding fasad toko lampu Hannochs dengan papan atas menyala dan branding besar pada rolling door. Seluruh fasad dirancang sebagai satu tampilan brand sehingga toko terbaca utuh dari jalan, termasuk saat rolling door tertutup.',
    photoKey: 'hannochs',
    photoAlt: 'Fasad toko lampu Hannochs dengan papan atas menyala dan branding besar pada rolling door',
  },
  {
    title: 'PT Deep Digital Development, huruf timbul lobi',
    client: 'PT Deep Digital Development',
    sector: 'perusahaan',
    region: '',
    type: 'Huruf timbul dan logo interior lobi',
    desc: 'Logo dua warna dan huruf timbul nama PT Deep Digital Development terpasang di dinding panel kayu lobi dengan pencahayaan hangat. Signage interior ini menjadi identitas perusahaan yang menyambut tamu di area lobi.',
    photoKey: 'deep-digital',
    photoAlt: 'Logo dua warna dan huruf timbul PT Deep Digital Development di dinding panel kayu lobi dengan pencahayaan hangat',
  },
  {
    title: 'Duren Story, neon box outdoor custom',
    client: 'Duren Story',
    sector: 'kuliner',
    region: '',
    type: 'Neon box outdoor custom',
    desc: 'Neon box outdoor custom berbentuk gelembung ucapan berwarna hijau menyala di fasad gedung Duren Story. Bentuk bebas mengikuti karakter brand ini membuat papan nama mudah dikenali dari kejauhan.',
    photoKey: 'duren-story',
    photoAlt: 'Neon box outdoor custom berbentuk gelembung ucapan hijau menyala Duren Story di fasad gedung',
  },
  {
    title: 'Jonathan Dental, neon box bulat',
    client: 'Jonathan Dental',
    sector: 'kesehatan',
    region: '',
    type: 'Neon box bulat',
    desc: 'Neon box bulat bermuka putih dengan lingkaran merah dan teks melingkar untuk Jonathan Dental, selesai dibuat di workshop Talenta. Bentuk lingkaran dua sisi ini dirancang menonjol tegak lurus fasad agar terbaca dari dua arah jalan.',
    photoKey: 'jonathan-dental',
    photoAlt: 'Neon box bulat Jonathan Dental bermuka putih dengan lingkaran merah dan teks melingkar, selesai dibuat di workshop',
  },
  {
    title: 'Raja Photo Studio, huruf timbul dan neon box custom interior',
    client: 'Raja Photo Studio',
    sector: 'perusahaan',
    region: '',
    type: 'Huruf timbul dan neon box custom akrilik interior',
    desc: 'Huruf timbul merah besar menyala dan neon box custom kuning melengkung terpasang di dinding interior Raja Photo Studio. Keduanya menjadi identitas visual studio foto yang tampil menonjol di dalam ruangan.',
    photoKey: 'raja-photo-studio',
    photoAlt: 'Huruf timbul merah besar menyala dan neon box custom kuning melengkung Raja Photo Studio di dinding interior studio foto',
  },
  {
    title: 'LUXCO, papan nama jaringan toko listrik',
    client: 'LUXCO',
    sector: 'ritel',
    region: 'Kramatwatu (Serang) dan Cilegon',
    type: 'Papan nama toko',
    desc: 'Talenta mengerjakan papan nama LUXCO untuk jaringan toko listrik, antara lain Toko BMS Electric di Kramatwatu, Serang, dan Toko Kian Jaya di Cilegon. Foto-foto ini menampilkan sebagian pengerjaan kami untuk brand lampu ini, dengan tampilan papan yang seragam mengikuti desain LUXCO agar setiap toko mitra mudah dikenali pembeli.',
    collage: [
      { key: 'luxco-p1', alt: 'Papan nama LUXCO terpasang di atas Toko BMS Electric Kramatwatu, Serang', w: PHOTO_DIMS['luxco-p1'].w, h: PHOTO_DIMS['luxco-p1'].h },
      { key: 'luxco-p2', alt: 'Papan nama LUXCO terpasang di Toko Kian Jaya, Cilegon', w: PHOTO_DIMS['luxco-p2'].w, h: PHOTO_DIMS['luxco-p2'].h },
      { key: 'luxco-p3', alt: 'Tampak jalan Toko BMS Electric Kramatwatu dengan papan nama LUXCO terpasang', w: PHOTO_DIMS['luxco-p3'].w, h: PHOTO_DIMS['luxco-p3'].h },
      { key: 'luxco-p4', alt: 'Papan nama LUXCO di Toko Kian Jaya dari sudut lain', w: PHOTO_DIMS['luxco-p4'].w, h: PHOTO_DIMS['luxco-p4'].h },
    ],
  },
  {
    title: 'Bangor, neon box gerai burger',
    client: 'Bangor',
    sector: 'kuliner',
    region: '',
    type: 'Neon box gerai',
    desc: 'Neon box BANGOR yang menyala di meja kasir gerai burger, terdokumentasi saat pemasangan. Neon box di area kasir menjadi titik fokus brand yang langsung terlihat pelanggan saat memesan.',
    photoKey: 'bangor',
    photoAlt: 'Neon box BANGOR menyala di meja kasir gerai burger saat pemasangan',
  },
  {
    title: 'SDN Ujungtebu, papan nama sekolah',
    client: 'SDN Ujungtebu',
    sector: 'pendidikan',
    region: 'Ujungtebu, Serang',
    type: 'Papan nama sekolah',
    desc: 'Papan nama SDN Ujungtebu, Kecamatan Curug, Kota Serang, dengan lambang Kota Serang dan huruf kuning yang terbaca jelas. Papan nama sekolah yang rapi membantu siswa, orang tua, dan tamu menemukan lokasi sekolah dengan mudah.',
    photoKey: 'sdn-ujungtebu',
    photoAlt: 'Papan nama SDN Ujungtebu Kecamatan Curug Kota Serang dengan lambang kota dan huruf kuning',
  },
  {
    title: 'SDN Kampung Baru, papan nama gerbang sekolah',
    client: 'SDN Kampung Baru',
    sector: 'pendidikan',
    region: 'Petir',
    type: 'Papan nama gerbang sekolah',
    desc: 'Papan nama gerbang SDN Kampung Baru, Kecamatan Petir, terpasang di atas pintu masuk sekolah. Papan gerbang ini menjadi penanda utama sekolah bagi siswa dan pengunjung yang datang.',
    photoKey: 'sdn-kampung-baru',
    photoAlt: 'Papan nama gerbang SDN Kampung Baru Kecamatan Petir di atas pintu masuk sekolah',
  },
  {
    title: 'Le Semar Hotel Karawaci, standing sign area kolam',
    client: 'Le Semar Hotel',
    sector: 'hotel',
    region: 'Karawaci',
    type: 'Standing sign',
    desc: 'Standing sign Le Semar Hotel Karawaci di area kolam renang, berisi pemberitahuan larangan membawa makanan dan minuman dari luar. Standing sign seperti ini praktis untuk menyampaikan aturan fasilitas hotel tanpa pemasangan permanen.',
    photoKey: 'le-semar-hotel',
    photoAlt: 'Standing sign Le Semar Hotel Karawaci di area kolam renang berisi larangan makanan dan minuman dari luar',
  },
  {
    title: 'Sagara Lugina Function Hall, huruf timbul stainless backlit',
    client: 'Sagara Lugina Function Hall',
    sector: 'hotel',
    region: '',
    type: 'Huruf timbul stainless mirror backlit',
    desc: 'Huruf timbul stainless mirror bertuliskan Sagara Lugina Function Hall dengan logo backlit menyala di dinding lobi. Kilau stainless dan cahaya belakangnya memberi kesan mewah yang sesuai untuk venue acara dan pernikahan.',
    photoKey: 'sagara-lugina',
    photoAlt: 'Huruf timbul stainless mirror Sagara Lugina Function Hall dengan logo backlit menyala di dinding lobi',
  },
  {
    title: 'Berlian City, huruf timbul gerbang kawasan perumahan',
    client: 'Berlian City',
    sector: 'properti',
    region: '',
    type: 'Huruf timbul LED gerbang kawasan, logo dinding backlit',
    desc: 'Untuk kawasan Berlian City, Talenta mengerjakan huruf timbul LED pada gerbang dan sign kawasan yang menyala di malam hari, serta logo dinding backlit di kantor pemasarannya. Sign kawasan yang terbaca dari jalan membantu calon penghuni dan tamu menemukan gerbang kawasan dengan mudah.',
    collage: [
      { key: 'g1078', alt: 'Huruf timbul led Berlian City, gerbang Berlian City malam', w: 800, h: 450, fx: 0.537, fy: 0.53 },
      { key: 'g1082', alt: 'Huruf timbul led Berlian City, sign kawasan Berlian City malam', w: 800, h: 450, fx: 0.567, fy: 0.407 },
      { key: 'g1758', alt: 'Logo dinding Berlian City, logo backlit kantor pemasaran', w: 800, h: 600, fx: 0.503, fy: 0.577 },
    ],
  },
  {
    title: 'UPT Puskesmas Petir, totem informasi dan penanda UGD 24 Jam',
    client: 'UPT Puskesmas Petir',
    sector: 'kesehatan',
    region: 'Kabupaten Serang',
    type: 'Totem informasi, huruf timbul loket, papan ruangan',
    desc: 'Di UPT Puskesmas Petir, Talenta mengerjakan totem informasi termasuk penanda UGD 24 Jam, huruf timbul di loket pendaftaran, dan papan ruangan di koridor. Penanda yang jelas membantu pasien menemukan layanan sejak dari halaman sampai ke ruang tujuan.',
    collage: [
      { key: 'g1769', alt: 'Totem UPT Puskesmas Petir, totem informasi malam menyala', w: 600, h: 800, fx: 0.416, fy: 0.45 },
      { key: 'g1712', alt: 'Huruf timbul UPT Puskesmas Petir, huruf di loket puskesmas', w: 800, h: 600, fx: 0.532, fy: 0.698 },
      { key: 'g1714', alt: 'Wayfinding UPT Puskesmas Petir, papan ruangan koridor', w: 600, h: 800, fx: 0.327, fy: 0.46 },
    ],
  },
  {
    title: 'Klinik Bilal Medika, huruf timbul LED atap klinik',
    client: 'Klinik Bilal Medika',
    sector: 'kesehatan',
    region: '',
    type: 'Huruf timbul LED atap klinik, papan nama praktik',
    desc: 'Klinik Bilal Medika memakai huruf timbul LED di atap bangunannya agar nama klinik terbaca dari jalan pada malam hari, dilengkapi papan nama praktik di depan klinik. Identitas yang menyala membuat klinik mudah ditemukan pasien yang datang di luar jam terang.',
    collage: [
      { key: 'g0758', alt: 'Huruf timbul led KLINIK BILAL MEDIKA, Huruf timbul atap klinik malam', w: 600, h: 800, fx: 0.55, fy: 0.05 },
      { key: 'g1692', alt: 'Papan nama praktik KLINIK BILAL MEDIKA, papan klinik malam', w: 800, h: 600, fx: 0.531, fy: 0.564 },
    ],
  },
  {
    title: 'BPBD Kota Cilegon, neon box bulat logo dan huruf Pusdalops',
    client: 'BPBD',
    sector: 'pemerintahan',
    region: 'Cilegon',
    type: 'Neon box bulat logo, huruf timbul stainless',
    desc: 'Untuk BPBD Kota Cilegon, Talenta memasang neon box bulat berlogo BPBD dan huruf timbul stainless Pusdalops Kota Cilegon. Dokumentasinya termasuk foto saat pemasangan logo di lokasi.',
    collage: [
      { key: 'g0476', alt: 'Neon box bulat BPBD, Logo BPBD', w: 800, h: 450, fx: 0.509, fy: 0.392 },
      { key: 'g0484', alt: 'Huruf timbul stainless BPBD, Pusda Ops Kota Cilegon', w: 450, h: 800, fx: 0.522, fy: 0.437 },
      { key: 'g0480', alt: 'Neon box bulat BPBD, Pemasangan logo BPBD', w: 600, h: 800, fx: 0.407, fy: 0.465 },
    ],
  },
  {
    title: 'Kantor Pertanahan Kota Serang, huruf timbul fasad dan logo dinding',
    client: 'Kantor Pertanahan Kota Serang',
    sector: 'pemerintahan',
    region: 'Kota Serang',
    type: 'Huruf timbul fasad, logo dinding stainless',
    desc: 'Kantor Pertanahan Kota Serang memakai huruf timbul pada fasad gedungnya dan logo dinding stainless di area layanannya. Signage instansi yang rapi dan terbaca jelas membantu masyarakat mengenali kantor dan menemukan titik layanan pertanahan.',
    collage: [
      { key: 'g1430', alt: 'Huruf timbul Kantor Pertanahan Kota Serang, fasad Kantor Pertanahan Kota Serang', w: 800, h: 600, fx: 0.479, fy: 0.485 },
      { key: 'g1433', alt: 'Huruf timbul stainless Kantor Pertanahan Kota Serang, logo dinding Kantor Pertanahan', w: 600, h: 800, fx: 0.509, fy: 0.394 },
    ],
  },
  {
    title: 'SMKN 1 Gunungkencana, huruf timbul nama sekolah',
    client: 'SMKN 1 Gunungkencana',
    sector: 'pendidikan',
    region: 'Lebak (Rangkasbitung)',
    type: 'Huruf timbul nama sekolah, huruf LED',
    desc: 'SMKN 1 Gunungkencana di Lebak memakai huruf timbul nama sekolah di pagar dan atap bangunannya, termasuk huruf LED yang menyala di malam hari. Dokumentasinya mencakup foto saat pemasangan huruf sekolah di lokasi.',
    collage: [
      { key: 'g1097', alt: 'Huruf timbul led SMKN 1 Gunungkencana, huruf sekolah malam', w: 800, h: 600, fx: 0.537, fy: 0.537 },
      { key: 'g1096', alt: 'Huruf timbul SMKN 1 Gunungkencana, pemasangan huruf sekolah', w: 800, h: 600, fx: 0.471, fy: 0.375 },
    ],
  },
  {
    title: 'PT Flextech Packaging Indonesia, huruf timbul fasad pabrik',
    client: 'PT Flextech Packaging Indonesia',
    sector: 'industri',
    region: '',
    type: 'Huruf timbul fasad pabrik, huruf LED dinding pagar',
    desc: 'PT Flextech Packaging Indonesia memakai huruf timbul pada fasad pabriknya dan huruf LED di dinding pagar kawasan pabrik. Identitas perusahaan yang besar dan terbaca dari jalan memudahkan tamu, pemasok, dan armada logistik menemukan gerbang yang benar.',
    collage: [
      { key: 'g1452', alt: 'Huruf timbul PT. FLEXTECH PACKAGING INDONESIA, huruf timbul fasad pabrik', w: 800, h: 600, fx: 0.523, fy: 0.606 },
      { key: 'g1473', alt: 'Huruf timbul led PT. FLEXTECH PACKAGING INDONESIA, huruf LED dinding pagar pabrik', w: 800, h: 360, fx: 0.461, fy: 0.473 },
    ],
  },
  {
    title: 'Krakatau Posco, huruf timbul stainless Energy Center',
    client: 'Krakatau Posco',
    sector: 'industri',
    region: '',
    type: 'Huruf timbul stainless',
    desc: 'Di Krakatau Posco, Talenta mengerjakan huruf timbul stainless untuk Energy Center. Huruf stainless memberi identitas fasilitas yang tegas dan tahan cuaca untuk lingkungan industri baja.',
    collage: [
      { key: 'g1354', alt: 'Huruf timbul stainless Krakatau Posco, Energy Center Krakatau Posco', w: 800, h: 600, fx: 0.354, fy: 0.577 },
      { key: 'g1355', alt: 'Huruf timbul stainless Krakatau Posco, Energy Center Krakatau Posco', w: 800, h: 600, fx: 0.515, fy: 0.528 },
    ],
  },
];

// Putaran 18: gabungkan foto galeri Drive ke tiap studi kasus sebagai
// extraPhotos (kunci slug sama dengan jangkar di /proyek/).
const caseSlugOf = (client: string) =>
  client.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const cs of CASE_STUDIES) {
  const extra = CASE_EXTRA_PHOTOS[caseSlugOf(cs.client)];
  if (extra && extra.length > 0) cs.extraPhotos = extra;
}
