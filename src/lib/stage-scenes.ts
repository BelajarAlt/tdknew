// Sembilan adegan produk untuk panggung one-scroll-scene beranda.
// Setiap adegan meniru aplikasi nyata dari foto proyek Talenta (totem
// kantor wilayah, papan nama toko berlampu, huruf akrilik kafe,
// papan praktik klinik, branding toko, huruf interior lobi, neon box
// custom outdoor, neon box bulat, dan kombinasi interior studio foto)
// dengan teks merek generik. Adegan dibangun malas (lazy) pada grupnya
// sendiri di offset X besar agar kamera bisa terbang antar adegan
// dalam satu renderer yang sama dengan adegan toko.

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

  // UV ShapeGeometry/ExtrudeGeometry bawaan memakai koordinat bentuk;
  // normalisasi ke 0..1 dari bounding box agar canvas texture menempel
  // penuh pada muka bentuk custom.
  function normalizeShapeUVs(geo: InstanceType<typeof THREE.BufferGeometry>): void {
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    if (!bb) return;
    const pos = geo.getAttribute('position');
    const uv = geo.getAttribute('uv');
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

  // --- 1. Totem kantor wilayah (malam) ---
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
      // Siluet bangunan kiri dan lampu jalan kanan.
      box(g, 4.5, 4.6, 2.5, std({ color: 0x0e242d, roughness: 1 }), -4.6, 0.1, -1.8);
      const poleMat = std({ color: 0x1b3038, roughness: 0.7, metalness: 0.3 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.8, 10), poleMat);
      pole.position.set(3.4, GROUND_Y + 1.9, 1.6);
      g.add(pole);
      const lampHead = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 12, 10),
        std({ color: 0x554422, emissive: new THREE.Color(0xffd9a0), emissiveIntensity: 1.4, roughness: 0.5 }),
      );
      lampHead.position.set(3.4, GROUND_Y + 3.85, 1.6);
      g.add(lampHead);
      const lampLight = new THREE.PointLight(0xffc98a, 2.2, 7, 2);
      lampLight.position.copy(lampHead.position);
      g.add(lampLight);

      // Badan totem: alas hitam dan panel muka menyala.
      box(g, 1.5, 0.85, 0.62, std({ color: 0x10181c, roughness: 0.9 }), 0, GROUND_Y + 0.42, 0);
      const sideMat = std({
        color: 0x0d7a44,
        emissive: new THREE.Color(0x19c37a),
        emissiveIntensity: 0.1,
        roughness: 0.6,
      });
      box(g, 1.35, 4.9, 0.5, sideMat, 0, GROUND_Y + 0.85 + 2.45, 0);
      const faceTex = canvasTexture(512, 1856, (c2, w, h) => {
        c2.fillStyle = '#12b76a';
        c2.fillRect(0, 0, w, h);
        // Pita putih atas dengan logo lingkaran lengkung biru-kuning.
        c2.fillStyle = '#f4f8f5';
        c2.fillRect(0, 0, w, 330);
        c2.fillStyle = '#12b76a';
        c2.beginPath();
        c2.arc(w / 2 - 30, 165, 105, 0, Math.PI * 2);
        c2.fill();
        c2.strokeStyle = '#1d7fd1';
        c2.lineWidth = 34;
        c2.beginPath();
        c2.arc(w / 2 + 6, 150, 108, -0.5, 1.5);
        c2.stroke();
        c2.strokeStyle = '#ffd60a';
        c2.lineWidth = 22;
        c2.beginPath();
        c2.arc(w / 2 - 6, 150, 122, -0.4, 1.4);
        c2.stroke();
        // Teks generik kantor wilayah.
        c2.textAlign = 'left';
        c2.fillStyle = '#ffd60a';
        c2.font = `700 74px ${FONT_STACK}`;
        c2.fillText('KANTOR', 48, 470);
        c2.fillStyle = '#ffffff';
        c2.font = `600 62px ${FONT_STACK}`;
        c2.fillText('WILAYAH', 48, 548);
        c2.font = `700 118px ${FONT_STACK}`;
        c2.fillText('BANTEN', 44, 700);
        c2.fillStyle = 'rgba(255,255,255,0.85)';
        c2.font = `500 34px ${FONT_STACK}`;
        c2.fillText('Jl. Contoh Raya No. 1', 48, 790);
        c2.fillText('Serang - Banten', 48, 838);
        c2.fillText('T. (0254) 000000', 48, 886);
        // Aksen diagonal hijau-kuning-biru di bawah.
        c2.fillStyle = '#ffd60a';
        c2.beginPath();
        c2.moveTo(w, 1180);
        c2.lineTo(w, h);
        c2.lineTo(150, h);
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#1d7fd1';
        c2.beginPath();
        c2.moveTo(150, h);
        c2.lineTo(0, h);
        c2.lineTo(0, 1440);
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#7ee787';
        c2.beginPath();
        c2.moveTo(w, 1180);
        c2.lineTo(w, 1330);
        c2.lineTo(330, h);
        c2.lineTo(150, h);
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
      plane(g, 1.28, 4.82, faceMat, 0, GROUND_Y + 0.85 + 2.45, 0.256);
      const back = plane(g, 1.28, 4.82, faceMat, 0, GROUND_Y + 0.85 + 2.45, -0.256);
      back.rotation.y = Math.PI;
      const spill = spillPlane(g, 5.5, 4.5, 0x5fe08a, 0, 1.8);
      return (v) => {
        faceMat.emissiveIntensity = 0.15 + 1.25 * v;
        sideMat.emissiveIntensity = 0.1 + 0.7 * v;
        front.intensity = 5 * v;
        spill.opacity = 0.4 * v;
      };
    },
  });

  // --- 2. Papan nama toko + lampu sorot (siang) ---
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

      // Fasad toko dan etalase gelap.
      box(g, 9.4, 4.6, 0.6, std({ color: 0xd8d3c8, roughness: 0.95 }), 0, 0.1, -0.7);
      box(g, 7.6, 2.2, 0.08, std({ color: 0x24333a, roughness: 0.35, metalness: 0.2 }), 0, -1.05, -0.38);
      box(g, 9.4, 0.22, 0.9, std({ color: 0x8a8578, roughness: 0.9 }), 0, 2.5, -0.7);

      // Papan nama dua bagian: panel logo hijau dan panel nama putih.
      const boardTex = canvasTexture(2048, 384, (c2, w, h) => {
        c2.fillStyle = '#f7f5ee';
        c2.fillRect(0, 0, w, h);
        c2.fillStyle = '#0f8a4d';
        c2.fillRect(0, 0, 560, h);
        c2.strokeStyle = '#ffffff';
        c2.lineWidth = 16;
        c2.beginPath();
        c2.arc(280, 150, 86, 0, Math.PI * 2);
        c2.stroke();
        c2.fillStyle = '#ffffff';
        c2.textAlign = 'center';
        c2.font = `700 74px ${FONT_STACK}`;
        c2.fillText('S', 280, 178);
        c2.font = `700 92px ${FONT_STACK}`;
        c2.fillText('TOKO', 280, 330);
        c2.fillStyle = '#14323c';
        c2.font = `700 168px ${FONT_STACK}`;
        c2.fillText('SUMBER CELL', 1300, 196);
        c2.fillStyle = '#4a6a72';
        c2.font = `600 58px ${FONT_STACK}`;
        c2.fillText('Pulsa  •  Paket Data  •  Aksesoris HP', 1300, 292);
      });
      const boardMat = std({
        map: boardTex,
        emissiveMap: boardTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.04,
        roughness: 0.6,
      });
      box(g, 8.2, 1.5, 0.14, std({ color: 0x2b3a40, roughness: 0.8 }), 0, 1.55, -0.32);
      plane(g, 8.0, 1.42, boardMat, 0, 1.55, -0.24);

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
        box(g, 0.08, 0.5, 0.08, std({ color: 0x2b3a40, roughness: 0.6, metalness: 0.4 }), x, 2.55, -0.2);
        const head = box(g, 0.34, 0.2, 0.26, fixtureMat, x, 2.82, -0.05);
        head.rotation.x = 0.5;
        const spot = new THREE.SpotLight(0xffe2b0, 0, 14, 0.55, 0.6, 1.2);
        spot.position.set(x, 2.82, 0.1);
        spot.target.position.set(x * 0.85, 1.4, -0.3);
        g.add(spot);
        g.add(spot.target);
        spots.push(spot);
      });

      // Jalan beraspal dengan garis, trotoar, tiang listrik, semak.
      ground(g, std({ color: 0x3c454b, roughness: 1 }), 30, 16, 4.5);
      box(g, 30, 0.1, 2.2, std({ color: 0x9aa0a2, roughness: 0.95 }), 0, GROUND_Y + 0.05, 0.9);
      const dashMat = std({ color: 0xe8ecec, roughness: 0.9 });
      [-7, -3.5, 0, 3.5, 7].forEach((x) => box(g, 1.4, 0.015, 0.16, dashMat, x, GROUND_Y + 0.01, 4.6));
      const poleMat = std({ color: 0x4a4238, roughness: 0.9 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 5.6, 8), poleMat);
      pole.position.set(-5.6, GROUND_Y + 2.8, 1.2);
      g.add(pole);
      box(g, 1.5, 0.08, 0.08, poleMat, -5.6, GROUND_Y + 5.2, 1.2);
      const cableMat = std({ color: 0x1c2226, roughness: 0.8 });
      [-0.6, 0, 0.6].forEach((off) => {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-5.6 + off, GROUND_Y + 5.25, 1.2),
          new THREE.Vector3(-1.5 + off, GROUND_Y + 4.55, 0.9),
          new THREE.Vector3(3.5 + off, GROUND_Y + 4.9, 0.8),
          new THREE.Vector3(8 + off, GROUND_Y + 5.3, 0.7),
        ]);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.016, 5), cableMat));
      });
      const bushMat = std({ color: 0x2e7d46, roughness: 1 });
      [[4.7, 0.9], [5.3, 1.1], [5.0, 0.7]].forEach(([x, z], i) => {
        const bush = new THREE.Mesh(new THREE.SphereGeometry(0.55 - i * 0.07, 10, 8), bushMat);
        bush.position.set(x, GROUND_Y + 0.42, z);
        bush.scale.y = 0.75;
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

  // --- 3. Huruf timbul akrilik + logo maskot (siang) ---
  defs.push({
    key: 'huruf-akrilik-logo',
    focusCenter: { x: 0, y: 0.3, z: 0.3 },
    focusHalf: { x: 4.8, y: 2.7, z: 1.6 },
    az: 0.28,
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

      // Fasad biru dengan atap segitiga dan pilar merah.
      box(g, 9.6, 4.4, 0.6, std({ color: 0x2a5f9e, roughness: 0.9 }), 0, 0, -0.7);
      const gableShape = new THREE.Shape();
      gableShape.moveTo(-4.8, 0);
      gableShape.lineTo(4.8, 0);
      gableShape.lineTo(0, 1.5);
      gableShape.closePath();
      const gable = new THREE.Mesh(
        new THREE.ExtrudeGeometry(gableShape, { depth: 0.7, bevelEnabled: false }),
        std({ color: 0x24548c, roughness: 0.9 }),
      );
      gable.position.set(0, 2.2, -1.05);
      g.add(gable);
      const pillarMat = std({ color: 0xb3312a, roughness: 0.85 });
      // Pilar digeser keluar ke tepi fasad agar tidak menimpa tepi
      // kiri logo maskot (logo berpusat -2.75, tepi kiri -3.53;
      // tepi dalam pilar kini -3.875).
      [-4.15, 4.15].forEach((x) => box(g, 0.55, 4.4, 0.35, pillarMat, x, 0, -0.32));

      // Rolling door abu bergaris horizontal.
      const doorTex = canvasTexture(512, 512, (c2, w, h) => {
        c2.fillStyle = '#8d9499';
        c2.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 36) {
          c2.fillStyle = '#6d747a';
          c2.fillRect(0, y, w, 6);
          c2.fillStyle = '#aeb5ba';
          c2.fillRect(0, y + 6, w, 4);
        }
      });
      plane(g, 3.6, 2.5, std({ map: doorTex, roughness: 0.7, metalness: 0.3 }), 0.6, -0.95, -0.38);
      box(g, 1.6, 2.5, 0.06, std({ color: 0x1d2c33, roughness: 0.4, metalness: 0.2 }), -3.2, -0.95, -0.38);

      // Logo maskot lingkaran kuning menyala di kiri huruf.
      const logoTex = canvasTexture(512, 512, (c2, w, h) => {
        c2.fillStyle = '#ffd60a';
        c2.beginPath();
        c2.arc(w / 2, h / 2, w / 2 - 6, 0, Math.PI * 2);
        c2.fill();
        c2.strokeStyle = '#c9930a';
        c2.lineWidth = 10;
        c2.stroke();
        c2.fillStyle = '#20303a';
        c2.beginPath();
        c2.arc(w / 2 - 62, h / 2 - 40, 20, 0, Math.PI * 2);
        c2.arc(w / 2 + 62, h / 2 - 40, 20, 0, Math.PI * 2);
        c2.fill();
        c2.strokeStyle = '#20303a';
        c2.lineWidth = 16;
        c2.lineCap = 'round';
        c2.beginPath();
        c2.arc(w / 2, h / 2 + 6, 78, 0.25, Math.PI - 0.25);
        c2.stroke();
        c2.fillStyle = '#ffffff';
        c2.beginPath();
        c2.arc(w / 2 + 118, h / 2 + 108, 34, 0, Math.PI * 2);
        c2.fill();
        c2.strokeStyle = '#20303a';
        c2.lineWidth = 7;
        c2.stroke();
      });
      const logoMat = std({
        map: logoTex,
        emissiveMap: logoTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.1,
        roughness: 0.5,
        transparent: true,
      });
      const logoDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.16, 36), std({ color: 0xf2c40c, roughness: 0.55 }));
      logoDisc.rotation.x = Math.PI / 2;
      logoDisc.position.set(-2.75, 1.15, -0.3);
      g.add(logoDisc);
      const logoFace = new THREE.Mesh(new THREE.CircleGeometry(0.78, 36), logoMat);
      logoFace.position.set(-2.75, 1.15, -0.21);
      g.add(logoFace);

      // Huruf kuning dua baris.
      const faceMat = std({
        color: 0xffd60a,
        emissive: new THREE.Color(0xffc40c),
        emissiveIntensity: 0.08,
        roughness: 0.4,
      });
      const sideMat = std({
        color: 0xc9930a,
        emissive: new THREE.Color(0xffb300),
        emissiveIntensity: 0.04,
        roughness: 0.5,
      });
      const fallbackMats: StdMat[] = [];
      const register = (m: StdMat): void => {
        fallbackMats.push(m);
      };
      const line1 = makeLetters('CAFE &', 3.4, 0.18, faceMat, sideMat, register);
      line1.position.set(1.1, 1.62, -0.38);
      g.add(line1);
      const line2 = makeLetters('BILLIARD', 4.6, 0.18, faceMat, sideMat, register);
      line2.position.set(1.1, 0.72, -0.38);
      g.add(line2);
      const glow = glowPlane(g, 7.5, 3.2, 0xffd76a, 0.4, 1.15, -0.1);

      // Paving heksagonal sederhana di depan.
      const paveTex = canvasTexture(512, 512, (c2, w, h) => {
        c2.fillStyle = '#7d8a8f';
        c2.fillRect(0, 0, w, h);
        c2.strokeStyle = '#5d6a6f';
        c2.lineWidth = 5;
        const r = 42;
        for (let row = 0; row < 8; row += 1) {
          for (let col = 0; col < 8; col += 1) {
            const cx = col * r * 1.74 + (row % 2 ? r * 0.87 : 0);
            const cy = row * r * 1.5;
            c2.beginPath();
            for (let k = 0; k < 6; k += 1) {
              const a = (Math.PI / 3) * k + Math.PI / 6;
              const px = cx + r * Math.cos(a);
              const py = cy + r * Math.sin(a);
              if (k === 0) c2.moveTo(px, py);
              else c2.lineTo(px, py);
            }
            c2.closePath();
            c2.stroke();
          }
        }
      });
      paveTex.wrapS = THREE.RepeatWrapping;
      paveTex.wrapT = THREE.RepeatWrapping;
      paveTex.repeat.set(5, 3);
      ground(g, std({ map: paveTex, roughness: 0.95 }), 24, 12, 2.6);
      return (v) => {
        faceMat.emissiveIntensity = 0.08 + 0.85 * v;
        sideMat.emissiveIntensity = 0.04 + 0.4 * v;
        fallbackMats.forEach((m) => {
          m.emissiveIntensity = 0.9 * v;
        });
        logoMat.emissiveIntensity = 0.1 + 0.9 * v;
        front.intensity = 4.5 * v;
        glow.opacity = 0.22 * v;
      };
    },
  });

  // --- 4. Papan nama praktik klinik, tiang dua sisi (siang/sore) ---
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

      // Fasad ruko cokelat-oranye di belakang.
      box(g, 10.5, 4.8, 0.6, std({ color: 0xa86a3e, roughness: 0.95 }), 0, 0.2, -1.9);
      box(g, 10.5, 0.3, 0.9, std({ color: 0x7c4a28, roughness: 0.9 }), 0, 2.7, -1.9);
      const winMat = std({ color: 0x2a3438, roughness: 0.35, metalness: 0.2 });
      [-3.4, 0, 3.4].forEach((x) => box(g, 1.7, 1.5, 0.06, winMat, x, 1.1, -1.58));
      box(g, 2.6, 2.3, 0.06, winMat, -1.6, -1.05, -1.58);
      box(g, 1.1, 2.3, 0.06, std({ color: 0x4a3520, roughness: 0.8 }), 1.6, -1.05, -1.58);

      // Kabel listrik melintang di atas.
      const cableMat = std({ color: 0x22282c, roughness: 0.8 });
      [0, 0.22].forEach((dy) => {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-7, 3.1 + dy, -0.6),
          new THREE.Vector3(-2.5, 2.72 + dy, -0.4),
          new THREE.Vector3(2.5, 2.8 + dy, -0.4),
          new THREE.Vector3(7, 3.2 + dy, -0.6),
        ]);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.018, 5), cableMat));
      });

      // Trotoar dan tepi jalan.
      ground(g, std({ color: 0x8f969a, roughness: 0.98 }), 26, 10, 1.6);
      box(g, 26, 0.1, 3.4, std({ color: 0x3c454b, roughness: 1 }), 0, GROUND_Y - 0.04, 5.2);

      // Tiang putih dan panel dua sisi empat bidang.
      const poleMat = std({ color: 0xeef0ee, roughness: 0.5, metalness: 0.25 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.6, 12), poleMat);
      pole.position.set(0, GROUND_Y + 1.3, 0);
      g.add(pole);
      box(g, 0.5, 0.12, 0.5, std({ color: 0x9aa0a2, roughness: 0.9 }), 0, GROUND_Y + 0.06, 0);

      const panelTex = canvasTexture(1024, 800, (c2, w, h) => {
        c2.fillStyle = '#f8f9f7';
        c2.fillRect(0, 0, w, h);
        c2.strokeStyle = '#9aa5a8';
        c2.lineWidth = 8;
        c2.strokeRect(10, 10, w - 20, h - 20);
        c2.beginPath();
        c2.moveTo(w / 2, 10);
        c2.lineTo(w / 2, h - 10);
        c2.moveTo(10, h / 2);
        c2.lineTo(w - 10, h / 2);
        c2.stroke();
        // Kiri atas: logo gigi dan nama klinik.
        drawTooth(c2, 150, 150, 190, '#1d9db4');
        c2.textAlign = 'left';
        c2.fillStyle = '#14424e';
        c2.font = `600 62px ${FONT_STACK}`;
        c2.fillText('Klinik Gigi', 250, 150);
        c2.font = `700 96px ${FONT_STACK}`;
        c2.fillStyle = '#1d9db4';
        c2.fillText('SEHAT', 250, 255);
        // Kanan atas dan kanan bawah: nama dokter generik.
        c2.fillStyle = '#14424e';
        c2.font = `700 66px ${FONT_STACK}`;
        c2.fillText('drg. Andi', 545, 165);
        c2.fillText('Pratama', 545, 240);
        c2.fillText('drg. Budi', 545, 565);
        c2.fillText('Santoso', 545, 640);
        c2.fillStyle = '#5a767e';
        c2.font = `500 40px ${FONT_STACK}`;
        c2.fillText('Dokter Gigi', 545, 300);
        c2.fillText('Dokter Gigi', 545, 700);
        // Kiri bawah: jam praktik generik.
        c2.fillStyle = '#14424e';
        c2.font = `700 58px ${FONT_STACK}`;
        c2.fillText('Jam Praktik', 48, 545);
        c2.fillStyle = '#5a767e';
        c2.font = `600 48px ${FONT_STACK}`;
        c2.fillText('Senin - Sabtu', 48, 620);
        c2.fillText('09.00 - 20.00', 48, 690);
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
      box(g, 2.2, 1.7, 0.07, std({ color: 0xdfe3e0, roughness: 0.6, metalness: 0.2 }), 0, 0.95, 0);
      plane(g, 2.14, 1.64, panelMat, 0, 0.95, 0.042);
      const back = plane(g, 2.14, 1.64, panelBackMat, 0, 0.95, -0.042);
      back.rotation.y = Math.PI;

      // Lampu kecil di atas tiang.
      const lampMat = std({
        color: 0x3a464c,
        emissive: new THREE.Color(0xffe2b0),
        emissiveIntensity: 0,
        roughness: 0.5,
        metalness: 0.4,
      });
      box(g, 0.07, 0.3, 0.07, poleMat, 0, 1.95, 0);
      const lampHead = box(g, 0.42, 0.12, 0.3, lampMat, 0, 2.12, 0.08);
      lampHead.rotation.x = 0.35;
      return (v) => {
        lamp.intensity = 6 * v;
        lampMat.emissiveIntensity = 2 * v;
        panelMat.emissiveIntensity = 0.05 + 0.3 * v;
        panelBackMat.emissiveIntensity = 0.05 + 0.3 * v;
      };
    },
  });

  // --- 5. Branding toko menyeluruh (malam) ---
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

      // Fasad toko dan dinding samping gelap.
      box(g, 9.2, 4.8, 0.6, std({ color: 0x27333a, roughness: 0.95 }), 0, 0.2, -0.8);
      box(g, 3.2, 4.2, 2.6, std({ color: 0x16232a, roughness: 1 }), -6.1, -0.1, -1.6);

      // Pita papan atas menyala dengan gradasi merah muda ke merah.
      const bandTex = canvasTexture(2048, 340, (c2, w, h) => {
        const grad = c2.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, '#ff7ab0');
        grad.addColorStop(0.55, '#f43f6e');
        grad.addColorStop(1, '#d61f45');
        c2.fillStyle = grad;
        c2.fillRect(0, 0, w, h);
        // Teks digeser ke kanan dan sedikit diperkecil agar logo
        // lingkaran LED di kiri tidak menimpa huruf T pada Terang:
        // logo berakhir di x 180, teks mulai sekitar x 370.
        c2.textAlign = 'center';
        c2.fillStyle = '#ffffff';
        c2.font = `700 116px ${FONT_STACK}`;
        c2.fillText('Terang Lampunya, Panjang Umurnya', 1150, 168);
        c2.font = `600 54px ${FONT_STACK}`;
        c2.fillText('Lampu LED  •  Garansi Resmi', 1150, 258);
        c2.strokeStyle = '#ffffff';
        c2.lineWidth = 8;
        c2.beginPath();
        c2.arc(118, 110, 62, 0, Math.PI * 2);
        c2.stroke();
        c2.font = `700 52px ${FONT_STACK}`;
        c2.fillText('LED', 118, 130);
      });
      const bandMat = std({
        map: bandTex,
        emissiveMap: bandTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.12,
        roughness: 0.55,
      });
      box(g, 9.2, 1.35, 0.16, std({ color: 0x1c262c, roughness: 0.8 }), 0, 1.85, -0.44);
      plane(g, 9.05, 1.28, bandMat, 0, 1.85, -0.35);
      const glow = glowPlane(g, 10.5, 2.6, 0xff8fb8, 0, 1.85, -0.2);

      // Rolling door biru gelap bergelombang vertikal berhuruf besar.
      const doorTex = canvasTexture(1024, 560, (c2, w, h) => {
        c2.fillStyle = '#16324e';
        c2.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += 42) {
          const grad = c2.createLinearGradient(x, 0, x + 42, 0);
          grad.addColorStop(0, '#0e2438');
          grad.addColorStop(0.5, '#26507c');
          grad.addColorStop(1, '#0e2438');
          c2.fillStyle = grad;
          c2.fillRect(x, 0, 42, h);
        }
        c2.textAlign = 'center';
        c2.fillStyle = '#ffffff';
        c2.font = `700 220px ${FONT_STACK}`;
        c2.fillText('TERANG', w / 2, 270);
        c2.fillStyle = '#ffd60a';
        c2.font = `600 74px ${FONT_STACK}`;
        c2.fillText('Cahaya untuk Semua', w / 2, 380);
      });
      const doorMat = std({
        map: doorTex,
        emissiveMap: doorTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.03,
        roughness: 0.65,
        metalness: 0.25,
      });
      plane(g, 5.8, 3.0, doorMat, -0.7, -0.7, -0.48);
      box(g, 1.7, 3.0, 0.06, std({ color: 0x101c22, roughness: 0.4, metalness: 0.2 }), 3.3, -0.7, -0.48);

      ground(g, std({ color: 0x1c2b31, roughness: 1 }), 26, 12, 2.8);
      const spill = spillPlane(g, 9, 4.5, 0xff9ec4, 0, 1.6);
      return (v) => {
        bandMat.emissiveIntensity = 0.12 + 1.15 * v;
        doorMat.emissiveIntensity = 0.03 + 0.14 * v;
        front.intensity = 6 * v;
        glow.opacity = 0.28 * v;
        spill.opacity = 0.3 * v;
      };
    },
  });

  // --- 6. Huruf timbul + logo interior lobi ---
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

      // Dinding panel kayu vertikal.
      const woodTex = canvasTexture(1024, 512, (c2, w, h) => {
        c2.fillStyle = '#6e4a2c';
        c2.fillRect(0, 0, w, h);
        for (let x = 0; x < w; x += 46) {
          const grad = c2.createLinearGradient(x, 0, x + 46, 0);
          grad.addColorStop(0, '#5d3d23');
          grad.addColorStop(0.5, '#7d5634');
          grad.addColorStop(1, '#54371e');
          c2.fillStyle = grad;
          c2.fillRect(x, 0, 46, h);
          c2.fillStyle = 'rgba(30,18,8,0.7)';
          c2.fillRect(x, 0, 3, h);
        }
      });
      woodTex.wrapS = THREE.RepeatWrapping;
      woodTex.repeat.set(2, 1);
      box(g, 9.4, 5.2, 0.3, std({ map: woodTex, roughness: 0.85 }), 0, 0.4, -0.85);

      // Panel marmer samping dengan strip LED vertikal.
      const marbleTex = canvasTexture(384, 768, (c2, w, h) => {
        c2.fillStyle = '#d9d4c9';
        c2.fillRect(0, 0, w, h);
        c2.strokeStyle = 'rgba(140,132,118,0.55)';
        c2.lineWidth = 3;
        let seed = 11;
        const rand = (): number => {
          seed = (seed * 16807) % 2147483647;
          return seed / 2147483647;
        };
        for (let i = 0; i < 9; i += 1) {
          c2.beginPath();
          let x = rand() * w;
          c2.moveTo(x, 0);
          for (let y = 0; y <= h; y += 64) {
            x += (rand() - 0.5) * 60;
            c2.lineTo(x, y);
          }
          c2.stroke();
        }
      });
      box(g, 1.9, 5.2, 0.24, std({ map: marbleTex, roughness: 0.35, metalness: 0.05 }), 3.85, 0.4, -0.72);
      const stripMat = std({
        color: 0xfff3dd,
        emissive: new THREE.Color(0xffe9c4),
        emissiveIntensity: 0.2,
        roughness: 0.4,
      });
      box(g, 0.07, 4.4, 0.05, stripMat, 3.0, 0.4, -0.58);

      // Plafon dengan downlight dan lantai lobi.
      box(g, 9.4, 0.18, 3.4, std({ color: 0xe6ded0, roughness: 0.9 }), 0, 3.05, 0.6);
      const downMat = std({
        color: 0xfff3dd,
        emissive: new THREE.Color(0xffe9c4),
        emissiveIntensity: 0.6,
        roughness: 0.4,
      });
      [-2.6, 0, 2.6].forEach((x) => {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 16), downMat);
        disc.position.set(x, 2.95, 0.7);
        g.add(disc);
      });
      ground(g, std({ color: 0x4a3a28, roughness: 0.45, metalness: 0.1 }), 22, 12, 2.2);

      // Logo D membulat biru dengan aksen blok oranye.
      const dShape = new THREE.Shape();
      dShape.moveTo(-0.55, -0.7);
      dShape.lineTo(0.08, -0.7);
      dShape.quadraticCurveTo(0.68, -0.7, 0.68, 0);
      dShape.quadraticCurveTo(0.68, 0.7, 0.08, 0.7);
      dShape.lineTo(-0.55, 0.7);
      dShape.closePath();
      const hole = new THREE.Path();
      hole.moveTo(-0.27, -0.42);
      hole.lineTo(0.04, -0.42);
      hole.quadraticCurveTo(0.4, -0.42, 0.4, 0);
      hole.quadraticCurveTo(0.4, 0.42, 0.04, 0.42);
      hole.lineTo(-0.27, 0.42);
      hole.closePath();
      dShape.holes.push(hole);
      const logoMat = std({
        color: 0x1d6fd1,
        emissive: new THREE.Color(0x2a86e8),
        emissiveIntensity: 0.08,
        roughness: 0.35,
        metalness: 0.15,
      });
      const logo = new THREE.Mesh(
        new THREE.ExtrudeGeometry(dShape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 2 }),
        logoMat,
      );
      logo.position.set(-0.4, 1.35, -0.66);
      g.add(logo);
      const accentMat = std({
        color: 0xf2762e,
        emissive: new THREE.Color(0xff8c42),
        emissiveIntensity: 0.08,
        roughness: 0.4,
      });
      box(g, 0.22, 0.22, 0.2, accentMat, -1.08, 0.78, -0.57);
      box(g, 0.15, 0.15, 0.2, accentMat, -1.08, 1.08, -0.57);

      // Huruf timbul silver dua baris di bawah logo.
      const faceMat = std({
        color: 0xe8ecee,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.04,
        roughness: 0.28,
        metalness: 0.85,
      });
      const sideMat = std({ color: 0x9aa2a8, roughness: 0.35, metalness: 0.85 });
      const fallbackMats: StdMat[] = [];
      const register = (m: StdMat): void => {
        fallbackMats.push(m);
      };
      const line1 = makeLetters('PT SINAR', 3.2, 0.14, faceMat, sideMat, register);
      line1.position.set(-0.3, 0.18, -0.68);
      g.add(line1);
      const line2 = makeLetters('DIGITAL', 3.2, 0.14, faceMat, sideMat, register);
      line2.position.set(-0.3, -0.62, -0.68);
      g.add(line2);
      const glow = glowPlane(g, 6.5, 3.6, 0xffe0b0, -0.3, 0.5, -0.45);
      return (v) => {
        logoMat.emissiveIntensity = 0.08 + 0.55 * v;
        accentMat.emissiveIntensity = 0.08 + 0.6 * v;
        faceMat.emissiveIntensity = 0.04 + 0.4 * v;
        fallbackMats.forEach((m) => {
          m.emissiveIntensity = 0.5 * v;
        });
        stripMat.emissiveIntensity = 0.2 + 1.8 * v;
        downMat.emissiveIntensity = 0.6 + 1.4 * v;
        warm.intensity = 2.5 + 3.5 * v;
        glow.opacity = 0.16 * v;
      };
    },
  });

  // --- 7. Neon box outdoor custom bentuk gelembung ucapan (siang) ---
  defs.push({
    key: 'neonbox-custom-outdoor',
    focusCenter: { x: 0, y: 0.3, z: 0.2 },
    focusHalf: { x: 3.4, y: 2.8, z: 1.4 },
    az: 0.2,
    pol: 1.32,
    bg: 0xb4cdd6,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0xd8ecf2, 0x55604e, 0.95));
      const sun = new THREE.DirectionalLight(0xfff3da, 1.5);
      sun.position.set(5, 9, 7);
      g.add(sun);
      const front = new THREE.PointLight(0xbff0c8, 0, 11, 1.8);
      front.position.set(0, 0.8, 2.8);
      g.add(front);

      // Fasad gedung panel batu terang dan jendela di bawah.
      const stoneTex = canvasTexture(1024, 640, (c2, w, h) => {
        c2.fillStyle = '#d8d2c6';
        c2.fillRect(0, 0, w, h);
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
        c2.fillStyle = 'rgba(255,255,255,0.18)';
        c2.fillRect(300, 40, 420, 560);
      });
      box(g, 9.6, 5.4, 0.6, std({ map: stoneTex, roughness: 0.9 }), 0, 0.5, -0.85);
      box(g, 4.2, 1.7, 0.08, std({ color: 0x22303a, roughness: 0.3, metalness: 0.25 }), 0, -1.35, -0.52);
      box(g, 4.4, 0.12, 0.14, std({ color: 0x8a8578, roughness: 0.8 }), 0, -0.45, -0.5);

      // Neonbox gelembung ucapan: lis putih, ekstrusi tepi, muka hijau.
      const bubbleShape = (scale: number): InstanceType<typeof THREE.Shape> => {
        const s = new THREE.Shape();
        const w2 = 1.3 * scale;
        const h2 = 1.2 * scale;
        const r = 0.34 * scale;
        s.moveTo(-w2 + r, h2);
        s.lineTo(w2 - r, h2);
        s.quadraticCurveTo(w2, h2, w2, h2 - r);
        s.lineTo(w2, -h2 + r);
        s.quadraticCurveTo(w2, -h2, w2 - r, -h2);
        s.lineTo(-0.02 * scale, -h2);
        s.lineTo(-0.3 * scale, -h2 - 0.34 * scale);
        s.lineTo(-0.52 * scale, -h2);
        s.lineTo(-w2 + r, -h2);
        s.quadraticCurveTo(-w2, -h2, -w2, -h2 + r);
        s.lineTo(-w2, h2 - r);
        s.quadraticCurveTo(-w2, h2, -w2 + r, h2);
        s.closePath();
        return s;
      };
      const signGroup = new THREE.Group();
      signGroup.position.set(0, 0.95, -0.35);
      g.add(signGroup);
      const backing = new THREE.Mesh(
        new THREE.ExtrudeGeometry(bubbleShape(1.07), { depth: 0.1, bevelEnabled: false }),
        std({ color: 0xf2f4f2, roughness: 0.5 }),
      );
      backing.position.z = -0.06;
      signGroup.add(backing);
      const edge = new THREE.Mesh(
        new THREE.ExtrudeGeometry(bubbleShape(1), { depth: 0.16, bevelEnabled: false }),
        [std({ color: 0x149a4e, roughness: 0.55 }), std({ color: 0xd4d7da, roughness: 0.4, metalness: 0.5 })],
      );
      signGroup.add(edge);
      const faceTex = canvasTexture(720, 760, (c2, w, h) => {
        const grad = c2.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#1db954');
        grad.addColorStop(1, '#0f9d4c');
        c2.fillStyle = grad;
        c2.fillRect(0, 0, w, h);
        c2.textAlign = 'center';
        c2.fillStyle = '#ffffff';
        c2.font = `700 168px ${FONT_STACK}`;
        c2.fillText('Sop', w / 2, 200);
        c2.fillText('Duren', w / 2, 360);
        // Ikon durian sederhana: lingkaran berduri dengan isi terang.
        const cx = w / 2;
        const cy = 498;
        c2.fillStyle = '#b8e62e';
        c2.beginPath();
        for (let k = 0; k < 28; k += 1) {
          const a = (Math.PI * 2 * k) / 28;
          const rr = k % 2 === 0 ? 86 : 62;
          const px = cx + rr * Math.cos(a);
          const py = cy + rr * Math.sin(a) * 0.82;
          if (k === 0) c2.moveTo(px, py);
          else c2.lineTo(px, py);
        }
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#f7f3c8';
        c2.beginPath();
        c2.ellipse(cx, cy, 52, 38, -0.4, 0, Math.PI * 2);
        c2.fill();
        // Baris kecil dinaikkan ke y 642: tepi bawah bentuk di
        // tengah gelembung setara y canvas 666 (UV dinormalisasi
        // dari bounding box termasuk ekor gelembung), jadi teks
        // utuh di dalam bentuk dan tidak tertutup ujung gelembung.
        c2.fillStyle = '#ffd60a';
        c2.font = `700 62px ${FONT_STACK}`;
        c2.fillText('Segar & Legit', w / 2, 642);
      });
      const faceMat = std({
        map: faceTex,
        emissiveMap: faceTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.08,
        roughness: 0.5,
      });
      const faceGeo = new THREE.ShapeGeometry(bubbleShape(1), 24);
      normalizeShapeUVs(faceGeo);
      const face = new THREE.Mesh(faceGeo, faceMat);
      face.position.z = 0.165;
      signGroup.add(face);
      const glow = glowPlane(g, 4.6, 4.4, 0x8fe8a8, 0, 0.95, -0.05);

      // Tanaman hijau di depan bawah.
      const leafMat = std({ color: 0x2e8b46, roughness: 1 });
      const leafMat2 = std({ color: 0x3fae5a, roughness: 1 });
      [-2.6, -1.5, -0.4, 0.7, 1.8, 2.9].forEach((x, i) => {
        const bush = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), i % 2 ? leafMat2 : leafMat);
        bush.position.set(x, GROUND_Y + 0.42, 1.5 + (i % 3) * 0.25);
        bush.scale.set(1.15, 0.72, 0.9);
        g.add(bush);
      });
      ground(g, std({ color: 0xa9a294, roughness: 1 }), 24, 12, 2.6);
      return (v) => {
        faceMat.emissiveIntensity = 0.08 + 0.85 * v;
        front.intensity = 4 * v;
        glow.opacity = 0.2 * v;
      };
    },
  });

  // --- 8. Neon box bulat dua sisi (malam) ---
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

      // Fasad toko sederhana dengan pintu dan jendela redup.
      box(g, 8.6, 4.6, 0.6, std({ color: 0x1d3d49, roughness: 0.95 }), -0.4, 0.1, -0.8);
      box(g, 8.6, 0.22, 0.9, std({ color: 0x122a33, roughness: 0.9 }), -0.4, 2.5, -0.8);
      box(g, 2.2, 2.4, 0.06, std({ color: 0x33270f, emissive: new THREE.Color(0xffc98a), emissiveIntensity: 0.25, roughness: 0.6 }), -2.6, -1.0, -0.48);
      box(g, 1.1, 2.4, 0.06, std({ color: 0x0f222b, roughness: 0.7 }), -0.6, -1.0, -0.48);

      // Neonbox bulat menonjol ke depan dengan bracket dari fasad.
      const discGroup = new THREE.Group();
      discGroup.position.set(1.7, 0.85, 1.25);
      g.add(discGroup);
      const silverMat = std({ color: 0xd4d7da, roughness: 0.4, metalness: 0.5 });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.28, 0.36, 48), silverMat);
      body.rotation.x = Math.PI / 2;
      discGroup.add(body);
      [0.18, -0.18].forEach((z) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.045, 10, 48), silverMat);
        ring.position.z = z;
        discGroup.add(ring);
      });
      const faceTex = canvasTexture(1024, 1024, (c2, w, h) => {
        c2.fillStyle = '#fbfcfa';
        c2.beginPath();
        c2.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2);
        c2.fill();
        c2.fillStyle = '#e63946';
        c2.beginPath();
        c2.arc(w / 2, h / 2, 300, 0, Math.PI * 2);
        c2.fill();
        drawTooth(c2, w / 2, h / 2, 380, '#ffffff');
        // Teks melingkar mengikuti busur.
        const text = 'DENTAL CARE - KLINIK GIGI - ';
        c2.fillStyle = '#16232a';
        c2.font = `700 76px ${FONT_STACK}`;
        c2.textAlign = 'center';
        c2.textBaseline = 'middle';
        const radius = 420;
        const step = (Math.PI * 2) / text.length;
        for (let i = 0; i < text.length; i += 1) {
          const a = -Math.PI / 2 + i * step;
          c2.save();
          c2.translate(w / 2 + radius * Math.cos(a), h / 2 + radius * Math.sin(a));
          c2.rotate(a + Math.PI / 2);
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
      const faceFront = new THREE.Mesh(new THREE.CircleGeometry(1.24, 48), faceMat);
      faceFront.position.z = 0.185;
      discGroup.add(faceFront);
      const faceBack = new THREE.Mesh(new THREE.CircleGeometry(1.24, 48), backMat);
      faceBack.position.z = -0.185;
      faceBack.rotation.y = Math.PI;
      discGroup.add(faceBack);
      // Bracket: lengan dari fasad dan gantungan ke tepi atas cakram.
      const bracketMat = std({ color: 0x12363f, roughness: 0.6, metalness: 0.35 });
      box(g, 0.08, 0.08, 1.9, bracketMat, 1.7, 2.35, 0.35);
      box(g, 0.06, 0.3, 0.06, bracketMat, 1.7, 2.2, 1.25);
      box(g, 0.22, 0.36, 0.06, bracketMat, 1.7, 2.35, -0.47);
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

  // --- 9. Huruf timbul + neon box custom interior studio foto ---
  defs.push({
    key: 'studio-interior',
    focusCenter: { x: 0, y: 0.2, z: 0 },
    focusHalf: { x: 4.0, y: 2.6, z: 1.4 },
    az: 0.2,
    pol: 1.35,
    bg: 0x241d16,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0xffe3c0, 0x241a10, 0.5));
      const warm = new THREE.PointLight(0xffd9a0, 2, 13, 1.7);
      warm.position.set(0, 1.2, 3.2);
      g.add(warm);

      // Dinding semen bertekstur noise abu.
      const cementTex = canvasTexture(1024, 512, (c2, w, h) => {
        c2.fillStyle = '#8b8d89';
        c2.fillRect(0, 0, w, h);
        let seed = 23;
        const rand = (): number => {
          seed = (seed * 16807) % 2147483647;
          return seed / 2147483647;
        };
        for (let i = 0; i < 2600; i += 1) {
          const shade = 110 + Math.floor(rand() * 60);
          c2.fillStyle = `rgba(${shade},${shade},${shade - 4},0.35)`;
          c2.fillRect(rand() * w, rand() * h, 2 + rand() * 7, 2 + rand() * 5);
        }
        c2.strokeStyle = 'rgba(70,70,68,0.5)';
        c2.lineWidth = 3;
        c2.beginPath();
        c2.moveTo(0, h * 0.62);
        c2.lineTo(w, h * 0.62);
        c2.stroke();
      });
      box(g, 9.6, 5.2, 0.3, std({ map: cementTex, roughness: 0.95 }), 0, 0.4, -0.85);
      ground(g, std({ color: 0x3d332a, roughness: 0.8 }), 22, 12, 2.2);

      // Neonbox custom pita busur kuning di atas.
      const arcCenterY = -0.15;
      const rOuter = 2.65;
      const rInner = 1.95;
      const a0 = Math.PI * 0.14;
      const a1 = Math.PI * 0.86;
      const arcShape = new THREE.Shape();
      arcShape.absarc(0, 0, rOuter, a0, a1, false);
      arcShape.lineTo(rInner * Math.cos(a1), rInner * Math.sin(a1));
      arcShape.absarc(0, 0, rInner, a1, a0, true);
      arcShape.closePath();
      const arcGroup = new THREE.Group();
      arcGroup.position.set(-0.4, arcCenterY, -0.55);
      g.add(arcGroup);
      const arcBody = new THREE.Mesh(
        new THREE.ExtrudeGeometry(arcShape, { depth: 0.14, bevelEnabled: false, curveSegments: 36 }),
        [std({ color: 0xf2c40c, roughness: 0.55 }), std({ color: 0xd4d7da, roughness: 0.4, metalness: 0.5 })],
      );
      arcGroup.add(arcBody);
      // Muka busur: teks mengikuti lengkung pada canvas, UV dinormalisasi
      // dari bounding box bentuk sehingga busur canvas sejajar busur 3D.
      const arcTex = canvasTexture(1400, 560, (c2, w, h) => {
        c2.fillStyle = '#ffd60a';
        c2.fillRect(0, 0, w, h);
        const minX = rOuter * Math.cos(a1);
        const maxX = rOuter * Math.cos(a0);
        const minY = rInner * Math.sin(a0);
        const maxY = rOuter;
        const toCanvas = (x: number, y: number): [number, number] => [
          ((x - minX) / (maxX - minX)) * w,
          h - ((y - minY) / (maxY - minY)) * h,
        ];
        const text = 'PHOTO STUDIO';
        const rMid = (rOuter + rInner) / 2;
        const span = a1 - a0 - 0.35;
        c2.fillStyle = '#1c1c1c';
        c2.font = `700 92px ${FONT_STACK}`;
        c2.textAlign = 'center';
        c2.textBaseline = 'middle';
        for (let i = 0; i < text.length; i += 1) {
          const a = a1 - 0.175 - (span * i) / Math.max(text.length - 1, 1);
          const [px, py] = toCanvas(rMid * Math.cos(a), rMid * Math.sin(a));
          c2.save();
          c2.translate(px, py);
          c2.rotate(-(a - Math.PI / 2));
          c2.fillText(text[i], 0, 0);
          c2.restore();
        }
      });
      const arcFaceMat = std({
        map: arcTex,
        emissiveMap: arcTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.1,
        roughness: 0.5,
      });
      const arcFaceGeo = new THREE.ShapeGeometry(arcShape, 36);
      normalizeShapeUVs(arcFaceGeo);
      const arcFace = new THREE.Mesh(arcFaceGeo, arcFaceMat);
      arcFace.position.z = 0.145;
      arcGroup.add(arcFace);
      const glow = glowPlane(g, 6.8, 3.4, 0xffe27a, -0.4, 1.5, -0.3);

      // Huruf timbul merah besar di bawah busur.
      const faceMat = std({
        color: 0xe63946,
        emissive: new THREE.Color(0xff4d5e),
        emissiveIntensity: 0.08,
        roughness: 0.4,
      });
      const sideMat = std({
        color: 0x9e2432,
        emissive: new THREE.Color(0xd63a4a),
        emissiveIntensity: 0.04,
        roughness: 0.5,
      });
      const fallbackMats: StdMat[] = [];
      const register = (m: StdMat): void => {
        fallbackMats.push(m);
      };
      const letters = makeLetters('STUDIO', 4.4, 0.16, faceMat, sideMat, register);
      letters.position.set(-0.4, -1.0, -0.66);
      g.add(letters);

      // Bingkai foto siluet di dinding kanan dan meja siluet bawah.
      const frameMat = std({ color: 0x2b241c, roughness: 0.8 });
      const photoMat = std({ color: 0x6a6258, roughness: 0.9 });
      [[3.3, 1.5, 0.9, 1.15], [4.15, 0.15, 0.75, 0.95], [3.25, -0.75, 0.85, 0.65]].forEach(([x, y, w, h]) => {
        box(g, w, h, 0.05, frameMat, x, y, -0.66);
        plane(g, w - 0.14, h - 0.14, photoMat, x, y, -0.63);
      });
      box(g, 4.6, 0.14, 1.1, std({ color: 0x241c14, roughness: 0.9 }), -0.4, GROUND_Y + 0.85, 0.9);
      box(g, 0.14, 0.85, 0.9, std({ color: 0x1c150f, roughness: 0.9 }), -2.4, GROUND_Y + 0.42, 0.9);
      box(g, 0.14, 0.85, 0.9, std({ color: 0x1c150f, roughness: 0.9 }), 1.6, GROUND_Y + 0.42, 0.9);
      return (v) => {
        arcFaceMat.emissiveIntensity = 0.1 + 1.0 * v;
        faceMat.emissiveIntensity = 0.08 + 0.95 * v;
        sideMat.emissiveIntensity = 0.04 + 0.45 * v;
        fallbackMats.forEach((m) => {
          m.emissiveIntensity = 0.95 * v;
        });
        warm.intensity = 2 + 2.5 * v;
        glow.opacity = 0.22 * v;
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
