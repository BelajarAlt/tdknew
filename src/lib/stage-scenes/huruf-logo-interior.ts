// Adegan produk panggung: huruf-logo-interior. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0xffe3c0, 0x2a1c10, 0.55));
const warm = new THREE.PointLight(0xffd9a0, 2.5, 14, 1.7);
warm.position.set(0, 1.6, 3.2);
g.add(warm);
const key = new THREE.DirectionalLight(0xfff1d8, 0.7);
key.position.set(3, 5, 6);
g.add(key);

// Dinding slat kayu vertikal cokelat muda.
await maybeYield();
const slatTex = canvasTexture(1024, 512, (c2, w, h) => {
  c2.fillStyle = '#a87e52';
  c2.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 34) {
    const grad = c2.createLinearGradient(x, 0, x + 34, 0);
    grad.addColorStop(0, '#96683c');
    grad.addColorStop(0.45, '#d2a878');
    grad.addColorStop(0.75, '#bd905f');
    grad.addColorStop(1, '#8a5f36');
    c2.fillStyle = grad;
    c2.fillRect(x, 0, 34, h);
    c2.fillStyle = 'rgba(40,24,10,0.75)';
    c2.fillRect(x, 0, 3, h);
  }
  c2.fillStyle = 'rgba(255,230,190,0.06)';
  for (let i = 0; i < 40; i += 1) c2.fillRect((i * 67) % w, 0, 2, h);
});
slatTex.wrapS = THREE.RepeatWrapping;
slatTex.repeat.set(3, 1);
box(g, 8.6, 5.2, 0.3, std({ map: slatTex, roughness: 0.85 }), -0.5, 0.4, -0.85);
// Panel kayu gelap di tepi kiri.
box(g, 0.9, 5.2, 0.34, std({ color: 0x5d3d23, roughness: 0.9 }), -5.15, 0.4, -0.83);

// Panel travertine kanan dengan serat vertikal halus.
await maybeYield();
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

// Logo D dari Sculta (sculta/deep.sculta, siluet trace foto):
// badan biru berlubang, blok oranye bertepi diagonal, piksel
// oranye sedang di pita counter, piksel kecil melayang di kiri.
const blueMat = std({
  color: 0x1d55d6,
  emissive: new THREE.Color(0x2a6ae8),
  emissiveIntensity: 0.08,
  roughness: 0.35,
  metalness: 0.15,
});
const orangeMat = std({
  color: 0xe8641e,
  emissive: new THREE.Color(0xf2762e),
  emissiveIntensity: 0.05,
  roughness: 0.4,
});
const logoGroup = new THREE.Group();
logoGroup.position.set(-0.35, 1.5, -0.7);
logoGroup.scale.setScalar(1.15);
g.add(logoGroup);
void loadGlbModel('deep', async () => (await import('../../data/models/deep')).DEEP_GLB_B64)
  .then((model) => {
    applyModelMaterials(model, { blue: blueMat, orange: orangeMat });
    logoGroup.add(model);
  })
  .catch(() => {
    // Cadangan bila GLB gagal: D ekstrusi sederhana dua warna.
    const dShape = new THREE.Shape();
    dShape.moveTo(-0.62, -0.7);
    dShape.lineTo(0.2, -0.7);
    dShape.quadraticCurveTo(0.95, -0.7, 0.95, 0);
    dShape.quadraticCurveTo(0.95, 0.7, 0.2, 0.7);
    dShape.lineTo(-0.62, 0.7);
    dShape.closePath();
    const hole = new THREE.Path();
    hole.moveTo(-0.6, -0.3);
    hole.lineTo(0.18, -0.3);
    hole.quadraticCurveTo(0.58, -0.3, 0.58, 0);
    hole.quadraticCurveTo(0.58, 0.3, 0.18, 0.3);
    hole.lineTo(-0.6, 0.3);
    hole.closePath();
    dShape.holes.push(hole);
    const dMesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(dShape, { depth: 0.16, bevelEnabled: false, curveSegments: 24 }),
      blueMat,
    );
    logoGroup.add(dMesh);
    box(logoGroup, 0.42, 0.4, 0.16, orangeMat, -0.4, 0.04, 0.08);
    box(logoGroup, 0.24, 0.24, 0.16, orangeMat, -0.82, 0.22, 0.08);
    box(logoGroup, 1.1, 0.4, 0.165, orangeMat, -0.08, -0.5, 0.082);
  });

// Huruf silver dua baris rata tengah di bawah logo mengikuti
// foto: huruf grotesque tebal, baris kedua sedikit lebih
// sempit, bayangan lembut jatuh ke bawah pada slat.
const faceMat = std({
  color: 0xd7dde2,
  emissive: new THREE.Color(0xffffff),
  emissiveIntensity: 0.04,
  roughness: 0.3,
  metalness: 0.85,
});
const sideMat = std({ color: 0x8f979e, roughness: 0.35, metalness: 0.85 });
const shadowMat = std({ color: 0x2a1a0c, roughness: 0.9, transparent: true, opacity: 0.45 });
const fallbackMats: StdMat[] = [];
const register = (m: StdMat): void => {
  fallbackMats.push(m);
};
const DEEP_FONT = '700 {S}px "DejaVu Sans", Arial, sans-serif';
const buildDeepLine = async (text: string, width: number, y: number): Promise<void> => {
  const shadow = await makeContourLetters(text, DEEP_FONT, 6, width, 0.02, shadowMat, shadowMat);
  if (shadow) {
    shadow.position.set(-0.35 + 0.05, y - 0.07, -0.695);
    g.add(shadow);
  }
  const line = (await makeContourLetters(text, DEEP_FONT, 6, width, 0.12, faceMat, sideMat))
    ?? makeLetters(text, width, 0.12, faceMat, sideMat, register);
  line.position.set(-0.35, y, -0.68);
  g.add(line);
};
await buildDeepLine('PT DEEP DIGITAL', 4.5, 0.08);
await buildDeepLine('DEVELOPMENT', 3.55, -0.52);
const glow = glowPlane(g, 6.5, 3.8, 0xffe0b0, -0.2, 0.55, -0.45);
await maybeYield();
return (v) => {
  blueMat.emissiveIntensity = 0.06 + 0.4 * v;
  orangeMat.emissiveIntensity = 0.05 + 0.35 * v;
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
    
}
