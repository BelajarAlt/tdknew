// Adegan produk panggung: standing-sign. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
//
// Putaran sign kecil (2026-12-18): fase ini kini satu latar yang
// sama (teras hotel-resto dan area parkirnya di senja hari) berisi
// banyak sign kecil sekaligus, meniru pengerjaan asli Talenta di
// Drive: standing sign Le Semar (NO OUTSIDE FOOD & DRINK ALLOWED),
// tiang penunjuk arah berdaun panah (PARKIR, MUSHOLLA, TOILET,
// KELUAR), papan peringatan kuning CCTV 24 JAM, totem parkir MASUK
// MOBIL dengan palang otomatis, plat panah dinding KELUAR/PARKIR,
// lightbox TOILET biru, dan papan larangan DILARANG MEROKOK.
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0xbdd3e8, 0x3a4638, 0.8));
const sun = new THREE.DirectionalLight(0xffb020, 1.15);
sun.position.set(-7, 8, 6);
g.add(sun);
const lampLight = new THREE.PointLight(0xffb020, 0, 14, 1.6);
lampLight.position.set(1.8, GROUND_Y + 3.6, 1.6);
g.add(lampLight);

// Teras hotel-resto: paving batu di depan, petak batu berumput di
// belakang, aspal parkir di kanan, dinding putih di kejauhan.
await maybeYield();
const slabTex = canvasTexture(512, 512, (c2, w, h) => {
  c2.fillStyle = '#7e868d';
  c2.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 128) {
    for (let x = 0; x < w; x += 128) {
      const shade = 124 + ((x + y) % 3) * 10;
      c2.fillStyle = `rgb(${shade},${shade + 4},${shade + 8})`;
      c2.fillRect(x + 3, y + 3, 122, 122);
    }
  }
});
slabTex.wrapS = THREE.RepeatWrapping;
slabTex.wrapT = THREE.RepeatWrapping;
slabTex.repeat.set(5, 3);
ground(g, std({ map: slabTex, roughness: 0.95 }), 28, 9, 5.2);
await maybeYield();
const paverTex = canvasTexture(512, 512, (c2, w, h) => {
  c2.fillStyle = '#52703a';
  c2.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 128) {
    for (let x = 0; x < w; x += 128) {
      c2.fillStyle = '#c9a87e';
      c2.fillRect(x + 9, y + 9, 110, 110);
      c2.fillStyle = 'rgba(110,82,54,0.25)';
      c2.fillRect(x + 9, y + 100, 110, 19);
    }
  }
});
paverTex.wrapS = THREE.RepeatWrapping;
paverTex.wrapT = THREE.RepeatWrapping;
paverTex.repeat.set(4, 2);
const paver = new THREE.Mesh(new THREE.PlaneGeometry(28, 8), std({ map: paverTex, roughness: 0.95 }));
paver.rotation.x = -Math.PI / 2;
paver.position.set(0, GROUND_Y + 0.01, -2.6);
g.add(paver);
// Aspal parkir kanan dengan garis petak putih.
await maybeYield();
const asphaltTex = canvasTexture(512, 512, (c2, w, h) => {
  c2.fillStyle = '#33383c';
  c2.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i += 1) {
    c2.fillStyle = `rgba(255,255,255,${0.02 + (i % 5) * 0.008})`;
    c2.fillRect((i * 137) % w, (i * 89) % h, 3, 3);
  }
  c2.fillStyle = '#e8e8e2';
  c2.fillRect(0, 20, w, 10);
  c2.fillRect(0, h - 30, w, 10);
  for (let x = 0; x <= w; x += 128) c2.fillRect(x, 20, 9, h - 50);
});
asphaltTex.wrapS = THREE.RepeatWrapping;
asphaltTex.repeat.set(1.6, 1);
const asphalt = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 6.4), std({ map: asphaltTex, roughness: 1 }));
asphalt.rotation.x = -Math.PI / 2;
asphalt.position.set(5.4, GROUND_Y + 0.02, 1.2);
g.add(asphalt);
// Dinding putih belakang dan semak.
box(g, 17, 1.5, 0.3, std({ color: 0xe9e6dd, roughness: 0.95 }), 0, GROUND_Y + 0.75, -6.2);
for (let i = 0; i < 8; i += 1) box(g, 0.16, 0.7, 0.34, std({ color: 0x8f9699, roughness: 0.9 }), -5.2 + i * 1.5, GROUND_Y + 0.75, -6.2);
const bushMat = std({ color: 0x38692f, roughness: 1 });
[-6, -3.6, 3.6, 6.2].forEach((x) => {
  const bush = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 8), bushMat);
  bush.position.set(x, GROUND_Y + 1.75, -6.5);
  bush.scale.y = 0.65;
  g.add(bush);
});

// Pendopo di kiri: pilar cokelat beralas hitam dan atap genteng.
const pillarMat = std({ color: 0x7a4a28, roughness: 0.85 });
const baseMat = std({ color: 0x1c1f22, roughness: 0.8 });
[-4.4, -0.2].forEach((x) => {
  box(g, 0.34, 3.6, 0.34, pillarMat, x, GROUND_Y + 1.8, -3.2);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.52, 1.1, 4), baseMat);
  base.rotation.y = Math.PI / 4;
  base.position.set(x, GROUND_Y + 0.55, -3.2);
  g.add(base);
});
await maybeYield();
const roofTex = canvasTexture(512, 256, (c2, w, h) => {
  c2.fillStyle = '#454c54';
  c2.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 36) {
    for (let x = 0; x < w; x += 36) {
      c2.fillStyle = (x + y) % 72 ? '#515963' : '#3d434b';
      c2.beginPath();
      c2.arc(x + 18, y + 36, 18, Math.PI, 0);
      c2.fill();
    }
  }
});
roofTex.wrapS = THREE.RepeatWrapping;
roofTex.repeat.set(3, 1);
const roof = box(g, 7.4, 0.12, 3.2, std({ map: roofTex, roughness: 0.85 }), -2.3, GROUND_Y + 4.05, -3.4);
roof.rotation.x = 0.28;
await maybeYield();
const fasciaTex = canvasTexture(1024, 90, (c2, w, h) => {
  c2.fillStyle = '#a87347';
  c2.fillRect(0, 0, w, h);
  c2.fillStyle = '#84552f';
  for (let x = 0; x < w; x += 64) {
    c2.beginPath();
    c2.moveTo(x, 8);
    c2.lineTo(x + 32, h - 8);
    c2.lineTo(x + 64, 8);
    c2.closePath();
    c2.fill();
  }
});
fasciaTex.wrapS = THREE.RepeatWrapping;
fasciaTex.repeat.set(2, 1);
plane(g, 7.4, 0.42, std({ map: fasciaTex, roughness: 0.85 }), -2.3, GROUND_Y + 3.62, -1.95);
const woodMat = std({ color: 0x8a5a34, roughness: 0.85 });
box(g, 1.6, 0.08, 0.9, woodMat, -1.4, GROUND_Y + 0.85, -3.6);
[[-3.2, -3.6], [-1.9, -3.0], [-1.0, -4.2]].forEach(([x, z]) => {
  box(g, 0.5, 0.06, 0.5, woodMat, x, GROUND_Y + 0.5, z);
  box(g, 0.5, 0.7, 0.06, woodMat, x, GROUND_Y + 0.85, z - 0.24);
});

// ---------- Standing sign Le Semar (tetap jadi salah satu sign) ----------
await maybeYield();
const signTex = canvasTexture(768, 1152, (c2, w, h) => {
  c2.fillStyle = '#14161a';
  c2.fillRect(0, 0, w, h);
  c2.textAlign = 'center';
  c2.fillStyle = '#ffffff';
  c2.font = '600 54px Georgia, serif';
  c2.fillText('Le Semar', w / 2 + 30, 86);
  c2.font = `500 25px ${FONT_STACK}`;
  c2.fillText('H O T E L   K A R A W A C I', w / 2 + 30, 122);
  c2.strokeStyle = '#ffffff';
  c2.lineWidth = 3;
  c2.beginPath();
  c2.arc(w / 2 - 150, 82, 26, 0, Math.PI * 2);
  c2.stroke();
  c2.beginPath();
  c2.arc(w / 2 - 150, 82, 14, 0, Math.PI * 2);
  c2.stroke();
  c2.fillStyle = '#f7f7f4';
  rr(c2, 44, 156, w - 88, 700, 36);
  c2.fill();
  c2.fillStyle = '#14161a';
  c2.beginPath();
  c2.arc(300, 430, 92, Math.PI, 0);
  c2.fill();
  c2.fillRect(208, 452, 184, 26);
  c2.beginPath();
  c2.arc(300, 500, 92, 0, Math.PI);
  c2.fill();
  c2.beginPath();
  c2.moveTo(452, 356);
  c2.lineTo(566, 356);
  c2.lineTo(548, 532);
  c2.lineTo(470, 532);
  c2.closePath();
  c2.fill();
  c2.strokeStyle = '#14161a';
  c2.lineWidth = 13;
  c2.beginPath();
  c2.moveTo(520, 356);
  c2.lineTo(548, 300);
  c2.lineTo(592, 300);
  c2.stroke();
  c2.strokeStyle = '#d22630';
  c2.lineWidth = 30;
  c2.beginPath();
  c2.arc(w / 2, 452, 196, 0, Math.PI * 2);
  c2.stroke();
  c2.beginPath();
  c2.moveTo(w / 2 - 138, 314);
  c2.lineTo(w / 2 + 138, 590);
  c2.stroke();
  c2.fillStyle = '#d22630';
  c2.font = `700 52px ${FONT_STACK}`;
  c2.fillText('NO OUTSIDE FOOD &', w / 2, 716);
  c2.fillText('DRINK ALLOWED', w / 2, 772);
  c2.fillStyle = '#14161a';
  c2.font = `700 38px ${FONT_STACK}`;
  c2.fillText('DILARANG MEMBAWA MAKANAN', w / 2, 822);
  c2.fillText('DAN MINUMAN DARI LUAR', w / 2, 864);
  c2.fillStyle = '#f7f7f4';
  rr(c2, 44, 884, w - 88, 212, 28);
  c2.fill();
  c2.fillStyle = '#14161a';
  c2.font = `600 27px ${FONT_STACK}`;
  c2.fillText('MANAGEMENT TIDAK BERTANGGUNG JAWAB', w / 2, 946);
  c2.fillText('ATAS SEGALA BENTUK KERUGIAN YANG TIMBUL', w / 2, 984);
  c2.fillText('AKIBAT PENGGUNAAN MAKANAN DAN MINUMAN', w / 2, 1022);
  c2.fillText('YANG DIBAWA DARI LUAR HOTEL', w / 2, 1060);
});
const signFaceMat = std({
  map: signTex,
  emissiveMap: signTex,
  emissive: new THREE.Color(0xffffff),
  emissiveIntensity: 0.06,
  roughness: 0.55,
});
const frameMat = std({ color: 0x14161a, roughness: 0.6, metalness: 0.3 });
const legMat = std({ color: 0x14161a, roughness: 0.5, metalness: 0.5 });
const semarX = -2.3;
const semarZ = 0.1;
box(g, 1.56, 2.34, 0.07, frameMat, semarX, 0.32, semarZ);
plane(g, 1.48, 2.26, signFaceMat, semarX, 0.32, semarZ + 0.042);
const signBack = plane(g, 1.48, 2.26, signFaceMat, semarX, 0.32, semarZ - 0.042);
signBack.rotation.y = Math.PI;
strut(g, semarX - 0.62, -0.8, semarZ + 0.02, semarX - 0.68, GROUND_Y, semarZ + 0.1, 0.028, legMat);
strut(g, semarX + 0.62, -0.8, semarZ + 0.02, semarX + 0.68, GROUND_Y, semarZ + 0.1, 0.028, legMat);
strut(g, semarX - 0.5, -0.8, semarZ - 0.02, semarX - 0.56, GROUND_Y, semarZ - 0.55, 0.024, legMat);
strut(g, semarX + 0.5, -0.8, semarZ - 0.02, semarX + 0.56, GROUND_Y, semarZ - 0.55, 0.024, legMat);
strut(g, semarX - 0.66, GROUND_Y + 0.5, semarZ + 0.08, semarX + 0.66, GROUND_Y + 0.5, semarZ + 0.08, 0.02, legMat);

// ---------- Papan peringatan CCTV kuning (kiri depan) ----------
await maybeYield();
const cctvTex = canvasTexture(512, 640, (c2, w, h) => {
  c2.fillStyle = '#f5c81e';
  c2.fillRect(0, 0, w, h);
  c2.strokeStyle = '#14161a';
  c2.lineWidth = 14;
  c2.strokeRect(14, 14, w - 28, h - 28);
  // Ikon kamera CCTV hitam.
  c2.fillStyle = '#14161a';
  c2.save();
  c2.translate(w / 2, 180);
  c2.rotate(0.5);
  c2.fillRect(-150, -52, 250, 104);
  c2.fillRect(86, -30, 60, 60);
  c2.restore();
  c2.fillRect(w / 2 - 16, 268, 32, 44);
  c2.fillRect(w / 2 - 70, 306, 140, 20);
  c2.textAlign = 'center';
  c2.font = `800 92px ${FONT_STACK}`;
  c2.fillText('PERHATIAN', w / 2, 432);
  c2.font = `700 44px ${FONT_STACK}`;
  c2.fillText('AREA INI DALAM', w / 2, 492);
  c2.fillText('PENGAWASAN', w / 2, 544);
  c2.font = `800 64px ${FONT_STACK}`;
  c2.fillText('CCTV 24 JAM', w / 2, 612);
});
const cctvMat = std({ map: cctvTex, emissiveMap: cctvTex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.05, roughness: 0.5 });
const postMat = std({ color: 0x2b2f33, roughness: 0.6, metalness: 0.4 });
const cctvX = -4.3;
const cctvZ = 1.5;
const cctvBoard = box(g, 1.25, 1.56, 0.06, std({ color: 0x14161a, roughness: 0.6 }), cctvX, GROUND_Y + 1.55, cctvZ);
cctvBoard.rotation.y = 0.18;
const cctvFace = plane(g, 1.17, 1.48, cctvMat, cctvX + 0.007, GROUND_Y + 1.55, cctvZ + 0.036);
cctvFace.rotation.y = 0.18;
strut(g, cctvX - 0.4, GROUND_Y + 0.85, cctvZ - 0.05, cctvX - 0.42, GROUND_Y, cctvZ - 0.08, 0.03, postMat);
strut(g, cctvX + 0.4, GROUND_Y + 0.85, cctvZ + 0.02, cctvX + 0.42, GROUND_Y, cctvZ + 0.05, 0.03, postMat);

// ---------- Tiang penunjuk arah berdaun panah (tengah) ----------
const bladeTex = (label: string, arrowRight: boolean, bg: string) =>
  canvasTexture(768, 168, (c2, w, h) => {
    c2.fillStyle = bg;
    c2.beginPath();
    if (arrowRight) {
      c2.moveTo(0, 6);
      c2.lineTo(w - 84, 6);
      c2.lineTo(w, h / 2);
      c2.lineTo(w - 84, h - 6);
      c2.lineTo(0, h - 6);
    } else {
      c2.moveTo(84, 6);
      c2.lineTo(w, 6);
      c2.lineTo(w, h - 6);
      c2.lineTo(84, h - 6);
      c2.lineTo(0, h / 2);
    }
    c2.closePath();
    c2.fill();
    c2.strokeStyle = 'rgba(255,255,255,0.85)';
    c2.lineWidth = 5;
    c2.stroke();
    c2.fillStyle = '#ffffff';
    c2.textAlign = 'center';
    c2.font = `800 84px ${FONT_STACK}`;
    c2.fillText(label, arrowRight ? w / 2 - 30 : w / 2 + 30, h / 2 + 30);
  });
const postX = 1.7;
const postZ = 0.9;
box(g, 0.16, 3.5, 0.16, postMat, postX, GROUND_Y + 1.75, postZ);
box(g, 0.5, 0.18, 0.5, postMat, postX, GROUND_Y + 0.09, postZ);
const blades: Array<[string, boolean, string, number]> = [
  ['PARKIR', true, '#1d7a3a', 3.18],
  ['MUSHOLLA', true, '#1d7a3a', 2.72],
  ['TOILET', true, '#1d6fb8', 2.26],
  ['KELUAR', false, '#1d7a3a', 1.8],
];
const bladeMats: StdMat[] = [];
for (const [label, right, bg, y] of blades) {
  await maybeYield();
  const tex = bladeTex(label, right, bg);
  const mat = std({ map: tex, emissiveMap: tex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.05, roughness: 0.5, transparent: true });
  bladeMats.push(mat);
  const bx = postX + (right ? 1.02 : -1.02);
  const blade = plane(g, 1.95, 0.43, mat, bx, GROUND_Y + y, postZ + 0.02);
  const bladeBack = plane(g, 1.95, 0.43, mat, bx, GROUND_Y + y, postZ - 0.02);
  bladeBack.rotation.y = Math.PI;
  box(g, 1.95, 0.43, 0.03, std({ color: 0x1d7a3a, roughness: 0.6 }), bx, GROUND_Y + y, postZ);
}

// ---------- Papan larangan merokok (dekat pilar pendopo) ----------
await maybeYield();
const noSmokeTex = canvasTexture(512, 640, (c2, w, h) => {
  c2.fillStyle = '#f7f7f4';
  c2.fillRect(0, 0, w, h);
  c2.strokeStyle = '#c9c9c2';
  c2.lineWidth = 8;
  c2.strokeRect(10, 10, w - 20, h - 20);
  // Ikon rokok.
  c2.fillStyle = '#14161a';
  c2.fillRect(120, 300, 240, 34);
  c2.fillStyle = '#e8a33d';
  c2.fillRect(120, 300, 52, 34);
  c2.strokeStyle = '#14161a';
  c2.lineWidth = 9;
  c2.beginPath();
  c2.moveTo(372, 292);
  c2.bezierCurveTo(350, 250, 392, 228, 372, 186);
  c2.stroke();
  c2.strokeStyle = '#d22630';
  c2.lineWidth = 26;
  c2.beginPath();
  c2.arc(w / 2, 268, 150, 0, Math.PI * 2);
  c2.stroke();
  c2.beginPath();
  c2.moveTo(w / 2 - 106, 162);
  c2.lineTo(w / 2 + 106, 374);
  c2.stroke();
  c2.fillStyle = '#14161a';
  c2.textAlign = 'center';
  c2.font = `800 58px ${FONT_STACK}`;
  c2.fillText('DILARANG', w / 2, 492);
  c2.fillText('MEROKOK', w / 2, 554);
  c2.font = `600 30px ${FONT_STACK}`;
  c2.fillText('DI AREA INI', w / 2, 598);
});
const noSmokeMat = std({ map: noSmokeTex, emissiveMap: noSmokeTex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.05, roughness: 0.55 });
const nsX = -0.85;
const nsZ = -1.05;
box(g, 0.95, 1.19, 0.05, std({ color: 0x3a3f44, roughness: 0.6 }), nsX, GROUND_Y + 1.45, nsZ);
plane(g, 0.89, 1.13, noSmokeMat, nsX, GROUND_Y + 1.45, nsZ + 0.031);
strut(g, nsX, GROUND_Y + 0.9, nsZ, nsX, GROUND_Y, nsZ, 0.03, postMat);

// ---------- Plat panah dinding KELUAR / PARKIR ----------
const wallPlateTex = (label: string, arrowRight: boolean, bg: string) =>
  canvasTexture(512, 512, (c2, w, h) => {
    c2.fillStyle = bg;
    c2.fillRect(0, 0, w, h);
    c2.fillStyle = '#ffffff';
    c2.beginPath();
    if (arrowRight) {
      c2.moveTo(110, 170);
      c2.lineTo(300, 170);
      c2.lineTo(300, 110);
      c2.lineTo(430, 225);
      c2.lineTo(300, 340);
      c2.lineTo(300, 280);
      c2.lineTo(110, 280);
    } else {
      c2.moveTo(402, 170);
      c2.lineTo(212, 170);
      c2.lineTo(212, 110);
      c2.lineTo(82, 225);
      c2.lineTo(212, 340);
      c2.lineTo(212, 280);
      c2.lineTo(402, 280);
    }
    c2.closePath();
    c2.fill();
    c2.textAlign = 'center';
    c2.font = `800 96px ${FONT_STACK}`;
    c2.fillText(label, w / 2, 452);
  });
const plateMats: StdMat[] = [];
const plates: Array<[string, boolean, string, number]> = [
  ['KELUAR', false, '#1d7a3a', 3.3],
  ['PARKIR', true, '#1d6fb8', 4.35],
];
for (const [label, right, bg, x] of plates) {
  await maybeYield();
  const tex = wallPlateTex(label, right, bg);
  const mat = std({ map: tex, emissiveMap: tex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.05, roughness: 0.5 });
  plateMats.push(mat);
  box(g, 1.18, 1.18, 0.05, std({ color: 0x2b2f33, roughness: 0.6 }), x, GROUND_Y + 1.85, -6.02);
  plane(g, 1.11, 1.11, mat, x, GROUND_Y + 1.85, -5.99);
}

// ---------- Lightbox TOILET biru di dinding ----------
await maybeYield();
const toiletTex = canvasTexture(512, 768, (c2, w, h) => {
  c2.fillStyle = '#1256a8';
  c2.fillRect(0, 0, w, h);
  c2.strokeStyle = '#ffffff';
  c2.lineWidth = 8;
  c2.beginPath();
  c2.arc(w / 2, 250, 150, 0, Math.PI * 2);
  c2.stroke();
  // Piktogram orang.
  c2.fillStyle = '#ffffff';
  c2.beginPath();
  c2.arc(w / 2, 168, 34, 0, Math.PI * 2);
  c2.fill();
  c2.fillRect(w / 2 - 16, 210, 32, 92);
  c2.fillRect(w / 2 - 52, 216, 18, 76);
  c2.fillRect(w / 2 + 34, 216, 18, 76);
  c2.fillRect(w / 2 - 30, 302, 24, 78);
  c2.fillRect(w / 2 + 6, 302, 24, 78);
  c2.textAlign = 'center';
  c2.font = `800 96px ${FONT_STACK}`;
  c2.fillText('TOILET', w / 2, 540);
  c2.font = `600 44px ${FONT_STACK}`;
  c2.fillText('Toilet Wanita', w / 2, 612);
  c2.font = `500 34px ${FONT_STACK}`;
  c2.fillText('Ladies Toilet', w / 2, 662);
});
const toiletMat = std({ map: toiletTex, emissiveMap: toiletTex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.12, roughness: 0.4 });
box(g, 1.06, 1.6, 0.22, std({ color: 0xb9c0c4, roughness: 0.4, metalness: 0.5 }), 6.3, GROUND_Y + 2.45, -6.0);
plane(g, 0.98, 1.52, toiletMat, 6.3, GROUND_Y + 2.45, -5.88);
const toiletGlow = glowPlane(g, 1.9, 2.6, 0x4d9be8, 6.3, GROUND_Y + 2.45, -5.82);

// ---------- Totem parkir MASUK MOBIL + palang otomatis ----------
await maybeYield();
const totemTex = canvasTexture(512, 1024, (c2, w, h) => {
  c2.fillStyle = '#f2f2ee';
  c2.fillRect(0, 0, w, h);
  c2.fillStyle = '#1d6fb8';
  c2.fillRect(0, 0, w, 150);
  c2.fillStyle = '#ffffff';
  c2.textAlign = 'center';
  c2.font = `700 52px ${FONT_STACK}`;
  c2.fillText('Selamat Datang', w / 2, 96);
  // Panah masuk.
  c2.fillStyle = '#1d6fb8';
  c2.beginPath();
  c2.moveTo(96, 330);
  c2.lineTo(300, 330);
  c2.lineTo(300, 258);
  c2.lineTo(452, 400);
  c2.lineTo(300, 542);
  c2.lineTo(300, 470);
  c2.lineTo(96, 470);
  c2.closePath();
  c2.fill();
  c2.font = `800 96px ${FONT_STACK}`;
  c2.fillText('MASUK', w / 2, 660);
  c2.fillText('MOBIL', w / 2, 762);
  c2.fillStyle = '#14161a';
  c2.font = `700 40px ${FONT_STACK}`;
  c2.fillText('HATI-HATI', w / 2, 880);
  c2.fillText('PALANG OTOMATIS', w / 2, 932);
});
const totemMat = std({ map: totemTex, emissiveMap: totemTex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.08, roughness: 0.45 });
const totX = 4.5;
const totZ = 0.4;
box(g, 0.78, 2.5, 0.3, std({ color: 0xd8dcd8, roughness: 0.5, metalness: 0.3 }), totX, GROUND_Y + 1.25, totZ);
plane(g, 0.7, 2.4, totemMat, totX, GROUND_Y + 1.25, totZ + 0.16);
const totemBack = plane(g, 0.7, 2.4, totemMat, totX, GROUND_Y + 1.25, totZ - 0.16);
totemBack.rotation.y = Math.PI;
box(g, 0.9, 0.16, 0.42, std({ color: 0x2b2f33, roughness: 0.6 }), totX, GROUND_Y + 0.08, totZ);
// Palang otomatis merah-putih terangkat miring.
await maybeYield();
const armTex = canvasTexture(512, 64, (c2, w, h) => {
  for (let x = 0; x < w; x += 64) {
    c2.fillStyle = (x / 64) % 2 ? '#f2f2ee' : '#d22630';
    c2.fillRect(x, 0, 64, h);
  }
});
const arm = box(g, 2.1, 0.16, 0.08, std({ map: armTex, roughness: 0.5 }), totX + 1.28, GROUND_Y + 1.5, totZ);
arm.rotation.z = 0.32;
box(g, 0.34, 0.9, 0.3, std({ color: 0xe8a33d, roughness: 0.55 }), totX + 0.55, GROUND_Y + 0.45, totZ);

// ---------- Lampu taman dan tumpahan cahaya ----------
const lampPost = (x: number, z: number) => {
  box(g, 0.09, 2.9, 0.09, postMat, x, GROUND_Y + 1.45, z);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), std({ color: 0xfff2cf, emissive: new THREE.Color(0xffb020), emissiveIntensity: 0.4, roughness: 0.3 }));
  bulb.position.set(x, GROUND_Y + 3.0, z);
  g.add(bulb);
  return bulb;
};
const bulbA = lampPost(1.7, 2.6);
const bulbB = lampPost(-4.9, -1.4);
const spill = spillPlane(g, 9, 5, 0xffb020, 0.4, 1.2);
const spillBlue = spillPlane(g, 3.2, 2.6, 0x4d9be8, 6.3, -5.2);

// Pot tanaman di kanan depan.
box(g, 1.7, 0.34, 0.8, std({ color: 0x6a7278, roughness: 0.9 }), 7.3, GROUND_Y + 0.17, 2.6);
box(g, 1.55, 0.1, 0.65, std({ color: 0x4a3826, roughness: 1 }), 7.3, GROUND_Y + 0.36, 2.6);
const leafMat = std({ color: 0x3f9142, roughness: 1, side: THREE.DoubleSide });
const leafMat2 = std({ color: 0x57b45e, roughness: 1, side: THREE.DoubleSide });
for (let i = 0; i < 7; i += 1) {
  leaf(g, i % 2 ? leafMat2 : leafMat, 1.1, 6.9 + (i % 3) * 0.4, GROUND_Y + 0.75, 2.6 + ((i * 37) % 3) * 0.12, -0.7 + i * 0.22, i * 0.9);
}

await maybeYield();
return (v) => {
  const glow = 0.05 + 0.3 * v;
  signFaceMat.emissiveIntensity = 0.06 + 0.14 * v;
  cctvMat.emissiveIntensity = glow;
  noSmokeMat.emissiveIntensity = glow;
  bladeMats.forEach((m) => { m.emissiveIntensity = glow; });
  plateMats.forEach((m) => { m.emissiveIntensity = glow; });
  toiletMat.emissiveIntensity = 0.12 + 0.55 * v;
  totemMat.emissiveIntensity = 0.08 + 0.3 * v;
  lampLight.intensity = 26 * v;
  bulbA.material.emissiveIntensity = 0.4 + 2.2 * v;
  bulbB.material.emissiveIntensity = 0.4 + 2.2 * v;
  sun.intensity = 1.15 - 0.35 * v;
};
    
}
