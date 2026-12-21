// Harness putaran 4: scroll kontinu lambat dua arah melewati 15 fase.
// Mengukur: interval frame rAF nyata, kerja JS per frame (placeCamera,
// cameraParams, updateStage, applyState, render), kecepatan kamera
// per frame dan sentakan (perubahan kecepatan) per transisi.
// Pakai: node perf-round4.mjs <throttle> <label>
import puppeteer from 'puppeteer-core';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const throttle = Number(process.argv[2] ?? 2);
const label = process.argv[3] ?? 'run';
const PAGE_URL = `http://127.0.0.1:8917/?perf=1${process.argv[4] === 'camold' ? '&camold=1' : ''}`;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.pdf': 'application/pdf' };

const browser = await puppeteer.launch({
  executablePath: '/opt/hatch/bin/hatch-chromium-sandbox',
  headless: 'new', pipe: true, protocolTimeout: 900000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
});
const page = await browser.newPage();
await page.emulate({
  viewport: { width: 310, height: 660, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  userAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36',
});
const cdp = await page.createCDPSession();
await page.setRequestInterception(true);
page.on('request', async (req) => {
  if (!req.url().startsWith('http')) { await req.continue().catch(() => {}); return; }
  try {
    const u = new URL(req.url());
    let p = decodeURIComponent(u.pathname);
    if (p.endsWith('/')) p += 'index.html';
    const body = await readFile(join(process.cwd(), 'dist', p));
    await req.respond({ status: 200, contentType: MIME[extname(p)] ?? 'application/octet-stream', body });
  } catch { await req.respond({ status: 404, body: 'nf' }).catch(() => {}); }
});
await page.goto(PAGE_URL, { waitUntil: 'load', timeout: 60000 });
await page.addStyleTag({ content: '.ss-stage{width:120px!important;height:240px!important}' });
for (let i = 0; i < 120; i += 1) {
  const ready = await page.evaluate(() => document.querySelector('[data-scroll-scene]')?.dataset.ready === 'true');
  if (ready) break;
  if (i === 119) throw new Error('adegan tidak ready');
  await new Promise((r) => setTimeout(r, 2000));
}
// Tunggu semua adegan terbangun + ter-warm + pasangan ter-warm (keadaan scroll normal sesudah dwell awal).
for (let i = 0; i < 300; i += 1) {
  const st = await page.evaluate(() => ({
    done: window.__tdkPerf?.builds().filter((b) => b.built && b.buildMs > 0 && b.warmed).length ?? 0,
    pairs: window.__tdkPerf?.info().pairsWarmed ?? 0,
  }));
  if (st.done >= 11 && st.pairs === 1) break;
  await new Promise((r) => setTimeout(r, 2000));
}
await new Promise((r) => setTimeout(r, 3000));
await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });

// Perekam interval rAF di halaman.
await page.evaluate(() => {
  window.__r4 = { frames: [], running: true };
  let last = performance.now();
  const loop = (now) => {
    if (!window.__r4.running) return;
    window.__r4.frames.push({ t: now, dt: now - last });
    last = now;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
});

// Scroll kontinu digerakkan dari Node: langkah kecil 0,03 unit
// tiap ±110ms (setara scroll santai ±0,27 unit/detik), pola yang
// terbukti bekerja di harness bertahap.
const sweep = async (fromU, toU) => {
  await page.evaluate(() => { window.__tdkPerf.samples.length = 0; window.__r4.frames.length = 0; });
  const scrollToUnit = (u) => page.evaluate((uu) => {
    const root = document.querySelector('[data-scroll-scene]');
    const stage = root.querySelector('[data-ss-stage]');
    const scrollable = Math.max(root.offsetHeight - stage.offsetHeight, 1);
    window.scrollTo(0, root.offsetTop + (uu / 15) * scrollable);
  }, u);
  await scrollToUnit(fromU);
  await new Promise((r) => setTimeout(r, 1500));
  await page.evaluate(() => { window.__tdkPerf.samples.length = 0; window.__r4.frames.length = 0; });
  const dir = Math.sign(toU - fromU);
  for (let u = fromU; dir > 0 ? u < toU : u > toU; u += dir * 0.03) {
    await scrollToUnit(u);
    await new Promise((r) => setTimeout(r, 110));
  }
  await scrollToUnit(toU);
  await new Promise((r) => setTimeout(r, 1500));
  return page.evaluate(() => ({ samples: window.__tdkPerf.samples, frames: window.__r4.frames, info: window.__tdkPerf.info(), scrollY: window.scrollY }));
};

const analyze = (data, dirName) => {
  const s = data.samples.filter((x) => typeof x.work === 'number');
  console.log(dirName, 'samples', s.length, 'unitRange', s.length ? [Math.min(...s.map((x) => x.unit)).toFixed(2), Math.max(...s.map((x) => x.unit)).toFixed(2)] : [], 'scrollY', data.scrollY);
  // Kecepatan kamera per frame (jarak posisi antar sampel berurutan).
  const rows = [];
  for (let i = 1; i < s.length; i += 1) {
    const a = s[i - 1]; const b = s[i];
    const dcam = Math.hypot(b.camX - a.camX, b.camY - a.camY, b.camZ - a.camZ);
    const dtgt = Math.hypot(b.tgtX - a.tgtX, b.tgtY - a.tgtY, b.tgtZ - a.tgtZ);
    const dtS = Math.max((b.t - a.t) / 1000, 0.001);
    rows.push({ unit: b.unit, work: b.work, render: b.render, placeCamera: b.placeCamera, cameraParams: b.cameraParams, updateStage: b.updateStage, applyState: b.applyState, dcam, dtgt, speed: dcam / dtS, flight: b.flight, optShift: b.optShift, optF: b.optF, optRMul: b.optRMul, canvasW: b.canvasW, scenes: b.visibleScenes });
  }
  // Sentakan: perubahan kecepatan kamera antar frame berurutan.
  // jerkN ternormalisasi dt (unit/detik^2) agar varians frame
  // time SwiftShader tidak mengaburkan kontinuitas profil
  // kecepatan; jerk mentah dipertahankan untuk perbandingan
  // dengan baseline lama.
  for (let i = 1; i < rows.length; i += 1) {
    rows[i].jerk = Math.abs(rows[i].dcam - rows[i - 1].dcam);
    rows[i].jerkN = Math.abs(rows[i].speed - rows[i - 1].speed);
  }
  const wins = [];
  const defs = [{ name: 'toko(0-4)', lo: 0.2, hi: 3.9 }, { name: 'toko->P5', lo: 3.9, hi: 4.6 }];
  for (let i = 0; i < 10; i += 1) defs.push({ name: `P${5 + i}->P${6 + i}`, lo: 4.5 + i + 0.15, hi: 4.5 + i + 0.85 });
  for (const w of defs) {
    const inW = rows.filter((r) => r.unit >= Math.min(w.lo, w.hi) && r.unit <= Math.max(w.lo, w.hi));
    if (!inW.length) { wins.push({ name: w.name, frames: 0 }); continue; }
    const works = inW.map((r) => r.work).sort((x, y) => x - y);
    const pc = inW.map((r) => r.placeCamera).sort((x, y) => x - y);
    const jerks = inW.map((r) => r.jerk ?? 0).sort((x, y) => x - y);
    const jerkNs = inW.map((r) => r.jerkN ?? 0).sort((x, y) => x - y);
    const speeds = inW.map((r) => r.dcam);
    const speedsN = inW.map((r) => r.speed);
    const p95 = (arr) => arr[Math.min(arr.length - 1, Math.floor(arr.length * 0.95))];
    wins.push({
      name: w.name, frames: inW.length,
      workMax: +works[works.length - 1].toFixed(1), workP95: +p95(works).toFixed(1),
      placeCamMax: +pc[pc.length - 1].toFixed(1), placeCamP95: +p95(pc).toFixed(1),
      renderMax: +Math.max(...inW.map((r) => r.render)).toFixed(1),
      jerkMax: +jerks[jerks.length - 1].toFixed(3), jerkP95: +p95(jerks).toFixed(3),
      jerkNMax: +jerkNs[jerkNs.length - 1].toFixed(1), jerkNP95: +p95(jerkNs).toFixed(1),
      speedNMin: +Math.min(...speedsN).toFixed(1), speedNMax: +Math.max(...speedsN).toFixed(1),
      speedNMean: +(speedsN.reduce((x, y) => x + y, 0) / speedsN.length).toFixed(1),
      speedMin: +Math.min(...speeds).toFixed(3), speedMax: +Math.max(...speeds).toFixed(3),
      speedMean: +(speeds.reduce((x, y) => x + y, 0) / speeds.length).toFixed(3),
      canvasChanges: inW.filter((r, i) => i > 0 && r.canvasW !== inW[i - 1].canvasW).length,
    });
  }
  const fr = data.frames.map((f) => f.dt).filter((x) => x > 0 && x < 5000).sort((x, y) => x - y);
  const frameStats = fr.length ? {
    n: fr.length,
    p50: +fr[Math.floor(fr.length * 0.5)].toFixed(1),
    p95: +fr[Math.floor(fr.length * 0.95)].toFixed(1),
    p99: +fr[Math.floor(fr.length * 0.99)].toFixed(1),
    max: +fr[fr.length - 1].toFixed(1),
    over50: fr.filter((x) => x > 50).length,
    over100: fr.filter((x) => x > 100).length,
  } : {};
  console.log(`\n=== ${dirName} === frame interval:`, JSON.stringify(frameStats));
  for (const w of wins) console.log(w.name, JSON.stringify(w));
  // Profil turunan jalur kamera terhadap unit scroll
  // (dcam/dunit per bin 0,05): bebas varians frame time dan
  // laju input; inilah bentuk profil kecepatan yang dirasakan
  // mata pada perangkat 60Hz stabil.
  const bins = new Map();
  for (let i = 1; i < s.length; i += 1) {
    const du = Math.abs(s[i].unit - s[i - 1].unit);
    if (du < 0.0005) continue;
    const dcam = Math.hypot(s[i].camX - s[i - 1].camX, s[i].camY - s[i - 1].camY, s[i].camZ - s[i - 1].camZ);
    const key = Math.round(s[i].unit / 0.05);
    const b = bins.get(key) ?? { dcam: 0, du: 0 };
    b.dcam += dcam; b.du += du;
    bins.set(key, b);
  }
  const derivAt = (u) => { const b = bins.get(Math.round(u / 0.05)); return b && b.du > 0.01 ? +(b.dcam / b.du).toFixed(1) : null; };
  const profile = [];
  for (let i = 0; i < 10; i += 1) {
    const c = 4.5 + i;
    const flightBins = [];
    for (let u = c + 0.15; u <= c + 0.85; u += 0.05) { const d = derivAt(u); if (d !== null) flightBins.push(d); }
    profile.push({
      flight: `P${5 + i}->P${6 + i}`,
      derivAtDwellEnd: derivAt(c + 0.15),
      derivMid: derivAt(c + 0.5),
      derivAtDwellStart: derivAt(c + 0.85),
      derivMin: flightBins.length ? Math.min(...flightBins) : null,
      derivMax: flightBins.length ? Math.max(...flightBins) : null,
    });
  }
  console.log('profil turunan (dcam/dunit):');
  for (const p of profile) console.log(' ', JSON.stringify(p));
  return { wins, frameStats, profile, rows: rows.filter((r) => (r.jerk ?? 0) > 0.35 || r.work > 120).slice(0, 120) };
};

const down = await sweep(0.3, 14.8);
const downA = analyze(down, 'turun 0.3->14.8');
const up = await sweep(14.8, 0.3);
const upA = analyze(up, 'naik 14.8->0.3');
await writeFile(`.perf-out/round4-${label}.json`, JSON.stringify({ label, throttle, down: downA, up: upA }, null, 1));
console.log('DONE', label);
await browser.close();
