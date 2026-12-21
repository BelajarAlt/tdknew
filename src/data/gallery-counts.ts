// Putaran 18: angka skala galeri (dihitung dari inventaris Drive).
// Kurasi 2026-12-16: dihitung ulang sesudah penghapusan foto yang dilingkari Ma.
// 2026-12-19: dua foto totem lama UPT Puskesmas Petir (sebelum pengerjaan) dikeluarkan; brand Horison digabung menjadi Forbis Hotel.
// 2026-12-21: audit brand Drive + Google Maps — foto bucket teridentifikasi dipindah ke brand-nya,
// foto buruk layak tampil dan foto Maps lolos verifikasi ditambahkan; hitungan dihitung ulang.
// Modul kecil agar homepage tidak ikut memuat data galeri.
export const COUNTS = {
  photos: 1666,
  photosText: '1,666 foto pengerjaan terdokumentasi'.replace(',', '.'),
  brands: 337,
  brandsText: '337 brand dan instansi',
  located: 344,
};
export const CATEGORY_COUNTS: Record<string, { brands: number; photos: number }> = {"F&B & Franchise": {"brands": 72, "photos": 238}, "Retail & Jaringan Toko": {"brands": 70, "photos": 622}, "Perkantoran & Perusahaan": {"brands": 32, "photos": 148}, "Instansi & Pemerintahan": {"brands": 45, "photos": 257}, "Kesehatan & Pendidikan": {"brands": 53, "photos": 177}, "Hotel, Venue & Hiburan": {"brands": 9, "photos": 62}, "UMKM & Jasa": {"brands": 42, "photos": 99}, "Lainnya": {"brands": 14, "photos": 63}};
export const SECTOR_PHOTOS: Record<string, number> = {"kuliner": 235, "ritel": 608, "keuangan": 59, "kesehatan": 129, "industri": 104, "properti": 61, "perusahaan": 130, "pemerintahan": 148, "ibadah": 21, "wisata": 15, "pendidikan": 47, "hotel": 61};
export const REGION_COUNTS: { name: string; photos: number }[] = [{"name": "Kabupaten Serang", "photos": 94}, {"name": "Kota Serang", "photos": 68}, {"name": "Banten", "photos": 53}, {"name": "Cilegon", "photos": 50}, {"name": "Lebak (Rangkasbitung)", "photos": 22}, {"name": "Pandeglang", "photos": 14}, {"name": "Lebak", "photos": 10}, {"name": "DKI Jakarta", "photos": 8}, {"name": "Kabupaten Tangerang", "photos": 7}, {"name": "Jawa Barat", "photos": 4}, {"name": "Lainnya", "photos": 3}, {"name": "Serang Barat, Serang", "photos": 3}, {"name": "Tangerang Selatan", "photos": 3}, {"name": "Kota Tangerang", "photos": 2}, {"name": "Anyer, Serang", "photos": 1}, {"name": "Lampung Selatan", "photos": 1}, {"name": "Bogor", "photos": 1}];
