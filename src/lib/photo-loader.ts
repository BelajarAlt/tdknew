// Pemuatan malas foto portofolio: data URI WebP tiap foto berada
// di chunk JavaScript terpisah (code-split per berkas lewat
// import.meta.glob) dan hanya diunduh saat gambarnya mendekati
// viewport. HTML awal tidak lagi memuat megabita data URI foto;
// <img data-photo> membawa width/height asli sehingga tata letak
// tidak bergeser saat foto tiba (CLS nol).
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

function initPhotoLoader(): void {
  const imgs = Array.from(
    document.querySelectorAll<HTMLImageElement>('img[data-photo]'),
  );
  if (imgs.length === 0) return;

  const reveal = (img: HTMLImageElement): void => {
    const key = img.dataset.photo;
    if (!key) return;
    void loadPhoto(key).then((src) => {
      if (!src) return;
      img.addEventListener(
        'load',
        () => img.classList.add('is-loaded'),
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
    { rootMargin: '600px 0px' },
  );
  imgs.forEach((img) => io.observe(img));
}

initPhotoLoader();
