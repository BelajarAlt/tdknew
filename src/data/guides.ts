export interface Guide {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  updated: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'memilih-neon-box-akrilik-vs-flexi',
    title: 'Neon Box Akrilik vs Flexi: Cara Memilih yang Tepat | Talenta',
    description:
      'Perbandingan neon box akrilik dan flexi/backlit: tampilan, ukuran ideal, ketahanan, dan biaya relatif. Panduan dari Talenta Neon Box, workshop signage Serang sejak 2008.',
    h1: 'Neon Box Akrilik vs Flexi: Cara Memilih',
    intro:
      'Jawaban singkatnya: pilih akrilik untuk tampilan rapi dan premium pada ukuran kecil–menengah, pilih flexi/backlit untuk bidang besar dan desain full-color yang ekonomis. Keduanya sama-sama bercahaya dari dalam; yang membedakan adalah bahan muka, karakter tampilan, dan cara perawatannya.',
    updated: '13 Desember 2026',
    sections: [
      {
        heading: 'Perbedaan utama akrilik dan flexi',
        paragraphs: [
          'Neon box akrilik memakai muka dari lembaran akrilik. Cahaya LED di dalamnya menyebar merata lewat akrilik susu, dan tulisan dibuat dengan cutting sticker atau print. Hasilnya rapi, tajam, dan terasa premium — terutama dilihat dari dekat.',
          'Neon box flexi memakai muka dari bahan flexi backlit yang dicetak digital lalu dibentangkan pada rangka. Karena dicetak, desain full-color seperti foto produk dan gradasi bisa tampil utuh pada bidang yang lebar.',
        ],
        bullets: [
          'Tampilan: akrilik lebih rapi dan solid; flexi lebih bebas untuk gambar besar.',
          'Ukuran ideal: akrilik kecil–menengah; flexi menengah–sangat besar.',
          'Warna: akrilik unggul warna solid dan huruf detail; flexi unggul foto dan gradasi.',
          'Perawatan: akrilik dilap; flexi diganti mukanya bila desain berubah atau bahan menua.',
        ],
      },
      {
        heading: 'Kapan memilih akrilik',
        paragraphs: [
          'Pilih akrilik bila logo Anda punya huruf kecil atau garis tipis, usaha Anda mengutamakan kesan bersih (klinik, apotek, salon, kantor), atau signage dilihat dari jarak dekat seperti di koridor mal dan ruko.',
          'Akrilik juga cocok untuk bentuk custom mengikuti logo dan model dua sisi atau gantung, karena lembarannya bisa dipotong mengikuti kontur.',
        ],
      },
      {
        heading: 'Kapan memilih flexi',
        paragraphs: [
          'Pilih flexi bila papan nama Anda lebar, menampilkan foto menu/produk, atau desainnya mungkin diganti mengikuti promosi. Untuk bidang besar, flexi umumnya lebih ekonomis per meter persegi dibanding akrilik.',
          'Kelemahannya, pada jarak sangat dekat tekstur bahan dan sambungan panel bisa terlihat. Untuk fasad yang dilihat dari jalan, hal ini jarang jadi masalah.',
        ],
      },
      {
        heading: 'Faktor lain yang menentukan',
        paragraphs: [
          'Selain bahan muka, hasil akhir ditentukan kualitas lampu LED, kerapatan rangka, dan kerapian pemasangan. Neon box yang bagus menyala merata tanpa bintik lampu dan tanpa bayangan rangka yang mengganggu.',
          'Bila ragu, kirim foto lokasi dan ukuran perkiraan ke WhatsApp kami. Owner akan menyarankan bahan yang paling masuk akal untuk lokasi dan budget Anda, lalu menyampaikan penawarannya.',
        ],
      },
    ],
    faqs: [
      { q: 'Mana yang lebih awet, akrilik atau flexi?', a: 'Keduanya dirancang untuk outdoor. Akrilik umumnya mempertahankan tampilan rapi lebih lama pada ukuran kecil–menengah; flexi lebih mudah diganti mukanya bila desain berubah. Paparan matahari langsung dan kualitas bahan sangat berpengaruh.' },
      { q: 'Bisa kombinasi keduanya?', a: 'Bisa, misalnya box flexi besar dengan huruf timbul akrilik di atasnya untuk dimensi tambahan. Kombinasi dibahas saat desain.' },
      { q: 'Berapa harga masing-masing?', a: 'Harga bergantung ukuran, bahan, lampu, rangka, dan lokasi pasang. Sampaikan spesifikasi Anda lewat WhatsApp untuk penawaran dari owner.' },
    ],
  },
  {
    slug: 'izin-pajak-reklame',
    title: 'Izin & Pajak Reklame: yang Perlu Diketahui Pemilik Usaha | Talenta',
    description:
      'Panduan izin dan pajak reklame untuk papan nama dan signage usaha: mengapa perlu diurus, faktor penentu, dan bagaimana Talenta membantu pengurusan pajak reklame di Banten dan Jakarta.',
    h1: 'Izin & Pajak Reklame untuk Pemilik Usaha',
    intro:
      'Papan nama dan reklame usaha umumnya dikenai pajak reklame daerah, dan pemasangannya mengikuti ketentuan pemerintah daerah setempat. Mengurusnya sejak awal membuat usaha Anda tenang beroperasi dan terhindar dari penertiban. Talenta Neon Box mengerjakan pengurusan pajak reklame sendiri sebagai bagian dari layanan, agar Anda cukup satu pintu.',
    updated: '13 Desember 2026',
    sections: [
      {
        heading: 'Mengapa reklame dikenai pajak',
        paragraphs: [
          'Reklame adalah salah satu objek pajak daerah. Pemerintah kabupaten/kota memungut pajak reklame dari penyelenggaraan media promosi di wilayahnya, dan ketentuannya diatur peraturan daerah masing-masing — jadi detailnya bisa berbeda antara Serang, Cilegon, Tangerang, dan Jakarta.',
          'Selain pajak, titik dan ukuran reklame juga mengikuti aturan penataan ruang dan keselamatan setempat. Karena itu lokasi dan ukuran signage sebaiknya dipastikan sebelum produksi, bukan sesudah terpasang.',
        ],
      },
      {
        heading: 'Faktor yang biasanya memengaruhi kewajiban',
        paragraphs: [
          'Besarnya kewajiban umumnya dipengaruhi jenis reklame (papan nama, neon box, billboard, dan sebagainya), ukuran bidang, lokasi dan kelas jalan, serta lama penyelenggaraan. Reklame bercahaya dan berukuran besar biasanya diperlakukan berbeda dari papan nama kecil.',
        ],
        bullets: [
          'Jenis dan ukuran bidang reklame',
          'Lokasi pemasangan dan kelas jalan',
          'Lama waktu penyelenggaraan',
          'Ketentuan peraturan daerah setempat',
        ],
      },
      {
        heading: 'Risiko bila tidak diurus',
        paragraphs: [
          'Reklame yang tidak memenuhi ketentuan berisiko ditertibkan, dan membongkar-pasang ulang signage jauh lebih merepotkan daripada mengurusnya sejak awal. Untuk usaha yang baru buka, mengurus pajak reklame bersamaan dengan pembuatan papan nama membuat jadwal pembukaan lebih aman.',
        ],
      },
      {
        heading: 'Bagaimana Talenta membantu',
        paragraphs: [
          'Pengurusan pajak reklame dikerjakan sendiri oleh Talenta. Saat konsultasi, sampaikan lokasi persis dan rencana ukuran signage Anda; kami jelaskan ketentuan yang berlaku di daerah tersebut dan apakah pengurusannya termasuk dalam lingkup penawaran.',
          'Catatan: panduan ini bersifat umum dan bukan nasihat hukum. Ketentuan resmi mengikuti peraturan daerah lokasi pemasangan dan dapat berubah.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah semua papan nama kena pajak reklame?', a: 'Pada umumnya penyelenggaraan reklame dikenai pajak daerah dengan ketentuan per daerah. Jenis, ukuran, dan lokasi memengaruhi perlakuannya. Sampaikan rencana signage Anda, kami bantu jelaskan ketentuannya.' },
      { q: 'Talenta bisa menguruskan pajak reklame saya?', a: 'Bisa, pengurusan pajak reklame kami kerjakan sendiri dan dapat termasuk dalam lingkup pekerjaan sesuai penawaran.' },
      { q: 'Kapan sebaiknya pajak reklame diurus?', a: 'Sejak tahap perencanaan, sebelum produksi, agar ukuran dan titik pasang sesuai ketentuan dan jadwal pembukaan usaha tidak terganggu.' },
    ],
  },
  {
    slug: 'merawat-neon-box-umur-led',
    title: 'Merawat Neon Box & Umur Lampu LED: Panduan Praktis | Talenta',
    description:
      'Cara merawat neon box agar awet dan menyala merata, umur lampu LED signage, tanda-tanda perlu servis, dan layanan perbaikan neon box dari Talenta di Serang dan Banten.',
    h1: 'Merawat Neon Box & Umur Lampu LED',
    intro:
      'Neon box yang dirawat sederhana bisa menyala merata bertahun-tahun: bersihkan muka dari debu, pastikan tidak ada air masuk, dan ganti modul LED yang mulai redup sebelum merembet. Lampu LED signage modern berumur puluhan ribu jam — yang lebih dulu menua biasanya adaptor dan sambungan kabel, bukan LED-nya sendiri.',
    updated: '13 Desember 2026',
    sections: [
      {
        heading: 'Berapa lama umur LED neon box?',
        paragraphs: [
          'Modul LED untuk signage umumnya dirancang berumur puluhan ribu jam pemakaian. Dengan pemakaian malam hari sekitar 10–12 jam, itu berarti bertahun-tahun sebelum cahaya menurun berarti — selama adaptor, kabel, dan perlindungan airnya baik.',
          'Yang sering membuat neon box tampak "mati sebagian" adalah adaptor yang melemah, sambungan kabel yang korosi, atau air yang masuk ke dalam box. Karena itu kualitas perakitan dan sealant sama pentingnya dengan merek LED.',
        ],
      },
      {
        heading: 'Perawatan berkala yang bisa Anda lakukan',
        paragraphs: ['Perawatan dasar tidak butuh alat khusus:'],
        bullets: [
          'Lap muka neon box dari debu dan kotoran dengan kain lembut; hindari bahan kimia keras pada akrilik dan flexi.',
          'Periksa setelah hujan besar: ada embun/air di dalam box atau tidak.',
          'Amati cahaya di malam hari: bagian yang redup atau berkedip adalah tanda awal modul/adaptor bermasalah.',
          'Jaga area sekitar box dari tanaman merambat dan sarang serangga yang menutup ventilasi.',
          'Catat tanggal pemasangan dan servis agar riwayat perawatan jelas.',
        ],
      },
      {
        heading: 'Tanda neon box perlu servis',
        paragraphs: [
          'Segera jadwalkan servis bila cahaya tidak merata, sebagian huruf/bidang mati, lampu berkedip, ada air di dalam box, atau muka flexi/akrilik retak dan berubah warna. Menunda biasanya membuat kerusakan merembet ke modul lain.',
          'Talenta melayani perbaikan dan servis signage — termasuk ganti modul LED, adaptor, muka flexi, dan perapian kabel — untuk wilayah layanan kami di Banten, Jakarta, dan Jawa Barat.',
        ],
      },
      {
        heading: 'Tips agar neon box awet sejak awal',
        paragraphs: [
          'Keawetan dimulai dari produksi: LED dan adaptor yang sesuai beban, kabel yang dirapikan dan terlindung air, sealant sambungan yang benar, serta rangka yang tidak memerangkap air. Saat memilih vendor, tanyakan hal-hal ini — bukan hanya harga per meter.',
        ],
      },
    ],
    faqs: [
      { q: 'Neon box saya mati sebagian, harus ganti baru?', a: 'Sering tidak. Modul LED dan adaptor bisa diganti per bagian, dan muka bisa diganti tanpa mengganti rangka yang masih layak. Kirim foto kondisi malam hari untuk dinilai.' },
      { q: 'Seberapa sering neon box perlu dibersihkan?', a: 'Untuk lokasi berdebu di tepi jalan, pembersihan muka beberapa kali setahun membantu cahaya tetap terang. Pemeriksaan kelistrikan sebaiknya dilakukan teknisi.' },
      { q: 'Talenta melayani servis neon box buatan vendor lain?', a: 'Ya, kami melayani perbaikan dan servis signage di area layanan kami. Sampaikan kondisi dan lokasi signage Anda lewat WhatsApp.' },
    ],
  },
];

export const GUIDE_MAP = new Map(GUIDES.map((g) => [g.slug, g]));
