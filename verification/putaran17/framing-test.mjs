// Uji numerik Putaran 17: (1) framing pita per adegan, (2) replikasi
// matematika kamera garis waktu 15 fase (kunci, pelebaran gabungan,
// pengaman subjek) untuk risiko blank, (3) celah caption.
// Jalankan dari root repo: node verification/putaran17/framing-test.mjs
import { readFileSync } from 'node:fs';
import { cameraBasis, boundsCorners, fitDistanceBand } from '../../src/lib/camera-fit.ts';

const src = readFileSync('src/lib/stage-scenes.ts', 'utf8');
const defRe = /key: '([^']+)',\s*focusCenter: \{ x: ([-\d.]+), y: ([-\d.]+), z: ([-\d.]+) \},\s*focusHalf: \{ x: ([-\d.]+), y: ([-\d.]+), z: ([-\d.]+) \},\s*az: ([-\d.]+),\s*pol: ([-\d.]+),\s*bg: (0x[0-9a-f]+)/g;
const defsByKey = new Map();
let m;
while ((m = defRe.exec(src))) {
  defsByKey.set(m[1], { key: m[1], c: { x: +m[2], y: +m[3], z: +m[4] }, h: { x: +m[5], y: +m[6], z: +m[7] }, az: +m[8], pol: +m[9] });
}
const ORDER = ['neonbox-custom-outdoor', 'neonbox-bulat', 'totem', 'studio-interior', 'dap-gabungan', 'huruf-akrilik-logo', 'huruf-logo-interior', 'sagara-lugina', 'papan-praktik', 'branding-toko', 'standing-sign'];
const defs = ORDER.map((k) => defsByKey.get(k));
if (defs.some((d) => !d)) throw new Error('def hilang: ' + ORDER.filter((k) => !defsByKey.get(k)).join(','));
const scenes = defs.map((d, i) => ({ ...d, offsetX: (i + 1) * 36, center: { x: d.c.x + (i + 1) * 36, y: d.c.y, z: d.c.z }, half: d.h }));

const FOV = 38;
const tanHalf = Math.tan((FOV * Math.PI) / 360);
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
const smooth01 = (t) => { const c = clamp(t, 0, 1); return c * c * (3 - 2 * c); };
const smoother01 = (t) => { const c = clamp(t, 0, 1); return c * c * c * (c * (c * 6 - 15) + 10); };

// --- Bagian 1: framing pita per adegan ---
const aspects = [[390, 844], [353, 724], [360, 740], [319, 693], [1440, 900], [1280, 800], [1024, 768], [768, 1024]];
let fails = 0, worst = 0, combos = 0;
for (const d of scenes) for (const [w, h] of aspects) {
  const aspect = w / h;
  const bands = aspect >= 1 ? [{ top: 0.94, bottom: -0.94 }] : [{ top: 0.92, bottom: -0.24 }, { top: 0.82, bottom: -0.08 }];
  for (const band of bands) for (const daz of [-0.35, -0.18, 0, 0.18, 0.35]) for (const dpol of [-0.15, 0, 0.15]) {
    combos += 1;
    const az = d.az + daz, pol = d.pol + dpol;
    const corners = boundsCorners(d.c, d.h);
    const fit = fitDistanceBand(corners, d.c, az, pol, FOV, aspect, 0.06, band.top, band.bottom);
    const basis = cameraBasis(az, pol);
    for (const cn of corners) {
      const rel = { x: cn.x - d.c.x, y: cn.y - d.c.y, z: cn.z - d.c.z };
      const depth = fit.distance - dot(rel, basis.toward);
      const nx = Math.abs(dot(rel, basis.right)) / (depth * tanHalf * aspect);
      const ny = (dot(rel, basis.up) - fit.shiftY) / (depth * tanHalf);
      if (nx > worst) worst = nx;
      if (depth <= 0 || nx > 0.94 + 1e-9 || ny > band.top + 1e-9 || ny < band.bottom - 1e-9) {
        fails += 1; console.log('FAIL band', d.key, `${w}x${h}`, band.top, daz, dpol, nx.toFixed(3), ny.toFixed(3));
      }
    }
  }
}
console.log(`framing(band): ${combos} combos, fails=${fails}, worstNDCx=${worst.toFixed(3)} (limit 0.94)`);

// --- Bagian 2: replikasi kamera garis waktu 15 fase ---
const wideBox = { center: { x: 1.35, y: 2.2, z: 0.3 }, half: { x: 4.9, y: 2.5, z: 2.2 } };
const zoomBox = { center: { x: 1.35, y: 3.75, z: 0.5 }, half: { x: 4.9, y: 1.05, z: 2.0 } };
const closeBox = { center: { x: 5.0, y: 3.55, z: 1.25 }, half: { x: 0.9, y: 0.85, z: 1.2 } };
const camKeys = [
  { u: 0, box: wideBox, az: 0.16, pol: 1.32 },
  { u: 1.35, box: wideBox, az: 0.2, pol: 1.32 },
  { u: 2.4, box: zoomBox, az: 0.3, pol: 1.3 },
  { u: 3.35, box: closeBox, az: 0.74, pol: 1.32 },
  { u: 3.98, box: wideBox, az: 0.16, pol: 1.32 },
  ...scenes.flatMap((s, i) => {
    const c = 4.5 + i;
    const box = { center: s.center, half: s.half };
    return [
      { u: c - 0.15, box, az: s.az + 0.18, pol: s.pol },
      { u: c + 0.15, box, az: s.az - 0.05, pol: s.pol },
    ];
  }),
];
const lerpBox = (a, b, t) => ({
  center: { x: a.center.x + (b.center.x - a.center.x) * t, y: a.center.y + (b.center.y - a.center.y) * t, z: a.center.z + (b.center.z - a.center.z) * t },
  half: { x: a.half.x + (b.half.x - a.half.x) * t, y: a.half.y + (b.half.y - a.half.y) * t, z: a.half.z + (b.half.z - a.half.z) * t },
});
function scrollCameraParams(unit, aspect) {
  let a = camKeys[camKeys.length - 1], b = camKeys[camKeys.length - 1];
  if (unit <= camKeys[0].u) { a = camKeys[0]; b = camKeys[0]; }
  else for (let i = 0; i < camKeys.length - 1; i += 1) {
    if (unit >= camKeys[i].u && unit <= camKeys[i + 1].u) { a = camKeys[i]; b = camKeys[i + 1]; break; }
  }
  const t = smoother01((unit - a.u) / Math.max(b.u - a.u, 0.0001));
  const box = lerpBox(a.box, b.box, t);
  const tb = smoother01(clamp(0.5 + (t - 0.5) * 1.45, 0, 1));
  box.center.x = a.box.center.x + (b.box.center.x - a.box.center.x) * tb;
  box.center.y = a.box.center.y + (b.box.center.y - a.box.center.y) * tb;
  box.center.z = a.box.center.z + (b.box.center.z - a.box.center.z) * tb;
  const w = smoother01(t / 0.5) * smoother01((1 - t) / 0.5);
  if (w > 0.001) {
    const azT = a.az + (b.az - a.az) * t;
    const polT = a.pol + (b.pol - a.pol) * t;
    const { right, up } = cameraBasis(azT, polT);
    const camExtent = (end, axisVec) => Math.abs((end.center.x - box.center.x) * axisVec.x + (end.center.y - box.center.y) * axisVec.y + (end.center.z - box.center.z) * axisVec.z) + end.half.x * Math.abs(axisVec.x) + end.half.y * Math.abs(axisVec.y) + end.half.z * Math.abs(axisVec.z);
    const ownExtent = (axisVec) => box.half.x * Math.abs(axisVec.x) + box.half.y * Math.abs(axisVec.y) + box.half.z * Math.abs(axisVec.z);
    const camExtentY = (end) => Math.abs((end.center.y - box.center.y) * up.y + (end.center.z - box.center.z) * up.z) + end.half.x * Math.abs(up.x) + end.half.y * Math.abs(up.y) + end.half.z * Math.abs(up.z);
    const needY = Math.max(camExtentY(a.box), camExtentY(b.box));
    const halfYNeed = (needY - (ownExtent(up) - box.half.y * Math.abs(up.y))) / Math.max(Math.abs(up.y), 0.2);
    box.half.y += w * Math.max(halfYNeed - box.half.y, 0);
    const needX = (camExtent(a.box, right) + camExtent(b.box, right)) / 2;
    const halfXNeed = (needX - (ownExtent(right) - box.half.x * Math.abs(right.x))) / Math.max(Math.abs(right.x), 0.2);
    const unionFactor = aspect < 1 ? 0.55 : 0.65;
    box.half.x += w * unionFactor * Math.max(halfXNeed - box.half.x, 0);
  }
  return { box, az: a.az + (b.az - a.az) * t, pol: a.pol + (b.pol - a.pol) * t, flight: w, flightT: t, endBoxes: [a.box, b.box] };
}
function bandFor(unit, flight, aspect) {
  if (aspect >= 1) return { top: 0.94, bottom: -0.94 };
  const f = clamp(flight, 0, 1);
  let top = 0.92 - 0.1 * f;
  let bottom = -0.24 + 0.16 * f;
  const p4 = smooth01((unit - 3.3) / 0.6) * (1 - smooth01((unit - 4.15) / 0.35));
  bottom = bottom + (0.26 - bottom) * p4;
  top = top + (0.94 - top) * p4;
  return { top, bottom };
}
const framingFor = (box, az, pol, band, aspect) => {
  const fit = fitDistanceBand(boundsCorners(box.center, box.half), box.center, az, pol, FOV, aspect, 0.06, band.top, band.bottom);
  return { distance: clamp(fit.distance, 3, 400), shiftY: fit.shiftY };
};
function subjectBoxForUnit(unit) {
  if (unit < 2.7) return unit < 1.7 ? wideBox : zoomBox;
  if (unit < 3.7) return closeBox;
  if (unit < 4.2) return wideBox;
  let best = scenes[0], bestD = Infinity;
  scenes.forEach((s, i) => { const d = Math.abs(unit - (4.5 + i)); if (d < bestD) { bestD = d; best = s; } });
  return { center: best.center, half: best.half };
}
function projectBoxNdc(subject, box, az, pol, r, shiftY, aspect) {
  const { right, up, toward } = cameraBasis(az, pol);
  const target = { x: box.center.x + up.x * shiftY, y: box.center.y + up.y * shiftY, z: box.center.z + up.z * shiftY };
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minDepth = Infinity;
  const project = (p) => {
    const rel = { x: p.x - target.x, y: p.y - target.y, z: p.z - target.z };
    const depth = r - dot(rel, toward);
    return { x: dot(rel, right) / (depth * tanHalf * aspect), y: dot(rel, up) / (depth * tanHalf), depth };
  };
  boundsCorners(subject.center, subject.half).forEach((cn) => {
    const p = project(cn);
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    minDepth = Math.min(minDepth, p.depth);
  });
  const c = project(subject.center);
  return { minX, maxX, minY, maxY, centerX: c.x, centerY: c.y, minDepth };
}
let blankRisk = 0, timelineCombos = 0, guardMaxIter = 0;
const tlAspects = [[390, 844], [353, 724], [319, 693], [1440, 900], [768, 1024]];
const drags = [[0, 0], [0.35, 0.15], [-0.35, -0.15], [0.18, -0.15], [-0.18, 0.15]];
for (const [w, h] of tlAspects) {
  const aspect = w / h;
  for (const [daz, dpol] of drags) {
    for (let unit = 0; unit <= 15.0001; unit += 0.02) {
      timelineCombos += 1;
      const k = scrollCameraParams(unit, aspect);
      const effAz = k.az + daz, effPol = k.pol + dpol;
      const band = bandFor(unit, k.flight, aspect);
      const box = { center: { ...k.box.center }, half: { ...k.box.half } };
      let { distance: r, shiftY } = framingFor(box, effAz, effPol, band, aspect);
      const nearest = subjectBoxForUnit(unit);
      let iter = 0;
      for (; iter < 16; iter += 1) {
        const pn = projectBoxNdc(nearest, box, effAz, effPol, r, shiftY, aspect);
        const midFlight = k.flightT > 0.3 && k.flightT < 0.7;
        const nearestOk = pn.maxX >= -1 && pn.minX <= 1 && pn.maxY >= -1 && pn.minY <= 1 && (midFlight || (Math.abs(pn.centerX) <= 0.9 && pn.centerY >= -1.05 && pn.centerY <= 1.05));
        const endsOk = k.endBoxes.every((subject, idx) => {
          const margin = idx === 0 ? smooth01((k.flightT - 0.4) / 0.3) * 2.5 : (1 - smooth01((k.flightT - 0.3) / 0.3)) * 2.5;
          const p = projectBoxNdc(subject, box, effAz, effPol, r, shiftY, aspect);
          return p.maxX >= -1 - margin && p.minX <= 1 + margin && p.maxY >= -1 - margin && p.minY <= 1 + margin;
        });
        if (nearestOk && endsOk) break;
        box.half.x *= 1.18; box.half.y *= 1.18;
        const next = framingFor(box, effAz, effPol, band, aspect);
        r = next.distance; shiftY = next.shiftY;
      }
      if (iter > guardMaxIter) guardMaxIter = iter;
      const pn = projectBoxNdc(nearest, box, effAz, effPol, r, shiftY, aspect);
      const intersects = pn.maxX >= -1 && pn.minX <= 1 && pn.maxY >= -1 && pn.minY <= 1 && pn.minDepth > 0;
      if (!intersects) {
        blankRisk += 1;
        if (blankRisk <= 12) console.log('BLANK-RISK', `${w}x${h}`, 'unit', unit.toFixed(2), 'drag', daz, dpol, pn.minX.toFixed(2), pn.maxX.toFixed(2), pn.minY.toFixed(2), pn.maxY.toFixed(2));
      }
    }
  }
}
console.log(`timeline: ${timelineCombos} combos (unit 0-15 step 0.02), blank-risk=${blankRisk}, guardMaxIter=${guardMaxIter}`);

// --- Bagian 3: caption ---
const fade = (u, a, b, c, d) => u < a || u > d ? 0 : u < b ? (u - a) / (b - a) : u > c ? 1 - (u - c) / (d - c) : 1;
let gaps = 0, minMax = 1;
for (let u = 0; u <= 15.0001; u += 0.02) {
  const ops = [fade(u, -0.01, 0, 1.2, 1.5), fade(u, 1.28, 1.6, 2.16, 2.46), fade(u, 2.24, 2.56, 3.24, 3.58), fade(u, 3.4, 3.85, 4.18, 4.42)];
  for (let i = 0; i < 11; i += 1) { const c = 4.5 + i; ops.push(fade(u, c - 0.52, c - 0.28, c + 0.28, c + 0.52)); }
  const mx = Math.max(...ops); if (mx < minMax) minMax = mx; if (mx <= 0.01) gaps += 1;
}
console.log(`caption: gaps=${gaps}, minMaxOpacity=${minMax.toFixed(3)}`);
if (fails > 0 || blankRisk > 0 || gaps > 0) process.exit(1);
