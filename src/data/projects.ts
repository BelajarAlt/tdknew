// Studi kasus nyata dari portofolio foto Talenta: carousel "TALENTA PORTO",
// foto proyek asli dari Ma, dan folder Drive pengerjaan CV. TDK yang Ma
// bagikan pada 2026-12-14 (folder good dan panel desain TDK Design gmaps).
// Setiap kasus di bawah menampilkan foto asli pekerjaannya; tidak ada foto
// stok yang seolah-olah proyek kami.
//
// Kolase per brand (arahan Ma, 2026-12-14): brand dengan pengerjaan lebih
// dari satu (DAP, Bee Crepes, Es Teh Indonesia, dan lain-lain) ditampilkan
// sebagai kolase semua pengerjaannya. Field collage berisi foto asli per
// pengerjaan dari src/data/photos/ (<brand>-p<n>.ts); rendering menampilkan
// grid kolase berlabel "Kolase N pengerjaan" bila berisi 2 foto atau lebih.
import { BPJS_TOTEM } from './photos/bpjs-totem';
import { DAP_TOKO } from './photos/dap-toko';
import { GOLDEN_BREAK } from './photos/golden-break';
import { KLINIK_WIDJAJA } from './photos/klinik-widjaja';
import { HANNOCHS } from './photos/hannochs';
import { DEEP_DIGITAL } from './photos/deep-digital';
import { DUREN_STORY } from './photos/duren-story';
import { JONATHAN_DENTAL } from './photos/jonathan-dental';
import { RAJA_PHOTO_STUDIO } from './photos/raja-photo-studio';
import { ARTHA_JAYA } from './photos/artha-jaya';
import { EIGER } from './photos/eiger';
import { TOMORO_COFFEE } from './photos/tomoro-coffee';
import { KLINIK_SENTRA_MEDIKA } from './photos/klinik-sentra-medika';
import { JANJI_JIWA } from './photos/janji-jiwa';
import { AI_CHA } from './photos/ai-cha';
import { KIMIA_FARMA } from './photos/kimia-farma';
import { SMKN_3_KOTA_SERANG } from './photos/smkn-3-kota-serang';
import { KODIM_0602_SERANG } from './photos/kodim-0602-serang';
import { HORISON_HOTEL } from './photos/horison-hotel';
import { BOGOR_BOTANICAL_GARDEN } from './photos/bogor-botanical-garden';
import { ES_TEH_INDONESIA_P1 } from './photos/es-teh-indonesia-p1';
import { ES_TEH_INDONESIA_P2 } from './photos/es-teh-indonesia-p2';
import { ES_TEH_INDONESIA_P3 } from './photos/es-teh-indonesia-p3';
import { ES_TEH_INDONESIA_P4 } from './photos/es-teh-indonesia-p4';
import { ES_TEH_INDONESIA_P5 } from './photos/es-teh-indonesia-p5';
import { ES_TEH_INDONESIA_P6 } from './photos/es-teh-indonesia-p6';
import { ES_TEH_INDONESIA_P7 } from './photos/es-teh-indonesia-p7';
import { ES_TEH_INDONESIA_P8 } from './photos/es-teh-indonesia-p8';
import { MIXUE_P1 } from './photos/mixue-p1';
import { MIXUE_P2 } from './photos/mixue-p2';
import { MIXUE_P3 } from './photos/mixue-p3';
import { MIXUE_P4 } from './photos/mixue-p4';
import { MIXUE_P5 } from './photos/mixue-p5';
import { MIXUE_P6 } from './photos/mixue-p6';
import { BEECREPES_P1 } from './photos/beecrepes-p1';
import { BEECREPES_P2 } from './photos/beecrepes-p2';
import { BEECREPES_P3 } from './photos/beecrepes-p3';
import { BEECREPES_P4 } from './photos/beecrepes-p4';
import { BEECREPES_P5 } from './photos/beecrepes-p5';
import { BEECREPES_P6 } from './photos/beecrepes-p6';
import { PLN_P1 } from './photos/pln-p1';
import { PLN_P2 } from './photos/pln-p2';
import { PLN_P3 } from './photos/pln-p3';
import { BANK_BJB_P1 } from './photos/bank-bjb-p1';
import { BANK_BJB_P2 } from './photos/bank-bjb-p2';
import { BANK_BJB_P3 } from './photos/bank-bjb-p3';
import { BANK_BJB_P4 } from './photos/bank-bjb-p4';
import { BCA_FINANCE_P1 } from './photos/bca-finance-p1';
import { BCA_FINANCE_P2 } from './photos/bca-finance-p2';
import { BANK_WOORI_SAUDARA_P1 } from './photos/bank-woori-saudara-p1';
import { BANK_WOORI_SAUDARA_P2 } from './photos/bank-woori-saudara-p2';
import { PMI_BANTEN_P1 } from './photos/pmi-banten-p1';
import { PMI_BANTEN_P2 } from './photos/pmi-banten-p2';
import { POLDA_BANTEN_P1 } from './photos/polda-banten-p1';
import { POLDA_BANTEN_P2 } from './photos/polda-banten-p2';
import { POLDA_BANTEN_P3 } from './photos/polda-banten-p3';
import { POLDA_BANTEN_P4 } from './photos/polda-banten-p4';
import { POLDA_BANTEN_P5 } from './photos/polda-banten-p5';
import { POLDA_BANTEN_P6 } from './photos/polda-banten-p6';
import { PERTAMINA_GAS_NEGARA_P1 } from './photos/pertamina-gas-negara-p1';
import { PERTAMINA_GAS_NEGARA_P2 } from './photos/pertamina-gas-negara-p2';
import { PERTAMINA_GAS_NEGARA_P3 } from './photos/pertamina-gas-negara-p3';
import { DAP_P1 } from './photos/dap-p1';
import { DAP_P2 } from './photos/dap-p2';
import { DAP_P3 } from './photos/dap-p3';
import { DAP_P4 } from './photos/dap-p4';
import { FDR_P1 } from './photos/fdr-p1';
import { FDR_P2 } from './photos/fdr-p2';
import { FDR_P3 } from './photos/fdr-p3';
import { FDR_P4 } from './photos/fdr-p4';
import { TIKI_P1 } from './photos/tiki-p1';
import { TIKI_P2 } from './photos/tiki-p2';
import { TIKI_P3 } from './photos/tiki-p3';
import { TIKI_P4 } from './photos/tiki-p4';
import { TIKI_P5 } from './photos/tiki-p5';
import { TIKI_P6 } from './photos/tiki-p6';
import { INDOMIE_P1 } from './photos/indomie-p1';
import { INDOMIE_P2 } from './photos/indomie-p2';
import { INDOMIE_P3 } from './photos/indomie-p3';
import { INDOMIE_P4 } from './photos/indomie-p4';
import { XIEBOBA_ABSOLUTEA_ELA_P1 } from './photos/xieboba-absolutea-ela-p1';
import { XIEBOBA_ABSOLUTEA_ELA_P2 } from './photos/xieboba-absolutea-ela-p2';
import { XIEBOBA_ABSOLUTEA_ELA_P3 } from './photos/xieboba-absolutea-ela-p3';
import { XIEBOBA_ABSOLUTEA_ELA_P4 } from './photos/xieboba-absolutea-ela-p4';

export interface CollagePhoto {
  src: string;
  alt: string;
}

export interface CaseStudy {
  title: string;
  client: string;
  region: string;
  type: string;
  desc: string;
  photo?: string;
  photoAlt?: string;
  // Kolase pengerjaan satu brand: daftar foto asli (data URI dari
  // src/data/photos/) untuk brand dengan lebih dari satu pengerjaan.
  // Bila terisi 2 foto atau lebih, kolase menggantikan foto tunggal.
  collage?: CollagePhoto[];
}

// Daftar foto efektif sebuah kasus: kolase bila tersedia, jika tidak
// foto tunggal, jika tidak ada keduanya daftar kosong (label menyusul).
export function caseStudyPhotos(cs: CaseStudy): CollagePhoto[] {
  if (cs.collage && cs.collage.length > 0) return cs.collage;
  if (cs.photo) return [{ src: cs.photo, alt: cs.photoAlt ?? `Foto proyek ${cs.client}` }];
  return [];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'Es Teh Indonesia, vendor signage di Banten',
    client: 'Es Teh Indonesia',
    region: 'Banten',
    type: 'Huruf timbul 3D, neon box bulat dua sisi, panel backlit',
    desc: 'Talenta menjadi vendor signage Es Teh Indonesia di Banten, mengerjakan huruf timbul untuk tampak depan outlet, neon box bulat dua sisi yang terbaca dari dua arah jalan, dan panel interior. Kolase ini menampilkan delapan pengerjaan kami untuk brand minuman ini, dari panel huruf timbul hingga neon box bulat yang menyala di malam hari.',
    collage: [
      { src: ES_TEH_INDONESIA_P1, alt: 'Huruf timbul Es Teh Indonesia pada panel marmer gelap di interior outlet' },
      { src: ES_TEH_INDONESIA_P2, alt: 'Huruf timbul Es Teh Indonesia pada panel dinding outlet' },
      { src: ES_TEH_INDONESIA_P3, alt: 'Panel huruf timbul Es Teh Indonesia terpasang di dinding outlet' },
      { src: ES_TEH_INDONESIA_P4, alt: 'Huruf timbul Es Teh Indonesia pada panel marmer gelap' },
      { src: ES_TEH_INDONESIA_P5, alt: 'Fasad outlet Es Teh Indonesia dengan signage huruf timbul' },
      { src: ES_TEH_INDONESIA_P6, alt: 'Tampak depan outlet Es Teh Indonesia dengan papan nama terpasang' },
      { src: ES_TEH_INDONESIA_P7, alt: 'Fasad outlet Es Teh Indonesia dengan huruf timbul dan neon box' },
      { src: ES_TEH_INDONESIA_P8, alt: 'Neon box bulat Es Teh Indonesia menyala di fasad outlet' },
    ],
  },
  {
    title: 'Mixue, signage outlet dan neon box',
    client: 'Mixue',
    region: 'Banten',
    type: 'Neon box, papan fasad, panel interior',
    desc: 'Untuk Mixue, Talenta membuat signage fasad outlet, neon box yang menonjol di tepi jalan, serta panel interior. Kolase enam foto ini menunjukkan pengerjaan kami di beberapa outlet, membantu setiap gerai terlihat dari kejauhan dan memperkuat tampilan brand di dalam ruangan.',
    collage: [
      { src: MIXUE_P1, alt: 'Fasad outlet Mixue dengan signage terpasang' },
      { src: MIXUE_P2, alt: 'Panel interior Mixue dengan logo dan huruf timbul' },
      { src: MIXUE_P3, alt: 'Papan fasad Mixue terpasang di tampak depan outlet' },
      { src: MIXUE_P4, alt: 'Signage Mixue terpasang di fasad gerai' },
      { src: MIXUE_P5, alt: 'Interior outlet Mixue dengan panel signage' },
      { src: MIXUE_P6, alt: 'Neon box Mixue terpasang di gerai' },
    ],
  },
  {
    title: 'Bee Crepes, huruf timbul menyala di banyak outlet',
    client: 'Bee Crepes',
    region: 'Banten',
    type: 'Huruf timbul menyala, signage gerai',
    desc: 'Bee Crepes termasuk brand F&B yang signage-nya dikerjakan Talenta di Banten. Kolase enam foto ini menampilkan huruf timbul menyala dan signage gerai Bee Crepes di beberapa outlet, termasuk pengerjaan yang terdokumentasi saat pemasangan.',
    collage: [
      { src: BEECREPES_P1, alt: 'Huruf timbul menyala Bee Crepes di fasad gerai' },
      { src: BEECREPES_P2, alt: 'Signage Bee Crepes menyala di malam hari' },
      { src: BEECREPES_P3, alt: 'Huruf timbul Bee Crepes terpasang di gerai' },
      { src: BEECREPES_P4, alt: 'Fasad gerai Bee Crepes dengan huruf timbul' },
      { src: BEECREPES_P5, alt: 'Huruf menyala Bee Crepes pada malam hari' },
      { src: BEECREPES_P6, alt: 'Signage gerai Bee Crepes terpasang' },
    ],
  },
  {
    title: 'PLN, monumen UPT Cilegon dan papan nama kantor',
    client: 'PLN',
    region: 'Cilegon dan Serang',
    type: 'Monumen papan nama, papan nama dan huruf timbul',
    desc: 'Pekerjaan untuk PLN yang terdokumentasi di foto kami meliputi monumen papan nama gerbang UPT Cilegon, papan nama dan huruf timbul Sawarna Creativity Lounge UPT Cilegon, serta papan nama Kantor Perwakilan Serang. Signage perusahaan listrik ini dibuat rapi dan terbaca jelas untuk identitas kawasan dan gedung.',
    collage: [
      { src: PLN_P1, alt: 'Monumen papan nama PLN UPT Cilegon di gerbang kawasan' },
      { src: PLN_P2, alt: 'Papan nama dan huruf timbul Sawarna Creativity Lounge PLN UPT Cilegon menyala di malam hari' },
      { src: PLN_P3, alt: 'Papan nama PLN Kantor Perwakilan Serang' },
    ],
  },
  {
    title: 'Bank BJB, signage KC Pandeglang dan KCK Banten',
    client: 'Bank BJB',
    region: 'Pandeglang dan Banten',
    type: 'Huruf timbul dan signage gedung bank',
    desc: 'Talenta mengerjakan signage Bank BJB untuk KC Pandeglang dan KCK Banten, sebagaimana terlihat pada kolase foto ini. Signage gedung perbankan menuntut tampilan kokoh dan profesional yang sesuai untuk identitas kantor cabang, sekaligus tahan cuaca untuk pemakaian outdoor.',
    collage: [
      { src: BANK_BJB_P1, alt: 'Signage Bank BJB KC Pandeglang terpasang di gedung cabang' },
      { src: BANK_BJB_P2, alt: 'Signage Bank BJB KCK Banten di fasad gedung' },
      { src: BANK_BJB_P3, alt: 'Huruf timbul Bank BJB KCK Banten dari sudut lain' },
      { src: BANK_BJB_P4, alt: 'Papan nama Bank BJB terpasang di gedung' },
    ],
  },
  {
    title: 'BPJS Ketenagakerjaan, totem sign Kantor Wilayah Banten',
    client: 'BPJS Ketenagakerjaan',
    region: 'Serang',
    type: 'Totem sign menyala',
    desc: 'Totem sign hijau menyala untuk Kantor Wilayah Banten BPJS Ketenagakerjaan di Serang, dengan logo lingkaran dan aksen diagonal pada panelnya. Panel vertikal yang bercahaya ini terbaca jelas pada malam hari sebagai penanda kantor dari jalan.',
    photo: BPJS_TOTEM,
    photoAlt: 'Totem sign hijau menyala BPJS Ketenagakerjaan Kantor Wilayah Banten di Serang pada malam hari, dengan logo lingkaran dan aksen diagonal',
  },
  {
    title: 'BCA Finance, papan nama fasad dua gedung',
    client: 'BCA Finance',
    region: '',
    type: 'Papan nama fasad huruf timbul',
    desc: 'Talenta mengerjakan papan nama fasad huruf timbul untuk BCA Finance di dua gedung berbeda, sebagaimana terlihat pada kedua foto ini. Huruf timbul fasad memberi identitas kantor yang jelas terbaca dari jalan pada siang hari.',
    collage: [
      { src: BCA_FINANCE_P1, alt: 'Papan nama fasad huruf timbul BCA Finance pada gedung kantor' },
      { src: BCA_FINANCE_P2, alt: 'Papan nama fasad BCA Finance Grup BCA pada gedung lain' },
    ],
  },
  {
    title: 'Bank Woori Saudara, neon box fasad dua kantor',
    client: 'Bank Woori Saudara',
    region: 'Purwakarta dan Pandeglang',
    type: 'Neon box fasad',
    desc: 'Neon box fasad untuk Bank Woori Saudara KC Purwakarta dan KCP Pandeglang. Neon box menyala membuat kantor cabang bank mudah dikenali pada malam hari, termasuk foto pengerjaan saat pemasangan di KCP Pandeglang.',
    collage: [
      { src: BANK_WOORI_SAUDARA_P1, alt: 'Neon box fasad Bank Woori Saudara KC Purwakarta menyala di malam hari' },
      { src: BANK_WOORI_SAUDARA_P2, alt: 'Neon box fasad Bank Woori Saudara KCP Pandeglang saat proses pemasangan' },
    ],
  },
  {
    title: 'PMI Banten, papan nama gedung dan neon box podcast',
    client: 'PMI Banten',
    region: 'Banten',
    type: 'Papan nama menyala, neon box custom interior',
    desc: 'Untuk PMI Provinsi Banten, Talenta mengerjakan papan nama menyala Gedung Serbaguna Pusdiklat dan TUK LSP PMI serta neon box custom interior untuk PMI Banten Podcast. Keduanya membantu pengunjung dan peserta kegiatan menemukan fasilitas PMI dengan mudah.',
    collage: [
      { src: PMI_BANTEN_P1, alt: 'Papan nama menyala Gedung Serbaguna Pusdiklat dan TUK LSP PMI Provinsi Banten di malam hari' },
      { src: PMI_BANTEN_P2, alt: 'Neon box custom interior PMI Banten Podcast' },
    ],
  },
  {
    title: 'Polda Banten dan Polres Cilegon, signage instansi kepolisian',
    client: 'Polda Banten, Polres Cilegon',
    region: 'Serang dan Cilegon',
    type: 'Huruf menyala, papan informasi, emblem dan signage layanan',
    desc: 'Untuk Polda Banten dan Polres Cilegon, Talenta mengerjakan signage layanan seperti SPKT Polda Banten, Direktorat Reserse Kriminal Khusus, Regident, serta papan informasi dan signage Pusat Pelayanan Terpadu Polres Cilegon. Signage instansi kepolisian menuntut kerapian dan keterbacaan tinggi agar masyarakat mudah menemukan layanan yang dituju.',
    collage: [
      { src: POLDA_BANTEN_P1, alt: 'Signage SPKT Polda Banten terpasang' },
      { src: POLDA_BANTEN_P2, alt: 'Papan Direktorat Reserse Kriminal Khusus Polda Banten' },
      { src: POLDA_BANTEN_P3, alt: 'Signage Pusat Pelayanan Terpadu Polres Cilegon' },
      { src: POLDA_BANTEN_P4, alt: 'Signage Presisi kepolisian terpasang' },
      { src: POLDA_BANTEN_P5, alt: 'Signage Regident kepolisian terpasang' },
      { src: POLDA_BANTEN_P6, alt: 'Signage Masjid Al-Hidayah Polres Cilegon' },
    ],
  },
  {
    title: 'Kodim 0602 Serang, huruf timbul instansi',
    client: 'Kodim 0602 Serang',
    region: 'Serang',
    type: 'Huruf timbul instansi',
    desc: 'Huruf timbul berwarna hijau untuk Kodim 0602 Serang, terdokumentasi saat proses pemasangan. Huruf timbul instansi militer dibuat tegas dan terbaca jelas sebagai identitas satuan.',
    photo: KODIM_0602_SERANG,
    photoAlt: 'Huruf timbul hijau Kodim 0602 Serang saat proses pemasangan',
  },
  {
    title: 'SMKN 3 Kota Serang, signage sekolah',
    client: 'SMKN 3 Kota Serang',
    region: 'Kota Serang',
    type: 'Signage sekolah',
    desc: 'Signage untuk SMKN 3 Kota Serang dari portofolio pekerjaan Talenta. Papan nama sekolah yang jelas membantu siswa, orang tua, dan tamu menemukan lokasi sekolah dengan mudah.',
    photo: SMKN_3_KOTA_SERANG,
    photoAlt: 'Signage SMKN 3 Kota Serang terpasang',
  },
  {
    title: 'Pertamina Gas Negara, fasad gedung dan Stasiun Gas Bojonegara',
    client: 'Pertamina Gas Negara',
    region: 'Bojonegara, Kabupaten Serang',
    type: 'Logo dan huruf timbul fasad, logo interior, papan area stasiun gas',
    desc: 'Pekerjaan untuk Pertamina Gas Negara meliputi logo dan huruf timbul pada fasad gedung, logo interior, serta papan selamat datang area Stasiun Gas Bojonegara. Signage di fasilitas energi harus terbaca jelas dan tahan lingkungan operasional, sehingga material dan finishing dipilih mengikuti kebutuhan lokasi.',
    collage: [
      { src: PERTAMINA_GAS_NEGARA_P1, alt: 'Logo dan huruf timbul Pertamina Gas Negara pada fasad gedung' },
      { src: PERTAMINA_GAS_NEGARA_P2, alt: 'Logo Pertamina Gas Negara pada interior gedung' },
      { src: PERTAMINA_GAS_NEGARA_P3, alt: 'Papan selamat datang area Stasiun Gas Bojonegara Pertamina Gas Negara' },
    ],
  },
  {
    title: 'DAP / PT Era National Totalindo, signage toko HP se-Banten',
    client: 'DAP (PT Era National Totalindo)',
    region: 'Seluruh Banten',
    type: 'Papan nama toko, neon box tiang',
    desc: 'Talenta menjadi vendor signage DAP/PT Era National Totalindo untuk toko-toko HP di Banten. Kolase ini menampilkan lima pengerjaan: papan nama ONEDATTA CELL, neon box tiang Al Fatih Cell, serta signage Citra Cell Robotan, Zahira Cell, dan Sahabat Cell. Skala pekerjaan berulang ini menunjukkan kemampuan produksi dan pemasangan dengan standar tampilan yang sama di banyak titik.',
    collage: [
      { src: DAP_TOKO, alt: 'Papan nama toko ONEDATTA CELL terpasang di fasad toko HP, pekerjaan signage Talenta untuk DAP PT Era National Totalindo' },
      { src: DAP_P1, alt: 'Neon box tiang hijau Al Fatih Cell jaringan DAP saat proses pemasangan' },
      { src: DAP_P2, alt: 'Signage DAP Citra Cell Robotan terpasang di toko' },
      { src: DAP_P3, alt: 'Neon box DAP Zahira Cell menyala di malam hari' },
      { src: DAP_P4, alt: 'Panel neon box DAP Sahabat Cell terpasang' },
    ],
  },
  {
    title: 'FDR, papan nama toko ban dan motor',
    client: 'FDR',
    region: '',
    type: 'Papan nama toko',
    desc: 'Papan nama untuk toko ban dan motor jaringan FDR, sebagaimana terlihat pada kolase empat foto ini. Papan nama toko yang terbaca jelas dari jalan membantu pengendara menemukan bengkel dan toko ban dengan cepat.',
    collage: [
      { src: FDR_P1, alt: 'Papan nama toko ban dan motor FDR terpasang' },
      { src: FDR_P2, alt: 'Signage toko FDR terpasang di fasad toko' },
      { src: FDR_P3, alt: 'Papan nama FDR pada toko motor' },
      { src: FDR_P4, alt: 'Signage FDR terpasang di tampak depan toko' },
    ],
  },
  {
    title: 'TIKI, neon box beberapa cabang',
    client: 'TIKI',
    region: 'Kedaton, Saketi dan Maja (Lebak)',
    type: 'Neon box',
    desc: 'Talenta membuat neon box untuk TIKI di Azalea Kedaton, Saketi, dan Cabang Maja, Lebak. Kolase enam foto ini menunjukkan pengerjaan multi-cabang yang menuntut tampilan seragam mengikuti standar brand, termasuk untuk cabang di wilayah Lebak.',
    collage: [
      { src: TIKI_P1, alt: 'Neon box TIKI Azalea Kedaton terpasang' },
      { src: TIKI_P2, alt: 'Neon box TIKI terpasang di cabang' },
      { src: TIKI_P3, alt: 'Signage TIKI Saketi terpasang' },
      { src: TIKI_P4, alt: 'Neon box TIKI Cabang Maja Lebak' },
      { src: TIKI_P5, alt: 'Neon box TIKI menyala di malam hari' },
      { src: TIKI_P6, alt: 'Papan tiang TIKI saat proses pemasangan' },
    ],
  },
  {
    title: 'Artha Jaya, banner supermarket bahan bangunan',
    client: 'Artha Jaya',
    region: 'Kramatwatu (Serang) dan Rangkasbitung',
    type: 'Billboard dan banner',
    desc: 'Untuk Artha Jaya, Talenta mengerjakan billboard supermarket bahan bangunan di Kramatwatu dan Rangkasbitung. Foto ini menampilkan banner Artha Jaya dari portofolio pekerjaan kami. Media berukuran besar membantu toko bahan bangunan terlihat jelas dari jalan utama oleh pelanggan dan pengendara yang melintas.',
    photo: ARTHA_JAYA,
    photoAlt: 'Banner Artha Jaya supermarket bahan bangunan dari portofolio pekerjaan Talenta',
  },
  {
    title: 'Eiger, banner promosi Eiger Vaganza',
    client: 'Eiger',
    region: 'Serang',
    type: 'Banner vertikal promosi',
    desc: 'Foto ini menampilkan banner vertikal promosi Eiger Vaganza yang dikerjakan Talenta untuk Eiger di Serang. Banner promosi berukuran besar membantu program toko terbaca jelas oleh pengendara dan pejalan kaki yang melintas.',
    photo: EIGER,
    photoAlt: 'Banner vertikal promosi Eiger Vaganza terpasang, pekerjaan Talenta untuk Eiger',
  },
  {
    title: 'Indomie, branding acara',
    client: 'Indomie',
    region: '',
    type: 'Branding acara dan signage event',
    desc: 'Branding acara untuk Indomie, berupa tenda dan signage event sebagaimana terlihat pada kolase empat foto ini. Branding acara yang konsisten membuat area kegiatan brand mudah dikenali pengunjung dari kejauhan.',
    collage: [
      { src: INDOMIE_P1, alt: 'Tenda branding acara Indomie terpasang' },
      { src: INDOMIE_P2, alt: 'Signage event Indomie pada area acara' },
      { src: INDOMIE_P3, alt: 'Branding acara Indomie terpasang di lokasi kegiatan' },
      { src: INDOMIE_P4, alt: 'Tenda dan signage branding Indomie' },
    ],
  },
  {
    title: 'Xie Boba, Absolutea, dan ELA! Greek Doughnuts, signage gerai F&B',
    client: 'Xie Boba, Absolutea, ELA! Greek Doughnuts',
    region: '',
    type: 'Huruf timbul dan neon box gerai F&B',
    desc: 'Signage gerai F&B untuk Xie Boba (Xi Bo Ba), Absolutea, dan ELA! Greek Doughnuts. Kolase ini menampilkan gerai gabungan ELA! dan Absolutea, huruf timbul Absolutea, serta neon box bulat Xi Bo Ba yang menyala sebagai penanda gerai.',
    collage: [
      { src: XIEBOBA_ABSOLUTEA_ELA_P1, alt: 'Gerai ELA! Greek Doughnuts dan Absolutea dengan signage terpasang' },
      { src: XIEBOBA_ABSOLUTEA_ELA_P2, alt: 'Huruf timbul Absolutea terpasang di gerai' },
      { src: XIEBOBA_ABSOLUTEA_ELA_P3, alt: 'Neon box bulat Xi Bo Ba menyala di gerai' },
      { src: XIEBOBA_ABSOLUTEA_ELA_P4, alt: 'Neon signage ELA! dan Xi Bo Ba terpasang' },
    ],
  },
  {
    title: 'Tomoro Coffee, huruf timbul LED menyala',
    client: 'Tomoro Coffee',
    region: '',
    type: 'Huruf timbul LED',
    desc: 'Huruf timbul LED Tomoro Coffee yang menyala di malam hari. Huruf timbul berlampu membuat nama kedai kopi terbaca jelas setelah gelap dan menjadi penanda gerai dari jalan.',
    photo: TOMORO_COFFEE,
    photoAlt: 'Huruf timbul LED Tomoro Coffee menyala di malam hari',
  },
  {
    title: 'Janji Jiwa, neon box bulat gerai kopi',
    client: 'Janji Jiwa',
    region: '',
    type: 'Neon box bulat dan signage gerai kopi',
    desc: 'Neon box bulat dan signage gerai kopi Janji Jiwa dari portofolio pekerjaan Talenta. Neon box bulat dua sisi membantu gerai kopi dikenali dari dua arah jalan.',
    photo: JANJI_JIWA,
    photoAlt: 'Neon box bulat Janji Jiwa terpasang di gerai kopi',
  },
  {
    title: 'Ai-CHA, neon box gerai minuman',
    client: 'Ai-CHA',
    region: '',
    type: 'Neon box gerai minuman',
    desc: 'Neon box gerai minuman Ai-CHA yang menyala di malam hari. Neon box fasad yang bercahaya membuat gerai minuman mudah ditemukan pelanggan setelah gelap.',
    photo: AI_CHA,
    photoAlt: 'Neon box Ai-CHA menyala di fasad gerai minuman pada malam hari',
  },
  {
    title: 'Kimia Farma, papan nama apotek dan klinik',
    client: 'Kimia Farma',
    region: '',
    type: 'Papan nama apotek dan klinik',
    desc: 'Papan nama Kimia Farma Apotek dan Klinik dari portofolio pekerjaan Talenta. Papan nama fasilitas kesehatan yang jelas membantu masyarakat menemukan apotek dan layanan klinik dengan cepat.',
    photo: KIMIA_FARMA,
    photoAlt: 'Papan nama Kimia Farma Apotek dan Klinik terpasang',
  },
  {
    title: 'Klinik Utama Sentra Medika, huruf timbul LED',
    client: 'Klinik Utama Sentra Medika',
    region: '',
    type: 'Huruf timbul LED fasad klinik',
    desc: 'Huruf timbul LED Klinik Utama Sentra Medika, terdokumentasi saat proses pemasangan di malam hari. Huruf timbul berlampu pada fasad klinik membuat nama fasilitas kesehatan terbaca jelas kapan pun pasien datang.',
    photo: KLINIK_SENTRA_MEDIKA,
    photoAlt: 'Huruf timbul LED Klinik Utama Sentra Medika saat proses pemasangan di malam hari',
  },
  {
    title: 'Horison Hotel, signage hotel',
    client: 'Horison Hotel',
    region: '',
    type: 'Signage hotel',
    desc: 'Signage Horison Hotel dari portofolio pekerjaan Talenta. Signage hotel yang terbaca jelas membantu tamu menemukan lokasi penginapan, terutama pada malam hari.',
    photo: HORISON_HOTEL,
    photoAlt: 'Signage Horison Hotel terpasang',
  },
  {
    title: 'Bogor Botanical Garden, signage kawasan wisata',
    client: 'Bogor Botanical Garden',
    region: 'Bogor, Jawa Barat',
    type: 'Signage kawasan wisata',
    desc: 'Signage untuk Bogor Botanical Garden di Bogor, Jawa Barat, dari portofolio pekerjaan Talenta. Pekerjaan di Jawa Barat ini menunjukkan jangkauan pemasangan kami melampaui Banten untuk kawasan wisata dan fasilitas publik.',
    photo: BOGOR_BOTANICAL_GARDEN,
    photoAlt: 'Signage Bogor Botanical Garden terpasang di kawasan wisata',
  },
  {
    title: 'Golden Break Billiard & Cafe, huruf timbul dan logo menyala',
    client: 'Golden Break Billiard & Cafe',
    region: '',
    type: 'Huruf timbul akrilik dan logo neon box custom',
    desc: 'Huruf kuning besar dua baris bertuliskan nama Golden Break Billiard & Cafe terpasang menyala di fasad biru, disertai logo maskot neon box custom di sisinya. Kombinasi huruf timbul akrilik dan logo bercahaya membuat fasad tempat biliar dan kafe ini menonjol pada malam hari.',
    photo: GOLDEN_BREAK,
    photoAlt: 'Huruf timbul akrilik kuning besar dua baris Golden Break Billiard & Cafe dan logo maskot menyala di fasad biru',
  },
  {
    title: 'Klinik Gigi Widjaja, papan nama praktik tiang dua sisi',
    client: 'Klinik Gigi Widjaja',
    region: '',
    type: 'Papan nama praktik tiang dua sisi',
    desc: 'Papan nama praktik tiang dua sisi dengan panel putih empat bidang berisi nama klinik dan nama dokter, dilengkapi lampu di atas tiang. Papan ini terpasang di trotoar depan ruko sehingga terbaca oleh pejalan kaki dan pengendara yang lewat.',
    photo: KLINIK_WIDJAJA,
    photoAlt: 'Papan nama praktik tiang dua sisi Klinik Gigi Widjaja di trotoar depan ruko, panel putih empat bidang berisi nama klinik dan dokter dengan lampu di atas tiang',
  },
  {
    title: 'Hannochs, branding toko lampu',
    client: 'Hannochs',
    region: '',
    type: 'Branding toko',
    desc: 'Branding fasad toko lampu Hannochs dengan papan atas menyala dan branding besar pada rolling door. Seluruh fasad dirancang sebagai satu tampilan brand sehingga toko terbaca utuh dari jalan, termasuk saat rolling door tertutup.',
    photo: HANNOCHS,
    photoAlt: 'Fasad toko lampu Hannochs dengan papan atas menyala dan branding besar pada rolling door',
  },
  {
    title: 'PT Deep Digital Development, huruf timbul lobi',
    client: 'PT Deep Digital Development',
    region: '',
    type: 'Huruf timbul dan logo interior lobi',
    desc: 'Logo dua warna dan huruf timbul nama PT Deep Digital Development terpasang di dinding panel kayu lobi dengan pencahayaan hangat. Signage interior ini menjadi identitas perusahaan yang menyambut tamu di area lobi.',
    photo: DEEP_DIGITAL,
    photoAlt: 'Logo dua warna dan huruf timbul PT Deep Digital Development di dinding panel kayu lobi dengan pencahayaan hangat',
  },
  {
    title: 'Duren Story, neon box outdoor custom',
    client: 'Duren Story',
    region: '',
    type: 'Neon box outdoor custom',
    desc: 'Neon box outdoor custom berbentuk gelembung ucapan berwarna hijau menyala di fasad gedung Duren Story. Bentuk bebas mengikuti karakter brand ini membuat papan nama mudah dikenali dari kejauhan.',
    photo: DUREN_STORY,
    photoAlt: 'Neon box outdoor custom berbentuk gelembung ucapan hijau menyala Duren Story di fasad gedung',
  },
  {
    title: 'Jonathan Dental, neon box bulat',
    client: 'Jonathan Dental',
    region: '',
    type: 'Neon box bulat',
    desc: 'Neon box bulat bermuka putih dengan lingkaran merah dan teks melingkar untuk Jonathan Dental, selesai dibuat di workshop Talenta. Bentuk lingkaran dua sisi ini dirancang menonjol tegak lurus fasad agar terbaca dari dua arah jalan.',
    photo: JONATHAN_DENTAL,
    photoAlt: 'Neon box bulat Jonathan Dental bermuka putih dengan lingkaran merah dan teks melingkar, selesai dibuat di workshop',
  },
  {
    title: 'Raja Photo Studio, huruf timbul dan neon box custom interior',
    client: 'Raja Photo Studio',
    region: '',
    type: 'Huruf timbul dan neon box custom akrilik interior',
    desc: 'Huruf timbul merah besar menyala dan neon box custom kuning melengkung terpasang di dinding interior Raja Photo Studio. Keduanya menjadi identitas visual studio foto yang tampil menonjol di dalam ruangan.',
    photo: RAJA_PHOTO_STUDIO,
    photoAlt: 'Huruf timbul merah besar menyala dan neon box custom kuning melengkung Raja Photo Studio di dinding interior studio foto',
  },
];
