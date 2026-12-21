// Bantuan bersama untuk sebelas adegan produk panggung scroll.
// Dipisah dari stage-scenes.ts agar tiap adegan bisa dimuat sebagai
// chunk dinamis sendiri (code splitting): berkas ini kecil dan
// dimuat bersama dek, sedangkan kode tiap adegan baru diunduh dan
// di-parse saat kamera mendekati fasenya.

import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import type { Font } from 'three/examples/jsm/loaders/FontLoader.js';
import {
  acrylicColor as acrylicColorMat,
  acrylicFace as acrylicFaceMat,
  goldMetal as goldMetalMat,
  stainlessBrushed as stainlessBrushedMat,
  stainlessMirror as stainlessMirrorMat,
} from './env-lighting';

export type ThreeModule = typeof import('three');
export type StdMat = InstanceType<ThreeModule['MeshStandardMaterial']>;
export type Group = InstanceType<ThreeModule['Group']>;
export type Mesh = InstanceType<ThreeModule['Mesh']>;

export interface StageSceneContext {
  font: Font | null;
  radialTex: InstanceType<ThreeModule['CanvasTexture']>;
  buildRectFrame: (THREE: ThreeModule, w: number, h: number, d: number) => Group;
  makeRibbedFrameMaterial: (THREE: ThreeModule, vertical?: boolean) => StdMat;
}

export const GROUND_Y = -2.2;
export const FONT_STACK = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif';
export const ROUND_FONT = '"Arial Rounded MT Bold", "Arial Black", Arial, sans-serif';
export const SCRIPT_FONT = 'italic 700 120px "Segoe Script", "Brush Script MT", Georgia, serif';

export function createStageHelpers(THREE: ThreeModule, ctx: StageSceneContext) {
const std = (params: ConstructorParameters<typeof THREE.MeshStandardMaterial>[0]): StdMat =>
  new THREE.MeshStandardMaterial(params);

function canvasTexture(
  width: number,
  height: number,
  draw: (ctx2d: CanvasRenderingContext2D, w: number, h: number) => void,
): InstanceType<typeof THREE.CanvasTexture> {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx2d = c.getContext('2d');
  if (ctx2d) draw(ctx2d, width, height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function box(parent: Group, w: number, h: number, d: number, mat: StdMat, x: number, y: number, z: number): Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function plane(parent: Group, w: number, h: number, mat: StdMat, x: number, y: number, z: number): Mesh {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

// Tanah diperpanjang ke arah kamera (34x46, z tengah 12):
// bidang lama berakhir sebelum tepi bawah bingkai potret dan
// menyisakan void hitam di bawah subjek (fase 6, tes bareng
// 2026-12-19). Lebar 34 tetap di bawah jarak antar adegan (36).
function ground(parent: Group, mat: StdMat, w = 34, d = 46, z = 12): Mesh {
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, GROUND_Y, z);
  parent.add(floor);
  return floor;
}

function glowPlane(parent: Group, w: number, h: number, color: number, x: number, y: number, z: number) {
  const mat = new THREE.MeshBasicMaterial({
    map: ctx.radialTex,
    color,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mat;
}

function spillPlane(parent: Group, w: number, d: number, color: number, x: number, z: number) {
  const mat = new THREE.MeshBasicMaterial({
    map: ctx.radialTex,
    color,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, GROUND_Y + 0.015, z);
  parent.add(mesh);
  return mat;
}

// Huruf timbul 3D dari font bersama; bila font gagal, huruf canvas
// texture didaftarkan ke register agar emisi cadangannya ikut naik.

// Pembangunan adegan dipecah menjadi potongan sinkron pendek
// (anggaran ~10ms) yang diselingi yield ke main thread, agar
// pembangunan geometri huruf tidak pernah menjadi satu tugas
// panjang ratusan milidetik yang membekukan scroll. Statistik
// potongan dipakai harness perf (?perf=1).
let chunkStart = 0;
let chunkMaxMs = 0;
let chunkTotalMs = 0;
let chunkLabel = 'setup';
let chunkMaxLabel = 'setup';
function setChunkLabel(label: string): void {
  chunkLabel = label;
}
function yieldMain(): Promise<void> {
  const sched = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (sched && typeof sched.yield === 'function') return sched.yield();
  return new Promise((res) => setTimeout(res, 0));
}
async function maybeYield(): Promise<void> {
  const now = performance.now();
  const seg = now - chunkStart;
  if (seg > 10) {
    chunkTotalMs += seg;
    if (seg > chunkMaxMs) {
      chunkMaxMs = seg;
      chunkMaxLabel = chunkLabel;
    }
    await yieldMain();
    chunkStart = performance.now();
  }
}
function resetChunkStats(): void {
  chunkStart = performance.now();
  chunkMaxMs = 0;
  chunkTotalMs = 0;
  chunkLabel = 'setup';
  chunkMaxLabel = 'setup';
}
function chunkStats(): { maxMs: number; totalMs: number; maxLabel: string } {
  const seg = performance.now() - chunkStart;
  return {
    maxMs: Math.max(chunkMaxMs, seg),
    totalMs: chunkTotalMs + seg,
    maxLabel: seg > chunkMaxMs ? chunkLabel : chunkMaxLabel,
  };
}

function makeLetters(
  text: string,
  width: number,
  depth: number,
  faceMat: StdMat,
  sideMat: StdMat,
  register: (mat: StdMat) => void,
): Group {
  const g = new THREE.Group();
  if (ctx.font) {
    const geo = new TextGeometry(text, {
      font: ctx.font,
      size: 0.7,
      depth,
      curveSegments: 6,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    if (bb) {
      const gw = bb.max.x - bb.min.x;
      const gh = bb.max.y - bb.min.y;
      geo.translate(-(bb.min.x + gw / 2), -(bb.min.y + gh / 2), 0);
      const mesh = new THREE.Mesh(geo, [faceMat, sideMat]);
      mesh.scale.setScalar(width / gw);
      g.add(mesh);
      return g;
    }
  }
  const tex = canvasTexture(1024, 220, (c2, w, h) => {
    c2.clearRect(0, 0, w, h);
    c2.textAlign = 'center';
    c2.font = `700 150px ${FONT_STACK}`;
    c2.fillStyle = '#ffffff';
    c2.fillText(text, w / 2, 152);
  });
  const mat = std({
    map: tex,
    emissiveMap: tex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0,
    transparent: true,
    alphaTest: 0.08,
    roughness: 0.4,
  });
  register(mat);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, width * 0.22), mat);
  g.add(mesh);
  return g;
}

// Huruf timbul dari kontur alfa teks canvas: siluet huruf mengikuti
// font yang dipilih (bulat gemuk atau serif tebal) alih-alih font
// 3D bersama, agar bentuk huruf meniru signage aslinya. Kontur
// diekstrak dengan marching squares dari alfa canvas, disederhanakan,
// lalu diekstrusi; lubang huruf (R, A, O, D) dipertahankan.
async function textContours(text: string, font: string, strokePx: number): Promise<Array<Array<[number, number]>>> {
  const fs = 220;
  const pad = 40;
  const meas = document.createElement('canvas').getContext('2d');
  if (!meas) return [];
  meas.font = font.replace('{S}', String(fs));
  const tw = Math.ceil(meas.measureText(text).width);
  const c = document.createElement('canvas');
  c.width = tw + pad * 2;
  c.height = fs + pad * 2;
  const c2 = c.getContext('2d');
  if (!c2) return [];
  c2.font = font.replace('{S}', String(fs));
  c2.textBaseline = 'middle';
  c2.lineJoin = 'round';
  c2.lineCap = 'round';
  c2.strokeStyle = '#fff';
  c2.fillStyle = '#fff';
  if (strokePx > 0) {
    c2.lineWidth = strokePx;
    c2.strokeText(text, pad, c.height / 2);
  }
  c2.fillText(text, pad, c.height / 2);
  setChunkLabel('canvas-teks');
  const img = c2.getImageData(0, 0, c.width, c.height);
  const W = c.width;
  const H = c.height;
  const at = (x: number, y: number): boolean =>
    x >= 0 && y >= 0 && x < W && y < H && img.data[(y * W + x) * 4 + 3] > 128;
  // Segmen marching squares per sel, dirantai menurut titik ujung.
  // Titik tepi sel adalah setengah-bilangan-bulat; titik dikodekan
  // sebagai satu angka (x2 * 1024 + y2) agar loop panas tidak
  // mengalokasikan string kunci dan array titik per segmen.
  type Pt = [number, number];
  const segMap = new Map<number, number[]>();
  const addSeg = (a: number, b: number): void => {
    const arr = segMap.get(a);
    if (arr) arr.push(b);
    else segMap.set(a, [b]);
  };
  // Tabel segmen marching squares sebagai pasangan indeks titik
  // tepi sel (0=T, 1=R, 2=B, 3=L), diangkat keluar loop: versi
  // lama membangun objek tabel + empat array titik pada setiap
  // sel batas (~10 ribu alokasi per teks) dan memicu GC.
  setChunkLabel('marching-squares');
  const MS_TABLE: Record<number, number[]> = {
    1: [3, 2], 2: [2, 1], 3: [3, 1], 4: [0, 1], 5: [3, 0, 2, 1],
    6: [0, 2], 7: [3, 0], 8: [0, 3], 9: [0, 2], 10: [0, 1, 3, 2],
    11: [0, 1], 12: [3, 1], 13: [2, 1], 14: [3, 2],
  };
  const msPt = [0, 0, 0, 0];
  for (let y = 0; y < H - 1; y += 1) {
    // Marching squares atas ~1,2 juta sel adalah bagian terberat
    // pembangunan huruf: yield berkala agar tidak menjadi satu
    // tugas panjang.
    if ((y & 7) === 0) await maybeYield();
    const y2 = y * 2;
    for (let x = 0; x < W - 1; x += 1) {
      const tl = at(x, y);
      const tr = at(x + 1, y);
      const br = at(x + 1, y + 1);
      const bl = at(x, y + 1);
      const idx = (tl ? 8 : 0) | (tr ? 4 : 0) | (br ? 2 : 0) | (bl ? 1 : 0);
      if (idx === 0 || idx === 15) continue;
      const x2 = x * 2;
      msPt[0] = (x2 + 1) * 1024 + y2;
      msPt[1] = (x2 + 2) * 1024 + y2 + 1;
      msPt[2] = (x2 + 1) * 1024 + y2 + 2;
      msPt[3] = x2 * 1024 + y2 + 1;
      const segs = MS_TABLE[idx];
      for (let s = 0; s < segs.length; s += 2) {
        addSeg(msPt[segs[s]], msPt[segs[s + 1]]);
      }
    }
  }
  // Rantai tak berarah: segmen dapat dilalui dua arah, di
  // persimpangan dipilih kelanjutan paling lurus. Rantai berarah
  // mudah putus karena arah tabel marching squares tidak konsisten
  // di sel pelana, menghasilkan poligon pecah.
  setChunkLabel('adjacency');
  const adj = new Map<number, number[]>();
  for (const [a, ends] of segMap) {
    await maybeYield();
    for (const b of ends) {
      if (!adj.has(a)) adj.set(a, []);
      if (!adj.has(b)) adj.set(b, []);
      adj.get(a)!.push(b);
      adj.get(b)!.push(a);
    }
  }
  const ekey = (a: number, b: number): number => (a < b ? a * 8388608 + b : b * 8388608 + a);
  const decX = (n: number): number => Math.floor(n / 1024) / 2;
  const decY = (n: number): number => (n % 1024) / 2;
  setChunkLabel('chaining');
  const polys: Pt[][] = [];
  const used = new Set<number>();
  for (const [a, ends] of adj) {
    await maybeYield();
    for (const b of ends) {
      if (used.has(ekey(a, b))) continue;
      const poly: Pt[] = [[decX(a), decY(a)], [decX(b), decY(b)]];
      used.add(ekey(a, b));
      let cur = b;
      for (let guard = 0; guard < 40000; guard += 1) {
        // Satu poligon huruf besar dapat berantai ribuan segmen:
        // yield di tengah rantai agar tidak menjadi tugas panjang.
        if ((guard & 511) === 511) await maybeYield();
        const nexts = (adj.get(cur) ?? []).filter((n) => !used.has(ekey(cur, n)));
        if (nexts.length === 0) break;
        const prev = poly[poly.length - 2];
        const curX = decX(cur);
        const curY = decY(cur);
        const dvx = curX - prev[0];
        const dvy = curY - prev[1];
        let nxt = nexts[0];
        let bestScore = (decX(nxt) - curX) * dvx + (decY(nxt) - curY) * dvy;
        for (let q = 1; q < nexts.length; q += 1) {
          const score = (decX(nexts[q]) - curX) * dvx + (decY(nexts[q]) - curY) * dvy;
          if (score > bestScore) {
            bestScore = score;
            nxt = nexts[q];
          }
        }
        used.add(ekey(cur, nxt));
        if (nxt === a) break;
        poly.push([decX(nxt), decY(nxt)]);
        cur = nxt;
      }
      if (poly.length > 8) polys.push(poly);
    }
  }
  // Sederhanakan poligon (Douglas-Peucker) agar ekstrusi ringan.
  const simplify = async (pts: Pt[], eps: number): Promise<Pt[]> => {
    if (pts.length < 3) return pts;
    const dist = (p: Pt, a: Pt, b: Pt): number => {
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      return Math.abs((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / len;
    };
    const keep = new Array<boolean>(pts.length).fill(false);
    keep[0] = true;
    keep[pts.length - 1] = true;
    const stack: Array<[number, number]> = [[0, pts.length - 1]];
    let pops = 0;
    while (stack.length) {
      pops += 1;
      if ((pops & 31) === 0) await maybeYield();
      const [i0, i1] = stack.pop() as [number, number];
      let maxD = 0;
      let maxI = -1;
      for (let i = i0 + 1; i < i1; i += 1) {
        const d = dist(pts[i], pts[i0], pts[i1]);
        if (d > maxD) { maxD = d; maxI = i; }
      }
      if (maxD > eps && maxI > 0) {
        keep[maxI] = true;
        stack.push([i0, maxI], [maxI, i1]);
      }
    }
    return pts.filter((_, i) => keep[i]);
  };
  // Cincin tertutup disederhanakan dalam dua rantai dari titik
  // terjauh agar Douglas-Peucker tidak meruntuhkan bentuk.
  const simplifyRing = async (pts: Pt[], eps: number): Promise<Pt[]> => {
    if (pts.length < 4) return pts;
    let farI = 0;
    let farD = -1;
    pts.forEach((p, i) => {
      const d = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]);
      if (d > farD) { farD = d; farI = i; }
    });
    const a = await simplify(pts.slice(0, farI + 1), eps);
    const b = await simplify([...pts.slice(farI), pts[0]], eps);
    return [...a.slice(0, -1), ...b.slice(0, -1)];
  };
  setChunkLabel('simplify');
  const simplified: Pt[][] = [];
  for (const p of polys) {
    await maybeYield();
    const s = await simplifyRing(p, 1.6);
    if (s.length > 3) simplified.push(s);
  }
  return simplified;
}

async function makeContourLetters(
  text: string,
  font: string,
  strokePx: number,
  width: number,
  depth: number,
  faceMat: StdMat,
  sideMat: StdMat,
): Promise<Group | null> {
  const polys = await textContours(text, font, strokePx);
  if (!polys.length) return null;
  const area = (p: Array<[number, number]>): number => {
    let a = 0;
    for (let i = 0; i < p.length; i += 1) {
      const [x1, y1] = p[i];
      const [x2, y2] = p[(i + 1) % p.length];
      a += x1 * y2 - x2 * y1;
    }
    return a / 2;
  };
  const contains = (outer: Array<[number, number]>, pt: [number, number]): boolean => {
    let inside = false;
    for (let i = 0, j = outer.length - 1; i < outer.length; j = i, i += 1) {
      const [xi, yi] = outer[i];
      const [xj, yj] = outer[j];
      if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  // Klasifikasi menurut kedalaman containment (arah putaran
  // rantai tak berarah tidak dapat diandalkan): kedalaman genap =
  // kontur luar, ganjil = lubang (mis. mata huruf R, A, O, D).
  setChunkLabel('depthOf');
  const depthOf: number[] = [];
  for (let i = 0; i < polys.length; i += 1) {
    await maybeYield();
    let n = 0;
    for (let j = 0; j < polys.length; j += 1) {
      if (i !== j && contains(polys[j], polys[i][0])) n += 1;
    }
    depthOf.push(n);
  }
  const outers = polys.filter((_, i) => depthOf[i] % 2 === 0);
  const holes = polys.filter((_, i) => depthOf[i] % 2 === 1);
  if (!outers.length) return null;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  outers.forEach((p) => p.forEach(([x, y]) => {
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  }));
  const scale = width / Math.max(maxX - minX, 1);
  const toShape = (p: Array<[number, number]>): InstanceType<typeof THREE.Shape> => {
    const s = new THREE.Shape();
    p.forEach(([x, y], i) => {
      const px = (x - minX) * scale - width / 2;
      const py = -((y - minY) * scale) + ((maxY - minY) * scale) / 2;
      if (i === 0) s.moveTo(px, py);
      else s.lineTo(px, py);
    });
    s.closePath();
    return s;
  };
  setChunkLabel('shapes');
  const shapes: Array<InstanceType<typeof THREE.Shape>> = [];
  for (const o of outers) {
    await maybeYield();
    const s = toShape(o);
    holes.forEach((h) => {
      // Lubang hanya menempel pada kontur luar terkecil yang
      // memuatnya agar tidak terduplikasi ke huruf lain.
      const containers = outers.filter((q) => contains(q, h[0]));
      const owner = containers.reduce((best, q) =>
        Math.abs(area(q)) < Math.abs(area(best)) ? q : best, containers[0]);
      if (owner === o) {
        const path = new THREE.Path();
        h.forEach(([x, y], i) => {
          const px = (x - minX) * scale - width / 2;
          const py = -((y - minY) * scale) + ((maxY - minY) * scale) / 2;
          if (i === 0) path.moveTo(px, py);
          else path.lineTo(px, py);
        });
        path.closePath();
        s.holes.push(path);
      }
    });
    shapes.push(s);
  }
  // Ekstrusi per bentuk (bukan satu ExtrudeGeometry untuk semua
  // huruf) agar pekerjaan dapat di-yield antar huruf; geometri
  // hasil identik, hanya terbagi ke beberapa mesh sematerial.
  setChunkLabel('extrude');
  const g = new THREE.Group();
  for (const s of shapes) {
    const geo = new THREE.ExtrudeGeometry(s, {
      depth,
      // Bevel hanya untuk huruf muka (depth >= 0,1): salinan
      // bayangan/halo datar di belakangnya tidak menampilkan
      // bevel, dan perhitungan bevel adalah bagian termahal
      // ekstrusi bentuk kompleks.
      bevelEnabled: depth >= 0.1,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 1,
      curveSegments: 4,
    });
    g.add(new THREE.Mesh(geo, [faceMat, sideMat]));
    await maybeYield();
  }
  return g;
}

// Model GLB hasil Sculta (build-time, sculta/*.sculta) dimuat malas
// dari chunk base64 per adegan. Material diganti material Three.js
// menurut nama material GLB agar emisi mengikuti applyState adegan.
const glbCache = new Map<string, Promise<Group>>();
function loadGlbModel(key: string, loadChunk: () => Promise<string>): Promise<Group> {
  const cached = glbCache.get(key);
  if (cached) return cached;
  const p = (async (): Promise<Group> => {
    const [{ GLTFLoader }, b64] = await Promise.all([
      import('three/examples/jsm/loaders/GLTFLoader.js'),
      loadChunk(),
    ]);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    const loader = new GLTFLoader();
    const gltf = await loader.parseAsync(bytes.buffer as ArrayBuffer, '');
    return gltf.scene as unknown as Group;
  })();
  glbCache.set(key, p);
  return p;
}

function applyModelMaterials(
  root: Group,
  mats: Record<string, StdMat>,
): void {
  root.traverse((obj) => {
    const mesh = obj as Mesh & { material?: StdMat | StdMat[] };
    if (!mesh.material) return;
    const assign = (m: StdMat): StdMat => mats[m.name] ?? m;
    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map((m) => assign(m as StdMat))
      : assign(mesh.material);
  });
}

// Outline hasil trace foto proyek (sculta/traced-contours.json),
// dinormalisasi 0..1 dengan y ke atas; dipakai untuk muka canvas
// texture di depan badan GLB agar artwork menempel persis bentuk.
const DUREN_OUTLINE: Array<[number, number]> = [[0.1705, 0.9987], [0.218, 1.0], [0.2279, 0.9896], [0.277, 0.9844], [0.3295, 0.9922], [0.3393, 0.9818], [0.4016, 0.9896], [0.4246, 0.9792], [0.4344, 0.9896], [0.4508, 0.9766], [0.9, 0.9584], [0.9738, 0.926], [1.0, 0.8506], [0.9869, 0.6792], [0.9279, 0.1883], [0.9148, 0.1468], [0.8836, 0.1117], [0.8443, 0.0987], [0.7295, 0.0909], [0.5, 0.0], [0.482, 0.0065], [0.5049, 0.0844], [0.4934, 0.1013], [0.4738, 0.0857], [0.4787, 0.0922], [0.4639, 0.0987], [0.4541, 0.0831], [0.4344, 0.0831], [0.4279, 0.0961], [0.1951, 0.0831], [0.1426, 0.0909], [0.0984, 0.1234], [0.0, 0.8844], [0.0098, 0.926], [0.0541, 0.9662], [0.0836, 0.9792], [0.1623, 0.987]];
const CROWN_OUTLINE: Array<[number, number]> = [[0.3872, 0.9987], [0.3991, 1.0], [0.4734, 0.8583], [0.553, 0.7968], [0.6365, 0.8075], [0.6863, 0.8904], [0.7078, 0.9011], [0.7817, 0.8115], [0.7641, 0.635], [0.7851, 0.5856], [0.8901, 0.6578], [0.9357, 0.5281], [0.9353, 0.5027], [0.9065, 0.4532], [0.9081, 0.3142], [0.9935, 0.2834], [1.0, 0.2634], [1.0, 0.0227], [0.9835, 0.0], [0.7714, 0.0267], [0.6687, 0.2139], [0.5431, 0.3209], [0.4895, 0.3182], [0.4113, 0.2701], [0.3485, 0.1952], [0.2842, 0.0829], [0.0, 0.1364], [0.0038, 0.4439], [0.0161, 0.4652], [0.0812, 0.4545], [0.0846, 0.5655], [0.0896, 0.5856], [0.0988, 0.5695], [0.1026, 0.615], [0.1302, 0.5588], [0.1543, 0.5575], [0.0877, 0.6725], [0.1164, 0.762], [0.1723, 0.8636], [0.2719, 0.7353], [0.2738, 0.7928], [0.2788, 0.7807], [0.2846, 0.8035], [0.2811, 0.877], [0.2853, 0.8329], [0.2976, 0.8142], [0.2796, 0.9278], [0.3118, 0.9733]];

function outlineShape(points: Array<[number, number]>, w: number, h: number): InstanceType<typeof THREE.Shape> {
  const s = new THREE.Shape();
  points.forEach(([x, y], i) => {
    const px = (x - 0.5) * w;
    const py = (y - 0.5) * h;
    if (i === 0) s.moveTo(px, py);
    else s.lineTo(px, py);
  });
  s.closePath();
  return s;
}

// UV ShapeGeometry/ExtrudeGeometry bawaan memakai koordinat bentuk;
// normalisasi ke 0..1 dari bounding box agar canvas texture menempel
// penuh pada muka bentuk custom.
function normalizeShapeUVs(geo: InstanceType<typeof THREE.BufferGeometry>): void {
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  if (!bb) return;
  const pos = geo.getAttribute('position') as InstanceType<typeof THREE.BufferAttribute>;
  const uv = geo.getAttribute('uv') as InstanceType<typeof THREE.BufferAttribute>;
  const w = Math.max(bb.max.x - bb.min.x, 0.0001);
  const h = Math.max(bb.max.y - bb.min.y, 0.0001);
  for (let i = 0; i < pos.count; i += 1) {
    uv.setXY(i, (pos.getX(i) - bb.min.x) / w, (pos.getY(i) - bb.min.y) / h);
  }
  uv.needsUpdate = true;
}

// Siluet gigi sederhana untuk canvas texture (klinik gigi).
function drawTooth(c2: CanvasRenderingContext2D, cx: number, cy: number, s: number, fill: string): void {
  c2.fillStyle = fill;
  c2.beginPath();
  c2.moveTo(cx - 0.42 * s, cy - 0.34 * s);
  c2.bezierCurveTo(cx - 0.5 * s, cy - 0.52 * s, cx - 0.2 * s, cy - 0.58 * s, cx, cy - 0.52 * s);
  c2.bezierCurveTo(cx + 0.2 * s, cy - 0.58 * s, cx + 0.5 * s, cy - 0.52 * s, cx + 0.42 * s, cy - 0.34 * s);
  c2.bezierCurveTo(cx + 0.38 * s, cy - 0.05 * s, cx + 0.34 * s, cy + 0.28 * s, cx + 0.24 * s, cy + 0.5 * s);
  c2.bezierCurveTo(cx + 0.16 * s, cy + 0.62 * s, cx + 0.08 * s, cy + 0.5 * s, cx + 0.05 * s, cy + 0.28 * s);
  c2.bezierCurveTo(cx + 0.02 * s, cy + 0.14 * s, cx - 0.02 * s, cy + 0.14 * s, cx - 0.05 * s, cy + 0.28 * s);
  c2.bezierCurveTo(cx - 0.08 * s, cy + 0.5 * s, cx - 0.16 * s, cy + 0.62 * s, cx - 0.24 * s, cy + 0.5 * s);
  c2.bezierCurveTo(cx - 0.34 * s, cy + 0.28 * s, cx - 0.38 * s, cy - 0.05 * s, cx - 0.42 * s, cy - 0.34 * s);
  c2.closePath();
  c2.fill();
}

// Molar outline hitam ala logo Jonathan Dental: mahkota bergelombang,
// akar kiri terisi solid, akar kanan melengkung sebagai garis.
function drawMolarOutline(c2: CanvasRenderingContext2D, cx: number, cy: number, s: number): void {
  c2.strokeStyle = '#101010';
  c2.lineWidth = 0.055 * s;
  c2.lineJoin = 'round';
  c2.lineCap = 'round';
  c2.beginPath();
  c2.moveTo(cx - 0.4 * s, cy - 0.28 * s);
  c2.bezierCurveTo(cx - 0.46 * s, cy - 0.5 * s, cx - 0.18 * s, cy - 0.56 * s, cx - 0.02 * s, cy - 0.48 * s);
  c2.bezierCurveTo(cx + 0.12 * s, cy - 0.58 * s, cx + 0.42 * s, cy - 0.52 * s, cx + 0.42 * s, cy - 0.3 * s);
  c2.bezierCurveTo(cx + 0.42 * s, cy - 0.08 * s, cx + 0.34 * s, cy + 0.1 * s, cx + 0.3 * s, cy + 0.3 * s);
  c2.bezierCurveTo(cx + 0.26 * s, cy + 0.5 * s, cx + 0.1 * s, cy + 0.52 * s, cx + 0.06 * s, cy + 0.3 * s);
  c2.bezierCurveTo(cx + 0.02 * s, cy + 0.12 * s, cx - 0.06 * s, cy + 0.12 * s, cx - 0.1 * s, cy + 0.28 * s);
  c2.stroke();
  // Akar kiri solid.
  c2.fillStyle = '#101010';
  c2.beginPath();
  c2.moveTo(cx - 0.4 * s, cy - 0.28 * s);
  c2.bezierCurveTo(cx - 0.4 * s, cy - 0.02 * s, cx - 0.36 * s, cy + 0.26 * s, cx - 0.26 * s, cy + 0.44 * s);
  c2.bezierCurveTo(cx - 0.18 * s, cy + 0.56 * s, cx - 0.08 * s, cy + 0.46 * s, cx - 0.1 * s, cy + 0.28 * s);
  c2.bezierCurveTo(cx - 0.12 * s, cy + 0.1 * s, cx - 0.2 * s, cy + 0.02 * s, cx - 0.3 * s, cy - 0.04 * s);
  c2.closePath();
  c2.fill();
}

// Path persegi membulat untuk badge dan panel canvas.
function rr(c2: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  c2.beginPath();
  c2.moveTo(x + r, y);
  c2.lineTo(x + w - r, y);
  c2.quadraticCurveTo(x + w, y, x + w, y + r);
  c2.lineTo(x + w, y + h - r);
  c2.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  c2.lineTo(x + r, y + h);
  c2.quadraticCurveTo(x, y + h, x, y + h - r);
  c2.lineTo(x, y + r);
  c2.quadraticCurveTo(x, y, x + r, y);
  c2.closePath();
}

// Batang silinder di antara dua titik (bracket dan brace diagonal).
function strut(
  parent: Group,
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  radius: number,
  mat: StdMat,
): Mesh {
  const a = new THREE.Vector3(ax, ay, az);
  const b = new THREE.Vector3(bx, by, bz);
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 8), mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(mesh);
  return mesh;
}

// Daun lebar sederhana dari bentuk runcing dua sisi.
function leaf(parent: Group, mat: StdMat, scale: number, x: number, y: number, z: number, rotZ: number, rotY: number): Mesh {
  const s = new THREE.Shape();
  s.moveTo(0, -0.6);
  s.quadraticCurveTo(0.34, -0.1, 0, 0.65);
  s.quadraticCurveTo(-0.34, -0.1, 0, -0.6);
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(s, 10), mat);
  mesh.scale.setScalar(scale);
  mesh.position.set(x, y, z);
  mesh.rotation.set(-0.25, rotY, rotZ);
  parent.add(mesh);
  return mesh;
}

  return {
    std,
    // Pustaka material fisik (putaran realistis): stainless
    // cermin/brushed, emas, dan akrilik clearcoat yang hidup
    // oleh environment senja PMREM di sign-scene.
    stainlessMirror: (): StdMat => stainlessMirrorMat(THREE),
    stainlessBrushed: (tint?: number): StdMat => stainlessBrushedMat(THREE, tint),
    goldMetal: (): StdMat => goldMetalMat(THREE),
    acrylicFace: (tex: InstanceType<typeof THREE.Texture>, emissiveColor?: number): StdMat =>
      acrylicFaceMat(THREE, tex, emissiveColor),
    acrylicColor: (color: number, emissive: number): StdMat => acrylicColorMat(THREE, color, emissive),
    canvasTexture,
    box,
    plane,
    ground,
    glowPlane,
    spillPlane,
    makeLetters,
    textContours,
    makeContourLetters,
    maybeYield,
    resetChunkStats,
    chunkStats,
    loadGlbModel,
    applyModelMaterials,
    DUREN_OUTLINE,
    CROWN_OUTLINE,
    outlineShape,
    normalizeShapeUVs,
    drawTooth,
    drawMolarOutline,
    rr,
    strut,
    leaf,
  };
}

export type StageHelpers = ReturnType<typeof createStageHelpers>;
