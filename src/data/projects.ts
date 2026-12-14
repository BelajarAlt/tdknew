// Studi kasus nyata dari portofolio foto Talenta (carousel "TALENTA PORTO", 98 halaman)
// dan foto proyek asli dari Ma. Kasus dengan field photo menampilkan foto
// asli pekerjaannya; kasus tanpa foto tetap berlabel menyusul, tanpa foto stok.
//
// Kolase per brand (arahan Ma, 2026-12-14): brand dengan pengerjaan lebih
// dari satu (contoh DAP dan Bee Crepes) ditampilkan sebagai kolase semua
// pengerjaannya. Isi field collage dengan foto-foto asli brand itu begitu
// unduhan folder Drive pengerjaan CV. TDK tersedia; rendering otomatis
// beralih dari foto tunggal ke grid kolase bila collage berisi 2 foto atau
// lebih. Foto kolase yang sudah berbentuk kolase dari Drive cukup dimasukkan
// sebagai satu entri collage ber-alt deskriptif, atau dipecah per foto.
// Menunggu foto Drive: kolase DAP (kini 1 foto), kolase Bee Crepes, dan
// pengganti label menyusul untuk kasus lama lain.
import { BPJS_TOTEM } from './photos/bpjs-totem';
import { DAP_TOKO } from './photos/dap-toko';
import { GOLDEN_BREAK } from './photos/golden-break';
import { KLINIK_WIDJAJA } from './photos/klinik-widjaja';
import { HANNOCHS } from './photos/hannochs';
import { DEEP_DIGITAL } from './photos/deep-digital';
import { DUREN_STORY } from './photos/duren-story';
import { JONATHAN_DENTAL } from './photos/jonathan-dental';
import { RAJA_PHOTO_STUDIO } from './photos/raja-photo-studio';

export interface CollagePhoto {
  src: string;
  alt: string;
}

export interface CaseStudy {
  title: string;
  client: string;
  region: string;
  type: string;
  desc: string;
  photo?: string;
  photoAlt?: string;
  // Kolase pengerjaan satu brand: daftar foto asli (data URI dari
  // src/data/photos/) untuk brand dengan lebih dari satu pengerjaan.
  // Bila terisi 2 foto atau lebih, kolase menggantikan foto tunggal.
  collage?: CollagePhoto[];
}

// Daftar foto efektif sebuah kasus: kolase bila tersedia, jika tidak
// foto tunggal, jika tidak ada keduanya daftar kosong (label menyusul).
export function caseStudyPhotos(cs: CaseStudy): CollagePhoto[] {
  if (cs.collage && cs.collage.length > 0) return cs.collage;
  if (cs.photo) return [{ src: cs.photo, alt: cs.photoAlt ?? `Foto proyek ${cs.client}` }];
  return [];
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
    // Kasus siap kolase: foto-foto pengerjaan Bee Crepes menyusul dari
    // folder Drive pengerjaan CV. TDK; isi collage begitu foto tiba.
    title: 'Bee Crepes, signage brand F&B',
    client: 'Bee Crepes',
    region: 'Banten',
    type: 'Signage outlet F&B',
    desc: 'Bee Crepes termasuk brand F&B yang signage-nya dikerjakan Talenta di Banten, sebagaimana tercatat di portofolio pekerjaan kami. Foto pengerjaannya sedang disiapkan dan akan ditampilkan sebagai kolase.',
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
    title: 'BPJS Ketenagakerjaan, totem sign Kantor Wilayah Banten',
    client: 'BPJS Ketenagakerjaan',
    region: 'Serang',
    type: 'Totem sign menyala',
    desc: 'Totem sign hijau menyala untuk Kantor Wilayah Banten BPJS Ketenagakerjaan di Serang, dengan logo lingkaran dan aksen diagonal pada panelnya. Panel vertikal yang bercahaya ini terbaca jelas pada malam hari sebagai penanda kantor dari jalan.',
    photo: BPJS_TOTEM,
    photoAlt: 'Totem sign hijau menyala BPJS Ketenagakerjaan Kantor Wilayah Banten di Serang pada malam hari, dengan logo lingkaran dan aksen diagonal',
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
    photo: DAP_TOKO,
    photoAlt: 'Papan nama toko DAP terpasang di fasad toko HP, pekerjaan signage Talenta untuk DAP PT Era National Totalindo',
    // Kolase DAP menyusul: tambahkan foto pengerjaan DAP lain dari
    // folder Drive ke collage agar tampil sebagai kolase puluhan toko.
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
  {
    title: 'Golden Break Billiard & Cafe, huruf timbul dan logo menyala',
    client: 'Golden Break Billiard & Cafe',
    region: '',
    type: 'Huruf timbul akrilik dan logo neon box custom',
    desc: 'Huruf kuning besar dua baris bertuliskan nama Golden Break Billiard & Cafe terpasang menyala di fasad biru, disertai logo maskot neon box custom di sisinya. Kombinasi huruf timbul akrilik dan logo bercahaya membuat fasad tempat biliar dan kafe ini menonjol pada malam hari.',
    photo: GOLDEN_BREAK,
    photoAlt: 'Huruf timbul akrilik kuning besar dua baris Golden Break Billiard & Cafe dan logo maskot menyala di fasad biru',
  },
  {
    title: 'Klinik Gigi Widjaja, papan nama praktik tiang dua sisi',
    client: 'Klinik Gigi Widjaja',
    region: '',
    type: 'Papan nama praktik tiang dua sisi',
    desc: 'Papan nama praktik tiang dua sisi dengan panel putih empat bidang berisi nama klinik dan nama dokter, dilengkapi lampu di atas tiang. Papan ini terpasang di trotoar depan ruko sehingga terbaca oleh pejalan kaki dan pengendara yang lewat.',
    photo: KLINIK_WIDJAJA,
    photoAlt: 'Papan nama praktik tiang dua sisi Klinik Gigi Widjaja di trotoar depan ruko, panel putih empat bidang berisi nama klinik dan dokter dengan lampu di atas tiang',
  },
  {
    title: 'Hannochs, branding toko lampu',
    client: 'Hannochs',
    region: '',
    type: 'Branding toko',
    desc: 'Branding fasad toko lampu Hannochs dengan papan atas menyala dan branding besar pada rolling door. Seluruh fasad dirancang sebagai satu tampilan brand sehingga toko terbaca utuh dari jalan, termasuk saat rolling door tertutup.',
    photo: HANNOCHS,
    photoAlt: 'Fasad toko lampu Hannochs dengan papan atas menyala dan branding besar pada rolling door',
  },
  {
    title: 'PT Deep Digital Development, huruf timbul lobi',
    client: 'PT Deep Digital Development',
    region: '',
    type: 'Huruf timbul dan logo interior lobi',
    desc: 'Logo dua warna dan huruf timbul nama PT Deep Digital Development terpasang di dinding panel kayu lobi dengan pencahayaan hangat. Signage interior ini menjadi identitas perusahaan yang menyambut tamu di area lobi.',
    photo: DEEP_DIGITAL,
    photoAlt: 'Logo dua warna dan huruf timbul PT Deep Digital Development di dinding panel kayu lobi dengan pencahayaan hangat',
  },
  {
    title: 'Duren Story, neon box outdoor custom',
    client: 'Duren Story',
    region: '',
    type: 'Neon box outdoor custom',
    desc: 'Neon box outdoor custom berbentuk gelembung ucapan berwarna hijau menyala di fasad gedung Duren Story. Bentuk bebas mengikuti karakter brand ini membuat papan nama mudah dikenali dari kejauhan.',
    photo: DUREN_STORY,
    photoAlt: 'Neon box outdoor custom berbentuk gelembung ucapan hijau menyala Duren Story di fasad gedung',
  },
  {
    title: 'Jonathan Dental, neon box bulat',
    client: 'Jonathan Dental',
    region: '',
    type: 'Neon box bulat',
    desc: 'Neon box bulat bermuka putih dengan lingkaran merah dan teks melingkar untuk Jonathan Dental, selesai dibuat di workshop Talenta. Bentuk lingkaran dua sisi ini dirancang menonjol tegak lurus fasad agar terbaca dari dua arah jalan.',
    photo: JONATHAN_DENTAL,
    photoAlt: 'Neon box bulat Jonathan Dental bermuka putih dengan lingkaran merah dan teks melingkar, selesai dibuat di workshop',
  },
  {
    title: 'Raja Photo Studio, huruf timbul dan neon box custom interior',
    client: 'Raja Photo Studio',
    region: '',
    type: 'Huruf timbul dan neon box custom akrilik interior',
    desc: 'Huruf timbul merah besar menyala dan neon box custom kuning melengkung terpasang di dinding interior Raja Photo Studio. Keduanya menjadi identitas visual studio foto yang tampil menonjol di dalam ruangan.',
    photo: RAJA_PHOTO_STUDIO,
    photoAlt: 'Huruf timbul merah besar menyala dan neon box custom kuning melengkung Raja Photo Studio di dinding interior studio foto',
  },
];
