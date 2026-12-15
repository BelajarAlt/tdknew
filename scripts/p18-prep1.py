#!/usr/bin/env python3
"""Putaran 18 prep part 1: brand normalization, dedupe vs existing site
photos (dhash), text-evidence region extraction. Outputs:
  /tmp/p18-prep.json  (per-photo working records)
  /tmp/p18-stats.txt
Region vision batches run separately and merge into this file later.
"""
import json, re, base64, io, sys
from pathlib import Path
from PIL import Image

INV = Path('/home/hatch/workspace/talenta-daya-kreasi/drive-photos/full-inventory.json')
SITE_PHOTOS = Path('/home/hatch/workspace/talenta-website/src/data/photos')
OUT = Path('/tmp/p18-prep.json')

records = json.loads(INV.read_text())
ready = [r for r in records if not r.get('excludeReason')]
print(f'display-ready: {len(ready)}')

# ---------- brand normalization ----------
BRAND_ALIAS = {
    'es·téh indonesia': 'Es Teh Indonesia',
    'es teh indonesia': 'Es Teh Indonesia',
    'bws bank woori saudara': 'Bank Woori Saudara',
    'bca multifinance': 'BCA Finance',
    'grup bca': 'BCA Finance',
    'pgn': 'Pertamina Gas Negara',
    'sierra produce': 'PT. Sierra Produce',
    'flextech packaging': 'PT. FLEXTECH PACKAGING INDONESIA',
    'sbm sport biker': 'SBM Sport Bikers',
    'sbm sport bikers': 'SBM Sport Bikers',
    "klinik pratama bening's serang": "Klinik Pratama Bening's",
    "bening's": "Klinik Pratama Bening's",
    'pmi provinsi banten': 'PMI Banten',
    'pmi banten': 'PMI Banten',
    'tomoro coffee': 'Tomoro Coffee',
    'bangor': 'Bangor',
    'artha jaya': 'Artha Jaya',
    'sagara lugina': 'Sagara Lugina Function Hall',
    'klinik utama sentra medika': 'Klinik Utama Sentra Medika',
    'smkn 1 gunungkencana': 'SMKN 1 Gunungkencana',
    'agj': 'Ayam Geprek Juara',
    'kopilainhati': 'Kopi Lain Hati',
    'forbis hotel': 'Horison Hotel (Forbis)',
    'horison hotel': 'Horison Hotel (Forbis)',
    'pt deep digital development': 'PT Deep Digital Development',
    'golden break': 'Golden Break Billiard & Cafe',
    'le semar hotel': 'Le Semar Hotel',
    'le semar': 'Le Semar Hotel',
    'xieboba; ela': 'Xie Boba, Absolutea, ELA! Greek Doughnuts',
    'ela; xieboba': 'Xie Boba, Absolutea, ELA! Greek Doughnuts',
    'ela!; absolutea': 'Xie Boba, Absolutea, ELA! Greek Doughnuts',
    'ela!; absolutea; xiboba': 'Xie Boba, Absolutea, ELA! Greek Doughnuts',
    'absolutea': 'Xie Boba, Absolutea, ELA! Greek Doughnuts',
    'dap': 'DAP',
    'luxco': 'LUXCO',
    'tiki': 'TIKI',
    'pln icon plus': 'PLN',
    'pln': 'PLN',
    'reskrim': 'Polda Banten, Polres Cilegon',
    'regident': 'Polda Banten, Polres Cilegon',
    'polres cilegon': 'Polda Banten, Polres Cilegon',
    'direktorat reserse kriminal khusus': 'Polda Banten, Polres Cilegon',
    'manna roti; misnow': 'Manna Roti',
    'bridgestone gentong emas; sharp': 'Bridgestone Gentong Emas',
    'sate pisang; bryan': 'Sate Pisang',
    'oi!; kinoidon': 'Oi!',
    'telkomsel; krakatau': 'Telkomsel Krakatau',
    'prime point / cataleya': 'CATALEYA',
    'cataleya': 'CATALEYA',
    'pt. flextech packaging indonesia': 'PT. FLEXTECH PACKAGING INDONESIA',
    'tidak terbaca': 'tidak terbaca',
}

def norm_brand(b: str) -> str:
    key = b.strip().lower()
    if key in BRAND_ALIAS:
        return BRAND_ALIAS[key]
    return b.strip()

# case client -> inventory brands that feed its extraPhotos
CASE_OF_BRAND = {
    'Es Teh Indonesia': 'Es Teh Indonesia',
    'Mixue': 'Mixue',
    'Bee Crepes': 'Bee Crepes',
    'PLN': 'PLN',
    'Bank BJB': 'Bank BJB',
    'BPJS Ketenagakerjaan': 'BPJS Ketenagakerjaan',
    'BCA Finance': 'BCA Finance',
    'Bank Woori Saudara': 'Bank Woori Saudara',
    'PMI Banten': 'PMI Banten',
    'Polda Banten, Polres Cilegon': 'Polda Banten, Polres Cilegon',
    'Kodim 0602 Serang': 'Kodim 0602 Serang',
    'SMKN 3 Kota Serang': 'SMKN 3 Kota Serang',
    'Pertamina Gas Negara': 'Pertamina Gas Negara',
    'DAP': 'DAP (PT Era National Totalindo)',
    'FDR': 'FDR',
    'TIKI': 'TIKI',
    'Artha Jaya': 'Artha Jaya',
    'Eiger': 'Eiger',
    'Indomie': 'Indomie',
    'Xie Boba, Absolutea, ELA! Greek Doughnuts': 'Xie Boba, Absolutea, ELA! Greek Doughnuts',
    'Tomoro Coffee': 'Tomoro Coffee',
    'Janji Jiwa': 'Janji Jiwa',
    'Ai-CHA': 'Ai-CHA',
    'Kimia Farma': 'Kimia Farma',
    'Klinik Utama Sentra Medika': 'Klinik Utama Sentra Medika',
    'Horison Hotel (Forbis)': 'Horison Hotel',
    'Bogor Botanical Garden': 'Bogor Botanical Garden',
    'Golden Break Billiard & Cafe': 'Golden Break Billiard & Cafe',
    'Klinik Gigi Widjaja': 'Klinik Gigi Widjaja',
    'Hannochs': 'Hannochs',
    'PT Deep Digital Development': 'PT Deep Digital Development',
    'Duren Story': 'Duren Story',
    'Jonathan Dental': 'Jonathan Dental',
    'Raja Photo Studio': 'Raja Photo Studio',
    'LUXCO': 'LUXCO',
    'Bangor': 'Bangor',
    'SDN Ujungtebu': 'SDN Ujungtebu',
    'SDN Kampung Baru': 'SDN Kampung Baru',
    'Le Semar Hotel': 'Le Semar Hotel',
    'Sagara Lugina Function Hall': 'Sagara Lugina Function Hall',
}

# ---------- dhash ----------
def dhash(img: Image.Image, size=8) -> int:
    g = img.convert('L').resize((size + 1, size), Image.LANCZOS)
    px = list(g.getdata())
    bits = 0
    for r in range(size):
        for c in range(size):
            bits = (bits << 1) | (1 if px[r * (size + 1) + c] > px[r * (size + 1) + c + 1] else 0)
    return bits

def hamming(a: int, b: int) -> int:
    return bin(a ^ b).count('1')

# existing site photos: key -> dhash
existing = {}
for f in sorted(SITE_PHOTOS.glob('*.ts')):
    txt = f.read_text()
    m = re.search(r"data:image/webp;base64,([A-Za-z0-9+/=]+)", txt)
    if not m:
        continue
    try:
        img = Image.open(io.BytesIO(base64.b64decode(m.group(1))))
        existing[f.stem] = dhash(img)
    except Exception as e:
        print('skip existing', f.name, e)
print(f'existing site photos hashed: {len(existing)}')

# map existing key -> brand-ish prefix for same-brand dedupe scoping
def key_brand_prefix(k: str) -> str:
    return re.sub(r'-p\d+$', '', k)

existing_by_prefix = {}
for k, h in existing.items():
    existing_by_prefix.setdefault(key_brand_prefix(k), []).append((k, h))

# inventory brand -> existing prefixes (from case photo keys in projects.ts)
proj = (SITE_PHOTOS.parent / 'projects.ts').read_text()
case_keys = {}
for m in re.finditer(r"client:\s*'([^']+)'", proj):
    case_keys[m.group(1)] = []
# crude: collect all photo keys referenced per case block
blocks = re.split(r"\n  \{\n", proj)
for b in blocks:
    cm = re.search(r"client:\s*'([^']+)'", b)
    if not cm:
        continue
    keys = re.findall(r"(?:photoKey|key):\s*'([^']+)'", b)
    case_keys[cm.group(1)] = keys

# ---------- region text-evidence pass ----------
REGION_PATTERNS = [
    ('Kota Serang', [r'kota serang', r'kec\.?\s*serang', r'alun-alun kota serang', r'kasunyatan', r'curug kota serang', r'serang barat']),
    ('Kabupaten Serang', [r'kab\.?\s*serang', r'kabupaten serang', r'pamarayan', r'kedung sapi', r'\bpetir\b', r'kramatwatu', r'bojonegara', r'cikande', r'kragilan', r'ciruas', r'\banyer\b', r'jawilan', r'\bpontang\b', r'tirtayasa', r'\btanara\b', r'carenang', r'binuang', r'gunungsari', r'\bmancak\b', r'waringinkurung', r'padarincang', r'\bpabuaran\b', r'\bbaros\b', r'\bkopo\b', r'cikeusal', r'\bkibin\b', r'lebak wangi', r'kampung baru.*petir', r'ujungtebu']),
    ('Cilegon', [r'\bcilegon\b', r'ciwandan', r'pulomerak', r'\bgrogol\b', r'cibeber cilegon', r'jombang cilegon']),
    ('Pandeglang', [r'pandeglang', r'\bmenes\b', r'\blabuan\b', r'\bcarita\b', r'panimbang', r'tanjung lesung', r'mandalawangi', r'cikedal', r'banjar pandeglang']),
    ('Lebak (Rangkasbitung)', [r'rangkasbitung', r'\blebak\b', r'gunungkencana', r'malingping', r'\bbayah\b', r'leuwidamar', r'\bmaja\b']),
    ('Tangerang Selatan', [r'tangerang selatan', r'\btangsel\b', r'ciputat', r'pamulang', r'\bserpong\b', r'pondok aren']),
    ('Kota Tangerang', [r'kota tangerang', r'\bciledug\b', r'karawaci', r'cipondoh', r'batuceper', r'neglasari', r'\bperiuk\b', r'jatiuwung', r'\bcibodas\b', r'karang tengah']),
    ('Kabupaten Tangerang', [r'kab\.?\s*tangerang', r'kabupaten tangerang', r'citra raya', r'tigaraksa', r'balaraja', r'\bcisoka\b', r'\bcurug\b', r'kelapa dua', r'\blegok\b', r'pagedangan', r'pasar kemis', r'\brajeg\b', r'sepatan', r'sindang jaya', r'\bsolear\b', r'sukamulya', r'teluknaga', r'kosambi', r'pakuhaji', r'\bmauk\b', r'\bkronjo\b', r'\bkresek\b', r'\bjambe\b', r'panongan', r'cikupa', r'jayanti']),
    ('DKI Jakarta', [r'\bjakarta\b', r'rorotan', r'kalideres', r'jaksel|jakpus|jakut|jakbar|jaktim']),
    ('Jawa Barat', [r'\bbogor\b', r'purwakarta', r'\bbekasi\b', r'\bdepok\b', r'karawang', r'sukabumi', r'cianjur', r'\bgarut\b', r'tasikmalaya', r'cirebon', r'\bbandung\b(?!.*serang)']),
    ('Lainnya', [r'bakauheni', r'\blampung\b']),
]
REGION_RX = [(name, [re.compile(p, re.I) for p in pats]) for name, pats in REGION_PATTERNS]

def text_region(r):
    hay = ' | '.join(str(r.get(f) or '') for f in ('brand', 'job', 'notes', 'location'))
    for name, rxs in REGION_RX:
        for rx in rxs:
            m = rx.search(hay)
            if m:
                return name, f'teks foto: "...{hay[max(0,m.start()-30):m.end()+30]}..."'
    if re.search(r'\bbanten\b', hay, re.I):
        return 'Banten', 'teks foto menyebut Banten (kota tidak tertera)'
    return None, None

# ---------- build working records ----------
out = []
dup_existing = 0
for r in ready:
    brand = norm_brand(r['brand'])
    case = CASE_OF_BRAND.get(brand)
    # dedupe vs existing site photos of the same case/brand
    is_dup = False
    dup_key = None
    if case:
        try:
            img = Image.open(r['webpPath'])
            h = dhash(img)
            for k in case_keys.get(case, []):
                if k in existing and hamming(h, existing[k]) <= 6:
                    is_dup = True
                    dup_key = k
                    break
        except Exception as e:
            print('hash fail', r['idx'], e)
    if is_dup:
        dup_existing += 1
    region, evidence = text_region(r)
    out.append({
        'idx': r['idx'], 'brand': brand, 'case': case,
        'product': r.get('product'), 'sector': r.get('sector'), 'category': r.get('category'),
        'job': r.get('job'), 'quality': r.get('quality'),
        'w': r.get('webpW'), 'h': r.get('webpH'),
        'fx': (r.get('focalPoint') or {}).get('x'), 'fy': (r.get('focalPoint') or {}).get('y'),
        'webpPath': r.get('webpPath'), 'notes': r.get('notes'),
        'dupExisting': dup_key,
        'region': region, 'locationEvidence': evidence,
    })

OUT.write_text(json.dumps(out, ensure_ascii=False))
located = [o for o in out if o['region']]
print(f'dup vs existing site photos: {dup_existing}')
print(f'text-evidence located: {len(located)} / {len(out)}')
from collections import Counter
print(Counter(o['region'] for o in located))
print('brands:', len(set(o['brand'] for o in out if o['brand'] != 'tidak terbaca')))
print('unlocated idx count:', len(out) - len(located))
