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
    slug: 'cara-menghitung-neon-box',
    title: 'Cara Menghitung Kebutuhan Neon Box dan Signage',
    description:
      'Panduan menghitung kebutuhan neon box: faktor ukuran, bahan, lampu, struktur, pemasangan, dan checklist membandingkan penawaran signage.',
    h1: 'Cara Menghitung Kebutuhan Neon Box dan Signage',
    intro:
      'Harga neon box tidak ditentukan satu angka per meter. Panduan ini menjelaskan faktor yang membentuk biaya, informasi yang perlu Anda siapkan agar penawaran akurat, cara membaca penawaran tertulis, dan checklist membandingkan penawaran dari beberapa vendor, supaya keputusan Anda berdasarkan spesifikasi, bukan sekadar angka termurah.',
    updated: '15 Desember 2026',
    sections: [
      {
        heading: 'Enam faktor yang menentukan biaya signage',
        paragraphs: [
          'Pertama, ukuran dan bentuk. Luas bidang menentukan kebutuhan bahan muka, rangka, dan lampu. Bentuk custom yang mengikuti logo menambah pekerjaan pemotongan dan pembentukan dibanding kotak standar, sedangkan neon box dua sisi membutuhkan muka dan lampu di kedua sisi.',
          'Kedua, bahan muka dan huruf. Akrilik, flexi, stainless, dan galvanis punya karakter dan biaya berbeda. Akrilik unggul pada kerapian dan detail, flexi ekonomis untuk bidang besar bergambar, stainless premium dan tahan korosi, galvanis kuat untuk huruf besar. Pilihan bahan sebaiknya mengikuti konteks, bukan sekadar yang termurah.',
          'Ketiga, pencahayaan. Jumlah modul LED, kualitas adaptor, dan kerataan cahaya memengaruhi biaya dan umur pakai. Signage yang redup sebelah atau bintik lampunya terlihat biasanya menghemat di komponen ini.',
          'Keempat, struktur dan rangka. Bentang bidang, ketinggian pasang, dan beban angin menentukan ketebalan rangka dan kebutuhan tiang atau bracket. Neon box dua sisi di tepi jalan raya menuntut struktur lebih kuat daripada box menempel di dinding gang.',
          'Kelima, pemasangan dan mobilisasi. Ketinggian, akses scaffolding, jarak lokasi dari workshop, dan ketentuan jam kerja gedung atau kawasan semuanya masuk perhitungan. Lokasi di Jakarta, Tangerang, atau Jawa Barat membutuhkan perencanaan mobilisasi yang berbeda dari lokasi di Serang.',
          'Keenam, desain dan perizinan. Desain logo, penataan huruf, dan bila termasuk lingkup pekerjaan, pengurusan pajak reklame, adalah komponen yang sah dalam penawaran. Vendor yang menyebut komponen ini secara terbuka lebih mudah Anda bandingkan.',
        ],
      },
      {
        heading: 'Informasi yang perlu Anda siapkan sebelum meminta penawaran',
        paragraphs: [
          'Penawaran yang akurat lahir dari informasi yang lengkap. Siapkan foto lokasi dan fasad dari beberapa sudut, perkiraan ukuran bidang yang tersedia, teks atau logo yang akan dipasang, pilihan bentuk dan bahan bila sudah ada bayangan, serta titik pasang yang diinginkan.',
          'Sebutkan juga konteksnya: apakah signage dibaca dari jalan raya atau gang, apakah usaha buka malam, apakah ada ketentuan dari pengelola gedung atau kawasan, dan apakah Anda butuh satu sisi atau dua sisi. Informasi ini menentukan ukuran huruf dan kekuatan struktur yang kami sarankan.',
          'Gunakan lembar spesifikasi di halaman harga kami untuk menyusun kebutuhan Anda. Hasilnya berupa ringkasan spesifikasi yang bisa langsung Anda kirim ke owner lewat WhatsApp, sehingga penawaran tertulis yang Anda terima sesuai kebutuhan, bukan tebakan.',
        ],
      },
      {
        heading: 'Cara membaca penawaran tertulis Talenta',
        paragraphs: [
          'Penawaran tertulis Talenta menyebut komponen pekerjaannya secara terbuka: desain, bahan dan spesifikasi (jenis muka, bahan huruf, lampu, dan adaptor), produksi, pemasangan dan mobilisasi, pajak reklame bila termasuk, jadwal pengerjaan, serta ketentuan garansi pekerjaan sesuai jenis pekerjaannya.',
          'Dengan struktur seperti ini, Anda bisa melihat apa yang sebenarnya Anda bayar. Bila ada komponen yang belum jelas, tanyakan sebelum menyetujui: bahan persisnya apa, lampunya jenis apa, rangkanya bagaimana, pemasangannya termasuk apa saja.',
          'Penawaran disampaikan owner lewat WhatsApp setelah spesifikasi jelas. Talenta tidak memajang harga publik karena setiap lokasi berbeda; angka yang dipajang tanpa melihat lokasi hampir pasti meleset dari kebutuhan sebenarnya.',
        ],
      },
      {
        heading: 'Checklist membandingkan penawaran signage',
        paragraphs: [
          'Gunakan checklist ini saat membandingkan penawaran dari beberapa vendor. Satu, apakah bahan muka dan ketebalannya disebut jelas. Dua, apakah jenis lampu dan adaptornya disebutkan, bukan sekadar LED. Tiga, apakah rangka dan cara pasangnya dijelaskan. Empat, apakah pemasangan dan mobilisasi termasuk atau dihitung terpisah.',
          'Lima, apakah desain termasuk atau Anda harus menyediakan file siap cetak. Enam, apakah pengurusan pajak reklame termasuk bila lokasi Anda membutuhkannya. Tujuh, apakah jadwal pengerjaan dan ketentuan garansi tertulis. Delapan, apakah vendor menunjukkan foto pengerjaan asli yang sebanding dengan kebutuhan Anda.',
          'Penawaran termurah sering kali menghemat di komponen yang tidak terlihat: adaptor, ketebalan bahan, dan kekuatan rangka. Checklist di atas membantu Anda membandingkan isi, bukan hanya angka akhir.',
        ],
      },
      {
        heading: 'Kesalahan umum yang membuat biaya membengkak',
        paragraphs: [
          'Kesalahan pertama adalah memesan ukuran terlalu kecil untuk jarak pandang jalan, lalu menggantinya dalam setahun. Kesalahan kedua adalah memilih bahan hanya karena murah padahal lokasi outdoor penuh matahari dan hujan. Kesalahan ketiga adalah tidak menyiapkan file logo yang jelas sehingga desain harus diulang.',
          'Kesalahan keempat adalah mengabaikan akses pemasangan: dinding tinggi tanpa akses scaffolding, titik pasang yang terhalang kabel, atau ketentuan jam kerja kawasan yang baru diketahui saat hari pemasangan. Semua ini bisa dicegah dengan foto lokasi dan informasi lengkap di awal.',
          'Bila Anda ragu, kirimkan foto lokasi Anda ke owner lewat WhatsApp. Kami bantu menilai bentuk, ukuran, dan bahan yang masuk akal untuk lokasi tersebut sebelum penawaran dibuat.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Bagaimana harga neon box ditentukan?',
        a: 'Biaya signage ditentukan ukuran, bahan, bentuk, lampu, struktur, dan kondisi pemasangan, sehingga angka pastinya dihitung dari spesifikasi Anda. Talenta menyampaikan penawaran tertulis lewat WhatsApp setelah spesifikasi Anda jelas, dengan komponen yang terbuka.',
      },
      {
        q: 'Informasi apa yang paling menentukan akurasi penawaran?',
        a: 'Foto lokasi, perkiraan ukuran bidang, teks atau logo, dan titik pasang. Empat hal itu cukup untuk penawaran awal yang akurat; survei lokasi dilakukan bila diperlukan sebelum produksi.',
      },
      {
        q: 'Apakah survei lokasi berbayar?',
        a: 'Kebutuhan survei dinilai dari foto dan informasi yang Anda kirim. Untuk banyak kebutuhan, foto lokasi sudah cukup. Bila survei diperlukan, pengaturannya disampaikan owner saat penawaran.',
      },
      {
        q: 'Apa saja yang termasuk dalam penawaran Talenta?',
        a: 'Desain, bahan dan spesifikasi, produksi, pemasangan dan mobilisasi, pajak reklame bila termasuk lingkup, jadwal pengerjaan, dan ketentuan garansi pekerjaan tertulis. Komponennya disebut terbuka agar bisa Anda bandingkan.',
      },
      {
        q: 'Bagaimana cara membandingkan penawaran dari beberapa vendor?',
        a: 'Bandingkan spesifikasinya, bukan hanya angka akhirnya: bahan, lampu dan adaptor, rangka, cakupan pemasangan, desain, pajak reklame, jadwal, dan garansi tertulis. Checklist lengkapnya ada di panduan ini.',
      },
    ],
  },
  {
    slug: 'memilih-neon-box-akrilik-vs-flexi',
    title: 'Neon Box Akrilik vs Flexi: Cara Memilih yang Tepat | Talenta',
    description:
      'Perbandingan neon box akrilik dan flexi/backlit: tampilan, ukuran ideal, ketahanan, dan biaya relatif. Panduan Talenta Neon Box Serang.',
    h1: 'Neon Box Akrilik vs Flexi: Cara Memilih',
    intro:
      'Jawaban singkatnya: pilih akrilik untuk tampilan rapi dan premium pada ukuran kecil–menengah, pilih flexi/backlit untuk bidang besar dan desain full-color yang ekonomis. Keduanya sama-sama bercahaya dari dalam; yang membedakan adalah bahan muka, karakter tampilan, dan cara perawatannya.',
    updated: '13 Desember 2026',
    sections: [
      {
        heading: 'Perbedaan utama akrilik dan flexi',
        paragraphs: [
          'Neon box akrilik memakai muka dari lembaran akrilik. Cahaya LED di dalamnya menyebar merata lewat akrilik susu, dan tulisan dibuat dengan cutting sticker atau print. Hasilnya rapi, tajam, dan terasa premium, terutama dilihat dari dekat.',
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
    title: 'Izin & Pajak Reklame: Panduan Pemilik Usaha | Talenta',
    description:
      'Panduan izin dan pajak reklame untuk papan nama usaha: mengapa perlu diurus, faktor penentu, dan bantuan pengurusan dari Talenta di Banten.',
    h1: 'Izin & Pajak Reklame untuk Pemilik Usaha',
    intro:
      'Papan nama dan reklame usaha umumnya dikenai pajak reklame daerah, dan pemasangannya mengikuti ketentuan pemerintah daerah setempat. Mengurusnya sejak awal membuat usaha Anda tenang beroperasi dan terhindar dari penertiban. Talenta Neon Box mengerjakan pengurusan pajak reklame sendiri sebagai bagian dari layanan, agar Anda cukup satu pintu.',
    updated: '13 Desember 2026',
    sections: [
      {
        heading: 'Mengapa reklame dikenai pajak',
        paragraphs: [
          'Reklame adalah salah satu objek pajak daerah. Pemerintah kabupaten/kota memungut pajak reklame dari penyelenggaraan media promosi di wilayahnya, dan ketentuannya diatur peraturan daerah masing-masing, jadi detailnya bisa berbeda antara Serang, Cilegon, Tangerang, dan Jakarta.',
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
      'Cara merawat neon box agar awet dan menyala merata, umur lampu LED signage, tanda perlu servis, dan layanan perbaikan Talenta di Serang.',
    h1: 'Merawat Neon Box & Umur Lampu LED',
    intro:
      'Neon box yang dirawat sederhana bisa menyala merata bertahun-tahun: bersihkan muka dari debu, pastikan tidak ada air masuk, dan ganti modul LED yang mulai redup sebelum merembet. Lampu LED signage modern berumur puluhan ribu jam, yang lebih dulu menua biasanya adaptor dan sambungan kabel, bukan LED-nya sendiri.',
    updated: '13 Desember 2026',
    sections: [
      {
        heading: 'Berapa lama umur LED neon box?',
        paragraphs: [
          'Modul LED untuk signage umumnya dirancang berumur puluhan ribu jam pemakaian. Dengan pemakaian malam hari sekitar 10–12 jam, itu berarti bertahun-tahun sebelum cahaya menurun berarti, selama adaptor, kabel, dan perlindungan airnya baik.',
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
          'Talenta melayani perbaikan dan servis signage, termasuk ganti modul LED, adaptor, muka flexi, dan perapian kabel, untuk wilayah layanan kami di Banten, Jakarta, dan Jawa Barat.',
        ],
      },
      {
        heading: 'Tips agar neon box awet sejak awal',
        paragraphs: [
          'Keawetan dimulai dari produksi: LED dan adaptor yang sesuai beban, kabel yang dirapikan dan terlindung air, sealant sambungan yang benar, serta rangka yang tidak memerangkap air. Saat memilih vendor, tanyakan hal-hal ini, bukan hanya harga per meter.',
        ],
      },
    ],
    faqs: [
      { q: 'Neon box saya mati sebagian, harus ganti baru?', a: 'Sering tidak. Modul LED dan adaptor bisa diganti per bagian, dan muka bisa diganti tanpa mengganti rangka yang masih layak. Kirim foto kondisi malam hari untuk dinilai.' },
      { q: 'Seberapa sering neon box perlu dibersihkan?', a: 'Untuk lokasi berdebu di tepi jalan, pembersihan muka beberapa kali setahun membantu cahaya tetap terang. Pemeriksaan kelistrikan sebaiknya dilakukan teknisi.' },
      { q: 'Talenta melayani servis neon box buatan vendor lain?', a: 'Ya, kami melayani perbaikan dan servis signage di area layanan kami. Sampaikan kondisi dan lokasi signage Anda lewat WhatsApp.' },
    ],
  },
  {
    slug: 'cara-memilih-jasa-neon-box',
    title: 'Cara Memilih Jasa Neon Box dan Huruf Timbul yang Tepat',
    description:
      'Checklist memilih jasa neon box dan huruf timbul: bukti pekerjaan asli, spesifikasi tertulis, komponen lampu, pemasangan, pajak reklame, dan garansi.',
    h1: 'Cara Memilih Jasa Neon Box dan Huruf Timbul yang Tepat',
    intro:
      'Memilih jasa neon box atau huruf timbul tidak cukup dari harga termurah di iklan. Panduan ini merangkum hal yang membedakan vendor signage yang rapi dari yang sekadar murah di awal: bukti pekerjaan asli, spesifikasi tertulis, kualitas komponen yang tidak terlihat, cakupan pemasangan, pengurusan pajak reklame, dan garansi pekerjaan.',
    updated: '19 Desember 2026',
    sections: [
      {
        heading: 'Mulai dari bukti pekerjaan asli',
        paragraphs: [
          'Vendor signage yang serius menunjukkan foto pekerjaan terpasang, bukan hanya contoh desain. Perhatikan apakah foto menunjukkan signage yang sudah terpasang di lokasi nyata, dengan konteks bangunan dan pencahayaan malam bila signage bercahaya. Foto seperti itu membuktikan kemampuan produksi sekaligus pemasangan.',
          'Periksa juga sebaran pekerjaannya: apakah vendor pernah mengerjakan skala yang mirip dengan kebutuhan Anda, misalnya outlet ritel, klinik, kantor, atau instansi. Dokumentasi pekerjaan Talenta dapat Anda telusuri per brand dan wilayah di galeri kami.',
        ],
      },
      {
        heading: 'Minta spesifikasi tertulis, bukan hanya angka',
        paragraphs: [
          'Penawaran yang sehat menyebut komponennya: bahan dan ketebalan muka atau huruf, jenis modul LED dan adaptor, rangka dan cara pasang, cakupan pemasangan dan mobilisasi, desain, pajak reklame bila termasuk, jadwal, dan garansi. Tanpa rincian ini, dua penawaran tidak bisa dibandingkan secara adil.',
          'Harga neon box umumnya dihitung per meter persegi mengikuti bahan, lalu ditambah rangka, lampu, dan pemasangan. Vendor yang hanya memberi angka total tanpa rincian menyulitkan Anda menilai apa yang sebenarnya Anda bayar.',
        ],
      },
      {
        heading: 'Komponen tak terlihat menentukan umur signage',
        paragraphs: [
          'Dua neon box bisa terlihat sama di siang hari tetapi berbeda jauh umurnya. Pembeda utamanya ada di komponen yang tidak terlihat: kualitas modul LED, kesesuaian adaptor dengan beban, kerapian dan perlindungan kabel, sealant sambungan, dan kekuatan rangka.',
          'Signage yang redup sebelah, berkedip, atau kemasukan air dalam hitungan bulan biasanya menghemat di komponen ini. Tanyakan jenis lampu dan adaptor yang dipakai, dan apakah ada garansi tertulis untuk pekerjaannya.',
        ],
      },
      {
        heading: 'Pemasangan dan pajak reklame adalah bagian dari pekerjaan',
        paragraphs: [
          'Signage yang bagus di workshop bisa gagal di lapangan bila pemasangannya asal: titik bor menembus jalur kabel gedung, bracket tidak menahan beban angin, atau posisi terlalu rendah untuk dibaca pengendara. Vendor yang memasang sendiri pekerjaannya bertanggung jawab atas hasil akhir di titik pasang Anda.',
          'Untuk reklame dan signage luar ruang, perhatikan juga pengurusan pajak reklame sesuai ketentuan daerah lokasi pemasangan. Talenta mengerjakan desain, produksi, pemasangan, perbaikan, dan pengurusan pajak reklame sendiri sebagai satu lingkup layanan.',
        ],
      },
      {
        heading: 'Checklist sebelum Anda menyetujui penawaran',
        paragraphs: [
          'Gunakan urutan ini: satu, lihat bukti pekerjaan terpasang yang sebanding. Dua, minta penawaran tertulis dengan rincian bahan, lampu, rangka, dan cakupan pemasangan. Tiga, tanyakan jadwal pengerjaan dan ketentuan garansi. Empat, pastikan siapa yang memasang dan siapa yang mengurus pajak reklame bila dibutuhkan. Lima, bandingkan total isi penawaran, bukan hanya angka akhirnya.',
        ],
      },
    ],
    faqs: [
      { q: 'Apa yang membedakan jasa neon box murah dan berkualitas?', a: 'Kualitas ditentukan komponen yang tidak terlihat: modul LED, adaptor, ketebalan bahan, rangka, dan kerapian pemasangan. Neon box murah berkualitas adalah yang spesifikasinya terbuka dan komponennya sesuai beban, sehingga cahayanya merata dan awet, bukan yang angkanya paling rendah di penawaran awal.' },
      { q: 'Apakah perlu survei lokasi sebelum pesan neon box?', a: 'Untuk hasil akurat, ya. Penilaian awal bisa dari foto lokasi, dan survei tatap muka dilakukan untuk pengukuran final bila diperlukan. Di Talenta, konsultasi dan penilaian awal dari foto tidak dipungut biaya.' },
      { q: 'Vendor signage yang baik menunjukkan apa saja?', a: 'Foto pekerjaan terpasang, penawaran tertulis yang merinci bahan dan komponen, jadwal pengerjaan, ketentuan garansi, dan kejelasan cakupan pemasangan serta pajak reklame. Semua itu memudahkan Anda membandingkan vendor secara setara.' },
    ],
  },
  {
    slug: 'neon-box-vs-huruf-timbul',
    title: 'Neon Box vs Huruf Timbul: Mana untuk Toko Anda?',
    description:
      'Perbandingan neon box dan huruf timbul untuk papan nama toko: keterbacaan, kesan brand, perawatan, dan kapan memilih masing-masing.',
    h1: 'Neon Box vs Huruf Timbul: Mana untuk Toko Anda?',
    intro:
      'Neon box dan huruf timbul sama-sama membuat toko terlihat, tetapi cara keduanya bekerja berbeda. Neon box adalah bidang bercahaya yang menampilkan logo dan tulisan dalam satu panel terang. Huruf timbul adalah huruf tiga dimensi yang berdiri sendiri di fasad, dengan atau tanpa lampu. Panduan ini membantu Anda memilih berdasarkan lokasi, jarak baca, dan kesan brand yang diinginkan.',
    updated: '19 Desember 2026',
    sections: [
      {
        heading: 'Keterbacaan dari jalan',
        paragraphs: [
          'Neon box unggul untuk keterbacaan jarak jauh dan malam hari: satu bidang terang menampilkan nama dan logo sekaligus, dan model dua sisi terbaca dari dua arah jalan. Untuk toko di jalan raya, gang yang dilalui kendaraan, dan usaha yang buka malam, neon box biasanya pilihan paling efektif.',
          'Huruf timbul terbaca kuat dari jarak dekat sampai menengah, terutama bila dipadukan LED. Huruf tanpa lampu mengandalkan cahaya lingkungan dan kontras fasad, sehingga lebih cocok untuk lokasi dengan penerangan baik atau jam operasional siang.',
        ],
      },
      {
        heading: 'Kesan brand yang ditampilkan',
        paragraphs: [
          'Huruf timbul memberi kesan premium dan permanen: huruf stainless di fasad klinik, kantor, atau butik terasa sebagai bagian dari bangunan, bukan tempelan. Neon box memberi kesan terang dan mengundang: cocok untuk kuliner, minimarket, apotek, dan usaha yang mengandalkan pelanggan yang lewat.',
          'Banyak usaha memadukan keduanya: huruf timbul sebagai identitas utama di fasad, neon box dua sisi sebagai penanda dari arah jalan. Talenta merancang kombinasi seperti ini mengikuti konteks lokasi dan brand Anda.',
        ],
      },
      {
        heading: 'Bahan dan perawatan',
        paragraphs: [
          'Neon box bermuka akrilik tampil rapi untuk detail logo, sedangkan muka flexi ekonomis untuk bidang besar bergambar. Komponen perawatannya adalah modul LED, adaptor, dan muka yang bisa diganti per bagian.',
          'Huruf timbul stainless paling tahan korosi dan minim perawatan, akrilik ringan dan fleksibel warna, galvanis kuat untuk huruf besar. Huruf timbul LED menambah komponen lampu yang perlu dijaga seperti pada neon box.',
        ],
      },
      {
        heading: 'Cara memutuskan untuk toko Anda',
        paragraphs: [
          'Tanyakan tiga hal: dari jarak berapa pelanggan harus membaca nama toko Anda, apakah usaha Anda buka malam, dan kesan apa yang ingin ditampilkan. Bila jawabannya jarak jauh dan malam hari, mulai dari neon box. Bila jawabannya kesan premium dari jarak dekat, mulai dari huruf timbul. Bila keduanya penting, padukan.',
          'Kirim foto fasad dan lokasi Anda lewat WhatsApp; kami bantu menilai pilihan bahan, ukuran huruf, dan titik pasang yang paling masuk akal sebelum penawaran disusun.',
        ],
      },
    ],
    faqs: [
      { q: 'Untuk toko yang buka malam, neon box atau huruf timbul?', a: 'Neon box, karena bidang bercahayanya terbaca dari jauh di malam hari dan model dua sisi menjangkau dua arah jalan. Huruf timbul LED juga bisa, tetapi neon box umumnya lebih efektif sebagai penanda utama untuk usaha malam.' },
      { q: 'Huruf timbul stainless cocok untuk usaha apa?', a: 'Klinik, kantor, bank, hotel, dan fasad yang mengutamakan kesan premium serta ketahanan korosi, termasuk kawasan pesisir seperti Cilegon. Stainless juga minim perawatan dibanding bahan lain.' },
      { q: 'Bisa menggabungkan neon box dan huruf timbul?', a: 'Bisa, dan sering jadi kombinasi terbaik: huruf timbul sebagai identitas fasad, neon box dua sisi sebagai penanda dari jalan. Keduanya dirancang satu paket agar tampilannya menyatu.' },
    ],
  },
  {
    slug: 'neon-box-rangkasbitung',
    title: 'Neon Box Rangkasbitung & Lebak: Jasa & Pemasangan | Talenta',
    description:
      'Jasa neon box, huruf timbul, dan reklame di Rangkasbitung dan Kabupaten Lebak. Produksi Serang sejak 2008, pemasangan oleh tim Talenta sampai lokasi.',
    h1: 'Neon Box dan Huruf Timbul di Rangkasbitung, Lebak',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Rangkasbitung dan seluruh Kabupaten Lebak. Produksi dikerjakan di workshop Serang, pemasangan dilakukan tim kami di lokasi Anda. Di Rangkasbitung sendiri kami telah mengerjakan antara lain neon box Bank Woori Saudara KCP Rangkasbitung, huruf resepsionis dan pintu Pengadilan Agama Rangkasbitung, serta huruf gedung Lebak.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Rangkasbitung sebagai pusat usaha dan instansi Lebak',
        paragraphs: [
          'Rangkasbitung adalah ibu kota Kabupaten Lebak dan titik pertemuan jalur Serang–Pandeglang–Sukabumi. Perkantoran pemerintah, pengadilan, bank, sekolah, dan deretan ruko di sepanjang jalan utama membuat kebutuhan signage di kota ini beragam: huruf timbul untuk fasad instansi dan kantor, neon box untuk ritel, kuliner, dan jasa yang buka sampai malam.',
          'Untuk fasad instansi dan kantor cabang, huruf timbul stainless atau akrilik dengan pencahayaan belakang memberi kesan resmi dan permanen. Untuk toko dan outlet di tepi jalan, neon box dua sisi yang terbaca dari dua arah kendaraan biasanya lebih efektif daripada papan satu sisi.',
        ],
      },
      {
        heading: 'Pengerjaan Talenta yang terbukti di Lebak',
        paragraphs: [
          'Dokumentasi foto pengerjaan kami di Kabupaten Lebak antara lain: neon box Bank Woori Saudara KCP Rangkasbitung, huruf resepsionis dan huruf pintu Pengadilan Agama Rangkasbitung, huruf timbul gedung Lebak, neon box Ruang Geise di Paroki Santa Maria Tak Bernoda Rangkasbitung, neon box TIKI Cabang Maja di Permata Mutiara Maja, dan huruf timbul SMKN 1 Gunungkencana. Foto-foto tersebut bisa Anda lihat di galeri kami sebagai bukti hasil kerja, bukan sekadar contoh desain.',
          'Pengalaman mengerjakan signage instansi dan kantor cabang berarti kami terbiasa mengikuti standar brand dan ketentuan gedung: ukuran huruf, warna, material, dan jadwal pemasangan disesuaikan dengan kebutuhan lokasi Anda.',
        ],
      },
      {
        heading: 'Layanan untuk Rangkasbitung dan sekitarnya',
        paragraphs: [
          'Layanan yang paling sering dipesan dari wilayah ini: neon box kotak, bulat, dan custom mengikuti logo; huruf timbul stainless, akrilik, dan galvanis dengan LED; papan nama dan totem; billboard dan reklame; serta servis dan perbaikan signage lama. Kami juga membantu pengurusan pajak reklame bila termasuk dalam lingkup pekerjaan.',
        ],
        bullets: [
          'Neon box dua sisi untuk toko, kuliner, dan outlet di jalan utama Rangkasbitung.',
          'Huruf timbul untuk kantor, bank, klinik, sekolah, dan tempat ibadah.',
          'Papan nama instansi desa dan kecamatan di wilayah Lebak.',
          'Servis LED, adaptor, dan muka neon box yang sudah terpasang.',
        ],
      },
      {
        heading: 'Proses pemesanan dari Lebak',
        paragraphs: [
          'Jarak Serang–Rangkasbitung sekitar 40–60 km, sehingga prosesnya kami buat efisien: kirim foto fasad dan titik pasang lewat WhatsApp, kami nilai kebutuhan dan susun penawaran tertulis, lalu survei tatap muka dilakukan bila pengukuran final membutuhkannya. Produksi dikerjakan di workshop Serang, dan pemasangan dijadwalkan dalam satu rangkaian perjalanan.',
          'Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang; penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi Anda jelas, termasuk komponen pemasangan dan mobilisasi secara terbuka.',
        ],
      },
      {
        heading: 'Wilayah Lebak yang kami layani',
        paragraphs: [
          'Selain Rangkasbitung, kami melayani Maja, Sajira, Cipanas, Curugbitung, Lebakgedong, Kalanganyar, Cibadak, Warunggunung, Cikulur, Cileles, Gunung Kencana, Banjarsari, Cimarga, Leuwidamar, Bojongmanik, Sobang, Cirinten, dan Muncang, serta wilayah pesisir Lebak seperti Malingping, Wanasalam, Panggarangan, Bayah, Cihara, Cibeber, dan Cilograng. Semua wilayah adalah prioritas bagi kami; biaya pemasangan dihitung terbuka di penawaran mengikuti jarak dan akses lokasi.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani pemasangan neon box di Rangkasbitung?', a: 'Ya. Kami melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame di Rangkasbitung dan seluruh Kabupaten Lebak, dengan produksi di Serang dan pemasangan oleh tim kami.' },
      { q: 'Sudah ada contoh pengerjaan di Lebak?', a: 'Ada. Dokumentasi kami antara lain neon box Bank Woori Saudara KCP Rangkasbitung, huruf Pengadilan Agama Rangkasbitung, huruf gedung Lebak, neon box TIKI Cabang Maja, dan huruf timbul SMKN 1 Gunungkencana. Fotonya ada di galeri kami.' },
      { q: 'Survei ke Rangkasbitung bagaimana?', a: 'Penilaian awal dari foto fasad dan titik pasang yang Anda kirim lewat WhatsApp. Survei tatap muka dijadwalkan bila pengukuran final membutuhkannya, sekalian dirangkai dengan jadwal pemasangan.' },
      { q: 'Berapa biaya neon box untuk toko di Rangkasbitung?', a: 'Biaya ditentukan ukuran, bahan, bentuk, lampu, dan lokasi pasang. Kirim foto lokasi dan perkiraan ukuran, owner akan menyampaikan penawaran tertulis lewat WhatsApp setelah spesifikasinya jelas.' },
      { q: 'Bisa servis neon box lama di Lebak?', a: 'Bisa. Servis LED, adaptor, dan penggantian muka neon box bisa dijadwalkan, termasuk digabung dengan survei pemasangan baru agar efisien.' },
    ],
  },
  {
    slug: 'neon-box-pandeglang',
    title: 'Neon Box Pandeglang: Huruf Timbul & Reklame | Talenta',
    description:
      'Jasa neon box, huruf timbul stainless, dan reklame di Pandeglang. Talenta Neon Box Serang sejak 2008, terbukti mengerjakan signage bank dan instansi di Pandeglang.',
    h1: 'Neon Box dan Huruf Timbul di Pandeglang',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Kota Pandeglang dan seluruh Kabupaten Pandeglang. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda. Dokumentasi pengerjaan kami di Pandeglang antara lain logo dinding Bank BJB KC Pandeglang, neon box Bank Woori Saudara KCP Pandeglang, gapura Polres Pandeglang, dan neon box TIKI Saketi.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Kebutuhan signage di Pandeglang',
        paragraphs: [
          'Pandeglang adalah ibu kota kabupaten dengan pusat pemerintahan, perbankan, pendidikan, dan perdagangan yang melayani wilayah luas sampai pesisir barat. Kebutuhan signage-nya mengikuti pola itu: huruf timbul dan logo dinding untuk kantor dan bank, papan nama untuk instansi dan sekolah, neon box untuk ritel, kuliner, klinik, dan usaha jasa di jalan-jalan utama.',
          'Untuk kantor dan lembaga, huruf timbul stainless dengan halo cahaya memberi kesan resmi dan tahan lama. Untuk usaha yang mengandalkan pelanggan lewat, neon box bercahaya yang terbaca malam hari tetap pilihan paling efektif.',
        ],
      },
      {
        heading: 'Pengerjaan Talenta yang terbukti di Pandeglang',
        paragraphs: [
          'Foto pengerjaan kami di Kabupaten Pandeglang antara lain: logo dinding kayu Bank BJB KC Pandeglang, neon box dan papan tiang Bank Woori Saudara KCP Pandeglang, gapura Polres Pandeglang, neon box TIKI Saketi, papan informasi Kantor Desa Kolelet Kecamatan Picung, papan praktik bidan di Banjar, papan Klinik Cibiuk di Banjar, gerbang Cibalung Hills, dan billboard Artha Jaya. Semua foto tersebut tampil di galeri kami sebagai dokumentasi hasil kerja.',
          'Rentang pengerjaan itu, dari bank dan kepolisian sampai klinik dan papan desa, menunjukkan kami terbiasa bekerja mengikuti standar brand, ketentuan gedung, dan jadwal instansi.',
        ],
      },
      {
        heading: 'Layanan untuk Pandeglang dan sekitarnya',
        paragraphs: [
          'Layanan yang tersedia untuk wilayah Pandeglang sama lengkapnya dengan wilayah layanan kami yang lain: neon box kotak, bulat, dan custom; huruf timbul stainless, akrilik, galvanis, dan LED; papan nama, totem, dan billboard; signage sekolah dan instansi; serta servis signage lama. Pengurusan pajak reklame bisa termasuk dalam lingkup pekerjaan sesuai kesepakatan.',
        ],
        bullets: [
          'Huruf timbul dan logo dinding untuk bank, kantor, dan instansi di Pandeglang.',
          'Neon box untuk ritel, kuliner, klinik, apotek, dan outlet jasa.',
          'Papan nama sekolah, kantor desa, dan fasilitas umum.',
          'Servis dan perbaikan neon box serta huruf timbul yang sudah terpasang.',
        ],
      },
      {
        heading: 'Proses pemesanan dari Pandeglang',
        paragraphs: [
          'Jarak Serang–Pandeglang sekitar 40–50 km. Prosesnya: kirim foto lokasi dan kebutuhan lewat WhatsApp, kami susun penawaran tertulis, survei tatap muka dilakukan bila diperlukan untuk pengukuran final, produksi di workshop Serang, lalu pemasangan oleh tim kami. Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang, dengan komponen pemasangan dan mobilisasi disebut terbuka di penawaran.',
        ],
      },
      {
        heading: 'Wilayah Pandeglang yang kami layani',
        paragraphs: [
          'Selain kota Pandeglang, kami melayani Kaduhejo, Cadasari, Karangtanjung, Koroncong, Majasari, Cimanuk, Banjar, Cipeucang, Mandalawangi, Mekarjaya, Menes, Saketi, Jiput, Cisata, Cikedal, Pulosari, Picung, Bojong, Munjul, Angsana, Sindangresmi, Pagelaran, Patia, Sukaresmi, Labuan, Carita, Panimbang, Sobang, Cigeulis, Cibaliung, Cibitung, Cimanggu, Cikeusik, dan Sumur. Semua wilayah adalah prioritas bagi kami.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani neon box di Pandeglang?', a: 'Ya. Kami melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame di seluruh Kabupaten Pandeglang, diproduksi di Serang dan dipasang oleh tim kami.' },
      { q: 'Contoh pengerjaan Talenta di Pandeglang apa saja?', a: 'Antara lain Bank BJB KC Pandeglang, Bank Woori Saudara KCP Pandeglang, Polres Pandeglang, TIKI Saketi, Kantor Desa Kolelet Picung, Klinik Cibiuk Banjar, dan Cibalung Hills. Fotonya terdokumentasi di galeri kami.' },
      { q: 'Bagaimana cara memesan dari Pandeglang?', a: 'Kirim foto fasad, perkiraan ukuran, dan titik pasang lewat WhatsApp. Owner menyusun penawaran tertulis, lalu produksi dan pemasangan dijadwalkan. Survei tatap muka dilakukan bila pengukuran final membutuhkannya.' },
      { q: 'Bisa membuat huruf timbul untuk kantor atau bank?', a: 'Bisa. Huruf timbul stainless dan logo dinding adalah pengerjaan yang sudah kami dokumentasikan untuk perbankan dan instansi di Pandeglang, mengikuti standar brand dan ketentuan gedung.' },
      { q: 'Apakah pemasangan ke kecamatan yang jauh tetap dilayani?', a: 'Tetap dilayani. Semua wilayah di Pandeglang adalah prioritas bagi kami; biaya pemasangan dihitung terbuka di penawaran mengikuti jarak dan akses lokasi.' },
    ],
  },
  {
    slug: 'neon-box-labuan-panimbang-carita',
    title: 'Neon Box Labuan, Panimbang & Carita: Signage Wisata | Talenta',
    description:
      'Jasa neon box dan huruf timbul untuk Labuan, Panimbang, Carita, dan Tanjung Lesung. Signage tahan korosi pesisir untuk penginapan, restoran, dan usaha wisata.',
    h1: 'Neon Box untuk Labuan, Panimbang, dan Carita',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk kawasan pesisir Labuan, Carita, Panimbang, dan Tanjung Lesung di Kabupaten Pandeglang. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda, dengan pilihan material yang disesuaikan untuk udara pesisir.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Pesisir wisata butuh signage yang terbaca malam hari',
        paragraphs: [
          'Labuan adalah kota pelabuhan dan pusat perdagangan pesisir barat Pandeglang, Carita dikenal dengan wisata pantainya, dan Panimbang menjadi pintu menuju Tanjung Lesung, kawasan wisata dengan resor, penginapan, dan restoran. Di kawasan seperti ini, pengunjung banyak tiba dan bergerak pada malam hari, sehingga papan nama yang bercahaya menentukan apakah usaha Anda ditemukan atau terlewat.',
          'Neon box dua sisi di tepi jalan membantu penginapan, restoran seafood, kafe, dan toko oleh-oleh terbaca dari kendaraan yang melintas. Huruf timbul LED di fasad memberi kesan rapi untuk lobi hotel dan restoran yang mengutamakan tampilan.',
        ],
      },
      {
        heading: 'Material yang tepat untuk udara pesisir',
        paragraphs: [
          'Udara laut mempercepat korosi pada logam biasa. Untuk signage outdoor di Labuan, Carita, Panimbang, dan Tanjung Lesung, kami umumnya menyarankan huruf stainless, rangka dan finishing anti-karat, serta komponen lampu dan adaptor yang terlindung dari kelembapan. Pilihan material final dibahas di penawaran mengikuti titik pasang dan paparan cuaca lokasi Anda.',
        ],
        bullets: [
          'Huruf timbul stainless untuk fasad hotel, restoran, dan kantor di kawasan pesisir.',
          'Neon box akrilik atau flexi dengan rangka anti-karat untuk penanda tepi jalan.',
          'Totem dan papan penunjuk arah untuk kawasan penginapan dan area wisata.',
          'Servis berkala LED dan adaptor agar signage tetap terang di musim ramai.',
        ],
      },
      {
        heading: 'Proses pemesanan dari kawasan pesisir',
        paragraphs: [
          'Labuan berjarak sekitar 70 km dari Serang, sedangkan Panimbang dan Tanjung Lesung bisa 90–120 km lebih dengan waktu tempuh beberapa jam mengikuti kondisi jalan. Karena itu proses kami dimulai dari penilaian foto dan video lokasi: kirim foto fasad, titik pasang, dan perkiraan ukuran lewat WhatsApp, lalu kami susun penawaran tertulis. Survei tatap muka dirangkai dengan jadwal pemasangan agar perjalanan efisien.',
          'Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang. Komponen mobilisasi dan pemasangan disebut terbuka di penawaran sebelum produksi dimulai, dan pemasangan beberapa titik searah bisa digabung dalam satu perjalanan.',
        ],
      },
      {
        heading: 'Jangkauan layanan di pesisir Pandeglang',
        paragraphs: [
          'Kami melayani Labuan, Pagelaran, Patia, Sukaresmi, Carita, Jiput, Panimbang, Sobang, Cigeulis, Cibaliung, Cibitung, Cimanggu, Cikeusik, Angsana, Munjul, dan Sumur, termasuk kawasan Tanjung Lesung dan akses menuju Taman Nasional Ujung Kulon. Di Kabupaten Pandeglang, dokumentasi pengerjaan kami antara lain di kota Pandeglang, Saketi, Picung, dan Banjar; untuk kawasan pesisir, foto lokasi Anda membantu kami merancang signage yang tepat sejak awal.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani pemasangan neon box di Labuan dan Panimbang?', a: 'Ya. Kami melayani Labuan, Carita, Panimbang, Tanjung Lesung, dan seluruh pesisir Pandeglang, dengan produksi di Serang dan pemasangan oleh tim kami.' },
      { q: 'Material apa yang tahan untuk signage di dekat laut?', a: 'Untuk outdoor jangka panjang di kawasan pesisir kami menyarankan stainless dan rangka serta finishing anti-karat, dengan lampu dan adaptor terlindung kelembapan. Spesifikasi final dibahas di penawaran mengikuti titik pasang Anda.' },
      { q: 'Bagaimana proses survei untuk lokasi wisata yang jauh?', a: 'Penilaian awal dari foto dan video lokasi yang Anda kirim lewat WhatsApp. Survei tatap muka dirangkai dengan jadwal pemasangan agar perjalanan tim efisien.' },
      { q: 'Bisa membuat signage untuk penginapan dan restoran?', a: 'Bisa. Neon box dua sisi, huruf timbul LED fasad, totem, dan papan penunjuk arah untuk penginapan, restoran, dan usaha wisata adalah layanan rutin kami.' },
      { q: 'Berapa lama pengerjaan untuk Tanjung Lesung?', a: 'Jadwal produksi dan pemasangan disampaikan di penawaran setelah spesifikasi jelas, mengikuti antrean workshop dan kesiapan akses lokasi. Sampaikan target jadwal Anda saat konsultasi.' },
    ],
  },
  {
    slug: 'neon-box-malingping-bayah',
    title: 'Neon Box Malingping & Bayah: Reklame Lebak Pesisir | Talenta',
    description:
      'Jasa neon box, huruf timbul, dan reklame untuk Malingping, Bayah, dan pesisir Lebak. Produksi Serang, pemasangan sampai lokasi, material tahan korosi.',
    h1: 'Neon Box dan Reklame di Malingping dan Bayah',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Malingping, Bayah, dan kecamatan pesisir Kabupaten Lebak lainnya. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda. Di Kabupaten Lebak, dokumentasi pengerjaan kami antara lain di Rangkasbitung, Maja, dan Gunung Kencana.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Malingping dan Bayah sebagai pusat pesisir Lebak',
        paragraphs: [
          'Malingping adalah pusat perdagangan dan layanan bagi kecamatan-kecamatan Lebak bagian selatan, dengan pasar, perbankan, sekolah, dan deretan usaha di jalur lintas selatan. Bayah dikenal dengan pelabuhan, kawasan industri semen, dan wisata pantainya seperti Pantai Bagedur dan Sawarna di sekitarnya. Keduanya menjadi titik kumpul aktivitas ekonomi pesisir Lebak.',
          'Kebutuhan signage di kawasan ini mengikuti aktivitasnya: neon box untuk toko, kuliner, dan outlet jasa di pusat Malingping; papan nama dan huruf timbul untuk kantor, sekolah, dan fasilitas perusahaan di Bayah; serta penanda usaha wisata di jalur pantai yang ramai pada akhir pekan dan musim liburan.',
        ],
      },
      {
        heading: 'Signage untuk usaha di jalur lintas selatan',
        paragraphs: [
          'Usaha di tepi jalur lintas selatan Banten dibaca dari kendaraan yang bergerak. Neon box dua sisi dengan huruf besar dan kontras tinggi terbaca lebih jauh daripada papan satu sisi, dan pencahayaan LED membuatnya bekerja pada malam hari ketika arus kendaraan wisata dan logistik tetap berjalan.',
          'Untuk lokasi dekat laut seperti Bayah dan Wanasalam, pilihan material menentukan umur signage: stainless dan finishing anti-karat lebih disarankan untuk outdoor jangka panjang, dan pilihan itu kami bahas terbuka di penawaran.',
        ],
        bullets: [
          'Neon box dua sisi untuk toko, rumah makan, dan outlet di Malingping dan jalur lintas.',
          'Huruf timbul untuk kantor, sekolah, klinik, dan fasilitas perusahaan di Bayah.',
          'Papan penunjuk dan totem untuk penginapan dan usaha wisata pantai.',
          'Servis neon box lama: LED, adaptor, dan penggantian muka.',
        ],
      },
      {
        heading: 'Proses pemesanan dari pesisir Lebak',
        paragraphs: [
          'Malingping dan Bayah berjarak sekitar 90–120 km dari Serang dengan waktu tempuh beberapa jam mengikuti kondisi jalan. Proses kami: kirim foto fasad dan titik pasang lewat WhatsApp, kami nilai kebutuhan dan susun penawaran tertulis, survei tatap muka dirangkai dengan pemasangan. Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang; mobilisasi disebut terbuka di penawaran.',
          'Untuk beberapa titik dalam satu kawasan, misalnya beberapa outlet atau papan penunjuk dalam satu area wisata, pemasangan bisa digabung dalam satu perjalanan terjadwal.',
        ],
      },
      {
        heading: 'Jangkauan layanan di Lebak pesisir',
        paragraphs: [
          'Kami melayani Malingping, Wanasalam, Cijaku, Cigemblong, Banjarsari, Panggarangan, Bayah, Cihara, Cibeber, dan Cilograng, serta seluruh Kabupaten Lebak termasuk Rangkasbitung, Maja, dan Gunung Kencana. Semua wilayah adalah prioritas bagi kami, dan jadwal pemasangan jarak jauh direncanakan mengikuti cuaca serta kesiapan akses lokasi.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani neon box di Malingping?', a: 'Ya. Kami melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame di Malingping, Bayah, dan seluruh pesisir Lebak, diproduksi di Serang dan dipasang oleh tim kami.' },
      { q: 'Sudah ada pengerjaan Talenta di Lebak?', a: 'Ada. Dokumentasi kami di Kabupaten Lebak antara lain Bank Woori Saudara KCP Rangkasbitung, Pengadilan Agama Rangkasbitung, TIKI Cabang Maja, dan SMKN 1 Gunungkencana. Fotonya ada di galeri kami.' },
      { q: 'Bagaimana survei untuk lokasi sejauh Bayah?', a: 'Penilaian awal dari foto dan video lokasi lewat WhatsApp. Survei tatap muka dirangkai dengan jadwal pemasangan agar perjalanan tim efisien dan tidak bolak-balik.' },
      { q: 'Material apa yang cocok untuk signage dekat pantai?', a: 'Stainless dan finishing anti-karat untuk outdoor jangka panjang di kawasan pesisir, dengan komponen lampu terlindung kelembapan. Spesifikasi final dibahas di penawaran.' },
      { q: 'Bisa pasang beberapa titik sekaligus?', a: 'Bisa. Beberapa unit dalam satu kawasan bisa diproduksi seragam dan dipasang dalam satu rangkaian perjalanan, misalnya untuk outlet atau area wisata.' },
    ],
  },
  {
    slug: 'neon-box-saketi-menes-maja',
    title: 'Neon Box Saketi, Menes & Maja: Jasa Signage | Talenta',
    description:
      'Jasa neon box dan huruf timbul untuk Saketi, Menes, Maja, dan jalur tengah Pandeglang–Lebak. Terbukti mengerjakan neon box TIKI Saketi dan TIKI Maja.',
    h1: 'Neon Box di Saketi, Menes, dan Maja',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Saketi, Menes, Maja, dan kecamatan di jalur tengah Pandeglang–Lebak. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami. Di jalur ini kami telah mengerjakan antara lain neon box TIKI Saketi dan neon box TIKI Cabang Maja.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Jalur tengah Pandeglang–Lebak yang hidup',
        paragraphs: [
          'Saketi dan Menes adalah pusat kecamatan dagang di Kabupaten Pandeglang pada jalur Serang–Pandeglang–Labuan, sedangkan Maja di Kabupaten Lebak berkembang dengan kawasan permukiman Permata Mutiara Maja dan akses kereta Rangkasbitung–Maja. Ketiganya dipenuhi ruko, outlet jasa pengiriman, kuliner, dan layanan kesehatan yang mengandalkan papan nama yang terbaca dari jalan.',
          'Untuk outlet jasa dan ritel di jalur ini, neon box kotak atau bulat dua sisi adalah pilihan yang paling sering masuk akal: terang malam hari, terbaca dua arah, dan ukurannya menyesuaikan lebar ruko. Untuk klinik dan kantor, huruf timbul memberi kesan lebih rapi dan permanen.',
        ],
      },
      {
        heading: 'Pengerjaan Talenta di Saketi dan Maja',
        paragraphs: [
          'Dokumentasi foto kami di jalur ini antara lain neon box TIKI Saketi dan neon box TIKI Cabang Maja di Permata Mutiara Maja, Lebak. Di Kabupaten Pandeglang kami juga mengerjakan papan Klinik Cibiuk di Banjar dan papan informasi Kantor Desa Kolelet di Picung. Foto-foto tersebut bisa Anda lihat di galeri kami.',
          'Pengerjaan untuk outlet jaringan seperti jasa pengiriman berarti kami terbiasa menjaga konsistensi tampilan brand: warna, bentuk huruf, dan material dibuat mengikuti standar brand Anda.',
        ],
      },
      {
        heading: 'Layanan dan proses pemesanan',
        paragraphs: [
          'Layanan untuk Saketi, Menes, dan Maja meliputi neon box kotak, bulat, dan custom mengikuti logo; huruf timbul stainless, akrilik, dan LED; papan nama dan totem; serta servis signage lama. Jarak dari Serang sekitar 35–55 km, sehingga survei tatap muka mudah dijadwalkan setelah penilaian awal dari foto lokasi.',
          'Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang; penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas. Kirim foto fasad ruko dan perkiraan ukuran bidang, kami bantu menilai bentuk dan ukuran huruf yang terbaca dari jalan di depan lokasi Anda.',
        ],
        bullets: [
          'Neon box untuk outlet jasa, kuliner, dan ritel di Saketi, Menes, dan Maja.',
          'Huruf timbul untuk klinik, kantor, dan sekolah di jalur tengah.',
          'Papan nama instansi dan fasilitas umum kecamatan.',
          'Servis LED dan muka neon box yang sudah terpasang.',
        ],
      },
      {
        heading: 'Jangkauan layanan jalur tengah',
        paragraphs: [
          'Selain Saketi, Menes, dan Maja, kami melayani Jiput, Cisata, Cikedal, Pulosari, Picung, Bojong, Banjar, Cimanuk, Cipeucang, Mandalawangi, Sajira, Cipanas, Curugbitung, dan Kalanganyar, serta seluruh Kabupaten Pandeglang dan Lebak. Semua wilayah adalah prioritas bagi kami.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani neon box di Saketi dan Maja?', a: 'Ya. Kami melayani Saketi, Menes, Maja, dan seluruh jalur tengah Pandeglang–Lebak, dengan produksi di Serang dan pemasangan oleh tim kami.' },
      { q: 'Contoh pengerjaan di jalur ini apa saja?', a: 'Antara lain neon box TIKI Saketi dan neon box TIKI Cabang Maja di Permata Mutiara Maja. Di Pandeglang kami juga mengerjakan Klinik Cibiuk Banjar dan papan Kantor Desa Kolelet Picung.' },
      { q: 'Neon box apa yang cocok untuk ruko di jalur ini?', a: 'Neon box kotak atau bulat dua sisi umumnya paling efektif untuk ruko di tepi jalan: terbaca dua arah dan terang malam hari. Ukuran huruf disesuaikan dengan jarak pandang jalan di depan ruko Anda.' },
      { q: 'Bagaimana cara memesan?', a: 'Kirim foto fasad dan perkiraan ukuran lewat WhatsApp. Owner menyusun penawaran tertulis, lalu survei bila diperlukan, produksi di Serang, dan pemasangan dijadwalkan.' },
      { q: 'Bisa mengikuti standar brand outlet jaringan?', a: 'Bisa. Kirim guideline brand Anda dan kami produksi mengikuti warna, huruf, dan material standarnya, seperti pengerjaan outlet jaringan yang sudah kami dokumentasikan.' },
    ],
  },
  {
    slug: 'neon-box-bogor',
    title: 'Neon Box Bogor: Huruf Timbul & Reklame | Talenta',
    description:
      'Jasa neon box, huruf timbul, dan reklame di Kota dan Kabupaten Bogor. Talenta Neon Box Serang sejak 2008, terbukti mengerjakan signage Bogor Botanical Garden.',
    h1: 'Neon Box dan Huruf Timbul di Bogor',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Kota Bogor dan Kabupaten Bogor. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda. Di Bogor kami telah mengerjakan antara lain huruf timbul gerbang Bogor Botanical Garden dan gerbang huruf timbul JOS Jangkar Offroad Sukamakmur.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Bogor: kota wisata, kampus, dan kuliner',
        paragraphs: [
          'Kota Bogor hidup dari wisata Kebun Raya, kuliner yang dicari pengunjung dari Jakarta dan sekitarnya, kampus dan lembaga penelitian, serta deretan ruko dan kafe yang buka sampai malam. Kebutuhan signage-nya mengikuti pola itu: huruf timbul untuk fasad hotel, kantor, dan kampus; neon box untuk kuliner, kafe, klinik, dan ritel yang mengandalkan pelanggan lewat.',
          'Di kawasan wisata dan kuliner, papan nama yang terbaca dari kendaraan dan pejalan kaki pada malam hari menentukan apakah usaha Anda ditemukan. Neon box dua sisi di tepi jalan dan huruf timbul LED di fasad adalah kombinasi yang paling sering masuk akal untuk Bogor.',
        ],
      },
      {
        heading: 'Pengerjaan Talenta yang terbukti di Bogor',
        paragraphs: [
          'Dokumentasi foto pengerjaan kami di Bogor antara lain huruf timbul gerbang Bogor Botanical Garden, termasuk tampilan menyala pada malam hari, dan gerbang lengkung huruf timbul JOS Jangkar Offroad Sukamakmur di Kabupaten Bogor. Foto-foto tersebut bisa Anda lihat di galeri kami sebagai bukti hasil kerja di Jawa Barat, bukan sekadar contoh desain.',
          'Pengerjaan signage kawasan wisata dan fasilitas publik berarti kami terbiasa bekerja mengikuti ketentuan pengelola kawasan: ukuran huruf, warna, material, dan jadwal pemasangan disesuaikan dengan kebutuhan lokasi Anda.',
        ],
      },
      {
        heading: 'Layanan untuk Bogor dan sekitarnya',
        paragraphs: [
          'Layanan yang tersedia untuk Bogor sama lengkapnya dengan wilayah layanan kami yang lain: neon box kotak, bulat, dan custom mengikuti logo; huruf timbul stainless, akrilik, galvanis, dan LED; papan nama, totem, dan billboard; signage hotel, kampus, dan kawasan wisata; serta servis signage lama. Pengurusan pajak reklame bisa termasuk dalam lingkup pekerjaan sesuai kesepakatan.',
        ],
        bullets: [
          'Neon box untuk kuliner, kafe, ritel, dan outlet di Kota Bogor.',
          'Huruf timbul untuk hotel, kantor, kampus, klinik, dan bank.',
          'Signage kawasan wisata dan penunjuk arah fasilitas publik.',
          'Servis LED, adaptor, dan muka neon box yang sudah terpasang.',
        ],
      },
      {
        heading: 'Proses pemesanan dari Bogor',
        paragraphs: [
          'Jarak Serang–Bogor sekitar 110–130 km via tol, umumnya 2–3,5 jam perjalanan. Prosesnya: kirim foto fasad dan titik pasang lewat WhatsApp, kami nilai kebutuhan dan susun penawaran tertulis, survei tatap muka dilakukan bila pengukuran final membutuhkannya, produksi di workshop Serang, lalu pemasangan oleh tim kami.',
          'Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang; penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi Anda jelas, dengan komponen pemasangan dan mobilisasi disebut terbuka.',
        ],
      },
      {
        heading: 'Wilayah Bogor yang kami layani',
        paragraphs: [
          'Selain Kota Bogor, kami melayani Dramaga, Ciomas, Tamansari, Ciawi, Caringin, Cijeruk, Megamendung, Cisarua, Sukaraja, Babakan Madang, Citeureup, Cibinong, Bojonggede, Tajurhalang, Parung, Kemang, Rancabungur, Ciampea, Cibungbulang, Leuwiliang, Leuwisadeng, Pamijahan, Tenjolaya, Gunung Putri, Cileungsi, Klapanunggal, Jonggol, Cariu, Sukamakmur, Tanjungsari, Parung Panjang, dan Tenjo. Semua wilayah adalah prioritas bagi kami.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani pemasangan neon box di Bogor?', a: 'Ya. Kami melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame di Kota dan Kabupaten Bogor, dengan produksi di Serang dan pemasangan oleh tim kami.' },
      { q: 'Sudah ada contoh pengerjaan di Bogor?', a: 'Ada. Dokumentasi kami antara lain huruf timbul gerbang Bogor Botanical Garden dan gerbang JOS Jangkar Offroad Sukamakmur. Fotonya ada di galeri kami.' },
      { q: 'Survei ke Bogor bagaimana?', a: 'Penilaian awal dari foto fasad dan titik pasang yang Anda kirim lewat WhatsApp. Survei tatap muka dijadwalkan bila pengukuran final membutuhkannya, sekalian dirangkai dengan jadwal pemasangan.' },
      { q: 'Berapa biaya neon box untuk usaha di Bogor?', a: 'Biaya ditentukan ukuran, bahan, bentuk, lampu, dan lokasi pasang. Kirim foto lokasi dan perkiraan ukuran, owner akan menyampaikan penawaran tertulis lewat WhatsApp setelah spesifikasinya jelas.' },
      { q: 'Bisa membuat signage untuk hotel dan kawasan wisata?', a: 'Bisa. Huruf timbul LED fasad, neon box penanda, totem, dan penunjuk arah kawasan adalah layanan rutin kami, termasuk untuk fasilitas wisata dan publik.' },
    ],
  },
  {
    slug: 'neon-box-cibinong-sentul',
    title: 'Neon Box Cibinong & Sentul: Signage Industri | Talenta',
    description:
      'Jasa neon box, huruf timbul, dan signage perusahaan untuk Cibinong, Sentul, Citeureup, dan Gunung Putri. Produksi Serang, pemasangan sampai lokasi.',
    h1: 'Neon Box di Cibinong, Sentul, dan Kawasan Industri Bogor',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan signage perusahaan untuk Cibinong, Sentul, Citeureup, Gunung Putri, dan kawasan industri Kabupaten Bogor lainnya. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda. Di Kabupaten Bogor, dokumentasi pengerjaan kami antara lain gerbang huruf timbul JOS Jangkar Offroad Sukamakmur.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Cibinong dan Sentul: pemerintahan, industri, permukiman',
        paragraphs: [
          'Cibinong adalah ibu kota Kabupaten Bogor, dengan kawasan pemerintahan Tegar Beriman, Stadion Pakansari, dan deretan ruko serta perumahan yang terus tumbuh. Sentul dan Babakan Madang memadukan kawasan permukiman, pusat perbelanjaan, dan kawasan industri; Citeureup, Klapanunggal, Gunung Putri, dan Cileungsi menjadi aglomerasi manufaktur dan pergudangan. Kebutuhan signage di koridor ini beragam: huruf timbul dan logo gedung untuk perusahaan, papan nama instansi, neon box untuk ritel dan kuliner di kawasan permukiman.',
          'Untuk perusahaan dan kawasan industri, signage bukan sekadar nama di dinding: huruf timbul gedung, totem gerbang, dan papan penunjuk area harus terbaca jelas, tahan cuaca, dan mengikuti standar brand serta ketentuan kawasan. Itu jenis pengerjaan yang rutin kami tangani.',
        ],
      },
      {
        heading: 'Signage perusahaan dan kawasan',
        paragraphs: [
          'Layanan untuk koridor Cibinong–Sentul meliputi huruf timbul stainless dan akrilik untuk fasad gedung, logo 3D, totem dan papan nama gerbang kawasan, neon box untuk outlet dan ruko, signage keselamatan dan penunjuk area, serta servis signage lama. Kami terbiasa bekerja mengikuti jadwal dan ketentuan akses lokasi perusahaan, termasuk pemasangan di luar jam operasional bila diperlukan.',
        ],
        bullets: [
          'Huruf timbul dan logo gedung untuk perusahaan di kawasan industri Sentul, Citeureup, dan Gunung Putri.',
          'Totem dan papan nama gerbang untuk kawasan permukiman dan komersial.',
          'Neon box untuk ritel, kuliner, klinik, dan outlet jasa di Cibinong dan Sentul.',
          'Papan penunjuk area, signage keselamatan, dan servis berkala.',
        ],
      },
      {
        heading: 'Proses pemesanan dari Cibinong dan Sentul',
        paragraphs: [
          'Cibinong dan Sentul berjarak sekitar 100–120 km dari Serang via tol, umumnya 2–3 jam perjalanan. Prosesnya: kirim foto lokasi, denah titik pasang, dan guideline brand bila ada lewat WhatsApp; kami susun penawaran tertulis; survei tatap muka dilakukan bila pengukuran final atau ketentuan akses kawasan membutuhkannya; produksi di workshop Serang; pemasangan oleh tim kami.',
          'Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang, dengan komponen pemasangan, akses ketinggian, dan mobilisasi disebut terbuka di penawaran sebelum produksi dimulai.',
        ],
      },
      {
        heading: 'Jangkauan layanan koridor Bogor utara–timur',
        paragraphs: [
          'Kami melayani Cibinong, Bojonggede, Tajurhalang, Citeureup, Babakan Madang, Sentul, Sukaraja, Gunung Putri, Cileungsi, Klapanunggal, Jonggol, Cariu, Sukamakmur, dan Tanjungsari, serta seluruh Kota dan Kabupaten Bogor. Semua wilayah adalah prioritas bagi kami, dan pemasangan beberapa titik dalam satu kawasan bisa digabung dalam satu rangkaian perjalanan.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani neon box di Cibinong?', a: 'Ya. Kami melayani pembuatan dan pemasangan neon box, huruf timbul, dan signage perusahaan di Cibinong, Sentul, dan seluruh Kabupaten Bogor, diproduksi di Serang dan dipasang oleh tim kami.' },
      { q: 'Bisa membuat huruf timbul untuk gedung perusahaan?', a: 'Bisa. Huruf timbul stainless dan akrilik, logo 3D, dan totem gerbang untuk perusahaan dan kawasan industri adalah pengerjaan rutin kami, mengikuti standar brand dan ketentuan akses kawasan Anda.' },
      { q: 'Sudah ada pengerjaan Talenta di Kabupaten Bogor?', a: 'Ada. Dokumentasi kami antara lain gerbang huruf timbul JOS Jangkar Offroad Sukamakmur dan huruf timbul gerbang Bogor Botanical Garden. Fotonya ada di galeri kami.' },
      { q: 'Bagaimana survei untuk lokasi perusahaan?', a: 'Penilaian awal dari foto, denah titik pasang, dan guideline brand yang Anda kirim lewat WhatsApp. Survei tatap muka dijadwalkan mengikuti ketentuan akses lokasi bila pengukuran final membutuhkannya.' },
      { q: 'Bisa pasang beberapa titik dalam satu kawasan?', a: 'Bisa. Beberapa unit dalam satu kawasan diproduksi seragam dan dipasang dalam satu rangkaian perjalanan terjadwal, misalnya untuk gerbang, gedung, dan penunjuk area sekaligus.' },
    ],
  },
  {
    slug: 'neon-box-puncak',
    title: 'Neon Box Puncak: Signage Villa, Hotel & Restoran | Talenta',
    description:
      'Jasa neon box dan huruf timbul untuk Puncak, Cisarua, Megamendung, dan Cipanas. Signage terbaca malam hari untuk villa, hotel, restoran, dan usaha wisata.',
    h1: 'Neon Box untuk Puncak, Cisarua, dan Megamendung',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk kawasan Puncak: Gadog, Megamendung, Cisarua, dan berlanjut ke Cipanas dan Pacet di Kabupaten Cianjur. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda, dengan pilihan material yang disesuaikan untuk udara pegunungan yang lembap dan berkabut.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Koridor wisata Puncak hidup pada malam hari',
        paragraphs: [
          'Puncak adalah koridor wisata villa, hotel, restoran, kafe, dan tempat oleh-oleh yang dipadati pengunjung dari Jabodetabek, terutama akhir pekan. Banyak pengunjung tiba dan bergerak pada malam hari, dan kabut pegunungan sering turun selepas sore. Di kondisi seperti itu, papan nama yang bercahaya dan terbaca dari kendaraan yang merayap di jalur Puncak menentukan apakah usaha Anda ditemukan atau terlewat.',
          'Neon box dua sisi di tepi jalan membantu villa, restoran, dan kafe terbaca dari dua arah kendaraan. Huruf timbul LED di fasad memberi kesan rapi untuk lobi hotel dan restoran yang mengutamakan tampilan, dan totem penunjuk membantu tamu menemukan gerbang masuk di jalan yang berkelok.',
        ],
      },
      {
        heading: 'Material untuk udara pegunungan yang lembap',
        paragraphs: [
          'Kelembapan tinggi dan kabut mempercepat kerusakan komponen listrik dan korosi pada logam biasa. Untuk signage outdoor di Puncak, kami umumnya menyarankan huruf stainless atau akrilik dengan rangka dan finishing anti-karat, sambungan kabel yang terlindung air, serta adaptor dan LED yang sesuai beban agar signage tetap terang di musim ramai. Pilihan material final dibahas di penawaran mengikuti titik pasang Anda.',
        ],
        bullets: [
          'Neon box dua sisi untuk villa, restoran, kafe, dan toko oleh-oleh di jalur Puncak.',
          'Huruf timbul LED untuk fasad hotel, restoran, dan tempat wisata.',
          'Totem dan papan penunjuk gerbang untuk kawasan villa dan penginapan.',
          'Servis LED dan adaptor agar signage tetap terang di akhir pekan ramai.',
        ],
      },
      {
        heading: 'Proses pemesanan dari Puncak',
        paragraphs: [
          'Puncak berjarak sekitar 140–150 km dari Serang, umumnya 3–4 jam perjalanan dan bisa lebih lama pada akhir pekan mengikuti lalu lintas jalur Puncak. Karena itu proses kami dimulai dari penilaian foto dan video lokasi: kirim foto fasad, titik pasang, dan perkiraan ukuran lewat WhatsApp, lalu kami susun penawaran tertulis. Survei tatap muka dirangkai dengan jadwal pemasangan, dan jadwal pasang dipilih menghindari puncak kepadatan bila akses lokasi membutuhkannya.',
          'Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang. Komponen mobilisasi dan pemasangan disebut terbuka di penawaran sebelum produksi dimulai.',
        ],
      },
      {
        heading: 'Jangkauan layanan kawasan Puncak dan Cianjur',
        paragraphs: [
          'Kami melayani Gadog, Megamendung, Cisarua, Sukaresmi, dan berlanjut ke Cipanas, Pacet, Sukanagalih, dan kota Cianjur, serta seluruh Kabupaten Bogor. Di Jawa Barat, dokumentasi pengerjaan kami antara lain di Bogor dan Sukamakmur; untuk kawasan Puncak, foto lokasi Anda membantu kami merancang signage yang terbaca jelas dalam kabut dan keramaian akhir pekan sejak awal.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani pemasangan neon box di Puncak?', a: 'Ya. Kami melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame di Gadog, Megamendung, Cisarua, Cipanas, dan Pacet, dengan produksi di Serang dan pemasangan oleh tim kami.' },
      { q: 'Signage apa yang paling efektif untuk villa dan restoran di Puncak?', a: 'Neon box dua sisi di tepi jalan agar terbaca dari dua arah kendaraan, dipadukan huruf timbul LED di fasad untuk kesan rapi. Totem penunjuk membantu tamu menemukan gerbang masuk pada malam hari.' },
      { q: 'Material apa yang tahan di udara Puncak yang lembap?', a: 'Stainless atau akrilik dengan rangka dan finishing anti-karat, sambungan kabel terlindung air, serta LED dan adaptor yang sesuai beban. Spesifikasi final dibahas di penawaran mengikuti titik pasang Anda.' },
      { q: 'Bagaimana survei untuk lokasi di Puncak?', a: 'Penilaian awal dari foto dan video lokasi lewat WhatsApp. Survei tatap muka dirangkai dengan jadwal pemasangan, dipilih menghindari puncak kepadatan akhir pekan bila akses lokasi membutuhkannya.' },
      { q: 'Bisa membuat signage untuk beberapa titik villa sekaligus?', a: 'Bisa. Papan gerbang, penunjuk arah, dan nomor unit bisa diproduksi seragam dan dipasang dalam satu rangkaian perjalanan terjadwal.' },
    ],
  },
  {
    slug: 'neon-box-sukabumi',
    title: 'Neon Box Sukabumi: Huruf Timbul & Reklame | Talenta',
    description:
      'Jasa neon box, huruf timbul, dan reklame untuk Kota dan Kabupaten Sukabumi: Cibadak, Cicurug, Parungkuda, Cisaat. Produksi Serang, pemasangan sampai lokasi.',
    h1: 'Neon Box dan Huruf Timbul di Sukabumi',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Kota Sukabumi dan Kabupaten Sukabumi. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda. Di Jawa Barat, dokumentasi pengerjaan kami antara lain di Bogor; untuk Sukabumi, foto lokasi Anda membantu kami merancang signage yang tepat sejak awal.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Sukabumi: perdagangan, industri, dan jalur wisata',
        paragraphs: [
          'Kota Sukabumi adalah pusat perdagangan dan jasa bagi wilayah sekitarnya, dengan kuliner, ritel, pendidikan, dan layanan kesehatan yang mengandalkan papan nama yang terbaca dari jalan. Kabupaten Sukabumi membentang dari kawasan industri manufaktur di Cicurug dan Cikembar, pusat dagang Cibadak dan Parungkuda di jalur Bogor–Sukabumi, sampai kawasan wisata pegunungan dan pesisir. Kebutuhan signage-nya mengikuti pola itu: neon box untuk ritel dan kuliner, huruf timbul untuk kantor, bank, klinik, dan perusahaan.',
          'Untuk perusahaan dan kawasan industri, huruf timbul gedung, logo 3D, dan totem gerbang harus terbaca jelas dan tahan cuaca, mengikuti standar brand dan ketentuan kawasan. Untuk usaha di jalur lintas Bogor–Sukabumi yang kini ditopang Tol Bocimi, neon box dua sisi yang terbaca dari kendaraan tetap pilihan paling efektif.',
        ],
      },
      {
        heading: 'Layanan untuk Sukabumi dan sekitarnya',
        paragraphs: [
          'Layanan yang tersedia untuk Sukabumi sama lengkapnya dengan wilayah layanan kami yang lain: neon box kotak, bulat, dan custom mengikuti logo; huruf timbul stainless, akrilik, galvanis, dan LED; papan nama, totem, dan billboard; signage perusahaan dan kawasan industri; serta servis signage lama. Pengurusan pajak reklame bisa termasuk dalam lingkup pekerjaan sesuai kesepakatan.',
        ],
        bullets: [
          'Neon box untuk ritel, kuliner, klinik, dan outlet jasa di Kota Sukabumi dan Cibadak.',
          'Huruf timbul dan logo gedung untuk perusahaan di Cicurug dan Cikembar.',
          'Papan nama instansi, sekolah, dan fasilitas umum.',
          'Servis LED, adaptor, dan muka neon box yang sudah terpasang.',
        ],
      },
      {
        heading: 'Proses pemesanan dari Sukabumi',
        paragraphs: [
          'Sukabumi berjarak sekitar 175 km dari Serang, umumnya ±3,5 jam perjalanan via Tol Bocimi mengikuti kondisi lalu lintas. Prosesnya: kirim foto fasad dan titik pasang lewat WhatsApp, kami nilai kebutuhan dan susun penawaran tertulis, survei tatap muka dirangkai dengan jadwal pemasangan agar perjalanan efisien, produksi di workshop Serang, lalu pemasangan oleh tim kami.',
          'Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang; penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi Anda jelas, dengan komponen pemasangan dan mobilisasi disebut terbuka.',
        ],
      },
      {
        heading: 'Wilayah Sukabumi yang kami layani',
        paragraphs: [
          'Kami melayani Kota Sukabumi, Cisaat, Sukaraja, Sukalarang, Kebonpedes, Cibadak, Parungkuda, Cicurug, Cidahu, Cikembar, Warungkiara, Bantargadung, Jampangtengah, Purabaya, Sagaranten, Cidolog, Cidadap, Tegalbuleud, Ciracap, Surade, Jampangkulon, Cimanggu, Kalibunder, Lengkong, Pabuaran, dan Pelabuhan Ratu, serta seluruh Kabupaten Sukabumi. Semua wilayah adalah prioritas bagi kami.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani pemasangan neon box di Sukabumi?', a: 'Ya. Kami melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame di Kota dan Kabupaten Sukabumi, dengan produksi di Serang dan pemasangan oleh tim kami.' },
      { q: 'Sudah ada contoh pengerjaan Talenta di Jawa Barat?', a: 'Ada. Dokumentasi kami di Jawa Barat antara lain huruf timbul gerbang Bogor Botanical Garden dan gerbang JOS Jangkar Offroad Sukamakmur. Fotonya ada di galeri kami.' },
      { q: 'Survei ke Sukabumi bagaimana?', a: 'Penilaian awal dari foto fasad dan titik pasang yang Anda kirim lewat WhatsApp. Survei tatap muka dirangkai dengan jadwal pemasangan agar perjalanan tim efisien.' },
      { q: 'Bisa membuat signage untuk perusahaan dan kawasan industri?', a: 'Bisa. Huruf timbul gedung, logo 3D, totem gerbang, dan signage kawasan untuk perusahaan di Cicurug, Cikembar, dan kawasan industri Sukabumi lainnya adalah pengerjaan rutin kami.' },
      { q: 'Berapa biaya neon box untuk usaha di Sukabumi?', a: 'Biaya ditentukan ukuran, bahan, bentuk, lampu, dan lokasi pasang. Kirim foto lokasi dan perkiraan ukuran, owner akan menyampaikan penawaran tertulis lewat WhatsApp setelah spesifikasinya jelas.' },
    ],
  },
  {
    slug: 'neon-box-pelabuhan-ratu',
    title: 'Neon Box Pelabuhan Ratu: Reklame Wisata & Pesisir | Talenta',
    description:
      'Jasa neon box, huruf timbul, dan reklame untuk Pelabuhan Ratu dan Geopark Ciletuh. Signage tahan korosi untuk penginapan, restoran, dan usaha wisata pesisir.',
    h1: 'Neon Box untuk Pelabuhan Ratu dan Geopark Ciletuh',
    intro:
      'Talenta Neon Box melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame untuk Pelabuhan Ratu dan kawasan Geopark Ciletuh di Kabupaten Sukabumi. Produksi dikerjakan di workshop Serang, pemasangan oleh tim kami sampai lokasi Anda, dengan pilihan material yang disesuaikan untuk udara pesisir.',
    updated: '21 Desember 2026',
    sections: [
      {
        heading: 'Ibu kota kabupaten di tepi Samudra Hindia',
        paragraphs: [
          'Pelabuhan Ratu adalah ibu kota Kabupaten Sukabumi dan kota pelabuhan perikanan di pesisir selatan Jawa, sekaligus pintu masuk Geopark Ciletuh yang diakui UNESCO. Penginapan, restoran seafood, kafe, dan usaha wisata di kawasan ini mengandalkan pengunjung yang banyak bergerak pada malam hari dan akhir pekan, sehingga papan nama yang bercahaya menentukan apakah usaha Anda ditemukan atau terlewat.',
          'Neon box dua sisi di tepi jalan membantu penginapan dan restoran terbaca dari kendaraan wisata yang melintas. Huruf timbul LED di fasad memberi kesan rapi untuk hotel dan restoran, dan papan penunjuk arah membantu tamu menemukan lokasi di jalan pesisir yang berkelok.',
        ],
      },
      {
        heading: 'Material yang tepat untuk udara pesisir',
        paragraphs: [
          'Udara laut mempercepat korosi pada logam biasa dan merusak komponen listrik yang tidak terlindung. Untuk signage outdoor di Pelabuhan Ratu dan kawasan Ciletuh, kami umumnya menyarankan huruf stainless, rangka dan finishing anti-karat, sambungan kabel terlindung air, serta LED dan adaptor yang sesuai beban. Pilihan material final dibahas di penawaran mengikuti titik pasang dan paparan cuaca lokasi Anda.',
        ],
        bullets: [
          'Huruf timbul stainless untuk fasad hotel, restoran, dan kantor di kawasan pesisir.',
          'Neon box akrilik atau flexi dengan rangka anti-karat untuk penanda tepi jalan.',
          'Totem dan papan penunjuk arah untuk penginapan dan titik wisata Geopark Ciletuh.',
          'Servis berkala LED dan adaptor agar signage tetap terang di musim ramai.',
        ],
      },
      {
        heading: 'Proses pemesanan dari Pelabuhan Ratu',
        paragraphs: [
          'Pelabuhan Ratu berjarak sekitar 230 km dari Serang dengan waktu tempuh beberapa jam mengikuti kondisi jalan, termasuk ruas Sukabumi–Pelabuhan Ratu yang berkelok. Karena itu proses kami dimulai dari penilaian foto dan video lokasi: kirim foto fasad, titik pasang, dan perkiraan ukuran lewat WhatsApp, lalu kami susun penawaran tertulis. Survei tatap muka dirangkai dengan jadwal pemasangan agar perjalanan efisien, dan beberapa titik searah bisa digabung dalam satu perjalanan.',
          'Harga ditentukan ukuran, bahan, bentuk, dan lokasi pasang. Komponen mobilisasi dan pemasangan disebut terbuka di penawaran sebelum produksi dimulai.',
        ],
      },
      {
        heading: 'Jangkauan layanan pesisir Sukabumi',
        paragraphs: [
          'Kami melayani Pelabuhan Ratu, Cisolok, Cikakak, Simpenan, Warungkiara, Bantargadung, Jampangtengah, Purabaya, Sagaranten, Cidolog, Cidadap, Tegalbuleud, Ciracap, Surade, Jampangkulon, Cimanggu, Kalibunder, dan Lengkong, termasuk kawasan Geopark Ciletuh dan Pantai Ujung Genteng. Di Jawa Barat, dokumentasi pengerjaan kami antara lain di Bogor; untuk pesisir Sukabumi, foto lokasi Anda membantu kami merancang signage yang tepat sejak awal.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Talenta melayani pemasangan neon box di Pelabuhan Ratu?', a: 'Ya. Kami melayani pembuatan dan pemasangan neon box, huruf timbul, dan reklame di Pelabuhan Ratu, kawasan Geopark Ciletuh, dan seluruh pesisir Kabupaten Sukabumi, diproduksi di Serang dan dipasang oleh tim kami.' },
      { q: 'Material apa yang tahan untuk signage di dekat laut?', a: 'Untuk outdoor jangka panjang di kawasan pesisir kami menyarankan stainless dan rangka serta finishing anti-karat, dengan kabel, LED, dan adaptor terlindung kelembapan. Spesifikasi final dibahas di penawaran.' },
      { q: 'Bagaimana proses survei untuk lokasi sejauh Pelabuhan Ratu?', a: 'Penilaian awal dari foto dan video lokasi lewat WhatsApp. Survei tatap muka dirangkai dengan jadwal pemasangan agar perjalanan tim efisien dan tidak bolak-balik.' },
      { q: 'Bisa membuat signage untuk penginapan dan restoran wisata?', a: 'Bisa. Neon box dua sisi, huruf timbul LED fasad, totem, dan papan penunjuk arah untuk penginapan, restoran, dan usaha wisata adalah layanan rutin kami.' },
      { q: 'Bisa pasang beberapa titik di kawasan Geopark sekaligus?', a: 'Bisa. Beberapa unit dalam satu kawasan bisa diproduksi seragam dan dipasang dalam satu rangkaian perjalanan terjadwal, misalnya untuk penginapan dan penunjuk arah wisata.' },
    ],
  },
];

export const GUIDE_MAP = new Map(GUIDES.map((g) => [g.slug, g]));
