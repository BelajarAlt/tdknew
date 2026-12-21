// Adegan produk panggung: huruf-flextech. Dimuat dinamis saat
// kamera mendekati fasenya (code splitting per adegan).
// Ditambahkan 2026-12-21 (Ma): PT Flextech Packaging Indonesia —
// huruf timbul logo + nama pada fasad pabrik bergelombang dan
// huruf LED menyala pada dinding pagar pabrik (dua pekerjaan
// Flextech di galeri).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, stainlessBrushed, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
  g.add(new THREE.HemisphereLight(0xe8f0f4, 0x6b6252, 1.05));
  const sun = new THREE.DirectionalLight(0xfff3da, 1.5);
  sun.position.set(6, 9, 7);
  g.add(sun);
  const front = new THREE.PointLight(0xfff2cc, 0, 12, 1.8);
  front.position.set(0, 0.6, 3.6);
  g.add(front);

  // Fasad pabrik: dinding panel bergelombang krem dengan atap
  // miring dan pita merah marun di tepi atas.
  await maybeYield();
  const corrTex = canvasTexture(1024, 512, (c2, w, h) => {
    c2.fillStyle = '#ddd6c4';
    c2.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 22) {
      const grad = c2.createLinearGradient(x, 0, x + 22, 0);
      grad.addColorStop(0, '#c9c0aa');
      grad.addColorStop(0.5, '#ece5d2');
      grad.addColorStop(1, '#c9c0aa');
      c2.fillStyle = grad;
      c2.fillRect(x, 0, 22, h);
    }
    c2.fillStyle = 'rgba(90,80,60,0.25)';
    c2.fillRect(0, h - 26, w, 26);
  });
  box(g, 12.4, 4.6, 0.6, std({ map: corrTex, roughness: 0.85 }), 0, 0.9, -1.6);
  box(g, 12.8, 0.28, 2.2, std({ color: 0x7a2e35, roughness: 0.8 }), 0, 3.35, -1.1);
  const roof = box(g, 12.8, 0.16, 3.4, std({ color: 0x9aa0a4, roughness: 0.6, metalness: 0.4 }), 0, 3.75, -2.2);
  roof.rotation.x = 0.18;
  // Pintu rolling door dan jendela kecil fasad.
  box(g, 1.9, 1.7, 0.08, std({ color: 0x7d8891, roughness: 0.5, metalness: 0.5 }), -3.6, -1.05, -1.26);
  box(g, 1.9, 1.7, 0.08, std({ color: 0x7d8891, roughness: 0.5, metalness: 0.5 }), 3.4, -1.05, -1.26);
  box(g, 0.9, 0.7, 0.08, std({ color: 0x2c3840, roughness: 0.35, metalness: 0.2 }), 0.4, -0.7, -1.26);
  ground(g, std({ color: 0xa39a86, roughness: 1 }), 30, 14, 2.2);

  // Logo belah ketupat merah Flextech: dua lapis belah ketupat
  // diekstrusi dengan garis diagonal.
  const diamond = (s: number): InstanceType<typeof THREE.Shape> => {
    const sh = new THREE.Shape();
    sh.moveTo(0, s);
    sh.lineTo(s * 0.78, 0);
    sh.lineTo(0, -s);
    sh.lineTo(-s * 0.78, 0);
    sh.closePath();
    return sh;
  };
  const logoMat = std({ color: 0xc1272d, roughness: 0.4, metalness: 0.15 });
  const logoOuter = new THREE.Mesh(new THREE.ExtrudeGeometry(diamond(0.62), { depth: 0.14, bevelEnabled: false }), logoMat);
  logoOuter.position.set(-4.35, 1.85, -1.24);
  g.add(logoOuter);
  const logoInner = new THREE.Mesh(new THREE.ExtrudeGeometry(diamond(0.34), { depth: 0.18, bevelEnabled: false }), std({ color: 0xe8e2d2, roughness: 0.5 }));
  logoInner.position.set(-4.35, 1.85, -1.24);
  g.add(logoInner);
  const logoCore = new THREE.Mesh(new THREE.ExtrudeGeometry(diamond(0.17), { depth: 0.22, bevelEnabled: false }), logoMat);
  logoCore.position.set(-4.35, 1.85, -1.24);
  g.add(logoCore);
  await maybeYield();

  // Huruf timbul nama perusahaan pada fasad (kontur huruf asli,
  // muka gelap, sisi logam).
  const faceMat = std({ color: 0x2b2f33, roughness: 0.45, metalness: 0.3, envMapIntensity: 0.9 });
  // Sisi huruf stainless brushed fisik (putaran realistis).
  const sideMat = stainlessBrushed(0x8b949b);
  const letters = await makeContourLetters(
    'PT. FLEXTECH PACKAGING INDONESIA',
    `800 {S}px ${FONT_STACK}`,
    3,
    8.6,
    0.16,
    faceMat,
    sideMat,
  ) ?? makeLetters('PT. FLEXTECH PACKAGING INDONESIA', 8.6, 0.16, faceMat, sideMat, () => undefined);
  letters.position.set(0.55, 1.85, -1.24);
  g.add(letters);
  await maybeYield();

  // Dinding pagar pabrik di depan dengan huruf LED FLEXTECH
  // menyala (pekerjaan kedua Flextech).
  box(g, 8.6, 1.15, 0.35, std({ color: 0x4a4238, roughness: 0.95 }), 0.4, GROUND_Y + 0.58, 1.9);
  box(g, 8.6, 0.14, 0.5, std({ color: 0x7a2e35, roughness: 0.85 }), 0.4, GROUND_Y + 1.22, 1.9);
  const ledFace = std({
    color: 0xffffff,
    emissive: new THREE.Color(0xfff6dd),
    emissiveIntensity: 0.25,
    roughness: 0.5,
  });
  const ledSide = std({ color: 0xd8d2c2, roughness: 0.5 });
  const led = await makeContourLetters('FLEXTECH', `800 {S}px ${FONT_STACK}`, 3, 3.4, 0.1, ledFace, ledSide);
  if (led) {
    led.position.set(0.4, GROUND_Y + 0.62, 2.1);
    g.add(led);
  }
  const ledGlow = glowPlane(g, 4.6, 1.6, 0xffeeb8, 0.4, GROUND_Y + 0.62, 2.35);
  const spill = spillPlane(g, 7, 3.4, 0xffe9b0, 0.4, 0.4);
  await maybeYield();
  return (v) => {
    ledFace.emissiveIntensity = 0.25 + 1.6 * v;
    front.intensity = 3.5 * v;
    ledGlow.opacity = 0.3 * v;
    spill.opacity = 0.25 * v;
  };
}
