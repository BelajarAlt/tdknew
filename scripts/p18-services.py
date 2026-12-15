#!/usr/bin/env python3
"""Putaran 18: add answer-first paragraphs, deep sections, and gallery
examples to services.ts. Idempotent-ish: skips if 'answer:' present."""
import re
from pathlib import Path

P = Path('/home/hatch/workspace/talenta-website/src/data/services.ts')
src = P.read_text()

# 1) extend interface
src = src.replace(
    "  hub?: { slug: string; label: string; desc: string }[];",
    "  hub?: { slug: string; label: string; desc: string }[];\n"
    "  // Jawaban langsung pembuka (AEO): satu paragraf yang menjawab\n"
    "  // pertanyaan inti halaman ini sebelum uraian panjang.\n"
    "  answer?: string;\n"
    "  // Uraian mendalam Putaran 18: bahan, ukuran, pemasangan, perawatan.\n"
    "  deep?: { heading: string; body: string[] }[];\n"
    "  // Contoh pengerjaan nyata dari galeri untuk layanan ini.\n"
    "  examples?: { label: string; href: string; note: string }[];")

ANSWERS = {
 'neon-box': 'Singkatnya: neon box adalah papan nama bercahaya dari dalam yang membuat usaha Anda terbaca siang dan malam. Talenta membuat tiga bentuk, Kotak, Bulat, dan Custom mengikuti logo, dengan muka akrilik atau flexi dan lampu LED di dalamnya. Harga tidak kami pajang per meter karena ditentukan ukuran, bahan, bentuk, dan lokasi pasang; penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi Anda jelas.',
 'neon-box-kotak': 'Singkatnya: neon box kotak adalah bentuk klasik persegi atau persegi panjang yang mengikuti lebar fasad, paling umum untuk papan nama toko. Talenta memakainya dengan frame profil aluminium silver bersiku sudut, muka akrilik atau flexi, satu atau dua sisi. Penawaran tertulis disampaikan owner lewat WhatsApp setelah ukuran dan lokasi jelas.',
 'neon-box-bulat': 'Singkatnya: neon box bulat adalah lingkaran dua sisi yang menonjol tegak lurus fasad sehingga terbaca dari dua arah jalan. Bentuk ini unggul untuk fasad sempit dan usaha yang mengandalkan pelanggan lewat. Penawaran tertulis disampaikan owner lewat WhatsApp setelah ukuran dan titik pasang jelas.',
 'neon-box-custom': 'Singkatnya: neon box custom adalah neon box bebas bentuk yang tepinya mengikuti logo atau karakter brand Anda, misalnya gelembung percakapan, mahkota, atau siluet produk. Bentuknya dipotong mengikuti desain, bukan kotak standar. Penawaran tertulis disampaikan owner lewat WhatsApp setelah desain dan ukuran jelas.',
 'neon-box-akrilik': 'Singkatnya: neon box akrilik memakai muka lembaran akrilik sehingga tampilannya rapi dan premium, cocok untuk logo detail dan ukuran kecil sampai menengah. Cahaya LED menyebar merata lewat akrilik susu tanpa bintik lampu. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
 'neon-box-flexi': 'Singkatnya: neon box flexi memakai muka bahan flexi backlit yang dicetak full-color, ekonomis untuk bidang besar dan desain bergambar. Muka flexi bisa diganti bila desain promosi berubah. Penawaran tertulis disampaikan owner lewat WhatsApp setelah ukuran dan desain jelas.',
 'huruf-timbul': 'Singkatnya: huruf timbul adalah huruf tiga dimensi yang dipasang menonjol dari dinding atau fasad, memberi kesan kokoh dan premium yang tidak didapat dari papan datar. Talenta membuatnya dari stainless, akrilik, galvanis, dan versi menyala LED. Penawaran tertulis disampaikan owner lewat WhatsApp setelah teks, ukuran, dan bahan jelas.',
 'huruf-timbul-led': 'Singkatnya: huruf timbul LED adalah huruf tiga dimensi yang menyala, baik dari muka huruf maupun sebagai halo cahaya di belakang huruf. Cocok untuk usaha yang buka malam dan ingin nama brand-nya menjadi titik cahaya di fasad. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
 'huruf-timbul-stainless': 'Singkatnya: huruf timbul stainless adalah huruf timbul berbahan stainless steel dengan finishing mengkilap atau doff, kuat untuk outdoor dan berkesan mewah. Untuk kawasan pesisir dan industri, stainless lebih tahan korosi dibanding bahan lain. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
 'huruf-timbul-akrilik': 'Singkatnya: huruf timbul akrilik adalah huruf tiga dimensi dari akrilik berwarna, ringan, rapi, dan fleksibel untuk logo berwarna dan bentuk custom. Sering dipadukan dengan lampu LED agar menyala di malam hari. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
 'huruf-timbul-galvanis': 'Singkatnya: huruf timbul galvanis adalah huruf timbul dari plat galvanis yang dicat, kuat dan ekonomis untuk ukuran besar seperti nama gedung, gerbang, dan kawasan. Finishing catnya bisa mengikuti warna brand. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
 'reklame': 'Singkatnya: reklame adalah media promosi luar ruang seperti billboard, baliho, dan papan promosi di tepi jalan atau di atas gedung. Talenta mengerjakan struktur, muka, dan pemasangannya, termasuk pengurusan pajak reklame bila termasuk lingkup pekerjaan. Penawaran tertulis disampaikan owner lewat WhatsApp setelah ukuran dan lokasi jelas.',
 'papan-nama': 'Singkatnya: papan nama adalah penanda identitas usaha atau instansi, dari papan fasad toko sampai papan nama praktik dan papan instansi. Talenta membuatnya dengan bahan dan struktur mengikuti titik pasang, dengan atau tanpa lampu sorot. Penawaran tertulis disampaikan owner lewat WhatsApp setelah spesifikasi jelas.',
 'neon-flex': 'Singkatnya: neon flex adalah selang LED fleksibel yang dibentuk menjadi tulisan atau garis cahaya, memberi kesan neon modern untuk kafe, studio, dan interior. Bentuknya mengikuti desain tulisan yang Anda inginkan. Penawaran tertulis disampaikan owner lewat WhatsApp setelah desain dan ukuran jelas.',
 'totem': 'Singkatnya: totem sign adalah papan nama tegak berdiri sendiri di area masuk gedung, kawasan, atau tepi jalan, berfungsi sebagai penanda dari kejauhan sekaligus penunjuk arah. Talenta membangun struktur dan mukanya mengikuti identitas lokasi Anda. Penawaran tertulis disampaikan owner lewat WhatsApp setelah lokasi dan ukuran jelas.',
 'branding-toko': 'Singkatnya: branding toko adalah penataan tampilan fasad toko secara menyeluruh, papan nama, neon box, stiker kaca, dan rolling door, agar toko terlihat satu kesatuan brand. Talenta mengerjakannya untuk toko tunggal sampai jaringan gerai. Penawaran tertulis disampaikan owner lewat WhatsApp setelah foto fasad dan kebutuhan jelas.',
}

DEEP = {
 'neon-box': [
  {'heading': 'Bahan muka: akrilik atau flexi, dan kapan masing-masing menang', 'body': [
    'Muka akrilik dibuat dari lembaran akrilik susu yang diberi tulisan cutting sticker atau print, lalu diterangi LED dari dalam. Karena permukaannya kaku dan rata, cahaya menyebar halus dan huruf kecil tetap tajam. Akrilik adalah pilihan utama untuk klinik, apotek, salon, kantor, dan outlet franchise yang mengutamakan kerapian dari jarak dekat. Kelemahannya muncul pada bidang sangat lebar: lembaran akrilik punya batas ukuran dan sambungan panel bisa terlihat bila dipaksakan.',
    'Muka flexi memakai bahan flexi backlit yang dicetak digital lalu dibentangkan pada rangka dengan penarik. Keunggulannya adalah gambar full-color, foto produk, gradasi, dan bidang lebar tanpa sambungan mencolok. Untuk papan nama toko selebar fasad ruko, flexi umumnya lebih ekonomis per meter persegi. Kekurangannya, dari jarak sangat dekat tekstur bahan terasa, dan warna cetak bisa memudar lebih cepat di bawah matahari langsung dibanding akrilik berwarna.',
    'Talenta tidak memaksa satu bahan untuk semua. Pada survei dan desain, kami menilai lebar fasad, jarak pandang utama, detail logo, dan rencana ganti desain. Banyak pengerjaan kami memadukan keduanya, misalnya box flexi besar dengan huruf timbul akrilik di atasnya agar nama brand tetap berdimensi. Perbandingan lengkapnya kami tulis di panduan memilih neon box akrilik vs flexi.']},
  {'heading': 'Ukuran dan keterbacaan: aturan praktis sebelum memesan', 'body': [
    'Kesalahan paling umum adalah memesan neon box terlalu kecil untuk jarak pandang jalannya. Sebagai patokan kasar, tinggi huruf sekitar 10 cm terbaca nyaman dari jarak kurang lebih 30 meter, dan kebutuhan tinggi huruf naik seiring jarak. Jalan dua arah dengan kendaraan bergerak cepat membutuhkan huruf lebih besar dan kontras lebih kuat dibanding gang perumahan.',
    'Selain ukuran, kontras warna menentukan keterbacaan malam. Tulisan terang di atas latar gelap, atau sebaliknya, terbaca jauh lebih baik daripada kombinasi warna sebanding. Pada neon box menyala, pastikan cahaya merata: bintik lampu dan bayangan rangka yang terlihat dari luar adalah tanda jarak LED dan difusi muka tidak dihitung dengan benar.',
    'Bentuk juga mengikuti konteks. Fasad lebar cocok dengan kotak penuh. Fasad sempit di deretan ruko lebih efektif memakai bulat atau kotak dua sisi yang menonjol tegak lurus, karena pengendara membaca dari samping sebelum tiba di depan toko. Custom dipilih bila bentuk logo Anda sendiri yang ingin menjadi penanda, seperti gelembung Duren Story atau mahkota Raja Photo Studio yang bisa Anda lihat di galeri pengerjaan kami.']},
  {'heading': 'Rangka, lampu, dan pemasangan: bagian yang menentukan awet', 'body': [
    'Neon box yang awet ditentukan tiga hal yang tidak terlihat dari foto jadi: rangka, kelistrikan, dan cara pasang. Rangka Talenta untuk bentuk kotak memakai profil aluminium silver dengan siku sudut, sehingga tepi box rapi dan tidak mudah melengkung. Untuk box besar dan dua sisi, struktur dalam diperkuat mengikuti bentang dan beban angin lokasi.',
    'Lampu memakai modul LED dengan adaptor yang sesuai beban, disusun agar cahaya merata dan tidak ada titik gelap. Kelistrikan yang asal-asalan adalah penyebab neon box cepat redup sebelah atau mati total; karena itu penawaran kami menyebut spesifikasi lampu dan adaptornya, bukan sekadar "lampu LED".',
    'Pemasangan mempertimbangkan permukaan dinding, ketinggian, akses scaffolding atau tangga, dan jalur kabel. Untuk lokasi di gedung dan kawasan industri, kami mengikuti ketentuan akses dan jam kerja lokasi. Pengurusan pajak reklame bisa termasuk dalam lingkup pekerjaan sesuai kesepakatan, dan ketentuan garansi pekerjaan disampaikan tertulis pada penawaran.']},
  {'heading': 'Perawatan dan kesalahan yang sering kami temui', 'body': [
    'Perawatan neon box sederhana: bersihkan muka dari debu dan lumut secara berkala, periksa adaptor dan sambungan kabel saat cahaya mulai tidak merata, dan jangan menunggu sampai mati total untuk servis. Muka flexi yang sudah memudar bisa diganti tanpa mengganti rangka, sedangkan akrilik yang retak sebaiknya diganti per panel.',
    'Kesalahan yang sering kami temui di lapangan: ukuran huruf terlalu kecil untuk jalan raya, warna tulisan dan latar kurang kontras, box dua sisi dipasang tanpa perhitungan beban angin, dan adaptor diletakkan di tempat yang terkena air. Semua itu kami antisipasi sejak desain, dan itulah gunanya foto lokasi Anda kirimkan sebelum penawaran: kami bisa menilai titik pasang dan menyarankan ukuran serta bentuk yang benar sejak awal.']},
 ],
 'huruf-timbul': [
  {'heading': 'Memilih bahan huruf timbul: stainless, akrilik, galvanis, atau LED', 'body': [
    'Stainless memberi kesan paling premium dan paling tahan korosi. Finishing mirror mengkilap seperti cermin, sedangkan hairline dan doff lebih tenang. Untuk fasad kantor, hotel, dan gedung di kawasan pesisir Cilegon, stainless adalah pilihan yang kami sarankan karena udara asin mempercepat karat pada bahan lain.',
    'Akrilik unggul pada warna dan bentuk. Huruf bisa berwarna sesuai brand, dipotong mengikuti logo, dan dipadukan dengan LED di dalam huruf atau di belakangnya. Galvanis adalah pilihan kuat dan ekonomis untuk huruf besar: plat galvanis dibentuk lalu dicat, cocok untuk nama gedung, gerbang kawasan, dan huruf di ketinggian yang dibaca dari jauh.',
    'Versi LED bukan bahan tersendiri, melainkan cara menyalakan huruf: cahaya bisa keluar dari muka huruf (frontlit), dari belakang membentuk halo di dinding (backlit), atau keduanya. Halo backlit seperti pada Sagara Lugina Function Hall memberi kesan elegan untuk lobi dan venue, sedangkan frontlit lebih tegas untuk fasad toko malam hari.']},
  {'heading': 'Ukuran huruf, jarak antar huruf, dan ketebalan', 'body': [
    'Huruf timbul yang bagus bukan hanya soal bahan, tetapi proporsi. Tinggi huruf menentukan jarak baca, ketebalan huruf (depth) menentukan seberapa kuat bayangan dan dimensi yang terbentuk, dan jarak antar huruf menentukan apakah nama brand terbaca sebagai satu kata atau tercerai. Huruf terlalu tipis di fasad besar akan terlihat hilang; huruf terlalu tebal di dinding sempit terasa sesak.',
    'Kami menyesuaikan ketebalan dengan ukuran dan titik pasang: huruf interior lobi umumnya lebih tipis dan rapi, huruf fasad gedung lebih tebal agar dimensinya terbaca dari jalan. Logo pendamping huruf juga dihitung proporsinya terhadap teks, seperti logo D pada PT Deep Digital Development yang lebarnya sekitar 0,42 kali lebar teksnya mengikuti foto aslinya.',
    'Untuk teks panjang seperti nama instansi, kami perhatikan pemenggalan baris dan ukuran huruf pendukung agar hierarki bacanya jelas: nama utama terbesar, keterangan di bawahnya lebih kecil, dan tidak ada teks yang keluar dari bidang papan atau dindingnya.']},
  {'heading': 'Pemasangan huruf timbul dan hal yang memengaruhi hasil akhir', 'body': [
    'Huruf timbul dipasang dengan dudukan dan jarak dari dinding yang dihitung: menempel rata untuk kesan bersih, atau diberi jarak (standoff) agar bayangan dan halo cahaya terbentuk. Permukaan dinding menentukan cara pasang: dinding beton, panel ACP, kaca, dan dinding slat kayu masing-masing butuh pengikat yang berbeda.',
    'Untuk huruf menyala, jalur kabel dan posisi adaptor direncanakan agar tidak terlihat dan mudah diservis. Adaptor ditempatkan di titik yang terlindung air dan bisa dijangkau teknisi tanpa membongkar huruf. Hal-hal ini kami sebutkan di penawaran tertulis, termasuk bahan, ketebalan, jenis lampu, dan cara pasangnya.',
    'Perawatannya ringan: lap huruf stainless dan akrilik secara berkala, periksa LED saat ada huruf yang redup, dan cat ulang huruf galvanis bila cat mulai pudar. Karena huruf timbul tidak punya muka besar yang menampung air, risiko kerusakan umumnya lebih kecil dibanding box, asalkan pemasangannya benar sejak awal.']},
 ],
 'papan-nama': [
  {'heading': 'Jenis papan nama dan kapan memakainya', 'body': [
    'Papan nama fasad adalah penanda utama toko dan kantor: bidang datar atau box tipis di atas pintu masuk yang memuat nama usaha. Untuk toko jaringan seperti DAP dan LUXCO, papan fasad dipadukan dengan neon box tiang atau neon box menjorok agar toko terbaca dari dua arah jalan sekaligus.',
    'Papan nama praktik adalah papan tiang untuk dokter, bidan, dan klinik, memuat nama praktik, jadwal, dan penanda dari tepi jalan. Ukurannya lebih ringkas, tetapi keterbacaan nama dan jadwalnya harus jelas dari kendaraan yang melintas pelan.',
    'Papan instansi dan sekolah memuat nama lembaga, lambang, alamat, dan keterangan resmi. Talenta mengerjakan papan seperti ini untuk sekolah negeri, kantor pemerintahan, dan instansi, dengan tata letak mengikuti ketentuan identitas lembaga: lambang di kiri, nama lembaga sebagai teks utama, dan alamat pendukung yang terbaca rapi.']},
  {'heading': 'Bahan dan struktur papan nama yang awet', 'body': [
    'Bahan muka papan nama dipilih mengikuti lokasi dan umur pakai yang diharapkan: ACP dan plat dengan finishing cat atau sticker untuk papan fasad, akrilik untuk papan interior dan praktik, serta bahan cetak outdoor untuk bidang promosi besar. Rangka memakai besi hollow atau aluminium mengikuti bentang dan titik pasang.',
    'Untuk papan tiang, struktur bawah tanah dan ketinggian tiang dihitung mengikuti beban angin dan kondisi tanah. Papan yang dipasang asal-asalan akan miring atau roboh; karena itu survei titik pasang, termasuk melihat kabel dan utilitas di sekitar lokasi, adalah bagian dari proses kami sebelum produksi.',
    'Pencahayaan papan nama bisa berupa lampu sorot dari atas atau bawah, atau tanpa lampu untuk papan yang dibaca siang hari. Papan fasad DAP yang kami kerjakan memakai lampu sorot agar terbaca malam tanpa membuat seluruh papan menyala dari dalam.']},
  {'heading': 'Standing sign: penanda skala kecil yang bisa dipindah', 'body': [
    'Tidak semua kebutuhan penanda harus permanen. Standing sign adalah papan berdiri berkaki yang bisa dipindah mengikuti kebutuhan: papan petunjuk hotel, papan menu kafe, papan promo UMKM, sampai papan larangan di area publik. Contohnya standing sign Le Semar Hotel Karawaci yang kami buat untuk area kolam dan pendopo.',
    'Karena tidak dipasang permanen, standing sign cocok untuk usaha yang menyewa tempat, butuh penanda musiman, atau ingin menguji titik penanda sebelum memasang yang permanen. Bahannya ringan tetapi tetap kokoh, dan mukanya bisa diganti bila pesan promosi berubah.']},
 ],
}

EXAMPLES = {
 'neon-box': [
  {'label': 'DAP: 237 foto pengerjaan jaringan toko HP', 'href': '/galeri/#brand-dap', 'note': 'Neon box tiang dan branding toko di puluhan gerai'},
  {'label': 'Es Teh Indonesia: neon box bulat dan branding gerai', 'href': '/galeri/#brand-es-teh-indonesia', 'note': 'Bentuk bulat dua sisi untuk outlet minuman'},
  {'label': 'Duren Story: neon box custom gelembung', 'href': '/proyek/#duren-story', 'note': 'Bentuk bebas mengikuti karakter brand'},
  {'label': 'Bank Woori Saudara: neon box fasad bank', 'href': '/galeri/#brand-bank-woori-saudara', 'note': 'Neon box kotak menyala malam hari'},
 ],
 'huruf-timbul': [
  {'label': 'Sagara Lugina: huruf stainless halo backlit', 'href': '/proyek/#sagara-lugina-function-hall', 'note': 'Logo dan huruf stainless mirror dengan halo cahaya'},
  {'label': 'PT Deep Digital Development: logo dan huruf lobi', 'href': '/proyek/#pt-deep-digital-development', 'note': 'Huruf silver di dinding slat kayu'},
  {'label': 'Golden Break: huruf akrilik fasad', 'href': '/proyek/#golden-break-billiard-cafe', 'note': 'Huruf bulat gemuk dengan logo maskot'},
  {'label': 'Senayan Garden: huruf stainless kawasan', 'href': '/galeri/#brand-senayan-garden', 'note': 'Huruf stainless di dinding kawasan'},
 ],
 'papan-nama': [
  {'label': 'DAP Alunk Cell: papan nama fasad + neon box', 'href': '/galeri/#brand-dap', 'note': 'Dua pengerjaan dalam satu lokasi'},
  {'label': 'Artha Jaya: billboard dan papan tiang', 'href': '/galeri/#brand-artha-jaya', 'note': 'Papan promosi jaringan supermarket bahan bangunan'},
  {'label': 'SDN Kampung Baru: papan nama gerbang sekolah', 'href': '/proyek/#sdn-kampung-baru', 'note': 'Papan instansi dengan lambang daerah'},
  {'label': 'Le Semar Hotel: standing sign', 'href': '/proyek/#le-semar-hotel', 'note': 'Penanda skala kecil yang bisa dipindah'},
 ],
}

def ts_str(s):
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"

def insert_after_intro(src, slug, answer):
    # find the service block by slug, then its intro: '...',  (single-quoted, may span lines)
    pat = re.compile(r"(slug: '" + re.escape(slug) + r"',.*?intro:\s*'(?:[^'\\]|\\.)*',)", re.S)
    m = pat.search(src)
    if not m:
        print('NO INTRO', slug); return src
    if 'answer:' in src[m.start():m.start()+4000].split('what:')[0]:
        return src
    return src[:m.end(1)] + f"\n    answer:\n      {ts_str(answer)}," + src[m.end(1):]

def insert_before_related(src, slug, deep, examples):
    pat = re.compile(r"(slug: '" + re.escape(slug) + r"',.*?)(    related:)", re.S)
    m = pat.search(src)
    if not m:
        print('NO RELATED', slug); return src
    block = ''
    if deep:
        block += "    deep: [\n"
        for d in deep:
            block += f"      {{ heading: {ts_str(d['heading'])}, body: [\n"
            for b in d['body']:
                block += f"        {ts_str(b)},\n"
            block += "      ] },\n"
        block += "    ],\n"
    if examples:
        block += "    examples: [\n"
        for e in examples:
            block += f"      {{ label: {ts_str(e['label'])}, href: {ts_str(e['href'])}, note: {ts_str(e['note'])} }},\n"
        block += "    ],\n"
    return src[:m.start(2)] + block + src[m.start(2):]

for slug, ans in ANSWERS.items():
    src = insert_after_intro(src, slug, ans)
for slug in DEEP:
    src = insert_before_related(src, slug, DEEP[slug], EXAMPLES.get(slug))

P.write_text(src)
print('services.ts updated; answer count:', src.count('answer:'))
