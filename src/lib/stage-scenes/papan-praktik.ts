// Adegan produk panggung: papan-praktik. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0xd8e8ee, 0x5a5a4a, 0.9));
const sun = new THREE.DirectionalLight(0xffe8c8, 1.4);
sun.position.set(-5, 8, 6);
g.add(sun);
const lamp = new THREE.PointLight(0xffe2b0, 0, 8, 1.8);
lamp.position.set(0, 2.15, 0.9);
g.add(lamp);

// Fasad ruko cokelat oranye dengan jendela gelap dan pilar garis.
box(g, 7.5, 5.0, 0.6, std({ color: 0x9a5a34, roughness: 0.95 }), -1.6, 0.3, -2.0);
box(g, 3.6, 5.0, 0.6, std({ color: 0xd96c2c, roughness: 0.95 }), 3.9, 0.3, -2.0);
box(g, 11.1, 0.3, 0.9, std({ color: 0x6e3f22, roughness: 0.9 }), 0.2, 2.9, -2.0);
await maybeYield();
const stripeTex = canvasTexture(128, 512, (c2, w, h) => {
  c2.fillStyle = '#f2ece2';
  c2.fillRect(0, 0, w, h);
  c2.fillStyle = '#c2272d';
  for (let x = 6; x < w; x += 32) c2.fillRect(x, 0, 13, h);
});
box(g, 0.85, 5.0, 0.2, std({ map: stripeTex, roughness: 0.9 }), -5.15, 0.3, -1.66);
const winMat = std({ color: 0x222a2e, roughness: 0.3, metalness: 0.25 });
[-3.6, -1.4, 0.9, 3.9].forEach((x) => box(g, 1.6, 1.5, 0.06, winMat, x, 1.25, -1.68));
box(g, 2.8, 2.2, 0.06, winMat, -2.4, -1.1, -1.68);
box(g, 1.2, 2.2, 0.06, std({ color: 0x3a2a1a, roughness: 0.8 }), 0.9, -1.1, -1.68);
// Spanduk kuning kecil di fasad kiri.
await maybeYield();
const spandukTex = canvasTexture(640, 160, (c2, w, h) => {
  c2.fillStyle = '#ffd60a';
  c2.fillRect(0, 0, w, h);
  c2.textAlign = 'center';
  c2.fillStyle = '#c2272d';
  c2.font = `700 62px ${FONT_STACK}`;
  c2.fillText('Nasi Soto Ayam', w / 2, 68);
  c2.fillStyle = '#20303a';
  c2.font = `600 44px ${FONT_STACK}`;
  c2.fillText('Rp. 14.000', w / 2, 126);
});
plane(g, 2.6, 0.65, std({ map: spandukTex, roughness: 0.9 }), -3.6, -0.15, -1.66);

// Kabel listrik padat melintang diagonal di atas.
const cableMat = std({ color: 0x14181c, roughness: 0.8 });
for (let i = 0; i < 7; i += 1) {
  const y0 = 3.6 - i * 0.13;
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8, y0 + 0.9, -0.9 - i * 0.06),
    new THREE.Vector3(-3, y0 + 0.15, -0.7 - i * 0.06),
    new THREE.Vector3(2.5, y0 - 0.25, -0.6 - i * 0.06),
    new THREE.Vector3(8, y0 - 0.7, -0.5 - i * 0.06),
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.02, 5), cableMat));
}

// Trotoar, tepi jalan, dan siluet mobil silver di belakang.
ground(g, std({ color: 0x8f969a, roughness: 0.98 }), 34, 46, 12);
box(g, 26, 0.1, 3.4, std({ color: 0x3c454b, roughness: 1 }), 0, GROUND_Y - 0.04, 5.2);
const carMat = std({ color: 0xb9bfc4, roughness: 0.35, metalness: 0.5 });
box(g, 2.9, 0.62, 1.15, carMat, 3.6, GROUND_Y + 0.55, -0.7);
box(g, 1.7, 0.5, 1.05, std({ color: 0x2a3438, roughness: 0.25, metalness: 0.3 }), 3.5, GROUND_Y + 1.08, -0.7);
const wheelMat = std({ color: 0x14181c, roughness: 0.9 });
[2.6, 4.6].forEach((x) => {
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.12, 14), wheelMat);
  wheel.rotation.x = Math.PI / 2;
  wheel.position.set(x, GROUND_Y + 0.26, -0.12);
  g.add(wheel);
});

// Tiang putih, brace diagonal, dan panel 2x2 berbingkai silver.
const poleMat = std({ color: 0xeef0ee, roughness: 0.45, metalness: 0.3 });
const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.7, 12), poleMat);
pole.position.set(0, GROUND_Y + 1.35, 0);
g.add(pole);
box(g, 0.5, 0.12, 0.5, std({ color: 0x9aa0a2, roughness: 0.9 }), 0, GROUND_Y + 0.06, 0);
strut(g, 0, GROUND_Y + 1.15, 0, -0.95, 0.12, 0, 0.03, poleMat);
strut(g, 0, GROUND_Y + 1.15, 0, 0.95, 0.12, 0, 0.03, poleMat);

await maybeYield();
const panelTex = canvasTexture(1600, 1250, (c2, w, h) => {
  c2.fillStyle = '#f8f9f7';
  c2.fillRect(0, 0, w, h);
  // Empat bidang panel (2x2) dengan margin dalam: setiap baris
  // teks dipaskan ke lebar bidangnya agar tidak pernah keluar
  // melewati pembagi tengah atau bingkai.
  const fit = (text: string, weight: number, size: number, maxW: number): void => {
    c2.font = `${weight} ${size}px ${FONT_STACK}`;
    const tw = c2.measureText(text).width;
    if (tw > maxW) c2.font = `${weight} ${Math.floor(size * (maxW / tw))}px ${FONT_STACK}`;
  };
  const fx = 64; // tepi kiri bidang kiri
  const fw = w / 2 - 128; // lebar isi bidang
  const rx = w / 2 + 64; // tepi kiri bidang kanan
  // Kiri atas: logo gigi, nama klinik, izin, jam, telepon.
  drawTooth(c2, fx + 78, 150, 210, '#1d9db4');
  drawTooth(c2, fx + 78, 150, 132, '#f8f9f7');
  drawTooth(c2, fx + 78, 148, 84, '#37b8cc');
  c2.textAlign = 'left';
  c2.fillStyle = '#14424e';
  fit('Klinik GIGI', 600, 64, fw - 190);
  c2.fillText('Klinik GIGI', fx + 185, 118);
  c2.fillStyle = '#c2272d';
  c2.font = 'italic 700 108px "Segoe Script", "Brush Script MT", Georgia, serif';
  const scriptW = c2.measureText('Widjaja').width;
  if (scriptW > fw - 185) {
    c2.font = `italic 700 ${Math.floor(108 * ((fw - 185) / scriptW))}px "Segoe Script", "Brush Script MT", Georgia, serif`;
  }
  c2.fillText('Widjaja', fx + 180, 238);
  c2.fillStyle = '#14424e';
  fit('IZIN KLINIK NO : 060122004040640005', 500, 34, fw);
  c2.fillText('IZIN KLINIK NO : 060122004040640005', fx, 350);
  fit("SENIN - JUM'AT", 700, 52, fw);
  c2.fillText("SENIN - JUM'AT", fx, 420);
  fit('Pukul : 09.00 - 20.00 WIB', 600, 48, fw);
  c2.fillText('Pukul : 09.00 - 20.00 WIB', fx, 482);
  fit('0877 1121 9191', 700, 52, fw);
  c2.fillText('0877 1121 9191', fx, 548);
  // Kanan atas dan kanan bawah: nama dokter satu baris dan
  // baris SIP kecil di bawahnya, semua di dalam bidang kanan.
  const doctor = (name: string, y: number): void => {
    c2.fillStyle = '#14181c';
    fit(name, 700, 62, fw);
    c2.fillText(name, rx, y);
    c2.fillStyle = '#5a6a72';
    fit('SIPDG : 446.9/46/IV/SIPDG.SCC/DPMPTSP/2024', 500, 30, fw);
    c2.fillText('SIPDG : 446.9/46/IV/SIPDG.SCC/DPMPTSP/2024', rx, y + 58);
  };
  doctor('Drg. Rudyanto Widjaja', 190);
  doctor('Drg. Christian Dewanto', h / 2 + 190);
  // Kiri bawah: bidang terang nyaris kosong seperti foto.
  c2.fillStyle = '#eef0ec';
  c2.fillRect(fx, h / 2 + 48, fw, h / 2 - 96);
  // Bingkai silver dan pembagi tengah digambar terakhir agar
  // bersih menimpa tepi bidang.
  c2.strokeStyle = '#9aa5a8';
  c2.lineWidth = 12;
  c2.strokeRect(10, 10, w - 20, h - 20);
  c2.beginPath();
  c2.moveTo(w / 2, 10);
  c2.lineTo(w / 2, h - 10);
  c2.moveTo(10, h / 2);
  c2.lineTo(w - 10, h / 2);
  c2.stroke();
});
const panelMat = std({
  map: panelTex,
  emissiveMap: panelTex,
  emissive: new THREE.Color(0xffffff),
  emissiveIntensity: 0.05,
  roughness: 0.55,
});
// Muka belakang diputar PI: rotasi itu sendiri membalik sumbu x
// lokal terhadap dunia, jadi tekstur normal terbaca benar dari
// sisi belakang. Flip repeat.x tambahan justru mencerminkannya.
const panelBackTex = panelTex.clone();
panelBackTex.needsUpdate = true;
const panelBackMat = std({
  map: panelBackTex,
  emissiveMap: panelBackTex,
  emissive: new THREE.Color(0xffffff),
  emissiveIntensity: 0.05,
  roughness: 0.55,
});
box(g, 2.5, 1.95, 0.08, std({ color: 0xc9ced1, roughness: 0.4, metalness: 0.55 }), 0, 1.05, 0);
plane(g, 2.42, 1.87, panelMat, 0, 1.05, 0.048);
const back = plane(g, 2.42, 1.87, panelBackMat, 0, 1.05, -0.048);
back.rotation.y = Math.PI;

// Lampu kecil di atas panel.
const lampMat = std({
  color: 0x3a464c,
  emissive: new THREE.Color(0xffe2b0),
  emissiveIntensity: 0,
  roughness: 0.5,
  metalness: 0.4,
});
box(g, 0.07, 0.3, 0.07, poleMat, 0, 2.15, 0);
const lampHead = box(g, 0.46, 0.12, 0.32, lampMat, 0, 2.32, 0.08);
lampHead.rotation.x = 0.35;
await maybeYield();
return (v) => {
  lamp.intensity = 6 * v;
  lampMat.emissiveIntensity = 2 * v;
  panelMat.emissiveIntensity = 0.04 + 0.14 * v;
  panelBackMat.emissiveIntensity = 0.04 + 0.14 * v;
};
    
}
