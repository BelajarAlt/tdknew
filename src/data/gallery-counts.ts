// Putaran 18: angka skala galeri (dihitung dari inventaris Drive).
// Modul kecil agar homepage tidak ikut memuat data galeri.
export const COUNTS = {
  photos: 1561,
  photosText: '1.561 foto pengerjaan terdokumentasi',
  brands: 271,
  brandsText: '271 brand dan instansi',
  located: 308,
};
export const CATEGORY_COUNTS: Record<string, { brands: number; photos: number }> = {"F&B & Franchise": {"brands": 57, "photos": 202}, "Retail & Jaringan Toko": {"brands": 54, "photos": 575}, "Perkantoran & Perusahaan": {"brands": 32, "photos": 168}, "Instansi & Pemerintahan": {"brands": 42, "photos": 235}, "Kesehatan & Pendidikan": {"brands": 42, "photos": 134}, "Hotel, Venue & Hiburan": {"brands": 9, "photos": 49}, "UMKM & Jasa": {"brands": 29, "photos": 68}, "Lainnya": {"brands": 14, "photos": 130}};
export const SECTOR_PHOTOS: Record<string, number> = {"kuliner": 202, "ritel": 573, "keuangan": 46, "kesehatan": 90, "perusahaan": 319, "pemerintahan": 183, "industri": 49, "wisata": 5, "pendidikan": 45, "hotel": 49};
export const REGION_COUNTS: { name: string; photos: number }[] = [{"name": "Kabupaten Serang", "photos": 85}, {"name": "Kota Serang", "photos": 61}, {"name": "Banten", "photos": 53}, {"name": "Cilegon", "photos": 48}, {"name": "Lebak (Rangkasbitung)", "photos": 22}, {"name": "Pandeglang", "photos": 13}, {"name": "DKI Jakarta", "photos": 8}, {"name": "Kabupaten Tangerang", "photos": 7}, {"name": "Jawa Barat", "photos": 4}, {"name": "Tangerang Selatan", "photos": 3}, {"name": "Lainnya", "photos": 3}, {"name": "Kota Tangerang", "photos": 1}];
