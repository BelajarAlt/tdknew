---
version: alpha
name: Talenta Neon Box
description: "Sistem desain CV. Talenta Daya Kreasi, bengkel signage Serang sejak 2008. Bahasa visual workshop-editorial: lembar spesifikasi bengkel yang diukur, dipotong, dilas, dan dipasang, dengan cahaya neon malam sebagai momen khasnya."

colors:
  primary: "#0E3540"
  primary-deep: "#0A2831"
  on-primary: "#FFF6E9"
  ink: "#0C1E24"
  muted: "#33525C"
  amber: "#FFB020"
  amber-deep: "#8A5800"
  tan: "#F2DCBE"
  tan-soft: "rgba(242, 220, 190, 0.45)"
  neutral: "#FFF6E9"
  rule: "#DCC39E"
  wa: "#25D366"
  wa-hover: "#1EBE5D"
  wa-ink: "#0B3D2E"
  night-stage: "#0B2A33"
  night-deep: "#08222A"
  gold-logo: "#B97E1E"
  gold-glow: "#FFB020"
  white: "#FFFFFF"

typography:
  headline-display:
    fontFamily: Barlow Condensed
    fontSize: 67px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: 0.005em
  headline-lg:
    fontFamily: Barlow Condensed
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.05
  headline-md:
    fontFamily: Barlow Condensed
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.05
  headline-sm:
    fontFamily: Barlow Condensed
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1.05
  sign-letters:
    fontFamily: Barlow Condensed
    fontSize: 70px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.06em
  brand-word:
    fontFamily: Barlow Condensed
    fontSize: 25px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.04em
  rating-num:
    fontFamily: Barlow Condensed
    fontSize: 74px
    fontWeight: 700
    lineHeight: 1
  caption-line:
    fontFamily: Barlow Condensed
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.1
  body-lg:
    fontFamily: Barlow
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Barlow
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Barlow
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  button-label:
    fontFamily: Barlow
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.2
  label-md:
    fontFamily: Barlow
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.08em
  label-wide:
    fontFamily: Barlow
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.14em
  caption:
    fontFamily: Barlow
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5

rounded:
  sm: 2px
  md: 10px
  lg: 12px
  full: 999px

spacing:
  xs: 8px
  sm: 14px
  md: 20px
  lg: 36px
  xl: 46px
  gutter: 20px
  margin: 20px
  container: 1120px
  header-height: 77px
  touch-min: 44px

motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: ease
  surface-exit:
    duration: 250ms
    delay: 0ms
    timingFunction: ease
  carousel-slide:
    duration: 450ms
    delay: 0ms
    timingFunction: ease
  photo-hover:
    duration: 350ms
    delay: 0ms
    timingFunction: ease
  sign-flicker:
    duration: 1400ms
    delay: 0ms
    timingFunction: steps(1, end)
  camera-damp:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: 20px
    height: 46px
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.white}"
  button-light:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: 20px
    height: 46px
  button-light-hover:
    backgroundColor: "{colors.tan}"
    textColor: "{colors.primary-deep}"
  button-line:
    textColor: "{colors.primary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: 20px
    height: 46px
  button-whatsapp:
    backgroundColor: "{colors.wa}"
    textColor: "{colors.wa-ink}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: 20px
    height: 46px
  button-whatsapp-hover:
    backgroundColor: "{colors.wa-hover}"
    textColor: "{colors.wa-ink}"
  button-whatsapp-float:
    backgroundColor: "{colors.wa}"
    textColor: "{colors.wa-ink}"
    typography: "{typography.button-label}"
    rounded: "{rounded.full}"
    padding: 18px
    height: 48px
  chip-sector:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 44px
  chip-sector-active:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 44px
  chip-filter:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 14px
  chip-filter-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 14px
  card-produk:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  product-stage:
    backgroundColor: "{colors.night-stage}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  panel-caption:
    backgroundColor: "{colors.night-deep}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 20px
  sign-panel:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 26px
  contact-block:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 28px
  tag-sector:
    backgroundColor: "{colors.amber-deep}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 8px
  header:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    height: 77px
  footer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 12px
    height: 46px
  button-line-hover:
    backgroundColor: "{colors.tan-soft}"
    textColor: "{colors.primary-deep}"
  caption-foto:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
  garis-penggaris:
    backgroundColor: "{colors.amber}"
    height: 9px
  garis-pembatas:
    backgroundColor: "{colors.rule}"
    height: 1px
  logo-tdk:
    backgroundColor: "{colors.gold-logo}"
    height: 34px
  symbol-menara:
    backgroundColor: "{colors.amber}"
    size: 32px
  neonbox-custom:
    backgroundColor: "{colors.gold-glow}"
    textColor: "{colors.night-deep}"
    rounded: "{rounded.sm}"
---

# DESIGN.md: CV. Talenta Daya Kreasi (Talenta Neon Box)

Format mengikuti spesifikasi DESIGN.md Google Labs. Token YAML di atas adalah nilai normatif yang diekstrak dari kode situs yang berjalan; prosa di bawah menjelaskan alasan dan cara memakainya. Implementasi acuan: `@src/layouts/Layout.astro` untuk token global, `@src/components/ScrollScene.astro` untuk panggung scroll, `@src/components/ProductViewer.astro` untuk penampil produk 3D, `@src/components/SectorSection.astro` untuk chip dan kartu sektor, `@src/config.ts` untuk fakta bisnis.

## Overview

Talenta adalah bengkel signage di Serang yang membangun dan memasang tanda sejak 2008. Situs dan materi visualnya harus terasa seperti bengkel yang rapi dan lembar spesifikasi: diukur, dipotong, dilas, dikabeli, dipasang. Bukan startup teknologi, bukan agensi template.

Audiensnya pemilik toko dan UMKM, jaringan franchise F&B dan ritel, serta staf pengadaan instansi di Banten, DKI Jakarta, dan Jawa Barat. Kesan yang dituju: percaya diri tanpa berteriak, rapi seperti daftar pekerjaan bengkel, dan hidup oleh satu momen khas, yaitu cahaya neon yang menyala di malam hari.

Identitas khas Talenta yang tidak boleh hilang:

- **Cahaya neon malam.** Produk Talenta adalah tanda yang menyala. Momen "lampu menyala" adalah jantung visualnya, dari adegan toko malam di beranda sampai foto pengerjaan malam hari. Glow hanya muncul di tempat produk itu sendiri menyala.
- **Frame aluminium ribbed dan siku.** Neon box kotak standar Talenta memakai profil aluminium silver bergaris (ribbed) dengan siku sudut abu muda, sesuai foto bengkel Ma. Setiap visual neon box mengikuti standar ini; bentuk bulat memakai ring silver polos, bentuk custom mengikuti kontur logo.
- **Logo TDK emas.** Monogram TDK emas resmi adalah tanda tangan merek; neon box custom diekstrusi dari siluet logo itu sendiri dengan muka emas menyala.
- **Foto pengerjaan asli.** Bukti adalah foto pekerjaan nyata dari Drive Talenta, diorganisasi per kategori, brand, dan pekerjaan. Tidak ada foto stok yang disajikan sebagai pekerjaan Talenta.
- **Motif penggaris ukur.** Garis amber dengan tick kecil tiap 10px dan tick panjang tiap 50px memisahkan bagian dan menggarisbawahi judul, karena signage dijual per sentimeter dan pengukuran adalah gestur harian bengkel.
- **Tipografi sebagai demonstrasi produk.** Huruf condensed adalah huruf papan nama toko Indonesia; judul condensed-nya sendiri memperagakan huruf timbul yang dijual.

Dial desain: ENERGY 2 (percaya diri, tidak berteriak), RHYTHM 3 (tiap bagian terlihat berbeda komposisinya), MOTION 2 (gerakan selalu mendemonstrasikan produk dan runtuh menjadi statis saat pengguna meminta gerak dikurangi).

## Colors

Palet Varian B pilihan Ma (2026-12-18), dengan peran semantik yang tetap:

- **Primary (#0E3540), teal dalam:** baja dicat. Permukaan utama, header, footer, tombol utama, teks judul di atas krem. Warna rangka papan yang dicat saat senja.
- **Primary-deep (#0A2831):** varian lebih gelap untuk keadaan hover tombol dan panel tanda menyala.
- **Neutral (#FFF6E9), krem:** latar terang utama, seperti muka dalam panel akrilik. Juga warna teks di atas teal (on-primary).
- **Ink (#0C1E24), hitam-teal:** teks isi di atas krem.
- **Muted (#33525C):** teks sekunder, keterangan, dan meta di atas krem.
- **Amber (#FFB020), amber neon:** cahaya neon box itu sendiri. Satu aksen yang disengaja: garis penggaris, isian dan garis bawah keadaan aktif, tepi glow huruf menyala, teks aksen di latar gelap (7,17:1 di atas teal). Amber tidak pernah menjadi teks kecil di atas krem karena kontrasnya gagal WCAG AA; di atas krem ia hanya garis dan isian dengan teks ink di atasnya (9,36:1).
- **Amber-deep (#8A5800):** amber yang dipergelap untuk elemen kecil yang harus terbaca di atas krem: bintang ulasan, titik carousel aktif, tag "Bidang Anda", angka hitungan chip aktif, garis fokus. Di atas krem kontrasnya 5,64:1 dan lolos AA.
- **Tan (#F2DCBE):** permukaan sekunder, zebra tabel spesifikasi, alas slot foto, teks label di atas gelap.
- **Tan-soft (rgba 242,220,190, 0,45):** lapisan tan transparan untuk hover baris indeks dan zebra tabel.
- **Rule (#DCC39E):** garis pemisah halus antarbaris dan antarbagian.
- **WhatsApp (#25D366) dan wa-ink (#0B3D2E):** hijau khas WhatsApp dengan teks gelap agar kontras AA lolos; wa-hover (#1EBE5D) untuk keadaan hover. Hijau ini hanya untuk aksi WhatsApp, bukan warna merek umum.
- **Night-stage (#0B2A33) dan night-deep (#08222A):** latar malam panggung 3D dan panel caption di atasnya. Panel caption di kode memakai rgba(8,34,42,0,82) di atas gradien malam canvas; token night-deep adalah warna efektifnya.
- **Gold-logo (#B97E1E) dan gold-glow (#FFB020):** emas logo TDK dan emisinya saat menyala pada visual neon box custom, dijaga tetap jenuh saat menyala, bukan pucat seperti lemon.
- **White (#FFFFFF):** hanya di dalam kolom formulir dan chip filter galeri.

Pasangan teks yang sah: ink dan teal di atas krem (15,99:1 dan 12,24:1), krem dan tan di atas teal atau malam, amber di atas teal atau malam, ink di atas amber, wa-ink di atas hijau WhatsApp, amber-deep sebagai teks aksen kecil di atas krem (5,64:1). Pasangan terlarang: amber sebagai teks kecil di atas krem, putih di atas amber, tan sebagai teks isi di atas krem, putih sebagai latar halaman.

## Typography

Dua keluarga saja, keduanya Barlow, dimuat sendiri (self-hosted) dengan fallback bermetrik sama agar pergantian font tidak menggeser tata letak.

- **Display, Barlow Condensed 600/700:** judul, angka besar, nama brand di ledger, huruf tanda menyala. Huruf besar (uppercase) hanya untuk judul pendek bergaya papan nama. Alasannya: grotesque condensed adalah huruf signage toko Indonesia, jadi tipografinya sendiri mendemonstrasikan huruf timbul.
- **Body, Barlow 400/500/600:** teks isi 17px dengan line-height 1,6. Keluarga yang sama dengan display, terbaca di ukuran kecil, dan bukan pilihan bawaan AI yang generik.
- **Label spesifikasi, Barlow 600 uppercase 11px, letter-spacing 0,08em:** hanya untuk label lembar spesifikasi seperti UKURAN, BAHAN, WILAYAH. Gaya label menandai data, bukan dekorasi.
- **Label lebar (label-wide), letter-spacing 0,14em:** kicker panel fase dan subjudul merek di header.

Ukuran judul bersifat fluida dengan clamp di kode; token mencatat ujung atasnya: headline-display 67px (clamp 2,4rem sampai 4,2rem), headline-lg 38px (1,7rem sampai 2,4rem), sign-letters 70px (2,6rem sampai 4,4rem), rating-num 74px (3rem sampai 4,6rem), caption-line 32px (1,5rem sampai 2rem). Judul rata kiri, satu titik fokus per layar, dan tidak lebih dari dua bobot font dalam satu layar.

## Layout

Modelnya editorial asimetris dengan lebar maksimum 1120px dan margin halaman 20px. Satu titik fokus per layar; ruang kosong memisahkan, dan tiap bagian berbeda komposisi: demo tanda di hero, daftar indeks, ledger, tabel, lembar ukur.

- Layanan disajikan sebagai indeks bengkel: baris bernomor bergaris, bukan grid kartu yang identik.
- Proyek disajikan sebagai ledger editorial: nama klien besar, baris meta bergaris (wilayah, pekerjaan), paragraf fakta singkat, lalu foto atau kolase berlabel "Beberapa hasil pengerjaan kami".
- Galeri memakai masonry kolom CSS yang mengikuti aspek asli foto tanpa celah kosong: 4 kolom 230px di desktop, 3 kolom 190px di tablet, 2 kolom 140px di ponsel, dengan titik fokus foto dari data.
- Skala jarak mengikuti nilai yang benar-benar dipakai kode: 8, 14, 20, 36, dan 46px sebagai tingkat utama, dengan penyesuaian mikro 2 sampai 12px di dalam komponen. Jarak antarblok hero 36px, padding atas bagian 46px (30px untuk bagian rapat), target sentuh minimum 44px, tombol minimum 46px, tombol WhatsApp melayang 48px.
- Header menempel (sticky) dengan tinggi 77px yang menjadi acuan offset panggung scroll. Di layar sempit navigasi menjadi satu baris yang bisa digeser ke kanan: item tidak menyusut, tidak membungkus, scrollbar disembunyikan, tepi kanan memudar sebagai isyarat geser, dan target sentuh tetap minimal 44px.
- Aturan keras tata letak ponsel: lebar dokumen tidak boleh melebihi lebar viewport. Dokumen yang terlalu lebar membuat gestur scroll menggeser visual viewport (pan) alih-alih menggulir dokumen, dan panggung sticky tampak meluncur pergi. Karena itu html memakai overflow-x clip, baris titik carousel boleh menyusut dan bergeser, dan kolom grid memakai minmax(0, 1fr).

## Elevation & Depth

Kedalaman dicapai dengan garis, blok warna, dan ukuran huruf, bukan bayangan. Hierarki datang dari garis teal 2px di kepala daftar, garis rule 1px antarbaris, garis amber pada penggaris ukur dan kepala tabel, serta kontras blok teal melawan krem.

Bayangan hanya diizinkan di tempat yang secara fisik masuk akal:

- Panel tanda menyala dan panggung produk 3D: 0 14px 28px rgba(10,40,49,0,28), karena tanda terpasang memberi bayangan pada dinding. Versi ringkas panggung memakai 0 8px 18px rgba(10,40,49,0,22).
- Tombol WhatsApp melayang: 0 8px 24px rgba(18,54,63,0,35), karena ia melayang di atas halaman.
- Penanda terpilih memakai bayangan inset amber: chip sektor aktif inset 0 -4px 0 amber, kartu sektor cocok inset 0 0 0 1px amber.

Glow hanya satu tempat: huruf yang menyala. Huruf tanda memakai text-shadow berlapis krem, tan, dan amber, dan adegan 3D menyalakan tanda sungguhan. Tidak ada glow dekoratif di tempat lain.

## Shapes

Bahasa bentuknya adalah ketajaman hasil potongan: radius 2px (rounded.sm) pada panel, tombol, kartu, dan kolom isian, karena plat yang dipotong bersudut hampir siku.

Pengecualian yang disengaja dan beralasan:

- Foto galeri memakai radius 10px (rounded.md) dan pratinjau spesifikasi 12px (rounded.lg), karena keduanya adalah permukaan foto dan kertas pratinjau, bukan plat.
- Bentuk penuh (rounded.full, 999px) hanya untuk affordance chat dan pilihan: tombol WhatsApp melayang bulat karena ia tombol chat, chip filter galeri berbentuk pill karena ia pemilih, dan rel saklar pada panggung scroll karena ia saklar. Tidak ada pill, lencana, atau eyebrow dekoratif di tempat lain.
- Bentuk produk mengikuti produknya: neon box kotak berframe ribbed dengan siku, bulat bering silver, custom mengikuti siluet logo TDK. Visual 3D selalu menunjukkan aplikasi dalam konteks (fasad toko malam, lobi, gerbang gudang, tepi jalan, pintu masuk lokasi), bukan objek melayang.
- Simbol M3B-1 (Menara Banten geometris dengan balkon pita berpagar) adalah aset tersimpan, bukan elemen branding aktif. Ma memutuskan 2026-12-18: "Simpan simbol ini aja, tapi tetap pakai logo utama untuk branding dimanapun." Paket arsipnya ada di simbol-brand-2026-12-18/paket-final/. Simbol tidak dipakai di website, favicon, footer, atau materi apa pun tanpa persetujuan baru dari Ma; branding di semua kanal memakai logo utama TDK emas. Token symbol-menara mencatat aset arsip ini (ukuran minimum 32px bila suatu saat diaktifkan, versi amber di latar gelap dan teal di latar terang).

## Motion & Micro-interaction

Gerakan selalu mendemonstrasikan produk. Momen gerak utama situs adalah panggung satu-scroll-scene di beranda: panggung sticky setinggi 100svh di dalam kontainer scroll 2135svh, dengan 15 fase. Fase 1 sampai 4 adalah adegan toko malam (toko gelap, tanda menyala dengan zoom kamera, close-up neon box kotak berdesain kolase Ma, lalu mundur ke tampilan lebar menyala dengan judul dan CTA). Fase berikutnya menerbangkan kamera ke adegan aplikasi produk yang dibangun menyerupai foto proyek asli Ma dengan nama brand aslinya: kelompok Neon Box dan Totem (Duren Story, Jonathan Dental, BPJS Ketenagakerjaan, Raja Photo Studio, DAP gabungan), kelompok Huruf Timbul (Golden Break, PT Deep, Sagara Lugina), lalu lain-lain (Klinik Gigi, Hannochs, Le Semar). Momen tanda menyala yang sama berulang di penampil produk 3D per produk.

Token gerak mencatat ritme antarmuka: perubahan keadaan 180ms, permukaan masuk 350ms, permukaan keluar 250ms, geser carousel 450ms, hover foto 350ms (skala 1,04), dan kedip tanda 1400ms dengan steps. Semua memakai ease dan hanya menganimasikan transform dan opacity.

Gerak kamera panggung bukan transisi CSS. Ia adalah redaman eksponensial yang tidak bergantung frame rate: progres scroll diredam dengan lambda 6,5, jarak dan geser vertikal kamera lambda 12, nyala lampu lambda 5, azimut dan polar lambda 7, dengan interpolasi smootherstep antarsegmen. Token camera-damp 150ms adalah pendekatan konstanta waktunya (1/6,5 detik), bukan durasi transisi. Penerbangan antaradegan memakai busur azimut dan pengoptimal cakupan agar subjek fase tetap besar dan dekat tengah selama serah terima, dan caption berganti tepat sesudah penghitung fase berubah tanpa dua caption terbaca bersamaan.

Aturan ketahanan gerak yang tidak boleh dilanggar:

- Panggung memakai CSS sticky dengan geometri dicadangkan sejak cat pertama; pengawas berbasis koordinat tata letak (offsetTop melawan scrollY ditambah visualViewport.offsetTop) mengaktifkan fallback transform bila sticky menyimpang, termasuk saat visual viewport bergeser karena pan.
- Caption mengikuti progres scroll bila progres render basi, dan panel terdekat dipaksa tampil bila semua panel redup, sehingga tidak ada keadaan viewport tanpa adegan dan tanpa caption.
- Kegagalan WebGL tidak meruntuhkan landasan: tinggi dan pin dipertahankan, canvas disembunyikan, panel DOM terus mengikuti scroll, dan konteks dipulihkan.
- Di bawah prefers-reduced-motion semua gerak runtuh menjadi keadaan statis: adegan menyala statis, tanpa pin panjang, tanpa transisi, tanpa kedip.
- Tanpa JavaScript, judul dan CTA tetap ada di DOM dan panel hero statis tampil.

## Voice & Content Strategy

- **Jargon resmi:** "Apapun Usahanya, Talenta Tandanya" (dipilih Ma 2026-12-18). Ini jargon utama di hero dan tagline footer. Kalimat lama "toko yang terlihat dari jauh, siang dan malam" turun menjadi subjudul penjelas, bukan jargon.
- **Nada:** polos, spesifik, dan dapat diperiksa. Bahasa Indonesia sehari-hari yang rapi, angka hanya dari sumber nyata (rating 4,8 dari ulasan Google, sejak 2008, jam Senin sampai Sabtu 09.00 sampai 17.00 WIB). Tanpa kata seru pemasaran, tanpa buzzword.
- **Kapitalisasi:** judul papan nama memakai uppercase pendek; judul lain dan label tombol memakai sentence case yang konsisten. Label spesifikasi selalu uppercase dengan tracking lebar.
- **Terminologi baku:** "neon box", "huruf timbul", "reklame", "papan nama", "papan nama praktik" untuk papan praktik dokter atau klinik, "branding toko" untuk branding fasad utuh, "totem" untuk totem sign, "standing sign" untuk papan petunjuk berdiri. Klasifikasi neon box: Kotak (klasik), Bulat, Custom (bebas bentuk), dengan bahan muka Akrilik dan Flexi sebagai varian lintas bentuk. Kolase banyak pekerjaan selalu berlabel "Beberapa hasil pengerjaan kami", karena kolase hanya menunjukkan sebagian pekerjaan.
- **Label tombol:** frasa kerja yang menyebut hasil, misalnya "Minta penawaran via WhatsApp" dan "Kirim spesifikasi ke owner". Tidak ada panah sebagai dekorasi, tidak ada label samar seperti "Klik di sini".
- **Harga:** tidak ada harga publik di mana pun. Pertanyaan harga dijawab dengan struktur penawaran tertulis, faktor biaya, dan ajakan konsultasi WhatsApp, bukan angka. Benchmark harga internal tidak pernah muncul di materi publik.
- **Klaim:** setiap klaim dapat ditelusuri ke Ma, foto pengerjaan, atau ulasan Google asli. Klien yang ditampilkan hanya yang terbukti foto pekerjaannya; wilayah pemasangan hanya dari bukti di dalam foto, tidak pernah ditebak. Semua wilayah adalah prioritas, tanpa bahasa wilayah prioritas dan tanpa pemisahan Banten dari Banten Selatan.
- **Keadaan kosong dan gagal:** slot foto sebelum fotonya tiba tampil sebagai bidang tan seukuran slot dengan kerangka berdenyut halus, bukan ikon rusak. Ilustrasi 3D selalu diberi label ilustrasi, bukan foto proyek dan bukan janji hasil akhir.
- **Angka dan satuan:** jam ditulis 09.00 sampai 17.00 WIB, nomor WhatsApp 0818-767-999, tanggal dan ukuran mengikuti konvensi Indonesia, dan rating ditampilkan 4,8 tanpa menonjolkan jumlah ulasan.

## Components

Implementasi komponen hidup di `@src/layouts/Layout.astro`, `@src/components/ScrollScene.astro`, `@src/components/ProductViewer.astro`, dan `@src/components/SectorSection.astro`. Baca berkas itu sebelum memakai komponennya.

- **Tombol utama (button-primary):** persegi radius 2px, isian teal, teks krem, tinggi minimum 46px, padding vertikal 11px dan horizontal 20px. Hover menjadi teal-deep dengan teks putih; active bergeser turun 1px. Varian terang (button-light) untuk di atas teal, varian garis (button-line) transparan berbingkai teal untuk aksi sekunder.
- **Tombol WhatsApp (button-whatsapp):** hijau WhatsApp dengan glif WhatsApp resmi dan teks wa-ink gelap agar kontras AA lolos. Versi melayang (button-whatsapp-float) bulat penuh setinggi 48px, hanya tampil di bawah 900px, berbingkai wa-ink 2px.
- **Chip sektor (chip-sector):** pemilih bidang usaha di atas permukaan teal, bingkai krem 2px, tinggi minimum 44px. Keadaan aktif terbalik menjadi krem dengan teks teal-deep dan garis bawah inset amber, dan angka hitungannya berubah dari tan menjadi amber-deep. Chip hanya tampil setelah JavaScript aktif; tanpa JavaScript semua kartu tampil apa adanya.
- **Chip filter galeri (chip-filter):** pill putih berbingkai teal untuk filter kategori dan wilayah galeri; keadaan aktif menjadi teal dengan teks putih.
- **Kartu produk sektor (card-produk):** kartu krem berisi foto aspek 4:3 di atas bidang tan, radius 2px, bingkai transparan 2px yang menjadi amber saat hover atau cocok. Kartu cocok memakai tag amber-deep "Bidang Anda" dan bayangan inset amber; kartu lain meredup ke opacity 0,82 tetapi tetap terlihat.
- **Panggung produk (product-stage):** bidang malam #0B2A33 aspek 16:10 (4:3 di ponsel dan versi ringkas) tempat penampil 3D per produk hidup, dengan bayangan tanda terpasang. Canvas memudar masuk 350ms saat siap; fallback-nya judul condensed menyala di atas teal-deep dengan catatan tan.
- **Panel caption (panel-caption):** panel fase panggung scroll, latar malam 82 persen di atas gradien canvas, bingkai tan 35 persen, radius 2px, padding 18px 20px, berisi kicker label-wide tan, baris judul caption-line krem, subteks, dan tautan "Lihat detail" yang hanya dapat difokus saat fasenya aktif. Panel fase 1 berada di tengah bawah; panel sisi berada di kiri bawah; semuanya menghormati safe-area bawah.
- **Panel tanda (sign-panel):** panel teal-deep tempat huruf menyala didemonstrasikan di hero statis, padding 34px 26px 20px, dengan bayangan tanda terpasang.
- **Blok kontak (contact-block):** blok teal gaya papan nama dengan penggaris ukur di atasnya, judul uppercase krem, dan aksi WhatsApp.
- **Header dan footer:** keduanya papan nama bengkel berpermukaan teal. Header memuat logo TDK emas setinggi 34px (28px di ponsel), wordmark brand-word, subjudul label-wide tan, dan navigasi satu baris yang bisa digeser di ponsel. Footer memuat tanda footer besar, fakta bisnis, dan nomor WhatsApp sebagai tautan display.
- **Kolom isian (input-field):** putih, bingkai teal 1px, radius 2px, tinggi minimum 46px, dalam formulir lembar ukur bernomor. Garis fokus global 2px amber-deep, dan tan di permukaan gelap.
- **Garis penggaris (garis-penggaris) dan garis pembatas (garis-pembatas):** penggaris ukur amber setinggi 9px dengan tick tiap 10px dan 50px, serta garis rule 1px antarbaris. Keduanya adalah pembawa motif bengkel, bukan hiasan latar.
- **Caption foto (caption-foto):** keterangan foto galeri dan meta ledger dalam muted di atas krem, ukuran caption 14px.
- **Logo TDK (logo-tdk) dan neon box custom (neonbox-custom):** monogram emas resmi setinggi 34px di header dan 44px di footer; visual produk neon box custom memakai muka gold-glow menyala di atas tepi silver mengikuti siluet logo, dengan gold-logo sebagai warna dasar emasnya saat mati.
- **Daftar dan tabel:** indeks layanan dan langkah proses adalah daftar bernomor bergaris dengan angka condensed bertepi amber 3px; tabel spesifikasi berkepala amber 2px dengan zebra tan-soft; ledger proyek dan ulasan adalah baris bergaris, bukan kartu.

## Do's and Don'ts

- Do pakai amber hanya sebagai aksen garis, isian, teks di latar gelap, dan tepi glow, dan pakai amber-deep bila elemen kecil di atas krem harus terbaca.
- Don't pakai amber sebagai teks kecil di atas krem atau putih di atas amber; keduanya gagal AA. Teks di atas isian amber memakai ink.
- Do pertahankan kontras WCAG AA 4,5:1 untuk teks normal pada setiap pasangan warna yang dipakai.
- Do tampilkan produk dalam konteks aplikasi nyata dan foto pengerjaan asli sebagai bukti, dengan label ilustrasi pada visual 3D.
- Don't sajikan foto stok, render generik, atau brand karangan sebagai pekerjaan Talenta, dan jangan tampilkan klien yang tidak terbukti foto pekerjaannya.
- Do jaga radius 2px pada plat, panel, dan tombol; bentuk penuh hanya untuk affordance chat dan pemilih yang beralasan.
- Don't campur sudut membulat dekoratif, pill eyebrow, lencana, atau grid ikon ke dalam satu layar.
- Do beri glow hanya pada tanda yang menyala, dan bayangan hanya pada tanda terpasang serta tombol melayang.
- Don't tambahkan glow, gradien, atau bayangan dekoratif di luar produk yang menyala.
- Do tulis copy Indonesia yang polos dan spesifik, dengan label tombol berupa frasa kerja yang menyebut hasil.
- Don't pakai em dash di copy situs, buzzword, klaim yang tidak dapat ditelusuri, atau angka yang tidak berasal dari sumber nyata.
- Do jawab pertanyaan harga dengan struktur penawaran dan konsultasi WhatsApp.
- Don't tampilkan harga publik, rentang harga, atau benchmark internal di situs, profil bisnis, dan media sosial.
- Do perlakukan semua wilayah layanan sebagai prioritas yang sama, dengan wilayah pemasangan hanya dari bukti foto.
- Don't pakai bahasa wilayah prioritas, biaya pemasangan daerah terpencil, atau tebak wilayah dari foto tanpa bukti.
- Do jaga lebar dokumen sama dengan lebar viewport di ponsel, dan uji gerak dengan gestur nyata, bukan hanya scroll programatis.
- Don't klaim pengalaman ponsel beres hanya dari skor lab atau emulasi; perangkat Ma adalah bukti penerimaannya.
- Do hormati prefers-reduced-motion dan sediakan keadaan statis tanpa JavaScript untuk setiap momen gerak.
- Don't kunci scroll, tampilkan overlay pemblokir, atau sembunyikan judul dan CTA dari DOM awal.
