#!/usr/bin/env python3
"""Putaran 18 prep part 2: generate per-photo WebP chunks + photo-dims,
and the base gallery structure JSON (region merged later)."""
import json, base64, re
from pathlib import Path
from collections import Counter, defaultdict

prep = json.loads(Path('/tmp/p18-prep.json').read_text())
PHOTOS_DIR = Path('/home/hatch/workspace/talenta-website/src/data/photos')
DIMS = Path('/home/hatch/workspace/talenta-website/src/data/photo-dims.ts')

usable = [o for o in prep if not o['dupExisting']]
print('usable (excl dup of existing):', len(usable))

def slugify(s):
    return re.sub(r'^-|-+$', '', re.sub(r'[^a-z0-9]+', '-', s.lower()))

def alt_text(o):
    job = (o['job'] or '').strip()
    prod = (o['product'] or 'signage').strip()
    if o['brand'] == 'tidak terbaca':
        base = f"{prod.capitalize()}, {job}" if job else f"{prod.capitalize()} pengerjaan Talenta Neon Box"
    else:
        base = f"{prod.capitalize()} {o['brand']}"
        if job and job.lower() not in base.lower():
            base += f", {job}"
    base = re.sub(r'\s+', ' ', base).strip()
    if len(base) < 15:
        base += ' pengerjaan Talenta Neon Box'
    return base[:180]

# chunks
dims_new = {}
for o in usable:
    key = f"g{o['idx']:04d}"
    o['key'] = key
    o['alt'] = alt_text(o)
    b64 = base64.b64encode(Path(o['webpPath']).read_bytes()).decode()
    const = 'G' + f"{o['idx']:04d}"
    (PHOTOS_DIR / f'{key}.ts').write_text(
        f"// Foto proyek asli Talenta (WebP, lebar maks 800px): galeri {o['brand']}.\n"
        f"export const {const} = 'data:image/webp;base64,{b64}';\n")
    dims_new[key] = {'w': o['w'], 'h': o['h']}
print('chunks written:', len(dims_new))

# dims: merge with existing
txt = DIMS.read_text()
m = re.search(r'export const PHOTO_DIMS[^=]*=\s*(\{.*\});?\s*$', txt, re.S)
existing = json.loads(m.group(1)) if m else {}
merged = {**existing, **dims_new}
header = ("// Dimensi piksel tiap foto portofolio (kunci = nama berkas di\n"
          "// src/data/photos/ tanpa ekstensi). Dipakai untuk width/height\n"
          "// pada <img> agar tata letak tidak bergeser saat foto dimuat\n"
          "// malas (CLS nol). Dihasilkan dari berkas foto itu sendiri.\n")
DIMS.write_text(header + 'export const PHOTO_DIMS: Record<string, { w: number; h: number }> = '
                + json.dumps(merged, indent=1, sort_keys=True) + ';\n')
print('dims total:', len(merged))

# category mapping from sector
SECTOR2CAT = {
    'F&B & Franchise': 'F&B & Franchise',
    'Ritel & Jaringan Toko': 'Retail & Jaringan Toko',
    'Perkantoran & Perusahaan': 'Perkantoran & Perusahaan',
    'Pemerintahan & Instansi': 'Instansi & Pemerintahan',
    'Industri & Energi/BUMN': 'Instansi & Pemerintahan',
    'Kesehatan': 'Kesehatan & Pendidikan',
    'Pendidikan': 'Kesehatan & Pendidikan',
    'Hotel & Hospitality': 'Hotel, Venue & Hiburan',
    'UMKM & Jasa': 'UMKM & Jasa',
    'Lainnya': 'Lainnya',
}
CAT_ORDER = ['F&B & Franchise', 'Retail & Jaringan Toko', 'Perkantoran & Perusahaan',
             'Instansi & Pemerintahan', 'Kesehatan & Pendidikan', 'Hotel, Venue & Hiburan',
             'UMKM & Jasa', 'Lainnya']

# brand -> category by majority sector; tidak terbaca split per category
brand_photos = defaultdict(list)
for o in usable:
    cat = SECTOR2CAT.get(o['sector'], 'Lainnya')
    o['cat'] = cat
    bkey = o['brand'] if o['brand'] != 'tidak terbaca' else f"tidak terbaca::{cat}"
    brand_photos[bkey].append(o)

brands = []
for bkey, photos in brand_photos.items():
    cat = Counter(p['cat'] for p in photos).most_common(1)[0][0]
    if bkey.startswith('tidak terbaca::'):
        name = 'Pengerjaan lain'
        slug = 'pengerjaan-lain-' + slugify(cat)
        case = None
    else:
        name = bkey
        slug = slugify(bkey)
        case = photos[0]['case']
    # jobs
    jobs_map = defaultdict(list)
    for p in photos:
        jobs_map[(p['job'] or 'pengerjaan signage').strip()].append(p)
    qrank = {'good': 0, 'usable': 1}
    jobs = []
    for label, ps in sorted(jobs_map.items(), key=lambda kv: -len(kv[1])):
        ps.sort(key=lambda p: (qrank.get(p['quality'], 2), p['idx']))
        jobs.append({'label': label, 'photos': [
            {'k': p['key'], 'alt': p['alt'], 'w': p['w'], 'h': p['h'],
             'fx': p['fx'], 'fy': p['fy'], 'idx': p['idx'],
             'region': p['region'], 'evidence': p['locationEvidence']}
            for p in ps]})
    brands.append({'slug': slug, 'name': name, 'cat': cat, 'case': case,
                   'photoCount': len(photos), 'jobCount': len(jobs), 'jobs': jobs})

brands.sort(key=lambda b: (CAT_ORDER.index(b['cat']), -b['photoCount'], b['name'].lower()))
out = {'brands': brands, 'catOrder': CAT_ORDER,
       'totalPhotos': len(usable),
       'totalBrands': len([b for b in brands if not b['slug'].startswith('pengerjaan-lain')])}
Path('/tmp/p18-gallery-base.json').write_text(json.dumps(out, ensure_ascii=False))
print('brands:', out['totalBrands'], 'brand entries:', len(brands))
for cat in CAT_ORDER:
    bs = [b for b in brands if b['cat'] == cat]
    print(cat, 'brands', len(bs), 'photos', sum(b['photoCount'] for b in bs))
