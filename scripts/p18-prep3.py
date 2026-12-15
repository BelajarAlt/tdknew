#!/usr/bin/env python3
"""Putaran 18 prep3: merge region evidence (text pass + visual batches),
generate gallery.ts / gallery-counts.ts / case-extra-photos.ts, extend
full-inventory.json, write region summary."""
import json, re
from collections import Counter, defaultdict
from pathlib import Path

WS = Path('/home/hatch/workspace')
prep = json.load(open('/tmp/p18-prep.json'))          # 1573 display-ready
base = json.load(open('/tmp/p18-gallery-base.json'))  # brands/jobs structure
by_idx = {p['idx']: p for p in prep}

# --- merge visual region results (override text pass where present)
visual = {}
for n in range(1, 9):
    f = Path(f'/tmp/p18-region-results/batch-{n}.json')
    if f.exists():
        for k, v in json.load(open(f)).items():
            visual[int(k)] = v

located = 0
for p in prep:
    v = visual.get(p['idx'])
    if v and v.get('region'):
        p['region'] = v['region']
        p['locationEvidence'] = v.get('evidence')
    if p.get('region'):
        located += 1

# Region counts over gallery-usable photos only (exclude dupExisting),
# so chips, wilayah pages, and gallery filters agree.
region_counts = Counter(p['region'] for p in prep if p.get('region') and not p.get('dupExisting'))
print(f'located {located}/1573; visual {len(visual)}')
print(region_counts)

# Clean inventory job labels/alts for public display: drop
# ", nama toko tidak terbaca" fragments (internal classification notes).
def clean_label(x):
    x = re.sub(r',?\s*nama toko tidak terbaca', '', x)
    x = re.sub(r',?\s*tidak terbaca', '', x)
    return x.strip(' ,')
for b in base['brands']:
    for j in b['jobs']:
        j['label'] = clean_label(j['label'])
        for ph in j['photos']:
            ph['alt'] = clean_label(ph['alt'])

# region of each photo into base structure
for b in base['brands']:
    for j in b['jobs']:
        for ph in j['photos']:
            src = by_idx.get(ph['idx'])
            ph['region'] = src.get('region') if src else None
            ph['evidence'] = src.get('locationEvidence') if src else None

json.dump(base, open('/tmp/p18-gallery-base.json', 'w'), ensure_ascii=False)
json.dump(prep, open('/tmp/p18-prep.json', 'w'), ensure_ascii=False)

# --- extend full-inventory.json
inv_path = WS / 'talenta-daya-kreasi/drive-photos/full-inventory.json'
inv = json.load(open(inv_path))
items = inv if isinstance(inv, list) else inv.get('photos', inv)
for it in items:
    src = by_idx.get(it.get('idx'))
    if src:
        it['region'] = src.get('region') or 'Tidak tertera'
        it['locationEvidence'] = src.get('locationEvidence')
json.dump(inv, open(inv_path, 'w'), ensure_ascii=False, indent=1)
print('inventory extended:', len(items))

# --- region summary md
reg_brands = defaultdict(Counter)
for p in prep:
    if p.get('region') and not p.get('dupExisting'):
        reg_brands[p['region']][p['brand']] += 1
lines = [
    '# Ringkasan Wilayah Pemasangan dari Bukti Foto (Putaran 18)',
    '',
    f"Foto display-ready: 1.573. Terlokasi dari bukti foto: {located} ({located/1573:.0%}). "
    f"Tidak tertera: {1573-located}. Wilayah hanya ditetapkan bila foto memuat bukti teks "
    '(alamat, nama cabang, nama instansi berwilayah, penanda lokasi); nama brand saja tidak dihitung.',
    '',
    '| Wilayah | Foto | Brand teratas |',
    '|---|---|---|',
]
for reg, c in region_counts.most_common():
    top = ', '.join(f'{b} ({n})' for b, n in reg_brands[reg].most_common(5))
    lines.append(f'| {reg} | {c} | {top} |')
lines += ['', '## Contoh bukti lokasi', '']
examples = [p for p in prep if p.get('locationEvidence')][:12]
for p in examples:
    lines.append(f"- idx {p['idx']} {p['brand']} → {p['region']}: \"{p['locationEvidence']}\"")
(WS / 'talenta-daya-kreasi/drive-photos/region-summary-2026-12-15.md').write_text('\n'.join(lines) + '\n')

CASE_OVERRIDE = {'JONATHAN DENTAL': 'Jonathan Dental'}
for b in base['brands']:
    if b['name'] in CASE_OVERRIDE:
        b['case'] = CASE_OVERRIDE[b['name']]

# --- case slug mapping (from projects.ts)
proj = (WS / 'talenta-website/src/data/projects.ts').read_text()
def case_slug(client):
    return re.sub(r'[^a-z0-9]+', '-', client.lower()).strip('-')
case_slugs = {}
for m in re.finditer(r"client: '([^']+)'", proj):
    case_slugs[m.group(1)] = case_slug(m.group(1))
print('cases:', len(case_slugs))

# sector of case (for counts)
case_sector = {}
for m in re.finditer(r"client: '([^']+)',\s*\n\s*sector: '([^']+)'", proj):
    case_sector[m.group(1)] = m.group(2)

# SectorId photo counts: case brands use their case sector; other brands
# map from gallery category with keyword overrides.
CAT_SECTOR = {
    'F&B & Franchise': 'kuliner',
    'Retail & Jaringan Toko': 'ritel',
    'Perkantoran & Perusahaan': 'perusahaan',
    'Instansi & Pemerintahan': 'pemerintahan',
    'Kesehatan & Pendidikan': 'kesehatan',
    'Hotel, Venue & Hiburan': 'hotel',
    'UMKM & Jasa': 'perusahaan',
    'Lainnya': 'perusahaan',
}
def brand_sector(b):
    if b.get('case') and b['case'] in case_sector:
        return case_sector[b['case']]
    name = b['name'].lower()
    if re.search(r'bank|finance|leasing|koperasi|pegadaian|asuransi', name): return 'keuangan'
    if re.search(r'pln|gas negara|energi|pertamina|industri|pabrik', name): return 'industri'
    if re.search(r'sekolah|sdn|smp|sma|smk|pesantren|universitas|kampus|madrasah|paud|tk ', name): return 'pendidikan'
    if re.search(r'klinik|apotek|rumah sakit|rs |puskesmas|dental|gigi|optik', name): return 'kesehatan'
    if re.search(r'wisata|pantai|rekreasi|taman', name): return 'wisata'
    return CAT_SECTOR.get(b['cat'], 'perusahaan')

def ts(s):
    return "'" + str(s).replace('\\', '\\\\').replace("'", "\\'") + "'"

# --- gallery.ts
out = ["// Putaran 18: galeri pengerjaan lengkap dari inventaris Drive.",
       "// Kategori -> brand -> pekerjaan -> foto. Wilayah hanya dari bukti foto.",
       "export interface GalleryPhoto { k: string; alt: string; w: number; h: number; fx: number; fy: number; region?: string; evidence?: string }",
       "export interface GalleryJob { label: string; photos: GalleryPhoto[]; regions: string[] }",
       "export interface GalleryBrand { slug: string; name: string; cat: string; caseSlug?: string; photoCount: number; jobCount: number; regions: string[]; jobs: GalleryJob[] }",
       ""]
cat_order = base['catOrder']
out.append(f"export const GALLERY_CATEGORIES = [{', '.join(ts(c) for c in cat_order)}];")
out.append("")
out.append("export const GALLERY: GalleryBrand[] = [")
for b in base['brands']:
    case_slug = case_slugs.get(b['case']) if b.get('case') else None
    bregions = sorted({ph['region'] for j in b['jobs'] for ph in j['photos'] if ph.get('region')})
    out.append("  {")
    out.append(f"    slug: {ts(b['slug'])}, name: {ts(b['name'])}, cat: {ts(b['cat'])},"
               + (f" caseSlug: {ts(case_slug)}," if case_slug else "")
               + f" photoCount: {b['photoCount']}, jobCount: {b['jobCount']}, regions: [{', '.join(ts(r) for r in bregions)}],")
    out.append("    jobs: [")
    for j in b['jobs']:
        jregions = sorted({ph['region'] for ph in j['photos'] if ph.get('region')})
        out.append(f"      {{ label: {ts(j['label'])}, regions: [{', '.join(ts(r) for r in jregions)}], photos: [")
        for ph in j['photos']:
            reg = f", region: {ts(ph['region'])}" if ph.get('region') else ""
            ev = f", evidence: {ts(ph['evidence'])}" if ph.get('evidence') else ""
            out.append(f"        {{ k: {ts(ph['k'])}, alt: {ts(ph['alt'])}, w: {ph['w']}, h: {ph['h']}, fx: {ph['fx']}, fy: {ph['fy']}{reg}{ev} }},")
        out.append("      ] },")
    out.append("    ],")
    out.append("  },")
out.append("];")
(WS / 'talenta-website/src/data/gallery.ts').write_text('\n'.join(out) + '\n')

# --- gallery-counts.ts (small; homepage imports this only)
cat_counts = {}
for c in cat_order:
    bs = [b for b in base['brands'] if b['cat'] == c]
    cat_counts[c] = {'brands': len(bs), 'photos': sum(b['photoCount'] for b in bs)}
sector_photos = Counter()
for b in base['brands']:
    sector_photos[brand_sector(b)] += b['photoCount']
# case sector -> gallery category names align already (same 8 categories)
region_list = [{'name': r, 'photos': c} for r, c in region_counts.most_common()]
total_photos = base['totalPhotos']; total_brands = base['totalBrands']
def fmt(n): return f"{n:,}".replace(',', '.')
counts_ts = f"""// Putaran 18: angka skala galeri (dihitung dari inventaris Drive).
// Modul kecil agar homepage tidak ikut memuat data galeri.
export const COUNTS = {{
  photos: {total_photos},
  photosText: '{fmt(total_photos)} foto pengerjaan terdokumentasi',
  brands: {total_brands},
  brandsText: '{total_brands} brand dan instansi',
  located: {sum(region_counts.values())},
}};
export const CATEGORY_COUNTS: Record<string, {{ brands: number; photos: number }}> = {json.dumps(cat_counts, ensure_ascii=False)};
export const SECTOR_PHOTOS: Record<string, number> = {json.dumps(dict(sector_photos), ensure_ascii=False)};
export const REGION_COUNTS: {{ name: string; photos: number }}[] = {json.dumps(region_list, ensure_ascii=False)};
"""
(WS / 'talenta-website/src/data/gallery-counts.ts').write_text(counts_ts)

# --- case-extra-photos.ts: per case slug, gallery photos of its brand
extra = {}
for b in base['brands']:
    cs = case_slugs.get(b['case']) if b.get('case') else None
    if cs:
        extra[cs] = [ph for j in b['jobs'] for ph in j['photos']]
lines = ["// Putaran 18: foto tambahan per studi kasus dari galeri Drive.",
         "export interface ExtraPhoto { key: string; alt: string; w: number; h: number; fx: number; fy: number; region?: string }",
         "export const CASE_EXTRA_PHOTOS: Record<string, ExtraPhoto[]> = {"]
for cs, photos in sorted(extra.items()):
    lines.append(f"  {ts(cs)}: [")
    for ph in photos:
        reg = f", region: {ts(ph['region'])}" if ph.get('region') else ""
        lines.append(f"    {{ key: {ts(ph['k'])}, alt: {ts(ph['alt'])}, w: {ph['w']}, h: {ph['h']}, fx: {ph['fx']}, fy: {ph['fy']}{reg} }},")
    lines.append("  ],")
lines.append("};")
(WS / 'talenta-website/src/data/case-extra-photos.ts').write_text('\n'.join(lines) + '\n')
print('extra cases:', {k: len(v) for k, v in extra.items()})
print('total photos', total_photos, 'brands', total_brands)
print(json.dumps(cat_counts, ensure_ascii=False))
