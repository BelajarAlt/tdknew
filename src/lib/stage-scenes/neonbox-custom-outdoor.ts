// Adegan produk panggung: neonbox-custom-outdoor. Dimuat dinamis
// saat kamera mendekati fasenya (code splitting per adegan).
// Revisi 2026-12-21 (Ma): satu scene neonbox custom menampilkan
// dua bentuk custom sekaligus — Duren Story (gelembung hijau) di
// fasad batu kiri dan Optik Girizen (kacamata) di panel kayu
// gelap kanan; kamera menyapu keduanya dalam satu fase.
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
  g.add(new THREE.HemisphereLight(0xeaf6fb, 0x8a8f7c, 1.1));
  const sun = new THREE.DirectionalLight(0xfff3da, 1.2);
  sun.position.set(5, 9, 7);
  g.add(sun);
  const front = new THREE.PointLight(0xd8f4ff, 0, 12, 1.8);
  front.position.set(0, 0.8, 3.4);
  g.add(front);

  // Fasad dua zona: panel batu terang kiri (Duren Story) dan
  // panel bilah kayu gelap kanan (Optik Girizen).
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
  box(g, 6.4, 5.6, 0.6, std({ map: stoneTex, roughness: 0.9 }), -2.9, 0.55, -0.9);
  box(g, 3.4, 4.6, 0.1, std({ color: 0xf0eee8, roughness: 0.85 }), -2.9, 0.8, -0.56);
  const woodTex = canvasTexture(640, 640, (c2, w, h) => {
    c2.fillStyle = '#241407';
    c2.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 18) {
      const grad = c2.createLinearGradient(x, 0, x + 18, 0);
      grad.addColorStop(0, '#170d04');
      grad.addColorStop(0.45, '#3a2410');
      grad.addColorStop(0.55, '#4a2f16');
      grad.addColorStop(1, '#170d04');
      c2.fillStyle = grad;
      c2.fillRect(x, 0, 18, h);
    }
  });
  box(g, 6.0, 5.6, 0.6, std({ map: woodTex, roughness: 0.85 }), 3.1, 0.55, -0.9);
  // Etalase kaca di bawah kedua papan.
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
  box(g, 3.2, 1.5, 0.08, std({ map: glassTex, roughness: 0.25, metalness: 0.25 }), -2.9, -1.5, -0.5);
  box(g, 3.2, 1.5, 0.08, std({ map: glassTex, roughness: 0.25, metalness: 0.25 }), 3.1, -1.5, -0.5);

  // --- Duren Story (kiri): badan gelembung GLB + artwork muka.
  const signGroup = new THREE.Group();
  signGroup.position.set(-2.9, 1.15, -0.38);
  signGroup.scale.setScalar(0.82);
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
  await maybeYield();
  const durenFaceTex = canvasTexture(740, 936, (c2, w, h) => {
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
  const durenFaceMat = std({
    map: durenFaceTex,
    emissiveMap: durenFaceTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.08,
    roughness: 0.5,
    transparent: true,
  });
  const durenFaceGeo = new THREE.ShapeGeometry(outlineShape(DUREN_OUTLINE, 2.6, 2.6 * 1.2623), 8);
  normalizeShapeUVs(durenFaceGeo);
  const durenFace = new THREE.Mesh(durenFaceGeo, durenFaceMat);
  durenFace.position.z = 0.245;
  signGroup.add(durenFace);
  const durenGlow = glowPlane(g, 3.0, 3.2, 0x8fe8a8, -2.9, 1.15, -0.3);
  await maybeYield();

  // --- Optik Girizen (kanan): neonbox custom berbentuk kacamata.
  // Siluet diekstrusi dari kontur yang ditelusuri langsung dari
  // foto produk asli (girizen-trace-v2, 2026-12-21): badan
  // akrilik putih-biru menyala mengikuti kacamata + blok teks
  // "optik" menonjol ke kiri + kotak biru "girizen" di bawahnya.
  // Artwork muka digambar dari ukuran foto: rangka kiri biru
  // (alis tebal, sisi kiri tebal, sapuan bawah menipis ke ujung
  // di tengah), rangka kanan hijau tua berbentuk huruf G
  // (palang horizontal ke dalam), slot engsel putih kecil di
  // kedua ujung atas, lensa es terang.
  const GIRIZEN_OUTLINE: Array<[number, number]> = [
    [0.335, 1.0], [0.431, 0.99], [0.539, 0.952], [0.795, 0.986],
    [0.918, 0.962], [0.973, 0.933], [0.996, 0.865], [1.0, 0.683],
    [0.976, 0.611], [0.952, 0.389], [0.927, 0.269], [0.881, 0.173],
    [0.824, 0.125], [0.753, 0.115], [0.695, 0.139], [0.664, 0.173],
    [0.607, 0.298], [0.572, 0.486], [0.561, 0.462], [0.53, 0.298],
    [0.51, 0.24], [0.442, 0.144], [0.393, 0.12], [0.384, 0.005],
    [0.124, 0.0], [0.115, 0.019], [0.115, 0.149], [0.095, 0.159],
    [0.082, 0.192], [0.084, 0.24], [0.037, 0.264], [0.009, 0.337],
    [0.0, 0.394], [0.009, 0.519], [0.027, 0.572], [0.051, 0.601],
    [0.166, 0.601], [0.139, 0.716], [0.143, 0.88], [0.152, 0.928],
    [0.165, 0.952], [0.252, 0.99], [0.333, 0.995],
  ];
  const girizenShape = outlineShape(GIRIZEN_OUTLINE, 4.6, 1.84);
  const girizenBodyMat = std({
    color: 0xeaf4ff,
    emissive: new THREE.Color(0xcfe6ff),
    emissiveIntensity: 0.12,
    roughness: 0.4,
  });
  const girizenBody = new THREE.Mesh(
    new THREE.ExtrudeGeometry(girizenShape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 8 }),
    girizenBodyMat,
  );
  const girizenGroup = new THREE.Group();
  girizenGroup.position.set(3.1, 1.3, -0.42);
  girizenGroup.add(girizenBody);
  g.add(girizenGroup);
  const girizenTex = canvasTexture(1400, 560, (c2, w, h) => {
    const X = (u: number): number => u * w;
    const Y = (u: number): number => u * h;
    const BLUE = '#0a4fd6';
    const GREEN = '#0b4a2e';
    // Badan es terang dengan gradasi halus seperti foto menyala.
    const grad = c2.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#f2f9ff');
    grad.addColorStop(0.55, '#e3f1ff');
    grad.addColorStop(1, '#d4e9ff');
    c2.fillStyle = grad;
    c2.fillRect(0, 0, w, h);
    // Rangka kiri biru: alis tebal + sisi kiri digambar sebagai
    // goresan mengikuti garis tengah rangka foto, sapuan bawah
    // sebagai bidang menipis menuju ujung runcing di tengah.
    c2.strokeStyle = BLUE;
    c2.lineJoin = 'round';
    c2.lineCap = 'round';
    c2.lineWidth = Y(0.125);
    c2.beginPath();
    c2.moveTo(X(0.52), Y(0.235));
    c2.quadraticCurveTo(X(0.33), Y(0.215), X(0.20), Y(0.225));
    c2.quadraticCurveTo(X(0.165), Y(0.23), X(0.17), Y(0.32));
    c2.lineTo(X(0.175), Y(0.37));
    c2.stroke();
    // Baji biru di jembatan: rangka kiri menurun diagonal di
    // sisi tengah lensa, lalu lengkung bawah menuju ujung
    // runcing di tengah bawah (sesuai foto).
    c2.fillStyle = BLUE;
    c2.beginPath();
    c2.moveTo(X(0.42), Y(0.19));
    c2.lineTo(X(0.525), Y(0.195));
    c2.quadraticCurveTo(X(0.55), Y(0.40), X(0.525), Y(0.575));
    c2.quadraticCurveTo(X(0.50), Y(0.50), X(0.48), Y(0.38));
    c2.quadraticCurveTo(X(0.455), Y(0.28), X(0.42), Y(0.19));
    c2.closePath();
    c2.fill();
    c2.lineWidth = Y(0.075);
    c2.beginPath();
    c2.moveTo(X(0.52), Y(0.55));
    c2.quadraticCurveTo(X(0.50), Y(0.70), X(0.435), Y(0.795));
    c2.stroke();
    // Rangka kanan hijau tua: alis + sisi kanan + lengkung bawah
    // sebagai goresan garis tengah, lalu palang G horizontal
    // masuk ke dalam lensa.
    c2.strokeStyle = GREEN;
    c2.lineWidth = Y(0.12);
    // Alis hijau dengan ujung potong rata di jembatan agar
    // peralihan biru-hijau bersih seperti foto.
    c2.lineCap = 'butt';
    c2.beginPath();
    c2.moveTo(X(0.505), Y(0.235));
    c2.quadraticCurveTo(X(0.72), Y(0.22), X(0.915), Y(0.24));
    c2.stroke();
    c2.lineCap = 'round';
    c2.beginPath();
    c2.moveTo(X(0.915), Y(0.24));
    c2.quadraticCurveTo(X(0.95), Y(0.25), X(0.945), Y(0.42));
    c2.lineTo(X(0.94), Y(0.52));
    c2.stroke();
    // Lengkung bawah hijau lebih ramping daripada alisnya.
    c2.lineWidth = Y(0.11);
    c2.beginPath();
    c2.moveTo(X(0.94), Y(0.50));
    c2.quadraticCurveTo(X(0.93), Y(0.66), X(0.855), Y(0.76));
    c2.quadraticCurveTo(X(0.78), Y(0.815), X(0.67), Y(0.79));
    c2.quadraticCurveTo(X(0.565), Y(0.75), X(0.565), Y(0.545));
    c2.stroke();
    // Baji hijau kecil di jembatan kanan.
    c2.fillStyle = GREEN;
    c2.beginPath();
    c2.moveTo(X(0.505), Y(0.20));
    c2.lineTo(X(0.565), Y(0.21));
    c2.quadraticCurveTo(X(0.555), Y(0.32), X(0.545), Y(0.41));
    c2.quadraticCurveTo(X(0.52), Y(0.32), X(0.505), Y(0.20));
    c2.closePath();
    c2.fill();
    // Palang G: batang horizontal dari sisi kanan masuk ke lensa,
    // ujung kiri membulat.
    c2.lineWidth = Y(0.08);
    c2.beginPath();
    c2.moveTo(X(0.765), Y(0.62));
    c2.lineTo(X(0.94), Y(0.62));
    c2.stroke();
    // Slot engsel putih kecil di kedua ujung atas rangka.
    c2.fillStyle = '#eef7ff';
    const slot = (cx: number, cy: number): void => {
      c2.save();
      c2.translate(X(cx), Y(cy));
      c2.rotate(0.06);
      c2.beginPath();
      c2.roundRect(-X(0.0075), -Y(0.043), X(0.015), Y(0.086), X(0.007));
      c2.fill();
      c2.restore();
    };
    slot(0.174, 0.235);
    slot(0.929, 0.25);
    // Teks optik biru tebal menonjol di blok kiri.
    c2.fillStyle = BLUE;
    c2.textAlign = 'left';
    c2.textBaseline = 'alphabetic';
    c2.font = `900 142px "DejaVu Sans", "Arial Rounded MT Bold", Arial, sans-serif`;
    c2.fillText('optik', X(0.02), Y(0.64));
    // Kotak biru girizen dengan teks putih.
    c2.fillStyle = BLUE;
    c2.beginPath();
    c2.roundRect(X(0.106), Y(0.66), X(0.238), Y(0.18), 6);
    c2.fill();
    c2.fillStyle = '#ffffff';
    c2.font = `800 74px "DejaVu Sans", "Arial Rounded MT Bold", Arial, sans-serif`;
    c2.fillText('girizen', X(0.122), Y(0.795));
  });
  const girizenFaceMat = std({
    map: girizenTex,
    emissiveMap: girizenTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.12,
    roughness: 0.45,
  });
  const girizenFaceGeo = new THREE.ShapeGeometry(girizenShape, 8);
  normalizeShapeUVs(girizenFaceGeo);
  const girizenFace = new THREE.Mesh(girizenFaceGeo, girizenFaceMat);
  girizenFace.position.z = 0.185;
  girizenGroup.add(girizenFace);
  const girizenGlow = glowPlane(g, 4.4, 1.9, 0xbfe0ff, 3.1, 1.3, -0.3);
  await maybeYield();

  // Daun lebar hijau di latar depan bawah.
  const leafMat = std({ color: 0x3da35d, roughness: 1, side: THREE.DoubleSide });
  const leafMat2 = std({ color: 0x5cc46f, roughness: 1, side: THREE.DoubleSide });
  const leafSpots: Array<[number, number, number, number]> = [
    [-4.6, 2.6, 1.1, -0.5], [-3.4, 3.0, 1.3, 0.3], [-2.2, 2.5, 1.0, -0.2],
    [-1.0, 3.1, 1.2, 0.45], [1.4, 2.6, 1.1, -0.35], [2.6, 3.0, 1.25, 0.25],
    [3.8, 2.5, 1.0, -0.45], [4.8, 2.9, 1.1, 0.5], [0.2, 2.3, 0.95, -0.6],
  ];
  leafSpots.forEach(([x, z, sc, rot], i) => {
    leaf(g, i % 2 ? leafMat2 : leafMat, sc, x, GROUND_Y + 0.55, z, rot, rot * 0.7);
  });
  ground(g, std({ color: 0xa9a294, roughness: 1 }), 30, 12, 2.6);
  await maybeYield();
  return (v) => {
    durenFaceMat.emissiveIntensity = 0.08 + 0.4 * v;
    bubbleMat.emissiveIntensity = 0.08 + 0.35 * v;
    durianMat.emissiveIntensity = 0.08 + 0.35 * v;
    girizenFaceMat.emissiveIntensity = 0.06 + 0.3 * v;
    girizenBodyMat.emissiveIntensity = 0.06 + 0.18 * v;
    front.intensity = 2 * v;
    durenGlow.opacity = 0.05 * v;
    girizenGlow.opacity = 0.05 * v;
  };
}
