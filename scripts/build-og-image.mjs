// Membuat public/og-image.jpg (1200x630) saat build: foto proyek asli
// Sagara Lugina + pita teal + logo emas TDK + teks brand. Berkas hasil
// adalah biner sehingga tidak ikut push snapshot; ia dibuat ulang pada
// setiap `npm run build` (prebuild) dari chunk foto teks di repo.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function dataUriBuffer(path) {
  const src = readFileSync(path, 'utf8');
  const m = src.match(/data:image\/[a-z+]+;base64,([A-Za-z0-9+/=]+)/);
  if (!m) throw new Error(`Data URI tidak ditemukan di ${path}`);
  return Buffer.from(m[1], 'base64');
}

const photo = dataUriBuffer(resolve(root, 'src/data/photos/sagara-lugina.ts'));
const logo = dataUriBuffer(resolve(root, 'src/data/logo.ts'));

const W = 1200;
const H = 630;

// Foto ditampilkan utuh (contain) di atas latar blur foto yang sama,
// agar subjek signage tidak terpotong pada rasio 1200x630.
const bg = await sharp(photo)
  .resize(W, H, { fit: 'cover' })
  .blur(18)
  .modulate({ brightness: 0.72 })
  .toBuffer();
const fgMeta = await sharp(photo).metadata();
const fgH = Math.min(H - 150, Math.round((W * fgMeta.height) / fgMeta.width));
const fg = await sharp(photo)
  .resize({ width: W, height: fgH, fit: 'inside' })
  .toBuffer();
const fgInfo = await sharp(fg).metadata();

const logoH = 64;
const logoResized = await sharp(logo).resize({ height: logoH }).toBuffer();
const logoInfo = await sharp(logoResized).metadata();

const bandH = 150;
const band = Buffer.from(
  `<svg width="${W}" height="${bandH}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${bandH}" fill="#0E3540"/>
    <rect y="0" width="${W}" height="4" fill="#FFB020"/>
    <text x="${48 + logoInfo.width + 22}" y="66" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="46" font-weight="700" fill="#FFF6E9" letter-spacing="1">TALENTA NEON BOX</text>
    <text x="${48 + logoInfo.width + 22}" y="104" font-family="Barlow, Arial, sans-serif" font-size="25" fill="#F2DCBE">Neon Box &amp; Huruf Timbul Murah Berkualitas · Serang, Banten · Sejak 2008</text>
  </svg>`,
);

const out = await sharp(bg)
  .composite([
    { input: fg, left: Math.round((W - fgInfo.width) / 2), top: Math.round((H - bandH - fgInfo.height) / 2) },
    { input: band, left: 0, top: H - bandH },
    { input: logoResized, left: 48, top: H - bandH + Math.round((bandH - logoH) / 2) },
  ])
  .jpeg({ quality: 82 })
  .toBuffer();

mkdirSync(resolve(root, 'public'), { recursive: true });
writeFileSync(resolve(root, 'public/og-image.jpg'), out);
console.log(`og-image.jpg: ${out.length} byte (1200x630)`);
