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

      // Fasad gudang biru teal dengan panel huruf yang lebih terang.
      box(g, 10.6, 4.5, 0.6, std({ color: 0x0d7cae, roughness: 0.9 }), 0, 0, -0.8);
      box(g, 10.6, 2.0, 0.1, std({ color: 0x0e8ac2, roughness: 0.85 }), 0, 1.15, -0.47);
      const gableShape = new THREE.Shape();
      gableShape.moveTo(-5.3, 0);
      gableShape.lineTo(5.3, 0);
      gableShape.lineTo(0, 1.65);
      gableShape.closePath();
      const gable = new THREE.Mesh(
        new THREE.ExtrudeGeometry(gableShape, { depth: 0.7, bevelEnabled: false }),
        std({ color: 0x0b6f9e, roughness: 0.9 }),
      );
      gable.position.set(0, 2.25, -1.15);
      g.add(gable);
      // Lis atap gelap mengikuti dua lereng segitiga.
      const roofMat = std({ color: 0x27333a, roughness: 0.7, metalness: 0.3 });
      const roofL = box(g, 5.9, 0.09, 0.85, roofMat, -2.62, 3.08, -0.8);
      roofL.rotation.z = 0.3;
      const roofR = box(g, 5.9, 0.09, 0.85, roofMat, 2.62, 3.08, -0.8);
      roofR.rotation.z = -0.3;
      // Jendela pentagon gelap tinggi di segitiga atap.
      const pentShape = new THREE.Shape();
      pentShape.moveTo(-1.55, -0.42);
      pentShape.lineTo(1.55, -0.42);
      pentShape.lineTo(1.55, 0.12);
      pentShape.lineTo(0, 0.62);
      pentShape.lineTo(-1.55, 0.12);
      pentShape.closePath();
      const pentFrame = new THREE.Mesh(
        new THREE.ShapeGeometry(pentShape),
        std({ color: 0xc7d3d8, roughness: 0.6 }),
      );
      pentFrame.scale.setScalar(1.09);
      pentFrame.position.set(0, 2.85, -0.44);
      g.add(pentFrame);
      const pentWin = new THREE.Mesh(
        new THREE.ShapeGeometry(pentShape),
        std({ color: 0x14263e, roughness: 0.25, metalness: 0.3 }),
      );
      pentWin.position.set(0, 2.85, -0.42);
      g.add(pentWin);
      // Pilar merah di kedua tepi fasad.
      const pillarMat = std({ color: 0xd81f26, roughness: 0.8 });
      [-5.05, 5.05].forEach((x) => box(g, 0.6, 4.5, 0.4, pillarMat, x, 0, -0.4));
      [-3.55, 3.9].forEach((x) => box(g, 0.34, 2.4, 0.3, pillarMat, x, -1.05, -0.42));
      // Deret lampu soffit di bawah panel huruf.
      const soffitMat = std({ color: 0xf4f6f2, emissive: new THREE.Color(0xfff2cf), emissiveIntensity: 0.25, roughness: 0.5 });
      [-3.4, -1.7, 0, 1.7, 3.4].forEach((x) => box(g, 1.0, 0.05, 0.3, soffitMat, x, 0.12, -0.35));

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

      // Maskot bola kuning: wajah tersenyum, jempol, kaki kecil, stik biliar.
      const mascotTex = canvasTexture(512, 512, (c2, w, h) => {
        const cx = w / 2;
        const cy = h / 2;
        const grad = c2.createRadialGradient(cx - 70, cy - 90, 40, cx, cy, 250);
        grad.addColorStop(0, '#ffe45e');
        grad.addColorStop(1, '#ffc400');
        c2.fillStyle = grad;
        c2.beginPath();
        c2.arc(cx, cy, 244, 0, Math.PI * 2);
        c2.fill();
        c2.strokeStyle = '#20303a';
        c2.lineWidth = 10;
        c2.stroke();
        // Mata besar dengan sorot putih.
        [-78, 78].forEach((dx) => {
          c2.fillStyle = '#ffffff';
          c2.beginPath();
          c2.ellipse(cx + dx, cy - 62, 42, 52, 0, 0, Math.PI * 2);
          c2.fill();
          c2.strokeStyle = '#20303a';
          c2.lineWidth = 7;
          c2.stroke();
          c2.fillStyle = '#20303a';
          c2.beginPath();
          c2.ellipse(cx + dx + 6, cy - 48, 20, 26, 0, 0, Math.PI * 2);
          c2.fill();
          c2.fillStyle = '#ffffff';
          c2.beginPath();
          c2.arc(cx + dx + 12, cy - 62, 7, 0, Math.PI * 2);
          c2.fill();
        });
        // Alis dan mulut terbuka dengan lidah.
        c2.strokeStyle = '#20303a';
        c2.lineWidth = 11;
        c2.lineCap = 'round';
        c2.beginPath();
        c2.arc(cx - 80, cy - 128, 34, Math.PI * 1.15, Math.PI * 1.85);
        c2.stroke();
        c2.beginPath();
        c2.arc(cx + 80, cy - 128, 34, Math.PI * 1.15, Math.PI * 1.85);
        c2.stroke();
        c2.fillStyle = '#5c1f1f';
        c2.beginPath();
        c2.arc(cx, cy + 34, 72, 0.15, Math.PI - 0.15);
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#ff7d8a';
        c2.beginPath();
        c2.ellipse(cx, cy + 84, 36, 16, 0, 0, Math.PI * 2);
        c2.fill();
        c2.fillStyle = '#ffffff';
        c2.fillRect(cx - 46, cy + 36, 92, 16);
        // Pipi merona.
        c2.fillStyle = 'rgba(255,120,110,0.55)';
        c2.beginPath();
        c2.ellipse(cx - 140, cy + 30, 26, 16, 0, 0, Math.PI * 2);
        c2.ellipse(cx + 140, cy + 30, 26, 16, 0, 0, Math.PI * 2);
        c2.fill();
        // Tangan jempol di kanan bawah wajah.
        c2.fillStyle = '#ffffff';
        c2.strokeStyle = '#20303a';
        c2.lineWidth = 7;
        rr(c2, cx + 128, cy + 92, 62, 54, 18);
        c2.fill();
        c2.stroke();
        rr(c2, cx + 138, cy + 52, 24, 52, 11);
        c2.fill();
        c2.stroke();
        // Tangan kiri memegang stik.
        c2.beginPath();
        c2.arc(cx - 196, cy + 66, 26, 0, Math.PI * 2);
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
      const mascotDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.72, 0.72, 0.16, 40),
        std({ color: 0xf2c40c, roughness: 0.55 }),
      );
      mascotDisc.rotation.x = Math.PI / 2;
      mascotDisc.position.set(-3.35, 1.3, -0.36);
      g.add(mascotDisc);
      const mascotFace = new THREE.Mesh(new THREE.CircleGeometry(0.72, 40), mascotMat);
      mascotFace.position.set(-3.35, 1.3, -0.27);
      g.add(mascotFace);
      // Kaki kecil dan sepatu maskot.
      const legMat = std({ color: 0x20303a, roughness: 0.6 });
      [-3.55, -3.15].forEach((x) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8), legMat);
        leg.position.set(x, 0.44, -0.36);
        g.add(leg);
        box(g, 0.16, 0.06, 0.1, legMat, x + 0.03, 0.28, -0.36);
      });
      // Stik biliar vertikal di tangan kiri maskot.
      const cue = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.03, 2.3, 8),
        std({ color: 0xe8dcc4, roughness: 0.45 }),
      );
      cue.position.set(-4.14, 1.25, -0.34);
      cue.rotation.z = 0.04;
      g.add(cue);
      const cueTip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.024, 0.12, 8),
        std({ color: 0x2a6fd1, roughness: 0.5 }),
      );
      cueTip.position.set(-4.19, 2.42, -0.34);
      cueTip.rotation.z = 0.04;
      g.add(cueTip);

      // Huruf kuning besar dua baris dengan bayangan gelap di belakang.
      const faceMat = std({
        color: 0xffcc00,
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
      const shadowMat = std({ color: 0x0a4a6b, roughness: 0.8, transparent: true, opacity: 0.55 });
      const fallbackMats: StdMat[] = [];
      const register = (m: StdMat): void => {
        fallbackMats.push(m);
      };
      const noop = (): void => undefined;
      if (ctx.font) {
        const sh1 = makeLetters('GOLDEN BREAK', 6.3, 0.1, shadowMat, shadowMat, noop);
        sh1.position.set(1.42, 1.5, -0.44);
        g.add(sh1);
        const sh2 = makeLetters('BILLIARD & CAFE', 4.3, 0.1, shadowMat, shadowMat, noop);
        sh2.position.set(1.42, 0.72, -0.44);
        g.add(sh2);
      }
      const line1 = makeLetters('GOLDEN BREAK', 6.3, 0.2, faceMat, sideMat, register);
      line1.position.set(1.35, 1.58, -0.4);
      g.add(line1);
      const line2 = makeLetters('BILLIARD & CAFE', 4.3, 0.2, faceMat, sideMat, register);
      line2.position.set(1.35, 0.8, -0.4);
      g.add(line2);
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
            const shade = 128 + ((row * 7 + col * 13) % 5) * 9;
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
    az: 0.2,
    pol: 1.35,
    bg: 0x241d16,
    buildInto(g) {
      g.add(new THREE.HemisphereLight(0xffe3c0, 0x241a10, 0.5));
      const warm = new THREE.PointLight(0xffd9a0, 2, 13, 1.7);
      warm.position.set(0, 1.2, 3.2);
      g.add(warm);
      const key = new THREE.DirectionalLight(0xfff1d8, 0.5);
      key.position.set(3, 5, 6);
      g.add(key);

      // Dinding atas abu ungu gelap dan plafon terang.
      box(g, 10.6, 5.6, 0.3, std({ color: 0x4a4553, roughness: 0.95 }), 0, 0.5, -1.0);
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
        c2.fillStyle = '#a9a59c';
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

      // Neon box mahkota: pita busur kuning dengan gigi segitiga di luar.
      const a0 = Math.PI * 0.085;
      const a1 = Math.PI * 0.915;
      const rInner = 2.0;
      const crownShape = new THREE.Shape();
      const steps = 60;
      for (let k = 0; k <= steps; k += 1) {
        const t = k / steps;
        const a = a1 + (a0 - a1) * t;
        const phase = t * 6;
        const tri = 1 - Math.abs(phase - Math.floor(phase) - 0.5) * 2;
        const r = 2.58 + 0.34 * Math.pow(Math.max(tri, 0), 1.4);
        const px = r * Math.cos(a);
        const py = r * Math.sin(a);
        if (k === 0) crownShape.moveTo(px, py);
        else crownShape.lineTo(px, py);
      }
      crownShape.lineTo(rInner * Math.cos(a0), rInner * Math.sin(a0));
      crownShape.absarc(0, 0, rInner, a0, a1, false);
      crownShape.closePath();
      const crownGroup = new THREE.Group();
      crownGroup.position.set(-0.7, -0.72, -0.62);
      g.add(crownGroup);
      const crownBody = new THREE.Mesh(
        new THREE.ExtrudeGeometry(crownShape, { depth: 0.16, bevelEnabled: false, curveSegments: 36 }),
        [std({ color: 0xf2c40c, roughness: 0.55 }), std({ color: 0xd4d7da, roughness: 0.4, metalness: 0.5 })],
      );
      crownGroup.add(crownBody);
      const crownTex = canvasTexture(1500, 640, (c2, w, h) => {
        c2.fillStyle = '#ffd60a';
        c2.fillRect(0, 0, w, h);
        const minX = -2.58;
        const maxX = 2.58;
        const minY = rInner * Math.sin(a0);
        const maxY = 2.94;
        const toCanvas = (x: number, y: number): [number, number] => [
          ((x - minX) / (maxX - minX)) * w,
          h - ((y - minY) / (maxY - minY)) * h,
        ];
        const text = 'PHOTO STUDIO';
        const rMid = 2.3;
        const span = a1 - a0 - 0.62;
        c2.fillStyle = '#1c1c1c';
        c2.font = `700 104px ${FONT_STACK}`;
        c2.textAlign = 'center';
        c2.textBaseline = 'middle';
        for (let i = 0; i < text.length; i += 1) {
          const a = a1 - 0.31 - (span * i) / Math.max(text.length - 1, 1);
          const [px, py] = toCanvas(rMid * Math.cos(a), rMid * Math.sin(a));
          c2.save();
          c2.translate(px, py);
          c2.rotate(-(a - Math.PI / 2));
          c2.fillText(text[i], 0, 0);
          c2.restore();
        }
      });
      const crownFaceMat = std({
        map: crownTex,
        emissiveMap: crownTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.1,
        roughness: 0.5,
      });
      const crownFaceGeo = new THREE.ShapeGeometry(crownShape, 36);
      normalizeShapeUVs(crownFaceGeo);
      const crownFace = new THREE.Mesh(crownFaceGeo, crownFaceMat);
      crownFace.position.z = 0.165;
      crownGroup.add(crownFace);

      // Huruf RAJA merah besar dan tebal di bawah mahkota.
      const faceMat = std({
        color: 0xff1f3d,
        emissive: new THREE.Color(0xff3350),
        emissiveIntensity: 0.08,
        roughness: 0.4,
      });
      const sideMat = std({
        color: 0xa8142a,
        emissive: new THREE.Color(0xd63a4a),
        emissiveIntensity: 0.04,
        roughness: 0.5,
      });
      const fallbackMats: StdMat[] = [];
      const register = (m: StdMat): void => {
        fallbackMats.push(m);
      };
      const letters = makeLetters('RAJA', 4.4, 0.22, faceMat, sideMat, register);
      letters.position.set(-0.7, -1.05, -0.66);
      g.add(letters);
      const glow = glowPlane(g, 7.2, 3.6, 0xffb3ba, -0.7, 0.4, -0.4);
      const redSpill = glowPlane(g, 5.2, 1.8, 0xff5a6e, -0.7, -1.05, -0.42);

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

      // Meja resepsionis siluet dengan monitor di bawah.
      const deskMat = std({ color: 0x2b241c, roughness: 0.85 });
      box(g, 5.2, 0.14, 1.2, std({ color: 0xe6e1d6, roughness: 0.7 }), 0.3, GROUND_Y + 0.92, 1.1);
      box(g, 0.16, 0.92, 1.0, deskMat, -2.1, GROUND_Y + 0.46, 1.1);
      box(g, 0.16, 0.92, 1.0, deskMat, 2.7, GROUND_Y + 0.46, 1.1);
      const monMat = std({ color: 0x14181c, roughness: 0.5 });
      box(g, 1.1, 0.7, 0.06, monMat, -0.5, GROUND_Y + 1.4, 1.15);
      box(g, 1.1, 0.7, 0.06, monMat, 1.2, GROUND_Y + 1.4, 1.15);
      return (v) => {
        crownFaceMat.emissiveIntensity = 0.1 + 1.0 * v;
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
      g.add(new THREE.HemisphereLight(0xd8ecf2, 0x55604e, 0.95));
      const sun = new THREE.DirectionalLight(0xfff3da, 1.5);
      sun.position.set(5, 9, 7);
      g.add(sun);
      const front = new THREE.PointLight(0xbff0c8, 0, 11, 1.8);
      front.position.set(0, 0.8, 2.8);
      g.add(front);

      // Fasad panel batu terang dengan panel pucat menjorok di tengah.
      const stoneTex = canvasTexture(1024, 640, (c2, w, h) => {
        c2.fillStyle = '#d5cfc2';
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
      box(g, 3.7, 4.7, 0.1, std({ color: 0xe9e7e1, roughness: 0.85 }), 0, 0.75, -0.56);
      box(g, 3.9, 4.9, 0.05, std({ color: 0xb9b2a4, roughness: 0.9 }), 0, 0.75, -0.6);
      // Jendela gelap di bawah papan.
      box(g, 3.5, 1.55, 0.08, std({ color: 0x22303a, roughness: 0.25, metalness: 0.3 }), 0, -1.45, -0.5);
      box(g, 3.7, 0.1, 0.14, std({ color: 0x8a8578, roughness: 0.8 }), 0, -0.62, -0.48);
      const winGlow = std({ color: 0x33270f, emissive: new THREE.Color(0xffc98a), emissiveIntensity: 0.35, roughness: 0.6 });
      box(g, 0.5, 0.3, 0.04, winGlow, -0.9, -1.2, -0.45);

      // Bentuk gelembung ucapan: atas lebih lebar, ekor di bawah tengah.
      const bubbleShape = (scale: number): InstanceType<typeof THREE.Shape> => {
        const s = new THREE.Shape();
        const wt = 1.38 * scale;
        const wb = 1.22 * scale;
        const h2 = 1.3 * scale;
        const rt = 0.32 * scale;
        const rb = 0.3 * scale;
        s.moveTo(-wt + rt, h2);
        s.lineTo(wt - rt, h2);
        s.quadraticCurveTo(wt, h2, wt - 0.03 * scale, h2 - rt);
        s.lineTo(wb, -h2 + rb);
        s.quadraticCurveTo(wb, -h2, wb - rb, -h2);
        s.lineTo(0.55 * scale, -h2);
        s.lineTo(0.22 * scale, -h2 - 0.36 * scale);
        s.lineTo(0.02 * scale, -h2);
        s.lineTo(-wb + rb, -h2);
        s.quadraticCurveTo(-wb, -h2, -wb - 0.02 * scale, -h2 + rb);
        s.lineTo(-wt + 0.03 * scale, h2 - rt);
        s.quadraticCurveTo(-wt, h2, -wt + rt, h2);
        s.closePath();
        return s;
      };
      const signGroup = new THREE.Group();
      signGroup.position.set(0, 1.05, -0.38);
      g.add(signGroup);
      const backing = new THREE.Mesh(
        new THREE.ExtrudeGeometry(bubbleShape(1.07), { depth: 0.1, bevelEnabled: false, curveSegments: 20 }),
        std({ color: 0xf2f4f2, roughness: 0.5 }),
      );
      backing.position.z = -0.06;
      signGroup.add(backing);
      const edge = new THREE.Mesh(
        new THREE.ExtrudeGeometry(bubbleShape(1), { depth: 0.17, bevelEnabled: false, curveSegments: 20 }),
        [std({ color: 0x159947, roughness: 0.55 }), std({ color: 0xf2f4f2, roughness: 0.45 })],
      );
      signGroup.add(edge);
      const faceTex = canvasTexture(740, 820, (c2, w, h) => {
        const grad = c2.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#2db84c');
        grad.addColorStop(1, '#129a45');
        c2.fillStyle = grad;
        c2.fillRect(0, 0, w, h);
        // Teks putih gemuk playful dengan rotasi kecil per huruf.
        const drawWord = (word: string, cy: number, size: number): void => {
          c2.font = `900 ${size}px ${ROUND_FONT}`;
          c2.textAlign = 'left';
          c2.textBaseline = 'middle';
          const widths = word.split('').map((ch) => c2.measureText(ch).width);
          const total = widths.reduce((a, b) => a + b, 0);
          let x = (w - total) / 2;
          const rots = [-0.05, 0.04, -0.03, 0.05, -0.04, 0.03];
          word.split('').forEach((ch, i) => {
            c2.save();
            c2.translate(x + widths[i] / 2, cy + (i % 2 === 0 ? -4 : 4));
            c2.rotate(rots[i % rots.length]);
            c2.strokeStyle = '#ffffff';
            c2.lineWidth = size * 0.16;
            c2.lineJoin = 'round';
            c2.strokeText(ch, -widths[i] / 2, 0);
            c2.fillStyle = '#ffffff';
            c2.fillText(ch, -widths[i] / 2, 0);
            c2.restore();
            x += widths[i];
          });
        };
        drawWord('Duren', 150, 168);
        drawWord('Story', 315, 168);
        // Ikon durian separuh berduri lime dengan isi krem berputar.
        const cx = w / 2;
        const cy = 520;
        c2.strokeStyle = '#b8e62e';
        c2.lineWidth = 14;
        c2.lineCap = 'round';
        c2.beginPath();
        c2.moveTo(cx + 40, cy - 78);
        c2.quadraticCurveTo(cx + 95, cy - 115, cx + 130, cy - 105);
        c2.stroke();
        c2.fillStyle = '#b8e62e';
        c2.beginPath();
        const spikes = 22;
        for (let k = 0; k <= spikes; k += 1) {
          const a = Math.PI * (k / spikes);
          const rr2 = k % 2 === 0 ? 118 : 92;
          const px = cx + rr2 * Math.cos(a);
          const py = cy - 10 + rr2 * Math.sin(a) * 0.78;
          if (k === 0) c2.moveTo(px, py);
          else c2.lineTo(px, py);
        }
        c2.closePath();
        c2.fill();
        c2.fillStyle = '#f7f3c8';
        c2.beginPath();
        c2.ellipse(cx, cy + 8, 72, 46, -0.25, 0, Math.PI * 2);
        c2.fill();
        c2.strokeStyle = '#b8e62e';
        c2.lineWidth = 9;
        c2.beginPath();
        c2.ellipse(cx - 6, cy + 4, 44, 26, -0.25, 0.4, Math.PI * 1.7);
        c2.stroke();
        c2.beginPath();
        c2.ellipse(cx - 10, cy + 2, 20, 12, -0.25, 0.4, Math.PI * 1.8);
        c2.stroke();
        // Baris kuning bawah, cukup tinggi agar utuh di dalam bentuk
        // (UV dinormalisasi dari bounding box termasuk ekor gelembung).
        c2.textAlign = 'center';
        c2.textBaseline = 'alphabetic';
        c2.fillStyle = '#ffd60a';
        c2.font = `700 62px ${FONT_STACK}`;
        c2.fillText('Pionir Sop Duren', w / 2, 700);
      });
      const faceMat = std({
        map: faceTex,
        emissiveMap: faceTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.08,
        roughness: 0.5,
      });
      const faceGeo = new THREE.ShapeGeometry(bubbleShape(1), 20);
      normalizeShapeUVs(faceGeo);
      const face = new THREE.Mesh(faceGeo, faceMat);
      face.position.z = 0.175;
      signGroup.add(face);
      const glow = glowPlane(g, 4.8, 4.6, 0x8fe8a8, 0, 1.05, -0.05);

      // Daun lebar hijau di latar depan bawah.
      const leafMat = std({ color: 0x2e8b46, roughness: 1, side: THREE.DoubleSide });
      const leafMat2 = std({ color: 0x46b45e, roughness: 1, side: THREE.DoubleSide });
      const leafSpots: Array<[number, number, number, number]> = [
        [-3.1, 2.6, 1.5, -0.5], [-2.1, 3.0, 1.8, 0.3], [-1.1, 2.5, 1.4, -0.2],
        [0, 3.1, 1.9, 0.45], [1.1, 2.6, 1.5, -0.35], [2.1, 3.0, 1.7, 0.25],
        [3.1, 2.5, 1.4, -0.45], [-1.6, 2.2, 1.2, 0.6], [1.6, 2.3, 1.25, -0.6],
      ];
      leafSpots.forEach(([x, z, sc, rot], i) => {
        leaf(g, i % 2 ? leafMat2 : leafMat, sc, x, GROUND_Y + 0.75, z, rot, rot * 0.7);
      });
      ground(g, std({ color: 0xa9a294, roughness: 1 }), 24, 12, 2.6);
      return (v) => {
        faceMat.emissiveIntensity = 0.08 + 0.85 * v;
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
