// Pemuatan malas foto portofolio: data URI WebP tiap foto berada
// di chunk JavaScript terpisah (code-split per berkas lewat
// import.meta.glob) dan hanya diunduh saat gambarnya mendekati
// viewport. HTML awal tidak lagi memuat megabita data URI foto;
// <img data-photo> membawa width/height asli sehingga tata letak
// tidak bergeser saat foto tiba (CLS nol).
// Diperkuat 2026-12-16: rootMargin lebih besar, coba ulang saat
// unduh gagal, dan sapuan pengaman saat scroll cepat.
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

function initPhotoLoader(): void {
  const imgs = Array.from(
    document.querySelectorAll<HTMLImageElement>('img[data-photo]'),
  );
  if (imgs.length === 0) return;

  const reveal = (img: HTMLImageElement): void => {
    const key = img.dataset.photo;
    if (!key || img.dataset.photoLoaded) return;
    img.dataset.photoLoaded = '1';
    void loadPhoto(key).then((src) => {
      if (!src) {
        delete img.dataset.photoLoaded;
        return;
      }
      img.addEventListener(
        'load',
        () => img.classList.add('is-loaded'),
        { once: true },
      );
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
  };

  if (!('IntersectionObserver' in window)) {
    imgs.forEach(reveal);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          io.unobserve(entry.target);
          reveal(entry.target as HTMLImageElement);
        }
      });
    },
    { rootMargin: '3000px 0px' },
  );
  imgs.forEach((img) => io.observe(img));

  let sweepTimer = 0;
  const sweep = (): void => {
    const limit = window.innerHeight + 3000;
    imgs.forEach((img) => {
      if (img.dataset.photoLoaded || img.classList.contains('is-loaded')) return;
      const r = img.getBoundingClientRect();
      if (r.top < limit && r.bottom > -3000) reveal(img);
    });
  };
  const scheduleSweep = (): void => {
    window.clearTimeout(sweepTimer);
    sweepTimer = window.setTimeout(sweep, 250);
  };
  window.addEventListener('scroll', scheduleSweep, { passive: true });
  window.addEventListener('resize', scheduleSweep, { passive: true });
  scheduleSweep();
}

initPhotoLoader();
