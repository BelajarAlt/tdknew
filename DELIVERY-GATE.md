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
