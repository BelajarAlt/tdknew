// ============================================================
// KONFIGURASI BISNIS: satu-satunya tempat mengubah fakta inti.
// Nomor WhatsApp owner terkonfirmasi oleh Ma pada 13 Desember 2026.
// ============================================================
export const WA_NUMBER = '62818767999';
export const WA_DISPLAY = '0818-767-999';

export const SITE_URL = 'https://talentaneonboxserang.vercel.app'; // domain utama sejak 2026-12-14, sebelum domain .com/.co.id
export const BUSINESS_NAME = 'CV. Talenta Daya Kreasi';
export const BRAND_NAME = 'Talenta Neon Box';
export const TAGLINE = 'Neon box, huruf timbul & reklame dari Serang sejak 2008';
export const ADDRESS = 'Jalan Trip Jamaksari Gang Merpati Nomor 25, Sumurpecung, Serang, Banten 42118';
export const ADDRESS_SHORT = 'Sumurpecung, Serang, Banten 42118';
export const HOURS_TEXT = 'Senin-Sabtu 09.00-17.00 WIB';
export const SUNDAY_TEXT = 'Minggu tutup, kunjungan dengan janji temu owner';
export const MAPS_URL = 'https://maps.app.goo.gl/j1Gf9uj3VyZ6h7wPA';
export const MAPS_EMBED =
  'https://www.google.com/maps?q=' +
  encodeURIComponent('Talenta Neon Box Jalan Trip Jamaksari Gang Merpati Nomor 25 Sumurpecung Serang Banten 42118') +
  '&output=embed';
export const FOUNDED = 2008;
export const GOOGLE_RATING = '4.8';

export const AREAS = [
  'Kota Serang',
  'Kabupaten Serang',
  'Cilegon',
  'Kota Tangerang',
  'Kabupaten Tangerang',
  'Tangerang Selatan',
  'Rangkasbitung',
  'Pandeglang',
  'DKI Jakarta',
  'Malingping',
  'Tanjung Lesung',
  'Panimbang',
  'Jawa Barat',
];

// Klien brand dan franchise yang terbukti di portofolio foto Talenta.
export const BRAND_CLIENTS = [
  'Es Teh Indonesia',
  'Mixue',
  'Bee Crepes',
  'DAP',
  'Eiger',
  'TIKI',
  'FDR',
  'Indomie',
  'Janji Jiwa',
  'Kopi Lain Hati',
  'Tomoro Coffee',
  'Ayam Geprek Juara',
  'Ai-CHA',
  'Xie Boba',
  "d'BestO",
  'Hisana',
  'foodpedia',
  'Kimia Farma',
  'Forbis Hotel',
  'Artha Jaya',
  'JNE',
  'J&T Cargo',
  'Golden Break',
  'Hannochs',
  'Duren Story',
  'Raja Photo Studio',
  'Klinik Gigi Widjaja',
  'Jonathan Dental',
  'Absolutea',
  'ELA! Greek Doughnuts',
  'Klinik Utama Sentra Medika',
  'Horison Hotel',
  'LUXCO',
  'Bangor',
  'Le Semar Hotel',
  'Sagara Lugina',
];

// Klien instansi dan perusahaan yang terbukti di portofolio foto Talenta.
export const INSTITUTION_CLIENTS = [
  'PLN',
  'Bank BJB',
  'BCA Finance',
  'Bank Woori Saudara',
  'BPJS Ketenagakerjaan',
  'Pertamina Gas Negara',
  'Polda Banten',
  'Polres Cilegon',
  'Kodim 0602 Serang',
  'PMI Banten',
  'Kemenkumham Kanwil Banten',
  'SMKN 3 Kota Serang',
  'SMKN 1 Gunungkencana',
  'Bogor Botanical Garden Zoo',
  'PT Deep Digital Development',
  'SDN Ujungtebu',
  'SDN Kampung Baru',
];

// Klien unggulan yang terbukti di portofolio foto Talenta (carousel "TALENTA PORTO").
export const CLIENTS = [
  'Es Teh Indonesia',
  'Mixue',
  'Bee Crepes',
  'DAP',
  'PLN',
  'Bank BJB',
  'BPJS Ketenagakerjaan',
  'Pertamina Gas Negara',
  'TIKI',
  'Polda Banten',
];

// Klien lain yang juga terbukti di portofolio foto Talenta, di luar studi
// kasus di atas (brand studi kasus tidak diulang di daftar ini).
export const OTHER_CLIENTS = [
  'Kopi Lain Hati',
  'Ayam Geprek Juara',
  "d'BestO",
  'Hisana',
  'foodpedia',
  'Forbis Hotel',
  'Kemenkumham Kanwil Banten',
  'SMKN 1 Gunungkencana',
  'JNE',
  'J&T Cargo',
];

export function waLink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_DEFAULT = waLink(
  'Halo Talenta Neon Box, saya mau minta penawaran. Kebutuhan saya: [jenis signage], ukuran perkiraan [ ], lokasi [ ]. Terima kasih.'
);

export function waService(service: string): string {
  return waLink(
    `Halo Talenta Neon Box, saya mau minta penawaran ${service}. Ukuran perkiraan [ ], lokasi pemasangan [ ], target terpasang [ ]. Foto lokasi menyusul. Terima kasih.`
  );
}

export function waRegion(region: string): string {
  return waLink(
    `Halo Talenta Neon Box, saya di ${region} mau minta penawaran signage. Jenis [neon box/huruf timbul/reklame], ukuran perkiraan [ ], target terpasang [ ]. Terima kasih.`
  );
}
