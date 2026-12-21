// Adegan 3D fasad toko malam hari, dipakai bersama oleh intro fullscreen
// beranda dan panel hero. Dua keadaan: tanpa signage (papan nama gelap
// kosong) dan dengan signage Talenta menyala (huruf timbul fasad, huruf
// OPEN di pintu, dan neon box custom berbentuk logo TDK).
// Three.js diimpor dinamis di dalam fungsi ini, jadi pemanggil yang
// mengimpor modul ini tidak membebani halaman sebelum adegan dibutuhkan.

import { NEONBOX_FACE } from '../data/neonbox-face';
import { cameraBasis, fitDistanceBandBox, type Vec3Like } from './camera-fit';
import { applyShadows, makeDuskEnvironment, ribbedNormalMap } from './env-lighting';
import { createStageDeck } from './stage-scenes';

type ThreeModule = typeof import('three');
type StandardMaterial = InstanceType<ThreeModule['MeshStandardMaterial']>;
type SceneGroup = InstanceType<ThreeModule['Group']>;

// Material frame standar TDK: profil aluminium silver bergaris
// (ribbed) seperti foto frame bengkel. Alur profil mengikuti arah
// panjang rel dan terpisah cukup lebar melintasi lebar profil (delapan
// alur per lebar muka rel) agar terbaca dari jarak kamera hero/intro.
// Tekstur warna dan bump dibuat terpisah: bump kontras tinggi (alur
// gelap, punggung terang) dengan bumpScale tegas. Repeat 1x1 penting:
// UV muka rel membentang 0..1 melintasi lebar profil, jadi repeat
// besar membuat alur terlalu rapat dan hilang seperti rel polos.
// Parameter vertical memutar arah alur untuk rel tegak.
export function makeRibbedFrameMaterial(THREE: ThreeModule, vertical = false): StandardMaterial {
  if (typeof document === 'undefined') {
    return new THREE.MeshStandardMaterial({ color: 0xb9bdc2, roughness: 0.5, metalness: 0.35 });
  }
  const makeCanvas = (draw: (ctx: CanvasRenderingContext2D) => void): HTMLCanvasElement => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (ctx) draw(ctx);
    return c;
  };
  const colorCanvas = makeCanvas((ctx) => {
    ctx.fillStyle = '#c9ced3';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) {
      ctx.fillStyle = '#6e767e';
      ctx.fillRect(0, y, 256, 5);
      ctx.fillStyle = '#f4f6f7';
      ctx.fillRect(0, y + 5, 256, 3);
      ctx.fillStyle = 'rgba(150,157,165,0.55)';
      ctx.fillRect(0, y + 12, 256, 10);
    }
  });
  const tex = new THREE.CanvasTexture(colorCanvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 1);
  tex.anisotropy = 8;
  if (vertical) {
    tex.center.set(0.5, 0.5);
    tex.rotation = Math.PI / 2;
  }
  // Normal map alur (putaran realistis) menggantikan bump:
  // profil aluminium metalik penuh dengan alur yang menangkap
  // pantulan environment sebagai garis-garis terang.
  const normalTex = ribbedNormalMap(THREE, vertical);
  return new THREE.MeshStandardMaterial({
    map: tex,
    normalMap: normalTex ?? undefined,
    normalScale: new THREE.Vector2(0.7, 0.7),
    color: 0xffffff,
    roughness: 0.34,
    metalness: 0.9,
    envMapIntensity: 1.15,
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
  // Mode one-scroll-scene: progres scroll 0..1 keseluruhan
  // menggerakkan garis waktu 15 fase (toko gelap, menyala + zoom,
  // close-up neonbox, tampilan lebar menyala, lalu sebelas adegan
  // produk).
  setScrollProgress: (progress: number) => void;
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
  // Dipanggil dengan progres ter-render (sesudah peredaman) agar
  // panel caption DOM mengikuti kamera, bukan posisi scroll mentah.
  onRenderProgress?: (progress: number) => void;
}

export async function createSignScene(opts: SignSceneOptions): Promise<SignSceneApi> {
  const { stage, canvas, fontUrl, reduced } = opts;
  const THREE = await import('three');
  const [{ TextGeometry }, { FontLoader }, { EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }] =
    await Promise.all([
      import('three/examples/jsm/geometries/TextGeometry.js'),
      import('three/examples/jsm/loaders/FontLoader.js'),
      import('three/examples/jsm/postprocessing/EffectComposer.js'),
      import('three/examples/jsm/postprocessing/RenderPass.js'),
      import('three/examples/jsm/postprocessing/UnrealBloomPass.js'),
      import('three/examples/jsm/postprocessing/OutputPass.js'),
    ]);

  // Beri napas ke main thread di antara potongan pembangunan adegan
  // agar tidak ada satu tugas sinkron panjang yang memblokir input
  // dan menggagalkan TBT. scheduler.yield bila tersedia, selain itu
  // setTimeout 0 (tetap memecah tugas menjadi beberapa task).
  const yieldToMain = (): Promise<void> => {
    const sched = (window as unknown as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
    if (sched?.yield) return sched.yield();
    return new Promise((resolve) => setTimeout(resolve, 0));
  };
  const idleSlice = (cb: () => void): void => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => cb(), { timeout: 250 });
    } else {
      setTimeout(cb, 0);
    }
  };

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
    // alpha true dengan clear color transparan: buffer kosong sesudah
    // setSize memperlihatkan gradasi CSS pada canvas, bukan hitam pekat.
    // scene.background tetap mengecat langit pada setiap frame terender.
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    throw new Error('WebGL tidak tersedia');
  }
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  // Bayangan satu lampu kunci (putaran realistis): shadow map
  // PCF lembut 1024, frustum ketat mengikuti fokus kamera agar
  // signage menempel ke dinding/tanah di semua fase tanpa
  // membayar shadow map selebar seluruh dek.
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // Keadaan konteks WebGL: kehilangan konteks di HP sering sementara
  // (GPU melepaskan konteks saat memori tertekan), jadi jangan langsung
  // gagal. Tunggu webglcontextrestored sampai 5 detik; baru gagal bila
  // konteks tidak pulih.
  let contextLost = false;
  let wantVisible = false;
  let restoreTimer = 0;
  let forceNextResize = true;
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    contextLost = true;
    running = false;
    cancelAnimationFrame(rafId);
    window.clearTimeout(restoreTimer);
    // Minta pemulihan konteks secara aktif: sebagian browser HP
    // tidak memulihkan konteks sendiri sesudah tekanan memori GPU.
    window.setTimeout(() => {
      if (!contextLost) return;
      try {
        const gl = renderer.getContext();
        gl.getExtension('WEBGL_lose_context')?.restoreContext();
      } catch {
        // Pemulihan pasif tetap ditunggu di bawah.
      }
    }, 800);
    restoreTimer = window.setTimeout(() => {
      if (contextLost) opts.onFail();
    }, 9000);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    window.clearTimeout(restoreTimer);
    contextLost = false;
    // THREE menginisialisasi ulang program dan buffer sendiri; tandai
    // semua material perlu update sebagai pengaman tambahan.
    scene.traverse((obj) => {
      const mesh = obj as InstanceType<typeof THREE.Mesh>;
      const mat = mesh.material as StandardMaterial | StandardMaterial[] | undefined;
      const mats = Array.isArray(mat) ? mat : mat ? [mat] : [];
      mats.forEach((m) => {
        m.needsUpdate = true;
      });
    });
    forceNextResize = true;
    resize();
    renderOnce();
    // Konteks baru: program dan buffer GPU hilang, jadi semua
    // adegan terbangun perlu di-warm ulang di waktu idle.
    warmedKeys.clear();
    pairsWarmed = false;
    deck.scenes.forEach((s) => {
      if (s.built) warmScene(s);
    });
    if (wantVisible) startLoop();
  });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x08222a);
  scene.fog = new THREE.Fog(0x08222a, 18, 36);
  // Environment senja PMREM (putaran realistis): logam dan
  // akrilik akhirnya punya lingkungan untuk dipantulkan.
  // Intensitas global ditahan rendah agar suasana malam tidak
  // tercuci; material logam menaikkan envMapIntensity sendiri.
  scene.environment = makeDuskEnvironment(THREE, renderer);
  scene.environmentIntensity = 0.38;

  // Seluruh konten toko (mesh, glow, bintang, dan lampu) tinggal di
  // shopGroup agar bisa disembunyikan saat kamera terbang ke adegan
  // produk pada garis waktu scroll 15 fase.
  const shopGroup = new THREE.Group();
  scene.add(shopGroup);

  // Far plane jauh: penerbangan antar adegan di potret membutuhkan
  // jarak kamera sekitar 140 satuan agar kedua adegan utuh di
  // bingkai sempit, jadi far plane tidak boleh memotongnya.
  const camera = new THREE.PerspectiveCamera(38, 16 / 10, 0.1, 600);
  const target = new THREE.Vector3(0.25, 2.15, 0.3);

  // Bloom HDR (putaran realistis): emissive signage dinaikkan
  // melewati 1.0 saat menyala dan UnrealBloomPass threshold 1.0
  // hanya memendarkan sumber cahaya sungguhan. Target render
  // HalfFloat multisample 4 menjaga antialias yang hilang saat
  // memakai composer; composer berjalan pada resolusi render
  // penuh (lihat applyPixelRatio) agar gambar tidak buram.
  // Bila composer gagal dibuat, render langsung tetap dipakai.
  let composer: InstanceType<typeof EffectComposer> | null = null;
  let composerWarmed = false;
  try {
    const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    // Radius ramping agar halo bloom tidak melembutkan teks
    // dan tepi signage (perbaikan ketajaman 2026-12-21).
    const bloom = new UnrealBloomPass(new THREE.Vector2(320, 320), 0.26, 0.22, 1.3);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  } catch {
    composer = null;
  }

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

  // Muka neon box kotak: desain kolase dari Ma (NEONBOX_FACE, rasio
  // 16:9) dimuat dari data URI ke canvas texture. Sebelum gambar siap,
  // muka teal gelap bertuliskan TALENTA menjadi cadangan. Texture
  // belakang adalah klon bercermin agar desain tidak terbaca terbalik
  // dari sisi lain papan dua sisi.
  const neonFaceTex = (() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 576;
    const ctx = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    if (ctx) {
      ctx.fillStyle = '#0a2831';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff6e9';
      ctx.font = '700 150px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('TALENTA', c.width / 2, 320);
    }
    const img = new Image();
    img.onload = () => {
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      tex.needsUpdate = true;
    };
    img.src = NEONBOX_FACE;
    return tex;
  })();
  // Muka belakang neonbox diputar PI; rotasi itu membalik sumbu x
  // lokal terhadap dunia sehingga tekstur normal terbaca benar dari
  // sisi belakang. Flip repeat.x tambahan justru mencerminkannya.
  const neonFaceTexBack = neonFaceTex.clone();
  neonFaceTexBack.needsUpdate = true;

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

  await yieldToMain();

  // --- Material bersama ---
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x17414e, roughness: 0.92, metalness: 0.02 });
  const darkTealMat = new THREE.MeshStandardMaterial({ color: 0x0f2e38, roughness: 0.9, metalness: 0.05 });
  const boardMat = new THREE.MeshStandardMaterial({ color: 0x0d2831, roughness: 0.95, metalness: 0.02 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xffb020, roughness: 0.38, metalness: 0.65 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0a2831, roughness: 0.6, metalness: 0.3 });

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
    shopGroup.add(mesh);
    return mesh;
  }

  // --- Bangunan dan fasad ---
  box(12.5, 5.4, 0.6, wallMat, 0, 2.7, -0.3);
  box(12.9, 0.28, 0.85, darkTealMat, 0, 5.52, -0.3);
  box(12.5, 0.18, 0.72, darkTealMat, 0, 0.09, -0.27);

  // Papan nama: selalu ada sebagai bidang gelap. Pada keadaan tanpa
  // signage papan ini kosong dan tidak memancarkan cahaya.
  box(9.2, 1.55, 0.16, boardMat, 0, 4.18, 0.08);
  box(9.2, 0.045, 0.02, amberMat, 0, 3.43, 0.17);
  // Frame kotak standar TDK mengelilingi papan nama: rel silver
  // bergaris dengan siku sudut abu terang, sama seperti frame neon
  // box kotak dari bengkel. Panel belakang frame berada di dalam
  // badan papan sehingga tidak menutup bidang gelapnya.
  const boardFrame = buildRectFrame(THREE, 9.2, 1.55, 0.2);
  boardFrame.position.set(0, 4.18, 0.1);
  shopGroup.add(boardFrame);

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
  shopGroup.add(interior);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xa8c4c9,
    transparent: true,
    opacity: 0.14,
    roughness: 0.12,
    metalness: 0.35,
  });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 2.55), glassMat);
  glass.position.set(0, 1.42, 0.05);
  shopGroup.add(glass);

  const mullionMat = new THREE.MeshStandardMaterial({ color: 0x102c35, roughness: 0.7, metalness: 0.2 });
  [-4.4, -2.2, 0, 2.2, 4.4].forEach((x) => box(0.09, 2.6, 0.08, mullionMat, x, 1.42, 0.07));
  box(8.9, 0.12, 0.08, mullionMat, 0, 2.72, 0.07);
  box(8.9, 0.12, 0.08, mullionMat, 0, 0.14, 0.07);
  box(0.05, 0.5, 0.05, amberMat, 3.05, 1.35, 0.12);

  // Kanopi dengan tepi amber seperti plat potong.
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x0e3540, roughness: 0.8, metalness: 0.12 });
  const canopy = box(9.6, 0.12, 1.7, canopyMat, 0, 2.92, 0.85);
  canopy.rotation.x = 0.05;
  const canopyEdge = box(9.6, 0.06, 0.04, amberMat, 0, 2.878, 1.695);
  canopyEdge.rotation.x = 0.05;

  await yieldToMain();

  // --- Saklar dinding: objek yang bisa dipencet pengunjung ---
  // Pelat saklar di dinding kanan etalase, tuasnya bergerak mengikuti
  // keadaan nyala. Klik terdeteksi lewat raycast pada pointerup.
  // Bentuknya dibuat terbaca sebagai saklar, bukan papan kosong:
  // pelat kecil abu terang berbingkai gelap, ceruk gelap di tengah,
  // tuas besar kontras dengan ujung terang, titik indikator menyala
  // saat keadaan nyala, dan dua sekrup kecil di sudut pelat.
  const switchGroup = new THREE.Group();
  switchGroup.position.set(4.95, 1.55, 0.1);
  shopGroup.add(switchGroup);
  const switchFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.44, 0.03),
    new THREE.MeshStandardMaterial({ color: 0x0a2831, roughness: 0.6, metalness: 0.3 }),
  );
  switchFrame.position.z = 0.005;
  switchGroup.add(switchFrame);
  const switchPlateMat = new THREE.MeshStandardMaterial({
    color: 0xd9dee1,
    roughness: 0.45,
    metalness: 0.15,
    emissive: new THREE.Color(0xffd9a0),
    emissiveIntensity: 0.12,
  });
  const switchPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.38, 0.05), switchPlateMat);
  switchPlate.position.z = 0.03;
  switchGroup.add(switchPlate);
  const switchRecess = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.24, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x1b3038, roughness: 0.7, metalness: 0.2 }),
  );
  switchRecess.position.z = 0.058;
  switchGroup.add(switchRecess);
  const switchLeverPivot = new THREE.Group();
  switchLeverPivot.position.set(0, 0, 0.07);
  switchGroup.add(switchLeverPivot);
  const switchLever = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.17, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x8a5800, roughness: 0.35, metalness: 0.45 }),
  );
  switchLever.position.y = 0.05;
  switchLeverPivot.add(switchLever);
  const switchLeverTip = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.045, 0.065),
    new THREE.MeshStandardMaterial({ color: 0xfff6e9, roughness: 0.4, metalness: 0.1 }),
  );
  switchLeverTip.position.y = 0.125;
  switchLeverPivot.add(switchLeverTip);
  const switchDotMat = new THREE.MeshStandardMaterial({
    color: 0x554422,
    emissive: new THREE.Color(0xffc98a),
    emissiveIntensity: 0,
    roughness: 0.5,
  });
  const switchDot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), switchDotMat);
  switchDot.position.set(0, 0.155, 0.06);
  switchGroup.add(switchDot);
  const switchScrewMat = new THREE.MeshStandardMaterial({ color: 0x6e767e, roughness: 0.4, metalness: 0.7 });
  [[-0.09, 0.16], [0.09, 0.16], [-0.09, -0.16], [0.09, -0.16]].forEach(([sx, sy]) => {
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 8), switchScrewMat);
    screw.rotation.x = Math.PI / 2;
    screw.position.set(sx, sy, 0.058);
    switchGroup.add(screw);
  });
  const switchHit = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 1.0, 0.3),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  switchHit.position.z = 0.1;
  switchGroup.add(switchHit);

  await yieldToMain();

  // --- Huruf timbul TOKO ANDA ---
  const letterFaceMat = new THREE.MeshStandardMaterial({
    color: 0xfff3dd,
    emissive: new THREE.Color(0xffdca6),
    emissiveIntensity: 0,
    roughness: 0.28,
    metalness: 0.05,
    envMapIntensity: 0.8,
  });
  const letterSideMat = new THREE.MeshStandardMaterial({
    color: 0x8a5800,
    emissive: new THREE.Color(0xffb36b),
    emissiveIntensity: 0,
    roughness: 0.38,
    metalness: 0.75,
    envMapIntensity: 1.0,
  });
  const lettersGroup = new THREE.Group();
  lettersGroup.position.set(-0.45, 4.18, 0.17);
  shopGroup.add(lettersGroup);

  // Huruf timbul OPEN digantung di bawah tepi depan kanopi di atas
  // pintu kanan etalase, seperti papan OPEN gantung toko pada
  // umumnya. Posisi di tepi depan kanopi (z 1.5) membuat garis
  // pandang kamera tahap tengah dan akhir tidak lagi menembus slab
  // kanopi, jadi OPEN tidak tertutup kanopi seperti saat menempel
  // di kaca di bawah kanopi. X digeser ke 3.3 (dari 3.7) agar sudut
  // neonbox kotak di kanan tidak menutup OPEN dari kamera samping
  // pada tahap akhir. Menyala hangat mengikuti keadaan signage dan
  // hilang saat mati, sama seperti huruf timbul fasad.
  const openFaceMat = new THREE.MeshStandardMaterial({
    color: 0xffe9c4,
    emissive: new THREE.Color(0xffc98a),
    emissiveIntensity: 0,
    roughness: 0.35,
    metalness: 0.05,
  });
  const openSideMat = new THREE.MeshStandardMaterial({
    color: 0x8a5800,
    emissive: new THREE.Color(0xffb36b),
    emissiveIntensity: 0,
    roughness: 0.45,
    metalness: 0.5,
  });
  const openGroup = new THREE.Group();
  openGroup.position.set(3.3, 2.42, 1.5);
  shopGroup.add(openGroup);
  // Dua batang gantungan tipis dari bawah kanopi ke huruf OPEN.
  const hangerMat = new THREE.MeshStandardMaterial({ color: 0x2b3a40, roughness: 0.5, metalness: 0.6 });
  [-0.22, 0.22].forEach((ox) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6), hangerMat);
    rod.position.set(3.3 + ox, 2.69, 1.5);
    shopGroup.add(rod);
  });

  // Font 3D dimuat malas: huruf toko pertama dibangun dari canvas
  // texture agar frame pertama tidak menunggu unduhan JSON font
  // (rantai kritis PSI 2026-12-15 berakhir di berkas ini). Font
  // dimuat pada irisan idle; begitu tiba, huruf dibangun ulang
  // sebagai geometri 3D dan konteks dek diperbarui, sehingga
  // adegan produk yang dibangun sesudahnya memakai font asli.
  type LoadedFont = Awaited<ReturnType<InstanceType<typeof FontLoader>['loadAsync']>>;
  let font: LoadedFont | null = null;
  // Konteks dek dideklarasikan di sini (sebelum pemuatan font
  // malas terjadwal) agar callback font tidak menyentuh zona TDZ;
  // field font diperbarui saat font tiba dan dibaca pembangun
  // adegan pada waktu bangun.
  const deckCtx = { font: null as LoadedFont | null, radialTex, buildRectFrame, makeRibbedFrameMaterial };
  const clearGroup = (g: InstanceType<typeof THREE.Group>): void => {
    while (g.children.length > 0) {
      const child = g.children[0] as InstanceType<typeof THREE.Mesh>;
      g.remove(child);
      child.geometry?.dispose();
    }
    delete g.userData.fallbackMat;
  };
  function buildShopText(f: LoadedFont | null): void {
    clearGroup(lettersGroup);
    clearGroup(openGroup);
    try {
      if (!f) throw new Error('Font 3D belum tersedia');
      const geo = new TextGeometry('TOKO ANDA', {
        font: f,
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
        font: f,
        size: 0.24,
        depth: 0.05,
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
      // Cadangan canvas texture: huruf tetap menyala dan meredup
      // mengikuti toggle selama font 3D belum tiba/gagal dimuat.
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
      const openPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.3), openFallbackMat);
      openPlane.position.z = 0.03;
      openGroup.add(openPlane);
      openGroup.userData.fallbackMat = openFallbackMat;
    }
  }
  buildShopText(null);
  // Muat font 3D pada irisan idle; kegagalan/timeout membiarkan
  // cadangan canvas tetap dipakai.
  const loadFontLater = (): void => {
    void (async () => {
      try {
        const loaded = await Promise.race([
          new FontLoader().loadAsync(fontUrl),
          new Promise<never>((_, reject) => setTimeout(() => reject(new Error('Font 3D timeout')), 8000)),
        ]);
        font = loaded;
        deckCtx.font = loaded;
        buildShopText(loaded);
        applyLit(lit);
        needsRender = true;
        startLoop();
      } catch {
        font = null;
      }
    })();
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(loadFontLater, { timeout: 3000 });
  } else {
    setTimeout(loadFontLater, 800);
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
  shopGroup.add(glow);

  // Halo kecil di belakang huruf OPEN pada kaca pintu.
  const openGlowMat = new THREE.MeshBasicMaterial({
    map: radialTex,
    color: 0xffc98a,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const openGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.65), openGlowMat);
  openGlow.position.set(3.3, 2.42, 1.42);
  shopGroup.add(openGlow);

  await yieldToMain();

  // --- Neon box kotak dua sisi di kanan fasad ---
  // Arahan Ma: neon box adegan toko adalah neon box kotak berframe
  // silver bersiku standar TDK dengan muka desain kolase unggahannya
  // pada kedua sisi. Papan diputar 1.05 rad agar mukanya menghadap
  // miring ke jalan dan terbaca dari kamera zoom maupun close-up.
  // Saat mati papan tetap terlihat gelap redup (warna muka digelapkan
  // di applyLit), saat menyala muka berpendar lewat emissiveMap.
  const neonGroup = new THREE.Group();
  shopGroup.add(neonGroup);
  const blade = new THREE.Group();
  blade.position.set(5.0, 3.55, 1.25);
  blade.rotation.y = 1.05;
  neonGroup.add(blade);
  const bladeW = 2.0;
  const bladeH = 1.125;
  const bladeD = 0.3;
  blade.add(buildRectFrame(THREE, bladeW, bladeH, bladeD));
  // Muka kolase: roughness lebih tinggi dan emisi moderat agar cahaya
  // titik di dekat papan tidak mencuci sebagian muka menjadi silau
  // pada close-up; kolase harus terbaca merata.
  const bladeFaceMat = new THREE.MeshStandardMaterial({
    map: neonFaceTex,
    emissiveMap: neonFaceTex,
    emissive: new THREE.Color(0xfff2dd),
    emissiveIntensity: 0,
    roughness: 0.58,
    metalness: 0,
  });
  const bladeFaceMatBack = new THREE.MeshStandardMaterial({
    map: neonFaceTexBack,
    emissiveMap: neonFaceTexBack,
    emissive: new THREE.Color(0xfff2dd),
    emissiveIntensity: 0,
    roughness: 0.58,
    metalness: 0,
  });
  const bladeFaceGeo = new THREE.PlaneGeometry(bladeW - 0.14, bladeH - 0.14);
  const bladeFaceA = new THREE.Mesh(bladeFaceGeo, bladeFaceMat);
  bladeFaceA.position.z = bladeD / 2 + 0.006;
  blade.add(bladeFaceA);
  const bladeFaceB = new THREE.Mesh(bladeFaceGeo, bladeFaceMatBack);
  bladeFaceB.position.z = -bladeD / 2 - 0.006;
  bladeFaceB.rotation.y = Math.PI;
  blade.add(bladeFaceB);
  // Bracket: plat dinding, lengan keluar di atas papan (dasar lengan
  // y 4.285, tepi atas papan y 4.11, jadi tidak berpotongan), dan
  // gantungan yang menghubungkan lengan ke tepi atas papan.
  const mountPlate = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.34, 0.06), frameMat);
  mountPlate.position.set(5.0, 4.32, 0.04);
  neonGroup.add(mountPlate);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1.3), frameMat);
  arm.position.set(5.0, 4.32, 0.62);
  neonGroup.add(arm);
  const hanger = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.05), frameMat);
  hanger.position.set(5.0, 4.22, 1.25);
  neonGroup.add(hanger);

  await yieldToMain();

  // --- Trotoar, jalan, dan lingkungan ---
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: sidewalkTex, roughness: 0.95, metalness: 0.02 });
  const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(30, 0.12, 4.4), sidewalkMat);
  sidewalk.position.set(0, -0.06, 2.2);
  shopGroup.add(sidewalk);
  box(30, 0.14, 0.25, new THREE.MeshStandardMaterial({ color: 0x33474f, roughness: 0.95 }), 0, -0.03, 4.52);
  const street = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 60),
    new THREE.MeshStandardMaterial({ color: 0x3a5f70, roughness: 1 }),
  );
  street.rotation.x = -Math.PI / 2;
  // Jalan diperpanjang ke arah kamera (putaran 2): bidang lama
  // berakhir sebelum tepi bawah bingkai potret, menyisakan void
  // hitam ±40% di fase 1-2.
  street.position.set(0, -0.1, 24);
  shopGroup.add(street);
  const dashMat = new THREE.MeshStandardMaterial({ color: 0x86a0ac, roughness: 0.9 });
  [-8, -4, 0, 4, 8].forEach((x) => {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.012, 0.14), dashMat);
    dash.position.set(x, -0.09, 8.2);
    shopGroup.add(dash);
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
  shopGroup.add(spill);
  const spill2Mat = spillMat.clone();
  const spill2 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), spill2Mat);
  spill2.rotation.x = -Math.PI / 2;
  spill2.position.set(5.0, 0.016, 2.3);
  shopGroup.add(spill2);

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
    shopGroup.add(win);
  });

  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1b3038, roughness: 0.7, metalness: 0.3 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.6, 10), poleMat);
  pole.position.set(-7.6, 1.8, 3.4);
  shopGroup.add(pole);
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
  shopGroup.add(lampHead);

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
  shopGroup.add(stars);

  await yieldToMain();

  // --- Pencahayaan ---
  // Cahaya dasar malam dinaikkan (putaran 2): jalan dan fasad
  // fase 1 terbaca sebagai permukaan, bukan void hitam, walau
  // signage belum menyala.
  shopGroup.add(new THREE.HemisphereLight(0x46687c, 0x16262e, 1.05));
  // Lampu bulan menjadi lampu kunci berbayangan untuk seluruh
  // garis waktu: posisinya mengikuti pusat fokus kamera (lihat
  // positionCamera) dengan frustum ketat ±11 satuan, sehingga
  // bayangan signage tajam di fase mana pun tanpa shadow map
  // raksasa. Target ditambahkan ke scene agar matriksnya hidup.
  const moon = new THREE.DirectionalLight(0x8fb4c0, 1.0);
  moon.position.set(7, 11, 7);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  moon.shadow.camera.left = -11;
  moon.shadow.camera.right = 11;
  moon.shadow.camera.top = 11;
  moon.shadow.camera.bottom = -11;
  moon.shadow.camera.near = 2;
  moon.shadow.camera.far = 45;
  moon.shadow.bias = -0.0004;
  moon.shadow.normalBias = 0.03;
  shopGroup.add(moon);
  scene.add(moon.target);

  const storeLight = new THREE.PointLight(0xffb45e, 1.8, 7.5, 1.9);
  storeLight.position.set(0, 2.0, 1.1);
  shopGroup.add(storeLight);

  const signLight = new THREE.PointLight(0xffd9a0, 0, 14, 1.8);
  signLight.position.set(-0.45, 4.2, 1.25);
  shopGroup.add(signLight);

  // Cahaya neonbox dijauhkan dari muka papan dan dilembutkan agar
  // tidak membuat hotspot silau pada kolase saat close-up.
  const neonLight = new THREE.PointLight(0xffe3b0, 0, 11, 1.8);
  neonLight.position.set(5.7, 3.9, 3.4);
  shopGroup.add(neonLight);

  const lampLight = new THREE.PointLight(0xffc98a, 2.4, 6.5, 2);
  lampLight.position.set(-6.82, 3.45, 3.4);
  shopGroup.add(lampLight);

  // Pasang cast/receive shadow pada seluruh mesh toko sesudah
  // semua mesh terbangun (putaran realistis).
  applyShadows(THREE, shopGroup);

  // Dek sebelas adegan produk: dibangun malas per adegan saat kamera
  // mendekat, tersembunyi pada mode non-scroll.
  const deck = createStageDeck(THREE, deckCtx);
  scene.add(deck.group);

  // --- Keadaan nyala ---
  let litTarget = opts.initialLit;
  let lit = opts.initialLit;
  let flickerActive = false;
  let flickerStart = 0;
  let flickerDone = false;

  // Material cadangan dibaca dari userData pada setiap pemanggilan:
  // pembangunan ulang huruf sesudah font 3D tiba mengganti isinya.
  function applyLit(v: number): void {
    const fallbackLettersMat = lettersGroup.userData.fallbackMat as
      | InstanceType<typeof THREE.MeshStandardMaterial>
      | undefined;
    const fallbackOpenMat = openGroup.userData.fallbackMat as
      | InstanceType<typeof THREE.MeshStandardMaterial>
      | undefined;
    letterFaceMat.emissiveIntensity = 1.5 * v;
    letterSideMat.emissiveIntensity = 0.6 * v;
    if (fallbackLettersMat) fallbackLettersMat.emissiveIntensity = 1.9 * v;
    openFaceMat.emissiveIntensity = 2.0 * v;
    openSideMat.emissiveIntensity = 0.8 * v;
    if (fallbackOpenMat) fallbackOpenMat.emissiveIntensity = 2.4 * v;
    openGlowMat.opacity = 0.45 * v;
    bladeFaceMat.emissiveIntensity = 0.95 * v;
    bladeFaceMatBack.emissiveIntensity = 0.95 * v;
    // Muka neon box tetap terlihat saat mati, tetapi gelap redup:
    // warna material menggelapkan texture mengikuti keadaan nyala.
    bladeFaceMat.color.setScalar(0.3 + 0.7 * v);
    bladeFaceMatBack.color.setScalar(0.3 + 0.7 * v);
    signLight.intensity = 12 * v;
    neonLight.intensity = 3.2 * v;
    spillMat.opacity = 0.5 * v;
    spill2Mat.opacity = 0.42 * v;
    glowMat.opacity = 0.3 * v;
    interiorMat.emissiveIntensity = 0.32 + 0.34 * v;
    storeLight.intensity = 1.5 + 1.9 * v;
    switchLeverPivot.rotation.x = -0.55 + v * 1.1;
    switchPlateMat.emissiveIntensity = 0.12 + 0.5 * v;
    switchDotMat.emissiveIntensity = 2.2 * v;
    const signageVisible = v > 0.02;
    lettersGroup.visible = signageVisible;
    openGroup.visible = signageVisible;
    openGlow.visible = signageVisible;
    // Neon box kotak selalu terlihat; saat mati mukanya gelap redup.
    neonGroup.visible = true;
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
  // Framing berbasis bounding box fokus per fase (lihat camera-fit.ts):
  // jarak kamera dihitung dari delapan sudut box pada azimuth/polar
  // dan aspek canvas saat ini, jadi signage utama selalu utuh dan
  // terpusat pada aspek apa pun, termasuk mobile portrait. Cara lama
  // memakai setengah lebar tetap pada bidang target plus clamp radius
  // maksimum 16, yang memotong signage pada aspek sempit dan
  // mengabaikan kedalaman objek serta pencampuran sumbu kamera.
  //
  // Bentangan signage: huruf TOKO ANDA lebar 5.5 berpusat x -0.45
  // (tepi x -3.2 sampai 2.3, y sekitar 3.83 sampai 4.53) dan neonbox
  // kotak berpusat (5.0, 3.55, 1.25) diputar 1.05 rad (tepi kanan
  // sekitar x 5.9, y 2.99 sampai 4.11, muka depan z sampai sekitar
  // 2.2). Box lebar dan zoom memakai bentangan gabungan itu; box
  // close-up hanya neonbox.
  interface FocusBox {
    center: Vec3Like;
    half: Vec3Like;
  }
  const wideBox: FocusBox = { center: { x: 1.35, y: 2.1, z: 0.3 }, half: { x: 4.3, y: 2.15, z: 2.2 } };
  // Box zoom fase 2 dipersempit dan ditinggikan (putaran 5):
  // bingkai lama selebar fasad penuh memaksa kamera mundur jauh
  // di potret, sehingga bangunan mungil di sepertiga atas layar
  // dengan tanah hitam luas di bawahnya. Box yang lebih sempit
  // dan tinggi membingkai neonbox beserta fasad di sekitarnya
  // lebih besar dan lebih ke tengah.
  const zoomBox: FocusBox = { center: { x: 1.35, y: 3.2, z: 0.5 }, half: { x: 3.8, y: 1.7, z: 2.0 } };
  const closeBox: FocusBox = { center: { x: 5.0, y: 3.55, z: 1.25 }, half: { x: 0.9, y: 0.85, z: 1.2 } };

  // Scratch box bersama: jalur panas scroll tidak mengalokasi
  // objek box baru per frame (tekanan GC steady-state).
  const lerpScratch: FocusBox = { center: { x: 0, y: 0, z: 0 }, half: { x: 0, y: 0, z: 0 } };
  function lerpBox(a: FocusBox, b: FocusBox, t: number): FocusBox {
    const l = (x: number, y: number): number => x + (y - x) * t;
    lerpScratch.center.x = l(a.center.x, b.center.x);
    lerpScratch.center.y = l(a.center.y, b.center.y);
    lerpScratch.center.z = l(a.center.z, b.center.z);
    lerpScratch.half.x = l(a.half.x, b.half.x);
    lerpScratch.half.y = l(a.half.y, b.half.y);
    lerpScratch.half.z = l(a.half.z, b.half.z);
    return lerpScratch;
  }

  // Framing pita vertikal: margin tepi horizontal 6 persen, dan
  // subjek dibingkai di dalam pita NDC [bandBottom, bandTop].
  // Lanskap memakai pita penuh simetris. Potret memakai pita area
  // terlihat di atas panel caption (lihat bandFor), sehingga subjek
  // duduk di bagian atas layar dan tidak tertutup panel maupun
  // keluar tepi atas. shiftY menggeser target kamera sepanjang
  // sumbu up kamera (lihat fitDistanceBand).
  interface Band {
    top: number;
    bottom: number;
  }
  const fitScratch: { distance: number; shiftY: number } = { distance: 0, shiftY: 0 };
  function framingFor(
    box: FocusBox,
    basis: ProjBasis,
    band: Band,
  ): { distance: number; shiftY: number } {
    // Bebas alokasi: optimizer framing memanggil ini puluhan kali
    // per frame; versi lama mengalokasikan sudut + titik proyeksi
    // pada setiap panggilan dan memicu lonjakan GC di transisi.
    fitDistanceBandBox(box.center, box.half, basis, basis.tanHalf, camera.aspect, 0.06, band.top, band.bottom, fitScratch);
    fitScratch.distance = THREE.MathUtils.clamp(fitScratch.distance, 3, 400);
    return fitScratch;
  }

  // Pita framing menurut unit dan faktor penerbangan. Potret
  // (aspek < 1): titik tahan membingkai subjek di bagian atas
  // viewport (NDC -0.30 sampai 0.92), di atas panel caption.
  // Selama penerbangan antar adegan pita menyempit (margin vertikal
  // lebih besar: 0.82 sampai -0.14) agar puncak adegan tidak pernah
  // keluar tepi atas saat kamera bergerak. Fase 4 panel headline
  // jauh lebih tinggi daripada panel caption, jadi pita bawah
  // dinaikkan ke 0.26 selama panel tampil: toko duduk di strip
  // terlihat di atas panel, bukan di belakangnya.
  function bandFor(unit: number, flight: number): Band {
    if (camera.aspect >= 1) return { top: 0.94, bottom: -0.94 };
    const f = THREE.MathUtils.clamp(flight, 0, 1);
    let top = 0.92 - 0.1 * f;
    // Batas bawah dwell diturunkan -0,30 -> -0,42 (putaran 2):
    // pita lama menyisakan ±40% bawah canvas kosong hitam di fase
    // 1-2 dan 6 karena subjek berhenti jauh di atas kartu caption
    // (kartu hanya menempati ±30% bawah). Subjek kini lebih besar
    // dan tanah yang diperpanjang mengisi sisa bawah.
    let bottom = -0.42 + 0.16 * f;
    const p4 =
      smooth01((unit - 3.3) / 0.6) * (1 - smooth01((unit - 4.15) / 0.35));
    bottom = bottom + (0.26 - bottom) * p4;
    top = top + (0.94 - top) * p4;
    // Fase terakhir (sign kecil) kartunya paling tinggi; subjek
    // diangkat ke pita atas agar tidak tertutup kartu (tes
    // bareng 2026-12-19; fase 16 sejak Flextech ditambahkan).
    const p15 = smooth01((unit - 15.1) / 0.5);
    bottom = bottom + (0.02 - bottom) * p15;
    top = top + (0.94 - top) * p15;
    return { top, bottom };
  }

  // Mode one-scroll-scene: garis waktu 15 fase berbasis unit.
  // unit = progres * 15. Fase toko memakai 4 unit pertama dengan
  // keyframe lama yang diskalakan (unit 0 lebar gelap; 1.2 tetap
  // gelap; 2.2 menyala dengan zoom; 3.2 close-up neonbox kotak; 4.0
  // mundur ke tampilan lebar menyala). Sebelas fase produk berpusat
  // di c = 4.5 + i: kunci di c-0.3 (az+0.18) dan c+0.3 (az-0.05)
  // membuat kamera bergerak pelan saat dwell dan terbang antar adegan
  // di antaranya. Box dan warna latar diinterpolasi antar kunci
  // dengan t yang sama; radius selalu dihitung dari box hasil
  // interpolasi, jadi kamera tidak pernah memotong subjek fokus.
  let scrollMode = false;
  // scrollTarget adalah progres dari posisi scroll sebenarnya;
  // scrollP adalah progres ter-render yang mengejar target dengan
  // peredaman eksponensial bebas laju frame (konstanta waktu
  // sekitar 150ms). Kamera mengikuti scrollP, sehingga jitter
  // event scroll dan frame yang terlewat tidak lagi diteruskan
  // mentah ke gerakan kamera: gerakan meluncur lalu menetap.
  let scrollTarget = 0;
  let scrollP = 0;
  let lastReportedP = -1;
  const SCROLL_DAMP_LAMBDA = 6.5;
  // Jumlah fase garis waktu: 4 fase toko + 12 adegan produk.
  const PHASE_COUNT = 16;
  function smooth01(t: number): number {
    const c = THREE.MathUtils.clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  }
  // Smootherstep (kuintik): turunan pertama dan kedua nol di kedua
  // ujung, sehingga sambungan antar segmen kunci kamera tidak
  // menyentak. Dipakai untuk interpolasi segmen kamera.
  function smoother01(t: number): number {
    const c = THREE.MathUtils.clamp(t, 0, 1);
    return c * c * c * (c * (c * 6 - 15) + 10);
  }
  function litFromProgress(p: number): number {
    return smooth01((p - 0.3) / 0.25);
  }
  function shopProgress(unit: number): number {
    return THREE.MathUtils.clamp(unit / 4, 0, 1);
  }
  const SHOP_BG = new THREE.Color(0x08222a);
  interface CamKey {
    u: number;
    box: FocusBox;
    az: number;
    pol: number;
    bg: InstanceType<typeof THREE.Color>;
    // Indeks adegan produk untuk kunci produk; -1 untuk kunci toko.
    // Dipakai penskalaan busur azimut penerbangan (adegan interior
    // studio didekati lebih frontal di lanskap).
    scene: number;
  }
  // Kunci toko digeser lebih renggang dan ayunan azimut close-up
  // dikecilkan (0,95 ke 0,74): dorongan zoom pembuka menempuh
  // jarak yang sama dalam rentang scroll yang lebih panjang,
  // sehingga terasa meluncur, bukan terburu-buru.
  const camKeys: CamKey[] = [
    { u: 0, box: wideBox, az: 0.16, pol: 1.32, bg: SHOP_BG, scene: -1 },
    { u: 1.35, box: wideBox, az: 0.2, pol: 1.32, bg: SHOP_BG, scene: -1 },
    { u: 2.4, box: zoomBox, az: 0.3, pol: 1.3, bg: SHOP_BG, scene: -1 },
    { u: 3.35, box: closeBox, az: 0.74, pol: 1.32, bg: SHOP_BG, scene: -1 },
    // Kunci lebar fase 4 digeser dari 3,98 ke 3,78 (putaran 5):
    // penerbangan toko ke produk pertama memanjang dari 0,37 ke
    // 0,57 unit, mendekati penerbangan antar produk (0,7), sehingga
    // perpindahan fasad malam ke adegan siang pertama tidak lagi
    // terasa melompat dalam satu langkah scroll pendek.
    { u: 3.78, box: wideBox, az: 0.16, pol: 1.32, bg: SHOP_BG, scene: -1 },
    // Kunci dwell produk di c+/-0,15: segmen penerbangan antar
    // adegan 0,7 unit, sehingga pelebaran gabungan dan ayunan
    // pusat kamera tersebar pada rentang scroll yang panjang dan
    // jarak kamera tidak melonjak lalu runtuh dalam sekejap.
    ...deck.scenes.flatMap((s, i) => {
      const c = 4.5 + i;
      const box: FocusBox = {
        center: { x: s.focusCenter.x + s.offsetX, y: s.focusCenter.y, z: s.focusCenter.z },
        half: s.focusHalf,
      };
      return [
        { u: c - 0.15, box, az: s.az + 0.1, pol: s.pol, bg: s.bg, scene: i },
        { u: c + 0.15, box, az: s.az - 0.03, pol: s.pol, bg: s.bg, scene: i },
      ];
    }),
  ];
  const bgScratch = new THREE.Color();
  // Penghitung performa opsional (?perf=1): dipakai harness lokal untuk
  // mengukur biaya JS jalur panas (placeCamera, updateStage, render)
  // tanpa mengubah perilaku produksi bila tidak aktif.
  const PERF = typeof location !== 'undefined' && location.search.includes('perf');
  const perf = {
    placeCamera: { n: 0, total: 0, max: 0 },
    cameraParams: { n: 0, total: 0, max: 0 },
    updateStage: { n: 0, total: 0, max: 0 },
    applyState: { n: 0, total: 0, max: 0 },
    render: { n: 0, total: 0, max: 0 },
    frameBody: { n: 0, total: 0, max: 0 },
    samples: [] as Array<Record<string, number | string>>,
    builds: (): Array<{ key: string; buildMs: number; buildMaxChunkMs: number; buildMaxChunkLabel: string; built: boolean; warmed: boolean }> =>
      deck.scenes.map((s) => ({ key: s.key, buildMs: s.buildMs, buildMaxChunkMs: s.buildMaxChunkMs, buildMaxChunkLabel: s.buildMaxChunkLabel, built: s.built, warmed: typeof warmedDoneKeys !== 'undefined' && warmedDoneKeys.has(s.key) })),
    info: (): Record<string, number | string> => ({
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      lines: renderer.info.render.lines,
      points: renderer.info.render.points,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      programs: renderer.info.programs?.length ?? 0,
      canvasW: renderer.domElement.width,
      canvasH: renderer.domElement.height,
      pixelRatio: renderer.getPixelRatio(),
      dynLevel: typeof dynLevel === 'number' ? dynLevel : -1,
      visibleScenes: deck.scenes.filter((s) => s.group.visible).map((s) => s.key).join(','),
      shopVisible: shopGroup.visible ? 1 : 0,
      pairsWarmed: pairsWarmed ? 1 : 0,
    }),
  };
  if (PERF) (window as unknown as { __tdkPerf: typeof perf }).__tdkPerf = perf;
  const perfWrap = <T,>(bucket: { n: number; total: number; max: number }, fn: () => T): T => {
    if (!PERF) return fn();
    const t0 = performance.now();
    const r = fn();
    const d = performance.now() - t0;
    bucket.n += 1;
    bucket.total += d;
    if (d > bucket.max) bucket.max = d;
    return r;
  };
  function scrollCameraParams(): { box: FocusBox; az: number; pol: number; bg: InstanceType<typeof THREE.Color>; flight: number; flightT: number; endBoxes: FocusBox[] } {
    const unit = scrollP * PHASE_COUNT;
    // Segmen kunci dipilih dengan penjepit ujung: unit di luar
    // kunci pertama/terakhir memakai kunci ujung itu sendiri,
    // bukan segmen pertama-ke-terakhir (yang akan membuat box
    // ujung penerbangan salah dan kamera melompat).
    const segIdx = Math.max(0, Math.min(camKeys.findIndex((k, i) => i < camKeys.length - 1 && unit >= k.u && unit <= camKeys[i + 1].u), camKeys.length - 2));
    const a = unit <= camKeys[0].u ? camKeys[0] : camKeys[segIdx];
    const b = unit <= camKeys[0].u ? camKeys[0] : camKeys[segIdx + 1];
    const segLen = Math.max(b.u - a.u, 0.0001);
    const s = THREE.MathUtils.clamp((unit - a.u) / segLen, 0, 1);
    // Interpolasi Hermite kubik (tangen Catmull-Rom dari kunci
    // tetangga) untuk pusat/ukuran box dan az/pol: kecepatan
    // kamera kontinu melintasi batas kunci. Versi lama memakai
    // smootherstep per segmen yang turunannya nol di SETIAP batas
    // kunci, sehingga kamera berulang kali melambat sampai nyaris
    // berhenti lalu berakselerasi lagi di tiap pergantian segmen —
    // denyut kecepatan itulah yang terbaca sebagai patahan
    // transisi walau frame time rata (laporan Ma 2026-12-21,
    // putaran 4). Kunci dwell yang berimpit pusatnya tetap
    // menghasilkan perlambatan alami lewat tangen kecil.
    const hermite = (get: (k: CamKey) => number): number => {
      const va = get(a);
      const vb = get(b);
      if (a === b) return va;
      const prev = camKeys[Math.max(0, segIdx - 1)];
      const next = camKeys[Math.min(camKeys.length - 1, segIdx + 2)];
      const ma = ((vb - get(prev)) / Math.max(b.u - prev.u, 0.0001)) * segLen;
      const mb = ((get(next) - va) / Math.max(next.u - a.u, 0.0001)) * segLen;
      const s2 = s * s;
      const s3 = s2 * s;
      return (
        (2 * s3 - 3 * s2 + 1) * va +
        (s3 - 2 * s2 + s) * ma +
        (-2 * s3 + 3 * s2) * vb +
        (s3 - s2) * mb
      );
    };
    const t = s;
    bgScratch.lerpColors(a.bg, b.bg, s);
    const box: FocusBox = {
      center: {
        x: hermite((k) => k.box.center.x),
        y: hermite((k) => k.box.center.y),
        z: hermite((k) => k.box.center.z),
      },
      half: {
        x: Math.max(0.2, hermite((k) => k.box.half.x)),
        y: Math.max(0.2, hermite((k) => k.box.half.y)),
        z: Math.max(0.2, hermite((k) => k.box.half.z)),
      },
    };
    // Bias pusat rasional lama (t^a/(t^a+(1-t)^a)) dihapus:
    // turunannya memuncak tajam di tengah penerbangan dan
    // menghidupkan lagi denyut kecepatan yang baru dihilangkan
    // Hermite. Perlambatan di dekat adegan dwell kini datang dari
    // tangen Catmull-Rom kunci dwell itu sendiri (putaran 4).
    // Selama penerbangan antar kunci, box diperlebar mengikuti
    // gabungan kedua box ujung. Sumbu vertikal digabung penuh dalam
    // ruang kamera: puncak dan dasar kedua subjek (huruf TOKO ANDA,
    // puncak totem) tidak pernah keluar pita vertikal saat kamera
    // bergerak. Sumbu horizontal digabung sebagian (65 persen
    // kebutuhan): kamera mundur cukup jauh agar kedua adegan tetap
    // sebagian terlihat di tengah penerbangan (tidak ada frame
    // kosong), tanpa menarik kamera sejauh gabungan penuh yang
    // membuat adegan mungil di potret. Faktor gabungan naik cepat
    // di awal penerbangan dan turun di akhir (jendela smoothstep
    // 12 persen), sehingga di titik tahan box kembali persis box
    // kunci.
    // Jendela gabungan berbentuk lonceng halus sepanjang segmen
    // (naik pada separuh pertama, turun pada separuh kedua):
    // jarak kamera mengikuti penerbangan secara bertahap, bukan
    // melonjak di awal segmen.
    const w = smoother01(t / 0.5) * smoother01((1 - t) / 0.5);
    if (w > 0.001) {
      const azT = a.az + (b.az - a.az) * t;
      const polT = a.pol + (b.pol - a.pol) * t;
      const { right, up } = cameraBasis(azT, polT);
      const camExtent = (end: FocusBox, axisVec: Vec3Like): number =>
        Math.abs(
          (end.center.x - box.center.x) * axisVec.x +
            (end.center.y - box.center.y) * axisVec.y +
            (end.center.z - box.center.z) * axisVec.z,
        ) +
        end.half.x * Math.abs(axisVec.x) +
        end.half.y * Math.abs(axisVec.y) +
        end.half.z * Math.abs(axisVec.z);
      const ownExtent = (axisVec: Vec3Like): number =>
        box.half.x * Math.abs(axisVec.x) +
        box.half.y * Math.abs(axisVec.y) +
        box.half.z * Math.abs(axisVec.z);
      // Vertikal: tinggi adegan ujung itu sendiri (geseran pusat
      // vertikal dan kedalaman saja; geseran horizontal antar
      // adegan tidak dihitung, karena adegan yang sedang keluar
      // bingkai ke samping tidak perlu lagi dijaga puncaknya).
      const camExtentY = (end: FocusBox): number =>
        Math.abs(
          (end.center.y - box.center.y) * up.y +
            (end.center.z - box.center.z) * up.z,
        ) +
        end.half.x * Math.abs(up.x) +
        end.half.y * Math.abs(up.y) +
        end.half.z * Math.abs(up.z);
      const needY = Math.max(camExtentY(a.box), camExtentY(b.box));
      const halfYNeed =
        (needY - (ownExtent(up) - box.half.y * Math.abs(up.y))) / Math.max(Math.abs(up.y), 0.2);
      box.half.y += w * Math.max(halfYNeed - box.half.y, 0);
      // Horizontal: gabungan dari rata-rata bentangan kedua ujung
      // (setara setengah lebar gabungan), agar kebutuhan tidak
      // membengkak saat pusat kamera mendekati adegan tujuan.
      // Faktor gabungan hanya 0,2 (putaran 5): kamera tidak lagi
      // mundur jauh di tengah penerbangan hanya demi menampung
      // kedua adegan sekaligus — pendekatan menyamping seperti itu
      // menyisakan pusat bingkai kosong dengan kedua subjek mungil
      // di tepi. Sebagai gantinya busur azimut di bawah memutar
      // kamera mengorbit, sehingga kedua adegan bertumpuk dalam
      // kedalaman dan subjek tujuan mengisi bingkai.
      const needX = (camExtent(a.box, right) + camExtent(b.box, right)) / 2;
      const halfXNeed =
        (needX - (ownExtent(right) - box.half.x * Math.abs(right.x))) / Math.max(Math.abs(right.x), 0.2);
      box.half.x += w * 0.35 * Math.max(halfXNeed - box.half.x, 0);
    }
    // Busur azimut penerbangan antar adegan (putaran 5): kamera
    // mengorbit menyamping selama penerbangan (sinus terhadap
    // kemajuan segmen, nol di kedua ujung) sehingga adegan asal
    // dan tujuan bertumpuk dalam kedalaman, bukan berjajar
    // menyamping dengan pusat kosong. Amplitudo potret 1,3 rad,
    // lanskap 0,6 rad; adegan interior studio (indeks 3) didekati
    // lebih frontal di lanskap (skala 0,35 masuk, 0,5 keluar)
    // karena kamera akhirnya berada di dalam ruangan. Busur hanya
    // berlaku pada segmen antar box yang dimulai pada kunci lebar
    // fase 4 atau sesudahnya, agar segmen toko awal tidak berubah.
    let az = hermite((k) => k.az);
    if (a.box !== b.box && a.u >= 3.78) {
      // Amplitudo diturunkan (putaran 3): orbit potret 1,3 rad
      // membuat kamera menatap menyamping melintasi celah antar
      // adegan di tengah penerbangan — void hitam dengan bidang
      // tanah melayang, terburuk di penerbangan toko -> adegan
      // pertama (tes bareng 2026-12-19). Orbit sedang + tanah
      // dek kontinu menjaga kedua adegan tetap terbaca.
      const bumpAmp = camera.aspect < 1 ? 0.55 : 0.4;
      // Adegan dinding datar (studio, DAP, huruf timbul, Sagara,
      // branding toko: indeks dek 3,4,5,6,7,9) hanya boleh
      // mengorbit sedikit: busur penuh 1,3 rad membuat huruf
      // dinding terlihat edge-on di tepi kanan saat transisi
      // 11-12 (tes bareng 2026-12-19). Adegan berdiri bebas
      // (custom, bulat, totem, papan, standing) memakai 0,5.
      const flat = (s: number): boolean => s === 3 || s === 4 || s === 5 || s === 6 || s === 7 || s === 9;
      let bumpScale = flat(a.scene) || flat(b.scene) ? 0.2 : 0.5;
      if (camera.aspect >= 1 && (a.scene === 3 || b.scene === 3)) bumpScale *= 0.5;
      // Bentuk busur memakai lonceng w (turunan nol di kedua
      // ujung), bukan sin(pi*s) yang turunannya maksimum tepat di
      // batas segmen: sinus lama menyentakkan kecepatan azimut
      // di awal dan akhir setiap penerbangan (putaran 4).
      az += w * bumpAmp * bumpScale;
    }
    return {
      box,
      az,
      pol: hermite((k) => k.pol),
      bg: bgScratch,
      flight: w,
      flightT: t,
      endBoxes: [a.box, b.box],
    };
  }
  // Visibilitas panggung mengikuti unit: toko tampil sampai unit 4.45,
  // adegan produk dibangun malas saat mendekat dan hanya tampil di
  // sekitar pusat fasenya. Cahaya adegan aktif meramp naik saat fase
  // masuk dan penuh saat dwell.
  // Antrean pembangunan adegan produk: dibangun satu per satu pada
  // irisan idle agar tidak menjadi tugas panjang di dalam frame
  // render. Adegan yang sudah sangat dekat (kurang dari 1,15 unit
  // dari pusat fasenya) dibangun paksa saat itu juga agar kamera
  // tidak pernah tiba di adegan kosong.
  let needsRender = true;
  const buildQueue: StageSceneLike[] = [];
  const queuedKeys = new Set<string>();
  let buildScheduled = false;
  type StageSceneLike = (typeof deck.scenes)[number];
  // Pre-warm GPU per adegan: kompilasi program shader dan unggah
  // buffer geometri + tekstur canvas dilakukan sekali di waktu
  // idle dengan render 1x1 ke render target memakai kamera
  // sementara yang mengarah ke adegan itu. Tanpa ini, frame
  // pertama adegan tampil membayar kompilasi + unggah sekaligus
  // tepat di tengah pergantian scene (lag transisi).
  const warmedKeys = new Set<string>();
  const warmedDoneKeys = new Set<string>();
  let warmTarget: InstanceType<typeof THREE.WebGLRenderTarget> | null = null;
  let warmCamera: InstanceType<typeof THREE.PerspectiveCamera> | null = null;
  function warmScene(s: StageSceneLike): void {
    if (warmedKeys.has(s.key) || contextLost) return;
    warmedKeys.add(s.key);
    idleSlice(() => {
      if (contextLost) return;
      if (!warmTarget) warmTarget = new THREE.WebGLRenderTarget(1, 1);
      if (!warmCamera) warmCamera = new THREE.PerspectiveCamera(55, 1, 0.1, 900);
      const cx = s.focusCenter.x + s.offsetX;
      // Jarak kamera warm dihitung dari ukuran adegan agar seluruh
      // adegan masuk frustum; kamera lama (FOV 38, jarak 22) memotong
      // adegan lebar/tinggi sehingga mesh di luar frustum ter-cull
      // dan unggah buffer/teksturnya baru dibayar saat penerbangan
      // kamera pertama melewatinya (putaran 3).
      const maxHalf = Math.max(s.focusHalf.x, s.focusHalf.y, s.focusHalf.z, 2);
      const warmDist = Math.max(22, (maxHalf / Math.tan((55 * Math.PI) / 360)) * 1.35);
      warmCamera.position.set(cx, s.focusCenter.y + 2, s.focusCenter.z + warmDist);
      warmCamera.lookAt(cx, s.focusCenter.y, s.focusCenter.z);
      const idx = deck.scenes.indexOf(s);
      const prev = idx > 0 ? deck.scenes[idx - 1] : null;
      const next = idx + 1 < deck.scenes.length ? deck.scenes[idx + 1] : null;
      const savedVis = deck.scenes.map((x) => x.group.visible);
      const savedShop = shopGroup.visible;
      // Varian program shader bergantung pada jumlah lampu aktif:
      // konfigurasi dwell (adegan sendiri) dan penerbangan
      // (berpasangan dengan tetangga) menghasilkan varian
      // berbeda. Kompilasi ketiga konfigurasi di waktu idle agar
      // frame penerbangan pertama tidak membayar kompilasi
      // sinkron belasan detik di GPU perangkat lunak / ratusan
      // milidetik di GPU lemah (harness putaran 2).
      const configs: Array<{ scenes: StageSceneLike[]; shop: boolean }> = [
        { scenes: [s], shop: false },
        ...(prev && prev.built ? [{ scenes: [prev, s], shop: false }] : []),
        ...(next && next.built ? [{ scenes: [s, next], shop: false }] : []),
        // Penerbangan toko -> adegan pertama menampilkan toko dan
        // adegan 0 bersamaan (varian lampu gabungan).
        ...(idx === 0 ? [{ scenes: [s], shop: true }] : []),
      ];
      const finish = (): void => {
        warmedDoneKeys.add(s.key);
        deck.scenes.forEach((x, i) => {
          x.group.visible = savedVis[i];
        });
        shopGroup.visible = savedShop;
        // Pulihkan frustum culling yang dimatikan selama warm.
        scene.traverse((o) => {
          const m = o as { frustumCulled?: boolean; userData: Record<string, unknown> };
          if (m.userData.__warmNoCull) {
            m.frustumCulled = true;
            delete m.userData.__warmNoCull;
          }
        });
        updateStage(scrollP * PHASE_COUNT);
        needsRender = true;
      };
      const runConfig = (ci: number): void => {
        if (ci >= configs.length || contextLost) {
          finish();
          return;
        }
        deck.scenes.forEach((x) => {
          x.group.visible = configs[ci].scenes.includes(x);
        });
        shopGroup.visible = configs[ci].shop;
        // Matikan frustum culling selama render warm: mesh yang
        // ter-cull tidak mengunggah buffer geometri/teksturnya,
        // dan unggah itu mendarat tepat di frame penerbangan
        // pertama yang melihatnya (putaran 3).
        scene.traverse((o) => {
          const m = o as { frustumCulled?: boolean; userData: Record<string, unknown> };
          if (m.frustumCulled) {
            m.frustumCulled = false;
            m.userData.__warmNoCull = true;
          }
        });
        const renderWarm = (): void => {
          renderer.setRenderTarget(warmTarget);
          renderer.render(scene, warmCamera!);
          renderer.setRenderTarget(null);
          // Kompilasi program bloom sekali di waktu idle ini
          // (putaran realistis): render composer pertama membayar
          // kompilasi shader post-processing; segera timpa dengan
          // frame normal dalam tugas yang sama agar tidak ada
          // kedipan tampilan warm ke layar.
          if (composer && !composerWarmed) {
            composerWarmed = true;
            try {
              composer.render();
            } catch {
              composer = null;
            }
            positionCamera();
            renderOnce();
          }
          runConfig(ci + 1);
        };
        if (typeof renderer.compileAsync === 'function') {
          void renderer.compileAsync(scene, warmCamera!).then(renderWarm).catch(renderWarm);
        } else {
          renderWarm();
        }
      };
      runConfig(0);
    });
  }
  function scheduleBuilds(): void {
    if (buildScheduled) return;
    buildScheduled = true;
    idleSlice(() => {
      buildScheduled = false;
      const s = buildQueue.shift();
      if (!s) return;
      void Promise.resolve(s.build()).then(() => {
        needsRender = true;
        warmScene(s);
        maybeWarmAllPairs();
        if (buildQueue.length > 0) scheduleBuilds();
      });
    });
  }
  function queueBuild(s: StageSceneLike): void {
    if (s.built || queuedKeys.has(s.key)) return;
    queuedKeys.add(s.key);
    buildQueue.push(s);
    scheduleBuilds();
  }
  // Bangun satu adegan antrean pada frame dwell (scroll menetap):
  // anggaran frame sedang bebas, jadi biaya buildInto tidak
  // bertabrakan dengan penerbangan kamera.
  function buildOneQueued(): void {
    const s = buildQueue.shift();
    if (!s) return;
    void Promise.resolve(s.build()).then(() => {
      needsRender = true;
      warmScene(s);
      maybeWarmAllPairs();
    });
  }
  // Asuransi varian program (putaran 4): sesudah seluruh dek
  // terbangun, render sekali lagi setiap pasangan adegan
  // bersebelahan (+ toko dengan adegan pertama) di waktu idle.
  // Konfigurasi pasangan pada warmScene hanya berjalan bila
  // tetangga sudah terbangun saat adegan itu di-warm; urutan
  // pembangunan yang berubah (scroll naik lebih dulu, konteks
  // pulih) bisa menyisakan varian lampu pasangan yang belum
  // terkompilasi, dan kompilasinya mendarat di frame
  // penerbangan pertama pasangan itu.
  let pairsWarmed = false;
  function maybeWarmAllPairs(): void {
    if (pairsWarmed || contextLost) return;
    if (!deck.scenes.every((s) => s.built)) return;
    pairsWarmed = true;
    idleSlice(() => {
      if (contextLost) return;
      if (!warmTarget) warmTarget = new THREE.WebGLRenderTarget(1, 1);
      if (!warmCamera) warmCamera = new THREE.PerspectiveCamera(55, 1, 0.1, 900);
      const savedVis = deck.scenes.map((x) => x.group.visible);
      const savedShop = shopGroup.visible;
      const pairConfigs: Array<{ scenes: StageSceneLike[]; shop: boolean }> = [
        { scenes: [deck.scenes[0]], shop: true },
      ];
      for (let i = 0; i + 1 < deck.scenes.length; i += 1) {
        pairConfigs.push({ scenes: [deck.scenes[i], deck.scenes[i + 1]], shop: false });
      }
      const runPair = (ci: number): void => {
        if (ci >= pairConfigs.length || contextLost) {
          deck.scenes.forEach((x, i) => {
            x.group.visible = savedVis[i];
          });
          shopGroup.visible = savedShop;
          scene.traverse((o) => {
            const m = o as { frustumCulled?: boolean; userData: Record<string, unknown> };
            if (m.userData.__warmNoCull) {
              m.frustumCulled = true;
              delete m.userData.__warmNoCull;
            }
          });
          updateStage(scrollP * PHASE_COUNT);
          needsRender = true;
          return;
        }
        const cfg = pairConfigs[ci];
        deck.scenes.forEach((x) => {
          x.group.visible = cfg.scenes.includes(x);
        });
        shopGroup.visible = cfg.shop;
        scene.traverse((o) => {
          const m = o as { frustumCulled?: boolean; userData: Record<string, unknown> };
          if (m.frustumCulled) {
            m.frustumCulled = false;
            m.userData.__warmNoCull = true;
          }
        });
        const renderWarm = (): void => {
          renderer.setRenderTarget(warmTarget);
          renderer.render(scene, warmCamera!);
          renderer.setRenderTarget(null);
          runPair(ci + 1);
        };
        if (typeof renderer.compileAsync === 'function') {
          void renderer.compileAsync(scene, warmCamera!).then(renderWarm).catch(renderWarm);
        } else {
          renderWarm();
        }
      };
      runPair(0);
    });
  }

  function updateStage(unit: number): void {
    // Toko tetap tampil sampai kamera benar-benar tiba di adegan
    // produk pertama (neon box custom Duren Story, kunci c-0.15 = 4.35,
    // dwell penuh sesudahnya), agar penerbangan dari toko ke adegan
    // pertama itu tidak meninggalkan frame kosong.
    shopGroup.visible = unit < 4.55 || (!deck.scenes[0].built && unit < 5.6);
    deck.group.visible = true;
    deck.scenes.forEach((s, i) => {
      const c = 4.5 + i;
      const dist = Math.abs(unit - c);
      // Bangun jauh lebih awal (4,6 unit dari pusat fase, dua arah
      // scroll) lewat antrean idle/dwell, dan tampilkan selama
      // penerbangan masuk maupun keluar (1.7 unit), jadi adegan
      // tujuan sudah terlihat sebelum kamera meninggalkan adegan
      // sebelumnya. Seluruh dek juga diantrekan sejak adegan toko
      // pertama tampil (lihat enqueueAllScenes), sehingga pada
      // scroll normal semua adegan selesai dibangun dan ter-warm
      // sebelum kameranya tiba.
      if (dist < 5) s.prefetch();
      if (dist < 4.6) queueBuild(s);
      if (dist < 1.15 && !s.built) {
        queuedKeys.add(s.key);
        void Promise.resolve(s.build()).then(() => {
          needsRender = true;
          warmScene(s);
        });
      }
      // Adegan sebelumnya tetap tampil selama adegan tujuan belum
      // selesai dibangun, agar kamera tidak pernah tiba di ruang
      // kosong berlatar polos.
      const nextUnbuilt = i + 1 < deck.scenes.length && !deck.scenes[i + 1].built && unit > c + 0.5 && unit < c + 2.2;
      // Jendela tampil dipersempit 1,7 -> 0,8 unit (putaran 2):
      // jendela lama membuat 3-4 adegan tampil bersamaan di titik
      // tengah penerbangan, dan lampu tiap adegan (3-4 per adegan)
      // ikut masuk shader semua material MeshStandardMaterial —
      // biaya fragmen steady-state terbesar di GPU lemah. 0,8
      // cukup: selama penerbangan kedua ujung berjarak <=0,7 dari
      // unit berjalan, saat dwell hanya adegan fase itu sendiri.
      s.group.visible = dist < 0.8 || nextUnbuilt;
      if (s.group.visible) {
        perfWrap(perf.applyState, () => s.applyState(THREE.MathUtils.clamp((unit - (c - 0.45)) / 0.45, 0, 1)));
      }
    });
  }
  function showShopOnly(): void {
    shopGroup.visible = true;
    deck.group.visible = false;
    if (scene.background instanceof THREE.Color) scene.background.copy(SHOP_BG);
    if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(SHOP_BG);
  }
  let zoomT = 0;
  let zoomStart = 0;
  let zoomDuration = 1400;
  let zoomResolve: (() => void) | null = null;
  let baseAz = 0.16;
  let basePol = 1.32;
  let parAz = 0;
  let parPol = 0;
  let az = baseAz;
  let pol = basePol;

  function easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  // Box subjek fase terdekat pada unit tertentu: subjek yang wajib
  // terlihat di bingkai. Dipakai pengaman framing di placeCamera.
  function subjectBoxForUnit(unit: number): FocusBox {
    if (unit < 2.7) return unit < 1.7 ? wideBox : zoomBox;
    if (unit < 3.7) return closeBox;
    if (unit < 4.1) return wideBox;
    let best = deck.scenes[0];
    let bestD = Number.POSITIVE_INFINITY;
    deck.scenes.forEach((s, i) => {
      const d = Math.abs(unit - (4.5 + i));
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    });
    return {
      center: { x: best.focusCenter.x + best.offsetX, y: best.focusCenter.y, z: best.focusCenter.z },
      half: best.focusHalf,
    };
  }

  // Proyeksi box ke NDC untuk pengaman: mengembalikan AABB layar dan
  // NDC pusat box pada kamera kandidat.
  interface ProjBasis {
    right: Vec3Like;
    up: Vec3Like;
    toward: Vec3Like;
    tanHalf: number;
  }
  interface BoxProj {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
    centerX: number;
    centerY: number;
    minDepth: number;
    centerDepth: number;
  }
  // Proyeksi box ke NDC tanpa alokasi: basis kamera dihitung sekali
  // per placeCamera dan sudut box diloop skalar. Jalur ini dipanggil
  // ribuan kali per frame oleh pengaman + optimizer penerbangan;
  // versi lama mengalokasikan array sudut, objek rel, dan basis baru
  // pada setiap panggilan, yang menjadi beban GC utama saat
  // pergantian scene (lag transisi, laporan Ma 2026-12-18).
  function projectBoxNdc(
    subject: FocusBox,
    box: FocusBox,
    basis: ProjBasis,
    distance: number,
    shiftY: number,
    out: BoxProj,
  ): BoxProj {
    const { right, up, toward, tanHalf } = basis;
    const tgtX = box.center.x + up.x * shiftY;
    const tgtY = box.center.y + up.y * shiftY;
    const tgtZ = box.center.z + up.z * shiftY;
    const invTanAspect = 1 / (tanHalf * camera.aspect);
    const invTan = 1 / tanHalf;
    let minX = Number.POSITIVE_INFINITY;
    let maxX = Number.NEGATIVE_INFINITY;
    let minY = Number.POSITIVE_INFINITY;
    let maxY = Number.NEGATIVE_INFINITY;
    let minDepth = Number.POSITIVE_INFINITY;
    const sc = subject.center;
    const sh = subject.half;
    for (let i = 0; i < 8; i += 1) {
      const px = sc.x + (i & 1 ? sh.x : -sh.x);
      const py = sc.y + (i & 2 ? sh.y : -sh.y);
      const pz = sc.z + (i & 4 ? sh.z : -sh.z);
      const relX = px - tgtX;
      const relY = py - tgtY;
      const relZ = pz - tgtZ;
      const cx = relX * right.x + relY * right.y + relZ * right.z;
      const cy = relX * up.x + relY * up.y + relZ * up.z;
      const depth = distance - (relX * toward.x + relY * toward.y + relZ * toward.z);
      const invDepth = 1 / depth;
      const nx = cx * invDepth * invTanAspect;
      const ny = cy * invDepth * invTan;
      if (nx < minX) minX = nx;
      if (nx > maxX) maxX = nx;
      if (ny < minY) minY = ny;
      if (ny > maxY) maxY = ny;
      if (depth < minDepth) minDepth = depth;
    }
    const relX = sc.x - tgtX;
    const relY = sc.y - tgtY;
    const relZ = sc.z - tgtZ;
    const cDepth = distance - (relX * toward.x + relY * toward.y + relZ * toward.z);
    const invCDepth = 1 / cDepth;
    out.minX = minX;
    out.maxX = maxX;
    out.minY = minY;
    out.maxY = maxY;
    out.centerX = (relX * right.x + relY * right.y + relZ * right.z) * invCDepth * invTanAspect;
    out.centerY = (relX * up.x + relY * up.y + relZ * up.z) * invCDepth * invTan;
    out.minDepth = minDepth;
    out.centerDepth = cDepth;
    return out;
  }

  // Cakupan layar subjek: luas AABB terproyeksi yang terpotong
  // viewport, sebagai fraksi luas viewport. Dipakai optimasi
  // framing penerbangan (putaran 5) untuk memastikan subjek fase
  // yang sedang tampil selalu mengisi bingkai secara substansial.
  // Bila sebagian sudut box berada di belakang bidang kamera
  // (subjek sangat dekat), AABB sudut tidak valid; cakupan
  // diperkirakan dari bentangan box pada kedalaman pusatnya.
  function coverageOfProj(subject: FocusBox, p: BoxProj, basis: ProjBasis): number {
    const clipped = (minX: number, maxX: number, minY: number, maxY: number): number => {
      const w = Math.max(Math.min(maxX, 1) - Math.max(minX, -1), 0);
      const h = Math.max(Math.min(maxY, 1) - Math.max(minY, -1), 0);
      return (w * h) / 4;
    };
    if (p.minDepth > 1) return clipped(p.minX, p.maxX, p.minY, p.maxY);
    if (p.centerDepth <= 0.5) return 0;
    const { right, up, tanHalf } = basis;
    const extR =
      subject.half.x * Math.abs(right.x) + subject.half.y * Math.abs(right.y) + subject.half.z * Math.abs(right.z);
    const extU =
      subject.half.x * Math.abs(up.x) + subject.half.y * Math.abs(up.y) + subject.half.z * Math.abs(up.z);
    const hw = extR / (p.centerDepth * tanHalf * camera.aspect);
    const hh = extU / (p.centerDepth * tanHalf);
    return clipped(p.centerX - hw, p.centerX + hw, p.centerY - hh, p.centerY + hh);
  }

  // Jarak kamera ter-render dihaluskan dengan peredaman: jarak
  // hasil perhitungan (framing + pengaman) adalah fungsi curam
  // dari unit selama penerbangan antar adegan, dan langkah
  // pelebaran pengaman bersifat diskret. Peredaman jarak dan
  // shiftY membuat perubahan per frame kontinu (tanpa undakan),
  // sementara nilai akhirnya tetap persis hasil perhitungan.
  // snapCamera memaksa lompat langsung pada jalur pemulihan dan
  // reduced-motion agar canvas tidak membeku di jarak lama.
  let frameDt = 1 / 60;
  let smoothR = 0;
  let smoothShiftY = 0;
  let smoothBoxCenter = { x: 0, y: 0, z: 0 };
  let smoothBoxHalf = { x: 1, y: 1, z: 1 };
  let smoothInit = false;
  let snapCamera = true;
  // Cache pilihan optimizer penerbangan: pilihan (shift, skala,
  // pengali jarak) berubah lambat sepanjang penerbangan dan jarak
  // kamera sendiri sudah diperedam, jadi pencarian penuh cukup
  // diulang bila unit bergerak >0,01 dari pencarian terakhir.
  // Frame di antaranya memakai pilihan tersimpan (satu finalize).
  const optCache = { unit: -1, shift: 0, f: 1, rMul: 1, aspectSign: 0 };

  function placeCamera(boxIn: FocusBox, effAz: number, effPol: number, band: Band, endBoxes?: FocusBox[], flightT = 0): void {
    const box: FocusBox = {
      center: { ...boxIn.center },
      half: { ...boxIn.half },
    };
    // Basis kamera dihitung sekali per placeCamera dan dipakai
    // framing, pengaman, finalisasi, optimizer, dan target.
    const basis: ProjBasis = {
      ...cameraBasis(effAz, effPol),
      tanHalf: Math.tan((camera.fov * Math.PI) / 360),
    };
    const fr0 = framingFor(box, basis, band);
    let r = fr0.distance;
    let shiftY = fr0.shiftY;
    // Pengaman subjek dalam bingkai: pada unit antara (penerbangan
    // antar kunci) box interpolasi bisa menatap ruang kosong di
    // antara dua adegan, terutama di potret. Proyeksikan box subjek
    // fase terdekat dan kedua box ujung penerbangan; bila pusat
    // salah satunya di luar frustum atau AABB-nya tidak beririsan
    // dengan layar, lebarkan box fokus (kamera mundur) dan hitung
    // ulang sampai semua subjek masuk bingkai. framingFor menjamin
    // box fokus sendiri selalu di dalam pita, jadi pengaman ini
    // hanya bekerja saat subjek menyimpang dari box interpolasi.
    if (scrollMode) {
      // Subjek terdekat wajib berpusat di dalam frustum; box ujung
      // penerbangan cukup beririsan dengan layar (adegan jauh boleh
      // masuk dari tepi), agar kamera tidak dipaksa mundur sampai
      // kedua adegan mungil di tepi bingkai.
      const nearest = subjectBoxForUnit(scrollP * PHASE_COUNT);
      const ends = endBoxes ?? [];
      const projScratch: BoxProj = {
        minX: 0, maxX: 0, minY: 0, maxY: 0, centerX: 0, centerY: 0, minDepth: 0, centerDepth: 0,
      };
      const projEnd: BoxProj = {
        minX: 0, maxX: 0, minY: 0, maxY: 0, centerX: 0, centerY: 0, minDepth: 0, centerDepth: 0,
      };
      // Faktor pelebaran dicari dengan pencarian biner (putaran
      // 4): iterasi lama mengalikan half x1,18 per langkah, dan
      // jumlah langkah yang berubah antar frame membuat jarak
      // kamera berundak — turunan jalur kamera terhadap unit
      // melonjak di titik perubahan langkah. Faktor kontinu
      // membuat jarak berubah mulus mengikuti unit.
      const flightBell = smoother01(flightT / 0.5) * smoother01((1 - flightT) / 0.5);
      const tolX = 0.9 + 2.4 * flightBell;
      const tolY = 1.05 + 1.6 * flightBell;
      const guardPasses = (factor: number): { ok: boolean; r: number; shiftY: number } => {
        const trial: FocusBox = {
          center: box.center,
          half: { x: baseHalf0.x * factor, y: baseHalf0.y * factor, z: box.half.z },
        };
        const fr = framingFor(trial, basis, band);
        // Kedua ujung diperiksa dengan toleransi yang melonggar
        // mengikuti jarak unitnya (putaran 4): subjek tunggal
        // "terdekat" berganti di tengah penerbangan dan syarat
        // yang berganti subjek membuat faktor pelebaran
        // melonjak di titik ganti.
        const twoEnds = ends.length === 2 && ends[0] !== ends[1];
        let nearestOk: boolean;
        if (twoEnds) {
          const checkEnd = (e: FocusBox, dist: number): boolean => {
            const p = projectBoxNdc(e, trial, basis, fr.distance, fr.shiftY, projScratch);
            const tX = tolX + 8 * dist * dist;
            const tY = tolY + 4 * dist * dist;
            const centered = Math.abs(p.centerX) <= tX && p.centerY >= -tY && p.centerY <= tY;
            const intersects = p.maxX >= -1 && p.minX <= 1 && p.maxY >= -1 && p.minY <= 1;
            return centered && (dist > 0.55 || intersects);
          };
          nearestOk = checkEnd(ends[0], flightT) && checkEnd(ends[1], 1 - flightT);
        } else {
          const pn = projectBoxNdc(nearest, trial, basis, fr.distance, fr.shiftY, projScratch);
          nearestOk =
            pn.maxX >= -1 && pn.minX <= 1 && pn.maxY >= -1 && pn.minY <= 1 &&
            Math.abs(pn.centerX) <= tolX && pn.centerY >= -tolY && pn.centerY <= tolY;
        }
        let endsOk = true;
        for (let idx = 0; idx < ends.length; idx += 1) {
          const margin =
            idx === 0
              ? smooth01((flightT - 0.4) / 0.3) * 9
              : (1 - smooth01((flightT - 0.3) / 0.3)) * 9;
          const p = projectBoxNdc(ends[idx], trial, basis, fr.distance, fr.shiftY, projEnd);
          if (
            !(
              p.maxX >= -1 - margin && p.minX <= 1 + margin &&
              p.maxY >= -1 - margin && p.minY <= 1 + margin
            )
          ) {
            endsOk = false;
            break;
          }
        }
        return { ok: nearestOk && endsOk, r: fr.distance, shiftY: fr.shiftY };
      };
      const baseHalf0 = { x: box.half.x, y: box.half.y };
      const firstTry = guardPasses(1);
      if (!firstTry.ok) {
        let lo = 1;
        let hi = 6;
        let best = guardPasses(hi);
        for (let i = 0; i < 12; i += 1) {
          const mid = (lo + hi) / 2;
          const res = guardPasses(mid);
          if (res.ok) {
            hi = mid;
            best = res;
          } else {
            lo = mid;
          }
        }
        // Jaring pengaman bila predikat tidak monoton sempurna.
        let factor = hi;
        let guard = best;
        for (let i = 0; i < 4 && !guard.ok; i += 1) {
          factor *= 1.15;
          guard = guardPasses(factor);
        }
        box.half.x = baseHalf0.x * factor;
        box.half.y = baseHalf0.y * factor;
        r = guard.r;
        shiftY = guard.shiftY;
      }
      // Finalisasi kandidat framing (putaran 5): kamera tidak
      // boleh berada di dalam box adegan yang diperluas (geometri
      // adegan melampaui box fokusnya) dan subjek fase tidak boleh
      // terpotong bidang dekat kamera; jarak digeser keluar
      // sepanjang sinar pandang sampai keduanya terpenuhi. Skor
      // kandidat adalah cakupan layar subjek fase terdekat
      // ditambah sebagian kecil cakupan gabungan kedua ujung.
      const unit = scrollP * PHASE_COUNT;
      const upV = basis.up;
      const toward = basis.toward;
      const endsPlus: FocusBox[] = [...ends, nearest];
      const finalize = (
        trialBox: FocusBox,
        trialR: number,
        trialShift: number,
      ): { r: number; shiftY: number; score: number; valid: boolean } => {
        const tgtX = trialBox.center.x + upV.x * trialShift;
        const tgtY = trialBox.center.y + upV.y * trialShift;
        const tgtZ = trialBox.center.z + upV.z * trialShift;
        const inside = (rr: number): boolean => {
          const posX = tgtX + rr * toward.x;
          const posY = tgtY + rr * toward.y;
          const posZ = tgtZ + rr * toward.z;
          for (const e of endsPlus) {
            if (
              Math.abs(posX - e.center.x) < e.half.x + 2.6 &&
              Math.abs(posZ - e.center.z) < e.half.z + 2.6 &&
              posY < e.center.y + e.half.y + 1.6 &&
              posY > e.center.y - e.half.y - 2.6
            ) {
              return true;
            }
          }
          return false;
        };
        // Dorongan keluar dibuat kontinu (putaran 4): langkah
        // x1,18/x1,15 lama membuat jarak akhir berundak antar
        // frame. inside() dicari batasnya dengan pencarian
        // biner; syarat kedalaman minimum diselesaikan analitik
        // (minDepth bergeser 1:1 dengan rr).
        let rr = trialR;
        if (inside(rr)) {
          let lo = rr;
          let hi = rr * 4;
          for (let i = 0; i < 12; i += 1) {
            const mid = (lo + hi) / 2;
            if (inside(mid)) lo = mid;
            else hi = mid;
          }
          rr = hi;
          for (let i = 0; i < 6 && inside(rr); i += 1) rr *= 1.1;
        }
        const depthOf = (e: FocusBox): number =>
          projectBoxNdc(e, trialBox, basis, rr, trialShift, projScratch).minDepth;
        const depthNow = Math.min(...endsPlus.map(depthOf));
        if (depthNow < 1) rr += 1 - depthNow;
        // Skor cakupan dibaurkan antar kedua ujung penerbangan
        // (putaran 4): subjek "terdekat" berganti tepat di
        // tengah penerbangan (unit c+0,5), dan skor yang
        // berganti subjek seketika menggeser parameter optimizer
        // — turunan jalur kamera memuncak persis di titik ganti
        // itu. Bobot w bergerak mulus melintasi tengah
        // penerbangan sehingga skor, penalti, dan validitas
        // kontinu terhadap unit.
        const twoEnds = ends.length === 2 && ends[0] !== ends[1];
        const wBlend = twoEnds ? smooth01((flightT - 0.3) / 0.4) : 0;
        const pnA = projectBoxNdc(twoEnds ? ends[0] : nearest, trialBox, basis, rr, trialShift, projScratch);
        const aCX = pnA.centerX;
        const aCY = pnA.centerY;
        const aMaxY = pnA.maxY;
        const aMinY = pnA.minY;
        const aDepth = pnA.centerDepth;
        const aCov = coverageOfProj(twoEnds ? ends[0] : nearest, pnA, basis);
        let pnCenterX = aCX;
        let pnCenterY = aCY;
        let pnMaxY = aMaxY;
        let pnMinY = aMinY;
        let pnCenterDepth = aDepth;
        let phaseCov = aCov;
        let cov = 0;
        let anyIntersects = false;
        for (const e of ends) {
          const pe = projectBoxNdc(e, trialBox, basis, rr, trialShift, projEnd);
          cov += coverageOfProj(e, pe, basis);
          if (pe.maxX >= -1 && pe.minX <= 1 && pe.maxY >= -1 && pe.minY <= 1) anyIntersects = true;
        }
        if (twoEnds) {
          const pnB = projectBoxNdc(ends[1], trialBox, basis, rr, trialShift, projScratch);
          const bCov = coverageOfProj(ends[1], pnB, basis);
          phaseCov = (1 - wBlend) * aCov + wBlend * bCov;
          pnCenterX = (1 - wBlend) * aCX + wBlend * pnB.centerX;
          pnCenterY = (1 - wBlend) * aCY + wBlend * pnB.centerY;
          pnMaxY = Math.max(aMaxY, pnB.maxY);
          pnMinY = Math.min(aMinY, pnB.minY);
          pnCenterDepth = Math.min(aDepth, pnB.centerDepth);
        }
        const valid =
          pnCenterDepth >= 1 &&
          anyIntersects &&
          pnMaxY <= 1.5 &&
          pnMinY >= -1.5 &&
          !inside(rr);
        // Penalti keterpusatan: cakupan besar di tepi bingkai
        // (subjek terpotong di sisi layar) tidak sebaik subjek
        // yang sama besar di dekat pusat. Tanpa penalti ini
        // optimizer memilih framing tepi pada titik tengah
        // penerbangan dan pusat bingkai tetap terasa kosong.
        const centerPen =
          1.5 *
          (Math.max(0, Math.abs(pnCenterX) - 0.35) +
            0.5 * Math.max(0, Math.abs(pnCenterY - (camera.aspect < 1 ? 0.31 : 0)) - 0.55));
        return { r: rr, shiftY: trialShift, score: phaseCov + 0.05 * cov - centerPen, valid };
      };
      const baseFin = finalize(box, r, shiftY);
      r = baseFin.r;
      shiftY = baseFin.shiftY;
      // Optimasi cakupan penerbangan: pada segmen antar adegan,
      // cari kombinasi geseran pusat sepanjang sumbu segmen,
      // skala box, dan pengali jarak yang memaksimalkan cakupan
      // subjek fase, dengan penalti kecil terhadap penyimpangan
      // dari framing dasar agar pilihan tidak melompat antar
      // frame. Ini yang menjamin subjek yang sedang tampil
      // (sesuai penghitung fase) selalu substansial di bingkai,
      // termasuk tepat sebelum dan sesudah batas fase.
      if (
        unit >= 3.9 &&
        flightT > 0.12 &&
        flightT < 0.88 &&
        ends.length === 2 &&
        ends[0] !== ends[1]
      ) {
        const seg = {
          x: ends[1].center.x - ends[0].center.x,
          y: ends[1].center.y - ends[0].center.y,
          z: ends[1].center.z - ends[0].center.z,
        };
        const segLen = Math.hypot(seg.x, seg.y, seg.z) || 1;
        const baseCenter = { ...box.center };
        const baseHalf = { ...box.half };
        // Evaluasi kandidat murni (tanpa efek samping): hasil
        // blend softmax di bawah membutuhkan skor semua kandidat
        // sebelum satu pun diterapkan.
        const evalTrial = (
          shift: number,
          f: number,
          rMul: number,
        ): { score: number; valid: boolean; box: FocusBox; r: number; shiftY: number } => {
          const trial: FocusBox = {
            center: {
              x: baseCenter.x + (seg.x / segLen) * shift,
              y: baseCenter.y + (seg.y / segLen) * shift,
              z: baseCenter.z + (seg.z / segLen) * shift,
            },
            half: { x: baseHalf.x * f, y: baseHalf.y * f, z: baseHalf.z },
          };
          const fr = framingFor(trial, basis, band);
          const fin = finalize(trial, fr.distance * rMul, fr.shiftY);
          if (!fin.valid) {
            return { score: Number.NEGATIVE_INFINITY, valid: false, box: trial, r: fin.r, shiftY: fin.shiftY };
          }
          const score =
            fin.score -
            0.0015 * Math.abs(shift) -
            0.008 * Math.abs(Math.log(f)) -
            0.01 * Math.abs(Math.log(rMul));
          return { score, valid: true, box: trial, r: fin.r, shiftY: fin.shiftY };
        };
        const aspectSign = camera.aspect < 1 ? -1 : 1;
        const cacheFresh =
          Math.abs(unit - optCache.unit) < 0.02 && optCache.aspectSign === aspectSign;
        if (cacheFresh) {
          const res = evalTrial(optCache.shift, optCache.f, optCache.rMul);
          if (res.valid && res.score > (baseFin.valid ? baseFin.score : Number.NEGATIVE_INFINITY)) {
            box.center = res.box.center;
            box.half = res.box.half;
            r = res.r;
            shiftY = res.shiftY;
          }
        } else {
          // Blend softmax (putaran 4): parameter optimizer adalah
          // rata-rata tertimbang skor dari seluruh kandidat grid,
          // bukan pemenang tunggal. Skor kandidat berubah kontinu
          // mengikuti unit, jadi parameter hasil blend juga
          // kontinu — tidak ada lagi pergantian pilihan diskret
          // yang menggeser pusat box/jarak seketika di tengah
          // penerbangan (sumber turunan jalur kamera yang
          // melonjak). Kandidat lama ikut dievaluasi agar blend
          // tidak melompat saat grid bergeser.
          type Cand = { shift: number; f: number; rMul: number; score: number };
          const cands: Cand[] = [];
          const consider = (shift: number, f: number, rMul: number): void => {
            const res = evalTrial(shift, f, rMul);
            if (res.valid) cands.push({ shift, f, rMul, score: res.score });
          };
          if (optCache.aspectSign === aspectSign) consider(optCache.shift, optCache.f, optCache.rMul);
          for (const shift of [-8, -4, 0, 4, 8]) {
            for (const f of [0.75, 0.95, 1.15, 1.35]) consider(shift, f, 1.15);
          }
          let coarseShift = 0;
          let coarseF = 1;
          let coarseBest = Number.NEGATIVE_INFINITY;
          for (const c of cands) {
            if (c.score > coarseBest) {
              coarseBest = c.score;
              coarseShift = c.shift;
              coarseF = c.f;
            }
          }
          for (const rMul of [0.95, 1.45]) consider(coarseShift, coarseF, rMul);
          const baseScore = baseFin.valid ? baseFin.score : Number.NEGATIVE_INFINITY;
          if (cands.length > 0) {
            const maxScore = Math.max(...cands.map((c) => c.score));
            if (maxScore > baseScore) {
              const tau = 0.04;
              let wSum = 0;
              let bShift = 0;
              let bF = 0;
              let bRMul = 0;
              for (const c of cands) {
                const w = Math.exp((c.score - maxScore) / tau);
                wSum += w;
                bShift += w * c.shift;
                bF += w * c.f;
                bRMul += w * c.rMul;
              }
              bShift /= wSum;
              bF /= wSum;
              bRMul /= wSum;
              // Pengaruh optimizer difade di tepi rentang aktif
              // agar menyala/mati-nya tidak menggeser parameter
              // seketika di flightT 0,12/0,88.
              const fade =
                smoother01((flightT - 0.12) / 0.1) * smoother01((0.88 - flightT) / 0.1);
              bShift *= fade;
              bF = 1 + (bF - 1) * fade;
              bRMul = 1 + (bRMul - 1) * fade;
              const res = evalTrial(bShift, bF, bRMul);
              if (res.valid && res.score > baseScore) {
                box.center = res.box.center;
                box.half = res.box.half;
                r = res.r;
                shiftY = res.shiftY;
                optCache.shift = bShift;
                optCache.f = bF;
                optCache.rMul = bRMul;
              } else {
                optCache.shift = 0;
                optCache.f = 1;
                optCache.rMul = 1;
              }
            } else {
              optCache.shift = 0;
              optCache.f = 1;
              optCache.rMul = 1;
            }
          }
          optCache.unit = unit;
          optCache.aspectSign = aspectSign;
        }
      }
    }
    if (scrollMode) {
      if (!smoothInit || snapCamera || reduced) {
        smoothR = r;
        smoothShiftY = shiftY;
        smoothBoxCenter = { ...box.center };
        smoothBoxHalf = { ...box.half };
        smoothInit = true;
        snapCamera = false;
      } else {
        smoothR = THREE.MathUtils.damp(smoothR, r, 12, frameDt);
        smoothShiftY = THREE.MathUtils.damp(smoothShiftY, shiftY, 12, frameDt);
        if (Math.abs(r - smoothR) < 0.01) smoothR = r;
        if (Math.abs(shiftY - smoothShiftY) < 0.005) smoothShiftY = shiftY;
        // Pusat dan ukuran box ikut diperedam (putaran 4): pilihan
        // optimizer dan langkah pelebaran pengaman bersifat
        // diskret, dan target kamera diturunkan langsung dari
        // pusat box — tanpa peredaman ini, pergantian pilihan
        // optimizer menggeser target seketika dan kamera
        // menyentak walau jaraknya sudah diperedam. Lambda lebih
        // tinggi dari jarak agar framing tidak tertinggal.
        const dampBox = (cur: number, tgt: number): number => {
          const v = THREE.MathUtils.damp(cur, tgt, 16, frameDt);
          return Math.abs(tgt - v) < 0.002 ? tgt : v;
        };
        smoothBoxCenter.x = dampBox(smoothBoxCenter.x, box.center.x);
        smoothBoxCenter.y = dampBox(smoothBoxCenter.y, box.center.y);
        smoothBoxCenter.z = dampBox(smoothBoxCenter.z, box.center.z);
        smoothBoxHalf.x = dampBox(smoothBoxHalf.x, box.half.x);
        smoothBoxHalf.y = dampBox(smoothBoxHalf.y, box.half.y);
        smoothBoxHalf.z = dampBox(smoothBoxHalf.z, box.half.z);
      }
      r = smoothR;
      shiftY = smoothShiftY;
      box.center = { ...smoothBoxCenter };
      box.half = { ...smoothBoxHalf };
    }
    // Kabut mengikuti jarak kamera agar fasad tidak tenggelam kabut
    // saat radius portrait menjauh.
    if (scene.fog instanceof THREE.Fog) {
      // Kabut jauh diperpanjang agar adegan tujuan tetap terlihat
      // selama penerbangan antar adegan (jarak antar adegan 36
      // satuan, radius penerbangan bisa mencapai sekitar 30).
      scene.fog.near = r + 8;
      scene.fog.far = r + 70;
    }
    // Target digeser sepanjang sumbu up kamera sebesar shiftY:
    // di potret shiftY negatif, target turun dan subjek terproyeksi
    // di pita atas viewport di atas panel caption.
    const up = basis.up;
    target.set(
      box.center.x + up.x * shiftY,
      box.center.y + up.y * shiftY,
      box.center.z + up.z * shiftY,
    );
    const sinPol = Math.sin(effPol);
    camera.position.set(
      target.x + r * sinPol * Math.sin(effAz),
      target.y + r * Math.cos(effPol),
      target.z + r * sinPol * Math.cos(effAz),
    );
    camera.lookAt(target);
  }

  function positionCamera(): void {
    if (scrollMode) {
      const k = perfWrap(perf.cameraParams, () => scrollCameraParams());
      lastFlight = k.flight;
      // Lampu kunci berbayangan mengikuti pusat fokus (putaran
      // realistis): frustum ±11 selalu membingkai subjek fase
      // aktif, termasuk adegan dek yang jauh di sumbu x.
      moon.position.set(k.box.center.x + 8, 13, k.box.center.z + 7);
      moon.target.position.set(k.box.center.x, 0, k.box.center.z);
      moon.target.updateMatrixWorld();
      if (pendingPixelRatio && lastFlight <= 0.04) applyPixelRatio();
      if (scene.background instanceof THREE.Color) scene.background.copy(k.bg);
      if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(k.bg);
      perfWrap(perf.updateStage, () => updateStage(scrollP * PHASE_COUNT));
      // Offset drag/parallax kecil di sekitar keyframe.
      const effAz = k.az + (baseAz - 0.16) + parAz * 0.5;
      const effPol = THREE.MathUtils.clamp(k.pol + (basePol - 1.32) + parPol * 0.5, 1.05, 1.52);
      perfWrap(perf.placeCamera, () =>
        placeCamera(k.box, effAz, effPol, bandFor(scrollP * PHASE_COUNT, k.flight), k.endBoxes, k.flightT),
      );
      return;
    }
    const e = easeInOutCubic(zoomT);
    const box = lerpBox(wideBox, zoomBox, e);
    placeCamera(box, az, pol - 0.02 * e, bandFor(2, e > 0.02 && e < 0.98 ? 1 : 0));
  }

  let lastRenderAt = 0;
  function renderOnce(): void {
    if (contextLost) return;
    // Composer bloom bila tersedia; render langsung sebagai
    // cadangan agar kegagalan post-processing tidak pernah
    // mengosongkan canvas.
    perfWrap(perf.render, () => {
      if (composer) composer.render();
      else renderer.render(scene, camera);
    });
    lastRenderAt = performance.now();
  }

  let lastAppliedW = 0;
  let lastAppliedH = 0;
  // Resolusi dinamis (putaran 2): skala internal diturunkan
  // bertahap bila frame time rata-rata melewati ambang, dinaikkan
  // lagi bila ada ruang. GPU lemah membayar biaya fragmen
  // (antialias + banyak lampu MeshStandardMaterial) per piksel;
  // menurunkan skala internal selama gerak jauh lebih efektif
  // daripada membiarkan frame jatuh ke 30fps. Saat scroll/drag
  // aktif skala dibias satu tingkat lebih rendah, dan frame
  // tajam dirender lagi sesudah gerak berhenti.
  // Skala dinamis mulai dari resolusi penuh dan hanya turun
  // bila frame time benar-benar melewati ambang (perbaikan
  // ketajaman 2026-12-21): versi lama mulai di 0,85 pada HP
  // dan membias 0,85 lagi saat scroll, sehingga gambar
  // bergerak hanya ~0,54x resolusi layar sesudah composer
  // 75% — itulah buram yang dilihat Ma. Bias interaksi kini
  // 0,9 dan langkah skala lebih halus di ujung atas; frame
  // tajam penuh dirender lagi begitu gerak berhenti.
  const DYN_SCALES = [1, 0.9, 0.8, 0.68, 0.55];
  let dynLevel = 0;
  let interactionBias = false;
  let frameEma = 16.7;
  let workEma = 8;
  let lastDynCheckAt = 0;
  let dynGoodChecks = 0;
  // Faktor penerbangan terakhir (0 dwell, 1 tengah penerbangan)
  // dan antrean perubahan resolusi: setSize mengalokasikan ulang
  // drawing buffer dan mengosongkannya, jadi perubahan skala di
  // tengah penerbangan terbaca sebagai sentakan tepat di
  // pergantian scene. Perubahan ditunda sampai dwell berikutnya;
  // adaptasi tetap berjalan antar penerbangan (putaran 3).
  let lastFlight = 0;
  let pendingPixelRatio = false;
  function applyPixelRatio(): void {
    if (!lastAppliedW || !lastAppliedH) return;
    if (lastFlight > 0.04) {
      pendingPixelRatio = true;
      return;
    }
    pendingPixelRatio = false;
    const prCap = 2;
    const scale = DYN_SCALES[dynLevel] * (interactionBias ? 0.9 : 1);
    const pr = Math.min(window.devicePixelRatio || 1, prCap) * scale;
    renderer.setPixelRatio(pr);
    renderer.setSize(lastAppliedW, lastAppliedH, false);
    // Composer bloom berjalan pada resolusi render penuh
    // (perbaikan ketajaman 2026-12-21): versi 75% membuat
    // gambar akhir di-upscale 1,33x dan terbaca buram oleh Ma.
    // Biaya bloom ditahan oleh radius/strength yang lebih
    // ramping dan skala dinamis di atas, bukan oleh resolusi
    // composer yang lebih rendah.
    if (composer) {
      composer.setPixelRatio(pr);
      composer.setSize(lastAppliedW, lastAppliedH);
    }
    needsRender = true;
  }
  function setInteractionBias(on: boolean): void {
    if (interactionBias === on) return;
    interactionBias = on;
    applyPixelRatio();
  }
  function resize(): void {
    if (contextLost) return;
    needsRender = true;
    // Ukuran visual stage dari bounding rect agar aspek kamera sama
    // dengan aspek yang benar-benar tampil, termasuk setelah rotasi
    // layar. Radius kamera dihitung ulang di positionCamera dari
    // bounding box fokus dan aspek terbaru.
    const rect = stage.getBoundingClientRect();
    const w = Math.round(rect.width) || stage.clientWidth;
    const h = Math.round(rect.height) || stage.clientHeight;
    if (!w || !h) {
      requestAnimationFrame(() => resize());
      return;
    }
    // Jitter bilah URL HP: lebar sama dan tinggi berubah kurang dari
    // 140px sesudah ukuran pernah diterapkan berarti bilah browser
    // muncul atau hilang, bukan rotasi layar. Lewati setSize (yang
    // mengosongkan drawing buffer) tetapi tetap posisikan kamera dan
    // render satu frame agar canvas tidak pernah kosong.
    if (
      !forceNextResize &&
      lastAppliedW > 0 &&
      w === lastAppliedW &&
      Math.abs(h - lastAppliedH) < 140
    ) {
      // Aspek kamera tetap diperbarui mengikuti kotak CSS aktual
      // (canvas 100% stage) walau drawing buffer tidak diubah,
      // agar framing tidak memakai aspek basi sesudah bilah URL
      // berubah tinggi.
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      positionCamera();
      renderOnce();
      return;
    }
    forceNextResize = false;
    lastAppliedW = w;
    lastAppliedH = h;
    // Cap pixelRatio lebih rendah pada pointer kasar (HP/tablet)
    // agar beban GPU dan risiko kehilangan konteks berkurang;
    // skala dinamis diterapkan di atas cap itu.
    applyPixelRatio();
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    positionCamera();
    // Selalu render segera sesudah setSize, juga saat loop berjalan:
    // setSize mengosongkan buffer, dan menunggu RAF berikutnya bisa
    // memperlihatkan frame kosong di tengah scroll.
    renderOnce();
  }

  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;
  // Drag di-coalesce ke frame render (putaran 2): pointermove
  // bisa tiba jauh lebih sering daripada laju frame, dan versi
  // lama membayar raycast hover + getBoundingClientRect pada
  // setiap event sambil memaksa render penuh terus-menerus —
  // main thread jenuh sampai input berikutnya timeout menit-menit
  // (tes bareng 2026-12-19, drag fase 2). Sekarang event hanya
  // mengakumulasi delta; frameBody menerapkannya sekali per
  // frame, raycast hover dibatasi sekali per frame dan hanya
  // bila pointer bergerak >=6px, rect di-cache 250ms, dan skala
  // render diturunkan selama drag.
  let pendingDx = 0;
  let pendingDy = 0;
  let pendingHover: { x: number; y: number } | null = null;
  let lastHoverRayX = -999;
  let lastHoverRayY = -999;
  const rectCache = { t: 0, left: 0, top: 0, width: 0, height: 0 };
  function stageRect(): typeof rectCache {
    const now = performance.now();
    if (now - rectCache.t > 250 || !rectCache.width) {
      const r = stage.getBoundingClientRect();
      rectCache.t = now;
      rectCache.left = r.left;
      rectCache.top = r.top;
      rectCache.width = r.width;
      rectCache.height = r.height;
    }
    return rectCache;
  }

  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    dragMoved = false;
    pendingDx = 0;
    pendingDy = 0;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    setInteractionBias(true);
  });
  canvas.addEventListener(
    'pointermove',
    (event) => {
      if (dragging) {
        pendingDx += event.clientX - lastX;
        pendingDy += event.clientY - lastY;
        lastX = event.clientX;
        lastY = event.clientY;
        if (!dragMoved && Math.abs(pendingDx) + Math.abs(pendingDy) > 2) {
          dragMoved = true;
          opts.onFirstDrag();
        }
        if (reduced) {
          baseAz = THREE.MathUtils.clamp(baseAz - pendingDx * 0.0045, -0.35, 0.35);
          basePol = THREE.MathUtils.clamp(basePol + pendingDy * 0.0028, 1.12, 1.5);
          pendingDx = 0;
          pendingDy = 0;
          az = THREE.MathUtils.clamp(baseAz, -0.35, 0.35);
          pol = basePol;
          positionCamera();
          renderOnce();
        }
      } else if (event.pointerType === 'mouse' && !reduced) {
        pendingHover = { x: event.clientX, y: event.clientY };
      }
    },
    { passive: true },
  );
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let downX = 0;
  let downY = 0;
  function hitSwitch(clientX: number, clientY: number): boolean {
    const rect = stageRect();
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
    pendingDx = 0;
    pendingDy = 0;
    setInteractionBias(false);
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
  let lastFrameAt = 0;

  function startLoop(): void {
    if (running || contextLost || reduced) return;
    running = true;
    lastTime = performance.now();
    rafId = requestAnimationFrame(frame);
  }

  function frame(now: number): void {
    // Penjadwalan ulang dilakukan lebih dulu dan badan frame
    // dibungkus try/catch: satu exception di tengah frame (mis.
    // pembangun adegan malas gagal di perangkat tertentu) tidak
    // boleh membunuh loop permanen dengan flag running basi, yang
    // meninggalkan canvas membeku pada gradasi CSS sementara DOM
    // terus maju.
    if (running) rafId = requestAnimationFrame(frame);
    // Pengukur resolusi dinamis: interval rAF mencerminkan total
    // waktu frame termasuk swap GPU. Pemeriksaan tiap 700ms
    // dengan histeresis agar skala tidak berosilasi.
    if (lastFrameAt > 0) {
      const interval = now - lastFrameAt;
      if (interval > 0 && interval < 1000) frameEma = frameEma * 0.9 + interval * 0.1;
      if (now - lastDynCheckAt > 700) {
        lastDynCheckAt = now;
        if ((frameEma > 26 || workEma > 20) && dynLevel < DYN_SCALES.length - 1) {
          dynLevel += 1;
          dynGoodChecks = 0;
          applyPixelRatio();
        } else if (frameEma < 17.5 && workEma < 7 && dynLevel > 0) {
          // Kenaikan memakai waktu kerja frameBody, bukan hanya
          // interval rAF: pada layar 60Hz interval tidak pernah
          // di bawah 16,7ms, jadi ambang interval saja membuat
          // skala tidak pernah naik lagi sesudah turun.
          dynGoodChecks += 1;
          if (dynGoodChecks >= 3) {
            dynLevel -= 1;
            dynGoodChecks = 0;
            applyPixelRatio();
          }
        } else {
          dynGoodChecks = 0;
        }
      }
    }
    lastFrameAt = now;
    try {
      if (!PERF) {
        const wt0 = performance.now();
        frameBody(now);
        workEma = workEma * 0.9 + (performance.now() - wt0) * 0.1;
      } else {
        const before = {
          placeCamera: perf.placeCamera.total,
          cameraParams: perf.cameraParams.total,
          updateStage: perf.updateStage.total,
          applyState: perf.applyState.total,
          render: perf.render.total,
        };
        const t0 = performance.now();
        frameBody(now);
        const work = performance.now() - t0;
        workEma = workEma * 0.9 + work * 0.1;
        perf.frameBody.n += 1;
        perf.frameBody.total += work;
        if (work > perf.frameBody.max) perf.frameBody.max = work;
        if (perf.samples.length < 20000) {
          perf.samples.push({
            t: now,
            work,
            unit: scrollP * PHASE_COUNT,
            placeCamera: perf.placeCamera.total - before.placeCamera,
            cameraParams: perf.cameraParams.total - before.cameraParams,
            updateStage: perf.updateStage.total - before.updateStage,
            applyState: perf.applyState.total - before.applyState,
            render: perf.render.total - before.render,
            calls: renderer.info.render.calls,
            triangles: renderer.info.render.triangles,
            geometries: renderer.info.memory.geometries,
            textures: renderer.info.memory.textures,
            programs: renderer.info.programs?.length ?? 0,
            canvasW: renderer.domElement.width,
            canvasH: renderer.domElement.height,
            pixelRatio: renderer.getPixelRatio(),
            visibleScenes: deck.scenes.filter((s) => s.group.visible).map((s) => s.key).join(','),
            shopVisible: shopGroup.visible ? 1 : 0,
            camX: camera.position.x,
            camY: camera.position.y,
            camZ: camera.position.z,
            tgtX: target.x,
            tgtY: target.y,
            tgtZ: target.z,
            smoothR,
            flight: lastFlight,
            optShift: optCache.shift,
            optF: optCache.f,
            optRMul: optCache.rMul,
            optUnit: optCache.unit,
          });
        }
      }
    } catch {
      // Frame berikutnya dicoba lagi; keadaan scroll terbaru tetap
      // diterapkan karena frameBody membaca scrollP saat ini.
    }
  }

  let lastLitApplied = -1;
  function frameBody(now: number): void {
    // dt memakai waktu nyata dengan batas 250ms: batas lama 50ms
    // membuat peredaman progres berjalan jauh lebih lambat dari
    // waktu nyata pada perangkat ber-frame-rate rendah, sehingga
    // kamera tertinggal berdetik-detik di belakang scroll.
    // Peredaman eksponensial stabil pada dt berapa pun.
    const dt = Math.min((now - lastTime) / 1000, 0.25);
    frameDt = dt;
    lastTime = now;
    if (scrollMode) {
      // Progres ter-render mengejar target scroll dengan peredaman
      // eksponensial: bebas laju frame, meluncur halus, dan tetap
      // menetap sesudah scroll berhenti karena loop terus berjalan
      // selama stage terlihat.
      scrollP = THREE.MathUtils.damp(scrollP, scrollTarget, SCROLL_DAMP_LAMBDA, dt);
      if (Math.abs(scrollTarget - scrollP) < 0.00005) scrollP = scrollTarget;
      if (Math.abs(scrollP - lastReportedP) > 0.0002) {
        lastReportedP = scrollP;
        opts.onRenderProgress?.(scrollP);
      }
    }
    if (scrollMode) litTarget = litFromProgress(shopProgress(scrollP * PHASE_COUNT));
    lit = THREE.MathUtils.damp(lit, litTarget, 5, dt);
    let v = lit;
    if (flickerActive) {
      const t = (now - flickerStart) / 1000;
      v *= flickerMultiplier(t);
      if (t > 1.2) flickerActive = false;
    }
    if (zoomResolve) {
      zoomT = Math.min((now - zoomStart) / zoomDuration, 1);
      if (zoomT >= 1) {
        const resolve = zoomResolve;
        zoomResolve = null;
        resolve();
      }
    }
    // Terapkan delta drag terakumulasi sekali per frame.
    if (pendingDx !== 0 || pendingDy !== 0) {
      baseAz = THREE.MathUtils.clamp(baseAz - pendingDx * 0.0045, -0.35, 0.35);
      basePol = THREE.MathUtils.clamp(basePol + pendingDy * 0.0028, 1.12, 1.5);
      pendingDx = 0;
      pendingDy = 0;
    }
    if (pendingHover) {
      const hx = pendingHover.x;
      const hy = pendingHover.y;
      pendingHover = null;
      const rect = stageRect();
      if (rect.width && rect.height) {
        parAz = ((hx - rect.left) / rect.width - 0.5) * 0.14;
        parPol = ((hy - rect.top) / rect.height - 0.5) * 0.06;
        if (Math.abs(hx - lastHoverRayX) + Math.abs(hy - lastHoverRayY) >= 6) {
          lastHoverRayX = hx;
          lastHoverRayY = hy;
          canvas.style.cursor = hitSwitch(hx, hy) ? 'pointer' : '';
        }
      }
    }
    // Bias resolusi selama gerak: scroll belum menetap atau drag.
    setInteractionBias(dragging || (scrollMode && scrollP !== scrollTarget));
    const azTarget = THREE.MathUtils.clamp(baseAz + parAz, -0.35, 0.35);
    const polTarget = THREE.MathUtils.clamp(basePol + parPol, 1.12, 1.5);
    az = THREE.MathUtils.damp(az, azTarget, 7, dt);
    pol = THREE.MathUtils.damp(pol, polTarget, 7, dt);
    // Render-on-demand: bila progres scroll, cahaya, dan kamera
    // semuanya sudah menetap dan tidak ada pembangunan adegan atau
    // resize yang menunggu, frame ini tidak menggambar apa pun.
    // Loop tetap hidup (dan lastFrameAt tetap diperbarui di frame())
    // sehingga jalur pemulihan setScrollProgress/setVisible tidak
    // berubah, tetapi main thread tidak lagi membayar render penuh
    // 60 kali per detik untuk gambar yang tidak berubah.
    const scrollSettled = !scrollMode || scrollP === scrollTarget;
    const litSettled = !flickerActive && Math.abs(litTarget - lit) < 0.001;
    const camSettled = Math.abs(azTarget - az) < 0.0005 && Math.abs(polTarget - pol) < 0.0005;
    if (scrollSettled && litSettled && camSettled && !zoomResolve && !needsRender) {
      // Frame dwell: anggaran frame bebas. Pakai untuk membangun
      // satu adegan antrean (bukan di tengah penerbangan kamera),
      // lalu render ulang agar adegan yang baru tampil terunggah.
      if (scrollMode && buildQueue.length > 0) {
        buildOneQueued();
      }
      return;
    }
    if (Math.abs(v - lastLitApplied) > 0.001 || flickerActive) {
      applyLit(v);
      lastLitApplied = v;
    }
    positionCamera();
    renderOnce();
    needsRender = false;
  }

  const api: SignSceneApi = {
    setLit(targetLit: number, instant: boolean): void {
      if (!scrollMode) showShopOnly();
      litTarget = targetLit;
      if (instant || reduced) {
        lit = targetLit;
        applyLit(lit);
        renderOnce();
      }
    },
    playZoomIn(durationMs: number): Promise<void> {
      if (!scrollMode) showShopOnly();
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
      if (!scrollMode) showShopOnly();
      zoomT = 0;
      zoomResolve = null;
      baseAz = 0.16;
      basePol = 1.32;
      az = baseAz;
      pol = basePol;
      positionCamera();
      renderOnce();
    },
    setScrollProgress(progress: number): void {
      scrollMode = true;
      scrollTarget = THREE.MathUtils.clamp(progress, 0, 1);
      // Render langsung bila loop tidak berjalan ATAU frame terakhir
      // sudah basi (>600ms): scroll tidak boleh bergantung pada loop
      // yang mungkin berhenti tanpa terdeteksi (exception lama,
      // rAF tercekik, atau setVisible(false) keliru dari IO). Ambang
      // 150ms lama terlalu rendah untuk perangkat lemah: frame
      // 200ms yang sehat pun memicu render sinkron kedua di jalur
      // scroll (render ganda per frame, harness putaran 2). Loop
      // yang berjalan membaca scrollTarget terbaru pada frame
      // berikutnya, jadi pemulihan cukup untuk loop yang benar-
      // benar berhenti. Pada jalur pemulihan progres ter-render
      // dilompatkan ke target agar canvas tidak membeku.
      const stale = performance.now() - lastFrameAt > 600;
      if (reduced || !running || stale) {
        scrollP = scrollTarget;
        snapCamera = true;
        lastReportedP = scrollP;
        opts.onRenderProgress?.(scrollP);
        litTarget = litFromProgress(shopProgress(scrollP * PHASE_COUNT));
        lit = litTarget;
        applyLit(lit);
        positionCamera();
        renderOnce();
        if (!reduced && wantVisible) startLoop();
      }
    },
    setVisible(visible: boolean): void {
      wantVisible = visible;
      if (visible) {
        needsRender = true;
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
        } else {
          startLoop();
          // Bila loop mengaku berjalan tetapi frame terakhir basi,
          // render satu frame sekarang agar canvas tidak membeku.
          if (performance.now() - lastFrameAt > 150) {
            positionCamera();
            renderOnce();
          }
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
    window.clearTimeout(restoreTimer);
    resizeObserver.disconnect();
  });

  applyLit(lit);
  positionCamera();
  resize();
  // Kompilasi shader secara paralel bila didukung GPU agar frame
  // pertama tidak memblokir main thread. Render pertama ditunda
  // sampai kompilasi selesai (renderOnce langsung sesudah
  // compileAsync akan memaksa kompilasi sinkron dalam satu tugas
  // panjang); fallback render sesudah 2,5 detik bila kompilasi
  // tidak kunjung selesai.
  // Antrekan seluruh dek adegan produk sejak awal: pembangunan
  // berjalan satu per satu pada irisan idle dan frame dwell,
  // sehingga saat pengguna mulai scroll semua adegan sudah
  // dibangun dan ter-warm GPU. Urutan antrean mengikuti urutan
  // dek (fase terdekat lebih dulu dari posisi awal).
  const enqueueAllScenes = (): void => {
    deck.scenes.forEach((s) => queueBuild(s));
  };
  if (typeof renderer.compileAsync === 'function') {
    let firstRendered = false;
    const firstRender = (): void => {
      if (firstRendered) return;
      firstRendered = true;
      renderOnce();
      enqueueAllScenes();
    };
    void renderer.compileAsync(scene, camera).then(firstRender).catch(firstRender);
    window.setTimeout(firstRender, 2500);
  } else {
    renderOnce();
    enqueueAllScenes();
  }
  // Watchdog canvas: bila stage seharusnya terlihat tetapi tidak
  // ada frame berhasil digambar lebih dari 600ms (rAF kelaparan
  // tugas panjang, loop mati, atau buffer terhapus resize tanpa
  // render lanjutan), gambar ulang frame yang benar sekarang juga
  // dan hidupkan lagi loop. Interval tetap berjalan di sela tugas
  // panjang sehingga canvas tidak pernah tertinggal kosong.
  const watchdog = window.setInterval(() => {
    if (contextLost || !wantVisible) return;
    if (performance.now() - lastRenderAt > 600) {
      try {
        positionCamera();
        renderOnce();
      } catch {
        // Frame berikutnya dicoba lagi oleh watchdog/loop.
      }
      if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    }
  }, 400);
  void watchdog;

  return api;
}
