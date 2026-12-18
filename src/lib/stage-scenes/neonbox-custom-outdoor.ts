// Adegan produk panggung: neonbox-custom-outdoor. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0xeaf6fb, 0x8a8f7c, 1.15));
const sun = new THREE.DirectionalLight(0xfff3da, 1.7);
sun.position.set(5, 9, 7);
g.add(sun);
const front = new THREE.PointLight(0xbff0c8, 0, 11, 1.8);
front.position.set(0, 0.8, 2.8);
g.add(front);

// Fasad panel batu terang dengan panel pucat menjorok di tengah.
await maybeYield();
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
await maybeYield();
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
void loadGlbModel('duren', async () => (await import('../../data/models/duren')).DUREN_GLB_B64)
  .then((model) => {
    applyModelMaterials(model, { bubble: bubbleMat, rim: rimMat, durian: durianMat });
    signGroup.add(model);
  })
  .catch(() => undefined);
// Overlay artwork transparan di atas badan GLB: teks putih
// bulat terbaca jelas, isi durian krem berputar di atas ikon
// solid lime, baris kuning di bawah. Posisi ikon sejajar ikon
// GLB (pusat y model -0,55 dari tinggi gelembung 3,282).
await maybeYield();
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
await maybeYield();
return (v) => {
  faceMat.emissiveIntensity = 0.08 + 0.85 * v;
  bubbleMat.emissiveIntensity = 0.08 + 0.75 * v;
  durianMat.emissiveIntensity = 0.08 + 0.7 * v;
  front.intensity = 4 * v;
  glow.opacity = 0.2 * v;
};
    
}
