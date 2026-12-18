// Adegan produk panggung: studio-interior. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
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
await maybeYield();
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
void loadGlbModel('raja', async () => (await import('../../data/models/raja')).RAJA_GLB_B64)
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
await maybeYield();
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
const rajaShadow = await makeContourLetters('RAJA', SERIF_BOLD, 10, 4.5, 0.05, shadowMat, shadowMat);
if (rajaShadow) {
  rajaShadow.position.set(-0.63, -0.12, -0.7);
  g.add(rajaShadow);
}
const letters = (await makeContourLetters('RAJA', SERIF_BOLD, 10, 4.5, 0.24, faceMat, sideMat))
  ?? makeLetters('RAJA', 4.5, 0.24, faceMat, sideMat, register);
letters.position.set(-0.7, -0.05, -0.66);
g.add(letters);
const glow = glowPlane(g, 7.2, 3.6, 0xffb3ba, -0.7, 0.4, -0.4);
const redSpill = glowPlane(g, 5.2, 1.8, 0xff5a6e, -0.7, -0.05, -0.42);

// Dua bingkai foto emas di dinding kanan.
const frameMat = std({ color: 0xc9a227, roughness: 0.35, metalness: 0.7 });
await maybeYield();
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
await maybeYield();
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
await maybeYield();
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
    
}
