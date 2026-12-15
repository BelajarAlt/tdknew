// Adegan produk panggung: standing-sign. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): (v: number) => void {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0xeaf4f8, 0x5a6a52, 1.0));
const sun = new THREE.DirectionalLight(0xfff3da, 1.5);
sun.position.set(-6, 9, 7);
g.add(sun);

// Halaman hotel: paving batu abu di depan, petak batu berumput
// di belakang, dinding putih dan kolam di kejauhan.
const slabTex = canvasTexture(512, 512, (c2, w, h) => {
  c2.fillStyle = '#8f969c';
  c2.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 128) {
    for (let x = 0; x < w; x += 128) {
      const shade = 138 + ((x + y) % 3) * 10;
      c2.fillStyle = `rgb(${shade},${shade + 4},${shade + 8})`;
      c2.fillRect(x + 3, y + 3, 122, 122);
    }
  }
});
slabTex.wrapS = THREE.RepeatWrapping;
slabTex.wrapT = THREE.RepeatWrapping;
slabTex.repeat.set(5, 3);
ground(g, std({ map: slabTex, roughness: 0.95 }), 28, 9, 5.2);
const paverTex = canvasTexture(512, 512, (c2, w, h) => {
  c2.fillStyle = '#5d7d3a';
  c2.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 128) {
    for (let x = 0; x < w; x += 128) {
      c2.fillStyle = '#d9b48f';
      c2.fillRect(x + 9, y + 9, 110, 110);
      c2.fillStyle = 'rgba(120,90,60,0.25)';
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
box(g, 16, 1.5, 0.3, std({ color: 0xf2f0ea, roughness: 0.95 }), 0, GROUND_Y + 0.75, -6.2);
for (let i = 0; i < 7; i += 1) box(g, 0.16, 0.7, 0.34, std({ color: 0x9aa0a2, roughness: 0.9 }), -4.5 + i * 1.5, GROUND_Y + 0.75, -6.2);
const bushMat = std({ color: 0x3f7d34, roughness: 1 });
[-5, -2.5, 0.5, 3.5, 6].forEach((x) => {
  const bush = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 8), bushMat);
  bush.position.set(x, GROUND_Y + 1.8, -6.5);
  bush.scale.y = 0.65;
  g.add(bush);
});
const pool = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.2), std({ color: 0x6fc3e8, roughness: 0.2, metalness: 0.2 }));
pool.rotation.x = -Math.PI / 2;
pool.position.set(5.6, GROUND_Y + 0.03, -4.4);
g.add(pool);

// Pendopo: pilar cokelat beralas hitam meruncing dan atap genteng.
const pillarMat = std({ color: 0x7a4a28, roughness: 0.85 });
const baseMat = std({ color: 0x1c1f22, roughness: 0.8 });
[-3.4, 3.4].forEach((x) => {
  box(g, 0.34, 3.6, 0.34, pillarMat, x, GROUND_Y + 1.8, -3.2);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.52, 1.1, 4), baseMat);
  base.rotation.y = Math.PI / 4;
  base.position.set(x, GROUND_Y + 0.55, -3.2);
  g.add(base);
});
const roofTex = canvasTexture(512, 256, (c2, w, h) => {
  c2.fillStyle = '#4a5058';
  c2.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 36) {
    for (let x = 0; x < w; x += 36) {
      c2.fillStyle = (x + y) % 72 ? '#565e66' : '#42484f';
      c2.beginPath();
      c2.arc(x + 18, y + 36, 18, Math.PI, 0);
      c2.fill();
    }
  }
});
roofTex.wrapS = THREE.RepeatWrapping;
roofTex.repeat.set(4, 1);
const roof = box(g, 9.6, 0.12, 3.4, std({ map: roofTex, roughness: 0.85 }), 0, GROUND_Y + 4.05, -3.4);
roof.rotation.x = 0.28;
const fasciaTex = canvasTexture(1024, 90, (c2, w, h) => {
  c2.fillStyle = '#b07a4a';
  c2.fillRect(0, 0, w, h);
  c2.fillStyle = '#8a5a34';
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
plane(g, 9.6, 0.42, std({ map: fasciaTex, roughness: 0.85 }), 0, GROUND_Y + 3.62, -1.85);
// Meja kursi kayu samar di bawah pendopo.
const woodMat = std({ color: 0x8a5a34, roughness: 0.85 });
box(g, 1.6, 0.08, 0.9, woodMat, 2.6, GROUND_Y + 0.85, -3.6);
[[-2.8, -3.6], [2.2, -3.0], [3.1, -4.2]].forEach(([x, z]) => {
  box(g, 0.5, 0.06, 0.5, woodMat, x, GROUND_Y + 0.5, z);
  box(g, 0.5, 0.7, 0.06, woodMat, x, GROUND_Y + 0.85, z - 0.24);
});

// Standing sign hitam berkaki: papan petunjuk dua panel putih.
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
  // Panel putih utama membulat.
  c2.fillStyle = '#f7f7f4';
  rr(c2, 44, 156, w - 88, 700, 36);
  c2.fill();
  // Ikon burger dan minuman hitam.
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
  // Lingkaran larangan merah.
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
  // Panel kecil keterangan manajemen.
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
box(g, 1.56, 2.34, 0.07, frameMat, 0, 0.32, 0);
plane(g, 1.48, 2.26, signFaceMat, 0, 0.32, 0.042);
const signBack = plane(g, 1.48, 2.26, signFaceMat, 0, 0.32, -0.042);
signBack.rotation.y = Math.PI;
// Kaki depan dan belakang ramping hitam.
const legMat = std({ color: 0x14161a, roughness: 0.5, metalness: 0.5 });
strut(g, -0.62, -0.8, 0.02, -0.68, GROUND_Y, 0.1, 0.028, legMat);
strut(g, 0.62, -0.8, 0.02, 0.68, GROUND_Y, 0.1, 0.028, legMat);
strut(g, -0.5, -0.8, -0.02, -0.56, GROUND_Y, -0.55, 0.024, legMat);
strut(g, 0.5, -0.8, -0.02, 0.56, GROUND_Y, -0.55, 0.024, legMat);
strut(g, -0.66, GROUND_Y + 0.5, 0.08, 0.66, GROUND_Y + 0.5, 0.08, 0.02, legMat);
// Pot tanaman di kanan depan.
box(g, 1.7, 0.34, 0.8, std({ color: 0x6a7278, roughness: 0.9 }), 2.5, GROUND_Y + 0.17, 1.1);
box(g, 1.55, 0.1, 0.65, std({ color: 0x4a3826, roughness: 1 }), 2.5, GROUND_Y + 0.36, 1.1);
const leafMat = std({ color: 0x3f9142, roughness: 1, side: THREE.DoubleSide });
const leafMat2 = std({ color: 0x57b45e, roughness: 1, side: THREE.DoubleSide });
for (let i = 0; i < 7; i += 1) {
  leaf(g, i % 2 ? leafMat2 : leafMat, 1.1, 2.1 + (i % 3) * 0.4, GROUND_Y + 0.75, 1.1 + ((i * 37) % 3) * 0.12, -0.7 + i * 0.22, i * 0.9);
}
return (v) => {
  signFaceMat.emissiveIntensity = 0.06 + 0.12 * v;
  sun.intensity = 1.5 + 0.2 * v;
};
    
}
