// Sembilan adegan produk untuk panggung one-scroll-scene beranda.
// Setiap adegan meniru aplikasi nyata dari foto proyek Talenta dengan
// nama merek, logo, dan bentuk aslinya (izin pemilik usaha), bukan
// teks generik. Urutan dek: tiga adegan huruf timbul lebih dulu
// setelah intro toko (Golden Break Billiard & Cafe, lobi PT Deep
// Digital Development, interior Raja Photo Studio), lalu totem BPJS
// Ketenagakerjaan, papan nama DAP dan ONEDATTA CELL, papan praktik
// Klinik Gigi Widjaja, branding toko Hannochs, neon box custom
// Duren Story, dan neon box bulat Jonathan Dental. Adegan dibangun
// malas (lazy) pada grupnya sendiri di offset X besar agar kamera
// bisa terbang antar adegan dalam satu renderer yang sama dengan
// adegan toko.

import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import type { Font } from 'three/examples/jsm/loaders/FontLoader.js';

type ThreeModule = typeof import('three');
type StdMat = InstanceType<ThreeModule['MeshStandardMaterial']>;
type Group = InstanceType<ThreeModule['Group']>;
type Mesh = InstanceType<ThreeModule['Mesh']>;

export interface StageSceneContext {
  font: Font | null;
  radialTex: InstanceType<ThreeModule['CanvasTexture']>;
  buildRectFrame: (THREE: ThreeModule, w: number, h: number, d: number) => Group;
  makeRibbedFrameMaterial: (THREE: ThreeModule, vertical?: boolean) => StdMat;
}

export interface StageScene {
  key: string;
  group: Group;
  offsetX: number;
  focusCenter: { x: number; y: number; z: number };
  focusHalf: { x: number; y: number; z: number };
  az: number;
  pol: number;
  bg: InstanceType<ThreeModule['Color']>;
  build: () => void;
  applyState: (v: number) => void;
}

export interface StageDeck {
  group: Group;
  scenes: StageScene[];
}

const GROUND_Y = -2.2;
const FONT_STACK = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif';
const ROUND_FONT = '"Arial Rounded MT Bold", "Arial Black", Arial, sans-serif';
const SCRIPT_FONT = 'italic 700 120px "Segoe Script", "Brush Script MT", Georgia, serif';

export function createStageDeck(THREE: ThreeModule, ctx: StageSceneContext): StageDeck {
  const group = new THREE.Group();
  group.visible = false;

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

  function ground(parent: Group, mat: StdMat, w = 26, d = 14, z = 2.4): Mesh {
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
  function textContours(text: string, font: string, strokePx: number): Array<Array<[number, number]>> {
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
    const img = c2.getImageData(0, 0, c.width, c.height);
    const W = c.width;
    const H = c.height;
    const at = (x: number, y: number): boolean =>
      x >= 0 && y >= 0 && x < W && y < H && img.data[(y * W + x) * 4 + 3] > 128;
    // Segmen marching squares per sel, dirantai menurut titik ujung.
    type Pt = [number, number];
    const segMap = new Map<string, Pt[]>();
    const key = (p: Pt): string => `${p[0]},${p[1]}`;
    const addSeg = (a: Pt, b: Pt): void => {
      const k = key(a);
      const arr = segMap.get(k);
      if (arr) arr.push(b);
      else segMap.set(k, [b]);
    };
    for (let y = 0; y < H - 1; y += 1) {
      for (let x = 0; x < W - 1; x += 1) {
        const tl = at(x, y);
        const tr = at(x + 1, y);
        const br = at(x + 1, y + 1);
        const bl = at(x, y + 1);
        const idx = (tl ? 8 : 0) | (tr ? 4 : 0) | (br ? 2 : 0) | (bl ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        const T: Pt = [x + 0.5, y];
        const R: Pt = [x + 1, y + 0.5];
        const B: Pt = [x + 0.5, y + 1];
        const L: Pt = [x, y + 0.5];
        const table: Record<number, Array<[Pt, Pt]>> = {
          1: [[L, B]], 2: [[B, R]], 3: [[L, R]], 4: [[T, R]], 5: [[L, T], [B, R]],
          6: [[T, B]], 7: [[L, T]], 8: [[T, L]], 9: [[T, B]], 10: [[T, R], [L, B]],
          11: [[T, R]], 12: [[L, R]], 13: [[B, R]], 14: [[L, B]],
        };
        (table[idx] || []).forEach(([a, b]) => addSeg(a, b));
      }
    }
    // Rantai tak berarah: segmen dapat dilalui dua arah, di
    // persimpangan dipilih kelanjutan paling lurus. Rantai berarah
    // mudah putus karena arah tabel marching squares tidak konsisten
    // di sel pelana, menghasilkan poligon pecah.
    const adj = new Map<string, Pt[]>();
    segMap.forEach((ends, k) => {
      const a = k.split(',').map(Number) as Pt;
      ends.forEach((b) => {
        if (!adj.has(key(a))) adj.set(key(a), []);
        if (!adj.has(key(b))) adj.set(key(b), []);
        adj.get(key(a))!.push(b);
        adj.get(key(b))!.push(a);
      });
    });
    const ekey = (a: Pt, b: Pt): string =>
      key(a) < key(b) ? `${key(a)}|${key(b)}` : `${key(b)}|${key(a)}`;
    const polys: Pt[][] = [];
    const used = new Set<string>();
    adj.forEach((ends, k) => {
      const a = k.split(',').map(Number) as Pt;
      ends.forEach((b) => {
        if (used.has(ekey(a, b))) return;
        const poly: Pt[] = [a, b];
        used.add(ekey(a, b));
        let cur = b;
        for (let guard = 0; guard < 40000; guard += 1) {
          const nexts = (adj.get(key(cur)) ?? []).filter((n) => !used.has(ekey(cur, n)));
          if (nexts.length === 0) break;
          const prev = poly[poly.length - 2];
          const dvx = cur[0] - prev[0];
          const dvy = cur[1] - prev[1];
          const nxt = nexts.reduce((best, q) =>
            (q[0] - cur[0]) * dvx + (q[1] - cur[1]) * dvy >
            (best[0] - cur[0]) * dvx + (best[1] - cur[1]) * dvy ? q : best, nexts[0]);
          used.add(ekey(cur, nxt));
          if (nxt[0] === a[0] && nxt[1] === a[1]) break;
          poly.push(nxt);
          cur = nxt;
        }
        if (poly.length > 8) polys.push(poly);
      });
    });
    // Sederhanakan poligon (Douglas-Peucker) agar ekstrusi ringan.
    const simplify = (pts: Pt[], eps: number): Pt[] => {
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
      while (stack.length) {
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
    const simplifyRing = (pts: Pt[], eps: number): Pt[] => {
      if (pts.length < 4) return pts;
      let farI = 0;
      let farD = -1;
      pts.forEach((p, i) => {
        const d = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]);
        if (d > farD) { farD = d; farI = i; }
      });
      const a = simplify(pts.slice(0, farI + 1), eps);
      const b = simplify([...pts.slice(farI), pts[0]], eps);
      return [...a.slice(0, -1), ...b.slice(0, -1)];
    };
    return polys.map((p) => simplifyRing(p, 1.6)).filter((p) => p.length > 3);
  }

  function makeContourLetters(
    text: string,
    font: string,
    strokePx: number,
    width: number,
    depth: number,
    faceMat: StdMat,
    sideMat: StdMat,
  ): Group | null {
    const polys = textContours(text, font, strokePx);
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
    const depthOf = polys.map((p, i) =>
      polys.reduce((n, q, j) => (i !== j && contains(q, p[0]) ? n + 1 : n), 0));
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
    const shapes = outers.map((o) => {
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
      return s;
    });
    const geo = new THREE.ExtrudeGeometry(shapes, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 1,
      curveSegments: 4,
    });
    const mesh = new THREE.Mesh(geo, [faceMat, sideMat]);
    const g = new THREE.Group();
    g.add(mesh);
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
        ? mesh.material.map(assign)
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

  interface SceneDef {
    key: string;
    focusCenter: { x: number; y: number; z: number };
    focusHalf: { x: number; y: number; z: number };
    az: number;
    pol: number;
    bg: number;
    buildInto: (g: Group) => (v: number) => void;
  }

  const defs: SceneDef[] = [];

  // --- 1. Golden Break Billiard & Cafe: huruf akrilik + maskot (siang) ---
  defs.push({
    key: 'huruf-akrilik-logo',
    focusCenter: { x: 0, y: 0.35, z: 0.3 },
    focusHalf: { x: 5.0, y: 2.9, z: 1.6 },
    az: 0.14,
    pol: 1.3,
    bg: 0xa8c8d4,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0xd4e9f0, 0x4a5a52, 0.95));
      const sun = new THREE.DirectionalLight(0xfff3da, 1.5);
      sun.position.set(-6, 9, 7);
      g.add(sun);
      const front = new THREE.PointLight(0xffd76a, 0, 12, 1.8);
      front.position.set(0.4, 1.2, 2.6);
      g.add(front);

      // Fasad gudang biru cerah: bidang atas sedikit lebih gelap,
      // pita signage cyan terang dengan sambungan panel vertikal.
      box(g, 10.6, 4.5, 0.6, std({ color: 0x0a7ab5, roughness: 0.9 }), 0, 0, -0.8);
      const bandTex = canvasTexture(1024, 256, (c2, w, h) => {
        c2.fillStyle = '#0d94c6';
        c2.fillRect(0, 0, w, h);
        c2.fillStyle = 'rgba(255,255,255,0.08)';
        c2.fillRect(0, 0, w, 26);
        c2.fillStyle = 'rgba(4,60,92,0.55)';
        for (let x = 0; x <= w; x += 128) c2.fillRect(x, 0, 4, h);
        c2.fillRect(0, h - 8, w, 8);
      });
      box(g, 10.6, 2.0, 0.1, std({ map: bandTex, roughness: 0.85 }), 0, 1.15, -0.47);
      const gableShape = new THREE.Shape();
      gableShape.moveTo(-5.3, 0);
      gableShape.lineTo(5.3, 0);
      gableShape.lineTo(0, 1.65);
      gableShape.closePath();
      const gable = new THREE.Mesh(
        new THREE.ExtrudeGeometry(gableShape, { depth: 0.7, bevelEnabled: false }),
        std({ color: 0x0a7ab5, roughness: 0.9 }),
      );
      gable.position.set(0, 2.25, -1.15);
      g.add(gable);
      // Lis atap tipis abu gelap mengikuti dua lereng segitiga.
      const roofMat = std({ color: 0x3a4a52, roughness: 0.7, metalness: 0.3 });
      const roofL = box(g, 5.9, 0.05, 0.8, roofMat, -2.62, 3.1, -0.8);
      roofL.rotation.z = 0.3;
      const roofR = box(g, 5.9, 0.05, 0.8, roofMat, 2.62, 3.1, -0.8);
      roofR.rotation.z = -0.3;
      // Jendela pentagon navy ramping di segitiga atap, bingkai tipis.
      const pentShape = new THREE.Shape();
      pentShape.moveTo(-1.02, -0.3);
      pentShape.lineTo(1.02, -0.3);
      pentShape.lineTo(1.02, 0.02);
      pentShape.lineTo(0, 0.44);
      pentShape.lineTo(-1.02, 0.02);
      pentShape.closePath();
      const pentFrame = new THREE.Mesh(
        new THREE.ShapeGeometry(pentShape),
        std({ color: 0x9fb4bc, roughness: 0.6 }),
      );
      pentFrame.scale.set(1.05, 1.12, 1);
      pentFrame.position.set(0, 2.82, -0.44);
      g.add(pentFrame);
      const pentWin = new THREE.Mesh(
        new THREE.ShapeGeometry(pentShape),
        std({ color: 0x16283f, roughness: 0.25, metalness: 0.3 }),
      );
      pentWin.position.set(0, 2.82, -0.42);
      g.add(pentWin);
      // Pilar merah hanya di kedua tepi fasad, di bawah pita signage.
      const pillarMat = std({ color: 0xd8232a, roughness: 0.8 });
      [-5.12, 5.12].forEach((x) => box(g, 0.42, 2.5, 0.36, pillarMat, x, -1.0, -0.42));
      // Deret lampu soffit kecil di bawah pita signage.
      const soffitMat = std({ color: 0xf4f6f2, emissive: new THREE.Color(0xfff2cf), emissiveIntensity: 0.25, roughness: 0.5 });
      [-3.6, -1.8, 0, 1.8, 3.6].forEach((x) => box(g, 0.8, 0.04, 0.22, soffitMat, x, 0.12, -0.4));

      // Rolling door abu bergaris vertikal dan pintu gelap di tengah.
      const shutterTex = canvasTexture(512, 512, (c2, w, h) => {
        c2.fillStyle = '#93999e';
        c2.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += 30) {
          const grad = c2.createLinearGradient(x, 0, x + 30, 0);
          grad.addColorStop(0, '#767d83');
          grad.addColorStop(0.5, '#aeb4b9');
          grad.addColorStop(1, '#767d83');
          c2.fillStyle = grad;
          c2.fillRect(x, 0, 30, h);
        }
      });
      shutterTex.wrapS = THREE.RepeatWrapping;
      shutterTex.repeat.set(2, 1);
      const shutterMat = std({ map: shutterTex, roughness: 0.65, metalness: 0.35 });
      plane(g, 3.3, 2.35, shutterMat, -1.85, -1.05, -0.47);
      plane(g, 3.3, 2.35, shutterMat, 2.25, -1.05, -0.47);
      box(g, 1.25, 2.35, 0.06, std({ color: 0x10181d, roughness: 0.9 }), 0.2, -1.05, -0.47);

      // Maskot bola kuning mengikuti foto: mata melirik ke atas kanan,
      // mulut terbuka lebar, jempol di tepi kanan wajah, tangan kiri
      // menggenggam stik di tepi kiri.
      const mascotTex = canvasTexture(512, 512, (c2, w, h) => {
        const cx = w / 2;
        const cy = h / 2;
        const grad = c2.createRadialGradient(cx - 60, cy - 80, 40, cx, cy, 250);
        grad.addColorStop(0, '#ffec70');
        grad.addColorStop(0.65, '#ffd60a');
        grad.addColorStop(1, '#f5bd00');
        c2.fillStyle = grad;
        c2.beginPath();
        c2.arc(cx, cy, 246, 0, Math.PI * 2);
        c2.fill();
        c2.strokeStyle = '#1d2b33';
        c2.lineWidth = 9;
        c2.stroke();
        // Mata oval besar, pupil melirik ke atas kanan seperti foto.
        [-72, 72].forEach((dx) => {
          c2.fillStyle = '#ffffff';
          c2.beginPath();
          c2.ellipse(cx + dx, cy - 58, 40, 54, 0, 0, Math.PI * 2);
          c2.fill();
          c2.strokeStyle = '#1d2b33';
          c2.lineWidth = 6;
          c2.stroke();
          c2.fillStyle = '#1d2b33';
          c2.beginPath();
          c2.ellipse(cx + dx + 14, cy - 74, 17, 23, 0, 0, Math.PI * 2);
          c2.fill();
          c2.fillStyle = '#ffffff';
          c2.beginPath();
          c2.arc(cx + dx + 20, cy - 84, 6, 0, Math.PI * 2);
          c2.fill();
        });
        // Alis melengkung tipis.
        c2.strokeStyle = '#1d2b33';
        c2.lineWidth = 8;
        c2.lineCap = 'round';
        c2.beginPath();
        c2.arc(cx - 74, cy - 118, 30, Math.PI * 1.2, Math.PI * 1.8);
        c2.stroke();
        c2.beginPath();
        c2.arc(cx + 74, cy - 118, 30, Math.PI * 1.2, Math.PI * 1.8);
        c2.stroke();
        // Mulut terbuka lebar dengan gigi atas dan lidah merah muda.
        c2.fillStyle = '#6b2320';
        c2.beginPath();
        c2.moveTo(cx - 66, cy + 26);
        c2.quadraticCurveTo(cx, cy + 118, cx + 66, cy + 26);
        c2.quadraticCurveTo(cx, cy + 52, cx - 66, cy + 26);
        c2.closePath();
        c2.fill();
        c2.strokeStyle = '#1d2b33';
        c2.lineWidth = 6;
        c2.stroke();
        c2.fillStyle = '#ffffff';
        c2.beginPath();
        c2.moveTo(cx - 52, cy + 34);
        c2.quadraticCurveTo(cx, cy + 52, cx + 52, cy + 34);
        c2.lineTo(cx + 44, cy + 52);
        c2.quadraticCurveTo(cx, cy + 66, cx - 44, cy + 52);
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#ff8b96';
        c2.beginPath();
        c2.ellipse(cx + 6, cy + 82, 30, 13, 0, 0, Math.PI * 2);
        c2.fill();
        // Pipi merona samar.
        c2.fillStyle = 'rgba(255,130,110,0.4)';
        c2.beginPath();
        c2.ellipse(cx - 132, cy + 22, 24, 14, 0, 0, Math.PI * 2);
        c2.ellipse(cx + 132, cy + 22, 24, 14, 0, 0, Math.PI * 2);
        c2.fill();
        // Tangan jempol putih di tepi kanan wajah.
        c2.fillStyle = '#ffffff';
        c2.strokeStyle = '#1d2b33';
        c2.lineWidth = 6;
        rr(c2, cx + 150, cy + 58, 58, 52, 16);
        c2.fill();
        c2.stroke();
        rr(c2, cx + 162, cy + 16, 22, 52, 10);
        c2.fill();
        c2.stroke();
        c2.beginPath();
        c2.moveTo(cx + 164, cy + 76);
        c2.lineTo(cx + 196, cy + 76);
        c2.stroke();
        // Tangan kiri menggenggam stik di tepi kiri wajah.
        c2.beginPath();
        c2.arc(cx - 216, cy + 30, 24, 0, Math.PI * 2);
        c2.fill();
        c2.stroke();
      });
      const mascotMat = std({
        map: mascotTex,
        emissiveMap: mascotTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.1,
        roughness: 0.5,
        transparent: true,
      });
      // Badan maskot dari Sculta (sculta/golden.sculta): cakram,
      // kaki, sepatu, stik biliar. Wajah tetap canvas texture.
      const mascotBodyMat = std({
        color: 0xffd60a,
        emissive: new THREE.Color(0xffc40c),
        emissiveIntensity: 0.1,
        roughness: 0.5,
      });
      const mascotGroup = new THREE.Group();
      mascotGroup.position.set(-3.5, 1.32, -0.4);
      g.add(mascotGroup);
      void loadGlbModel('golden', async () => (await import('../data/models/golden')).GOLDEN_GLB_B64)
        .then((model) => {
          applyModelMaterials(model, {
            mascot: mascotBodyMat,
            dark: std({ color: 0x1d2b33, roughness: 0.6 }),
            cue: std({ color: 0xe8dcc4, roughness: 0.45 }),
            tip: std({ color: 0x2a6fd1, roughness: 0.5 }),
            butt: std({ color: 0x3a2c20, roughness: 0.55 }),
          });
          mascotGroup.add(model);
        })
        .catch(() => undefined);
      const mascotFace = new THREE.Mesh(new THREE.CircleGeometry(0.68, 40), mascotMat);
      mascotFace.position.set(-3.5, 1.32, -0.355);
      g.add(mascotFace);

      // Huruf kuning dua baris mengikuti foto: baris utama bulat
      // gemuk, baris bawah serif tebal lebih kecil, bayangan biru
      // gelap bergeser ke kanan bawah seperti bayangan matahari.
      const faceMat = std({
        color: 0xffd400,
        emissive: new THREE.Color(0xffc40c),
        emissiveIntensity: 0.08,
        roughness: 0.4,
      });
      const sideMat = std({
        color: 0xd9a40a,
        emissive: new THREE.Color(0xffb300),
        emissiveIntensity: 0.04,
        roughness: 0.5,
      });
      const shadowMat = std({ color: 0x06405f, roughness: 0.85, transparent: true, opacity: 0.6 });
      const fallbackMats: StdMat[] = [];
      const register = (m: StdMat): void => {
        fallbackMats.push(m);
      };
      const ROUND_BOLD = '900 {S}px "DejaVu Sans", "Arial Rounded MT Bold", Arial, sans-serif';
      const SERIF_BOLD = '700 {S}px "DejaVu Serif", Georgia, "Times New Roman", serif';
      const buildLine = (
        text: string,
        font: string,
        stroke: number,
        width: number,
        x: number,
        y: number,
      ): void => {
        const sh = makeContourLetters(text, font, stroke, width, 0.06, shadowMat, shadowMat);
        if (sh) {
          sh.position.set(x + 0.07, y - 0.08, -0.45);
          g.add(sh);
        }
        const line = makeContourLetters(text, font, stroke, width, 0.18, faceMat, sideMat)
          ?? makeLetters(text, width, 0.18, faceMat, sideMat, register);
        line.position.set(x, y, -0.42);
        g.add(line);
      };
      buildLine('GOLDEN BREAK', ROUND_BOLD, 26, 6.7, 1.15, 1.62);
      buildLine('BILLIARD & CAFE', SERIF_BOLD, 6, 4.7, 1.15, 0.78);
      const glow = glowPlane(g, 8.5, 3.4, 0xffd76a, 0.6, 1.2, -0.12);

      // Paving heksagonal di depan bangunan.
      const paveTex = canvasTexture(512, 512, (c2, w, h) => {
        c2.fillStyle = '#8a8d88';
        c2.fillRect(0, 0, w, h);
        const r = 40;
        for (let row = 0; row < 9; row += 1) {
          for (let col = 0; col < 9; col += 1) {
            const cx = col * r * 1.74 + (row % 2 ? r * 0.87 : 0);
            const cy = row * r * 1.5;
            const shade = 148 + ((row * 7 + col * 13) % 5) * 8;
            c2.fillStyle = `rgb(${shade},${shade - 2},${shade - 10})`;
            c2.beginPath();
            for (let k = 0; k < 6; k += 1) {
              const a = (Math.PI / 3) * k + Math.PI / 6;
              const px = cx + (r - 3) * Math.cos(a);
              const py = cy + (r - 3) * Math.sin(a);
              if (k === 0) c2.moveTo(px, py);
              else c2.lineTo(px, py);
            }
            c2.closePath();
            c2.fill();
          }
        }
      });
      paveTex.wrapS = THREE.RepeatWrapping;
      paveTex.wrapT = THREE.RepeatWrapping;
      paveTex.repeat.set(5, 3);
      ground(g, std({ map: paveTex, roughness: 0.95 }), 26, 13, 2.8);
      return (v) => {
        faceMat.emissiveIntensity = 0.08 + 0.85 * v;
        sideMat.emissiveIntensity = 0.04 + 0.4 * v;
        fallbackMats.forEach((m) => {
          m.emissiveIntensity = 0.9 * v;
        });
        mascotMat.emissiveIntensity = 0.1 + 0.9 * v;
        mascotBodyMat.emissiveIntensity = 0.1 + 0.7 * v;
        soffitMat.emissiveIntensity = 0.25 + 0.8 * v;
        front.intensity = 4.5 * v;
        glow.opacity = 0.22 * v;
      };
    },
  });

  // --- 2. PT Deep Digital Development: logo D + huruf silver lobi ---
  defs.push({
    key: 'huruf-logo-interior',
    focusCenter: { x: 0, y: 0.2, z: 0 },
    focusHalf: { x: 4.2, y: 2.6, z: 1.4 },
    az: 0.22,
    pol: 1.35,
    bg: 0x2a2118,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0xffe3c0, 0x2a1c10, 0.55));
      const warm = new THREE.PointLight(0xffd9a0, 2.5, 14, 1.7);
      warm.position.set(0, 1.6, 3.2);
      g.add(warm);
      const key = new THREE.DirectionalLight(0xfff1d8, 0.7);
      key.position.set(3, 5, 6);
      g.add(key);

      // Dinding slat kayu vertikal cokelat muda.
      const slatTex = canvasTexture(1024, 512, (c2, w, h) => {
        c2.fillStyle = '#8a5f36';
        c2.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += 34) {
          const grad = c2.createLinearGradient(x, 0, x + 34, 0);
          grad.addColorStop(0, '#7a522c');
          grad.addColorStop(0.45, '#b98a5e');
          grad.addColorStop(0.75, '#a1764a');
          grad.addColorStop(1, '#6e4826');
          c2.fillStyle = grad;
          c2.fillRect(x, 0, 34, h);
          c2.fillStyle = 'rgba(40,24,10,0.75)';
          c2.fillRect(x, 0, 3, h);
        }
        c2.fillStyle = 'rgba(255,230,190,0.06)';
        for (let i = 0; i < 40; i += 1) c2.fillRect((i * 67) % w, 0, 2, h);
      });
      slatTex.wrapS = THREE.RepeatWrapping;
      slatTex.repeat.set(2, 1);
      box(g, 8.6, 5.2, 0.3, std({ map: slatTex, roughness: 0.85 }), -0.5, 0.4, -0.85);
      // Panel kayu gelap di tepi kiri.
      box(g, 0.9, 5.2, 0.34, std({ color: 0x5d3d23, roughness: 0.9 }), -5.15, 0.4, -0.83);

      // Panel travertine kanan dengan serat vertikal halus.
      const travTex = canvasTexture(384, 768, (c2, w, h) => {
        c2.fillStyle = '#c8a87e';
        c2.fillRect(0, 0, w, h);
        let seed = 31;
        const rand = (): number => {
          seed = (seed * 16807) % 2147483647;
          return seed / 2147483647;
        };
        for (let i = 0; i < 90; i += 1) {
          const x = rand() * w;
          c2.strokeStyle = `rgba(${140 + Math.floor(rand() * 50)},${105 + Math.floor(rand() * 35)},70,0.35)`;
          c2.lineWidth = 1 + rand() * 3;
          c2.beginPath();
          c2.moveTo(x, 0);
          c2.lineTo(x + (rand() - 0.5) * 24, h);
          c2.stroke();
        }
      });
      box(g, 1.9, 5.2, 0.24, std({ map: travTex, roughness: 0.4, metalness: 0.05 }), 4.15, 0.4, -0.72);
      // Strip LED vertikal hangat di pertemuan slat dan travertine.
      const stripMat = std({
        color: 0xfff3dd,
        emissive: new THREE.Color(0xffe9c4),
        emissiveIntensity: 0.2,
        roughness: 0.4,
      });
      box(g, 0.07, 4.6, 0.05, stripMat, 3.24, 0.4, -0.58);
      box(g, 0.06, 4.6, 0.05, stripMat, -4.62, 0.4, -0.6);
      const stripGlow = glowPlane(g, 0.9, 4.8, 0xffdfae, 3.24, 0.4, -0.5);

      // Plafon dengan dua downlight bundar dan lantai lobi.
      box(g, 10.4, 0.18, 3.6, std({ color: 0xe9e2d4, roughness: 0.9 }), 0, 3.05, 0.6);
      box(g, 10.4, 0.3, 0.3, std({ color: 0x8b93a0, roughness: 0.9 }), 0, 3.2, 2.3);
      const downMat = std({
        color: 0xfff3dd,
        emissive: new THREE.Color(0xffe9c4),
        emissiveIntensity: 0.6,
        roughness: 0.4,
      });
      [-1.6, 2.2].forEach((x) => {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 20), downMat);
        disc.position.set(x, 2.95, 0.7);
        g.add(disc);
      });
      ground(g, std({ color: 0x4a3a28, roughness: 0.45, metalness: 0.1 }), 22, 12, 2.2);

      // Logo D: cangkang biru, bar bawah oranye, dua piksel oranye.
      const logoGroup = new THREE.Group();
      logoGroup.position.set(-0.35, 1.4, -0.68);
      logoGroup.scale.setScalar(1.12);
      g.add(logoGroup);
      const dShape = new THREE.Shape();
      dShape.moveTo(-0.55, -0.7);
      dShape.lineTo(0.06, -0.7);
      dShape.quadraticCurveTo(0.74, -0.7, 0.74, 0);
      dShape.quadraticCurveTo(0.74, 0.7, 0.06, 0.7);
      dShape.lineTo(-0.55, 0.7);
      dShape.closePath();
      const hole = new THREE.Path();
      hole.moveTo(-0.26, -0.41);
      hole.lineTo(0.03, -0.41);
      hole.quadraticCurveTo(0.44, -0.41, 0.44, 0);
      hole.quadraticCurveTo(0.44, 0.41, 0.03, 0.41);
      hole.lineTo(-0.26, 0.41);
      hole.closePath();
      dShape.holes.push(hole);
      const blueMat = std({
        color: 0x1d55d6,
        emissive: new THREE.Color(0x2a6ae8),
        emissiveIntensity: 0.08,
        roughness: 0.35,
        metalness: 0.15,
      });
      const dMesh = new THREE.Mesh(
        new THREE.ExtrudeGeometry(dShape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 2, curveSegments: 24 }),
        blueMat,
      );
      logoGroup.add(dMesh);
      const orangeMat = std({
        color: 0xf2762e,
        emissive: new THREE.Color(0xff8c42),
        emissiveIntensity: 0.08,
        roughness: 0.4,
      });
      // Bar oranye bawah: menutup kaki D dan dasar lubang tengah.
      const barShape = new THREE.Shape();
      barShape.moveTo(-0.55, -0.7);
      barShape.lineTo(0.24, -0.7);
      barShape.quadraticCurveTo(0.42, -0.52, 0.36, -0.28);
      barShape.lineTo(-0.04, -0.16);
      barShape.lineTo(-0.55, -0.16);
      barShape.closePath();
      const bar = new THREE.Mesh(
        new THREE.ExtrudeGeometry(barShape, { depth: 0.03, bevelEnabled: false, curveSegments: 16 }),
        orangeMat,
      );
      bar.position.z = 0.185;
      logoGroup.add(bar);
      // Dua piksel oranye melangkah ke kiri atas batang D.
      box(logoGroup, 0.24, 0.24, 0.19, orangeMat, -0.84, -0.02, 0.09);
      box(logoGroup, 0.15, 0.15, 0.19, orangeMat, -1.06, 0.3, 0.09);

      // Huruf silver dua baris rata kiri di bawah logo, lebih kecil
      // dari logo, dengan salinan bayangan lembut di belakang.
      const faceMat = std({
        color: 0xd7dde2,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.04,
        roughness: 0.3,
        metalness: 0.85,
      });
      const sideMat = std({ color: 0x8f979e, roughness: 0.35, metalness: 0.85 });
      const shadowMat = std({ color: 0x2a1a0c, roughness: 0.9, transparent: true, opacity: 0.5 });
      const fallbackMats: StdMat[] = [];
      const register = (m: StdMat): void => {
        fallbackMats.push(m);
      };
      const noop = (): void => undefined;
      const leftEdge = -1.6;
      const w1 = 3.7;
      const w2 = 3.4;
      if (ctx.font) {
        const sh1 = makeLetters('PT DEEP DIGITAL', w1, 0.08, shadowMat, shadowMat, noop);
        sh1.position.set(leftEdge + w1 / 2 + 0.06, 0.12, -0.7);
        g.add(sh1);
        const sh2 = makeLetters('DEVELOPMENT', w2, 0.08, shadowMat, shadowMat, noop);
        sh2.position.set(leftEdge + w2 / 2 + 0.06, -0.58, -0.7);
        g.add(sh2);
      }
      const line1 = makeLetters('PT DEEP DIGITAL', w1, 0.14, faceMat, sideMat, register);
      line1.position.set(leftEdge + w1 / 2, 0.2, -0.68);
      g.add(line1);
      const line2 = makeLetters('DEVELOPMENT', w2, 0.14, faceMat, sideMat, register);
      line2.position.set(leftEdge + w2 / 2, -0.5, -0.68);
      g.add(line2);
      const glow = glowPlane(g, 6.5, 3.8, 0xffe0b0, -0.2, 0.55, -0.45);
      return (v) => {
        blueMat.emissiveIntensity = 0.08 + 0.55 * v;
        orangeMat.emissiveIntensity = 0.08 + 0.6 * v;
        faceMat.emissiveIntensity = 0.04 + 0.4 * v;
        fallbackMats.forEach((m) => {
          m.emissiveIntensity = 0.5 * v;
        });
        stripMat.emissiveIntensity = 0.2 + 1.8 * v;
        downMat.emissiveIntensity = 0.6 + 1.4 * v;
        warm.intensity = 2.5 + 3.5 * v;
        glow.opacity = 0.16 * v;
        stripGlow.opacity = 0.3 * v;
      };
    },
  });

  // --- 3. Raja Photo Studio: neon box mahkota kuning + huruf RAJA ---
  defs.push({
    key: 'studio-interior',
    focusCenter: { x: 0, y: 0.2, z: 0 },
    focusHalf: { x: 4.0, y: 2.6, z: 1.4 },
    az: 0.12,
    pol: 1.35,
    bg: 0x3a3540,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0xfff1dc, 0x4a4238, 0.85));
      const warm = new THREE.PointLight(0xffd9a0, 2.4, 13, 1.7);
      warm.position.set(0, 1.2, 3.2);
      g.add(warm);
      const key = new THREE.DirectionalLight(0xfff1d8, 0.85);
      key.position.set(3, 5, 6);
      g.add(key);

      // Dinding atas abu ungu gelap dan plafon terang.
      box(g, 10.6, 5.6, 0.3, std({ color: 0x5c5566, roughness: 0.95 }), 0, 0.5, -1.0);
      box(g, 10.6, 0.16, 3.8, std({ color: 0xe9e6df, roughness: 0.9 }), 0, 3.25, 0.7);
      const ceilMat = std({
        color: 0xfff3dd,
        emissive: new THREE.Color(0xffe9c4),
        emissiveIntensity: 0.7,
        roughness: 0.4,
      });
      [-2.2, 1.8].forEach((x) => {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 18), ceilMat);
        disc.position.set(x, 3.16, 0.9);
        g.add(disc);
      });
      ground(g, std({ color: 0xd9d5cc, roughness: 0.35, metalness: 0.05 }), 22, 12, 2.4);

      // Panel inset abu muda bertekstur dengan sudut kanan atas membulat.
      const cementTex = canvasTexture(1024, 640, (c2, w, h) => {
        c2.fillStyle = '#b8b1a5';
        c2.fillRect(0, 0, w, h);
        let seed = 23;
        const rand = (): number => {
          seed = (seed * 16807) % 2147483647;
          return seed / 2147483647;
        };
        for (let i = 0; i < 3200; i += 1) {
          const shade = 140 + Math.floor(rand() * 55);
          c2.fillStyle = `rgba(${shade},${shade - 3},${shade - 10},0.4)`;
          c2.fillRect(rand() * w, rand() * h, 2 + rand() * 8, 2 + rand() * 5);
        }
      });
      const panelShape = new THREE.Shape();
      panelShape.moveTo(-3.7, -2.15);
      panelShape.lineTo(3.7, -2.15);
      panelShape.lineTo(3.7, 1.4);
      panelShape.quadraticCurveTo(3.7, 2.15, 2.95, 2.15);
      panelShape.lineTo(-3.7, 2.15);
      panelShape.closePath();
      const edgeMat = std({
        color: 0xf4f7f2,
        emissive: new THREE.Color(0xeef6ff),
        emissiveIntensity: 0.15,
        roughness: 0.4,
      });
      const edgeMesh = new THREE.Mesh(new THREE.ShapeGeometry(panelShape, 20), edgeMat);
      edgeMesh.scale.set(1.02, 1.025, 1);
      edgeMesh.position.set(-0.7, 0.1, -0.83);
      g.add(edgeMesh);
      const panelGeo = new THREE.ExtrudeGeometry(panelShape, { depth: 0.14, bevelEnabled: false, curveSegments: 20 });
      normalizeShapeUVs(panelGeo);
      const panel = new THREE.Mesh(panelGeo, std({ map: cementTex, roughness: 0.9 }));
      panel.position.set(-0.7, 0.1, -0.82);
      g.add(panel);
      const panelGlow = glowPlane(g, 8.4, 4.8, 0xdfeaf5, -0.7, 0.1, -0.6);

      // Neon box mahkota mengikuti foto: pita kuning lebar dan
      // dangkal, tepi bawah melengkung naik di tengah, tepi atas
      // tiga puncak mahkota lebar (sayap kiri, puncak tengah, sayap
      // kanan) dengan takik landai, ujung samping meruncing datar.
      const crownShape = new THREE.Shape();
      crownShape.moveTo(-2.35, -0.28);
      crownShape.lineTo(-2.35, 0.05);
      crownShape.lineTo(-1.72, 0.16);
      crownShape.lineTo(-1.18, 0.52);
      crownShape.lineTo(-0.62, 0.3);
      crownShape.lineTo(-0.3, 0.58);
      crownShape.quadraticCurveTo(0, 0.66, 0.3, 0.58);
      crownShape.lineTo(0.62, 0.3);
      crownShape.lineTo(1.18, 0.52);
      crownShape.lineTo(1.72, 0.16);
      crownShape.lineTo(2.35, 0.05);
      crownShape.lineTo(2.35, -0.28);
      crownShape.quadraticCurveTo(1.2, -0.02, 0, 0.02);
      crownShape.quadraticCurveTo(-1.2, -0.02, -2.35, -0.28);
      crownShape.closePath();
      const crownGroup = new THREE.Group();
      crownGroup.position.set(-0.7, 0.95, -0.62);
      g.add(crownGroup);
      // Badan mahkota dari Sculta (sculta/raja.sculta, siluet trace
      // foto); muka berteks tetap canvas texture di depannya.
      const crownBodyMat = std({
        color: 0xffe600,
        emissive: new THREE.Color(0xffd60a),
        emissiveIntensity: 0.1,
        roughness: 0.5,
      });
      void loadGlbModel('raja', async () => (await import('../data/models/raja')).RAJA_GLB_B64)
        .then((model) => {
          applyModelMaterials(model, { crown: crownBodyMat });
          crownGroup.add(model);
        })
        .catch(() => {
          const fallback = new THREE.Mesh(
            new THREE.ExtrudeGeometry(crownShape, { depth: 0.16, bevelEnabled: false, curveSegments: 24 }),
            crownBodyMat,
          );
          fallback.position.z = -0.08;
          crownGroup.add(fallback);
        });
      const crownTex = canvasTexture(1500, 300, (c2, w, h) => {
        c2.fillStyle = '#ffe600';
        c2.fillRect(0, 0, w, h);
        // Teks hitam mengikuti lengkung dangkal tepi bawah mahkota:
        // huruf tegak mengikuti busur, lebih besar dan rapat.
        const text = 'PHOTO STUDIO';
        c2.fillStyle = '#161616';
        c2.font = `800 118px "DejaVu Sans", Arial, sans-serif`;
        c2.textAlign = 'center';
        c2.textBaseline = 'middle';
        const widths = text.split('').map((ch) => c2.measureText(ch).width * 0.92);
        const total = widths.reduce((a, b) => a + b, 0);
        let x = (w - total) / 2;
        text.split('').forEach((ch, i) => {
          const cxp = x + widths[i] / 2;
          const t = (cxp / w - 0.5) * 2;
          const py = h * 0.62 - (1 - t * t) * h * 0.16;
          c2.save();
          c2.translate(cxp, py);
          c2.rotate(t * 0.16);
          c2.fillText(ch, 0, 0);
          c2.restore();
          x += widths[i];
        });
      });
      const crownFaceMat = std({
        map: crownTex,
        emissiveMap: crownTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.1,
        roughness: 0.5,
      });
      const crownFaceGeo = new THREE.ShapeGeometry(outlineShape(CROWN_OUTLINE, 4.7, 1.346), 12);
      normalizeShapeUVs(crownFaceGeo);
      const crownFace = new THREE.Mesh(crownFaceGeo, crownFaceMat);
      crownFace.position.z = 0.17;
      crownGroup.add(crownFace);

      // Huruf RAJA merah serif tebal mengikuti foto: huruf besar
      // ber-serif lebar, berjarak, mengilap, di bawah mahkota dengan
      // celah jelas dan bayangan lembut di panel.
      const faceMat = std({
        color: 0xf51f3d,
        emissive: new THREE.Color(0xff3350),
        emissiveIntensity: 0.08,
        roughness: 0.32,
      });
      const sideMat = std({
        color: 0xb01428,
        emissive: new THREE.Color(0xd63a4a),
        emissiveIntensity: 0.04,
        roughness: 0.45,
      });
      const shadowMat = std({ color: 0x5c554b, roughness: 0.9, transparent: true, opacity: 0.45 });
      const fallbackMats: StdMat[] = [];
      const register = (m: StdMat): void => {
        fallbackMats.push(m);
      };
      const SERIF_BOLD = '700 {S}px "DejaVu Serif", Georgia, "Times New Roman", serif';
      const rajaShadow = makeContourLetters('RAJA', SERIF_BOLD, 10, 4.5, 0.05, shadowMat, shadowMat);
      if (rajaShadow) {
        rajaShadow.position.set(-0.63, -0.12, -0.7);
        g.add(rajaShadow);
      }
      const letters = makeContourLetters('RAJA', SERIF_BOLD, 10, 4.5, 0.24, faceMat, sideMat)
        ?? makeLetters('RAJA', 4.5, 0.24, faceMat, sideMat, register);
      letters.position.set(-0.7, -0.05, -0.66);
      g.add(letters);
      const glow = glowPlane(g, 7.2, 3.6, 0xffb3ba, -0.7, 0.4, -0.4);
      const redSpill = glowPlane(g, 5.2, 1.8, 0xff5a6e, -0.7, -0.05, -0.42);

      // Dua bingkai foto emas di dinding kanan.
      const frameMat = std({ color: 0xc9a227, roughness: 0.35, metalness: 0.7 });
      const photoTexA = canvasTexture(320, 400, (c2, w, h) => {
        const grad = c2.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#dfe6ee');
        grad.addColorStop(1, '#b9c4d2');
        c2.fillStyle = grad;
        c2.fillRect(0, 0, w, h);
        c2.fillStyle = '#7a4a8c';
        c2.fillRect(w - 70, 0, 70, h);
        c2.fillStyle = '#c2272d';
        rr(c2, 105, 120, 62, 190, 16);
        c2.fill();
        rr(c2, 168, 175, 52, 135, 14);
        c2.fill();
        c2.fillStyle = '#e8b98a';
        c2.beginPath();
        c2.arc(136, 100, 24, 0, Math.PI * 2);
        c2.arc(194, 156, 20, 0, Math.PI * 2);
        c2.fill();
        c2.fillStyle = '#1c1c1c';
        c2.fillRect(108, 66, 56, 12);
      });
      const photoTexB = canvasTexture(420, 320, (c2, w, h) => {
        const grad = c2.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#eef1f4');
        grad.addColorStop(1, '#c9cfd6');
        c2.fillStyle = grad;
        c2.fillRect(0, 0, w, h);
        const people: Array<[number, string]> = [[90, '#2a2f3a'], [165, '#5a4632'], [235, '#31435c'], [310, '#22262e']];
        people.forEach(([x, col]) => {
          c2.fillStyle = col;
          rr(c2, x - 26, 130, 52, 110, 14);
          c2.fill();
          c2.fillStyle = '#e8b98a';
          c2.beginPath();
          c2.arc(x, 108, 20, 0, Math.PI * 2);
          c2.fill();
        });
        c2.fillStyle = '#ffffff';
        c2.beginPath();
        c2.arc(360, 210, 26, 0, Math.PI * 2);
        c2.fill();
      });
      box(g, 1.15, 1.4, 0.07, frameMat, 4.15, 1.65, -0.8);
      plane(g, 0.99, 1.24, std({ map: photoTexA, roughness: 0.6 }), 4.15, 1.65, -0.76);
      box(g, 1.45, 1.1, 0.07, frameMat, 4.1, 0.05, -0.8);
      plane(g, 1.29, 0.94, std({ map: photoTexB, roughness: 0.6 }), 4.1, 0.05, -0.76);

      // Meja resepsionis rendah di latar depan bawah; monitor kecil
      // dan mundur agar huruf RAJA tidak tertutup seperti foto.
      const deskMat = std({ color: 0x2b241c, roughness: 0.85 });
      box(g, 5.2, 0.12, 1.1, std({ color: 0xe6e1d6, roughness: 0.7 }), 0.3, GROUND_Y + 0.82, 1.7);
      box(g, 0.16, 0.82, 0.9, deskMat, -2.1, GROUND_Y + 0.41, 1.7);
      box(g, 0.16, 0.82, 0.9, deskMat, 2.7, GROUND_Y + 0.41, 1.7);
      const monMat = std({ color: 0x14181c, roughness: 0.5 });
      box(g, 0.9, 0.55, 0.05, monMat, -0.4, GROUND_Y + 1.18, 1.75);
      box(g, 0.9, 0.55, 0.05, monMat, 1.1, GROUND_Y + 1.18, 1.75);
      return (v) => {
        crownFaceMat.emissiveIntensity = 0.1 + 1.0 * v;
        crownBodyMat.emissiveIntensity = 0.1 + 0.8 * v;
        faceMat.emissiveIntensity = 0.08 + 0.95 * v;
        sideMat.emissiveIntensity = 0.04 + 0.45 * v;
        fallbackMats.forEach((m) => {
          m.emissiveIntensity = 0.95 * v;
        });
        edgeMat.emissiveIntensity = 0.15 + 1.2 * v;
        ceilMat.emissiveIntensity = 0.7 + 0.8 * v;
        warm.intensity = 2 + 2.5 * v;
        glow.opacity = 0.22 * v;
        redSpill.opacity = 0.3 * v;
        panelGlow.opacity = 0.12 * v;
      };
    },
  });

  // --- 4. Totem BPJS Ketenagakerjaan Kantor Wilayah Banten (malam) ---
  defs.push({
    key: 'totem',
    focusCenter: { x: 0, y: 0.6, z: 0 },
    focusHalf: { x: 1.6, y: 2.9, z: 1.0 },
    az: 0.25,
    pol: 1.35,
    bg: 0x0a2129,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0x33525e, 0x0b181d, 0.45));
      const moon = new THREE.DirectionalLight(0x8fb4c0, 0.35);
      moon.position.set(5, 8, 6);
      g.add(moon);
      const front = new THREE.PointLight(0xa8ffb0, 0, 12, 1.8);
      front.position.set(0, 0.8, 3.2);
      g.add(front);

      ground(g, std({ color: 0x1c2b31, roughness: 1 }));
      // Dinding pucat kiri yang tertimpa cahaya hijau totem.
      box(g, 4.6, 4.2, 0.4, std({ color: 0xb9c4ac, roughness: 0.95 }), -3.9, -0.1, -1.4);
      box(g, 4.6, 0.35, 1.6, std({ color: 0x2e7d46, roughness: 0.9 }), -3.9, 2.05, -0.9);
      box(g, 3.2, 2.2, 2.2, std({ color: 0x0e242d, roughness: 1 }), -5.4, 2.6, -2.2);
      const wallSpill = glowPlane(g, 4.4, 4.0, 0x7ee787, -3.9, -0.1, -1.18);
      // Kerucut lalu lintas oranye di kaki dinding.
      const coneMat = std({ color: 0xd96c2c, roughness: 0.8 });
      const coneBand = std({ color: 0xf2f4f2, roughness: 0.7 });
      [[-3.1, 0.6], [-2.55, 0.85]].forEach(([x, z]) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.55, 12), coneMat);
        cone.position.set(x, GROUND_Y + 0.3, z);
        g.add(cone);
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.1, 12), coneBand);
        band.position.set(x, GROUND_Y + 0.32, z);
        g.add(band);
        box(g, 0.34, 0.04, 0.34, coneMat, x, GROUND_Y + 0.02, z);
      });
      // Lampu jalan kanan dan jalan gelap.
      const poleMat = std({ color: 0x1b3038, roughness: 0.7, metalness: 0.3 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.8, 10), poleMat);
      pole.position.set(3.4, GROUND_Y + 1.9, 1.6);
      g.add(pole);
      strut(g, 3.4, GROUND_Y + 3.8, 1.6, 2.9, GROUND_Y + 3.95, 1.6, 0.035, poleMat);
      const lampHead = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 12, 10),
        std({ color: 0x554422, emissive: new THREE.Color(0xffd9a0), emissiveIntensity: 1.4, roughness: 0.5 }),
      );
      lampHead.position.set(2.88, GROUND_Y + 3.92, 1.6);
      g.add(lampHead);
      const lampLight = new THREE.PointLight(0xffc98a, 2.2, 7, 2);
      lampLight.position.copy(lampHead.position);
      g.add(lampLight);
      box(g, 9, 0.08, 3.2, std({ color: 0x111c22, roughness: 1 }), 3.4, GROUND_Y - 0.03, 4.6);

      // Badan totem ramping: alas hitam sekitar 22 persen tinggi total.
      box(g, 1.5, 1.28, 0.62, std({ color: 0x0c1216, roughness: 0.9 }), 0, GROUND_Y + 0.64, 0);
      const sideMat = std({
        color: 0x0d7a44,
        emissive: new THREE.Color(0x19c37a),
        emissiveIntensity: 0.1,
        roughness: 0.6,
      });
      box(g, 1.35, 4.52, 0.5, sideMat, 0, GROUND_Y + 1.28 + 2.26, 0);
      const faceTex = canvasTexture(512, 1856, (c2, w, h) => {
        const grad = c2.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#00c853');
        grad.addColorStop(0.6, '#00b248');
        grad.addColorStop(1, '#00a040');
        c2.fillStyle = grad;
        c2.fillRect(0, 0, w, h);
        // Pita putih atas dengan logo BPJS: daun oval hijau dan
        // lengkung sapuan kuning serta biru.
        c2.fillStyle = '#f7faf7';
        c2.fillRect(0, 0, w, 318);
        c2.save();
        c2.translate(w / 2 - 18, 158);
        c2.rotate(-0.5);
        c2.fillStyle = '#00b248';
        c2.beginPath();
        c2.ellipse(0, 0, 118, 74, 0, 0, Math.PI * 2);
        c2.fill();
        c2.restore();
        c2.strokeStyle = '#ffd60a';
        c2.lineWidth = 26;
        c2.lineCap = 'round';
        c2.beginPath();
        c2.arc(w / 2 + 8, 150, 128, -0.7, 1.15);
        c2.stroke();
        c2.strokeStyle = '#1d9bd1';
        c2.lineWidth = 30;
        c2.beginPath();
        c2.arc(w / 2 + 26, 168, 132, -0.35, 1.5);
        c2.stroke();
        // Nama dan kantor wilayah.
        c2.textAlign = 'left';
        c2.fillStyle = '#ffd60a';
        c2.font = `700 96px ${FONT_STACK}`;
        c2.fillText('BPJS', 46, 452);
        c2.fillStyle = '#ffffff';
        c2.font = `700 60px ${FONT_STACK}`;
        c2.fillText('Ketenagakerjaan', 46, 526);
        c2.strokeStyle = 'rgba(255,255,255,0.65)';
        c2.lineWidth = 3;
        c2.beginPath();
        c2.moveTo(48, 650);
        c2.lineTo(w - 48, 650);
        c2.stroke();
        c2.font = `400 56px ${FONT_STACK}`;
        c2.fillText('Kantor Wilayah', 46, 632);
        c2.font = `700 92px ${FONT_STACK}`;
        c2.fillText('BANTEN', 44, 748);
        // Alamat kecil putih.
        c2.fillStyle = 'rgba(255,255,255,0.95)';
        c2.font = `500 33px ${FONT_STACK}`;
        c2.fillText('Jl. Jend Achmad Yani No. 154', 48, 830);
        c2.fillText('Serang - 42118', 48, 878);
        c2.fillText('PO.BOX 65', 48, 926);
        c2.fillText('T (0254) 267140', 48, 974);
        c2.fillText('F (0254) 228885', 48, 1022);
        // Komposisi diagonal bawah: lime, kuning besar, biru.
        c2.fillStyle = '#8ee63a';
        c2.beginPath();
        c2.moveTo(w, 1180);
        c2.lineTo(w, h);
        c2.lineTo(170, h);
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#ffd60a';
        c2.beginPath();
        c2.moveTo(w, 1400);
        c2.lineTo(w, h);
        c2.lineTo(295, h);
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#1d9bd1';
        c2.beginPath();
        c2.moveTo(0, 1540);
        c2.lineTo(0, h);
        c2.lineTo(170, h);
        c2.closePath();
        c2.fill();
      });
      const faceMat = std({
        map: faceTex,
        emissiveMap: faceTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.15,
        roughness: 0.55,
      });
      plane(g, 1.28, 4.44, faceMat, 0, GROUND_Y + 1.28 + 2.26, 0.256);
      const back = plane(g, 1.28, 4.44, faceMat, 0, GROUND_Y + 1.28 + 2.26, -0.256);
      back.rotation.y = Math.PI;
      const spill = spillPlane(g, 5.5, 4.5, 0x5fe08a, 0, 1.8);
      return (v) => {
        faceMat.emissiveIntensity = 0.15 + 1.25 * v;
        sideMat.emissiveIntensity = 0.1 + 0.7 * v;
        front.intensity = 5 * v;
        spill.opacity = 0.4 * v;
        wallSpill.opacity = 0.32 * v;
      };
    },
  });

  // --- 5. Papan nama DAP dan ONEDATTA CELL + lampu sorot (siang) ---
  defs.push({
    key: 'papan-nama-lampu',
    focusCenter: { x: 0, y: 0.4, z: 0.4 },
    focusHalf: { x: 4.6, y: 2.6, z: 1.8 },
    az: 0.3,
    pol: 1.32,
    bg: 0x9fc3cf,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0xcfe6ee, 0x4a5a52, 0.95));
      const sun = new THREE.DirectionalLight(0xfff3da, 1.6);
      sun.position.set(6, 9, 7);
      g.add(sun);

      // Bangunan toko kecil tepi jalan dan atap datar.
      box(g, 9.6, 4.4, 0.6, std({ color: 0xcfc9ba, roughness: 0.95 }), 0, 0.05, -0.85);
      box(g, 10.2, 0.18, 1.6, std({ color: 0x8a8578, roughness: 0.9 }), 0, 2.32, -0.6);
      // Interior toko gelap dengan rak warna warni di kiri.
      box(g, 7.4, 2.3, 0.08, std({ color: 0x1d2c33, roughness: 0.9 }), -0.3, -1.0, -0.5);
      const shelfCols = [0xd94f3d, 0xf2b33d, 0x2a7fd1, 0x39b56a, 0xe8e4da];
      shelfCols.forEach((col, i) => {
        box(g, 0.34, 0.5, 0.06, std({ color: col, roughness: 0.8 }), -3.3 + i * 0.42, -0.75, -0.44);
        box(g, 0.34, 0.4, 0.06, std({ color: shelfCols[(i + 2) % 5], roughness: 0.8 }), -3.3 + i * 0.42, -1.35, -0.44);
      });
      // Pilar biru toko dan etalase kaca.
      const pillarMat = std({ color: 0x1450a0, roughness: 0.7 });
      [-3.9, -1.2, 2.9].forEach((x) => box(g, 0.34, 2.4, 0.3, pillarMat, x, -1.0, -0.3));
      const glassMat = std({ color: 0xbfe0ea, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.55 });
      box(g, 2.6, 0.85, 0.5, glassMat, 1.1, -1.75, 0.15);
      box(g, 2.7, 0.08, 0.56, std({ color: 0x1450a0, roughness: 0.7 }), 1.1, -2.16, 0.15);
      box(g, 2.7, 0.06, 0.56, std({ color: 0xe8ecec, roughness: 0.6 }), 1.1, -1.3, 0.15);

      // Papan nama dua bagian: DAP hijau dan ONEDATTA CELL putih.
      const boardTex = canvasTexture(2048, 430, (c2, w, h) => {
        c2.fillStyle = '#f7f7f2';
        c2.fillRect(0, 0, w, h);
        c2.fillStyle = '#54b81e';
        c2.fillRect(0, 0, 1024, h);
        // Logo DAP putih: huruf D dengan daun dan panah miring.
        c2.save();
        c2.translate(210, 185);
        c2.fillStyle = '#ffffff';
        c2.beginPath();
        c2.moveTo(-72, -105);
        c2.lineTo(6, -105);
        c2.quadraticCurveTo(96, -105, 96, 0);
        c2.quadraticCurveTo(96, 105, 6, 105);
        c2.lineTo(-72, 105);
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#54b81e';
        c2.beginPath();
        c2.moveTo(-34, -62);
        c2.lineTo(2, -62);
        c2.quadraticCurveTo(54, -62, 54, 0);
        c2.quadraticCurveTo(54, 62, 2, 62);
        c2.lineTo(-34, 62);
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#ffffff';
        c2.beginPath();
        c2.moveTo(-58, 92);
        c2.quadraticCurveTo(20, -30, 66, -118);
        c2.quadraticCurveTo(24, -6, -6, 96);
        c2.closePath();
        c2.fill();
        c2.restore();
        c2.textAlign = 'left';
        c2.fillStyle = '#10181d';
        c2.font = `700 196px ${FONT_STACK}`;
        c2.fillText('DAP', 400, 238);
        c2.font = `700 56px ${FONT_STACK}`;
        c2.fillText('DAY DAY UP', 408, 306);
        c2.fillRect(408, 320, 330, 10);
        c2.font = `700 44px ${FONT_STACK}`;
        c2.fillText('PT. ERA NATIONAL TOTALINDO', 52, 398);
        // Panel putih ONEDATTA CELL.
        c2.fillStyle = '#10181d';
        c2.font = `700 138px ${FONT_STACK}`;
        c2.fillText('ONEDATTA CELL', 1075, 168);
        c2.font = `600 44px ${FONT_STACK}`;
        c2.fillStyle = '#2a3438';
        c2.fillText('TRANSFER SEMUA BANK', 1080, 232);
        c2.fillText('MELAYANI TOP UP', 1560, 232);
        c2.font = `700 46px ${FONT_STACK}`;
        c2.fillText('AKSESORIES', 1080, 300);
        // Baris ikon kecil di bawah teks panel putih.
        for (let i = 0; i < 10; i += 1) {
          const x = 1080 + i * 92;
          c2.strokeStyle = '#5a6a72';
          c2.lineWidth = 4;
          rr(c2, x, 330, 56, 56, 10);
          c2.stroke();
          c2.fillStyle = '#5a6a72';
          if (i % 3 === 0) {
            c2.beginPath();
            c2.arc(x + 28, 358, 13, 0, Math.PI * 2);
            c2.fill();
          } else if (i % 3 === 1) {
            c2.fillRect(x + 14, 344, 28, 28);
          } else {
            c2.beginPath();
            c2.moveTo(x + 28, 342);
            c2.lineTo(x + 44, 372);
            c2.lineTo(x + 12, 372);
            c2.closePath();
            c2.fill();
          }
        }
      });
      const boardMat = std({
        map: boardTex,
        emissiveMap: boardTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.04,
        roughness: 0.6,
      });
      box(g, 8.6, 1.72, 0.14, std({ color: 0x2b3a40, roughness: 0.8 }), 0, 1.45, -0.42);
      plane(g, 8.42, 1.64, boardMat, 0, 1.45, -0.34);

      // Dua lampu sorot di atas papan mengarah ke papan.
      const fixtureMat = std({
        color: 0x2b3a40,
        emissive: new THREE.Color(0xffd9a0),
        emissiveIntensity: 0,
        roughness: 0.5,
        metalness: 0.4,
      });
      const spots: InstanceType<typeof THREE.SpotLight>[] = [];
      [-2.3, 2.3].forEach((x) => {
        box(g, 0.08, 0.5, 0.08, std({ color: 0x2b3a40, roughness: 0.6, metalness: 0.4 }), x, 2.55, -0.25);
        const head = box(g, 0.36, 0.2, 0.28, fixtureMat, x, 2.84, -0.08);
        head.rotation.x = 0.5;
        const spot = new THREE.SpotLight(0xffe2b0, 0, 14, 0.55, 0.6, 1.2);
        spot.position.set(x, 2.84, 0.12);
        spot.target.position.set(x * 0.85, 1.35, -0.35);
        g.add(spot);
        g.add(spot.target);
        spots.push(spot);
      });

      // Spanduk putih ungu di bawah papan dan spanduk samping.
      const bannerTex = canvasTexture(1600, 360, (c2, w, h) => {
        const grad = c2.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, '#f4f0ff');
        grad.addColorStop(0.6, '#e6dcff');
        grad.addColorStop(1, '#d5c2ff');
        c2.fillStyle = grad;
        c2.fillRect(0, 0, w, h);
        c2.textAlign = 'center';
        c2.fillStyle = '#3a2a8c';
        c2.font = `700 118px ${FONT_STACK}`;
        c2.fillText('KINI INTERNETAN', w / 2, 140);
        c2.font = `700 124px ${FONT_STACK}`;
        c2.fillText('LEBIH CEPAT DAN STABIL!', w / 2, 278);
        c2.fillStyle = '#6a4ad1';
        rr(c2, w / 2 - 190, 300, 380, 44, 22);
        c2.fill();
        c2.fillStyle = '#ffffff';
        c2.font = `700 32px ${FONT_STACK}`;
        c2.fillText('COBA SEKARANG', w / 2, 333);
      });
      const banner = plane(g, 6.4, 1.05, std({ map: bannerTex, roughness: 0.85, side: THREE.DoubleSide }), 0.4, 0.32, 0.05);
      banner.rotation.x = 0.06;
      const sideBannerTex = canvasTexture(420, 560, (c2, w, h) => {
        c2.fillStyle = '#f7f7f2';
        c2.fillRect(0, 0, w, h);
        c2.textAlign = 'center';
        c2.fillStyle = '#10181d';
        c2.font = `700 96px ${FONT_STACK}`;
        c2.fillText('ONE DATA', w / 2, 220);
        c2.fillText('CELL', w / 2, 330);
      });
      const sideBanner = plane(g, 1.15, 1.55, std({ map: sideBannerTex, roughness: 0.85, side: THREE.DoubleSide }), -4.05, -0.35, 0.1);
      sideBanner.rotation.y = 0.35;

      // Jalan aspal bergaris putus, trotoar, tiang listrik dan kabel.
      ground(g, std({ color: 0x4a4f52, roughness: 1 }), 30, 16, 4.5);
      box(g, 30, 0.12, 2.4, std({ color: 0x9aa0a2, roughness: 0.95 }), 0, GROUND_Y + 0.06, 1.0);
      const dashMat = std({ color: 0xe8ecec, roughness: 0.9 });
      [-7, -3.5, 0, 3.5, 7].forEach((x) => box(g, 1.5, 0.015, 0.17, dashMat, x, GROUND_Y + 0.012, 5.0));
      const poleMat = std({ color: 0x5a4a38, roughness: 0.9 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 6.4, 8), poleMat);
      pole.position.set(1.6, GROUND_Y + 3.2, -1.9);
      g.add(pole);
      box(g, 1.7, 0.09, 0.09, poleMat, 1.6, GROUND_Y + 6.0, -1.9);
      box(g, 1.3, 0.09, 0.09, poleMat, 1.6, GROUND_Y + 5.45, -1.9);
      const cableMat = std({ color: 0x1c2226, roughness: 0.8 });
      [-0.7, -0.25, 0.25, 0.7].forEach((off) => {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(1.6 + off, GROUND_Y + 6.05, -1.9),
          new THREE.Vector3(-2.5 + off, GROUND_Y + 5.1, -1.2),
          new THREE.Vector3(-7 + off, GROUND_Y + 5.5, -0.8),
          new THREE.Vector3(-11 + off, GROUND_Y + 6.0, -0.6),
        ]);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.016, 5), cableMat));
        const curve2 = new THREE.CatmullRomCurve3([
          new THREE.Vector3(1.6 + off, GROUND_Y + 6.05, -1.9),
          new THREE.Vector3(5.5 + off, GROUND_Y + 5.2, -1.4),
          new THREE.Vector3(9.5 + off, GROUND_Y + 5.6, -1.2),
          new THREE.Vector3(13 + off, GROUND_Y + 6.1, -1.0),
        ]);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve2, 20, 0.016, 5), cableMat));
      });
      // Tanaman daun pisang hijau di kanan toko.
      const leafMat = std({ color: 0x2e8b46, roughness: 1, side: THREE.DoubleSide });
      const leafMat2 = std({ color: 0x46b45e, roughness: 1, side: THREE.DoubleSide });
      const trunkMat = std({ color: 0x5a7d3a, roughness: 1 });
      [[5.2, -0.4], [6.1, 0.3], [5.6, 0.9]].forEach(([x, z], pi) => {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.7, 8), trunkMat);
        trunk.position.set(x, GROUND_Y + 0.85, z);
        g.add(trunk);
        for (let i = 0; i < 6; i += 1) {
          const a = (i / 6) * Math.PI * 2 + pi;
          leaf(g, i % 2 ? leafMat2 : leafMat, 1.5, x + Math.cos(a) * 0.55, GROUND_Y + 1.95 + (i % 3) * 0.12, z + Math.sin(a) * 0.4, Math.cos(a) * 0.9, a);
        }
      });
      const bushMat = std({ color: 0x3f9142, roughness: 1 });
      [[4.6, 1.3], [6.8, 1.1]].forEach(([x, z]) => {
        const bush = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), bushMat);
        bush.position.set(x, GROUND_Y + 0.4, z);
        bush.scale.y = 0.7;
        g.add(bush);
      });
      return (v) => {
        spots.forEach((s) => {
          s.intensity = 26 * v;
        });
        fixtureMat.emissiveIntensity = 1.6 * v;
        boardMat.emissiveIntensity = 0.04 + 0.22 * v;
      };
    },
  });

  // --- 6. Papan praktik Klinik Gigi Widjaja, tiang 2x2 (sore) ---
  defs.push({
    key: 'papan-praktik',
    focusCenter: { x: 0, y: 0.3, z: 0 },
    focusHalf: { x: 2.6, y: 2.4, z: 1.4 },
    az: 0.35,
    pol: 1.32,
    bg: 0xb8ccd4,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0xd8e8ee, 0x5a5a4a, 0.9));
      const sun = new THREE.DirectionalLight(0xffe8c8, 1.4);
      sun.position.set(-5, 8, 6);
      g.add(sun);
      const lamp = new THREE.PointLight(0xffe2b0, 0, 8, 1.8);
      lamp.position.set(0, 2.15, 0.9);
      g.add(lamp);

      // Fasad ruko cokelat oranye dengan jendela gelap dan pilar garis.
      box(g, 7.5, 5.0, 0.6, std({ color: 0x9a5a34, roughness: 0.95 }), -1.6, 0.3, -2.0);
      box(g, 3.6, 5.0, 0.6, std({ color: 0xd96c2c, roughness: 0.95 }), 3.9, 0.3, -2.0);
      box(g, 11.1, 0.3, 0.9, std({ color: 0x6e3f22, roughness: 0.9 }), 0.2, 2.9, -2.0);
      const stripeTex = canvasTexture(128, 512, (c2, w, h) => {
        c2.fillStyle = '#f2ece2';
        c2.fillRect(0, 0, w, h);
        c2.fillStyle = '#c2272d';
        for (let x = 6; x < w; x += 32) c2.fillRect(x, 0, 13, h);
      });
      box(g, 0.85, 5.0, 0.2, std({ map: stripeTex, roughness: 0.9 }), -5.15, 0.3, -1.66);
      const winMat = std({ color: 0x222a2e, roughness: 0.3, metalness: 0.25 });
      [-3.6, -1.4, 0.9, 3.9].forEach((x) => box(g, 1.6, 1.5, 0.06, winMat, x, 1.25, -1.68));
      box(g, 2.8, 2.2, 0.06, winMat, -2.4, -1.1, -1.68);
      box(g, 1.2, 2.2, 0.06, std({ color: 0x3a2a1a, roughness: 0.8 }), 0.9, -1.1, -1.68);
      // Spanduk kuning kecil di fasad kiri.
      const spandukTex = canvasTexture(640, 160, (c2, w, h) => {
        c2.fillStyle = '#ffd60a';
        c2.fillRect(0, 0, w, h);
        c2.textAlign = 'center';
        c2.fillStyle = '#c2272d';
        c2.font = `700 62px ${FONT_STACK}`;
        c2.fillText('Nasi Soto Ayam', w / 2, 68);
        c2.fillStyle = '#20303a';
        c2.font = `600 44px ${FONT_STACK}`;
        c2.fillText('Rp. 14.000', w / 2, 126);
      });
      plane(g, 2.6, 0.65, std({ map: spandukTex, roughness: 0.9 }), -3.6, -0.15, -1.66);

      // Kabel listrik padat melintang diagonal di atas.
      const cableMat = std({ color: 0x14181c, roughness: 0.8 });
      for (let i = 0; i < 7; i += 1) {
        const y0 = 3.6 - i * 0.13;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-8, y0 + 0.9, -0.9 - i * 0.06),
          new THREE.Vector3(-3, y0 + 0.15, -0.7 - i * 0.06),
          new THREE.Vector3(2.5, y0 - 0.25, -0.6 - i * 0.06),
          new THREE.Vector3(8, y0 - 0.7, -0.5 - i * 0.06),
        ]);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.02, 5), cableMat));
      }

      // Trotoar, tepi jalan, dan siluet mobil silver di belakang.
      ground(g, std({ color: 0x8f969a, roughness: 0.98 }), 26, 10, 1.6);
      box(g, 26, 0.1, 3.4, std({ color: 0x3c454b, roughness: 1 }), 0, GROUND_Y - 0.04, 5.2);
      const carMat = std({ color: 0xb9bfc4, roughness: 0.35, metalness: 0.5 });
      box(g, 2.9, 0.62, 1.15, carMat, 3.6, GROUND_Y + 0.55, -0.7);
      box(g, 1.7, 0.5, 1.05, std({ color: 0x2a3438, roughness: 0.25, metalness: 0.3 }), 3.5, GROUND_Y + 1.08, -0.7);
      const wheelMat = std({ color: 0x14181c, roughness: 0.9 });
      [2.6, 4.6].forEach((x) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.12, 14), wheelMat);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(x, GROUND_Y + 0.26, -0.12);
        g.add(wheel);
      });

      // Tiang putih, brace diagonal, dan panel 2x2 berbingkai silver.
      const poleMat = std({ color: 0xeef0ee, roughness: 0.45, metalness: 0.3 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.7, 12), poleMat);
      pole.position.set(0, GROUND_Y + 1.35, 0);
      g.add(pole);
      box(g, 0.5, 0.12, 0.5, std({ color: 0x9aa0a2, roughness: 0.9 }), 0, GROUND_Y + 0.06, 0);
      strut(g, 0, GROUND_Y + 1.15, 0, -0.95, 0.12, 0, 0.03, poleMat);
      strut(g, 0, GROUND_Y + 1.15, 0, 0.95, 0.12, 0, 0.03, poleMat);

      const panelTex = canvasTexture(1024, 800, (c2, w, h) => {
        c2.fillStyle = '#f8f9f7';
        c2.fillRect(0, 0, w, h);
        // Kiri atas: logo gigi teal, nama klinik, jam dan telepon.
        drawTooth(c2, 105, 120, 150, '#1d9db4');
        drawTooth(c2, 105, 120, 96, '#f8f9f7');
        drawTooth(c2, 105, 118, 62, '#37b8cc');
        c2.textAlign = 'left';
        c2.fillStyle = '#14424e';
        c2.font = `600 52px ${FONT_STACK}`;
        c2.fillText('Klinik GIGI', 195, 108);
        c2.fillStyle = '#c2272d';
        c2.font = SCRIPT_FONT;
        c2.fillText('Widjaja', 190, 222);
        c2.fillStyle = '#14424e';
        c2.font = `500 27px ${FONT_STACK}`;
        c2.fillText('IZIN KLINIK NO : 060122004040640005', 44, 282);
        c2.font = `700 40px ${FONT_STACK}`;
        c2.fillText("SENIN - JUM'AT", 44, 330);
        c2.font = `600 38px ${FONT_STACK}`;
        c2.fillText('Pukul : 09.00 - 20.00 WIB', 44, 378);
        c2.font = `700 40px ${FONT_STACK}`;
        c2.fillText('0877 1121 9191', 44, 426);
        // Kanan atas dan kanan bawah: nama dokter dan baris SIP kecil.
        c2.fillStyle = '#14181c';
        c2.font = `700 58px ${FONT_STACK}`;
        c2.fillText('Drg. Rudyanto', 545, 140);
        c2.fillText('Widjaja', 545, 206);
        c2.fillStyle = '#5a6a72';
        c2.font = `500 26px ${FONT_STACK}`;
        c2.fillText('SIPDG : 446.9/46/IV/SIPDG.SCC/DPMPTSP/2024', 545, 252);
        c2.fillStyle = '#14181c';
        c2.font = `700 58px ${FONT_STACK}`;
        c2.fillText('Drg. Christian', 545, 545);
        c2.fillText('Dewanto', 545, 611);
        c2.fillStyle = '#5a6a72';
        c2.font = `500 26px ${FONT_STACK}`;
        c2.fillText('SIPDG : 446.9/46/IV/SIPDG.SCC/DPMPTSP/2024', 545, 657);
        // Kiri bawah: panel terang nyaris kosong.
        c2.fillStyle = '#eef0ec';
        c2.fillRect(28, h / 2 + 24, w / 2 - 56, h / 2 - 48);
        // Bingkai silver dan pembagi tengah.
        c2.strokeStyle = '#9aa5a8';
        c2.lineWidth = 10;
        c2.strokeRect(8, 8, w - 16, h - 16);
        c2.beginPath();
        c2.moveTo(w / 2, 8);
        c2.lineTo(w / 2, h - 8);
        c2.moveTo(8, h / 2);
        c2.lineTo(w - 8, h / 2);
        c2.stroke();
      });
      const panelMat = std({
        map: panelTex,
        emissiveMap: panelTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.05,
        roughness: 0.55,
      });
      // Muka belakang diputar PI: rotasi itu sendiri membalik sumbu x
      // lokal terhadap dunia, jadi tekstur normal terbaca benar dari
      // sisi belakang. Flip repeat.x tambahan justru mencerminkannya.
      const panelBackTex = panelTex.clone();
      panelBackTex.needsUpdate = true;
      const panelBackMat = std({
        map: panelBackTex,
        emissiveMap: panelBackTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.05,
        roughness: 0.55,
      });
      box(g, 2.5, 1.95, 0.08, std({ color: 0xc9ced1, roughness: 0.4, metalness: 0.55 }), 0, 1.05, 0);
      plane(g, 2.42, 1.87, panelMat, 0, 1.05, 0.048);
      const back = plane(g, 2.42, 1.87, panelBackMat, 0, 1.05, -0.048);
      back.rotation.y = Math.PI;

      // Lampu kecil di atas panel.
      const lampMat = std({
        color: 0x3a464c,
        emissive: new THREE.Color(0xffe2b0),
        emissiveIntensity: 0,
        roughness: 0.5,
        metalness: 0.4,
      });
      box(g, 0.07, 0.3, 0.07, poleMat, 0, 2.15, 0);
      const lampHead = box(g, 0.46, 0.12, 0.32, lampMat, 0, 2.32, 0.08);
      lampHead.rotation.x = 0.35;
      return (v) => {
        lamp.intensity = 6 * v;
        lampMat.emissiveIntensity = 2 * v;
        panelMat.emissiveIntensity = 0.05 + 0.3 * v;
        panelBackMat.emissiveIntensity = 0.05 + 0.3 * v;
      };
    },
  });

  // --- 7. Branding toko Hannochs: pita magenta + pintu folding navy ---
  defs.push({
    key: 'branding-toko',
    focusCenter: { x: 0, y: 0.2, z: 0.3 },
    focusHalf: { x: 4.7, y: 2.6, z: 1.6 },
    az: 0.25,
    pol: 1.32,
    bg: 0x0a2129,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0x33525e, 0x0b181d, 0.4));
      const moon = new THREE.DirectionalLight(0x8fb4c0, 0.3);
      moon.position.set(6, 9, 6);
      g.add(moon);
      const front = new THREE.PointLight(0xffc4d6, 0, 14, 1.8);
      front.position.set(0, 1.4, 3.4);
      g.add(front);
      const tubeLight = new THREE.PointLight(0xffffff, 1.2, 10, 1.8);
      tubeLight.position.set(0, 2.7, 1.4);
      g.add(tubeLight);

      // Fasad toko gelap dan atap seng bergelombang di atas.
      box(g, 9.6, 5.0, 0.6, std({ color: 0x1a242c, roughness: 0.95 }), 0, 0.3, -0.85);
      const roofTex = canvasTexture(512, 128, (c2, w, h) => {
        c2.fillStyle = '#3a444c';
        c2.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += 36) {
          const grad = c2.createLinearGradient(x, 0, x + 36, 0);
          grad.addColorStop(0, '#2a333a');
          grad.addColorStop(0.5, '#55626c');
          grad.addColorStop(1, '#2a333a');
          c2.fillStyle = grad;
          c2.fillRect(x, 0, 36, h);
        }
      });
      roofTex.wrapS = THREE.RepeatWrapping;
      roofTex.repeat.set(4, 1);
      const roof = box(g, 9.8, 0.08, 1.8, std({ map: roofTex, roughness: 0.6, metalness: 0.4 }), 0, 2.95, -0.2);
      roof.rotation.x = 0.18;

      // Pita atas magenta dengan slogan dan empat badge produk.
      const bandTex = canvasTexture(2048, 380, (c2, w, h) => {
        const grad = c2.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, '#d81b60');
        grad.addColorStop(0.5, '#f43f6e');
        grad.addColorStop(1, '#ff5a8a');
        c2.fillStyle = grad;
        c2.fillRect(0, 0, w, h);
        c2.textAlign = 'center';
        c2.fillStyle = '#ffffff';
        c2.font = `700 124px ${FONT_STACK}`;
        c2.fillText('Terang Lampunya, Panjang Umurnya.', w / 2, 148);
        // Badge 1: oranye Hemat Energi 50 persen.
        c2.fillStyle = '#f59e0b';
        rr(c2, 90, 205, 400, 110, 20);
        c2.fill();
        c2.fillStyle = '#ffffff';
        c2.font = `600 44px ${FONT_STACK}`;
        c2.fillText('Hemat Energi', 250, 272);
        c2.font = `700 84px ${FONT_STACK}`;
        c2.fillText('50%', 425, 288);
        // Badge 2: hijau Teknologi Overheat Protection.
        c2.fillStyle = '#22a85a';
        rr(c2, 565, 205, 440, 110, 20);
        c2.fill();
        c2.fillStyle = '#ffffff';
        c2.font = `600 42px ${FONT_STACK}`;
        c2.fillText('Teknologi', 680, 272);
        c2.strokeStyle = '#ffffff';
        c2.lineWidth = 4;
        rr(c2, 790, 222, 190, 76, 14);
        c2.stroke();
        c2.font = `600 30px ${FONT_STACK}`;
        c2.fillText('Overheat', 885, 254);
        c2.fillText('Protection', 885, 288);
        // Badge 3: biru muda SUPER BRIGHT.
        c2.fillStyle = '#a5d8f5';
        rr(c2, 1080, 205, 410, 110, 20);
        c2.fill();
        c2.fillStyle = '#ffffff';
        c2.font = `700 62px ${FONT_STACK}`;
        c2.fillText('SUPER BRIGHT', 1285, 280);
        // Badge 4: garis putih Awet 15000 Jam.
        c2.strokeStyle = '#ffffff';
        c2.lineWidth = 5;
        rr(c2, 1565, 205, 400, 110, 20);
        c2.stroke();
        c2.fillStyle = '#ffffff';
        c2.font = `600 44px ${FONT_STACK}`;
        c2.fillText('Awet', 1650, 272);
        c2.font = `700 76px ${FONT_STACK}`;
        c2.fillText('15000', 1810, 284);
        c2.font = `600 40px ${FONT_STACK}`;
        c2.fillText('Jam', 1915, 272);
      });
      const bandMat = std({
        map: bandTex,
        emissiveMap: bandTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.12,
        roughness: 0.55,
      });
      box(g, 9.4, 1.5, 0.16, std({ color: 0x1c262c, roughness: 0.8 }), 0, 1.95, -0.48);
      plane(g, 9.24, 1.42, bandMat, 0, 1.95, -0.39);
      const glow = glowPlane(g, 10.5, 2.6, 0xff8fb8, 0, 1.95, -0.2);
      // Tabung fluorescent terang di atas pita.
      const tubeMat = std({
        color: 0xffffff,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.8,
        roughness: 0.3,
      });
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 5.6, 12), tubeMat);
      tube.rotation.z = Math.PI / 2;
      tube.position.set(0, 2.82, -0.25);
      g.add(tube);
      box(g, 5.8, 0.07, 0.22, std({ color: 0xd8dde0, roughness: 0.5, metalness: 0.3 }), 0, 2.9, -0.28);
      const tubeGlow = glowPlane(g, 6.4, 1.1, 0xffffff, 0, 2.8, -0.12);

      // Pintu folding navy bergelombang vertikal berhuruf Hannochs.
      const doorTex = canvasTexture(1800, 900, (c2, w, h) => {
        c2.fillStyle = '#0a1e5a';
        c2.fillRect(0, 0, w, h);
        // Gelombang vertikal pintu folding di bawah huruf.
        for (let x = 0; x < w; x += 46) {
          const grad = c2.createLinearGradient(x, 0, x + 46, 0);
          grad.addColorStop(0, '#061238');
          grad.addColorStop(0.35, '#12286e');
          grad.addColorStop(0.55, '#1d3a8c');
          grad.addColorStop(0.75, '#0d2058');
          grad.addColorStop(1, '#061238');
          c2.fillStyle = grad;
          c2.fillRect(x, 0, 46, h);
          c2.fillStyle = 'rgba(190,215,255,0.16)';
          c2.fillRect(x + 22, 0, 3, h);
        }
        // Huruf besar putih Hannochs.
        c2.textAlign = 'left';
        c2.textBaseline = 'alphabetic';
        c2.fillStyle = '#f4f6fa';
        c2.font = `700 330px ${FONT_STACK}`;
        const word = 'Hannochs';
        const totalW = c2.measureText(word).width;
        const startX = (w - totalW) / 2;
        const baseY = 560;
        c2.fillText(word, startX, baseY);
        // Detail crosshair pada huruf o: lingkaran dan garis bidik navy.
        const beforeO = c2.measureText('Hann').width;
        const oW = c2.measureText('o').width;
        const ox = startX + beforeO + oW / 2;
        const oy = baseY - 105;
        c2.strokeStyle = '#0a1e5a';
        c2.lineWidth = 13;
        c2.beginPath();
        c2.moveTo(ox - oW * 0.52, oy);
        c2.lineTo(ox + oW * 0.52, oy);
        c2.moveTo(ox, oy - 105);
        c2.lineTo(ox, oy + 105);
        c2.stroke();
        c2.fillStyle = '#0a1e5a';
        c2.beginPath();
        c2.arc(ox, oy, 26, 0, Math.PI * 2);
        c2.fill();
        // Slogan miring di bawah huruf besar.
        c2.fillStyle = '#f4f6fa';
        c2.font = `italic 700 118px ${FONT_STACK}`;
        const slogan = 'NYALAKAN DUNIAMU...';
        const sW = c2.measureText(slogan).width;
        c2.fillText(slogan, (w - sW) / 2, 710);
        // Garis sambungan tengah pintu di atas huruf.
        c2.fillStyle = 'rgba(2,6,24,0.85)';
        c2.fillRect(w / 2 - 3, 0, 6, h);
        c2.fillStyle = 'rgba(190,215,255,0.1)';
        c2.fillRect(w / 2 + 3, 0, 2, h);
      });
      const doorMat = std({
        map: doorTex,
        emissiveMap: doorTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.03,
        roughness: 0.55,
        metalness: 0.3,
      });
      plane(g, 8.8, 3.15, doorMat, 0, -0.62, -0.5);
      // Dua gagang pintu di sambungan tengah dan rel bawah.
      const handleMat = std({ color: 0x14181c, roughness: 0.4, metalness: 0.6 });
      [-0.14, 0.14].forEach((x) => box(g, 0.07, 0.42, 0.08, handleMat, x, -0.55, -0.44));
      box(g, 8.8, 0.1, 0.08, std({ color: 0x2a3438, roughness: 0.7 }), 0, -2.22, -0.46);
      box(g, 8.8, 0.12, 0.5, std({ color: 0x8f969a, roughness: 0.95 }), 0, GROUND_Y + 0.05, -0.25);

      ground(g, std({ color: 0x5a5f5c, roughness: 1 }), 26, 12, 2.8);
      const spill = spillPlane(g, 9, 4.5, 0xff9ec4, 0, 1.6);
      return (v) => {
        bandMat.emissiveIntensity = 0.12 + 1.15 * v;
        doorMat.emissiveIntensity = 0.03 + 0.14 * v;
        tubeMat.emissiveIntensity = 0.8 + 1.6 * v;
        tubeLight.intensity = 1.2 + 3 * v;
        front.intensity = 6 * v;
        glow.opacity = 0.28 * v;
        tubeGlow.opacity = 0.3 * v;
        spill.opacity = 0.3 * v;
      };
    },
  });

  // --- 8. Neon box custom Duren Story bentuk gelembung ucapan (siang) ---
  defs.push({
    key: 'neonbox-custom-outdoor',
    focusCenter: { x: 0, y: 0.3, z: 0.2 },
    focusHalf: { x: 3.4, y: 2.8, z: 1.4 },
    az: 0.2,
    pol: 1.32,
    bg: 0xb4cdd6,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0xeaf6fb, 0x8a8f7c, 1.15));
      const sun = new THREE.DirectionalLight(0xfff3da, 1.7);
      sun.position.set(5, 9, 7);
      g.add(sun);
      const front = new THREE.PointLight(0xbff0c8, 0, 11, 1.8);
      front.position.set(0, 0.8, 2.8);
      g.add(front);

      // Fasad panel batu terang dengan panel pucat menjorok di tengah.
      const stoneTex = canvasTexture(1024, 640, (c2, w, h) => {
        c2.fillStyle = '#ddd6c8';
        c2.fillRect(0, 0, w, h);
        let seed = 47;
        const rand = (): number => {
          seed = (seed * 16807) % 2147483647;
          return seed / 2147483647;
        };
        for (let i = 0; i < 1600; i += 1) {
          const shade = 185 + Math.floor(rand() * 40);
          c2.fillStyle = `rgba(${shade},${shade - 6},${shade - 20},0.35)`;
          c2.fillRect(rand() * w, rand() * h, 3 + rand() * 10, 2 + rand() * 6);
        }
        c2.strokeStyle = '#a89f8e';
        c2.lineWidth = 5;
        for (let y = 0; y <= h; y += 128) {
          c2.beginPath();
          c2.moveTo(0, y);
          c2.lineTo(w, y);
          c2.stroke();
        }
        [256, 768].forEach((x) => {
          c2.beginPath();
          c2.moveTo(x, 0);
          c2.lineTo(x, h);
          c2.stroke();
        });
      });
      box(g, 9.6, 5.6, 0.6, std({ map: stoneTex, roughness: 0.9 }), 0, 0.55, -0.9);
      // Panel pucat recessed di belakang papan.
      box(g, 3.7, 4.7, 0.1, std({ color: 0xf0eee8, roughness: 0.85 }), 0, 0.75, -0.56);
      box(g, 3.9, 4.9, 0.05, std({ color: 0xc4bcab, roughness: 0.9 }), 0, 0.75, -0.6);
      // Etalase kaca di bawah papan dengan interior hangat redup.
      const glassTex = canvasTexture(640, 300, (c2, w, h) => {
        const grad = c2.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#3d4a4a');
        grad.addColorStop(1, '#232d2c');
        c2.fillStyle = grad;
        c2.fillRect(0, 0, w, h);
        c2.fillStyle = 'rgba(255,214,150,0.75)';
        c2.fillRect(70, 60, 90, 26);
        c2.fillRect(430, 50, 70, 22);
        c2.fillStyle = 'rgba(120,200,140,0.5)';
        c2.fillRect(240, 120, 130, 90);
        c2.fillStyle = 'rgba(240,240,235,0.85)';
        c2.fillRect(270, 96, 90, 26);
        c2.strokeStyle = 'rgba(220,225,220,0.5)';
        c2.lineWidth = 5;
        [0, 160, 320, 480, 640].forEach((x) => {
          c2.beginPath();
          c2.moveTo(x, 0);
          c2.lineTo(x, h);
          c2.stroke();
        });
      });
      box(g, 3.5, 1.55, 0.08, std({ map: glassTex, roughness: 0.25, metalness: 0.25 }), 0, -1.45, -0.5);
      box(g, 3.7, 0.1, 0.14, std({ color: 0x9a9484, roughness: 0.8 }), 0, -0.62, -0.48);

      // Badan gelembung + ikon durian dari Sculta (sculta/duren.sculta,
      // siluet trace foto); artwork muka tetap canvas texture.
      const signGroup = new THREE.Group();
      signGroup.position.set(0, 1.05, -0.38);
      g.add(signGroup);
      const bubbleMat = std({
        color: 0x1fa84f,
        emissive: new THREE.Color(0x2db84c),
        emissiveIntensity: 0.08,
        roughness: 0.5,
      });
      const rimMat = std({ color: 0xf4f6f2, roughness: 0.45 });
      const durianMat = std({
        color: 0xb8e62e,
        emissive: new THREE.Color(0x9ed42a),
        emissiveIntensity: 0.08,
        roughness: 0.5,
      });
      void loadGlbModel('duren', async () => (await import('../data/models/duren')).DUREN_GLB_B64)
        .then((model) => {
          applyModelMaterials(model, { bubble: bubbleMat, rim: rimMat, durian: durianMat });
          signGroup.add(model);
        })
        .catch(() => undefined);
      // Overlay artwork transparan di atas badan GLB: teks putih
      // bulat terbaca jelas, isi durian krem berputar di atas ikon
      // solid lime, baris kuning di bawah. Posisi ikon sejajar ikon
      // GLB (pusat y model -0,55 dari tinggi gelembung 3,282).
      const faceTex = canvasTexture(740, 936, (c2, w, h) => {
        c2.clearRect(0, 0, w, h);
        const drawWord = (word: string, cy: number, size: number): void => {
          c2.font = `900 ${size}px "DejaVu Sans", "Arial Rounded MT Bold", Arial, sans-serif`;
          c2.textAlign = 'left';
          c2.textBaseline = 'middle';
          const widths = word.split('').map((ch) => c2.measureText(ch).width * 0.96);
          const total = widths.reduce((a, b) => a + b, 0);
          let x = (w - total) / 2;
          const rots = [-0.03, 0.02, -0.02, 0.03, -0.02];
          word.split('').forEach((ch, i) => {
            c2.save();
            c2.translate(x + widths[i] / 2, cy + (i % 2 === 0 ? -3 : 3));
            c2.rotate(rots[i % rots.length]);
            c2.strokeStyle = '#ffffff';
            c2.lineWidth = size * 0.07;
            c2.lineJoin = 'round';
            c2.strokeText(ch, -widths[i] / 2, 0);
            c2.fillStyle = '#ffffff';
            c2.fillText(ch, -widths[i] / 2, 0);
            c2.restore();
            x += widths[i];
          });
        };
        drawWord('Duren', 165, 172);
        drawWord('Story', 330, 172);
        // Isi durian krem berputar di atas ikon solid.
        const cx = w / 2;
        const cy = 611;
        c2.fillStyle = '#f7f3c8';
        c2.beginPath();
        c2.ellipse(cx, cy, 112, 70, -0.22, 0, Math.PI * 2);
        c2.fill();
        c2.strokeStyle = '#a8d61e';
        c2.lineWidth = 10;
        c2.beginPath();
        c2.ellipse(cx - 8, cy - 4, 60, 36, -0.22, 0.4, Math.PI * 1.75);
        c2.stroke();
        c2.beginPath();
        c2.ellipse(cx - 14, cy - 6, 28, 17, -0.22, 0.4, Math.PI * 1.85);
        c2.stroke();
        c2.textAlign = 'center';
        c2.textBaseline = 'alphabetic';
        c2.fillStyle = '#ffd60a';
        c2.font = `800 64px "DejaVu Sans", Arial, sans-serif`;
        c2.fillText('Pionir Sop Duren', w / 2, 800);
      });
      const faceMat = std({
        map: faceTex,
        emissiveMap: faceTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.08,
        roughness: 0.5,
        transparent: true,
      });
      const faceGeo = new THREE.ShapeGeometry(outlineShape(DUREN_OUTLINE, 2.6, 2.6 * 1.2623), 8);
      normalizeShapeUVs(faceGeo);
      const face = new THREE.Mesh(faceGeo, faceMat);
      face.position.z = 0.245;
      signGroup.add(face);
      const glow = glowPlane(g, 4.8, 4.6, 0x8fe8a8, 0, 1.05, -0.05);

      // Daun lebar hijau di latar depan bawah.
      const leafMat = std({ color: 0x3da35d, roughness: 1, side: THREE.DoubleSide });
      const leafMat2 = std({ color: 0x5cc46f, roughness: 1, side: THREE.DoubleSide });
      const leafSpots: Array<[number, number, number, number]> = [
        [-3.1, 2.6, 1.1, -0.5], [-2.1, 3.0, 1.3, 0.3], [-1.1, 2.5, 1.0, -0.2],
        [0, 3.1, 1.35, 0.45], [1.1, 2.6, 1.1, -0.35], [2.1, 3.0, 1.25, 0.25],
        [3.1, 2.5, 1.0, -0.45], [-1.6, 2.2, 0.9, 0.6], [1.6, 2.3, 0.95, -0.6],
      ];
      leafSpots.forEach(([x, z, sc, rot], i) => {
        leaf(g, i % 2 ? leafMat2 : leafMat, sc, x, GROUND_Y + 0.55, z, rot, rot * 0.7);
      });
      ground(g, std({ color: 0xa9a294, roughness: 1 }), 24, 12, 2.6);
      return (v) => {
        faceMat.emissiveIntensity = 0.08 + 0.85 * v;
        bubbleMat.emissiveIntensity = 0.08 + 0.75 * v;
        durianMat.emissiveIntensity = 0.08 + 0.7 * v;
        front.intensity = 4 * v;
        glow.opacity = 0.2 * v;
      };
    },
  });

  // --- 9. Neon box bulat Jonathan Dental dua sisi (malam) ---
  defs.push({
    key: 'neonbox-bulat',
    focusCenter: { x: 0.6, y: 0.3, z: 0.5 },
    focusHalf: { x: 3.2, y: 2.6, z: 1.8 },
    az: 0.35,
    pol: 1.3,
    bg: 0x0a2129,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0x33525e, 0x0b181d, 0.42));
      const moon = new THREE.DirectionalLight(0x8fb4c0, 0.3);
      moon.position.set(6, 9, 6);
      g.add(moon);
      const front = new THREE.PointLight(0xffe3e3, 0, 12, 1.8);
      front.position.set(1.6, 0.9, 3.6);
      g.add(front);

      // Fasad klinik sederhana dengan jendela hangat redup.
      box(g, 8.6, 4.6, 0.6, std({ color: 0x24424e, roughness: 0.95 }), -0.4, 0.1, -0.8);
      box(g, 8.6, 0.22, 0.9, std({ color: 0x162c35, roughness: 0.9 }), -0.4, 2.5, -0.8);
      box(g, 2.2, 2.4, 0.06, std({ color: 0x33270f, emissive: new THREE.Color(0xffc98a), emissiveIntensity: 0.25, roughness: 0.6 }), -2.6, -1.0, -0.48);
      box(g, 1.1, 2.4, 0.06, std({ color: 0x0f222b, roughness: 0.7 }), -0.6, -1.0, -0.48);
      box(g, 1.8, 1.4, 0.06, std({ color: 0x1a3038, roughness: 0.4, metalness: 0.2 }), -3.4, 1.3, -0.48);

      // Neon box bulat berbodi putih menonjol dengan bracket fasad.
      const discGroup = new THREE.Group();
      discGroup.position.set(1.7, 0.85, 1.25);
      g.add(discGroup);
      const whiteMat = std({ color: 0xf4f6f5, roughness: 0.45 });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.28, 0.38, 56), whiteMat);
      body.rotation.x = Math.PI / 2;
      discGroup.add(body);
      [0.19, -0.19].forEach((z) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.045, 10, 56), whiteMat);
        ring.position.z = z;
        discGroup.add(ring);
      });
      const faceTex = canvasTexture(1024, 1024, (c2, w, h) => {
        const cx = w / 2;
        const cy = h / 2;
        c2.fillStyle = '#fbfcfa';
        c2.beginPath();
        c2.arc(cx, cy, w / 2, 0, Math.PI * 2);
        c2.fill();
        // Lingkaran merah besar bergeser ke kiri atas.
        c2.fillStyle = '#e81f2d';
        c2.beginPath();
        c2.arc(cx - 72, cy - 72, 302, 0, Math.PI * 2);
        c2.fill();
        // Logo molar outline hitam di dalam lingkaran merah.
        drawMolarOutline(c2, cx - 72, cy - 66, 400);
        // Teks hitam mengikuti busur kanan bawah.
        const text = 'JONATHAN DENTAL';
        c2.fillStyle = '#101010';
        c2.font = `700 88px ${FONT_STACK}`;
        c2.textAlign = 'center';
        c2.textBaseline = 'middle';
        const radius = 402;
        const startA = (115 * Math.PI) / 180;
        const endA = (-18 * Math.PI) / 180;
        for (let i = 0; i < text.length; i += 1) {
          const a = startA + ((endA - startA) * i) / Math.max(text.length - 1, 1);
          c2.save();
          c2.translate(cx + radius * Math.cos(a), cy + radius * Math.sin(a));
          c2.rotate(a - Math.PI / 2);
          c2.fillText(text[i], 0, 0);
          c2.restore();
        }
      });
      const faceMat = std({
        map: faceTex,
        emissiveMap: faceTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.1,
        roughness: 0.5,
      });
      // Sama seperti papan praktik: rotasi PI muka belakang membuat
      // tekstur normal terbaca benar; tanpa flip repeat.x.
      const backTex = faceTex.clone();
      backTex.needsUpdate = true;
      const backMat = std({
        map: backTex,
        emissiveMap: backTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.1,
        roughness: 0.5,
      });
      const faceFront = new THREE.Mesh(new THREE.CircleGeometry(1.24, 56), faceMat);
      faceFront.position.z = 0.195;
      discGroup.add(faceFront);
      const faceBack = new THREE.Mesh(new THREE.CircleGeometry(1.24, 56), backMat);
      faceBack.position.z = -0.195;
      faceBack.rotation.y = Math.PI;
      discGroup.add(faceBack);
      // Bracket: lengan dari fasad, gantungan, dan plat dinding.
      const bracketMat = std({ color: 0x12363f, roughness: 0.6, metalness: 0.35 });
      box(g, 0.08, 0.08, 1.95, bracketMat, 1.7, 2.38, 0.35);
      box(g, 0.06, 0.32, 0.06, bracketMat, 1.7, 2.2, 1.25);
      strut(g, 1.7, 2.38, -0.45, 1.7, 1.95, 1.05, 0.028, bracketMat);
      box(g, 0.24, 0.4, 0.06, bracketMat, 1.7, 2.38, -0.47);
      const glow = glowPlane(g, 4.2, 4.2, 0xffd9d9, 1.7, 0.85, 1.5);

      ground(g, std({ color: 0x24363f, roughness: 1 }), 26, 12, 2.6);
      const spill = spillPlane(g, 5, 4, 0xffc9c9, 1.7, 2.0);
      return (v) => {
        faceMat.emissiveIntensity = 0.1 + 1.05 * v;
        backMat.emissiveIntensity = 0.1 + 1.05 * v;
        front.intensity = 5 * v;
        glow.opacity = 0.26 * v;
        spill.opacity = 0.3 * v;
      };
    },
  });

  const scenes: StageScene[] = defs.map((def, i) => {
    // Jarak antar adegan 36 satuan: cukup agar tanah terlebar (30)
    // tidak bertumpuk, tetapi cukup dekat agar saat kamera terbang
    // antar adegan kedua adegan tetap masuk bingkai (box kamera
    // diperlebar mengikuti bentangan gabungan selama penerbangan).
    const offsetX = (i + 1) * 36;
    const sceneGroup = new THREE.Group();
    sceneGroup.position.x = offsetX;
    sceneGroup.visible = false;
    group.add(sceneGroup);
    let built = false;
    let apply: ((v: number) => void) | null = null;
    let lastV = 0;
    return {
      key: def.key,
      group: sceneGroup,
      offsetX,
      focusCenter: def.focusCenter,
      focusHalf: def.focusHalf,
      az: def.az,
      pol: def.pol,
      bg: new THREE.Color(def.bg),
      build() {
        if (built) return;
        built = true;
        apply = def.buildInto(sceneGroup);
        apply(lastV);
      },
      applyState(v: number) {
        lastV = v;
        if (apply) apply(v);
      },
    };
  });

  return { group, scenes };
}
