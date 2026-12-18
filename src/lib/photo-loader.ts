// Pemuatan malas foto portofolio: data URI WebP tiap foto berada
// di chunk JavaScript terpisah (code-split per berkas lewat
// import.meta.glob) dan hanya diunduh saat gambarnya mendekati
// viewport. HTML awal tidak lagi memuat megabita data URI foto;
// <img data-photo> membawa width/height asli sehingga tata letak
// tidak bergeser saat foto tiba (CLS nol).
// Diperkuat 2026-12-16: rootMargin lebih besar, coba ulang saat
// unduh gagal, dan sapuan pengaman saat scroll cepat.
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
