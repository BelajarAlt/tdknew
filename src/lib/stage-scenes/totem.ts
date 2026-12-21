// Adegan produk panggung: totem. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
// Revisi 2026-12-21 (Ma): totem diganti proyek Show Unit Prime
// Point, Cataleya Cluster — panel teal bersudut kanan-atas
// membulat, panel putih di dalamnya, dua tiang baja, di depan
// rumah show unit.
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
  g.add(new THREE.HemisphereLight(0xeaf2f8, 0x9a8f7c, 0.95));
  const sun = new THREE.DirectionalLight(0xfff3da, 1.15);
  sun.position.set(5, 9, 7);
  g.add(sun);
  const front = new THREE.PointLight(0xcdf3ff, 0, 11, 1.8);
  front.position.set(0, 0.8, 3.2);
  g.add(front);

  ground(g, std({ color: 0xb0a695, roughness: 1 }), 26, 14, 2.4);
  // Rumah show unit putih dua lantai di belakang totem.
  const houseMat = std({ color: 0xf2f0ea, roughness: 0.9 });
  box(g, 11, 5.4, 0.6, houseMat, -0.6, 0.5, -2.6);
  box(g, 11.4, 0.3, 1.6, std({ color: 0x3a3f45, roughness: 0.85 }), -0.6, 3.35, -2.3);
  box(g, 1.5, 2.2, 0.1, std({ color: 0x232a30, roughness: 0.4, metalness: 0.2 }), -3.4, 1.9, -2.26);
  box(g, 1.5, 2.2, 0.1, std({ color: 0x232a30, roughness: 0.4, metalness: 0.2 }), 2.6, 1.9, -2.26);
  box(g, 1.6, 2.6, 0.1, std({ color: 0x1d2329, roughness: 0.5 }), -0.4, -0.9, -2.26);
  box(g, 3.4, 1.1, 0.5, std({ color: 0xd9d2c2, roughness: 0.95 }), 3.9, 2.5, -2.4);
  // Kanopi carport dan tiangnya.
  box(g, 4.4, 0.14, 2.2, std({ color: 0xe8e2d4, roughness: 0.8 }), 3.6, 1.6, -1.2);
  const steelMat = std({ color: 0x8b959c, roughness: 0.35, metalness: 0.75 });
  box(g, 0.12, 2.6, 0.12, steelMat, 5.6, 0.2, -0.3);
  box(g, 0.12, 2.6, 0.12, steelMat, 1.7, 0.2, -0.3);
  await maybeYield();

  // Badan totem: bentuk persegi dengan sudut kanan-atas membulat
  // besar, diekstrusi; muka teal dengan panel putih menjorok.
  const W = 2.3;
  const H = 3.9;
  const R = 0.85;
  const shape = new THREE.Shape();
  shape.moveTo(-W / 2, -H / 2);
  shape.lineTo(W / 2, -H / 2);
  shape.lineTo(W / 2, H / 2 - R);
  shape.quadraticCurveTo(W / 2, H / 2, W / 2 - R, H / 2);
  shape.lineTo(-W / 2, H / 2);
  shape.closePath();
  const bodyMat = std({ color: 0x0e9db8, roughness: 0.45, metalness: 0.05 });
  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 24 }),
    bodyMat,
  );
  const totemY = GROUND_Y + 0.85 + H / 2;
  body.position.set(0, totemY, -0.11);
  g.add(body);
  const bodyBack = body.clone();
  bodyBack.rotation.y = Math.PI;
  bodyBack.position.z = 0.11;
  g.add(bodyBack);

  // Artwork muka: canvas mengikuti siluet (UV dinormalisasi).
  const faceTex = canvasTexture(640, 1088, (c2, w, h) => {
    c2.fillStyle = '#0e9db8';
    c2.fillRect(0, 0, w, h);
    // Panel putih dalam dengan sudut kanan-atas membulat.
    const px = 150;
    const py = 300;
    const pw = w - px - 46;
    const ph = h - py - 40;
    const pr = 170;
    c2.fillStyle = '#f7f7f4';
    c2.beginPath();
    c2.moveTo(px, py + ph);
    c2.lineTo(px + pw, py + ph);
    c2.lineTo(px + pw, py + pr);
    c2.quadraticCurveTo(px + pw, py, px + pw - pr, py);
    c2.lineTo(px, py);
    c2.closePath();
    c2.fill();
    // Teks Show Unit di area teal kiri-atas.
    c2.textAlign = 'left';
    c2.fillStyle = '#ffffff';
    c2.font = `800 74px ${FONT_STACK}`;
    c2.fillText('Show', 44, 118);
    c2.fillText('Unit', 44, 196);
    // PRIME POINT: PRIME berwarna, POINT hitam.
    const letters: Array<[string, string]> = [
      ['P', '#e91e63'], ['R', '#f39c12'], ['I', '#8bc34a'], ['M', '#03a9f4'], ['E', '#9c27b0'],
    ];
    c2.font = `800 62px ${FONT_STACK}`;
    let tx = px + 36;
    const ty = py + 108;
    letters.forEach(([ch, col]) => {
      c2.fillStyle = col;
      c2.fillText(ch, tx, ty);
      tx += c2.measureText(ch).width + 2;
    });
    c2.fillStyle = '#14181c';
    c2.fillText(' POINT', tx, ty);
    // Spesifikasi tipe rumah.
    c2.font = `800 54px ${FONT_STACK}`;
    c2.fillText('TYPE 36/66', px + 36, ty + 110);
    c2.font = `700 48px ${FONT_STACK}`;
    c2.fillText('LB : 36 m2', px + 36, ty + 182);
    c2.fillText('LT : 66 m2', px + 36, ty + 246);
    c2.fillText('6 X 11 m', px + 36, ty + 310);
    // Logo bunga emas dan nama cluster.
    const cx = px + pw / 2;
    const cy = ty + 420;
    c2.fillStyle = '#c9a227';
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      c2.beginPath();
      c2.ellipse(cx + Math.cos(a) * 34, cy + Math.sin(a) * 26, 26, 15, a, 0, Math.PI * 2);
      c2.fill();
    }
    c2.beginPath();
    c2.arc(cx, cy, 13, 0, Math.PI * 2);
    c2.fill();
    c2.textAlign = 'center';
    c2.font = `600 56px Georgia, "Times New Roman", serif`;
    c2.fillText('CATALEYA', cx, cy + 108);
    c2.font = `italic 600 40px Georgia, "Times New Roman", serif`;
    c2.fillText('Cluster', cx, cy + 160);
  });
  const faceMat = std({
    map: faceTex,
    emissiveMap: faceTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.12,
    roughness: 0.5,
  });
  const faceGeo = new THREE.ShapeGeometry(shape, 24);
  normalizeShapeUVs(faceGeo);
  const face = new THREE.Mesh(faceGeo, faceMat);
  face.position.set(0, totemY, 0.145);
  g.add(face);
  const faceBack = new THREE.Mesh(faceGeo, faceMat);
  faceBack.rotation.y = Math.PI;
  faceBack.position.set(0, totemY, -0.145);
  g.add(faceBack);
  await maybeYield();

  // Dua tiang baja dan pondasi beton.
  [-0.62, 0.62].forEach((x) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.95, 12), steelMat);
    post.position.set(x, GROUND_Y + 0.47, 0);
    g.add(post);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.16, 16), std({ color: 0x9a9484, roughness: 1 }));
    foot.position.set(x, GROUND_Y + 0.08, 0);
    g.add(foot);
  });
  // Bedeng taman dan tanaman kecil di kaki totem.
  box(g, 3.6, 0.34, 1.7, std({ color: 0x8a7a5f, roughness: 1 }), 0, GROUND_Y + 0.17, 0.35);
  box(g, 3.3, 0.12, 1.4, std({ color: 0x5d4a33, roughness: 1 }), 0, GROUND_Y + 0.38, 0.35);
  const leafMat = std({ color: 0x3da35d, roughness: 1, side: THREE.DoubleSide });
  const leafMat2 = std({ color: 0x5cc46f, roughness: 1, side: THREE.DoubleSide });
  [[-1.3, 0.7, 0.7, -0.4], [-0.5, 0.9, 0.85, 0.3], [0.5, 0.75, 0.75, -0.3], [1.3, 0.9, 0.8, 0.4], [0, 1.05, 0.9, 0.1]].forEach(([x, z, sc, rot], i) => {
    leaf(g, i % 2 ? leafMat2 : leafMat, sc, x, GROUND_Y + 0.5, z, rot, rot * 0.7);
  });
  const glow = glowPlane(g, 4.2, 5.0, 0xbfeefc, 0, totemY, -0.35);
  const spill = spillPlane(g, 5.5, 4.5, 0x9fd8e8, 0, 1.8);
  await maybeYield();
  return (v) => {
    faceMat.emissiveIntensity = 0.04 + 0.12 * v;
    front.intensity = 1.2 * v;
    glow.opacity = 0.06 * v;
    spill.opacity = 0.22 * v;
  };
}
