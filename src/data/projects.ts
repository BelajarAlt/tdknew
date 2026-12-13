// Studi kasus nyata dari portofolio foto Talenta (carousel "TALENTA PORTO", 98 halaman).
// Foto asli sedang diekspor dari portofolio, slot foto diberi label jelas, tanpa foto stok.
export interface CaseStudy {
  title: string;
  client: string;
  region: string;
  type: string;
  desc: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'Es Teh Indonesia, vendor signage di Banten',
    client: 'Es Teh Indonesia',
    region: 'Banten',
    type: 'Huruf timbul 3D, neon box bulat dua sisi, panel backlit',
    desc: 'Talenta menjadi vendor signage Es Teh Indonesia di Banten, mengerjakan fascia huruf 3D untuk tampak depan outlet, neon box bulat dua sisi yang terbaca dari dua arah jalan, dan panel backlit untuk interior. Kombinasi ini menjaga identitas brand tetap konsisten di setiap outlet.',
  },
  {
    title: 'Mixue, neon box tiang dan panel interior',
    client: 'Mixue',
    region: 'Banten',
    type: 'Neon box tiang dua sisi, panel dinding backlit',
    desc: 'Untuk Mixue, Talenta membuat neon box tiang dua sisi yang menonjol di tepi jalan serta panel dinding backlit untuk interior outlet. Neon box tiang membantu outlet terlihat dari kejauhan, sementara panel interior memperkuat tampilan brand di dalam ruangan.',
  },
  {
    title: 'PLN, huruf timbul stainless dan monumen',
    client: 'PLN',
    region: 'Citra Raya (Tangerang), Cilegon, Serang',
    type: 'Huruf timbul stainless, monumen, neon box',
    desc: 'Pekerjaan untuk PLN meliputi huruf timbul stainless di ULTG Citra Raya dan UPT Cilegon, monumen UPT Cilegon, serta neon box Icon Plus Serang. Huruf stainless dipilih untuk tampilan formal dan ketahanan jangka panjang di lingkungan perusahaan listrik.',
  },
  {
    title: 'Bank BJB, huruf timbul stainless',
    client: 'Bank BJB',
    region: 'Pandeglang dan Banten',
    type: 'Huruf timbul stainless',
    desc: 'Talenta mengerjakan huruf timbul stainless untuk Bank BJB KC Pandeglang dan KCK Banten. Material stainless memberi kesan kokoh dan profesional yang sesuai untuk identitas gedung perbankan, sekaligus tahan cuaca untuk pemakaian outdoor.',
  },
  {
    title: 'Eiger Adventure Store Serang Barat',
    client: 'Eiger',
    region: 'Serang',
    type: 'Neon box projecting, banner tiang',
    desc: 'Di Eiger Adventure Store Serang Barat, Talenta memasang neon box projecting yang menonjol tegak lurus fasad toko serta banner tiang. Keduanya membuat toko mudah dikenali pengendara yang melintas dari dua arah.',
  },
  {
    title: 'TIKI, neon box beberapa cabang',
    client: 'TIKI',
    region: 'Kedaton, Saketi dan Maja (Lebak)',
    type: 'Neon box',
    desc: 'Talenta membuat neon box untuk TIKI di Azalea Kedaton, Saketi, dan Cabang Maja, Lebak. Pekerjaan multi-cabang seperti ini menuntut tampilan yang seragam mengikuti standar brand, termasuk untuk cabang di wilayah Lebak.',
  },
  {
    title: 'Artha Jaya, billboard supermarket bahan bangunan',
    client: 'Artha Jaya',
    region: 'Kramatwatu (Serang) dan Rangkasbitung',
    type: 'Billboard',
    desc: 'Untuk Artha Jaya, Talenta mengerjakan billboard supermarket bahan bangunan di Kramatwatu dan Rangkasbitung. Billboard berukuran besar membantu toko bahan bangunan terlihat jelas dari jalan utama oleh pelanggan dan pengendara yang melintas.',
  },
  {
    title: 'DAP / PT Era National Totalindo, puluhan toko HP se-Banten',
    client: 'DAP (PT Era National Totalindo)',
    region: 'Seluruh Banten',
    type: 'Fascia billboard, neon box tiang',
    desc: 'Talenta menjadi vendor signage DAP/PT Era National Totalindo untuk puluhan toko HP di Banten, berupa fascia billboard tampak depan dan neon box tiang. Skala pekerjaan ini menunjukkan kemampuan produksi dan pemasangan berulang dengan standar tampilan yang sama di banyak titik.',
  },
  {
    title: 'Polda Banten dan Polres Cilegon, signage instansi',
    client: 'Polda Banten, Polres Cilegon',
    region: 'Serang dan Cilegon',
    type: 'Huruf menyala, papan informasi, emblem 3D',
    desc: 'Untuk Polda Banten dan Polres Cilegon, Talenta mengerjakan huruf menyala SPKT, papan informasi, dan emblem 3D. Signage instansi kepolisian menuntut kerapian dan keterbacaan tinggi agar masyarakat mudah menemukan layanan yang dituju.',
  },
  {
    title: 'Pertamina Gas Negara, Stasiun Gas Bojonegara',
    client: 'Pertamina Gas Negara',
    region: 'Bojonegara, Kabupaten Serang',
    type: 'Papan keselamatan, logo 3D',
    desc: 'Di Stasiun Gas Bojonegara, Talenta mengerjakan papan keselamatan dan logo 3D Pertamina Gas Negara. Papan keselamatan di fasilitas energi harus terbaca jelas dan tahan lingkungan operasional, sehingga material dan finishing dipilih mengikuti kebutuhan lokasi.',
  },
];
