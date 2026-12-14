// Perhitungan framing kamera berbasis bounding box.
//
// Masalah lama: jarak kamera dihitung dari setengah lebar/tinggi tetap
// pada bidang target (fitHalfW/fitHalfH), sehingga kedalaman objek,
// geseran target dari pusat produk, dan pencampuran sumbu akibat sudut
// azimuth/polar tidak terhitung. Akibatnya objek bisa keluar bingkai
// atau tidak terpusat pada aspek canvas tertentu, dan clamp radius
// maksimum memperparahnya pada aspek sempit.
//
// Modul ini murni matematika vektor (tanpa three.js) agar bisa diuji
// numerik di Node. Konvensi sudut sama dengan penempatan kamera di
// product-scenes dan sign-scene: kamera berada pada
//   target + d * (sinPol*sinAz, cosPol, sinPol*cosAz)
// dan lookAt(target) dengan up (0,1,0). Basis kamera three.js:
//   toward (sumbu z kamera, dari target ke kamera) = arah di atas
//   right  = normalize(cross(up, toward)) = (cosAz, 0, -sinAz)
//   upCam  = cross(toward, right)

export interface Vec3Like {
  x: number;
  y: number;
  z: number;
}

export interface CameraBasis {
  right: Vec3Like;
  up: Vec3Like;
  toward: Vec3Like;
}

export function cameraBasis(az: number, pol: number): CameraBasis {
  const sinPol = Math.sin(pol);
  const toward: Vec3Like = {
    x: sinPol * Math.sin(az),
    y: Math.cos(pol),
    z: sinPol * Math.cos(az),
  };
  // cross((0,1,0), toward) = (toward.z, 0, -toward.x); panjangnya
  // sinPol, jadi bentuk ternormalisasi langsung (cosAz, 0, -sinAz).
  const right: Vec3Like = { x: Math.cos(az), y: 0, z: -Math.sin(az) };
  const up: Vec3Like = {
    x: toward.y * right.z - toward.z * right.y,
    y: toward.z * right.x - toward.x * right.z,
    z: toward.x * right.y - toward.y * right.x,
  };
  return { right, up, toward };
}

// Delapan sudut bounding box dari pusat dan setengah ukuran.
export function boundsCorners(center: Vec3Like, half: Vec3Like): Vec3Like[] {
  const corners: Vec3Like[] = [];
  [-1, 1].forEach((sx) => {
    [-1, 1].forEach((sy) => {
      [-1, 1].forEach((sz) => {
        corners.push({
          x: center.x + sx * half.x,
          y: center.y + sy * half.y,
          z: center.z + sz * half.z,
        });
      });
    });
  });
  return corners;
}

function dot(a: Vec3Like, b: Vec3Like): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

// Jarak kamera minimum agar semua sudut bounding box terproyeksi di
// dalam bingkai dengan margin (fraksi setengah bingkai yang disisakan
// di tepi, misalnya 0.08 berarti |NDC| maksimum 0.92). Untuk sudut
// dengan koordinat kamera (x, y, zToward), kedalamannya d - zToward,
// jadi syarat |x| <= (1-margin) * (d - zToward) * tanHalf * aspek
// memberi d >= zToward + |x| / ((1-margin) * tanHalf * aspek), dan
// analog untuk y. Sudut terdekat juga dijaga tetap di depan kamera.
export function fitDistance(
  corners: Vec3Like[],
  target: Vec3Like,
  az: number,
  pol: number,
  fovDeg: number,
  aspect: number,
  margin = 0.08,
): number {
  const { right, up, toward } = cameraBasis(az, pol);
  const tanHalf = Math.tan((fovDeg * Math.PI) / 360);
  const limit = 1 - margin;
  let required = 0;
  corners.forEach((corner) => {
    const rel: Vec3Like = {
      x: corner.x - target.x,
      y: corner.y - target.y,
      z: corner.z - target.z,
    };
    const x = dot(rel, right);
    const y = dot(rel, up);
    const z = dot(rel, toward);
    required = Math.max(
      required,
      z + Math.abs(x) / (limit * tanHalf * aspect),
      z + Math.abs(y) / (limit * tanHalf),
      z + 0.5,
    );
  });
  return required;
}

// Framing dalam pita vertikal NDC asimetris [bandBottom, bandTop].
// Dipakai panggung potret: subjek harus duduk di area terlihat di
// atas panel caption (misalnya bandTop 0.92, bandBottom -0.24 untuk
// 62 persen atas layar), bukan terpusat di seluruh viewport.
// Target kamera digeser sejauh shiftY sepanjang sumbu up kamera;
// geseran itu tidak mengubah kedalaman (up tegak lurus toward),
// jadi syarat vertikal untuk sudut (x, y, z) menjadi
//   bandBottom * (d - z) * tanHalf <= y - shiftY
//     <= bandTop * (d - z) * tanHalf.
// Jarak minimum diturunkan dari syarat berpasangan antar sudut
// (interval shiftY yang layak harus tidak kosong) dan syarat
// horizontal marginX seperti fitDistance. Mengembalikan jarak dan
// shiftY di tengah interval layak pada jarak itu.
export interface BandFit {
  distance: number;
  shiftY: number;
}

export function fitDistanceBand(
  corners: Vec3Like[],
  target: Vec3Like,
  az: number,
  pol: number,
  fovDeg: number,
  aspect: number,
  marginX = 0.06,
  bandTop = 0.94,
  bandBottom = -0.94,
): BandFit {
  const { right, up, toward } = cameraBasis(az, pol);
  const tanHalf = Math.tan((fovDeg * Math.PI) / 360);
  const limitX = 1 - marginX;
  const bandH = bandTop - bandBottom;
  const pts = corners.map((corner) => {
    const rel: Vec3Like = {
      x: corner.x - target.x,
      y: corner.y - target.y,
      z: corner.z - target.z,
    };
    return { x: dot(rel, right), y: dot(rel, up), z: dot(rel, toward) };
  });
  let required = 0;
  pts.forEach((p) => {
    required = Math.max(
      required,
      p.z + Math.abs(p.x) / (limitX * tanHalf * aspect),
      p.z + 0.5,
    );
  });
  pts.forEach((pi) => {
    pts.forEach((pj) => {
      // Syarat pi.y - bandTop*(d-pi.z)*T <= pj.y - bandBottom*(d-pj.z)*T
      const need =
        (pi.y - pj.y + tanHalf * (bandTop * pi.z - bandBottom * pj.z)) /
        (bandH * tanHalf);
      required = Math.max(required, need);
    });
  });
  const d = required;
  let shiftLo = Number.NEGATIVE_INFINITY;
  let shiftHi = Number.POSITIVE_INFINITY;
  pts.forEach((p) => {
    shiftLo = Math.max(shiftLo, p.y - bandTop * (d - p.z) * tanHalf);
    shiftHi = Math.min(shiftHi, p.y - bandBottom * (d - p.z) * tanHalf);
  });
  return { distance: d, shiftY: (shiftLo + shiftHi) / 2 };
}

// Proyeksi sudut ke NDC dengan geseran target shiftY sepanjang up
// kamera, untuk verifikasi numerik framing pita: mengembalikan
// |NDC x| terburuk, NDC y tertinggi dan terendah, kedalaman minimum.
export function projectExtremesBand(
  corners: Vec3Like[],
  target: Vec3Like,
  az: number,
  pol: number,
  distance: number,
  shiftY: number,
  fovDeg: number,
  aspect: number,
): { maxAbsX: number; maxY: number; minY: number; minDepth: number } {
  const { right, up, toward } = cameraBasis(az, pol);
  const tanHalf = Math.tan((fovDeg * Math.PI) / 360);
  let maxAbsX = 0;
  let maxY = Number.NEGATIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let minDepth = Number.POSITIVE_INFINITY;
  corners.forEach((corner) => {
    const rel: Vec3Like = {
      x: corner.x - target.x,
      y: corner.y - target.y,
      z: corner.z - target.z,
    };
    const x = dot(rel, right);
    const y = dot(rel, up) - shiftY;
    const depth = distance - dot(rel, toward);
    minDepth = Math.min(minDepth, depth);
    maxAbsX = Math.max(maxAbsX, Math.abs(x) / (depth * tanHalf * aspect));
    const ndcY = y / (depth * tanHalf);
    maxY = Math.max(maxY, ndcY);
    minY = Math.min(minY, ndcY);
  });
  return { maxAbsX, maxY, minY, minDepth };
}

// Proyeksi sudut-sudut bounding box ke NDC pada jarak tertentu, untuk
// verifikasi numerik bahwa framing benar-benar memuat objek.
export function projectExtremes(
  corners: Vec3Like[],
  target: Vec3Like,
  az: number,
  pol: number,
  distance: number,
  fovDeg: number,
  aspect: number,
): { maxAbsX: number; maxAbsY: number; minDepth: number } {
  const { right, up, toward } = cameraBasis(az, pol);
  const tanHalf = Math.tan((fovDeg * Math.PI) / 360);
  let maxAbsX = 0;
  let maxAbsY = 0;
  let minDepth = Number.POSITIVE_INFINITY;
  corners.forEach((corner) => {
    const rel: Vec3Like = {
      x: corner.x - target.x,
      y: corner.y - target.y,
      z: corner.z - target.z,
    };
    const x = dot(rel, right);
    const y = dot(rel, up);
    const depth = distance - dot(rel, toward);
    minDepth = Math.min(minDepth, depth);
    maxAbsX = Math.max(maxAbsX, Math.abs(x) / (depth * tanHalf * aspect));
    maxAbsY = Math.max(maxAbsY, Math.abs(y) / (depth * tanHalf));
  });
  return { maxAbsX, maxAbsY, minDepth };
}
