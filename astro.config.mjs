// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domain sementara sebelum domain .com/.co.id dibeli.
// Saat domain utama berubah, ganti nilai `site` ini dan SITE_URL di src/config.ts.
export default defineConfig({
  site: 'https://talentaneonboxserang.vercel.app',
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
});
