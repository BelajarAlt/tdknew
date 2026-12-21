// Pencahayaan lingkungan dan pustaka material fisik untuk adegan
// signage Talenta (putaran realistis 2026-12-21, hasil riset
// riset-visual-3d-realistis-2026-12-21.md).
//
// Environment senja dibangun prosedural lalu di-PMREM: kubah
// gradien indigo ke teal dengan pita horizon amber hangat,
// softbox langit sejuk di atas, jendela toko hangat di horizon,
// dan strip terang sempit untuk streak pantulan LED pada logam.
// Tanpa berkas HDR biner, jadi aman untuk push teks-saja, dan
// jauh lebih kaya daripada gradasi canvas polos: logam punya
// bentuk terang untuk dipantulkan (jendela, strip, langit).

type ThreeModule = typeof import('three');
type StdMat = InstanceType<ThreeModule['MeshStandardMaterial']>;
type PhysMat = InstanceType<ThreeModule['MeshPhysicalMaterial']>;
type Group = InstanceType<ThreeModule['Group']>;

export function makeDuskEnvironment(
  THREE: ThreeModule,
  renderer: InstanceType<ThreeModule['WebGLRenderer']>,
): InstanceType<ThreeModule['Texture']> {
  const envScene = new THREE.Scene();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(50, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vDir;
        void main() {
          float y = vDir.y;
          vec3 zenith = vec3(0.05, 0.10, 0.20);
          vec3 mid = vec3(0.13, 0.26, 0.34);
          vec3 horizon = vec3(0.55, 0.34, 0.16);
          vec3 ground = vec3(0.03, 0.04, 0.05);
          vec3 col = mix(mid, zenith, smoothstep(0.05, 0.85, y));
          col = mix(horizon, col, smoothstep(-0.02, 0.22, y));
          col = mix(ground, col, smoothstep(-0.35, -0.02, y));
          gl_FragColor = vec4(col * 1.35, 1.0);
        }`,
    }),
  );
  envScene.add(dome);

  const panel = (
    w: number,
    h: number,
    color: InstanceType<ThreeModule['Color']>,
    x: number,
    y: number,
    z: number,
  ): void => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };
  // Softbox langit sejuk di atas: sumber highlight lebar pada
  // muka logam dan akrilik.
  panel(26, 12, new THREE.Color(1.7, 2.1, 2.6), 0, 20, 6);
  // Jendela toko hangat di horizon kiri dan kanan: pantulan
  // amber khas suasana ruko malam.
  panel(14, 5, new THREE.Color(3.4, 2.0, 0.95), -18, 2.5, 8);
  panel(10, 4, new THREE.Color(2.6, 1.7, 0.85), 18, 2, -6);
  // Strip terang sempit: streak vertikal tajam pada stainless
  // cermin dan tepi rim neon box bulat.
  panel(1.6, 16, new THREE.Color(5.5, 5.2, 4.6), 10, 6, 14);
  panel(1.2, 12, new THREE.Color(3.8, 4.2, 4.6), -12, 5, -14);
  // Pantulan tanah hangat redup dari bawah (trotoar kena cahaya).
  panel(24, 10, new THREE.Color(0.5, 0.36, 0.2), 0, -14, 4);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  dome.geometry.dispose();
  return rt.texture;
}

// --- Pustaka material fisik per bahan signage ---

export function stainlessMirror(THREE: ThreeModule): PhysMat {
  return new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 1,
    roughness: 0.07,
    envMapIntensity: 1.3,
  });
}

function streakRoughnessMap(THREE: ThreeModule): InstanceType<ThreeModule['CanvasTexture']> | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#7d7d7d';
  ctx.fillRect(0, 0, 256, 256);
  let seed = 1234567;
  const rand = (): number => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 900; i += 1) {
    const y = Math.floor(rand() * 256);
    const v = 96 + Math.floor(rand() * 80);
    ctx.fillStyle = `rgba(${v},${v},${v},0.5)`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function stainlessBrushed(THREE: ThreeModule, tint = 0xf2f4f5): PhysMat {
  const rough = streakRoughnessMap(THREE);
  return new THREE.MeshPhysicalMaterial({
    color: tint,
    metalness: 1,
    roughness: 0.3,
    roughnessMap: rough ?? undefined,
    anisotropy: 0.6,
    envMapIntensity: 1.15,
  });
}

export function goldMetal(THREE: ThreeModule): PhysMat {
  return new THREE.MeshPhysicalMaterial({
    color: 0xd9a83e,
    metalness: 1,
    roughness: 0.24,
    envMapIntensity: 1.25,
  });
}

// Muka akrilik neon box: clearcoat tipis agar tepi muka menangkap
// highlight lingkungan, emisi dari artwork yang sama.
export function acrylicFace(
  THREE: ThreeModule,
  tex: InstanceType<ThreeModule['Texture']>,
  emissiveColor = 0xffffff,
): PhysMat {
  return new THREE.MeshPhysicalMaterial({
    map: tex,
    emissiveMap: tex,
    emissive: new THREE.Color(emissiveColor),
    emissiveIntensity: 0.1,
    roughness: 0.22,
    metalness: 0,
    clearcoat: 0.5,
    clearcoatRoughness: 0.25,
    envMapIntensity: 0.75,
  });
}

export function acrylicColor(THREE: ThreeModule, color: number, emissive: number): PhysMat {
  return new THREE.MeshPhysicalMaterial({
    color,
    emissive: new THREE.Color(emissive),
    emissiveIntensity: 0.06,
    roughness: 0.28,
    metalness: 0,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
    envMapIntensity: 0.8,
  });
}

// Normal map alur profil aluminium dari kanvas tinggi (Sobel),
// menggantikan bump map lama: alur terbaca sebagai ekstrusi
// aluminium sungguhan saat environment memantul di atasnya.
export function ribbedNormalMap(
  THREE: ThreeModule,
  vertical = false,
): InstanceType<ThreeModule['CanvasTexture']> | null {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const heightAt = (y: number): number => {
    const phase = (y % 32) / 32;
    // Alur sempit gelap lalu punggung lebar terang.
    if (phase < 0.16) return 0.15;
    if (phase < 0.3) return 0.15 + ((phase - 0.16) / 0.14) * 0.85;
    if (phase < 0.72) return 1;
    return 1 - ((phase - 0.72) / 0.28) * 0.85;
  };
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const img = ctx.createImageData(size, size);
  const strength = 2.2;
  for (let y = 0; y < size; y += 1) {
    const dy = (heightAt((y + 1) % size) - heightAt((y - 1 + size) % size)) * strength;
    for (let x = 0; x < size; x += 1) {
      const i = (y * size + x) * 4;
      // Normal (0, -dy, 1) ternormalisasi ke RGB.
      const len = Math.hypot(dy, 1);
      img.data[i] = 128;
      img.data[i + 1] = Math.round(((-dy / len) * 0.5 + 0.5) * 255);
      img.data[i + 2] = Math.round(((1 / len) * 0.5 + 0.5) * 255);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  if (vertical) {
    tex.center.set(0.5, 0.5);
    tex.rotation = Math.PI / 2;
  }
  return tex;
}

// Pasang cast/receive shadow pada seluruh mesh padat di bawah
// root: signage menjatuhkan bayangan, dinding dan tanah
// menerima. Bidang datar (tanah, dinding plane) hanya menerima;
// material basic/transparan (glow, spill, kaca tipis) tidak
// ikut agar bayangan tidak bocor dari sprite cahaya.
export function applyShadows(THREE: ThreeModule, root: Group): void {
  root.traverse((obj) => {
    const mesh = obj as InstanceType<ThreeModule['Mesh']>;
    if (!mesh.isMesh) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const basic = mats.some((m) => (m as { isMeshBasicMaterial?: boolean }).isMeshBasicMaterial);
    const transparent = mats.some((m) => m.transparent && m.opacity < 0.98);
    if (basic) {
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      return;
    }
    const isPlane = (mesh.geometry as { type?: string }).type === 'PlaneGeometry';
    mesh.castShadow = !isPlane && !transparent;
    mesh.receiveShadow = true;
  });
}

// Nyalakan shadow pada lampu directional yang sudah ada di
// adegan (lampu kunci lokal), dengan frustum ketat di sekitar
// posisi lampu menghadap target bawaannya.
export function enableDirectionalShadows(THREE: ThreeModule, root: Group): void {
  root.traverse((obj) => {
    const light = obj as InstanceType<ThreeModule['DirectionalLight']>;
    if (!light.isDirectionalLight) return;
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    light.shadow.camera.left = -9;
    light.shadow.camera.right = 9;
    light.shadow.camera.top = 9;
    light.shadow.camera.bottom = -9;
    light.shadow.camera.near = 1;
    light.shadow.camera.far = 40;
    light.shadow.bias = -0.0004;
    light.shadow.normalBias = 0.03;
    if (!light.target.parent) root.add(light.target);
  });
}

export type { StdMat };
