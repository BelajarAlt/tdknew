#!/usr/bin/env python3
"""Putaran 18: add /panduan/cara-menghitung-neon-box/ guide to guides.ts."""
from pathlib import Path

P = Path('/home/hatch/workspace/talenta-website/src/data/guides.ts')
src = P.read_text()

GUIDE = """
  {
    slug: 'cara-menghitung-neon-box',
    title: 'Cara Menghitung Kebutuhan Neon Box dan Signage',
    description:
      'Panduan menghitung kebutuhan neon box dan signage: faktor ukuran, bahan, lampu, struktur, pemasangan, informasi untuk penawaran, dan checklist membandingkan penawaran.',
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
"""

marker = "  {\n    slug: 'memilih-neon-box-akrilik-vs-flexi',"
assert marker in src and 'cara-menghitung-neon-box' not in src
src = src.replace(marker, GUIDE.strip() + "\n" + marker, 1)
P.write_text(src)
print('guide added')
