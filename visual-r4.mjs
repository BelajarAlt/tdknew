// Screenshot 309px putaran 4: fase 1 (ajakan nyalakan lampu),
// fase 8 (petunjuk scroll + foto pendamping), fase 15 (teks cue
// akhir), plus cek lebar dokumen & header.
// Pakai: node visual-r4.mjs
import puppeteer from 'puppeteer-core';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.pdf': 'application/pdf', '.ico': 'image/x-icon' };
const browser = await puppeteer.launch({ executablePath: '/opt/hatch/bin/hatch-chromium-sandbox', headless: 'new', pipe: true, protocolTimeout: 600000, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'] });
const page = await browser.newPage();
await page.emulate({ viewport: { width: 309, height: 660, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, userAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36' });
await page.setRequestInterception(true);
page.on('request', async (req) => { if (!req.url().startsWith('http')) { await req.continue().catch(() => {}); return; } try { const u = new URL(req.url()); let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const body = await readFile(join(process.cwd(), 'dist', p)); await req.respond({ status: 200, contentType: MIME[extname(p)] ?? 'application/octet-stream', body }); } catch { await req.respond({ status: 404, body: 'nf' }).catch(() => {}); } });
await mkdir('.perf-out/r4-shots', { recursive: true });
await page.goto('http://127.0.0.1:8917/', { waitUntil: 'load', timeout: 60000 });
for (let i = 0; i < 120; i += 1) { const r = await page.evaluate(() => document.querySelector('[data-scroll-scene]')?.dataset.ready === 'true'); if (r) break; await new Promise((r) => setTimeout(r, 2000)); }
// Tunggu build+warm+foto siap.
for (let i = 0; i < 150; i += 1) { const n = await page.evaluate(() => document.querySelectorAll('.ss-photo.is-ready').length); if (n >= 13) break; await new Promise((r) => setTimeout(r, 2000)); }
await new Promise((r) => setTimeout(r, 20000));
const scrollToUnit = (u) => page.evaluate((uu) => { const root = document.querySelector('[data-scroll-scene]'); const stage = root.querySelector('[data-ss-stage]'); const sc = Math.max(root.offsetHeight - stage.offsetHeight, 1); window.scrollTo(0, root.offsetTop + (uu / 15) * sc); }, u);
const shot = async (name, u) => {
  await scrollToUnit(u);
  await new Promise((r) => setTimeout(r, 10000)); // dwell: cue muncul sesudah 700ms diam
  const state = await page.evaluate(() => ({
    docW: document.documentElement.scrollWidth,
    cueShown: document.querySelector('[data-ss-scrollcue]')?.classList.contains('is-shown'),
    cueText: document.querySelector('[data-ss-scrollcue-text]')?.textContent,
    photosReady: document.querySelectorAll('.ss-photo.is-ready').length,
    count: document.querySelector('[data-ss-count]')?.textContent,
  }));
  await page.screenshot({ path: `.perf-out/r4-shots/${name}.png` });
  console.log(name, JSON.stringify(state));
};
await shot('fase1-nyalakan-lampu', 0.6);
await shot('fase8-foto-cue', 7.5);
await shot('fase15-cue-akhir', 14.5);
console.log('DONE');
await browser.close();
