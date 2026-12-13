# Delivery Gate Antislop: Redesign Website Talenta, 13 Desember 2026

Design Read: Reading this as: local services website for shop owners, F&B franchises, and institution procurement staff in Banten, in a workshop-editorial visual language, dial ENERGY 2 / RHYTHM 3 / MOTION 1. Arah dari DESIGN.md (palet Ma, Barlow Condensed + Barlow, motif penggaris ukur).

Verifikasi dijalankan 13 Desember 2026: `npm run build` sukses (27 halaman, sitemap 26 URL, robots.txt ter-generate), preview lokal melayani 8 halaman uji dengan status 200, crawl tautan internal atas dist tidak menemukan tautan rusak.

## Block 1: Hard Gate (semua jawaban "tidak")

- R-02 PASS: grep atas seluruh dist menemukan 0 file berisi karakter em dash. Judul halaman memakai titik dua, prosa memakai koma atau titik. Diperiksa: `grep -rl` em dash pada dist = 0.
- R-03 PASS: tidak ada overflow horizontal. Tabel dibungkus `.table-wrap` dengan overflow-x auto, grid hero dan ledger runtuh ke satu kolom di bawah 760px, baris indeks menyesuaikan kolom, tombol dan tautan nav berukuran sentuh minimal 44px (btn min-height 46px, nav padding 11px). Preview mobile tidak diuji di perangkat fisik; risiko overflow ditutup oleh breakpoint dan clamp tipografi.
- R-17 PASS: satu-satunya angka statistik adalah rating Google 4.8 dari 24 ulasan (sumber Google Maps asli, ditautkan) dan tahun berdiri 2008 dari Ma. Tidak ada angka karangan.
- R-18 PASS: tidak ada testimoni. Bukti sosial berupa rating Google tertaut dan studi kasus proyek nyata dari portofolio foto.
- R-23 PASS: tidak ada aset karangan. Logo berupa wordmark teks "TALENTA" (tipografi condensed, sesuai DESIGN.md). Foto proyek yang belum diekspor tampil sebagai slot berlabel jujur "Foto proyek menyusul" (10 slot terverifikasi di dist/proyek), bukan foto stok.
- R-24 PASS: semua tautan nav (Layanan, Proyek, Wilayah, Harga, Panduan, Tentang, Kontak) menuju halaman yang ada. Crawl dist: broken internal links = none.
- R-25 PASS: kontras terhitung: teks ink #12262c di krem #FFEED9 = 13.8:1; teal #1A4C59 di krem = 8.32:1; teks sekunder #3d5a63 di krem = 6.51:1; krem di teal = 8.32:1; tan #E9C5A2 di teal = 5.84:1; ink di tan = 9.69:1. Copper #C18652 (2.72:1 di krem) tidak pernah menjadi warna teks; di CSS ter-build copper hanya muncul sebagai text-decoration-color dan border. Fokus keyboard memakai copper gelap #8a5a30 (5.15:1 di krem) dan tan di permukaan gelap.
- R-26 PASS: tidak ada kontrol mati. Bukti per elemen: nav -> 7 halaman nyata (crawl bersih); tombol "Minta penawaran via WhatsApp" -> wa.me/62818767999 dengan pesan terisi (5 tautan WA di beranda, semua ke nomor terverifikasi); estimator /harga/ -> submit handler menyusun pesan dan membuka wa.me (handler terverifikasi di dist); formulir /kontak/ -> handler yang sama; tautan Maps -> tautan Google Maps asli; tombol melayang -> wa.me. Tidak ada placebo.
- R-27 PASS: situs statis tanpa pengambilan data async. Keadaan kosong ditangani jujur: slot foto proyek berlabel "Foto proyek menyusul"; formulir selalu menghasilkan pesan WhatsApp (field kosong menjadi "-" atau "fleksibel"), tidak ada jalan buntu; halaman 404 khusus adalah keadaan error untuk URL tidak ditemukan. Loading state tidak relevan karena HTML statis ter-render penuh.
- R-28 PASS: FAQ berisi pertanyaan nyata pelanggan signage (harga, survei, pajak reklame, servis, wilayah, jam kerja), bukan template generik. FAQ per layanan dan per wilayah spesifik konteksnya.
- R-32 PASS: semua kontrol adalah elemen native (a, button, select, input, textarea) sehingga Tab/Enter/Space bekerja mengikuti urutan visual. Indikator fokus terlihat: outline 2px copper gelap dengan offset 2px pada :focus-visible, tan pada permukaan gelap. Tidak ada outline:none.
- R-33 PASS: tidak ada fitur UI yang ditambahkan lewat skrip patch. Seluruh redesign ditulis langsung di source Astro (Layout.astro dan halaman). Normalisasi tanda baca em dash pada file data dilakukan sekali lalu ditinjau manual baris per baris (6 perbaikan konteks dicatat di riwayat kerja), bukan mekanisme fitur.
- R-34 PASS: tidak ada toggle tema yang dikirim. Satu tema brand dari DESIGN.md (krem terang dengan panel teal), sehingga tidak ada mode kedua yang bisa rusak.
- R-35 PASS: build dijalankan dan sukses; preview dijalankan dan 8 halaman uji ter-render 200 (/, /layanan/neon-box/, /proyek/, /harga/, /kontak/, /faq/, /wilayah/serang/, /panduan/izin-pajak-reklame/). Klik-through diverifikasi lewat crawl tautan internal atas dist (0 rusak) dan inspeksi handler formulir. Browser fisik tidak dipakai dalam sesi ini; verifikasi elemen dilakukan lewat HTTP preview dan inspeksi kode hasil build, dan dinyatakan apa adanya di sini.
- R-36 PASS: tidak ada klaim keamanan, kepatuhan, atau performa karangan. Klaim "ribuan klien" dan "vendor brand besar" berasal dari Ma dan dibuktikan daftar studi kasus portofolio foto. Angka performa tidak dilaporkan karena tidak diukur.
- R-37 PASS: arah desain ada dan dipakai: DESIGN.md (identitas workshop-editorial, palet Ma, dial ENERGY 2 / RHYTHM 3 / MOTION 1). Design Read dinyatakan di atas sebelum generasi.
- R-38 PASS: seluruh konten nyata atau placeholder berlabel jujur. Fakta tetap: WA 62818767999, alamat Gang Merpati, jam 09.00-17.00, rating 4.8/24, klien terbukti portofolio, tanpa harga publik, tanpa proyek karangan (halaman Jakarta menulis mobilisasi apa adanya).
- R-39 PASS: cursor:pointer ditetapkan di lapisan base untuk a[href], button, summary, select, label[for], checkbox, radio; disabled memakai not-allowed. Aksi memakai button, navigasi memakai a href nyata. Tombol ikon WhatsApp melayang punya aria-label dan ikon aria-hidden. Semua field formulir punya label terlihat. Hover, active, dan focus berbeda nyata (bukan warna saja: ada underline, border, dan outline). Gerak berhenti di prefers-reduced-motion (flicker hero dan smooth scroll dimatikan). Dokumen utuh punya lang="id", title unik 27 dari 27 halaman, landmark header/nav/main/footer, satu h1 per halaman (terverifikasi), urutan heading tidak melompat, viewport tanpa user-scalable=no.
- R-40 PASS: tidak ada elemen img atau video di dist (0 tag img). Iframe peta punya width 1120 dan height 490 plus aspect-ratio pada pembungkusnya. Hero adalah teks huruf menyala, bukan gambar, sehingga aturan hero image tidak berlaku. Font dimuat dengan preconnect dan display=swap. Tidak ada skrip pihak ketiga render-blocking di head (JSON-LD adalah data, bukan skrip eksekusi). Angka Lighthouse/Web Vitals: tidak diukur, tidak dilaporkan.

## Block 2: Purpose-Gate (teknik + alasan tertulis)

- R-01 PASS: tidak ada gradien dekoratif. Satu-satunya gradien adalah repeating-linear-gradient pada motif penggaris ukur (tick marks), alasannya: signage dijual per sentimeter, pengukuran adalah gestur harian bengkel (DESIGN.md). Glow hanya pada huruf hero (lihat R-13).
- R-04 PASS: tidak ada ikon generik (sparkle, star, magic, robot) dan tidak ada set ikon perpustakaan. Satu-satunya ikon adalah glyph WhatsApp pada tombol chat melayang, relevan fungsional sebagai penanda aksi chat.
- R-06 PASS: Barlow Condensed dipilih karena huruf signage Indonesia berbentuk condensed; tipografinya mendemonstrasikan huruf timbul. Barlow untuk body karena satu keluarga dan terbaca di ukuran kecil. Label spesifikasi uppercase 11px tracking 0.08em hanya dipakai sebagai label data spec sheet (UKURAN, BAHAN, WILAYAH), bukan dekorasi. Tidak ada monospace.
- R-07 PASS: tidak ada grid latar, blueprint, atau dot pattern. Motif penggaris adalah garis pemisah section dan garis bawah hero, bukan wallpaper latar; alasannya tertulis di DESIGN.md dan komentar CSS.
- R-08 PASS: tidak ada panah dekoratif pada tombol. Grep dist untuk karakter panah: 0 hasil. CTA memakai kata kerja spesifik tanpa panah.
- R-09 PASS: tidak ada badge kapsul dan tidak ada eyebrow pill di atas H1. Label spesifikasi adalah teks label data tanpa kapsul, border, atau glow.
- R-10 PASS: tidak ada glassmorphism sama sekali (0 backdrop-filter).
- R-12 PASS: satu shadow saja, pada panel sign hero, alasannya: papan nama yang terpasang di dinding memang menjatuhkan bayangan (DESIGN.md). Komponen lain tanpa shadow; hierarki dari garis, blok warna, dan ukuran huruf.
- R-13 PASS: glow hanya di satu tempat, huruf menyala "TALENTA" di hero, karena produknya sendiri (huruf timbul LED) yang menyala; itu demo produk, bukan dekorasi. Flicker sekali saat load, mati di reduced-motion. Tidak ada glow di tombol, kartu, badge, atau latar.
- R-14 PASS: tidak ada kartu fitur seragam. Layanan tampil sebagai indeks bernomor bergaris, proyek sebagai ledger editorial, wilayah sebagai tabel, harga sebagai lembar ukur. Alasan hierarki: format mengikuti isi (daftar pekerjaan bengkel, catatan proyek, data mobilisasi, worksheet).
- R-19 PASS: animasi hanya dua: flicker huruf hero sekali saat load (tujuan: menunjukkan produk menyala seperti neon box sungguhan saat dinyalakan) dan state hover/active tombol. Sesuai MOTION 1. Tidak ada fade-up massal, floating, atau bounce.
- R-22 PASS: tidak ada ilustrasi generik. Visual satu-satunya adalah demo huruf menyala berbasis teks dan slot foto jujur menunggu foto proyek asli.

## Block 3: Liveliness (semua jawaban "ya")

- Dial eksplisit: ya, ENERGY 2 / RHYTHM 3 / MOTION 1 dari DESIGN.md, dinyatakan di Design Read.
- Konsisten dengan dial: ya. RHYTHM 3 terwujud: hero asimetris dengan panel sign, strip spesifikasi bergaris, indeks bernomor, ledger proyek, langkah bengkel, tabel wilayah, blok kontak papan nama. ENERGY 2: judul condensed besar percaya diri tanpa berteriak. MOTION 1: hover dan satu momen cahaya hero.
- Satu titik fokus per layar: ya. Hero: H1 dan panel huruf menyala. Halaman layanan: lembar spesifikasi. Proyek: nama klien besar per entri ledger.
- Whitespace struktural: ya, ruang memisahkan section dan baris bergaris memberi ritme; tidak ada section yang dipadatkan demi template.
- Satu aksen disengaja: ya, copper dipakai hemat untuk garis penggaris, tepi nomor, underline, dan tepi glow; tidak nol, tidak di mana-mana.
- Motif identitas: ya, penggaris ukur copper berulang sebagai pemisah section, garis bawah hero, dan tepi slot foto; ditambah suara tipografi condensed huruf signage.
- Design Read dinyatakan sebelum generasi: ya, tertulis di kepala laporan ini dan di DESIGN.md.

## Block 4: Craftsmanship & Quality Locks (semua jawaban "tidak")

- C-1 PASS: tidak ada keputusan yang alasannya "default AI". Alasan tertulis di DESIGN.md dan komentar CSS Layout.astro.
- C-2 PASS: tidak ada elemen interaktif mati (bukti R-26).
- C-3 PASS: setiap section melayani isi: indeks layanan, ledger proyek, tabel mobilisasi, lembar ukur harga, langkah bengkel. Tidak ada section pengisi template (tidak ada testimoni karangan, tidak ada logo bar).
- C-4 PASS: UI utuh di breakpoint mobile (grid runtuh, tabel scroll horizontal terkendali), tanpa mouse (fokus terlihat), dan di keadaan kosong (slot foto jujur, formulir selalu menghasilkan pesan).
- C-5 PASS: tidak ada testimoni, statistik, atau klaim karangan (bukti R-17, R-18, R-36).
- R-05 PASS: bukan template AI. Tidak ada hero + kartu seragam, tidak ada "how it works 3 langkah" berikon bulat (proses 5 langkah bengkel bergaris bernomor), tidak ada bento, tidak ada terminal palsu, tidak ada 3 kolom harga, tidak ada trusted-by logo bar, footer bukan 4 kolom template melainkan papan nama bengkel dengan satu baris tautan. Ritme section bervariasi sesuai RHYTHM 3.
- R-11 PASS: radius konsisten 2px (sudut plat potong). Satu-satunya pill adalah tombol WhatsApp melayang, alasannya tertulis: affordance chat. Terverifikasi: 1 kemunculan border-radius 999px di CSS ter-build, pada .wa-float.
- R-15 PASS: CTA spesifik: "Minta penawaran via WhatsApp", "Kirim spesifikasi ke WhatsApp owner", "Spesifikasi Neon Box", "Baca 10 studi kasus proyek", "Tanya owner via WhatsApp". Tidak ada Get Started atau Learn More (grep dist bersih).
- R-16 PASS: tidak ada buzzword (grep dist untuk seamless, revolutionary, AI powered, cutting edge, next generation: 0 hasil). Bahasa spesifik dan terukur.
- R-20 PASS: identitas kuat. Jika logo diganti, desain tetap terasa milik bengkel signage: huruf condensed seperti lettering toko Indonesia, motif penggaris ukur, panel huruf menyala, palet teal-copper-krem dari Ma, format spec sheet dan ledger.
- R-21 PASS: tema terang krem dipilih dari palet brand Ma, bukan default gelap "tech". Panel teal gelap hanya pada header, panel sign, blok kontak, dan footer sebagai permukaan brand. Tidak ada toggle yang dijanjikan lalu ditunda.
- R-29 PASS: palet aktif 3 warna inti (teal, tan, krem) + 1 aksen (copper), sesuai palet Ma. Netral ink dan muted adalah turunan teal untuk teks.
- R-30 PASS: tidak meniru produk populer mana pun. Komposisi workshop-editorial berasal dari DESIGN.md proyek ini.
- R-31 PASS: alasan satu baris per keputusan besar tertulis di DESIGN.md dan komentar CSS: warna (cat rangka signage saat senja, tepi plat terpotong), tipografi (huruf condensed adalah lettering signage Indonesia), motif (signage dijual per sentimeter), radius (sudut plat potong hampir siku), shadow tunggal (papan terpasang menjatuhkan bayangan), glow tunggal (produknya yang menyala), tanpa kartu (daftar pekerjaan bengkel memakai baris bergaris), tanpa ilustrasi (foto proyek asli menyusul, slot jujur).

## SEO yang dipertahankan

URL, struktur halaman, canonical https://talentaneonbox.vercel.app (terverifikasi di dist), sitemap (26 URL), robots.txt, schema JSON-LD valid di 27 halaman, satu H1 per halaman, title unik 27 dari 27, paragraf pembuka tiap halaman tetap menjawab langsung. Title dan meta mempertahankan substansi; pemisah em dash diganti titik dua sesuai R-02.

## Catatan jujur

- Angka performa (Lighthouse, Web Vitals) tidak diukur dalam sesi ini.
- Klik-through diverifikasi lewat preview HTTP dan crawl dist, bukan klik manual di browser fisik.
- Foto proyek asli masih menunggu ekspor dari Canva; slotnya berlabel jujur dan ruangnya sudah dicadangkan dengan aspect-ratio.

---

# Putaran Revisi Pemilik, 13 Desember 2026 (malam)

Revisi besar atas arahan Ma: hero 3D interaktif, logo resmi TDK, jam mengikuti Google Maps, posisi "murah berkualitas", carousel proyek, bagian klien dan ulasan Google asli, dua layanan baru, penggabungan wilayah Banten, dan penyesuaian FAQ harga. Design Read tetap: workshop-editorial, dial ENERGY 2 / RHYTHM 3 / MOTION 1, dengan satu pengecualian gerak yang disengaja: simulasi 3D hero adalah demo produk (signage menyala adalah produknya), bukan dekorasi.

Verifikasi putaran ini: `npm run build` sukses (29 halaman). Preview lokal: /, /layanan/, /layanan/huruf-timbul-akrilik/, /layanan/huruf-timbul-galvanis/, /wilayah/banten/, /wilayah/, /harga/, /proyek/ semua 200. Pemeriksaan dist: 0 file berisi "09.00", "24 ulasan", "terpencil", "mitra terpilih", "Banten Selatan", "banten-selatan", "09:00", "Cara kerja bengkel", dan 0 karakter em dash. Satu H1 dan title unik di 29 dari 29 halaman, canonical di semua halaman. vercel.json valid (redirect permanen /wilayah/banten-selatan dan /wilayah/banten-selatan/ ke /wilayah/banten/).

## Block 1: Hard Gate

- R-02 PASS: grep em dash atas dist = 0 file.
- R-03 PASS: carousel memakai viewport overflow hidden dan slide 100% lebar; hero 3D memakai aspect-ratio tetap (16/10, 4/3 mobile) tanpa layout shift; grid klien dan ulasan runtuh ke satu kolom di bawah 760px; tombol toggle dan carousel min-height 44px.
- R-17 PASS: angka yang ditampilkan berasal dari sumber nyata: rating Google 4.8 (tanpa jumlah ulasan, sesuai arahan Ma), tahun 2008, dan 1.000+ klien dari pernyataan Ma. Tidak ada statistik karangan.
- R-18 PASS: ulasan yang ditampilkan adalah ulasan Google asli dari listing Maps (enam kutipan persis, rating 5, nama dan label waktu apa adanya, ditautkan ke Google Maps). Ulasan akun owner sendiri tidak ditampilkan. Tidak ada avatar atau nama karangan.
- R-23 PASS: logo memakai aset resmi dari Ma (logo-tdk.png transparan, ikon 192/512, apple-touch-icon). Simulasi 3D adalah demo produk yang diminta pemilik, bukan aset identitas karangan. Foto proyek tetap slot berlabel jujur.
- R-24 PASS: nav tidak berubah dan semua tujuan ada. Tautan wilayah lama /wilayah/banten-selatan/ diganti /wilayah/banten/ di seluruh tautan internal, ditambah redirect permanen di vercel.json untuk URL lama.
- R-25 PASS: tombol WhatsApp hijau #25D366 dengan teks #0B3D2E = 6.15:1; keadaan hover #1EBE5D = 4.98:1; bintang copper gelap di krem = 5.15:1. Kontras lain tidak berubah dari putaran sebelumnya.
- R-26 PASS: toggle 3D mengubah keadaan scene (aria-pressed berganti, live region mengumumkan); carousel sebelumnya/berikutnya/indikator/geser/panah keyboard mengubah slide dan penghitung; semua CTA WhatsApp menuju wa.me/62818767999 dengan ikon resmi; estimator dan formulir kontak tetap menyusun pesan WhatsApp.
- R-27 PASS: keadaan kosong jujur: slot foto berlabel, bagian ulasan hanya tampil bila data ulasan berisi. Keadaan gagal WebGL ditangani panel statis menyala dengan pesan jujur. Loading 3D tidak memblokir teks: panel statis tampil lebih dulu.
- R-28 PASS: FAQ harga diganti pertanyaan nyata pelanggan ("Bagaimana cara mendapatkan detail harga dari kebutuhan saya?") dengan jawaban langkah kontak WhatsApp. Pertanyaan pajak reklame di FAQ harga dihapus sesuai arahan pemilik; panduan izin dan pajak tetap sebagai artikel terpisah.
- R-32 PASS: toggle dan carousel adalah button native, dapat dioperasikan Tab/Enter/Space, carousel juga menerima ArrowLeft/ArrowRight saat fokus di dalamnya. Indikator fokus global tetap berlaku. Canvas tidak memerangkap keyboard.
- R-33 PASS: seluruh perubahan ditulis di source Astro. Transformasi massal tombol WhatsApp dilakukan sekali lalu diverifikasi per file (14 tombol btn-wa terverifikasi di source dan dist).
- R-34 PASS: tidak ada toggle tema. Toggle hero adalah keadaan signage, bukan tema situs.
- R-35 PASS: build dijalankan sukses; preview lokal 8 halaman uji 200; toggle 3D dan carousel diverifikasi lewat inspeksi kode hasil build (canvas data-hero-sign, dua tombol keadaan, chunk three terpisah sebagai lazy import, handler carousel dan penghitung ada di dist). Browser fisik tidak tersedia di sesi ini, jadi keseimbangan cahaya 3D belum terverifikasi visual dan dinyatakan apa adanya.
- R-36 PASS: klaim "murah berkualitas", "penawaran terbaik", "tahan lama", dan "1.000+ klien" adalah kata-kata pemilik sendiri. Rating 4.8 dan enam ulasan berasal dari listing Google Maps asli.
- R-37 PASS: DESIGN.md tetap menjadi arah; revisi ini mengikuti arahan eksplisit pemilik (logo resmi, palet yang sama, posisi murah berkualitas). Warna hijau WhatsApp pada CTA adalah identitas kanal yang diminta pemilik, alasan tertulis di CSS.
- R-38 PASS: tidak ada konten karangan baru. Dua layanan baru (huruf timbul akrilik dan galvanis) ditulis faktual umum tanpa angka teknis karangan. Ulasan adalah kutipan asli. Wilayah Banten digabung apa adanya dengan bukti proyek yang sama.
- R-39 PASS: canvas role="img" dengan aria-label yang berganti mengikuti keadaan dan teks sr-only penjelasan perbandingan; tombol toggle aria-pressed; carousel aria-roledescription slide, indikator aria-label per studi kasus, penghitung aria-live polite; bintang ulasan role="img" aria-label rating; logo dekoratif alt kosong karena wordmark teks di sampingnya memberi nama; ikon WhatsApp aria-hidden dengan teks tombol terlihat. Gerak berhenti di prefers-reduced-motion (3D satu frame statis, transisi carousel dimatikan). lang, title unik, landmark, satu h1 tetap terverifikasi.
- R-40 PASS: gambar logo dan ikon punya width/height eksplisit. Three.js dimuat malas lewat dynamic import saat hero masuk viewport (chunk terpisah di dist/_astro, sekitar 195 KB gzip JS + font 22 KB gzip), tidak memblokir teks hero yang tetap HTML. Canvas dirender hanya saat terlihat. Angka performa: tidak diukur, tidak dilaporkan.

## Block 2: Purpose-Gate

- R-01 PASS: glow hanya pada signage 3D di hero, karena produknya sendiri yang menyala. Tidak ada gradien dekoratif baru; tumpahan cahaya trotoar adalah simulasi cahaya signage.
- R-04 PASS: ikon satu-satunya adalah glyph WhatsApp resmi pada CTA WhatsApp, relevan langsung dengan aksinya. Bintang ulasan adalah penanda rating Google yang nyata.
- R-06 PASS: Barlow Condensed + Barlow tetap, alasan sama seperti DESIGN.md.
- R-07 PASS: tidak ada pola latar baru. Motif penggaris ukur tetap satu-satunya tekstur, dengan alasan yang sama.
- R-08 PASS: tidak ada panah dekoratif baru. Tombol carousel berlabel teks "Sebelumnya/Berikutnya".
- R-09 PASS: tidak ada badge atau pill baru. Label "Contoh nyala" adalah keterangan spec pada visual, bukan badge di atas headline.
- R-10/R-12/R-13 PASS: tanpa glassmorphism; bayangan tetap hanya panel hero; glow hanya signage 3D.
- R-14 PASS: studi kasus kini carousel editorial satu slide, bukan grid kartu. Kelompok klien adalah ledger nama teks, ulasan adalah kutipan bergaris; komposisi antar section tetap bervariasi.
- R-19 PASS: gerak baru hanya transisi nyala signage 600ms, drag kamera terbatas, dan geser carousel, semuanya atas permintaan interaksi pengguna. MOTION tetap 1 di luar demo produk hero.
- R-22 PASS: tidak ada ilustrasi generik. Visual hero adalah simulasi produk tiga dimensi, bukan ilustrasi stok.

## Block 3: Liveliness

- Dials eksplisit: ENERGY 2 / RHYTHM 3 / MOTION 1, konsisten. Satu titik fokus per layar: H1 dan signage menyala di hero. Whitespace struktural tetap. Satu aksen disengaja: copper pada garis dan tepi, hijau WhatsApp hanya pada CTA WhatsApp. Motif identitas: penggaris ukur, huruf condensed, dan kini logo TDK resmi emas. Design Read dinyatakan sebelum generasi dan tidak berubah.

## Block 4: Craftsmanship & Quality Locks

- C-1 PASS: keputusan baru punya alasan tertulis: logo resmi untuk identitas, hijau WhatsApp agar CTA dikenali seketika, carousel agar 10 studi kasus terbaca tanpa halaman panjang, penggabungan Banten agar wilayah tidak terpecah, jam 08.00 mengikuti Google Maps agar konsisten dengan listing.
- C-2 PASS: semua elemen interaktif berfungsi (toggle 3D, carousel, formulir, tautan).
- C-3 PASS: section baru (klien, ulasan) ada karena konten nyata pemilik: daftar klien terbukti portofolio dan ulasan Google asli.
- C-4 PASS: fallback WebGL, reduced-motion, mobile 4/3, dan keyboard ditangani. Keseimbangan cahaya 3D belum terverifikasi visual di browser fisik (catatan jujur R-35).
- C-5 PASS: bukti di atas klaim: ulasan asli tertaut, studi kasus nyata, rating 4.8 tanpa jumlah ulasan sesuai arahan pemilik.
- R-05 PASS: struktur bukan template: hero demo produk, indeks bernomor, carousel ledger, kelompok klien, kutipan ulasan, prosedur bergaris, tabel wilayah.
- R-11 PASS: radius 2px konsisten; pill hanya tombol WhatsApp melayang.
- R-15 PASS: CTA spesifik ("Minta penawaran via WhatsApp", "Kirim spesifikasi ke WhatsApp owner").
- R-16 PASS: tidak ada buzzword. Frasa "murah berkualitas" dan "penawaran terbaik" adalah bahasa pemilik yang spesifik untuk pasar UMKM, bukan jargon AI.
- R-20 PASS: identitas menguat: logo TDK resmi, tipografi signage, simulasi fasad malam yang hanya masuk akal untuk bisnis signage.
- R-21 PASS: tema terang krem dengan panel teal malam pada hero adalah pilihan brand; tidak ada dark mode dipaksakan.
- R-29 PASS: palet inti tetap teal, copper, tan, krem; hijau WhatsApp adalah warna kanal CTA, bukan warna palet halaman.
- R-30 PASS: tidak meniru produk populer mana pun.
- R-31 PASS: alasan tiap keputusan besar tertulis di DESIGN.md, komentar CSS, dan laporan ini.

## Putaran 3: Intro fullscreen dan ilustrasi 3D per produk (2026-12-13)

Arahan pemilik: intro fullscreen di beranda (toko malam tanpa signage, saklar dipencet, signage menyala dengan zoom kamera, lalu masuk landing page) dan ilustrasi 3D interaktif untuk setiap produk. DESIGN.md diperbarui: MOTION 2, intro adalah dealt moment utama.

- R-02 PASS: tanpa em dash di teks tampil (0 berkas dist memuat em dash).
- R-17/R-18 PASS: intro hanya di beranda dan tidak mengunci siapa pun: overlay tersembunyi tanpa JavaScript, tombol "Lewati intro" dan Esc selalu tersedia, sekali per sesi (sessionStorage tdk-intro-seen), WebGL gagal berarti intro dilewati otomatis, reduced-motion tanpa zoom dan nyala instan. Konten beranda tetap server-rendered utuh di bawah overlay, jadi SEO dan crawler tidak terpengaruh.
- R-19 PASS (dial diperbarui): gerak baru adalah transisi nyala ±700ms, zoom kamera 1400ms easeInOutCubic, dan perubahan keadaan viewer produk. Semuanya mendemonstrasikan produk dan berhenti di luar viewport; reduced-motion mematikannya.
- R-22 PASS: 11 ilustrasi produk adalah simulasi bentuk dan cahaya produk itu sendiri, berlabel jujur "Ilustrasi 3D interaktif. Bukan foto proyek." Teks pada objek generik (TALENTA, Buka), bukan merek klien.
- R-25 PASS: saklar intro adalah switch aksesibel (role switch, aria-checked) sinkron dengan saklar 3D yang bisa diklik lewat raycast; fokus berpindah ke tombol masuk lalu ke H1; live region mengumumkan keadaan; target sentuh saklar 56px, tombol lain minimal 44px.
- R-26 PASS: Three.js tetap lazy (dynamic import saat intro dibuka atau viewer masuk viewport). Chunk three ±189 KB gzip hanya dimuat saat dibutuhkan; sign-scene ±5,2 KB gzip, ProductViewer ±5,2 KB gzip. Overlay menampilkan latar malam, teks, dan saklar HTML sebelum 3D siap.
- R-35 PASS dengan catatan: build 29 halaman sukses, overlay hanya di dist/index.html, 11 halaman layanan memuat viewer, preview lokal 200 untuk beranda dan halaman layanan contoh. Framing dan keseimbangan cahaya adegan produk belum terverifikasi visual di browser fisik, sama seperti catatan putaran sebelumnya; disarankan cek visual sekali setelah deploy, terutama tabung neon flex dan pantulan stainless.
- C-2 PASS: semua kontrol berfungsi dari kode: saklar HTML dan 3D, tombol masuk, lewati, Esc, putar ulang intro, drag putar terbatas, toggle Nyala/Mati dan Siang/Malam per produk.
- C-4 PASS: fallback panel teks untuk setiap viewer, satu frame statis pada reduced-motion, rasio aspek tetap tanpa layout shift.

## Putaran 4: Frame standar, hero satu layar, klasifikasi neonbox, visual penerapan (2026-12-14)

Arahan pemilik: frame neonbox kotak standar TDK (aluminium silver bergaris dengan siku sudut abu terang, dari foto bengkel), zoom intro membingkai huruf timbul dan neonbox sekaligus, huruf OPEN di pintu, neonbox intro berbentuk logo TDK, hero beranda satu layar penuh, klasifikasi neonbox Kotak/Bulat/Custom plus produk Totem, visual 3D produk sebagai visual penerapan, neon flex diperbaiki, dan deretan canvas produk kecil di beranda.

- R-02 PASS: 0 em dash di dist (33 halaman).
- R-17/R-18 PASS: intro tetap tidak mengunci (lewati, Esc, sekali per sesi, tanpa JS tidak tampil, WebGL gagal dilewati otomatis, reduced-motion tanpa zoom). Hero fullscreen tidak mengunci scroll: petunjuk "Gulir ke bawah" hilang setelah scroll, konten mengalir normal di bawahnya, satu H1 tetap di DOM.
- R-19 PASS: zoom intro kini membingkai huruf timbul fasad dan neonbox custom sekaligus; hitungan framing diverifikasi matematis untuk 16/10 dan portrait (radius zoom sadar aspek, kabut mengikuti radius). Gerak grid produk hanya perubahan keadaan toggle dan drag.
- R-22 PASS: semua visual produk kini penerapan pada konteksnya (fasad toko, kantor pemerintahan generik "KANTOR DINAS", lobi, kafe, gerbang gudang, tepi jalan, jendela kafe, area masuk kawasan untuk totem), berlabel jujur ilustrasi 3D. Frame kotak mengikuti foto referensi pemilik: rel silver bergaris prosedural plus 4 siku sudut abu terang; bulat ring polos; custom tepi silver mengikuti bentuk logo TDK.
- R-25 PASS: kontrol grid tetap tombol aksesibel (target minimal 40px pada mode compact, 44px pada viewer penuh), tautan "Lihat detail" per kartu, aria-label per keadaan dipertahankan.
- R-26 PASS: anggaran konteks WebGL maksimal 6 aktif bersamaan di beranda; viewer dibuat saat masuk zona 400px, di-dispose penuh (loop berhenti, geometri/material/tekstur dilepas, renderer dispose dan forceContextLoss) saat keluar zona 1200px, antre FIFO bila slot penuh. Three.js tetap lazy per viewer.
- R-35 PASS dengan catatan: build 33 halaman sukses; halaman baru neon-box-kotak, neon-box-bulat, neon-box-custom, totem ter-generate dengan title unik dan masuk sitemap; hub neon-box menampilkan 5 tautan bentuk/bahan; grid beranda memuat 14 kartu produk; preview lokal 200 untuk beranda, indeks layanan, hub, 4 halaman baru, neon-flex, dan harga. Neon flex dibangun ulang dari kontur font (CurvePath LineCurve3, titik duplikat dibuang, radius seragam, holes terpisah) plus backing akrilik. Framing visual adegan baru belum terverifikasi di browser fisik; disarankan cek visual sekali sebelum deploy, terutama zoom intro portrait, bentuk custom TDK, dan tabung neon flex.
- C-2 PASS: saklar intro dan 3D, zoom, masuk/lewati/Esc/putar ulang, toggle tiap viewer termasuk 14 kartu grid, drag putar, dan antre konteks berfungsi dari kode hasil build.
- C-4 PASS: fallback teks per viewer termasuk saat konteks di-dispose ("Memuat ilustrasi 3D..." lalu dibuat ulang saat kembali dekat), frame statis reduced-motion, rasio tetap tanpa layout shift.

## Putaran 5: Perbaikan cacat live, one-scroll-scene, neonbox kotak berdesain Ma, header mobile (2026-12-14)

Arahan pemilik menggantikan gerbang intro dan hero lama: beranda menjadi one-scroll-scene (panggung sticky 100dvh dalam kontainer ±400vh; scroll menggerakkan adegan toko melalui fase gelap, menyala dengan zoom, close-up neonbox, lalu panel headline dan CTA; bab berikutnya reveal saat masuk viewport). Neonbox adegan toko menjadi neonbox kotak berframe silver bersiku dengan muka desain kolase unggahan Ma pada kedua sisi. Neonbox custom produk dibangun dari kontur siluet logo resmi hasil tracing alpha (src/data/tdk-shape.ts, 138 titik) dengan muka emas menyala dan tepi silver. Navigasi header mobile menjadi satu baris yang bisa digeser horizontal.

- R-02 PASS: 0 em dash di dist (33 halaman).
- R-17/R-18 PASS: tidak ada lagi gerbang yang memblokir. Panel headline dan CTA ada di DOM sejak awal; tanpa JavaScript panel tampil statis sebagai hero; WebGL gagal menampilkan hero statis; reduced-motion menampilkan adegan menyala statis satu layar tanpa pin panjang. Satu H1 di beranda. Petunjuk "Gulir ke bawah" ada di DOM fase 1 dan hilang mengikuti progres scroll.
- R-19 PASS: gerak utama adalah progres scroll yang menggerakkan nyala signage dan keyframe kamera (zoom membingkai huruf timbul + neonbox, close-up muka kolase, mundur ke lebar). Saklar fase 1 menggeser scroll ke fase menyala. Loop berhenti saat panggung keluar viewport; satu konteks WebGL untuk panggung.
- R-22 PASS: neonbox custom produk kini benar-benar berbentuk logo TDK dari kontur tracing, muka emas emissive, tepi silver, tanpa geometri berpotongan. Neonbox adegan adalah kotak berdesain Ma (tekstur NEONBOX_FACE 16:9 pada kedua muka, muka belakang bercermin agar tidak terbaca terbalik), gelap redup saat mati dan berpendar saat menyala. Huruf OPEN dipindah ke atas kaca pintu (x 3.7, y 2.18) dengan emisi lebih kuat agar tidak tertutup panel fase dan terbaca menyala.
- R-25 PASS: saklar fase 1 adalah switch aksesibel yang sinkron dengan saklar 3D; panel fase crossfade dengan pointer-events hanya saat terlihat; target sentuh menu header mobile minimal 44px; teks fase terbaca AA di atas panel gelap.
- R-26 PASS: antrean grid produk diperbaiki. Penyebab macet sebelumnya: zona pelepasan 1200px lebih besar dari bentang grid sehingga slot 6 kartu pertama tidak pernah bebas. Penjadwal baru memberi slot ke kartu dengan rasio terlihat tertinggi, menggusur kartu aktif yang tidak terlihat atau hanya terlihat seujung, dan klik toggle/sentuhan memicu inisialisasi prioritas. Simulasi scroll perlahan (14 kartu, viewport 807px, termasuk berhenti di tengah grid) lulus: semua kartu render, anggaran 6 konteks tidak terlampaui. Tekstur ribbed frame diperkuat: 8 alur melintasi lebar rel, bump map kontras tinggi terpisah, bumpScale tegas, repeat 1x1.
- R-35 PASS dengan catatan: build 33 halaman sukses; dist memuat panggung scroll-scene, 14 kartu grid, dan CSS nav mobile scroll; preview lokal 200 untuk beranda, neon-box-custom, neon-box-kotak, totem, dan harga. Framing visual scroll-scene, close-up neonbox, dan bentuk custom baru belum terverifikasi di browser fisik; disarankan cek visual sekali setelah deploy pada desktop dan mobile.
- C-2 PASS: saklar scroll-scene dan saklar 3D, progres scroll empat fase, toggle dan drag semua viewer termasuk grid, dan geser menu header mobile berfungsi dari kode hasil build.
- C-4 PASS: fallback statis scroll-scene dan per viewer dipertahankan; panel fase 4 dipadatkan pada viewport pendek (media max-height) agar H1, lead, CTA, dan statistik muat satu layar; tinggi header mobile konsisten (min-height 62px) dan --header-h diukur ulang saat resize.

## Putaran 6: Framing responsif 3D dan polesan visual live (2026-12-14)

Arahan pemilik dari screenshot HP: kartu produk beranda menampilkan adegan tidak terpusat dan terpotong (custom TDK hanya sebagian huruf, akrilik terpotong kanan, beberapa kartu tampak kosong/gelap). Pemeriksaan desktop live menambah lima polesan: silau pada muka kolase close-up, OPEN tertutup kanopi pada kamera tahap tengah, pelat saklar dinding tampak seperti papan kosong, emas custom lebih pucat dari logo header, dan kartu Reklame/Papan Nama lambat render (±16 detik).

Penyebab framing lama: jarak kamera dihitung dari setengah lebar/tinggi tetap pada bidang target (fitHalfW/fitHalfH) sehingga kedalaman objek, geseran target dari pusat produk, dan pencampuran sumbu akibat azimuth/polar tidak terhitung; clamp radius maksimum 17 memotong objek pada aspek sempit (pada portrait 390x844 setengah lebar terlihat hanya 2,55 dari kebutuhan 5,00); target lama bergeser dari pusat produk (misalnya neonbox menonjol target x 1,1 vs produk x 2,9) sehingga produk tidak terpusat; dan muka neonbox menonjol nyaris menyamping terhadap kamera dasar (normal muka azimuth 1,25 dan 1,57 vs kamera 0,42 dan 0,45) sehingga tampak gelap/tipis.

- R-02 PASS: 0 em dash di dist (33 halaman).
- R-19 PASS: framing kini berbasis bounding box fokus per adegan (src/lib/camera-fit.ts): target kamera adalah pusat box produk, radius dihitung dari delapan sudut box pada azimuth/polar dan aspek canvas saat ini dengan margin tepi 8 persen (produk) dan 6 persen (panggung scroll), dihitung ulang setiap penempatan kamera termasuk selama drag dan setelah resize/rotasi. Pengukuran stage memakai getBoundingClientRect agar aspek kamera sama dengan aspek visual. Tidak ada clamp radius yang memotong objek.
- R-22 PASS: orientasi neonbox menonjol diperbaiki agar mukanya terbaca (kotak diputar 1,07 rad dengan kamera dasar 0,55; bulat grup diputar -0,5 rad dengan kamera dasar 0,6). Emas neonbox custom diperkaya (warna dasar 0xc9922e, emisi 0xffb84d pada intensitas 1,05) mendekati emas logo header tanpa tercuci tone mapping. Muka kolase close-up tidak lagi silau: roughness muka 0,58, emisi 1,05, cahaya titik neonbox dijauhkan ke (5.7, 3.9, 3.4) dan dilembutkan ke 3,2, cahaya signage 12. Huruf OPEN kini digantung di bawah tepi depan kanopi (3.7, 2.42, 1.5) dengan dua batang gantungan, sehingga garis pandang kamera tahap tengah dan akhir tidak menembus slab kanopi. Saklar dinding dibuat terbaca sebagai saklar: pelat kecil abu terang berbingkai gelap, ceruk gelap, tuas besar kontras berujung terang, titik indikator menyala saat nyala, dan empat sekrup sudut.
- R-25 PASS: kontrol tidak berubah secara aksesibilitas; drag berputar relatif terhadap azimuth dasar adegan (azHome ±0,6) agar rentang putar seimbang pada adegan berazimuth dasar besar.
- R-26 PASS: antrean kartu dipercepat. Zona prefetch diperbesar ke 900px, kartu yang benar-benar terlihat otomatis prioritas dan boleh menggusur kartu aktif berasio terlihat terendah (di bawah rasio kandidat atau di bawah 0,35), dan font 3D kini di-cache bersama antar viewer (satu unduhan per halaman). Anggaran 6 konteks WebGL tetap dijaga.
- R-35 PASS dengan catatan: build 33 halaman sukses; preview lokal 200 untuk beranda, neon-box-custom, neon-box-kotak, reklame, papan-nama, dan totem. Uji numerik framing (node, modul camera-fit hasil kompilasi type-strip): 13 adegan produk x 6 aspek (170x128, 340x255, 800x600, 16/10, 390x844, 3/4) x 9 pose kamera (azimuth dasar dan ±0,6, polar 1,05/1,3/1,52) menghasilkan 0 kegagalan dengan NDC terburuk 0,920 pada batas 0,92; radius kartu 170x128 berkisar 8,7 sampai 14,1. Panggung scroll: 5 fase (termasuk interpolasi tengah) x 6 aspek x 3 offset drag menghasilkan 0 kegagalan, NDC terburuk 0,940 pada batas 0,94; radius portrait 390x844 adalah lebar 36,7, zoom 36,0, close-up 10,3, jadi signage utama utuh dan terpusat pada fase zoom dan close-up mobile portrait. Framing visual tetap disarankan dicek sekali di browser fisik setelah deploy, terutama kartu grid di HP dan close-up kolase.
- C-2 PASS: toggle, drag, saklar scroll-scene dan saklar 3D, serta progres scroll berfungsi dari kode hasil build; radius mengikuti drag sehingga objek tidak keluar bingkai saat diputar.
- C-4 PASS: fallback teks per viewer dan hero statis scroll-scene dipertahankan; keadaan awal kartu tetap menyala (stateTarget 1) sehingga produk berpendar terbaca pada ukuran kecil; resize dengan ukuran stage nol kini mencoba lagi pada frame berikutnya alih-alih terjebak pada aspek awal.

## Putaran 7: Sembilan adegan produk di panggung scroll, foto asli portofolio, perbaikan visual viewer (2026-12-14)

Arahan pemilik: sembilan foto proyek asli (totem BPJS Ketenagakerjaan Serang, papan nama DAP, Golden Break, Klinik Gigi Widjaja, Hannochs, PT Deep Digital Development, Duren Story, Jonathan Dental, Raja Photo Studio) menjadi acuan sembilan adegan 3D baru di intro scroll-scene dan foto portofolio asli. Nama standar yang diadopsi: "Papan Nama Praktik" untuk papan tiang klinik/praktik dan "Branding Toko" untuk branding fasad menyeluruh. Pemeriksaan visual live menambah empat perbaikan: huruf ujung terpotong pada kartu huruf timbul, muka neon box bulat terbaca cermin, emas custom tercuci saat menyala, dan OPEN tertutup sudut neonbox pada tahap akhir.

- R-02 PASS: 0 em dash di dist (34 halaman).
- R-17/R-18 PASS: panggung diperpanjang menjadi garis waktu 13 fase (kontainer 1500vh) tanpa mengunci: H1 dan CTA tetap di DOM sejak awal; tanpa JavaScript panel headline tampil statis; WebGL gagal menampilkan hero statis; reduced-motion menampilkan adegan toko menyala statis satu layar lalu adegan produk tampil sebagai bagian grid biasa tanpa pin panjang. Tautan "Lihat detail" tiap panel produk hanya bisa difokus saat fasenya aktif (visibility hidden di luar jendelanya).
- R-19 PASS: satu renderer untuk seluruh panggung; sembilan adegan produk dibangun lazy per fase dan ditoggle visibilitasnya; kamera terbang antar adegan dengan keyframe box camera-fit (margin 6%), warna latar dan kabut berinterpolasi mengikuti perjalanan, cahaya tiap adegan meramp naik saat fasenya masuk. Indikator fase (penghitung 01/13 dan 13 titik tombol) menunjukkan progres dan bisa menggulir ke fase terkait; live region mengumumkan pergantian fase produk; aria-label canvas mengikuti fase aktif. Loop tetap berhenti saat panggung keluar viewport.
- R-22 PASS: sembilan adegan mengikuti motif dan komposisi foto referensi dengan teks merek generik (totem hijau Kanwil Banten, papan dua bagian hijau-putih dengan lampu sorot, huruf kuning dua baris + maskot lingkaran di fasad biru, papan praktik empat bidang di tiang trotoar, branding toko pita atas + rolling door, logo dua warna + huruf timbul di dinding kayu lobi, neonbox gelembung hijau, neonbox bulat muka putih lingkaran merah terpasang di fasad, huruf merah + neonbox kuning melengkung interior studio). Adegan tetap berlabel ilustrasi, bukan foto proyek. Foto asli Ma kini tampil di carousel beranda dan halaman proyek untuk 9 kasus (BPJS Ketenagakerjaan wilayah Serang; tujuh kasus baru tanpa wilayah karena tidak terbaca dari foto); 9 kasus lama tetap berlabel jujur "Foto proyek menyusul". Total 18 studi kasus.
- R-25 PASS: taksonomi baru Branding Toko (halaman /layanan/branding-toko/ dengan spec sheet faktual tanpa angka karangan dan viewer adegan branding toko) dan subtopik Papan nama praktik di halaman papan-nama; grid beranda 15 kartu; estimator harga menambah opsi Branding toko dan Papan nama praktik; daftar klien beranda menambah Golden Break, Klinik Gigi Widjaja, Hannochs, PT Deep Digital Development, Duren Story, Jonathan Dental, Raja Photo Studio.
- R-26 PASS: perbaikan visual viewer terukur. Framing huruf lebar: margin per adegan 14% dan box fokus dihitung dari metrik glyph helvetiker sebenarnya (gw TALENTA 4,188, KANTOR DINAS 6,958, tinggi kapital 0,709, kedalaman ekstrusi terskala 0,35-0,49); uji numerik kelima adegan huruf pada aspek 4/3, 3/4, 16/10 dan pose az dasar ±0,6, pol 1,05/1,3/1,52: |NDC| sudut box huruf terburuk 0,584 (batas 0,86). Muka neon box bulat dibangun dari dua CircleGeometry (cap silinder bertekstur yang mencerminkan teks dihilangkan); muka belakang diputar PI dengan tekstur normal sehingga kedua muka terbaca benar, pola yang sama diterapkan pada muka belakang neonbox kotak panggung dan panel praktik. Emas custom diperkaya dan dilembutkan (dasar 0xb97e1e, emisi 0xffa028 intensitas 0,6, point light 5 di z 3,4) agar tetap emas jenuh tanpa hotspot putih. Huruf OPEN digeser ke x 3,3 agar tidak tertutup sudut neonbox dari kamera samping tahap akhir.
- R-35 PASS dengan catatan: build 34 halaman sukses; sitemap memuat /layanan/branding-toko/; dist beranda memuat 13 panel fase, indikator, 15 kartu grid, dan 9 foto asli (9 juga di halaman proyek). Uji numerik framing sembilan adegan panggung (aspek 16/10, 4/3, 390x844, 3/4; az dasar dan ±0,18/±0,35): 0 kegagalan, |NDC| terburuk 0,940 pada batas 0,94. Framing dan keterbacaan visual sembilan adegan baru belum terverifikasi di browser fisik; disarankan cek visual sekali setelah deploy, terutama adegan siang (papan nama + lampu, huruf akrilik, papan praktik) dan teks melingkar neonbox bulat.
- C-2 PASS: progres scroll 13 fase, saklar fase 1 menggulir ke fase menyala, titik indikator menggulir ke fase terkait, toggle dan drag viewer termasuk kartu branding-toko berfungsi dari kode hasil build.
- C-4 PASS: fallback statis scroll-scene dan per viewer dipertahankan; panel produk dan indikator tersembunyi pada mode reduced/gagal sehingga konten tetap terbaca sebagai hero statis plus grid produk.
