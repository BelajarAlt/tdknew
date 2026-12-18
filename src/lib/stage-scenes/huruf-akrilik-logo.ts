// Adegan produk panggung: huruf-akrilik-logo. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0xd4e9f0, 0x4a5a52, 0.95));
const sun = new THREE.DirectionalLight(0xfff3da, 1.5);
sun.position.set(-6, 9, 7);
g.add(sun);
const front = new THREE.PointLight(0xffd76a, 0, 12, 1.8);
front.position.set(0.4, 1.2, 2.6);
g.add(front);

// Fasad gudang biru cerah: bidang atas sedikit lebih gelap,
// pita signage cyan terang dengan sambungan panel vertikal.
box(g, 10.6, 4.5, 0.6, std({ color: 0x0a7ab5, roughness: 0.9 }), 0, 0, -0.8);
await maybeYield();
const bandTex = canvasTexture(1024, 256, (c2, w, h) => {
  c2.fillStyle = '#0d94c6';
  c2.fillRect(0, 0, w, h);
  c2.fillStyle = 'rgba(255,255,255,0.08)';
  c2.fillRect(0, 0, w, 26);
  c2.fillStyle = 'rgba(4,60,92,0.55)';
  for (let x = 0; x <= w; x += 128) c2.fillRect(x, 0, 4, h);
  c2.fillRect(0, h - 8, w, 8);
});
box(g, 10.6, 2.0, 0.1, std({ map: bandTex, roughness: 0.85 }), 0, 1.15, -0.47);
const gableShape = new THREE.Shape();
gableShape.moveTo(-5.3, 0);
gableShape.lineTo(5.3, 0);
gableShape.lineTo(0, 1.65);
gableShape.closePath();
const gable = new THREE.Mesh(
  new THREE.ExtrudeGeometry(gableShape, { depth: 0.7, bevelEnabled: false }),
  std({ color: 0x0a7ab5, roughness: 0.9 }),
);
gable.position.set(0, 2.25, -1.15);
g.add(gable);
// Lis atap tipis abu gelap mengikuti dua lereng segitiga.
const roofMat = std({ color: 0x3a4a52, roughness: 0.7, metalness: 0.3 });
const roofL = box(g, 5.9, 0.05, 0.8, roofMat, -2.62, 3.1, -0.8);
roofL.rotation.z = 0.3;
const roofR = box(g, 5.9, 0.05, 0.8, roofMat, 2.62, 3.1, -0.8);
roofR.rotation.z = -0.3;
// Jendela pentagon navy ramping di segitiga atap, bingkai tipis.
const pentShape = new THREE.Shape();
pentShape.moveTo(-1.02, -0.3);
pentShape.lineTo(1.02, -0.3);
pentShape.lineTo(1.02, 0.02);
pentShape.lineTo(0, 0.44);
pentShape.lineTo(-1.02, 0.02);
pentShape.closePath();
const pentFrame = new THREE.Mesh(
  new THREE.ShapeGeometry(pentShape),
  std({ color: 0x9fb4bc, roughness: 0.6 }),
);
pentFrame.scale.set(1.05, 1.12, 1);
pentFrame.position.set(0, 2.82, -0.44);
g.add(pentFrame);
const pentWin = new THREE.Mesh(
  new THREE.ShapeGeometry(pentShape),
  std({ color: 0x16283f, roughness: 0.25, metalness: 0.3 }),
);
pentWin.position.set(0, 2.82, -0.42);
g.add(pentWin);
// Pilar merah hanya di kedua tepi fasad, di bawah pita signage.
const pillarMat = std({ color: 0xd8232a, roughness: 0.8 });
[-5.12, 5.12].forEach((x) => box(g, 0.42, 2.5, 0.36, pillarMat, x, -1.0, -0.42));
// Deret lampu soffit kecil di bawah pita signage.
const soffitMat = std({ color: 0xf4f6f2, emissive: new THREE.Color(0xfff2cf), emissiveIntensity: 0.25, roughness: 0.5 });
[-3.6, -1.8, 0, 1.8, 3.6].forEach((x) => box(g, 0.8, 0.04, 0.22, soffitMat, x, 0.12, -0.4));

// Rolling door abu bergaris vertikal dan pintu gelap di tengah.
await maybeYield();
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

// Maskot bola kuning mengikuti foto: mata melirik ke atas kanan,
// mulut terbuka lebar, jempol di tepi kanan wajah, tangan kiri
// menggenggam stik di tepi kiri.
await maybeYield();
const mascotTex = canvasTexture(512, 512, (c2, w, h) => {
  const cx = w / 2;
  const cy = h / 2;
  const grad = c2.createRadialGradient(cx - 60, cy - 80, 40, cx, cy, 250);
  grad.addColorStop(0, '#ffec70');
  grad.addColorStop(0.65, '#ffd60a');
  grad.addColorStop(1, '#f5bd00');
  c2.fillStyle = grad;
  c2.beginPath();
  c2.arc(cx, cy, 246, 0, Math.PI * 2);
  c2.fill();
  c2.strokeStyle = '#1d2b33';
  c2.lineWidth = 9;
  c2.stroke();
  // Mata oval besar, pupil melirik ke atas kanan seperti foto.
  [-72, 72].forEach((dx) => {
    c2.fillStyle = '#ffffff';
    c2.beginPath();
    c2.ellipse(cx + dx, cy - 58, 40, 54, 0, 0, Math.PI * 2);
    c2.fill();
    c2.strokeStyle = '#1d2b33';
    c2.lineWidth = 6;
    c2.stroke();
    c2.fillStyle = '#1d2b33';
    c2.beginPath();
    c2.ellipse(cx + dx + 14, cy - 74, 17, 23, 0, 0, Math.PI * 2);
    c2.fill();
    c2.fillStyle = '#ffffff';
    c2.beginPath();
    c2.arc(cx + dx + 20, cy - 84, 6, 0, Math.PI * 2);
    c2.fill();
  });
  // Alis melengkung tipis.
  c2.strokeStyle = '#1d2b33';
  c2.lineWidth = 8;
  c2.lineCap = 'round';
  c2.beginPath();
  c2.arc(cx - 74, cy - 118, 30, Math.PI * 1.2, Math.PI * 1.8);
  c2.stroke();
  c2.beginPath();
  c2.arc(cx + 74, cy - 118, 30, Math.PI * 1.2, Math.PI * 1.8);
  c2.stroke();
  // Mulut terbuka lebar dengan gigi atas dan lidah merah muda.
  c2.fillStyle = '#6b2320';
  c2.beginPath();
  c2.moveTo(cx - 66, cy + 26);
  c2.quadraticCurveTo(cx, cy + 118, cx + 66, cy + 26);
  c2.quadraticCurveTo(cx, cy + 52, cx - 66, cy + 26);
  c2.closePath();
  c2.fill();
  c2.strokeStyle = '#1d2b33';
  c2.lineWidth = 6;
  c2.stroke();
  c2.fillStyle = '#ffffff';
  c2.beginPath();
  c2.moveTo(cx - 52, cy + 34);
  c2.quadraticCurveTo(cx, cy + 52, cx + 52, cy + 34);
  c2.lineTo(cx + 44, cy + 52);
  c2.quadraticCurveTo(cx, cy + 66, cx - 44, cy + 52);
  c2.closePath();
  c2.fill();
  c2.fillStyle = '#ff8b96';
  c2.beginPath();
  c2.ellipse(cx + 6, cy + 82, 30, 13, 0, 0, Math.PI * 2);
  c2.fill();
  // Pipi merona samar.
  c2.fillStyle = 'rgba(255,130,110,0.4)';
  c2.beginPath();
  c2.ellipse(cx - 132, cy + 22, 24, 14, 0, 0, Math.PI * 2);
  c2.ellipse(cx + 132, cy + 22, 24, 14, 0, 0, Math.PI * 2);
  c2.fill();
  // Tangan jempol putih di tepi kanan wajah.
  c2.fillStyle = '#ffffff';
  c2.strokeStyle = '#1d2b33';
  c2.lineWidth = 6;
  rr(c2, cx + 150, cy + 58, 58, 52, 16);
  c2.fill();
  c2.stroke();
  rr(c2, cx + 162, cy + 16, 22, 52, 10);
  c2.fill();
  c2.stroke();
  c2.beginPath();
  c2.moveTo(cx + 164, cy + 76);
  c2.lineTo(cx + 196, cy + 76);
  c2.stroke();
  // Tangan kiri menggenggam stik di tepi kiri wajah.
  c2.beginPath();
  c2.arc(cx - 216, cy + 30, 24, 0, Math.PI * 2);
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
// Badan maskot dari Sculta (sculta/golden.sculta): cakram,
// kaki, sepatu, stik biliar. Wajah tetap canvas texture.
const mascotBodyMat = std({
  color: 0xffd60a,
  emissive: new THREE.Color(0xffc40c),
  emissiveIntensity: 0.1,
  roughness: 0.5,
});
const mascotGroup = new THREE.Group();
mascotGroup.position.set(-3.5, 1.32, -0.4);
g.add(mascotGroup);
void loadGlbModel('golden', async () => (await import('../../data/models/golden')).GOLDEN_GLB_B64)
  .then((model) => {
    applyModelMaterials(model, {
      mascot: mascotBodyMat,
      dark: std({ color: 0x1d2b33, roughness: 0.6 }),
      cue: std({ color: 0xe8dcc4, roughness: 0.45 }),
      tip: std({ color: 0x2a6fd1, roughness: 0.5 }),
      butt: std({ color: 0x3a2c20, roughness: 0.55 }),
    });
    mascotGroup.add(model);
  })
  .catch(() => undefined);
const mascotFace = new THREE.Mesh(new THREE.CircleGeometry(0.68, 40), mascotMat);
mascotFace.position.set(-3.5, 1.32, -0.355);
g.add(mascotFace);

// Huruf kuning dua baris mengikuti foto: baris utama bulat
// gemuk, baris bawah serif tebal lebih kecil, bayangan biru
// gelap bergeser ke kanan bawah seperti bayangan matahari.
const faceMat = std({
  color: 0xffd400,
  emissive: new THREE.Color(0xffc40c),
  emissiveIntensity: 0.08,
  roughness: 0.4,
});
const sideMat = std({
  color: 0xd9a40a,
  emissive: new THREE.Color(0xffb300),
  emissiveIntensity: 0.04,
  roughness: 0.5,
});
const shadowMat = std({ color: 0x06405f, roughness: 0.85, transparent: true, opacity: 0.6 });
const fallbackMats: StdMat[] = [];
const register = (m: StdMat): void => {
  fallbackMats.push(m);
};
const ROUND_BOLD = '900 {S}px "DejaVu Sans", "Arial Rounded MT Bold", Arial, sans-serif';
const SERIF_BOLD = '700 {S}px "DejaVu Serif", Georgia, "Times New Roman", serif';
const buildLine = async (
  text: string,
  font: string,
  stroke: number,
  width: number,
  x: number,
  y: number,
): Promise<void> => {
  const sh = await makeContourLetters(text, font, stroke, width, 0.06, shadowMat, shadowMat);
  if (sh) {
    sh.position.set(x + 0.07, y - 0.08, -0.45);
    g.add(sh);
  }
  const line = (await makeContourLetters(text, font, stroke, width, 0.18, faceMat, sideMat))
    ?? makeLetters(text, width, 0.18, faceMat, sideMat, register);
  line.position.set(x, y, -0.42);
  g.add(line);
};
await buildLine('GOLDEN BREAK', ROUND_BOLD, 26, 6.7, 1.15, 1.62);
await buildLine('BILLIARD & CAFE', SERIF_BOLD, 6, 4.7, 1.15, 0.78);
const glow = glowPlane(g, 8.5, 3.4, 0xffd76a, 0.6, 1.2, -0.12);

// Paving heksagonal di depan bangunan.
await maybeYield();
const paveTex = canvasTexture(512, 512, (c2, w, h) => {
  c2.fillStyle = '#8a8d88';
  c2.fillRect(0, 0, w, h);
  const r = 40;
  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      const cx = col * r * 1.74 + (row % 2 ? r * 0.87 : 0);
      const cy = row * r * 1.5;
      const shade = 148 + ((row * 7 + col * 13) % 5) * 8;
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
await maybeYield();
return (v) => {
  faceMat.emissiveIntensity = 0.08 + 0.85 * v;
  sideMat.emissiveIntensity = 0.04 + 0.4 * v;
  fallbackMats.forEach((m) => {
    m.emissiveIntensity = 0.9 * v;
  });
  mascotMat.emissiveIntensity = 0.1 + 0.9 * v;
  mascotBodyMat.emissiveIntensity = 0.1 + 0.7 * v;
  soffitMat.emissiveIntensity = 0.25 + 0.8 * v;
  front.intensity = 4.5 * v;
  glow.opacity = 0.22 * v;
};
    
}
