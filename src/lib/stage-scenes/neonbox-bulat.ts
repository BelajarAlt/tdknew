// Adegan produk panggung: neonbox-bulat. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0x527a8f, 0x1a2c34, 2.1));
const moon = new THREE.DirectionalLight(0x8fb4c0, 0.95);
moon.position.set(6, 9, 6);
g.add(moon);
const front = new THREE.PointLight(0xffe3e3, 0, 12, 1.8);
front.position.set(1.6, 0.9, 3.6);
g.add(front);

// Fasad klinik sederhana dengan jendela hangat redup.
box(g, 8.6, 4.6, 0.6, std({ color: 0x38606f, emissive: new THREE.Color(0x10242e), emissiveIntensity: 1, roughness: 0.95 }), -0.4, 0.1, -0.8);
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
await maybeYield();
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
const bracketMat = std({ color: 0x0a2831, roughness: 0.6, metalness: 0.35 });
box(g, 0.08, 0.08, 1.95, bracketMat, 1.7, 2.38, 0.35);
box(g, 0.06, 0.32, 0.06, bracketMat, 1.7, 2.2, 1.25);
strut(g, 1.7, 2.38, -0.45, 1.7, 1.95, 1.05, 0.028, bracketMat);
box(g, 0.24, 0.4, 0.06, bracketMat, 1.7, 2.38, -0.47);
const glow = glowPlane(g, 4.2, 4.2, 0xffd9d9, 1.7, 0.85, 1.5);

ground(g, std({ color: 0x406a7d, roughness: 1 }), 34, 46, 12);
const spill = spillPlane(g, 5, 4, 0xffc9c9, 1.7, 2.0);
await maybeYield();
return (v) => {
  faceMat.emissiveIntensity = 0.1 + 1.05 * v;
  backMat.emissiveIntensity = 0.1 + 1.05 * v;
  front.intensity = 5 * v;
  glow.opacity = 0.26 * v;
  spill.opacity = 0.3 * v;
};
    
}
