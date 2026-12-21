// Dek sebelas adegan produk untuk panggung one-scroll-scene
// beranda. Metadata framing tiap adegan tinggal di berkas ini
// (kecil, dibutuhkan keyframe kamera sejak awal), sedangkan kode
// pembangunan tiap adegan berada di modulnya sendiri di
// stage-scenes/ dan baru diunduh + di-parse saat kamera mendekati
// fasenya. Urutan dek berkelompok: neon box + totem (Duren Story,
// Jonathan Dental, totem BPJS, Raja Photo Studio, DAP gabungan),
// huruf timbul (Golden Break, PT Deep Digital Development, Sagara
// Lugina), lalu lain-lain (papan praktik Klinik Gigi Widjaja,
// branding toko Hannochs, standing sign Le Semar).

import { createStageHelpers, type Group, type StageSceneContext, type ThreeModule } from './stage-helpers';
import { applyShadows, enableDirectionalShadows } from './env-lighting';

export type { StageSceneContext } from './stage-helpers';

export interface StageScene {
  key: string;
  group: Group;
  offsetX: number;
  focusCenter: { x: number; y: number; z: number };
  focusHalf: { x: number; y: number; z: number };
  az: number;
  pol: number;
  bg: InstanceType<ThreeModule['Color']>;
  built: boolean;
  buildMs: number;
  buildMaxChunkMs: number;
  buildMaxChunkLabel: string;
  prefetch: () => void;
  build: () => Promise<void>;
  applyState: (v: number) => void;
}

export interface StageDeck {
  group: Group;
  scenes: StageScene[];
}

interface SceneMeta {
  key: string;
  focusCenter: { x: number; y: number; z: number };
  focusHalf: { x: number; y: number; z: number };
  az: number;
  pol: number;
  bg: number;
  load: () => Promise<{ buildInto: (THREE: ThreeModule, h: ReturnType<typeof createStageHelpers>, g: Group) => Promise<(v: number) => void> | ((v: number) => void) }>;
}

const DECK_ORDER = [
  'neonbox-custom-outdoor',
  'neonbox-bulat',
  'totem',
  'studio-interior',
  'dap-gabungan',
  'huruf-akrilik-logo',
  'huruf-logo-interior',
  'sagara-lugina',
  'huruf-flextech',
  'papan-praktik',
  'branding-toko',
  'standing-sign',
];

const METAS: SceneMeta[] = [
  { key: 'huruf-akrilik-logo', focusCenter: { x: 0, y: 0.35, z: 0.3 }, focusHalf: { x: 5.0, y: 2.9, z: 1.6 }, az: 0.14, pol: 1.3, bg: 0xa8c8d4, load: () => import('./stage-scenes/huruf-akrilik-logo') },
  { key: 'huruf-logo-interior', focusCenter: { x: -0.2, y: 0.35, z: 0 }, focusHalf: { x: 4.4, y: 2.7, z: 1.4 }, az: 0.18, pol: 1.35, bg: 0x2a2118, load: () => import('./stage-scenes/huruf-logo-interior') },
  { key: 'studio-interior', focusCenter: { x: 0, y: 0.2, z: 0 }, focusHalf: { x: 4.0, y: 2.6, z: 1.4 }, az: 0.12, pol: 1.35, bg: 0x3a3540, load: () => import('./stage-scenes/studio-interior') },
  { key: 'totem', focusCenter: { x: 0, y: 0.75, z: 0 }, focusHalf: { x: 1.9, y: 2.5, z: 1.2 }, az: 0.25, pol: 1.35, bg: 0xbcd2dc, load: () => import('./stage-scenes/totem') },
  { key: 'dap-gabungan', focusCenter: { x: 0.35, y: 0.5, z: 0.2 }, focusHalf: { x: 5.4, y: 2.7, z: 1.6 }, az: 0.52, pol: 1.32, bg: 0xc7d3d6, load: () => import('./stage-scenes/dap-gabungan') },
  { key: 'papan-praktik', focusCenter: { x: 0, y: 0.45, z: 0 }, focusHalf: { x: 3.6, y: 2.6, z: 1.6 }, az: 0.35, pol: 1.32, bg: 0xb8ccd4, load: () => import('./stage-scenes/papan-praktik') },
  { key: 'branding-toko', focusCenter: { x: 0, y: 0.2, z: 0.3 }, focusHalf: { x: 4.7, y: 2.6, z: 1.6 }, az: 0.25, pol: 1.32, bg: 0x08222a, load: () => import('./stage-scenes/branding-toko') },
  { key: 'neonbox-custom-outdoor', focusCenter: { x: 0.1, y: 0.75, z: 0.2 }, focusHalf: { x: 5.2, y: 2.2, z: 1.4 }, az: 0.2, pol: 1.32, bg: 0xb4cdd6, load: () => import('./stage-scenes/neonbox-custom-outdoor') },
  { key: 'neonbox-bulat', focusCenter: { x: 0.4, y: 0.4, z: 0.5 }, focusHalf: { x: 3.2, y: 2.3, z: 1.8 }, az: 0.35, pol: 1.3, bg: 0x08222a, load: () => import('./stage-scenes/neonbox-bulat') },
  { key: 'sagara-lugina', focusCenter: { x: 0, y: 0.35, z: 0 }, focusHalf: { x: 4.3, y: 2.5, z: 1.3 }, az: 0.02, pol: 1.34, bg: 0x241e1c, load: () => import('./stage-scenes/sagara-lugina') },
  { key: 'huruf-flextech', focusCenter: { x: 0.2, y: 0.95, z: 0.4 }, focusHalf: { x: 5.2, y: 2.3, z: 1.8 }, az: 0.22, pol: 1.33, bg: 0xb8ccd4, load: () => import('./stage-scenes/huruf-flextech') },
  { key: 'standing-sign', focusCenter: { x: 0.2, y: 0.15, z: 0.2 }, focusHalf: { x: 5.8, y: 2.6, z: 2.0 }, az: 0.22, pol: 1.3, bg: 0x24333c, load: () => import('./stage-scenes/standing-sign') },
];
METAS.sort((a, b) => DECK_ORDER.indexOf(a.key) - DECK_ORDER.indexOf(b.key));

export function createStageDeck(THREE: ThreeModule, ctx: StageSceneContext): StageDeck {
  const group = new THREE.Group();
  group.visible = false;
  // Tanah penyambung seluruh dek (putaran 3): tanah tiap adegan
  // hanya selebar 26-34 satuan dengan jarak antar adegan 36, jadi
  // di tengah penerbangan kamera menatap celah kosong di antara
  // dua tanah — void hitam dengan bidang tanah melayang (terlihat
  // jelas di penerbangan toko -> adegan pertama pada tes bareng
  // 2026-12-19). Satu bidang tanah kontinu di bawah semua adegan
  // (sedikit di bawah tanah adegan agar tidak z-fight) mengisi
  // celah itu; kabut melunakkan tepinya ke latar.
  const deckGround = new THREE.Mesh(
    new THREE.PlaneGeometry(480, 110),
    new THREE.MeshStandardMaterial({ color: 0x39434a, roughness: 1, metalness: 0 }),
  );
  deckGround.rotation.x = -Math.PI / 2;
  deckGround.position.set(198, -2.24, 14);
  deckGround.receiveShadow = true;
  group.add(deckGround);
  const helpers = createStageHelpers(THREE, ctx);
  let contourWarmed = false;
  // Pembangunan diserialkan: dua buildInto yang berjalan bersamaan
  // saling mengacaukan statistik potongan dan berebut anggaran
  // frame yang sama.
  let buildChain: Promise<void> = Promise.resolve();

  const scenes: StageScene[] = METAS.map((meta, i) => {
    // Jarak antar adegan 36 satuan: cukup agar tanah terlebar (30)
    // tidak bertumpuk, tetapi cukup dekat agar saat kamera terbang
    // antar adegan kedua adegan tetap masuk bingkai (box kamera
    // diperlebar mengikuti bentangan gabungan selama penerbangan).
    const offsetX = (i + 1) * 36;
    const sceneGroup = new THREE.Group();
    sceneGroup.position.x = offsetX;
    sceneGroup.visible = false;
    group.add(sceneGroup);
    let apply: ((v: number) => void) | null = null;
    let lastV = 0;
    let modulePromise: ReturnType<SceneMeta['load']> | null = null;
    const scene: StageScene = {
      key: meta.key,
      group: sceneGroup,
      offsetX,
      focusCenter: meta.focusCenter,
      focusHalf: meta.focusHalf,
      az: meta.az,
      pol: meta.pol,
      bg: new THREE.Color(meta.bg),
      built: false,
      buildMs: 0,
      buildMaxChunkMs: 0,
      buildMaxChunkLabel: '',
      prefetch() {
        // Unduh + parse chunk adegan lebih awal pada waktu idle
        // agar pembangunan geometri tidak membayar biaya parse.
        if (!modulePromise) modulePromise = meta.load();
      },
      async build() {
        if (scene.built) return;
        scene.built = true;
        scene.prefetch();
        const run = async (): Promise<void> => {
          const mod = await modulePromise!;
          // Pemanasan pipeline kontur huruf sekali saja: panggilan
          // pertama membayar kompilasi JIT + rasterisasi font canvas
          // yang dingin; lakukan pada teks dummy kecil di waktu
          // pembangunan pertama (idle/dwell) agar adegan huruf
          // pertama tidak menanggungnya sebagai satu potongan besar.
          if (!contourWarmed) {
            contourWarmed = true;
            await helpers.textContours('Ag', '700 {S}px Arial, sans-serif', 4).catch(() => []);
          }
          // buildInto adegan huruf bersifat async dan terpotong
          // yield; buildMs mengukur total waktu sinkronnya dan
          // buildMaxChunkMs potongan sinkron terpanjang (metrik
          // harness perf untuk membuktikan tidak ada tugas panjang).
          helpers.resetChunkStats();
          apply = await mod.buildInto(THREE, helpers, sceneGroup);
          // Bayangan (putaran realistis): mesh padat adegan
          // menjatuhkan dan menerima bayangan; lampu directional
          // lokal adegan ikut menjadi lampu kunci berbayangan.
          applyShadows(THREE, sceneGroup);
          enableDirectionalShadows(THREE, sceneGroup);
          const stats = helpers.chunkStats();
          scene.buildMs = stats.totalMs;
          scene.buildMaxChunkMs = stats.maxMs;
          scene.buildMaxChunkLabel = stats.maxLabel;
          apply(lastV);
        };
        buildChain = buildChain.then(run, run);
        await buildChain;
      },
      applyState(v: number) {
        lastV = v;
        if (apply) apply(v);
      },
    };
    return scene;
  });

  return { group, scenes };
}
