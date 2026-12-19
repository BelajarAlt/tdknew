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
        q: 'Kenapa Talenta tidak memajang harga neon box per meter?',
        a: 'Karena biaya signage ditentukan ukuran, bahan, bentuk, lampu, struktur, dan kondisi pemasangan. Harga per meter tanpa melihat lokasi akan meleset. Talenta menyampaikan penawaran tertulis lewat WhatsApp setelah spesifikasi Anda jelas, dengan komponen yang terbuka.',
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
];

export const GUIDE_MAP = new Map(GUIDES.map((g) => [g.slug, g]));
