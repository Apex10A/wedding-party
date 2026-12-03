# DESIGN.md: "Owambe Poster" direction

Source of truth for how the site LOOKS. It overrides any colours or fonts mentioned elsewhere.
Visual reference (static mockup, do not copy its markup, rebuild as React + Tailwind components): reference/owambe-reference.dc.html

## Feel
A Lagos owambe flyer meets a Nollywood poster. Loud, warm, funny, confident. Huge condensed type, flat bold colour, hard ink outlines, stickers and tickets. Never pastel, never minimal-corporate, never "US wedding site".

## Tokens (define once as CSS variables + Tailwind theme)
| Token | Hex | Use |
|---|---|---|
| yellow | #FFC93C | page background, buttons on dark |
| ink | #14110F | text, outlines, dark bands, primary buttons |
| green | #0A5C36 | ticket 2, spray card, sticker |
| tomato | #C23A1F | ticket 3, countdown sticker, accents on cream |
| cream | #FFF6DC | cards, text on dark/green/tomato |

Contrast rules (all text must pass 4.5:1):
- ink on yellow, ink on cream, cream on ink/green/tomato, yellow on ink: OK.
- Yellow on green is OK (5.3:1). Yellow on tomato is only 3.5:1: use cream for small text such as "DAY THREE".
- NEVER yellow text on cream. Tomato text only on cream, or very large display text on yellow.

## Type
- Display: Anton, uppercase, tight leading (.93 to 1.05). Text with Yoruba/Igbo marks needs 1.45 (`leading-marks`), or the marks hit the next line. Names about 118px on a 390px phone, section titles 44px, ticket titles 36px.
- Accent: Crimson Pro italic for the big ampersand, captions and Yoruba or Igbo lines.
- Body: Plus Jakarta Sans 15px/1.55. Labels 11 to 13px, uppercase, tracking .1em to .16em.
- Yoruba/Igbo diacritics must render. Test string: Ọlájídé Ṣadé ẹ̀ṣọ́ ọ̀rẹ́ Chineke gozie unu ụ ọ ṅ.
  All three fonts pass. The mockup uses Instrument Serif and DM Sans, but both lack ọ, ṣ, ṅ and the toned ẹ/ọ, so they were replaced.

## Layout
- Mobile first, 390px base, 20px page padding, sections separated by colour bands: yellow, ink, yellow.
- Touch targets at least 44px (buttons 48 to 58px).

## Components (build each as a small reusable component)
1. (Removed: the scrolling marquee strip. The page opens straight on the hero.)
2. Sticker: rotated label (-4deg or +10deg), flat colour, Anton text. Used for "WE'RE GETTING MARRIED!" and the round "71 DAYS TO GO".
3. Ticket (event card): 2px ink border, coloured body, dashed perforation line, two half-circle notches at the perforation in the page background colour.
   Top: "DAY ONE" label, event title, venue. Bottom stub: date/time and "Open map". Colours: cream, green, tomato in order.
4. Colour card (aso-ebi): cream card with a 4:5 photo of the outfit from the neck down (the cloth is the focus, not the person), a striped strip in its two colours, group label, colour name in Anton, fabric and price, "Order" button that opens a pop-up form (name, phone, how many sets). Photo beside the text on phones, above it on wide screens.
5. Spray card: green card, yellow Anton title, a wad of notes to flick upwards, and an "TAP TO SPRAY" button for anyone who can't swipe. Invented notes (green rectangles with a gold border and the couple's initials) fly and fall. Respect reduced motion.
6. Music, in two parts:
   - Vinyl sticker in the hero: a play button that opens Spotify's compact player, docked at the bottom of the screen with a close button. The record spins only while music plays. Never autoplay, never hide or cover the player, and leave room below the page for it.
   - DJ request card further down: ink card with the song request form, saving to Supabase.
7. RSVP: Standard and Premium get a short form (coming or not, name, how many, message). Starter gets a full-width WhatsApp button, ink with yellow Anton text and a bubble icon. A sent RSVP or order is replaced by a green card that slams down, with its words landing one by one and paper flying out (no paper for "I can't").
8. Tier tag: small outlined pill ("Starter", "Standard", "Premium"). Off for now. Set `showTierTags` to true in the site's JSON to show a client what each package includes.
9. Personal guest link card: dashed ink border on cream, "WELCOME, AUNTY BISI." in Anton.
10. Credits (Premium): ink band, big Nollywood-style credits that roll for about 25 seconds through a window 80% of the screen tall, starting once it fills most of the screen, then "AFTER-PARTY? OBVIOUSLY."
11. Title card (Premium): film poster directly above "Meet the cast", introduced by "If our wedding were a Nollywood film". Dark rays, title in yellow Anton with a tomato hard shadow, "Rated O" sticker.
12. Cast card (Premium): photo or initial on rays, then an ink panel with the name, "as The Bride" and a joke. A swipe row on phones, a grid on wide screens.
13. Oriki (Premium): green band, family name in yellow Anton, Yoruba lines in the accent font with the English below.

## Words
Few words. Too much text overwhelms guests and makes the page look AI-written.
- Never add a sentence that explains the heading, button or picture next to it.
- Keep only what a guest needs: who, when, where, what to wear, how to reply, where to send a gift.
- At most one joke per section.
- Demo notes only where someone could be misled: the bank account and the footer.

## Motion
- Mobile first: react to thumbs and scrolling, not to a cursor. CSS first, no animation library.
- The poster builds itself on load in about a second: names, stickers, photo.
- Swipe rows only for fun sections (cast). Never hide events, aso-ebi or RSVP off to the side, and never turn vertical scrolling into sideways movement.
- Everything has a still version for `prefers-reduced-motion`.

## Imagery (photos)
Photos are part of the design. They get the same poster treatment so they never look pasted on.

Where photos go:
- Hero: the couple, in every package. Ink border, slight tilt, hard ink shadow, strip of "tape".
- Gallery: polaroid-style frames (Standard and Premium).
- Optional: ticket stubs and aso-ebi cards.

Performance:
- WebP. Hero under about 150 KB, gallery images under about 80 KB each.
- `next/image` with set dimensions and alt text. Only the hero loads eagerly.

Storage (from step 5): the couple uploads to Supabase Storage. `site_images` records each photo's role: hero, gallery, event or aso-ebi.

Demo: no photos of real people without their written consent, except stock photos whose licence allows this use. Say in the footer that they are stock photos, and credit them. Otherwise use "Your photo here" frames.

Full-size originals go in `assets/images/`, which git ignores. Only small WebP versions go in `public/photos/`.
