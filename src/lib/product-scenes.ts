// Adegan 3D interaktif per produk layanan. Setiap produk ditampilkan dalam
// konteks pemakaiannya (fasad toko, lobi, gerbang, jendela kafe, dan lain
// lain), bukan sebagai objek melayang. Keadaan 0 dan 1 berarti: produk
// bercahaya: mati dan menyala; produk tanpa cahaya sendiri: siang dan malam
// (lampu sorot atau lampu aksen menyala). Three.js diimpor dinamis di dalam
// fungsi, sama seperti sign-scene.
//
// Frame neon box kotak mengikuti foto referensi bengkel TDK: profil
// aluminium silver bergaris (ribbed) dengan siku sudut abu terang membulat
// di empat sudut. Bentuk bulat memakai ring silver polos tanpa siku, dan
// bentuk custom memakai tepi silver mengikuti bentuk tanpa siku.

import { boundsCorners, fitDistance } from './camera-fit';

export interface ProductSceneApi {
  setState: (target: number, instant: boolean) => void;
  setVisible: (visible: boolean) => void;
  dispose: () => void;
}

export interface ProductSceneOptions {
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  fontUrl: string;
  slug: string;
  reduced: boolean;
  initialState: number;
  onFirstDrag: () => void;
  onFail: () => void;
}

// Cache font 3D bersama antar viewer: berkas font JSON hanya dimuat
// sekali per halaman, sehingga viewer kartu berikutnya tidak membayar
// biaya unduh dan parse font berulang kali.
const fontCache = new Map<string, Promise<unknown>>();

export async function createProductScene(opts: ProductSceneOptions): Promise<ProductSceneApi> {
  const { stage, canvas, fontUrl, slug, reduced } = opts;
  const THREE = await import('three');
  const [{ TextGeometry }, { FontLoader }, { RoundedBoxGeometry }] = await Promise.all([
    import('three/examples/jsm/geometries/TextGeometry.js'),
    import('three/examples/jsm/loaders/FontLoader.js'),
    import('three/examples/jsm/geometries/RoundedBoxGeometry.js'),
  ]);

  try {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]);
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

  let disposed = false;
  const onContextLost = (event: Event): void => {
    event.preventDefault();
    if (!disposed) opts.onFail();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);

  // Lingkungan pantulan sederhana dari gradasi canvas, agar bahan metalik
  // seperti stainless dan aluminium punya pantulan tanpa berkas HDR eksternal.
  function makeEnvironment(): InstanceType<typeof THREE.Texture> {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (ctx) {
      const g = ctx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#cfe4e8');
      g.addColorStop(0.45, '#5d7f88');
      g.addColorStop(0.55, '#1c343d');
      g.addColorStop(1, '#0a1a20');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 256);
      ctx.fillStyle = 'rgba(255,240,210,0.9)';
      ctx.fillRect(60, 30, 90, 60);
      ctx.fillRect(330, 24, 130, 44);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const scene = new THREE.Scene();
  const bgNight = new THREE.Color(0x0d232c);
  const bgDay = new THREE.Color(0x51707b);
  scene.background = bgNight.clone();
  scene.environment = makeEnvironment();

  const camera = new THREE.PerspectiveCamera(36, 16 / 10, 0.1, 90);
  const target = new THREE.Vector3(0, 0.2, 0);
  // Bounding box fokus per adegan: pusat dan setengah ukuran wilayah
  // yang wajib utuh dan terpusat di bingkai (produk utama plus konteks
  // secukupnya). Target kamera selalu pusat box ini, dan jarak kamera
  // dihitung dari delapan sudutnya pada sudut azimuth/polar dan aspek
  // canvas saat ini (lihat camera-fit.ts), jadi framing benar pada
  // aspek apa pun termasuk saat drag memutar kamera.
  const focusCenter = new THREE.Vector3(0, 0.2, 0);
  const focusHalf = new THREE.Vector3(4.6, 3.0, 1.4);
  // Margin tepi bingkai per adegan (fraksi setengah bingkai). Adegan
  // huruf lebar memakai 0.14 agar ujung huruf punya ruang napas ekstra
  // pada aspek sempit dan pose drag ekstrem; adegan lain 0.08.
  let focusMargin = 0.08;
  let azHome = 0.22;
  let baseAz = 0.22;
  let basePol = 1.3;

  function setFocus(
    cx: number,
    cy: number,
    cz: number,
    hx: number,
    hy: number,
    hz: number,
    az: number,
    margin = 0.08,
  ): void {
    focusCenter.set(cx, cy, cz);
    focusHalf.set(hx, hy, hz);
    focusMargin = margin;
    target.copy(focusCenter);
    azHome = az;
    baseAz = az;
  }

  type StdMat = InstanceType<typeof THREE.MeshStandardMaterial>;
  type Group = InstanceType<typeof THREE.Group>;
  type Mesh = InstanceType<typeof THREE.Mesh>;
  const std = (params: ConstructorParameters<typeof THREE.MeshStandardMaterial>[0]): StdMat =>
    new THREE.MeshStandardMaterial(params);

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

  function glowPlane(w: number, h: number, color: number, x: number, y: number, z: number) {
    const mat = new THREE.MeshBasicMaterial({
      map: radialTex,
      color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mat;
  }

  function box(w: number, h: number, d: number, mat: StdMat, x: number, y: number, z: number) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  }

  function groupBox(
    parent: Group,
    w: number,
    h: number,
    d: number,
    mat: StdMat,
    x: number,
    y: number,
    z: number,
  ) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function groundPlane(w: number, d: number, mat: StdMat, y: number, z: number) {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, y, z);
    scene.add(floor);
    return floor;
  }

  // Cahaya bersama.
  const hemi = new THREE.HemisphereLight(0x9fc2cc, 0x10222a, 0.5);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff1d8, 1.1);
  key.position.set(4, 6, 6);
  scene.add(key);
  const spot = new THREE.SpotLight(0xffd9a0, 0, 34, 0.62, 0.5, 1.2);
  spot.position.set(0, 3.4, 4.2);
  spot.target.position.set(0, 0.2, 0);
  scene.add(spot);
  scene.add(spot.target);
  const point = new THREE.PointLight(0xffd9a0, 0, 13, 1.8);
  point.position.set(0, 0.3, 1.6);
  scene.add(point);

  // Font 3D dimuat sekali per halaman lewat cache bersama; kegagalan
  // font memakai huruf canvas texture.
  let font: Awaited<ReturnType<InstanceType<typeof FontLoader>['loadAsync']>> | null = null;
  try {
    let pending = fontCache.get(fontUrl);
    if (!pending) {
      pending = new FontLoader().loadAsync(fontUrl);
      fontCache.set(fontUrl, pending);
    }
    font = (await pending) as typeof font;
  } catch {
    fontCache.delete(fontUrl);
    font = null;
  }

  function makeLetters(
    text: string,
    width: number,
    depth: number,
    faceMat: StdMat,
    sideMat: StdMat,
  ): Group {
    const group = new THREE.Group();
    if (font) {
      const geo = new TextGeometry(text, {
        font,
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
        group.add(mesh);
        return group;
      }
    }
    const tex = canvasTexture(1024, 220, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.font = '700 150px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillStyle = '#fff3dd';
      ctx.fillText(text, w / 2, 152);
    });
    const mat = std({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffdca6),
      emissiveIntensity: 0,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.4,
    });
    faceMat.userData.canvasTwin = mat;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, width * 0.22), mat);
    group.add(plane);
    return group;
  }

  // --- Frame neon box bersama (foto referensi bengkel) ---

  // Tekstur alur profil aluminium silver bergaris. Alur mengikuti arah
  // panjang rel dengan delapan alur melintasi lebar muka rel (repeat
  // 1x1, karena UV muka rel membentang 0..1 melintasi lebar profil),
  // plus bump map kontras tinggi terpisah agar alur terbaca dari jarak
  // kamera viewer. Rel tegak memakai tekstur yang diputar 90 derajat.
  function ribbedSilverMat(vertical = false): StdMat {
    const colorTex = canvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#c9ced3';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32) {
        ctx.fillStyle = '#6e767e';
        ctx.fillRect(0, y, w, 5);
        ctx.fillStyle = '#f4f6f7';
        ctx.fillRect(0, y + 5, w, 3);
        ctx.fillStyle = 'rgba(150,157,165,0.55)';
        ctx.fillRect(0, y + 12, w, 10);
      }
    });
    const bumpTex = canvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#8a8a8a';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32) {
        ctx.fillStyle = '#141414';
        ctx.fillRect(0, y, w, 6);
        ctx.fillStyle = '#e8e8e8';
        ctx.fillRect(0, y + 6, w, 4);
      }
    });
    [colorTex, bumpTex].forEach((t) => {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(1, 1);
      t.anisotropy = 8;
      if (vertical) {
        t.center.set(0.5, 0.5);
        t.rotation = Math.PI / 2;
      }
    });
    return std({
      map: colorTex,
      bumpMap: bumpTex,
      bumpScale: 1.2,
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.7,
    });
  }

  // Silver polos untuk ring bulat dan tepi custom (tanpa siku, tanpa garis).
  const plainSilverMat = std({ color: 0xc9d0d4, roughness: 0.34, metalness: 0.88 });
  // Siku sudut abu terang membulat.
  const elbowMat = std({ color: 0xd9dee1, roughness: 0.52, metalness: 0.3 });
  const backPanelMat = std({ color: 0x8f979c, roughness: 0.6, metalness: 0.7 });
  const frameMat = std({ color: 0x12363f, roughness: 0.6, metalness: 0.3 });
  const darkMetalMat = std({ color: 0x2b3a40, roughness: 0.55, metalness: 0.6 });

  // Frame kotak: rel empat sisi profil bergaris, empat siku sudut membulat
  // abu terang, dan panel belakang. Muka cahaya dipasang pemanggil pada
  // z = depth/2 (depan) dan z = -depth/2 (belakang, bila dua sisi).
  function buildBoxFrame(w: number, h: number, depth: number): Group {
    const group = new THREE.Group();
    const rail = 0.16;
    const railH = ribbedSilverMat(false);
    const railV = ribbedSilverMat(true);
    // Panel belakang.
    groupBox(group, w - 0.04, h - 0.04, 0.05, backPanelMat, 0, 0, -depth / 2 + 0.03);
    // Rel atas dan bawah.
    groupBox(group, w, rail, depth, railH, 0, h / 2 - rail / 2, 0);
    groupBox(group, w, rail, depth, railH, 0, -h / 2 + rail / 2, 0);
    // Rel kiri dan kanan.
    groupBox(group, rail, h - rail * 2, depth, railV, -w / 2 + rail / 2, 0, 0);
    groupBox(group, rail, h - rail * 2, depth, railV, w / 2 - rail / 2, 0, 0);
    // Empat siku sudut membulat, sedikit menonjol melewati rel.
    const elbowGeo = new RoundedBoxGeometry(0.26, 0.26, depth + 0.03, 3, 0.07);
    const screwGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.012, 10);
    const corners: Array<[number, number]> = [
      [-w / 2 + 0.1, h / 2 - 0.1],
      [w / 2 - 0.1, h / 2 - 0.1],
      [-w / 2 + 0.1, -h / 2 + 0.1],
      [w / 2 - 0.1, -h / 2 + 0.1],
    ];
    corners.forEach(([cx, cy]) => {
      const elbow = new THREE.Mesh(elbowGeo, elbowMat);
      elbow.position.set(cx, cy, 0);
      group.add(elbow);
      // Sekrup kecil pada muka siku, seperti pada foto referensi.
      [depth / 2 + 0.018, -depth / 2 - 0.018].forEach((sz) => {
        const screw = new THREE.Mesh(screwGeo, darkMetalMat);
        screw.rotation.x = Math.PI / 2;
        screw.position.set(cx, cy, sz);
        group.add(screw);
      });
    });
    return group;
  }

  function faceTexture(lines: string[], sub: string, matte: boolean) {
    return canvasTexture(768, 512, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = matte ? '#f2e7d3' : '#ffeed9';
      ctx.beginPath();
      ctx.roundRect(10, 10, w - 20, h - 20, 26);
      ctx.fill();
      ctx.strokeStyle = '#c18652';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(36, 36, w - 72, h - 72, 20);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1a4c59';
      ctx.font = '700 124px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      lines.forEach((line, i) => ctx.fillText(line, w / 2, 190 + i * 124));
      ctx.fillStyle = '#8a5a30';
      ctx.font = '600 44px "Barlow", Arial, sans-serif';
      ctx.fillText(sub, w / 2, h - 78);
    });
  }

  function faceMaterial(tex: InstanceType<typeof THREE.CanvasTexture>, matte: boolean): StdMat {
    return std({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xfff2dd),
      emissiveIntensity: 0,
      transparent: true,
      alphaTest: 0.3,
      roughness: matte ? 0.95 : 0.4,
      metalness: 0.02,
    });
  }

  // --- Konteks pemakaian ---

  const floorMat = std({ color: 0x22363f, roughness: 0.95, metalness: 0.02 });

  // Fasad toko atau ruko malam: dinding, etalase kaca redup dengan interior
  // samar, pintu, dan kanopi sederhana. Zona papan nama di atas kanopi.
  function addShopFacade(): void {
    const wallMat = std({ color: 0x1d4552, roughness: 0.92, metalness: 0.02 });
    box(13, 6.4, 0.4, wallMat, 0, 0.9, -0.7);
    box(13, 0.55, 0.46, std({ color: 0x14333e, roughness: 0.9 }), 0, 3.85, -0.68);
    // Etalase kaca dengan interior redup.
    const glassTex = canvasTexture(768, 256, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#3a2c1c');
      g.addColorStop(0.55, '#241a10');
      g.addColorStop(1, '#120d08');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,217,160,0.16)';
      ctx.fillRect(40, 30, 180, 10);
      ctx.fillRect(300, 30, 180, 10);
      ctx.fillRect(560, 30, 160, 10);
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(30, 150, 700, 16);
      ctx.fillRect(60, 166, 90, 90);
      ctx.fillRect(320, 166, 130, 90);
      ctx.fillRect(560, 166, 110, 90);
    });
    const glassMat = std({
      map: glassTex,
      emissiveMap: glassTex,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.2,
    });
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 2.3), glassMat);
    glass.position.set(-0.7, -1.05, -0.48);
    scene.add(glass);
    [-4.8, -2.75, -0.7, 1.35, 3.4].forEach((x) => {
      box(0.09, 2.3, 0.07, darkMetalMat, x, -1.05, -0.46);
    });
    box(8.2, 0.09, 0.07, darkMetalMat, -0.7, 0.08, -0.46);
    // Pintu di kanan etalase.
    box(1.25, 2.3, 0.08, std({ color: 0x10262e, roughness: 0.5, metalness: 0.3 }), 4.35, -1.05, -0.47);
    box(0.05, 0.5, 0.05, plainSilverMat, 3.9, -1.05, -0.4);
    // Kanopi sederhana di atas etalase.
    const canopy = box(10.4, 0.1, 1.5, std({ color: 0x17414e, roughness: 0.7, metalness: 0.25 }), 0, 0.32, 0.15);
    canopy.rotation.x = 0.07;
    box(10.4, 0.16, 0.06, std({ color: 0xc18652, roughness: 0.45, metalness: 0.5 }), 0, 0.24, 0.88);
    [-4.6, 4.6].forEach((x) => {
      box(0.05, 0.05, 1.3, darkMetalMat, x, 0.62, 0.12);
    });
    groundPlane(18, 10, floorMat, -2.2, 2.2);
  }

  // Fasad kantor pemerintahan generik: dinding, kolom, tangga, dan bidang
  // papan nama di atas kolom. Tanpa nama instansi asli.
  function addGovFacade(): { lampMat: StdMat } {
    const wallMat = std({ color: 0x3d6a78, roughness: 0.9, metalness: 0.02 });
    box(14, 6.6, 0.4, wallMat, 0, 1.1, -0.85);
    box(14, 0.5, 0.5, std({ color: 0x2a5563, roughness: 0.9 }), 0, 4.3, -0.82);
    // Bidang papan nama (entablature).
    box(9.6, 1.7, 0.5, std({ color: 0x17414e, roughness: 0.85 }), 0, 2.35, -0.66);
    // Kolom.
    const colMat = std({ color: 0x9fb4ba, roughness: 0.7, metalness: 0.05 });
    [-4.5, -1.5, 1.5, 4.5].forEach((x) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 3.6, 14), colMat);
      col.position.set(x, -0.35, -0.35);
      scene.add(col);
      box(0.66, 0.18, 0.66, colMat, x, 1.5, -0.35);
      box(0.66, 0.18, 0.66, colMat, x, -2.05, -0.35);
    });
    // Pintu dan jendela gelap di antara kolom.
    [-3, 0, 3].forEach((x) => {
      box(1.5, 2.6, 0.08, std({ color: 0x10262e, roughness: 0.4, metalness: 0.3 }), x, -0.8, -0.62);
    });
    // Tangga sederhana menuju pintu.
    box(10.5, 0.18, 1.0, std({ color: 0x55707a, roughness: 0.95 }), 0, -2.11, 0.35);
    box(11.5, 0.18, 1.0, std({ color: 0x46626c, roughness: 0.95 }), 0, -2.2, 1.05);
    groundPlane(18, 10, std({ color: 0x2c444e, roughness: 0.95 }), -2.29, 2.4);
    // Lampu sorot tanah untuk suasana malam.
    const lampMat = std({
      color: 0x554422,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 0,
      roughness: 0.5,
    });
    [-3.2, 0, 3.2].forEach((x) => {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), lampMat);
      lamp.position.set(x, -1.95, 1.6);
      scene.add(lamp);
      box(0.06, 0.35, 0.06, darkMetalMat, x, -2.15, 1.6);
    });
    return { lampMat };
  }

  // Dinding lobi kantor atau hotel: panel dinding bergaris vertikal, meja
  // resepsionis siluet, tanaman pot, dan lampu aksen vertikal.
  function addLobby(): { stripMat: StdMat } {
    const wallMat = std({ color: 0x244b57, roughness: 0.85, metalness: 0.03 });
    box(13, 6.2, 0.4, wallMat, 0, 0.9, -0.7);
    const grooveMat = std({ color: 0x18363f, roughness: 0.9 });
    for (let x = -5; x <= 5; x += 2) {
      box(0.07, 6.2, 0.04, grooveMat, x, 0.9, -0.49);
    }
    const stripMat = std({
      color: 0x554422,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 0,
      roughness: 0.5,
    });
    [-4.9, 4.9].forEach((x) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 4.6, 0.05), stripMat);
      strip.position.set(x, 0.9, -0.47);
      scene.add(strip);
    });
    // Meja resepsionis siluet.
    box(4.8, 1.05, 0.95, std({ color: 0x14333e, roughness: 0.6, metalness: 0.1 }), 0, -1.68, 0.45);
    box(5.1, 0.1, 1.1, std({ color: 0xc18652, roughness: 0.4, metalness: 0.45 }), 0, -1.11, 0.45);
    box(0.7, 0.45, 0.05, std({ color: 0x0e222a, roughness: 0.4 }), -1.4, -0.85, 0.45);
    // Tanaman pot siluet.
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.24, 0.5, 12),
      std({ color: 0x2c241c, roughness: 0.9 }),
    );
    pot.position.set(-3.9, -1.95, 0.3);
    scene.add(pot);
    const leafMat = std({ color: 0x1d3d2c, roughness: 0.95 });
    [0, 0.5, -0.5].forEach((tilt, i) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.34 - i * 0.06, 1.1, 8), leafMat);
      cone.position.set(-3.9 + tilt * 0.3, -1.25 + i * 0.22, 0.3);
      cone.rotation.z = tilt * 0.35;
      scene.add(cone);
    });
    groundPlane(18, 10, std({ color: 0x2e4149, roughness: 0.55, metalness: 0.08 }), -2.2, 2.2);
    return { stripMat };
  }

  // Dinding interior kafe: dinding hangat, lampu gantung, meja siluet.
  function addCafeInterior(): { bulbMat: StdMat } {
    box(13, 6.2, 0.4, std({ color: 0x453729, roughness: 0.95 }), 0, 0.9, -0.7);
    box(13, 1.5, 0.44, std({ color: 0x2c2118, roughness: 0.95 }), 0, -1.45, -0.68);
    const bulbMat = std({
      color: 0xffe9c4,
      emissive: new THREE.Color(0xffc98a),
      emissiveIntensity: 0.5,
      roughness: 0.4,
    });
    [-3.4, 0, 3.4].forEach((x) => {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.1, 6), darkMetalMat);
      cord.position.set(x, 3.4, 0.4);
      scene.add(cord);
      const shade = new THREE.Mesh(
        new THREE.ConeGeometry(0.36, 0.34, 20, 1, true),
        std({ color: 0x8a5a30, roughness: 0.45, metalness: 0.55, side: THREE.DoubleSide }),
      );
      shade.position.set(x, 2.78, 0.4);
      scene.add(shade);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), bulbMat);
      bulb.position.set(x, 2.62, 0.4);
      scene.add(bulb);
    });
    [-2.7, 2.7].forEach((x) => {
      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.58, 0.06, 20),
        std({ color: 0x5d4630, roughness: 0.7 }),
      );
      top.position.set(x, -1.5, 0.85);
      scene.add(top);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.65, 8), darkMetalMat);
      leg.position.set(x, -1.86, 0.85);
      scene.add(leg);
      box(0.5, 0.5, 0.08, std({ color: 0x33261a, roughness: 0.9 }), x - 0.85, -1.85, 0.7);
      box(0.5, 0.5, 0.08, std({ color: 0x33261a, roughness: 0.9 }), x + 0.85, -1.85, 0.7);
    });
    groundPlane(18, 10, std({ color: 0x33291f, roughness: 0.9 }), -2.2, 2.2);
    return { bulbMat };
  }

  // Gerbang gudang atau pabrik: dua pilar, palang atas, pagar garis, dan
  // siluet bangunan gudang di belakang.
  function addGate(): { lampMat: StdMat } {
    const warehouse = box(13, 4.2, 0.3, std({ color: 0x142e38, roughness: 0.95 }), 0, 0.4, -2.0);
    warehouse.material = std({ color: 0x142e38, roughness: 0.95 });
    const roof = box(13.4, 0.18, 0.6, std({ color: 0x1d4552, roughness: 0.9 }), 0, 2.6, -1.95);
    roof.rotation.x = 0.12;
    const pillarMat = std({ color: 0x37545e, roughness: 0.85 });
    // Pilar dilebarkan ke +/-4.3 (tepi dalam kap pilar 3.725)
    // agar huruf TALENTA selebar 5.6 (tepi +/-2.8) tidak tertutup
    // pilar pada sudut kamera dasar maupun saat drag.
    [-4.3, 4.3].forEach((x) => {
      box(0.95, 4.8, 0.95, pillarMat, x, 0.1, -0.4);
      box(1.15, 0.26, 1.15, std({ color: 0x24424d, roughness: 0.85 }), x, 2.62, -0.4);
      box(1.15, 0.3, 1.15, std({ color: 0x24424d, roughness: 0.85 }), x, -2.05, -0.4);
    });
    box(9.6, 1.0, 0.55, std({ color: 0x1d4552, roughness: 0.85 }), 0, 2.45, -0.4);
    // Pagar garis di antara pilar.
    for (let x = -3.64; x <= 3.65; x += 0.56) {
      box(0.07, 2.7, 0.07, darkMetalMat, x, -0.85, -0.4);
    }
    box(7.4, 0.09, 0.09, darkMetalMat, 0, -0.05, -0.4);
    box(7.4, 0.09, 0.09, darkMetalMat, 0, -1.65, -0.4);
    const lampMat = std({
      color: 0x554422,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 0,
      roughness: 0.5,
    });
    [-4.3, 4.3].forEach((x) => {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.3), lampMat);
      lamp.position.set(x, 2.82, -0.4);
      scene.add(lamp);
    });
    groundPlane(18, 10, std({ color: 0x2c3e45, roughness: 0.95 }), -2.2, 2.2);
    box(18, 0.03, 2.2, std({ color: 0x1c262b, roughness: 0.95 }), 0, -2.19, 2.6);
    return { lampMat };
  }

  // --- Fungsi keadaan bersama ---

  type ApplyState = (v: number) => void;
  let applyState: ApplyState = () => undefined;

  function daynightState(lampMats: StdMat[], glow: InstanceType<typeof THREE.MeshBasicMaterial>): ApplyState {
    return (v) => {
      scene.background = bgDay.clone().lerp(bgNight, v);
      hemi.intensity = 0.95 - 0.55 * v;
      key.intensity = 1.6 - 1.0 * v;
      spot.intensity = 65 * v;
      lampMats.forEach((m) => {
        m.emissiveIntensity = 1.7 * v;
      });
      glow.opacity = 0.18 * v;
    };
  }

  function glowLettersState(
    face: StdMat,
    side: StdMat,
    glow: InstanceType<typeof THREE.MeshBasicMaterial>,
    strength: number,
    extra?: (v: number) => void,
  ): ApplyState {
    const twin = face.userData.canvasTwin as StdMat | undefined;
    return (v) => {
      face.emissiveIntensity = strength * v;
      side.emissiveIntensity = 0.55 * v;
      if (twin) twin.emissiveIntensity = strength * v;
      point.intensity = 10 * v;
      glow.opacity = 0.32 * v;
      hemi.intensity = 0.5 - 0.12 * v;
      if (extra) extra(v);
    };
  }

  function addLettersAt(
    text: string,
    width: number,
    depth: number,
    face: StdMat,
    side: StdMat,
    x: number,
    y: number,
    z: number,
  ): Group {
    const letters = makeLetters(text, width, depth, face, side);
    letters.position.set(x, y, z);
    scene.add(letters);
    return letters;
  }

  // --- Adegan neon box ---

  // Kotak klasik: dua sisi menonjol tegak lurus fasad toko dengan bracket.
  function buildNeonBoxKotak(faceLines: string[], sub: string, glowStrength: number, matte: boolean): void {
    addShopFacade();
    const group = new THREE.Group();
    group.position.set(2.9, 1.75, 0.55);
    // Diputar 1.07 rad dari fasad: muka papan menghadap miring ke jalan
    // dan terbaca dari azimuth kamera dasar 0.55 (selisih sekitar 30
    // derajat dari tegak lurus muka), bukan nyaris menyamping.
    group.rotation.y = Math.PI / 2 - 0.5;
    scene.add(group);
    const w = 2.3;
    const h = 1.55;
    const depth = 0.34;
    group.add(buildBoxFrame(w, h, depth));
    const tex = faceTexture(faceLines, sub, matte);
    const faceMat = faceMaterial(tex, matte);
    const faceA = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.2, h - 0.2), faceMat);
    faceA.position.z = depth / 2 + 0.006;
    group.add(faceA);
    const faceB = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.2, h - 0.2), faceMat);
    faceB.position.z = -depth / 2 - 0.006;
    faceB.rotation.y = Math.PI;
    group.add(faceB);
    // Bracket dari dinding ke papan.
    box(0.09, 0.09, 1.5, darkMetalMat, 2.9, 2.72, -0.05);
    box(0.07, 0.55, 0.07, darkMetalMat, 2.9, 2.42, 0.55);
    box(0.07, 0.07, 1.5, darkMetalMat, 2.9, 0.82, -0.05);
    const glow = glowPlane(5.2, 3.4, 0xffd9a0, 2.9, 1.75, 0.4);
    point.position.set(2.9, 1.8, 2.0);
    // Fokus: papan menonjol (pusat 2.9, 1.75, 0.55) plus bracket dan
    // etalase di bawahnya; target di pusat box agar papan terpusat.
    setFocus(2.5, 1.5, 0.4, 2.6, 2.0, 1.8, 0.55);
    applyState = (v) => {
      faceMat.emissiveIntensity = glowStrength * v;
      point.intensity = 10 * v;
      glow.opacity = 0.3 * v;
      hemi.intensity = 0.5 - 0.12 * v;
    };
  }

  // Kotak rata di fasad di atas kanopi (varian akrilik dan flexi).
  function buildNeonBoxFlat(faceLines: string[], sub: string, glowStrength: number, matte: boolean): void {
    addShopFacade();
    const group = new THREE.Group();
    group.position.set(0, 1.95, -0.28);
    scene.add(group);
    const w = 4.8;
    const h = 1.9;
    const depth = 0.36;
    group.add(buildBoxFrame(w, h, depth));
    const tex = faceTexture(faceLines, sub, matte);
    const faceMat = faceMaterial(tex, matte);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.2, h - 0.2), faceMat);
    face.position.z = depth / 2 + 0.006;
    group.add(face);
    // Standoff ke dinding.
    [-1.9, 1.9].forEach((x) => {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 8), darkMetalMat);
      rod.rotation.x = Math.PI / 2;
      rod.position.set(x, 0, -depth / 2 - 0.12);
      group.add(rod);
    });
    const glow = glowPlane(6.6, 3.4, 0xffd9a0, 0, 1.95, -0.1);
    point.position.set(0, 2.0, 1.8);
    setFocus(0, 1.35, -0.2, 3.3, 2.1, 1.1, 0.24);
    applyState = (v) => {
      faceMat.emissiveIntensity = glowStrength * v;
      point.intensity = 10 * v;
      glow.opacity = 0.3 * v;
      hemi.intensity = 0.5 - 0.12 * v;
    };
  }

  // Bulat: silinder dua sisi menonjol tegak lurus fasad, ring silver polos.
  function buildNeonBoxBulat(): void {
    addShopFacade();
    const group = new THREE.Group();
    group.position.set(2.7, 1.8, 0.5);
    // Grup diputar PI/2 - 0.5 rad agar muka lingkaran (normal lokal
    // sumbu z) menghadap azimuth sekitar 1.07 dan terbaca dari kamera
    // dasar 0.6, bukan terlihat menyamping seperti cakram tipis.
    group.rotation.y = Math.PI / 2 - 0.5;
    scene.add(group);
    const r = 1.05;
    const depth = 0.34;
    const tex = canvasTexture(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#ffeed9';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#c18652';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 218, 0, Math.PI * 2);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1a4c59';
      ctx.font = '700 108px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('NEON', w / 2, 238);
      ctx.fillText('BOX', w / 2, 344);
      ctx.fillStyle = '#8a5a30';
      ctx.font = '600 40px "Barlow", Arial, sans-serif';
      ctx.fillText('T A L E N T A', w / 2, 412);
    });
    // Badan silinder silver polos tanpa cap bertekstur: cap silinder
    // memetakan tekstur terbalik cermin pada satu sisi. Muka dibangun
    // dari dua CircleGeometry: muka depan tekstur normal di z sisi
    // kamera, muka belakang diputar y PI dengan klon tekstur agar
    // terbaca benar dari belakang. Rotasi y PI membalik sumbu x muka
    // belakang terhadap sumbu dunia, sehingga u tekstur tetap naik ke
    // kanan layar penonton di sisi belakang; flip repeat.x tambahan
    // justru akan mencerminkannya lagi.
    const faceMat = faceMaterial(tex, false);
    const texBack = tex.clone();
    texBack.needsUpdate = true;
    const faceMatBack = faceMaterial(texBack, false);
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, depth, 48, 1, true),
      plainSilverMat,
    );
    body.rotation.x = Math.PI / 2;
    group.add(body);
    const faceFront = new THREE.Mesh(new THREE.CircleGeometry(r - 0.015, 48), faceMat);
    faceFront.position.z = depth / 2;
    group.add(faceFront);
    const faceBack = new THREE.Mesh(new THREE.CircleGeometry(r - 0.015, 48), faceMatBack);
    faceBack.position.z = -depth / 2;
    faceBack.rotation.y = Math.PI;
    group.add(faceBack);
    [-depth / 2, depth / 2].forEach((z) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r - 0.01, 0.045, 12, 64), plainSilverMat);
      ring.position.z = z;
      group.add(ring);
    });
    // Bracket dari dinding.
    box(0.09, 0.09, 1.4, darkMetalMat, 2.7, 2.95, -0.05);
    box(0.07, 0.5, 0.07, darkMetalMat, 2.7, 2.68, 0.5);
    const glow = glowPlane(4.2, 4.2, 0xffd9a0, 2.7, 1.8, 0.35);
    point.position.set(2.7, 1.85, 2.0);
    setFocus(2.3, 1.55, 0.35, 2.6, 2.0, 1.7, 0.6);
    applyState = (v) => {
      faceMat.emissiveIntensity = 1.7 * v;
      faceMatBack.emissiveIntensity = 1.7 * v;
      point.intensity = 10 * v;
      glow.opacity = 0.3 * v;
      hemi.intensity = 0.5 - 0.12 * v;
    };
  }

  // Custom: ekstrusi kontur siluet logo TDK resmi hasil tracing alpha
  // (TDK_SHAPE_POINTS, lebar 2 satuan). Muka emas menyala mengikuti
  // warna logo, tepi silver mengikuti bentuk, tanpa geometri lain
  // yang berpotongan. Skala 1.6 membuat lebar akhir 3.2 satuan.
  async function buildNeonBoxCustom(): Promise<void> {
    addShopFacade();
    const { TDK_SHAPE_POINTS } = await import('../data/tdk-shape');
    const shape = new THREE.Shape();
    shape.moveTo(TDK_SHAPE_POINTS[0][0], TDK_SHAPE_POINTS[0][1]);
    TDK_SHAPE_POINTS.slice(1).forEach(([x, y]) => shape.lineTo(x, y));
    shape.closePath();
    const depth = 0.18;
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
      curveSegments: 8,
    });
    geo.translate(0, 0, -depth / 2);
    // Emas jenuh mendekati emas logo resmi di header: warna dasar
    // dalam (0xb97e1e) dan emisi oranye emas (0xffa028) pada intensitas
    // moderat, agar tone mapping tidak mencuci muka menjadi krem lemon
    // pucat saat menyala.
    const faceMat = std({
      color: 0xb97e1e,
      emissive: new THREE.Color(0xffa028),
      emissiveIntensity: 0,
      roughness: 0.34,
      metalness: 0.35,
    });
    const mesh = new THREE.Mesh(geo, [faceMat, plainSilverMat]);
    mesh.scale.setScalar(1.6);
    mesh.position.set(0, 2.0, -0.28);
    scene.add(mesh);
    // Standoff ke dinding, di belakang badan bentuk.
    [-1.1, 1.1].forEach((x) => {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 8), darkMetalMat);
      rod.rotation.x = Math.PI / 2;
      rod.position.set(x, 2.0, -0.5);
      scene.add(rod);
    });
    const glow = glowPlane(4.6, 3.2, 0xffd9a0, 0, 2.0, -0.08);
    // Point light dijauhkan dan dilembutkan agar tidak membuat hotspot
    // putih di tengah muka emas.
    point.position.set(0, 2.3, 3.4);
    setFocus(0, 1.4, -0.2, 2.9, 2.0, 1.1, 0.26);
    applyState = (v) => {
      faceMat.emissiveIntensity = 0.6 * v;
      point.intensity = 5 * v;
      glow.opacity = 0.24 * v;
      hemi.intensity = 0.5 - 0.12 * v;
    };
  }

  // Totem: panel vertikal dua sisi berdiri sendiri di area masuk kawasan.
  function buildTotem(): void {
    // Paving dengan garis nat.
    const pavingTex = canvasTexture(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#33484f';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(13,35,44,0.8)';
      ctx.lineWidth = 4;
      for (let i = 0; i <= 4; i++) {
        ctx.beginPath();
        ctx.moveTo((w / 4) * i, 0);
        ctx.lineTo((w / 4) * i, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, (h / 4) * i);
        ctx.lineTo(w, (h / 4) * i);
        ctx.stroke();
      }
    });
    pavingTex.wrapS = THREE.RepeatWrapping;
    pavingTex.wrapT = THREE.RepeatWrapping;
    pavingTex.repeat.set(3, 2);
    const paving = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 10),
      std({ map: pavingTex, roughness: 0.95 }),
    );
    paving.rotation.x = -Math.PI / 2;
    paving.position.set(0, -2.2, 2.2);
    scene.add(paving);
    // Semak dan blok generik di belakang.
    const hedgeMat = std({ color: 0x1d3d2c, roughness: 0.95 });
    box(3.4, 0.7, 0.8, hedgeMat, -3.6, -1.85, -0.6);
    box(3.4, 0.7, 0.8, hedgeMat, 3.6, -1.85, -0.6);
    box(4.2, 2.6, 0.4, std({ color: 0x1a3a45, roughness: 0.95 }), -4.4, -0.9, -2.2);
    box(3.4, 3.4, 0.4, std({ color: 0x16313c, roughness: 0.95 }), 4.6, -0.5, -2.3);
    // Alas dan panel.
    box(2.4, 0.35, 1.1, std({ color: 0x46626c, roughness: 0.9 }), 0, -2.02, 0);
    box(0.5, 0.5, 0.4, darkMetalMat, 0, -1.6, 0);
    const tex = canvasTexture(512, 1024, (ctx, w, h) => {
      ctx.fillStyle = '#ffeed9';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1a4c59';
      ctx.fillRect(0, 0, w, 90);
      ctx.fillRect(0, h - 90, w, 90);
      ctx.fillStyle = '#c18652';
      ctx.fillRect(0, 90, w, 12);
      ctx.fillRect(0, h - 102, w, 12);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1a4c59';
      ctx.font = '700 150px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('PUSAT', w / 2, 380);
      ctx.fillText('USAHA', w / 2, 530);
      ctx.fillStyle = '#8a5a30';
      ctx.font = '600 46px "Barlow", Arial, sans-serif';
      ctx.fillText('KAWASAN USAHA', w / 2, 640);
      ctx.fillText('TERPADU', w / 2, 700);
      ctx.fillStyle = '#1a4c59';
      ctx.font = '600 40px "Barlow", Arial, sans-serif';
      ctx.fillText('T A L E N T A', w / 2, 830);
    });
    const faceMat = std({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xfff2dd),
      emissiveIntensity: 0,
      roughness: 0.45,
      metalness: 0.03,
    });
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.4, 0.24), [
      plainSilverMat, plainSilverMat, plainSilverMat, plainSilverMat, faceMat, faceMat,
    ]);
    panel.position.set(0, 0.35, 0);
    scene.add(panel);
    // Lis silver polos di tepi panel.
    box(1.82, 0.1, 0.3, plainSilverMat, 0, 2.08, 0);
    box(1.82, 0.1, 0.3, plainSilverMat, 0, -1.38, 0);
    const glow = glowPlane(4.4, 5.4, 0xffd9a0, 0, 0.35, 0.25);
    point.position.set(0, 0.4, 2.2);
    setFocus(0, 0.1, 0, 2.2, 2.6, 1.2, 0.3);
    applyState = (v) => {
      faceMat.emissiveIntensity = 1.4 * v;
      point.intensity = 9 * v;
      glow.opacity = 0.26 * v;
      hemi.intensity = 0.5 - 0.1 * v;
    };
  }

  // --- Adegan huruf timbul ---
  // Bounding box fokus adegan huruf dihitung dari rentang huruf
  // sebenarnya, bukan perkiraan mata. Lebar huruf sama dengan parameter
  // width (geometri diskalakan width/gw), tinggi huruf dari metrik
  // helvetiker pada size 0.7 (gw "TALENTA" 4,188 dan "KANTOR DINAS"
  // 6,958; tinggi glyph kapital 0,709) diskalakan width/gw, dan
  // kedalaman ekstrusi ikut terskala: (depth + 2 x bevelThickness) x
  // width/gw, sehingga muka depan huruf lebih dekat ke kamera daripada
  // kedalaman nominalnya (0,35 sampai 0,49 satuan). Box fokus di bawah
  // memuat seluruh rentang itu termasuk bevel, dengan margin bingkai
  // 14 persen. Uji numerik (replikasi fitDistance/projectExtremes pada
  // aspek 4/3, 3/4, 16/10; azimuth dasar dan dasar +/- 0,6; polar
  // 1,05/1,3/1,52) memberi |NDC| sudut box huruf terburuk 0,584.

  function buildHurufTimbul(): void {
    const { lampMat } = addGovFacade();
    const face = std({ color: 0xffeed9, roughness: 0.5, metalness: 0.05 });
    const side = std({ color: 0xc18652, roughness: 0.45, metalness: 0.4 });
    addLettersAt('KANTOR DINAS', 7.6, 0.3, face, side, 0, 2.35, -0.38);
    const glow = glowPlane(9.4, 2.6, 0xffd9a0, 0, 2.35, -0.36);
    spot.position.set(0, -1.7, 3.4);
    spot.target.position.set(0, 2.35, -0.4);
    // Box huruf: x +/-3,8, y 1,93..2,77, z -0,39..-0,04.
    setFocus(0, 1.3, -0.3, 5.4, 2.9, 1.4, 0.2, 0.14);
    applyState = daynightState([lampMat], glow);
  }

  function buildHurufStainless(): void {
    const { stripMat } = addLobby();
    const face = std({ color: 0xdfe6e8, roughness: 0.22, metalness: 1.0 });
    const side = std({ color: 0xb9c4c8, roughness: 0.3, metalness: 1.0 });
    addLettersAt('TALENTA', 6.0, 0.3, face, side, 0, 1.15, -0.38);
    const glow = glowPlane(8.2, 2.8, 0xffd9a0, 0, 1.15, -0.4);
    spot.position.set(0, 3.4, 2.6);
    spot.target.position.set(0, 1.15, -0.4);
    // Box huruf: x +/-3,0, y 0,63..1,67, z -0,40..0,06.
    setFocus(0, 0.5, -0.3, 4.7, 2.5, 1.3, 0.24, 0.14);
    applyState = daynightState([stripMat], glow);
  }

  function buildHurufLed(): void {
    addShopFacade();
    const face = std({
      color: 0x1a4c59,
      emissive: new THREE.Color(0xffdca6),
      emissiveIntensity: 0,
      roughness: 0.4,
      metalness: 0.2,
    });
    const side = std({ color: 0x12363f, roughness: 0.5, metalness: 0.3 });
    addLettersAt('TALENTA', 6.4, 0.3, face, side, 0, 2.0, -0.42);
    const glow = glowPlane(8.6, 3.0, 0xffd9a0, 0, 2.0, -0.46);
    point.position.set(0, 2.0, 1.4);
    // Box huruf: x +/-3,2, y 1,45..2,55, z -0,44..0,05.
    setFocus(0, 1.3, -0.3, 4.9, 2.5, 1.3, 0.24, 0.14);
    const twin = face.userData.canvasTwin as StdMat | undefined;
    applyState = (v) => {
      face.emissiveIntensity = 0.3 * v;
      if (twin) twin.emissiveIntensity = 0.3 * v;
      glow.opacity = 0.55 * v;
      point.intensity = 12 * v;
      hemi.intensity = 0.5 - 0.15 * v;
    };
  }

  function buildHurufAkrilik(): void {
    const { bulbMat } = addCafeInterior();
    const face = std({
      color: 0xfff3dd,
      emissive: new THREE.Color(0xffdca6),
      emissiveIntensity: 0,
      transparent: true,
      opacity: 0.94,
      roughness: 0.25,
      metalness: 0,
    });
    const side = std({
      color: 0xe9c5a2,
      emissive: new THREE.Color(0xffb36b),
      emissiveIntensity: 0,
      roughness: 0.3,
      metalness: 0,
    });
    addLettersAt('TALENTA', 5.8, 0.3, face, side, 0, 0.95, -0.4);
    const glow = glowPlane(7.8, 3.0, 0xffd9a0, 0, 0.95, -0.44);
    point.position.set(0, 1.0, 1.4);
    // Box huruf: x +/-2,9, y 0,45..1,45, z -0,42..0,03.
    setFocus(0, 0.35, -0.3, 4.6, 2.4, 1.3, 0.24, 0.14);
    applyState = glowLettersState(face, side, glow, 2.1, (v) => {
      bulbMat.emissiveIntensity = 0.5 + 0.9 * v;
    });
  }

  function buildHurufGalvanis(): void {
    const { lampMat } = addGate();
    const face = std({ color: 0x9aa5a8, roughness: 0.62, metalness: 0.72 });
    const side = std({ color: 0x7e8a8d, roughness: 0.68, metalness: 0.72 });
    addLettersAt('TALENTA', 5.6, 0.28, face, side, 0, 2.45, -0.02);
    const glow = glowPlane(7.6, 2.4, 0xffd9a0, 0, 2.45, -0.1);
    spot.position.set(0, 3.6, 3.2);
    spot.target.position.set(0, 2.45, -0.2);
    // Box huruf: x +/-2,8, y 1,96..2,94, z -0,04..0,37. Box fokus
    // dilebarkan mengikuti pilar +/-4,3 agar gerbang utuh terbaca.
    setFocus(0, 1.2, 0, 5.3, 2.9, 1.4, 0.22, 0.14);
    applyState = daynightState([lampMat], glow);
  }

  // --- Adegan reklame, papan nama, neon flex ---

  function buildReklame(): void {
    groundPlane(18, 10, floorMat, -2.2, 2);
    // Jalan di depan panel: aspal, garis putus-putus, trotoar, rumput.
    box(18, 0.03, 3.4, std({ color: 0x161e22, roughness: 0.98 }), 0, -2.19, 3.1);
    const dashMat = std({ color: 0xd8d2c4, roughness: 0.8 });
    for (let x = -8; x <= 8; x += 2.2) {
      box(1.1, 0.035, 0.15, dashMat, x, -2.17, 3.1);
    }
    box(18, 0.14, 0.35, std({ color: 0x46626c, roughness: 0.95 }), 0, -2.13, 1.25);
    box(18, 0.03, 1.1, std({ color: 0x1d3d2c, roughness: 0.98 }), 0, -2.19, 0.5);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 4.6, 12), frameMat);
    pole.position.set(0, -0.4, -0.4);
    scene.add(pole);
    box(2.4, 0.12, 0.12, frameMat, 0, 1.6, -0.4);
    const tex = canvasTexture(1024, 420, (ctx, w, h) => {
      ctx.fillStyle = '#ffeed9';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1a4c59';
      ctx.fillRect(0, 0, w, 26);
      ctx.fillRect(0, h - 26, w, 26);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1a4c59';
      ctx.font = '700 168px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('REKLAME', w / 2, 205);
      ctx.fillStyle = '#8a5a30';
      ctx.font = '600 58px "Barlow", Arial, sans-serif';
      ctx.fillText('T A L E N T A   S E R A N G', w / 2, 310);
    });
    const panelMat = std({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xfff2dd),
      emissiveIntensity: 0,
      roughness: 0.6,
      metalness: 0.05,
    });
    const panel = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.6, 0.18), [
      frameMat, frameMat, frameMat, frameMat, panelMat, frameMat,
    ]);
    panel.position.set(0, 3.05, -0.4);
    scene.add(panel);
    setFocus(0, 1.2, -0.2, 3.9, 3.4, 1.3, 0.24);
    const lampMat = std({
      color: 0x554422,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 0,
      roughness: 0.5,
    });
    [-2.4, 0, 2.4].forEach((x) => {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.18), lampMat);
      lamp.position.set(x, 1.62, 0.05);
      scene.add(lamp);
    });
    const glow = glowPlane(8.6, 3.8, 0xffd9a0, 0, 3.05, -0.15);
    spot.position.set(0, 1.7, 2.6);
    spot.target.position.set(0, 3.05, -0.4);
    applyState = (v) => {
      panelMat.emissiveIntensity = 1.15 * v;
      spot.intensity = 80 * v;
      lampMat.emissiveIntensity = 1.8 * v;
      glow.opacity = 0.22 * v;
      hemi.intensity = 0.5 - 0.1 * v;
    };
  }

  function buildPapanNama(): void {
    const { stripMat } = addLobby();
    const tex = canvasTexture(1024, 360, (ctx, w, h) => {
      ctx.fillStyle = '#12363f';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#c18652';
      ctx.lineWidth = 5;
      ctx.strokeRect(20, 20, w - 40, h - 40);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffeed9';
      ctx.font = '700 118px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('TALENTA', w / 2, 168);
      ctx.fillStyle = '#e9c5a2';
      ctx.font = '600 46px "Barlow", Arial, sans-serif';
      ctx.fillText('CV. TALENTA DAYA KREASI', w / 2, 258);
    });
    const panelMat = std({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffe9c4),
      emissiveIntensity: 0,
      roughness: 0.35,
      metalness: 0.15,
    });
    const panel = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.0, 0.14), [
      frameMat, frameMat, frameMat, frameMat, panelMat, frameMat,
    ]);
    panel.position.set(0, 1.15, -0.4);
    scene.add(panel);
    const topStrip = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 0.06), stripMat);
    topStrip.position.set(0, 2.32, -0.34);
    scene.add(topStrip);
    const glow = glowPlane(7.4, 3.4, 0xffd9a0, 0, 1.15, -0.36);
    spot.position.set(0, 3.2, 2.4);
    spot.target.position.set(0, 1.15, -0.4);
    setFocus(0, 0.5, -0.3, 3.7, 2.2, 1.1, 0.24);
    const base = daynightState([stripMat], glow);
    applyState = (v) => {
      base(v);
      panelMat.emissiveIntensity = 0.35 * v;
    };
  }

  // Jendela kafe: bingkai jendela, kaca dengan interior redup, ambang.
  function addCafeWindow(): void {
    box(12, 6.2, 0.4, std({ color: 0x3a2f24, roughness: 0.95 }), 0, 0.9, -0.65);
    box(12, 0.5, 0.46, std({ color: 0x2c2118, roughness: 0.95 }), 0, 3.9, -0.63);
    const interiorTex = canvasTexture(640, 360, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#4a341f');
      g.addColorStop(0.6, '#2e2013');
      g.addColorStop(1, '#1a120a');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,201,138,0.5)';
      [120, 320, 520].forEach((x) => {
        ctx.beginPath();
        ctx.arc(x, 70, 16, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(40, 190, 560, 12);
      ctx.fillRect(80, 202, 60, 120);
      ctx.fillRect(300, 202, 90, 120);
      ctx.fillRect(480, 202, 70, 120);
    });
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(6.0, 3.1),
      std({
        map: interiorTex,
        emissiveMap: interiorTex,
        emissive: new THREE.Color(0xffc98a),
        emissiveIntensity: 0.4,
        roughness: 0.2,
        metalness: 0.15,
      }),
    );
    glass.position.set(0, 0.55, -0.42);
    scene.add(glass);
    const frameWood = std({ color: 0x241a12, roughness: 0.8 });
    box(6.5, 0.22, 0.2, frameWood, 0, 2.2, -0.4);
    box(6.5, 0.22, 0.2, frameWood, 0, -1.1, -0.4);
    box(0.22, 3.5, 0.2, frameWood, -3.2, 0.55, -0.4);
    box(0.22, 3.5, 0.2, frameWood, 3.2, 0.55, -0.4);
    box(0.1, 3.1, 0.08, frameWood, 0, 0.55, -0.38);
    box(6.0, 0.1, 0.08, frameWood, 0, 0.55, -0.38);
    box(7.0, 0.16, 0.55, std({ color: 0x33261a, roughness: 0.85 }), 0, -1.3, -0.3);
    groundPlane(18, 10, std({ color: 0x2c3e45, roughness: 0.95 }), -2.2, 2.2);
  }

  // Neon flex: tabung mengikuti kontur huruf dari font JSON. Setiap kontur
  // (garis luar dan lubang huruf) dibangun terpisah sebagai CurvePath berisi
  // LineCurve3 antar titik outline, sehingga sudut tetap bersih tanpa
  // overshoot kurva CatmullRom. Titik penutup duplikat dibuang dan jarak
  // antar titik dijaga minimal 0.012 satuan, jauh di bawah radius tabung
  // 0.035, jadi tidak ada segmen nol atau tumpang tindih kasar. Jumlah
  // segmen tabung sebanding panjang kontur (satu segmen per 0.02 satuan).
  function buildNeonFlex(): void {
    addCafeWindow();
    const tubeMat = std({
      color: 0xfff3dd,
      emissive: new THREE.Color(0xffc98a),
      emissiveIntensity: 0,
      roughness: 0.3,
      metalness: 0,
    });
    const group = new THREE.Group();
    scene.add(group);
    const radius = 0.035;
    let bbox: InstanceType<typeof THREE.Box3> | null = null;

    function contourPoints(path: InstanceType<typeof THREE.Path>): Array<InstanceType<typeof THREE.Vector2>> {
      const raw = path.getPoints(40);
      const pts: Array<InstanceType<typeof THREE.Vector2>> = [];
      raw.forEach((p) => {
        const last = pts[pts.length - 1];
        if (!last || last.distanceTo(p) >= 0.012) pts.push(p.clone());
      });
      if (pts.length > 1 && pts[0].distanceTo(pts[pts.length - 1]) < 0.02) {
        pts.pop();
      }
      return pts;
    }

    function tubeFromContour(pts: Array<InstanceType<typeof THREE.Vector2>>): Mesh | null {
      if (pts.length < 3) return null;
      const path = new THREE.CurvePath<InstanceType<typeof THREE.Vector3>>();
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        path.add(
          new THREE.LineCurve3(new THREE.Vector3(a.x, a.y, 0), new THREE.Vector3(b.x, b.y, 0)),
        );
      }
      const length = path.getLength();
      const segments = Math.max(64, Math.min(900, Math.round(length / 0.02)));
      return new THREE.Mesh(new THREE.TubeGeometry(path, segments, radius, 10, true), tubeMat);
    }

    if (font) {
      const shapes = font.generateShapes('Buka', 1.15);
      shapes.forEach((shape) => {
        const outer = tubeFromContour(contourPoints(shape));
        if (outer) group.add(outer);
        shape.holes.forEach((hole) => {
          const inner = tubeFromContour(contourPoints(hole));
          if (inner) group.add(inner);
        });
      });
      bbox = new THREE.Box3().setFromObject(group);
    } else {
      const letters = makeLetters('Buka', 3.4, 0.05, tubeMat, tubeMat);
      group.add(letters);
      bbox = new THREE.Box3().setFromObject(group);
    }

    // Backing akrilik transparan membulat di belakang tabung, standoff
    // kecil, dan kabel turun dari bagian bawah.
    if (bbox && !bbox.isEmpty()) {
      const size = bbox.getSize(new THREE.Vector3());
      const center = bbox.getCenter(new THREE.Vector3());
      const bw = size.x + 0.45;
      const bh = size.y + 0.45;
      const r = 0.22;
      const backingShape = new THREE.Shape();
      backingShape.moveTo(-bw / 2 + r, -bh / 2);
      backingShape.lineTo(bw / 2 - r, -bh / 2);
      backingShape.quadraticCurveTo(bw / 2, -bh / 2, bw / 2, -bh / 2 + r);
      backingShape.lineTo(bw / 2, bh / 2 - r);
      backingShape.quadraticCurveTo(bw / 2, bh / 2, bw / 2 - r, bh / 2);
      backingShape.lineTo(-bw / 2 + r, bh / 2);
      backingShape.quadraticCurveTo(-bw / 2, bh / 2, -bw / 2, bh / 2 - r);
      backingShape.lineTo(-bw / 2, -bh / 2 + r);
      backingShape.quadraticCurveTo(-bw / 2, -bh / 2, -bw / 2 + r, -bh / 2);
      const backing = new THREE.Mesh(
        new THREE.ExtrudeGeometry(backingShape, { depth: 0.03, bevelEnabled: false }),
        std({
          color: 0xdfe9ea,
          transparent: true,
          opacity: 0.16,
          roughness: 0.15,
          metalness: 0,
          depthWrite: false,
        }),
      );
      backing.position.set(center.x, center.y, -0.09);
      group.add(backing);
      const standoffGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.14, 10);
      [
        [-bw / 2 + 0.25, -bh / 2 + 0.25],
        [bw / 2 - 0.25, -bh / 2 + 0.25],
        [-bw / 2 + 0.25, bh / 2 - 0.25],
        [bw / 2 - 0.25, bh / 2 - 0.25],
      ].forEach(([ox, oy]) => {
        const pin = new THREE.Mesh(standoffGeo, plainSilverMat);
        pin.rotation.x = Math.PI / 2;
        pin.position.set(center.x + ox, center.y + oy, -0.13);
        group.add(pin);
      });
      const cableCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(center.x + 0.4, center.y - bh / 2, -0.07),
        new THREE.Vector3(center.x + 0.46, center.y - bh / 2 - 0.45, -0.09),
        new THREE.Vector3(center.x + 0.3, center.y - bh / 2 - 0.9, -0.1),
      ]);
      const cable = new THREE.Mesh(
        new THREE.TubeGeometry(cableCurve, 24, 0.016, 6, false),
        std({ color: 0x14181a, roughness: 0.7 }),
      );
      group.add(cable);
      group.position.set(-center.x, 0.55 - center.y, -0.12);
    } else {
      group.position.set(0, 0.55, -0.12);
    }

    const glow = glowPlane(5.8, 3.2, 0xffc98a, 0, 0.55, -0.3);
    point.position.set(0, 0.55, 1.2);
    setFocus(0, 0.35, -0.2, 2.9, 1.9, 1.0, 0.2);
    applyState = (v) => {
      tubeMat.emissiveIntensity = 2.6 * v;
      point.intensity = 11 * v;
      glow.opacity = 0.45 * v;
      hemi.intensity = 0.5 - 0.18 * v;
    };
  }

  // Branding toko: fasad toko malam dengan pita papan atas menyala,
  // branding besar pada rolling door, etalase kaca, dinding samping,
  // dan trotoar depan. Teks generik toko lampu, bukan brand asli.
  // Toggle Mati/Nyala meramp emisi pita atas dan cahaya depannya.
  function buildBrandingToko(): void {
    groundPlane(18, 10, floorMat, -2.2, 2.2);
    // Dinding utama dan dinding samping.
    box(12, 6.2, 0.4, std({ color: 0x1d4552, roughness: 0.92, metalness: 0.02 }), 0, 0.9, -0.85);
    box(12, 0.5, 0.46, std({ color: 0x14333e, roughness: 0.9 }), 0, 3.95, -0.83);
    [-5.9, 5.9].forEach((x) => {
      box(0.35, 6.2, 2.6, std({ color: 0x173a46, roughness: 0.92 }), x, 0.9, 0.3);
    });
    // Trotoar depan toko.
    box(12, 0.12, 2.2, std({ color: 0x46626c, roughness: 0.95 }), 0, -2.14, 0.6);
    box(12, 0.03, 1.6, std({ color: 0x1c262b, roughness: 0.98 }), 0, -2.19, 2.6);

    // Pita papan atas menyala: gradasi merah muda ke merah, slogan
    // generik, dan lencana kecil di kanan.
    const bandTex = canvasTexture(1400, 220, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#ff8fab');
      g.addColorStop(0.55, '#f04e6e');
      g.addColorStop(1, '#d7263d');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fillRect(0, 0, w, 26);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 96px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('Terang Lampunya, Panjang Umurnya', w / 2 - 70, 142);
      // Lencana kecil: lingkaran putih dengan bohlam sederhana.
      const bx = w - 118;
      const by = h / 2;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(bx, by, 66, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(bx, by - 12, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(bx - 10, by + 12, 20, 8);
      ctx.fillRect(bx - 10, by + 24, 20, 6);
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#ffffff';
      [-0.9, -0.45, 0, 0.45, 0.9].forEach((a) => {
        ctx.beginPath();
        ctx.moveTo(bx + Math.sin(a) * 34, by - 12 - Math.cos(a) * 34);
        ctx.lineTo(bx + Math.sin(a) * 46, by - 12 - Math.cos(a) * 46);
        ctx.stroke();
      });
    });
    const bandMat = std({
      map: bandTex,
      emissiveMap: bandTex,
      emissive: new THREE.Color(0xfff2dd),
      emissiveIntensity: 0,
      roughness: 0.5,
      metalness: 0.03,
    });
    const band = new THREE.Mesh(new THREE.BoxGeometry(10.4, 1.6, 0.4), [
      frameMat, frameMat, frameMat, frameMat, bandMat, frameMat,
    ]);
    band.position.set(0, 2.65, -0.5);
    scene.add(band);
    box(10.6, 0.09, 0.46, plainSilverMat, 0, 3.49, -0.5);
    box(10.6, 0.09, 0.46, plainSilverMat, 0, 1.81, -0.5);

    // Rolling door biru gelap bergelombang vertikal dengan huruf besar
    // putih dan tagline tergambar pada tekstur door.
    const doorTex = canvasTexture(1200, 580, (ctx, w, h) => {
      ctx.fillStyle = '#12283f';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 36) {
        const g = ctx.createLinearGradient(x, 0, x + 36, 0);
        g.addColorStop(0, 'rgba(0,0,0,0.34)');
        g.addColorStop(0.45, 'rgba(140,190,230,0.16)');
        g.addColorStop(1, 'rgba(0,0,0,0.34)');
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, 36, h);
      }
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      for (let y = 56; y < h; y += 58) ctx.fillRect(0, y, w, 3);
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = '600 42px "Barlow", Arial, sans-serif';
      ctx.fillText('T O K O   L A M P U', w / 2, 92);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 250px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('TERANG', w / 2, 330);
      ctx.fillStyle = '#ffd9a0';
      ctx.font = '600 66px "Barlow", Arial, sans-serif';
      ctx.fillText('Cahaya untuk Semua', w / 2, 445);
    });
    const doorMat = std({
      map: doorTex,
      emissiveMap: doorTex,
      emissive: new THREE.Color(0xbfd9e8),
      emissiveIntensity: 0,
      roughness: 0.55,
      metalness: 0.35,
    });
    const door = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.3, 0.12), [
      darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, doorMat, darkMetalMat,
    ]);
    door.position.set(-0.7, -0.5, -0.55);
    scene.add(door);
    [-4.2, 2.8].forEach((x) => {
      box(0.16, 3.4, 0.2, darkMetalMat, x, -0.5, -0.5);
    });
    box(7.2, 0.2, 0.22, darkMetalMat, -0.7, 1.24, -0.5);

    // Etalase kaca di kanan door dengan interior lampu redup.
    const glassTex = canvasTexture(420, 580, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#3a2c1c');
      g.addColorStop(0.6, '#241a10');
      g.addColorStop(1, '#120d08');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,217,160,0.75)';
      [90, 210, 330].forEach((x) => {
        ctx.beginPath();
        ctx.arc(x, 120, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, 260, 15, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(20, 360, w - 40, 14);
      ctx.fillRect(50, 374, 80, 160);
      ctx.fillRect(240, 374, 110, 160);
    });
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(2.1, 3.3),
      std({
        map: glassTex,
        emissiveMap: glassTex,
        emissive: new THREE.Color(0xffd9a0),
        emissiveIntensity: 0.4,
        roughness: 0.25,
        metalness: 0.2,
      }),
    );
    glass.position.set(4.35, -0.5, -0.6);
    scene.add(glass);
    box(2.3, 0.12, 0.14, darkMetalMat, 4.35, 1.2, -0.56);
    box(2.3, 0.12, 0.14, darkMetalMat, 4.35, -2.2, -0.56);

    const glow = glowPlane(11.5, 3.4, 0xff9a7a, 0, 2.65, -0.2);
    point.position.set(0, 2.6, 2.4);
    // Fokus mencakup seluruh fasad: pita atas, door, etalase, trotoar.
    setFocus(0, 0.55, -0.2, 5.6, 3.0, 1.4, 0.26);
    applyState = (v) => {
      bandMat.emissiveIntensity = 1.6 * v;
      doorMat.emissiveIntensity = 0.18 * v;
      point.intensity = 9 * v;
      glow.opacity = 0.3 * v;
      hemi.intensity = 0.5 - 0.12 * v;
    };
  }

  switch (slug) {
    case 'neon-box':
    case 'neon-box-kotak':
      buildNeonBoxKotak(['NEON', 'BOX'], 'T A L E N T A', 1.6, false);
      break;
    case 'neon-box-akrilik':
      buildNeonBoxFlat(['AKRILIK'], 'T A L E N T A', 1.9, false);
      break;
    case 'neon-box-flexi':
      buildNeonBoxFlat(['FLEXI'], 'T A L E N T A', 1.0, true);
      break;
    case 'neon-box-bulat':
      buildNeonBoxBulat();
      break;
    case 'neon-box-custom':
      await buildNeonBoxCustom();
      break;
    case 'totem':
      buildTotem();
      break;
    case 'huruf-timbul':
      buildHurufTimbul();
      break;
    case 'huruf-timbul-stainless':
      buildHurufStainless();
      break;
    case 'huruf-timbul-led':
      buildHurufLed();
      break;
    case 'huruf-timbul-akrilik':
      buildHurufAkrilik();
      break;
    case 'huruf-timbul-galvanis':
      buildHurufGalvanis();
      break;
    case 'reklame':
      buildReklame();
      break;
    case 'papan-nama':
      buildPapanNama();
      break;
    case 'neon-flex':
      buildNeonFlex();
      break;
    case 'branding-toko':
      buildBrandingToko();
      break;
    default:
      buildNeonBoxKotak(['NEON', 'BOX'], 'T A L E N T A', 1.6, false);
  }

  // --- Kamera dan interaksi putar terbatas ---
  // Jarak kamera dihitung ulang setiap penempatan kamera dari delapan
  // sudut bounding box fokus pada azimuth/polar dan aspek saat ini,
  // dengan margin tepi per adegan (focusMargin, 8 persen umumnya dan
  // 14 persen untuk adegan huruf lebar). Karena itu objek utama selalu utuh
  // dan terpusat pada aspek apa pun, termasuk selama drag memutar
  // kamera dan setelah resize atau rotasi layar. Tidak ada clamp
  // radius maksimum yang bisa memotong objek pada aspek sempit.
  let fitRadius = 9;
  let az = baseAz;
  let pol = basePol;

  function positionCamera(): void {
    const corners = boundsCorners(focusCenter, focusHalf);
    fitRadius = THREE.MathUtils.clamp(
      fitDistance(corners, target, az, pol, camera.fov, camera.aspect, focusMargin),
      3,
      90,
    );
    const sinPol = Math.sin(pol);
    camera.position.set(
      target.x + fitRadius * sinPol * Math.sin(az),
      target.y + fitRadius * Math.cos(pol),
      target.z + fitRadius * sinPol * Math.cos(az),
    );
    camera.lookAt(target);
  }

  function renderOnce(): void {
    if (!disposed) renderer.render(scene, camera);
  }

  function resize(): void {
    // Ukuran visual stage dari bounding rect, bukan clientWidth, agar
    // aspek kamera selalu sama dengan aspek yang benar-benar tampil
    // di layar (termasuk bila ada transform pada leluhur).
    const rect = stage.getBoundingClientRect();
    const w = Math.round(rect.width) || stage.clientWidth;
    const h = Math.round(rect.height) || stage.clientHeight;
    if (!w || !h) {
      // Stage belum terlayout; coba lagi frame berikutnya agar kamera
      // tidak terjebak pada aspek awal.
      requestAnimationFrame(() => {
        if (!disposed) resize();
      });
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    positionCamera();
    if (reduced || !running) renderOnce();
  }

  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;
  const onPointerDown = (event: PointerEvent): void => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent): void => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    if (!dragMoved && Math.abs(dx) + Math.abs(dy) > 2) {
      dragMoved = true;
      opts.onFirstDrag();
    }
    // Drag berputar relatif terhadap azimuth dasar adegan (azHome),
    // agar adegan dengan azimuth dasar besar seperti neonbox menonjol
    // tetap punya rentang putar dua arah yang seimbang.
    baseAz = THREE.MathUtils.clamp(baseAz - dx * 0.005, azHome - 0.6, azHome + 0.6);
    basePol = THREE.MathUtils.clamp(basePol + dy * 0.003, 1.05, 1.52);
    if (reduced) {
      az = baseAz;
      pol = basePol;
      positionCamera();
      renderOnce();
    }
  };
  const endDrag = (): void => {
    dragging = false;
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  // --- Keadaan dan loop ---
  let stateTarget = opts.initialState;
  let state = opts.initialState;
  let running = false;
  let rafId = 0;
  let lastTime = performance.now();

  function frame(now: number): void {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    state = THREE.MathUtils.damp(state, stateTarget, 5, dt);
    applyState(state);
    az = THREE.MathUtils.damp(az, baseAz, 7, dt);
    pol = THREE.MathUtils.damp(pol, basePol, 7, dt);
    positionCamera();
    renderOnce();
    if (running) rafId = requestAnimationFrame(frame);
  }

  function disposeScene(): void {
    if (disposed) return;
    disposed = true;
    running = false;
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    window.removeEventListener('pagehide', onPageHide);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', endDrag);
    canvas.removeEventListener('pointercancel', endDrag);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    scene.traverse((obj) => {
      const mesh = obj as Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const mat = mesh.material as StdMat | StdMat[] | undefined;
      const mats = Array.isArray(mat) ? mat : mat ? [mat] : [];
      mats.forEach((m) => {
        Object.values(m).forEach((value) => {
          const tex = value as InstanceType<typeof THREE.Texture> | null;
          if (tex && tex.isTexture) tex.dispose();
        });
        m.dispose();
      });
    });
    if (scene.environment) scene.environment.dispose();
    renderer.dispose();
    try {
      renderer.forceContextLoss();
    } catch {
      // Konteks sudah hilang; tidak ada yang perlu dilepaskan lagi.
    }
  }

  const api: ProductSceneApi = {
    setState(targetState: number, instant: boolean): void {
      stateTarget = targetState;
      if (instant || reduced) {
        state = targetState;
        applyState(state);
        renderOnce();
      }
    },
    setVisible(visible: boolean): void {
      if (disposed) return;
      if (visible) {
        if (reduced) {
          state = stateTarget;
          applyState(state);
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
    dispose: disposeScene,
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  const onPageHide = (): void => {
    disposeScene();
  };
  window.addEventListener('pagehide', onPageHide);

  applyState(state);
  positionCamera();
  resize();
  renderOnce();
  return api;
}
