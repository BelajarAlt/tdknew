export interface Region {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  distance: string;
  mobilization: string;
  localNotes: string[];
  // Bukti pekerjaan nyata dari portofolio foto Talenta. Kosong = belum ada foto
  // proyek di wilayah itu yang ditampilkan; halaman menulis mobilisasi apa adanya.
  proof: string[];
  coverage: string[];
  faqs: { q: string; a: string }[];
}

export const REGIONS: Region[] = [
  {
    slug: 'serang',
    name: 'Serang',
    title: 'Neon Box & Reklame Serang Sejak 2008 | Talenta',
    description:
      'Jasa neon box, huruf timbul, dan reklame di Kota dan Kabupaten Serang dari workshop lokal Sumurpecung sejak 2008. Survei cepat, pemasangan rapi.',
    h1: 'Neon Box & Reklame di Serang',
    intro:
      'Talenta Neon Box berbasis di Sumurpecung, Serang, jadi untuk Kota dan Kabupaten Serang, Anda berurusan langsung dengan workshop lokal yang bisa survei cepat dan menangani pemasangan tanpa perantara. Sejak 2008 kami membuat neon box, huruf timbul, dan reklame untuk toko, restoran, klinik, kantor, dan instansi di Serang dan sekitarnya.',
    distance: 'Workshop kami di Jalan Trip Jamaksari Gang Merpati Nomor 25, Sumurpecung, Serang, Banten 42118. Untuk lokasi di Kota Serang, survei tatap muka umumnya bisa dijadwalkan paling cepat dibanding wilayah lain.',
    mobilization:
      'Mobilisasi di dalam Serang adalah yang paling ringan di area layanan kami. Untuk Kabupaten Serang yang lebih jauh (misalnya arah Cikande, Kragilan, Anyer, atau Bojonegara), biaya pemasangan dihitung di penawaran mengikuti jarak dan kebutuhan akses lokasi.',
    localNotes: [
      'Sebagai workshop lokal, perbaikan dan servis signage di Serang bisa ditangani lebih cepat karena tim dan material berada di kota yang sama.',
      'Pengurusan pajak reklame untuk lokasi di Serang dikerjakan sendiri oleh Talenta sebagai bagian dari layanan.',
      'Kunjungan ke workshop Senin-Sabtu 09.00-17.00 WIB; Minggu tutup, kunjungan dengan janji temu owner.',
    ],
    proof: [
      'Eiger Adventure Store Serang Barat: neon box projecting dan banner tiang',
      'PLN Icon Plus Serang: neon box',
      'Polda Banten: huruf menyala SPKT, papan informasi, emblem 3D',
      'Artha Jaya Kramatwatu: billboard supermarket bahan bangunan',
      'Pertamina Gas Negara Stasiun Gas Bojonegara: papan keselamatan dan logo 3D',
      'Kodim 0602 Serang dan SMKN 3 Kota Serang: signage instansi dan sekolah',
      'Kemenkumham Kanwil Banten: signage kantor wilayah',
      'Ayam Geprek Juara Cabang Serang dan Bening’s Serang: signage outlet dan klinik',
    ],
    coverage: ['Kota Serang', 'Kabupaten Serang', 'Cikande', 'Kragilan', 'Ciruas', 'Anyer', 'Bojonegara', 'Pamarayan', 'Jawilan'],
    faqs: [
      { q: 'Bisa survei lokasi di Serang hari ini?', a: 'Jadwal survei diatur owner mengikuti antrean. Kirim alamat dan foto lokasi lewat WhatsApp agar kebutuhan Anda bisa dinilai dan dijadwalkan.' },
      { q: 'Workshop boleh didatangi langsung?', a: 'Boleh pada jam kerja Senin-Sabtu 09.00-17.00 WIB. Hari Minggu tutup; kunjungan di luar jam tersebut dengan janji temu owner.' },
      { q: 'Pemasangan di Kabupaten Serang yang jauh bisa?', a: 'Bisa. Kami melayani seluruh Banten, dan biaya pemasangannya dihitung transparan di penawaran.' },
    ],
  },
  {
    slug: 'cilegon',
    name: 'Cilegon',
    title: 'Neon Box & Huruf Timbul Cilegon: Pasang dari Serang | Talenta',
    description:
      'Pembuatan dan pemasangan neon box, huruf timbul stainless, dan reklame di Cilegon. Workshop Serang sejak 2008, material tahan korosi pesisir.',
    h1: 'Neon Box & Huruf Timbul di Cilegon',
    intro:
      'Untuk Cilegon, Talenta Neon Box mengerjakan neon box, huruf timbul, dan reklame dari workshop Serang dengan perhatian khusus pada material tahan korosi, penting untuk kota pesisir dan kawasan industri. Pemasangan dilakukan tim kami sendiri, dan pengurusan pajak reklame bisa termasuk dalam lingkup pekerjaan.',
    distance:
      'Cilegon berjarak kurang lebih 25–30 km dari workshop kami di Serang, umumnya sekitar 45–60 menit perjalanan darat tergantung lalu lintas. Survei tatap muka mudah dijadwalkan; penilaian awal juga bisa dari foto/video lokasi.',
    mobilization:
      'Mobilisasi Serang–Cilegon termasuk ringan. Biaya pemasangan dihitung mengikuti ukuran signage, ketinggian pasang, dan kebutuhan akses di lokasi, disampaikan terbuka di penawaran sebelum pekerjaan dimulai.',
    localNotes: [
      'Udara pesisir dan lingkungan industri membuat pilihan material penting: stainless dan finishing anti-karat lebih disarankan untuk signage outdoor jangka panjang di Cilegon.',
      'Untuk kebutuhan perusahaan dan kawasan industri, kami terbiasa bekerja mengikuti jadwal dan ketentuan akses lokasi proyek.',
      'Servis dan perbaikan signage lama di Cilegon bisa dijadwalkan bersamaan dengan survei pemasangan baru.',
    ],
    proof: [
      'PLN UPT Cilegon: huruf timbul stainless dan monumen',
      'Polres Cilegon: signage instansi kepolisian',
      'Biydan Cilegon dan TBK Bromo Cilegon: signage usaha lokal',
    ],
    coverage: ['Kota Cilegon', 'Ciwandan', 'Citangkil', 'Gerogol', 'Purwakarta (Cilegon)', 'Jombang (Cilegon)', 'Cibeber', 'Grogol'],
    faqs: [
      { q: 'Material apa yang tahan di Cilegon yang dekat laut?', a: 'Untuk outdoor jangka panjang kami umumnya menyarankan stainless dan rangka/finishing anti-karat. Spesifikasi final dibahas di penawaran mengikuti titik pasang dan paparan cuaca.' },
      { q: 'Bisa mengerjakan signage untuk perusahaan/industri?', a: 'Bisa. Kami melayani kebutuhan perusahaan, termasuk nama gedung, signage kawasan, dan papan informasi, dengan jadwal mengikuti ketentuan lokasi.' },
      { q: 'Berapa lama dari Serang ke Cilegon untuk pemasangan?', a: 'Perjalanan tim umumnya di bawah satu jam. Jadwal pasang diatur setelah produksi selesai dan akses lokasi siap.' },
    ],
  },
  {
    slug: 'tangerang',
    name: 'Tangerang',
    title: 'Neon Box Tangerang & Tangsel | Talenta Serang',
    description:
      'Jasa neon box, huruf timbul, dan reklame untuk Tangerang dan Tangerang Selatan. Produksi di Serang, pemasangan oleh tim Talenta sejak 2008.',
    h1: 'Neon Box & Reklame di Tangerang',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Kota Tangerang, Kabupaten Tangerang, dan Tangerang Selatan. Produksi dikerjakan di workshop Serang, pemasangan dilakukan tim kami di lokasi Anda. Layanan ini cocok untuk ruko, outlet franchise, klinik, dan kantor yang butuh signage rapi tanpa mengurus banyak vendor.',
    distance:
      'Tangerang berjarak kurang lebih 70–90 km dari Serang, umumnya 1,5–2 jam perjalanan tergantung titik lokasi dan lalu lintas tol. Penilaian awal kami lakukan dari foto/video lokasi agar survei tatap muka cukup sekali dan tepat sasaran.',
    mobilization:
      'Biaya mobilisasi dan pemasangan ke Tangerang dihitung di penawaran mengikuti jarak, ukuran signage, dan kebutuhan akses (ketinggian, scaffolding, jam pasang). Untuk beberapa titik dalam satu kawasan, pemasangan bisa digabung dalam satu perjalanan.',
    localNotes: [
      'Kawasan ruko dan perumahan baru di Tangerang banyak membutuhkan papan nama seragam untuk outlet. Kami bisa membuat beberapa unit dengan standar tampilan yang sama.',
      'Untuk lokasi di dalam mal atau kawasan berizin khusus, jadwal pasang mengikuti ketentuan pengelola; sampaikan ketentuannya saat konsultasi.',
      'Pengurusan pajak reklame untuk lokasi Tangerang bisa termasuk dalam lingkup pekerjaan sesuai kesepakatan.',
    ],
    proof: [
      'PLN ULTG Citra Raya, Tangerang: huruf timbul stainless',
    ],
    coverage: ['Kota Tangerang', 'Kabupaten Tangerang', 'Tangerang Selatan', 'Cikupa', 'Balaraja', 'Tigaraksa', 'Serpong', 'BSD', 'Ciputat', 'Pamulang'],
    faqs: [
      { q: 'Survei ke Tangerang bagaimana caranya?', a: 'Kirim foto tampak depan lokasi, perkiraan ukuran, dan titik pasang lewat WhatsApp. Dari situ kami nilai kebutuhan, lalu survei tatap muka dijadwalkan bila diperlukan sebelum produksi.' },
      { q: 'Bisa pasang malam hari mengikuti jam mal?', a: 'Jadwal pemasangan bisa menyesuaikan ketentuan pengelola lokasi. Sampaikan aturan jam kerja lokasi Anda saat konsultasi agar masuk perhitungan.' },
      { q: 'Beberapa outlet sekaligus bisa?', a: 'Bisa. Untuk kebutuhan multi-outlet, desain dan material dibuat seragam dan pemasangan dijadwalkan per titik dalam satu rangkaian perjalanan.' },
    ],
  },
  {
    slug: 'jakarta',
    name: 'Jakarta',
    title: 'Vendor Signage Jakarta: Neon Box & Huruf Timbul | Talenta',
    description:
      'Pembuatan dan pemasangan neon box, huruf timbul, dan signage gedung di DKI Jakarta oleh Talenta Neon Box dari Serang sejak 2008. Chat WhatsApp.',
    h1: 'Neon Box & Signage di Jakarta',
    intro:
      'Untuk DKI Jakarta, Talenta Neon Box berperan sebagai vendor signage yang mengerjakan produksi di workshop Serang dan pemasangan di lokasi Anda: neon box, huruf timbul, papan nama, dan signage gedung untuk outlet, kantor, dan proyek berskala. Satu pintu dari desain sampai terpasang, termasuk bantuan pengurusan pajak reklame.',
    distance:
      'Jakarta berjarak kurang lebih 90–110 km dari Serang, umumnya 2–3 jam perjalanan tergantung titik dan lalu lintas. Karena itu proses kami dimulai dari penilaian foto/video lokasi dan pengukuran awal jarak jauh, lalu survei tatap muka untuk finalisasi.',
    mobilization:
      'Mobilisasi Jakarta dihitung transparan di penawaran: jarak, ukuran dan jumlah unit, ketinggian pasang, serta kebutuhan akses gedung. Untuk proyek multi-titik, pemasangan dirangkai dalam perjalanan terjadwal agar efisien.',
    localNotes: [
      'Pemasangan di gedung Jakarta umumnya mengikuti ketentuan pengelola: jam kerja, izin akses, dan standar keselamatan. Sampaikan ketentuannya sejak awal agar jadwal realistis.',
      'Untuk brand dan franchise, kami bisa menjaga konsistensi material, warna, dan bentuk huruf antar-outlet mengikuti standar brand Anda.',
      'Pengurusan pajak reklame di Jakarta memiliki ketentuan daerahnya sendiri; ruang lingkup bantuan kami jelaskan di penawaran.',
    ],
    proof: [],
    coverage: ['Jakarta Pusat', 'Jakarta Utara', 'Jakarta Barat', 'Jakarta Selatan', 'Jakarta Timur', 'Kepulauan Seribu (proyek khusus)'],
    faqs: [
      { q: 'Apakah Talenta menerima proyek signage berskala di Jakarta?', a: 'Ya, kami melayani kebutuhan outlet, kantor, dan proyek dengan produksi terpusat di Serang dan pemasangan terjadwal di Jakarta. Sampaikan jumlah titik dan target jadwal Anda.' },
      { q: 'Bagaimana proses survei untuk Jakarta?', a: 'Dimulai dari foto/video lokasi dan denah bila ada. Survei tatap muka dilakukan untuk pengukuran final sebelum produksi, terutama untuk signage fasad dan gedung.' },
      { q: 'Bisa mengikuti standar brand franchise?', a: 'Bisa. Kirim guideline brand (warna, font, material) dan kami produksi mengikuti standar tersebut untuk persetujuan Anda sebelum pemasangan.' },
    ],
  },
  {
    slug: 'banten',
    name: 'Banten',
    title: 'Neon Box Banten: Serang, Cilegon, Tangerang | Talenta',
    description:
      'Jasa neon box, huruf timbul, dan reklame untuk seluruh Banten: Serang, Cilegon, Tangerang, Pandeglang, Lebak, dan sekitarnya. Talenta sejak 2008.',
    h1: 'Neon Box & Reklame di Banten',
    intro:
      'Talenta Neon Box melayani seluruh Banten sebagai satu kesatuan wilayah: dari Serang, Cilegon, Tangerang, dan Tangerang Selatan di utara, sampai Rangkasbitung, Pandeglang, Malingping, Tanjung Lesung, dan Panimbang di selatan. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda, dengan biaya pemasangan yang dihitung terbuka di penawaran.',
    distance:
      'Jarak dari workshop Serang bervariasi per titik: Cilegon umumnya di bawah satu jam, Tangerang 1,5-2 jam, Pandeglang dan Rangkasbitung 40-60 km, sedangkan Malingping, Tanjung Lesung, dan Panimbang bisa 90-120 km lebih dengan waktu tempuh beberapa jam mengikuti kondisi jalan. Penilaian awal dari foto/video lokasi membantu menentukan jadwal yang tepat.',
    mobilization:
      'Biaya mobilisasi dan pemasangan di Banten dihitung di penawaran mengikuti jarak, kondisi akses jalan, ukuran signage, dan apakah pemasangan bisa digabung dengan titik lain searah. Semua wilayah di Banten adalah prioritas bagi kami, dan tidak ada biaya tersembunyi: semua masuk penawaran sebelum produksi.',
    localNotes: [
      'Untuk kawasan wisata seperti Tanjung Lesung dan Panimbang, signage penginapan, restoran, dan usaha wisata terbantu neon box yang terbaca malam hari oleh pengunjung.',
      'Material outdoor untuk area pesisir Banten disarankan tahan korosi; pilihan stainless dan finishing anti-karat dibahas di penawaran.',
      'Jadwal pemasangan jarak jauh direncanakan mengikuti cuaca dan kesiapan akses lokasi agar tim tidak bolak-balik.',
    ],
    proof: [
      'Bank BJB KC Pandeglang: huruf timbul stainless',
      'TIKI Cabang Maja, Lebak: neon box',
      'Artha Jaya Rangkasbitung: billboard supermarket bahan bangunan',
      'TIKI Saketi: neon box',
      'SMKN 1 Gunungkencana: signage sekolah',
      'Kantor desa di Kabupaten Pandeglang: papan nama instansi desa',
      'PLN UPT Cilegon dan Polres Cilegon: signage instansi',
      'Eiger Adventure Store Serang Barat dan Polda Banten: signage retail dan instansi',
    ],
    coverage: ['Kota Serang', 'Kabupaten Serang', 'Cilegon', 'Kota Tangerang', 'Kabupaten Tangerang', 'Tangerang Selatan', 'Rangkasbitung', 'Pandeglang', 'Malingping', 'Tanjung Lesung', 'Panimbang', 'Labuan', 'Saketi', 'Menes', 'Bayah'],
    faqs: [
      { q: 'Daerah saya jauh, apakah tetap dilayani?', a: 'Tetap dilayani. Kami melayani seluruh Banten, dan semua wilayah adalah prioritas bagi kami. Kirim lokasi dan foto titik pasang agar biaya dan jadwal bisa dihitung akurat.' },
      { q: 'Survei harus tatap muka?', a: 'Untuk lokasi jauh, penilaian awal cukup dari foto dan video lokasi. Survei tatap muka dilakukan bila pengukuran final membutuhkannya, sekalian dirangkai dengan jadwal pemasangan.' },
      { q: 'Signage untuk penginapan/restoran wisata bisa?', a: 'Bisa. Neon box dan huruf timbul LED membantu usaha wisata terlihat malam hari. Sampaikan konsep dan ukuran perkiraan Anda lewat WhatsApp.' },
    ],
  },
  {
    slug: 'bogor',
    name: 'Bogor',
    title: 'Neon Box & Huruf Timbul Bogor | Talenta Serang',
    description:
      'Pembuatan dan pemasangan neon box, huruf timbul, dan signage perusahaan di Kota dan Kabupaten Bogor. Workshop Serang sejak 2008, terbukti di Bogor Botanical Garden.',
    h1: 'Neon Box & Signage di Bogor',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan signage perusahaan untuk Kota Bogor, Kabupaten Bogor, kawasan Cibinong–Sentul, dan koridor wisata Puncak. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda, termasuk bantuan pengurusan pajak reklame sesuai lingkup pekerjaan.',
    distance:
      'Bogor berjarak kurang lebih 110–130 km dari Serang via tol, umumnya 2–3,5 jam perjalanan. Puncak (Cisarua, Megamendung) sekitar 140–150 km dan bisa lebih lama pada akhir pekan. Penilaian awal dari foto/video lokasi membantu menentukan jadwal yang tepat.',
    mobilization:
      'Biaya mobilisasi dan pemasangan ke Bogor dihitung di penawaran mengikuti jarak, ukuran signage, ketinggian pasang, dan kebutuhan akses lokasi. Pemasangan beberapa titik dalam satu kawasan bisa digabung dalam satu rangkaian perjalanan.',
    localNotes: [
      'Bogor memadukan wisata, kampus, kuliner, pemerintahan kabupaten di Cibinong, dan kawasan industri di Sentul–Gunung Putri; kebutuhan signage-nya beragam dari neon box kuliner sampai huruf timbul gedung perusahaan.',
      'Untuk koridor Puncak, signage yang terbaca malam hari dan material tahan lembap pegunungan menentukan umur dan keterbacaan papan nama Anda.',
      'Untuk lokasi di dalam mal atau kawasan berizin khusus, jadwal pasang mengikuti ketentuan pengelola; sampaikan ketentuannya saat konsultasi.',
    ],
    proof: [
      'Bogor Botanical Garden: huruf timbul gerbang kawasan wisata',
      'JOS Jangkar Offroad Sukamakmur: gerbang lengkung huruf timbul',
    ],
    coverage: ['Kota Bogor', 'Cibinong', 'Sentul', 'Dramaga', 'Ciawi', 'Megamendung', 'Cisarua', 'Puncak', 'Citeureup', 'Gunung Putri', 'Cileungsi', 'Parung', 'Leuwiliang', 'Jonggol', 'Sukamakmur'],
    faqs: [
      { q: 'Survei ke Bogor bagaimana caranya?', a: 'Kirim foto tampak depan lokasi, perkiraan ukuran, dan titik pasang lewat WhatsApp. Dari situ kami nilai kebutuhan, lalu survei tatap muka dijadwalkan bila diperlukan sebelum produksi.' },
      { q: 'Bisa membuat signage untuk perusahaan dan kawasan industri?', a: 'Bisa. Huruf timbul gedung, logo 3D, totem gerbang, dan signage kawasan untuk perusahaan di Sentul, Citeureup, dan Gunung Putri adalah pengerjaan rutin kami.' },
      { q: 'Pemasangan di Puncak bisa dijadwalkan menghindari macet?', a: 'Jadwal pemasangan direncanakan mengikuti kondisi lalu lintas jalur Puncak dan akses lokasi. Sampaikan target jadwal Anda saat konsultasi.' },
    ],
  },
  {
    slug: 'sukabumi',
    name: 'Sukabumi',
    title: 'Neon Box & Reklame Sukabumi | Talenta Serang',
    description:
      'Pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Kota dan Kabupaten Sukabumi sampai Pelabuhan Ratu. Produksi Serang sejak 2008.',
    h1: 'Neon Box & Reklame di Sukabumi',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Kota Sukabumi, Kabupaten Sukabumi, dan pesisir Pelabuhan Ratu–Geopark Ciletuh. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda, dengan pilihan material yang disesuaikan untuk kawasan industri maupun pesisir.',
    distance:
      'Sukabumi berjarak kurang lebih 175 km dari Serang, umumnya ±3,5 jam via Tol Bocimi. Pelabuhan Ratu sekitar 230 km dengan ruas jalan berkelok dari Sukabumi. Penilaian awal dari foto/video lokasi membantu merangkai survei dan pemasangan dalam satu perjalanan.',
    mobilization:
      'Biaya mobilisasi dan pemasangan ke Sukabumi dihitung di penawaran mengikuti jarak, kondisi akses jalan, ukuran signage, dan apakah pemasangan bisa digabung dengan titik lain searah. Semua wilayah adalah prioritas bagi kami.',
    localNotes: [
      'Koridor Cibadak–Cicurug–Cikembar adalah kawasan manufaktur; huruf timbul gedung, logo 3D, dan totem gerbang perusahaan adalah kebutuhan rutin di sana.',
      'Untuk Pelabuhan Ratu dan Geopark Ciletuh, material tahan korosi dan komponen lampu terlindung kelembapan menentukan umur signage outdoor.',
      'Jadwal pemasangan jarak jauh direncanakan mengikuti cuaca dan kesiapan akses lokasi agar tim tidak bolak-balik.',
    ],
    proof: [],
    coverage: ['Kota Sukabumi', 'Cibadak', 'Cicurug', 'Parungkuda', 'Cisaat', 'Sukaraja', 'Cikembar', 'Warungkiara', 'Pelabuhan Ratu', 'Cisolok', 'Surade', 'Jampangkulon', 'Sagaranten'],
    faqs: [
      { q: 'Daerah saya jauh, apakah tetap dilayani?', a: 'Tetap dilayani. Kami melayani seluruh Sukabumi sampai Pelabuhan Ratu, dan semua wilayah adalah prioritas bagi kami. Kirim lokasi dan foto titik pasang agar biaya dan jadwal bisa dihitung akurat.' },
      { q: 'Survei harus tatap muka?', a: 'Untuk lokasi jauh, penilaian awal cukup dari foto dan video lokasi. Survei tatap muka dilakukan bila pengukuran final membutuhkannya, sekalian dirangkai dengan jadwal pemasangan.' },
      { q: 'Signage untuk penginapan dan usaha wisata bisa?', a: 'Bisa. Neon box dan huruf timbul LED membantu usaha wisata di Pelabuhan Ratu dan Ciletuh terlihat malam hari. Sampaikan konsep dan ukuran perkiraan Anda lewat WhatsApp.' },
    ],
  },
];

export const REGION_MAP = new Map(REGIONS.map((r) => [r.slug, r]));
