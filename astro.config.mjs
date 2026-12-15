// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domain sementara sebelum domain .com/.co.id dibeli.
// Saat domain utama berubah, ganti nilai `site` ini dan SITE_URL di src/config.ts.
export default defineConfig({
  site: 'https://talentaneonboxserang.vercel.app',
  build: {
    // Semua CSS di-inline ke HTML: menghilangkan request stylesheet
    // render-blocking (sebelumnya 3 berkas CSS terpisah). Ukuran CSS
    // total kecil (~25 KB mentah) sehingga biaya inline jauh lebih
    // murah daripada round-trip render-blocking di koneksi lambat.
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      // lastmod tanggal build: setiap deploy menandai halaman berubah
      // agar Google meng-crawl ulang konten yang diperbarui.
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  vite: {
    build: {
      rollupOptions: {
        output: {
          // Three.js sebagai chunk tersendiri: parse-nya menjadi
          // tugas terpisah yang hanya berjalan saat modul adegan
          // diimpor dinamis, bukan menyatu dengan kode halaman.
          manualChunks: (id) => (id.includes('node_modules/three/') ? 'three' : undefined),
        },
      },
    },
  },
});
