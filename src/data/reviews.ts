// Ulasan Google asli dari listing Maps Talenta Neon Box (diambil 13 Desember 2026,
// urutan "Paling relevan"). Kutipan persis dari teks ulasan. Dua ulasan teratas di
// Google berisi gabungan beberapa ulasan dalam satu teks, jadi yang dipakai adalah
// kutipan bersihnya. Ulasan milik akun owner sendiri tidak ditampilkan.
export interface Review {
  name: string;
  rating: number;
  text: string;
  dateLabel: string;
}

export const REVIEWS: Review[] = [
  {
    name: 'Muhammad Ariq Rafiansyah',
    rating: 5,
    dateLabel: '3 bulan lalu',
    text: 'Buat plakat 1 hari langsung jadi. Pelayanan cepat, kualitas bahan bagus, harganya terjangkauu',
  },
  {
    name: 'Durian Roentuh7',
    rating: 5,
    dateLabel: '4 tahun lalu',
    text: 'Kualitas bagus, harga bersahabat, pemasangan cepat dan professional. Thank you Talenta, sukses terus',
  },
  {
    name: 'eva corg',
    rating: 5,
    dateLabel: '1 tahun lalu',
    text: 'Rapi, cepat, harga termasuk miring, dihandle ownernya langsung. Mantab',
  },
  {
    name: 'Joshua Ramoti Purba',
    rating: 5,
    dateLabel: '9 bulan lalu',
    text: 'Cukup puas, pesan huruf timbul galvanis, sudah dipasang dengan baik.',
  },
  {
    name: 'Cen tio',
    rating: 5,
    dateLabel: '2 bulan lalu',
    text: 'Rekomendasi buat UMKM! Harga bersahabat tapi hasil kelas mall',
  },
  {
    name: 'STOK UNGGU LAXX STORE',
    rating: 5,
    dateLabel: '2 bulan lalu',
    text: 'Hasilnya rapi banget! Nyala nya terang, malam keliatan dari jauh. Pengerjaan cepet. Recommended',
  },
];
