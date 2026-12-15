import puppeteer from '/home/hatch/workspace/tdk-promo-video/promo/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import fs from 'fs'; import path from 'path';
const root = process.cwd() + '/dist';
const out = process.cwd() + '/verification/putaran18';
fs.mkdirSync(out, { recursive: true });
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain','.json':'application/json','.woff2':'font/woff2','.jpg':'image/jpeg'};
const browser = await puppeteer.launch({executablePath:'/opt/hatch/bin/hatch-chromium-sandbox', args:['--no-sandbox'], pipe: true});
const page = await browser.newPage();
await page.setRequestInterception(true);
page.on('request', (req) => {
  try {
    const u = new URL(req.url());
    let p = decodeURIComponent(u.pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(root, p);
    if (fs.existsSync(f)) req.respond({ status: 200, contentType: mime[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
    else req.respond({ status: 404, body: 'nf' });
  } catch { req.abort(); }
});
const sleep = (ms)=>new Promise(r=>setTimeout(r,ms));

// 1) Galeri desktop: filter chips + kategori F&B
await page.setViewport({width:1440,height:1000});
await page.goto('http://talenta.test/galeri/', {waitUntil:'networkidle2', timeout:90000});
await sleep(2500);
await page.screenshot({path: out+'/galeri-desktop-top.png'});
console.log('galeri status:', await page.$eval('#filter-status', el=>el.textContent));
const brandCount = await page.$$eval('.gal-brand', els=>els.length);
console.log('brand groups:', brandCount);

// klik filter wilayah Kabupaten Serang
await page.click('[data-region="Kabupaten Serang"]');
await sleep(1500);
console.log('after Kab Serang:', await page.$eval('#filter-status', el=>el.textContent));
await page.screenshot({path: out+'/galeri-filter-kabserang.png'});
await page.click('[data-region="semua"]');
await sleep(1200);

// DAP group + muat lebih banyak
await page.evaluate(()=>document.querySelector('#brand-dap').scrollIntoView());
await sleep(2500);
await page.screenshot({path: out+'/galeri-dap.png'});
const dapBefore = await page.$$eval('#brand-dap .gal-item', els=>els.length);
await page.click('#brand-dap [data-more]');
await sleep(1500);
const dapAfter = await page.$$eval('#brand-dap .gal-item', els=>els.length);
console.log('DAP photos before/after more:', dapBefore, dapAfter);
await page.screenshot({path: out+'/galeri-dap-more.png'});

// 2) Galeri mobile 390
await page.setViewport({width:390,height:844});
await page.goto('http://talenta.test/galeri/', {waitUntil:'networkidle2', timeout:90000});
await sleep(2500);
await page.screenshot({path: out+'/galeri-mobile.png'});
await page.evaluate(()=>document.querySelector('#brand-artha-jaya').scrollIntoView());
await sleep(2500);
await page.screenshot({path: out+'/galeri-mobile-artha.png'});

// 3) Proyek: kasus DAP extraPhotos
await page.setViewport({width:1440,height:1000});
await page.goto('http://talenta.test/proyek/#dap-pt-era-national-totalindo', {waitUntil:'networkidle2', timeout:90000});
await sleep(2000);
await page.evaluate(()=>document.querySelector('[data-extra="dap-pt-era-national-totalindo"]').scrollIntoView());
await sleep(2500);
await page.screenshot({path: out+'/proyek-dap-extra.png'});
console.log('DAP extra first batch:', await page.$$eval('[data-extra="dap-pt-era-national-totalindo"] .gal-item', els=>els.length));

// 4) Homepage sector chips counts
await page.goto('http://talenta.test/', {waitUntil:'domcontentloaded', timeout:90000});
await sleep(2000);
await page.evaluate(()=>document.querySelector('[data-sector-section]')?.scrollIntoView());
await sleep(2000);
await page.screenshot({path: out+'/home-sector.png'});
console.log('chip sample:', await page.$$eval('.sector-chip .chip-count', els=>els.slice(0,4).map(e=>e.textContent)));

// 5) Wilayah Serang grid
await page.goto('http://talenta.test/wilayah/serang/', {waitUntil:'networkidle2', timeout:90000});
await sleep(2000);
await page.evaluate(()=>document.querySelector('#bukti-judul').scrollIntoView());
await sleep(2500);
await page.screenshot({path: out+'/wilayah-serang.png'});
console.log('wilayah serang photos:', await page.$$eval('.gal-item', els=>els.length));

// 6) Harga spec preview
await page.goto('http://talenta.test/harga/', {waitUntil:'networkidle2', timeout:90000});
await page.type('#ukuran', '300 x 80 cm');
await page.type('#lokasi', 'Jl. Raya Cilegon');
await sleep(600);
console.log('spec preview:', await page.$eval('#spec-summary', el=>el.textContent));
await page.evaluate(()=>document.querySelector('#spec-summary').scrollIntoView());
await sleep(800);
await page.screenshot({path: out+'/harga-preview.png'});

await browser.close();
console.log('DONE');
