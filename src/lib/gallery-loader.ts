// Pemuatan malas foto galeri (Putaran 18). Berbeda dari photo-loader.ts
// yang hanya memindai DOM saat muat awal, loader ini memakai
// MutationObserver agar foto yang dimunculkan belakangan (tombol
// "Muat lebih banyak", filter wilayah/kategori) ikut teramati.
// Chunk foto yang sama: src/data/photos/<kunci>.ts via import.meta.glob.
const modules = import.meta.glob('../data/photos/*.ts') as Record<
  string,
  () => Promise<Record<string, string>>
>;

const cache = new Map<string, Promise<string>>();

function loadPhoto(key: string): Promise<string> {
  let pending = cache.get(key);
  if (!pending) {
    const loader = modules[`../data/photos/${key}.ts`];
    pending = loader
      ? loader().then((mod) => Object.values(mod)[0] ?? '')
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
    if (!src) return;
    img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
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
        { rootMargin: '600px 0px' },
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
