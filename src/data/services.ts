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
    title: 'Jasa Neon Box Serang: Kotak, Bulat, Custom, Akrilik & Flexi | Talenta',
    description:
      'Jasa pembuatan dan pemasangan neon box di Serang, Banten, Jakarta, dan Jawa Barat sejak 2008. Tiga bentuk: kotak klasik, bulat dua sisi, dan custom bebas bentuk, dengan muka akrilik atau flexi/backlit. Minta penawaran via WhatsApp.',
    h1: 'Jasa Neon Box di Serang & Banten',
    intro:
      'Neon box adalah papan nama bercahaya dari dalam yang membuat toko, restoran, klinik, dan kantor mudah terlihat siang dan malam. Di Talenta, neon box dikelompokkan dalam tiga bentuk: Kotak yang klasik, Bulat yang menonjol dua sisi, dan Custom yang bebas bentuk mengikuti logo Anda. Setiap bentuk bisa memakai muka akrilik atau flexi/backlit. CV. Talenta Daya Kreasi (Talenta Neon Box) membuat dan memasang neon box dari workshop di Serang sejak 2008 untuk pelanggan di Banten, DKI Jakarta, dan Jawa Barat. Harga penawaran disampaikan langsung oleh owner melalui WhatsApp setelah ukuran, bahan, dan lokasi jelas.',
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
      'Pembuatan neon box kotak di Serang dan Banten: bentuk klasik persegi dan persegi panjang dengan frame profil aluminium silver bersiku sudut, muka akrilik atau flexi, satu atau dua sisi. Minta penawaran via WhatsApp.',
    h1: 'Neon Box Kotak',
    intro:
      'Neon box kotak adalah neon box berbentuk persegi atau persegi panjang, bentuk klasik yang paling umum dipakai sebagai papan nama toko. Talenta Neon Box membuatnya dengan frame profil aluminium silver standar kami yang dilengkapi siku di sudutnya, muka akrilik atau flexi/backlit, dan lampu LED di dalam. Bentuk kotak mengikuti lebar fasad sehingga nama usaha tampil penuh dan terbaca rapi dari jalan.',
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
      'Pembuatan neon box bulat di Serang dan Banten: bentuk lingkaran dua sisi yang menonjol tegak lurus fasad sehingga terbaca dari dua arah jalan, dengan frame ring mengikuti lingkaran. Minta penawaran via WhatsApp.',
    h1: 'Neon Box Bulat',
    intro:
      'Neon box bulat adalah neon box berbentuk lingkaran yang dipasang menonjol tegak lurus fasad, sehingga terbaca dari dua arah jalan sekaligus. Talenta Neon Box membuatnya dengan frame ring yang mengikuti bentuk lingkaran dan dua muka bercahaya. Model ini menjadi penanda yang kuat untuk toko di fasad sempit, gang, dan ruas jalan yang dilalui kendaraan dari dua arah.',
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
      'Pembuatan neon box custom di Serang dan Banten: bebas bentuk mengikuti logo dan karakter brand, tepi box mengikuti kontur desain, bercahaya dari dalam. Dibuat dan dipasang Talenta Neon Box. Minta penawaran via WhatsApp.',
    h1: 'Neon Box Custom',
    intro:
      'Neon box custom adalah neon box bebas bentuk yang mengikuti logo dan karakter brand Anda, bukan sekadar persegi atau lingkaran. Talenta Neon Box membentuk box mengikuti kontur desain, misalnya siluet logo, huruf khas, atau ikon brand, lalu memasang lampu LED di dalamnya. Hasilnya papan nama yang dikenali sebagai brand Anda bahkan sebelum tulisannya terbaca.',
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
    related: ['neon-box', 'neon-box-kotak', 'neon-box-custom', 'neon-box-flexi'],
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
    related: ['neon-box', 'neon-box-kotak', 'neon-box-custom', 'neon-box-akrilik'],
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
    related: ['papan-nama', 'totem', 'neon-box', 'huruf-timbul'],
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
      'Jasa branding toko di Serang dan Banten: papan atas menyala, branding rolling door, dinding, dan kaca etalase dirancang sebagai satu konsep desain fasad. Dibuat dan dipasang Talenta Neon Box. Minta penawaran via WhatsApp.',
    h1: 'Branding Toko',
    intro:
      'Branding toko adalah penataan identitas visual seluruh fasad toko sebagai satu konsep desain: papan nama atas, rolling door, dinding samping, dan kaca etalase dikerjakan bersama agar toko terbaca sebagai satu brand dari jalan, bukan potongan signage yang berdiri sendiri. Talenta Neon Box mengerjakan branding toko untuk toko dan outlet di Serang, Banten, Jakarta, dan Jawa Barat, dari desain, produksi, sampai pemasangan, termasuk versi papan atas bercahaya untuk toko yang buka sampai malam.',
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
    related: ['neon-box-custom', 'neon-box', 'huruf-timbul-led', 'papan-nama'],
  },
  {
    slug: 'totem',
    name: 'Totem Sign',
    short: 'Panel vertikal berdiri sendiri untuk penanda kawasan, SPBU, mal, dan area parkir',
    title: 'Totem Sign Serang: Penanda Kawasan, SPBU, Mal & Kantor | Talenta',
    description:
      'Pembuatan totem sign di Serang dan Banten: panel vertikal berdiri sendiri satu atau dua sisi untuk penanda kawasan, SPBU, mal, kantor, dan area parkir, bisa bercahaya. Dibuat dan dipasang Talenta Neon Box.',
    h1: 'Totem Sign',
    intro:
      'Totem sign adalah panel vertikal yang berdiri sendiri di atas tanah, menjadi penanda kawasan yang terbaca dari jalan sebelum pengunjung tiba di gerbang atau area parkir. Talenta Neon Box membuat totem sign satu atau dua sisi untuk kawasan industri dan perumahan, SPBU, mal, kantor, dan area parkir di Banten, Jakarta, dan Jawa Barat, dengan struktur tiang dan panel yang disesuaikan dengan titik pasangnya, termasuk versi bercahaya.',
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
