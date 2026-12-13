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
    short: 'Neon box akrilik & flexi, 1–2 sisi, kotak/bulat/gantung',
    title: 'Jasa Neon Box Serang: Pembuatan & Pemasangan | Talenta Neon Box',
    description:
      'Jasa pembuatan dan pemasangan neon box di Serang, Banten, Jakarta, dan Jawa Barat sejak 2008. Neon box akrilik, flexi/backlit, 2 sisi, kotak, bulat, dan gantung. Minta penawaran via WhatsApp.',
    h1: 'Jasa Neon Box di Serang & Banten',
    intro:
      'Neon box adalah papan nama bercahaya dari dalam yang membuat toko, restoran, klinik, dan kantor mudah terlihat siang dan malam. CV. Talenta Daya Kreasi (Talenta Neon Box) membuat dan memasang neon box dari workshop di Serang sejak 2008 untuk pelanggan di Banten, DKI Jakarta, dan Jawa Barat. Harga penawaran disampaikan langsung oleh owner melalui WhatsApp setelah ukuran, bahan, dan lokasi jelas.',
    what: [
      'Neon box terdiri dari rangka, muka (akrilik atau flexi/backlit), lampu LED di dalam, dan tulisan atau logo usaha Anda.',
      'Bentuknya bisa kotak, bulat, mengikuti logo, satu sisi menempel dinding, dua sisi tegak lurus fasad, atau gantung di bawah kanopi/platfon.',
      'Karena bercahaya dari dalam, neon box terbaca jelas di malam hari dan saat hujan. Inilah alasan utama signage ini dipilih usaha yang buka sampai malam.',
    ],
    suitable: [
      'Toko, minimarket, dan outlet franchise yang butuh papan nama menyala',
      'Restoran, kafe, dan klinik yang mengandalkan pelanggan lewat',
      'Kantor, sekolah, dan gedung yang butuh penanda dari kejauhan',
      'Usaha di jalan utama yang bersaing visual dengan tetangga sebelah',
    ],
    options: [
      { label: 'Neon box akrilik', detail: 'Muka akrilik, tampilan rapi dan premium, cocok ukuran kecil–menengah dan logo detail.' },
      { label: 'Neon box flexi/backlit', detail: 'Muka bahan flexi yang dicetak, ekonomis untuk ukuran besar dan desain full-color.' },
      { label: 'Neon box 2 sisi', detail: 'Terbaca dari dua arah jalan, dipasang tegak lurus fasad atau di tiang.' },
      { label: 'Neon box bulat / custom', detail: 'Bentuk mengikuti logo atau karakter brand, termasuk model gantung.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Berapa harga neon box?', a: 'Harga ditentukan ukuran, bahan muka (akrilik/flexi), jumlah sisi, jenis lampu, rangka, dan lokasi pemasangan. Kirim ukuran perkiraan dan foto lokasi lewat WhatsApp, owner akan menyampaikan penawarannya langsung. Rincian faktor harga ada di halaman Harga kami.' },
      { q: 'Neon box akrilik atau flexi, mana yang cocok?', a: 'Akrilik unggul di kerapian dan ketahanan warna untuk ukuran kecil–menengah. Flexi lebih ekonomis untuk bidang besar dan gambar full-color. Perbandingan lengkapnya ada di panduan kami.' },
      { q: 'Apakah bisa pasang di luar Serang?', a: 'Bisa. Kami melayani seluruh Banten, DKI Jakarta, dan Jawa Barat. Penilaian awal untuk lokasi jauh bisa dari foto/video lokasi.' },
      { q: 'Apakah pengurusan pajak reklame dibantu?', a: 'Ya, pengurusan pajak reklame dikerjakan sendiri oleh Talenta dan bisa termasuk dalam lingkup pekerjaan sesuai kesepakatan penawaran.' },
    ],
    related: ['neon-box-akrilik', 'neon-box-flexi', 'huruf-timbul', 'papan-nama'],
  },
  {
    slug: 'neon-box-akrilik',
    name: 'Neon Box Akrilik',
    short: 'Muka akrilik rapi & premium untuk logo detail',
    title: 'Neon Box Akrilik Serang: Rapi, Premium, Tahan Lama | Talenta',
    description:
      'Pembuatan neon box akrilik di Serang dan Banten: muka akrilik dengan cutting sticker atau print, lampu LED hemat, pemasangan rapi. Konsultasi dan penawaran via WhatsApp owner.',
    h1: 'Neon Box Akrilik',
    intro:
      'Neon box akrilik adalah neon box bermuka akrilik yang tampil rapi dan premium, cocok untuk logo dengan detail huruf kecil dan usaha yang ingin kesan bersih. Talenta Neon Box membuatnya di workshop Serang dengan pilihan akrilik susu (putih menyala merata) atau akrilik warna, dipadukan cutting sticker atau print sesuai desain Anda.',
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
    related: ['neon-box', 'neon-box-flexi', 'huruf-timbul', 'neon-flex'],
  },
  {
    slug: 'neon-box-flexi',
    name: 'Neon Box Flexi / Backlit',
    short: 'Ekonomis untuk bidang besar & desain full-color',
    title: 'Neon Box Flexi Backlit Serang: Ukuran Besar, Full-Color | Talenta',
    description:
      'Neon box flexi/backlit untuk papan nama besar di Serang, Banten, dan Jakarta. Cetak full-color, cahaya merata, pemasangan oleh tim Talenta sejak 2008. Minta penawaran via WhatsApp.',
    h1: 'Neon Box Flexi / Backlit',
    intro:
      'Neon box flexi adalah neon box bermuka bahan flexi backlit yang dicetak full-color, pilihan ekonomis untuk papan nama berukuran besar. Talenta Neon Box mencetak dan memasang neon box flexi untuk toko, restoran, dan outlet di Banten, Jakarta, dan Jawa Barat, dengan rangka dan lampu LED yang disesuaikan agar cahaya merata.',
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
    related: ['neon-box', 'neon-box-akrilik', 'reklame', 'papan-nama'],
  },
  {
    slug: 'huruf-timbul',
    name: 'Huruf Timbul',
    short: 'Stainless, akrilik, galvanis, kuningan & LED backlit/frontlit',
    title: 'Jasa Huruf Timbul Serang: Stainless, Kuningan, Akrilik, LED | Talenta',
    description:
      'Pembuatan huruf timbul (3D letters) di Serang dan Banten: stainless, kuningan, akrilik, dan LED backlit/frontlit untuk toko, kantor, dan gedung. Penawaran via WhatsApp owner Talenta.',
    h1: 'Jasa Huruf Timbul (3D Letters)',
    intro:
      'Huruf timbul adalah huruf tiga dimensi yang dipasang menonjol dari dinding atau fasad, memberi kesan premium dan permanen pada nama usaha. Talenta Neon Box membuat huruf timbul stainless, kuningan, akrilik, dan versi ber-LED (backlit/frontlit) di workshop Serang, lalu memasangnya untuk pelanggan di Banten, Jakarta, dan Jawa Barat.',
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
    ],
    related: ['huruf-timbul-stainless', 'huruf-timbul-akrilik', 'huruf-timbul-galvanis', 'huruf-timbul-led'],
  },
  {
    slug: 'huruf-timbul-stainless',
    name: 'Huruf Timbul Stainless',
    short: 'Anti karat, modern, untuk fasad premium',
    title: 'Huruf Timbul Stainless Serang: Anti Karat & Premium | Talenta',
    description:
      'Huruf timbul stainless hairline dan mirror di Serang, Banten, dan Jakarta. Tahan karat untuk fasad kantor, klinik, dan gedung. Dibuat dan dipasang Talenta Neon Box sejak 2008.',
    h1: 'Huruf Timbul Stainless',
    intro:
      'Huruf timbul stainless adalah huruf 3D dari plat stainless yang tahan karat dan tampil modern, pilihan utama untuk fasad kantor, klinik, dan gedung yang mengutamakan kesan profesional jangka panjang. Talenta Neon Box membentuk, memfinishing, dan memasang huruf stainless dengan pilihan permukaan hairline (dof) atau mirror (mengkilap).',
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
    slug: 'huruf-timbul-led',
    name: 'Huruf Timbul LED',
    short: 'Backlit halo & frontlit menyala malam hari',
    title: 'Huruf Timbul LED Backlit/Frontlit Serang | Talenta Neon Box',
    description:
      'Huruf timbul LED backlit dan frontlit di Serang dan Banten: huruf menyala malam hari dengan efek halo premium. Pembuatan dan pemasangan oleh Talenta Neon Box. Minta penawaran via WhatsApp.',
    h1: 'Huruf Timbul LED (Backlit & Frontlit)',
    intro:
      'Huruf timbul LED adalah huruf 3D bercahaya yang terbaca jelas di malam hari, backlit menyala dari belakang huruf membentuk halo di dinding, frontlit menyala dari muka huruf. Talenta Neon Box membuat huruf timbul LED dari akrilik dan stainless untuk usaha di Banten, Jakarta, dan Jawa Barat yang ingin fasadnya hidup setelah gelap.',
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
    slug: 'huruf-timbul-akrilik',
    name: 'Huruf Timbul Akrilik',
    short: 'Ringan, warna fleksibel, bisa menyala LED',
    title: 'Huruf Timbul Akrilik Serang: Warna Brand dan LED | Talenta',
    description:
      'Pembuatan huruf timbul akrilik di Serang dan Banten: huruf 3D ringan dengan warna mengikuti brand, bisa dipadukan LED backlit/frontlit. Dibuat dan dipasang Talenta Neon Box sejak 2008.',
    h1: 'Huruf Timbul Akrilik',
    intro:
      'Huruf timbul akrilik adalah huruf tiga dimensi dari bahan akrilik yang ringan dan fleksibel warna, cocok untuk logo yang ingin tampil persis warna brandnya. Talenta Neon Box membuat huruf timbul akrilik untuk toko, klinik, kafe, dan kantor di Serang, Banten, Jakarta, dan Jawa Barat, termasuk versi menyala dengan LED.',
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
      'Pembuatan huruf timbul galvanis di Serang dan Banten: plat galvanis dibentuk per huruf lalu dicat warna brand, kuat untuk fasad outdoor. Dibuat dan dipasang Talenta Neon Box.',
    h1: 'Huruf Timbul Galvanis',
    intro:
      'Huruf timbul galvanis adalah huruf tiga dimensi dari plat galvanis yang dibentuk mengikuti huruf dan logo, kemudian dicat sesuai warna brand. Talenta Neon Box membuat huruf timbul galvanis untuk fasad toko, ruko, dan gedung di Banten, Jakarta, dan Jawa Barat, termasuk huruf berukuran besar yang membutuhkan struktur plat yang kokoh.',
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
    title: 'Jasa Reklame Serang Banten: Papan Nama, Billboard, Signage | Talenta',
    description:
      'Jasa reklame dan signage di Serang, Banten, Jakarta: papan nama, billboard/baliho, plang toko, signage gedung, termasuk pengurusan pajak reklame. Talenta Neon Box sejak 2008.',
    h1: 'Jasa Reklame & Signage',
    intro:
      'Reklame adalah media promosi luar ruang, papan nama, billboard, baliho, plang, dan signage gedung, yang membuat usaha Anda terlihat oleh lalu lintas jalan. CV. Talenta Daya Kreasi mengerjakan reklame dari desain, produksi, pemasangan, sampai pengurusan pajak reklame, melayani Banten, DKI Jakarta, dan Jawa Barat sejak 2008.',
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
    ],
    related: ['papan-nama', 'neon-box', 'huruf-timbul', 'neon-flex'],
  },
  {
    slug: 'papan-nama',
    name: 'Papan Nama',
    short: 'Papan nama toko, kantor & instansi, bercahaya/tidak',
    title: 'Papan Nama Toko Serang: Pembuatan & Pemasangan | Talenta',
    description:
      'Pembuatan papan nama toko, kantor, dan instansi di Serang dan Banten: model neon box bercahaya, huruf timbul, atau papan datar. Pemasangan dan pajak reklame dibantu Talenta.',
    h1: 'Papan Nama Toko & Kantor',
    intro:
      'Papan nama adalah identitas utama usaha Anda di mata pelanggan yang lewat, dan sering jadi kesan pertama yang menentukan mereka berhenti atau jalan terus. Talenta Neon Box membuat papan nama toko, kantor, klinik, dan instansi dalam model neon box bercahaya, huruf timbul, maupun papan datar, lengkap dengan pemasangan dan bantuan pengurusan pajak reklame.',
    what: [
      'Model bercahaya (neon box) untuk usaha yang buka sampai malam.',
      'Model huruf timbul untuk kesan premium dan permanen.',
      'Papan datar (akrilik, aluminium composite, plat) untuk kebutuhan sederhana dan indoor.',
      'Ukuran, posisi, dan ketinggian disesuaikan agar terbaca dari jarak pandang jalan.',
    ],
    suitable: [
      'Toko baru yang sedang menyiapkan pembukaan',
      'Usaha lama yang papan namanya pudar atau rusak',
      'Kantor cabang, klinik, dan lembaga pendidikan',
      'Outlet franchise yang butuh standar tampilan seragam',
    ],
    options: [
      { label: 'Papan nama neon box', detail: 'Bercahaya, terbaca malam; akrilik atau flexi.' },
      { label: 'Papan nama huruf timbul', detail: 'Huruf 3D di dinding/fasad, kesan premium.' },
      { label: 'Papan datar', detail: 'Akrilik/ACP/plat dengan cutting sticker atau print.' },
      { label: 'Papan nama tiang', detail: 'Berdiri di tepi jalan agar terlihat dari dua arah.' },
    ],
    process: processStd,
    faqs: [
      { q: 'Papan nama lama saya masih bisa dipakai?', a: 'Bila rangka masih layak, sering cukup ganti muka, tulisan, atau lampu. Kirim foto papan lama untuk dinilai.' },
      { q: 'Ukuran papan nama yang ideal berapa?', a: 'Bergantung lebar fasad, jarak pandang jalan, dan aturan setempat. Saat survei kami bantu tentukan ukuran yang terbaca tanpa berlebihan.' },
      { q: 'Apakah termasuk izin/pajak reklame?', a: 'Pengurusan pajak reklame bisa termasuk dalam lingkup pekerjaan kami. Sampaikan lokasi pasangnya, kami jelaskan ketentuannya di penawaran.' },
    ],
    related: ['neon-box', 'reklame', 'huruf-timbul', 'neon-flex'],
  },
  {
    slug: 'neon-flex',
    name: 'Neon Flex',
    short: 'Tulisan & logo menyala gaya neon, fleksibel bentuk',
    title: 'Neon Flex Serang: Tulisan Menyala Custom untuk Usaha | Talenta',
    description:
      'Pembuatan neon flex custom di Serang dan Banten: tulisan, logo, dan dekorasi menyala gaya neon untuk kafe, toko, dan acara. Dibuat dan dipasang Talenta Neon Box.',
    h1: 'Neon Flex Custom',
    intro:
      'Neon flex adalah tulisan dan logo menyala dari selang LED fleksibel yang dibentuk mengikuti desain, tampilan neon klasik dengan teknologi LED yang hemat dan aman. Talenta Neon Box membuat neon flex custom untuk kafe, toko, studio, dan dekorasi usaha di Banten, Jakarta, dan Jawa Barat.',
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
    related: ['neon-box', 'huruf-timbul-led', 'papan-nama', 'reklame'],
  },
];

export const SERVICE_MAP = new Map(SERVICES.map((s) => [s.slug, s]));
