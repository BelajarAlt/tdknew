# DESIGN.md: CV. Talenta Daya Kreasi (Talenta Neon Box)

Direction supplied by Ma (palette, business facts) and transcribed by Joey. Antislop is the filter; this file is the soul.

## Identity

A signage workshop in Serang that has built and installed signs since 2008. The website should feel like a well-kept workshop and a spec sheet: measured, cut, welded, wired, installed. Not a tech startup, not a template agency.

Reading this as: local services website for shop owners, F&B franchises, and institution procurement staff in Banten, in a workshop-editorial visual language, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Palette (from Ma)

- #1A4C59 deep teal: painted steel. Primary surfaces, headers, text on cream. Reason: the color of a painted sign frame at dusk.
- #C18652 copper: cut metal edge. One deliberate accent: rules, numerals, the lit-letter glow edge, hover states. Never body text on cream (contrast).
- #E9C5A2 light tan: secondary surface, spec-table zebra, photo-slot ground.
- #FFEED9 cream: main light background, like the inside face of an acrylic panel.
- Neutrals: ink #12262c (teal-black) for text; white only inside form fields.

## Typography

- Display: Barlow Condensed (600/700), tight leading, uppercase only for short sign-like headlines. Reason: condensed grotesques are the lettering of Indonesian shop signage; the type itself demonstrates the product (huruf timbul letterforms).
- Body: Barlow (400/500/600). Reason: same family as display, readable at small sizes, not a default AI pick.
- Spec labels: Barlow 600 uppercase 11px, tracking 0.08em, used only as spec-sheet labels (UKURAN, BAHAN, WILAYAH). Reason: spec sheets label fields; the label style marks data, not decoration.

## Identity motif

The measurement ruler: a thin copper rule with tick marks (like the ruler on a cutting mat) separates sections and underlines the hero. Reason: signage is sold by the centimeter; measurement is the workshop's daily gesture. Used as section divider and table header rule, never as background wallpaper.

## Composition rules

- Editorial, asymmetric: oversized condensed headlines left-aligned, spec tables, numbered index lists instead of identical cards.
- Services presented as a workshop index (numbered rows with ruled lines), not a card grid.
- Projects presented as an editorial ledger: big client name, ruled meta row (wilayah, pekerjaan), short factual paragraph.
- One focal point per screen. Whitespace separates; sections vary in composition (RHYTHM 3): hero sign demo, index list, ledger, table, worksheet.
- Radius: 2px on panels and buttons (cut sheet metal has near-square corners). No pills except the floating WhatsApp button, which keeps a round shape because it is a chat affordance (reason stated).
- Shadows: none by default; hierarchy from rules, color blocks, and type size. One shadow allowed: the hero sign panel, because a mounted sign casts a shadow on a wall.
- Glow: only where the product itself glows. The site's main "dealt moment" is the homepage one-scroll-scene: a sticky 100dvh stage inside a 1500vh scroll container where scroll drives a 13-phase timeline in one renderer. Phases 1-4 are the night-shop scene (dark shop, signage lighting up with a camera zoom, close-up of the rectangular neon box with Ma's collage face design, then pulling back to the wide lit view with headline and CTA). Phases 5-13 fly the camera to nine product application scenes modeled on Ma's real project photos (totem, papan nama + lampu, huruf timbul akrilik + logo, papan nama praktik, branding toko, huruf timbul + logo interior, neon box outdoor custom, neon box bulat, huruf timbul + neon box custom interior), each with a text panel (product name, one application sentence, "Lihat detail" link focusable only while its phase is active) and a small phase indicator (counter plus 13 dot buttons). Scenes are built lazily per phase and visibility-toggled inside the single renderer; camera framing always comes from camera-fit.ts bounding boxes. In portrait the stage frames the subject in the visible band above the caption panel (NDC -0.24 to 0.92, the top 62% of the viewport) via a camera-target shift along the camera up axis, with a narrower band and a union-widened focus box during flights between scenes so scene tops never clip the top edge; while the phase-4 headline panel is up, the band bottom rises to 0.26 so the shop sits in the visible strip above the panel. Caption and headline panels keep safe-area bottom padding in portrait so the "Lihat detail" link is never cut by the screen edge. A switch in phase 1 scrolls to the lit phase as an alternative to scrolling. The same lit-sign moment repeats in the per-product 3D viewers, because each one demonstrates the product being sold. No decorative glow anywhere else. Scroll-scene rules: homepage only, never a lock (no blocking overlay), headline and CTA present in the DOM from the start, static lit scene under prefers-reduced-motion (product scenes then appear as the normal grid section below, without the long pin), static hero panel without JavaScript or when WebGL fails, one WebGL context whose loop stops offscreen. Chapters after the stage reveal on entering the viewport. Product viewers and stage scenes are labeled as illustrations, never as project photos; brand text inside scenes is generic.
- Buttons: rectangular, teal fill, cream text, specific labels ("Minta penawaran via WhatsApp", "Kirim spesifikasi ke owner"). No arrows as decoration.
- No eyebrow pills, no badges, no icon grids. Icons only where functional (WhatsApp glyph, phone, map pin in contact rows), drawn simply.
- Copy: plain Indonesian, specific numbers only from real sources (rating 4.8 dari 24 ulasan Google, sejak 2008, jam kerja). No em dashes. No buzzwords. Every claim traceable to Ma or the Canva portfolio review.

## Product classification and standard frame (from Ma, 2026-12-14)

- Neon box classification: Kotak (klasik), Bulat, Custom (bebas bentuk mengikuti logo). Face materials Akrilik and Flexi are variants across shapes. Totem (totem sign/pylon) is its own product. The /layanan/neon-box/ page is the category hub.
- Standard rectangular neon-box frame: silver/grey ribbed aluminium profile with light-grey rounded corner elbows (siku), per Ma's workshop photo. Round shapes use a plain silver ring without elbows; custom shapes use a silver edge following the contour. Every 3D neon-box visual follows this.
- Product 3D visuals show applications in context, not floating objects: neon boxes on a night shop facade, huruf timbul on a generic government office facade, stainless in a lobby, LED on a shop, acrylic letters in a cafe, galvanis on a warehouse gate, reklame roadside, papan nama in a lobby, neon flex in a cafe window, totem at a site entrance.
- Homepage opens with the one-scroll-scene described above; the shop scene's projecting neon box is a rectangular (kotak) neon box with the standard silver ribbed frame and corner elbows, carrying Ma's uploaded collage face design on both faces, dim when off and lit when on. The custom neon box product visual is extruded from the traced official TDK logo silhouette (src/data/tdk-shape.ts) with a gold emissive face and silver edge. A grid of small product 3D viewers follows the services index on the homepage, with a WebGL context budget (max 6 active): the scheduler always gives slots to the most-visible cards first, evicting the least-visible active card when a fuller card is waiting, and a toggle click initializes its card with priority, so all 15 cards render as the visitor scrolls through them. The product taxonomy includes Branding Toko (whole-storefront branding) and Papan Nama Praktik as a subtopic of Papan Nama. Wide letter scenes use a 14% framing margin with focus boxes computed from real helvetiker glyph metrics (scaled extrusion depth included) so end letters never clip; two-sided faces use rotated planes/circles with unmirrored textures so both faces read correctly; the custom neon box gold is kept saturated when lit (base 0xb97e1e, emissive 0xffa028 at 0.6, softened point light) instead of washing out to pale lemon. Portfolio case studies with Ma-supplied photos show the real photo (embedded as data URIs in src/data/photos/); cases without photos keep the honest "Foto proyek menyusul" label.
- Mobile header navigation is a single horizontally scrollable row: no wrapping, no visible scrollbar, items never shrink, a right-edge fade hints at more items, touch targets at least 44px, and header height stays consistent so the scroll-scene stage offset (--header-h) remains accurate.

## Dials

ENERGY 2 (confident, not shouting), RHYTHM 3 (sections visibly differ), MOTION 2 (the scroll-driven shop scene, chapter reveals, and product viewer state changes; every motion demonstrates the product, and all of it collapses to static states under prefers-reduced-motion).
