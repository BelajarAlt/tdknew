// Adegan produk panggung: branding-toko. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0x33525e, 0x0b181d, 0.4));
const moon = new THREE.DirectionalLight(0x8fb4c0, 0.3);
moon.position.set(6, 9, 6);
g.add(moon);
const front = new THREE.PointLight(0xffc4d6, 0, 14, 1.8);
front.position.set(0, 1.4, 3.4);
g.add(front);
const tubeLight = new THREE.PointLight(0xffffff, 1.2, 10, 1.8);
tubeLight.position.set(0, 2.7, 1.4);
g.add(tubeLight);

// Fasad toko gelap dan atap seng bergelombang di atas.
box(g, 9.6, 5.0, 0.6, std({ color: 0x1a242c, roughness: 0.95 }), 0, 0.3, -0.85);
await maybeYield();
const roofTex = canvasTexture(512, 128, (c2, w, h) => {
  c2.fillStyle = '#3a444c';
  c2.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 36) {
    const grad = c2.createLinearGradient(x, 0, x + 36, 0);
    grad.addColorStop(0, '#2a333a');
    grad.addColorStop(0.5, '#55626c');
    grad.addColorStop(1, '#2a333a');
    c2.fillStyle = grad;
    c2.fillRect(x, 0, 36, h);
  }
});
roofTex.wrapS = THREE.RepeatWrapping;
roofTex.repeat.set(4, 1);
const roof = box(g, 9.8, 0.08, 1.8, std({ map: roofTex, roughness: 0.6, metalness: 0.4 }), 0, 2.95, -0.2);
roof.rotation.x = 0.18;

// Pita atas magenta dengan slogan dan empat badge produk.
await maybeYield();
const bandTex = canvasTexture(2048, 380, (c2, w, h) => {
  const grad = c2.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, '#d81b60');
  grad.addColorStop(0.5, '#f43f6e');
  grad.addColorStop(1, '#ff5a8a');
  c2.fillStyle = grad;
  c2.fillRect(0, 0, w, h);
  c2.textAlign = 'center';
  c2.fillStyle = '#ffffff';
  c2.font = `700 124px ${FONT_STACK}`;
  c2.fillText('Terang Lampunya, Panjang Umurnya.', w / 2, 148);
  // Badge 1: oranye Hemat Energi 50 persen.
  c2.fillStyle = '#f59e0b';
  rr(c2, 90, 205, 400, 110, 20);
  c2.fill();
  c2.fillStyle = '#ffffff';
  c2.font = `600 44px ${FONT_STACK}`;
  c2.fillText('Hemat Energi', 250, 272);
  c2.font = `700 84px ${FONT_STACK}`;
  c2.fillText('50%', 425, 288);
  // Badge 2: hijau Teknologi Overheat Protection.
  c2.fillStyle = '#22a85a';
  rr(c2, 565, 205, 440, 110, 20);
  c2.fill();
  c2.fillStyle = '#ffffff';
  c2.font = `600 42px ${FONT_STACK}`;
  c2.fillText('Teknologi', 680, 272);
  c2.strokeStyle = '#ffffff';
  c2.lineWidth = 4;
  rr(c2, 790, 222, 190, 76, 14);
  c2.stroke();
  c2.font = `600 30px ${FONT_STACK}`;
  c2.fillText('Overheat', 885, 254);
  c2.fillText('Protection', 885, 288);
  // Badge 3: biru muda SUPER BRIGHT.
  c2.fillStyle = '#a5d8f5';
  rr(c2, 1080, 205, 410, 110, 20);
  c2.fill();
  c2.fillStyle = '#ffffff';
  c2.font = `700 62px ${FONT_STACK}`;
  c2.fillText('SUPER BRIGHT', 1285, 280);
  // Badge 4: garis putih Awet 15000 Jam.
  c2.strokeStyle = '#ffffff';
  c2.lineWidth = 5;
  rr(c2, 1565, 205, 400, 110, 20);
  c2.stroke();
  c2.fillStyle = '#ffffff';
  c2.font = `600 44px ${FONT_STACK}`;
  c2.fillText('Awet', 1650, 272);
  c2.font = `700 76px ${FONT_STACK}`;
  c2.fillText('15000', 1810, 284);
  c2.font = `600 40px ${FONT_STACK}`;
  c2.fillText('Jam', 1915, 272);
});
const bandMat = std({
  map: bandTex,
  emissiveMap: bandTex,
  emissive: new THREE.Color(0xffffff),
  emissiveIntensity: 0.12,
  roughness: 0.55,
});
box(g, 9.4, 1.5, 0.16, std({ color: 0x1c262c, roughness: 0.8 }), 0, 1.95, -0.48);
plane(g, 9.24, 1.42, bandMat, 0, 1.95, -0.39);
const glow = glowPlane(g, 10.5, 2.6, 0xff8fb8, 0, 1.95, -0.2);
// Tabung fluorescent terang di atas pita.
const tubeMat = std({
  color: 0xffffff,
  emissive: new THREE.Color(0xffffff),
  emissiveIntensity: 0.8,
  roughness: 0.3,
});
const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 5.6, 12), tubeMat);
tube.rotation.z = Math.PI / 2;
tube.position.set(0, 2.82, -0.25);
g.add(tube);
box(g, 5.8, 0.07, 0.22, std({ color: 0xd8dde0, roughness: 0.5, metalness: 0.3 }), 0, 2.9, -0.28);
const tubeGlow = glowPlane(g, 6.4, 1.1, 0xffffff, 0, 2.8, -0.12);

// Pintu folding navy bergelombang vertikal berhuruf Hannochs.
await maybeYield();
const doorTex = canvasTexture(1800, 900, (c2, w, h) => {
  c2.fillStyle = '#0a1e5a';
  c2.fillRect(0, 0, w, h);
  // Gelombang vertikal pintu folding di bawah huruf.
  for (let x = 0; x < w; x += 46) {
    const grad = c2.createLinearGradient(x, 0, x + 46, 0);
    grad.addColorStop(0, '#061238');
    grad.addColorStop(0.35, '#12286e');
    grad.addColorStop(0.55, '#1d3a8c');
    grad.addColorStop(0.75, '#0d2058');
    grad.addColorStop(1, '#061238');
    c2.fillStyle = grad;
    c2.fillRect(x, 0, 46, h);
    c2.fillStyle = 'rgba(190,215,255,0.16)';
    c2.fillRect(x + 22, 0, 3, h);
  }
  // Huruf besar putih Hannochs.
  c2.textAlign = 'left';
  c2.textBaseline = 'alphabetic';
  c2.fillStyle = '#f4f6fa';
  c2.font = `700 330px ${FONT_STACK}`;
  const word = 'Hannochs';
  const totalW = c2.measureText(word).width;
  const startX = (w - totalW) / 2;
  const baseY = 560;
  c2.fillText(word, startX, baseY);
  // Detail crosshair pada huruf o: lingkaran dan garis bidik navy.
  const beforeO = c2.measureText('Hann').width;
  const oW = c2.measureText('o').width;
  const ox = startX + beforeO + oW / 2;
  const oy = baseY - 105;
  c2.strokeStyle = '#0a1e5a';
  c2.lineWidth = 13;
  c2.beginPath();
  c2.moveTo(ox - oW * 0.52, oy);
  c2.lineTo(ox + oW * 0.52, oy);
  c2.moveTo(ox, oy - 105);
  c2.lineTo(ox, oy + 105);
  c2.stroke();
  c2.fillStyle = '#0a1e5a';
  c2.beginPath();
  c2.arc(ox, oy, 26, 0, Math.PI * 2);
  c2.fill();
  // Slogan miring di bawah huruf besar.
  c2.fillStyle = '#f4f6fa';
  c2.font = `italic 700 118px ${FONT_STACK}`;
  const slogan = 'NYALAKAN DUNIAMU...';
  const sW = c2.measureText(slogan).width;
  c2.fillText(slogan, (w - sW) / 2, 710);
  // Garis sambungan tengah pintu di atas huruf.
  c2.fillStyle = 'rgba(2,6,24,0.85)';
  c2.fillRect(w / 2 - 3, 0, 6, h);
  c2.fillStyle = 'rgba(190,215,255,0.1)';
  c2.fillRect(w / 2 + 3, 0, 2, h);
});
const doorMat = std({
  map: doorTex,
  emissiveMap: doorTex,
  emissive: new THREE.Color(0xffffff),
  emissiveIntensity: 0.03,
  roughness: 0.55,
  metalness: 0.3,
});
plane(g, 8.8, 3.15, doorMat, 0, -0.62, -0.5);
// Dua gagang pintu di sambungan tengah dan rel bawah.
const handleMat = std({ color: 0x14181c, roughness: 0.4, metalness: 0.6 });
[-0.14, 0.14].forEach((x) => box(g, 0.07, 0.42, 0.08, handleMat, x, -0.55, -0.44));
box(g, 8.8, 0.1, 0.08, std({ color: 0x2a3438, roughness: 0.7 }), 0, -2.22, -0.46);
box(g, 8.8, 0.12, 0.5, std({ color: 0x8f969a, roughness: 0.95 }), 0, GROUND_Y + 0.05, -0.25);

ground(g, std({ color: 0x5a5f5c, roughness: 1 }), 26, 12, 2.8);
const spill = spillPlane(g, 9, 4.5, 0xff9ec4, 0, 1.6);
await maybeYield();
return (v) => {
  bandMat.emissiveIntensity = 0.12 + 1.15 * v;
  doorMat.emissiveIntensity = 0.03 + 0.14 * v;
  tubeMat.emissiveIntensity = 0.8 + 1.6 * v;
  tubeLight.intensity = 1.2 + 3 * v;
  front.intensity = 6 * v;
  glow.opacity = 0.28 * v;
  tubeGlow.opacity = 0.3 * v;
  spill.opacity = 0.3 * v;
};
    
}
