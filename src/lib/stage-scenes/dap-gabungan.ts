// Adegan produk panggung: dap-gabungan. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0xdfe9ec, 0x5a6058, 1.0));
const sun = new THREE.DirectionalLight(0xfff6e0, 1.1);
sun.position.set(5, 9, 7);
g.add(sun);

// Bangunan toko tepi jalan dan bukaan toko gelap di bawah.
box(g, 12.4, 4.8, 0.6, std({ color: 0xd8d2c2, roughness: 0.95 }), -0.3, 0.1, -1.0);
box(g, 12.8, 0.18, 1.7, std({ color: 0x8a8578, roughness: 0.9 }), -0.3, 2.58, -0.7);
box(g, 9.8, 1.9, 0.1, std({ color: 0x232d33, roughness: 0.95 }), -0.6, -1.25, -0.66);
await maybeYield();
const awningTex = canvasTexture(512, 96, (c2, w, h) => {
  c2.fillStyle = '#7a6a55';
  c2.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 32) {
    const grad = c2.createLinearGradient(x, 0, x + 32, 0);
    grad.addColorStop(0, '#5d5040');
    grad.addColorStop(0.5, '#9a8870');
    grad.addColorStop(1, '#5d5040');
    c2.fillStyle = grad;
    c2.fillRect(x, 0, 32, h);
  }
});
awningTex.wrapS = THREE.RepeatWrapping;
awningTex.repeat.set(6, 1);
const awning = box(g, 10.4, 0.06, 1.1, std({ map: awningTex, roughness: 0.8, metalness: 0.3 }), -0.5, -1.5, 0.0);
awning.rotation.x = 0.22;

// Logo DAP putih: huruf D dengan garis miring hijau.
const drawDapLogo = (c2: CanvasRenderingContext2D, cx: number, cy: number, s: number): void => {
  c2.save();
  c2.translate(cx, cy);
  c2.fillStyle = '#ffffff';
  c2.beginPath();
  c2.moveTo(-0.42 * s, -0.5 * s);
  c2.lineTo(0.05 * s, -0.5 * s);
  c2.quadraticCurveTo(0.52 * s, -0.5 * s, 0.52 * s, 0);
  c2.quadraticCurveTo(0.52 * s, 0.5 * s, 0.05 * s, 0.5 * s);
  c2.lineTo(-0.42 * s, 0.5 * s);
  c2.closePath();
  c2.fill();
  c2.fillStyle = '#46b41f';
  c2.beginPath();
  c2.moveTo(-0.12 * s, -0.28 * s);
  c2.lineTo(0.04 * s, -0.28 * s);
  c2.quadraticCurveTo(0.3 * s, -0.28 * s, 0.3 * s, 0);
  c2.quadraticCurveTo(0.3 * s, 0.28 * s, 0.04 * s, 0.28 * s);
  c2.lineTo(-0.12 * s, 0.28 * s);
  c2.closePath();
  c2.fill();
  c2.fillStyle = '#ffffff';
  c2.beginPath();
  c2.moveTo(-0.3 * s, 0.44 * s);
  c2.quadraticCurveTo(0.08 * s, -0.1 * s, 0.34 * s, -0.52 * s);
  c2.quadraticCurveTo(0.14 * s, -0.02 * s, -0.02 * s, 0.46 * s);
  c2.closePath();
  c2.fill();
  c2.restore();
};
// Ikon produk kecil (kabel, charger, ponsel) untuk strip bawah.
const drawProductStrip = (c2: CanvasRenderingContext2D, x0: number, y0: number, cell: number, n: number): void => {
  for (let i = 0; i < n; i += 1) {
    const x = x0 + i * cell;
    c2.strokeStyle = 'rgba(20,30,20,0.35)';
    c2.lineWidth = 2;
    c2.strokeRect(x, y0, cell - 8, cell - 8);
    c2.fillStyle = '#2a3438';
    if (i % 4 === 0) {
      c2.fillRect(x + cell * 0.3, y0 + cell * 0.18, cell * 0.34, cell * 0.6);
      c2.fillStyle = '#8fd0ff';
      c2.fillRect(x + cell * 0.36, y0 + cell * 0.26, cell * 0.22, cell * 0.34);
    } else if (i % 4 === 1) {
      c2.beginPath();
      c2.arc(x + cell * 0.42, y0 + cell * 0.45, cell * 0.2, 0, Math.PI * 2);
      c2.fill();
      c2.strokeStyle = '#2a3438';
      c2.lineWidth = 5;
      c2.beginPath();
      c2.arc(x + cell * 0.42, y0 + cell * 0.45, cell * 0.3, 0.4, 2.6);
      c2.stroke();
    } else if (i % 4 === 2) {
      c2.fillRect(x + cell * 0.2, y0 + cell * 0.3, cell * 0.5, cell * 0.4);
      c2.fillStyle = '#f2b33d';
      c2.fillRect(x + cell * 0.28, y0 + cell * 0.38, cell * 0.34, cell * 0.12);
    } else {
      c2.beginPath();
      c2.arc(x + cell * 0.42, y0 + cell * 0.42, cell * 0.24, 0, Math.PI * 2);
      c2.fillStyle = ['#d94f3d', '#2a7fd1', '#39b56a'][i % 3];
      c2.fill();
      c2.fillStyle = '#ffffff';
      c2.beginPath();
      c2.arc(x + cell * 0.42, y0 + cell * 0.42, cell * 0.11, 0, Math.PI * 2);
      c2.fill();
    }
  }
};

// Papan nama fasad hijau besar: DAP DAY DAY UP dan ALUNK CELL.
await maybeYield();
const fasciaTex = canvasTexture(2048, 420, (c2, w, h) => {
  c2.fillStyle = '#46b41f';
  c2.fillRect(0, 0, w, h);
  drawDapLogo(c2, 215, 195, 330);
  c2.textAlign = 'left';
  c2.fillStyle = '#10181d';
  c2.font = `700 205px ${FONT_STACK}`;
  c2.fillText('DAP', 430, 248);
  c2.font = `700 58px ${FONT_STACK}`;
  c2.fillText('D A Y   D A Y   U P', 438, 322);
  c2.fillRect(438, 338, 360, 12);
  // Badge putih bertepi gelombang untuk ALUNK CELL.
  c2.fillStyle = '#ffffff';
  c2.beginPath();
  const bx = 1050;
  const bw = 940;
  const by = 58;
  const bh = 168;
  const scallop = 47;
  c2.moveTo(bx, by + scallop * 0.5);
  for (let x = bx; x < bx + bw; x += scallop) {
    c2.arc(x + scallop / 2, by + scallop * 0.5, scallop / 2, Math.PI, 0, false);
  }
  c2.lineTo(bx + bw, by + bh - scallop * 0.5);
  for (let x = bx + bw; x > bx; x -= scallop) {
    c2.arc(x - scallop / 2, by + bh - scallop * 0.5, scallop / 2, 0, Math.PI, false);
  }
  c2.closePath();
  c2.fill();
  c2.fillStyle = '#10181d';
  c2.textAlign = 'center';
  c2.font = `700 122px ${FONT_STACK}`;
  c2.fillText('ALUNK CELL', bx + bw / 2, by + 122);
  c2.fillStyle = '#f4f6f0';
  c2.fillRect(bx + 8, 252, bw - 16, 138);
  drawProductStrip(c2, bx + 24, 262, 118, 7);
});
const fasciaMat = std({
  map: fasciaTex,
  emissiveMap: fasciaTex,
  emissive: new THREE.Color(0xffffff),
  emissiveIntensity: 0.04,
  roughness: 0.6,
});
box(g, 9.4, 1.95, 0.16, std({ color: 0x2b3a40, roughness: 0.8 }), -0.5, 1.55, -0.42);
plane(g, 9.25, 1.82, fasciaMat, -0.5, 1.55, -0.33);

// Empat lampu sorot di atas papan nama.
const fixtureMat = std({
  color: 0x2b3a40,
  emissive: new THREE.Color(0xffd9a0),
  emissiveIntensity: 0,
  roughness: 0.5,
  metalness: 0.4,
});
const spots: InstanceType<typeof THREE.SpotLight>[] = [];
[-3.9, -1.4, 1.1, 3.4].forEach((x, i) => {
  strut(g, x, 2.5, -0.45, x, 2.95, -0.2, 0.035, std({ color: 0x2b3a40, roughness: 0.6, metalness: 0.4 }));
  const head = box(g, 0.34, 0.18, 0.26, fixtureMat, x, 3.0, -0.12);
  head.rotation.x = 0.55;
  if (i % 2 === 0) {
    const spot = new THREE.SpotLight(0xffe2b0, 0, 14, 0.6, 0.6, 1.2);
    spot.position.set(x, 3.0, 0.05);
    spot.target.position.set(x * 0.9, 1.4, -0.35);
    g.add(spot);
    g.add(spot.target);
    spots.push(spot);
  }
});

// Neonbox hijau menjorok tegak lurus fasad di ujung kanan,
// dua sisi, pada tiang yang sama: pekerjaan kedua di lokasi ini.
await maybeYield();
const neonTex = canvasTexture(512, 1280, (c2, w, h) => {
  c2.fillStyle = '#46b41f';
  c2.fillRect(0, 0, w, h);
  drawDapLogo(c2, 150, 150, 230);
  c2.fillStyle = '#ffffff';
  c2.font = `700 118px ${FONT_STACK}`;
  c2.textAlign = 'left';
  c2.fillText('DAP', 285, 190);
  c2.font = `600 34px ${FONT_STACK}`;
  c2.fillText('DAY DAY UP', 290, 238);
  c2.fillStyle = '#10181d';
  rr(c2, 36, 320, w - 72, 96, 48);
  c2.fill();
  c2.fillStyle = '#ffffff';
  c2.textAlign = 'center';
  c2.font = `700 62px ${FONT_STACK}`;
  c2.fillText('ALUNK CELL', w / 2, 384);
  c2.fillStyle = '#f4f6f0';
  c2.fillRect(36, 470, w - 72, 330);
  drawProductStrip(c2, 56, 500, 104, 4);
  drawProductStrip(c2, 56, 640, 104, 4);
  c2.fillStyle = '#f4f6f0';
  c2.fillRect(36, 850, w - 72, 300);
  drawProductStrip(c2, 56, 880, 104, 4);
  drawProductStrip(c2, 56, 1020, 104, 4);
});
const neonFaceMat = std({
  map: neonTex,
  emissiveMap: neonTex,
  emissive: new THREE.Color(0xffffff),
  emissiveIntensity: 0.15,
  roughness: 0.55,
});
const neonSideMat = std({
  color: 0x3da31c,
  emissive: new THREE.Color(0x54c92a),
  emissiveIntensity: 0.1,
  roughness: 0.55,
});
const poleMat = std({ color: 0x3a464c, roughness: 0.55, metalness: 0.5 });
const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 5.4, 10), poleMat);
pole.position.set(4.95, GROUND_Y + 2.7, 0.05);
g.add(pole);
box(g, 0.24, 2.95, 1.18, neonSideMat, 4.95, 1.5, 0.42);
const neonFaceR = plane(g, 1.1, 2.86, neonFaceMat, 5.08, 1.5, 0.42);
neonFaceR.rotation.y = Math.PI / 2;
const neonFaceL = plane(g, 1.1, 2.86, neonFaceMat, 4.82, 1.5, 0.42);
neonFaceL.rotation.y = -Math.PI / 2;
strut(g, 4.95, 2.6, 0.1, 4.2, 2.3, -0.3, 0.03, poleMat);
strut(g, 4.95, 0.4, 0.1, 4.2, 0.7, -0.3, 0.03, poleMat);
const neonGlow = glowPlane(g, 3.4, 4.4, 0x7ee85a, 5.2, 1.5, 1.4);

// Spanduk BNI agen46 di tengah dan spanduk depot di kiri.
await maybeYield();
const bniTex = canvasTexture(1400, 420, (c2, w, h) => {
  c2.fillStyle = '#ffffff';
  c2.fillRect(0, 0, w, h);
  c2.fillStyle = '#d22630';
  c2.fillRect(0, 0, w, 108);
  c2.fillStyle = '#ffffff';
  c2.textAlign = 'center';
  c2.font = `700 74px ${FONT_STACK}`;
  c2.fillText('BNI agen46', w / 2, 76);
  const cols = ['LAKU PANDAI', 'PEMBAYARAN', 'PEMBELIAN', 'LAYANAN DIGITAL'];
  cols.forEach((col, i) => {
    const x = 40 + i * 340;
    c2.fillStyle = '#1450a0';
    c2.fillRect(x, 140, 300, 44);
    c2.fillStyle = '#ffffff';
    c2.font = `700 34px ${FONT_STACK}`;
    c2.fillText(col, x + 150, 173);
    c2.fillStyle = '#5a6a72';
    for (let r = 0; r < 5; r += 1) c2.fillRect(x + 12, 210 + r * 36, 220 - r * 18, 13);
  });
  c2.fillStyle = '#1450a0';
  c2.fillRect(0, h - 34, w, 34);
});
plane(g, 6.6, 1.95, std({ map: bniTex, roughness: 0.85, side: THREE.DoubleSide }), 0.7, -0.35, -0.28);
await maybeYield();
const depotTex = canvasTexture(760, 420, (c2, w, h) => {
  const grad = c2.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#bfe6f2');
  grad.addColorStop(1, '#e8f6fa');
  c2.fillStyle = grad;
  c2.fillRect(0, 0, w, h);
  c2.textAlign = 'center';
  c2.fillStyle = '#d22630';
  c2.font = `700 86px ${FONT_STACK}`;
  c2.fillText('DEPOT ISI ULANG', w / 2, 110);
  c2.fillStyle = '#1450a0';
  c2.font = `italic 700 64px Georgia, serif`;
  c2.fillText('(Alunk water)', w / 2, 200);
  c2.fillStyle = '#5a6a72';
  for (let r = 0; r < 4; r += 1) c2.fillRect(90, 250 + r * 36, w - 180 - r * 40, 13);
});
const depot = plane(g, 3.3, 1.82, std({ map: depotTex, roughness: 0.85, side: THREE.DoubleSide }), -4.15, -0.35, -0.2);
depot.rotation.y = 0.08;

// Atap genteng tetangga kanan, jalan, dan kabel listrik atas.
await maybeYield();
const tileTex = canvasTexture(512, 256, (c2, w, h) => {
  c2.fillStyle = '#a8542e';
  c2.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 42) {
    for (let x = 0; x < w; x += 42) {
      c2.fillStyle = (x + y) % 84 ? '#b85f36' : '#9c4c28';
      c2.beginPath();
      c2.arc(x + 21, y + 42, 21, Math.PI, 0);
      c2.fill();
    }
  }
});
tileTex.wrapS = THREE.RepeatWrapping;
tileTex.repeat.set(3, 1);
const roof = box(g, 4.6, 0.1, 2.6, std({ map: tileTex, roughness: 0.9 }), 7.6, -0.7, -0.9);
roof.rotation.z = -0.32;
roof.rotation.x = 0.15;
ground(g, std({ color: 0x565c5e, roughness: 1 }), 30, 16, 4.5);
box(g, 30, 0.12, 2.2, std({ color: 0x9aa0a2, roughness: 0.95 }), 0, GROUND_Y + 0.06, 1.2);
const cableMat = std({ color: 0x1c2226, roughness: 0.8 });
[3.9, 4.25, 4.6].forEach((y0, i) => {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-11, y0 + 0.4, -1.6 - i * 0.15),
    new THREE.Vector3(-3, y0 - 0.25, -1.4 - i * 0.15),
    new THREE.Vector3(4, y0 - 0.1, -1.5 - i * 0.15),
    new THREE.Vector3(12, y0 + 0.5, -1.7 - i * 0.15),
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.018, 5), cableMat));
});
await maybeYield();
return (v) => {
  spots.forEach((s) => {
    s.intensity = 26 * v;
  });
  fixtureMat.emissiveIntensity = 1.6 * v;
  fasciaMat.emissiveIntensity = 0.04 + 0.2 * v;
  neonFaceMat.emissiveIntensity = 0.15 + 1.15 * v;
  neonSideMat.emissiveIntensity = 0.1 + 0.8 * v;
  neonGlow.opacity = 0.3 * v;
};
    
}
