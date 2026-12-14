# Talenta Neon Box — Website MVP (SEO + GEO)

Website resmi CV. Talenta Daya Kreasi (Talenta Neon Box), jasa neon box, huruf timbul, dan reklame dari Serang, Banten, sejak 2008.

Stack: Astro (SSG) + @astrojs/sitemap. Bahasa: Indonesia (`lang="id"`).

## Domain

- **Domain utama sementara:** https://talentaneonboxserang.vercel.app (dipakai untuk canonical & sitemap saat ini).
- **Domain milik bisnis:** `talentaneonboxserang.cv` — di-redirect 301 ke domain utama (langkah di bawah).
- **Rencana jangka panjang:** migrasi ke domain `.com` atau `.co.id` sebagai domain utama (ekstensi `.cv` adalah ccTLD Cape Verde dan berisiko dibaca Google sebagai target negara lain; lihat PRD SEO+GEO).

### Menambah redirect talentaneonboxserang.cv di Vercel

1. Deploy proyek ini ke Vercel (langkah deploy di bawah) sampai `talentaneonbox.vercel.app` aktif.
2. Di dashboard Vercel → proyek → **Settings → Domains**, tambahkan `talentaneonboxserang.cv`.
3. Ikuti instruksi DNS dari Vercel di registrar domain `.cv` (biasanya record A/CNAME sesuai petunjuk Vercel).
4. Setelah domain terverifikasi, atur domain tersebut sebagai **Redirect** ke `talentaneonbox.vercel.app` (301 permanen) di pengaturan Domains Vercel. Alternatif: redirect di level registrar bila registrar mendukungnya.
5. Uji: membuka `https://talentaneonboxserang.cv` harus berpindah ke domain utama.

### Migrasi ke .com/.co.id nanti

1. Daftarkan domain baru (mis. `talentaneonbox.com` / `.co.id`; `.co.id` umumnya meminta dokumen badan usaha).
2. Tambahkan domain baru di Vercel dan jadikan domain utama; `talentaneonbox.vercel.app` dan `.cv` menjadi redirect 301 ke domain baru.
3. Ubah `site` di `astro.config.mjs` dan `SITE_URL` di `src/config.ts` ke domain baru, lalu deploy ulang.
4. Daftarkan domain baru di Google Search Console & Bing Webmaster Tools, kirim sitemap baru, dan gunakan fitur Change of Address di Search Console bila relevan.

## Deploy ke Vercel dari repo GitHub

Repo tujuan: https://github.com/BelajarAlt/tdknew

1. Push kode proyek ini ke repo tersebut (branch `main`).
2. Di Vercel: **Add New → Project → Import** repo `BelajarAlt/tdknew`.
3. Framework preset: **Astro** (terdeteksi otomatis). Build command: `npm run build`. Output: `dist`.
4. Deploy. URL produksi awal: `talentaneonbox.vercel.app` (sesuaikan nama proyek Vercel bila perlu agar subdomainnya sama).
5. Setelah live: verifikasi Google Search Console & Bing Webmaster Tools, kirim `https://talentaneonboxserang.vercel.app/sitemap-index.xml`, dan perbarui tautan website di Google Business Profile.

## Mengubah nomor WhatsApp / fakta bisnis

Semua fakta inti ada di satu file: `src/config.ts`.

- `WA_NUMBER` — nomor WhatsApp owner format internasional tanpa `+` (saat ini `62818767999`, terkonfirmasi Ma 13 Desember 2026). Semua tombol CTA memakai konstanta ini.
- `WA_DISPLAY` — format tampil, mis. `0818-767-999`.
- `SITE_URL`, alamat, jam kerja, area layanan, dan daftar klien juga di file yang sama. Ubah di sana, lalu deploy ulang.

## Pengembangan lokal

```bash
npm install
npm run dev      # server pengembangan
npm run build    # build produksi ke dist/
npm run preview  # pratinjau hasil build
```

## Struktur

- `src/pages/` — halaman (beranda, layanan, wilayah, proyek, harga, panduan, tentang, kontak, FAQ, 404)
- `src/data/` — data layanan, wilayah, dan panduan (satu sumber untuk halaman dinamis)
- `src/layouts/Layout.astro` — layout, header/footer, schema LocalBusiness, palet brand
- `src/config.ts` — konfigurasi bisnis & WhatsApp
- `public/robots.txt` — mengizinkan Googlebot, Bingbot, dan bot pencari AI (OAI-SearchBot, Claude-SearchBot, PerplexityBot, dll.)

## Palet brand

- `#1A4C59` teal gelap (primer), `#C18652` copper (aksen), `#E9C5A2` tan (permukaan sekunder), `#FFEED9` krem (latar).

## TODO sebelum/sesudah peluncuran

- [ ] Deploy ke Vercel & aktifkan redirect `talentaneonboxserang.cv`
- [ ] Foto proyek asli dari portofolio Canva untuk halaman `/proyek/` (saat ini placeholder berlabel jelas)
- [ ] Verifikasi Search Console & Bing, kirim sitemap, catat baseline ranking/lead
- [ ] Perbarui Google Business Profile: tautan website, jam 09.00–17.00, alamat Gang Merpati No. 25 Cinanggung
- [ ] Beli domain `.com`/`.co.id` dan migrasi domain utama
- [ ] Panel uji 30 pertanyaan AI bulanan (ChatGPT, Gemini, Claude, Perplexity, Google AI Mode)
