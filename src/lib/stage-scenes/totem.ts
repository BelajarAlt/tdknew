// Adegan produk panggung: totem. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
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
await maybeYield();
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
await maybeYield();
return (v) => {
  faceMat.emissiveIntensity = 0.15 + 1.25 * v;
  sideMat.emissiveIntensity = 0.1 + 0.7 * v;
  front.intensity = 5 * v;
  spill.opacity = 0.4 * v;
  wallSpill.opacity = 0.32 * v;
};
    
}
