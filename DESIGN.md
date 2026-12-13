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
- Glow: only where the product itself glows. The site's main "dealt moment" is the fullscreen homepage intro: a dark night shop without signage, a switch the visitor presses, the signage lighting up with a camera zoom-in, then entry to the landing page. The same lit-sign moment repeats in the hero panel below and in the per-product 3D viewers on service pages, because each one demonstrates the product being sold. No decorative glow anywhere else. Intro rules: homepage only, once per session, always skippable (button and Esc), absent without JavaScript, no zoom under prefers-reduced-motion, and never a lock: if WebGL fails the visitor goes straight to the landing page. Product viewers are labeled as illustrations, never as project photos.
- Buttons: rectangular, teal fill, cream text, specific labels ("Minta penawaran via WhatsApp", "Kirim spesifikasi ke owner"). No arrows as decoration.
- No eyebrow pills, no badges, no icon grids. Icons only where functional (WhatsApp glyph, phone, map pin in contact rows), drawn simply.
- Copy: plain Indonesian, specific numbers only from real sources (rating 4.8 dari 24 ulasan Google, sejak 2008, jam kerja). No em dashes. No buzzwords. Every claim traceable to Ma or the Canva portfolio review.

## Product classification and standard frame (from Ma, 2026-12-14)

- Neon box classification: Kotak (klasik), Bulat, Custom (bebas bentuk mengikuti logo). Face materials Akrilik and Flexi are variants across shapes. Totem (totem sign/pylon) is its own product. The /layanan/neon-box/ page is the category hub.
- Standard rectangular neon-box frame: silver/grey ribbed aluminium profile with light-grey rounded corner elbows (siku), per Ma's workshop photo. Round shapes use a plain silver ring without elbows; custom shapes use a silver edge following the contour. Every 3D neon-box visual follows this.
- Product 3D visuals show applications in context, not floating objects: neon boxes on a night shop facade, huruf timbul on a generic government office facade, stainless in a lobby, LED on a shop, acrylic letters in a cafe, galvanis on a warehouse gate, reklame roadside, papan nama in a lobby, neon flex in a cafe window, totem at a site entrance.
- Homepage hero is one full screen (100dvh) of the lit night-shop scene after the intro, with headline and CTAs overlaid; content follows on scroll. A grid of small product 3D viewers follows the services index on the homepage, with a WebGL context budget (max 6 active) and dispose-on-far-exit so the page stays light.

## Dials

ENERGY 2 (confident, not shouting), RHYTHM 3 (sections visibly differ), MOTION 2 (the intro switch-and-zoom moment, the hero light toggle, and product viewer state changes; every motion demonstrates the product, and all of it collapses to instant states under prefers-reduced-motion).
