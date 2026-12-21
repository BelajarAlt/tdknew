// Putaran 18: galeri pengerjaan lengkap dari inventaris Drive.
// Kategori -> brand -> pekerjaan -> foto. Wilayah hanya dari bukti foto.
// Kurasi 2026-12-16: foto yang dilingkari Ma dihapus dari galeri (29 foto, 5 brand utuh); Bridgestone Gentong Emas menjadi Gentong Emas.
export interface GalleryPhoto { k: string; alt: string; w: number; h: number; fx: number; fy: number; region?: string; evidence?: string }
export interface GalleryJob { label: string; photos: GalleryPhoto[]; regions: string[] }
export interface GalleryBrand { slug: string; name: string; cat: string; caseSlug?: string; photoCount: number; jobCount: number; regions: string[]; jobs: GalleryJob[] }

export const GALLERY: GalleryBrand[] = [
  {
    slug: 'es-teh-indonesia', name: 'Es Teh Indonesia', cat: 'F&B & Franchise', caseSlug: 'es-teh-indonesia', photoCount: 52, jobCount: 29, regions: [],
    jobs: [
      { label: 'neon box bulat es teh', regions: [], photos: [
        { k: 'g1582', alt: 'Neon box bulat Es Teh Indonesia', w: 600, h: 800, fx: 0.615, fy: 0.395 },
        { k: 'g1501', alt: 'Neon box bulat Es Teh Indonesia', w: 360, h: 800, fx: 0.498, fy: 0.388 },
        { k: 'g1502', alt: 'Neon box bulat Es Teh Indonesia', w: 600, h: 800, fx: 0.531, fy: 0.271 },
        { k: 'g1503', alt: 'Neon box bulat Es Teh Indonesia', w: 600, h: 800, fx: 0.487, fy: 0.42 },
        { k: 'g1504', alt: 'Neon box bulat Es Teh Indonesia', w: 360, h: 800, fx: 0.578, fy: 0.462 },
        { k: 'g1583', alt: 'Neon box bulat Es Teh Indonesia', w: 600, h: 800, fx: 0.621, fy: 0.411 },
      ] },
      { label: 'storefront malam', regions: [], photos: [
        { k: 'g1648', alt: 'Branding toko Es Teh Indonesia, storefront malam', w: 600, h: 800, fx: 0.42, fy: 0.614 },
        { k: 'g1649', alt: 'Branding toko Es Teh Indonesia, storefront malam', w: 800, h: 600, fx: 0.438, fy: 0.684 },
        { k: 'g1650', alt: 'Branding toko Es Teh Indonesia, storefront malam', w: 800, h: 600, fx: 0.497, fy: 0.584 },
        { k: 'g1657', alt: 'Branding toko Es Teh Indonesia, storefront malam', w: 600, h: 800, fx: 0.701, fy: 0.516 },
        { k: 'g1669', alt: 'Neon box bulat Es Teh Indonesia, storefront malam', w: 800, h: 600, fx: 0.558, fy: 0.472 },
        { k: 'g1651', alt: 'Branding toko Es Teh Indonesia, storefront malam', w: 800, h: 600, fx: 0.552, fy: 0.485 },
      ] },
      { label: 'neonbox bulat es.teh', regions: [], photos: [
        { k: 'g1414', alt: 'Neon box bulat Es Teh Indonesia, neonbox bulat es.teh', w: 600, h: 800, fx: 0.483, fy: 0.484 },
        { k: 'g1412', alt: 'Neon box bulat Es Teh Indonesia, neonbox bulat es.teh', w: 800, h: 600, fx: 0.491, fy: 0.346 },
        { k: 'g1416', alt: 'Neon box bulat Es Teh Indonesia, neonbox bulat es.teh', w: 600, h: 800, fx: 0.545, fy: 0.51 },
      ] },
      { label: 'toko es.teh malam', regions: [], photos: [
        { k: 'g1420', alt: 'Branding toko Es Teh Indonesia, toko es.teh malam', w: 800, h: 600, fx: 0.543, fy: 0.401 },
        { k: 'g1422', alt: 'Branding toko Es Teh Indonesia, toko es.teh malam', w: 800, h: 600, fx: 0.604, fy: 0.454 },
        { k: 'g1427', alt: 'Branding toko Es Teh Indonesia, toko es.teh malam', w: 800, h: 600, fx: 0.415, fy: 0.526 },
      ] },
      { label: 'huruf fasad es teh Indonesia', regions: [], photos: [
        { k: 'g1567', alt: 'Huruf timbul Es Teh Indonesia, huruf fasad es teh Indonesia', w: 600, h: 800, fx: 0.604, fy: 0.486 },
        { k: 'g1568', alt: 'Huruf timbul Es Teh Indonesia, huruf fasad es teh Indonesia', w: 800, h: 600, fx: 0.561, fy: 0.529 },
        { k: 'g1570', alt: 'Huruf timbul Es Teh Indonesia, huruf fasad es teh Indonesia', w: 800, h: 600, fx: 0.594, fy: 0.418 },
        { k: 'g1569', alt: 'Huruf timbul Es Teh Indonesia, huruf fasad es teh Indonesia', w: 800, h: 600, fx: 0.588, fy: 0.516 },
      ] },
      { label: 'neon box bulat tiang es teh', regions: [], photos: [
        { k: 'g1495', alt: 'Neon box bulat Es Teh Indonesia, neon box bulat tiang es teh', w: 360, h: 800, fx: 0.535, fy: 0.559 },
        { k: 'g1496', alt: 'Neon box bulat Es Teh Indonesia, neon box bulat tiang es teh', w: 360, h: 800, fx: 0.388, fy: 0.611 },
      ] },
      { label: 'papan nama fasad es teh', regions: [], photos: [
        { k: 'g1581', alt: 'Papan nama Es Teh Indonesia, papan nama fasad es teh', w: 600, h: 800, fx: 0.611, fy: 0.418 },
        { k: 'g1579', alt: 'Papan nama Es Teh Indonesia, papan nama fasad es teh', w: 600, h: 800, fx: 0.464, fy: 0.485 },
      ] },
      { label: 'logo backlit panel marmer', regions: [], photos: [
        { k: 'g1660', alt: 'Logo dinding Es Teh Indonesia, logo backlit panel marmer', w: 800, h: 600, fx: 0.519, fy: 0.56 },
        { k: 'g1666', alt: 'Logo dinding Es Teh Indonesia, logo backlit panel marmer', w: 800, h: 600, fx: 0.453, fy: 0.488 },
      ] },
      { label: 'huruf #ESTEHADALAHKITA di dinding', regions: [], photos: [
        { k: 'g1668', alt: 'Logo dinding Es Teh Indonesia, huruf #ESTEHADALAHKITA di dinding', w: 600, h: 800, fx: 0.448, fy: 0.607 },
        { k: 'g1667', alt: 'Logo dinding Es Teh Indonesia, huruf #ESTEHADALAHKITA di dinding', w: 800, h: 600, fx: 0.357, fy: 0.582 },
      ] },
      { label: 'logo es.teh di counter interior', regions: [], photos: [
        { k: 'g1024', alt: 'Logo dinding Es Teh Indonesia, logo es.teh di counter interior', w: 360, h: 800, fx: 0.481, fy: 0.529 },
      ] },
      { label: 'gerai es.teh malam', regions: [], photos: [
        { k: 'g1025', alt: 'Branding toko Es Teh Indonesia, gerai es.teh malam', w: 800, h: 450, fx: 0.38, fy: 0.591 },
      ] },
      { label: 'hashtag ESTEHADALAHKITA interior', regions: [], photos: [
        { k: 'g1035', alt: 'Huruf timbul led Es Teh Indonesia, hashtag ESTEHADALAHKITA interior', w: 600, h: 800, fx: 0.494, fy: 0.349 },
      ] },
      { label: 'logo es.teh Indonesia di counter', regions: [], photos: [
        { k: 'g1036', alt: 'Logo dinding Es Teh Indonesia, logo es.teh Indonesia di counter', w: 800, h: 600, fx: 0.532, fy: 0.496 },
      ] },
      { label: 'logo es.teh di counter marmer', regions: [], photos: [
        { k: 'g1037', alt: 'Logo dinding Es Teh Indonesia, logo es.teh di counter marmer', w: 800, h: 600, fx: 0.493, fy: 0.297 },
      ] },
      { label: 'huruf es.teh Indonesia di fasad', regions: [], photos: [
        { k: 'g1038', alt: 'Huruf timbul Es Teh Indonesia, huruf es.teh Indonesia di fasad', w: 800, h: 600, fx: 0.489, fy: 0.32 },
      ] },
      { label: 'logo es.teh Indonesia menyala', regions: [], photos: [
        { k: 'g1039', alt: 'Logo dinding Es Teh Indonesia, logo es.teh Indonesia menyala', w: 450, h: 800, fx: 0.57, fy: 0.49 },
      ] },
      { label: 'branding toko es.teh', regions: [], photos: [
        { k: 'g1417', alt: 'Branding toko Es Teh Indonesia, branding toko es.teh', w: 800, h: 600, fx: 0.57, fy: 0.644 },
      ] },
      { label: 'toko es.teh', regions: [], photos: [
        { k: 'g1418', alt: 'Branding toko Es Teh Indonesia, toko es.teh', w: 800, h: 600, fx: 0.497, fy: 0.511 },
      ] },
      { label: 'pemasangan neonbox es.teh', regions: [], photos: [
        { k: 'g1419', alt: 'Neon box bulat Es Teh Indonesia, pemasangan neonbox es.teh', w: 600, h: 800, fx: 0.596, fy: 0.409 },
      ] },
      { label: 'neonbox tiang es.teh', regions: [], photos: [
        { k: 'g1423', alt: 'Neon box bulat Es Teh Indonesia, neonbox tiang es.teh', w: 600, h: 800, fx: 0.428, fy: 0.48 },
      ] },
      { label: 'pemasangan branding es.teh', regions: [], photos: [
        { k: 'g1426', alt: 'Branding toko Es Teh Indonesia, pemasangan branding es.teh', w: 800, h: 600, fx: 0.385, fy: 0.584 },
      ] },
      { label: 'huruf dinding hashtag Esteh Adalah Kita', regions: [], photos: [
        { k: 'g1580', alt: 'Huruf timbul akrilik Es Teh Indonesia, huruf dinding hashtag Esteh Adalah Kita', w: 800, h: 600, fx: 0.485, fy: 0.541 },
      ] },
      { label: 'huruf LED dan sign bulat es teh', regions: [], photos: [
        { k: 'g1596', alt: 'Huruf timbul led Es Teh Indonesia, huruf LED dan sign bulat es teh', w: 600, h: 800, fx: 0.578, fy: 0.426 },
      ] },
      { label: 'fasad es teh malam', regions: [], photos: [
        { k: 'g1597', alt: 'Huruf timbul led Es Teh Indonesia, fasad es teh malam', w: 800, h: 600, fx: 0.531, fy: 0.525 },
        { k: 'g1598', alt: 'Huruf timbul Es Teh Indonesia, fasad es teh malam', w: 800, h: 600, fx: 0.612, fy: 0.389 },
      ] },
      { label: 'storefront ruko malam', regions: [], photos: [
        { k: 'g1656', alt: 'Branding toko Es Teh Indonesia, storefront ruko malam', w: 600, h: 800, fx: 0.673, fy: 0.459 },
      ] },
      { label: 'sign gerbang malam', regions: [], photos: [
        { k: 'g1155', alt: 'Neon box bulat Es Teh Indonesia, sign gerbang malam', w: 600, h: 800, fx: 0.437, fy: 0.525 },
      ] },
      { label: 'neonbox bulat es.teh menyala', regions: [], photos: [
        { k: 'g1415', alt: 'Neon box bulat Es Teh Indonesia, neonbox bulat es.teh menyala', w: 600, h: 800, fx: 0.541, fy: 0.632 },
      ] },
      { label: 'neonbox bulat es.teh malam', regions: [], photos: [
        { k: 'g1421', alt: 'Neon box bulat Es Teh Indonesia, neonbox bulat es.teh malam', w: 600, h: 800, fx: 0.626, fy: 0.325 },
      ] },
      { label: 'neonbox es.teh jauh malam', regions: [], photos: [
        { k: 'g1424', alt: 'Neon box bulat Es Teh Indonesia, neonbox es.teh jauh malam', w: 600, h: 800, fx: 0.485, fy: 0.501 },
        { k: 'g1425', alt: 'Neon box bulat Es Teh Indonesia, neonbox es.teh jauh malam', w: 600, h: 800, fx: 0.481, fy: 0.508 },
      ] },
    ],
  },
  {
    slug: 'pengerjaan-lain-f-b-franchise', name: 'Pengerjaan lain', cat: 'F&B & Franchise', photoCount: 3, jobCount: 1, regions: [],
    jobs: [
      { label: 'menu board food court', regions: [], photos: [
        { k: 'g1672', alt: 'Neon box kotak, menu board food court', w: 800, h: 600, fx: 0.486, fy: 0.497 },
        { k: 'g1673', alt: 'Neon box kotak, menu board food court', w: 800, h: 600, fx: 0.515, fy: 0.45 },
        { k: 'g1674', alt: 'Neon box kotak, menu board food court', w: 800, h: 600, fx: 0.56, fy: 0.512 },
      ] },
    ],
  },
  {
    slug: 'mixue', name: 'Mixue', cat: 'F&B & Franchise', caseSlug: 'mixue', photoCount: 10, jobCount: 9, regions: [],
    jobs: [
      { label: 'interior Fresh Fruit', regions: [], photos: [
        { k: 'g1681', alt: 'Branding toko Mixue, interior Fresh Fruit', w: 800, h: 600, fx: 0.527, fy: 0.504 },
        { k: 'g1682', alt: 'Branding toko Mixue, interior Fresh Fruit', w: 800, h: 600, fx: 0.517, fy: 0.435 },
      ] },
      { label: 'signage Mixue tampak jauh di jalan', regions: [], photos: [
        { k: 'g1052', alt: 'Papan nama Mixue, signage Mixue tampak jauh di jalan', w: 450, h: 800, fx: 0.587, fy: 0.39 },
      ] },
      { label: 'neon box Mixue tiang', regions: [], photos: [
        { k: 'g1053', alt: 'Neon box kotak Mixue, neon box Mixue tiang', w: 450, h: 800, fx: 0.421, fy: 0.364 },
      ] },
      { label: 'counter interior', regions: [], photos: [
        { k: 'g1676', alt: 'Branding toko Mixue, counter interior', w: 800, h: 600, fx: 0.519, fy: 0.377 },
      ] },
      { label: 'branding dinding Fresh Tea', regions: [], photos: [
        { k: 'g1679', alt: 'Branding toko Mixue, branding dinding Fresh Tea', w: 800, h: 600, fx: 0.451, fy: 0.345 },
      ] },
      { label: 'interior dinding rak merah', regions: [], photos: [
        { k: 'g1680', alt: 'Branding toko Mixue, interior dinding rak merah', w: 600, h: 800, fx: 0.536, fy: 0.454 },
      ] },
      { label: 'counter Ice Real Fruit Tea', regions: [], photos: [
        { k: 'g1683', alt: 'Branding toko Mixue, counter Ice Real Fruit Tea', w: 800, h: 600, fx: 0.511, fy: 0.53 },
      ] },
      { label: 'interior dengan scaffolding', regions: [], photos: [
        { k: 'g1684', alt: 'Branding toko Mixue, interior dengan scaffolding', w: 800, h: 600, fx: 0.57, fy: 0.482 },
      ] },
      { label: 'teks dinding Mixue Ice Cream & Tea', regions: [], photos: [
        { k: 'g1685', alt: 'Logo dinding Mixue, teks dinding Mixue Ice Cream & Tea', w: 800, h: 600, fx: 0.56, fy: 0.626 },
      ] },
    ],
  },
  {
    slug: 'bee-crepes', name: 'Bee Crepes', cat: 'F&B & Franchise', caseSlug: 'bee-crepes', photoCount: 12, jobCount: 9, regions: [],
    jobs: [
      { label: 'storefront ruko malam', regions: [], photos: [
        { k: 'g1653', alt: 'Branding toko Bee Crepes, storefront ruko malam', w: 800, h: 600, fx: 0.536, fy: 0.45 },
        { k: 'g1654', alt: 'Branding toko Bee Crepes, storefront ruko malam', w: 800, h: 600, fx: 0.552, fy: 0.373 },
      ] },
      { label: 'neon box storefront', regions: [], photos: [
        { k: 'g1658', alt: 'Neon box kotak Bee Crepes, neon box storefront', w: 600, h: 800, fx: 0.354, fy: 0.456 },
        { k: 'g1659', alt: 'Neon box kotak Bee Crepes, neon box storefront', w: 600, h: 800, fx: 0.405, fy: 0.397 },
      ] },
      { label: 'neon box kios mal', regions: [], photos: [
        { k: 'g1702', alt: 'Neon box kotak Bee Crepes, neon box kios mal', w: 600, h: 800, fx: 0.502, fy: 0.548 },
        { k: 'g1705', alt: 'Neon box kotak Bee Crepes, neon box kios mal', w: 800, h: 600, fx: 0.431, fy: 0.413 },
      ] },
      { label: 'huruf BeeCrepes di fasad', regions: [], photos: [
        { k: 'g1072', alt: 'Huruf timbul led Bee Crepes, huruf BeeCrepes di fasad', w: 800, h: 450, fx: 0.515, fy: 0.361 },
      ] },
      { label: 'pemasangan huruf BeeCrepes interior', regions: [], photos: [
        { k: 'g1077', alt: 'Huruf timbul led Bee Crepes, pemasangan huruf BeeCrepes interior', w: 800, h: 600, fx: 0.463, fy: 0.516 },
      ] },
      { label: 'storefront malam', regions: [], photos: [
        { k: 'g1655', alt: 'Branding toko Bee Crepes, storefront malam', w: 600, h: 800, fx: 0.366, fy: 0.597 },
      ] },
      { label: 'pemasangan signage counter kuning', regions: [], photos: [
        { k: 'g1070', alt: 'Logo dinding Bee Crepes, pemasangan signage counter kuning', w: 450, h: 800, fx: 0.53, fy: 0.436 },
      ] },
      { label: 'panel dimuat ke truk', regions: [], photos: [
        { k: 'g1652', alt: 'Neon box Bee Crepes, panel dimuat ke truk', w: 600, h: 800, fx: 0.529, fy: 0.512 },
      ] },
      { label: 'gerai malam tampak jauh', regions: [], photos: [
        { k: 'g1071', alt: 'Branding toko Bee Crepes, gerai malam tampak jauh', w: 450, h: 800, fx: 0.442, fy: 0.534 },
      ] },
    ],
  },
  {
    slug: 'almaz', name: 'ALMAZ', cat: 'F&B & Franchise', photoCount: 4, jobCount: 2, regions: [],
    jobs: [
      { label: 'Totem Almaz Fried Chicken', regions: [], photos: [
        { k: 'g0388', alt: 'Neon box custom ALMAZ, Totem Almaz Fried Chicken', w: 600, h: 800, fx: 0.507, fy: 0.516 },
        { k: 'g0385', alt: 'Neon box custom ALMAZ, Totem Almaz Fried Chicken', w: 600, h: 800, fx: 0.499, fy: 0.66 },
        { k: 'g0387', alt: 'Neon box custom ALMAZ, Totem Almaz Fried Chicken', w: 600, h: 800, fx: 0.471, fy: 0.51 },
      ] },
      { label: 'Fasad Almaz', regions: [], photos: [
        { k: 'g0386', alt: 'Papan nama ALMAZ, Fasad Almaz', w: 600, h: 800, fx: 0.464, fy: 0.479 },
      ] },
    ],
  },
  {
    slug: 'duren-story', name: 'Duren Story', cat: 'F&B & Franchise', caseSlug: 'duren-story', photoCount: 7, jobCount: 5, regions: [],
    jobs: [
      { label: 'Signage gedung Duren Story', regions: [], photos: [
        { k: 'g0445', alt: 'Neon box custom Duren Story, Signage gedung Duren Story', w: 450, h: 800, fx: 0.509, fy: 0.462 },
        { k: 'g0443', alt: 'Neon box custom Duren Story, Signage gedung Duren Story', w: 450, h: 800, fx: 0.51, fy: 0.477 },
      ] },
      { label: 'Signage Duren Story', regions: [], photos: [
        { k: 'g0446', alt: 'Neon box custom Duren Story, Signage Duren Story', w: 450, h: 800, fx: 0.452, fy: 0.494 },
        { k: 'g0444', alt: 'Neon box custom Duren Story, Signage Duren Story', w: 450, h: 800, fx: 0.444, fy: 0.439 },
      ] },
      { label: 'neon box custom gelembung', regions: [], photos: [
        { k: 'g0014', alt: 'Neon box custom Duren Story, neon box custom gelembung', w: 800, h: 600, fx: 0.473, fy: 0.492 },
      ] },
      { label: 'Totem Duren Story', regions: [], photos: [
        { k: 'g0461', alt: 'Totem Duren Story', w: 375, h: 800, fx: 0.457, fy: 0.508 },
      ] },
      { label: 'Totem hijau Masuk', regions: [], photos: [
        { k: 'g0442', alt: 'Totem Duren Story, Totem hijau Masuk', w: 450, h: 800, fx: 0.44, fy: 0.485 },
      ] },
    ],
  },
  {
    slug: 'manna-roti', name: 'Manna Roti', cat: 'F&B & Franchise', photoCount: 6, jobCount: 2, regions: [],
    jobs: [
      { label: 'papan tiang multi-brand', regions: [], photos: [
        { k: 'g0070', alt: 'Neon box bulat Manna Roti, papan tiang multi-brand', w: 450, h: 800, fx: 0.505, fy: 0.484 },
        { k: 'g0073', alt: 'Neon box bulat Manna Roti, papan tiang multi-brand', w: 450, h: 800, fx: 0.438, fy: 0.486 },
        { k: 'g0074', alt: 'Neon box bulat Manna Roti, papan tiang multi-brand', w: 450, h: 800, fx: 0.495, fy: 0.495 },
        { k: 'g0075', alt: 'Neon box bulat Manna Roti, papan tiang multi-brand', w: 450, h: 800, fx: 0.39, fy: 0.381 },
      ] },
      { label: 'papan fasad gedung pink', regions: [], photos: [
        { k: 'g0071', alt: 'Papan nama Manna Roti, papan fasad gedung pink', w: 450, h: 800, fx: 0.49, fy: 0.506 },
        { k: 'g0072', alt: 'Papan nama Manna Roti, papan fasad gedung pink', w: 450, h: 800, fx: 0.535, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'westside', name: 'Westside', cat: 'F&B & Franchise', photoCount: 6, jobCount: 4, regions: [],
    jobs: [
      { label: 'gedung Westside', regions: [], photos: [
        { k: 'g1273', alt: 'Neon box bulat Westside, gedung Westside', w: 600, h: 800, fx: 0.441, fy: 0.466 },
        { k: 'g1274', alt: 'Neon box bulat Westside, gedung Westside', w: 600, h: 800, fx: 0.431, fy: 0.629 },
      ] },
      { label: 'fasad Westside', regions: [], photos: [
        { k: 'g1275', alt: 'Neon box bulat Westside, fasad Westside', w: 600, h: 800, fx: 0.511, fy: 0.531 },
        { k: 'g1276', alt: 'Neon box bulat Westside, fasad Westside', w: 600, h: 800, fx: 0.473, fy: 0.55 },
      ] },
      { label: 'neonbox bulat Westside', regions: [], photos: [
        { k: 'g1267', alt: 'Neon box bulat Westside, neonbox bulat Westside', w: 800, h: 600, fx: 0.497, fy: 0.449 },
      ] },
      { label: 'fasad gedung Westside', regions: [], photos: [
        { k: 'g1272', alt: 'Neon box bulat Westside, fasad gedung Westside', w: 600, h: 800, fx: 0.393, fy: 0.486 },
      ] },
    ],
  },
  {
    slug: 'xie-boba-absolutea-ela-greek-doughnuts', name: 'Xie Boba, Absolutea, ELA! Greek Doughnuts', cat: 'F&B & Franchise', caseSlug: 'xie-boba-absolutea-ela-greek-doughnuts', photoCount: 7, jobCount: 6, regions: [],
    jobs: [
      { label: 'huruf LED interior absolutea', regions: [], photos: [
        { k: 'g1505', alt: 'Huruf timbul led Xie Boba, Absolutea, ELA! Greek Doughnuts, huruf LED interior absolutea', w: 800, h: 360, fx: 0.531, fy: 0.541 },
        { k: 'g1506', alt: 'Huruf timbul led Xie Boba, Absolutea, ELA! Greek Doughnuts, huruf LED interior absolutea', w: 800, h: 600, fx: 0.536, fy: 0.503 },
      ] },
      { label: 'neon box bulat Xieboba', regions: [], photos: [
        { k: 'g1044', alt: 'Neon box bulat Xie Boba, Absolutea, ELA! Greek Doughnuts, neon box bulat Xieboba', w: 450, h: 800, fx: 0.434, fy: 0.424 },
      ] },
      { label: 'sign ELA dan absolutea', regions: [], photos: [
        { k: 'g1497', alt: 'Neon box bulat Xie Boba, Absolutea, ELA! Greek Doughnuts, sign ELA dan absolutea', w: 800, h: 360, fx: 0.376, fy: 0.493 },
      ] },
      { label: 'huruf LED fasad ELA x absolutea', regions: [], photos: [
        { k: 'g1498', alt: 'Huruf timbul led Xie Boba, Absolutea, ELA! Greek Doughnuts, huruf LED fasad ELA x absolutea', w: 800, h: 360, fx: 0.586, fy: 0.437 },
      ] },
      { label: 'sign tiang malam hari', regions: [], photos: [
        { k: 'g1499', alt: 'Neon box bulat Xie Boba, Absolutea, ELA! Greek Doughnuts, sign tiang malam hari', w: 360, h: 800, fx: 0.423, fy: 0.391 },
      ] },
      { label: 'sign ELA dan bulat pink malam', regions: [], photos: [
        { k: 'g1500', alt: 'Neon box bulat Xie Boba, Absolutea, ELA! Greek Doughnuts, sign ELA dan bulat pink malam', w: 360, h: 800, fx: 0.449, fy: 0.394 },
      ] },
    ],
  },
  {
    slug: 'indomie', name: 'Indomie', cat: 'F&B & Franchise', caseSlug: 'indomie', photoCount: 5, jobCount: 5, regions: [],
    jobs: [
      { label: 'papan basket event', regions: [], photos: [
        { k: 'g1693', alt: 'Banner Indomie, papan basket event', w: 600, h: 800, fx: 0.531, fy: 0.346 },
      ] },
      { label: 'tenda event sekolah', regions: [], photos: [
        { k: 'g1695', alt: 'Banner Indomie, tenda event sekolah', w: 800, h: 600, fx: 0.474, fy: 0.695 },
      ] },
      { label: 'tenda dan bendera event sekolah', regions: [], photos: [
        { k: 'g1696', alt: 'Banner Indomie, tenda dan bendera event sekolah', w: 800, h: 600, fx: 0.452, fy: 0.614 },
      ] },
      { label: 'ring basket event', regions: [], photos: [
        { k: 'g1697', alt: 'Banner Indomie, ring basket event', w: 600, h: 800, fx: 0.535, fy: 0.511 },
      ] },
      { label: 'tenda merah event', regions: [], photos: [
        { k: 'g1698', alt: 'Banner Indomie, tenda merah event', w: 800, h: 600, fx: 0.569, fy: 0.377 },
      ] },
    ],
  },
  {
    slug: 'unname-matcha', name: 'unname matcha', cat: 'F&B & Franchise', photoCount: 5, jobCount: 1, regions: [],
    jobs: [
      { label: 'Booth matcha mal', regions: [], photos: [
        { k: 'g0787', alt: 'Branding toko unname matcha, Booth matcha mal', w: 600, h: 800, fx: 0.545, fy: 0.483 },
        { k: 'g0788', alt: 'Branding toko unname matcha, Booth matcha mal', w: 600, h: 800, fx: 0.55, fy: 0.571 },
        { k: 'g0789', alt: 'Branding toko unname matcha, Booth matcha mal', w: 600, h: 800, fx: 0.47, fy: 0.53 },
        { k: 'g0785', alt: 'Branding toko unname matcha, Booth matcha mal', w: 600, h: 800, fx: 0.538, fy: 0.542 },
        { k: 'g0786', alt: 'Branding toko unname matcha, Booth matcha mal', w: 600, h: 800, fx: 0.522, fy: 0.517 },
      ] },
    ],
  },
  {
    slug: 'chicken-day', name: 'Chicken Day', cat: 'F&B & Franchise', photoCount: 4, jobCount: 4, regions: [],
    jobs: [
      { label: 'Neon box Chicken Day Fried Chicken', regions: [], photos: [
        { k: 'g0583', alt: 'Neon box kotak Chicken Day, Neon box Chicken Day Fried Chicken', w: 800, h: 451, fx: 0.522, fy: 0.377 },
      ] },
      { label: 'Neon box logo Chicken Day', regions: [], photos: [
        { k: 'g0584', alt: 'Neon box kotak Chicken Day, Neon box logo Chicken Day', w: 800, h: 451, fx: 0.536, fy: 0.525 },
      ] },
      { label: 'Neon box tiang Chicken Day di depan toko', regions: [], photos: [
        { k: 'g0587', alt: 'Neon box custom Chicken Day, Neon box tiang Chicken Day di depan toko', w: 451, h: 800, fx: 0.506, fy: 0.359 },
      ] },
      { label: 'Branding toko Chicken Day dengan banner promo', regions: [], photos: [
        { k: 'g0588', alt: 'Branding toko Chicken Day, Branding toko Chicken Day dengan banner promo', w: 800, h: 451, fx: 0.547, fy: 0.385 },
      ] },
    ],
  },
  {
    slug: 'co-choc', name: 'CO.CHOC', cat: 'F&B & Franchise', photoCount: 4, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box bulat tiang Co.Choc', regions: [], photos: [
        { k: 'g1512', alt: 'Neon box bulat CO.CHOC, neon box bulat tiang Co.Choc', w: 360, h: 800, fx: 0.55, fy: 0.553 },
        { k: 'g1515', alt: 'Neon box bulat CO.CHOC, neon box bulat tiang Co.Choc', w: 360, h: 800, fx: 0.614, fy: 0.556 },
      ] },
      { label: 'huruf LED fasad Co.Choc', regions: [], photos: [
        { k: 'g1514', alt: 'Huruf timbul led CO.CHOC, huruf LED fasad Co.Choc', w: 800, h: 360, fx: 0.47, fy: 0.57 },
        { k: 'g1513', alt: 'Huruf timbul led CO.CHOC, huruf LED fasad Co.Choc', w: 800, h: 360, fx: 0.543, fy: 0.408 },
      ] },
    ],
  },
  {
    slug: 'taichan-mabor', name: 'TAICHAN MABOR', cat: 'F&B & Franchise', photoCount: 4, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box Taichan Mabor', regions: [], photos: [
        { k: 'g1535', alt: 'Neon box kotak TAICHAN MABOR, neon box Taichan Mabor', w: 800, h: 600, fx: 0.565, fy: 0.524 },
        { k: 'g1536', alt: 'Neon box kotak TAICHAN MABOR, neon box Taichan Mabor', w: 600, h: 800, fx: 0.538, fy: 0.58 },
        { k: 'g1537', alt: 'Neon box kotak TAICHAN MABOR, neon box Taichan Mabor', w: 800, h: 600, fx: 0.588, fy: 0.407 },
        { k: 'g1538', alt: 'Neon box kotak TAICHAN MABOR, neon box Taichan Mabor', w: 800, h: 600, fx: 0.622, fy: 0.41 },
      ] },
    ],
  },
  {
    slug: 'topsu', name: 'TopSu', cat: 'F&B & Franchise', photoCount: 8, jobCount: 5, regions: [],
    jobs: [
      { label: 'booth TopSu', regions: [], photos: [
        { k: 'g1246', alt: 'Branding toko TopSu, booth TopSu', w: 600, h: 800, fx: 0.547, fy: 0.601 },
        { k: 'g1247', alt: 'Branding toko TopSu, booth TopSu', w: 600, h: 800, fx: 0.524, fy: 0.663 },
      ] },
      { label: 'booth TopSu motif sapi', regions: [], photos: [
        { k: 'g1244', alt: 'Branding toko TopSu, booth TopSu motif sapi', w: 600, h: 800, fx: 0.558, fy: 0.478 },
      ] },
      { label: 'booth TopSu malam', regions: [], photos: [
        { k: 'g1245', alt: 'Branding toko TopSu, booth TopSu malam', w: 600, h: 800, fx: 0.594, fy: 0.552 },
      ] },
      { label: 'booth oranye tanpa branding', regions: [], photos: [
        { k: 'g1240', alt: 'Lainnya TopSu, booth oranye tanpa branding', w: 800, h: 600, fx: 0.483, fy: 0.415 },
        { k: 'g1241', alt: 'Lainnya TopSu, booth oranye tanpa branding', w: 800, h: 600, fx: 0.473, fy: 0.415 },
      ] },
      { label: 'pemasangan booth oranye', regions: [], photos: [
        { k: 'g1242', alt: 'Lainnya TopSu, pemasangan booth oranye', w: 800, h: 600, fx: 0.483, fy: 0.522 },
        { k: 'g1243', alt: 'Lainnya TopSu, pemasangan booth oranye', w: 800, h: 600, fx: 0.536, fy: 0.442 },
      ] },
    ],
  },
  {
    slug: '89-coffee', name: '#89 COFFEE', cat: 'F&B & Franchise', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'huruf timbul fasad kafe', regions: [], photos: [
        { k: 'g1442', alt: 'Huruf timbul #89 COFFEE, huruf timbul fasad kafe', w: 800, h: 600, fx: 0.56, fy: 0.68 },
        { k: 'g1443', alt: 'Huruf timbul #89 COFFEE, huruf timbul fasad kafe', w: 800, h: 600, fx: 0.518, fy: 0.591 },
      ] },
      { label: 'logo dinding interior kafe', regions: [], photos: [
        { k: 'g1444', alt: 'Logo dinding #89 COFFEE, logo dinding interior kafe', w: 600, h: 800, fx: 0.523, fy: 0.472 },
      ] },
    ],
  },
  {
    slug: 'ai-cha', name: 'Ai-CHA', cat: 'F&B & Franchise', caseSlug: 'ai-cha', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'panel merah Ice Cream & Tea', regions: [], photos: [
        { k: 'g1771', alt: 'Neon box kotak Ai-CHA, panel merah Ice Cream & Tea', w: 800, h: 600, fx: 0.288, fy: 0.437 },
        { k: 'g1772', alt: 'Neon box kotak Ai-CHA, panel merah Ice Cream & Tea', w: 800, h: 600, fx: 0.327, fy: 0.431 },
      ] },
      { label: 'neon box jalan malam', regions: [], photos: [
        { k: 'g1773', alt: 'Neon box kotak Ai-CHA, neon box jalan malam', w: 600, h: 800, fx: 0.48, fy: 0.595 },
      ] },
    ],
  },
  {
    slug: 'ayam-ayaman', name: 'Ayam Ayaman', cat: 'F&B & Franchise', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box logo Ayam Ayaman', regions: [], photos: [
        { k: 'g1157', alt: 'Neon box custom Ayam Ayaman, neon box logo Ayam Ayaman', w: 600, h: 800, fx: 0.458, fy: 0.528 },
        { k: 'g1158', alt: 'Neon box custom Ayam Ayaman, neon box logo Ayam Ayaman', w: 600, h: 800, fx: 0.467, fy: 0.615 },
      ] },
      { label: 'pemasangan fasad Ayam Ayaman', regions: [], photos: [
        { k: 'g1168', alt: 'Branding toko Ayam Ayaman, pemasangan fasad Ayam Ayaman', w: 600, h: 800, fx: 0.513, fy: 0.6 },
      ] },
    ],
  },
  {
    slug: 'ayam-geprek-juara', name: 'Ayam Geprek Juara', cat: 'F&B & Franchise', photoCount: 5, jobCount: 4, regions: ["Kota Serang"],
    jobs: [
      { label: 'sign tiang AGJ', regions: [], photos: [
        { k: 'g1115', alt: 'Neon box custom Ayam Geprek Juara, sign tiang AGJ', w: 600, h: 800, fx: 0.47, fy: 0.434 },
        { k: 'g1116', alt: 'Neon box custom Ayam Geprek Juara, sign tiang AGJ', w: 600, h: 800, fx: 0.46, fy: 0.425 },
      ] },
      { label: 'pemasangan huruf Ayam Geprek Juara', regions: [], photos: [
        { k: 'g1118', alt: 'Huruf timbul Ayam Geprek Juara, pemasangan huruf Ayam Geprek Juara', w: 600, h: 800, fx: 0.456, fy: 0.41 },
      ] },
      { label: 'pemasangan fasad dan banner toko', regions: ["Kota Serang"], photos: [
        { k: 'g1117', alt: 'Banner Ayam Geprek Juara, pemasangan fasad dan banner toko', w: 600, h: 800, fx: 0.586, fy: 0.465, region: 'Kota Serang' },
      ] },
      { label: 'deretan toko malam', regions: ["Kota Serang"], photos: [
        { k: 'g1119', alt: 'Branding toko Ayam Geprek Juara, deretan toko malam', w: 800, h: 600, fx: 0.483, fy: 0.494, region: 'Kota Serang', evidence: 'CABANG SERANG 186 (Ayam Geprek Juara sign)' },
      ] },
    ],
  },
  {
    slug: 'buldan', name: 'Buldan', cat: 'F&B & Franchise', photoCount: 5, jobCount: 3, regions: ["Cilegon"],
    jobs: [
      { label: 'neon box bulat Buldan Fried Chicken', regions: ["Cilegon"], photos: [
        { k: 'g1544', alt: 'Neon box bulat Buldan, neon box bulat Buldan Fried Chicken', w: 800, h: 600, fx: 0.381, fy: 0.532, region: 'Cilegon', evidence: 'Buldan long signboard small text: \'RAMANUJU - CILEGON\'' },
        { k: 'g1542', alt: 'Neon box bulat Buldan, neon box bulat Buldan Fried Chicken', w: 800, h: 600, fx: 0.435, fy: 0.45 },
      ] },
      { label: 'neon box bulat dan kotak Buldan', regions: ["Cilegon"], photos: [
        { k: 'g1543', alt: 'Neon box bulat Buldan, neon box bulat dan kotak Buldan', w: 800, h: 600, fx: 0.44, fy: 0.442, region: 'Cilegon', evidence: 'Buldan long signboard small text: \'RAMANUJU - CILEGON\'' },
      ] },
      { label: 'neon box vertikal Buldan', regions: [], photos: [
        { k: 'g1540', alt: 'Neon box Buldan, neon box vertikal Buldan', w: 600, h: 800, fx: 0.44, fy: 0.547 },
        { k: 'g1541', alt: 'Neon box Buldan, neon box vertikal Buldan', w: 600, h: 800, fx: 0.469, fy: 0.534 },
      ] },
    ],
  },
  {
    slug: 'foodpedia', name: 'foodpedia', cat: 'F&B & Franchise', photoCount: 5, jobCount: 5, regions: [],
    jobs: [
      { label: 'Fasad foodpedia', regions: [], photos: [
        { k: 'g0454', alt: 'Huruf timbul led foodpedia, Fasad foodpedia', w: 800, h: 600, fx: 0.494, fy: 0.499 },
      ] },
      { label: 'fasad foodpedia malam', regions: [], photos: [
        { k: 'g1177', alt: 'Huruf timbul led foodpedia, fasad foodpedia malam', w: 800, h: 600, fx: 0.474, fy: 0.567 },
      ] },
      { label: 'foodpedia tampak dari parkiran malam', regions: [], photos: [
        { k: 'g1180', alt: 'Branding toko foodpedia, foodpedia tampak dari parkiran malam', w: 800, h: 600, fx: 0.394, fy: 0.627 },
      ] },
      { label: 'pengelasan tiang malam', regions: [], photos: [
        { k: 'g1178', alt: 'Lainnya foodpedia, pengelasan tiang malam', w: 600, h: 800, fx: 0.491, fy: 0.526 },
      ] },
      { label: 'pemasangan rangka tiang tepi jalan', regions: [], photos: [
        { k: 'g1179', alt: 'Lainnya foodpedia, pemasangan rangka tiang tepi jalan', w: 600, h: 800, fx: 0.519, fy: 0.567 },
      ] },
    ],
  },
  {
    slug: 'kopijalu', name: 'Kopijalu', cat: 'F&B & Franchise', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'huruf script kafe malam', regions: [], photos: [
        { k: 'g1645', alt: 'Huruf timbul led Kopijalu, huruf script kafe malam', w: 600, h: 800, fx: 0.547, fy: 0.569 },
      ] },
      { label: 'neon box malam', regions: [], photos: [
        { k: 'g1646', alt: 'Neon box kotak Kopijalu, neon box malam', w: 600, h: 800, fx: 0.496, fy: 0.472 },
      ] },
      { label: 'logo script di dinding hijau', regions: [], photos: [
        { k: 'g1647', alt: 'Logo dinding Kopijalu, logo script di dinding hijau', w: 800, h: 600, fx: 0.472, fy: 0.542 },
      ] },
    ],
  },
  {
    slug: 'mocoluco', name: 'Mocoluco', cat: 'F&B & Franchise', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'huruf LED fasad Mocoluco', regions: [], photos: [
        { k: 'g1589', alt: 'Huruf timbul led Mocoluco, huruf LED fasad Mocoluco', w: 800, h: 600, fx: 0.512, fy: 0.687 },
        { k: 'g1590', alt: 'Huruf timbul led Mocoluco, huruf LED fasad Mocoluco', w: 600, h: 800, fx: 0.505, fy: 0.69 },
      ] },
      { label: 'huruf LED Mocoluco', regions: [], photos: [
        { k: 'g1588', alt: 'Huruf timbul led Mocoluco, huruf LED Mocoluco', w: 800, h: 600, fx: 0.566, fy: 0.673 },
      ] },
    ],
  },
  {
    slug: 'tomoro-coffee', name: 'Tomoro Coffee', cat: 'F&B & Franchise', caseSlug: 'tomoro-coffee', photoCount: 3, jobCount: 1, regions: [],
    jobs: [
      { label: 'fascia kedai kopi', regions: [], photos: [
        { k: 'g0258', alt: 'Huruf timbul led Tomoro Coffee, fascia kedai kopi', w: 600, h: 800, fx: 0.452, fy: 0.429 },
        { k: 'g0257', alt: 'Huruf timbul led Tomoro Coffee, fascia kedai kopi', w: 600, h: 800, fx: 0.51, fy: 0.75 },
        { k: 'g0259', alt: 'Huruf timbul led Tomoro Coffee, fascia kedai kopi', w: 600, h: 800, fx: 0.633, fy: 0.688 },
      ] },
    ],
  },
  {
    slug: 'cavelet', name: 'CAVELET', cat: 'F&B & Franchise', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf LED Cavelet', regions: [], photos: [
        { k: 'g1607', alt: 'Huruf timbul led CAVELET, huruf LED Cavelet', w: 600, h: 800, fx: 0.506, fy: 0.67 },
        { k: 'g1606', alt: 'Huruf timbul led CAVELET, huruf LED Cavelet', w: 600, h: 800, fx: 0.597, fy: 0.666 },
      ] },
    ],
  },
  {
    slug: 'jelly-potter', name: 'Jelly Potter', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat Jelly Potter', regions: [], photos: [
        { k: 'g1003', alt: 'Neon box bulat Jelly Potter', w: 450, h: 800, fx: 0.582, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'kebuli-abuya', name: 'Kebuli Abuya', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Papan Kebuli Abuya 18.000', regions: [], photos: [
        { k: 'g0634', alt: 'Papan nama Kebuli Abuya, Papan Kebuli Abuya 18.000', w: 800, h: 451, fx: 0.509, fy: 0.462 },
      ] },
    ],
  },
  {
    slug: 'kukicips', name: 'Kukicips', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neonbox bulat Kukicips', regions: [], photos: [
        { k: 'g1289', alt: 'Neon box bulat Kukicips, neonbox bulat Kukicips', w: 800, h: 600, fx: 0.574, fy: 0.436 },
      ] },
    ],
  },
  {
    slug: 'nature-s-cafe', name: 'Nature\'s Cafe', cat: 'F&B & Franchise', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat tiang Nature Cafe', regions: [], photos: [
        { k: 'g1585', alt: 'Neon box bulat Nature\'s Cafe, neon box bulat tiang Nature Cafe', w: 800, h: 600, fx: 0.553, fy: 0.642 },
        { k: 'g1584', alt: 'Neon box bulat Nature\'s Cafe, neon box bulat tiang Nature Cafe', w: 600, h: 800, fx: 0.54, fy: 0.657 },
      ] },
    ],
  },
  {
    slug: 'sate-pisang', name: 'Sate Pisang', cat: 'F&B & Franchise', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box kios malam', regions: [], photos: [
        { k: 'g1664', alt: 'Neon box kotak Sate Pisang, neon box kios malam', w: 600, h: 800, fx: 0.532, fy: 0.612 },
      ] },
      { label: 'neon box dua kios', regions: [], photos: [
        { k: 'g1665', alt: 'Neon box kotak Sate Pisang, neon box dua kios', w: 800, h: 600, fx: 0.563, fy: 0.55 },
      ] },
    ],
  },
  {
    slug: 'tako-hachi', name: 'Tako Hachi', cat: 'F&B & Franchise', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box kios food court', regions: [], photos: [
        { k: 'g1670', alt: 'Neon box kotak Tako Hachi, neon box kios food court', w: 800, h: 600, fx: 0.569, fy: 0.57 },
        { k: 'g1671', alt: 'Neon box kotak Tako Hachi, neon box kios food court', w: 800, h: 600, fx: 0.524, fy: 0.484 },
      ] },
    ],
  },
  {
    slug: 'bakso-kepala-sapi', name: 'Bakso Kepala Sapi', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box Bakso Kepala Sapi', regions: [], photos: [
        { k: 'g1011', alt: 'Neon box kotak Bakso Kepala Sapi, neon box Bakso Kepala Sapi', w: 450, h: 800, fx: 0.461, fy: 0.429 },
      ] },
    ],
  },
  {
    slug: 'bangor', name: 'Bangor', cat: 'F&B & Franchise', caseSlug: 'bangor', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Logo counter Bangor', regions: [], photos: [
        { k: 'g0375', alt: 'Huruf timbul led Bangor, Logo counter Bangor', w: 699, h: 800, fx: 0.471, fy: 0.453 },
      ] },
    ],
  },
  {
    slug: 'baso-aci-akang', name: 'Baso Aci Akang', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'papan merah fasad ruko', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1663', alt: 'Papan nama Baso Aci Akang, papan merah fasad ruko', w: 600, h: 800, fx: 0.581, fy: 0.517, region: 'Kabupaten Serang', evidence: 'Baso Aci Akang Cabang - Jl. Raya Serang - Jakarta, Ciruas, Serang' },
      ] },
    ],
  },
  {
    slug: 'bebek-goreng', name: 'Bebek Goreng', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat Bebek Goreng malam', regions: [], photos: [
        { k: 'g1018', alt: 'Neon box bulat Bebek Goreng, neon box bulat Bebek Goreng malam', w: 800, h: 600, fx: 0.47, fy: 0.288 },
      ] },
    ],
  },
  {
    slug: 'big-burger', name: 'Big Burger', cat: 'F&B & Franchise', photoCount: 2, jobCount: 2, regions: ["Kota Serang"],
    jobs: [
      { label: 'gerai Big Burger', regions: ["Kota Serang"], photos: [
        { k: 'g1262', alt: 'Neon box kotak Big Burger, gerai Big Burger', w: 600, h: 800, fx: 0.43, fy: 0.467, region: 'Kota Serang', evidence: 'Jl. Raya Jakarta Km. 04 Pakupatan Serang (Seberang ... Medika Serang - Banten)' },
      ] },
      { label: 'papan tiang malam hari', regions: [], photos: [
        { k: 'g1261', alt: 'Neon box Big Burger, papan tiang malam hari', w: 600, h: 800, fx: 0.466, fy: 0.436 },
      ] },
    ],
  },
  {
    slug: 'caramel-boba-sugar', name: 'Caramel Boba Sugar', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'booth Caramel Boba Sugar BRILINK', regions: [], photos: [
        { k: 'g1258', alt: 'Branding toko Caramel Boba Sugar, booth Caramel Boba Sugar BRILINK', w: 800, h: 600, fx: 0.542, fy: 0.384 },
      ] },
    ],
  },
  {
    slug: 'd-besto', name: 'd\'Besto', cat: 'F&B & Franchise', photoCount: 2, jobCount: 2, regions: ["Anyer, Serang", "Kabupaten Serang"],
    jobs: [
      { label: 'sign d\'Besto Jagonya Rasa', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1100', alt: 'Branding toko d\'Besto, sign d\'Besto Jagonya Rasa', w: 800, h: 600, fx: 0.372, fy: 0.646, region: 'Kabupaten Serang', evidence: 'Anyer - Serang' },
      ] },
      { label: 'sign toko malam', regions: ["Anyer, Serang"], photos: [
        { k: 'g1108', alt: 'Branding toko d\'Besto, sign toko malam', w: 600, h: 800, fx: 0.646, fy: 0.541, region: 'Anyer, Serang', evidence: 'PULAU MERAK Anyer - Serang' },
      ] },
    ],
  },
  {
    slug: 'd-celup-chicken-crispy', name: 'D\'Celup Chicken Crispy', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Branding booth D\'Celup Chicken Crispy', regions: [], photos: [
        { k: 'g0564', alt: 'Branding toko D\'Celup Chicken Crispy, Branding booth D\'Celup Chicken Crispy', w: 450, h: 800, fx: 0.462, fy: 0.53 },
      ] },
    ],
  },
  {
    slug: 'es-teh-poci', name: 'Es Teh Poci', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Neon box Es Teh Poci menyala', regions: [], photos: [
        { k: 'g0554', alt: 'Neon box kotak Es Teh Poci, Neon box Es Teh Poci menyala', w: 221, h: 163, fx: 0.487, fy: 0.578 },
      ] },
    ],
  },
  {
    slug: 'esteboo', name: 'Esteboo', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'signage kios mal', regions: [], photos: [
        { k: 'g1703', alt: 'Neon box custom Esteboo, signage kios mal', w: 800, h: 600, fx: 0.412, fy: 0.491 },
      ] },
    ],
  },
  {
    slug: 'excoffee', name: 'exCoffee', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat exCoffee', regions: [], photos: [
        { k: 'g1006', alt: 'Neon box bulat exCoffee', w: 800, h: 451, fx: 0.522, fy: 0.504 },
      ] },
    ],
  },
  {
    slug: 'fitri-baso', name: 'FITRI BASO', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Banner Fitri Baso', regions: [], photos: [
        { k: 'g0498', alt: 'Banner FITRI BASO', w: 800, h: 450, fx: 0.402, fy: 0.414 },
      ] },
    ],
  },
  {
    slug: 'for-joy', name: 'For Joy', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'standing sign For Joy Cafe & Bar', regions: [], photos: [
        { k: 'g1153', alt: 'Standing sign For Joy, standing sign For Joy Cafe & Bar', w: 600, h: 800, fx: 0.557, fy: 0.371 },
      ] },
    ],
  },
  {
    slug: 'golden-break-billiard-cafe', name: 'Golden Break Billiard & Cafe', cat: 'F&B & Franchise', caseSlug: 'golden-break-billiard-cafe', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf fasad Golden Break', regions: [], photos: [
        { k: 'g0158', alt: 'Huruf timbul Golden Break Billiard & Cafe, huruf fasad Golden Break', w: 450, h: 800, fx: 0.511, fy: 0.583 },
      ] },
    ],
  },
  {
    slug: 'hisana-fried-chicken', name: 'Hisana Fried Chicken', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box oval Hisana', regions: [], photos: [
        { k: 'g1008', alt: 'Neon box custom Hisana Fried Chicken, neon box oval Hisana', w: 800, h: 450, fx: 0.431, fy: 0.498 },
      ] },
    ],
  },
  {
    slug: 'janji-jiwa', name: 'Janji Jiwa', cat: 'F&B & Franchise', caseSlug: 'janji-jiwa', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'logo script Janji Jiwa di fasad', regions: [], photos: [
        { k: 'g1007', alt: 'Huruf timbul led Janji Jiwa, logo script Janji Jiwa di fasad', w: 800, h: 378, fx: 0.633, fy: 0.374 },
      ] },
      { label: 'sign bulat malam', regions: [], photos: [
        { k: 'g1255', alt: 'Neon box bulat Janji Jiwa, sign bulat malam', w: 600, h: 800, fx: 0.524, fy: 0.503 },
      ] },
    ],
  },
  {
    slug: 'kopi-lain-hati', name: 'Kopi Lain Hati', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat Janji Hati di workshop', regions: [], photos: [
        { k: 'g0996', alt: 'Neon box bulat Kopi Lain Hati, neon box bulat Janji Hati di workshop', w: 704, h: 703, fx: 0.407, fy: 0.403 },
      ] },
    ],
  },
  {
    slug: 'kopikirankamu', name: 'Kopikirankamu', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan nama Kopikirankamu', regions: [], photos: [
        { k: 'g1357', alt: 'Papan nama Kopikirankamu', w: 800, h: 600, fx: 0.618, fy: 0.536 },
      ] },
    ],
  },
  {
    slug: 'lalibah-chicken', name: 'Lalibah Chicken', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Neon box Lalibah Chicken', regions: [], photos: [
        { k: 'g0411', alt: 'Neon box custom Lalibah Chicken, Neon box Lalibah Chicken', w: 378, h: 607, fx: 0.491, fy: 0.57 },
      ] },
    ],
  },
  {
    slug: 'm-m-fried-chicken', name: 'M&M Fried Chicken', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Neon box bulat M&M', regions: [], photos: [
        { k: 'g0509', alt: 'Neon box bulat M&M Fried Chicken', w: 600, h: 800, fx: 0.473, fy: 0.469 },
      ] },
    ],
  },
  {
    slug: 'sei-sapi-lasiana', name: 'Sei Sapi Lasiana', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box Sei Sapi Lasiana', regions: [], photos: [
        { k: 'g1069', alt: 'Neon box kotak Sei Sapi Lasiana, neon box Sei Sapi Lasiana', w: 800, h: 462, fx: 0.555, fy: 0.495 },
      ] },
    ],
  },
  {
    slug: 'sky-garden', name: 'Sky Garden', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box Sky Garden caffe', regions: [], photos: [
        { k: 'g1239', alt: 'Neon box kotak Sky Garden, neon box Sky Garden caffe', w: 800, h: 600, fx: 0.551, fy: 0.544 },
      ] },
    ],
  },
  {
    slug: 'timloo', name: 'Timloo', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat Timloo Food & Drink', regions: [], photos: [
        { k: 'g1022', alt: 'Neon box bulat Timloo, neon box bulat Timloo Food & Drink', w: 800, h: 450, fx: 0.501, fy: 0.481 },
      ] },
    ],
  },
  {
    slug: 'waroeng-teh-kotjok', name: 'Waroeng Teh Kotjok', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'signage kios mal', regions: [], photos: [
        { k: 'g1704', alt: 'Neon box custom Waroeng Teh Kotjok, signage kios mal', w: 800, h: 600, fx: 0.504, fy: 0.546 },
      ] },
    ],
  },
  {
    slug: 'zen-food', name: 'ZEN FOOD', cat: 'F&B & Franchise', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'Papan tiang Zen Food', regions: [], photos: [
        { k: 'g0363', alt: 'Standing sign ZEN FOOD, Papan tiang Zen Food', w: 450, h: 800, fx: 0.337, fy: 0.486 },
        { k: 'g0362', alt: 'Standing sign ZEN FOOD, Papan tiang Zen Food', w: 450, h: 800, fx: 0.599, fy: 0.396 },
      ] },
    ],
  },
  {
    slug: 'dap', name: 'DAP', cat: 'Retail & Jaringan Toko', caseSlug: 'dap-pt-era-national-totalindo', photoCount: 249, jobCount: 86, regions: ["DKI Jakarta", "Kabupaten Serang"],
    jobs: [
      { label: 'papan tiang toko HP', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0188', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 450, h: 800, fx: 0.516, fy: 0.615 },
        { k: 'g0185', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 375, h: 800, fx: 0.534, fy: 0.646 },
        { k: 'g0186', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 375, h: 800, fx: 0.556, fy: 0.542 },
        { k: 'g0187', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 450, h: 800, fx: 0.573, fy: 0.55 },
        { k: 'g0189', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 375, h: 800, fx: 0.515, fy: 0.502 },
        { k: 'g0190', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 375, h: 800, fx: 0.471, fy: 0.627 },
        { k: 'g0195', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 375, h: 800, fx: 0.631, fy: 0.592 },
        { k: 'g0196', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 375, h: 800, fx: 0.418, fy: 0.5 },
        { k: 'g0224', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.594, fy: 0.43 },
        { k: 'g0225', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.363, fy: 0.51, region: 'Kabupaten Serang', evidence: 'Banner sebagian terbaca: "…twatu - Serang" (Kramatwatu)' },
        { k: 'g0226', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.496, fy: 0.686 },
        { k: 'g0232', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.32, fy: 0.446 },
        { k: 'g0236', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 800, h: 600, fx: 0.587, fy: 0.437 },
        { k: 'g0237', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.695, fy: 0.483 },
        { k: 'g0239', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.333, fy: 0.465 },
        { k: 'g0240', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.602, fy: 0.532 },
        { k: 'g0241', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.37, fy: 0.636 },
        { k: 'g0242', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.605, fy: 0.645 },
        { k: 'g0243', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.514, fy: 0.562 },
        { k: 'g0263', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 800, h: 450, fx: 0.548, fy: 0.524 },
        { k: 'g0277', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.459, fy: 0.394 },
        { k: 'g0280', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.463, fy: 0.838 },
        { k: 'g0282', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.606, fy: 0.612 },
        { k: 'g0283', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 450, h: 800, fx: 0.515, fy: 0.392 },
        { k: 'g0284', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 450, h: 800, fx: 0.54, fy: 0.443 },
        { k: 'g0285', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.521, fy: 0.524 },
        { k: 'g0287', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.581, fy: 0.522 },
        { k: 'g0288', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.466, fy: 0.617 },
        { k: 'g0289', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.575, fy: 0.544 },
        { k: 'g0290', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.281, fy: 0.569 },
        { k: 'g0292', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.578, fy: 0.55 },
        { k: 'g0300', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.521, fy: 0.42 },
        { k: 'g0301', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.53, fy: 0.439 },
        { k: 'g0302', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.503, fy: 0.559 },
        { k: 'g0303', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 600, h: 800, fx: 0.492, fy: 0.464 },
        { k: 'g0316', alt: 'Neon box kotak DAP, papan tiang toko HP', w: 800, h: 600, fx: 0.466, fy: 0.624 },
      ] },
      { label: 'ALUNK CELL', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0176', alt: 'Branding toko DAP, ALUNK CELL', w: 800, h: 375, fx: 0.559, fy: 0.547, region: 'Kabupaten Serang', evidence: 'DEPOT ISI ULANG (Alunk water) banner bottom address line reads \'... Pamarayan Serang\'' },
        { k: 'g0181', alt: 'Branding toko DAP, ALUNK CELL', w: 800, h: 450, fx: 0.375, fy: 0.653 },
        { k: 'g0183', alt: 'Branding toko DAP, ALUNK CELL', w: 800, h: 375, fx: 0.506, fy: 0.647 },
        { k: 'g0177', alt: 'Neon box kotak DAP, ALUNK CELL', w: 450, h: 800, fx: 0.377, fy: 0.649 },
        { k: 'g0178', alt: 'Branding toko DAP, ALUNK CELL', w: 450, h: 800, fx: 0.375, fy: 0.59 },
        { k: 'g0179', alt: 'Neon box kotak DAP, ALUNK CELL', w: 375, h: 800, fx: 0.416, fy: 0.625 },
        { k: 'g0180', alt: 'Neon box kotak DAP, ALUNK CELL', w: 375, h: 800, fx: 0.413, fy: 0.551 },
        { k: 'g0182', alt: 'Neon box kotak DAP, ALUNK CELL', w: 375, h: 800, fx: 0.569, fy: 0.479 },
        { k: 'g0184', alt: 'Neon box kotak DAP, ALUNK CELL', w: 375, h: 800, fx: 0.4, fy: 0.588 },
        { k: 'g0595', alt: 'Neon box kotak DAP, ALUNK CELL', w: 800, h: 451, fx: 0.595, fy: 0.584 },
      ] },
      { label: 'neon box tiang pinggir jalan', regions: [], photos: [
        { k: 'g0029', alt: 'Neon box kotak DAP, neon box tiang pinggir jalan', w: 450, h: 800, fx: 0.585, fy: 0.397 },
        { k: 'g0133', alt: 'Neon box kotak DAP, neon box tiang pinggir jalan', w: 450, h: 800, fx: 0.522, fy: 0.427 },
        { k: 'g0141', alt: 'Neon box kotak DAP, neon box tiang pinggir jalan', w: 450, h: 800, fx: 0.45, fy: 0.406 },
        { k: 'g0142', alt: 'Neon box kotak DAP, neon box tiang pinggir jalan', w: 450, h: 800, fx: 0.422, fy: 0.406 },
        { k: 'g0143', alt: 'Neon box kotak DAP, neon box tiang pinggir jalan', w: 450, h: 800, fx: 0.449, fy: 0.462 },
        { k: 'g0144', alt: 'Neon box kotak DAP, neon box tiang pinggir jalan', w: 450, h: 800, fx: 0.56, fy: 0.413 },
        { k: 'g0170', alt: 'Neon box kotak DAP, neon box tiang pinggir jalan', w: 450, h: 800, fx: 0.585, fy: 0.525 },
        { k: 'g0171', alt: 'Neon box kotak DAP, neon box tiang pinggir jalan', w: 450, h: 800, fx: 0.574, fy: 0.502 },
        { k: 'g0175', alt: 'Neon box kotak DAP, neon box tiang pinggir jalan', w: 375, h: 800, fx: 0.546, fy: 0.584 },
        { k: 'g0145', alt: 'Neon box DAP, neon box tiang pinggir jalan', w: 450, h: 800, fx: 0.53, fy: 0.407 },
      ] },
      { label: 'PASCO 3 CELL', regions: [], photos: [
        { k: 'g0062', alt: 'Neon box kotak DAP, PASCO 3 CELL', w: 800, h: 450, fx: 0.37, fy: 0.502 },
        { k: 'g0066', alt: 'Neon box kotak DAP, PASCO 3 CELL', w: 800, h: 800, fx: 0.553, fy: 0.5 },
        { k: 'g0064', alt: 'Neon box kotak DAP, PASCO 3 CELL', w: 800, h: 800, fx: 0.603, fy: 0.575 },
        { k: 'g0065', alt: 'Neon box kotak DAP, PASCO 3 CELL', w: 800, h: 800, fx: 0.359, fy: 0.611 },
        { k: 'g0067', alt: 'Neon box kotak DAP, PASCO 3 CELL', w: 450, h: 800, fx: 0.363, fy: 0.505 },
        { k: 'g0068', alt: 'Neon box kotak DAP, PASCO 3 CELL', w: 450, h: 800, fx: 0.519, fy: 0.349 },
        { k: 'g0069', alt: 'Neon box kotak DAP, PASCO 3 CELL', w: 450, h: 800, fx: 0.466, fy: 0.218 },
        { k: 'g0084', alt: 'Neon box kotak DAP, PASCO 3 CELL', w: 450, h: 800, fx: 0.597, fy: 0.314 },
        { k: 'g0591', alt: 'Neon box kotak DAP, PASCO 3 CELL', w: 800, h: 451, fx: 0.491, fy: 0.453 },
      ] },
      { label: 'toko HP', regions: ["DKI Jakarta"], photos: [
        { k: 'g0233', alt: 'Branding toko DAP, toko HP', w: 800, h: 600, fx: 0.55, fy: 0.384 },
        { k: 'g0234', alt: 'Branding toko DAP, toko HP', w: 800, h: 600, fx: 0.47, fy: 0.491 },
        { k: 'g0235', alt: 'Branding toko DAP, toko HP', w: 800, h: 600, fx: 0.534, fy: 0.509 },
        { k: 'g0264', alt: 'Branding toko DAP, toko HP', w: 800, h: 450, fx: 0.5, fy: 0.569 },
        { k: 'g0279', alt: 'Branding toko DAP, toko HP', w: 600, h: 800, fx: 0.575, fy: 0.667 },
        { k: 'g0286', alt: 'Branding toko DAP, toko HP', w: 600, h: 800, fx: 0.486, fy: 0.466 },
        { k: 'g0308', alt: 'Branding toko DAP, toko HP', w: 800, h: 600, fx: 0.501, fy: 0.528, region: 'DKI Jakarta', evidence: 'Papan DAP: "CITRA CELL ROROTAN"' },
        { k: 'g0311', alt: 'Branding toko DAP, toko HP', w: 600, h: 800, fx: 0.601, fy: 0.537 },
        { k: 'g0312', alt: 'Branding toko DAP, toko HP', w: 600, h: 800, fx: 0.488, fy: 0.461 },
      ] },
      { label: 'BLIDIMARI CELL', regions: [], photos: [
        { k: 'g0208', alt: 'Branding toko DAP, BLIDIMARI CELL', w: 600, h: 800, fx: 0.518, fy: 0.249 },
        { k: 'g0209', alt: 'Branding toko DAP, BLIDIMARI CELL', w: 800, h: 600, fx: 0.486, fy: 0.322 },
        { k: 'g0210', alt: 'Branding toko DAP, BLIDIMARI CELL', w: 800, h: 600, fx: 0.502, fy: 0.325 },
        { k: 'g0205', alt: 'Branding toko DAP, BLIDIMARI CELL', w: 450, h: 800, fx: 0.558, fy: 0.551 },
        { k: 'g0206', alt: 'Branding toko DAP, BLIDIMARI CELL', w: 450, h: 800, fx: 0.511, fy: 0.462 },
        { k: 'g0207', alt: 'Branding toko DAP, BLIDIMARI CELL', w: 450, h: 800, fx: 0.459, fy: 0.615 },
        { k: 'g0211', alt: 'Branding toko DAP, BLIDIMARI CELL', w: 450, h: 800, fx: 0.558, fy: 0.52 },
        { k: 'g0212', alt: 'Branding toko DAP, BLIDIMARI CELL', w: 450, h: 800, fx: 0.537, fy: 0.433 },
      ] },
      { label: '52 CELL', regions: [], photos: [
        { k: 'g0200', alt: 'Branding toko DAP, 52 CELL', w: 450, h: 800, fx: 0.569, fy: 0.493 },
        { k: 'g0202', alt: 'Branding toko DAP, 52 CELL', w: 800, h: 600, fx: 0.566, fy: 0.426 },
        { k: 'g0203', alt: 'Branding toko DAP, 52 CELL', w: 800, h: 600, fx: 0.535, fy: 0.381 },
        { k: 'g0204', alt: 'Branding toko DAP, 52 CELL', w: 800, h: 600, fx: 0.604, fy: 0.429 },
        { k: 'g0198', alt: 'Branding toko DAP, 52 CELL', w: 450, h: 800, fx: 0.563, fy: 0.56 },
        { k: 'g0199', alt: 'Branding toko DAP, 52 CELL', w: 450, h: 800, fx: 0.558, fy: 0.438 },
        { k: 'g0201', alt: 'Branding toko DAP, 52 CELL', w: 450, h: 800, fx: 0.545, fy: 0.487 },
      ] },
      { label: 'MOMOX CELL', regions: [], photos: [
        { k: 'g0098', alt: 'Neon box kotak DAP, MOMOX CELL', w: 450, h: 800, fx: 0.531, fy: 0.448 },
        { k: 'g0096', alt: 'Neon box kotak DAP, MOMOX CELL', w: 375, h: 800, fx: 0.441, fy: 0.589 },
        { k: 'g0097', alt: 'Neon box kotak DAP, MOMOX CELL', w: 375, h: 800, fx: 0.53, fy: 0.672 },
        { k: 'g0099', alt: 'Neon box kotak DAP, MOMOX CELL', w: 375, h: 800, fx: 0.603, fy: 0.57 },
        { k: 'g0100', alt: 'Neon box kotak DAP, MOMOX CELL', w: 375, h: 800, fx: 0.495, fy: 0.603 },
      ] },
      { label: 'RAIDER CELL', regions: [], photos: [
        { k: 'g0166', alt: 'Branding toko DAP, RAIDER CELL', w: 450, h: 800, fx: 0.478, fy: 0.455 },
        { k: 'g0167', alt: 'Branding toko DAP, RAIDER CELL', w: 450, h: 800, fx: 0.48, fy: 0.463 },
        { k: 'g0168', alt: 'Branding toko DAP, RAIDER CELL', w: 450, h: 800, fx: 0.467, fy: 0.487 },
        { k: 'g0165', alt: 'Branding toko DAP, RAIDER CELL', w: 375, h: 800, fx: 0.508, fy: 0.501 },
        { k: 'g0169', alt: 'Neon box kotak DAP, RAIDER CELL', w: 450, h: 800, fx: 0.512, fy: 0.415 },
      ] },
      { label: 'ALL CELL', regions: [], photos: [
        { k: 'g0213', alt: 'Neon box kotak DAP, ALL CELL', w: 800, h: 450, fx: 0.492, fy: 0.38 },
        { k: 'g0214', alt: 'Branding toko DAP, ALL CELL', w: 800, h: 450, fx: 0.425, fy: 0.771 },
        { k: 'g0215', alt: 'Branding toko DAP, ALL CELL', w: 800, h: 450, fx: 0.472, fy: 0.712 },
        { k: 'g0216', alt: 'Branding toko DAP, ALL CELL', w: 800, h: 450, fx: 0.45, fy: 0.837 },
        { k: 'g0217', alt: 'Branding toko DAP, ALL CELL', w: 800, h: 450, fx: 0.557, fy: 0.838 },
        { k: 'g0218', alt: 'Branding toko DAP, ALL CELL', w: 450, h: 800, fx: 0.537, fy: 0.701 },
      ] },
      { label: 'ADE UUN JUANDA (Mini ATM Agen BRILink)', regions: [], photos: [
        { k: 'g0054', alt: 'Neon box kotak DAP, ADE UUN JUANDA (Mini ATM Agen BRILink)', w: 450, h: 800, fx: 0.582, fy: 0.408 },
        { k: 'g0058', alt: 'Neon box kotak DAP, ADE UUN JUANDA (Mini ATM Agen BRILink)', w: 800, h: 800, fx: 0.551, fy: 0.428 },
        { k: 'g0059', alt: 'Neon box kotak DAP, ADE UUN JUANDA (Mini ATM Agen BRILink)', w: 800, h: 800, fx: 0.444, fy: 0.458 },
        { k: 'g0061', alt: 'Neon box kotak DAP, ADE UUN JUANDA (Mini ATM Agen BRILink)', w: 800, h: 800, fx: 0.609, fy: 0.551 },
        { k: 'g0060', alt: 'Neon box DAP, ADE UUN JUANDA (Mini ATM Agen BRILink)', w: 800, h: 800, fx: 0.402, fy: 0.356 },
      ] },
      { label: 'PANJI CELLULAR', regions: [], photos: [
        { k: 'g0105', alt: 'Neon box kotak DAP, PANJI CELLULAR', w: 800, h: 450, fx: 0.604, fy: 0.468 },
        { k: 'g0106', alt: 'Neon box kotak DAP, PANJI CELLULAR', w: 800, h: 450, fx: 0.628, fy: 0.532 },
        { k: 'g0107', alt: 'Neon box kotak DAP, PANJI CELLULAR', w: 800, h: 375, fx: 0.545, fy: 0.511 },
        { k: 'g0104', alt: 'Branding toko DAP, PANJI CELLULAR', w: 450, h: 800, fx: 0.583, fy: 0.529 },
      ] },
      { label: 'AFR CELL', regions: [], photos: [
        { k: 'g0115', alt: 'Branding toko DAP, AFR CELL', w: 800, h: 450, fx: 0.515, fy: 0.515 },
        { k: 'g0116', alt: 'Branding toko DAP, AFR CELL', w: 800, h: 450, fx: 0.466, fy: 0.664 },
        { k: 'g0117', alt: 'Branding toko DAP, AFR CELL', w: 800, h: 450, fx: 0.478, fy: 0.669 },
        { k: 'g0118', alt: 'Branding toko DAP, AFR CELL', w: 800, h: 450, fx: 0.465, fy: 0.647 },
      ] },
      { label: 'YUNDA CELL', regions: [], photos: [
        { k: 'g0121', alt: 'Branding toko DAP, YUNDA CELL', w: 800, h: 450, fx: 0.453, fy: 0.412 },
        { k: 'g0122', alt: 'Branding toko DAP, YUNDA CELL', w: 800, h: 450, fx: 0.492, fy: 0.551 },
        { k: 'g0123', alt: 'Branding toko DAP, YUNDA CELL', w: 800, h: 450, fx: 0.464, fy: 0.413 },
        { k: 'g0124', alt: 'Branding toko DAP, YUNDA CELL', w: 800, h: 450, fx: 0.581, fy: 0.31 },
      ] },
      { label: 'neon box tiang toko service handphone', regions: [], photos: [
        { k: 'g0138', alt: 'Neon box kotak DAP, neon box tiang toko service handphone', w: 375, h: 800, fx: 0.543, fy: 0.43 },
        { k: 'g0139', alt: 'Neon box kotak DAP, neon box tiang toko service handphone', w: 375, h: 800, fx: 0.386, fy: 0.488 },
        { k: 'g0136', alt: 'Neon box kotak DAP, neon box tiang toko service handphone', w: 800, h: 450, fx: 0.561, fy: 0.573 },
        { k: 'g0140', alt: 'Neon box kotak DAP, neon box tiang toko service handphone', w: 375, h: 800, fx: 0.512, fy: 0.425 },
      ] },
      { label: 'MT. JAYA CELLULAR', regions: [], photos: [
        { k: 'g0146', alt: 'Branding toko DAP, MT. JAYA CELLULAR', w: 800, h: 450, fx: 0.47, fy: 0.52 },
        { k: 'g0147', alt: 'Branding toko DAP, MT. JAYA CELLULAR', w: 800, h: 450, fx: 0.461, fy: 0.534 },
        { k: 'g0148', alt: 'Branding toko DAP, MT. JAYA CELLULAR', w: 450, h: 800, fx: 0.496, fy: 0.36 },
        { k: 'g0149', alt: 'Branding toko DAP, MT. JAYA CELLULAR', w: 450, h: 800, fx: 0.497, fy: 0.474 },
      ] },
      { label: 'PYE AND MYE CELL 2', regions: [], photos: [
        { k: 'g0161', alt: 'Branding toko DAP, PYE AND MYE CELL 2', w: 800, h: 450, fx: 0.474, fy: 0.452 },
        { k: 'g0162', alt: 'Branding toko DAP, PYE AND MYE CELL 2', w: 800, h: 450, fx: 0.481, fy: 0.582 },
        { k: 'g0163', alt: 'Branding toko DAP, PYE AND MYE CELL 2', w: 450, h: 800, fx: 0.446, fy: 0.42 },
        { k: 'g0164', alt: 'Branding toko DAP, PYE AND MYE CELL 2', w: 450, h: 800, fx: 0.438, fy: 0.42 },
      ] },
      { label: 'toko foto copy', regions: ["DKI Jakarta"], photos: [
        { k: 'g0304', alt: 'Branding toko DAP, toko foto copy', w: 450, h: 800, fx: 0.545, fy: 0.439, region: 'DKI Jakarta', evidence: 'Banner FOTO COPY FAMILY 88: "Jl. Mangga Besar II No. 4"' },
        { k: 'g0305', alt: 'Branding toko DAP, toko foto copy', w: 450, h: 800, fx: 0.547, fy: 0.467, region: 'DKI Jakarta', evidence: 'Banner FOTO COPY FAMILY 88: "Jl. Mangga Besar II No. 4"' },
        { k: 'g0306', alt: 'Branding toko DAP, toko foto copy', w: 450, h: 800, fx: 0.534, fy: 0.424, region: 'DKI Jakarta', evidence: 'Banner FOTO COPY FAMILY 88: "Jl. Mangga Besar II No. 4"' },
        { k: 'g0307', alt: 'Branding toko DAP, toko foto copy', w: 450, h: 800, fx: 0.527, fy: 0.4, region: 'DKI Jakarta', evidence: 'Banner FOTO COPY FAMILY 88: "Jl. Mangga Besar II No. 4"' },
      ] },
      { label: 'MDF CELLULAR', regions: [], photos: [
        { k: 'g0380', alt: 'Papan nama DAP, MDF CELLULAR', w: 800, h: 450, fx: 0.497, fy: 0.458 },
        { k: 'g0381', alt: 'Branding toko DAP, MDF CELLULAR', w: 600, h: 800, fx: 0.458, fy: 0.585 },
        { k: 'g0382', alt: 'Branding toko DAP, MDF CELLULAR', w: 600, h: 800, fx: 0.427, fy: 0.593 },
        { k: 'g0383', alt: 'Branding toko DAP, MDF CELLULAR', w: 800, h: 600, fx: 0.507, fy: 0.703 },
      ] },
      { label: 'MY MOON CELL', regions: [], photos: [
        { k: 'g0033', alt: 'Neon box kotak DAP, MY MOON CELL', w: 450, h: 800, fx: 0.512, fy: 0.488 },
        { k: 'g0034', alt: 'Neon box kotak DAP, MY MOON CELL', w: 450, h: 800, fx: 0.574, fy: 0.56 },
        { k: 'g0036', alt: 'Neon box kotak DAP, MY MOON CELL', w: 450, h: 800, fx: 0.524, fy: 0.524 },
      ] },
      { label: 'ARJUNA CELL', regions: [], photos: [
        { k: 'g0039', alt: 'Branding toko DAP, ARJUNA CELL', w: 800, h: 450, fx: 0.47, fy: 0.481 },
        { k: 'g0040', alt: 'Branding toko DAP, ARJUNA CELL', w: 450, h: 800, fx: 0.512, fy: 0.391 },
        { k: 'g0041', alt: 'Branding toko DAP, ARJUNA CELL', w: 450, h: 800, fx: 0.475, fy: 0.41 },
      ] },
      { label: 'NUFUS CELL 2', regions: [], photos: [
        { k: 'g0082', alt: 'Neon box kotak DAP, NUFUS CELL 2', w: 450, h: 800, fx: 0.388, fy: 0.285 },
        { k: 'g0083', alt: 'Neon box kotak DAP, NUFUS CELL 2', w: 450, h: 800, fx: 0.309, fy: 0.363 },
        { k: 'g0086', alt: 'Neon box kotak DAP, NUFUS CELL 2', w: 450, h: 800, fx: 0.56, fy: 0.201 },
      ] },
      { label: 'AZLIA CELL', regions: [], photos: [
        { k: 'g0101', alt: 'Branding toko DAP, AZLIA CELL', w: 800, h: 600, fx: 0.527, fy: 0.588 },
        { k: 'g0102', alt: 'Branding toko DAP, AZLIA CELL', w: 800, h: 600, fx: 0.441, fy: 0.576 },
        { k: 'g0103', alt: 'Branding toko DAP, AZLIA CELL', w: 800, h: 600, fx: 0.484, fy: 0.553 },
      ] },
      { label: 'ZEA CELL', regions: [], photos: [
        { k: 'g0112', alt: 'Branding toko DAP, ZEA CELL', w: 800, h: 450, fx: 0.525, fy: 0.595 },
        { k: 'g0113', alt: 'Branding toko DAP, ZEA CELL', w: 800, h: 450, fx: 0.54, fy: 0.614 },
        { k: 'g0114', alt: 'Branding toko DAP, ZEA CELL', w: 800, h: 450, fx: 0.501, fy: 0.639 },
      ] },
      { label: 'MEDIA CELL', regions: [], photos: [
        { k: 'g0174', alt: 'Neon box kotak DAP, MEDIA CELL', w: 375, h: 800, fx: 0.42, fy: 0.398 },
        { k: 'g0172', alt: 'Neon box kotak DAP, MEDIA CELL', w: 450, h: 800, fx: 0.387, fy: 0.464 },
        { k: 'g0173', alt: 'Neon box kotak DAP, MEDIA CELL', w: 375, h: 800, fx: 0.605, fy: 0.422 },
      ] },
      { label: 'fascia toko HP', regions: [], photos: [
        { k: 'g0191', alt: 'Branding toko DAP, fascia toko HP', w: 450, h: 800, fx: 0.551, fy: 0.381 },
        { k: 'g0193', alt: 'Branding toko DAP, fascia toko HP', w: 800, h: 375, fx: 0.427, fy: 0.454 },
        { k: 'g0194', alt: 'Branding toko DAP, fascia toko HP', w: 800, h: 375, fx: 0.494, fy: 0.43 },
      ] },
      { label: 'FULL CELL', regions: [], photos: [
        { k: 'g0222', alt: 'Branding toko DAP, FULL CELL', w: 800, h: 600, fx: 0.421, fy: 0.689 },
        { k: 'g0223', alt: 'Branding toko DAP, FULL CELL', w: 800, h: 600, fx: 0.437, fy: 0.637 },
        { k: 'g0221', alt: 'Branding toko DAP, FULL CELL', w: 800, h: 600, fx: 0.437, fy: 0.661 },
      ] },
      { label: 'FS SERVER', regions: [], photos: [
        { k: 'g0227', alt: 'Neon box kotak DAP, FS SERVER', w: 600, h: 800, fx: 0.494, fy: 0.402 },
        { k: 'g0228', alt: 'Branding toko DAP, FS SERVER', w: 600, h: 800, fx: 0.51, fy: 0.538 },
        { k: 'g0229', alt: 'Neon box kotak DAP, FS SERVER', w: 600, h: 800, fx: 0.539, fy: 0.596 },
      ] },
      { label: 'BIKHAY CELL', regions: [], photos: [
        { k: 'g0313', alt: 'Branding toko DAP, BIKHAY CELL', w: 800, h: 600, fx: 0.493, fy: 0.547 },
        { k: 'g0315', alt: 'Branding toko DAP, BIKHAY CELL', w: 800, h: 600, fx: 0.519, fy: 0.588 },
        { k: 'g0314', alt: 'Branding toko DAP, BIKHAY CELL', w: 800, h: 600, fx: 0.516, fy: 0.645 },
      ] },
      { label: 'Papan tiang DAP', regions: [], photos: [
        { k: 'g0371', alt: 'Standing sign DAP, Papan tiang DAP', w: 450, h: 800, fx: 0.491, fy: 0.41 },
        { k: 'g0369', alt: 'Standing sign DAP, Papan tiang DAP', w: 600, h: 800, fx: 0.445, fy: 0.543 },
        { k: 'g0370', alt: 'Standing sign DAP, Papan tiang DAP', w: 600, h: 800, fx: 0.542, fy: 0.399 },
      ] },
      { label: 'MONOX CELL', regions: [], photos: [
        { k: 'g0414', alt: 'Branding toko DAP, MONOX CELL', w: 800, h: 450, fx: 0.431, fy: 0.459 },
        { k: 'g0415', alt: 'Branding toko DAP, MONOX CELL', w: 800, h: 450, fx: 0.567, fy: 0.452 },
        { k: 'g0503', alt: 'Branding toko DAP, MONOX CELL', w: 600, h: 800, fx: 0.42, fy: 0.577 },
      ] },
      { label: 'Display interior DAP', regions: [], photos: [
        { k: 'g0416', alt: 'Neon box kotak DAP, Display interior DAP', w: 800, h: 450, fx: 0.496, fy: 0.641 },
        { k: 'g0417', alt: 'Neon box kotak DAP, Display interior DAP', w: 800, h: 450, fx: 0.457, fy: 0.606 },
        { k: 'g0418', alt: 'Neon box kotak DAP, Display interior DAP', w: 800, h: 450, fx: 0.534, fy: 0.586 },
      ] },
      { label: 'toko HP papan SERVICE', regions: [], photos: [
        { k: 'g0022', alt: 'Branding toko DAP, toko HP papan SERVICE', w: 450, h: 800, fx: 0.49, fy: 0.502 },
        { k: 'g0028', alt: 'Branding toko DAP, toko HP papan SERVICE', w: 450, h: 800, fx: 0.477, fy: 0.518 },
      ] },
      { label: 'ONE CELLULAR', regions: [], photos: [
        { k: 'g0023', alt: 'Branding toko DAP, ONE CELLULAR', w: 450, h: 800, fx: 0.534, fy: 0.404 },
        { k: 'g0024', alt: 'Branding toko DAP, ONE CELLULAR', w: 450, h: 800, fx: 0.469, fy: 0.448 },
      ] },
      { label: 'NEW CELL 2', regions: [], photos: [
        { k: 'g0025', alt: 'Neon box kotak DAP, NEW CELL 2', w: 450, h: 800, fx: 0.435, fy: 0.278 },
        { k: 'g0026', alt: 'Neon box kotak DAP, NEW CELL 2', w: 450, h: 800, fx: 0.446, fy: 0.644 },
      ] },
      { label: 'UBAY CELL', regions: [], photos: [
        { k: 'g0030', alt: 'Branding toko DAP, UBAY CELL', w: 450, h: 800, fx: 0.448, fy: 0.457 },
        { k: 'g0031', alt: 'Branding toko DAP, UBAY CELL', w: 450, h: 800, fx: 0.449, fy: 0.477 },
      ] },
      { label: 'neon box tiang toko HP', regions: [], photos: [
        { k: 'g0032', alt: 'Neon box kotak DAP, neon box tiang toko HP', w: 450, h: 800, fx: 0.514, fy: 0.394 },
        { k: 'g0035', alt: 'Neon box kotak DAP, neon box tiang toko HP', w: 450, h: 800, fx: 0.436, fy: 0.355 },
      ] },
      { label: 'PRODATA ACC', regions: [], photos: [
        { k: 'g0037', alt: 'Branding toko DAP, PRODATA ACC', w: 450, h: 800, fx: 0.537, fy: 0.559 },
        { k: 'g0038', alt: 'Papan nama DAP, PRODATA ACC', w: 450, h: 800, fx: 0.469, fy: 0.493 },
      ] },
      { label: 'NAZMA CELL', regions: [], photos: [
        { k: 'g0055', alt: 'Neon box kotak DAP, NAZMA CELL', w: 450, h: 800, fx: 0.584, fy: 0.45 },
        { k: 'g0056', alt: 'Neon box kotak DAP, NAZMA CELL', w: 800, h: 800, fx: 0.52, fy: 0.52 },
      ] },
      { label: 'IMAL CELL', regions: [], photos: [
        { k: 'g0087', alt: 'Neon box kotak DAP, IMAL CELL', w: 450, h: 800, fx: 0.491, fy: 0.462 },
        { k: 'g0090', alt: 'Neon box kotak DAP, IMAL CELL', w: 450, h: 800, fx: 0.423, fy: 0.434 },
      ] },
      { label: 'HAYATI CELL', regions: [], photos: [
        { k: 'g0092', alt: 'Neon box kotak DAP, HAYATI CELL', w: 450, h: 800, fx: 0.53, fy: 0.436 },
        { k: 'g0135', alt: 'Neon box kotak DAP, HAYATI CELL', w: 800, h: 450, fx: 0.515, fy: 0.447 },
      ] },
      { label: 'MM ZAYYAN CELLULAR', regions: [], photos: [
        { k: 'g0094', alt: 'Neon box kotak DAP, MM ZAYYAN CELLULAR', w: 800, h: 450, fx: 0.426, fy: 0.454 },
        { k: 'g0152', alt: 'Neon box kotak DAP, MM ZAYYAN CELLULAR', w: 450, h: 800, fx: 0.62, fy: 0.598 },
      ] },
      { label: 'ADITYA CELL', regions: [], photos: [
        { k: 'g0111', alt: 'Neon box kotak DAP, ADITYA CELL', w: 800, h: 450, fx: 0.544, fy: 0.53 },
        { k: 'g0157', alt: 'Neon box kotak DAP, ADITYA CELL', w: 450, h: 800, fx: 0.442, fy: 0.405 },
      ] },
      { label: 'ONEDATTA CELL', regions: [], photos: [
        { k: 'g0119', alt: 'Branding toko DAP, ONEDATTA CELL', w: 800, h: 450, fx: 0.541, fy: 0.496 },
        { k: 'g0120', alt: 'Branding toko DAP, ONEDATTA CELL', w: 800, h: 450, fx: 0.481, fy: 0.489 },
      ] },
      { label: 'CITRA CELL ROROTAN', regions: ["DKI Jakarta"], photos: [
        { k: 'g0309', alt: 'Branding toko DAP, CITRA CELL ROROTAN', w: 800, h: 600, fx: 0.572, fy: 0.324, region: 'DKI Jakarta', evidence: 'teks foto: "...DAP | CITRA CELL ROROTAN | Fascia DAP CITRA CELL ROROT..."' },
        { k: 'g0310', alt: 'Branding toko DAP, CITRA CELL ROROTAN', w: 800, h: 600, fx: 0.469, fy: 0.498, region: 'DKI Jakarta', evidence: 'teks foto: "...DAP | CITRA CELL ROROTAN | Toko DAP terlihat dari jala..."' },
      ] },
      { label: 'APHUNK DATA', regions: [], photos: [
        { k: 'g0027', alt: 'Branding toko DAP, APHUNK DATA', w: 800, h: 450, fx: 0.543, fy: 0.482 },
      ] },
      { label: 'neon box tiang pemasangan malam', regions: [], photos: [
        { k: 'g0052', alt: 'Neon box kotak DAP, neon box tiang pemasangan malam', w: 450, h: 800, fx: 0.413, fy: 0.557 },
      ] },
      { label: 'CONNES CELL', regions: [], photos: [
        { k: 'g0053', alt: 'Neon box kotak DAP, CONNES CELL', w: 450, h: 800, fx: 0.619, fy: 0.512 },
      ] },
      { label: 'SAUNG AKSESORIS', regions: [], photos: [
        { k: 'g0063', alt: 'Neon box kotak DAP, SAUNG AKSESORIS', w: 800, h: 800, fx: 0.436, fy: 0.51 },
      ] },
      { label: 'ARIFLA CELLULAR', regions: [], photos: [
        { k: 'g0081', alt: 'Neon box kotak DAP, ARIFLA CELLULAR', w: 450, h: 800, fx: 0.368, fy: 0.488 },
      ] },
      { label: 'NUFUS CELL 1', regions: [], photos: [
        { k: 'g0085', alt: 'Neon box kotak DAP, NUFUS CELL 1', w: 450, h: 800, fx: 0.389, fy: 0.154 },
        { k: 'g0088', alt: 'Neon box DAP, NUFUS CELL 1', w: 450, h: 800, fx: 0.491, fy: 0.226 },
      ] },
      { label: 'AZKA 21 CELL; GRIYA DATA', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0091', alt: 'Neon box kotak DAP, AZKA 21 CELL; GRIYA DATA', w: 800, h: 450, fx: 0.465, fy: 0.461, region: 'Kabupaten Serang', evidence: 'AZKA 21 CELL - Jl. Raya Warunggunung Panunggulan, Tunjungteja, Serang - Banten' },
      ] },
      { label: 'BINTANG CELL', regions: [], photos: [
        { k: 'g0093', alt: 'Neon box kotak DAP, BINTANG CELL', w: 450, h: 800, fx: 0.571, fy: 0.396 },
      ] },
      { label: 'AFDAL CELL; SOFYAN CELL', regions: [], photos: [
        { k: 'g0095', alt: 'Neon box kotak DAP, AFDAL CELL; SOFYAN CELL', w: 800, h: 450, fx: 0.48, fy: 0.483 },
      ] },
      { label: 'BINTANG CELL; MM ZAYYAN CELLULAR', regions: [], photos: [
        { k: 'g0108', alt: 'Neon box kotak DAP, BINTANG CELL; MM ZAYYAN CELLULAR', w: 800, h: 450, fx: 0.479, fy: 0.459 },
      ] },
      { label: 'ARDAN CELL', regions: [], photos: [
        { k: 'g0109', alt: 'Neon box kotak DAP, ARDAN CELL', w: 450, h: 800, fx: 0.48, fy: 0.464 },
      ] },
      { label: 'PUTRA PUTRI CELL', regions: [], photos: [
        { k: 'g0126', alt: 'Neon box kotak DAP, PUTRA PUTRI CELL', w: 800, h: 450, fx: 0.463, fy: 0.468 },
      ] },
      { label: 'AZKA 21 CELL', regions: [], photos: [
        { k: 'g0131', alt: 'Neon box kotak DAP, AZKA 21 CELL', w: 450, h: 800, fx: 0.424, fy: 0.701 },
      ] },
      { label: 'pengangkutan tiang neon box', regions: [], photos: [
        { k: 'g0134', alt: 'Neon box kotak DAP, pengangkutan tiang neon box', w: 800, h: 450, fx: 0.542, fy: 0.476 },
      ] },
      { label: 'pemasangan tiang neon box', regions: [], photos: [
        { k: 'g0137', alt: 'Neon box kotak DAP, pemasangan tiang neon box', w: 800, h: 450, fx: 0.483, fy: 0.577 },
      ] },
      { label: 'AYSAL CELL', regions: [], photos: [
        { k: 'g0155', alt: 'Neon box kotak DAP, AYSAL CELL', w: 450, h: 800, fx: 0.418, fy: 0.631 },
      ] },
      { label: 'DEWS CELL', regions: [], photos: [
        { k: 'g0192', alt: 'Branding toko DAP, DEWS CELL', w: 800, h: 375, fx: 0.462, fy: 0.427 },
      ] },
      { label: 'panel vertikal toko HP', regions: [], photos: [
        { k: 'g0197', alt: 'Neon box kotak DAP, panel vertikal toko HP', w: 450, h: 800, fx: 0.544, fy: 0.637 },
      ] },
      { label: 'MASTER SALDO', regions: [], photos: [
        { k: 'g0220', alt: 'Neon box kotak DAP, MASTER SALDO', w: 800, h: 450, fx: 0.557, fy: 0.524 },
      ] },
      { label: '86 CELL', regions: [], photos: [
        { k: 'g0230', alt: 'Neon box kotak DAP, 86 CELL', w: 600, h: 800, fx: 0.594, fy: 0.519 },
      ] },
      { label: 'PRODATA AKSESORIS', regions: [], photos: [
        { k: 'g0238', alt: 'Branding toko DAP, PRODATA AKSESORIS', w: 800, h: 600, fx: 0.528, fy: 0.556 },
      ] },
      { label: 'FM 86 CELL', regions: [], photos: [
        { k: 'g0260', alt: 'Neon box kotak DAP, FM 86 CELL', w: 800, h: 450, fx: 0.584, fy: 0.544 },
      ] },
      { label: 'ZAHIRA CELL', regions: [], photos: [
        { k: 'g0261', alt: 'Neon box kotak DAP, ZAHIRA CELL', w: 800, h: 450, fx: 0.538, fy: 0.61 },
      ] },
      { label: 'panel toko HP', regions: [], photos: [
        { k: 'g0262', alt: 'Neon box kotak DAP, panel toko HP', w: 800, h: 450, fx: 0.424, fy: 0.565 },
      ] },
      { label: 'EKA CELL', regions: [], photos: [
        { k: 'g0281', alt: 'Neon box kotak DAP, EKA CELL', w: 600, h: 800, fx: 0.507, fy: 0.698 },
      ] },
      { label: 'AZKIA CELL', regions: [], photos: [
        { k: 'g0317', alt: 'Branding toko DAP, AZKIA CELL', w: 800, h: 600, fx: 0.499, fy: 0.58 },
      ] },
      { label: 'Interior toko DAP', regions: [], photos: [
        { k: 'g0419', alt: 'Branding toko DAP, Interior toko DAP', w: 800, h: 450, fx: 0.448, fy: 0.57 },
      ] },
      { label: 'Agen BRILink Ade Ijun Juana', regions: [], photos: [
        { k: 'g0592', alt: 'Neon box kotak DAP, Agen BRILink Ade Ijun Juana', w: 800, h: 451, fx: 0.401, fy: 0.419 },
      ] },
      { label: 'Neon box DAP toko Saung', regions: [], photos: [
        { k: 'g0593', alt: 'Neon box kotak DAP, Neon box DAP toko Saung', w: 800, h: 451, fx: 0.545, fy: 0.424 },
      ] },
      { label: 'Neon box DAP Saung dan Connect Cell', regions: [], photos: [
        { k: 'g0594', alt: 'Neon box kotak DAP, Neon box DAP Saung dan Connect Cell', w: 800, h: 451, fx: 0.418, fy: 0.426 },
      ] },
      { label: 'SAHABAT CELL', regions: [], photos: [
        { k: 'g0598', alt: 'Neon box kotak DAP, SAHABAT CELL', w: 800, h: 451, fx: 0.505, fy: 0.504 },
      ] },
      { label: 'FATIH CELL', regions: [], photos: [
        { k: 'g0638', alt: 'Branding toko DAP, FATIH CELL', w: 800, h: 451, fx: 0.413, fy: 0.463 },
      ] },
      { label: 'fasad toko HP malam', regions: [], photos: [
        { k: 'g0125', alt: 'Branding toko DAP, fasad toko HP malam', w: 450, h: 800, fx: 0.423, fy: 0.522 },
      ] },
      { label: 'Neon box tiang hijau', regions: [], photos: [
        { k: 'g0410', alt: 'Neon box DAP, Neon box tiang hijau', w: 800, h: 450, fx: 0.414, fy: 0.621 },
      ] },
      { label: 'Deretan toko malam hari dengan neon box', regions: [], photos: [
        { k: 'g0637', alt: 'Branding toko DAP, Deretan toko malam hari dengan neon box', w: 451, h: 800, fx: 0.467, fy: 0.605 },
      ] },
      { label: 'neon box tiang malam', regions: [], photos: [
        { k: 'g0089', alt: 'Neon box DAP, neon box tiang malam', w: 450, h: 800, fx: 0.404, fy: 0.308 },
      ] },
      { label: 'neon box tiang di lahan kosong', regions: [], photos: [
        { k: 'g0127', alt: 'Neon box DAP, neon box tiang di lahan kosong', w: 450, h: 800, fx: 0.459, fy: 0.569 },
      ] },
      { label: 'neon box kios malam', regions: [], photos: [
        { k: 'g0130', alt: 'Neon box DAP, neon box kios malam', w: 375, h: 800, fx: 0.561, fy: 0.556 },
      ] },
      { label: 'neon box toko malam', regions: [], photos: [
        { k: 'g0156', alt: 'Neon box DAP, neon box toko malam', w: 450, h: 800, fx: 0.438, fy: 0.527 },
      ] },
      { label: 'papan tiang toko HP, nama toko tidak terbaca', regions: [], photos: [
        { k: 'g0278', alt: 'Neon box DAP, papan tiang toko HP, nama toko tidak terbaca', w: 600, h: 800, fx: 0.459, fy: 0.514 },
      ] },
      { label: 'Neon box hijau toko malam hari', regions: [], photos: [
        { k: 'g0636', alt: 'Neon box DAP, Neon box hijau toko malam hari', w: 451, h: 800, fx: 0.546, fy: 0.582 },
      ] },
    ],
  },
  {
    slug: 'artha-jaya', name: 'Artha Jaya', cat: 'Retail & Jaringan Toko', caseSlug: 'artha-jaya', photoCount: 159, jobCount: 54, regions: ["Banten", "Kabupaten Serang", "Kota Serang", "Lebak", "Pandeglang"],
    jobs: [
      { label: 'Billboard Artha Jaya malam hari', regions: ["Banten"], photos: [
        { k: 'g0556', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 800, h: 375, fx: 0.616, fy: 0.539 },
        { k: 'g0558', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 800, h: 375, fx: 0.48, fy: 0.485 },
        { k: 'g0600', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 451, h: 800, fx: 0.512, fy: 0.468, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0602', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 451, h: 800, fx: 0.425, fy: 0.346, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0603', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 451, h: 800, fx: 0.421, fy: 0.371, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0619', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 800, h: 451, fx: 0.512, fy: 0.566 },
        { k: 'g0620', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 451, h: 800, fx: 0.555, fy: 0.429 },
        { k: 'g0621', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 451, h: 800, fx: 0.452, fy: 0.399 },
        { k: 'g0622', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 451, h: 800, fx: 0.455, fy: 0.455 },
        { k: 'g0666', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 600, h: 800, fx: 0.377, fy: 0.514 },
        { k: 'g0667', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 600, h: 800, fx: 0.595, fy: 0.605 },
        { k: 'g0670', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 600, h: 800, fx: 0.585, fy: 0.541 },
        { k: 'g0688', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 600, h: 800, fx: 0.495, fy: 0.538 },
        { k: 'g0689', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 600, h: 800, fx: 0.406, fy: 0.483 },
        { k: 'g0692', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 600, h: 800, fx: 0.47, fy: 0.562 },
        { k: 'g0693', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari', w: 600, h: 800, fx: 0.547, fy: 0.574 },
      ] },
      { label: 'billboard toko', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0265', alt: 'Papan nama Artha Jaya, billboard toko', w: 800, h: 450, fx: 0.683, fy: 0.426 },
        { k: 'g0266', alt: 'Papan nama Artha Jaya, billboard toko', w: 800, h: 450, fx: 0.616, fy: 0.372 },
        { k: 'g0267', alt: 'Papan nama Artha Jaya, billboard toko', w: 800, h: 450, fx: 0.553, fy: 0.371 },
        { k: 'g0268', alt: 'Papan nama Artha Jaya, billboard toko', w: 800, h: 450, fx: 0.529, fy: 0.522 },
        { k: 'g0269', alt: 'Papan nama Artha Jaya, billboard toko', w: 800, h: 450, fx: 0.512, fy: 0.523 },
        { k: 'g0270', alt: 'Papan nama Artha Jaya, billboard toko', w: 360, h: 800, fx: 0.563, fy: 0.433, region: 'Kabupaten Serang', evidence: 'Panel ARTHA JAYA: "GN. PINANG - KRAMATWATU"' },
        { k: 'g0271', alt: 'Papan nama Artha Jaya, billboard toko', w: 360, h: 800, fx: 0.508, fy: 0.42, region: 'Kabupaten Serang', evidence: 'Panel ARTHA JAYA: "GN. PINANG - KRAMATWATU"' },
        { k: 'g0344', alt: 'Papan nama Artha Jaya, billboard toko', w: 450, h: 800, fx: 0.349, fy: 0.483 },
        { k: 'g0345', alt: 'Papan nama Artha Jaya, billboard toko', w: 450, h: 800, fx: 0.589, fy: 0.567 },
        { k: 'g0346', alt: 'Papan nama Artha Jaya, billboard toko', w: 450, h: 800, fx: 0.507, fy: 0.483 },
        { k: 'g0347', alt: 'Papan nama Artha Jaya, billboard toko', w: 450, h: 800, fx: 0.506, fy: 0.596 },
        { k: 'g0348', alt: 'Papan nama Artha Jaya, billboard toko', w: 450, h: 800, fx: 0.536, fy: 0.591 },
        { k: 'g0349', alt: 'Papan nama Artha Jaya, billboard toko', w: 450, h: 800, fx: 0.401, fy: 0.445 },
      ] },
      { label: 'Billboard tiang siang', regions: ["Kota Serang"], photos: [
        { k: 'g0731', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.407, fy: 0.373 },
        { k: 'g0732', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.387, fy: 0.382 },
        { k: 'g0733', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.421, fy: 0.43, region: 'Kota Serang', evidence: 'Jln. Ciwaru Raya Serang, Banten' },
        { k: 'g0734', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.417, fy: 0.537 },
        { k: 'g0832', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.551, fy: 0.399 },
        { k: 'g0833', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.519, fy: 0.446 },
        { k: 'g0834', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.36, fy: 0.36, region: 'Kota Serang', evidence: 'Jln. Ciwaru Raya Serang - Banten' },
        { k: 'g0835', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.353, fy: 0.489 },
        { k: 'g0836', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.345, fy: 0.441 },
        { k: 'g0844', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.374, fy: 0.436 },
        { k: 'g0845', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.363, fy: 0.377 },
        { k: 'g0885', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.443, fy: 0.458 },
        { k: 'g0886', alt: 'Totem Artha Jaya, Billboard tiang siang', w: 600, h: 800, fx: 0.37, fy: 0.493, region: 'Kota Serang', evidence: 'Jln. Ciwaru Raya Serang - Banten' },
      ] },
      { label: 'Billboard tiang malam', regions: [], photos: [
        { k: 'g0722', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.545, fy: 0.59 },
        { k: 'g0723', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.517, fy: 0.563 },
        { k: 'g0724', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.474, fy: 0.647 },
        { k: 'g0725', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.42, fy: 0.528 },
        { k: 'g0764', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.522, fy: 0.267 },
        { k: 'g0765', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.532, fy: 0.249 },
        { k: 'g0810', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.556, fy: 0.596 },
        { k: 'g0811', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.508, fy: 0.511 },
        { k: 'g0812', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.522, fy: 0.611 },
        { k: 'g0813', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.396, fy: 0.525 },
        { k: 'g0887', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.367, fy: 0.561 },
        { k: 'g0888', alt: 'Totem Artha Jaya, Billboard tiang malam', w: 600, h: 800, fx: 0.381, fy: 0.523 },
      ] },
      { label: 'Billboard Tebar Hadiah Langsung', regions: [], photos: [
        { k: 'g0390', alt: 'Papan nama Artha Jaya, Billboard Tebar Hadiah Langsung', w: 600, h: 800, fx: 0.448, fy: 0.541 },
        { k: 'g0391', alt: 'Papan nama Artha Jaya, Billboard Tebar Hadiah Langsung', w: 600, h: 800, fx: 0.476, fy: 0.462 },
        { k: 'g0392', alt: 'Papan nama Artha Jaya, Billboard Tebar Hadiah Langsung', w: 600, h: 800, fx: 0.442, fy: 0.467 },
        { k: 'g0393', alt: 'Papan nama Artha Jaya, Billboard Tebar Hadiah Langsung', w: 800, h: 600, fx: 0.496, fy: 0.47 },
        { k: 'g0394', alt: 'Papan nama Artha Jaya, Billboard Tebar Hadiah Langsung', w: 800, h: 600, fx: 0.37, fy: 0.533 },
        { k: 'g0395', alt: 'Papan nama Artha Jaya, Billboard Tebar Hadiah Langsung', w: 800, h: 600, fx: 0.528, fy: 0.449 },
        { k: 'g0396', alt: 'Papan nama Artha Jaya, Billboard Tebar Hadiah Langsung', w: 800, h: 600, fx: 0.436, fy: 0.444 },
        { k: 'g0398', alt: 'Papan nama Artha Jaya, Billboard Tebar Hadiah Langsung', w: 800, h: 600, fx: 0.486, fy: 0.515 },
        { k: 'g0397', alt: 'Papan nama Artha Jaya, Billboard Tebar Hadiah Langsung', w: 800, h: 600, fx: 0.617, fy: 0.528 },
      ] },
      { label: 'Billboard malam', regions: [], photos: [
        { k: 'g0474', alt: 'Papan nama Artha Jaya, Billboard malam', w: 800, h: 375, fx: 0.643, fy: 0.537 },
        { k: 'g0448', alt: 'Papan nama Artha Jaya, Billboard malam', w: 450, h: 800, fx: 0.448, fy: 0.479 },
        { k: 'g0449', alt: 'Papan nama Artha Jaya, Billboard malam', w: 450, h: 800, fx: 0.571, fy: 0.398 },
        { k: 'g0451', alt: 'Papan nama Artha Jaya, Billboard malam', w: 450, h: 800, fx: 0.563, fy: 0.456 },
        { k: 'g0472', alt: 'Papan nama Artha Jaya, Billboard malam', w: 800, h: 375, fx: 0.468, fy: 0.518 },
        { k: 'g0475', alt: 'Papan nama Artha Jaya, Billboard malam', w: 800, h: 375, fx: 0.419, fy: 0.526 },
        { k: 'g0501', alt: 'Papan nama Artha Jaya, Billboard malam', w: 800, h: 375, fx: 0.636, fy: 0.531 },
        { k: 'g0517', alt: 'Papan nama Artha Jaya, Billboard malam', w: 800, h: 375, fx: 0.456, fy: 0.441 },
        { k: 'g0518', alt: 'Papan nama Artha Jaya, Billboard malam', w: 800, h: 375, fx: 0.51, fy: 0.391 },
        { k: 'g0450', alt: 'Papan nama Artha Jaya, Billboard malam', w: 450, h: 800, fx: 0.435, fy: 0.49 },
        { k: 'g0473', alt: 'Papan nama Artha Jaya, Billboard malam', w: 800, h: 375, fx: 0.539, fy: 0.737 },
        { k: 'g0502', alt: 'Papan nama Artha Jaya, Billboard malam', w: 800, h: 375, fx: 0.48, fy: 0.389 },
      ] },
      { label: 'Billboard tiang promo 8.88', regions: [], photos: [
        { k: 'g0861', alt: 'Totem Artha Jaya, Billboard tiang promo 8.88', w: 600, h: 800, fx: 0.352, fy: 0.435 },
        { k: 'g0862', alt: 'Totem Artha Jaya, Billboard tiang promo 8.88', w: 600, h: 800, fx: 0.429, fy: 0.554 },
        { k: 'g0863', alt: 'Totem Artha Jaya, Billboard tiang promo 8.88', w: 600, h: 800, fx: 0.521, fy: 0.522 },
        { k: 'g0864', alt: 'Totem Artha Jaya, Billboard tiang promo 8.88', w: 600, h: 800, fx: 0.458, fy: 0.471 },
        { k: 'g0865', alt: 'Totem Artha Jaya, Billboard tiang promo 8.88', w: 600, h: 800, fx: 0.385, fy: 0.424 },
        { k: 'g0867', alt: 'Totem Artha Jaya, Billboard tiang promo 8.88', w: 600, h: 800, fx: 0.396, fy: 0.555 },
      ] },
      { label: 'Billboard Berkah Ramadan', regions: [], photos: [
        { k: 'g0432', alt: 'Papan nama Artha Jaya, Billboard Berkah Ramadan', w: 800, h: 450, fx: 0.406, fy: 0.496 },
        { k: 'g0433', alt: 'Papan nama Artha Jaya, Billboard Berkah Ramadan', w: 600, h: 800, fx: 0.358, fy: 0.398 },
        { k: 'g0434', alt: 'Papan nama Artha Jaya, Billboard Berkah Ramadan', w: 600, h: 800, fx: 0.462, fy: 0.331 },
        { k: 'g0435', alt: 'Papan nama Artha Jaya, Billboard Berkah Ramadan', w: 450, h: 800, fx: 0.494, fy: 0.426 },
        { k: 'g0436', alt: 'Papan nama Artha Jaya, Billboard Berkah Ramadan', w: 450, h: 800, fx: 0.446, fy: 0.265 },
      ] },
      { label: 'Billboard Ramadan 28', regions: [], photos: [
        { k: 'g0426', alt: 'Papan nama Artha Jaya, Billboard Ramadan 28', w: 600, h: 800, fx: 0.448, fy: 0.381 },
        { k: 'g0425', alt: 'Papan nama Artha Jaya, Billboard Ramadan 28', w: 600, h: 800, fx: 0.5, fy: 0.344 },
        { k: 'g0427', alt: 'Papan nama Artha Jaya, Billboard Ramadan 28', w: 600, h: 800, fx: 0.518, fy: 0.389 },
      ] },
      { label: 'Billboard Artha Jaya di tiang', regions: [], photos: [
        { k: 'g0579', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya di tiang', w: 800, h: 375, fx: 0.424, fy: 0.526 },
        { k: 'g0580', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya di tiang', w: 800, h: 375, fx: 0.36, fy: 0.473 },
        { k: 'g0581', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya di tiang', w: 800, h: 375, fx: 0.672, fy: 0.518 },
      ] },
      { label: 'Billboard tiang SUDAH DIBUKA', regions: [], photos: [
        { k: 'g0875', alt: 'Totem Artha Jaya, Billboard tiang SUDAH DIBUKA', w: 600, h: 800, fx: 0.484, fy: 0.491 },
        { k: 'g0876', alt: 'Totem Artha Jaya, Billboard tiang SUDAH DIBUKA', w: 600, h: 800, fx: 0.459, fy: 0.494 },
        { k: 'g0877', alt: 'Totem Artha Jaya, Billboard tiang SUDAH DIBUKA', w: 600, h: 800, fx: 0.453, fy: 0.515 },
      ] },
      { label: 'Billboard promo 50.11', regions: [], photos: [
        { k: 'g0367', alt: 'Papan nama Artha Jaya, Billboard promo 50.11', w: 800, h: 600, fx: 0.419, fy: 0.556 },
        { k: 'g0368', alt: 'Papan nama Artha Jaya, Billboard promo 50.11', w: 800, h: 600, fx: 0.556, fy: 0.47 },
      ] },
      { label: 'Billboard malam promo', regions: [], photos: [
        { k: 'g0379', alt: 'Papan nama Artha Jaya, Billboard malam promo', w: 800, h: 600, fx: 0.574, fy: 0.483 },
        { k: 'g0378', alt: 'Papan nama Artha Jaya, Billboard malam promo', w: 800, h: 600, fx: 0.607, fy: 0.689 },
      ] },
      { label: 'Billboard Gratis Ongkir', regions: [], photos: [
        { k: 'g0493', alt: 'Papan nama Artha Jaya, Billboard Gratis Ongkir', w: 800, h: 375, fx: 0.503, fy: 0.639 },
        { k: 'g0494', alt: 'Papan nama Artha Jaya, Billboard Gratis Ongkir', w: 800, h: 375, fx: 0.689, fy: 0.656 },
      ] },
      { label: 'Billboard Festival Cat', regions: [], photos: [
        { k: 'g0516', alt: 'Papan nama Artha Jaya, Billboard Festival Cat', w: 800, h: 375, fx: 0.495, fy: 0.571 },
        { k: 'g0515', alt: 'Papan nama Artha Jaya, Billboard Festival Cat', w: 800, h: 375, fx: 0.466, fy: 0.507 },
      ] },
      { label: 'Billboard Artha Jaya malam hari dari jauh', regions: [], photos: [
        { k: 'g0557', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari dari jauh', w: 800, h: 375, fx: 0.398, fy: 0.626 },
        { k: 'g0623', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari dari jauh', w: 451, h: 800, fx: 0.571, fy: 0.52 },
      ] },
      { label: 'Billboard Artha Jaya malam hari dekat', regions: ["Banten"], photos: [
        { k: 'g0601', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari dekat', w: 451, h: 800, fx: 0.501, fy: 0.496, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0669', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari dekat', w: 600, h: 800, fx: 0.445, fy: 0.366 },
      ] },
      { label: 'Billboard Artha Jaya siang hari', regions: ["Pandeglang"], photos: [
        { k: 'g0640', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya siang hari', w: 800, h: 451, fx: 0.506, fy: 0.54, region: 'Pandeglang', evidence: 'Green road sign: \'...lang 4,5 Km\', \'Kadubanen\', \'...bitung\'' },
        { k: 'g0641', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya siang hari', w: 451, h: 800, fx: 0.531, fy: 0.449 },
      ] },
      { label: 'Billboard Artha Jaya malam hari di jalan', regions: [], photos: [
        { k: 'g0668', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari di jalan', w: 600, h: 800, fx: 0.389, fy: 0.491 },
        { k: 'g0691', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari di jalan', w: 600, h: 800, fx: 0.407, fy: 0.56 },
      ] },
      { label: 'Billboard tiang senja', regions: [], photos: [
        { k: 'g0763', alt: 'Totem Artha Jaya, Billboard tiang senja', w: 600, h: 800, fx: 0.397, fy: 0.473 },
        { k: 'g0846', alt: 'Totem Artha Jaya, Billboard tiang senja', w: 600, h: 800, fx: 0.585, fy: 0.456 },
      ] },
      { label: 'billboard di atas gedung, tampak jauh', regions: [], photos: [
        { k: 'g0906', alt: 'Papan nama Artha Jaya, billboard di atas gedung, tampak jauh', w: 600, h: 800, fx: 0.494, fy: 0.437 },
        { k: 'g0907', alt: 'Papan nama Artha Jaya, billboard di atas gedung, tampak jauh', w: 600, h: 800, fx: 0.51, fy: 0.454 },
      ] },
      { label: 'billboard malam menyala', regions: [], photos: [
        { k: 'g0910', alt: 'Papan nama Artha Jaya, billboard malam menyala', w: 600, h: 800, fx: 0.444, fy: 0.539 },
        { k: 'g0911', alt: 'Papan nama Artha Jaya, billboard malam menyala', w: 600, h: 800, fx: 0.482, fy: 0.543 },
      ] },
      { label: 'deretan panel billboard di area konstruksi', regions: [], photos: [
        { k: 'g0915', alt: 'Papan nama Artha Jaya, deretan panel billboard di area konstruksi', w: 800, h: 600, fx: 0.44, fy: 0.565 },
        { k: 'g0916', alt: 'Papan nama Artha Jaya, deretan panel billboard di area konstruksi', w: 800, h: 600, fx: 0.529, fy: 0.393 },
      ] },
      { label: 'billboard di atas toko malam', regions: ["Banten"], photos: [
        { k: 'g0919', alt: 'Papan nama Artha Jaya, billboard di atas toko malam', w: 640, h: 800, fx: 0.435, fy: 0.334, region: 'Banten', evidence: 'Kita Sedulur BANTEN' },
        { k: 'g0918', alt: 'Papan nama Artha Jaya, billboard di atas toko malam', w: 640, h: 800, fx: 0.515, fy: 0.417, region: 'Banten', evidence: 'Kita Sedulur BANTEN' },
      ] },
      { label: 'Billboard Ramadan 98', regions: [], photos: [
        { k: 'g0424', alt: 'Papan nama Artha Jaya, Billboard Ramadan 98', w: 600, h: 800, fx: 0.458, fy: 0.426 },
      ] },
      { label: 'Banner Belanja Online', regions: [], photos: [
        { k: 'g0495', alt: 'Banner Artha Jaya, Banner Belanja Online', w: 800, h: 375, fx: 0.494, fy: 0.682 },
      ] },
      { label: 'Banner malam', regions: [], photos: [
        { k: 'g0496', alt: 'Banner Artha Jaya, Banner malam', w: 800, h: 375, fx: 0.591, fy: 0.573 },
      ] },
      { label: 'Billboard Artha Jaya Supermarket Bahan Bangunan', regions: [], photos: [
        { k: 'g0555', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya Supermarket Bahan Bangunan', w: 800, h: 375, fx: 0.506, fy: 0.341 },
      ] },
      { label: 'Billboard Artha Jaya saat senja', regions: [], photos: [
        { k: 'g0574', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya saat senja', w: 800, h: 375, fx: 0.467, fy: 0.713 },
      ] },
      { label: 'Billboard Artha Jaya Cuci Gudang', regions: [], photos: [
        { k: 'g0575', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya Cuci Gudang', w: 800, h: 375, fx: 0.517, fy: 0.486 },
      ] },
      { label: 'Papan Artha Jaya Supermarket Bahan Bangunan', regions: [], photos: [
        { k: 'g0578', alt: 'Papan nama Artha Jaya, Papan Artha Jaya Supermarket Bahan Bangunan', w: 800, h: 375, fx: 0.454, fy: 0.523 },
      ] },
      { label: 'Papan Artha Jaya malam hari', regions: [], photos: [
        { k: 'g0589', alt: 'Papan nama Artha Jaya, Papan Artha Jaya malam hari', w: 800, h: 451, fx: 0.442, fy: 0.492 },
      ] },
      { label: 'Papan tiang Artha Jaya malam hari', regions: [], photos: [
        { k: 'g0590', alt: 'Papan nama Artha Jaya, Papan tiang Artha Jaya malam hari', w: 451, h: 800, fx: 0.542, fy: 0.501 },
      ] },
      { label: 'Billboard Artha Jaya Banten malam hari', regions: ["Banten"], photos: [
        { k: 'g0599', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya Banten malam hari', w: 451, h: 800, fx: 0.536, fy: 0.443, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'Billboard Artha Jaya dari jalan malam hari', regions: [], photos: [
        { k: 'g0618', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya dari jalan malam hari', w: 451, h: 800, fx: 0.528, fy: 0.505 },
      ] },
      { label: 'Billboard Artha Jaya siang hari dari jauh', regions: [], photos: [
        { k: 'g0642', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya siang hari dari jauh', w: 451, h: 800, fx: 0.535, fy: 0.424 },
      ] },
      { label: 'Billboard Artha Jaya malam hari dari atas', regions: [], photos: [
        { k: 'g0690', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari dari atas', w: 600, h: 800, fx: 0.571, fy: 0.622 },
      ] },
      { label: 'Billboard Artha Jaya malam hari tampak samping', regions: [], photos: [
        { k: 'g0694', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam hari tampak samping', w: 600, h: 800, fx: 0.471, fy: 0.607 },
      ] },
      { label: 'Billboard tiang jauh', regions: [], photos: [
        { k: 'g0866', alt: 'Totem Artha Jaya, Billboard tiang jauh', w: 600, h: 800, fx: 0.431, fy: 0.542 },
      ] },
      { label: 'billboard tampak dari seberang jalan', regions: [], photos: [
        { k: 'g0908', alt: 'Papan nama Artha Jaya, billboard tampak dari seberang jalan', w: 600, h: 800, fx: 0.459, fy: 0.496 },
      ] },
      { label: 'billboard tiang \'24 60\'', regions: [], photos: [
        { k: 'g0909', alt: 'Papan nama Artha Jaya, billboard tiang \'24 60\'', w: 600, h: 800, fx: 0.409, fy: 0.393 },
      ] },
      { label: 'billboard tiang malam', regions: [], photos: [
        { k: 'g0913', alt: 'Papan nama Artha Jaya, billboard tiang malam', w: 600, h: 800, fx: 0.419, fy: 0.52 },
      ] },
      { label: 'billboard \'BANTEN 24 60\' dekat', regions: ["Banten"], photos: [
        { k: 'g0917', alt: 'Papan nama Artha Jaya, billboard \'BANTEN 24 60\' dekat', w: 640, h: 800, fx: 0.475, fy: 0.414, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'billboard \'24 60\' malam', regions: ["Banten"], photos: [
        { k: 'g0920', alt: 'Papan nama Artha Jaya, billboard \'24 60\' malam', w: 640, h: 800, fx: 0.425, fy: 0.327, region: 'Banten', evidence: 'Kita Sedulur BANTEN' },
      ] },
      { label: 'billboard malam, mobil di depan', regions: ["Banten"], photos: [
        { k: 'g0921', alt: 'Papan nama Artha Jaya, billboard malam, mobil di depan', w: 640, h: 800, fx: 0.546, fy: 0.357, region: 'Banten', evidence: 'Kita Sedulur BANTEN' },
      ] },
      { label: 'Billboard besar tampak samping', regions: [], photos: [
        { k: 'g0567', alt: 'Papan nama Artha Jaya, Billboard besar tampak samping', w: 600, h: 800, fx: 0.61, fy: 0.45 },
      ] },
      { label: 'Interior toko dekorasi 17-08-25', regions: ["Kota Serang"], photos: [
        { k: 'g0721', alt: 'Branding toko Artha Jaya, Interior toko dekorasi 17-08-25', w: 800, h: 600, fx: 0.475, fy: 0.639, region: 'Kota Serang' },
      ] },
      { label: 'banner toko malam', regions: [], photos: [
        { k: 'g0905', alt: 'Banner Artha Jaya, banner toko malam', w: 600, h: 800, fx: 0.412, fy: 0.338 },
      ] },
      { label: 'Billboard Artha Jaya malam berkabut', regions: [], photos: [
        { k: 'g0576', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam berkabut', w: 800, h: 375, fx: 0.415, fy: 0.537 },
        { k: 'g0577', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam berkabut', w: 800, h: 375, fx: 0.446, fy: 0.466 },
      ] },
      { label: 'Neon box tepi jalan malam hari', regions: ["Lebak"], photos: [
        { k: 'g0582', alt: 'Neon box Artha Jaya, Neon box tepi jalan malam hari', w: 375, h: 800, fx: 0.697, fy: 0.337, region: 'Lebak' },
      ] },
      { label: 'Billboard Artha Jaya malam sangat gelap', regions: [], photos: [
        { k: 'g0695', alt: 'Papan nama Artha Jaya, Billboard Artha Jaya malam sangat gelap', w: 600, h: 800, fx: 0.511, fy: 0.612 },
      ] },
      { label: 'Banner jalan malam', regions: ["Lebak"], photos: [
        { k: 'g0890', alt: 'Banner Artha Jaya, Banner jalan malam', w: 600, h: 800, fx: 0.584, fy: 0.549, region: 'Lebak' },
        { k: 'g0892', alt: 'Banner Artha Jaya, Banner jalan malam', w: 600, h: 800, fx: 0.441, fy: 0.467, region: 'Lebak' },
        { k: 'g0893', alt: 'Banner Artha Jaya, Banner jalan malam', w: 600, h: 800, fx: 0.332, fy: 0.518, region: 'Lebak' },
        { k: 'g0895', alt: 'Banner Artha Jaya, Banner jalan malam', w: 600, h: 800, fx: 0.453, fy: 0.503, region: 'Lebak' },
        { k: 'g0896', alt: 'Banner Artha Jaya, Banner jalan malam', w: 600, h: 800, fx: 0.469, fy: 0.489, region: 'Lebak' },
        { k: 'g0897', alt: 'Banner Artha Jaya, Banner jalan malam', w: 600, h: 800, fx: 0.432, fy: 0.563, region: 'Lebak' },
        { k: 'g0898', alt: 'Banner Artha Jaya, Banner jalan malam', w: 600, h: 800, fx: 0.363, fy: 0.457, region: 'Lebak' },
        { k: 'g0899', alt: 'Banner Artha Jaya, Banner jalan malam', w: 600, h: 800, fx: 0.404, fy: 0.472, region: 'Lebak' },
      ] },
      { label: 'banner vertikal tepi jalan malam', regions: ["Lebak"], photos: [
        { k: 'g0902', alt: 'Banner Artha Jaya, banner vertikal tepi jalan malam', w: 600, h: 800, fx: 0.392, fy: 0.608, region: 'Lebak' },
      ] },
      { label: 'billboard tampak jauh di ujung jalan malam', regions: [], photos: [
        { k: 'g0912', alt: 'Papan nama Artha Jaya, billboard tampak jauh di ujung jalan malam', w: 600, h: 800, fx: 0.549, fy: 0.48 },
      ] },
    ],
  },
  {
    slug: 'pengerjaan-lain-retail-jaringan-toko', name: 'Pengerjaan lain', cat: 'Retail & Jaringan Toko', photoCount: 5, jobCount: 5, regions: [],
    jobs: [
      { label: 'tiang hijau tanpa panel', regions: [], photos: [
        { k: 'g0231', alt: 'Neon box kotak, tiang hijau tanpa panel', w: 600, h: 800, fx: 0.483, fy: 0.619 },
      ] },
      { label: 'pemasangan huruf dinding biru', regions: [], photos: [
        { k: 'g0319', alt: 'Huruf timbul, pemasangan huruf dinding biru', w: 600, h: 800, fx: 0.398, fy: 0.472 },
      ] },
      { label: 'Deretan billboard lahan konstruksi', regions: [], photos: [
        { k: 'g0889', alt: 'Banner, Deretan billboard lahan konstruksi', w: 800, h: 600, fx: 0.482, fy: 0.372 },
      ] },
      { label: 'billboard hitam di atas toko ban', regions: [], photos: [
        { k: 'g1028', alt: 'Papan nama, billboard hitam di atas toko ban', w: 800, h: 800, fx: 0.467, fy: 0.267 },
      ] },
      { label: 'sign PAINT di bengkel', regions: [], photos: [
        { k: 'g1233', alt: 'Neon box kotak, sign PAINT di bengkel', w: 800, h: 600, fx: 0.456, fy: 0.457 },
      ] },
    ],
  },
  {
    slug: 'tiki', name: 'TIKI', cat: 'Retail & Jaringan Toko', caseSlug: 'tiki', photoCount: 10, jobCount: 6, regions: ["Lebak (Rangkasbitung)", "Pandeglang"],
    jobs: [
      { label: 'pemasangan neonbox TIKI', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1285', alt: 'Neon box kotak TIKI, pemasangan neonbox TIKI', w: 600, h: 800, fx: 0.427, fy: 0.67, region: 'Lebak (Rangkasbitung)', evidence: 'KANTOR TIKI MAJA, Permata Mutiara Maja ... D.23 Lebak' },
        { k: 'g1286', alt: 'Neon box kotak TIKI, pemasangan neonbox TIKI', w: 600, h: 800, fx: 0.397, fy: 0.7, region: 'Lebak (Rangkasbitung)', evidence: 'TIKI SUB CABANG MAJA, Permata Mutiara Maja Lebak Banten 42382' },
        { k: 'g1288', alt: 'Neon box kotak TIKI, pemasangan neonbox TIKI', w: 800, h: 600, fx: 0.673, fy: 0.546, region: 'Lebak (Rangkasbitung)', evidence: 'KANTOR TIKI MAJA, Permata Mutiara Maja Lebak Banten 42382' },
      ] },
      { label: 'neonbox TIKI', regions: [], photos: [
        { k: 'g1325', alt: 'Neon box kotak TIKI, neonbox TIKI', w: 800, h: 600, fx: 0.437, fy: 0.548 },
        { k: 'g1326', alt: 'Neon box kotak TIKI, neonbox TIKI', w: 800, h: 600, fx: 0.417, fy: 0.489 },
      ] },
      { label: 'Saketi', regions: ["Pandeglang"], photos: [
        { k: 'g1774', alt: 'Neon box kotak TIKI, Saketi', w: 800, h: 600, fx: 0.616, fy: 0.415, region: 'Pandeglang', evidence: 'TIKI SAKETI (Saketi, kecamatan di Kabupaten Pandeglang)' },
        { k: 'g1775', alt: 'Neon box kotak TIKI, Saketi', w: 800, h: 600, fx: 0.606, fy: 0.413, region: 'Pandeglang', evidence: 'TIKI SAKETI (Saketi, kecamatan di Kabupaten Pandeglang)' },
      ] },
      { label: 'panel TIKI', regions: [], photos: [
        { k: 'g0256', alt: 'Neon box kotak TIKI, panel TIKI', w: 800, h: 450, fx: 0.621, fy: 0.412 },
      ] },
      { label: 'gerai TIKI cabang', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1287', alt: 'Neon box kotak TIKI, gerai TIKI cabang', w: 600, h: 800, fx: 0.32, fy: 0.548, region: 'Lebak (Rangkasbitung)', evidence: 'TIKI CABANG MAJA, D.23 Permata Mutiara Maja Lebak Banten 42382' },
      ] },
      { label: 'Azalea Kedaton', regions: [], photos: [
        { k: 'g1719', alt: 'Neon box kotak TIKI, Azalea Kedaton', w: 800, h: 600, fx: 0.431, fy: 0.482 },
      ] },
    ],
  },
  {
    slug: 'luxco', name: 'LUXCO', cat: 'Retail & Jaringan Toko', caseSlug: 'luxco', photoCount: 8, jobCount: 2, regions: ["Cilegon", "Kabupaten Serang"],
    jobs: [
      { label: 'toko bangunan in-lite', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0336', alt: 'Papan nama LUXCO, toko bangunan in-lite', w: 600, h: 800, fx: 0.512, fy: 0.433 },
        { k: 'g0337', alt: 'Papan nama LUXCO, toko bangunan in-lite', w: 600, h: 800, fx: 0.526, fy: 0.426 },
        { k: 'g0339', alt: 'Papan nama LUXCO, toko bangunan in-lite', w: 600, h: 800, fx: 0.538, fy: 0.507, region: 'Kabupaten Serang', evidence: '"TOKO BMS ELECTRIC JL. RAYA WARINGIN KURUNG MARGATANI KRAMATWATU - SERANG"' },
        { k: 'g0338', alt: 'Papan nama LUXCO, toko bangunan in-lite', w: 600, h: 800, fx: 0.527, fy: 0.56 },
      ] },
      { label: 'toko bangunan', regions: ["Cilegon"], photos: [
        { k: 'g0342', alt: 'Papan nama LUXCO, toko bangunan', w: 600, h: 800, fx: 0.53, fy: 0.498, region: 'Cilegon', evidence: '"TOKO KIAN JAYA Jl. Panjaitan Kp. Muncul Cilegon"' },
        { k: 'g0343', alt: 'Papan nama LUXCO, toko bangunan', w: 600, h: 800, fx: 0.544, fy: 0.493, region: 'Cilegon', evidence: '"TOKO KIAN JAYA Jl. Panjaitan Kp. Muncul Cilegon"' },
        { k: 'g0340', alt: 'Papan nama LUXCO, toko bangunan', w: 600, h: 800, fx: 0.536, fy: 0.586, region: 'Cilegon', evidence: '"TOKO KIAN JAYA Jl. Panjaitan Kp. Muncul Cilegon"' },
        { k: 'g0341', alt: 'Papan nama LUXCO, toko bangunan', w: 600, h: 800, fx: 0.553, fy: 0.63, region: 'Cilegon', evidence: '"TOKO KIAN JAYA Jl. Panjaitan Kp. Muncul Cilegon"' },
      ] },
    ],
  },
  {
    slug: 'fdr', name: 'FDR', cat: 'Retail & Jaringan Toko', caseSlug: 'fdr', photoCount: 7, jobCount: 3, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'branding toko Pontang Jaya Motor', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1525', alt: 'Branding toko FDR, branding toko Pontang Jaya Motor', w: 800, h: 600, fx: 0.49, fy: 0.436, region: 'Kabupaten Serang', evidence: 'teks foto: "...FDR | branding toko Pontang Jaya Motor | tampak depan tok..."' },
        { k: 'g1523', alt: 'Branding toko FDR, branding toko Pontang Jaya Motor', w: 800, h: 600, fx: 0.449, fy: 0.437, region: 'Kabupaten Serang', evidence: 'teks foto: "...FDR | branding toko Pontang Jaya Motor | scaffolding di d..."' },
        { k: 'g1524', alt: 'Branding toko FDR, branding toko Pontang Jaya Motor', w: 800, h: 600, fx: 0.473, fy: 0.513, region: 'Kabupaten Serang', evidence: 'teks foto: "...FDR | branding toko Pontang Jaya Motor | pekerja memasang..."' },
      ] },
      { label: 'branding toko Estya Jaya Motor', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1551', alt: 'Branding toko FDR, branding toko Estya Jaya Motor', w: 800, h: 600, fx: 0.527, fy: 0.372, region: 'Kabupaten Serang', evidence: 'Esya Jaya Motor banner address: \'JL. RAYA KARANG BOLONG, KP. CIPARAY\' (Karang Bolong coast, Anyer/Cinangka, Kab. Serang)' },
        { k: 'g1549', alt: 'Branding toko FDR, branding toko Estya Jaya Motor', w: 800, h: 600, fx: 0.499, fy: 0.398, region: 'Kabupaten Serang', evidence: 'Esya Jaya Motor banner address: \'JL. RAYA KARANG BOLONG, KP. CIPARAY\' (Karang Bolong coast, Anyer/Cinangka, Kab. Serang)' },
        { k: 'g1550', alt: 'Branding toko FDR, branding toko Estya Jaya Motor', w: 800, h: 600, fx: 0.503, fy: 0.395, region: 'Kabupaten Serang', evidence: 'Esya Jaya Motor banner address: \'JL. RAYA KARANG BOLONG, KP. CIPARAY\' (Karang Bolong coast, Anyer/Cinangka, Kab. Serang)' },
      ] },
      { label: 'papan FDR Pontang Jaya Motor', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1522', alt: 'Papan nama FDR, papan FDR Pontang Jaya Motor', w: 800, h: 600, fx: 0.623, fy: 0.605, region: 'Kabupaten Serang', evidence: 'teks foto: "...FDR | papan FDR Pontang Jaya Motor | panel FDR bersan..."' },
      ] },
    ],
  },
  {
    slug: 'hannochs', name: 'Hannochs', cat: 'Retail & Jaringan Toko', caseSlug: 'hannochs', photoCount: 6, jobCount: 3, regions: ["DKI Jakarta"],
    jobs: [
      { label: 'branding kontainer', regions: [], photos: [
        { k: 'g0321', alt: 'Branding toko Hannochs, branding kontainer', w: 800, h: 600, fx: 0.518, fy: 0.512 },
        { k: 'g0322', alt: 'Branding toko Hannochs, branding kontainer', w: 800, h: 450, fx: 0.542, fy: 0.383 },
        { k: 'g0323', alt: 'Branding toko Hannochs, branding kontainer', w: 600, h: 800, fx: 0.554, fy: 0.342 },
        { k: 'g0324', alt: 'Branding toko Hannochs, branding kontainer', w: 600, h: 800, fx: 0.523, fy: 0.298 },
      ] },
      { label: 'branding toko', regions: ["DKI Jakarta"], photos: [
        { k: 'g0325', alt: 'Branding toko Hannochs', w: 800, h: 600, fx: 0.613, fy: 0.572, region: 'DKI Jakarta', evidence: 'teks foto: "...ng Irian, Serdang, Kemayoran, Jakarta Pusat..."' },
      ] },
      { label: 'branding gedung', regions: [], photos: [
        { k: 'g0326', alt: 'Branding toko Hannochs, branding gedung', w: 800, h: 600, fx: 0.565, fy: 0.431 },
      ] },
    ],
  },
  {
    slug: 'lotte-grosir', name: 'LOTTE Grosir', cat: 'Retail & Jaringan Toko', photoCount: 6, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box Toko Mitra Afra', regions: [], photos: [
        { k: 'g1556', alt: 'Neon box kotak LOTTE Grosir, neon box Toko Mitra Afra', w: 800, h: 600, fx: 0.512, fy: 0.493 },
        { k: 'g1558', alt: 'Neon box kotak LOTTE Grosir, neon box Toko Mitra Afra', w: 800, h: 600, fx: 0.508, fy: 0.276 },
        { k: 'g1560', alt: 'Neon box kotak LOTTE Grosir, neon box Toko Mitra Afra', w: 800, h: 600, fx: 0.507, fy: 0.547 },
        { k: 'g1555', alt: 'Neon box kotak LOTTE Grosir, neon box Toko Mitra Afra', w: 800, h: 600, fx: 0.583, fy: 0.666 },
        { k: 'g1557', alt: 'Neon box kotak LOTTE Grosir, neon box Toko Mitra Afra', w: 800, h: 600, fx: 0.465, fy: 0.422 },
        { k: 'g1559', alt: 'Neon box kotak LOTTE Grosir, neon box Toko Mitra Afra', w: 800, h: 600, fx: 0.499, fy: 0.514 },
      ] },
    ],
  },
  {
    slug: 'oi', name: 'Oi!', cat: 'Retail & Jaringan Toko', photoCount: 4, jobCount: 4, regions: [],
    jobs: [
      { label: 'pemasangan sign Oi! fasad', regions: [], photos: [
        { k: 'g1183', alt: 'Huruf timbul led Oi!, pemasangan sign Oi! fasad', w: 600, h: 800, fx: 0.587, fy: 0.503 },
      ] },
      { label: 'pemasangan sign Oi! malam', regions: [], photos: [
        { k: 'g1184', alt: 'Huruf timbul led Oi!, pemasangan sign Oi! malam', w: 600, h: 800, fx: 0.619, fy: 0.386 },
      ] },
      { label: 'sign Oi! terpasang malam', regions: [], photos: [
        { k: 'g1185', alt: 'Huruf timbul led Oi!, sign Oi! terpasang malam', w: 600, h: 800, fx: 0.574, fy: 0.396 },
      ] },
      { label: 'sign bulat Oi! dan Kinoidon di kendaraan angkut', regions: [], photos: [
        { k: 'g1259', alt: 'Neon box bulat Oi!, sign bulat Oi! dan Kinoidon di kendaraan angkut', w: 800, h: 600, fx: 0.544, fy: 0.583 },
      ] },
    ],
  },
  {
    slug: 'simon', name: 'Simon', cat: 'Retail & Jaringan Toko', photoCount: 6, jobCount: 1, regions: [],
    jobs: [
      { label: 'Toko Agam Listrik', regions: [], photos: [
        { k: 'g1754', alt: 'Neon box kotak Simon, Toko Agam Listrik', w: 800, h: 600, fx: 0.374, fy: 0.613 },
        { k: 'g1756', alt: 'Neon box kotak Simon, Toko Agam Listrik', w: 800, h: 600, fx: 0.411, fy: 0.444 },
        { k: 'g1752', alt: 'Neon box kotak Simon, Toko Agam Listrik', w: 800, h: 600, fx: 0.499, fy: 0.594 },
        { k: 'g1753', alt: 'Neon box kotak Simon, Toko Agam Listrik', w: 800, h: 600, fx: 0.469, fy: 0.537 },
        { k: 'g1755', alt: 'Neon box kotak Simon, Toko Agam Listrik', w: 600, h: 800, fx: 0.459, fy: 0.482 },
        { k: 'g1757', alt: 'Neon box kotak Simon, Toko Agam Listrik', w: 800, h: 600, fx: 0.408, fy: 0.415 },
      ] },
    ],
  },
  {
    slug: 'avant', name: 'AVANT', cat: 'Retail & Jaringan Toko', photoCount: 5, jobCount: 3, regions: [],
    jobs: [
      { label: 'Royal King Mebel malam', regions: [], photos: [
        { k: 'g0746', alt: 'Neon box kotak AVANT, Royal King Mebel malam', w: 600, h: 800, fx: 0.391, fy: 0.528 },
        { k: 'g0747', alt: 'Neon box kotak AVANT, Royal King Mebel malam', w: 600, h: 800, fx: 0.402, fy: 0.611 },
      ] },
      { label: 'Royal King Mebel siang', regions: [], photos: [
        { k: 'g0748', alt: 'Neon box kotak AVANT, Royal King Mebel siang', w: 600, h: 800, fx: 0.373, fy: 0.427 },
        { k: 'g0749', alt: 'Neon box kotak AVANT, Royal King Mebel siang', w: 600, h: 800, fx: 0.407, fy: 0.428 },
      ] },
      { label: 'neon box proyeksi deretan ruko', regions: [], photos: [
        { k: 'g0011', alt: 'Neon box AVANT, neon box proyeksi deretan ruko', w: 600, h: 800, fx: 0.579, fy: 0.699 },
      ] },
    ],
  },
  {
    slug: 'fitri-frozen-food', name: 'Fitri Frozen Food', cat: 'Retail & Jaringan Toko', photoCount: 5, jobCount: 4, regions: [],
    jobs: [
      { label: 'Toko Fitri Frozen Food', regions: [], photos: [
        { k: 'g0507', alt: 'Branding toko Fitri Frozen Food', w: 800, h: 450, fx: 0.543, fy: 0.663 },
        { k: 'g0508', alt: 'Branding toko Fitri Frozen Food', w: 800, h: 450, fx: 0.578, fy: 0.522 },
      ] },
      { label: 'Branding toko Fitri Frozen Food malam hari', regions: [], photos: [
        { k: 'g0709', alt: 'Branding toko Fitri Frozen Food, Branding toko Fitri Frozen Food malam hari', w: 800, h: 600, fx: 0.589, fy: 0.591 },
      ] },
      { label: 'Branding toko Fitri Frozen Food', regions: [], photos: [
        { k: 'g0710', alt: 'Branding toko Fitri Frozen Food', w: 800, h: 600, fx: 0.569, fy: 0.611 },
      ] },
      { label: 'Branding toko Fitri Frozen Food sudut lain', regions: [], photos: [
        { k: 'g0711', alt: 'Branding toko Fitri Frozen Food, Branding toko Fitri Frozen Food sudut lain', w: 800, h: 600, fx: 0.522, fy: 0.574 },
      ] },
    ],
  },
  {
    slug: 'jk-phone', name: 'JK Phone', cat: 'Retail & Jaringan Toko', photoCount: 5, jobCount: 5, regions: [],
    jobs: [
      { label: 'Logo JK Phone menyala di dinding toko', regions: [], photos: [
        { k: 'g0656', alt: 'Huruf timbul led JK Phone, Logo JK Phone menyala di dinding toko', w: 451, h: 800, fx: 0.431, fy: 0.486 },
      ] },
      { label: 'Logo JK Phone di dinding toko tampak lebar', regions: [], photos: [
        { k: 'g0657', alt: 'Huruf timbul led JK Phone, Logo JK Phone di dinding toko tampak lebar', w: 800, h: 451, fx: 0.451, fy: 0.56 },
      ] },
      { label: 'Interior toko JK Phone', regions: [], photos: [
        { k: 'g0658', alt: 'Huruf timbul led JK Phone, Interior toko JK Phone', w: 451, h: 800, fx: 0.614, fy: 0.635 },
      ] },
      { label: 'Interior toko JK Phone sudut lain', regions: [], photos: [
        { k: 'g0659', alt: 'Huruf timbul led JK Phone, Interior toko JK Phone sudut lain', w: 451, h: 800, fx: 0.581, fy: 0.641 },
      ] },
      { label: 'Interior toko JK Phone tampak panjang', regions: [], photos: [
        { k: 'g0660', alt: 'Huruf timbul led JK Phone, Interior toko JK Phone tampak panjang', w: 451, h: 800, fx: 0.528, fy: 0.6 },
      ] },
    ],
  },
  {
    slug: 'sense', name: 'Sense', cat: 'Retail & Jaringan Toko', photoCount: 5, jobCount: 5, regions: [],
    jobs: [
      { label: 'Neon box Sense di gedung malam hari', regions: [], photos: [
        { k: 'g0712', alt: 'Neon box kotak Sense, Neon box Sense di gedung malam hari', w: 600, h: 800, fx: 0.507, fy: 0.45 },
      ] },
      { label: 'Neon box Sense sudut lain', regions: [], photos: [
        { k: 'g0713', alt: 'Neon box kotak Sense, Neon box Sense sudut lain', w: 800, h: 600, fx: 0.432, fy: 0.529 },
      ] },
      { label: 'Neon box Sense dari jauh malam hari', regions: [], photos: [
        { k: 'g0714', alt: 'Neon box kotak Sense, Neon box Sense dari jauh malam hari', w: 600, h: 800, fx: 0.51, fy: 0.48 },
      ] },
      { label: 'Huruf LED Sense pink di fasad', regions: [], photos: [
        { k: 'g0715', alt: 'Huruf timbul led Sense, Huruf LED Sense pink di fasad', w: 600, h: 800, fx: 0.58, fy: 0.631 },
      ] },
      { label: 'Huruf LED Sense pink close-up', regions: [], photos: [
        { k: 'g0716', alt: 'Huruf timbul led Sense, Huruf LED Sense pink close-up', w: 600, h: 800, fx: 0.531, fy: 0.65 },
      ] },
    ],
  },
  {
    slug: 'solar-gard', name: 'Solar Gard', cat: 'Retail & Jaringan Toko', photoCount: 6, jobCount: 6, regions: [],
    jobs: [
      { label: 'Fasad Solar Gard', regions: [], photos: [
        { k: 'g0528', alt: 'Papan nama Solar Gard, Fasad Solar Gard', w: 450, h: 800, fx: 0.57, fy: 0.656 },
      ] },
      { label: 'Pemasangan papan nama toko', regions: [], photos: [
        { k: 'g0727', alt: 'Branding toko Solar Gard, Pemasangan papan nama toko', w: 600, h: 800, fx: 0.549, fy: 0.658 },
      ] },
      { label: 'Papan nama toko malam', regions: [], photos: [
        { k: 'g0728', alt: 'Neon box kotak Solar Gard, Papan nama toko malam', w: 600, h: 800, fx: 0.628, fy: 0.528 },
      ] },
      { label: 'Papan nama toko siang', regions: [], photos: [
        { k: 'g0729', alt: 'Neon box kotak Solar Gard, Papan nama toko siang', w: 600, h: 800, fx: 0.511, fy: 0.619 },
      ] },
      { label: 'Papan nama toko', regions: [], photos: [
        { k: 'g0730', alt: 'Neon box kotak Solar Gard, Papan nama toko', w: 600, h: 800, fx: 0.537, fy: 0.536 },
      ] },
      { label: 'Pemasangan signage interior', regions: [], photos: [
        { k: 'g0527', alt: 'Papan nama Solar Gard, Pemasangan signage interior', w: 450, h: 800, fx: 0.481, fy: 0.507 },
      ] },
    ],
  },
  {
    slug: 'tazbiya', name: 'TAZBIYA', cat: 'Retail & Jaringan Toko', photoCount: 7, jobCount: 5, regions: [],
    jobs: [
      { label: 'Logo dinding toko', regions: [], photos: [
        { k: 'g0814', alt: 'Huruf timbul led TAZBIYA, Logo dinding toko', w: 600, h: 800, fx: 0.608, fy: 0.608 },
        { k: 'g0815', alt: 'Huruf timbul led TAZBIYA, Logo dinding toko', w: 800, h: 600, fx: 0.522, fy: 0.43 },
      ] },
      { label: 'Interior toko dalam pengerjaan', regions: [], photos: [
        { k: 'g0817', alt: 'Huruf timbul led TAZBIYA, Interior toko dalam pengerjaan', w: 600, h: 800, fx: 0.481, fy: 0.575 },
        { k: 'g0818', alt: 'Huruf timbul led TAZBIYA, Interior toko dalam pengerjaan', w: 600, h: 800, fx: 0.426, fy: 0.552 },
      ] },
      { label: 'Pemasangan logo toko', regions: [], photos: [
        { k: 'g0816', alt: 'Huruf timbul led TAZBIYA, Pemasangan logo toko', w: 600, h: 800, fx: 0.53, fy: 0.512 },
      ] },
      { label: 'Huruf timbul emas di atas rolling door toko', regions: [], photos: [
        { k: 'g0552', alt: 'Huruf timbul TAZBIYA, Huruf timbul emas di atas rolling door toko', w: 800, h: 600, fx: 0.363, fy: 0.496 },
      ] },
      { label: 'Pemasangan signage toko di dalam mal', regions: [], photos: [
        { k: 'g0553', alt: 'Huruf timbul TAZBIYA, Pemasangan signage toko di dalam mal', w: 600, h: 800, fx: 0.375, fy: 0.621 },
      ] },
    ],
  },
  {
    slug: 'ams', name: 'AMS', cat: 'Retail & Jaringan Toko', photoCount: 4, jobCount: 4, regions: [],
    jobs: [
      { label: 'deretan ruko dari jalan', regions: [], photos: [
        { k: 'g1748', alt: 'Branding toko AMS, deretan ruko dari jalan', w: 800, h: 600, fx: 0.533, fy: 0.463 },
      ] },
      { label: 'Abadi Motor Sport', regions: [], photos: [
        { k: 'g1749', alt: 'Neon box kotak AMS, Abadi Motor Sport', w: 800, h: 600, fx: 0.421, fy: 0.408 },
      ] },
      { label: 'storefront toko motor', regions: [], photos: [
        { k: 'g1750', alt: 'Branding toko AMS, storefront toko motor', w: 800, h: 600, fx: 0.48, fy: 0.542 },
      ] },
      { label: 'Abadi', regions: [], photos: [
        { k: 'g1751', alt: 'Neon box kotak AMS, Abadi', w: 800, h: 600, fx: 0.332, fy: 0.267 },
      ] },
    ],
  },
  {
    slug: 'nippon-paint', name: 'NIPPON PAINT', cat: 'Retail & Jaringan Toko', photoCount: 4, jobCount: 2, regions: [],
    jobs: [
      { label: 'Branding toko Nippon Paint', regions: [], photos: [
        { k: 'g0522', alt: 'Branding toko NIPPON PAINT', w: 600, h: 800, fx: 0.439, fy: 0.552 },
        { k: 'g0523', alt: 'Branding toko NIPPON PAINT', w: 600, h: 800, fx: 0.51, fy: 0.574 },
        { k: 'g0524', alt: 'Branding toko NIPPON PAINT', w: 600, h: 800, fx: 0.486, fy: 0.475 },
      ] },
      { label: 'Fasad Nippon Paint', regions: [], photos: [
        { k: 'g0525', alt: 'Branding toko NIPPON PAINT, Fasad Nippon Paint', w: 600, h: 800, fx: 0.455, fy: 0.616 },
      ] },
    ],
  },
  {
    slug: 'permata-mart', name: 'Permata mart', cat: 'Retail & Jaringan Toko', photoCount: 4, jobCount: 3, regions: [],
    jobs: [
      { label: 'fasad toko Permata mart', regions: [], photos: [
        { k: 'g1088', alt: 'Branding toko Permata mart, fasad toko Permata mart', w: 800, h: 600, fx: 0.481, fy: 0.524 },
        { k: 'g1090', alt: 'Branding toko Permata mart, fasad toko Permata mart', w: 600, h: 800, fx: 0.475, fy: 0.672 },
      ] },
      { label: 'neon box Permata Mart', regions: [], photos: [
        { k: 'g1010', alt: 'Neon box kotak Permata mart, neon box Permata Mart', w: 800, h: 450, fx: 0.676, fy: 0.528 },
      ] },
      { label: 'fasad toko Permata mart jauh', regions: [], photos: [
        { k: 'g1089', alt: 'Branding toko Permata mart, fasad toko Permata mart jauh', w: 800, h: 600, fx: 0.559, fy: 0.511 },
      ] },
    ],
  },
  {
    slug: 'sumber-rejeki', name: 'Sumber Rejeki', cat: 'Retail & Jaringan Toko', photoCount: 5, jobCount: 5, regions: [],
    jobs: [
      { label: 'Papan Agen Mainan Sumber Rejeki', regions: [], photos: [
        { k: 'g0671', alt: 'Papan nama Sumber Rejeki, Papan Agen Mainan Sumber Rejeki', w: 800, h: 600, fx: 0.441, fy: 0.445 },
      ] },
      { label: 'Neon box Sumber Rejeki di toko mainan', regions: [], photos: [
        { k: 'g0672', alt: 'Neon box kotak Sumber Rejeki, Neon box Sumber Rejeki di toko mainan', w: 600, h: 800, fx: 0.46, fy: 0.581 },
      ] },
      { label: 'Neon box Sumber Rejeki sudut lain', regions: [], photos: [
        { k: 'g0673', alt: 'Neon box kotak Sumber Rejeki, Neon box Sumber Rejeki sudut lain', w: 600, h: 800, fx: 0.558, fy: 0.497 },
      ] },
      { label: 'Neon box Sumber Rejeki tampak lebar', regions: [], photos: [
        { k: 'g0674', alt: 'Neon box kotak Sumber Rejeki, Neon box Sumber Rejeki tampak lebar', w: 600, h: 800, fx: 0.416, fy: 0.592 },
      ] },
      { label: 'area bengkel malam', regions: [], photos: [
        { k: 'g1235', alt: 'Lainnya Sumber Rejeki, area bengkel malam', w: 800, h: 600, fx: 0.482, fy: 0.375 },
      ] },
    ],
  },
  {
    slug: 'tbk-bromo', name: 'TBK Bromo', cat: 'Retail & Jaringan Toko', photoCount: 4, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box storefront', regions: [], photos: [
        { k: 'g1722', alt: 'Neon box kotak TBK Bromo, neon box storefront', w: 600, h: 800, fx: 0.568, fy: 0.526 },
        { k: 'g1723', alt: 'Neon box kotak TBK Bromo, neon box storefront', w: 600, h: 800, fx: 0.577, fy: 0.532 },
        { k: 'g1720', alt: 'Neon box kotak TBK Bromo, neon box storefront', w: 600, h: 800, fx: 0.543, fy: 0.526 },
        { k: 'g1721', alt: 'Neon box kotak TBK Bromo, neon box storefront', w: 600, h: 800, fx: 0.58, fy: 0.515 },
      ] },
    ],
  },
  {
    slug: 'agenbrilink', name: 'AgenBRILink', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'MANUL CELL', regions: [], photos: [
        { k: 'g0219', alt: 'Standing sign AgenBRILink, MANUL CELL', w: 450, h: 800, fx: 0.393, fy: 0.481 },
      ] },
      { label: 'Mini ATM Mamul Cell', regions: [], photos: [
        { k: 'g0596', alt: 'Neon box kotak AgenBRILink, Mini ATM Mamul Cell', w: 451, h: 800, fx: 0.482, fy: 0.55 },
      ] },
      { label: 'Mini ATM Mamul Cell tampak samping', regions: [], photos: [
        { k: 'g0597', alt: 'Neon box kotak AgenBRILink, Mini ATM Mamul Cell tampak samping', w: 451, h: 800, fx: 0.494, fy: 0.52 },
      ] },
    ],
  },
  {
    slug: 'babyona', name: 'babyona', cat: 'Retail & Jaringan Toko', photoCount: 4, jobCount: 3, regions: [],
    jobs: [
      { label: 'neonbox bulat babyona', regions: [], photos: [
        { k: 'g1336', alt: 'Neon box bulat babyona, neonbox bulat babyona', w: 800, h: 600, fx: 0.502, fy: 0.436 },
        { k: 'g1337', alt: 'Neon box bulat babyona, neonbox bulat babyona', w: 800, h: 600, fx: 0.539, fy: 0.462 },
      ] },
      { label: 'pemasangan neonbox babyona', regions: [], photos: [
        { k: 'g1338', alt: 'Neon box bulat babyona, pemasangan neonbox babyona', w: 600, h: 800, fx: 0.447, fy: 0.746 },
      ] },
      { label: 'neonbox bulat malam', regions: [], photos: [
        { k: 'g1340', alt: 'Neon box bulat babyona, neonbox bulat malam', w: 600, h: 800, fx: 0.522, fy: 0.584 },
      ] },
    ],
  },
  {
    slug: 'gentong-emas', name: 'Gentong Emas', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 2, regions: ["Kota Serang"],
    jobs: [
      { label: 'deretan billboard toko ban', regions: ["Kota Serang"], photos: [
        { k: 'g1059', alt: 'Papan nama Toko Gentong Emas, deretan billboard toko ban', w: 602, h: 800, fx: 0.468, fy: 0.603, region: 'Kota Serang', evidence: 'TOKO GENTONG MAS Jl. Maulana Hasanudin; Serang - Banten' },
        { k: 'g1061', alt: 'Papan nama Toko Gentong Emas, deretan billboard toko ban', w: 602, h: 800, fx: 0.52, fy: 0.645, region: 'Kota Serang', evidence: 'Jl. Maulana Hasanudin No. 54; Serang - Banten' },
      ] },
      { label: 'billboard ban Bridgestone', regions: [], photos: [
        { k: 'g1060', alt: 'Billboard ban Bridgestone di Toko Gentong Emas', w: 602, h: 800, fx: 0.465, fy: 0.641 },
      ] },
    ],
  },
  {
    slug: 'harley-davidson', name: 'HARLEY-DAVIDSON', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'Neon box Harley-Davidson', regions: [], photos: [
        { k: 'g0531', alt: 'Neon box custom HARLEY-DAVIDSON, Neon box Harley-Davidson', w: 800, h: 450, fx: 0.486, fy: 0.445 },
      ] },
      { label: 'Logo dinding Harley-Davidson', regions: [], photos: [
        { k: 'g0537', alt: 'Neon box custom HARLEY-DAVIDSON, Logo dinding Harley-Davidson', w: 600, h: 800, fx: 0.58, fy: 0.4 },
      ] },
      { label: 'Logo perisai Harley-Davidson di dinding kayu', regions: [], photos: [
        { k: 'g0540', alt: 'Logo dinding HARLEY-DAVIDSON, Logo perisai Harley-Davidson di dinding kayu', w: 600, h: 800, fx: 0.533, fy: 0.521 },
      ] },
    ],
  },
  {
    slug: 'hf-collection', name: 'HF COLLECTION', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'Logo fasad HF Collection', regions: [], photos: [
        { k: 'g0429', alt: 'Logo dinding HF COLLECTION, Logo fasad HF Collection', w: 600, h: 800, fx: 0.436, fy: 0.583 },
        { k: 'g0430', alt: 'Logo dinding HF COLLECTION, Logo fasad HF Collection', w: 600, h: 800, fx: 0.527, fy: 0.458 },
      ] },
      { label: 'Huruf timbul HF Collection', regions: [], photos: [
        { k: 'g0428', alt: 'Huruf timbul akrilik HF COLLECTION, Huruf timbul HF Collection', w: 800, h: 450, fx: 0.451, fy: 0.555 },
      ] },
    ],
  },
  {
    slug: 'riana-collection', name: 'RIANA COLLECTION', cat: 'Retail & Jaringan Toko', photoCount: 4, jobCount: 1, regions: [],
    jobs: [
      { label: 'Huruf timbul toko malam', regions: [], photos: [
        { k: 'g0838', alt: 'Huruf timbul led RIANA COLLECTION, Huruf timbul toko malam', w: 800, h: 600, fx: 0.485, fy: 0.556 },
        { k: 'g0837', alt: 'Huruf timbul led RIANA COLLECTION, Huruf timbul toko malam', w: 800, h: 600, fx: 0.491, fy: 0.618 },
        { k: 'g0839', alt: 'Huruf timbul led RIANA COLLECTION, Huruf timbul toko malam', w: 600, h: 800, fx: 0.405, fy: 0.628 },
        { k: 'g0840', alt: 'Huruf timbul RIANA COLLECTION, Huruf timbul toko malam', w: 800, h: 600, fx: 0.457, fy: 0.68 },
      ] },
    ],
  },
  {
    slug: 'sanlex', name: 'Sanlex', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 2, regions: ["Banten"],
    jobs: [
      { label: 'Branding toko cat', regions: ["Banten"], photos: [
        { k: 'g0823', alt: 'Branding toko Sanlex, Branding toko cat', w: 600, h: 800, fx: 0.443, fy: 0.534, region: 'Banten', evidence: 'TB. Bintang Banten' },
        { k: 'g0824', alt: 'Branding toko Sanlex, Branding toko cat', w: 600, h: 800, fx: 0.444, fy: 0.519, region: 'Banten', evidence: 'TB. Bintang Banten' },
      ] },
      { label: 'Pemasangan branding toko cat', regions: ["Banten"], photos: [
        { k: 'g0822', alt: 'Branding toko Sanlex, Pemasangan branding toko cat', w: 600, h: 800, fx: 0.511, fy: 0.561, region: 'Banten', evidence: 'TB. Bintang Banten' },
      ] },
    ],
  },
  {
    slug: 'selaras', name: 'Selaras', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 1, regions: [],
    jobs: [
      { label: 'Huruf timbul fasad toko', regions: [], photos: [
        { k: 'g0782', alt: 'Huruf timbul stainless Selaras, Huruf timbul fasad toko', w: 600, h: 800, fx: 0.519, fy: 0.317 },
        { k: 'g0781', alt: 'Huruf timbul stainless Selaras, Huruf timbul fasad toko', w: 600, h: 800, fx: 0.472, fy: 0.483 },
        { k: 'g0783', alt: 'Huruf timbul stainless Selaras, Huruf timbul fasad toko', w: 600, h: 800, fx: 0.546, fy: 0.434 },
      ] },
    ],
  },
  {
    slug: 'ziza-mart', name: 'ZIZA MART', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'papan nama toko Ziza Mart Kios Go', regions: [], photos: [
        { k: 'g1441', alt: 'Papan nama ZIZA MART, papan nama toko Ziza Mart Kios Go', w: 800, h: 600, fx: 0.53, fy: 0.487 },
        { k: 'g1440', alt: 'Papan nama ZIZA MART, papan nama toko Ziza Mart Kios Go', w: 800, h: 600, fx: 0.626, fy: 0.5 },
      ] },
      { label: 'pemasangan neonbox Ziza Mart', regions: [], photos: [
        { k: 'g1439', alt: 'Neon box kotak ZIZA MART, pemasangan neonbox Ziza Mart', w: 800, h: 600, fx: 0.265, fy: 0.528 },
      ] },
    ],
  },
  {
    slug: 'diana', name: 'DIANA', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'Toserba Diana', regions: [], photos: [
        { k: 'g0850', alt: 'Branding toko DIANA, Toserba Diana', w: 600, h: 800, fx: 0.477, fy: 0.431 },
        { k: 'g0851', alt: 'Branding toko DIANA, Toserba Diana', w: 600, h: 800, fx: 0.387, fy: 0.54 },
      ] },
    ],
  },
  {
    slug: 'doi', name: 'Doi', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'Doi Kerudung & Batik', regions: [], photos: [
        { k: 'g0793', alt: 'Neon box kotak Doi, Doi Kerudung & Batik', w: 600, h: 800, fx: 0.597, fy: 0.617 },
        { k: 'g0794', alt: 'Neon box kotak Doi, Doi Kerudung & Batik', w: 600, h: 800, fx: 0.613, fy: 0.594 },
      ] },
    ],
  },
  {
    slug: 'j-t-cargo', name: 'J&T Cargo', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan tiang J&T Cargo', regions: [], photos: [
        { k: 'g1040', alt: 'Papan nama J&T Cargo, papan tiang J&T Cargo', w: 600, h: 800, fx: 0.548, fy: 0.463 },
        { k: 'g1041', alt: 'Papan nama J&T Cargo, papan tiang J&T Cargo', w: 800, h: 600, fx: 0.488, fy: 0.48 },
      ] },
    ],
  },
  {
    slug: 'jago-petshop', name: 'Jago Petshop', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 2, regions: ["Cilegon"],
    jobs: [
      { label: 'papan Jago Petshop', regions: ["Cilegon"], photos: [
        { k: 'g1045', alt: 'Papan nama Jago Petshop, papan Jago Petshop', w: 450, h: 800, fx: 0.625, fy: 0.42, region: 'Cilegon', evidence: 'PLN ULP CILEGON' },
      ] },
      { label: 'papan Jago Petshop tampak jauh', regions: [], photos: [
        { k: 'g1046', alt: 'Papan nama Jago Petshop, papan Jago Petshop tampak jauh', w: 450, h: 800, fx: 0.51, fy: 0.543 },
      ] },
    ],
  },
  {
    slug: 'master-saldo', name: 'MASTER SALDO', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'fascia toko', regions: [], photos: [
        { k: 'g0246', alt: 'Neon box kotak MASTER SALDO, fascia toko', w: 600, h: 800, fx: 0.377, fy: 0.619 },
        { k: 'g0247', alt: 'Neon box kotak MASTER SALDO, fascia toko', w: 600, h: 800, fx: 0.401, fy: 0.635 },
      ] },
      { label: 'papan tiang toko HP, nama toko tidak terbaca', regions: [], photos: [
        { k: 'g0245', alt: 'Neon box MASTER SALDO, papan tiang toko HP, nama toko tidak terbaca', w: 600, h: 800, fx: 0.531, fy: 0.621 },
      ] },
    ],
  },
  {
    slug: 'sbm-sport-bikers', name: 'SBM Sport Bikers', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 2, regions: ["Banten"],
    jobs: [
      { label: 'signage SBM Sport Bikers', regions: ["Banten"], photos: [
        { k: 'g1328', alt: 'Huruf timbul led SBM Sport Bikers, signage SBM Sport Bikers', w: 800, h: 600, fx: 0.527, fy: 0.477, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'Sinar Banten Motor', regions: ["Banten"], photos: [
        { k: 'g1776', alt: 'Branding toko SBM Sport Bikers, Sinar Banten Motor', w: 357, h: 208, fx: 0.51, fy: 0.483, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'tbj', name: 'TBJ', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box toko motor', regions: [], photos: [
        { k: 'g1741', alt: 'Neon box kotak TBJ, neon box toko motor', w: 800, h: 600, fx: 0.508, fy: 0.472 },
        { k: 'g1742', alt: 'Neon box kotak TBJ, neon box toko motor', w: 800, h: 600, fx: 0.522, fy: 0.582 },
      ] },
    ],
  },
  {
    slug: 'terus-jaya-motor', name: 'Terus Jaya Motor', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'storefront toko motor', regions: [], photos: [
        { k: 'g1743', alt: 'Branding toko Terus Jaya Motor, storefront toko motor', w: 800, h: 600, fx: 0.597, fy: 0.468 },
        { k: 'g1744', alt: 'Branding toko Terus Jaya Motor, storefront toko motor', w: 800, h: 600, fx: 0.541, fy: 0.568 },
      ] },
    ],
  },
  {
    slug: 'vapor-16', name: 'VAPOR 16', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'neon box perisai Vapor 16', regions: [], photos: [
        { k: 'g1149', alt: 'Neon box custom VAPOR 16, neon box perisai Vapor 16', w: 600, h: 800, fx: 0.565, fy: 0.462 },
      ] },
      { label: 'fasad toko Vapor 16 malam', regions: [], photos: [
        { k: 'g1151', alt: 'Branding toko VAPOR 16, fasad toko Vapor 16 malam', w: 600, h: 800, fx: 0.54, fy: 0.514 },
      ] },
      { label: 'sign toko malam jauh', regions: [], photos: [
        { k: 'g1150', alt: 'Neon box custom VAPOR 16, sign toko malam jauh', w: 600, h: 800, fx: 0.401, fy: 0.397 },
      ] },
    ],
  },
  {
    slug: 'ade-uun-juara', name: 'ADE UUN JUARA', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'fasad toko agen BRILink', regions: [], photos: [
        { k: 'g0057', alt: 'Branding toko ADE UUN JUARA, fasad toko agen BRILink', w: 800, h: 800, fx: 0.6, fy: 0.47 },
      ] },
    ],
  },
  {
    slug: 'ar-fashion-shop', name: 'AR Fashion Shop', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat AR Fashion Shop', regions: [], photos: [
        { k: 'g1592', alt: 'Neon box bulat AR Fashion Shop', w: 800, h: 600, fx: 0.501, fy: 0.395 },
      ] },
    ],
  },
  {
    slug: 'bintang-wallpaper', name: 'Bintang Wallpaper', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'banner Bintang Wallpaper', regions: [], photos: [
        { k: 'g1034', alt: 'Banner Bintang Wallpaper', w: 800, h: 600, fx: 0.461, fy: 0.571 },
      ] },
    ],
  },
  {
    slug: 'ethica', name: 'Ethica', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Neon box Ethica malam hari', regions: [], photos: [
        { k: 'g0569', alt: 'Neon box kotak Ethica, Neon box Ethica malam hari', w: 800, h: 375, fx: 0.286, fy: 0.706 },
      ] },
    ],
  },
  {
    slug: 'hf-baby-and-kids', name: 'HF Baby and Kids', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box bentuk custom', regions: [], photos: [
        { k: 'g0007', alt: 'Neon box custom HF Baby and Kids, neon box bentuk custom', w: 800, h: 450, fx: 0.406, fy: 0.48 },
      ] },
      { label: 'Signage toko anak', regions: [], photos: [
        { k: 'g0431', alt: 'Neon box HF Baby and Kids, Signage toko anak', w: 600, h: 800, fx: 0.528, fy: 0.705 },
      ] },
    ],
  },
  {
    slug: 'ibag-store', name: 'iBag Store', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan nama iBag Store Apple Repair Specialist', regions: [], photos: [
        { k: 'g1478', alt: 'Papan nama iBag Store, papan nama iBag Store Apple Repair Specialist', w: 800, h: 360, fx: 0.4, fy: 0.456 },
      ] },
    ],
  },
  {
    slug: 'kubota', name: 'Kubota', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: ["Banten"],
    jobs: [
      { label: 'SJM Kubota Banten', regions: ["Banten"], photos: [
        { k: 'g0512', alt: 'Papan nama Kubota, SJM Kubota Banten', w: 800, h: 648, fx: 0.454, fy: 0.489, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'mini-atm-antar-bank', name: 'Mini ATM Antar Bank', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box ATM Kios Tunas Harapan', regions: [], photos: [
        { k: 'g1051', alt: 'Neon box kotak Mini ATM Antar Bank, neon box ATM Kios Tunas Harapan', w: 450, h: 800, fx: 0.309, fy: 0.477 },
      ] },
    ],
  },
  {
    slug: 'optik-melawai', name: 'OPTIK MELAWAI', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Fasad Optik Melawai', regions: [], photos: [
        { k: 'g0413', alt: 'Papan nama OPTIK MELAWAI, Fasad Optik Melawai', w: 800, h: 600, fx: 0.548, fy: 0.582 },
      ] },
    ],
  },
  {
    slug: 'raja-ponsel', name: 'Raja Ponsel', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'storefront toko HP', regions: [], photos: [
        { k: 'g1661', alt: 'Branding toko Raja Ponsel, storefront toko HP', w: 800, h: 600, fx: 0.498, fy: 0.477 },
      ] },
    ],
  },
  {
    slug: 'selis', name: 'SELIS', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: ["Cilegon"],
    jobs: [
      { label: 'SELIS CENTER CILEGON', regions: ["Cilegon"], photos: [
        { k: 'g0293', alt: 'Papan nama SELIS, SELIS CENTER CILEGON', w: 800, h: 600, fx: 0.525, fy: 0.547, region: 'Cilegon', evidence: 'teks foto: "...SELIS | SELIS CENTER CILEGON | Fascia SELIS CENTER CILEGON..."' },
      ] },
    ],
  },
  {
    slug: 'sidomuncul', name: 'Sidomuncul', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box Sidomuncul kuning', regions: [], photos: [
        { k: 'g1014', alt: 'Neon box kotak Sidomuncul, neon box Sidomuncul kuning', w: 450, h: 800, fx: 0.525, fy: 0.491 },
      ] },
    ],
  },
  {
    slug: 'toko-aneka-snack', name: 'Toko Aneka Snack', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box Toko Aneka Snack', regions: [], photos: [
        { k: 'g1608', alt: 'Neon box kotak Toko Aneka Snack, neon box Toko Aneka Snack', w: 600, h: 800, fx: 0.595, fy: 0.327 },
      ] },
      { label: 'logo merpati neon box custom', regions: [], photos: [
        { k: 'g1609', alt: 'Neon box custom Toko Aneka Snack, logo merpati neon box custom', w: 800, h: 600, fx: 0.475, fy: 0.506 },
      ] },
    ],
  },
  {
    slug: 'pengerjaan-lain-perkantoran-perusahaan', name: 'Pengerjaan lain', cat: 'Perkantoran & Perusahaan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Huruf dinding Work Life Balance', regions: [], photos: [
        { k: 'g0566', alt: 'Huruf timbul akrilik, Huruf dinding Work Life Balance', w: 450, h: 800, fx: 0.556, fy: 0.572 },
      ] },
    ],
  },
  {
    slug: 'bank-woori-saudara', name: 'Bank Woori Saudara', cat: 'Perkantoran & Perusahaan', caseSlug: 'bank-woori-saudara', photoCount: 22, jobCount: 15, regions: ["Kota Serang", "Lebak (Rangkasbitung)", "Pandeglang"],
    jobs: [
      { label: 'Neon box BWS di gedung malam hari', regions: ["Lebak (Rangkasbitung)", "Pandeglang"], photos: [
        { k: 'g0650', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS di gedung malam hari', w: 451, h: 800, fx: 0.558, fy: 0.575, region: 'Pandeglang', evidence: 'BANK WOORI SAUDARA KCP PANDEGLANG' },
        { k: 'g0652', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS di gedung malam hari', w: 800, h: 451, fx: 0.525, fy: 0.606 },
        { k: 'g0653', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS di gedung malam hari', w: 451, h: 800, fx: 0.574, fy: 0.528, region: 'Pandeglang', evidence: 'BANK WOORI SAUDARA KCP PANDEGLANG' },
        { k: 'g0682', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS di gedung malam hari', w: 600, h: 800, fx: 0.525, fy: 0.668, region: 'Lebak (Rangkasbitung)', evidence: 'BANK WOORI SAUDARA KCP Rangkasbitung' },
        { k: 'g0683', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS di gedung malam hari', w: 600, h: 800, fx: 0.558, fy: 0.592, region: 'Lebak (Rangkasbitung)', evidence: 'BANK WOORI SAUDARA KCP Rangkasbitung' },
        { k: 'g0684', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS di gedung malam hari', w: 800, h: 600, fx: 0.604, fy: 0.621, region: 'Lebak (Rangkasbitung)', evidence: 'BANK WOORI SAUDARA KCP Rangkasbitung' },
      ] },
      { label: 'Papan tiang Bank Woori Saudara', regions: ["Kota Serang", "Pandeglang"], photos: [
        { k: 'g0407', alt: 'Papan nama Bank Woori Saudara, Papan tiang Bank Woori Saudara', w: 800, h: 450, fx: 0.441, fy: 0.511, region: 'Kota Serang', evidence: 'MITRA LAYANAN TASPEN / BANK WOORI SAUDARA / KCP SERANG' },
        { k: 'g0412', alt: 'Papan nama Bank Woori Saudara, Papan tiang Bank Woori Saudara', w: 450, h: 800, fx: 0.507, fy: 0.554, region: 'Pandeglang', evidence: 'MITRA LAYANAN TASPEN / BANK WOORI SAUDARA / KCP PANDEGLANG' },
      ] },
      { label: 'Fasad Bank Woori Saudara', regions: ["Kota Serang"], photos: [
        { k: 'g0408', alt: 'Papan nama Bank Woori Saudara, Fasad Bank Woori Saudara', w: 800, h: 450, fx: 0.515, fy: 0.483 },
        { k: 'g0409', alt: 'Papan nama Bank Woori Saudara, Fasad Bank Woori Saudara', w: 800, h: 450, fx: 0.382, fy: 0.532, region: 'Kota Serang', evidence: 'BANK WOORI SAUDARA / KCP Serang' },
      ] },
      { label: 'Neon box Bank Woori Saudara', regions: [], photos: [
        { k: 'g0423', alt: 'Neon box kotak Bank Woori Saudara, Neon box Bank Woori Saudara', w: 800, h: 600, fx: 0.466, fy: 0.528 },
      ] },
      { label: 'Neon box tiang BWS malam hari', regions: [], photos: [
        { k: 'g0649', alt: 'Neon box kotak Bank Woori Saudara, Neon box tiang BWS malam hari', w: 451, h: 800, fx: 0.467, fy: 0.558 },
      ] },
      { label: 'Neon box BWS di gedung malam hari lebar', regions: [], photos: [
        { k: 'g0651', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS di gedung malam hari lebar', w: 800, h: 451, fx: 0.484, fy: 0.492 },
      ] },
      { label: 'Neon box tiang BWS malam hari dekat', regions: [], photos: [
        { k: 'g0655', alt: 'Neon box kotak Bank Woori Saudara, Neon box tiang BWS malam hari dekat', w: 451, h: 800, fx: 0.505, fy: 0.526 },
      ] },
      { label: 'Neon box BWS Bank Woori Saudara dengan scaffolding', regions: ["Kota Serang"], photos: [
        { k: 'g0675', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS Bank Woori Saudara dengan scaffolding', w: 600, h: 800, fx: 0.498, fy: 0.616, region: 'Kota Serang', evidence: 'BANK WOORI SAUDARA KCP SERANG' },
      ] },
      { label: 'Neon box BWS Bank Woori Saudara KCP Serang', regions: ["Kota Serang"], photos: [
        { k: 'g0676', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS Bank Woori Saudara KCP Serang', w: 800, h: 600, fx: 0.438, fy: 0.575, region: 'Kota Serang', evidence: 'BANK WOORI SAUDARA KCP SERANG' },
      ] },
      { label: 'Neon box BWS dengan scaffolding malam hari', regions: ["Kota Serang"], photos: [
        { k: 'g0677', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS dengan scaffolding malam hari', w: 800, h: 600, fx: 0.398, fy: 0.632, region: 'Kota Serang', evidence: 'BANK WOORI SAUDARA KCP SERANG' },
      ] },
      { label: 'Neon box BWS terpasang di fasad', regions: ["Kota Serang"], photos: [
        { k: 'g0678', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS terpasang di fasad', w: 800, h: 600, fx: 0.434, fy: 0.528, region: 'Kota Serang', evidence: 'BANK WOORI SAUDARA KCP SERANG' },
      ] },
      { label: 'Neon box tiang BWS malam hari dari jauh', regions: [], photos: [
        { k: 'g0679', alt: 'Neon box kotak Bank Woori Saudara, Neon box tiang BWS malam hari dari jauh', w: 600, h: 800, fx: 0.402, fy: 0.511 },
      ] },
      { label: 'Neon box BWS di fasad bank', regions: ["Kota Serang"], photos: [
        { k: 'g0680', alt: 'Neon box kotak Bank Woori Saudara, Neon box BWS di fasad bank', w: 600, h: 800, fx: 0.501, fy: 0.491, region: 'Kota Serang', evidence: 'BANK WOORI SAUDARA KCP SERANG' },
      ] },
      { label: 'Logo BWS di dinding interior bank', regions: [], photos: [
        { k: 'g0681', alt: 'Logo dinding Bank Woori Saudara, Logo BWS di dinding interior bank', w: 800, h: 600, fx: 0.475, fy: 0.649 },
      ] },
      { label: 'Neon box BWS malam sangat gelap', regions: ["Pandeglang"], photos: [
        { k: 'g0654', alt: 'Neon box Bank Woori Saudara, Neon box BWS malam sangat gelap', w: 451, h: 800, fx: 0.475, fy: 0.464, region: 'Pandeglang' },
      ] },
    ],
  },
  {
    slug: 'bca-finance', name: 'BCA Finance', cat: 'Perkantoran & Perusahaan', caseSlug: 'bca-finance', photoCount: 13, jobCount: 3, regions: [],
    jobs: [
      { label: 'logo dinding interior', regions: [], photos: [
        { k: 'g0249', alt: 'Logo dinding BCA Finance, logo dinding interior', w: 800, h: 600, fx: 0.447, fy: 0.575 },
        { k: 'g0252', alt: 'Logo dinding BCA Finance, logo dinding interior', w: 800, h: 450, fx: 0.525, fy: 0.637 },
        { k: 'g0253', alt: 'Logo dinding BCA Finance, logo dinding interior', w: 800, h: 600, fx: 0.515, fy: 0.538 },
        { k: 'g0254', alt: 'Logo dinding BCA Finance, logo dinding interior', w: 800, h: 450, fx: 0.491, fy: 0.549 },
        { k: 'g0299', alt: 'Logo dinding BCA Finance, logo dinding interior', w: 800, h: 450, fx: 0.543, fy: 0.542 },
        { k: 'g0250', alt: 'Logo dinding BCA Finance, logo dinding interior', w: 800, h: 450, fx: 0.514, fy: 0.637 },
        { k: 'g0251', alt: 'Logo dinding BCA Finance, logo dinding interior', w: 800, h: 450, fx: 0.531, fy: 0.607 },
        { k: 'g0296', alt: 'Logo dinding BCA Finance, logo dinding interior', w: 800, h: 450, fx: 0.577, fy: 0.523 },
        { k: 'g0298', alt: 'Logo dinding BCA Finance, logo dinding interior', w: 450, h: 800, fx: 0.496, fy: 0.601 },
      ] },
      { label: 'fascia kantor', regions: [], photos: [
        { k: 'g0248', alt: 'Huruf timbul akrilik BCA Finance, fascia kantor', w: 800, h: 450, fx: 0.619, fy: 0.428 },
        { k: 'g0295', alt: 'Huruf timbul akrilik BCA Finance, fascia kantor', w: 800, h: 450, fx: 0.459, fy: 0.464 },
        { k: 'g0297', alt: 'Huruf timbul akrilik BCA Finance, fascia kantor', w: 800, h: 450, fx: 0.467, fy: 0.479 },
      ] },
      { label: 'Neon box logo Grup BCA', regions: [], photos: [
        { k: 'g0365', alt: 'Neon box kotak BCA Finance, Neon box logo Grup BCA', w: 450, h: 800, fx: 0.457, fy: 0.502 },
      ] },
    ],
  },
  {
    slug: 'berlian-city', name: 'Berlian City', cat: 'Perkantoran & Perusahaan', caseSlug: 'berlian-city', photoCount: 15, jobCount: 8, regions: [],
    jobs: [
      { label: 'huruf gerbang malam', regions: [], photos: [
        { k: 'g1708', alt: 'Huruf timbul led Berlian City, huruf gerbang malam', w: 800, h: 600, fx: 0.429, fy: 0.515 },
        { k: 'g1709', alt: 'Huruf timbul led Berlian City, huruf gerbang malam', w: 800, h: 600, fx: 0.435, fy: 0.402 },
        { k: 'g1706', alt: 'Huruf timbul led Berlian City, huruf gerbang malam', w: 800, h: 600, fx: 0.43, fy: 0.441 },
        { k: 'g1707', alt: 'Huruf timbul led Berlian City, huruf gerbang malam', w: 800, h: 600, fx: 0.494, fy: 0.341 },
        { k: 'g1710', alt: 'Huruf timbul led Berlian City, huruf gerbang malam', w: 800, h: 600, fx: 0.442, fy: 0.468 },
      ] },
      { label: 'sign kawasan Berlian City malam', regions: [], photos: [
        { k: 'g1082', alt: 'Huruf timbul led Berlian City, sign kawasan Berlian City malam', w: 800, h: 450, fx: 0.567, fy: 0.407 },
        { k: 'g1080', alt: 'Huruf timbul led Berlian City, sign kawasan Berlian City malam', w: 800, h: 450, fx: 0.403, fy: 0.599 },
      ] },
      { label: 'logo backlit kantor', regions: [], photos: [
        { k: 'g1761', alt: 'Logo dinding Berlian City, logo backlit kantor', w: 600, h: 800, fx: 0.529, fy: 0.474 },
        { k: 'g1759', alt: 'Logo dinding Berlian City, logo backlit kantor', w: 600, h: 800, fx: 0.519, fy: 0.456 },
        { k: 'g1762', alt: 'Logo dinding Berlian City, logo backlit kantor', w: 600, h: 800, fx: 0.493, fy: 0.365 },
      ] },
      { label: 'gerbang Berlian City malam', regions: [], photos: [
        { k: 'g1078', alt: 'Huruf timbul led Berlian City, gerbang Berlian City malam', w: 800, h: 450, fx: 0.537, fy: 0.53 },
      ] },
      { label: 'signage Berlian City malam', regions: [], photos: [
        { k: 'g1079', alt: 'Huruf timbul led Berlian City, signage Berlian City malam', w: 450, h: 800, fx: 0.493, fy: 0.427 },
      ] },
      { label: 'sign kawasan Berlian City jauh', regions: [], photos: [
        { k: 'g1081', alt: 'Huruf timbul led Berlian City, sign kawasan Berlian City jauh', w: 450, h: 800, fx: 0.423, fy: 0.393 },
      ] },
      { label: 'logo backlit kantor pemasaran', regions: [], photos: [
        { k: 'g1758', alt: 'Logo dinding Berlian City, logo backlit kantor pemasaran', w: 800, h: 600, fx: 0.503, fy: 0.577 },
      ] },
      { label: 'logo dinding kantor', regions: [], photos: [
        { k: 'g1760', alt: 'Logo dinding Berlian City, logo dinding kantor', w: 600, h: 800, fx: 0.575, fy: 0.515 },
      ] },
    ],
  },
  {
    slug: 'bank-bjb', name: 'Bank BJB', cat: 'Perkantoran & Perusahaan', caseSlug: 'bank-bjb', photoCount: 10, jobCount: 6, regions: ["Banten", "Kabupaten Serang", "Pandeglang"],
    jobs: [
      { label: 'logo bank bjb KCK Banten', regions: ["Banten"], photos: [
        { k: 'g1223', alt: 'Logo dinding Bank BJB, logo bank bjb KCK Banten', w: 800, h: 600, fx: 0.476, fy: 0.503, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g1224', alt: 'Logo dinding Bank BJB, logo bank bjb KCK Banten', w: 800, h: 600, fx: 0.524, fy: 0.509, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g1222', alt: 'Logo dinding Bank BJB, logo bank bjb KCK Banten', w: 600, h: 800, fx: 0.378, fy: 0.459, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'ruang kantor Bank BJB', regions: ["Banten"], photos: [
        { k: 'g1269', alt: 'Logo dinding Bank BJB, ruang kantor Bank BJB', w: 800, h: 600, fx: 0.551, fy: 0.578, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g1270', alt: 'Logo dinding Bank BJB, ruang kantor Bank BJB', w: 800, h: 600, fx: 0.536, fy: 0.561, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'logo dinding kayu kantor cabang', regions: ["Pandeglang"], photos: [
        { k: 'g1677', alt: 'Logo dinding Bank BJB, logo dinding kayu kantor cabang', w: 800, h: 600, fx: 0.477, fy: 0.544, region: 'Pandeglang', evidence: 'teks foto: "... kayu kantor cabang | teks KC Pandeglang terbaca | KC Pandeglang..."' },
        { k: 'g1678', alt: 'Logo dinding Bank BJB, logo dinding kayu kantor cabang', w: 600, h: 800, fx: 0.56, fy: 0.478, region: 'Pandeglang', evidence: 'teks foto: "...cabang | tampak vertikal | KC Pandeglang..."' },
      ] },
      { label: 'fasad kantor bank bjb malam', regions: [], photos: [
        { k: 'g1101', alt: 'Branding toko Bank BJB, fasad kantor bank bjb malam', w: 800, h: 600, fx: 0.572, fy: 0.52 },
      ] },
      { label: 'fasad kantor bank bjb malam jauh', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1102', alt: 'Branding toko Bank BJB, fasad kantor bank bjb malam jauh', w: 600, h: 800, fx: 0.546, fy: 0.656, region: 'Kabupaten Serang', evidence: 'Anyer - Serang; KCP ANYAR' },
      ] },
      { label: 'logo dinding Bank BJB KCK Banten', regions: ["Banten"], photos: [
        { k: 'g1268', alt: 'Logo dinding Bank BJB, logo dinding Bank BJB KCK Banten', w: 800, h: 600, fx: 0.52, fy: 0.568, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'elok-residence', name: 'ELOK RESIDENCE', cat: 'Perkantoran & Perusahaan', photoCount: 7, jobCount: 2, regions: [],
    jobs: [
      { label: 'huruf gerbang Elok Residence', regions: [], photos: [
        { k: 'g1529', alt: 'Huruf timbul ELOK RESIDENCE, huruf gerbang Elok Residence', w: 800, h: 600, fx: 0.519, fy: 0.552 },
        { k: 'g1530', alt: 'Huruf timbul ELOK RESIDENCE, huruf gerbang Elok Residence', w: 800, h: 600, fx: 0.552, fy: 0.583 },
        { k: 'g1531', alt: 'Huruf timbul ELOK RESIDENCE, huruf gerbang Elok Residence', w: 800, h: 600, fx: 0.533, fy: 0.529 },
        { k: 'g1532', alt: 'Huruf timbul ELOK RESIDENCE, huruf gerbang Elok Residence', w: 600, h: 800, fx: 0.511, fy: 0.617 },
      ] },
      { label: 'huruf LED gerbang Elok Residence', regions: [], photos: [
        { k: 'g1526', alt: 'Huruf timbul led ELOK RESIDENCE, huruf LED gerbang Elok Residence', w: 800, h: 600, fx: 0.546, fy: 0.439 },
        { k: 'g1527', alt: 'Huruf timbul led ELOK RESIDENCE, huruf LED gerbang Elok Residence', w: 600, h: 800, fx: 0.538, fy: 0.526 },
        { k: 'g1528', alt: 'Huruf timbul led ELOK RESIDENCE, huruf LED gerbang Elok Residence', w: 800, h: 600, fx: 0.518, fy: 0.423 },
      ] },
    ],
  },
  {
    slug: 'senayan-garden', name: 'SENAYAN GARDEN', cat: 'Perkantoran & Perusahaan', photoCount: 7, jobCount: 3, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'huruf stainless Senayan Garden', regions: [], photos: [
        { k: 'g1547', alt: 'Huruf timbul stainless SENAYAN GARDEN, huruf stainless Senayan Garden', w: 800, h: 600, fx: 0.504, fy: 0.549 },
        { k: 'g1548', alt: 'Huruf timbul stainless SENAYAN GARDEN, huruf stainless Senayan Garden', w: 800, h: 600, fx: 0.54, fy: 0.481 },
        { k: 'g1545', alt: 'Huruf timbul stainless SENAYAN GARDEN, huruf stainless Senayan Garden', w: 800, h: 600, fx: 0.529, fy: 0.547 },
        { k: 'g1546', alt: 'Huruf timbul stainless SENAYAN GARDEN, huruf stainless Senayan Garden', w: 800, h: 600, fx: 0.564, fy: 0.54 },
      ] },
      { label: 'dinding sign Senayan Garden Kragilan', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1138', alt: 'Huruf timbul stainless SENAYAN GARDEN, dinding sign Senayan Garden Kragilan', w: 800, h: 600, fx: 0.447, fy: 0.537, region: 'Kabupaten Serang', evidence: 'teks foto: "...| dinding sign Senayan Garden Kragilan | huruf dinding jelas | Kragi..."' },
        { k: 'g1137', alt: 'Huruf timbul stainless SENAYAN GARDEN, dinding sign Senayan Garden Kragilan', w: 800, h: 600, fx: 0.479, fy: 0.591, region: 'Kabupaten Serang', evidence: 'teks foto: "...| dinding sign Senayan Garden Kragilan | silau matahari sore | Kragi..."' },
      ] },
      { label: 'pemasangan huruf dinding Senayan Garden Kragilan', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1136', alt: 'Huruf timbul stainless SENAYAN GARDEN, pemasangan huruf dinding Senayan Garden Kragilan', w: 800, h: 600, fx: 0.393, fy: 0.557, region: 'Kabupaten Serang', evidence: 'teks foto: "... huruf dinding Senayan Garden Kragilan | pekerja memasang huruf di d..."' },
      ] },
    ],
  },
  {
    slug: 'tbs', name: 'TBS', cat: 'Perkantoran & Perusahaan', photoCount: 8, jobCount: 4, regions: ["Cilegon", "Kota Serang", "Lainnya", "Lampung Selatan"],
    jobs: [
      { label: 'kiosk digital terminal', regions: ["Cilegon"], photos: [
        { k: 'g1780', alt: 'Lainnya TBS, kiosk digital terminal', w: 800, h: 600, fx: 0.587, fy: 0.428, region: 'Cilegon', evidence: 'teks foto: "...al terminal | cap lokasi Kota Cilegon | Kota Cilegon, Banten..."' },
        { k: 'g1781', alt: 'Lainnya TBS, kiosk digital terminal', w: 800, h: 600, fx: 0.53, fy: 0.463, region: 'Cilegon', evidence: 'teks foto: "...al terminal | cap lokasi Kota Cilegon | Kota Cilegon, Banten..."' },
        { k: 'g1782', alt: 'Lainnya TBS, kiosk digital terminal', w: 800, h: 600, fx: 0.621, fy: 0.497, region: 'Cilegon', evidence: 'teks foto: "...al terminal | cap lokasi Kota Cilegon | Kota Cilegon, Banten..."' },
      ] },
      { label: 'aula terminal Bakauheni', regions: ["Lainnya"], photos: [
        { k: 'g1785', alt: 'Lainnya TBS, aula terminal Bakauheni', w: 800, h: 600, fx: 0.522, fy: 0.366, region: 'Lainnya', evidence: 'teks foto: "...TBS | aula terminal Bakauheni | cap lokasi Bakauheni | Baka..."' },
        { k: 'g1786', alt: 'Lainnya TBS, aula terminal Bakauheni', w: 800, h: 600, fx: 0.609, fy: 0.353, region: 'Lainnya', evidence: 'teks foto: "...TBS | aula terminal Bakauheni | cap lokasi Bakauheni | Baka..."' },
      ] },
      { label: 'boks hitam di workshop', regions: ["Kota Serang"], photos: [
        { k: 'g1779', alt: 'Totem TBS, boks hitam di workshop', w: 800, h: 600, fx: 0.564, fy: 0.474, region: 'Kota Serang', evidence: 'GPS stamp: 19 Gang Gelatik, Sumurpecung, Kecamatan Serang, Kota Serang, Banten' },
      ] },
      { label: 'kiosk digital terminal Bakauheni', regions: ["Lainnya", "Lampung Selatan"], photos: [
        { k: 'g1783', alt: 'Lainnya TBS, kiosk digital terminal Bakauheni', w: 800, h: 600, fx: 0.58, fy: 0.335, region: 'Lainnya', evidence: 'teks foto: "...TBS | kiosk digital terminal Bakauheni | banner Dirgahayu Indonesia ..."' },
        { k: 'g1784', alt: 'Lainnya TBS, kiosk digital terminal Bakauheni', w: 800, h: 600, fx: 0.522, fy: 0.418, region: 'Lampung Selatan' },
      ] },
    ],
  },
  {
    slug: 'ccsi', name: 'CCSI', cat: 'Perkantoran & Perusahaan', photoCount: 6, jobCount: 6, regions: [],
    jobs: [
      { label: 'pemasangan logo CCSI dinding kayu', regions: [], photos: [
        { k: 'g1171', alt: 'Logo dinding CCSI, pemasangan logo CCSI dinding kayu', w: 800, h: 600, fx: 0.479, fy: 0.501 },
      ] },
      { label: 'pemasangan logo CCSI', regions: [], photos: [
        { k: 'g1172', alt: 'Logo dinding CCSI, pemasangan logo CCSI', w: 800, h: 600, fx: 0.51, fy: 0.647 },
      ] },
      { label: 'logo CCSI menyala di dinding', regions: [], photos: [
        { k: 'g1173', alt: 'Logo dinding CCSI, logo CCSI menyala di dinding', w: 800, h: 600, fx: 0.515, fy: 0.411 },
      ] },
      { label: 'logo CCSI dinding kayu', regions: [], photos: [
        { k: 'g1174', alt: 'Logo dinding CCSI, logo CCSI dinding kayu', w: 800, h: 600, fx: 0.548, fy: 0.409 },
      ] },
      { label: 'logo CCSI lobi', regions: [], photos: [
        { k: 'g1175', alt: 'Logo dinding CCSI, logo CCSI lobi', w: 800, h: 600, fx: 0.484, fy: 0.378 },
      ] },
      { label: 'pemasangan logo CCSI lobi jauh', regions: [], photos: [
        { k: 'g1176', alt: 'Logo dinding CCSI, pemasangan logo CCSI lobi jauh', w: 800, h: 600, fx: 0.565, fy: 0.418 },
      ] },
    ],
  },
  {
    slug: 'gema-pribumi-raya', name: 'GEMA PRIBUMI RAYA', cat: 'Perkantoran & Perusahaan', photoCount: 6, jobCount: 1, regions: [],
    jobs: [
      { label: 'Logo dinding General Kontraktor', regions: [], photos: [
        { k: 'g0399', alt: 'Huruf timbul stainless GEMA PRIBUMI RAYA, Logo dinding General Kontraktor', w: 800, h: 450, fx: 0.416, fy: 0.481 },
        { k: 'g0400', alt: 'Huruf timbul stainless GEMA PRIBUMI RAYA, Logo dinding General Kontraktor', w: 800, h: 600, fx: 0.477, fy: 0.452 },
        { k: 'g0401', alt: 'Huruf timbul stainless GEMA PRIBUMI RAYA, Logo dinding General Kontraktor', w: 800, h: 450, fx: 0.406, fy: 0.542 },
        { k: 'g0402', alt: 'Huruf timbul stainless GEMA PRIBUMI RAYA, Logo dinding General Kontraktor', w: 600, h: 800, fx: 0.567, fy: 0.551 },
        { k: 'g0403', alt: 'Huruf timbul stainless GEMA PRIBUMI RAYA, Logo dinding General Kontraktor', w: 600, h: 800, fx: 0.499, fy: 0.575 },
        { k: 'g0404', alt: 'Huruf timbul stainless GEMA PRIBUMI RAYA, Logo dinding General Kontraktor', w: 600, h: 800, fx: 0.489, fy: 0.51 },
      ] },
    ],
  },
  {
    slug: 'pt-sierra-produce', name: 'PT. Sierra Produce', cat: 'Perkantoran & Perusahaan', photoCount: 5, jobCount: 4, regions: [],
    jobs: [
      { label: 'gerbang PT. Sierra Produce', regions: [], photos: [
        { k: 'g1294', alt: 'Huruf timbul PT. Sierra Produce, gerbang PT. Sierra Produce', w: 800, h: 600, fx: 0.442, fy: 0.427 },
        { k: 'g1295', alt: 'Huruf timbul PT. Sierra Produce, gerbang PT. Sierra Produce', w: 800, h: 600, fx: 0.438, fy: 0.485 },
      ] },
      { label: 'resepsionis Sierra Produce', regions: [], photos: [
        { k: 'g1291', alt: 'Logo dinding PT. Sierra Produce, resepsionis Sierra Produce', w: 800, h: 600, fx: 0.614, fy: 0.434 },
      ] },
      { label: 'huruf timbul dinding luar PT. Sierra Produce', regions: [], photos: [
        { k: 'g1292', alt: 'Huruf timbul PT. Sierra Produce, huruf timbul dinding luar PT. Sierra Produce', w: 800, h: 600, fx: 0.477, fy: 0.396 },
      ] },
      { label: 'huruf timbul dinding luar', regions: [], photos: [
        { k: 'g1293', alt: 'Huruf timbul PT. Sierra Produce, huruf timbul dinding luar', w: 800, h: 600, fx: 0.485, fy: 0.398 },
      ] },
    ],
  },
  {
    slug: 'cataleya', name: 'CATALEYA', cat: 'Perkantoran & Perusahaan', photoCount: 6, jobCount: 4, regions: [],
    jobs: [
      { label: 'Show Unit Prime Point', regions: [], photos: [
        { k: 'g0868', alt: 'Totem CATALEYA, Show Unit Prime Point', w: 600, h: 800, fx: 0.476, fy: 0.427 },
        { k: 'g0869', alt: 'Totem CATALEYA, Show Unit Prime Point', w: 600, h: 800, fx: 0.53, fy: 0.447 },
        { k: 'g0720', alt: 'Totem CATALEYA, Show Unit Prime Point', w: 600, h: 800, fx: 0.505, fy: 0.404 },
      ] },
      { label: 'papan show unit Prime Point Cataleya', regions: [], photos: [
        { k: 'g0016', alt: 'Totem CATALEYA, papan show unit Prime Point Cataleya', w: 600, h: 800, fx: 0.546, fy: 0.436 },
      ] },
      { label: 'Totem Show Unit sedang dipasang', regions: [], photos: [
        { k: 'g0718', alt: 'Totem CATALEYA, Totem Show Unit sedang dipasang', w: 600, h: 800, fx: 0.466, fy: 0.537 },
      ] },
      { label: 'Totem Show Unit selesai dipasang', regions: [], photos: [
        { k: 'g0719', alt: 'Totem CATALEYA, Totem Show Unit selesai dipasang', w: 600, h: 800, fx: 0.521, fy: 0.482 },
      ] },
    ],
  },
  {
    slug: 'gedung-garuda', name: 'Gedung Garuda', cat: 'Perkantoran & Perusahaan', photoCount: 4, jobCount: 3, regions: [],
    jobs: [
      { label: 'huruf gedung malam', regions: [], photos: [
        { k: 'g1689', alt: 'Huruf timbul led Gedung Garuda, huruf gedung malam', w: 800, h: 600, fx: 0.485, fy: 0.406 },
        { k: 'g1688', alt: 'Huruf timbul led Gedung Garuda, huruf gedung malam', w: 800, h: 600, fx: 0.646, fy: 0.407 },
      ] },
      { label: 'huruf timbul Gedung Garuda', regions: [], photos: [
        { k: 'g1049', alt: 'Huruf timbul Gedung Garuda', w: 800, h: 600, fx: 0.433, fy: 0.482 },
      ] },
      { label: 'huruf timbul Gedung Garuda malam', regions: [], photos: [
        { k: 'g1050', alt: 'Huruf timbul led Gedung Garuda, huruf timbul Gedung Garuda malam', w: 800, h: 450, fx: 0.49, fy: 0.361 },
      ] },
    ],
  },
  {
    slug: 'pt-unity-concrete-indonesia', name: 'PT. Unity Concrete Indonesia', cat: 'Perkantoran & Perusahaan', photoCount: 4, jobCount: 3, regions: [],
    jobs: [
      { label: 'logo dinding kantor PT Unity', regions: [], photos: [
        { k: 'g1575', alt: 'Logo dinding PT. Unity Concrete Indonesia, logo dinding kantor PT Unity', w: 800, h: 600, fx: 0.281, fy: 0.585 },
        { k: 'g1576', alt: 'Logo dinding PT. Unity Concrete Indonesia, logo dinding kantor PT Unity', w: 800, h: 600, fx: 0.426, fy: 0.399 },
      ] },
      { label: 'logo dinding PT Unity', regions: [], photos: [
        { k: 'g1064', alt: 'Logo dinding PT. Unity Concrete Indonesia, logo dinding PT Unity', w: 800, h: 450, fx: 0.534, fy: 0.468 },
      ] },
      { label: 'logo dinding PT Unity malam', regions: [], photos: [
        { k: 'g1065', alt: 'Logo dinding PT. Unity Concrete Indonesia, logo dinding PT Unity malam', w: 800, h: 450, fx: 0.578, fy: 0.467 },
      ] },
    ],
  },
  {
    slug: 'abadi-land', name: 'ABADI LAND', cat: 'Perkantoran & Perusahaan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'Papan Abadi Land', regions: [], photos: [
        { k: 'g0467', alt: 'Papan nama ABADI LAND, Papan Abadi Land', w: 800, h: 450, fx: 0.533, fy: 0.611 },
      ] },
      { label: 'Logo Abadi Land malam', regions: [], photos: [
        { k: 'g0469', alt: 'Huruf timbul led ABADI LAND, Logo Abadi Land malam', w: 800, h: 450, fx: 0.419, fy: 0.587 },
      ] },
    ],
  },
  {
    slug: 'banten', name: 'BANTEN', cat: 'Perkantoran & Perusahaan', photoCount: 4, jobCount: 2, regions: ["Banten"],
    jobs: [
      { label: 'Signage Banten', regions: ["Banten"], photos: [
        { k: 'g0462', alt: 'Neon box kotak BANTEN, Signage Banten', w: 800, h: 375, fx: 0.589, fy: 0.499, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0463', alt: 'Neon box kotak BANTEN, Signage Banten', w: 800, h: 600, fx: 0.452, fy: 0.479, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'Gedung Banten', regions: ["Banten"], photos: [
        { k: 'g0464', alt: 'Neon box kotak BANTEN, Gedung Banten', w: 800, h: 600, fx: 0.561, fy: 0.504, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0465', alt: 'Neon box BANTEN, Gedung Banten', w: 600, h: 800, fx: 0.518, fy: 0.445 },
      ] },
    ],
  },
  {
    slug: 'gedung-cendrawasih', name: 'Gedung Cendrawasih', cat: 'Perkantoran & Perusahaan', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'huruf gedung malam', regions: [], photos: [
        { k: 'g1690', alt: 'Huruf timbul led Gedung Cendrawasih, huruf gedung malam', w: 800, h: 600, fx: 0.49, fy: 0.564 },
        { k: 'g1691', alt: 'Huruf timbul led Gedung Cendrawasih, huruf gedung malam', w: 800, h: 600, fx: 0.539, fy: 0.54 },
      ] },
      { label: 'huruf timbul Gedung Cendrawasih', regions: [], photos: [
        { k: 'g1063', alt: 'Huruf timbul Gedung Cendrawasih', w: 800, h: 450, fx: 0.559, fy: 0.633 },
      ] },
    ],
  },
  {
    slug: 'pt-unggul-indah-cahaya-tbk', name: 'PT Unggul Indah Cahaya Tbk', cat: 'Perkantoran & Perusahaan', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'pemasangan huruf fasad', regions: [], photos: [
        { k: 'g0044', alt: 'Huruf timbul PT Unggul Indah Cahaya Tbk, pemasangan huruf fasad', w: 450, h: 800, fx: 0.453, fy: 0.456 },
        { k: 'g0045', alt: 'Huruf timbul PT Unggul Indah Cahaya Tbk, pemasangan huruf fasad', w: 450, h: 800, fx: 0.503, fy: 0.466 },
      ] },
      { label: 'huruf dan logo fasad kantor', regions: [], photos: [
        { k: 'g0043', alt: 'Huruf timbul PT Unggul Indah Cahaya Tbk, huruf dan logo fasad kantor', w: 450, h: 800, fx: 0.52, fy: 0.475 },
      ] },
    ],
  },
  {
    slug: 'anamping-residence', name: 'Anamping Residence', cat: 'Perkantoran & Perusahaan', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf dinding Anamping Residence', regions: [], photos: [
        { k: 'g1577', alt: 'Huruf timbul akrilik Anamping Residence, huruf dinding Anamping Residence', w: 800, h: 600, fx: 0.668, fy: 0.614 },
        { k: 'g1578', alt: 'Huruf timbul akrilik Anamping Residence, huruf dinding Anamping Residence', w: 600, h: 800, fx: 0.517, fy: 0.644 },
      ] },
    ],
  },
  {
    slug: 'atm', name: 'ATM+', cat: 'Perkantoran & Perusahaan', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'Sign mesin ATM', regions: [], photos: [
        { k: 'g0761', alt: 'Neon box kotak ATM+, Sign mesin ATM', w: 600, h: 800, fx: 0.556, fy: 0.468 },
        { k: 'g0762', alt: 'Neon box kotak ATM+, Sign mesin ATM', w: 600, h: 800, fx: 0.591, fy: 0.449 },
      ] },
    ],
  },
  {
    slug: 'banten-realty', name: 'BANTEN REALTY', cat: 'Perkantoran & Perusahaan', photoCount: 2, jobCount: 1, regions: ["Banten"],
    jobs: [
      { label: 'logo dinding kantor', regions: ["Banten"], photos: [
        { k: 'g1445', alt: 'Huruf timbul stainless BANTEN REALTY, logo dinding kantor', w: 800, h: 600, fx: 0.441, fy: 0.394, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g1446', alt: 'Huruf timbul stainless BANTEN REALTY, logo dinding kantor', w: 800, h: 600, fx: 0.435, fy: 0.297, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'cv-ardi-robath-abadi', name: 'CV. Ardi Robath Abadi', cat: 'Perkantoran & Perusahaan', photoCount: 2, jobCount: 2, regions: ["Kota Serang"],
    jobs: [
      { label: 'papan nama dinding CV. Ardi Robath Abadi', regions: ["Kota Serang"], photos: [
        { k: 'g1282', alt: 'Papan nama CV. Ardi Robath Abadi, papan nama dinding CV. Ardi Robath Abadi', w: 600, h: 800, fx: 0.423, fy: 0.469, region: 'Kota Serang', evidence: 'CV. ARDI ROBATH ABADI, LINK. KELAPA DUA NO.4 KAGUNGAN SERANG' },
      ] },
      { label: 'papan nama CV. Ardi Robath Abadi', regions: ["Kota Serang"], photos: [
        { k: 'g1283', alt: 'Papan nama CV. Ardi Robath Abadi', w: 800, h: 600, fx: 0.539, fy: 0.509, region: 'Kota Serang', evidence: 'CV. ARDI ROBATH ABADI, LINK. KELAPA DUA NO.4 KAGUNGAN SERANG' },
      ] },
    ],
  },
  {
    slug: 'fifgroup', name: 'FIFGROUP', cat: 'Perkantoran & Perusahaan', photoCount: 2, jobCount: 1, regions: ["Lebak (Rangkasbitung)"],
    jobs: [
      { label: 'neon box FIFGROUP', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1561', alt: 'Neon box kotak FIFGROUP, neon box FIFGROUP', w: 800, h: 600, fx: 0.457, fy: 0.609, region: 'Lebak (Rangkasbitung)', evidence: 'FIFGROUP sign blue panel: \'RANGKASBITUNG\'' },
        { k: 'g1562', alt: 'Neon box kotak FIFGROUP, neon box FIFGROUP', w: 600, h: 800, fx: 0.422, fy: 0.626, region: 'Lebak (Rangkasbitung)', evidence: 'FIFGROUP sign blue panel: \'RANGKASBITUNG\'' },
      ] },
    ],
  },
  {
    slug: 'pt-deep-digital-development', name: 'PT Deep Digital Development', cat: 'Perkantoran & Perusahaan', caseSlug: 'pt-deep-digital-development', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'logo dan huruf interior lobi', regions: [], photos: [
        { k: 'g0003', alt: 'Logo dinding PT Deep Digital Development, logo dan huruf interior lobi', w: 600, h: 800, fx: 0.453, fy: 0.512 },
      ] },
      { label: 'Logo dinding kantor', regions: [], photos: [
        { k: 'g0364', alt: 'Logo dinding PT Deep Digital Development, Logo dinding kantor', w: 800, h: 600, fx: 0.414, fy: 0.556 },
      ] },
    ],
  },
  {
    slug: 'pt-dwi-guna-jayatan', name: 'PT Dwi Guna Jayatan', cat: 'Perkantoran & Perusahaan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'Huruf LED PT Dwi Guna Jayatan di dinding luar', regions: [], photos: [
        { k: 'g0661', alt: 'Huruf timbul led PT Dwi Guna Jayatan, Huruf LED PT Dwi Guna Jayatan di dinding luar', w: 800, h: 451, fx: 0.598, fy: 0.58 },
      ] },
      { label: 'Huruf LED PT Dwi Guna Jayatan malam hari', regions: [], photos: [
        { k: 'g0662', alt: 'Huruf timbul led PT Dwi Guna Jayatan, Huruf LED PT Dwi Guna Jayatan malam hari', w: 800, h: 451, fx: 0.473, fy: 0.438 },
      ] },
    ],
  },
  {
    slug: 'bri-link', name: 'BRI Link', cat: 'Perkantoran & Perusahaan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'TOKO BATU', regions: [], photos: [
        { k: 'g0526', alt: 'Neon box kotak BRI Link, TOKO BATU', w: 450, h: 800, fx: 0.485, fy: 0.37 },
      ] },
    ],
  },
  {
    slug: 'bumi-mutiara-serang', name: 'Bumi Mutiara Serang', cat: 'Perkantoran & Perusahaan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf fasad gedung Bumi Mutiara Serang', regions: [], photos: [
        { k: 'g0042', alt: 'Huruf timbul Bumi Mutiara Serang, huruf fasad gedung Bumi Mutiara Serang', w: 800, h: 450, fx: 0.46, fy: 0.57 },
      ] },
    ],
  },
  {
    slug: 'cibalung-hills', name: 'CIBALUNG HILLS', cat: 'Perkantoran & Perusahaan', photoCount: 1, jobCount: 1, regions: ["Pandeglang"],
    jobs: [
      { label: 'Gerbang Cibalung Hills', regions: ["Pandeglang"], photos: [
        { k: 'g0459', alt: 'Papan nama CIBALUNG HILLS, Gerbang Cibalung Hills', w: 800, h: 450, fx: 0.533, fy: 0.446, region: 'Pandeglang', evidence: 'CIBALUNG HILLS' },
      ] },
    ],
  },
  {
    slug: 'gyan-patriot', name: 'GYAN PATRIOT', cat: 'Perkantoran & Perusahaan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'sign Gyan Patriot Residence', regions: [], photos: [
        { k: 'g1087', alt: 'Papan nama GYAN PATRIOT, sign Gyan Patriot Residence', w: 800, h: 450, fx: 0.308, fy: 0.776 },
      ] },
    ],
  },
  {
    slug: 'ms-consultant', name: 'MS Consultant', cat: 'Perkantoran & Perusahaan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan nama di lantai', regions: [], photos: [
        { k: 'g1700', alt: 'Papan nama MS Consultant, papan nama di lantai', w: 600, h: 800, fx: 0.45, fy: 0.458 },
      ] },
    ],
  },
  {
    slug: 'pt-saga-inti-promosindo', name: 'PT Saga Inti Promosindo', cat: 'Perkantoran & Perusahaan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box logo perusahaan', regions: [], photos: [
        { k: 'g0160', alt: 'Neon box kotak PT Saga Inti Promosindo, neon box logo perusahaan', w: 800, h: 450, fx: 0.537, fy: 0.364 },
      ] },
    ],
  },
  {
    slug: 'telkomsel-krakatau', name: 'Telkomsel Krakatau', cat: 'Perkantoran & Perusahaan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'sign tiang Telkomsel Krakatau', regions: [], photos: [
        { k: 'g1593', alt: 'Neon box kotak Telkomsel Krakatau, sign tiang Telkomsel Krakatau', w: 600, h: 800, fx: 0.445, fy: 0.376 },
      ] },
    ],
  },
  {
    slug: 'pengerjaan-lain-instansi-pemerintahan', name: 'Pengerjaan lain', cat: 'Instansi & Pemerintahan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'pemasangan huruf merah interior', regions: [], photos: [
        { k: 'g1083', alt: 'Huruf timbul Pengerjaan lain, pemasangan huruf merah interior', w: 450, h: 800, fx: 0.559, fy: 0.549 },
      ] },
      { label: 'pemasangan wayfinding terminal', regions: [], photos: [
        { k: 'g1383', alt: 'Wayfinding Pengerjaan lain, pemasangan wayfinding terminal', w: 600, h: 800, fx: 0.43, fy: 0.432 },
      ] },
    ],
  },
  {
    slug: 'pln', name: 'PLN', cat: 'Instansi & Pemerintahan', caseSlug: 'pln', photoCount: 42, jobCount: 26, regions: ["Banten", "Cilegon", "Kabupaten Tangerang", "Kota Serang"],
    jobs: [
      { label: 'KANTOR PERWAKILAN SERANG', regions: [], photos: [
        { k: 'g0332', alt: 'Papan nama PLN, KANTOR PERWAKILAN SERANG', w: 600, h: 800, fx: 0.482, fy: 0.51 },
        { k: 'g0333', alt: 'Papan nama PLN, KANTOR PERWAKILAN SERANG', w: 600, h: 800, fx: 0.471, fy: 0.469 },
        { k: 'g0330', alt: 'Papan nama PLN, KANTOR PERWAKILAN SERANG', w: 800, h: 600, fx: 0.514, fy: 0.37 },
        { k: 'g0331', alt: 'Papan nama PLN, KANTOR PERWAKILAN SERANG', w: 600, h: 800, fx: 0.501, fy: 0.369 },
        { k: 'g0334', alt: 'Papan nama PLN, KANTOR PERWAKILAN SERANG', w: 600, h: 800, fx: 0.488, fy: 0.516 },
      ] },
      { label: 'ULTG Citra Raya fasad hijau', regions: ["Kabupaten Tangerang"], photos: [
        { k: 'g0808', alt: 'Huruf timbul PLN, ULTG Citra Raya fasad hijau', w: 800, h: 600, fx: 0.548, fy: 0.653, region: 'Kabupaten Tangerang', evidence: 'teks foto: "...PLN | ULTG Citra Raya fasad hijau | Huruf timbul di..."' },
        { k: 'g0805', alt: 'Huruf timbul PLN, ULTG Citra Raya fasad hijau', w: 600, h: 800, fx: 0.424, fy: 0.479, region: 'Kabupaten Tangerang', evidence: 'teks foto: "...PLN | ULTG Citra Raya fasad hijau | Huruf timbul di..."' },
        { k: 'g0806', alt: 'Huruf timbul PLN, ULTG Citra Raya fasad hijau', w: 600, h: 800, fx: 0.45, fy: 0.439, region: 'Kabupaten Tangerang', evidence: 'teks foto: "...PLN | ULTG Citra Raya fasad hijau | Huruf timbul di..."' },
        { k: 'g0807', alt: 'Huruf timbul PLN, ULTG Citra Raya fasad hijau', w: 600, h: 800, fx: 0.611, fy: 0.611, region: 'Kabupaten Tangerang', evidence: 'teks foto: "...PLN | ULTG Citra Raya fasad hijau | Huruf timbul di..."' },
        { k: 'g0809', alt: 'Huruf timbul PLN, ULTG Citra Raya fasad hijau', w: 600, h: 800, fx: 0.499, fy: 0.519, region: 'Kabupaten Tangerang', evidence: 'teks foto: "...PLN | ULTG Citra Raya fasad hijau | Huruf timbul di..."' },
      ] },
      { label: 'PLN Terbaik', regions: [], photos: [
        { k: 'g0742', alt: 'Logo dinding PLN, PLN Terbaik', w: 800, h: 600, fx: 0.564, fy: 0.455 },
        { k: 'g0743', alt: 'Logo dinding PLN, PLN Terbaik', w: 800, h: 600, fx: 0.474, fy: 0.49 },
      ] },
      { label: 'UPT Cilegon Sawarna Creativity Lounge', regions: ["Cilegon"], photos: [
        { k: 'g0790', alt: 'Papan nama PLN, UPT Cilegon Sawarna Creativity Lounge', w: 600, h: 800, fx: 0.514, fy: 0.433, region: 'Cilegon', evidence: 'teks foto: "...PLN | UPT Cilegon Sawarna Creativity Lounge | P..."' },
        { k: 'g0791', alt: 'Papan nama PLN, UPT Cilegon Sawarna Creativity Lounge', w: 600, h: 800, fx: 0.527, fy: 0.385, region: 'Cilegon', evidence: 'teks foto: "...PLN | UPT Cilegon Sawarna Creativity Lounge | C..."' },
      ] },
      { label: 'monumen gerbang UPT Cilegon', regions: ["Cilegon"], photos: [
        { k: 'g0013', alt: 'Totem PLN, monumen gerbang UPT Cilegon', w: 450, h: 800, fx: 0.506, fy: 0.527, region: 'Cilegon', evidence: 'teks foto: "...PLN | monumen gerbang UPT Cilegon | papan PLN biru di gerbang s..."' },
      ] },
      { label: 'Sawarna Creativity Lounge UPT Cilegon', regions: ["Cilegon"], photos: [
        { k: 'g0020', alt: 'Papan nama PLN, Sawarna Creativity Lounge UPT Cilegon', w: 600, h: 800, fx: 0.508, fy: 0.519, region: 'Cilegon', evidence: 'teks foto: "...Sawarna Creativity Lounge UPT Cilegon | papan cokelat menyala malam..."' },
      ] },
      { label: 'Logo PLN di dinding interior', regions: ["Banten"], photos: [
        { k: 'g0545', alt: 'Logo dinding PLN, Logo PLN di dinding interior', w: 800, h: 450, fx: 0.577, fy: 0.495, region: 'Banten', evidence: 'PLN Electricity Services / UNIT LAYANAN BANTEN UTARA' },
      ] },
      { label: 'Papan Sawarna Creativity Lounge UPT Cilegon', regions: ["Cilegon"], photos: [
        { k: 'g0559', alt: 'Papan nama PLN, Papan Sawarna Creativity Lounge UPT Cilegon', w: 800, h: 450, fx: 0.502, fy: 0.37, region: 'Cilegon', evidence: 'teks foto: "...Sawarna Creativity Lounge UPT Cilegon | Papan kayu huruf perak terg..."' },
      ] },
      { label: 'Papan Sawarna Creativity Lounge', regions: ["Cilegon"], photos: [
        { k: 'g0560', alt: 'Papan nama PLN, Papan Sawarna Creativity Lounge', w: 450, h: 800, fx: 0.46, fy: 0.375, region: 'Cilegon', evidence: 'teks foto: "...berdiri miring di tanah | UPT Cilegon..."' },
      ] },
      { label: 'Papan Sawarna Creativity Lounge terpasang di gedung', regions: ["Cilegon"], photos: [
        { k: 'g0561', alt: 'Papan nama PLN, Papan Sawarna Creativity Lounge terpasang di gedung', w: 800, h: 450, fx: 0.519, fy: 0.509, region: 'Cilegon', evidence: 'teks foto: "...ng di gedung | Gedung PLN UPT Cilegon tampak depan | UPT Cilegon..."' },
      ] },
      { label: 'Papan Sawarna Creativity Lounge di gedung', regions: ["Cilegon"], photos: [
        { k: 'g0562', alt: 'Papan nama PLN, Papan Sawarna Creativity Lounge di gedung', w: 450, h: 800, fx: 0.538, fy: 0.456, region: 'Cilegon', evidence: 'teks foto: "...| Sudut vertikal gedung | UPT Cilegon..."' },
      ] },
      { label: 'Papan Sawarna Creativity Lounge malam hari', regions: ["Cilegon"], photos: [
        { k: 'g0563', alt: 'Papan nama PLN, Papan Sawarna Creativity Lounge malam hari', w: 450, h: 800, fx: 0.556, fy: 0.428, region: 'Cilegon', evidence: 'teks foto: "...dung menyala malam hari | UPT Cilegon..."' },
      ] },
      { label: 'Papan Kantor Perwakilan Serang PLN Icon Plus', regions: ["Kota Serang"], photos: [
        { k: 'g0604', alt: 'Papan nama PLN, Papan Kantor Perwakilan Serang PLN Icon Plus', w: 800, h: 451, fx: 0.471, fy: 0.366, region: 'Kota Serang', evidence: 'KANTOR PERWAKILAN SERANG / PLN Icon Plus' },
      ] },
      { label: 'Logo PLN di dinding kayu interior', regions: ["Banten"], photos: [
        { k: 'g0639', alt: 'Logo dinding PLN, Logo PLN di dinding kayu interior', w: 451, h: 800, fx: 0.591, fy: 0.421, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'UPT Cilegon Sawarna Creativity Lounge malam', regions: ["Cilegon"], photos: [
        { k: 'g0792', alt: 'Papan nama PLN, UPT Cilegon Sawarna Creativity Lounge malam', w: 600, h: 800, fx: 0.651, fy: 0.376, region: 'Cilegon', evidence: 'teks foto: "...PLN | UPT Cilegon Sawarna Creativity Lounge mal..."' },
      ] },
      { label: 'Logo PLN di workshop', regions: [], photos: [
        { k: 'g0800', alt: 'Logo dinding PLN, Logo PLN di workshop', w: 600, h: 800, fx: 0.507, fy: 0.448 },
      ] },
      { label: 'ULTG Citra Raya interior', regions: ["Kabupaten Tangerang"], photos: [
        { k: 'g0802', alt: 'Huruf timbul stainless PLN, ULTG Citra Raya interior', w: 800, h: 600, fx: 0.383, fy: 0.656, region: 'Kabupaten Tangerang', evidence: 'teks foto: "...PLN | ULTG Citra Raya interior | Pemasangan huruf d..."' },
      ] },
      { label: 'Tulisan motivasi dinding WORK', regions: [], photos: [
        { k: 'g0736', alt: 'Logo dinding PLN, Tulisan motivasi dinding WORK', w: 800, h: 600, fx: 0.487, fy: 0.476 },
        { k: 'g0737', alt: 'Logo dinding PLN, Tulisan motivasi dinding WORK', w: 600, h: 800, fx: 0.458, fy: 0.471 },
        { k: 'g0738', alt: 'Logo dinding PLN, Tulisan motivasi dinding WORK', w: 800, h: 600, fx: 0.455, fy: 0.434 },
        { k: 'g0744', alt: 'Logo dinding PLN, Tulisan motivasi dinding WORK', w: 800, h: 600, fx: 0.459, fy: 0.469 },
        { k: 'g0745', alt: 'Logo dinding PLN, Tulisan motivasi dinding WORK', w: 800, h: 600, fx: 0.466, fy: 0.466 },
      ] },
      { label: 'Tulisan focus++ dinding', regions: [], photos: [
        { k: 'g0739', alt: 'Logo dinding PLN, Tulisan focus++ dinding', w: 800, h: 600, fx: 0.452, fy: 0.46 },
        { k: 'g0740', alt: 'Logo dinding PLN, Tulisan focus++ dinding', w: 800, h: 600, fx: 0.421, fy: 0.433 },
        { k: 'g0741', alt: 'Logo dinding PLN, Tulisan focus++ dinding', w: 800, h: 600, fx: 0.448, fy: 0.432 },
      ] },
      { label: 'Huruf WORK LIFE BALANCE', regions: [], photos: [
        { k: 'g0795', alt: 'Huruf timbul stainless PLN, Huruf WORK LIFE BALANCE', w: 800, h: 600, fx: 0.516, fy: 0.519 },
      ] },
      { label: 'Penunjuk Musholla', regions: [], photos: [
        { k: 'g0797', alt: 'Wayfinding PLN, Penunjuk Musholla', w: 800, h: 600, fx: 0.477, fy: 0.579 },
      ] },
      { label: 'Kaligrafi Allah', regions: [], photos: [
        { k: 'g0798', alt: 'Logo dinding PLN, Kaligrafi Allah', w: 600, h: 800, fx: 0.523, fy: 0.513 },
      ] },
      { label: 'Kaligrafi Muhammad', regions: [], photos: [
        { k: 'g0799', alt: 'Logo dinding PLN, Kaligrafi Muhammad', w: 600, h: 800, fx: 0.534, fy: 0.532 },
      ] },
      { label: 'Penunjuk Musholla terpasang', regions: [], photos: [
        { k: 'g0801', alt: 'Wayfinding PLN, Penunjuk Musholla terpasang', w: 600, h: 800, fx: 0.363, fy: 0.542 },
      ] },
      { label: 'Huruf WORK LIFE BALANCE terpasang', regions: [], photos: [
        { k: 'g0803', alt: 'Huruf timbul PLN, Huruf WORK LIFE BALANCE terpasang', w: 800, h: 600, fx: 0.475, fy: 0.588 },
      ] },
      { label: 'Huruf ULTG Citra Raya', regions: ["Kabupaten Tangerang"], photos: [
        { k: 'g0804', alt: 'Huruf timbul stainless PLN, Huruf ULTG Citra Raya', w: 600, h: 800, fx: 0.712, fy: 0.614, region: 'Kabupaten Tangerang', evidence: 'teks foto: "...tidak terbaca | Huruf ULTG Citra Raya | Huruf dinding tampak sampin..."' },
      ] },
    ],
  },
  {
    slug: 'polda-banten-polres-cilegon', name: 'Polda Banten, Polres Cilegon', cat: 'Instansi & Pemerintahan', caseSlug: 'polda-banten-polres-cilegon', photoCount: 23, jobCount: 14, regions: ["Banten", "Cilegon"],
    jobs: [
      { label: 'Pusat Pelayanan Terpadu Polres Cilegon', regions: ["Cilegon"], photos: [
        { k: 'g1193', alt: 'Huruf timbul Polda Banten, Polres Cilegon, Pusat Pelayanan Terpadu Polres Cilegon', w: 800, h: 600, fx: 0.408, fy: 0.446, region: 'Cilegon', evidence: 'teks foto: "...Polres Cilegon | Pusat Pelayanan Terpadu Pol..."' },
        { k: 'g1194', alt: 'Huruf timbul Polda Banten, Polres Cilegon, Pusat Pelayanan Terpadu Polres Cilegon', w: 800, h: 600, fx: 0.434, fy: 0.447, region: 'Cilegon', evidence: 'teks foto: "...Polres Cilegon | Pusat Pelayanan Terpadu Pol..."' },
        { k: 'g1449', alt: 'Huruf timbul led Polda Banten, Polres Cilegon, Pusat Pelayanan Terpadu Polres Cilegon', w: 800, h: 600, fx: 0.511, fy: 0.354, region: 'Cilegon', evidence: 'teks foto: "...Polres Cilegon | Pusat Pelayanan Terpadu Pol..."' },
      ] },
      { label: 'lambang Reskrim fasad gedung', regions: [], photos: [
        { k: 'g1490', alt: 'Logo dinding Polda Banten, Polres Cilegon, lambang Reskrim fasad gedung', w: 360, h: 800, fx: 0.443, fy: 0.559 },
        { k: 'g1491', alt: 'Logo dinding Polda Banten, Polres Cilegon, lambang Reskrim fasad gedung', w: 360, h: 800, fx: 0.537, fy: 0.47 },
        { k: 'g1487', alt: 'Logo dinding Polda Banten, Polres Cilegon, lambang Reskrim fasad gedung', w: 360, h: 800, fx: 0.406, fy: 0.391 },
        { k: 'g1488', alt: 'Logo dinding Polda Banten, Polres Cilegon, lambang Reskrim fasad gedung', w: 360, h: 800, fx: 0.437, fy: 0.51 },
        { k: 'g1489', alt: 'Logo dinding Polda Banten, Polres Cilegon, lambang Reskrim fasad gedung', w: 360, h: 800, fx: 0.442, fy: 0.507 },
      ] },
      { label: 'lambang Reskrim bentuk perisai', regions: [], photos: [
        { k: 'g1480', alt: 'Logo dinding Polda Banten, Polres Cilegon, lambang Reskrim bentuk perisai', w: 360, h: 800, fx: 0.559, fy: 0.438 },
        { k: 'g1479', alt: 'Logo dinding Polda Banten, Polres Cilegon, lambang Reskrim bentuk perisai', w: 360, h: 800, fx: 0.488, fy: 0.415 },
      ] },
      { label: 'huruf di atas pintu kayu', regions: [], photos: [
        { k: 'g1632', alt: 'Huruf timbul Polda Banten, Polres Cilegon, huruf di atas pintu kayu', w: 600, h: 800, fx: 0.494, fy: 0.331 },
        { k: 'g1633', alt: 'Huruf timbul Polda Banten, Polres Cilegon, huruf di atas pintu kayu', w: 800, h: 600, fx: 0.499, fy: 0.449 },
      ] },
      { label: 'pemasangan logo Regident di dinding', regions: [], photos: [
        { k: 'g1058', alt: 'Logo dinding Polda Banten, Polres Cilegon, pemasangan logo Regident di dinding', w: 450, h: 800, fx: 0.594, fy: 0.603 },
      ] },
      { label: 'huruf Pusat Pelayanan Terpadu di halaman', regions: ["Cilegon"], photos: [
        { k: 'g1191', alt: 'Huruf timbul Polda Banten, Polres Cilegon, huruf Pusat Pelayanan Terpadu di halaman', w: 800, h: 600, fx: 0.497, fy: 0.464, region: 'Cilegon', evidence: 'teks foto: "...Polres Cilegon | huruf Pusat Pelayanan Terpa..."' },
      ] },
      { label: 'Pusat Pelayanan Terpadu malam', regions: ["Cilegon"], photos: [
        { k: 'g1217', alt: 'Huruf timbul led Polda Banten, Polres Cilegon, Pusat Pelayanan Terpadu malam', w: 800, h: 600, fx: 0.456, fy: 0.431, region: 'Cilegon', evidence: 'teks foto: "...Polres Cilegon | Pusat Pelayanan Terpadu mal..."' },
      ] },
      { label: 'Pusat Pelayanan Terpadu malam dekat', regions: ["Cilegon"], photos: [
        { k: 'g1218', alt: 'Huruf timbul led Polda Banten, Polres Cilegon, Pusat Pelayanan Terpadu malam dekat', w: 800, h: 600, fx: 0.479, fy: 0.422, region: 'Cilegon', evidence: 'teks foto: "...Polres Cilegon | Pusat Pelayanan Terpadu mal..."' },
      ] },
      { label: 'huruf di atas pintu', regions: [], photos: [
        { k: 'g1636', alt: 'Huruf timbul Polda Banten, Polres Cilegon, huruf di atas pintu', w: 600, h: 800, fx: 0.447, fy: 0.539 },
        { k: 'g1635', alt: 'Huruf timbul Polda Banten, Polres Cilegon, huruf di atas pintu', w: 600, h: 800, fx: 0.476, fy: 0.358 },
      ] },
      { label: 'logo dinding ruang kantor', regions: [], photos: [
        { k: 'g1699', alt: 'Logo dinding Polda Banten, Polres Cilegon, logo dinding ruang kantor', w: 800, h: 600, fx: 0.606, fy: 0.693 },
      ] },
      { label: 'dinding interior dengan poster informasi', regions: ["Cilegon"], photos: [
        { k: 'g1192', alt: 'Lainnya Polda Banten, Polres Cilegon, dinding interior dengan poster informasi', w: 800, h: 600, fx: 0.55, fy: 0.556, region: 'Cilegon', evidence: 'SATLANTAS POLRES CILEGON (poster persyaratan penerbitan SIM)' },
      ] },
      { label: 'papan kuning di dinding gedung', regions: ["Banten"], photos: [
        { k: 'g1634', alt: 'Papan nama Polda Banten, Polres Cilegon, papan kuning di dinding gedung', w: 600, h: 800, fx: 0.418, fy: 0.51, region: 'Banten', evidence: 'DIREKTORAT RESERSE KRIMINAL KHUSUS POLDA BANTEN' },
      ] },
      { label: 'papan arah lantai gedung', regions: [], photos: [
        { k: 'c0037', alt: 'Papan nama Polda Banten, Polres Cilegon, papan arah lantai gedung', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
      { label: 'papan informasi akrilik dinding', regions: ["Cilegon"], photos: [
        { k: 'c0038', alt: 'Papan nama Polda Banten, Polres Cilegon, papan informasi akrilik dinding', w: 794, h: 409, fx: 0.5, fy: 0.5, region: 'Cilegon' },
      ] },
    ],
  },
  {
    slug: 'pertamina-gas-negara', name: 'Pertamina Gas Negara', cat: 'Instansi & Pemerintahan', caseSlug: 'pertamina-gas-negara', photoCount: 19, jobCount: 11, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'logo pgn dinding interior', regions: [], photos: [
        { k: 'g1619', alt: 'Logo dinding Pertamina Gas Negara, logo pgn dinding interior', w: 600, h: 800, fx: 0.481, fy: 0.532 },
        { k: 'g1600', alt: 'Logo dinding Pertamina Gas Negara, logo pgn dinding interior', w: 600, h: 800, fx: 0.583, fy: 0.557 },
        { k: 'g1615', alt: 'Logo dinding Pertamina Gas Negara, logo pgn dinding interior', w: 600, h: 800, fx: 0.371, fy: 0.616 },
        { k: 'g1616', alt: 'Logo dinding Pertamina Gas Negara, logo pgn dinding interior', w: 600, h: 800, fx: 0.329, fy: 0.526 },
        { k: 'g1618', alt: 'Logo dinding Pertamina Gas Negara, logo pgn dinding interior', w: 600, h: 800, fx: 0.475, fy: 0.604 },
      ] },
      { label: 'papan Master Control Station Bojonegara', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1613', alt: 'Papan nama Pertamina Gas Negara, papan Master Control Station Bojonegara', w: 800, h: 600, fx: 0.494, fy: 0.363, region: 'Kabupaten Serang', evidence: 'teks foto: "... papan Master Control Station Bojonegara | papan nama selesai | Bojone..."' },
        { k: 'g1614', alt: 'Papan nama Pertamina Gas Negara, papan Master Control Station Bojonegara', w: 600, h: 800, fx: 0.493, fy: 0.366, region: 'Kabupaten Serang', evidence: 'teks foto: "... papan Master Control Station Bojonegara | tampak jauh papan nama | Bo..."' },
        { k: 'g1612', alt: 'Papan nama Pertamina Gas Negara, papan Master Control Station Bojonegara', w: 800, h: 600, fx: 0.508, fy: 0.466, region: 'Kabupaten Serang', evidence: 'teks foto: "... papan Master Control Station Bojonegara | pekerja memasang huruf papa..."' },
      ] },
      { label: 'logo dinding interior biru', regions: [], photos: [
        { k: 'g1620', alt: 'Logo dinding Pertamina Gas Negara, logo dinding interior biru', w: 600, h: 800, fx: 0.505, fy: 0.515 },
        { k: 'g1621', alt: 'Logo dinding Pertamina Gas Negara, logo dinding interior biru', w: 600, h: 800, fx: 0.5, fy: 0.494 },
      ] },
      { label: 'totem depan gedung', regions: [], photos: [
        { k: 'g1626', alt: 'Totem Pertamina Gas Negara, totem depan gedung', w: 600, h: 800, fx: 0.534, fy: 0.654 },
        { k: 'g1627', alt: 'Totem Pertamina Gas Negara, totem depan gedung', w: 600, h: 800, fx: 0.565, fy: 0.622 },
      ] },
      { label: 'logo pgn fasad gedung', regions: [], photos: [
        { k: 'g1599', alt: 'Logo dinding Pertamina Gas Negara, logo pgn fasad gedung', w: 600, h: 800, fx: 0.565, fy: 0.621 },
      ] },
      { label: 'logo Pertamina Gas dinding interior', regions: [], photos: [
        { k: 'g1617', alt: 'Logo dinding Pertamina Gas Negara, logo Pertamina Gas dinding interior', w: 600, h: 800, fx: 0.568, fy: 0.488 },
      ] },
      { label: 'logo di kaca interior', regions: [], photos: [
        { k: 'g1622', alt: 'Logo dinding Pertamina Gas Negara, logo di kaca interior', w: 600, h: 800, fx: 0.527, fy: 0.659 },
      ] },
      { label: 'logo dinding interior', regions: [], photos: [
        { k: 'g1623', alt: 'Logo dinding Pertamina Gas Negara, logo dinding interior', w: 800, h: 600, fx: 0.639, fy: 0.548 },
      ] },
      { label: 'logo di pintu kaca', regions: [], photos: [
        { k: 'g1624', alt: 'Logo dinding Pertamina Gas Negara, logo di pintu kaca', w: 600, h: 800, fx: 0.459, fy: 0.513 },
      ] },
      { label: 'papan selamat datang Stasiun Gas Bojonegara', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1628', alt: 'Papan nama Pertamina Gas Negara, papan selamat datang Stasiun Gas Bojonegara', w: 600, h: 800, fx: 0.48, fy: 0.348, region: 'Kabupaten Serang', evidence: 'teks foto: "...an selamat datang Stasiun Gas Bojonegara | teks terbaca | Bojonegara..."' },
      ] },
      { label: 'pengerjaan fasad gedung', regions: [], photos: [
        { k: 'g1625', alt: 'Lainnya Pertamina Gas Negara, pengerjaan fasad gedung', w: 600, h: 800, fx: 0.458, fy: 0.517 },
      ] },
    ],
  },
  {
    slug: 'bpjs-ketenagakerjaan', name: 'BPJS Ketenagakerjaan', cat: 'Instansi & Pemerintahan', caseSlug: 'bpjs-ketenagakerjaan', photoCount: 18, jobCount: 14, regions: ["Banten", "Cilegon", "Kota Serang"],
    jobs: [
      { label: 'Logo dinding BPJS Ketenagakerjaan Kantor Wilayah Banten', regions: ["Banten"], photos: [
        { k: 'g0547', alt: 'Logo dinding BPJS Ketenagakerjaan, Logo dinding BPJS Ketenagakerjaan Kantor Wilayah Banten', w: 800, h: 450, fx: 0.457, fy: 0.422, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0548', alt: 'Logo dinding BPJS Ketenagakerjaan, Logo dinding BPJS Ketenagakerjaan Kantor Wilayah Banten', w: 800, h: 450, fx: 0.487, fy: 0.46, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0546', alt: 'Logo dinding BPJS Ketenagakerjaan, Logo dinding BPJS Ketenagakerjaan Kantor Wilayah Banten', w: 600, h: 800, fx: 0.44, fy: 0.5, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'papan nama BPJS Ketenagakerjaan Cilegon', regions: ["Cilegon"], photos: [
        { k: 'g1466', alt: 'Neon box kotak BPJS Ketenagakerjaan, papan nama BPJS Ketenagakerjaan Cilegon', w: 800, h: 360, fx: 0.451, fy: 0.49, region: 'Cilegon', evidence: 'teks foto: "...pan nama BPJS Ketenagakerjaan Cilegon | scaffolding di depan gedung..."' },
        { k: 'g1467', alt: 'Neon box kotak BPJS Ketenagakerjaan, papan nama BPJS Ketenagakerjaan Cilegon', w: 360, h: 800, fx: 0.455, fy: 0.5, region: 'Cilegon', evidence: 'teks foto: "...pan nama BPJS Ketenagakerjaan Cilegon | tampak vertikal gedung deng..."' },
      ] },
      { label: 'neon box tiang BPJS Ketenagakerjaan', regions: ["Cilegon"], photos: [
        { k: 'g1468', alt: 'Neon box kotak BPJS Ketenagakerjaan, neon box tiang BPJS Ketenagakerjaan', w: 360, h: 800, fx: 0.408, fy: 0.427, region: 'Cilegon', evidence: 'Pole sign: \'BPJS Ketenagakerjaan\' / \'Cilegon\'' },
        { k: 'g1470', alt: 'Neon box kotak BPJS Ketenagakerjaan, neon box tiang BPJS Ketenagakerjaan', w: 360, h: 800, fx: 0.417, fy: 0.316, region: 'Cilegon', evidence: 'Lit pole sign: \'Cilegon\' (BPJS Ketenagakerjaan)' },
      ] },
      { label: 'totem Kantor Wilayah Banten', regions: ["Banten"], photos: [
        { k: 'g0046', alt: 'Totem BPJS Ketenagakerjaan, totem Kantor Wilayah Banten', w: 800, h: 800, fx: 0.479, fy: 0.542, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'Logo dinding BPJS', regions: [], photos: [
        { k: 'g0521', alt: 'Logo dinding BPJS Ketenagakerjaan', w: 800, h: 600, fx: 0.404, fy: 0.442 },
      ] },
      { label: 'Fasad BPJS malam', regions: [], photos: [
        { k: 'g0536', alt: 'Huruf timbul led BPJS Ketenagakerjaan, Fasad BPJS malam', w: 800, h: 360, fx: 0.497, fy: 0.638 },
      ] },
      { label: 'Logo dinding lobi', regions: [], photos: [
        { k: 'g0726', alt: 'Logo dinding BPJS Ketenagakerjaan, Logo dinding lobi', w: 800, h: 600, fx: 0.495, fy: 0.491 },
      ] },
      { label: 'neon box BPJS Ketenagakerjaan Cilegon', regions: ["Cilegon"], photos: [
        { k: 'g1471', alt: 'Neon box kotak BPJS Ketenagakerjaan, neon box BPJS Ketenagakerjaan Cilegon', w: 800, h: 360, fx: 0.309, fy: 0.483, region: 'Cilegon', evidence: 'teks foto: "...neon box BPJS Ketenagakerjaan Cilegon | sign menyala malam, teks Ci..."' },
      ] },
      { label: 'Totem hijau-kuning', regions: ["Banten"], photos: [
        { k: 'g0422', alt: 'Totem BPJS Ketenagakerjaan, Totem hijau-kuning', w: 450, h: 800, fx: 0.578, fy: 0.431, region: 'Banten', evidence: 'BPJS Ketenagakerjaan Kantor Wilayah BANTEN / Jl. Jend Achmad Yani No. 154 Serang - 42118' },
      ] },
      { label: 'Panel papan besar hijau kuning biru di workshop', regions: ["Kota Serang"], photos: [
        { k: 'g0585', alt: 'Papan nama BPJS Ketenagakerjaan, Panel papan besar hijau kuning biru di workshop', w: 800, h: 451, fx: 0.526, fy: 0.408, region: 'Kota Serang', evidence: 'BPJS Ketenagakerjaan Kantor Wilayah BANTEN / Jl. Jend Achmad Yani No. 154' },
      ] },
      { label: 'Panel papan besar di workshop', regions: ["Kota Serang"], photos: [
        { k: 'g0586', alt: 'Papan nama BPJS Ketenagakerjaan, Panel papan besar di workshop', w: 800, h: 451, fx: 0.623, fy: 0.468, region: 'Kota Serang', evidence: 'BPJS Ketenagakerjaan Kantor Wilayah BANTEN / Jl. Jend Achmad Yani No. 154' },
      ] },
      { label: 'neon box tiang tepi jalan', regions: ["Cilegon"], photos: [
        { k: 'g1469', alt: 'Neon box BPJS Ketenagakerjaan, neon box tiang tepi jalan', w: 360, h: 800, fx: 0.467, fy: 0.328, region: 'Cilegon', evidence: 'Pole sign: \'BPJS Ketenagakerjaan\' / \'Cilegon\'' },
      ] },
      { label: 'neon box BPJS Ketenagakerjaan', regions: ["Cilegon"], photos: [
        { k: 'g1472', alt: 'Neon box BPJS Ketenagakerjaan, neon box BPJS Ketenagakerjaan', w: 360, h: 800, fx: 0.442, fy: 0.339, region: 'Cilegon' },
      ] },
      { label: 'dokumentasi Google Maps', regions: ["Kota Serang"], photos: [
        { k: 'm0001', alt: 'Signage BPJS Ketenagakerjaan, dokumentasi Google Maps (foto Google Maps)', w: 400, h: 711, fx: 0.5, fy: 0.5, region: 'Kota Serang' },
      ] },
    ],
  },
  {
    slug: 'pt-flextech-packaging-indonesia', name: 'PT. FLEXTECH PACKAGING INDONESIA', cat: 'Instansi & Pemerintahan', caseSlug: 'pt-flextech-packaging-indonesia', photoCount: 12, jobCount: 2, regions: [],
    jobs: [
      { label: 'huruf timbul fasad pabrik', regions: [], photos: [
        { k: 'g1452', alt: 'Huruf timbul PT. FLEXTECH PACKAGING INDONESIA, huruf timbul fasad pabrik', w: 800, h: 600, fx: 0.523, fy: 0.606 },
        { k: 'g1454', alt: 'Huruf timbul PT. FLEXTECH PACKAGING INDONESIA, huruf timbul fasad pabrik', w: 800, h: 600, fx: 0.526, fy: 0.584 },
        { k: 'g1456', alt: 'Huruf timbul PT. FLEXTECH PACKAGING INDONESIA, huruf timbul fasad pabrik', w: 800, h: 600, fx: 0.508, fy: 0.491 },
        { k: 'g1457', alt: 'Huruf timbul PT. FLEXTECH PACKAGING INDONESIA, huruf timbul fasad pabrik', w: 800, h: 600, fx: 0.496, fy: 0.439 },
        { k: 'g1451', alt: 'Huruf timbul PT. FLEXTECH PACKAGING INDONESIA, huruf timbul fasad pabrik', w: 600, h: 800, fx: 0.463, fy: 0.518 },
        { k: 'g1453', alt: 'Huruf timbul PT. FLEXTECH PACKAGING INDONESIA, huruf timbul fasad pabrik', w: 800, h: 600, fx: 0.44, fy: 0.465 },
        { k: 'g1455', alt: 'Huruf timbul PT. FLEXTECH PACKAGING INDONESIA, huruf timbul fasad pabrik', w: 800, h: 600, fx: 0.472, fy: 0.505 },
      ] },
      { label: 'huruf LED dinding pagar pabrik', regions: [], photos: [
        { k: 'g1473', alt: 'Huruf timbul led PT. FLEXTECH PACKAGING INDONESIA, huruf LED dinding pagar pabrik', w: 800, h: 360, fx: 0.461, fy: 0.473 },
        { k: 'g1474', alt: 'Huruf timbul led PT. FLEXTECH PACKAGING INDONESIA, huruf LED dinding pagar pabrik', w: 800, h: 360, fx: 0.458, fy: 0.406 },
        { k: 'g1475', alt: 'Huruf timbul led PT. FLEXTECH PACKAGING INDONESIA, huruf LED dinding pagar pabrik', w: 800, h: 360, fx: 0.502, fy: 0.575 },
        { k: 'g1476', alt: 'Huruf timbul led PT. FLEXTECH PACKAGING INDONESIA, huruf LED dinding pagar pabrik', w: 800, h: 360, fx: 0.422, fy: 0.497 },
        { k: 'g1477', alt: 'Huruf timbul led PT. FLEXTECH PACKAGING INDONESIA, huruf LED dinding pagar pabrik', w: 800, h: 360, fx: 0.425, fy: 0.519 },
      ] },
    ],
  },
  {
    slug: 'bpbd', name: 'BPBD', cat: 'Instansi & Pemerintahan', caseSlug: 'bpbd', photoCount: 11, jobCount: 3, regions: ["Cilegon"],
    jobs: [
      { label: 'Pemasangan logo BPBD', regions: ["Cilegon"], photos: [
        { k: 'g0480', alt: 'Neon box bulat BPBD, Pemasangan logo BPBD', w: 600, h: 800, fx: 0.407, fy: 0.465 },
        { k: 'g0481', alt: 'Neon box bulat BPBD, Pemasangan logo BPBD', w: 600, h: 800, fx: 0.588, fy: 0.56 },
        { k: 'g0482', alt: 'Neon box bulat BPBD, Pemasangan logo BPBD', w: 375, h: 800, fx: 0.445, fy: 0.597 },
        { k: 'g0485', alt: 'Neon box bulat BPBD, Pemasangan logo BPBD', w: 375, h: 800, fx: 0.569, fy: 0.599, region: 'Cilegon', evidence: 'PUSDALOPS KOTA CILEGON (BPBD)' },
        { k: 'g0487', alt: 'Neon box bulat BPBD, Pemasangan logo BPBD', w: 600, h: 800, fx: 0.407, fy: 0.712 },
        { k: 'g0488', alt: 'Neon box bulat BPBD, Pemasangan logo BPBD', w: 600, h: 800, fx: 0.494, fy: 0.738 },
        { k: 'g0490', alt: 'Neon box bulat BPBD, Pemasangan logo BPBD', w: 375, h: 800, fx: 0.488, fy: 0.678 },
        { k: 'g0489', alt: 'Neon box bulat BPBD, Pemasangan logo BPBD', w: 375, h: 800, fx: 0.568, fy: 0.67 },
      ] },
      { label: 'Logo BPBD', regions: [], photos: [
        { k: 'g0476', alt: 'Neon box bulat BPBD, Logo BPBD', w: 800, h: 450, fx: 0.509, fy: 0.392 },
        { k: 'g0477', alt: 'Neon box bulat BPBD, Logo BPBD', w: 800, h: 450, fx: 0.522, fy: 0.425 },
      ] },
      { label: 'Pusda Ops Kota Cilegon', regions: ["Cilegon"], photos: [
        { k: 'g0484', alt: 'Huruf timbul stainless BPBD, Pusda Ops Kota Cilegon', w: 450, h: 800, fx: 0.522, fy: 0.437, region: 'Cilegon', evidence: 'teks foto: "...BPBD | Pusda Ops Kota Cilegon | Huruf stainless Pusda Ops K..."' },
      ] },
    ],
  },
  {
    slug: 'kantor-pertanahan-kota-serang', name: 'Kantor Pertanahan Kota Serang', cat: 'Instansi & Pemerintahan', caseSlug: 'kantor-pertanahan-kota-serang', photoCount: 8, jobCount: 5, regions: ["Kota Serang"],
    jobs: [
      { label: 'gedung Kantor Pertanahan Kota Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1429', alt: 'Huruf timbul Kantor Pertanahan Kota Serang, gedung Kantor Pertanahan Kota Serang', w: 600, h: 800, fx: 0.485, fy: 0.743, region: 'Kota Serang', evidence: 'teks foto: "...Kantor Pertanahan Kota Serang | gedung Kantor Pertanahan Ko..."' },
        { k: 'g1435', alt: 'Huruf timbul Kantor Pertanahan Kota Serang, gedung Kantor Pertanahan Kota Serang', w: 600, h: 800, fx: 0.45, fy: 0.695, region: 'Kota Serang', evidence: 'teks foto: "...Kantor Pertanahan Kota Serang | gedung Kantor Pertanahan Ko..."' },
      ] },
      { label: 'fasad Kantor Pertanahan Kota Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1430', alt: 'Huruf timbul Kantor Pertanahan Kota Serang, fasad Kantor Pertanahan Kota Serang', w: 800, h: 600, fx: 0.479, fy: 0.485, region: 'Kota Serang', evidence: 'teks foto: "...Kantor Pertanahan Kota Serang | fasad Kantor Pertanahan Kot..."' },
        { k: 'g1431', alt: 'Huruf timbul Kantor Pertanahan Kota Serang, fasad Kantor Pertanahan Kota Serang', w: 800, h: 600, fx: 0.533, fy: 0.574, region: 'Kota Serang', evidence: 'teks foto: "...Kantor Pertanahan Kota Serang | fasad Kantor Pertanahan Kot..."' },
      ] },
      { label: 'logo dinding Kantor Pertanahan', regions: ["Kota Serang"], photos: [
        { k: 'g1433', alt: 'Huruf timbul stainless Kantor Pertanahan Kota Serang, logo dinding Kantor Pertanahan', w: 600, h: 800, fx: 0.509, fy: 0.394, region: 'Kota Serang', evidence: 'teks foto: "...Kantor Pertanahan Kota Serang | logo dinding Kantor Pertana..."' },
        { k: 'g1434', alt: 'Huruf timbul stainless Kantor Pertanahan Kota Serang, logo dinding Kantor Pertanahan', w: 800, h: 600, fx: 0.427, fy: 0.39, region: 'Kota Serang', evidence: 'teks foto: "...Kantor Pertanahan Kota Serang | logo dinding Kantor Pertana..."' },
      ] },
      { label: 'gedung Perwakilan Kantor Pertanahan Kota Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1428', alt: 'Huruf timbul Kantor Pertanahan Kota Serang, gedung Perwakilan Kantor Pertanahan Kota Serang', w: 800, h: 600, fx: 0.555, fy: 0.661, region: 'Kota Serang', evidence: 'teks foto: "...Kantor Pertanahan Kota Serang | gedung Perwakilan Kantor Pe..."' },
      ] },
      { label: 'logo dinding Kantor Pertanahan Kota Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1432', alt: 'Huruf timbul stainless Kantor Pertanahan Kota Serang, logo dinding Kantor Pertanahan Kota Serang', w: 800, h: 600, fx: 0.466, fy: 0.439, region: 'Kota Serang', evidence: 'teks foto: "...Kantor Pertanahan Kota Serang | logo dinding Kantor Pertana..."' },
      ] },
    ],
  },
  {
    slug: 'kp-panggang', name: 'Kp. Panggang', cat: 'Instansi & Pemerintahan', photoCount: 8, jobCount: 3, regions: [],
    jobs: [
      { label: 'gapura Kp. Panggang', regions: [], photos: [
        { k: 'g1313', alt: 'Papan nama Kp. Panggang, gapura Kp. Panggang', w: 800, h: 600, fx: 0.452, fy: 0.43 },
        { k: 'g1308', alt: 'Papan nama Kp. Panggang, gapura Kp. Panggang', w: 800, h: 600, fx: 0.481, fy: 0.407 },
        { k: 'g1309', alt: 'Papan nama Kp. Panggang, gapura Kp. Panggang', w: 800, h: 600, fx: 0.514, fy: 0.484 },
        { k: 'g1314', alt: 'Papan nama Kp. Panggang, gapura Kp. Panggang', w: 600, h: 800, fx: 0.434, fy: 0.508 },
      ] },
      { label: 'pemasangan gapura Kp. Panggang', regions: [], photos: [
        { k: 'g1310', alt: 'Papan nama Kp. Panggang, pemasangan gapura Kp. Panggang', w: 800, h: 600, fx: 0.552, fy: 0.577 },
        { k: 'g1311', alt: 'Papan nama Kp. Panggang, pemasangan gapura Kp. Panggang', w: 800, h: 600, fx: 0.612, fy: 0.543 },
        { k: 'g1312', alt: 'Papan nama Kp. Panggang, pemasangan gapura Kp. Panggang', w: 800, h: 600, fx: 0.478, fy: 0.444 },
      ] },
      { label: 'gapura Kp. Panggang malam', regions: [], photos: [
        { k: 'g1327', alt: 'Papan nama Kp. Panggang, gapura Kp. Panggang malam', w: 800, h: 600, fx: 0.342, fy: 0.38 },
      ] },
    ],
  },
  {
    slug: 'pmi-banten', name: 'PMI Banten', cat: 'Instansi & Pemerintahan', caseSlug: 'pmi-banten', photoCount: 8, jobCount: 4, regions: ["Banten"],
    jobs: [
      { label: 'Podcast PMI Banten', regions: ["Banten"], photos: [
        { k: 'g0751', alt: 'Neon box custom PMI Banten, Podcast PMI Banten', w: 800, h: 600, fx: 0.46, fy: 0.496, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0752', alt: 'Neon box custom PMI Banten, Podcast PMI Banten', w: 800, h: 600, fx: 0.491, fy: 0.481, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0750', alt: 'Neon box custom PMI Banten, Podcast PMI Banten', w: 800, h: 600, fx: 0.379, fy: 0.48, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'Studio Podcast PMI Banten', regions: ["Banten"], photos: [
        { k: 'g0753', alt: 'Neon box custom PMI Banten, Studio Podcast PMI Banten', w: 600, h: 800, fx: 0.422, fy: 0.646, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0754', alt: 'Neon box custom PMI Banten, Studio Podcast PMI Banten', w: 800, h: 600, fx: 0.564, fy: 0.597, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0755', alt: 'Neon box custom PMI Banten, Studio Podcast PMI Banten', w: 600, h: 800, fx: 0.491, fy: 0.628, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'Gedung Serbaguna Pusdiklat & TUK LSP PMI', regions: ["Banten"], photos: [
        { k: 'g0012', alt: 'Papan nama PMI Banten, Gedung Serbaguna Pusdiklat & TUK LSP PMI', w: 800, h: 375, fx: 0.496, fy: 0.343, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'Papan Gedung Serbaguna Pusdiklat & TUK LSP PMI Provinsi Banten', regions: ["Banten"], photos: [
        { k: 'g0549', alt: 'Papan nama PMI Banten, Papan Gedung Serbaguna Pusdiklat & TUK LSP PMI Provinsi Banten', w: 800, h: 375, fx: 0.414, fy: 0.527, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'krakatau-posco', name: 'Krakatau Posco', cat: 'Instansi & Pemerintahan', caseSlug: 'krakatau-posco', photoCount: 5, jobCount: 1, regions: [],
    jobs: [
      { label: 'Energy Center Krakatau Posco', regions: [], photos: [
        { k: 'g1354', alt: 'Huruf timbul stainless Krakatau Posco, Energy Center Krakatau Posco', w: 800, h: 600, fx: 0.354, fy: 0.577 },
        { k: 'g1355', alt: 'Huruf timbul stainless Krakatau Posco, Energy Center Krakatau Posco', w: 800, h: 600, fx: 0.515, fy: 0.528 },
        { k: 'g1356', alt: 'Huruf timbul stainless Krakatau Posco, Energy Center Krakatau Posco', w: 800, h: 600, fx: 0.506, fy: 0.512 },
        { k: 'g1352', alt: 'Huruf timbul stainless Krakatau Posco, Energy Center Krakatau Posco', w: 800, h: 600, fx: 0.482, fy: 0.624 },
        { k: 'g1353', alt: 'Huruf timbul stainless Krakatau Posco, Energy Center Krakatau Posco', w: 800, h: 600, fx: 0.502, fy: 0.546 },
      ] },
    ],
  },
  {
    slug: 'tirta', name: 'Tirta', cat: 'Instansi & Pemerintahan', photoCount: 4, jobCount: 2, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'papan informasi tepi jalan', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1763', alt: 'Papan nama Tirta, papan informasi tepi jalan', w: 600, h: 800, fx: 0.473, fy: 0.293, region: 'Kabupaten Serang', evidence: 'tirta Medical Centre - Jl. Raya Serang KM. 63 Kel. Nambo Ilir Kec. Kibin Kab. Serang 42185' },
        { k: 'g1765', alt: 'Papan nama Tirta, papan informasi tepi jalan', w: 600, h: 800, fx: 0.43, fy: 0.393, region: 'Kabupaten Serang', evidence: 'tirta Medical Centre - Jl. Raya Serang KM. 63 Kel. Nambo Ilir Kec. Kibin Kab. Serang 42185' },
        { k: 'g1766', alt: 'Papan nama Tirta, papan informasi tepi jalan', w: 800, h: 600, fx: 0.553, fy: 0.389, region: 'Kabupaten Serang', evidence: 'tirta Medical Centre - Jl. Raya Serang KM. 63 Kel. Nambo Ilir Kec. Kibin Kab. Serang 42185 Telp. 0254-8409-403' },
      ] },
      { label: 'papan informasi dan gedung', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1764', alt: 'Papan nama Tirta, papan informasi dan gedung', w: 800, h: 600, fx: 0.399, fy: 0.34, region: 'Kabupaten Serang', evidence: 'tirta Medical Centre - Jl. Raya Serang KM. 63 Kel. Nambo Ilir Kec. Kibin Kab. Serang 42185' },
      ] },
    ],
  },
  {
    slug: 'alun-alun-kota-cilegon', name: 'ALUN-ALUN KOTA CILEGON', cat: 'Instansi & Pemerintahan', photoCount: 3, jobCount: 3, regions: ["Cilegon"],
    jobs: [
      { label: 'huruf warna-warni alun-alun', regions: ["Cilegon"], photos: [
        { k: 'g1219', alt: 'Huruf timbul led ALUN-ALUN KOTA CILEGON, huruf warna-warni alun-alun', w: 800, h: 600, fx: 0.521, fy: 0.634, region: 'Cilegon', evidence: 'teks foto: "...ALUN-ALUN KOTA CILEGON | huruf warna-warni alun-alun..."' },
      ] },
      { label: 'huruf alun-alun close up', regions: ["Cilegon"], photos: [
        { k: 'g1220', alt: 'Huruf timbul led ALUN-ALUN KOTA CILEGON, huruf alun-alun close up', w: 800, h: 600, fx: 0.52, fy: 0.422, region: 'Cilegon', evidence: 'teks foto: "...ALUN-ALUN KOTA CILEGON | huruf alun-alun close up | ..."' },
      ] },
      { label: 'huruf alun-alun malam', regions: ["Cilegon"], photos: [
        { k: 'g1221', alt: 'Huruf timbul led ALUN-ALUN KOTA CILEGON, huruf alun-alun malam', w: 800, h: 600, fx: 0.472, fy: 0.3, region: 'Cilegon', evidence: 'teks foto: "...ALUN-ALUN KOTA CILEGON | huruf alun-alun malam | hur..."' },
      ] },
    ],
  },
  {
    slug: 'dinsos-kab-serang', name: 'Dinsos Kab. Serang', cat: 'Instansi & Pemerintahan', photoCount: 3, jobCount: 2, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'Sekretariat SLRT Kule Bangkit', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1186', alt: 'Papan nama Dinsos Kab. Serang, Sekretariat SLRT Kule Bangkit', w: 800, h: 600, fx: 0.467, fy: 0.556, region: 'Kabupaten Serang', evidence: 'teks foto: "...Dinsos Kab. Serang | Sekretariat SLRT Kule Bangk..."' },
        { k: 'g1187', alt: 'Papan nama Dinsos Kab. Serang, Sekretariat SLRT Kule Bangkit', w: 800, h: 600, fx: 0.465, fy: 0.524, region: 'Kabupaten Serang', evidence: 'teks foto: "...Dinsos Kab. Serang | Sekretariat SLRT Kule Bangk..."' },
      ] },
      { label: 'Sekretariat SLRT Kule Bangkit tampak samping', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1188', alt: 'Papan nama Dinsos Kab. Serang, Sekretariat SLRT Kule Bangkit tampak samping', w: 800, h: 600, fx: 0.411, fy: 0.524, region: 'Kabupaten Serang', evidence: 'teks foto: "...Dinsos Kab. Serang | Sekretariat SLRT Kule Bangk..."' },
      ] },
    ],
  },
  {
    slug: 'div-humas-community-development', name: 'DIV. HUMAS & COMMUNITY DEVELOPMENT', cat: 'Instansi & Pemerintahan', photoCount: 3, jobCount: 2, regions: ["Cilegon"],
    jobs: [
      { label: 'huruf fasad Suralaya P U', regions: ["Cilegon"], photos: [
        { k: 'g1106', alt: 'Huruf timbul DIV. HUMAS & COMMUNITY DEVELOPMENT, huruf fasad Suralaya P U', w: 600, h: 800, fx: 0.444, fy: 0.535, region: 'Cilegon', evidence: 'DIV. HUMAS & COMMUNITY DEVELOPMENT SURALAYA P U' },
        { k: 'g1107', alt: 'Huruf timbul DIV. HUMAS & COMMUNITY DEVELOPMENT, huruf fasad Suralaya P U', w: 600, h: 800, fx: 0.494, fy: 0.553, region: 'Cilegon', evidence: 'DIV. HUMAS & COMMUNITY DEVELOPMENT SURALAYA P U' },
      ] },
      { label: 'huruf divisi humas gedung', regions: [], photos: [
        { k: 'g1103', alt: 'Huruf timbul DIV. HUMAS & COMMUNITY DEVELOPMENT, huruf divisi humas gedung', w: 600, h: 800, fx: 0.488, fy: 0.613 },
      ] },
    ],
  },
  {
    slug: 'kementerian-hukum-dan-hak-asasi-manusia', name: 'Kementerian Hukum dan Hak Asasi Manusia', cat: 'Instansi & Pemerintahan', photoCount: 4, jobCount: 3, regions: ["Banten", "Kota Serang"],
    jobs: [
      { label: 'Kantor Wilayah Banten dinding lobi', regions: ["Banten"], photos: [
        { k: 'g1200', alt: 'Logo dinding Kementerian Hukum dan Hak Asasi Manusia, Kantor Wilayah Banten dinding lobi', w: 800, h: 600, fx: 0.515, fy: 0.405, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g1201', alt: 'Logo dinding Kementerian Hukum dan Hak Asasi Manusia, Kantor Wilayah Banten dinding lobi', w: 800, h: 600, fx: 0.518, fy: 0.345, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'Kantor Wilayah Banten ruang rapat', regions: ["Banten"], photos: [
        { k: 'g1199', alt: 'Logo dinding Kementerian Hukum dan Hak Asasi Manusia, Kantor Wilayah Banten ruang rapat', w: 800, h: 600, fx: 0.481, fy: 0.488, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
      { label: 'huruf timbul luar ruang corporate university', regions: ["Kota Serang"], photos: [
        { k: 'c0006', alt: 'Huruf timbul Kementerian Hukum dan Hak Asasi Manusia, huruf timbul luar ruang corporate university', w: 794, h: 409, fx: 0.5, fy: 0.5, region: 'Kota Serang' },
      ] },
    ],
  },
  {
    slug: 'pengadilan-agama-rangkasbitung', name: 'Pengadilan Agama Rangkasbitung', cat: 'Instansi & Pemerintahan', photoCount: 3, jobCount: 3, regions: ["Lebak (Rangkasbitung)"],
    jobs: [
      { label: 'pemasangan huruf resepsionis pengadilan', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1248', alt: 'Logo dinding Pengadilan Agama Rangkasbitung, pemasangan huruf resepsionis pengadilan', w: 800, h: 600, fx: 0.476, fy: 0.621, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...Pengadilan Agama Rangkasbitung | pemasangan huruf resepsioni..."' },
      ] },
      { label: 'huruf resepsionis pengadilan agama', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1249', alt: 'Logo dinding Pengadilan Agama Rangkasbitung, huruf resepsionis pengadilan agama', w: 800, h: 600, fx: 0.385, fy: 0.648, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...Pengadilan Agama Rangkasbitung | huruf resepsionis pengadila..."' },
      ] },
      { label: 'huruf pintu Pengadilan Agama Rangkasbitung', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1250', alt: 'Logo dinding Pengadilan Agama Rangkasbitung, huruf pintu Pengadilan Agama Rangkasbitung', w: 800, h: 600, fx: 0.501, fy: 0.408, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...Pengadilan Agama Rangkasbitung | huruf pintu Pengadilan Agam..."' },
      ] },
    ],
  },
  {
    slug: 'presisi', name: 'PRESISI', cat: 'Instansi & Pemerintahan', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'logo Polri Presisi ruang kantor', regions: [], photos: [
        { k: 'g1458', alt: 'Logo dinding PRESISI, logo Polri Presisi ruang kantor', w: 800, h: 600, fx: 0.501, fy: 0.426 },
        { k: 'g1459', alt: 'Logo dinding PRESISI, logo Polri Presisi ruang kantor', w: 800, h: 600, fx: 0.488, fy: 0.482 },
      ] },
      { label: 'logo Polri dan huruf Presisi', regions: [], photos: [
        { k: 'g1777', alt: 'Logo dinding PRESISI, logo Polri dan huruf Presisi', w: 800, h: 450, fx: 0.402, fy: 0.474 },
      ] },
    ],
  },
  {
    slug: 'batalyon-13', name: 'Batalyon-13', cat: 'Instansi & Pemerintahan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'logo angka 13 dinding gedung', regions: [], photos: [
        { k: 'g1552', alt: 'Logo dinding Batalyon-13, logo angka 13 dinding gedung', w: 800, h: 600, fx: 0.518, fy: 0.455 },
      ] },
      { label: 'huruf fasad Batalyon-13', regions: [], photos: [
        { k: 'g1553', alt: 'Huruf timbul Batalyon-13, huruf fasad Batalyon-13', w: 800, h: 600, fx: 0.467, fy: 0.475 },
      ] },
    ],
  },
  {
    slug: 'bhayangkari', name: 'Bhayangkari', cat: 'Instansi & Pemerintahan', photoCount: 2, jobCount: 1, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'papan nama Bhayangkari', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1212', alt: 'Papan nama Bhayangkari', w: 600, h: 800, fx: 0.513, fy: 0.569, region: 'Kabupaten Serang', evidence: 'PERSATUAN ISTRI ANGGOTA POLRI BHAYANGKARI DAERAH BANTEN PENGURUS CABANG SERANG, JL. BHAYANGKARA CISAIT KRAGILAN - SERANG' },
        { k: 'g1211', alt: 'Papan nama Bhayangkari', w: 600, h: 800, fx: 0.583, fy: 0.516, region: 'Kabupaten Serang', evidence: 'PERSATUAN ISTRI ANGGOTA POLRI BHAYANGKARI DAERAH BANTEN PENGURUS CABANG SERANG, JL. BHAYANGKARA CISAIT KRAGILAN - SERANG' },
      ] },
    ],
  },
  {
    slug: 'imigrasi-cilegon', name: 'Imigrasi Cilegon', cat: 'Instansi & Pemerintahan', photoCount: 3, jobCount: 1, regions: ["Cilegon"],
    jobs: [
      { label: 'huruf timbul Imigrasi Cilegon', regions: ["Cilegon"], photos: [
        { k: 'g1305', alt: 'Huruf timbul led Imigrasi Cilegon, huruf timbul Imigrasi Cilegon', w: 800, h: 600, fx: 0.557, fy: 0.296, region: 'Cilegon', evidence: 'teks foto: "...Imigrasi Cilegon | huruf timbul Imigrasi Cileg..."' },
        { k: 'g1306', alt: 'Huruf timbul led Imigrasi Cilegon, huruf timbul Imigrasi Cilegon', w: 800, h: 600, fx: 0.538, fy: 0.319, region: 'Cilegon', evidence: 'teks foto: "...Imigrasi Cilegon | huruf timbul Imigrasi Cileg..."' },
        { k: 'g1307', alt: 'Huruf timbul Imigrasi Cilegon, huruf timbul Imigrasi Cilegon', w: 800, h: 600, fx: 0.544, fy: 0.543, region: 'Cilegon' },
      ] },
    ],
  },
  {
    slug: 'indonesia-power', name: 'Indonesia Power', cat: 'Instansi & Pemerintahan', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'sign Indonesia Power Care', regions: [], photos: [
        { k: 'g1104', alt: 'Logo dinding Indonesia Power, sign Indonesia Power Care', w: 800, h: 600, fx: 0.509, fy: 0.454 },
        { k: 'g1105', alt: 'Logo dinding Indonesia Power, sign Indonesia Power Care', w: 800, h: 600, fx: 0.574, fy: 0.48 },
      ] },
    ],
  },
  {
    slug: 'masjid-al-hidayah-polres-cilegon', name: 'Masjid AL-HIDAYAH Polres Cilegon', cat: 'Instansi & Pemerintahan', photoCount: 2, jobCount: 2, regions: ["Cilegon"],
    jobs: [
      { label: 'huruf dinding masjid Polres Cilegon', regions: ["Cilegon"], photos: [
        { k: 'g1237', alt: 'Huruf timbul Masjid AL-HIDAYAH Polres Cilegon, huruf dinding masjid Polres Cilegon', w: 800, h: 600, fx: 0.503, fy: 0.505, region: 'Cilegon', evidence: 'teks foto: "...Masjid AL-HIDAYAH Polres Cilegon | huruf dinding masjid Polres..."' },
      ] },
      { label: 'huruf masjid malam silau lampu', regions: ["Cilegon"], photos: [
        { k: 'g1238', alt: 'Huruf timbul led Masjid AL-HIDAYAH Polres Cilegon, huruf masjid malam silau lampu', w: 800, h: 600, fx: 0.44, fy: 0.45, region: 'Cilegon', evidence: 'teks foto: "...Masjid AL-HIDAYAH Polres Cilegon | huruf masjid malam silau la..."' },
      ] },
    ],
  },
  {
    slug: 'pln-haleyora-power', name: 'PLN Haleyora Power', cat: 'Instansi & Pemerintahan', photoCount: 2, jobCount: 1, regions: ["Banten"],
    jobs: [
      { label: 'Unit Layanan Banten Utara', regions: ["Banten"], photos: [
        { k: 'g0377', alt: 'Huruf timbul akrilik PLN Haleyora Power, Unit Layanan Banten Utara', w: 800, h: 600, fx: 0.613, fy: 0.51, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
        { k: 'g0780', alt: 'Logo dinding PLN Haleyora Power, Unit Layanan Banten Utara', w: 800, h: 600, fx: 0.572, fy: 0.528, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'polsek-serang', name: 'Polsek Serang', cat: 'Instansi & Pemerintahan', photoCount: 2, jobCount: 2, regions: ["Kota Serang"],
    jobs: [
      { label: 'papan nama Polsek Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1493', alt: 'Neon box kotak Polsek Serang, papan nama Polsek Serang', w: 800, h: 600, fx: 0.464, fy: 0.582, region: 'Kota Serang', evidence: 'Lit building sign: \'POLSEK SERANG\'' },
      ] },
      { label: 'sign tiang Polsek Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1494', alt: 'Neon box kotak Polsek Serang, sign tiang Polsek Serang', w: 360, h: 800, fx: 0.391, fy: 0.525, region: 'Kota Serang', evidence: 'Pole sign: \'POLISI\' / \'POLSEK SERANG\'' },
      ] },
    ],
  },
  {
    slug: 'pt-banten-lintas-samudera', name: 'PT. Banten Lintas Samudera', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Banten"],
    jobs: [
      { label: 'huruf timbul PT. Banten Lintas Samudera', regions: ["Banten"], photos: [
        { k: 'g1363', alt: 'Huruf timbul PT. Banten Lintas Samudera', w: 800, h: 600, fx: 0.512, fy: 0.38, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'taman-lansia', name: 'Taman Lansia', cat: 'Instansi & Pemerintahan', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf neon taman malam', regions: [], photos: [
        { k: 'g1724', alt: 'Huruf timbul led Taman Lansia, huruf neon taman malam', w: 800, h: 600, fx: 0.507, fy: 0.492 },
        { k: 'g1725', alt: 'Huruf timbul led Taman Lansia, huruf neon taman malam', w: 800, h: 600, fx: 0.566, fy: 0.58 },
      ] },
    ],
  },
  {
    slug: 'babinsa-bpd-bumdes-linmas', name: 'BABINSA; BPD; BUMDES; LINMAS', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Pandeglang"],
    jobs: [
      { label: 'papan informasi desa', regions: ["Pandeglang"], photos: [
        { k: 'g1718', alt: 'Papan nama BABINSA; BPD; BUMDES; LINMAS, papan informasi desa', w: 800, h: 600, fx: 0.605, fy: 0.481, region: 'Pandeglang', evidence: 'PEMERINTAH KABUPATEN PANDEGLANG KECAMATAN PICUNG KANTOR DESA KOLELET' },
      ] },
    ],
  },
  {
    slug: 'bpbd-pusdalops-provinsi-banten', name: 'BPBD Pusdalops Provinsi Banten', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Banten"],
    jobs: [
      { label: 'logo dan huruf dinding Pusdalops', regions: ["Banten"], photos: [
        { k: 'g0010', alt: 'Logo dinding BPBD Pusdalops Provinsi Banten, logo dan huruf dinding Pusdalops', w: 375, h: 800, fx: 0.449, fy: 0.538, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'denpom', name: 'DENPOM', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf DENPOM di dinding', regions: [], photos: [
        { k: 'g1086', alt: 'Huruf timbul led DENPOM, huruf DENPOM di dinding', w: 800, h: 450, fx: 0.526, fy: 0.549 },
      ] },
    ],
  },
  {
    slug: 'kantor-kelurahan-kasunyatan', name: 'Kantor Kelurahan Kasunyatan', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'huruf di dinding kantor kelurahan', regions: ["Kota Serang"], photos: [
        { k: 'g1687', alt: 'Huruf timbul Kantor Kelurahan Kasunyatan, huruf di dinding kantor kelurahan', w: 800, h: 600, fx: 0.417, fy: 0.545, region: 'Kota Serang', evidence: 'teks foto: "...Kantor Kelurahan Kasunyatan | huruf di dinding kantor kel..."' },
      ] },
    ],
  },
  {
    slug: 'koramil-0212-ciomas', name: 'Koramil 0212 Ciomas', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'huruf timbul dinding Koramil', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0999', alt: 'Huruf timbul Koramil 0212 Ciomas, huruf timbul dinding Koramil', w: 800, h: 451, fx: 0.499, fy: 0.351, region: 'Kabupaten Serang', evidence: 'KORAMIL 0212 CIOMAS' },
      ] },
    ],
  },
  {
    slug: 'lebak', name: 'LEBAK', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Lebak (Rangkasbitung)"],
    jobs: [
      { label: 'Huruf gedung Lebak', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g0455', alt: 'Huruf timbul LEBAK, Huruf gedung Lebak', w: 800, h: 450, fx: 0.5, fy: 0.521, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...LEBAK | Huruf gedung Lebak | Huruf ..."' },
      ] },
    ],
  },
  {
    slug: 'pertamina-gas-negara-bojonegara-station', name: 'Pertamina Gas Negara Bojonegara Station', cat: 'Instansi & Pemerintahan', photoCount: 5, jobCount: 5, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'huruf timbul Bojonegara Station', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1030', alt: 'Huruf timbul stainless Pertamina Gas Negara Bojonegara Station, huruf timbul Bojonegara Station', w: 800, h: 600, fx: 0.548, fy: 0.631, region: 'Kabupaten Serang', evidence: 'teks foto: "...Pertamina Gas Negara Bojonegara Station | huruf timbul Bojone..."' },
      ] },
      { label: 'papan keselamatan zona kuning', regions: [], photos: [
        { k: 'g1031', alt: 'Papan nama Pertamina Gas Negara Bojonegara Station, papan keselamatan zona kuning', w: 800, h: 600, fx: 0.458, fy: 0.513 },
      ] },
      { label: 'papan aturan keselamatan', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1032', alt: 'Papan nama Pertamina Gas Negara Bojonegara Station, papan aturan keselamatan', w: 600, h: 800, fx: 0.47, fy: 0.392, region: 'Kabupaten Serang', evidence: 'SELAMAT DATANG DI AREA STASIUN GAS BOJONEGARA' },
      ] },
      { label: 'huruf dinding batu', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1611', alt: 'Huruf timbul stainless Pertamina Gas Negara Bojonegara Station, huruf dinding batu', w: 600, h: 800, fx: 0.562, fy: 0.579, region: 'Kabupaten Serang' },
      ] },
      { label: 'papan sambutan area stasiun gas', regions: ["Kabupaten Serang"], photos: [
        { k: 'c0004', alt: 'Papan nama Pertamina Gas Negara Bojonegara Station, papan sambutan area stasiun gas', w: 794, h: 409, fx: 0.5, fy: 0.5, region: 'Kabupaten Serang' },
      ] },
    ],
  },
  {
    slug: 'pmi-banten-podcast', name: 'PMI Banten Podcast', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Banten"],
    jobs: [
      { label: 'neon box interior podcast', regions: ["Banten"], photos: [
        { k: 'g0018', alt: 'Neon box custom PMI Banten Podcast, neon box interior podcast', w: 800, h: 600, fx: 0.357, fy: 0.512, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'polres-pandeglang', name: 'Polres Pandeglang', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Pandeglang"],
    jobs: [
      { label: 'gapura Polres Pandeglang', regions: ["Pandeglang"], photos: [
        { k: 'g1486', alt: 'Papan nama Polres Pandeglang, gapura Polres Pandeglang', w: 800, h: 360, fx: 0.558, fy: 0.47, region: 'Pandeglang', evidence: 'teks foto: "...Polres Pandeglang | gapura Polres Pandeglang | ..."' },
      ] },
    ],
  },
  {
    slug: 'pt-nusa-raya-energi-utama', name: 'PT. Nusa Raya Energi Utama', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Banten"],
    jobs: [
      { label: 'distributor resmi pelumas Pertamina area Banten', regions: ["Banten"], photos: [
        { k: 'g0994', alt: 'Papan nama PT. Nusa Raya Energi Utama, distributor resmi pelumas Pertamina area Banten', w: 800, h: 600, fx: 0.583, fy: 0.484, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'spkt-polda-banten', name: 'SPKT Polda Banten', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Banten"],
    jobs: [
      { label: 'signage SPKT malam', regions: ["Banten"], photos: [
        { k: 'g1001', alt: 'Huruf timbul led SPKT Polda Banten, signage SPKT malam', w: 800, h: 450, fx: 0.494, fy: 0.519, region: 'Banten', evidence: 'teks foto menyebut Banten (kota tidak tertera)' },
      ] },
    ],
  },
  {
    slug: 'sukahana', name: 'Sukahana', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'huruf gerbang Sukahana', regions: ["Kota Serang"], photos: [
        { k: 'g1256', alt: 'Huruf timbul Sukahana, huruf gerbang Sukahana', w: 800, h: 600, fx: 0.503, fy: 0.487, region: 'Kota Serang', evidence: 'SUKAWANA KONVEKSI (gapura kampung konveksi Sukawana, Kasemen)' },
      ] },
    ],
  },
  {
    slug: 'taman-simpang', name: 'TAMAN SIMPANG', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf taman kota', regions: [], photos: [
        { k: 'g1236', alt: 'Huruf timbul TAMAN SIMPANG, huruf taman kota', w: 800, h: 600, fx: 0.554, fy: 0.508 },
      ] },
    ],
  },
  {
    slug: 'wic', name: 'WIC', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf LED Weight Bridge WIC', regions: [], photos: [
        { k: 'g1605', alt: 'Huruf timbul led WIC, huruf LED Weight Bridge WIC', w: 800, h: 600, fx: 0.495, fy: 0.492 },
      ] },
    ],
  },
  {
    slug: 'pengerjaan-lain-kesehatan-pendidikan', name: 'Pengerjaan lain', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'huruf AIT-RJ close up', regions: [], photos: [
        { k: 'g1195', alt: 'Huruf timbul led, huruf AIT-RJ close up', w: 800, h: 600, fx: 0.439, fy: 0.367 },
      ] },
      { label: 'rambu larangan rumah sakit', regions: [], photos: [
        { k: 'g1711', alt: 'Standing sign, rambu larangan rumah sakit', w: 800, h: 600, fx: 0.585, fy: 0.49 },
      ] },
    ],
  },
  {
    slug: 'upt-puskesmas-petir', name: 'UPT Puskesmas Petir', cat: 'Kesehatan & Pendidikan', caseSlug: 'upt-puskesmas-petir', photoCount: 16, jobCount: 10, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'totem informasi malam', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1767', alt: 'Totem UPT Puskesmas Petir, totem informasi malam', w: 600, h: 800, fx: 0.454, fy: 0.451, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Petir | totem informasi malam | men..."' },
        { k: 'g1768', alt: 'Totem UPT Puskesmas Petir, totem informasi malam', w: 600, h: 800, fx: 0.322, fy: 0.564, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Petir | totem informasi malam | men..."' },
        { k: 'g1769', alt: 'Totem UPT Puskesmas Petir, totem informasi malam', w: 600, h: 800, fx: 0.416, fy: 0.508, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Petir | totem informasi malam | tam..."' },
        { k: 'g1770', alt: 'Totem UPT Puskesmas Petir, totem informasi malam', w: 600, h: 800, fx: 0.34, fy: 0.495, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Petir | totem informasi malam | tam..."' },
      ] },
      { label: 'huruf di loket puskesmas', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1712', alt: 'Huruf timbul UPT Puskesmas Petir, huruf di loket puskesmas', w: 800, h: 600, fx: 0.532, fy: 0.698, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Petir | huruf di loket puskesmas | ..."' },
        { k: 'g1713', alt: 'Huruf timbul UPT Puskesmas Petir, huruf di loket puskesmas', w: 800, h: 600, fx: 0.553, fy: 0.629, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Petir | huruf di loket puskesmas | ..."' },
      ] },
      { label: 'papan ruangan koridor', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1714', alt: 'Wayfinding UPT Puskesmas Petir, papan ruangan koridor', w: 600, h: 800, fx: 0.327, fy: 0.46, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Petir | papan ruangan koridor | fot..."' },
        { k: 'g1715', alt: 'Wayfinding UPT Puskesmas Petir, papan ruangan koridor', w: 600, h: 800, fx: 0.3, fy: 0.447, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Petir | papan ruangan koridor | kor..."' },
      ] },
      { label: 'totem informasi puskesmas', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1745', alt: 'Totem UPT Puskesmas Petir, totem informasi puskesmas', w: 600, h: 800, fx: 0.403, fy: 0.576, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Petir | totem informasi puskesmas |..."' },
      ] },
      { label: 'Totem menyala malam hari', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0685', alt: 'Totem UPT Puskesmas Petir, Totem menyala malam hari', w: 600, h: 800, fx: 0.436, fy: 0.596, region: 'Kabupaten Serang', evidence: 'PEMERINTAH KABUPATEN SERANG DINAS KESEHATAN UPT PUSKESMAS PETIR' },
      ] },
      { label: 'papan gantung ruangan', regions: [], photos: [
        { k: 'g1716', alt: 'Wayfinding UPT Puskesmas Petir, papan gantung ruangan', w: 600, h: 800, fx: 0.611, fy: 0.456 },
      ] },
      { label: 'pemasangan papan klinik', regions: [], photos: [
        { k: 'g1728', alt: 'Papan nama UPT Puskesmas Petir, pemasangan papan klinik', w: 600, h: 800, fx: 0.508, fy: 0.525 },
      ] },
      { label: 'papan penunjuk arah klinik', regions: [], photos: [
        { k: 'g1729', alt: 'Wayfinding UPT Puskesmas Petir, papan penunjuk arah klinik', w: 800, h: 600, fx: 0.489, fy: 0.467 },
      ] },
      { label: 'tiang penunjuk arah klinik', regions: [], photos: [
        { k: 'g1730', alt: 'Wayfinding UPT Puskesmas Petir, tiang penunjuk arah klinik', w: 600, h: 800, fx: 0.465, fy: 0.459 },
        { k: 'g1732', alt: 'Wayfinding UPT Puskesmas Petir, tiang penunjuk arah klinik', w: 600, h: 800, fx: 0.506, fy: 0.478 },
      ] },
      { label: 'tiang penunjuk arah malam', regions: [], photos: [
        { k: 'g1731', alt: 'Wayfinding UPT Puskesmas Petir, tiang penunjuk arah malam', w: 600, h: 800, fx: 0.536, fy: 0.546 },
      ] },
    ],
  },
  {
    slug: 'klinik-bilal-medika', name: 'KLINIK BILAL MEDIKA', cat: 'Kesehatan & Pendidikan', caseSlug: 'klinik-bilal-medika', photoCount: 9, jobCount: 3, regions: [],
    jobs: [
      { label: 'Huruf timbul atap klinik malam', regions: [], photos: [
        { k: 'g0758', alt: 'Huruf timbul led KLINIK BILAL MEDIKA, Huruf timbul atap klinik malam', w: 600, h: 800, fx: 0.561, fy: 0.05 },
        { k: 'g0759', alt: 'Huruf timbul led KLINIK BILAL MEDIKA, Huruf timbul atap klinik malam', w: 600, h: 800, fx: 0.551, fy: 0.05 },
        { k: 'g0760', alt: 'Huruf timbul led KLINIK BILAL MEDIKA, Huruf timbul atap klinik malam', w: 600, h: 800, fx: 0.545, fy: 0.05 },
        { k: 'g0767', alt: 'Huruf timbul led KLINIK BILAL MEDIKA, Huruf timbul atap klinik malam', w: 600, h: 800, fx: 0.468, fy: 0.02 },
        { k: 'g0770', alt: 'Huruf timbul led KLINIK BILAL MEDIKA, Huruf timbul atap klinik malam', w: 600, h: 800, fx: 0.495, fy: 0.02 },
        { k: 'g0766', alt: 'Huruf timbul KLINIK BILAL MEDIKA, Huruf timbul atap klinik malam', w: 600, h: 800, fx: 0.388, fy: 0.559 },
        { k: 'g0768', alt: 'Huruf timbul KLINIK BILAL MEDIKA, Huruf timbul atap klinik malam', w: 800, h: 600, fx: 0.409, fy: 0.453 },
      ] },
      { label: 'Huruf timbul atap klinik', regions: [], photos: [
        { k: 'g0769', alt: 'Huruf timbul led KLINIK BILAL MEDIKA, Huruf timbul atap klinik', w: 800, h: 600, fx: 0.369, fy: 0.584 },
      ] },
      { label: 'papan klinik malam', regions: [], photos: [
        { k: 'g1692', alt: 'Papan nama praktik KLINIK BILAL MEDIKA, papan klinik malam', w: 800, h: 600, fx: 0.531, fy: 0.564 },
      ] },
    ],
  },
  {
    slug: 'smkn-1-gunungkencana', name: 'SMKN 1 Gunungkencana', cat: 'Kesehatan & Pendidikan', caseSlug: 'smkn-1-gunungkencana', photoCount: 7, jobCount: 6, regions: ["Lebak (Rangkasbitung)"],
    jobs: [
      { label: 'huruf sekolah malam', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1097', alt: 'Huruf timbul led SMKN 1 Gunungkencana, huruf sekolah malam', w: 800, h: 600, fx: 0.537, fy: 0.537, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...SMKN 1 GUNUNGKENCANA | huruf sekolah malam | huruf..."' },
        { k: 'g1098', alt: 'Huruf timbul led SMKN 1 Gunungkencana, huruf sekolah malam', w: 800, h: 600, fx: 0.521, fy: 0.502, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...SMKN 1 GUNUNGKENCANA | huruf sekolah malam | menya..."' },
      ] },
      { label: 'huruf nama sekolah di pagar/atap', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1093', alt: 'Huruf timbul SMKN 1 Gunungkencana, huruf nama sekolah di pagar/atap', w: 800, h: 600, fx: 0.533, fy: 0.333, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...SMKN 1 GUNUNGKENCANA | huruf nama sekolah di pagar..."' },
      ] },
      { label: 'huruf nama sekolah', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1094', alt: 'Huruf timbul SMKN 1 Gunungkencana, huruf nama sekolah', w: 800, h: 600, fx: 0.507, fy: 0.46, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...SMKN 1 GUNUNGKENCANA | huruf nama sekolah | huruf ..."' },
      ] },
      { label: 'huruf nama sekolah tampak samping', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1095', alt: 'Huruf timbul SMKN 1 Gunungkencana, huruf nama sekolah tampak samping', w: 800, h: 600, fx: 0.463, fy: 0.392, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...SMKN 1 GUNUNGKENCANA | huruf nama sekolah tampak s..."' },
      ] },
      { label: 'pemasangan huruf sekolah', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1096', alt: 'Huruf timbul SMKN 1 Gunungkencana, pemasangan huruf sekolah', w: 800, h: 600, fx: 0.471, fy: 0.375, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...SMKN 1 GUNUNGKENCANA | pemasangan huruf sekolah | ..."' },
      ] },
      { label: 'huruf sekolah malam dekat', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g1099', alt: 'Huruf timbul led SMKN 1 Gunungkencana, huruf sekolah malam dekat', w: 800, h: 600, fx: 0.462, fy: 0.491, region: 'Lebak (Rangkasbitung)', evidence: 'teks foto: "...SMKN 1 GUNUNGKENCANA | huruf sekolah malam dekat |..."' },
      ] },
    ],
  },
  {
    slug: 'klinik-utama-sentra-medika', name: 'Klinik Utama Sentra Medika', cat: 'Kesehatan & Pendidikan', caseSlug: 'klinik-utama-sentra-medika', photoCount: 6, jobCount: 2, regions: [],
    jobs: [
      { label: 'Logo dinding resepsionis klinik', regions: [], photos: [
        { k: 'g0819', alt: 'Logo dinding Klinik Utama Sentra Medika, Logo dinding resepsionis klinik', w: 600, h: 800, fx: 0.558, fy: 0.651 },
        { k: 'g0820', alt: 'Logo dinding Klinik Utama Sentra Medika, Logo dinding resepsionis klinik', w: 600, h: 800, fx: 0.54, fy: 0.613 },
        { k: 'g0821', alt: 'Logo dinding Klinik Utama Sentra Medika, Logo dinding resepsionis klinik', w: 600, h: 800, fx: 0.493, fy: 0.373 },
        { k: 'g0830', alt: 'Logo dinding Klinik Utama Sentra Medika, Logo dinding resepsionis klinik', w: 600, h: 800, fx: 0.423, fy: 0.678 },
        { k: 'g0831', alt: 'Logo dinding Klinik Utama Sentra Medika, Logo dinding resepsionis klinik', w: 600, h: 800, fx: 0.414, fy: 0.516 },
      ] },
      { label: 'Papan nama Klinik Utama Sentra Medika', regions: [], photos: [
        { k: 'g0568', alt: 'Papan nama praktik Klinik Utama Sentra Medika, Papan nama Klinik Utama Sentra Medika', w: 450, h: 800, fx: 0.461, fy: 0.451 },
      ] },
    ],
  },
  {
    slug: 'drg-eries-sejahtera', name: 'drg. Eries Sejahtera', cat: 'Kesehatan & Pendidikan', photoCount: 5, jobCount: 2, regions: [],
    jobs: [
      { label: 'logo dinding klinik gigi', regions: [], photos: [
        { k: 'g1510', alt: 'Logo dinding drg. Eries Sejahtera, logo dinding klinik gigi', w: 800, h: 360, fx: 0.498, fy: 0.397 },
        { k: 'g1511', alt: 'Logo dinding drg. Eries Sejahtera, logo dinding klinik gigi', w: 360, h: 800, fx: 0.394, fy: 0.59 },
        { k: 'g1508', alt: 'Logo dinding drg. Eries Sejahtera, logo dinding klinik gigi', w: 360, h: 800, fx: 0.459, fy: 0.476 },
        { k: 'g1509', alt: 'Logo dinding drg. Eries Sejahtera, logo dinding klinik gigi', w: 800, h: 360, fx: 0.457, fy: 0.522 },
      ] },
      { label: 'papan nama Dokter Gigi drg Eries Sejahtera', regions: [], photos: [
        { k: 'g1507', alt: 'Papan nama praktik drg. Eries Sejahtera, papan nama Dokter Gigi drg Eries Sejahtera', w: 800, h: 360, fx: 0.499, fy: 0.406 },
      ] },
    ],
  },
  {
    slug: 'retina-glaukoma-center', name: 'Retina & Glaukoma Center', cat: 'Kesehatan & Pendidikan', photoCount: 5, jobCount: 4, regions: [],
    jobs: [
      { label: 'logo dinding Retina & Glaukoma Center', regions: [], photos: [
        { k: 'g1303', alt: 'Logo dinding Retina & Glaukoma Center', w: 800, h: 600, fx: 0.513, fy: 0.45 },
        { k: 'g1304', alt: 'Logo dinding Retina & Glaukoma Center', w: 800, h: 600, fx: 0.472, fy: 0.561 },
      ] },
      { label: 'logo dinding Retina & Glaukoma Center BPKH', regions: [], photos: [
        { k: 'g1298', alt: 'Logo dinding Retina & Glaukoma Center, logo dinding Retina & Glaukoma Center BPKH', w: 800, h: 600, fx: 0.487, fy: 0.44 },
      ] },
      { label: 'ruang tunggu Retina & Glaukoma Center', regions: [], photos: [
        { k: 'g1299', alt: 'Logo dinding Retina & Glaukoma Center, ruang tunggu Retina & Glaukoma Center', w: 800, h: 600, fx: 0.476, fy: 0.465 },
      ] },
      { label: 'pemasangan logo dinding', regions: [], photos: [
        { k: 'g1300', alt: 'Logo dinding Retina & Glaukoma Center, pemasangan logo dinding', w: 800, h: 600, fx: 0.387, fy: 0.526 },
      ] },
    ],
  },
  {
    slug: 'sdn-kampung-baru', name: 'SDN Kampung Baru', cat: 'Kesehatan & Pendidikan', caseSlug: 'sdn-kampung-baru', photoCount: 5, jobCount: 1, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'papan nama gerbang sekolah', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0273', alt: 'Papan nama SDN Kampung Baru, papan nama gerbang sekolah', w: 800, h: 450, fx: 0.431, fy: 0.311, region: 'Kabupaten Serang', evidence: '"SDN KAMPUNG BARU KECAMATAN PETIR"' },
        { k: 'g0275', alt: 'Papan nama SDN Kampung Baru, papan nama gerbang sekolah', w: 800, h: 360, fx: 0.365, fy: 0.46, region: 'Kabupaten Serang', evidence: '"PEMERINTAH KABUPATEN SERANG DINAS PENDIDIKAN DAN KEBUDAYAAN SDN KAMPUNG BARU KECAMATAN PETIR Jl. Desa Kampung Baru No 12 Desa Kampung Baru Kec. Petir Kab. Serang 42172"' },
        { k: 'g0276', alt: 'Papan nama SDN Kampung Baru, papan nama gerbang sekolah', w: 800, h: 450, fx: 0.37, fy: 0.383, region: 'Kabupaten Serang', evidence: '"SDN KAMPUNG BARU KECAMATAN PETIR"' },
        { k: 'g0272', alt: 'Papan nama SDN Kampung Baru, papan nama gerbang sekolah', w: 800, h: 450, fx: 0.458, fy: 0.401, region: 'Kabupaten Serang', evidence: '"PEMERINTAH KABUPATEN SERANG ... SDN KAMPUNG BARU KECAMATAN PETIR Jl. Desa Kampung Baru No 12 Desa Kampung Baru Kec. Petir Kab. Serang 42172"' },
        { k: 'g0274', alt: 'Papan nama SDN Kampung Baru, papan nama gerbang sekolah', w: 360, h: 800, fx: 0.505, fy: 0.444, region: 'Kabupaten Serang', evidence: '"PEMERINTAH KABUPATEN SERANG ... SDN KAMPUNG BARU KECAMATAN PETIR ... Kab. Serang 42172"' },
      ] },
    ],
  },
  {
    slug: 'smait-raudhatul-jannah', name: 'SMAIT Raudhatul Jannah', cat: 'Kesehatan & Pendidikan', photoCount: 6, jobCount: 6, regions: [],
    jobs: [
      { label: 'perakitan huruf Raudhatul Jannah di atap', regions: [], photos: [
        { k: 'g1161', alt: 'Huruf timbul SMAIT Raudhatul Jannah, perakitan huruf Raudhatul Jannah di atap', w: 800, h: 600, fx: 0.39, fy: 0.418 },
      ] },
      { label: 'perakitan huruf sekolah di atap', regions: [], photos: [
        { k: 'g1162', alt: 'Huruf timbul SMAIT Raudhatul Jannah, perakitan huruf sekolah di atap', w: 600, h: 800, fx: 0.423, fy: 0.42 },
      ] },
      { label: 'huruf Raudhatul Jan di lantai', regions: [], photos: [
        { k: 'g1163', alt: 'Huruf timbul SMAIT Raudhatul Jannah, huruf Raudhatul Jan di lantai', w: 800, h: 600, fx: 0.457, fy: 0.547 },
      ] },
      { label: 'pemasangan huruf SMAIT Raudhatul Jannah', regions: [], photos: [
        { k: 'g1165', alt: 'Huruf timbul SMAIT Raudhatul Jannah, pemasangan huruf SMAIT Raudhatul Jannah', w: 800, h: 600, fx: 0.549, fy: 0.554 },
      ] },
      { label: 'huruf atap sekolah malam tampak samping', regions: [], photos: [
        { k: 'g1167', alt: 'Huruf timbul led SMAIT Raudhatul Jannah, huruf atap sekolah malam tampak samping', w: 600, h: 800, fx: 0.481, fy: 0.722 },
      ] },
      { label: 'pemasangan tiang rangka atap', regions: [], photos: [
        { k: 'g1164', alt: 'Lainnya SMAIT Raudhatul Jannah, pemasangan tiang rangka atap', w: 600, h: 800, fx: 0.45, fy: 0.585 },
      ] },
    ],
  },
  {
    slug: 'dental-care-drg-ririn', name: 'Dental Care drg. Ririn', cat: 'Kesehatan & Pendidikan', photoCount: 5, jobCount: 3, regions: ["Kota Serang"],
    jobs: [
      { label: 'pemasangan neonbox Dental Care', regions: ["Kota Serang"], photos: [
        { k: 'g1317', alt: 'Neon box kotak Dental Care drg. Ririn, pemasangan neonbox Dental Care', w: 800, h: 600, fx: 0.523, fy: 0.474, region: 'Kota Serang', evidence: 'drg. Rinrin DENTAL care, Jl. Ciwaru Raya No. 18 - Serang - Banten' },
        { k: 'g1318', alt: 'Neon box kotak Dental Care drg. Ririn, pemasangan neonbox Dental Care', w: 800, h: 600, fx: 0.551, fy: 0.549, region: 'Kota Serang', evidence: 'drg. Rinrin DENTAL care, Jl. Ciwaru Raya No. 18 - Serang - Banten' },
      ] },
      { label: 'neonbox Dental Care', regions: ["Kota Serang"], photos: [
        { k: 'g1319', alt: 'Neon box kotak Dental Care drg. Ririn, neonbox Dental Care', w: 800, h: 600, fx: 0.471, fy: 0.564, region: 'Kota Serang', evidence: 'drg. Rinrin DENTAL care, Jl. Ciwaru Raya No. 18 - Serang - Banten' },
      ] },
      { label: 'neonbox Dental Care malam', regions: ["Kota Serang"], photos: [
        { k: 'g1320', alt: 'Neon box kotak Dental Care drg. Ririn, neonbox Dental Care malam', w: 800, h: 600, fx: 0.524, fy: 0.636, region: 'Kota Serang', evidence: 'drg. Rinrin DENTAL care, Jl. Ciwaru Raya No. 18 - Serang - Banten' },
        { k: 'g1321', alt: 'Neon box Dental Care drg. Ririn, neonbox Dental Care malam', w: 800, h: 600, fx: 0.613, fy: 0.572, region: 'Kota Serang' },
      ] },
    ],
  },
  {
    slug: 'kimia-farma-klinik-pratama', name: 'kimia farma; klinik Pratama', cat: 'Kesehatan & Pendidikan', photoCount: 4, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box tiang Kimia Farma dan Klinik Pratama', regions: [], photos: [
        { k: 'g1565', alt: 'Neon box kotak kimia farma; klinik Pratama, neon box tiang Kimia Farma dan Klinik Pratama', w: 600, h: 800, fx: 0.617, fy: 0.372 },
        { k: 'g1563', alt: 'Neon box kotak kimia farma; klinik Pratama, neon box tiang Kimia Farma dan Klinik Pratama', w: 600, h: 800, fx: 0.436, fy: 0.483 },
        { k: 'g1564', alt: 'Neon box kotak kimia farma; klinik Pratama, neon box tiang Kimia Farma dan Klinik Pratama', w: 600, h: 800, fx: 0.568, fy: 0.667 },
        { k: 'g1566', alt: 'Neon box kotak kimia farma; klinik Pratama, neon box tiang Kimia Farma dan Klinik Pratama', w: 600, h: 800, fx: 0.439, fy: 0.421 },
      ] },
    ],
  },
  {
    slug: 'klinik-pratama-bening-s', name: 'Klinik Pratama Bening\'s', cat: 'Kesehatan & Pendidikan', photoCount: 4, jobCount: 3, regions: ["Kota Serang"],
    jobs: [
      { label: 'logo emas Bening\'s Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1055', alt: 'Logo dinding Klinik Pratama Bening\'s, logo emas Bening\'s Serang', w: 600, h: 800, fx: 0.488, fy: 0.439, region: 'Kota Serang', evidence: 'KLINIK PRATAMA BENING\'S SERANG' },
        { k: 'g1056', alt: 'Logo dinding Klinik Pratama Bening\'s, logo emas Bening\'s Serang', w: 800, h: 800, fx: 0.462, fy: 0.467, region: 'Kota Serang', evidence: 'KLINIK PRATAMA BENING\'S SERANG' },
      ] },
      { label: 'logo putih Bening\'s', regions: [], photos: [
        { k: 'g1057', alt: 'Logo dinding Klinik Pratama Bening\'s, logo putih Bening\'s', w: 450, h: 800, fx: 0.514, fy: 0.392 },
      ] },
      { label: 'panel marmer logo', regions: [], photos: [
        { k: 'g1694', alt: 'Logo dinding Klinik Pratama Bening\'s, panel marmer logo', w: 800, h: 600, fx: 0.52, fy: 0.44 },
      ] },
    ],
  },
  {
    slug: 'smile', name: 'Smile', cat: 'Kesehatan & Pendidikan', photoCount: 4, jobCount: 2, regions: [],
    jobs: [
      { label: 'sign gigi Smile menyala', regions: [], photos: [
        { k: 'g1278', alt: 'Neon box custom Smile, sign gigi Smile menyala', w: 600, h: 800, fx: 0.455, fy: 0.436 },
        { k: 'g1279', alt: 'Neon box custom Smile, sign gigi Smile menyala', w: 600, h: 800, fx: 0.485, fy: 0.643 },
        { k: 'g1280', alt: 'Neon box custom Smile, sign gigi Smile menyala', w: 600, h: 800, fx: 0.478, fy: 0.64 },
      ] },
      { label: 'sign bentuk gigi Smile', regions: [], photos: [
        { k: 'g1277', alt: 'Neon box custom Smile, sign bentuk gigi Smile', w: 800, h: 600, fx: 0.54, fy: 0.449 },
      ] },
    ],
  },
  {
    slug: 'smkn-3-kota-serang', name: 'SMKN 3 KOTA SERANG', cat: 'Kesehatan & Pendidikan', caseSlug: 'smkn-3-kota-serang', photoCount: 4, jobCount: 2, regions: ["Kota Serang"],
    jobs: [
      { label: 'dinding nama SMKN 3 Kota Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1251', alt: 'Huruf timbul SMKN 3 KOTA SERANG, dinding nama SMKN 3 Kota Serang', w: 800, h: 600, fx: 0.585, fy: 0.54, region: 'Kota Serang', evidence: 'teks foto: "...SMKN 3 KOTA SERANG | dinding nama SMKN 3 Kota Se..."' },
        { k: 'g1252', alt: 'Huruf timbul SMKN 3 KOTA SERANG, dinding nama SMKN 3 Kota Serang', w: 800, h: 600, fx: 0.521, fy: 0.471, region: 'Kota Serang', evidence: 'teks foto: "...SMKN 3 KOTA SERANG | dinding nama SMKN 3 Kota Se..."' },
        { k: 'g1254', alt: 'Huruf timbul SMKN 3 KOTA SERANG, dinding nama SMKN 3 Kota Serang', w: 800, h: 600, fx: 0.446, fy: 0.481, region: 'Kota Serang', evidence: 'teks foto: "...SMKN 3 KOTA SERANG | dinding nama SMKN 3 Kota Se..."' },
      ] },
      { label: 'dinding nama SMKN 3 Kota Serang dekat', regions: ["Kota Serang"], photos: [
        { k: 'g1253', alt: 'Huruf timbul SMKN 3 KOTA SERANG, dinding nama SMKN 3 Kota Serang dekat', w: 800, h: 600, fx: 0.494, fy: 0.542, region: 'Kota Serang', evidence: 'teks foto: "...SMKN 3 KOTA SERANG | dinding nama SMKN 3 Kota Se..."' },
      ] },
    ],
  },
  {
    slug: 'upt-puskesmas-cikande', name: 'UPT Puskesmas Cikande', cat: 'Kesehatan & Pendidikan', photoCount: 10, jobCount: 9, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'Fasad UPT Puskesmas Cikande', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0456', alt: 'Papan nama UPT Puskesmas Cikande, Fasad UPT Puskesmas Cikande', w: 451, h: 800, fx: 0.497, fy: 0.479, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Cikande | Fasad UPT Puskesmas Cikande..."' },
      ] },
      { label: 'Gedung UPT Puskesmas Cikande tampak samping', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0624', alt: 'Papan nama UPT Puskesmas Cikande, Gedung UPT Puskesmas Cikande tampak samping', w: 451, h: 800, fx: 0.531, fy: 0.473, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Cikande | Gedung UPT Puskesmas Cikand..."' },
      ] },
      { label: 'Huruf timbul UPT Puskesmas Cikande di fasad', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0626', alt: 'Huruf timbul UPT Puskesmas Cikande, Huruf timbul UPT Puskesmas Cikande di fasad', w: 800, h: 451, fx: 0.465, fy: 0.522, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Cikande | Huruf timbul UPT Puskesmas ..."' },
      ] },
      { label: 'Huruf timbul UPT Puskesmas Cikande tampak lebar', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0627', alt: 'Huruf timbul UPT Puskesmas Cikande, Huruf timbul UPT Puskesmas Cikande tampak lebar', w: 800, h: 451, fx: 0.488, fy: 0.495, region: 'Kabupaten Serang', evidence: 'teks foto: "...UPT Puskesmas Cikande | Huruf timbul UPT Puskesmas ..."' },
      ] },
      { label: 'Papan informasi pelayanan puskesmas', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0625', alt: 'Papan nama UPT Puskesmas Cikande, Papan informasi pelayanan puskesmas', w: 451, h: 800, fx: 0.609, fy: 0.498, region: 'Kabupaten Serang', evidence: 'PEMERINTAH KABUPATEN SERANG DINAS KESEHATAN UPT PUSKESMAS CIKANDE' },
      ] },
      { label: 'Totem informasi di gerbang puskesmas', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0628', alt: 'Totem UPT Puskesmas Cikande, Totem informasi di gerbang puskesmas', w: 451, h: 800, fx: 0.528, fy: 0.393, region: 'Kabupaten Serang', evidence: 'PEMERINTAH KABUPATEN SERANG DINAS KESEHATAN UPT PUSKESMAS CIKANDE' },
      ] },
      { label: 'Totem informasi gerbang puskesmas sudut lain', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0629', alt: 'Totem UPT Puskesmas Cikande, Totem informasi gerbang puskesmas sudut lain', w: 451, h: 800, fx: 0.513, fy: 0.429, region: 'Kabupaten Serang', evidence: 'PEMERINTAH KABUPATEN SERANG DINAS KESEHATAN UPT PUSKESMAS CIKANDE' },
      ] },
      { label: 'Totem informasi gerbang puskesmas', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0630', alt: 'Totem UPT Puskesmas Cikande, Totem informasi gerbang puskesmas', w: 451, h: 800, fx: 0.517, fy: 0.436, region: 'Kabupaten Serang', evidence: 'PEMERINTAH KABUPATEN SERANG DINAS KESEHATAN UPT PUSKESMAS CIKANDE' },
        { k: 'g0631', alt: 'Totem UPT Puskesmas Cikande, Totem informasi gerbang puskesmas', w: 451, h: 800, fx: 0.443, fy: 0.477, region: 'Kabupaten Serang', evidence: 'PEMERINTAH KABUPATEN SERANG DINAS KESEHATAN UPT PUSKESMAS CIKANDE' },
      ] },
      { label: 'Neon box hijau-putih', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0366', alt: 'Neon box UPT Puskesmas Cikande, Neon box hijau-putih', w: 450, h: 800, fx: 0.571, fy: 0.468, region: 'Kabupaten Serang' },
      ] },
    ],
  },
  {
    slug: 'bpkh', name: 'BPKH', cat: 'Kesehatan & Pendidikan', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'logo dinding Rawat Inap BPKH', regions: [], photos: [
        { k: 'g1301', alt: 'Logo dinding BPKH, logo dinding Rawat Inap BPKH', w: 800, h: 600, fx: 0.488, fy: 0.525 },
        { k: 'g1302', alt: 'Logo dinding BPKH, logo dinding Rawat Inap BPKH', w: 800, h: 600, fx: 0.465, fy: 0.552 },
      ] },
      { label: 'papan Rawat Inap BPKH', regions: [], photos: [
        { k: 'g1297', alt: 'Papan nama BPKH, papan Rawat Inap BPKH', w: 800, h: 600, fx: 0.489, fy: 0.531 },
      ] },
    ],
  },
  {
    slug: 'lwm', name: 'LWM', cat: 'Kesehatan & Pendidikan', photoCount: 3, jobCount: 1, regions: [],
    jobs: [
      { label: 'Learning with Miss Melati', regions: [], photos: [
        { k: 'g0841', alt: 'Logo dinding LWM, Learning with Miss Melati', w: 600, h: 800, fx: 0.519, fy: 0.434 },
        { k: 'g0842', alt: 'Logo dinding LWM, Learning with Miss Melati', w: 800, h: 600, fx: 0.518, fy: 0.378 },
        { k: 'g0843', alt: 'Logo dinding LWM, Learning with Miss Melati', w: 600, h: 800, fx: 0.542, fy: 0.454 },
      ] },
    ],
  },
  {
    slug: 'dokter-gigi', name: 'DOKTER GIGI', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'Papan nama praktik dokter gigi', regions: [], photos: [
        { k: 'g0880', alt: 'Papan nama praktik DOKTER GIGI', w: 600, h: 800, fx: 0.509, fy: 0.405 },
        { k: 'g0881', alt: 'Papan nama praktik DOKTER GIGI', w: 800, h: 600, fx: 0.461, fy: 0.481 },
      ] },
    ],
  },
  {
    slug: 'jonathan-dental', name: 'JONATHAN DENTAL', cat: 'Kesehatan & Pendidikan', caseSlug: 'jonathan-dental', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'Papan nama Jonathan Dental', regions: [], photos: [
        { k: 'g0452', alt: 'Papan nama JONATHAN DENTAL', w: 800, h: 450, fx: 0.502, fy: 0.44 },
      ] },
      { label: 'Neon box bulat Jonathan Dental', regions: [], photos: [
        { k: 'g0457', alt: 'Neon box bulat JONATHAN DENTAL', w: 800, h: 450, fx: 0.576, fy: 0.46 },
      ] },
    ],
  },
  {
    slug: 'klinik-insan-prima', name: 'KLINIK INSAN PRIMA', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'Logo dinding klinik', regions: [], photos: [
        { k: 'g0756', alt: 'Logo dinding KLINIK INSAN PRIMA', w: 600, h: 800, fx: 0.518, fy: 0.45 },
        { k: 'g0757', alt: 'Logo dinding KLINIK INSAN PRIMA', w: 600, h: 800, fx: 0.397, fy: 0.392 },
      ] },
    ],
  },
  {
    slug: 'optimax-potential', name: 'OPTIMAX POTENTIAL', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'papan psychological service', regions: [], photos: [
        { k: 'g1122', alt: 'Papan nama OPTIMAX POTENTIAL, papan psychological service', w: 800, h: 600, fx: 0.493, fy: 0.647 },
      ] },
      { label: 'pemasangan papan gantung Optimax', regions: [], photos: [
        { k: 'g1123', alt: 'Papan nama OPTIMAX POTENTIAL, pemasangan papan gantung Optimax', w: 800, h: 600, fx: 0.493, fy: 0.619 },
      ] },
    ],
  },
  {
    slug: 'perdana-medika', name: 'Perdana Medika', cat: 'Kesehatan & Pendidikan', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'papan klinik dari jalan', regions: [], photos: [
        { k: 'g1727', alt: 'Papan nama Perdana Medika, papan klinik dari jalan', w: 800, h: 600, fx: 0.471, fy: 0.335 },
        { k: 'g1726', alt: 'Papan nama Perdana Medika, papan klinik dari jalan', w: 800, h: 600, fx: 0.503, fy: 0.455 },
      ] },
      { label: 'logo dinding interior klinik', regions: [], photos: [
        { k: 'c0005', alt: 'Logo dinding Perdana Medika, logo dinding interior klinik', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'pondok-pesantren-modern-nur-el-washid', name: 'PONDOK PESANTREN MODERN NUR EL WASHID', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'huruf gerbang pesantren', regions: [], photos: [
        { k: 'g1120', alt: 'Huruf timbul PONDOK PESANTREN MODERN NUR EL WASHID, huruf gerbang pesantren', w: 800, h: 600, fx: 0.516, fy: 0.615 },
      ] },
      { label: 'huruf gerbang pesantren dekat', regions: [], photos: [
        { k: 'g1121', alt: 'Huruf timbul PONDOK PESANTREN MODERN NUR EL WASHID, huruf gerbang pesantren dekat', w: 800, h: 600, fx: 0.484, fy: 0.521 },
      ] },
    ],
  },
  {
    slug: 'puskesmas-cikeusal', name: 'Puskesmas Cikeusal', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 1, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'totem papan pelayanan', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0076', alt: 'Totem Puskesmas Cikeusal, totem papan pelayanan', w: 375, h: 800, fx: 0.548, fy: 0.359, region: 'Kabupaten Serang', evidence: 'teks foto: "...Puskesmas Cikeusal | totem papan pelayanan | tot..."' },
        { k: 'g0077', alt: 'Totem Puskesmas Cikeusal, totem papan pelayanan', w: 450, h: 800, fx: 0.396, fy: 0.293, region: 'Kabupaten Serang', evidence: 'teks foto: "...Puskesmas Cikeusal | totem papan pelayanan | pan..."' },
      ] },
    ],
  },
  {
    slug: 'smk-negeri-1-kota-serang', name: 'SMK Negeri 1 Kota Serang', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'papan SMK Negeri 1 Kota Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1370', alt: 'Papan nama SMK Negeri 1 Kota Serang, papan SMK Negeri 1 Kota Serang', w: 800, h: 600, fx: 0.503, fy: 0.436, region: 'Kota Serang', evidence: 'teks foto: "...SMK Negeri 1 Kota Serang | papan SMK Negeri 1 Kota Ser..."' },
        { k: 'g1369', alt: 'Papan nama SMK Negeri 1 Kota Serang, papan SMK Negeri 1 Kota Serang', w: 800, h: 600, fx: 0.478, fy: 0.595, region: 'Kota Serang', evidence: 'teks foto: "...SMK Negeri 1 Kota Serang | papan SMK Negeri 1 Kota Ser..."' },
      ] },
    ],
  },
  {
    slug: 'spabis', name: 'Spabis', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'sign dinding Spabis', regions: [], photos: [
        { k: 'g1154', alt: 'Neon box kotak Spabis, sign dinding Spabis', w: 600, h: 800, fx: 0.4, fy: 0.51 },
      ] },
      { label: 'logo Spabis dinding resepsionis', regions: [], photos: [
        { k: 'g1231', alt: 'Logo dinding Spabis, logo Spabis dinding resepsionis', w: 800, h: 600, fx: 0.455, fy: 0.505 },
      ] },
    ],
  },
  {
    slug: 'apotek', name: 'Apotek', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan Apotek tiang tepi jalan', regions: [], photos: [
        { k: 'g1023', alt: 'Papan nama Apotek, papan Apotek tiang tepi jalan', w: 600, h: 800, fx: 0.428, fy: 0.42 },
      ] },
    ],
  },
  {
    slug: 'apotek-22-kuranji', name: 'APOTEK 22 KURANJI', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'Neon box Apotek 22 Kuranji', regions: ["Kota Serang"], photos: [
        { k: 'g0499', alt: 'Neon box kotak APOTEK 22 KURANJI, Neon box Apotek 22 Kuranji', w: 800, h: 450, fx: 0.391, fy: 0.488, region: 'Kota Serang', evidence: 'APOTEK 22 KURANJI / Jl. Raya 45 Ling. Kuranji Indah 003/023 Kec. Taktakan, Kota Serang, Banten' },
      ] },
    ],
  },
  {
    slug: 'bidan-leni-marlianti-s-st', name: 'Bidan Leni Marlianti, S.ST', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: ["Pandeglang"],
    jobs: [
      { label: 'papan bidan persalinan 24 jam', regions: ["Pandeglang"], photos: [
        { k: 'g1009', alt: 'Papan nama praktik Bidan Leni Marlianti, S.ST, papan bidan persalinan 24 jam', w: 800, h: 600, fx: 0.507, fy: 0.471, region: 'Pandeglang', evidence: 'teks foto: "...bidan | Gunung Putri, Banjar, Pandeglang..."' },
      ] },
    ],
  },
  {
    slug: 'bidan-nia', name: 'Bidan Nia', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan Bidan Nia', regions: [], photos: [
        { k: 'g1075', alt: 'Papan nama praktik Bidan Nia, papan Bidan Nia', w: 450, h: 800, fx: 0.574, fy: 0.447 },
      ] },
    ],
  },
  {
    slug: 'dr-ade-endang-maulana', name: 'dr. Ade Endang Maulana', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan Praktek Dokter Umum dr Ade Endang Maulana', regions: [], photos: [
        { k: 'g1591', alt: 'Papan nama praktik dr. Ade Endang Maulana, papan Praktek Dokter Umum dr Ade Endang Maulana', w: 800, h: 600, fx: 0.489, fy: 0.425 },
      ] },
    ],
  },
  {
    slug: 'jepang-indonesia-network', name: 'JEPANG - INDONESIA NETWORK', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'Papan lembaga Jepang Indonesia', regions: ["Kota Serang"], photos: [
        { k: 'g0514', alt: 'Papan nama JEPANG - INDONESIA NETWORK, Papan lembaga Jepang Indonesia', w: 800, h: 450, fx: 0.528, fy: 0.401, region: 'Kota Serang', evidence: 'Jln. S. A. Tirtayasa No. 102 Serang, Banten' },
      ] },
    ],
  },
  {
    slug: 'kimia-farma', name: 'Kimia Farma', cat: 'Kesehatan & Pendidikan', caseSlug: 'kimia-farma', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Neon box tiang Kimia Farma', regions: [], photos: [
        { k: 'g0648', alt: 'Neon box kotak Kimia Farma, Neon box tiang Kimia Farma', w: 451, h: 800, fx: 0.457, fy: 0.369 },
      ] },
    ],
  },
  {
    slug: 'klinik-cibiuk', name: 'Klinik Cibiuk', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: ["Pandeglang"],
    jobs: [
      { label: 'papan Klinik Cibiuk BPJS Kesehatan', regions: ["Pandeglang"], photos: [
        { k: 'g0995', alt: 'Papan nama Klinik Cibiuk, papan Klinik Cibiuk BPJS Kesehatan', w: 800, h: 450, fx: 0.526, fy: 0.53, region: 'Pandeglang', evidence: 'KLINIK CIBIUK; Jl. ... Maja-Cibiuk KM 12 Pasar Cikoper, Ds. Cibodas, Kec. Banjar - Pandeglang' },
      ] },
    ],
  },
  {
    slug: 'klinik-dokter-gigi', name: 'Klinik Dokter Gigi', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box Klinik Dokter Gigi pink', regions: [], photos: [
        { k: 'g1033', alt: 'Neon box kotak Klinik Dokter Gigi, neon box Klinik Dokter Gigi pink', w: 800, h: 599, fx: 0.543, fy: 0.475 },
      ] },
    ],
  },
  {
    slug: 'labklinik-kimia-farma', name: 'LabKlinik; kimia farma', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf fasad LabKlinik Kimia Farma', regions: [], photos: [
        { k: 'g1610', alt: 'Huruf timbul LabKlinik; kimia farma, huruf fasad LabKlinik Kimia Farma', w: 800, h: 600, fx: 0.501, fy: 0.654 },
      ] },
    ],
  },
  {
    slug: 'mtsn-1-kota-serang', name: 'MTsN 1 Kota Serang', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'papan nama MTsN 1 Kota Serang', regions: ["Kota Serang"], photos: [
        { k: 'g1367', alt: 'Papan nama MTsN 1 Kota Serang', w: 800, h: 600, fx: 0.505, fy: 0.418, region: 'Kota Serang', evidence: 'teks foto: "...MTsN 1 Kota Serang | papan nama MTsN 1 Kota Sera..."' },
      ] },
    ],
  },
  {
    slug: 'optik-girizen', name: 'Optik Girizen', cat: 'Kesehatan & Pendidikan', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box bentuk kacamata interior', regions: [], photos: [
        { k: 'g0019', alt: 'Neon box custom Optik Girizen, neon box bentuk kacamata interior', w: 800, h: 600, fx: 0.476, fy: 0.452 },
      ] },
      { label: 'Logo optik kacamata', regions: [], photos: [
        { k: 'g0771', alt: 'Logo dinding Optik Girizen, Logo optik kacamata', w: 800, h: 600, fx: 0.529, fy: 0.419 },
        { k: 'g0772', alt: 'Logo dinding Optik Girizen, Logo optik kacamata', w: 600, h: 800, fx: 0.552, fy: 0.449 },
      ] },
    ],
  },
  {
    slug: 'puskesmas', name: 'Puskesmas', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'papan informasi pelayanan', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0002', alt: 'Papan nama Puskesmas, papan informasi pelayanan', w: 450, h: 800, fx: 0.462, fy: 0.454, region: 'Kabupaten Serang', evidence: 'PEMERINTAH KABUPATEN SERANG / DINAS KESEHATAN / UPT PUSKESMAS CIOMAS' },
      ] },
    ],
  },
  {
    slug: 'rs-mata-achmad-wardi', name: 'RS Mata Achmad Wardi', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'logo dinding RS Mata Achmad Wardi', regions: [], photos: [
        { k: 'g1296', alt: 'Logo dinding RS Mata Achmad Wardi', w: 800, h: 600, fx: 0.453, fy: 0.53 },
      ] },
    ],
  },
  {
    slug: 'smkn-3', name: 'SMKN 3', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: ["Lebak (Rangkasbitung)"],
    jobs: [
      { label: 'huruf timbul kuning SMKN', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g0997', alt: 'Huruf timbul SMKN 3, huruf timbul kuning SMKN', w: 450, h: 800, fx: 0.553, fy: 0.497, region: 'Lebak (Rangkasbitung)', evidence: 'SMKN 1 GUNUNGKENCANA' },
      ] },
    ],
  },
  {
    slug: 'smpit-raudhatul-jannah', name: 'SMPIT RAUDHATUL JANNAH', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'sign gedung SMPIT Raudhatul Jannah', regions: [], photos: [
        { k: 'g1198', alt: 'Huruf timbul SMPIT RAUDHATUL JANNAH, sign gedung SMPIT Raudhatul Jannah', w: 800, h: 600, fx: 0.448, fy: 0.607 },
      ] },
      { label: 'sign gedung malam jauh', regions: [], photos: [
        { k: 'g1197', alt: 'Huruf timbul SMPIT RAUDHATUL JANNAH, sign gedung malam jauh', w: 600, h: 800, fx: 0.493, fy: 0.469 },
      ] },
    ],
  },
  {
    slug: 'forbis-hotel', name: 'Forbis Hotel', cat: 'Hotel, Venue & Hiburan', caseSlug: 'forbis-hotel', photoCount: 24, jobCount: 14, regions: [],
    jobs: [
      { label: 'totem Spabis for Joy', regions: [], photos: [
        { k: 'g1737', alt: 'Totem Forbis Hotel, totem Spabis for Joy', w: 600, h: 800, fx: 0.627, fy: 0.32 },
        { k: 'g1738', alt: 'Totem Forbis Hotel, totem Spabis for Joy', w: 600, h: 800, fx: 0.627, fy: 0.316 },
        { k: 'g1739', alt: 'Totem Forbis Hotel, totem Spabis for Joy', w: 600, h: 800, fx: 0.467, fy: 0.359 },
        { k: 'g1740', alt: 'Totem Forbis Hotel, totem Spabis for Joy', w: 800, h: 600, fx: 0.55, fy: 0.289 },
        { k: 'g1733', alt: 'Totem Forbis Hotel, totem Spabis for Joy', w: 600, h: 800, fx: 0.507, fy: 0.504 },
        { k: 'g1734', alt: 'Totem Forbis Hotel, totem Spabis for Joy', w: 600, h: 800, fx: 0.473, fy: 0.402 },
        { k: 'g1735', alt: 'Totem Forbis Hotel, totem Spabis for Joy', w: 600, h: 800, fx: 0.56, fy: 0.517 },
        { k: 'g1736', alt: 'Totem Forbis Hotel, totem Spabis for Joy', w: 600, h: 800, fx: 0.358, fy: 0.532 },
      ] },
      { label: 'huruf Forbis Hotel malam', regions: [], photos: [
        { k: 'g1131', alt: 'Huruf timbul led Forbis Hotel, huruf Forbis Hotel malam', w: 800, h: 600, fx: 0.488, fy: 0.3 },
        { k: 'g1132', alt: 'Huruf timbul led Forbis Hotel, huruf Forbis Hotel malam', w: 800, h: 600, fx: 0.61, fy: 0.33 },
        { k: 'g1134', alt: 'Huruf timbul led Forbis Hotel, huruf Forbis Hotel malam', w: 800, h: 600, fx: 0.419, fy: 0.511 },
      ] },
      { label: 'sign atap Forbis Hotel malam', regions: [], photos: [
        { k: 'g1147', alt: 'Huruf timbul led Forbis Hotel, sign atap Forbis Hotel malam', w: 800, h: 600, fx: 0.5, fy: 0.474 },
        { k: 'g1156', alt: 'Huruf timbul led Forbis Hotel, sign atap Forbis Hotel malam', w: 800, h: 600, fx: 0.508, fy: 0.668 },
      ] },
      { label: 'billboard Forbis Hotel', regions: [], photos: [
        { k: 'g0998', alt: 'Papan nama Forbis Hotel, billboard Forbis Hotel', w: 649, h: 487, fx: 0.519, fy: 0.364 },
      ] },
      { label: 'papan Forbis Hotel vertikal', regions: [], photos: [
        { k: 'g1005', alt: 'Papan nama Forbis Hotel, papan Forbis Hotel vertikal', w: 450, h: 800, fx: 0.76, fy: 0.532 },
      ] },
      { label: 'huruf Forbis Hotel di tanah', regions: [], photos: [
        { k: 'g1129', alt: 'Huruf timbul stainless Forbis Hotel, huruf Forbis Hotel di tanah', w: 800, h: 600, fx: 0.524, fy: 0.41 },
      ] },
      { label: 'pemasangan huruf Forbis Hotel', regions: [], photos: [
        { k: 'g1130', alt: 'Huruf timbul stainless Forbis Hotel, pemasangan huruf Forbis Hotel', w: 600, h: 800, fx: 0.523, fy: 0.453 },
      ] },
      { label: 'huruf Forbis Hotel jauh', regions: [], photos: [
        { k: 'g1133', alt: 'Huruf timbul led Forbis Hotel, huruf Forbis Hotel jauh', w: 800, h: 600, fx: 0.454, fy: 0.385 },
      ] },
      { label: 'sign atap dan rangka Forbis Hotel', regions: [], photos: [
        { k: 'g1145', alt: 'Huruf timbul Forbis Hotel, sign atap dan rangka Forbis Hotel', w: 800, h: 600, fx: 0.511, fy: 0.514 },
      ] },
      { label: 'huruf Hotel di bengkel', regions: [], photos: [
        { k: 'g1139', alt: 'Huruf timbul stainless Forbis Hotel, huruf Hotel di bengkel', w: 800, h: 600, fx: 0.323, fy: 0.502 },
      ] },
      { label: 'huruf stainless di bengkel', regions: [], photos: [
        { k: 'g1140', alt: 'Huruf timbul stainless Forbis Hotel, huruf stainless di bengkel', w: 800, h: 600, fx: 0.453, fy: 0.389 },
      ] },
      { label: 'pekerja di atap gedung kaca', regions: [], photos: [
        { k: 'g1152', alt: 'Huruf timbul Forbis Hotel, pekerja di atap gedung kaca', w: 600, h: 800, fx: 0.537, fy: 0.525 },
      ] },
      { label: 'sign atap hotel malam jauh', regions: [], photos: [
        { k: 'g1146', alt: 'Huruf timbul Forbis Hotel, sign atap hotel malam jauh', w: 800, h: 600, fx: 0.471, fy: 0.648 },
      ] },
      { label: 'totem direktori hotel', regions: [], photos: [
        { k: 'c0024', alt: 'Totem Forbis Hotel, totem direktori hotel', w: 742, h: 800, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'lynn-hotel', name: 'LYNN HOTEL', cat: 'Hotel, Venue & Hiburan', photoCount: 12, jobCount: 11, regions: [],
    jobs: [
      { label: 'gedung Lynn Hotel malam', regions: [], photos: [
        { k: 'g1205', alt: 'Huruf timbul led LYNN HOTEL, gedung Lynn Hotel malam', w: 800, h: 600, fx: 0.557, fy: 0.681 },
        { k: 'g1206', alt: 'Huruf timbul led LYNN HOTEL, gedung Lynn Hotel malam', w: 800, h: 600, fx: 0.63, fy: 0.71 },
      ] },
      { label: 'sign atap Lynn Hotel malam', regions: [], photos: [
        { k: 'g1203', alt: 'Huruf timbul led LYNN HOTEL, sign atap Lynn Hotel malam', w: 600, h: 800, fx: 0.496, fy: 0.754 },
      ] },
      { label: 'sign gerbang Lynn Hotel', regions: [], photos: [
        { k: 'g1214', alt: 'Huruf timbul LYNN HOTEL, sign gerbang Lynn Hotel', w: 800, h: 600, fx: 0.479, fy: 0.285 },
      ] },
      { label: 'sign gerbang Lynn Hotel senja', regions: [], photos: [
        { k: 'g1215', alt: 'Huruf timbul led LYNN HOTEL, sign gerbang Lynn Hotel senja', w: 600, h: 800, fx: 0.433, fy: 0.34 },
      ] },
      { label: 'sign gerbang Lynn Hotel dari jalan', regions: [], photos: [
        { k: 'g1216', alt: 'Huruf timbul LYNN HOTEL, sign gerbang Lynn Hotel dari jalan', w: 800, h: 600, fx: 0.437, fy: 0.355 },
      ] },
      { label: 'logo bunga kuning menyala', regions: [], photos: [
        { k: 'g1202', alt: 'Logo dinding LYNN HOTEL, logo bunga kuning menyala', w: 800, h: 600, fx: 0.561, fy: 0.482 },
      ] },
      { label: 'pemasangan logo bunga kanopi hotel', regions: [], photos: [
        { k: 'g1207', alt: 'Logo dinding LYNN HOTEL, pemasangan logo bunga kanopi hotel', w: 600, h: 800, fx: 0.517, fy: 0.649 },
      ] },
      { label: 'logo bunga kanopi menyala', regions: [], photos: [
        { k: 'g1208', alt: 'Logo dinding LYNN HOTEL, logo bunga kanopi menyala', w: 600, h: 800, fx: 0.533, fy: 0.595 },
      ] },
      { label: 'mural dan logo bunga lobi hotel', regions: [], photos: [
        { k: 'g1210', alt: 'Logo dinding LYNN HOTEL, mural dan logo bunga lobi hotel', w: 800, h: 600, fx: 0.532, fy: 0.503 },
      ] },
      { label: 'logo bunga kanopi siang', regions: [], photos: [
        { k: 'g1213', alt: 'Logo dinding LYNN HOTEL, logo bunga kanopi siang', w: 600, h: 800, fx: 0.508, fy: 0.381 },
      ] },
      { label: 'gedung Lynn Hotel malam jauh', regions: [], photos: [
        { k: 'g1204', alt: 'Huruf timbul LYNN HOTEL, gedung Lynn Hotel malam jauh', w: 600, h: 800, fx: 0.528, fy: 0.744 },
      ] },
    ],
  },
  {
    slug: 'pengerjaan-lain-hotel-venue-hiburan', name: 'Pengerjaan lain', cat: 'Hotel, Venue & Hiburan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'logo bunga malam', regions: [], photos: [
        { k: 'g1209', alt: 'Logo dinding Pengerjaan lain, logo bunga malam', w: 600, h: 800, fx: 0.53, fy: 0.42 },
      ] },
    ],
  },
  {
    slug: 'sagara-lugina-function-hall', name: 'Sagara Lugina Function Hall', cat: 'Hotel, Venue & Hiburan', caseSlug: 'sagara-lugina-function-hall', photoCount: 6, jobCount: 3, regions: [],
    jobs: [
      { label: 'Sagara Lugina Function Hall', regions: [], photos: [
        { k: 'g1463', alt: 'Huruf timbul led Sagara Lugina Function Hall', w: 800, h: 360, fx: 0.477, fy: 0.487 },
        { k: 'g1461', alt: 'Huruf timbul led Sagara Lugina Function Hall', w: 800, h: 360, fx: 0.49, fy: 0.483 },
        { k: 'g1462', alt: 'Huruf timbul led Sagara Lugina Function Hall', w: 600, h: 800, fx: 0.472, fy: 0.518 },
      ] },
      { label: 'huruf timbul Sagara Lugina', regions: [], photos: [
        { k: 'g1437', alt: 'Huruf timbul Sagara Lugina Function Hall', w: 800, h: 600, fx: 0.541, fy: 0.572 },
        { k: 'g1438', alt: 'Huruf timbul Sagara Lugina Function Hall', w: 800, h: 600, fx: 0.625, fy: 0.425 },
      ] },
      { label: 'huruf timbul Sagara Lugina Function Hall', regions: [], photos: [
        { k: 'g1436', alt: 'Huruf timbul Sagara Lugina Function Hall', w: 800, h: 600, fx: 0.56, fy: 0.421 },
      ] },
    ],
  },
  {
    slug: 'losmen-bahagia', name: 'Losmen Bahagia', cat: 'Hotel, Venue & Hiburan', photoCount: 5, jobCount: 3, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'huruf menyala malam', regions: [], photos: [
        { k: 'g1640', alt: 'Huruf timbul led Losmen Bahagia, huruf menyala malam', w: 800, h: 600, fx: 0.469, fy: 0.382 },
        { k: 'g1641', alt: 'Huruf timbul led Losmen Bahagia, huruf menyala malam', w: 800, h: 600, fx: 0.555, fy: 0.416 },
      ] },
      { label: 'neon box penunjuk malam', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1643', alt: 'Neon box kotak Losmen Bahagia, neon box penunjuk malam', w: 600, h: 800, fx: 0.506, fy: 0.448, region: 'Kabupaten Serang', evidence: 'LOSMEN BAHAGIA - Jl. Lingkar Selatan Kavling Pengganti Blok Calung BB2 No.4 Kp. Blosong RT 02 RW 06 Desa Serdang Kec. Kramatwatu Kab. Serang' },
        { k: 'g1644', alt: 'Neon box kotak Losmen Bahagia, neon box penunjuk malam', w: 600, h: 800, fx: 0.549, fy: 0.452, region: 'Kabupaten Serang', evidence: 'LOSMEN BAHAGIA - Jl. Lingkar Selatan Kavling Pengganti Blok Calung BB2 No.4 Kp. Blosong RT 02 RW 06 Desa Serdang Kec. Kramatwatu Kab. Serang' },
      ] },
      { label: 'papan penunjuk 30 meter', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1642', alt: 'Standing sign Losmen Bahagia, papan penunjuk 30 meter', w: 600, h: 800, fx: 0.502, fy: 0.555, region: 'Kabupaten Serang', evidence: 'LOSMEN BAHAGIA - Jl. Lingkar Selatan Kavling Pengganti Blok Calung BB2 No.4 Kp. Blosong RT 02 RW 06 Desa Serdang Kec. Kramatwatu Kab. Serang' },
      ] },
    ],
  },
  {
    slug: 'jeremy-kost', name: 'JEREMY KOST', cat: 'Hotel, Venue & Hiburan', photoCount: 4, jobCount: 1, regions: [],
    jobs: [
      { label: 'Papan nama gerbang kost', regions: [], photos: [
        { k: 'g0773', alt: 'Papan nama JEREMY KOST, Papan nama gerbang kost', w: 800, h: 600, fx: 0.503, fy: 0.573 },
        { k: 'g0774', alt: 'Papan nama JEREMY KOST, Papan nama gerbang kost', w: 800, h: 600, fx: 0.498, fy: 0.525 },
        { k: 'g0775', alt: 'Papan nama JEREMY KOST, Papan nama gerbang kost', w: 800, h: 600, fx: 0.503, fy: 0.512 },
        { k: 'g0776', alt: 'Papan nama JEREMY KOST, Papan nama gerbang kost', w: 800, h: 600, fx: 0.421, fy: 0.49 },
      ] },
    ],
  },
  {
    slug: 'teras', name: 'Teras', cat: 'Hotel, Venue & Hiburan', photoCount: 5, jobCount: 4, regions: [],
    jobs: [
      { label: 'wayfinding Teras', regions: [], photos: [
        { k: 'g1358', alt: 'Wayfinding Teras', w: 800, h: 600, fx: 0.484, fy: 0.537 },
      ] },
      { label: 'standing sign Teras', regions: [], photos: [
        { k: 'g1359', alt: 'Standing sign Teras', w: 600, h: 800, fx: 0.487, fy: 0.53 },
      ] },
      { label: 'signage toko tepi jalan', regions: [], photos: [
        { k: 'g1360', alt: 'Papan nama Teras, signage toko tepi jalan', w: 600, h: 800, fx: 0.636, fy: 0.476 },
        { k: 'g1361', alt: 'Papan nama Teras, signage toko tepi jalan', w: 600, h: 800, fx: 0.555, fy: 0.408 },
      ] },
      { label: 'papan direktori tiang', regions: [], photos: [
        { k: 'c0033', alt: 'Totem Teras, papan direktori tiang', w: 545, h: 779, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'hotel-arisu', name: 'HOTEL ARISU', cat: 'Hotel, Venue & Hiburan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'gedung Hotel Arisu tampak jauh', regions: [], photos: [
        { k: 'g1141', alt: 'Huruf timbul HOTEL ARISU, gedung Hotel Arisu tampak jauh', w: 800, h: 600, fx: 0.365, fy: 0.597 },
      ] },
      { label: 'pemasangan rangka di dinding gedung', regions: [], photos: [
        { k: 'g1142', alt: 'Lainnya HOTEL ARISU, pemasangan rangka di dinding gedung', w: 600, h: 800, fx: 0.618, fy: 0.537 },
      ] },
    ],
  },
  {
    slug: 'pengerjaan-lain-umkm-jasa', name: 'Pengerjaan lain', cat: 'UMKM & Jasa', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'pemasangan huruf timbul', regions: [], photos: [
        { k: 'g1368', alt: 'Huruf timbul, pemasangan huruf timbul', w: 800, h: 600, fx: 0.478, fy: 0.684 },
      ] },
      { label: 'sign barbershop malam', regions: [], photos: [
        { k: 'g1265', alt: 'Neon box bulat Pengerjaan lain, sign barbershop malam', w: 600, h: 800, fx: 0.479, fy: 0.466 },
      ] },
    ],
  },
  {
    slug: 'raja-photo-studio', name: 'Raja Photo Studio', cat: 'UMKM & Jasa', caseSlug: 'raja-photo-studio', photoCount: 8, jobCount: 7, regions: [],
    jobs: [
      { label: 'Papan Raja Photo Studio malam hari', regions: [], photos: [
        { k: 'g0700', alt: 'Papan nama Raja Photo Studio, Papan Raja Photo Studio malam hari', w: 600, h: 800, fx: 0.534, fy: 0.563 },
        { k: 'g0701', alt: 'Papan nama Raja Photo Studio, Papan Raja Photo Studio malam hari', w: 600, h: 800, fx: 0.549, fy: 0.459 },
      ] },
      { label: 'huruf timbul interior RAJA', regions: [], photos: [
        { k: 'g0009', alt: 'Huruf timbul Raja Photo Studio, huruf timbul interior RAJA', w: 800, h: 375, fx: 0.332, fy: 0.571 },
      ] },
      { label: 'Neon box RAJA Photo Studio di workshop', regions: [], photos: [
        { k: 'g0541', alt: 'Neon box kotak Raja Photo Studio, Neon box RAJA Photo Studio di workshop', w: 800, h: 450, fx: 0.458, fy: 0.552 },
      ] },
      { label: 'Papan besar Raja Photo Studio dipasang malam hari', regions: [], photos: [
        { k: 'g0699', alt: 'Papan nama Raja Photo Studio, Papan besar Raja Photo Studio dipasang malam hari', w: 600, h: 800, fx: 0.538, fy: 0.627 },
      ] },
      { label: 'Papan Raja Photo Studio siang hari', regions: [], photos: [
        { k: 'g0702', alt: 'Papan nama Raja Photo Studio, Papan Raja Photo Studio siang hari', w: 600, h: 800, fx: 0.521, fy: 0.392 },
      ] },
      { label: 'Papan Raja Photo Studio siang hari dekat', regions: [], photos: [
        { k: 'g0703', alt: 'Papan nama Raja Photo Studio, Papan Raja Photo Studio siang hari dekat', w: 600, h: 800, fx: 0.491, fy: 0.531 },
      ] },
      { label: 'Raja Photo Studio', regions: [], photos: [
        { k: 'g0471', alt: 'Neon box Raja Photo Studio, Raja Photo Studio', w: 800, h: 375, fx: 0.406, fy: 0.665 },
      ] },
    ],
  },
  {
    slug: 'adya-wedding', name: 'Adya Wedding', cat: 'UMKM & Jasa', photoCount: 5, jobCount: 2, regions: [],
    jobs: [
      { label: 'Neon box AW Adya Wedding', regions: [], photos: [
        { k: 'g0360', alt: 'Neon box kotak Adya Wedding, Neon box AW Adya Wedding', w: 800, h: 450, fx: 0.617, fy: 0.398 },
        { k: 'g0361', alt: 'Neon box kotak Adya Wedding, Neon box AW Adya Wedding', w: 800, h: 450, fx: 0.44, fy: 0.447 },
        { k: 'g0615', alt: 'Neon box kotak Adya Wedding, Neon box AW Adya Wedding', w: 800, h: 451, fx: 0.635, fy: 0.356 },
      ] },
      { label: 'Neon box AW Adya Wedding menyala', regions: [], photos: [
        { k: 'g0616', alt: 'Neon box kotak Adya Wedding, Neon box AW Adya Wedding menyala', w: 800, h: 600, fx: 0.436, fy: 0.282 },
        { k: 'g0617', alt: 'Neon box kotak Adya Wedding, Neon box AW Adya Wedding menyala', w: 800, h: 600, fx: 0.44, fy: 0.413 },
      ] },
    ],
  },
  {
    slug: 'syahla-studio', name: 'SYAHLA STUDIO', cat: 'UMKM & Jasa', photoCount: 6, jobCount: 6, regions: [],
    jobs: [
      { label: 'Fasad Syahla Studio', regions: [], photos: [
        { k: 'g0492', alt: 'Huruf timbul led SYAHLA STUDIO, Fasad Syahla Studio', w: 600, h: 800, fx: 0.44, fy: 0.75 },
      ] },
      { label: 'Syahla Studio Make up & Attire', regions: [], photos: [
        { k: 'g0491', alt: 'Huruf timbul led SYAHLA STUDIO, Syahla Studio Make up & Attire', w: 800, h: 375, fx: 0.378, fy: 0.462 },
      ] },
      { label: 'Huruf emas Syahla Studio di dinding marmer', regions: [], photos: [
        { k: 'g0686', alt: 'Huruf timbul stainless SYAHLA STUDIO, Huruf emas Syahla Studio di dinding marmer', w: 600, h: 800, fx: 0.496, fy: 0.382 },
      ] },
      { label: 'Huruf emas Syahla Studio close-up', regions: [], photos: [
        { k: 'g0687', alt: 'Huruf timbul stainless SYAHLA STUDIO, Huruf emas Syahla Studio close-up', w: 600, h: 800, fx: 0.379, fy: 0.541 },
      ] },
      { label: 'Monogram emas', regions: [], photos: [
        { k: 'g0453', alt: 'Huruf timbul SYAHLA STUDIO, Monogram emas', w: 800, h: 450, fx: 0.473, fy: 0.479 },
      ] },
      { label: 'Logo dinding marmer', regions: [], photos: [
        { k: 'g0458', alt: 'Logo dinding SYAHLA STUDIO, Logo dinding marmer', w: 375, h: 800, fx: 0.485, fy: 0.335 },
      ] },
    ],
  },
  {
    slug: 'the-best-laundry', name: 'The Best Laundry', cat: 'UMKM & Jasa', photoCount: 6, jobCount: 4, regions: [],
    jobs: [
      { label: 'neon box bulat interior laundry', regions: [], photos: [
        { k: 'g1517', alt: 'Neon box bulat The Best Laundry, neon box bulat interior laundry', w: 800, h: 360, fx: 0.593, fy: 0.508 },
        { k: 'g1521', alt: 'Neon box bulat The Best Laundry, neon box bulat interior laundry', w: 360, h: 800, fx: 0.418, fy: 0.662 },
        { k: 'g1516', alt: 'Neon box bulat The Best Laundry, neon box bulat interior laundry', w: 800, h: 360, fx: 0.584, fy: 0.488 },
      ] },
      { label: 'neon box tiang The Best Laundry', regions: [], photos: [
        { k: 'g1518', alt: 'Neon box kotak The Best Laundry, neon box tiang The Best Laundry', w: 360, h: 800, fx: 0.71, fy: 0.441 },
      ] },
      { label: 'neon box fasad The Best Laundry', regions: [], photos: [
        { k: 'g1519', alt: 'Neon box kotak The Best Laundry, neon box fasad The Best Laundry', w: 360, h: 800, fx: 0.55, fy: 0.523 },
      ] },
      { label: 'logo bulat meja resepsionis laundry', regions: [], photos: [
        { k: 'g1520', alt: 'Neon box bulat The Best Laundry, logo bulat meja resepsionis laundry', w: 800, h: 360, fx: 0.418, fy: 0.446 },
      ] },
    ],
  },
  {
    slug: '2-jago-perkasa', name: '2 JAGO PERKASA', cat: 'UMKM & Jasa', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'Neon box 2 Jago Perkasa', regions: [], photos: [
        { k: 'g0530', alt: 'Neon box custom 2 JAGO PERKASA, Neon box 2 Jago Perkasa', w: 800, h: 450, fx: 0.483, fy: 0.474 },
        { k: 'g0539', alt: 'Neon box custom 2 JAGO PERKASA, Neon box 2 Jago Perkasa', w: 800, h: 600, fx: 0.506, fy: 0.52 },
      ] },
      { label: 'Neon box 2 Jago Perkasa malam', regions: [], photos: [
        { k: 'g0538', alt: 'Neon box custom 2 JAGO PERKASA, Neon box 2 Jago Perkasa malam', w: 600, h: 800, fx: 0.497, fy: 0.354 },
      ] },
    ],
  },
  {
    slug: 'andalan-oto-service', name: 'ANDALAN OTO SERVICE', cat: 'UMKM & Jasa', photoCount: 4, jobCount: 3, regions: ["Kota Serang"],
    jobs: [
      { label: 'Papan nama bengkel malam', regions: ["Kota Serang"], photos: [
        { k: 'g0871', alt: 'Neon box kotak ANDALAN OTO SERVICE, Papan nama bengkel malam', w: 600, h: 800, fx: 0.48, fy: 0.426, region: 'Kota Serang', evidence: 'Jl. Mayor Safei No. 1E - Serang' },
        { k: 'g0872', alt: 'Neon box kotak ANDALAN OTO SERVICE, Papan nama bengkel malam', w: 600, h: 800, fx: 0.512, fy: 0.339, region: 'Kota Serang', evidence: 'Jl. Mayor Safei No. 1E - Serang' },
      ] },
      { label: 'Papan nama bengkel', regions: [], photos: [
        { k: 'g0874', alt: 'Neon box kotak ANDALAN OTO SERVICE, Papan nama bengkel', w: 600, h: 800, fx: 0.389, fy: 0.388 },
      ] },
      { label: 'Papan nama bengkel malam jauh', regions: ["Kota Serang"], photos: [
        { k: 'g0873', alt: 'Neon box ANDALAN OTO SERVICE, Papan nama bengkel malam jauh', w: 600, h: 800, fx: 0.402, fy: 0.543, region: 'Kota Serang' },
      ] },
    ],
  },
  {
    slug: 'mady', name: 'MADY', cat: 'UMKM & Jasa', photoCount: 3, jobCount: 1, regions: [],
    jobs: [
      { label: 'totem Mady Auto Repair', regions: [], photos: [
        { k: 'g1572', alt: 'Totem MADY, totem Mady Auto Repair', w: 600, h: 800, fx: 0.403, fy: 0.414 },
        { k: 'g1573', alt: 'Totem MADY, totem Mady Auto Repair', w: 600, h: 800, fx: 0.376, fy: 0.427 },
        { k: 'g1574', alt: 'Totem MADY, totem Mady Auto Repair', w: 600, h: 800, fx: 0.693, fy: 0.503 },
      ] },
    ],
  },
  {
    slug: 'star-kids-playground', name: 'STAR KIDS PLAYGROUND', cat: 'UMKM & Jasa', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'Fasad Star Kids Playground', regions: [], photos: [
        { k: 'g0479', alt: 'Branding toko STAR KIDS PLAYGROUND, Fasad Star Kids Playground', w: 800, h: 375, fx: 0.62, fy: 0.659 },
        { k: 'g0478', alt: 'Branding toko STAR KIDS PLAYGROUND, Fasad Star Kids Playground', w: 800, h: 375, fx: 0.483, fy: 0.704 },
      ] },
      { label: 'Neon box bulat Star Kids Playground', regions: [], photos: [
        { k: 'g0696', alt: 'Neon box bulat STAR KIDS PLAYGROUND', w: 800, h: 600, fx: 0.436, fy: 0.409 },
      ] },
    ],
  },
  {
    slug: 'ahfat-gym', name: 'Ahfat Gym', cat: 'UMKM & Jasa', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'Neon box Ahfat Gym', regions: [], photos: [
        { k: 'g0646', alt: 'Neon box kotak Ahfat Gym, Neon box Ahfat Gym', w: 800, h: 451, fx: 0.488, fy: 0.448 },
      ] },
      { label: 'Neon box Ahfat Gym tampak depan', regions: [], photos: [
        { k: 'g0647', alt: 'Neon box kotak Ahfat Gym, Neon box Ahfat Gym tampak depan', w: 800, h: 451, fx: 0.5, fy: 0.497 },
      ] },
    ],
  },
  {
    slug: 'chabu-laundry', name: 'Chabu Laundry', cat: 'UMKM & Jasa', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box Laundry biru', regions: [], photos: [
        { k: 'g1019', alt: 'Neon box kotak Chabu Laundry, neon box Laundry biru', w: 800, h: 450, fx: 0.316, fy: 0.428 },
      ] },
      { label: 'neon box Chabu Laundry', regions: [], photos: [
        { k: 'g1020', alt: 'Neon box kotak Chabu Laundry, neon box Chabu Laundry', w: 800, h: 450, fx: 0.345, fy: 0.519 },
      ] },
    ],
  },
  {
    slug: 'kaminata', name: 'kaminata', cat: 'UMKM & Jasa', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box kaminata', regions: [], photos: [
        { k: 'g1533', alt: 'Neon box kotak kaminata, neon box kaminata', w: 600, h: 800, fx: 0.398, fy: 0.216 },
        { k: 'g1534', alt: 'Neon box kotak kaminata, neon box kaminata', w: 600, h: 800, fx: 0.37, fy: 0.221 },
      ] },
    ],
  },
  {
    slug: 'martha-tilaar', name: 'Martha Tilaar', cat: 'UMKM & Jasa', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'Salon Day Spa', regions: [], photos: [
        { k: 'g1637', alt: 'Huruf timbul Martha Tilaar, Salon Day Spa', w: 800, h: 600, fx: 0.355, fy: 0.476 },
        { k: 'g1638', alt: 'Huruf timbul Martha Tilaar, Salon Day Spa', w: 800, h: 600, fx: 0.465, fy: 0.505 },
      ] },
    ],
  },
  {
    slug: 'ancayur-carwash', name: 'ANCAYUR CARWASH', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'sign cuci mobil & motor', regions: [], photos: [
        { k: 'g1085', alt: 'Neon box kotak ANCAYUR CARWASH, sign cuci mobil & motor', w: 800, h: 450, fx: 0.412, fy: 0.418 },
      ] },
    ],
  },
  {
    slug: 'blok-jub', name: 'BLOK JUB', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Papan Blok Jub', regions: [], photos: [
        { k: 'g0504', alt: 'Papan nama BLOK JUB, Papan Blok Jub', w: 600, h: 800, fx: 0.486, fy: 0.51 },
      ] },
    ],
  },
  {
    slug: 'elsy', name: 'Elsy', cat: 'UMKM & Jasa', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'Neon box bulat oranye', regions: [], photos: [
        { k: 'g0870', alt: 'Neon box bulat Elsy, Neon box bulat oranye', w: 800, h: 600, fx: 0.411, fy: 0.362 },
      ] },
      { label: 'Toko pakaian dalam mal', regions: [], photos: [
        { k: 'g0878', alt: 'Branding toko Elsy, Toko pakaian dalam mal', w: 600, h: 800, fx: 0.553, fy: 0.412 },
      ] },
      { label: 'Toko pakaian malam', regions: [], photos: [
        { k: 'g0879', alt: 'Branding toko Elsy, Toko pakaian malam', w: 600, h: 800, fx: 0.361, fy: 0.479 },
      ] },
    ],
  },
  {
    slug: 'estilo', name: 'Estilo', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Logo Estilo menyala di dinding interior', regions: [], photos: [
        { k: 'g0697', alt: 'Logo dinding Estilo, Logo Estilo menyala di dinding interior', w: 800, h: 600, fx: 0.523, fy: 0.517 },
      ] },
    ],
  },
  {
    slug: 'ferry-jaya', name: 'FERRY JAYA', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Ferry Jaya Rent Car', regions: [], photos: [
        { k: 'g0513', alt: 'Neon box kotak FERRY JAYA, Ferry Jaya Rent Car', w: 800, h: 450, fx: 0.526, fy: 0.472 },
      ] },
    ],
  },
  {
    slug: 'jet-express', name: 'JET express', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box JET Express', regions: [], photos: [
        { k: 'g1465', alt: 'Neon box kotak JET express, neon box JET Express', w: 800, h: 360, fx: 0.49, fy: 0.553 },
      ] },
    ],
  },
  {
    slug: 'one-spin', name: 'One Spin', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neonbox bulat One Spin Laundry Express', regions: [], photos: [
        { k: 'g1284', alt: 'Neon box bulat One Spin, neonbox bulat One Spin Laundry Express', w: 800, h: 600, fx: 0.428, fy: 0.44 },
      ] },
    ],
  },
  {
    slug: 'one-spin-laundry-express', name: 'One Spin Laundry Express', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat One Spin malam', regions: [], photos: [
        { k: 'g1015', alt: 'Neon box bulat One Spin Laundry Express, neon box bulat One Spin malam', w: 450, h: 800, fx: 0.507, fy: 0.466 },
      ] },
    ],
  },
  {
    slug: 'pijat-refleksi-keluarga-berkah', name: 'Pijat Refleksi Keluarga Berkah', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan pijat refleksi vertikal', regions: [], photos: [
        { k: 'g1013', alt: 'Papan nama Pijat Refleksi Keluarga Berkah, papan pijat refleksi vertikal', w: 450, h: 800, fx: 0.617, fy: 0.433 },
      ] },
    ],
  },
  {
    slug: 'raden-photo', name: 'RADEN PHOTO', cat: 'UMKM & Jasa', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'Papan tiang Raden Photo', regions: [], photos: [
        { k: 'g0532', alt: 'Papan nama RADEN PHOTO, Papan tiang Raden Photo', w: 600, h: 800, fx: 0.462, fy: 0.544 },
      ] },
      { label: 'Deretan sign toko jalan', regions: [], photos: [
        { k: 'g0777', alt: 'Neon box RADEN PHOTO, Deretan sign toko jalan', w: 600, h: 800, fx: 0.522, fy: 0.444 },
      ] },
      { label: 'Billboard tepi jalan', regions: [], photos: [
        { k: 'g0778', alt: 'Banner RADEN PHOTO, Billboard tepi jalan', w: 600, h: 800, fx: 0.493, fy: 0.562 },
      ] },
    ],
  },
  {
    slug: 'raja', name: 'RAJA', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Raja Photo Studio', regions: [], photos: [
        { k: 'g0470', alt: 'Neon box kotak RAJA, Raja Photo Studio', w: 800, h: 375, fx: 0.497, fy: 0.545 },
      ] },
    ],
  },
  {
    slug: 'rajen-photo', name: 'RAJEN PHOTO', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Papan nama toko foto', regions: [], photos: [
        { k: 'g0779', alt: 'Neon box kotak RAJEN PHOTO, Papan nama toko foto', w: 600, h: 800, fx: 0.569, fy: 0.554 },
      ] },
    ],
  },
  {
    slug: 'sablon-bordir', name: 'Sablon & Bordir', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box Sablon & Bordir', regions: [], photos: [
        { k: 'g1043', alt: 'Neon box kotak Sablon & Bordir, neon box Sablon & Bordir', w: 800, h: 450, fx: 0.436, fy: 0.476 },
      ] },
    ],
  },
  {
    slug: 'sensa', name: 'Sensa+', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Huruf Sensa+', regions: [], photos: [
        { k: 'g0510', alt: 'Huruf timbul akrilik Sensa+, Huruf Sensa+', w: 800, h: 450, fx: 0.309, fy: 0.342 },
      ] },
    ],
  },
  {
    slug: 'zafala', name: 'Zafala', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf timbul Zafala pink', regions: [], photos: [
        { k: 'g1016', alt: 'Huruf timbul akrilik Zafala, huruf timbul Zafala pink', w: 800, h: 450, fx: 0.548, fy: 0.444 },
      ] },
    ],
  },
  {
    slug: 'pengerjaan-lain-lainnya', name: 'Pengerjaan lain', cat: 'Lainnya', photoCount: 29, jobCount: 23, regions: [],
    jobs: [
      { label: 'gerbang Selamat Jalan', regions: [], photos: [
        { k: 'g1109', alt: 'Papan nama, gerbang Selamat Jalan', w: 800, h: 600, fx: 0.621, fy: 0.519 },
        { k: 'g1111', alt: 'Papan nama, gerbang Selamat Jalan', w: 800, h: 600, fx: 0.494, fy: 0.513 },
        { k: 'g1112', alt: 'Papan nama, gerbang Selamat Jalan', w: 800, h: 600, fx: 0.486, fy: 0.495 },
      ] },
      { label: 'Rambu Keluar Parkir', regions: [], photos: [
        { k: 'g0437', alt: 'Wayfinding, Rambu Keluar Parkir', w: 800, h: 450, fx: 0.556, fy: 0.458 },
        { k: 'g0439', alt: 'Wayfinding, Rambu Keluar Parkir', w: 800, h: 450, fx: 0.645, fy: 0.411 },
      ] },
      { label: 'huruf Welcome to', regions: [], photos: [
        { k: 'g1091', alt: 'Huruf timbul akrilik, huruf Welcome to', w: 800, h: 600, fx: 0.594, fy: 0.352 },
        { k: 'g1092', alt: 'Huruf timbul akrilik, huruf Welcome to', w: 800, h: 600, fx: 0.558, fy: 0.393 },
      ] },
      { label: 'standing sign indoor', regions: [], photos: [
        { k: 'g1323', alt: 'Standing sign, standing sign indoor', w: 600, h: 800, fx: 0.475, fy: 0.31 },
        { k: 'g1324', alt: 'Standing sign, standing sign indoor', w: 600, h: 800, fx: 0.51, fy: 0.362 },
      ] },
      { label: 'rambu masuk keluar', regions: [], photos: [
        { k: 'g1629', alt: 'Wayfinding, rambu masuk keluar', w: 800, h: 600, fx: 0.419, fy: 0.58 },
        { k: 'g1630', alt: 'Wayfinding, rambu masuk keluar', w: 800, h: 600, fx: 0.464, fy: 0.494 },
      ] },
      { label: 'huruf timbul kutipan motivasi interior', regions: [], photos: [
        { k: 'g0017', alt: 'Huruf timbul, huruf timbul kutipan motivasi interior', w: 800, h: 600, fx: 0.493, fy: 0.441 },
      ] },
      { label: 'pengangkutan papan neon box', regions: [], photos: [
        { k: 'g0110', alt: 'Neon box kotak, pengangkutan papan neon box', w: 800, h: 450, fx: 0.564, fy: 0.455 },
      ] },
      { label: 'papan tiang tampak belakang', regions: [], photos: [
        { k: 'g0159', alt: 'Papan nama, papan tiang tampak belakang', w: 450, h: 800, fx: 0.499, fy: 0.277 },
      ] },
      { label: 'rambu peringatan CCTV', regions: [], photos: [
        { k: 'g0318', alt: 'Papan nama, rambu peringatan CCTV', w: 800, h: 600, fx: 0.498, fy: 0.51 },
      ] },
      { label: 'Tulisan dinding interior', regions: [], photos: [
        { k: 'g0460', alt: 'Huruf timbul led, Tulisan dinding interior', w: 451, h: 800, fx: 0.465, fy: 0.454 },
      ] },
      { label: 'Neon box karakter kucing', regions: [], photos: [
        { k: 'g0784', alt: 'Neon box custom, Neon box karakter kucing', w: 800, h: 600, fx: 0.537, fy: 0.511 },
      ] },
      { label: 'billboard dua panel malam', regions: [], photos: [
        { k: 'g0903', alt: 'Papan nama, billboard dua panel malam', w: 800, h: 600, fx: 0.372, fy: 0.419 },
      ] },
      { label: 'billboard di persimpangan malam', regions: [], photos: [
        { k: 'g0904', alt: 'Papan nama, billboard di persimpangan malam', w: 800, h: 600, fx: 0.326, fy: 0.443 },
      ] },
      { label: 'rambu KELUAR / PARKIR', regions: [], photos: [
        { k: 'g0922', alt: 'Wayfinding, rambu KELUAR / PARKIR', w: 358, h: 800, fx: 0.492, fy: 0.485 },
      ] },
      { label: 'neon box kosong di perancah', regions: [], photos: [
        { k: 'g1021', alt: 'Neon box kotak, neon box kosong di perancah', w: 450, h: 800, fx: 0.343, fy: 0.478 },
      ] },
      { label: 'Serambi Kehormatan', regions: [], photos: [
        { k: 'g1084', alt: 'Huruf timbul led, Serambi Kehormatan', w: 800, h: 450, fx: 0.45, fy: 0.685 },
      ] },
      { label: 'gerbang Selamat Datang', regions: [], photos: [
        { k: 'g1114', alt: 'Papan nama, gerbang Selamat Datang', w: 800, h: 600, fx: 0.449, fy: 0.743 },
      ] },
      { label: 'pemasangan sign bulat tiang malam', regions: [], photos: [
        { k: 'g1189', alt: 'Neon box bulat, pemasangan sign bulat tiang malam', w: 600, h: 800, fx: 0.404, fy: 0.621 },
      ] },
      { label: 'pemasangan sign bulat tiang', regions: [], photos: [
        { k: 'g1190', alt: 'Neon box bulat, pemasangan sign bulat tiang', w: 600, h: 800, fx: 0.378, fy: 0.528 },
      ] },
      { label: 'tulisan Cashier di meja kasir', regions: [], photos: [
        { k: 'g1232', alt: 'Lainnya, tulisan Cashier di meja kasir', w: 800, h: 600, fx: 0.572, fy: 0.432 },
      ] },
      { label: 'pengangkutan signage di truk', regions: [], photos: [
        { k: 'g1322', alt: 'Lainnya, pengangkutan signage di truk', w: 600, h: 800, fx: 0.538, fy: 0.424 },
      ] },
      { label: 'huruf timbul bentuk C', regions: [], photos: [
        { k: 'g1392', alt: 'Huruf timbul akrilik, huruf timbul bentuk C', w: 600, h: 800, fx: 0.424, fy: 0.289 },
      ] },
      { label: 'huruf timbul di lantai', regions: [], photos: [
        { k: 'g1639', alt: 'Huruf timbul, huruf timbul di lantai', w: 800, h: 600, fx: 0.507, fy: 0.465 },
      ] },
    ],
  },
  {
    slug: 'griya-tunjung-teja', name: 'Griya Tunjung Teja', cat: 'Lainnya', photoCount: 6, jobCount: 3, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'gapura Griya Tunjung Teja malam', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1333', alt: 'Huruf timbul led Griya Tunjung Teja, gapura Griya Tunjung Teja malam', w: 800, h: 600, fx: 0.437, fy: 0.549, region: 'Kabupaten Serang', evidence: 'Griya Tunjung Teja Residence (Tunjung Teja)' },
        { k: 'g1334', alt: 'Huruf timbul led Griya Tunjung Teja, gapura Griya Tunjung Teja malam', w: 800, h: 600, fx: 0.643, fy: 0.479, region: 'Kabupaten Serang', evidence: 'Griya Tunjung Teja Residence (Tunjung Teja)' },
        { k: 'g1335', alt: 'Huruf timbul led Griya Tunjung Teja, gapura Griya Tunjung Teja malam', w: 800, h: 600, fx: 0.638, fy: 0.586, region: 'Kabupaten Serang', evidence: 'Griya Tunjung Teja Residence (Tunjung Teja)' },
      ] },
      { label: 'gapura Griya Tunjung Teja Residence', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1331', alt: 'Huruf timbul Griya Tunjung Teja, gapura Griya Tunjung Teja Residence', w: 800, h: 600, fx: 0.433, fy: 0.353, region: 'Kabupaten Serang', evidence: 'Griya Tunjung Teja Residence (Tunjung Teja)' },
        { k: 'g1332', alt: 'Huruf timbul Griya Tunjung Teja, gapura Griya Tunjung Teja Residence', w: 800, h: 600, fx: 0.528, fy: 0.308, region: 'Kabupaten Serang', evidence: 'Griya Tunjung Teja Residence (Tunjung Teja)' },
      ] },
      { label: 'gapura Griya Tunjung Teja', regions: [], photos: [
        { k: 'g1330', alt: 'Huruf timbul Griya Tunjung Teja, gapura Griya Tunjung Teja', w: 600, h: 800, fx: 0.581, fy: 0.303 },
      ] },
    ],
  },
  {
    slug: 'd-farm', name: 'D FARM', cat: 'Lainnya', photoCount: 5, jobCount: 1, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'papan nama tiang D Farm di sawah', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1483', alt: 'Papan nama D FARM, papan nama tiang D Farm di sawah', w: 800, h: 360, fx: 0.55, fy: 0.472, region: 'Kabupaten Serang', evidence: 'DD FARM sign: \'Sentra Padi - Serang\' / \'Kp. Beberan, Kec. Ciruas, Kab. Serang, Banten\'' },
        { k: 'g1484', alt: 'Papan nama D FARM, papan nama tiang D Farm di sawah', w: 800, h: 360, fx: 0.54, fy: 0.359, region: 'Kabupaten Serang', evidence: 'DD FARM sign: \'Sentra Padi - Serang\' / \'Kp. Beberan, Kec. Ciruas, Kab. Serang, Banten\'' },
        { k: 'g1485', alt: 'Papan nama D FARM, papan nama tiang D Farm di sawah', w: 800, h: 360, fx: 0.376, fy: 0.462, region: 'Kabupaten Serang', evidence: 'DD FARM sign: \'Sentra Padi - Serang\' / \'Kp. Beberan, Kec. Ciruas, Kab. Serang, Banten\'' },
        { k: 'g1481', alt: 'Papan nama D FARM, papan nama tiang D Farm di sawah', w: 800, h: 360, fx: 0.368, fy: 0.343 },
        { k: 'g1482', alt: 'Papan nama D FARM, papan nama tiang D Farm di sawah', w: 800, h: 360, fx: 0.465, fy: 0.33, region: 'Kabupaten Serang', evidence: 'DD FARM sign: \'Sentra Padi - Serang\' / \'Kp. Beberan, Kec. Ciruas, Kab. Serang, Banten\'' },
      ] },
    ],
  },
  {
    slug: 'binong-raya', name: 'BINONG RAYA', cat: 'Lainnya', photoCount: 4, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf besar Binong Raya', regions: [], photos: [
        { k: 'g1602', alt: 'Huruf timbul BINONG RAYA, huruf besar Binong Raya', w: 800, h: 600, fx: 0.465, fy: 0.505 },
        { k: 'g1603', alt: 'Huruf timbul BINONG RAYA, huruf besar Binong Raya', w: 800, h: 600, fx: 0.567, fy: 0.324 },
        { k: 'g1604', alt: 'Huruf timbul BINONG RAYA, huruf besar Binong Raya', w: 800, h: 600, fx: 0.583, fy: 0.321 },
        { k: 'g1601', alt: 'Huruf timbul BINONG RAYA, huruf besar Binong Raya', w: 800, h: 600, fx: 0.453, fy: 0.45 },
      ] },
    ],
  },
  {
    slug: 'halal-indonesia', name: 'HALAL INDONESIA', cat: 'Lainnya', photoCount: 3, jobCount: 1, regions: [],
    jobs: [
      { label: 'Neon box Halal Indonesia', regions: [], photos: [
        { k: 'g0376', alt: 'Neon box kotak HALAL INDONESIA, Neon box Halal Indonesia', w: 455, h: 453, fx: 0.471, fy: 0.548 },
        { k: 'g0406', alt: 'Neon box kotak HALAL INDONESIA, Neon box Halal Indonesia', w: 450, h: 800, fx: 0.52, fy: 0.575 },
        { k: 'g0405', alt: 'Neon box kotak HALAL INDONESIA, Neon box Halal Indonesia', w: 450, h: 800, fx: 0.494, fy: 0.508 },
      ] },
    ],
  },
  {
    slug: 'bogor-botanical-garden', name: 'Bogor Botanical Garden', cat: 'Lainnya', caseSlug: 'bogor-botanical-garden', photoCount: 3, jobCount: 3, regions: ["Bogor", "Jawa Barat"],
    jobs: [
      { label: 'huruf BOGOR di gerbang taman', regions: ["Jawa Barat"], photos: [
        { k: 'g1066', alt: 'Huruf timbul Bogor Botanical Garden, huruf BOGOR di gerbang taman', w: 800, h: 450, fx: 0.62, fy: 0.557, region: 'Jawa Barat', evidence: 'teks foto: "...Bogor Botanical Garden | huruf BOGO..."' },
      ] },
      { label: 'huruf Bogor Botanical Garden malam', regions: ["Jawa Barat"], photos: [
        { k: 'g1067', alt: 'Huruf timbul led Bogor Botanical Garden, huruf Bogor Botanical Garden malam', w: 800, h: 600, fx: 0.438, fy: 0.587, region: 'Jawa Barat', evidence: 'teks foto: "...Bogor Botanical Garden | huruf Bogo..."' },
      ] },
      { label: 'gerbang Bogor tampak jauh malam', regions: ["Bogor"], photos: [
        { k: 'g1068', alt: 'Huruf timbul Bogor Botanical Garden, gerbang Bogor tampak jauh malam', w: 450, h: 800, fx: 0.499, fy: 0.41, region: 'Bogor' },
      ] },
    ],
  },
  {
    slug: 'jos', name: 'JOS', cat: 'Lainnya', photoCount: 2, jobCount: 1, regions: ["Jawa Barat"],
    jobs: [
      { label: 'gerbang lengkung JOS', regions: ["Jawa Barat"], photos: [
        { k: 'g1027', alt: 'Huruf timbul JOS, gerbang lengkung JOS', w: 800, h: 600, fx: 0.606, fy: 0.521, region: 'Jawa Barat', evidence: 'JOS JANGKAR OFFROAD SUKAMAKMUR (Sukamakmur, Bogor)' },
        { k: 'g1026', alt: 'Huruf timbul JOS, gerbang lengkung JOS', w: 800, h: 450, fx: 0.643, fy: 0.447, region: 'Jawa Barat', evidence: 'JOS JANGKAR OFFROAD SUKAMAKMUR (Sukamakmur, Bogor)' },
      ] },
    ],
  },
  {
    slug: 'masjid-al-furqon', name: 'Masjid Al-Furqon', cat: 'Lainnya', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf fasad Masjid Al-Furqon', regions: [], photos: [
        { k: 'g1594', alt: 'Huruf timbul stainless Masjid Al-Furqon, huruf fasad Masjid Al-Furqon', w: 800, h: 600, fx: 0.519, fy: 0.495 },
        { k: 'g1595', alt: 'Huruf timbul stainless Masjid Al-Furqon, huruf fasad Masjid Al-Furqon', w: 800, h: 600, fx: 0.514, fy: 0.569 },
      ] },
    ],
  },
  {
    slug: 'al-jami', name: 'Al-Jami', cat: 'Lainnya', photoCount: 2, jobCount: 2, regions: ["Kota Serang"],
    jobs: [
      { label: 'papan nama Musholla Al-Jami', regions: [], photos: [
        { k: 'g1586', alt: 'Papan nama Al-Jami, papan nama Musholla Al-Jami', w: 600, h: 800, fx: 0.59, fy: 0.551 },
      ] },
      { label: 'papan nama bangunan musholla', regions: ["Kota Serang"], photos: [
        { k: 'g1587', alt: 'Papan nama Al-Jami, papan nama bangunan musholla', w: 800, h: 600, fx: 0.495, fy: 0.561, region: 'Kota Serang' },
      ] },
    ],
  },
  {
    slug: 'ar-rohmaan', name: 'Ar-Rohmaan', cat: 'Lainnya', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf timbul masjid Ar-Rohmaan', regions: [], photos: [
        { k: 'g1271', alt: 'Huruf timbul led Ar-Rohmaan, huruf timbul masjid Ar-Rohmaan', w: 800, h: 600, fx: 0.481, fy: 0.539 },
      ] },
    ],
  },
  {
    slug: 'masjid-ar-rohman', name: 'Masjid AR-ROHMAN', cat: 'Lainnya', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf masjid Ar-Rohman malam', regions: [], photos: [
        { k: 'g1234', alt: 'Huruf timbul led Masjid AR-ROHMAN, huruf masjid Ar-Rohman malam', w: 800, h: 600, fx: 0.425, fy: 0.479 },
      ] },
    ],
  },
  {
    slug: 'musholla-al-ikhlas', name: 'Musholla Al-Ikhlas', cat: 'Lainnya', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf dinding Musholla Al-Ikhlas', regions: [], photos: [
        { k: 'g1492', alt: 'Huruf timbul Musholla Al-Ikhlas, huruf dinding Musholla Al-Ikhlas', w: 800, h: 360, fx: 0.422, fy: 0.409 },
      ] },
    ],
  },
  {
    slug: 'ruang-geise', name: 'RUANG GEISE', cat: 'Lainnya', photoCount: 1, jobCount: 1, regions: ["Lebak (Rangkasbitung)"],
    jobs: [
      { label: 'Neon box Ruang Geise', regions: ["Lebak (Rangkasbitung)"], photos: [
        { k: 'g0447', alt: 'Neon box kotak RUANG GEISE, Neon box Ruang Geise', w: 800, h: 450, fx: 0.485, fy: 0.454, region: 'Lebak (Rangkasbitung)', evidence: 'RUANG GEISE / Paroki Santa Maria Tak Bernoda / Rangkasbitung, Lebak' },
      ] },
    ],
  },
  {
    slug: 'thikkaviro', name: 'THIKKAVIRO', cat: 'Lainnya', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf di dinding batu Thikkaviro', regions: [], photos: [
        { k: 'g1554', alt: 'Huruf timbul THIKKAVIRO, huruf di dinding batu Thikkaviro', w: 800, h: 600, fx: 0.549, fy: 0.35 },
      ] },
    ],
  },
  {
    slug: 'le-semar-hotel-karawaci', name: 'Le Semar Hotel Karawaci', cat: 'Hotel, Venue & Hiburan', photoCount: 2, jobCount: 2, regions: ["Kota Tangerang"],
    jobs: [
      { label: 'papan larangan makanan/minuman luar', regions: ["Kota Tangerang"], photos: [
        { k: 'g0008', alt: 'Standing sign Le Semar Hotel Karawaci, papan larangan makanan/minuman luar', w: 450, h: 800, fx: 0.59, fy: 0.388, region: 'Kota Tangerang', evidence: 'Le Semar HOTEL KARAWACI' },
      ] },
      { label: 'Standing sign interior', regions: ["Kota Tangerang"], photos: [
        { k: 'g0438', alt: 'Standing sign Le Semar Hotel Karawaci, Standing sign interior', w: 450, h: 800, fx: 0.515, fy: 0.55, region: 'Kota Tangerang' },
      ] },
    ],
  },
  {
    slug: 'muji-jaya-makmur-frozen', name: 'Muji Jaya Makmur Frozen', cat: 'Retail & Jaringan Toko', photoCount: 4, jobCount: 2, regions: [],
    jobs: [
      { label: 'papan fasad toko hijau', regions: [], photos: [
        { k: 'g0048', alt: 'Papan nama Muji Jaya Makmur Frozen, papan fasad toko hijau', w: 450, h: 800, fx: 0.529, fy: 0.403 },
        { k: 'g0049', alt: 'Papan nama Muji Jaya Makmur Frozen, papan fasad toko hijau', w: 800, h: 800, fx: 0.545, fy: 0.358 },
      ] },
      { label: 'banner fasad toko hijau', regions: [], photos: [
        { k: 'g0050', alt: 'Banner Muji Jaya Makmur Frozen, banner fasad toko hijau', w: 800, h: 800, fx: 0.46, fy: 0.488 },
        { k: 'g0051', alt: 'Banner Muji Jaya Makmur Frozen, banner fasad toko hijau', w: 800, h: 800, fx: 0.462, fy: 0.485 },
      ] },
    ],
  },
  {
    slug: 'arsila-cell', name: 'Arsila Cell', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'fasad toko HP malam', regions: [], photos: [
        { k: 'g0078', alt: 'Branding toko Arsila Cell, fasad toko HP malam', w: 450, h: 800, fx: 0.506, fy: 0.465 },
      ] },
    ],
  },
  {
    slug: 'bakso-najlaa', name: 'Bakso Najlaa', cat: 'F&B & Franchise', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat jalanan', regions: [], photos: [
        { k: 'g0328', alt: 'Neon box bulat Bakso Najlaa, neon box bulat jalanan', w: 600, h: 800, fx: 0.373, fy: 0.415 },
        { k: 'g0327', alt: 'Neon box bulat Bakso Najlaa, neon box bulat jalanan', w: 600, h: 800, fx: 0.403, fy: 0.444 },
      ] },
    ],
  },
  {
    slug: 'upt-puskesmas-ciomas', name: 'UPT Puskesmas Ciomas', cat: 'Kesehatan & Pendidikan', photoCount: 14, jobCount: 4, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'totem daftar pelayanan', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0335', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.559, fy: 0.446, region: 'Kabupaten Serang', evidence: '"PEMERINTAH KABUPATEN SERANG DINAS KESEHATAN UPT PUSKESMAS KRAMATWATU"' },
        { k: 'g0350', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.494, fy: 0.357, region: 'Kabupaten Serang', evidence: '"UPT PUSKESMAS CIOMAS"' },
        { k: 'g0351', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.455, fy: 0.377, region: 'Kabupaten Serang' },
        { k: 'g0352', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.469, fy: 0.274, region: 'Kabupaten Serang', evidence: '"UPT PUSKESMAS CIOMAS"' },
        { k: 'g0353', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.465, fy: 0.426, region: 'Kabupaten Serang', evidence: '"UPT PUSKESMAS CIOMAS"' },
        { k: 'g0354', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.483, fy: 0.362, region: 'Kabupaten Serang', evidence: '"PEMERINTAH KABUPATEN SERANG ... UPT PUSKESMAS CIOMAS"' },
        { k: 'g0355', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.539, fy: 0.6, region: 'Kabupaten Serang', evidence: 'Banner di samping papan: "…KESMAS CIOMAS"' },
        { k: 'g0356', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.531, fy: 0.425, region: 'Kabupaten Serang', evidence: '"PEMERINTAH KABUPATEN SERANG ... UPT PUSKESMAS CIOMAS"' },
        { k: 'g0357', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.558, fy: 0.513, region: 'Kabupaten Serang', evidence: '"PEMERINTAH KABUPATEN SERANG DINAS KESEHATAN UPT PUSKESMAS CIOMAS"' },
        { k: 'g0358', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.554, fy: 0.488, region: 'Kabupaten Serang' },
        { k: 'g0359', alt: 'Totem UPT Puskesmas Ciomas, totem daftar pelayanan', w: 450, h: 800, fx: 0.468, fy: 0.464, region: 'Kabupaten Serang' },
      ] },
      { label: 'Totem informasi tepi jalan dari dalam mobil', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0663', alt: 'Totem UPT Puskesmas Ciomas, Totem informasi tepi jalan dari dalam mobil', w: 600, h: 800, fx: 0.512, fy: 0.374, region: 'Kabupaten Serang' },
      ] },
      { label: 'Totem informasi tepi jalan', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0664', alt: 'Totem UPT Puskesmas Ciomas, Totem informasi tepi jalan', w: 600, h: 800, fx: 0.399, fy: 0.316, region: 'Kabupaten Serang' },
      ] },
      { label: 'Totem informasi tepi jalan sudut lain', regions: ["Kabupaten Serang"], photos: [
        { k: 'g0665', alt: 'Totem UPT Puskesmas Ciomas, Totem informasi tepi jalan sudut lain', w: 600, h: 800, fx: 0.428, fy: 0.347, region: 'Kabupaten Serang' },
      ] },
    ],
  },
  {
    slug: 'fraksi-partai-demokrat', name: 'Fraksi Partai Demokrat', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Logo ruang rapat', regions: [], photos: [
        { k: 'g0483', alt: 'Logo dinding Fraksi Partai Demokrat, Logo ruang rapat', w: 800, h: 450, fx: 0.502, fy: 0.535 },
      ] },
    ],
  },
  {
    slug: 'jawara-laundry', name: 'Jawara Laundry', cat: 'UMKM & Jasa', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'Neon box merah', regions: [], photos: [
        { k: 'g0511', alt: 'Neon box Jawara Laundry, Neon box merah', w: 800, h: 450, fx: 0.427, fy: 0.403 },
      ] },
      { label: 'Neon box merah logo bundar di workshop', regions: [], photos: [
        { k: 'g0704', alt: 'Neon box custom Jawara Laundry, Neon box merah logo bundar di workshop', w: 600, h: 800, fx: 0.465, fy: 0.593 },
      ] },
      { label: 'Neon box merah logo bundar sudut lain', regions: [], photos: [
        { k: 'g0706', alt: 'Neon box custom Jawara Laundry, Neon box merah logo bundar sudut lain', w: 600, h: 800, fx: 0.63, fy: 0.459 },
      ] },
    ],
  },
  {
    slug: 'praktek-drg-mala', name: 'Praktek drg. Mala', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Papan petunjuk praktik dokter gigi 100 meter', regions: [], photos: [
        { k: 'g0565', alt: 'Wayfinding Praktek drg. Mala, Papan petunjuk praktik dokter gigi 100 meter', w: 600, h: 800, fx: 0.497, fy: 0.538 },
      ] },
    ],
  },
  {
    slug: 'eiger', name: 'Eiger', cat: 'Retail & Jaringan Toko', photoCount: 15, jobCount: 6, regions: ["Kota Serang", "Serang Barat, Serang"],
    jobs: [
      { label: 'Neon box tiang oranye di tepi jalan', regions: [], photos: [
        { k: 'g0572', alt: 'Neon box Eiger, Neon box tiang oranye di tepi jalan', w: 411, h: 800, fx: 0.451, fy: 0.522 },
      ] },
      { label: 'Neon box tiang oranye malam', regions: [], photos: [
        { k: 'g0825', alt: 'Neon box Eiger, Neon box tiang oranye malam', w: 600, h: 800, fx: 0.383, fy: 0.603 },
        { k: 'g0828', alt: 'Neon box Eiger, Neon box tiang oranye malam', w: 600, h: 800, fx: 0.414, fy: 0.546 },
        { k: 'g0829', alt: 'Neon box Eiger, Neon box tiang oranye malam', w: 600, h: 800, fx: 0.606, fy: 0.482 },
      ] },
      { label: 'Fasad toko malam', regions: [], photos: [
        { k: 'g0826', alt: 'Branding toko Eiger, Fasad toko malam', w: 600, h: 800, fx: 0.517, fy: 0.463 },
        { k: 'g0827', alt: 'Branding toko Eiger, Fasad toko malam', w: 600, h: 800, fx: 0.502, fy: 0.399 },
      ] },
      { label: 'Banner vertikal tepi jalan', regions: ["Kota Serang", "Serang Barat, Serang"], photos: [
        { k: 'g0852', alt: 'Banner Eiger, Banner vertikal tepi jalan', w: 600, h: 800, fx: 0.474, fy: 0.497, region: 'Serang Barat, Serang', evidence: 'EIGER Adventure Store SERANG BARAT SERANG' },
        { k: 'g0853', alt: 'Banner Eiger, Banner vertikal tepi jalan', w: 600, h: 800, fx: 0.489, fy: 0.498, region: 'Serang Barat, Serang', evidence: 'EIGER Adventure Store SERANG BARAT SERANG' },
        { k: 'g0855', alt: 'Banner Eiger, Banner vertikal tepi jalan', w: 600, h: 800, fx: 0.453, fy: 0.483, region: 'Kota Serang', evidence: 'EIGER Adventure Store SERANG BARAT SERANG; road sign Citraland Puri / Pasar Rau / Alun-Alun Kota' },
        { k: 'g0856', alt: 'Banner Eiger, Banner vertikal tepi jalan', w: 600, h: 800, fx: 0.437, fy: 0.461, region: 'Kota Serang', evidence: 'EIGER Adventure Store SERANG BARAT SERANG; road sign Citraland Puri / Pasar Rau / Alun-Alun Kota' },
        { k: 'g0857', alt: 'Banner Eiger, Banner vertikal tepi jalan', w: 600, h: 800, fx: 0.471, fy: 0.378, region: 'Kota Serang', evidence: 'EIGER Adventure Store SERANG BARAT SERANG' },
        { k: 'g0858', alt: 'Banner Eiger, Banner vertikal tepi jalan', w: 600, h: 800, fx: 0.457, fy: 0.339, region: 'Kota Serang', evidence: 'EIGER Adventure Store SERANG BARAT SERANG' },
        { k: 'g0859', alt: 'Banner Eiger, Banner vertikal tepi jalan', w: 600, h: 800, fx: 0.405, fy: 0.334, region: 'Kota Serang', evidence: 'EIGER Adventure Store SERANG BARAT SERANG' },
      ] },
      { label: 'Banner vertikal WE ARE HERE', regions: ["Serang Barat, Serang"], photos: [
        { k: 'g0854', alt: 'Banner Eiger, Banner vertikal WE ARE HERE', w: 600, h: 800, fx: 0.462, fy: 0.626, region: 'Serang Barat, Serang', evidence: 'EIGER Adventure Store SERANG BARAT SERANG' },
      ] },
      { label: 'Banner vertikal senja', regions: ["Kota Serang"], photos: [
        { k: 'g0860', alt: 'Banner Eiger, Banner vertikal senja', w: 600, h: 800, fx: 0.481, fy: 0.528, region: 'Kota Serang', evidence: 'EIGER Adventure Store SERANG BARAT SERANG' },
      ] },
    ],
  },
  {
    slug: 'jlm-jala-lintas-media', name: 'JLM (Jala Lintas Media)', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Papan biru interior menyala', regions: [], photos: [
        { k: 'g0573', alt: 'Neon box JLM (Jala Lintas Media), Papan biru interior menyala', w: 800, h: 450, fx: 0.442, fy: 0.636 },
      ] },
    ],
  },
  {
    slug: 'naf-hair-beauty-salon', name: 'NAF Hair & Beauty Salon', cat: 'UMKM & Jasa', photoCount: 8, jobCount: 6, regions: [],
    jobs: [
      { label: 'Logo emas di fasad gedung', regions: [], photos: [
        { k: 'g0605', alt: 'Logo dinding NAF Hair & Beauty Salon, Logo emas di fasad gedung', w: 451, h: 800, fx: 0.479, fy: 0.375 },
        { k: 'g0607', alt: 'Logo dinding NAF Hair & Beauty Salon, Logo emas di fasad gedung', w: 451, h: 800, fx: 0.45, fy: 0.381 },
      ] },
      { label: 'Logo emas di fasad gedung dari jauh', regions: [], photos: [
        { k: 'g0606', alt: 'Logo dinding NAF Hair & Beauty Salon, Logo emas di fasad gedung dari jauh', w: 451, h: 800, fx: 0.431, fy: 0.49 },
      ] },
      { label: 'Logo emas di fasad gedung sudut lain', regions: [], photos: [
        { k: 'g0608', alt: 'Logo dinding NAF Hair & Beauty Salon, Logo emas di fasad gedung sudut lain', w: 451, h: 800, fx: 0.509, fy: 0.427 },
      ] },
      { label: 'Logo emas di fasad gedung senja', regions: [], photos: [
        { k: 'g0609', alt: 'Logo dinding NAF Hair & Beauty Salon, Logo emas di fasad gedung senja', w: 451, h: 800, fx: 0.491, fy: 0.466 },
        { k: 'g0610', alt: 'Logo dinding NAF Hair & Beauty Salon, Logo emas di fasad gedung senja', w: 451, h: 800, fx: 0.506, fy: 0.436 },
      ] },
      { label: 'Neon box bulat tiang saat senja', regions: [], photos: [
        { k: 'g0611', alt: 'Neon box bulat NAF Hair & Beauty Salon, Neon box bulat tiang saat senja', w: 451, h: 800, fx: 0.569, fy: 0.506 },
      ] },
      { label: 'Neon box bulat tiang malam hari', regions: [], photos: [
        { k: 'g0612', alt: 'Neon box bulat NAF Hair & Beauty Salon, Neon box bulat tiang malam hari', w: 451, h: 800, fx: 0.533, fy: 0.408 },
      ] },
    ],
  },
  {
    slug: 'fore-coffee', name: 'Fore Coffee', cat: 'F&B & Franchise', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'Neon flex tangan memegang HP QR di dinding', regions: [], photos: [
        { k: 'g0643', alt: 'Lainnya Fore Coffee, Neon flex tangan memegang HP QR di dinding', w: 451, h: 800, fx: 0.502, fy: 0.448 },
      ] },
      { label: 'Neon flex tangan memegang HP QR', regions: [], photos: [
        { k: 'g0644', alt: 'Lainnya Fore Coffee, Neon flex tangan memegang HP QR', w: 451, h: 800, fx: 0.518, fy: 0.495 },
      ] },
      { label: 'Neon flex tangan memegang HP QR close-up', regions: [], photos: [
        { k: 'g0645', alt: 'Lainnya Fore Coffee, Neon flex tangan memegang HP QR close-up', w: 451, h: 800, fx: 0.374, fy: 0.447 },
      ] },
    ],
  },
  {
    slug: 'ratu-laundry', name: 'Ratu Laundry', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Neon box biru logo bundar di workshop', regions: [], photos: [
        { k: 'g0705', alt: 'Neon box Ratu Laundry, Neon box biru logo bundar di workshop', w: 800, h: 600, fx: 0.428, fy: 0.495 },
      ] },
    ],
  },
  {
    slug: 'arsy-frozen', name: 'Arsy Frozen', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'Neon box tiang merah di deretan toko', regions: [], photos: [
        { k: 'g0707', alt: 'Neon box Arsy Frozen, Neon box tiang merah di deretan toko', w: 600, h: 800, fx: 0.612, fy: 0.473 },
      ] },
      { label: 'Neon box tiang merah sudut lain', regions: [], photos: [
        { k: 'g0708', alt: 'Neon box Arsy Frozen, Neon box tiang merah sudut lain', w: 600, h: 800, fx: 0.568, fy: 0.427 },
      ] },
      { label: 'Neon box Arsy Frozen', regions: [], photos: [
        { k: 'g0497', alt: 'Neon box Arsy Frozen, Neon box Arsy Frozen', w: 800, h: 450, fx: 0.464, fy: 0.457 },
      ] },
    ],
  },
  {
    slug: 'pt-tuban-jaya-mandiri', name: 'PT Tuban Jaya Mandiri', cat: 'UMKM & Jasa', photoCount: 3, jobCount: 1, regions: [],
    jobs: [
      { label: 'Logo dinding kantor PT', regions: [], photos: [
        { k: 'g0847', alt: 'Logo dinding PT Tuban Jaya Mandiri, Logo dinding kantor PT', w: 600, h: 800, fx: 0.443, fy: 0.382 },
        { k: 'g0848', alt: 'Logo dinding PT Tuban Jaya Mandiri, Logo dinding kantor PT', w: 800, h: 600, fx: 0.528, fy: 0.501 },
        { k: 'g0849', alt: 'Logo dinding PT Tuban Jaya Mandiri, Logo dinding kantor PT', w: 600, h: 800, fx: 0.524, fy: 0.427 },
      ] },
    ],
  },
  {
    slug: 'fatharani-cell', name: 'Fatharani Cell', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'Warung malam sign hijau', regions: [], photos: [
        { k: 'g0883', alt: 'Neon box Fatharani Cell, Warung malam sign hijau', w: 600, h: 800, fx: 0.463, fy: 0.519 },
        { k: 'g0884', alt: 'Neon box Fatharani Cell, Warung malam sign hijau', w: 600, h: 800, fx: 0.409, fy: 0.531 },
      ] },
    ],
  },
  {
    slug: 'micin', name: 'Micin', cat: 'F&B & Franchise', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box bulat di workshop', regions: [], photos: [
        { k: 'g1002', alt: 'Neon box bulat Micin, neon box bulat di workshop', w: 450, h: 800, fx: 0.571, fy: 0.484 },
      ] },
      { label: 'neon box bulat belum terpasang', regions: [], photos: [
        { k: 'c0002', alt: 'Neon box Micin, neon box bulat belum terpasang', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'otak-otak-crispy', name: 'Otak-Otak Crispy', cat: 'F&B & Franchise', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'standing sign menu di food court', regions: [], photos: [
        { k: 'g1004', alt: 'Standing sign Otak-Otak Crispy, standing sign menu di food court', w: 450, h: 800, fx: 0.579, fy: 0.507 },
      ] },
      { label: 'sign bulat interior kafe', regions: [], photos: [
        { k: 'g1125', alt: 'Neon box bulat Otak-Otak Crispy, sign bulat interior kafe', w: 600, h: 800, fx: 0.61, fy: 0.582 },
      ] },
      { label: 'neon box bulat gerai mal', regions: [], photos: [
        { k: 'c0029', alt: 'Neon box Otak-Otak Crispy, neon box bulat gerai mal', w: 546, h: 779, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'ayam-top-68', name: 'Ayam Top 68', cat: 'F&B & Franchise', photoCount: 3, jobCount: 3, regions: [],
    jobs: [
      { label: 'neon box bulat merah tiang', regions: [], photos: [
        { k: 'g1047', alt: 'Neon box bulat Ayam Top 68, neon box bulat merah tiang', w: 450, h: 800, fx: 0.567, fy: 0.605 },
      ] },
      { label: 'neon box bulat merah tampak jauh', regions: [], photos: [
        { k: 'g1048', alt: 'Neon box bulat Ayam Top 68, neon box bulat merah tampak jauh', w: 450, h: 800, fx: 0.364, fy: 0.545 },
      ] },
      { label: 'neon box bulat tiang', regions: [], photos: [
        { k: 'c0019', alt: 'Neon box Ayam Top 68, neon box bulat tiang', w: 742, h: 800, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'inoin', name: 'INOIN', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'logo dinding kecil interior', regions: [], photos: [
        { k: 'g1062', alt: 'Logo dinding INOIN, logo dinding kecil interior', w: 450, h: 800, fx: 0.594, fy: 0.629 },
      ] },
    ],
  },
  {
    slug: 'unbaja-convention-hall', name: 'UNBAJA Convention Hall', cat: 'Kesehatan & Pendidikan', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'elemen logo oranye di lantai', regions: [], photos: [
        { k: 'g1073', alt: 'Logo dinding UNBAJA Convention Hall, elemen logo oranye di lantai', w: 450, h: 800, fx: 0.414, fy: 0.459 },
      ] },
      { label: 'huruf Convention Hall di dinding batu', regions: [], photos: [
        { k: 'g1074', alt: 'Huruf timbul UNBAJA Convention Hall, huruf Convention Hall di dinding batu', w: 450, h: 800, fx: 0.423, fy: 0.454 },
      ] },
    ],
  },
  {
    slug: 'e2-0-autodetailing', name: 'E2.0 Autodetailing', cat: 'UMKM & Jasa', photoCount: 3, jobCount: 3, regions: ["Tangerang Selatan"],
    jobs: [
      { label: 'banner Shoes and Care di ruko', regions: ["Tangerang Selatan"], photos: [
        { k: 'g1126', alt: 'Banner E2.0 Autodetailing, banner Shoes and Care di ruko', w: 800, h: 600, fx: 0.453, fy: 0.512, region: 'Tangerang Selatan', evidence: 'Ruko The Element Alam Sutera Blok C No. 12 / @ ALAM SUTERA' },
      ] },
      { label: 'banner Shoes and Care tampak jauh', regions: ["Tangerang Selatan"], photos: [
        { k: 'g1127', alt: 'Banner E2.0 Autodetailing, banner Shoes and Care tampak jauh', w: 600, h: 800, fx: 0.509, fy: 0.512, region: 'Tangerang Selatan', evidence: 'Ruko The Element Alam Sutera Blok C No. 15 / @ ALAM SUTERA' },
      ] },
      { label: 'banner ruko tampak depan', regions: ["Tangerang Selatan"], photos: [
        { k: 'g1128', alt: 'Banner E2.0 Autodetailing, banner ruko tampak depan', w: 600, h: 800, fx: 0.438, fy: 0.542, region: 'Tangerang Selatan', evidence: 'Ruko The Element Alam Sutera Blok C No. 15 / @ ALAM SUTERA' },
      ] },
    ],
  },
  {
    slug: 'doyan-ayam', name: 'Doyan Ayam', cat: 'F&B & Franchise', photoCount: 2, jobCount: 2, regions: ["Cilegon"],
    jobs: [
      { label: 'neon box toko malam', regions: ["Cilegon"], photos: [
        { k: 'g1135', alt: 'Neon box Doyan Ayam, neon box toko malam', w: 600, h: 800, fx: 0.404, fy: 0.454, region: 'Cilegon' },
      ] },
      { label: 'neon box fasad kedai', regions: [], photos: [
        { k: 'c0020', alt: 'Neon box Doyan Ayam, neon box fasad kedai', w: 742, h: 800, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'minum-berdua', name: 'Minum Berdua', cat: 'F&B & Franchise', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'pemasangan sign malam', regions: [], photos: [
        { k: 'g1160', alt: 'Neon box Minum Berdua, pemasangan sign malam', w: 600, h: 800, fx: 0.391, fy: 0.616 },
      ] },
      { label: 'sign kecil malam', regions: [], photos: [
        { k: 'g1159', alt: 'Neon box Minum Berdua, sign kecil malam', w: 600, h: 800, fx: 0.442, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'zelta-fashion', name: 'Zelta Fashion', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'sign bulat toko pakaian', regions: [], photos: [
        { k: 'g1181', alt: 'Neon box bulat Zelta Fashion, sign bulat toko pakaian', w: 600, h: 800, fx: 0.497, fy: 0.678 },
        { k: 'g1182', alt: 'Neon box bulat Zelta Fashion, sign bulat toko pakaian', w: 800, h: 600, fx: 0.461, fy: 0.625 },
      ] },
    ],
  },
  {
    slug: 'rsdp-dr-drajat-prawiranegara', name: 'RSDP dr. Drajat Prawiranegara', cat: 'Kesehatan & Pendidikan', photoCount: 7, jobCount: 6, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'totem parkir Keluar Mobil', regions: [], photos: [
        { k: 'g1225', alt: 'Wayfinding RSDP dr. Drajat Prawiranegara, totem parkir Keluar Mobil', w: 600, h: 800, fx: 0.448, fy: 0.312 },
      ] },
      { label: 'totem parkir malam', regions: [], photos: [
        { k: 'g1226', alt: 'Wayfinding RSDP dr. Drajat Prawiranegara, totem parkir malam', w: 600, h: 800, fx: 0.445, fy: 0.312 },
      ] },
      { label: 'totem parkir Masuk Mobil', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1227', alt: 'Wayfinding RSDP dr. Drajat Prawiranegara, totem parkir Masuk Mobil', w: 600, h: 800, fx: 0.479, fy: 0.415 },
        { k: 'g1228', alt: 'Wayfinding RSDP dr. Drajat Prawiranegara, totem parkir Masuk Mobil', w: 600, h: 800, fx: 0.599, fy: 0.368, region: 'Kabupaten Serang' },
      ] },
      { label: 'totem parkir Masuk Motor malam', regions: [], photos: [
        { k: 'g1229', alt: 'Wayfinding RSDP dr. Drajat Prawiranegara, totem parkir Masuk Motor malam', w: 600, h: 800, fx: 0.482, fy: 0.375 },
      ] },
      { label: 'totem parkir Masuk Motor', regions: [], photos: [
        { k: 'g1230', alt: 'Wayfinding RSDP dr. Drajat Prawiranegara, totem parkir Masuk Motor', w: 800, h: 600, fx: 0.446, fy: 0.337 },
      ] },
      { label: 'totem parkir rumah sakit', regions: [], photos: [
        { k: 'c0018', alt: 'Totem RSDP dr. Drajat Prawiranegara, totem parkir rumah sakit', w: 742, h: 800, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'nobelmen-barber-shop', name: 'Nobelmen Barber Shop', cat: 'UMKM & Jasa', photoCount: 4, jobCount: 4, regions: [],
    jobs: [
      { label: 'neonbox bulat di atas mobil', regions: [], photos: [
        { k: 'g1260', alt: 'Neon box bulat Nobelmen Barber Shop, neonbox bulat di atas mobil', w: 600, h: 800, fx: 0.562, fy: 0.535 },
      ] },
      { label: 'pemasangan sign barbershop', regions: [], photos: [
        { k: 'g1263', alt: 'Neon box bulat Nobelmen Barber Shop, pemasangan sign barbershop', w: 600, h: 800, fx: 0.414, fy: 0.677 },
      ] },
      { label: 'sign barbershop menyala', regions: [], photos: [
        { k: 'g1264', alt: 'Neon box bulat Nobelmen Barber Shop, sign barbershop menyala', w: 600, h: 800, fx: 0.422, fy: 0.606 },
      ] },
      { label: 'barbershop tepi jalan', regions: [], photos: [
        { k: 'g1266', alt: 'Neon box bulat Nobelmen Barber Shop, barbershop tepi jalan', w: 600, h: 800, fx: 0.56, fy: 0.649 },
      ] },
    ],
  },
  {
    slug: 'saint-alfa-school', name: 'Saint Alfa School', cat: 'Kesehatan & Pendidikan', photoCount: 10, jobCount: 4, regions: [],
    jobs: [
      { label: 'pemasangan totem', regions: [], photos: [
        { k: 'g1342', alt: 'Totem Saint Alfa School, pemasangan totem', w: 600, h: 800, fx: 0.574, fy: 0.407 },
        { k: 'g1347', alt: 'Totem Saint Alfa School, pemasangan totem', w: 600, h: 800, fx: 0.297, fy: 0.545 },
      ] },
      { label: 'totem tepi jalan malam', regions: [], photos: [
        { k: 'g1343', alt: 'Totem Saint Alfa School, totem tepi jalan malam', w: 600, h: 800, fx: 0.558, fy: 0.519 },
        { k: 'g1348', alt: 'Totem Saint Alfa School, totem tepi jalan malam', w: 600, h: 800, fx: 0.407, fy: 0.526 },
      ] },
      { label: 'totem tepi jalan', regions: [], photos: [
        { k: 'g1345', alt: 'Totem Saint Alfa School, totem tepi jalan', w: 600, h: 800, fx: 0.53, fy: 0.647 },
      ] },
      { label: 'totem malam hari', regions: [], photos: [
        { k: 'g1346', alt: 'Totem Saint Alfa School, totem malam hari', w: 600, h: 800, fx: 0.282, fy: 0.356 },
        { k: 'g1350', alt: 'Totem Saint Alfa School, totem malam hari', w: 600, h: 800, fx: 0.376, fy: 0.314 },
        { k: 'g1351', alt: 'Totem Saint Alfa School, totem malam hari', w: 600, h: 800, fx: 0.362, fy: 0.701 },
        { k: 'g1341', alt: 'Totem Saint Alfa School, totem malam hari', w: 600, h: 800, fx: 0.625, fy: 0.366 },
        { k: 'g1344', alt: 'Totem Saint Alfa School, totem malam hari', w: 600, h: 800, fx: 0.585, fy: 0.372 },
      ] },
    ],
  },
  {
    slug: 'asdp', name: 'ASDP', cat: 'Instansi & Pemerintahan', photoCount: 37, jobCount: 19, regions: [],
    jobs: [
      { label: 'wayfinding Terminal Bis dan Toilet', regions: [], photos: [
        { k: 'g1371', alt: 'Wayfinding ASDP, wayfinding Terminal Bis dan Toilet', w: 800, h: 600, fx: 0.452, fy: 0.48 },
      ] },
      { label: 'wayfinding Terminal Bis', regions: [], photos: [
        { k: 'g1372', alt: 'Wayfinding ASDP, wayfinding Terminal Bis', w: 800, h: 600, fx: 0.51, fy: 0.499 },
        { k: 'g1390', alt: 'Wayfinding ASDP, wayfinding Terminal Bis', w: 800, h: 600, fx: 0.596, fy: 0.6 },
      ] },
      { label: 'wayfinding terminal', regions: [], photos: [
        { k: 'g1373', alt: 'Wayfinding ASDP, wayfinding terminal', w: 800, h: 600, fx: 0.532, fy: 0.526 },
      ] },
      { label: 'wayfinding Terminal Bis malam', regions: [], photos: [
        { k: 'g1375', alt: 'Wayfinding ASDP, wayfinding Terminal Bis malam', w: 800, h: 600, fx: 0.556, fy: 0.53 },
      ] },
      { label: 'wayfinding Terminal Ferry Eksekutif', regions: [], photos: [
        { k: 'g1376', alt: 'Wayfinding ASDP, wayfinding Terminal Ferry Eksekutif', w: 800, h: 600, fx: 0.486, fy: 0.477 },
      ] },
      { label: 'pengangkutan wayfinding terminal', regions: [], photos: [
        { k: 'g1377', alt: 'Wayfinding ASDP, pengangkutan wayfinding terminal', w: 600, h: 800, fx: 0.501, fy: 0.525 },
      ] },
      { label: 'pemasangan wayfinding terminal', regions: [], photos: [
        { k: 'g1378', alt: 'Wayfinding ASDP, pemasangan wayfinding terminal', w: 800, h: 600, fx: 0.541, fy: 0.585 },
        { k: 'g1379', alt: 'Wayfinding ASDP, pemasangan wayfinding terminal', w: 800, h: 600, fx: 0.52, fy: 0.443 },
        { k: 'g1381', alt: 'Wayfinding ASDP, pemasangan wayfinding terminal', w: 600, h: 800, fx: 0.411, fy: 0.558 },
        { k: 'g1382', alt: 'Wayfinding ASDP, pemasangan wayfinding terminal', w: 600, h: 800, fx: 0.441, fy: 0.517 },
        { k: 'g1384', alt: 'Wayfinding ASDP, pemasangan wayfinding terminal', w: 600, h: 800, fx: 0.442, fy: 0.598 },
        { k: 'g1387', alt: 'Wayfinding ASDP, pemasangan wayfinding terminal', w: 600, h: 800, fx: 0.424, fy: 0.451 },
      ] },
      { label: 'pemasangan wayfinding gantung', regions: [], photos: [
        { k: 'g1380', alt: 'Wayfinding ASDP, pemasangan wayfinding gantung', w: 600, h: 800, fx: 0.512, fy: 0.409 },
        { k: 'g1394', alt: 'Wayfinding ASDP, pemasangan wayfinding gantung', w: 600, h: 800, fx: 0.506, fy: 0.438 },
        { k: 'g1395', alt: 'Wayfinding ASDP, pemasangan wayfinding gantung', w: 600, h: 800, fx: 0.494, fy: 0.499 },
      ] },
      { label: 'wayfinding Loket Tiket Bis', regions: [], photos: [
        { k: 'g1385', alt: 'Wayfinding ASDP, wayfinding Loket Tiket Bis', w: 600, h: 800, fx: 0.458, fy: 0.538 },
        { k: 'g1386', alt: 'Wayfinding ASDP, wayfinding Loket Tiket Bis', w: 600, h: 800, fx: 0.471, fy: 0.505 },
      ] },
      { label: 'totem wayfinding terminal', regions: [], photos: [
        { k: 'g1388', alt: 'Wayfinding ASDP, totem wayfinding terminal', w: 600, h: 800, fx: 0.471, fy: 0.345 },
        { k: 'g1389', alt: 'Wayfinding ASDP, totem wayfinding terminal', w: 600, h: 800, fx: 0.476, fy: 0.342 },
        { k: 'g1400', alt: 'Wayfinding ASDP, totem wayfinding terminal', w: 600, h: 800, fx: 0.548, fy: 0.361 },
        { k: 'g1401', alt: 'Wayfinding ASDP, totem wayfinding terminal', w: 600, h: 800, fx: 0.532, fy: 0.354 },
        { k: 'g1402', alt: 'Wayfinding ASDP, totem wayfinding terminal', w: 600, h: 800, fx: 0.452, fy: 0.348 },
        { k: 'g1403', alt: 'Wayfinding ASDP, totem wayfinding terminal', w: 600, h: 800, fx: 0.477, fy: 0.361 },
      ] },
      { label: 'pengangkutan wayfinding', regions: [], photos: [
        { k: 'g1391', alt: 'Wayfinding ASDP, pengangkutan wayfinding', w: 600, h: 800, fx: 0.51, fy: 0.547 },
      ] },
      { label: 'wayfinding gantung terminal', regions: [], photos: [
        { k: 'g1396', alt: 'Wayfinding ASDP, wayfinding gantung terminal', w: 600, h: 800, fx: 0.448, fy: 0.362 },
        { k: 'g1397', alt: 'Wayfinding ASDP, wayfinding gantung terminal', w: 600, h: 800, fx: 0.42, fy: 0.379 },
      ] },
      { label: 'wayfinding hall terminal', regions: [], photos: [
        { k: 'g1398', alt: 'Wayfinding ASDP, wayfinding hall terminal', w: 600, h: 800, fx: 0.496, fy: 0.599 },
        { k: 'g1399', alt: 'Wayfinding ASDP, wayfinding hall terminal', w: 600, h: 800, fx: 0.353, fy: 0.515 },
      ] },
      { label: 'sign Toilet Wanita', regions: [], photos: [
        { k: 'g1404', alt: 'Wayfinding ASDP, sign Toilet Wanita', w: 600, h: 800, fx: 0.676, fy: 0.535 },
      ] },
      { label: 'wayfinding koridor Terminal Ferry', regions: [], photos: [
        { k: 'g1405', alt: 'Wayfinding ASDP, wayfinding koridor Terminal Ferry', w: 800, h: 600, fx: 0.51, fy: 0.446 },
      ] },
      { label: 'wayfinding koridor terminal', regions: [], photos: [
        { k: 'g1406', alt: 'Wayfinding ASDP, wayfinding koridor terminal', w: 600, h: 800, fx: 0.426, fy: 0.456 },
        { k: 'g1407', alt: 'Wayfinding ASDP, wayfinding koridor terminal', w: 600, h: 800, fx: 0.451, fy: 0.44 },
        { k: 'g1409', alt: 'Wayfinding ASDP, wayfinding koridor terminal', w: 600, h: 800, fx: 0.532, fy: 0.477 },
      ] },
      { label: 'pemasangan sign Terminal Ferry Eksekutif', regions: [], photos: [
        { k: 'g1408', alt: 'Wayfinding ASDP, pemasangan sign Terminal Ferry Eksekutif', w: 600, h: 800, fx: 0.481, fy: 0.533 },
      ] },
      { label: 'sign Terminal Ferry Eksekutif', regions: [], photos: [
        { k: 'g1410', alt: 'Wayfinding ASDP, sign Terminal Ferry Eksekutif', w: 600, h: 800, fx: 0.51, fy: 0.543 },
      ] },
      { label: 'sign Terminal Bis', regions: [], photos: [
        { k: 'g1411', alt: 'Wayfinding ASDP, sign Terminal Bis', w: 600, h: 800, fx: 0.549, fy: 0.541 },
      ] },
    ],
  },
  {
    slug: 'toko-mas-sinar-logam', name: 'Toko Mas Sinar Logam', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'papan toko logam', regions: ["Kota Serang"], photos: [
        { k: 'g1374', alt: 'Papan nama Toko Mas Sinar Logam, papan toko logam', w: 600, h: 800, fx: 0.44, fy: 0.532, region: 'Kota Serang', evidence: 'TOKO MAS SINAR LOGAM sign blue strip: \'(RTC) LANTAI DASAR BLOK 6 NO 09, SERANG\'' },
      ] },
    ],
  },
  {
    slug: 'clipan-finance', name: 'Clipan Finance', cat: 'Perkantoran & Perusahaan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan vertikal ruko', regions: [], photos: [
        { k: 'g1631', alt: 'Neon box Clipan Finance, papan vertikal ruko', w: 600, h: 800, fx: 0.553, fy: 0.554 },
      ] },
    ],
  },
  {
    slug: 'pt-delcoprima-pacific', name: 'PT Delcoprima Pacific', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'panel di bak truk', regions: [], photos: [
        { k: 'g1701', alt: 'Papan nama PT Delcoprima Pacific, panel di bak truk', w: 800, h: 600, fx: 0.486, fy: 0.452 },
      ] },
    ],
  },
  {
    slug: 'rezki-jaya-motor', name: 'Rezki Jaya Motor', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'panel kuning toko motor', regions: [], photos: [
        { k: 'g1717', alt: 'Neon box Rezki Jaya Motor, panel kuning toko motor', w: 600, h: 800, fx: 0.618, fy: 0.463 },
      ] },
    ],
  },
  {
    slug: 'kobexindo-group', name: 'Kobexindo Group', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Papan gedung', regions: [], photos: [
        { k: 'g0420', alt: 'Papan nama Kobexindo Group, Papan gedung', w: 450, h: 800, fx: 0.519, fy: 0.428 },
      ] },
    ],
  },
  {
    slug: 'mym-cell', name: 'MYM Cell', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Fasad toko', regions: [], photos: [
        { k: 'g0421', alt: 'Branding toko MYM Cell, Fasad toko', w: 360, h: 800, fx: 0.492, fy: 0.677 },
      ] },
    ],
  },
  {
    slug: 'hana-frozen', name: 'Hana Frozen', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'Neon box bulat tiang', regions: [], photos: [
        { k: 'g0440', alt: 'Neon box bulat Hana Frozen, Neon box bulat tiang', w: 450, h: 800, fx: 0.47, fy: 0.341 },
        { k: 'g0441', alt: 'Neon box bulat Hana Frozen, Neon box bulat tiang', w: 450, h: 800, fx: 0.448, fy: 0.445 },
      ] },
    ],
  },
  {
    slug: 'luminaris-mart', name: 'Luminaris Mart', cat: 'Retail & Jaringan Toko', photoCount: 3, jobCount: 2, regions: [],
    jobs: [
      { label: 'Banner promo sinyal Tri di malam hari', regions: [], photos: [
        { k: 'g0542', alt: 'Banner Luminaris Mart, Banner promo sinyal Tri di malam hari', w: 800, h: 375, fx: 0.534, fy: 0.739 },
      ] },
      { label: 'Neon box vertikal toko malam hari', regions: [], photos: [
        { k: 'g0543', alt: 'Neon box Luminaris Mart, Neon box vertikal toko malam hari', w: 800, h: 375, fx: 0.485, fy: 0.775 },
        { k: 'g0544', alt: 'Neon box Luminaris Mart, Neon box vertikal toko malam hari', w: 800, h: 375, fx: 0.499, fy: 0.748 },
      ] },
    ],
  },
  {
    slug: 'fathar-cell', name: 'Fathar Cell', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'Warung malam sign hijau', regions: [], photos: [
        { k: 'g0882', alt: 'Neon box Fathar Cell, Warung malam sign hijau', w: 600, h: 800, fx: 0.457, fy: 0.56 },
      ] },
    ],
  },
  {
    slug: 'ajen-car-wash', name: 'Ajen Car Wash', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'signage car wash malam', regions: [], photos: [
        { k: 'g1017', alt: 'Papan nama Ajen Car Wash, signage car wash malam', w: 600, h: 800, fx: 0.493, fy: 0.549 },
      ] },
    ],
  },
  {
    slug: 'spn-serikat-pekerja-nikomas-gemilang', name: 'SPN Serikat Pekerja Nikomas Gemilang', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'banner serikat pekerja di gedung malam', regions: ["Kabupaten Serang"], photos: [
        { k: 'g1042', alt: 'Banner SPN Serikat Pekerja Nikomas Gemilang, banner serikat pekerja di gedung malam', w: 800, h: 600, fx: 0.465, fy: 0.446, region: 'Kabupaten Serang' },
      ] },
    ],
  },
  {
    slug: 'de-mam-mie', name: 'de\'Mam Mie', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'sign tiang malam', regions: [], photos: [
        { k: 'g1148', alt: 'Neon box de\'Mam Mie, sign tiang malam', w: 600, h: 800, fx: 0.475, fy: 0.595 },
      ] },
    ],
  },
  {
    slug: 'kerang-judes', name: 'Kerang Judes', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'sign bulat malam', regions: [], photos: [
        { k: 'g1166', alt: 'Neon box bulat Kerang Judes, sign bulat malam', w: 600, h: 800, fx: 0.575, fy: 0.413 },
      ] },
    ],
  },
  {
    slug: 'drg-cindy-uswatun-khasanah', name: 'drg. Cindy Uswatun Khasanah', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'signage tepi jalan malam', regions: [], photos: [
        { k: 'g1281', alt: 'Neon box drg. Cindy Uswatun Khasanah, signage tepi jalan malam', w: 600, h: 800, fx: 0.578, fy: 0.446 },
      ] },
    ],
  },
  {
    slug: 'masjid-jami', name: 'Masjid Jami', cat: 'Lainnya', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf timbul Masjid Jami', regions: [], photos: [
        { k: 'g1315', alt: 'Huruf timbul Masjid Jami, huruf timbul Masjid Jami', w: 600, h: 800, fx: 0.346, fy: 0.511 },
        { k: 'g1316', alt: 'Huruf timbul Masjid Jami, huruf timbul Masjid Jami', w: 600, h: 800, fx: 0.381, fy: 0.534 },
      ] },
    ],
  },
  {
    slug: 'pusat-pendengaran-hearlife', name: 'Pusat Pendengaran hearLIFE', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: ["Cilegon"],
    jobs: [
      { label: 'signage malam hari', regions: ["Cilegon"], photos: [
        { k: 'g1329', alt: 'Neon box Pusat Pendengaran hearLIFE, signage malam hari', w: 800, h: 600, fx: 0.525, fy: 0.372, region: 'Cilegon' },
      ] },
    ],
  },
  {
    slug: 'oikoe', name: 'Oikoe', cat: 'Retail & Jaringan Toko', photoCount: 2, jobCount: 1, regions: [],
    jobs: [
      { label: 'signage malam hari', regions: [], photos: [
        { k: 'g1364', alt: 'Neon box Oikoe, signage malam hari', w: 600, h: 800, fx: 0.532, fy: 0.386 },
        { k: 'g1365', alt: 'Neon box Oikoe, signage malam hari', w: 600, h: 800, fx: 0.458, fy: 0.34 },
      ] },
    ],
  },
  {
    slug: 'hotel-aradi', name: 'Hotel Aradi', cat: 'Hotel, Venue & Hiburan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'signage malam hari', regions: [], photos: [
        { k: 'g1366', alt: 'Neon box Hotel Aradi, signage malam hari', w: 600, h: 800, fx: 0.476, fy: 0.405 },
      ] },
    ],
  },
  {
    slug: 'social-pix', name: 'Social Pix', cat: 'UMKM & Jasa', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box bulat malam hari', regions: [], photos: [
        { k: 'g1460', alt: 'Neon box bulat Social Pix, neon box bulat malam hari', w: 360, h: 800, fx: 0.267, fy: 0.335 },
      ] },
      { label: 'pemasangan huruf timbul fasad', regions: [], photos: [
        { k: 'c0034', alt: 'Huruf timbul Social Pix, pemasangan huruf timbul fasad', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'klinik-sehati-bersama', name: 'Klinik Sehati Bersama', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'papan menyala malam', regions: ["Kota Serang"], photos: [
        { k: 'g1662', alt: 'Neon box Klinik Sehati Bersama, papan menyala malam', w: 600, h: 800, fx: 0.467, fy: 0.468, region: 'Kota Serang' },
      ] },
    ],
  },
  {
    slug: 'konnichiwa-korean-bites', name: 'Konnichiwa Korean Bites', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan nama fasad kedai kopi', regions: [], photos: [
        { k: 'c0001', alt: 'Papan nama Konnichiwa Korean Bites, papan nama fasad kedai kopi', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'naga-murni-jaya-tech', name: 'Naga Murni Jaya Tech', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'billboard toko CCTV', regions: [], photos: [
        { k: 'c0003', alt: 'Billboard Naga Murni Jaya Tech, billboard toko CCTV', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'hokky-rajanya-martabak', name: 'Hokky Rajanya Martabak', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf timbul belum terpasang di lantai', regions: [], photos: [
        { k: 'c0007', alt: 'Huruf timbul Hokky Rajanya Martabak, huruf timbul belum terpasang di lantai', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'kerang-kiloan', name: 'Kerang Kiloan', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan nama atap gerai malam', regions: [], photos: [
        { k: 'c0008', alt: 'Papan nama Kerang Kiloan, papan nama atap gerai malam', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'panasonic-service-center', name: 'Panasonic Service Center', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'plang fasad service center', regions: [], photos: [
        { k: 'c0009', alt: 'Papan nama Panasonic Service Center, plang fasad service center', w: 742, h: 800, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'jne-express', name: 'JNE Express', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box belum terpasang', regions: [], photos: [
        { k: 'c0010', alt: 'Neon box JNE Express, neon box belum terpasang', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'grup-1-kopassus', name: 'Grup 1 Kopassus', cat: 'Instansi & Pemerintahan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf timbul fasad malam', regions: [], photos: [
        { k: 'c0011', alt: 'Huruf timbul Grup 1 Kopassus, huruf timbul fasad malam', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'pasti', name: 'PASTI', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf neon menyala di pintu toko', regions: [], photos: [
        { k: 'c0012', alt: 'Huruf timbul PASTI, huruf neon menyala di pintu toko', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'toko-obat-alfa', name: 'Toko Obat Alfa', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box belum terpasang', regions: [], photos: [
        { k: 'c0013', alt: 'Neon box Toko Obat Alfa, neon box belum terpasang', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'pondok-makan-abah-udin', name: 'Pondok Makan Abah Udin', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: ["Kabupaten Serang"],
    jobs: [
      { label: 'papan nama rumah makan', regions: ["Kabupaten Serang"], photos: [
        { k: 'c0014', alt: 'Papan nama Pondok Makan Abah Udin, papan nama rumah makan', w: 794, h: 428, fx: 0.5, fy: 0.5, region: 'Kabupaten Serang' },
      ] },
    ],
  },
  {
    slug: 'klinik-permata-bunda', name: 'Klinik Permata Bunda', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat di bak truk', regions: [], photos: [
        { k: 'c0015', alt: 'Neon box Klinik Permata Bunda, neon box bulat di bak truk', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'maulana-yusuf', name: 'Maulana Yusuf', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box emblem belum terpasang', regions: [], photos: [
        { k: 'c0016', alt: 'Neon box Maulana Yusuf, neon box emblem belum terpasang', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'mie-raos', name: 'Mie Raos', cat: 'F&B & Franchise', photoCount: 2, jobCount: 2, regions: [],
    jobs: [
      { label: 'neon box gerobak belum terpasang', regions: [], photos: [
        { k: 'c0017', alt: 'Neon box Mie Raos, neon box gerobak belum terpasang', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
      { label: 'pemasangan neon box gerobak', regions: [], photos: [
        { k: 'c0021', alt: 'Neon box Mie Raos, pemasangan neon box gerobak', w: 742, h: 800, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'bj-computer', name: 'BJ Computer', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'billboard toko komputer', regions: ["Kota Serang"], photos: [
        { k: 'c0022', alt: 'Billboard BJ Computer, billboard toko komputer', w: 742, h: 800, fx: 0.5, fy: 0.5, region: 'Kota Serang' },
      ] },
    ],
  },
  {
    slug: 'gemilang-electric', name: 'Gemilang Electric', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'signage fasad toko listrik', regions: ["Kota Serang"], photos: [
        { k: 'c0023', alt: 'Signage toko Gemilang Electric, signage fasad toko listrik', w: 742, h: 800, fx: 0.5, fy: 0.5, region: 'Kota Serang' },
      ] },
    ],
  },
  {
    slug: 'kodim-0602-serang', name: 'Kodim 0602 Serang', cat: 'Instansi & Pemerintahan', photoCount: 2, jobCount: 2, regions: ["Kota Serang"],
    jobs: [
      { label: 'huruf timbul menyala di workshop', regions: ["Kota Serang"], photos: [
        { k: 'c0025', alt: 'Huruf timbul Kodim 0602 Serang, huruf timbul menyala di workshop', w: 742, h: 800, fx: 0.5, fy: 0.5, region: 'Kota Serang' },
      ] },
      { label: 'panel logo perisai', regions: [], photos: [
        { k: 'c0026', alt: 'Logo dinding Kodim 0602 Serang, panel logo perisai', w: 742, h: 800, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'mie-ayam-baso-meddy-s-group-solo', name: 'Mie Ayam Baso Meddy\'s Group Solo', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: ["Kota Serang"],
    jobs: [
      { label: 'neon box belum terpasang', regions: ["Kota Serang"], photos: [
        { k: 'c0027', alt: 'Neon box Mie Ayam Baso Meddy\'s Group Solo, neon box belum terpasang', w: 794, h: 409, fx: 0.5, fy: 0.5, region: 'Kota Serang' },
      ] },
    ],
  },
  {
    slug: 'optik-pioneer', name: 'Optik Pioneer', cat: 'Kesehatan & Pendidikan', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box belum terpasang', regions: [], photos: [
        { k: 'c0028', alt: 'Neon box Optik Pioneer, neon box belum terpasang', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'lezato-s', name: 'Lezato\'s', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'billboard tiang rumah makan', regions: [], photos: [
        { k: 'c0030', alt: 'Billboard Lezato\'s, billboard tiang rumah makan', w: 794, h: 409, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'toko-mas-murni', name: 'Toko Mas Murni', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan nama di bak truk', regions: [], photos: [
        { k: 'c0031', alt: 'Papan nama Toko Mas Murni, papan nama di bak truk', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'hattori', name: 'Hattori', cat: 'F&B & Franchise', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'papan nama tiang malam', regions: [], photos: [
        { k: 'c0032', alt: 'Papan nama Hattori, papan nama tiang malam', w: 546, h: 779, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'inscreed', name: 'Inscreed', cat: 'UMKM & Jasa', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'huruf timbul belum terpasang', regions: [], photos: [
        { k: 'c0035', alt: 'Huruf timbul Inscreed, huruf timbul belum terpasang', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
  {
    slug: 'zelfa-fashion', name: 'ZELFA Fashion', cat: 'Retail & Jaringan Toko', photoCount: 1, jobCount: 1, regions: [],
    jobs: [
      { label: 'neon box bulat gerai busana', regions: [], photos: [
        { k: 'c0036', alt: 'Neon box ZELFA Fashion, neon box bulat gerai busana', w: 794, h: 428, fx: 0.5, fy: 0.5 },
      ] },
    ],
  },
];

export const GALLERY_CATEGORIES: string[] = [
  'F&B & Franchise',
  'Retail & Jaringan Toko',
  'Perkantoran & Perusahaan',
  'Instansi & Pemerintahan',
  'Kesehatan & Pendidikan',
  'Hotel, Venue & Hiburan',
  'UMKM & Jasa',
  'Lainnya',
];
