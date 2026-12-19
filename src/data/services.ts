export interface Service {
  slug: string;
  name: string;
  short: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  what: string[];
  suitable: string[];
  options: { label: string; detail: string }[];
  process: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  hub?: { slug: string; label: string; desc: string }[];
  // Jawaban langsung pembuka (AEO): satu paragraf yang menjawab
  // pertanyaan inti halaman ini sebelum uraian panjang.
  answer?: string;
  // Uraian mendalam Putaran 18: bahan, ukuran, pemasangan, perawatan.
  deep?: { heading: string; body: string[] }[];
  // Contoh pengerjaan nyata dari galeri untuk layanan ini.
  examples?: { label: string; href: string; note: string }[];
  subtopics?: { id: string; title: string; body: string[] }[];
}

const processStd = [
  'Kirim kebutuhan lewat WhatsApp: jenis signage, ukuran perkiraan, foto lokasi, dan target tanggal.',
  'Survei lokasi bila diperlukan. Untuk lokasi jauh, penilaian awal bisa dari foto dan video lokasi.',
  'Desain dan penawaran disampaikan owner, termasuk bahan, ukuran final, dan jadwal.',
  'Produksi di workshop Serang setelah desain dan penawaran disepakati.',
  'Pemasangan oleh tim Talenta, termasuk pengurusan pajak reklame bila termasuk dalam lingkup pekerjaan.',
  'Serah terima dan penjelasan perawatan dasar signage Anda.',
];

export const SERVICES: Service[] = [
  {
    slug: 'neon-box',
    name: 'Neon Box',
    short: 'Tiga bentuk: kotak klasik, bulat, custom bebas bentuk. Muka akrilik atau flexi',
    title: 'Jasa Neon Box Serang: Kotak, Bulat, Custom | Talenta',
    description:
      'Jasa pembuatan dan pemasangan neon box di Serang, Banten, Jakarta, dan Jawa Barat sejak 2008. Bentuk kotak, bulat, dan custom. Via WhatsApp.',
    h1: 'Jasa Neon Box di Serang & Banten',
    intro:
      'Neon box adalah papan nama bercahaya dari dalam yang membuat toko, restoran, klinik, dan kantor mudah terlihat siang dan malam. Di Talenta, neon box dikelompokkan dalam tiga bentuk: Kotak yang klasik, Bulat yang menonjol dua sisi, dan Custom yang bebas bentuk mengikuti logo Anda. Setiap bentuk bisa memakai muka akrilik atau flexi/backlit. CV. Talenta Daya Kreasi (Talenta Neon Box) membuat dan memasang neon box dari workshop di Serang sejak 2008 untuk pelanggan di Banten, DKI Jakarta, dan Jawa Barat. Harga penawaran disampaikan langsung oleh owner melalui WhatsApp setelah ukuran, bahan, dan lokasi jelas.',
    answer:
      'Singkatnya: neon box adalah papan nama bercahaya dari dalam yang membuat usaha Anda terbaca siang dan malam. Talenta membuat tiga bentuk, Kotak, Bulat, dan Custom mengikuti logo, dengan muka akrilik atau flexi dan lampu LED di dalamnya. Harga tidak kami pajang per meter karena ditentukan ukuran, bahan, bentuk, dan lokasi pasang; penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi Anda jelas.',
    what: [
      'Neon box terdiri dari rangka, muka (akrilik atau flexi/backlit), lampu LED di dalam, dan tulisan atau logo usaha Anda.',
      'Klasifikasi bentuk Talenta ada tiga: Kotak berbentuk persegi atau persegi panjang yang klasik, Bulat berbentuk lingkaran dua sisi yang tegak lurus fasad, dan Custom yang bebas bentuk mengikuti logo atau karakter brand.',
      'Selain bentuk, bahan mukanya dipilih terpisah: akrilik untuk tampilan rapi dan logo detail, atau flexi/backlit untuk bidang besar dan desain full-color. Bentuk dan bahan bisa dipadukan mengikuti kebutuhan fasad Anda.',
      'Karena bercahaya dari dalam, neon box terbaca jelas di malam hari dan saat hujan. Inilah alasan utama signage ini dipilih usaha yang buka sampai malam.',
    ],
    suitable: [
      'Toko, minimarket, dan outlet franchise yang butuh papan nama menyala',
      'Restoran, kafe, dan klinik yang mengandalkan pelanggan lewat',
      'Kantor, sekolah, dan gedung yang butuh penanda dari kejauhan',
      'Usaha di jalan utama yang bersaing visual dengan tetangga sebelah',
    ],
    options: [
      { label: 'Kotak (klasik)', detail: 'Persegi atau persegi panjang mengikuti lebar fasad, frame profil aluminium silver dengan siku sudut. Pilihan paling umum untuk papan nama toko.' },
      { label: 'Bulat', detail: 'Lingkaran dua sisi yang menonjol tegak lurus fasad, terbaca dari dua arah jalan, dengan frame ring mengikuti bentuk lingkaran.' },
      { label: 'Custom (bebas bentuk)', detail: 'Bentuk bebas mengikuti logo atau karakter brand, tepi box mengikuti kontur desain Anda.' },
      { label: 'Muka akrilik', detail: 'Tampilan rapi dan premium, cocok ukuran kecil sampai menengah dan logo detail. Bisa dipadukan dengan bentuk kotak, bulat, maupun custom.' },
      { label: 'Muka flexi/backlit', detail: 'Bahan flexi yang dicetak full-color, ekonomis untuk ukuran besar. Umumnya dipakai pada bentuk kotak bidang lebar.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Berapa harga neon box?', a: 'Harga ditentukan ukuran, bentuk (kotak, bulat, atau custom), bahan muka (akrilik/flexi), jumlah sisi, jenis lampu, rangka, dan lokasi pemasangan. Kirim ukuran perkiraan dan foto lokasi lewat WhatsApp, owner akan menyampaikan penawarannya langsung. Rincian faktor harga ada di halaman Harga kami.' },
      { q: 'Bentuk kotak, bulat, atau custom, mana yang cocok untuk toko saya?', a: 'Kotak cocok untuk fasad lebar yang ingin papan nama penuh. Bulat unggul di fasad sempit karena terbaca dari dua arah jalan. Custom dipilih bila logo atau karakter brand Anda ingin tampil apa adanya. Kirim foto fasad Anda, kami sarankan bentuk yang paling tepat.' },
      { q: 'Neon box akrilik atau flexi, mana yang cocok?', a: 'Akrilik unggul di kerapian dan ketahanan warna untuk ukuran kecil sampai menengah. Flexi lebih ekonomis untuk bidang besar dan gambar full-color. Perbandingan lengkapnya ada di panduan kami.' },
      { q: 'Apakah bisa pasang di luar Serang?', a: 'Bisa. Kami melayani seluruh Banten, DKI Jakarta, dan Jawa Barat. Penilaian awal untuk lokasi jauh bisa dari foto/video lokasi.' },
      { q: 'Apakah pengurusan pajak reklame dibantu?', a: 'Ya, pengurusan pajak reklame dikerjakan sendiri oleh Talenta dan bisa termasuk dalam lingkup pekerjaan sesuai kesepakatan penawaran.' },
      { q: 'Di mana jasa neon box terdekat di Serang?', a: 'Workshop Talenta Neon Box berada di Jalan Trip Jamaksari Gang Merpati Nomor 25, Sumurpecung, Serang, Banten 42118, buka Senin-Sabtu 09.00-17.00 WIB. Untuk lokasi di Serang, survei tatap muka umumnya bisa dijadwalkan paling cepat dibanding wilayah lain. Chat WhatsApp 0818-767-999 untuk mulai konsultasi.' },
      { q: 'Neon box murah yang tetap berkualitas, bagaimana memilihnya?', a: 'Harga neon box dihitung per meter persegi mengikuti bahan muka, rangka, lampu, dan pemasangan, jadi yang paling murah di penawaran awal belum tentu paling hemat bila lampunya cepat redup atau rangkanya lemah. Bandingkan penawaran dari spesifikasinya: bahan dan ketebalan muka, jenis LED dan adaptor, rangka, serta apakah pemasangan dan pajak reklame termasuk. Halaman Harga kami menjelaskan struktur perhitungannya.' },
      { q: 'Berapa lama pengerjaan neon box?', a: 'Durasi bergantung ukuran, bentuk, dan antrean produksi; owner menyampaikan estimasi jadwal tertulis di penawaran setelah spesifikasi jelas. Kirim kebutuhan dan target tanggal Anda lewat WhatsApp agar jadwalnya bisa dinilai sejak awal.' },
    ],
    deep: [
      { heading: 'Bahan muka: akrilik atau flexi, dan kapan masing-masing menang', body: [
        'Muka akrilik dibuat dari lembaran akrilik susu yang diberi tulisan cutting sticker atau print, lalu diterangi LED dari dalam. Karena permukaannya kaku dan rata, cahaya menyebar halus dan huruf kecil tetap tajam. Akrilik adalah pilihan utama untuk klinik, apotek, salon, kantor, dan outlet franchise yang mengutamakan kerapian dari jarak dekat. Kelemahannya muncul pada bidang sangat lebar: lembaran akrilik punya batas ukuran dan sambungan panel bisa terlihat bila dipaksakan.',
        'Muka flexi memakai bahan flexi backlit yang dicetak digital lalu dibentangkan pada rangka dengan penarik. Keunggulannya adalah gambar full-color, foto produk, gradasi, dan bidang lebar tanpa sambungan mencolok. Untuk papan nama toko selebar fasad ruko, flexi umumnya lebih ekonomis per meter persegi. Kekurangannya, dari jarak sangat dekat tekstur bahan terasa, dan warna cetak bisa memudar lebih cepat di bawah matahari langsung dibanding akrilik berwarna.',
        'Talenta tidak memaksa satu bahan untuk semua. Pada survei dan desain, kami menilai lebar fasad, jarak pandang utama, detail logo, dan rencana ganti desain. Banyak pengerjaan kami memadukan keduanya, misalnya box flexi besar dengan huruf timbul akrilik di atasnya agar nama brand tetap berdimensi. Perbandingan lengkapnya kami tulis di panduan memilih neon box akrilik vs flexi.',
      ] },
      { heading: 'Ukuran dan keterbacaan: aturan praktis sebelum memesan', body: [
        'Kesalahan paling umum adalah memesan neon box terlalu kecil untuk jarak pandang jalannya. Sebagai patokan kasar, tinggi huruf sekitar 10 cm terbaca nyaman dari jarak kurang lebih 30 meter, dan kebutuhan tinggi huruf naik seiring jarak. Jalan dua arah dengan kendaraan bergerak cepat membutuhkan huruf lebih besar dan kontras lebih kuat dibanding gang perumahan.',
        'Selain ukuran, kontras warna menentukan keterbacaan malam. Tulisan terang di atas latar gelap, atau sebaliknya, terbaca jauh lebih baik daripada kombinasi warna sebanding. Pada neon box menyala, pastikan cahaya merata: bintik lampu dan bayangan rangka yang terlihat dari luar adalah tanda jarak LED dan difusi muka tidak dihitung dengan benar.',
        'Bentuk juga mengikuti konteks. Fasad lebar cocok dengan kotak penuh. Fasad sempit di deretan ruko lebih efektif memakai bulat atau kotak dua sisi yang menonjol tegak lurus, karena pengendara membaca dari samping sebelum tiba di depan toko. Custom dipilih bila bentuk logo Anda sendiri yang ingin menjadi penanda, seperti gelembung Duren Story atau mahkota Raja Photo Studio yang bisa Anda lihat di galeri pengerjaan kami.',
      ] },
      { heading: 'Rangka, lampu, dan pemasangan: bagian yang menentukan awet', body: [
        'Neon box yang awet ditentukan tiga hal yang tidak terlihat dari foto jadi: rangka, kelistrikan, dan cara pasang. Rangka Talenta untuk bentuk kotak memakai profil aluminium silver dengan siku sudut, sehingga tepi box rapi dan tidak mudah melengkung. Untuk box besar dan dua sisi, struktur dalam diperkuat mengikuti bentang dan beban angin lokasi.',
        'Lampu memakai modul LED dengan adaptor yang sesuai beban, disusun agar cahaya merata dan tidak ada titik gelap. Kelistrikan yang asal-asalan adalah penyebab neon box cepat redup sebelah atau mati total; karena itu penawaran kami menyebut spesifikasi lampu dan adaptornya, bukan sekadar "lampu LED".',
        'Pemasangan mempertimbangkan permukaan dinding, ketinggian, akses scaffolding atau tangga, dan jalur kabel. Untuk lokasi di gedung dan kawasan industri, kami mengikuti ketentuan akses dan jam kerja lokasi. Pengurusan pajak reklame bisa termasuk dalam lingkup pekerjaan sesuai kesepakatan, dan ketentuan garansi pekerjaan disampaikan tertulis pada penawaran.',
      ] },
      { heading: 'Perawatan dan kesalahan yang sering kami temui', body: [
        'Perawatan neon box sederhana: bersihkan muka dari debu dan lumut secara berkala, periksa adaptor dan sambungan kabel saat cahaya mulai tidak merata, dan jangan menunggu sampai mati total untuk servis. Muka flexi yang sudah memudar bisa diganti tanpa mengganti rangka, sedangkan akrilik yang retak sebaiknya diganti per panel.',
        'Kesalahan yang sering kami temui di lapangan: ukuran huruf terlalu kecil untuk jalan raya, warna tulisan dan latar kurang kontras, box dua sisi dipasang tanpa perhitungan beban angin, dan adaptor diletakkan di tempat yang terkena air. Semua itu kami antisipasi sejak desain, dan itulah gunanya foto lokasi Anda kirimkan sebelum penawaran: kami bisa menilai titik pasang dan menyarankan ukuran serta bentuk yang benar sejak awal.',
      ] },
    ],
    examples: [
      { label: 'DAP: neon box dan branding jaringan toko HP', href: '/galeri/#brand-dap', note: 'Neon box tiang dan branding toko di puluhan gerai' },
      { label: 'Es Teh Indonesia: neon box bulat dan branding gerai', href: '/galeri/#brand-es-teh-indonesia', note: 'Bentuk bulat dua sisi untuk outlet minuman' },
      { label: 'Duren Story: neon box custom gelembung', href: '/proyek/#duren-story', note: 'Bentuk bebas mengikuti karakter brand' },
      { label: 'Bank Woori Saudara: neon box fasad bank', href: '/galeri/#brand-bank-woori-saudara', note: 'Neon box kotak menyala malam hari' },
    ],
    related: ['neon-box-kotak', 'neon-box-bulat', 'neon-box-custom', 'neon-box-akrilik', 'neon-box-flexi'],
    hub: [
      { slug: 'neon-box-kotak', label: 'Neon Box Kotak', desc: 'Bentuk klasik persegi dan persegi panjang dengan frame aluminium silver bersiku sudut.' },
      { slug: 'neon-box-bulat', label: 'Neon Box Bulat', desc: 'Lingkaran dua sisi tegak lurus fasad, terbaca dari dua arah jalan.' },
      { slug: 'neon-box-custom', label: 'Neon Box Custom', desc: 'Bebas bentuk mengikuti logo dan karakter brand Anda.' },
      { slug: 'neon-box-akrilik', label: 'Neon Box Akrilik', desc: 'Muka akrilik rapi dan premium untuk logo detail.' },
      { slug: 'neon-box-flexi', label: 'Neon Box Flexi / Backlit', desc: 'Muka flexi full-color, ekonomis untuk bidang besar.' },
    ],
  },
  {
    slug: 'neon-box-kotak',
    name: 'Neon Box Kotak',
    short: 'Bentuk klasik persegi dan persegi panjang, frame aluminium silver bersiku sudut',
    title: 'Neon Box Kotak Serang: Bentuk Klasik untuk Fasad Toko | Talenta',
    description:
      'Pembuatan neon box kotak di Serang dan Banten: bentuk klasik persegi dengan frame aluminium silver bersiku, muka akrilik atau flexi, satu-dua sisi.',
    h1: 'Neon Box Kotak',
    intro:
      'Neon box kotak adalah neon box berbentuk persegi atau persegi panjang, bentuk klasik yang paling umum dipakai sebagai papan nama toko. Talenta Neon Box membuatnya dengan frame profil aluminium silver standar kami yang dilengkapi siku di sudutnya, muka akrilik atau flexi/backlit, dan lampu LED di dalam. Bentuk kotak mengikuti lebar fasad sehingga nama usaha tampil penuh dan terbaca rapi dari jalan.',
    answer:
      'Singkatnya: neon box kotak adalah bentuk klasik persegi atau persegi panjang yang mengikuti lebar fasad, paling umum untuk papan nama toko. Talenta memakainya dengan frame profil aluminium silver bersiku sudut, muka akrilik atau flexi, satu atau dua sisi. Penawaran tertulis disampaikan owner lewat WhatsApp setelah ukuran dan lokasi jelas.',
    what: [
      'Bentuk persegi atau persegi panjang mengikuti lebar fasad ruko, toko, dan outlet, sehingga bidang tulisan bisa dimanfaatkan maksimal.',
      'Frame memakai profil aluminium silver standar Talenta dengan siku sudut, memberi tepi yang rapi dan tampilan bersih dari dekat maupun jauh.',
      'Muka bisa akrilik untuk tampilan premium dan logo detail, atau flexi/backlit untuk bidang lebar dan desain full-color.',
      'Bisa dibuat satu sisi menempel dinding, dua sisi tegak lurus fasad, atau gantung di bawah kanopi mengikuti titik pasang yang tersedia.',
    ],
    suitable: [
      'Toko, ruko, dan minimarket dengan fasad lebar',
      'Restoran dan outlet franchise yang butuh papan nama penuh di atas fasad',
      'Klinik, kantor, dan sekolah yang ingin papan nama rapi dan formal',
      'Usaha yang mengganti papan nama lama dengan model menyala',
    ],
    options: [
      { label: 'Kotak satu sisi', detail: 'Menempel dinding atau fasad, terbaca dari arah depan. Model paling umum untuk papan nama toko.' },
      { label: 'Kotak dua sisi', detail: 'Dipasang tegak lurus fasad atau di tiang, terbaca dari dua arah jalan.' },
      { label: 'Kotak muka akrilik', detail: 'Muka akrilik rapi dan premium, cocok logo detail dan ukuran kecil sampai menengah.' },
      { label: 'Kotak muka flexi', detail: 'Muka flexi dicetak full-color, ekonomis untuk bidang lebar di atas fasad.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Apa beda neon box kotak dengan custom?', a: 'Kotak berbentuk persegi atau persegi panjang yang mengikuti fasad. Custom bebas bentuk mengikuti kontur logo atau karakter brand. Keduanya sama-sama bercahaya dari dalam dan bisa memakai muka akrilik.' },
      { q: 'Neon box kotak bisa dua sisi?', a: 'Bisa. Model dua sisi dipasang tegak lurus fasad atau di tiang agar terbaca dari dua arah jalan, cocok untuk fasad sempit dan toko di tikungan.' },
      { q: 'Ukurannya mengikuti fasad saya?', a: 'Ya, ukuran kotak disesuaikan dengan lebar fasad, jarak pandang jalan, dan aturan setempat. Saat survei kami bantu tentukan ukuran yang terbaca tanpa berlebihan.' },
    ],
    related: ['neon-box', 'neon-box-akrilik', 'neon-box-flexi', 'neon-box-custom'],
  },
  {
    slug: 'neon-box-bulat',
    name: 'Neon Box Bulat',
    short: 'Lingkaran dua sisi tegak lurus fasad, terbaca dari dua arah jalan',
    title: 'Neon Box Bulat Serang: Dua Sisi Terbaca Dua Arah Jalan | Talenta',
    description:
      'Pembuatan neon box bulat di Serang dan Banten: lingkaran dua sisi menonjol tegak lurus fasad, terbaca dari dua arah jalan. Penawaran via WhatsApp.',
    h1: 'Neon Box Bulat',
    intro:
      'Neon box bulat adalah neon box berbentuk lingkaran yang dipasang menonjol tegak lurus fasad, sehingga terbaca dari dua arah jalan sekaligus. Talenta Neon Box membuatnya dengan frame ring yang mengikuti bentuk lingkaran dan dua muka bercahaya. Model ini menjadi penanda yang kuat untuk toko di fasad sempit, gang, dan ruas jalan yang dilalui kendaraan dari dua arah.',
    answer:
      'Singkatnya: neon box bulat adalah neon box lingkaran dua sisi yang menonjol tegak lurus fasad, terbaca dari dua arah jalan sebelum pelanggan tiba di depan toko. Talenta membuatnya dengan frame ring mengikuti lingkaran dan muka akrilik bercahaya LED. Penawaran tertulis disampaikan owner lewat WhatsApp setelah ukuran dan titik pasang jelas.',
    what: [
      'Bentuk lingkaran dua sisi dipasang tegak lurus fasad, menonjol keluar seperti penanda, sehingga nama usaha terlihat sebelum pelanggan tiba di depan toko.',
      'Frame ring mengikuti keliling lingkaran dan menjaga tepi muka tetap rapi dan bulat sempurna.',
      'Kedua muka bercahaya dari dalam, umumnya memakai akrilik agar logo lingkaran dan tulisan tampil tajam dari dua sisi.',
      'Karena menonjol dari fasad, neon box bulat tetap terlihat meski toko terhimpit bangunan tetangga atau tertutup pohon dan tiang.',
    ],
    suitable: [
      'Kafe, barbershop, dan toko dengan fasad sempit',
      'Usaha di gang dan jalan dua arah yang mengandalkan pelanggan lewat',
      'Brand dengan logo berbentuk lingkaran atau lencana',
      'Toko yang papan nama datarnya sering tertutup bangunan sebelah',
    ],
    options: [
      { label: 'Bulat dua sisi tegak lurus fasad', detail: 'Model utama: menonjol keluar fasad, terbaca dari dua arah jalan.' },
      { label: 'Bulat muka akrilik', detail: 'Muka akrilik dengan cutting sticker atau print, logo lingkaran tampil tajam.' },
      { label: 'Bulat logo penuh', detail: 'Seluruh bidang lingkaran menjadi logo brand, tanpa tulisan tambahan.' },
      { label: 'Bulat gantung', detail: 'Digantung di bawah kanopi atau plafon area semi-outdoor, tetap dua sisi.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Kenapa neon box bulat lebih terlihat?', a: 'Karena dipasang tegak lurus fasad dan menonjol keluar, pelanggan dari dua arah jalan melihat mukanya secara langsung, bukan dari sudut miring seperti papan nama datar.' },
      { q: 'Logo saya tidak lingkaran, bisa pakai model bulat?', a: 'Bisa. Desain logo dan tulisan disusun ulang ke dalam bidang lingkaran untuk persetujuan Anda sebelum produksi. Bila logo Anda berbentuk khas dan ingin tampil apa adanya, model custom mungkin lebih tepat.' },
      { q: 'Neon box bulat bisa satu sisi menempel dinding?', a: 'Bisa dibuat satu sisi menempel dinding bila titik pasangnya terbatas, tetapi keunggulan model bulat ada pada dua sisi yang menonjol. Kami sarankan setelah melihat foto lokasi Anda.' },
    ],
    related: ['neon-box', 'neon-box-kotak', 'neon-box-custom', 'neon-box-akrilik'],
  },
  {
    slug: 'neon-box-custom',
    name: 'Neon Box Custom',
    short: 'Bebas bentuk mengikuti logo dan karakter brand, tepi mengikuti kontur',
    title: 'Neon Box Custom Serang: Bentuk Mengikuti Logo Brand | Talenta',
    description:
      'Pembuatan neon box custom di Serang dan Banten: bebas bentuk mengikuti logo brand, tepi box mengikuti kontur desain, bercahaya dari dalam.',
    h1: 'Neon Box Custom',
    intro:
      'Neon box custom adalah neon box bebas bentuk yang mengikuti logo dan karakter brand Anda, bukan sekadar persegi atau lingkaran. Talenta Neon Box membentuk box mengikuti kontur desain, misalnya siluet logo, huruf khas, atau ikon brand, lalu memasang lampu LED di dalamnya. Hasilnya papan nama yang dikenali sebagai brand Anda bahkan sebelum tulisannya terbaca.',
    answer:
      'Singkatnya: neon box custom adalah neon box bebas bentuk yang mengikuti siluet logo atau ikon brand Anda, dengan tepi box mengikuti kontur desain dan LED di dalamnya. Talenta membentuknya dari file logo Anda dan menyampaikan rancangan bentuknya untuk persetujuan sebelum produksi. Penawaran tertulis disampaikan owner lewat WhatsApp.',
    what: [
      'Bentuk box bebas mengikuti logo atau karakter brand, dengan tepi yang mengikuti kontur desain dari ujung ke ujung.',
      'Muka umumnya memakai akrilik agar bentuk dan detail kontur bisa dipotong presisi mengikuti desain.',
      'Lampu LED di dalam disusun mengikuti bentuk box agar cahaya merata sampai ke bagian kontur yang sempit.',
      'Bisa dibuat satu sisi menempel dinding atau dua sisi tegak lurus fasad, mengikuti titik pasang dan arah pandang jalan.',
    ],
    suitable: [
      'Brand dengan logo khas yang ingin tampil apa adanya',
      'Franchise dan outlet yang menjaga keseragaman identitas visual',
      'Kafe dan toko tematik dengan ikon atau maskot brand',
      'Usaha yang ingin papan namanya berbeda dari tetangga sebelah',
    ],
    options: [
      { label: 'Custom mengikuti logo', detail: 'Siluet box mengikuti bentuk logo brand Anda.' },
      { label: 'Custom huruf atau ikon', detail: 'Bentuk mengikuti huruf khas, ikon produk, atau maskot brand.' },
      { label: 'Custom dua sisi', detail: 'Bentuk custom dipasang tegak lurus fasad, terbaca dari dua arah jalan.' },
      { label: 'Custom muka akrilik', detail: 'Muka akrilik untuk kontur presisi dan tampilan premium.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Logo saya rumit, bisa dibuat neon box custom?', a: 'Umumnya bisa. Kirim file logo Anda, tim kami nilai bagian mana yang bisa diikuti kontur box dan bagian mana yang perlu disederhanakan agar tetap terbaca dan awet. Rancangan bentuknya kami sampaikan untuk persetujuan sebelum produksi.' },
      { q: 'File apa yang perlu saya kirim?', a: 'File vektor logo bila ada. Bila hanya ada gambar biasa atau foto referensi, kami bantu gambar ulang mendekati aslinya untuk persetujuan Anda.' },
      { q: 'Apa beda custom dengan neon flex?', a: 'Neon box custom adalah box bercahaya dari dalam dengan muka solid mengikuti kontur logo. Neon flex adalah garis selang LED yang dibentuk mengikuti tulisan atau logo di atas papan akrilik. Keduanya bisa kami sarankan setelah melihat desain dan lokasi Anda.' },
    ],
    related: ['neon-box', 'neon-box-akrilik', 'neon-box-kotak', 'neon-box-bulat'],
  },
  {
    slug: 'neon-box-akrilik',
    name: 'Neon Box Akrilik',
    short: 'Muka akrilik rapi & premium untuk logo detail',
    title: 'Neon Box Akrilik Serang: Rapi, Premium, Tahan Lama | Talenta',
    description:
      'Pembuatan neon box akrilik di Serang dan Banten: muka akrilik cutting sticker atau print, lampu LED hemat, pemasangan rapi. Via WhatsApp owner.',
    h1: 'Neon Box Akrilik',
    intro:
      'Neon box akrilik adalah neon box bermuka akrilik yang tampil rapi dan premium, cocok untuk logo dengan detail huruf kecil dan usaha yang ingin kesan bersih. Talenta Neon Box membuatnya di workshop Serang dengan pilihan akrilik susu (putih menyala merata) atau akrilik warna, dipadukan cutting sticker atau print sesuai desain Anda.',
    answer:
      'Singkatnya: neon box akrilik adalah neon box bermuka akrilik yang cahayanya merata dan tulisannya tajam, pilihan utama untuk klinik, apotek, salon, dan outlet yang mengutamakan kerapian dari jarak dekat. Talenta membuatnya dengan akrilik susu atau warna dan LED di dalam. Penawaran tertulis disampaikan owner lewat WhatsApp setelah ukuran dan desain jelas.',
    what: [
      'Muka akrilik meneruskan cahaya LED secara merata sehingga tulisan terbaca tajam tanpa bintik lampu.',
      'Tulisan/logo dibuat dengan cutting sticker, print UV, atau kombinasi keduanya tergantung desain.',
      'Rangka aluminium atau besi dengan finishing rapi; tebal box menyesuaikan ukuran dan kebutuhan cahaya.',
    ],
    suitable: [
      'Klinik, apotek, salon, dan usaha jasa yang ingin kesan bersih',
      'Logo dengan huruf kecil atau detail garis tipis',
      'Signage indoor mal, ruko, dan kantor',
      'Ukuran kecil sampai menengah yang dilihat dari dekat',
    ],
    options: [
      { label: 'Akrilik susu + cutting sticker', detail: 'Paling umum: cahaya putih merata, tulisan warna solid dari sticker outdoor.' },
      { label: 'Akrilik + print full-color', detail: 'Untuk logo gradasi atau foto produk; warna dicetak langsung di akrilik.' },
      { label: 'Akrilik warna', detail: 'Muka berwarna sesuai brand, menyala dengan karakter warna tersebut.' },
      { label: 'Model 2 sisi / gantung', detail: 'Untuk fasad sempit atau koridor; terbaca dari dua arah.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Akrilik bisa menguning?', a: 'Akrilik berkualitas untuk outdoor tahan cuaca bertahun-tahun. Pemilihan ketebalan dan merek akrilik dibahas saat penawaran agar sesuai budget dan lokasi (indoor/outdoor).' },
      { q: 'Bisa ukuran custom mengikuti logo?', a: 'Bisa. Bentuk kotak, bulat, atau mengikuti kontur logo. Kirim file logo (vektor bila ada) atau foto referensi lewat WhatsApp.' },
      { q: 'Berapa lama pengerjaannya?', a: 'Durasi bergantung ukuran, kompleksitas desain, dan antrean produksi. Owner menyampaikan estimasi jadwal di penawaran setelah spesifikasi jelas.' },
    ],
    related: ['neon-box', 'neon-box-kotak', 'neon-box-custom', 'neon-box-flexi'],
  },
  {
    slug: 'neon-box-flexi',
    name: 'Neon Box Flexi / Backlit',
    short: 'Ekonomis untuk bidang besar & desain full-color',
    title: 'Neon Box Flexi Backlit Serang: Ukuran Besar, Full-Color | Talenta',
    description:
      'Neon box flexi/backlit untuk papan nama besar di Serang, Banten, dan Jakarta. Cetak full-color, cahaya merata. Oleh Talenta sejak 2008.',
    h1: 'Neon Box Flexi / Backlit',
    intro:
      'Neon box flexi adalah neon box bermuka bahan flexi backlit yang dicetak full-color, pilihan ekonomis untuk papan nama berukuran besar. Talenta Neon Box mencetak dan memasang neon box flexi untuk toko, restoran, dan outlet di Banten, Jakarta, dan Jawa Barat, dengan rangka dan lampu LED yang disesuaikan agar cahaya merata.',
    answer:
      'Singkatnya: neon box flexi adalah neon box bermuka bahan flexi backlit cetak full-color, paling ekonomis untuk papan nama bidang lebar dan desain bergambar. Talenta mencetak, merakit rangka, dan memasangnya dengan LED agar cahaya merata. Penawaran tertulis disampaikan owner lewat WhatsApp setelah ukuran dan lokasi jelas.',
    what: [
      'Muka flexi dibentangkan pada rangka sehingga permukaan besar tetap rata dan cahaya LED menyebar.',
      'Desain dicetak digital full-color: foto produk, gradasi, dan logo besar tampil utuh.',
      'Untuk bidang sangat besar, muka bisa dibuat per panel agar pemasangan dan perawatan lebih mudah.',
    ],
    suitable: [
      'Papan nama toko berukuran lebar di atas fasad ruko',
      'Restoran dan outlet dengan foto menu/produk di papan nama',
      'Signage promosi yang desainnya mungkin diganti berkala',
      'Budget yang perlu efisien untuk bidang besar',
    ],
    options: [
      { label: 'Flexi backlit standar', detail: 'Cetak digital di atas bahan backlit, cahaya LED dari dalam box.' },
      { label: 'Flexi + rangka besi/aluminium', detail: 'Rangka dipilih mengikuti bentang dan posisi pasang (dinding, tiang, atap).' },
      { label: 'Panel per segmen', detail: 'Bidang besar dibagi panel agar rapi dan mudah dirawat.' },
      { label: 'Ganti muka saja', detail: 'Box lama masih layak? Muka flexi bisa diganti desain baru tanpa ganti rangka.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Flexi awet untuk outdoor?', a: 'Bahan flexi backlit outdoor dirancang untuk cuaca luar. Umurnya dipengaruhi paparan matahari langsung dan kualitas cetak; detail pilihan bahan dibahas di penawaran.' },
      { q: 'Bisa cetak foto produk?', a: 'Bisa, flexi memang unggul untuk gambar full-color berukuran besar. Kirim file desain resolusi tinggi atau minta dibantu desain.' },
      { q: 'Box lama saya bisa dipakai lagi?', a: 'Sering bisa, bila rangka dan kelistrikan masih layak. Kirim foto box lama, tim kami nilai apakah cukup ganti muka dan lampu.' },
    ],
    related: ['neon-box', 'neon-box-kotak', 'neon-box-custom', 'neon-box-akrilik'],
  },
  {
    slug: 'huruf-timbul',
    name: 'Huruf Timbul',
    short: 'Stainless, akrilik, galvanis, kuningan & LED backlit/frontlit',
    title: 'Jasa Huruf Timbul Serang: Stainless, Akrilik, LED | Talenta',
    description:
      'Pembuatan huruf timbul (3D letters) di Serang dan Banten: stainless, kuningan, akrilik, dan LED untuk toko, kantor, dan gedung. Via WhatsApp.',
    h1: 'Jasa Huruf Timbul (3D Letters)',
    intro:
      'Huruf timbul adalah huruf tiga dimensi yang dipasang menonjol dari dinding atau fasad, memberi kesan premium dan permanen pada nama usaha. Talenta Neon Box membuat huruf timbul stainless, kuningan, akrilik, dan versi ber-LED (backlit/frontlit) di workshop Serang, lalu memasangnya untuk pelanggan di Banten, Jakarta, dan Jawa Barat.',
    answer:
      'Singkatnya: huruf timbul adalah huruf tiga dimensi yang dipasang menonjol dari dinding atau fasad, memberi kesan kokoh dan premium yang tidak didapat dari papan datar. Talenta membuatnya dari stainless, akrilik, galvanis, dan versi menyala LED. Penawaran tertulis disampaikan owner lewat WhatsApp setelah teks, ukuran, dan bahan jelas.',
    what: [
      'Setiap huruf dibentuk mengikuti font/logo, lalu dipasang dengan jarak dari dinding sehingga timbul bayangan dan dimensi.',
      'Versi LED menyala dari belakang huruf (backlit, efek halo) atau dari muka huruf (frontlit), terbaca malam hari.',
      'Bahan menentukan karakter: stainless modern, kuningan klasik, akrilik fleksibel warna.',
    ],
    suitable: [
      'Fasad kantor, hotel, klinik, dan showroom yang ingin kesan premium',
      'Nama gedung, sekolah, dan instansi',
      'Logo brand yang ingin tampil permanen dan berkelas',
      'Interior lobi dan dinding resepsionis',
    ],
    options: [
      { label: 'Stainless', detail: 'Tahan karat, tampilan modern; finishing hairline atau mirror.' },
      { label: 'Akrilik', detail: 'Ringan, banyak warna, bisa dipadukan LED.' },
      { label: 'Galvanis', detail: 'Plat galvanis dicat warna brand, kokoh untuk huruf besar.' },
      { label: 'Kuningan', detail: 'Warna emas klasik untuk kesan mewah dan heritage.' },
      { label: 'LED backlit / frontlit', detail: 'Huruf menyala malam hari; backlit memberi efek cahaya di belakang huruf.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Huruf timbul bisa memakai logo saya persis?', a: 'Bisa, selama ada file vektor logo. Bila hanya ada gambar biasa, tim kami bantu gambar ulang mendekati aslinya untuk persetujuan Anda sebelum produksi.' },
      { q: 'Stainless atau akrilik, mana yang lebih awet?', a: 'Stainless unggul untuk outdoor jangka panjang. Akrilik lebih ringan dan fleksibel warna, cocok indoor atau outdoor dengan spesifikasi yang tepat. Rekomendasi diberikan setelah tahu lokasi pasang.' },
      { q: 'Pemasangan di dinding tinggi bisa?', a: 'Bisa, pemasangan di fasad dan ketinggian adalah pekerjaan rutin kami. Kebutuhan akses (tangga, scaffolding, crane) dinilai saat survei dan masuk perhitungan penawaran.' },
      { q: 'Jasa huruf timbul di Serang dan Banten bisa pasang di kota saya?', a: 'Bisa. Workshop Talenta di Sumurpecung, Serang, dan pemasangan huruf timbul kami kerjakan sendiri di seluruh Banten (Serang, Cilegon, Tangerang, Pandeglang, Lebak), DKI Jakarta, dan Jawa Barat. Untuk lokasi jauh, penilaian awal dari foto/video lokasi, lalu survei tatap muka untuk pengukuran final bila diperlukan.' },
      { q: 'Huruf timbul stainless atau akrilik untuk fasad toko?', a: 'Stainless memberi kesan premium dan paling tahan korosi, cocok fasad kantor, klinik, dan kawasan pesisir seperti Cilegon. Akrilik lebih ringan, fleksibel warna, dan mudah dipadukan LED untuk toko dan kafe. Rekomendasi final diberikan setelah tahu titik pasang dan paparan cuaca.' },
    ],
    deep: [
      { heading: 'Memilih bahan huruf timbul: stainless, akrilik, galvanis, atau LED', body: [
        'Stainless memberi kesan paling premium dan paling tahan korosi. Finishing mirror mengkilap seperti cermin, sedangkan hairline dan doff lebih tenang. Untuk fasad kantor, hotel, dan gedung di kawasan pesisir Cilegon, stainless adalah pilihan yang kami sarankan karena udara asin mempercepat karat pada bahan lain.',
        'Akrilik unggul pada warna dan bentuk. Huruf bisa berwarna sesuai brand, dipotong mengikuti logo, dan dipadukan dengan LED di dalam huruf atau di belakangnya. Galvanis adalah pilihan kuat dan ekonomis untuk huruf besar: plat galvanis dibentuk lalu dicat, cocok untuk nama gedung, gerbang kawasan, dan huruf di ketinggian yang dibaca dari jauh.',
        'Versi LED bukan bahan tersendiri, melainkan cara menyalakan huruf: cahaya bisa keluar dari muka huruf (frontlit), dari belakang membentuk halo di dinding (backlit), atau keduanya. Halo backlit seperti pada Sagara Lugina Function Hall memberi kesan elegan untuk lobi dan venue, sedangkan frontlit lebih tegas untuk fasad toko malam hari.',
      ] },
      { heading: 'Ukuran huruf, jarak antar huruf, dan ketebalan', body: [
        'Huruf timbul yang bagus bukan hanya soal bahan, tetapi proporsi. Tinggi huruf menentukan jarak baca, ketebalan huruf (depth) menentukan seberapa kuat bayangan dan dimensi yang terbentuk, dan jarak antar huruf menentukan apakah nama brand terbaca sebagai satu kata atau tercerai. Huruf terlalu tipis di fasad besar akan terlihat hilang; huruf terlalu tebal di dinding sempit terasa sesak.',
        'Kami menyesuaikan ketebalan dengan ukuran dan titik pasang: huruf interior lobi umumnya lebih tipis dan rapi, huruf fasad gedung lebih tebal agar dimensinya terbaca dari jalan. Logo pendamping huruf juga dihitung proporsinya terhadap teks, seperti logo D pada PT Deep Digital Development yang lebarnya sekitar 0,42 kali lebar teksnya mengikuti foto aslinya.',
        'Untuk teks panjang seperti nama instansi, kami perhatikan pemenggalan baris dan ukuran huruf pendukung agar hierarki bacanya jelas: nama utama terbesar, keterangan di bawahnya lebih kecil, dan tidak ada teks yang keluar dari bidang papan atau dindingnya.',
      ] },
      { heading: 'Pemasangan huruf timbul dan hal yang memengaruhi hasil akhir', body: [
        'Huruf timbul dipasang dengan dudukan dan jarak dari dinding yang dihitung: menempel rata untuk kesan bersih, atau diberi jarak (standoff) agar bayangan dan halo cahaya terbentuk. Permukaan dinding menentukan cara pasang: dinding beton, panel ACP, kaca, dan dinding slat kayu masing-masing butuh pengikat yang berbeda.',
        'Untuk huruf menyala, jalur kabel dan posisi adaptor direncanakan agar tidak terlihat dan mudah diservis. Adaptor ditempatkan di titik yang terlindung air dan bisa dijangkau teknisi tanpa membongkar huruf. Hal-hal ini kami sebutkan di penawaran tertulis, termasuk bahan, ketebalan, jenis lampu, dan cara pasangnya.',
        'Perawatannya ringan: lap huruf stainless dan akrilik secara berkala, periksa LED saat ada huruf yang redup, dan cat ulang huruf galvanis bila cat mulai pudar. Karena huruf timbul tidak punya muka besar yang menampung air, risiko kerusakan umumnya lebih kecil dibanding box, asalkan pemasangannya benar sejak awal.',
      ] },
      { heading: 'Huruf timbul untuk instansi, sekolah, dan gedung publik', body: [
        'Instansi pemerintah, sekolah, dan fasilitas publik memakai huruf timbul untuk nama gedung dan penanda ruangan karena tampilannya resmi dan tahan lama. Talenta mengerjakan huruf timbul untuk kepolisian, PLN, BPJS Ketenagakerjaan, sekolah negeri, dan kantor pemerintahan, termasuk huruf menyala SPKT Polda Banten dan monumen PLN UPT Cilegon.',
        'Untuk instansi, ketepatan lambang dan ejaan nama lembaga adalah hal utama. Kami mengikuti identitas resmi lembaga: lambang pada posisi yang benar, nama lembaga sebagai teks utama, dan keterangan pendukung yang tidak mengalahkan nama utamanya. Huruf stainless dan galvanis dicat adalah pilihan umum karena kuat di luar ruangan dan minim perawatan.',
        'Pekerjaan instansi sering mengikuti jadwal dan ketentuan akses gedung. Kami menyesuaikan waktu pemasangan dengan jam operasional lokasi agar layanan publik tidak terganggu, dan ketentuan pekerjaannya disampaikan tertulis pada penawaran.',
      ] },
    ],
    examples: [
      { label: 'Sagara Lugina: huruf stainless halo backlit', href: '/proyek/#sagara-lugina-function-hall', note: 'Logo dan huruf stainless mirror dengan halo cahaya' },
      { label: 'PT Deep Digital Development: logo dan huruf lobi', href: '/proyek/#pt-deep-digital-development', note: 'Huruf silver di dinding slat kayu' },
      { label: 'Golden Break: huruf akrilik fasad', href: '/proyek/#golden-break-billiard-cafe', note: 'Huruf bulat gemuk dengan logo maskot' },
      { label: 'Senayan Garden: huruf stainless kawasan', href: '/galeri/#brand-senayan-garden', note: 'Huruf stainless di dinding kawasan' },
    ],
    related: ['huruf-timbul-stainless', 'huruf-timbul-akrilik', 'huruf-timbul-galvanis', 'huruf-timbul-led'],
  },
  {
    slug: 'huruf-timbul-led',
    name: 'Huruf Timbul LED',
    short: 'Backlit halo & frontlit menyala malam hari',
    title: 'Huruf Timbul LED Backlit/Frontlit Serang | Talenta Neon Box',
    description:
      'Huruf timbul LED backlit dan frontlit di Serang dan Banten: huruf menyala malam hari dengan efek halo premium. Penawaran via WhatsApp Talenta.',
    h1: 'Huruf Timbul LED (Backlit & Frontlit)',
    intro:
      'Huruf timbul LED adalah huruf 3D bercahaya yang terbaca jelas di malam hari, backlit menyala dari belakang huruf membentuk halo di dinding, frontlit menyala dari muka huruf. Talenta Neon Box membuat huruf timbul LED dari akrilik dan stainless untuk usaha di Banten, Jakarta, dan Jawa Barat yang ingin fasadnya hidup setelah gelap.',
    answer:
      'Singkatnya: huruf timbul LED adalah huruf tiga dimensi yang menyala, baik dari muka huruf maupun sebagai halo cahaya di belakang huruf. Cocok untuk usaha yang buka malam dan ingin nama brand-nya menjadi titik cahaya di fasad. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
    what: [
      'Modul LED dipasang di dalam/behind huruf dengan adaptor dan kabel yang dirapikan tersembunyi.',
      'Backlit: muka huruf solid (stainless/akrilik warna), cahaya keluar ke dinding, kesan premium dan tenang.',
      'Frontlit: muka akrilik menyala merata, huruf terbaca paling jelas dari jauh.',
    ],
    suitable: [
      'Kafe, restoran, dan usaha yang ramai malam hari',
      'Hotel, klinik 24 jam, dan apotek',
      'Fasad di jalan utama yang bersaing cahaya',
      'Brand yang ingin logo menyala persis warna aslinya',
    ],
    options: [
      { label: 'LED backlit (halo)', detail: 'Cahaya di belakang huruf; muka stainless/akrilik solid.' },
      { label: 'LED frontlit', detail: 'Muka akrilik menyala; keterbacaan maksimum.' },
      { label: 'Kombinasi back + front', detail: 'Muka dan halo menyala bersamaan untuk efek paling menonjol.' },
      { label: 'Warna LED custom', detail: 'Putih hangat, putih dingin, atau warna brand.' },
    ],
    process: processStd,
    faqs: [
      { q: 'LED huruf timbul boros listrik?', a: 'LED hemat dibanding lampu konvensional. Konsumsi total bergantung jumlah huruf dan ukuran; estimasinya bisa dibahas saat penawaran.' },
      { q: 'Kalau satu huruf mati, harus bongkar semua?', a: 'Tidak. Modul LED per huruf bisa diganti satuan. Kami juga melayani perbaikan/servis signage.' },
      { q: 'Backlit atau frontlit yang lebih bagus?', a: 'Frontlit paling terbaca dari jauh. Backlit lebih premium dan tidak menyilaukan. Banyak klien memilih backlit untuk kantor/klinik dan frontlit untuk retail.' },
    ],
    related: ['huruf-timbul', 'huruf-timbul-akrilik', 'huruf-timbul-stainless', 'neon-box'],
  },
  {
    slug: 'huruf-timbul-stainless',
    name: 'Huruf Timbul Stainless',
    short: 'Anti karat, modern, untuk fasad premium',
    title: 'Huruf Timbul Stainless Serang: Anti Karat & Premium | Talenta',
    description:
      'Huruf timbul stainless hairline dan mirror di Serang, Banten, dan Jakarta. Tahan karat untuk fasad kantor dan klinik. Oleh Talenta sejak 2008.',
    h1: 'Huruf Timbul Stainless',
    intro:
      'Huruf timbul stainless adalah huruf 3D dari plat stainless yang tahan karat dan tampil modern, pilihan utama untuk fasad kantor, klinik, dan gedung yang mengutamakan kesan profesional jangka panjang. Talenta Neon Box membentuk, memfinishing, dan memasang huruf stainless dengan pilihan permukaan hairline (dof) atau mirror (mengkilap).',
    answer:
      'Singkatnya: huruf timbul stainless adalah huruf timbul berbahan stainless steel dengan finishing mengkilap atau doff, kuat untuk outdoor dan berkesan mewah. Untuk kawasan pesisir dan industri, stainless lebih tahan korosi dibanding bahan lain. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
    what: [
      'Plat stainless dibentuk per huruf mengikuti font/logo, disambung dan difinishing agar tepi rapi.',
      'Finishing hairline memberi kesan elegan tidak silau; mirror memberi pantulan mewah.',
      'Bisa dipadukan LED backlit untuk efek halo cahaya di belakang huruf pada malam hari.',
    ],
    suitable: [
      'Kantor perusahaan, bank, dan showroom',
      'Klinik, rumah sakit, dan apotek',
      'Nama gedung, kampus, dan instansi pemerintahan',
      'Fasad outdoor yang terpapar hujan dan matahari',
    ],
    options: [
      { label: 'Stainless hairline', detail: 'Permukaan garis halus, elegan, tidak mudah silau.' },
      { label: 'Stainless mirror', detail: 'Mengkilap seperti cermin untuk kesan mewah.' },
      { label: 'Stainless + LED backlit', detail: 'Halo cahaya di belakang huruf, premium di malam hari.' },
      { label: 'Stainless cat warna', detail: 'Dicat warna brand di atas plat stainless.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Stainless benar-benar tidak berkarat?', a: 'Stainless berkualitas untuk signage dirancang tahan korosi outdoor. Grade dan ketebalan plat dibahas di penawaran sesuai lokasi (misalnya area dekat laut seperti Cilegon dan pesisir Banten).' },
      { q: 'Huruf stainless bisa menyala?', a: 'Bisa dengan LED backlit: cahaya keluar dari belakang huruf membentuk halo di dinding. Muka huruf tetap stainless.' },
      { q: 'Perawatannya bagaimana?', a: 'Cukup dilap berkala dari debu. Untuk versi LED, kami jelaskan cara cek adaptor dan jalur kabel saat serah terima.' },
    ],
    related: ['huruf-timbul', 'huruf-timbul-galvanis', 'huruf-timbul-led', 'reklame'],
  },
  {
    slug: 'huruf-timbul-akrilik',
    name: 'Huruf Timbul Akrilik',
    short: 'Ringan, warna fleksibel, bisa menyala LED',
    title: 'Huruf Timbul Akrilik Serang: Warna Brand dan LED | Talenta',
    description:
      'Pembuatan huruf timbul akrilik di Serang dan Banten: huruf 3D ringan warna brand, bisa LED backlit/frontlit. Dibuat dan dipasang Talenta sejak 2008.',
    h1: 'Huruf Timbul Akrilik',
    intro:
      'Huruf timbul akrilik adalah huruf tiga dimensi dari bahan akrilik yang ringan dan fleksibel warna, cocok untuk logo yang ingin tampil persis warna brandnya. Talenta Neon Box membuat huruf timbul akrilik untuk toko, klinik, kafe, dan kantor di Serang, Banten, Jakarta, dan Jawa Barat, termasuk versi menyala dengan LED.',
    answer:
      'Singkatnya: huruf timbul akrilik adalah huruf tiga dimensi dari akrilik berwarna, ringan, rapi, dan fleksibel untuk logo berwarna dan bentuk custom. Sering dipadukan dengan lampu LED agar menyala di malam hari. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
    what: [
      'Akrilik dipotong mengikuti bentuk huruf dan logo, lalu dibentuk menjadi huruf timbul dengan kedalaman yang disesuaikan.',
      'Warna mengikuti identitas brand: akrilik warna solid, akrilik susu yang menyala merata, atau permukaan dicetak sesuai desain.',
      'Dapat dipadukan modul LED di dalam huruf (frontlit) atau di belakang huruf (backlit) agar terbaca malam hari.',
      'Bobotnya ringan dibanding huruf plat logam, sehingga pemasangan di dinding interior dan fasad ringan lebih mudah.',
    ],
    suitable: [
      'Toko dan outlet yang ingin huruf persis warna logo brand',
      'Klinik, salon, dan kafe yang mengutamakan tampilan bersih dan modern',
      'Signage indoor: lobi, resepsionis, dinding etalase',
      'Huruf menyala LED dengan muka warna terang',
    ],
    options: [
      { label: 'Akrilik warna solid', detail: 'Warna mengikuti brand, tampilan bersih tanpa cahaya dari dalam.' },
      { label: 'Akrilik susu + LED frontlit', detail: 'Muka huruf menyala merata, terbaca jelas malam hari.' },
      { label: 'Akrilik + LED backlit', detail: 'Cahaya keluar di belakang huruf membentuk halo di dinding.' },
      { label: 'Akrilik mirror / metalik', detail: 'Permukaan mengkilap menyerupai logam untuk kesan premium dengan bobot ringan.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Huruf akrilik cocok untuk outdoor?', a: 'Bisa, dengan pilihan akrilik dan konstruksi yang sesuai untuk pemakaian luar. Untuk fasad yang terpapar cuaca penuh bertahun-tahun, kami sampaikan perbandingan akrilik dan bahan plat logam di penawaran.' },
      { q: 'Warna huruf bisa sama persis dengan logo saya?', a: 'Umumnya bisa mendekati warna brand dengan pilihan akrilik warna atau cetak permukaan. Kirim file logo agar pilihan warnanya bisa dicocokkan sebelum produksi.' },
      { q: 'Perawatannya bagaimana?', a: 'Cukup dilap berkala dengan kain lembut. Untuk versi LED, kami jelaskan cara memeriksa adaptor dan modul lampu saat serah terima.' },
    ],
    related: ['huruf-timbul', 'huruf-timbul-led', 'huruf-timbul-galvanis', 'neon-box-akrilik'],
  },
  {
    slug: 'huruf-timbul-galvanis',
    name: 'Huruf Timbul Galvanis',
    short: 'Plat galvanis dicat warna brand, kuat dan ekonomis',
    title: 'Huruf Timbul Galvanis Serang: Kuat, Dicat Warna Brand | Talenta',
    description:
      'Pembuatan huruf timbul galvanis di Serang dan Banten: plat galvanis dibentuk per huruf, dicat warna brand, kuat untuk fasad outdoor. Oleh Talenta.',
    h1: 'Huruf Timbul Galvanis',
    intro:
      'Huruf timbul galvanis adalah huruf tiga dimensi dari plat galvanis yang dibentuk mengikuti huruf dan logo, kemudian dicat sesuai warna brand. Talenta Neon Box membuat huruf timbul galvanis untuk fasad toko, ruko, dan gedung di Banten, Jakarta, dan Jawa Barat, termasuk huruf berukuran besar yang membutuhkan struktur plat yang kokoh.',
    answer:
      'Singkatnya: huruf timbul galvanis adalah huruf timbul dari plat galvanis yang dicat, kuat dan ekonomis untuk ukuran besar seperti nama gedung, gerbang, dan kawasan. Finishing catnya bisa mengikuti warna brand. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
    what: [
      'Plat galvanis dipotong dan dibentuk per huruf, disambung menjadi huruf timbul dengan kedalaman mengikuti ukuran dan kebutuhan tampilan.',
      'Permukaan dicat warna brand dengan finishing dof atau glossy, sehingga huruf besar tetap terbaca sebagai identitas usaha.',
      'Struktur plat memberi kekakuan yang baik untuk huruf berukuran besar di fasad dan atap bangunan.',
      'Dapat dipadukan LED backlit agar siluet huruf menyala di malam hari tanpa mengubah warna muka huruf.',
    ],
    suitable: [
      'Fasad ruko dan toko dengan huruf berukuran besar',
      'Nama usaha di atap atau dinding gedung',
      'Brand yang ingin huruf warna solid dalam ukuran besar',
      'Signage outdoor yang membutuhkan struktur huruf kokoh',
    ],
    options: [
      { label: 'Galvanis cat warna brand', detail: 'Warna dicat mengikuti identitas usaha, finishing dof atau glossy.' },
      { label: 'Galvanis + LED backlit', detail: 'Halo cahaya di belakang huruf untuk tampilan malam hari.' },
      { label: 'Huruf besar fasad/atap', detail: 'Struktur dan rangka disesuaikan dengan ukuran huruf dan titik pasang.' },
      { label: 'Galvanis kombinasi akrilik', detail: 'Badan huruf galvanis dengan muka akrilik menyala untuk efek frontlit.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Galvanis dan stainless, apa bedanya?', a: 'Galvanis adalah plat berlapis yang dicat warna brand, kuat dan lebih ekonomis untuk huruf besar berwarna. Stainless tampil sebagai logam asli tanpa cat dan unggul untuk kesan premium jangka panjang. Rekomendasi diberikan setelah tahu ukuran dan lokasi pasang.' },
      { q: 'Cat huruf galvanis awet di outdoor?', a: 'Dengan persiapan permukaan dan cat outdoor yang tepat, huruf galvanis dirancang untuk pemakaian luar. Pilihan sistem cat dibahas di penawaran mengikuti lokasi dan paparan cuaca.' },
      { q: 'Huruf galvanis bisa menyala?', a: 'Bisa dengan LED backlit di belakang huruf, atau kombinasi muka akrilik frontlit. Bentuk dan warna muka huruf tetap mengikuti desain brand Anda.' },
    ],
    related: ['huruf-timbul', 'huruf-timbul-stainless', 'huruf-timbul-akrilik', 'reklame'],
  },
  {
    slug: 'reklame',
    name: 'Reklame & Signage',
    short: 'Papan nama, billboard, baliho, plang & signage gedung',
    title: 'Jasa Reklame Serang: Papan Nama & Billboard | Talenta',
    description:
      'Jasa reklame dan signage di Serang, Banten, Jakarta: papan nama, billboard, plang toko, signage gedung, termasuk pajak reklame. Sejak 2008.',
    h1: 'Jasa Reklame & Signage',
    intro:
      'Reklame adalah media promosi luar ruang, papan nama, billboard, baliho, plang, dan signage gedung, yang membuat usaha Anda terlihat oleh lalu lintas jalan. CV. Talenta Daya Kreasi mengerjakan reklame dari desain, produksi, pemasangan, sampai pengurusan pajak reklame, melayani Banten, DKI Jakarta, dan Jawa Barat sejak 2008.',
    answer:
      'Singkatnya: reklame adalah media promosi luar ruang seperti billboard, baliho, dan papan promosi di tepi jalan atau di atas gedung. Talenta mengerjakan struktur, muka, dan pemasangannya, termasuk pengurusan pajak reklame bila termasuk lingkup pekerjaan. Penawaran tertulis disampaikan owner lewat WhatsApp setelah ukuran dan lokasi jelas.',
    what: [
      'Papan nama dan plang toko untuk identitas usaha di lokasi.',
      'Billboard dan baliho untuk promosi berskala besar di titik strategis.',
      'Signage gedung: nama gedung, penunjuk arah, dan identitas kawasan.',
      'Pengurusan pajak reklame dikerjakan sendiri oleh Talenta sebagai bagian dari layanan.',
    ],
    suitable: [
      'Usaha yang butuh papan nama resmi dan terbaca dari jalan',
      'Proyek properti, dealer, dan kampanye brand',
      'Gedung perkantoran, sekolah, dan kawasan industri',
      'Pemilik usaha yang tidak mau repot mengurus pajak reklame sendiri',
    ],
    options: [
      { label: 'Papan nama toko', detail: 'Identitas usaha di fasad, bisa bercahaya (neon box) atau tidak.' },
      { label: 'Billboard / baliho', detail: 'Media promosi besar; struktur dan titik dinilai per proyek.' },
      { label: 'Plang & penunjuk arah', detail: 'Plang toko, plang kawasan, signage arah di area usaha.' },
      { label: 'Signage gedung', detail: 'Nama gedung dan huruf besar di fasad/atas gedung.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Apakah Talenta mengurus pajak reklame?', a: 'Ya, pengurusan pajak reklame dikerjakan sendiri oleh Talenta. Ruang lingkupnya dibahas di penawaran mengikuti ketentuan daerah lokasi pemasangan.' },
      { q: 'Apakah reklame bisa dibuat bercahaya?', a: 'Bisa. Papan nama dan reklame dapat dibuat bercahaya dengan model neon box atau huruf timbul LED, tergantung ukuran, posisi pasang, dan kebutuhan keterbacaan malam hari.' },
      { q: 'Bisa pasang reklame di luar Banten?', a: 'Bisa, kami melayani DKI Jakarta dan Jawa Barat selain seluruh Banten. Biaya mobilisasi dan pemasangan dihitung transparan di penawaran.' },
      { q: 'Jasa reklame di Serang mengurus izin dan pajaknya bagaimana?', a: 'Pengurusan pajak reklame dikerjakan sendiri oleh Talenta sebagai bagian dari layanan, mengikuti ketentuan daerah lokasi pemasangan. Ruang lingkupnya (pengajuan, pembayaran pajak, masa berlaku) dijelaskan di penawaran tertulis sebelum pekerjaan dimulai.' },
    ],
    related: ['papan-nama', 'totem', 'neon-box', 'huruf-timbul'],
  },
  {
    slug: 'papan-nama',
    name: 'Papan Nama',
    short: 'Papan nama toko, kantor & instansi, bercahaya/tidak',
    title: 'Papan Nama Toko Serang: Pembuatan & Pemasangan | Talenta',
    description:
      'Pembuatan papan nama toko, kantor, dan instansi di Serang dan Banten: neon box bercahaya, huruf timbul, atau papan datar. Pajak reklame dibantu.',
    h1: 'Papan Nama Toko & Kantor',
    intro:
      'Papan nama adalah identitas utama usaha Anda di mata pelanggan yang lewat, dan sering jadi kesan pertama yang menentukan mereka berhenti atau jalan terus. Talenta Neon Box membuat papan nama toko, kantor, klinik, dan instansi dalam model neon box bercahaya, huruf timbul, maupun papan datar, lengkap dengan pemasangan dan bantuan pengurusan pajak reklame.',
    answer:
      'Singkatnya: papan nama adalah penanda identitas usaha atau instansi, dari papan fasad toko sampai papan nama praktik dan papan instansi. Talenta membuatnya dengan bahan dan struktur mengikuti titik pasang, dengan atau tanpa lampu sorot. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
    what: [
      'Model bercahaya (neon box) untuk usaha yang buka sampai malam.',
      'Model huruf timbul untuk kesan premium dan permanen.',
      'Papan datar (akrilik, aluminium composite, plat) untuk kebutuhan sederhana dan indoor.',
      'Ukuran, posisi, dan ketinggian disesuaikan agar terbaca dari jarak pandang jalan.',
      'Papan nama praktik adalah papan tiang dua sisi yang dipasang di trotoar depan klinik atau praktik dokter. Panelnya terbagi berisi nama klinik dan nama dokter yang praktik, dengan lampu di atas tiang agar tetap terbaca pada malam hari.',
    ],
    suitable: [
      'Toko baru yang sedang menyiapkan pembukaan',
      'Usaha lama yang papan namanya pudar atau rusak',
      'Kantor cabang, klinik, dan lembaga pendidikan',
      'Outlet franchise yang butuh standar tampilan seragam',
      'Klinik, praktik dokter, dan apotek yang membutuhkan papan nama praktik terbaca dari trotoar dan jalan',
    ],
    options: [
      { label: 'Papan nama neon box', detail: 'Bercahaya, terbaca malam; akrilik atau flexi.' },
      { label: 'Papan nama huruf timbul', detail: 'Huruf 3D di dinding/fasad, kesan premium.' },
      { label: 'Papan datar', detail: 'Akrilik/ACP/plat dengan cutting sticker atau print.' },
      { label: 'Papan nama tiang', detail: 'Berdiri di tepi jalan agar terlihat dari dua arah.' },
      { label: 'Papan nama praktik', detail: 'Papan tiang dua sisi di trotoar untuk klinik dan praktik dokter, panel terbagi nama klinik dan nama dokter, dengan lampu di atas tiang.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Papan nama praktik untuk klinik dan dokter bisa dibuat?', a: 'Bisa. Papan nama praktik dibuat sebagai papan tiang dua sisi di trotoar depan tempat praktik, panelnya terbagi berisi nama klinik dan nama dokter, dilengkapi lampu di atas tiang. Kirim nama klinik, nama dokter, dan foto lokasi lewat WhatsApp, kami susunkan rancangan panelnya untuk persetujuan Anda.' },
      { q: 'Papan nama lama saya masih bisa dipakai?', a: 'Bila rangka masih layak, sering cukup ganti muka, tulisan, atau lampu. Kirim foto papan lama untuk dinilai.' },
      { q: 'Ukuran papan nama yang ideal berapa?', a: 'Bergantung lebar fasad, jarak pandang jalan, dan aturan setempat. Saat survei kami bantu tentukan ukuran yang terbaca tanpa berlebihan.' },
      { q: 'Apakah termasuk izin/pajak reklame?', a: 'Pengurusan pajak reklame bisa termasuk dalam lingkup pekerjaan kami. Sampaikan lokasi pasangnya, kami jelaskan ketentuannya di penawaran.' },
    ],
    deep: [
      { heading: 'Jenis papan nama dan kapan memakainya', body: [
        'Papan nama fasad adalah penanda utama toko dan kantor: bidang datar atau box tipis di atas pintu masuk yang memuat nama usaha. Untuk toko jaringan seperti DAP dan LUXCO, papan fasad dipadukan dengan neon box tiang atau neon box menjorok agar toko terbaca dari dua arah jalan sekaligus.',
        'Papan nama praktik adalah papan tiang untuk dokter, bidan, dan klinik, memuat nama praktik, jadwal, dan penanda dari tepi jalan. Ukurannya lebih ringkas, tetapi keterbacaan nama dan jadwalnya harus jelas dari kendaraan yang melintas pelan.',
        'Papan instansi dan sekolah memuat nama lembaga, lambang, alamat, dan keterangan resmi. Talenta mengerjakan papan seperti ini untuk sekolah negeri, kantor pemerintahan, dan instansi, dengan tata letak mengikuti ketentuan identitas lembaga: lambang di kiri, nama lembaga sebagai teks utama, dan alamat pendukung yang terbaca rapi.',
      ] },
      { heading: 'Bahan dan struktur papan nama yang awet', body: [
        'Bahan muka papan nama dipilih mengikuti lokasi dan umur pakai yang diharapkan: ACP dan plat dengan finishing cat atau sticker untuk papan fasad, akrilik untuk papan interior dan praktik, serta bahan cetak outdoor untuk bidang promosi besar. Rangka memakai besi hollow atau aluminium mengikuti bentang dan titik pasang.',
        'Untuk papan tiang, struktur bawah tanah dan ketinggian tiang dihitung mengikuti beban angin dan kondisi tanah. Papan yang dipasang asal-asalan akan miring atau roboh; karena itu survei titik pasang, termasuk melihat kabel dan utilitas di sekitar lokasi, adalah bagian dari proses kami sebelum produksi.',
        'Pencahayaan papan nama bisa berupa lampu sorot dari atas atau bawah, atau tanpa lampu untuk papan yang dibaca siang hari. Papan fasad DAP yang kami kerjakan memakai lampu sorot agar terbaca malam tanpa membuat seluruh papan menyala dari dalam.',
      ] },
      { heading: 'Standing sign: penanda skala kecil yang bisa dipindah', body: [
        'Tidak semua kebutuhan penanda harus permanen. Standing sign adalah papan berdiri berkaki yang bisa dipindah mengikuti kebutuhan: papan petunjuk hotel, papan menu kafe, papan promo UMKM, sampai papan larangan di area publik. Contohnya standing sign Le Semar Hotel Karawaci yang kami buat untuk area kolam dan pendopo.',
        'Karena tidak dipasang permanen, standing sign cocok untuk usaha yang menyewa tempat, butuh penanda musiman, atau ingin menguji titik penanda sebelum memasang yang permanen. Bahannya ringan tetapi tetap kokoh, dan mukanya bisa diganti bila pesan promosi berubah.',
      ] },
      { heading: 'Perawatan papan nama dan kapan mukanya diganti', body: [
        'Papan nama yang terawat menjaga kesan profesional usaha Anda. Bersihkan muka papan dari debu dan lumut secara berkala, terutama papan fasad yang menghadap jalan raya. Periksa rangka dan tiang dari karat, dan pastikan lampu sorot masih menyala merata.',
        'Muka papan sebaiknya diganti bila warna sudah pudar jauh, huruf mulai mengelupas, atau identitas usaha berubah. Penggantian muka umumnya tidak memerlukan penggantian rangka selama strukturnya masih kuat, sehingga biayanya jauh lebih ringan daripada membuat baru. Talenta melayani penggantian muka dan servis papan nama, termasuk papan yang dibuat vendor lain, setelah kondisi rangkanya kami nilai dari foto atau survei.',
        'Untuk jaringan toko, konsistensi tampilan antar gerai adalah bagian dari perawatan brand. Papan nama DAP, LUXCO, dan jaringan lain yang kami kerjakan mengikuti standar tampilan yang sama di setiap gerai, sehingga pelanggan mengenali brand Anda dari kejauhan di kota mana pun.',
      ] },
    ],
    examples: [
      { label: 'DAP Alunk Cell: papan nama fasad + neon box', href: '/galeri/#brand-dap', note: 'Dua pengerjaan dalam satu lokasi' },
      { label: 'Artha Jaya: billboard dan papan tiang', href: '/galeri/#brand-artha-jaya', note: 'Papan promosi jaringan supermarket bahan bangunan' },
      { label: 'SDN Kampung Baru: papan nama gerbang sekolah', href: '/proyek/#sdn-kampung-baru', note: 'Papan instansi dengan lambang daerah' },
      { label: 'Le Semar Hotel: standing sign', href: '/proyek/#le-semar-hotel', note: 'Penanda skala kecil yang bisa dipindah' },
    ],
    related: ['neon-box', 'reklame', 'totem', 'huruf-timbul'],
    subtopics: [
      {
        id: 'standing-sign',
        title: 'Standing sign / papan petunjuk',
        body: [
          'Standing sign adalah papan petunjuk kecil berkaki yang berdiri sendiri di lantai atau halaman, tanpa tiang permanen. Bentuk ini cocok untuk tanda skala kecil: aturan area, penunjuk arah, informasi layanan, dan pengumuman di UMKM, hotel, restoran, dan area publik.',
          'Panelnya dapat dibuat satu atau dua sisi dengan rangka hitam atau warna brand, kaki ramping yang stabil, dan isi panel berupa print atau cutting sticker yang bisa diganti saat informasi berubah. Karena tidak ditanam permanen, standing sign mudah dipindah mengikuti kebutuhan area.',
          'Contoh pengerjaan kami: standing sign Le Semar Hotel Karawaci bertuliskan larangan membawa makanan dan minuman dari luar, dipasang di area pendopo hotel. Kirim isi tulisan, ukuran perkiraan, dan foto area penempatan lewat WhatsApp untuk penawaran.',
        ],
      },
    ],
  },
  {
    slug: 'branding-toko',
    name: 'Branding Toko',
    short: 'Branding fasad toko menyeluruh: papan atas, rolling door, dinding, dan kaca etalase dalam satu konsep',
    title: 'Branding Toko Serang: Fasad Toko Menyeluruh Satu Konsep | Talenta',
    description:
      'Jasa branding toko di Serang dan Banten: papan atas menyala, rolling door, dinding, dan kaca etalase dalam satu konsep fasad. Penawaran via WhatsApp.',
    h1: 'Branding Toko',
    intro:
      'Branding toko adalah penataan identitas visual seluruh fasad toko sebagai satu konsep desain: papan nama atas, rolling door, dinding samping, dan kaca etalase dikerjakan bersama agar toko terbaca sebagai satu brand dari jalan, bukan potongan signage yang berdiri sendiri. Talenta Neon Box mengerjakan branding toko untuk toko dan outlet di Serang, Banten, Jakarta, dan Jawa Barat, dari desain, produksi, sampai pemasangan, termasuk versi papan atas bercahaya untuk toko yang buka sampai malam.',
    answer:
      'Singkatnya: branding toko adalah penataan tampilan fasad toko secara menyeluruh, papan nama, neon box, stiker kaca, dan rolling door, agar toko terlihat satu kesatuan brand. Talenta mengerjakannya untuk toko tunggal sampai jaringan gerai. Penawaran tertulis disampaikan owner lewat WhatsApp setelah foto fasad dan kebutuhan jelas.',
    what: [
      'Papan atas menjadi penanda utama toko, umumnya bercahaya seperti neon box agar nama dan slogan brand terbaca siang dan malam.',
      'Rolling door diberi branding besar berisi nama brand, slogan, atau gambar produk, sehingga toko tetap berpromosi bahkan saat tutup.',
      'Dinding samping dan kaca etalase menyambung konsep yang sama: warna, huruf, dan elemen grafis diseragamkan dengan papan atas dan door.',
      'Seluruh elemen dirancang dalam satu rancangan fasad untuk persetujuan Anda sebelum produksi, sehingga hasil akhirnya utuh dan tidak saling bertabrakan.',
    ],
    suitable: [
      'Toko dan outlet yang ingin fasadnya terbaca sebagai satu brand dari jalan',
      'Toko dengan rolling door lebar yang ingin tetap berpromosi saat tutup',
      'Franchise dan jaringan toko yang menjaga keseragaman tampilan antar cabang',
      'Toko lama yang merenovasi tampilan fasadnya secara menyeluruh',
    ],
    options: [
      { label: 'Papan atas menyala', detail: 'Papan nama atas bercahaya dengan nama dan slogan brand, terbaca malam hari.' },
      { label: 'Branding rolling door', detail: 'Nama brand dan slogan besar pada bidang rolling door, tetap terlihat saat toko tutup.' },
      { label: 'Branding dinding dan kaca etalase', detail: 'Warna dan grafis brand diteruskan ke dinding samping dan kaca etalase.' },
      { label: 'Paket fasad menyeluruh', detail: 'Papan atas, rolling door, dinding, dan etalase dirancang dan dipasang sebagai satu konsep.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Apa beda branding toko dengan papan nama biasa?', a: 'Papan nama berfokus pada satu penanda nama usaha. Branding toko menata seluruh fasad, papan atas, rolling door, dinding, dan kaca etalase, dalam satu konsep desain sehingga toko terbaca sebagai satu brand dari jalan.' },
      { q: 'Rolling door toko saya bisa diberi branding?', a: 'Bisa. Bidang rolling door diberi nama brand dan slogan berukuran besar mengikuti permukaan door, sehingga toko tetap berpromosi saat tutup. Kondisi door dinilai dari foto lokasi sebelum rancangannya dibuat.' },
      { q: 'Apakah bisa hanya sebagian fasad dulu?', a: 'Bisa. Branding dapat dikerjakan bertahap, misalnya papan atas dan rolling door lebih dulu, lalu dinding dan etalase menyusul dengan konsep desain yang sama. Sampaikan prioritas Anda, kami susunkan tahapannya di penawaran.' },
    ],
    related: ['papan-nama', 'neon-box', 'reklame', 'huruf-timbul'],
  },
  {
    slug: 'neon-flex',
    name: 'Neon Flex',
    short: 'Tulisan & logo menyala gaya neon, fleksibel bentuk',
    title: 'Neon Flex Serang: Tulisan Menyala Custom untuk Usaha | Talenta',
    description:
      'Pembuatan neon flex custom di Serang dan Banten: tulisan, logo, dan dekorasi menyala gaya neon untuk kafe, toko, dan acara. Oleh Talenta.',
    h1: 'Neon Flex Custom',
    intro:
      'Neon flex adalah tulisan dan logo menyala dari selang LED fleksibel yang dibentuk mengikuti desain, tampilan neon klasik dengan teknologi LED yang hemat dan aman. Talenta Neon Box membuat neon flex custom untuk kafe, toko, studio, dan dekorasi usaha di Banten, Jakarta, dan Jawa Barat.',
    answer:
      'Singkatnya: neon flex adalah selang LED fleksibel yang dibentuk menjadi tulisan atau garis cahaya, memberi kesan neon modern untuk kafe, studio, dan interior. Bentuknya mengikuti desain tulisan yang Anda inginkan. Penawaran tertulis disampaikan owner lewat WhatsApp setelah desain dan ukuran jelas.',
    what: [
      'Selang LED fleksibel dibentuk mengikuti huruf, logo, atau gambar di atas papan akrilik bening/berwarna.',
      'Warna cahaya bisa satu warna atau kombinasi sesuai identitas brand.',
      'Ringan dan mudah dipasang di dinding indoor maupun area semi-outdoor.',
    ],
    suitable: [
      'Kafe, barbershop, dan studio yang mengandalkan suasana visual',
      'Dinding foto (photo spot) untuk pelanggan',
      'Logo menyala di resepsionis dan etalase',
      'Dekorasi acara dan booth pameran',
    ],
    options: [
      { label: 'Tulisan custom', detail: 'Nama usaha, slogan, atau kata sambutan menyala.' },
      { label: 'Logo custom', detail: 'Logo dibentuk ulang menjadi garis neon.' },
      { label: 'Backing akrilik', detail: 'Papan akrilik bening/bentuk mengikuti desain.' },
      { label: 'Dimmer & remote', detail: 'Kecerahan bisa diatur mengikuti suasana ruangan.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Neon flex aman untuk indoor?', a: 'Ya, neon flex memakai LED tegangan rendah, tidak sepanas neon kaca lama dan tidak rapuh.' },
      { q: 'Bisa untuk outdoor?', a: 'Bisa untuk area semi-outdoor terlindung. Untuk fasad outdoor penuh, neon box atau huruf timbul LED biasanya lebih tepat, kami sarankan setelah melihat lokasi.' },
      { q: 'Desainnya saya belum punya?', a: 'Kirim nama/logo dan referensi gaya yang disukai. Kami bantu buat rancangan bentuknya untuk persetujuan sebelum produksi.' },
    ],
    related: ['neon-box-custom', 'neon-box', 'huruf-timbul-led', 'papan-nama'],
  },
  {
    slug: 'totem',
    name: 'Totem Sign',
    short: 'Panel vertikal berdiri sendiri untuk penanda kawasan, SPBU, mal, dan area parkir',
    title: 'Totem Sign Serang: Penanda Kawasan & Kantor | Talenta',
    description:
      'Pembuatan totem sign di Serang dan Banten: panel vertikal berdiri sendiri untuk penanda kawasan, SPBU, mal, dan kantor, bisa bercahaya.',
    h1: 'Totem Sign',
    intro:
      'Totem sign adalah panel vertikal yang berdiri sendiri di atas tanah, menjadi penanda kawasan yang terbaca dari jalan sebelum pengunjung tiba di gerbang atau area parkir. Talenta Neon Box membuat totem sign satu atau dua sisi untuk kawasan industri dan perumahan, SPBU, mal, kantor, dan area parkir di Banten, Jakarta, dan Jawa Barat, dengan struktur tiang dan panel yang disesuaikan dengan titik pasangnya, termasuk versi bercahaya.',
    answer:
      'Singkatnya: totem sign adalah papan nama tegak berdiri sendiri di area masuk gedung, kawasan, atau tepi jalan, berfungsi sebagai penanda dari kejauhan sekaligus penunjuk arah. Talenta membangun struktur dan mukanya mengikuti identitas lokasi Anda. Penawaran tertulis disampaikan owner lewat WhatsApp setelah lokasi dan ukuran jelas.',
    what: [
      'Panel vertikal berdiri sendiri dengan struktur tiang dan panel, dipasang di tepi jalan, gerbang masuk, atau area parkir.',
      'Bisa satu sisi menghadap arah datang utama, atau dua sisi agar terbaca dari dua arah jalan.',
      'Panel bisa bercahaya dari dalam seperti neon box, memakai huruf timbul, atau kombinasi keduanya mengikuti identitas kawasan.',
      'Isi panel dapat memuat nama kawasan, logo, daftar tenant, dan penunjuk arah, disusun agar terbaca dari kendaraan yang lewat.',
    ],
    suitable: [
      'Kawasan industri, perumahan, dan pergudangan yang butuh penanda gerbang',
      'SPBU dan rest area yang mengandalkan keterbacaan dari jalan',
      'Mal, plaza, dan area parkir dengan banyak tenant',
      'Kantor, kampus, dan gedung yang halamannya jauh dari tepi jalan',
    ],
    options: [
      { label: 'Totem satu sisi', detail: 'Panel menghadap arah datang utama, cocok di gerbang dan tikungan jalan.' },
      { label: 'Totem dua sisi', detail: 'Terbaca dari dua arah jalan, cocok di median dan tepi jalan dua arah.' },
      { label: 'Totem bercahaya', detail: 'Panel menyala dari dalam seperti neon box, terbaca jelas malam hari.' },
      { label: 'Totem huruf timbul', detail: 'Panel dengan huruf timbul stainless atau akrilik untuk kesan premium kawasan.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Apa beda totem sign dengan papan nama tiang?', a: 'Papan nama tiang umumnya papan yang diangkat tiang di depan satu usaha. Totem adalah panel vertikal berdiri sendiri yang menjadi penanda kawasan, bisa memuat nama kawasan, logo, daftar tenant, dan penunjuk arah dalam satu panel.' },
      { q: 'Totem sign bisa bercahaya?', a: 'Bisa. Panel totem dapat dibuat bercahaya dari dalam seperti neon box, atau memakai huruf timbul LED, agar penanda kawasan tetap terbaca malam hari.' },
      { q: 'Apakah pengurusan pajak reklame dibantu?', a: 'Ya, pengurusan pajak reklame dikerjakan sendiri oleh Talenta dan bisa termasuk dalam lingkup pekerjaan sesuai kesepakatan penawaran dan ketentuan daerah lokasi pemasangan.' },
    ],
    related: ['papan-nama', 'reklame', 'neon-box', 'huruf-timbul'],
  },
];

export const SERVICE_GROUPS: { label: string; slugs: string[] }[] = [
  { label: 'Neon Box', slugs: ['neon-box', 'neon-box-kotak', 'neon-box-bulat', 'neon-box-custom', 'neon-box-akrilik', 'neon-box-flexi'] },
  { label: 'Huruf Timbul', slugs: ['huruf-timbul', 'huruf-timbul-led', 'huruf-timbul-stainless', 'huruf-timbul-akrilik', 'huruf-timbul-galvanis'] },
  { label: 'Reklame dan Penanda', slugs: ['reklame', 'papan-nama', 'branding-toko', 'neon-flex', 'totem'] },
];

export const SERVICE_MAP = new Map(SERVICES.map((s) => [s.slug, s]));
