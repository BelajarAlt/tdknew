// Verifikasi visual revisi intro 2026-12-21: screenshot semua
// fase produk di 309px + desktop, cek lebar dokumen, cue, foto.
// Pakai: node visual-revisi.mjs [309|desktop]
import puppeteer from 'puppeteer-core';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
const MODE = process.argv[2] ?? '309';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.pdf': 'application/pdf', '.ico': 'image/x-icon' };
const browser = await puppeteer.launch({ executablePath: '/opt/hatch/bin/hatch-chromium-sandbox', headless: 'new', pipe: true, protocolTimeout: 900000, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'] });
const page = await browser.newPage();
if (MODE === '309') {
  await page.emulate({ viewport: { width: 309, height: 660, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, userAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36' });
} else {
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
}
await page.setRequestInterception(true);
page.on('request', async (req) => { if (!req.url().startsWith('http')) { await req.continue().catch(() => {}); return; } try { const u = new URL(req.url()); let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const body = await readFile(join(process.cwd(), 'dist', p)); await req.respond({ status: 200, contentType: MIME[extname(p)] ?? 'application/octet-stream', body }); } catch { await req.respond({ status: 404, body: 'nf' }).catch(() => {}); } });
await mkdir(`.perf-out/revisi-${MODE}`, { recursive: true });
await page.goto('http://127.0.0.1:8917/', { waitUntil: 'load', timeout: 60000 });
for (let i = 0; i < 120; i += 1) { const r = await page.evaluate(() => document.querySelector('[data-scroll-scene]')?.dataset.ready === 'true'); if (r) break; await new Promise((r) => setTimeout(r, 2000)); }
for (let i = 0; i < 180; i += 1) { const n = await page.evaluate(() => document.querySelectorAll('.ss-photo.is-ready').length); if (n >= 14) break; await new Promise((r) => setTimeout(r, 2000)); }
await new Promise((r) => setTimeout(r, 15000));
const scrollToUnit = (u) => page.evaluate((uu) => { const root = document.querySelector('[data-scroll-scene]'); const stage = root.querySelector('[data-ss-stage]'); const sc = Math.max(root.offsetHeight - stage.offsetHeight, 1); window.scrollTo(0, root.offsetTop + (uu / 16) * sc); }, u);
const shot = async (name, u) => {
  await scrollToUnit(u);
  await new Promise((r) => setTimeout(r, 9000));
  const state = await page.evaluate(() => ({
    docW: document.documentElement.scrollWidth,
    cueShown: document.querySelector('[data-ss-scrollcue]')?.classList.contains('is-shown'),
    cueText: document.querySelector('[data-ss-scrollcue-text]')?.textContent,
    photosReady: document.querySelectorAll('.ss-photo.is-ready').length,
    count: document.querySelector('[data-ss-count]')?.textContent,
  }));
  await page.screenshot({ path: `.perf-out/revisi-${MODE}/${name}.png` });
  console.log(name, JSON.stringify(state));
};
await shot('fase1', 0.6);
await shot('fase2-shop', 1.7);
await shot('fase5-custom', 4.5);
await shot('fase6-jonathan', 5.5);
await shot('fase7-totem', 6.5);
await shot('fase8-raja', 7.5);
await shot('fase9-dap', 8.5);
await shot('fase10-golden', 9.5);
await shot('fase11-deep', 10.5);
await shot('fase12-sagara', 11.5);
await shot('fase13-flextech', 12.5);
await shot('fase14-widjaja', 13.5);
await shot('fase15-hannochs', 14.5);
await shot('fase16-signkecil', 15.5);
console.log('DONE');
await browser.close();
