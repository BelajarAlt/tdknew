// Adegan produk panggung: sagara-lugina. Dimuat dinamis saat kamera
// mendekati fasenya (code splitting per adegan).
import type { Group, StageHelpers, StdMat, ThreeModule } from '../stage-helpers';
import { FONT_STACK, GROUND_Y, ROUND_FONT, SCRIPT_FONT } from '../stage-helpers';

export async function buildInto(THREE: ThreeModule, h: StageHelpers, g: Group): Promise<(v: number) => void> {
  const { std, canvasTexture, box, plane, ground, glowPlane, spillPlane, makeLetters, textContours, makeContourLetters, maybeYield, loadGlbModel, applyModelMaterials, DUREN_OUTLINE, CROWN_OUTLINE, outlineShape, normalizeShapeUVs, drawTooth, drawMolarOutline, rr, strut, leaf } = h;
g.add(new THREE.HemisphereLight(0xf2e8dc, 0x241a14, 0.5));
const spot = new THREE.PointLight(0xfff1d8, 3.2, 14, 1.7);
spot.position.set(2.6, 2.6, 3.0);
g.add(spot);
const backLight = new THREE.PointLight(0xdceeff, 0, 9, 1.6);
backLight.position.set(0, 0.5, -0.35);
g.add(backLight);

// Dinding interior gelap cokelat abu dan lantai gelap.
box(g, 11.4, 5.8, 0.3, std({ color: 0x3a3230, roughness: 0.95 }), 0, 0.4, -0.95);
box(g, 11.4, 0.16, 3.4, std({ color: 0x2c2624, roughness: 0.95 }), 0, 3.35, 0.5);
ground(g, std({ color: 0x2e2a28, roughness: 0.4, metalness: 0.1 }), 24, 12, 2.4);
// Plakat kecil di dinding kanan dan kusen pintu kayu.
box(g, 0.55, 0.42, 0.05, std({ color: 0xd8d2c8, roughness: 0.6 }), 4.35, 0.85, -0.78);
box(g, 0.4, 0.28, 0.06, std({ color: 0x2a3438, roughness: 0.5 }), 4.35, 0.85, -0.76);
box(g, 0.14, 3.4, 0.3, std({ color: 0x5d3d23, roughness: 0.8 }), 5.55, -0.5, -0.8);
box(g, 0.14, 3.4, 0.3, std({ color: 0x5d3d23, roughness: 0.8 }), 6.6, -0.5, -0.8);
box(g, 1.2, 0.14, 0.3, std({ color: 0x5d3d23, roughness: 0.8 }), 6.07, 1.27, -0.8);

// Material stainless cermin dan lapisan halo backlit putih.
const mirrorMat = std({
  color: 0x7e8890,
  emissive: new THREE.Color(0x5a6a76),
  emissiveIntensity: 0.05,
  roughness: 0.2,
  metalness: 0.9,
});
const mirrorSide = std({ color: 0x9aa4ac, roughness: 0.25, metalness: 0.9 });
const haloMat = std({
  color: 0xffffff,
  emissive: new THREE.Color(0xeaf6ff),
  emissiveIntensity: 0.15,
  roughness: 0.6,
});

// Logo mark dari Sculta (sculta/sagara.sculta) dengan siluet
// halo putih sedikit lebih besar di belakangnya.
const MARK_OUTLINE: Array<[number, number]> = [[-1.02, 1.10], [1.02, 1.10], [1.02, 0.92], [0.64, 0.92], [0.64, 0.52], [2.90, 0.52], [2.90, 0.30], [2.70, 0.30], [2.70, -0.55], [2.48, -0.55], [2.48, 0.30], [0.64, 0.30], [0.64, -0.70], [0.38, -0.70], [0.38, 0.30], [-0.38, 0.30], [-0.38, -0.70], [-0.64, -0.70], [-0.64, 0.30], [-2.48, 0.30], [-2.48, -0.55], [-2.70, -0.55], [-2.70, 0.30], [-2.90, 0.30], [-2.90, 0.52], [-0.64, 0.52], [-0.64, 0.92], [-1.02, 0.92]];
const markShape = new THREE.Shape();
MARK_OUTLINE.forEach(([x, y], i) => {
  if (i === 0) markShape.moveTo(x, y);
  else markShape.lineTo(x, y);
});
markShape.closePath();
const markHalo = new THREE.Mesh(new THREE.ShapeGeometry(markShape), haloMat);
markHalo.scale.set(1.02, 1.04, 1);
markHalo.position.set(0, 1.5, -0.79);
g.add(markHalo);
// Halo untuk enam pilar gantung yang terpisah dari balok.
[2.15, 1.75, 1.35, -1.35, -1.75, -2.15].forEach((x) => {
  plane(g, 0.3, 0.88, haloMat, x, 1.34, -0.79);
});
const markGroup = new THREE.Group();
markGroup.position.set(0, 1.7, -0.78);
g.add(markGroup);
void loadGlbModel('sagara', async () => (await import('../../data/models/sagara')).SAGARA_GLB_B64)
  .then((model) => {
    applyModelMaterials(model, { mirror: mirrorMat });
    markGroup.add(model);
  })
  .catch(() => {
    const fallback = new THREE.Mesh(
      new THREE.ExtrudeGeometry(markShape, { depth: 0.14, bevelEnabled: false }),
      mirrorMat,
    );
    fallback.position.y = -0.2;
    markGroup.add(fallback);
  });

// Huruf SAGARA LUGINA serif cermin dengan halo backlit: lapisan
// putih sedikit lebih besar di belakang huruf cermin.
const fallbackMats: StdMat[] = [];
const register = (m: StdMat): void => {
  fallbackMats.push(m);
};
const SERIF_FONT = '700 {S}px Georgia, "Times New Roman", serif';
const SANS_FONT = '700 {S}px "DejaVu Sans", Arial, sans-serif';
const buildBacklit = async (text: string, font: string, width: number, y: number): Promise<void> => {
  const halo = await makeContourLetters(text, font, 12, width * 1.02, 0.02, haloMat, haloMat);
  if (halo) {
    halo.position.set(0, y, -0.795);
    g.add(halo);
  }
  const line = (await makeContourLetters(text, font, 4, width, 0.12, mirrorMat, mirrorSide))
    ?? makeLetters(text, width, 0.12, mirrorMat, mirrorSide, register);
  line.position.set(0, y, -0.76);
  g.add(line);
};
await buildBacklit('SAGARA LUGINA', SERIF_FONT, 6.6, 0.05);
await buildBacklit('FUNCTION HALL', SANS_FONT, 3.7, -0.62);
const glow = glowPlane(g, 9.5, 4.6, 0xcfe8ff, 0, 0.6, -0.55);
await maybeYield();
return (v) => {
  haloMat.emissiveIntensity = 0.15 + 2.2 * v;
  mirrorMat.emissiveIntensity = 0.05 + 0.15 * v;
  fallbackMats.forEach((m) => {
    m.emissiveIntensity = 0.7 * v;
  });
  backLight.intensity = 7 * v;
  glow.opacity = 0.4 * v;
};
    
}
