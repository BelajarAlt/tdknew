// Adegan 3D interaktif per produk layanan. Satu objek utama per adegan,
// latar teal gelap netral, satu cahaya kunci. Keadaan 0 dan 1 berarti:
// produk bercahaya: mati dan menyala; produk tanpa cahaya sendiri:
// siang dan malam (lampu sorot atau lampu aksen menyala).
// Three.js diimpor dinamis di dalam fungsi, sama seperti sign-scene.

export interface ProductSceneApi {
  setState: (target: number, instant: boolean) => void;
  setVisible: (visible: boolean) => void;
}

export interface ProductSceneOptions {
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  fontUrl: string;
  slug: string;
  reduced: boolean;
  initialState: number;
  onFirstDrag: () => void;
  onFail: () => void;
}

export async function createProductScene(opts: ProductSceneOptions): Promise<ProductSceneApi> {
  const { stage, canvas, fontUrl, slug, reduced } = opts;
  const THREE = await import('three');
  const [{ TextGeometry }, { FontLoader }, { RoundedBoxGeometry }] = await Promise.all([
    import('three/examples/jsm/geometries/TextGeometry.js'),
    import('three/examples/jsm/loaders/FontLoader.js'),
    import('three/examples/jsm/geometries/RoundedBoxGeometry.js'),
  ]);

  try {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]);
  } catch {
    // Font sistem tetap dipakai pada canvas texture.
  }

  let renderer: InstanceType<typeof THREE.WebGLRenderer>;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  } catch {
    throw new Error('WebGL tidak tersedia');
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    opts.onFail();
  });

  // Lingkungan pantulan sederhana dari gradasi canvas, agar bahan metalik
  // seperti stainless punya pantulan tanpa berkas HDR eksternal.
  function makeEnvironment(): InstanceType<typeof THREE.Texture> {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (ctx) {
      const g = ctx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#cfe4e8');
      g.addColorStop(0.45, '#5d7f88');
      g.addColorStop(0.55, '#1c343d');
      g.addColorStop(1, '#0a1a20');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 256);
      ctx.fillStyle = 'rgba(255,240,210,0.9)';
      ctx.fillRect(60, 30, 90, 60);
      ctx.fillRect(330, 24, 130, 44);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const scene = new THREE.Scene();
  const bgNight = new THREE.Color(0x0d232c);
  const bgDay = new THREE.Color(0x51707b);
  scene.background = bgNight.clone();
  scene.environment = makeEnvironment();

  const camera = new THREE.PerspectiveCamera(36, 16 / 10, 0.1, 80);
  const target = new THREE.Vector3(0, 0.15, 0);

  type StdMat = InstanceType<typeof THREE.MeshStandardMaterial>;
  const std = (params: ConstructorParameters<typeof THREE.MeshStandardMaterial>[0]): StdMat =>
    new THREE.MeshStandardMaterial(params);

  function canvasTexture(
    width: number,
    height: number,
    draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  ): InstanceType<typeof THREE.CanvasTexture> {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    const ctx = c.getContext('2d');
    if (ctx) draw(ctx, width, height);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  const radialTex = canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

  function glowPlane(w: number, h: number, color: number, x: number, y: number, z: number) {
    const mat = new THREE.MeshBasicMaterial({
      map: radialTex,
      color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mat;
  }

  function box(w: number, h: number, d: number, mat: StdMat, x: number, y: number, z: number) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  }

  // Dinding dan lantai bersama: panggung netral untuk semua produk.
  const wallMat = std({ color: 0x17414e, roughness: 0.92, metalness: 0.02 });
  const floorMat = std({ color: 0x22363f, roughness: 0.95, metalness: 0.02 });
  function addWallAndFloor(): void {
    box(11, 5.6, 0.4, wallMat, 0, 0.6, -0.55);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -2.2, 2.4);
    scene.add(floor);
  }

  // Cahaya bersama.
  const hemi = new THREE.HemisphereLight(0x9fc2cc, 0x10222a, 0.5);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff1d8, 1.1);
  key.position.set(4, 6, 6);
  scene.add(key);
  const spot = new THREE.SpotLight(0xffd9a0, 0, 30, 0.6, 0.5, 1.2);
  spot.position.set(0, 3.4, 4.2);
  spot.target.position.set(0, 0.2, 0);
  scene.add(spot);
  scene.add(spot.target);
  const point = new THREE.PointLight(0xffd9a0, 0, 12, 1.8);
  point.position.set(0, 0.3, 1.6);
  scene.add(point);

  // Font 3D dimuat sekali; kegagalan font memakai huruf canvas texture.
  let font: Awaited<ReturnType<InstanceType<typeof FontLoader>['loadAsync']>> | null = null;
  try {
    font = await new FontLoader().loadAsync(fontUrl);
  } catch {
    font = null;
  }

  function makeLetters(
    text: string,
    width: number,
    depth: number,
    faceMat: StdMat,
    sideMat: StdMat,
  ): InstanceType<typeof THREE.Group> {
    const group = new THREE.Group();
    if (font) {
      const geo = new TextGeometry(text, {
        font,
        size: 0.7,
        depth,
        curveSegments: 6,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 2,
      });
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      if (bb) {
        const gw = bb.max.x - bb.min.x;
        const gh = bb.max.y - bb.min.y;
        geo.translate(-(bb.min.x + gw / 2), -(bb.min.y + gh / 2), 0);
        const mesh = new THREE.Mesh(geo, [faceMat, sideMat]);
        mesh.scale.setScalar(width / gw);
        group.add(mesh);
        return group;
      }
    }
    const tex = canvasTexture(1024, 220, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.font = '700 150px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillStyle = '#fff3dd';
      ctx.fillText(text, w / 2, 152);
    });
    const mat = std({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffdca6),
      emissiveIntensity: 0,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.4,
    });
    faceMat.userData.canvasTwin = mat;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, width * 0.22), mat);
    group.add(plane);
    return group;
  }

  function faceTexture(lines: string[], sub: string, matte: boolean) {
    return canvasTexture(768, 512, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = matte ? '#f2e7d3' : '#ffeed9';
      ctx.beginPath();
      ctx.roundRect(18, 18, w - 36, h - 36, 34);
      ctx.fill();
      ctx.strokeStyle = '#c18652';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(44, 44, w - 88, h - 88, 24);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1a4c59';
      ctx.font = '700 128px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      lines.forEach((line, i) => ctx.fillText(line, w / 2, 196 + i * 128));
      ctx.fillStyle = '#8a5a30';
      ctx.font = '600 44px "Barlow", Arial, sans-serif';
      ctx.fillText(sub, w / 2, h - 84);
    });
  }

  // Setiap pembuat adegan mengembalikan fungsi keadaan: v 0..1.
  type ApplyState = (v: number) => void;
  let applyState: ApplyState = () => undefined;

  const frameMat = std({ color: 0x12363f, roughness: 0.6, metalness: 0.3 });
  const copperMat = std({ color: 0xc18652, roughness: 0.38, metalness: 0.65 });

  function buildNeonBox(faceLines: string[], sub: string, glowStrength: number, matte: boolean): void {
    addWallAndFloor();
    const group = new THREE.Group();
    group.position.set(-0.4, 0.35, 0.55);
    group.rotation.y = 0.5;
    scene.add(group);
    const frame = new THREE.Mesh(new RoundedBoxGeometry(3.4, 2.3, 0.42, 4, 0.1), frameMat);
    group.add(frame);
    const tex = faceTexture(faceLines, sub, matte);
    const faceMat = std({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xfff2dd),
      emissiveIntensity: 0,
      transparent: true,
      alphaTest: 0.3,
      roughness: matte ? 0.95 : 0.4,
      metalness: 0.02,
    });
    const faceA = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.1), faceMat);
    faceA.position.z = 0.22;
    group.add(faceA);
    const faceB = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.1), faceMat);
    faceB.position.z = -0.22;
    faceB.rotation.y = Math.PI;
    group.add(faceB);
    // Bracket ke dinding.
    box(0.09, 0.09, 1.1, frameMat, 0.9, 1.35, 0.05);
    box(0.09, 0.7, 0.09, frameMat, 0.9, 1.05, 0.55);
    const glow = glowPlane(6.4, 4.2, 0xffd9a0, -0.4, 0.35, 0.1);
    point.position.set(-0.4, 0.4, 1.8);
    applyState = (v) => {
      faceMat.emissiveIntensity = glowStrength * v;
      point.intensity = 10 * v;
      glow.opacity = 0.32 * v;
      hemi.intensity = 0.5 - 0.12 * v;
    };
  }

  function buildLetters(opts2: {
    face: StdMat;
    side: StdMat;
    mode: 'glow' | 'daynight' | 'halo';
    glowStrength?: number;
  }): void {
    addWallAndFloor();
    const letters = makeLetters('TALENTA', 6.2, 0.32, opts2.face, opts2.side);
    letters.position.set(0, 0.45, -0.3);
    scene.add(letters);
    const glow = glowPlane(8.4, 3.2, 0xffd9a0, 0, 0.45, -0.32);
    const twin = opts2.face.userData.canvasTwin as StdMat | undefined;
    // Lampu sorot kecil di bawah huruf untuk mode siang dan malam.
    const lampMat = std({
      color: 0x554422,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 0,
      roughness: 0.5,
    });
    if (opts2.mode === 'daynight') {
      [-2.2, 0, 2.2].forEach((x) => {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), lampMat);
        lamp.position.set(x, -1.55, 0.6);
        scene.add(lamp);
        box(0.05, 0.5, 0.05, frameMat, x, -1.85, 0.6);
      });
    }
    applyState = (v) => {
      if (opts2.mode === 'glow') {
        opts2.face.emissiveIntensity = (opts2.glowStrength ?? 1.8) * v;
        opts2.side.emissiveIntensity = 0.5 * v;
        if (twin) twin.emissiveIntensity = (opts2.glowStrength ?? 1.8) * v;
        point.intensity = 9 * v;
        glow.opacity = 0.3 * v;
      } else if (opts2.mode === 'halo') {
        opts2.face.emissiveIntensity = 0.25 * v;
        glow.opacity = 0.55 * v;
        point.intensity = 12 * v;
        hemi.intensity = 0.5 - 0.15 * v;
      } else {
        // Siang: latar terang dan cahaya kunci kuat. Malam: gelap,
        // lampu sorot di bawah huruf menyala.
        scene.background = bgDay.clone().lerp(bgNight, v);
        hemi.intensity = 0.95 - 0.55 * v;
        key.intensity = 1.6 - 1.0 * v;
        spot.intensity = 60 * v;
        lampMat.emissiveIntensity = 1.6 * v;
        glow.opacity = 0.16 * v;
      }
    };
  }

  function buildReklame(): void {
    // Panel besar di atas tiang, tepi jalan malam.
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(18, 10), floorMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -2.2, 2);
    scene.add(ground);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 4.6, 12), frameMat);
    pole.position.set(0, -0.4, -0.4);
    scene.add(pole);
    box(2.4, 0.12, 0.12, frameMat, 0, 1.6, -0.4);
    const tex = canvasTexture(1024, 420, (ctx, w, h) => {
      ctx.fillStyle = '#ffeed9';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1a4c59';
      ctx.fillRect(0, 0, w, 26);
      ctx.fillRect(0, h - 26, w, 26);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1a4c59';
      ctx.font = '700 168px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('REKLAME', w / 2, 205);
      ctx.fillStyle = '#8a5a30';
      ctx.font = '600 58px "Barlow", Arial, sans-serif';
      ctx.fillText('T A L E N T A   S E R A N G', w / 2, 310);
    });
    const panelMat = std({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xfff2dd),
      emissiveIntensity: 0,
      roughness: 0.6,
      metalness: 0.05,
    });
    const panel = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.6, 0.18), [
      frameMat, frameMat, frameMat, frameMat, panelMat, frameMat,
    ]);
    panel.position.set(0, 3.05, -0.4);
    scene.add(panel);
    target.set(0, 0.9, 0);
    const lampMat = std({
      color: 0x554422,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 0,
      roughness: 0.5,
    });
    [-2.4, 0, 2.4].forEach((x) => {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.18), lampMat);
      lamp.position.set(x, 1.62, 0.05);
      scene.add(lamp);
    });
    const glow = glowPlane(8.6, 3.8, 0xffd9a0, 0, 3.05, -0.15);
    spot.position.set(0, 1.7, 2.6);
    spot.target.position.set(0, 3.05, -0.4);
    applyState = (v) => {
      panelMat.emissiveIntensity = 1.15 * v;
      spot.intensity = 80 * v;
      lampMat.emissiveIntensity = 1.8 * v;
      glow.opacity = 0.22 * v;
      hemi.intensity = 0.5 - 0.1 * v;
    };
  }

  function buildPapanNama(): void {
    // Papan nama di dinding lobi dengan lampu aksen.
    addWallAndFloor();
    const tex = canvasTexture(1024, 360, (ctx, w, h) => {
      ctx.fillStyle = '#12363f';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#c18652';
      ctx.lineWidth = 5;
      ctx.strokeRect(20, 20, w - 40, h - 40);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffeed9';
      ctx.font = '700 118px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
      ctx.fillText('TALENTA', w / 2, 168);
      ctx.fillStyle = '#e9c5a2';
      ctx.font = '600 46px "Barlow", Arial, sans-serif';
      ctx.fillText('CV. TALENTA DAYA KREASI', w / 2, 258);
    });
    const panelMat = std({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffe9c4),
      emissiveIntensity: 0,
      roughness: 0.35,
      metalness: 0.15,
    });
    const panel = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.0, 0.14), [
      frameMat, frameMat, frameMat, frameMat, panelMat, frameMat,
    ]);
    panel.position.set(0, 0.5, -0.28);
    scene.add(panel);
    const stripMat = std({
      color: 0x554422,
      emissive: new THREE.Color(0xffd9a0),
      emissiveIntensity: 0,
      roughness: 0.5,
    });
    const strip = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 0.06), stripMat);
    strip.position.set(0, 1.72, -0.2);
    scene.add(strip);
    const glow = glowPlane(7.4, 3.4, 0xffd9a0, 0, 0.5, -0.24);
    spot.position.set(0, 2.6, 2.4);
    spot.target.position.set(0, 0.5, -0.28);
    applyState = (v) => {
      scene.background = bgDay.clone().lerp(bgNight, v);
      hemi.intensity = 0.95 - 0.55 * v;
      key.intensity = 1.6 - 1.0 * v;
      spot.intensity = 55 * v;
      stripMat.emissiveIntensity = 2.0 * v;
      panelMat.emissiveIntensity = 0.35 * v;
      glow.opacity = 0.2 * v;
    };
  }

  function buildNeonFlex(): void {
    addWallAndFloor();
    const tubeMat = std({
      color: 0xfff3dd,
      emissive: new THREE.Color(0xffc98a),
      emissiveIntensity: 0,
      roughness: 0.3,
      metalness: 0,
    });
    const group = new THREE.Group();
    scene.add(group);
    if (font) {
      // Tabung mengikuti kontur luar huruf "Buka".
      const shapes = font.generateShapes('Buka', 1.15);
      shapes.forEach((shape) => {
        const pts = shape.getPoints(24);
        if (pts.length < 3) return;
        const curve = new THREE.CatmullRomCurve3(
          pts.map((p) => new THREE.Vector3(p.x, p.y, 0)),
          true,
        );
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.035, 8, true), tubeMat);
        group.add(tube);
      });
      // Pusatkan grup pada titik panggung (0, 0.35, -0.3).
      const bb = new THREE.Box3().setFromObject(group);
      const center = bb.getCenter(new THREE.Vector3());
      group.position.set(-center.x, 0.35 - center.y, -0.3);
    } else {
      group.position.set(0, 0.35, -0.3);
      const letters = makeLetters('Buka', 3.4, 0.05, tubeMat, tubeMat);
      group.add(letters);
    }
    const glow = glowPlane(5.6, 3.0, 0xffc98a, 0, 0.35, -0.34);
    point.position.set(0, 0.35, 1.2);
    applyState = (v) => {
      tubeMat.emissiveIntensity = 2.6 * v;
      point.intensity = 11 * v;
      glow.opacity = 0.45 * v;
      hemi.intensity = 0.5 - 0.18 * v;
    };
  }

  switch (slug) {
    case 'neon-box':
      buildNeonBox(['NEON', 'BOX'], 'T A L E N T A', 1.6, false);
      break;
    case 'neon-box-akrilik':
      buildNeonBox(['AKRILIK'], 'T A L E N T A', 1.9, false);
      break;
    case 'neon-box-flexi':
      buildNeonBox(['FLEXI'], 'T A L E N T A', 1.0, true);
      break;
    case 'huruf-timbul':
      buildLetters({
        face: std({ color: 0xffeed9, roughness: 0.5, metalness: 0.05 }),
        side: std({ color: 0xc18652, roughness: 0.45, metalness: 0.4 }),
        mode: 'daynight',
      });
      break;
    case 'huruf-timbul-stainless':
      buildLetters({
        face: std({ color: 0xdfe6e8, roughness: 0.22, metalness: 1.0 }),
        side: std({ color: 0xb9c4c8, roughness: 0.3, metalness: 1.0 }),
        mode: 'daynight',
      });
      break;
    case 'huruf-timbul-led':
      buildLetters({
        face: std({
          color: 0x1a4c59,
          emissive: new THREE.Color(0xffdca6),
          emissiveIntensity: 0,
          roughness: 0.4,
          metalness: 0.2,
        }),
        side: std({ color: 0x12363f, roughness: 0.5, metalness: 0.3 }),
        mode: 'halo',
      });
      break;
    case 'huruf-timbul-akrilik':
      buildLetters({
        face: std({
          color: 0xfff3dd,
          emissive: new THREE.Color(0xffdca6),
          emissiveIntensity: 0,
          transparent: true,
          opacity: 0.92,
          roughness: 0.25,
          metalness: 0,
        }),
        side: std({
          color: 0xe9c5a2,
          emissive: new THREE.Color(0xffb36b),
          emissiveIntensity: 0,
          roughness: 0.3,
          metalness: 0,
        }),
        mode: 'glow',
        glowStrength: 2.1,
      });
      break;
    case 'huruf-timbul-galvanis':
      buildLetters({
        face: std({ color: 0x9aa5a8, roughness: 0.62, metalness: 0.72 }),
        side: std({ color: 0x7e8a8d, roughness: 0.68, metalness: 0.72 }),
        mode: 'daynight',
      });
      break;
    case 'reklame':
      buildReklame();
      break;
    case 'papan-nama':
      buildPapanNama();
      break;
    case 'neon-flex':
      buildNeonFlex();
      break;
    default:
      buildNeonBox(['NEON', 'BOX'], 'T A L E N T A', 1.6, false);
  }

  // --- Kamera dan interaksi putar terbatas ---
  let fitRadius = 9;
  let baseAz = 0.22;
  let basePol = 1.3;
  let az = baseAz;
  let pol = basePol;

  function positionCamera(): void {
    const sinPol = Math.sin(pol);
    camera.position.set(
      target.x + fitRadius * sinPol * Math.sin(az),
      target.y + fitRadius * Math.cos(pol),
      target.z + fitRadius * sinPol * Math.cos(az),
    );
    camera.lookAt(target);
  }

  function renderOnce(): void {
    renderer.render(scene, camera);
  }

  function resize(): void {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const fitDistance = 4.6 / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
    fitRadius = THREE.MathUtils.clamp(fitDistance, 8.4, 13);
    camera.updateProjectionMatrix();
    positionCamera();
    if (reduced || !running) renderOnce();
  }

  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;
  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    if (!dragMoved && Math.abs(dx) + Math.abs(dy) > 2) {
      dragMoved = true;
      opts.onFirstDrag();
    }
    baseAz = THREE.MathUtils.clamp(baseAz - dx * 0.005, -0.6, 0.6);
    basePol = THREE.MathUtils.clamp(basePol + dy * 0.003, 1.05, 1.52);
    if (reduced) {
      az = baseAz;
      pol = basePol;
      positionCamera();
      renderOnce();
    }
  });
  const endDrag = (): void => {
    dragging = false;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  // --- Keadaan dan loop ---
  let stateTarget = opts.initialState;
  let state = opts.initialState;
  let running = false;
  let rafId = 0;
  let lastTime = performance.now();

  function frame(now: number): void {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    state = THREE.MathUtils.damp(state, stateTarget, 5, dt);
    applyState(state);
    az = THREE.MathUtils.damp(az, baseAz, 7, dt);
    pol = THREE.MathUtils.damp(pol, basePol, 7, dt);
    positionCamera();
    renderOnce();
    if (running) rafId = requestAnimationFrame(frame);
  }

  const api: ProductSceneApi = {
    setState(targetState: number, instant: boolean): void {
      stateTarget = targetState;
      if (instant || reduced) {
        state = targetState;
        applyState(state);
        renderOnce();
      }
    },
    setVisible(visible: boolean): void {
      if (visible) {
        if (reduced) {
          state = stateTarget;
          applyState(state);
          positionCamera();
          renderOnce();
        } else if (!running) {
          running = true;
          lastTime = performance.now();
          rafId = requestAnimationFrame(frame);
        }
      } else if (running) {
        running = false;
        cancelAnimationFrame(rafId);
      }
    },
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  window.addEventListener('pagehide', () => {
    running = false;
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
  });

  applyState(state);
  positionCamera();
  resize();
  renderOnce();
  return api;
}
