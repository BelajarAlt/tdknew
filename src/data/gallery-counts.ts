// Putaran 18: angka skala galeri (dihitung dari inventaris Drive).
// Kurasi 2026-12-16: dihitung ulang sesudah penghapusan foto yang dilingkari Ma.
// 2026-12-19: dua foto totem lama UPT Puskesmas Petir (sebelum pengerjaan) dikeluarkan; brand Horison digabung menjadi Forbis Hotel.
// Modul kecil agar homepage tidak ikut memuat data galeri.
export const COUNTS = {
  photos: 1530,
  photosText: '1.530 foto pengerjaan terdokumentasi',
  brands: 265,
  brandsText: '265 brand dan instansi',
  located: 301,
};
export const CATEGORY_COUNTS: Record<string, { brands: number; photos: number }> = {"F&B & Franchise": {"brands": 56, "photos": 194}, "Retail & Jaringan Toko": {"brands": 52, "photos": 567}, "Perkantoran & Perusahaan": {"brands": 32, "photos": 166}, "Instansi & Pemerintahan": {"brands": 41, "photos": 230}, "Kesehatan & Pendidikan": {"brands": 42, "photos": 132}, "Hotel, Venue & Hiburan": {"brands": 8, "photos": 49}, "UMKM & Jasa": {"brands": 28, "photos": 66}, "Lainnya": {"brands": 14, "photos": 126}};
export const SECTOR_PHOTOS: Record<string, number> = {"kuliner": 194, "ritel": 565, "keuangan": 45, "kesehatan": 88, "perusahaan": 312, "pemerintahan": 178, "industri": 49, "wisata": 5, "pendidikan": 45, "hotel": 49};
export const REGION_COUNTS: { name: string; photos: number }[] = [{"name": "Kabupaten Serang", "photos": 83}, {"name": "Kota Serang", "photos": 60}, {"name": "Banten", "photos": 52}, {"name": "Cilegon", "photos": 45}, {"name": "Lebak (Rangkasbitung)", "photos": 22}, {"name": "Pandeglang", "photos": 13}, {"name": "DKI Jakarta", "photos": 8}, {"name": "Kabupaten Tangerang", "photos": 7}, {"name": "Jawa Barat", "photos": 4}, {"name": "Lainnya", "photos": 3}, {"name": "Tangerang Selatan", "photos": 3}, {"name": "Kota Tangerang", "photos": 1}];
