// Pemuatan malas foto galeri (Putaran 18; diperkuat kurasi 2026-12-16).
// Berbeda dari photo-loader.ts yang hanya memindai DOM saat muat awal,
// loader ini memakai MutationObserver agar foto yang dimunculkan
// belakangan (tombol "Muat lebih banyak", filter wilayah/kategori)
// ikut teramati. Chunk foto yang sama: src/data/photos/<kunci>.ts
// via import.meta.glob.
//
// Penguatan 2026-12-16 (Ma melihat banyak slot kosong): rootMargin
// diperbesar agar chunk mulai diunduh jauh sebelum slot terlihat,
// kegagalan unduh dicoba ulang dengan jeda (sebelumnya satu kegagalan
// membuat slot kosong permanen), dan sapuan berkala menangkap gambar
// yang terlewat observer saat scroll cepat di halaman sangat panjang.
// Chunk foto yang dihapus dari galeri pada kurasi 2026-12-16
// (29 foto yang dilingkari Ma) dikeluarkan dari build lewat pola
// glob negatif, sehingga berkasnya tidak ikut terbit sama sekali.
const modules = import.meta.glob([
  '../data/photos/*.ts',
  '!../data/photos/g0150.ts',
  '!../data/photos/g0151.ts',
  '!../data/photos/g0294.ts',
  '!../data/photos/g0373.ts',
  '!../data/photos/g0374.ts',
  '!../data/photos/g0384.ts',
  '!../data/photos/g0389.ts',
  '!../data/photos/g0468.ts',
  '!../data/photos/g0486.ts',
  '!../data/photos/g0533.ts',
  '!../data/photos/g0534.ts',
  '!../data/photos/g0535.ts',
  '!../data/photos/g0570.ts',
  '!../data/photos/g0571.ts',
  '!../data/photos/g0635.ts',
  '!../data/photos/g0735.ts',
  '!../data/photos/g1000.ts',
  '!../data/photos/g1012.ts',
  '!../data/photos/g1029.ts',
  '!../data/photos/g1076.ts',
  '!../data/photos/g1124.ts',
  '!../data/photos/g1169.ts',
  '!../data/photos/g1170.ts',
  '!../data/photos/g1290.ts',
  '!../data/photos/g1362.ts',
  '!../data/photos/g1413.ts',
  '!../data/photos/g1447.ts',
  '!../data/photos/g1448.ts',
  '!../data/photos/g1450.ts',
  // 2026-12-18: foto KC Purwakarta (bukan karya CV. TDK) dikeluarkan dari build.
  '!../data/photos/bank-woori-saudara-p1.ts',
  // 2026-12-19: foto totem lama UPT Puskesmas Petir sebelum pengerjaan TDK dikeluarkan dari build.
  '!../data/photos/g1746.ts',
  '!../data/photos/g1747.ts',
  // Foto lama bertanda Horison tidak lagi dirujuk (kasus menjadi Forbis Hotel).
  '!../data/photos/horison-hotel.ts',
]) as Record<
  string,
  () => Promise<Record<string, string>>
>;

const cache = new Map<string, Promise<string>>();

function loadPhoto(key: string, attempt = 0): Promise<string> {
  let pending = cache.get(key);
  if (!pending) {
    const loader = modules[`../data/photos/${key}.ts`];
    pending = loader
      ? loader()
          .then((mod) => Object.values(mod)[0] ?? '')
          .catch(() => {
            cache.delete(key);
            if (attempt >= 3) return '';
            return new Promise<string>((resolve) =>
              setTimeout(() => resolve(loadPhoto(key, attempt + 1)), 600 * (attempt + 1)),
            );
          })
      : Promise.resolve('');
    cache.set(key, pending);
  }
  return pending;
}

function reveal(img: HTMLImageElement): void {
  const key = img.dataset.photo;
  if (!key || img.dataset.photoLoaded) return;
  img.dataset.photoLoaded = '1';
  void loadPhoto(key).then((src) => {
    if (!src) {
      delete img.dataset.photoLoaded;
      return;
    }
    img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
    img.addEventListener(
      'error',
      () => {
        delete img.dataset.photoLoaded;
        img.removeAttribute('src');
      },
      { once: true },
    );
    img.src = src;
  });
}

const io =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              io?.unobserve(entry.target);
              reveal(entry.target as HTMLImageElement);
            }
          });
        },
        { rootMargin: '3000px 0px' },
      )
    : null;

function watch(root: ParentNode): void {
  root.querySelectorAll<HTMLImageElement>('img[data-photo]').forEach((img) => {
    if (img.dataset.photoWatched) return;
    img.dataset.photoWatched = '1';
    if (io) io.observe(img);
    else reveal(img);
  });
}

watch(document);
const mo = new MutationObserver((mutations) => {
  for (const m of mutations) {
    m.addedNodes.forEach((node) => {
      if (node instanceof HTMLElement) watch(node);
    });
  }
});
mo.observe(document.body, { childList: true, subtree: true });

// Sapuan pengaman: gambar yang sudah dekat viewport tetapi belum
// terpicu observer (scroll sangat cepat, tata letak berubah karena
// masonry) dimuat langsung.
let sweepTimer = 0;
function sweep(): void {
  const pending = document.querySelectorAll<HTMLImageElement>(
    'img[data-photo]:not(.is-loaded)',
  );
  if (pending.length === 0) return;
  const limit = window.innerHeight + 3000;
  pending.forEach((img) => {
    if (img.dataset.photoLoaded) return;
    const r = img.getBoundingClientRect();
    if (r.top < limit && r.bottom > -3000) reveal(img);
  });
}
function scheduleSweep(): void {
  window.clearTimeout(sweepTimer);
  sweepTimer = window.setTimeout(sweep, 250);
}
window.addEventListener('scroll', scheduleSweep, { passive: true });
window.addEventListener('resize', scheduleSweep, { passive: true });
window.setInterval(sweep, 2500);
scheduleSweep();
