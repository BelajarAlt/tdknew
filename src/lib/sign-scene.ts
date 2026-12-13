// Adegan 3D fasad toko malam hari, dipakai bersama oleh intro fullscreen
// beranda dan panel hero. Dua keadaan: tanpa signage (papan nama gelap
// kosong) dan dengan signage Talenta menyala (huruf timbul fasad, huruf
// OPEN di pintu, dan neon box custom berbentuk logo TDK).
// Three.js diimpor dinamis di dalam fungsi ini, jadi pemanggil yang
// mengimpor modul ini tidak membebani halaman sebelum adegan dibutuhkan.

import { LOGO_TDK } from '../data/logo';

type ThreeModule = typeof import('three');
type StandardMaterial = InstanceType<ThreeModule['MeshStandardMaterial']>;
type SceneGroup = InstanceType<ThreeModule['Group']>;

// Material frame standar TDK: profil aluminium silver bergaris halus
// (ribbed) seperti foto frame bengkel. Garis dibuat prosedural pada
// canvas texture dan dipakai juga sebagai bump map agar alurnya terasa
// saat terkena cahaya. Parameter vertical memutar arah garis untuk rel
// tegak, karena alur profil selalu mengikuti arah panjang rel.
export function makeRibbedFrameMaterial(THREE: ThreeModule, vertical = false): StandardMaterial {
  if (typeof document === 'undefined') {
    return new THREE.MeshStandardMaterial({ color: 0xb9bdc2, roughness: 0.5, metalness: 0.35 });
  }
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c6c9cd';
    ctx.fillRect(0, 0, 256, 256);
    // Garis halus berulang: gelap tipis plus sorotan terang di sisinya.
    for (let y = 0; y < 256; y += 8) {
      ctx.fillStyle = 'rgba(74,80,88,0.5)';
      ctx.fillRect(0, y, 256, 2);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(0, y + 2, 256, 1);
      ctx.fillStyle = 'rgba(150,156,164,0.35)';
      ctx.fillRect(0, y + 4, 256, 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = 4;
  if (vertical) {
    tex.center.set(0.5, 0.5);
    tex.rotation = Math.PI / 2;
  }
  return new THREE.MeshStandardMaterial({
    map: tex,
    bumpMap: tex,
    bumpScale: 0.2,
    color: 0xffffff,
    roughness: 0.48,
    metalness: 0.35,
  });
}

// Frame kotak standar TDK untuk neon box kotak: rel atas, bawah, kiri,
// dan kanan dari profil silver bergaris, empat siku sudut kecil
// membulat abu terang di sudut luar, dan panel belakang. Bentuk bulat
// dan custom tidak memakai siku ini. Mengembalikan Group berpusat di
// titik asal dengan muka depan pada z = d/2, siap dipasang pemanggil
// dan diisi panel muka sendiri di depannya.
export function buildRectFrame(THREE: ThreeModule, w: number, h: number, d: number): SceneGroup {
  const group = new THREE.Group();
  const profile = Math.min(0.1, Math.min(w, h) * 0.18);
  const corner = profile * 1.9;
  const ribbedH = makeRibbedFrameMaterial(THREE, false);
  const ribbedV = makeRibbedFrameMaterial(THREE, true);
  const elbowMat = new THREE.MeshStandardMaterial({ color: 0xd4d7da, roughness: 0.5, metalness: 0.25 });
  const panelMat = new THREE.MeshStandardMaterial({ color: 0xcfd2d4, roughness: 0.85, metalness: 0.05 });

  const railH = new THREE.BoxGeometry(w - 2 * corner + 0.02, profile, d);
  const railV = new THREE.BoxGeometry(profile, h - 2 * corner + 0.02, d);
  [h / 2 - profile / 2, -(h / 2 - profile / 2)].forEach((y) => {
    const rail = new THREE.Mesh(railH, ribbedH);
    rail.position.y = y;
    group.add(rail);
  });
  [w / 2 - profile / 2, -(w / 2 - profile / 2)].forEach((x) => {
    const rail = new THREE.Mesh(railV, ribbedV);
    rail.position.x = x;
    group.add(rail);
  });

  // Siku sudut: potongan persegi dengan sudut luar membulat, diekstrusi
  // sedalam frame, lalu diputar ke empat sudut.
  const c = corner;
  const r = c * 0.5;
  const elbowShape = new THREE.Shape();
  elbowShape.moveTo(-c / 2, -c / 2);
  elbowShape.lineTo(c / 2, -c / 2);
  elbowShape.lineTo(c / 2, c / 2 - r);
  elbowShape.quadraticCurveTo(c / 2, c / 2, c / 2 - r, c / 2);
  elbowShape.lineTo(-c / 2, c / 2);
  elbowShape.closePath();
  const elbowGeo = new THREE.ExtrudeGeometry(elbowShape, { depth: d, bevelEnabled: false });
  elbowGeo.translate(0, 0, -d / 2);
  const corners: Array<[number, number, number]> = [
    [w / 2 - c / 2, h / 2 - c / 2, 0],
    [-(w / 2 - c / 2), h / 2 - c / 2, Math.PI / 2],
    [-(w / 2 - c / 2), -(h / 2 - c / 2), Math.PI],
    [w / 2 - c / 2, -(h / 2 - c / 2), -Math.PI / 2],
  ];
  corners.forEach(([x, y, rot]) => {
    const elbow = new THREE.Mesh(elbowGeo, elbowMat);
    elbow.position.set(x, y, 0);
    elbow.rotation.z = rot;
    group.add(elbow);
  });

  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(w - profile * 1.2, h - profile * 1.2, 0.03), panelMat);
  backPanel.position.z = -d / 2 + 0.03;
  group.add(backPanel);
  return group;
}

export interface SignSceneApi {
  setLit: (target: number, instant: boolean) => void;
  setVisible: (visible: boolean) => void;
  playZoomIn: (durationMs: number) => Promise<void>;
  resetCamera: () => void;
}

export interface SignSceneOptions {
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  fontUrl: string;
  reduced: boolean;
  initialLit: number;
  onFirstDrag: () => void;
  onFail: () => void;
  onSwitchPress?: () => void;
}

export async function createSignScene(opts: SignSceneOptions): Promise<SignSceneApi> {
  const { stage, canvas, fontUrl, reduced } = opts;
  const THREE = await import('three');
  const [{ TextGeometry }, { FontLoader }] = await Promise.all([
    import('three/examples/jsm/geometries/TextGeometry.js'),
    import('three/examples/jsm/loaders/FontLoader.js'),
  ]);

  // Tunggu font web sebentar agar teks pada canvas texture memakai
  // Barlow Condensed, tanpa menggantung bila font lambat.
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 800)),
    ]);
  } catch {
    // Font sistem tetap dipakai pada canvas texture.
  }

  let renderer: InstanceType<typeof THREE.WebGLRenderer>;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  } catch {
    throw new Error('WebGL tidak tersedia');
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    opts.onFail();
  });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a2129);
  scene.fog = new THREE.Fog(0x0a2129, 18, 36);

  const camera = new THREE.PerspectiveCamera(38, 16 / 10, 0.1, 80);
  const target = new THREE.Vector3(0.25, 2.15, 0.3);

  // --- Bantuan texture canvas ---
  function canvasTexture(
    width: number,
    height: number,
    draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  ): InstanceType<typeof THREE.CanvasTexture> {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    const ctx = c.getContext('2d');
    if (ctx) draw(ctx, width, height);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  const radialTex = canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

  const interiorTex = canvasTexture(1024, 300, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#241708');
    bg.addColorStop(0.45, '#5a3c1e');
    bg.addColorStop(0.78, '#3d2812');
    bg.addColorStop(1, '#1c1006');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    // Cahaya lampu gantung interior.
    [290, 700].forEach((x) => {
      const g = ctx.createRadialGradient(x, 58, 4, x, 58, 120);
      g.addColorStop(0, 'rgba(255,205,140,0.75)');
      g.addColorStop(1, 'rgba(255,205,140,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - 120, 0, 240, 190);
      ctx.fillStyle = '#ffd9a0';
      ctx.beginPath();
      ctx.arc(x, 58, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    // Rak dan barang: siluet sederhana, pola tetap agar stabil.
    let seed = 7;
    const rand = (): number => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    [96, 146, 196].forEach((y) => {
      ctx.fillStyle = 'rgba(12,7,2,0.55)';
      ctx.fillRect(36, y + 30, 700, 8);
      let x = 44;
      while (x < 700) {
        const bw = 16 + rand() * 22;
        const bh = 20 + rand() * 12;
        ctx.fillStyle = `rgba(255,214,160,${0.28 + rand() * 0.3})`;
        ctx.fillRect(x, y + 30 - bh, bw, bh);
        x += bw + 7 + rand() * 10;
      }
    });
    // Meja kasir dan pintu.
    ctx.fillStyle = '#170c04';
    ctx.fillRect(0, 232, w, 68);
    ctx.fillStyle = 'rgba(255,200,140,0.25)';
    ctx.fillRect(0, 232, w, 3);
    ctx.fillStyle = 'rgba(10,6,2,0.55)';
    ctx.fillRect(806, 36, 154, 264);
    ctx.strokeStyle = 'rgba(255,210,150,0.22)';
    ctx.lineWidth = 3;
    ctx.strokeRect(806, 36, 154, 264);
  });

  // Muka neon box custom: logo TDK emas resmi di atas teal gelap agar
  // terbaca saat menyala. Logo dimuat dari data URI; sebelum gambar
  // siap, teks TDK emas menjadi cadangan pada texture yang sama.
  const logoFaceTex = (() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 448;
    const ctx = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const drawBase = (): void => {
      if (!ctx) return;
      const g = ctx.createLinearGradient(0, 0, 0, c.height);
      g.addColorStop(0, '#1d5566');
      g.addColorStop(1, '#12363f');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, c.width, c.height);
    };
    drawBase();
    if (ctx) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#d9a441';
      ctx.font = '700 280px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('TDK', c.width / 2, 320);
    }
    const img = new Image();
    img.onload = () => {
      if (!ctx) return;
      drawBase();
      const pad = 26;
      const drawH = c.height - pad * 2;
      const drawW = drawH * (img.naturalWidth / img.naturalHeight);
      ctx.drawImage(img, (c.width - drawW) / 2, pad, drawW, drawH);
      tex.needsUpdate = true;
    };
    img.src = LOGO_TDK;
    return tex;
  })();

  // Siluet monogram TDK sebagai Shape: palang dan batang huruf T,
  // lengkung huruf D dengan lekukan tengahnya, dan ujung runcing huruf
  // K. Koordinat lokal lebar 2.0 dan tinggi 0.88 mengikuti proporsi
  // logo resmi, digambar dengan garis dan kurva bezier.
  function buildTdkShape(): InstanceType<typeof THREE.Shape> {
    const s = new THREE.Shape();
    s.moveTo(-1.0, 0.44);
    s.lineTo(0.02, 0.44);
    s.bezierCurveTo(0.32, 0.44, 0.5, 0.28, 0.5, 0.02);
    s.lineTo(1.0, 0.44);
    s.lineTo(0.58, 0.0);
    s.lineTo(1.0, -0.44);
    s.lineTo(-0.28, -0.44);
    s.lineTo(-0.28, -0.05);
    s.lineTo(-0.02, -0.05);
    s.lineTo(-0.02, -0.27);
    s.lineTo(0.24, -0.27);
    s.bezierCurveTo(0.36, -0.27, 0.36, 0.08, 0.22, 0.14);
    s.lineTo(-0.39, 0.14);
    s.lineTo(-0.39, -0.44);
    s.lineTo(-0.62, -0.44);
    s.lineTo(-0.62, 0.14);
    s.lineTo(-1.0, 0.14);
    s.closePath();
    return s;
  }

  // ShapeGeometry memakai koordinat bentuk sebagai UV, jadi UV dipetakan
  // ulang mengikuti bounding box bentuk agar texture muka pas.
  function remapShapeUv(geo: InstanceType<typeof THREE.ShapeGeometry>): void {
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    if (!bb) return;
    const uv = geo.attributes.uv;
    const pos = geo.attributes.position;
    const bw = bb.max.x - bb.min.x || 1;
    const bh = bb.max.y - bb.min.y || 1;
    for (let i = 0; i < uv.count; i += 1) {
      uv.setXY(i, (pos.getX(i) - bb.min.x) / bw, (pos.getY(i) - bb.min.y) / bh);
    }
    uv.needsUpdate = true;
  }

  const sidewalkTex = canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#2b3d44';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(8,18,22,0.5)';
    ctx.lineWidth = 3;
    ctx.strokeRect(1, 1, w - 2, h - 2);
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fillRect(0, 0, w, 40);
  });
  sidewalkTex.wrapS = THREE.RepeatWrapping;
  sidewalkTex.wrapT = THREE.RepeatWrapping;
  sidewalkTex.repeat.set(15, 2);

  // --- Material bersama ---
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x17414e, roughness: 0.92, metalness: 0.02 });
  const darkTealMat = new THREE.MeshStandardMaterial({ color: 0x0f2e38, roughness: 0.9, metalness: 0.05 });
  const boardMat = new THREE.MeshStandardMaterial({ color: 0x0d2831, roughness: 0.95, metalness: 0.02 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xc18652, roughness: 0.38, metalness: 0.65 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x12363f, roughness: 0.6, metalness: 0.3 });

  function box(
    w: number,
    h: number,
    d: number,
    mat: InstanceType<typeof THREE.MeshStandardMaterial>,
    x: number,
    y: number,
    z: number,
  ): InstanceType<typeof THREE.Mesh> {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  }

  // --- Bangunan dan fasad ---
  box(12.5, 5.4, 0.6, wallMat, 0, 2.7, -0.3);
  box(12.9, 0.28, 0.85, darkTealMat, 0, 5.52, -0.3);
  box(12.5, 0.18, 0.72, darkTealMat, 0, 0.09, -0.27);

  // Papan nama: selalu ada sebagai bidang gelap. Pada keadaan tanpa
  // signage papan ini kosong dan tidak memancarkan cahaya.
  box(9.2, 1.55, 0.16, boardMat, 0, 4.18, 0.08);
  box(9.2, 0.045, 0.02, copperMat, 0, 3.43, 0.17);
  // Frame kotak standar TDK mengelilingi papan nama: rel silver
  // bergaris dengan siku sudut abu terang, sama seperti frame neon
  // box kotak dari bengkel. Panel belakang frame berada di dalam
  // badan papan sehingga tidak menutup bidang gelapnya.
  const boardFrame = buildRectFrame(THREE, 9.2, 1.55, 0.2);
  boardFrame.position.set(0, 4.18, 0.1);
  scene.add(boardFrame);

  // Etalase: interior redup hangat, kaca tipis, dan rangka mullion.
  const interiorMat = new THREE.MeshStandardMaterial({
    map: interiorTex,
    emissiveMap: interiorTex,
    emissive: new THREE.Color(0xffbe78),
    emissiveIntensity: 0.4,
    color: 0x9a8668,
    roughness: 0.9,
  });
  const interior = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 2.55), interiorMat);
  interior.position.set(0, 1.42, 0.015);
  scene.add(interior);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xa8c4c9,
    transparent: true,
    opacity: 0.14,
    roughness: 0.12,
    metalness: 0.35,
  });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 2.55), glassMat);
  glass.position.set(0, 1.42, 0.05);
  scene.add(glass);

  const mullionMat = new THREE.MeshStandardMaterial({ color: 0x102c35, roughness: 0.7, metalness: 0.2 });
  [-4.4, -2.2, 0, 2.2, 4.4].forEach((x) => box(0.09, 2.6, 0.08, mullionMat, x, 1.42, 0.07));
  box(8.9, 0.12, 0.08, mullionMat, 0, 2.72, 0.07);
  box(8.9, 0.12, 0.08, mullionMat, 0, 0.14, 0.07);
  box(0.05, 0.5, 0.05, copperMat, 3.05, 1.35, 0.12);

  // Kanopi dengan tepi copper seperti plat potong.
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x1a4c59, roughness: 0.8, metalness: 0.12 });
  const canopy = box(9.6, 0.12, 1.7, canopyMat, 0, 2.92, 0.85);
  canopy.rotation.x = 0.05;
  const canopyEdge = box(9.6, 0.06, 0.04, copperMat, 0, 2.878, 1.695);
  canopyEdge.rotation.x = 0.05;

  // --- Saklar dinding: objek yang bisa dipencet pengunjung ---
  // Pelat saklar di dinding kanan etalase, tuasnya bergerak mengikuti
  // keadaan nyala. Klik terdeteksi lewat raycast pada pointerup.
  const switchGroup = new THREE.Group();
  switchGroup.position.set(4.95, 1.55, 0.1);
  scene.add(switchGroup);
  const switchPlateMat = new THREE.MeshStandardMaterial({
    color: 0xe9c5a2,
    roughness: 0.5,
    metalness: 0.1,
    emissive: new THREE.Color(0xffd9a0),
    emissiveIntensity: 0.12,
  });
  const switchPlate = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.06), switchPlateMat);
  switchGroup.add(switchPlate);
  const switchLeverPivot = new THREE.Group();
  switchLeverPivot.position.set(0, 0, 0.05);
  switchGroup.add(switchLeverPivot);
  const switchLever = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.2, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x8a5a30, roughness: 0.4, metalness: 0.4 }),
  );
  switchLever.position.y = 0.06;
  switchLeverPivot.add(switchLever);
  const switchHit = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 1.0, 0.3),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  switchHit.position.z = 0.1;
  switchGroup.add(switchHit);

  // --- Huruf timbul TOKO ANDA ---
  const letterFaceMat = new THREE.MeshStandardMaterial({
    color: 0xfff3dd,
    emissive: new THREE.Color(0xffdca6),
    emissiveIntensity: 0,
    roughness: 0.35,
    metalness: 0.05,
  });
  const letterSideMat = new THREE.MeshStandardMaterial({
    color: 0x8a5a30,
    emissive: new THREE.Color(0xffb36b),
    emissiveIntensity: 0,
    roughness: 0.45,
    metalness: 0.5,
  });
  const lettersGroup = new THREE.Group();
  lettersGroup.position.set(-0.45, 4.18, 0.17);
  scene.add(lettersGroup);

  // Huruf timbul OPEN kecil di pintu kanan etalase, di depan kaca.
  // Menyala hangat mengikuti keadaan signage dan hilang saat mati,
  // sama seperti huruf timbul fasad.
  const openFaceMat = new THREE.MeshStandardMaterial({
    color: 0xffe9c4,
    emissive: new THREE.Color(0xffc98a),
    emissiveIntensity: 0,
    roughness: 0.35,
    metalness: 0.05,
  });
  const openSideMat = new THREE.MeshStandardMaterial({
    color: 0x8a5a30,
    emissive: new THREE.Color(0xffb36b),
    emissiveIntensity: 0,
    roughness: 0.45,
    metalness: 0.5,
  });
  const openGroup = new THREE.Group();
  openGroup.position.set(3.35, 1.78, 0.08);
  scene.add(openGroup);

  try {
    const font = await new FontLoader().loadAsync(fontUrl);
    const geo = new TextGeometry('TOKO ANDA', {
      font,
      size: 0.62,
      depth: 0.17,
      curveSegments: 6,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    if (!bb) throw new Error('Bounding box huruf kosong');
    const gw = bb.max.x - bb.min.x;
    const gh = bb.max.y - bb.min.y;
    geo.translate(-(bb.min.x + gw / 2), -(bb.min.y + gh / 2), 0);
    const letters = new THREE.Mesh(geo, [letterFaceMat, letterSideMat]);
    letters.scale.setScalar(THREE.MathUtils.clamp(5.5 / gw, 0.7, 1.2));
    lettersGroup.add(letters);

    const openGeo = new TextGeometry('OPEN', {
      font,
      size: 0.17,
      depth: 0.045,
      curveSegments: 6,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.005,
      bevelSegments: 2,
    });
    openGeo.computeBoundingBox();
    const obb = openGeo.boundingBox;
    if (!obb) throw new Error('Bounding box huruf OPEN kosong');
    openGeo.translate(-(obb.min.x + (obb.max.x - obb.min.x) / 2), -(obb.min.y + (obb.max.y - obb.min.y) / 2), 0);
    openGroup.add(new THREE.Mesh(openGeo, [openFaceMat, openSideMat]));
  } catch {
    // Cadangan bila font 3D gagal dimuat: huruf dari canvas texture
    // tetap menyala dan meredup mengikuti toggle.
    const lettersTex = canvasTexture(1024, 200, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.font = '700 148px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.shadowColor = 'rgba(255,190,110,0.95)';
      ctx.shadowBlur = 26;
      ctx.fillStyle = '#fff3dd';
      ctx.fillText('TOKO ANDA', w / 2, 142);
      ctx.shadowBlur = 8;
      ctx.fillText('TOKO ANDA', w / 2, 142);
    });
    const fallbackMat = new THREE.MeshStandardMaterial({
      map: lettersTex,
      emissiveMap: lettersTex,
      emissive: new THREE.Color(0xffdca6),
      emissiveIntensity: 0,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.4,
    });
    letterFaceMat.emissiveIntensity = 0;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.1), fallbackMat);
    plane.position.z = 0.06;
    lettersGroup.add(plane);
    // Samakan perilaku nyala cadangan dengan material huruf utama.
    fallbackMat.emissiveIntensity = 0;
    lettersGroup.userData.fallbackMat = fallbackMat;

    const openTex = canvasTexture(512, 160, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.font = '700 104px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.shadowColor = 'rgba(255,190,110,0.95)';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffe9c4';
      ctx.fillText('OPEN', w / 2, 112);
    });
    const openFallbackMat = new THREE.MeshStandardMaterial({
      map: openTex,
      emissiveMap: openTex,
      emissive: new THREE.Color(0xffc98a),
      emissiveIntensity: 0,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.4,
    });
    const openPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.21), openFallbackMat);
    openPlane.position.z = 0.03;
    openGroup.add(openPlane);
    openGroup.userData.fallbackMat = openFallbackMat;
  }

  // Halo cahaya di papan nama, di belakang huruf.
  const glowMat = new THREE.MeshBasicMaterial({
    map: radialTex,
    color: 0xffd9a0,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 2.7), glowMat);
  glow.position.set(-0.45, 4.18, 0.175);
  scene.add(glow);

  // Halo kecil di belakang huruf OPEN pada kaca pintu.
  const openGlowMat = new THREE.MeshBasicMaterial({
    map: radialTex,
    color: 0xffc98a,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const openGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.55), openGlowMat);
  openGlow.position.set(3.35, 1.78, 0.07);
  scene.add(openGlow);

  // --- Neon box custom dua sisi di kanan fasad ---
  // Bentuknya mengikuti siluet logo TDK, jadi tepinya silver polos
  // mengikuti kontur tanpa siku sudut. Muka dua sisi memakai texture
  // logo emas dan menyala lewat emissiveMap mengikuti applyLit.
  const neonGroup = new THREE.Group();
  scene.add(neonGroup);
  const blade = new THREE.Group();
  blade.position.set(5.35, 3.5, 1.05);
  blade.rotation.y = Math.PI / 2;
  neonGroup.add(blade);
  const tdkShape = buildTdkShape();
  const silverEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xb9bdc2,
    roughness: 0.42,
    metalness: 0.5,
  });
  const bladeBodyGeo = new THREE.ExtrudeGeometry(tdkShape, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
    curveSegments: 24,
  });
  bladeBodyGeo.translate(0, 0, -0.13);
  blade.add(new THREE.Mesh(bladeBodyGeo, silverEdgeMat));
  const logoFaceMat = new THREE.MeshStandardMaterial({
    map: logoFaceTex,
    emissiveMap: logoFaceTex,
    emissive: new THREE.Color(0xfff2dd),
    emissiveIntensity: 0,
    roughness: 0.35,
    metalness: 0.02,
  });
  const faceGeoA = new THREE.ShapeGeometry(tdkShape, 24);
  remapShapeUv(faceGeoA);
  const faceA = new THREE.Mesh(faceGeoA, logoFaceMat);
  faceA.position.z = 0.147;
  blade.add(faceA);
  const faceGeoB = new THREE.ShapeGeometry(tdkShape, 24);
  remapShapeUv(faceGeoB);
  const faceB = new THREE.Mesh(faceGeoB, logoFaceMat);
  faceB.position.z = -0.147;
  faceB.rotation.y = Math.PI;
  blade.add(faceB);
  // Bracket: plat dinding, lengan keluar, dan gantungan ke tepi atas
  // bentuk logo (tepi atas pada y 3.5 + 0.44).
  const mountPlate = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.34, 0.06), frameMat);
  mountPlate.position.set(5.35, 4.06, 0.04);
  neonGroup.add(mountPlate);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1.15), frameMat);
  arm.position.set(5.35, 4.06, 0.52);
  neonGroup.add(arm);
  const hanger = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.05), frameMat);
  hanger.position.set(5.35, 3.99, 1.05);
  neonGroup.add(hanger);

  // --- Trotoar, jalan, dan lingkungan ---
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: sidewalkTex, roughness: 0.95, metalness: 0.02 });
  const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(30, 0.12, 4.4), sidewalkMat);
  sidewalk.position.set(0, -0.06, 2.2);
  scene.add(sidewalk);
  box(30, 0.14, 0.25, new THREE.MeshStandardMaterial({ color: 0x33474f, roughness: 0.95 }), 0, -0.03, 4.52);
  const street = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 18),
    new THREE.MeshStandardMaterial({ color: 0x141f26, roughness: 1 }),
  );
  street.rotation.x = -Math.PI / 2;
  street.position.set(0, -0.1, 13.4);
  scene.add(street);
  const dashMat = new THREE.MeshStandardMaterial({ color: 0x51636b, roughness: 0.9 });
  [-8, -4, 0, 4, 8].forEach((x) => {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.012, 0.14), dashMat);
    dash.position.set(x, -0.09, 8.2);
    scene.add(dash);
  });

  // Tumpahan cahaya signage ke trotoar.
  const spillMat = new THREE.MeshBasicMaterial({
    map: radialTex,
    color: 0xffc98a,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const spill = new THREE.Mesh(new THREE.PlaneGeometry(11, 5.6), spillMat);
  spill.rotation.x = -Math.PI / 2;
  spill.position.set(0.2, 0.015, 2.6);
  scene.add(spill);
  const spill2Mat = spillMat.clone();
  const spill2 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), spill2Mat);
  spill2.rotation.x = -Math.PI / 2;
  spill2.position.set(5.35, 0.016, 2.3);
  scene.add(spill2);

  // Bangunan tetangga sebagai siluet, plus lampu jalan redup.
  const neighborMat = new THREE.MeshStandardMaterial({ color: 0x0e242d, roughness: 1 });
  box(5, 4.2, 3, neighborMat, -9.8, 2.1, -1.4);
  box(6, 6, 3, neighborMat, 10.6, 3, -1.8);
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0x554422,
    emissive: new THREE.Color(0xffc98a),
    emissiveIntensity: 0.5,
    roughness: 0.8,
  });
  [[9.4, 4.2], [11.6, 3.1], [10.5, 1.8]].forEach(([x, y]) => {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.75), windowMat);
    win.position.set(x, y, -0.29);
    scene.add(win);
  });

  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1b3038, roughness: 0.7, metalness: 0.3 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.6, 10), poleMat);
  pole.position.set(-7.6, 1.8, 3.4);
  scene.add(pole);
  box(0.9, 0.06, 0.06, poleMat, -7.2, 3.58, 3.4);
  const lampHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 14, 10),
    new THREE.MeshStandardMaterial({
      color: 0x554422,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 1.2,
      roughness: 0.5,
    }),
  );
  lampHead.position.set(-6.82, 3.5, 3.4);
  scene.add(lampHead);

  // Bintang redup, statis agar ringan.
  const starCount = 180;
  const starPos = new Float32Array(starCount * 3);
  let starSeed = 13;
  const starRand = (): number => {
    starSeed = (starSeed * 16807) % 2147483647;
    return starSeed / 2147483647;
  };
  for (let i = 0; i < starCount; i += 1) {
    starPos[i * 3] = -22 + starRand() * 44;
    starPos[i * 3 + 1] = 6.5 + starRand() * 11;
    starPos[i * 3 + 2] = -16 + starRand() * 10;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      color: 0xd7e8ea,
      size: 0.07,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
      depthWrite: false,
    }),
  );
  scene.add(stars);

  // --- Pencahayaan ---
  scene.add(new THREE.HemisphereLight(0x33525e, 0x0b181d, 0.42));
  const moon = new THREE.DirectionalLight(0x8fb4c0, 0.3);
  moon.position.set(7, 11, 7);
  scene.add(moon);

  const storeLight = new THREE.PointLight(0xffb45e, 1.8, 7.5, 1.9);
  storeLight.position.set(0, 2.0, 1.1);
  scene.add(storeLight);

  const signLight = new THREE.PointLight(0xffd9a0, 0, 14, 1.8);
  signLight.position.set(-0.45, 4.2, 1.25);
  scene.add(signLight);

  const neonLight = new THREE.PointLight(0xffe3b0, 0, 9, 1.8);
  neonLight.position.set(5.35, 3.5, 2.0);
  scene.add(neonLight);

  const lampLight = new THREE.PointLight(0xffc98a, 2.4, 6.5, 2);
  lampLight.position.set(-6.82, 3.45, 3.4);
  scene.add(lampLight);

  // --- Keadaan nyala ---
  let litTarget = opts.initialLit;
  let lit = opts.initialLit;
  let flickerActive = false;
  let flickerStart = 0;
  let flickerDone = false;

  const fallbackLettersMat = lettersGroup.userData.fallbackMat as
    | InstanceType<typeof THREE.MeshStandardMaterial>
    | undefined;
  const fallbackOpenMat = openGroup.userData.fallbackMat as
    | InstanceType<typeof THREE.MeshStandardMaterial>
    | undefined;

  function applyLit(v: number): void {
    letterFaceMat.emissiveIntensity = 1.9 * v;
    letterSideMat.emissiveIntensity = 0.5 * v;
    if (fallbackLettersMat) fallbackLettersMat.emissiveIntensity = 1.9 * v;
    openFaceMat.emissiveIntensity = 2.4 * v;
    openSideMat.emissiveIntensity = 0.6 * v;
    if (fallbackOpenMat) fallbackOpenMat.emissiveIntensity = 2.4 * v;
    openGlowMat.opacity = 0.32 * v;
    logoFaceMat.emissiveIntensity = 1.7 * v;
    signLight.intensity = 16 * v;
    neonLight.intensity = 7 * v;
    spillMat.opacity = 0.5 * v;
    spill2Mat.opacity = 0.42 * v;
    glowMat.opacity = 0.3 * v;
    interiorMat.emissiveIntensity = 0.32 + 0.34 * v;
    storeLight.intensity = 1.5 + 1.9 * v;
    switchLeverPivot.rotation.x = -0.55 + v * 1.1;
    switchPlateMat.emissiveIntensity = 0.12 + 0.5 * v;
    const signageVisible = v > 0.02;
    lettersGroup.visible = signageVisible;
    openGroup.visible = signageVisible;
    openGlow.visible = signageVisible;
    neonGroup.visible = signageVisible;
    glow.visible = signageVisible;
    spill.visible = signageVisible;
    spill2.visible = signageVisible;
  }

  function flickerMultiplier(t: number): number {
    if (t < 0.08) return 0.25;
    if (t < 0.16) return 1;
    if (t < 0.24) return 0.4;
    if (t < 0.34) return 1;
    if (t < 0.44) return 0.6;
    if (t < 0.56) return 1;
    return 1;
  }

  // --- Kamera dan interaksi ---
  // Bingkai zoom memuat huruf timbul fasad dan neon box sekaligus.
  // Hitungan lebar terlihat (FOV tegak 38 derajat, tan 19 derajat =
  // 0.3443): huruf TOKO ANDA lebar 5.5 berpusat x -0.45, jadi tepinya
  // x -3.2 sampai 2.3. Neon box di x 5.35 dengan lebar bentuk 2.0
  // yang terproyeksi menjadi sekitar 5.35 + 1.0*sin(az) + 0.15*cos(az),
  // yaitu 5.66 pada az awal 0.16 dan 5.83 pada az maksimum 0.35.
  // Gabungan kedua signage membentang x -3.2 sampai 5.83, titik
  // tengah bentangannya x 1.32. Titik tengah kedua pusat elemen
  // (2.45) menuntut setengah lebar terlihat 5.8 ke kiri, yang pada
  // aspek 16/10 hanya tercapai dengan faktor radius sekitar 0.09,
  // jadi target zoom memakai titik tengah bentangan gabungan yang
  // digeser sedikit ke neon box: x 1.45. Setengah lebar yang wajib
  // terlihat dengan margin: max(1.45 + 3.35, 5.9 - 1.45) = 4.8.
  // Pada aspek 16/10 fitRadius = 6.7 / (0.3443 * 1.6) = 12.16 dan
  // radius zoom nominal 12.16 * 0.76 = 9.24 memberi lebar terlihat
  // pada bidang fasad sekitar 2 * 9.09 * 0.3443 * 1.6 = 10.0, di atas
  // kebutuhan 2 * 4.8 = 9.6. Pada portrait 390x844 (aspek 0.462)
  // fitRadius terpotong di 16, jadi radius zoom dinaikkan oleh batas
  // bawah sadar aspek menjadi 4.8 / (0.3443 * 0.462) * 1.05 = 31.7
  // dengan lebar terlihat sekitar 10.1, tetap memuat kedua signage.
  // Tinggi terlihat pada 16/10 sekitar 6.3 di sekitar y 3.84, memuat
  // tepi atas huruf 4.52 dan tepi bawah neon box 3.06 dengan longgar.
  let radius = 12;
  let fitRadius = 12;
  let zoomRadius = 9.24;
  const zoomFactor = 0.24;
  let zoomT = 0;
  let zoomStart = 0;
  let zoomDuration = 1400;
  let zoomResolve: (() => void) | null = null;
  const baseTarget = new THREE.Vector3(0.25, 2.15, 0.3);
  const zoomTarget = new THREE.Vector3(1.45, 3.84, 0.3);
  let baseAz = 0.16;
  let basePol = 1.32;
  let parAz = 0;
  let parPol = 0;
  let az = baseAz;
  let pol = basePol;

  function easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function positionCamera(): void {
    const e = easeInOutCubic(zoomT);
    const effRadius = fitRadius + (zoomRadius - fitRadius) * e;
    // Kabut mengikuti jarak kamera agar fasad tidak tenggelam kabut
    // saat radius zoom portrait menjauh; pada radius awal nilainya
    // kembali seperti semula (sekitar 18 sampai 38).
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.near = effRadius + 6;
      scene.fog.far = effRadius + 26;
    }
    const effPol = pol - 0.1 * e;
    target.lerpVectors(baseTarget, zoomTarget, e);
    const sinPol = Math.sin(effPol);
    camera.position.set(
      target.x + effRadius * sinPol * Math.sin(az),
      target.y + effRadius * Math.cos(effPol),
      target.z + effRadius * sinPol * Math.cos(az),
    );
    camera.lookAt(target);
  }

  function renderOnce(): void {
    renderer.render(scene, camera);
  }

  function resize(): void {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fitDistance = 6.7 / (tanHalfFov * camera.aspect);
    fitRadius = THREE.MathUtils.clamp(fitDistance, 11.6, 16);
    // Radius zoom nominal mengecilkan fitRadius sebesar zoomFactor,
    // tetapi tidak boleh lebih kecil dari radius yang dibutuhkan agar
    // bentangan kedua signage (setengah lebar 4.8 dari zoomTarget,
    // faktor 1.05 untuk bidang fasad yang sedikit lebih dekat)
    // tetap masuk bingkai pada aspek saat ini, termasuk portrait.
    const requiredZoomRadius = (4.8 / (tanHalfFov * camera.aspect)) * 1.05;
    zoomRadius = Math.max(fitRadius * (1 - zoomFactor), requiredZoomRadius);
    radius = fitRadius;
    camera.updateProjectionMatrix();
    positionCamera();
    if (reduced || !running) renderOnce();
  }

  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (dragging) {
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      if (!dragMoved && Math.abs(dx) + Math.abs(dy) > 2) {
        dragMoved = true;
        opts.onFirstDrag();
      }
      baseAz = THREE.MathUtils.clamp(baseAz - dx * 0.0045, -0.35, 0.35);
      basePol = THREE.MathUtils.clamp(basePol + dy * 0.0028, 1.12, 1.5);
      if (reduced) {
        az = THREE.MathUtils.clamp(baseAz, -0.35, 0.35);
        pol = basePol;
        positionCamera();
        renderOnce();
      }
    } else if (event.pointerType === 'mouse' && !reduced) {
      const rect = stage.getBoundingClientRect();
      canvas.style.cursor = hitSwitch(event.clientX, event.clientY) ? 'pointer' : '';
      parAz = ((event.clientX - rect.left) / rect.width - 0.5) * 0.14;
      parPol = ((event.clientY - rect.top) / rect.height - 0.5) * 0.06;
    }
  });
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let downX = 0;
  let downY = 0;
  function hitSwitch(clientX: number, clientY: number): boolean {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    return raycaster.intersectObject(switchHit, false).length > 0;
  }
  canvas.addEventListener('pointerdown', (event) => {
    downX = event.clientX;
    downY = event.clientY;
  });
  const endDrag = (event?: PointerEvent): void => {
    const wasDragging = dragging;
    dragging = false;
    if (
      wasDragging &&
      event &&
      Math.abs(event.clientX - downX) + Math.abs(event.clientY - downY) < 6 &&
      hitSwitch(event.clientX, event.clientY)
    ) {
      opts.onSwitchPress?.();
    }
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  stage.addEventListener('pointerleave', () => {
    parAz = 0;
    parPol = 0;
  });

  // --- Loop render: hanya berjalan saat canvas terlihat ---
  let running = false;
  let rafId = 0;
  let lastTime = performance.now();

  function frame(now: number): void {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    lit = THREE.MathUtils.damp(lit, litTarget, 5, dt);
    let v = lit;
    if (flickerActive) {
      const t = (now - flickerStart) / 1000;
      v *= flickerMultiplier(t);
      if (t > 1.2) flickerActive = false;
    }
    applyLit(v);
    if (zoomResolve) {
      zoomT = Math.min((now - zoomStart) / zoomDuration, 1);
      if (zoomT >= 1) {
        const resolve = zoomResolve;
        zoomResolve = null;
        resolve();
      }
    }
    const azTarget = THREE.MathUtils.clamp(baseAz + parAz, -0.35, 0.35);
    const polTarget = THREE.MathUtils.clamp(basePol + parPol, 1.12, 1.5);
    az = THREE.MathUtils.damp(az, azTarget, 7, dt);
    pol = THREE.MathUtils.damp(pol, polTarget, 7, dt);
    positionCamera();
    renderOnce();
    if (running) rafId = requestAnimationFrame(frame);
  }

  const api: SignSceneApi = {
    setLit(targetLit: number, instant: boolean): void {
      litTarget = targetLit;
      if (instant || reduced) {
        lit = targetLit;
        applyLit(lit);
        renderOnce();
      }
    },
    playZoomIn(durationMs: number): Promise<void> {
      if (reduced || durationMs <= 0) {
        zoomT = 1;
        positionCamera();
        renderOnce();
        return Promise.resolve();
      }
      zoomDuration = durationMs;
      zoomStart = performance.now();
      return new Promise<void>((resolve) => {
        zoomResolve = resolve;
      });
    },
    resetCamera(): void {
      zoomT = 0;
      zoomResolve = null;
      baseAz = 0.16;
      basePol = 1.32;
      az = baseAz;
      pol = basePol;
      positionCamera();
      renderOnce();
    },
    setVisible(visible: boolean): void {
      if (visible) {
        if (!flickerDone && !reduced && litTarget === 1) {
          flickerDone = true;
          flickerActive = true;
          flickerStart = performance.now();
        }
        if (reduced) {
          lit = litTarget;
          applyLit(lit);
          positionCamera();
          renderOnce();
        } else if (!running) {
          running = true;
          lastTime = performance.now();
          rafId = requestAnimationFrame(frame);
        }
      } else if (running) {
        running = false;
        cancelAnimationFrame(rafId);
      }
    },
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  window.addEventListener('pagehide', () => {
    running = false;
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
  });

  applyLit(lit);
  positionCamera();
  resize();
  renderOnce();
  return api;
}
