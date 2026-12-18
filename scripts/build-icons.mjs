// Ikon situs dari logo utama TDK emas di atas bidang teal membulat
// (Palet B). Dijalankan saat prebuild agar PNG ikon selalu segar
// tanpa perlu meng-commit biner baru.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUB = join(ROOT, 'public');
const TEAL = '#0E3540';

// Logo sumber: berkas lokal bila ada; di Vercel berkas biner tidak ikut
// ter-push, jadi pakai data URI teks dari src/data/logo.ts.
import { existsSync } from 'node:fs';
function logoBuffer() {
  const local = join(PUB, 'logo-tdk.png');
  if (existsSync(local)) return readFileSync(local);
  const ts = readFileSync(join(ROOT, 'src/data/logo.ts'), 'utf8');
  const m = ts.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)/);
  if (!m) throw new Error('logo base64 tidak ditemukan di src/data/logo.ts');
  return Buffer.from(m[1], 'base64');
}
const LOGO = logoBuffer();

async function makeIcon(size) {
  const radius = Math.round(size * 0.18);
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${TEAL}"/></svg>`,
  );
  const logoW = Math.round(size * 0.78);
  const logo = await sharp(LOGO)
    .resize({ width: logoW })
    .png()
    .toBuffer();
  const meta = await sharp(logo).metadata();
  return sharp(bg)
    .composite([
      {
        input: logo,
        left: Math.round((size - meta.width) / 2),
        top: Math.round((size - meta.height) / 2),
      },
    ])
    .png()
    .toBuffer();
}

for (const [size, name] of [
  [180, 'apple-touch-icon.png'],
  [192, 'icon-192.png'],
  [512, 'icon-512.png'],
]) {
  writeFileSync(join(PUB, name), await makeIcon(size));
  console.log('ikon', name);
}

const favPng = await makeIcon(192);
const favSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><image width="192" height="192" href="data:image/png;base64,${favPng.toString('base64')}"/></svg>`;
writeFileSync(join(PUB, 'favicon.svg'), favSvg);
console.log('ikon favicon.svg');
