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
const modules = import.meta.glob('../data/photos/*.ts') as Record<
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
