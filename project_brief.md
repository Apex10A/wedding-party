# Project brief: Naija wedding / owambe invitation sites

A reusable template for Nigerian wedding invitation websites that feel like home, not like a US wedding site. Sold to couples and planners in Nigeria in three packages: Starter, Standard and Premium.

**Goal right now:** a polished demo for a **fictional** couple, recorded as a 30-second screen video, so selling can start.

## Working agreement

- The owner is a frontend engineer (Next.js, TypeScript, Tailwind, Supabase, SQL). Explain non-obvious decisions briefly; they must be able to explain this code to clients and in interviews.
- Work in small steps. After each step, say what changed and how to run/check it.
- Never present a mocked feature as done. Label mocks clearly in code **and** in the UI.

## Stack

- Next.js (App Router), TypeScript (strict), Tailwind CSS
- Framer Motion for animation (respect `prefers-reduced-motion`)
- Supabase (Postgres + RLS). Secrets only in `.env.local`, never committed
- Zod for validation, React Hook Form for forms
- Deployed on Vercel

## Product rules

- **Mobile first.** Most guests open the link inside WhatsApp on a phone with costly data. Keep pages light: optimised images (`next/image`), small JS, no autoplay audio or video.
- **Link previews matter.** Every page needs a good Open Graph image and title for WhatsApp sharing.
- **Languages.** English with Yoruba and Igbo greetings. Fonts must render Yoruba/Igbo diacritics. Test every font with this string, and don't use a font that breaks on it:

  > Ọlájídé Ṣadé ẹ̀ṣọ́ ọ̀rẹ́ Chineke gozie unu ụ ọ ṅ

- **Music.** Never host copyrighted audio files. Official embeds only (Spotify / YouTube / Apple Music), tap-to-play, never autoplay. Check each platform's terms before restyling its player.
- **Cultural accuracy.** Use Aso oke, Adire, Ankara, Uli and Nsibidi inspired patterns. Do **not** use Adinkra or Kente (they are Ghanaian).

## Design direction

Visual style: see [DESIGN.md](DESIGN.md) (Owambe Poster). It overrides any colours or fonts mentioned elsewhere.

All colours, fonts and spacing are design tokens (CSS variables / Tailwind theme), so a new client theme is one config change.

## Demo couple

**Bisola & Tunde.** Fictional placeholders: no real people or photos. Introduction, traditional engagement, white wedding. Invented dates, venues in Akure and Lagos.

## Packages (feature switches)

Everything is controlled by per-client feature flags stored in Supabase (`sites.features` jsonb), so tiers are toggles, not forks of the code.

| Feature | Starter | Standard | Premium |
| --- | :-: | :-: | :-: |
| Hero: names, date, countdown | yes | yes | yes |
| Hero photo | yes | yes | yes |
| Event chapters (introduction / traditional / white wedding) with map links | yes | yes | yes |
| Dress code + WhatsApp RSVP button | yes | yes | yes |
| Aso-ebi cards by group (outfit, colour name, price, order form the couple sees in their dashboard) | | yes | yes |
| Gifts page + "spray" animation + account details | | yes | yes |
| Photo gallery | | yes | yes |
| Music: playlist embed + song-request form for the DJ | | yes | yes |
| RSVP dashboard for the couple | | yes | yes |
| Nollywood-style title card + "Meet the cast" + rolling credits | | | yes |
| Oriki-style family intros | | | yes |
| Personal guest links (greets guest by name, shows their aso-ebi colour, RSVP prefilled) | | | yes |
| QR check-in + guest list export (CSV) | | | yes |
| Livestream embed, language toggle (English / Yoruba) | | | yes |

Tier tags ("Starter" / "Standard" / "Premium") can label each section so a client can see what each package includes. They are off by default, because they clutter the page. Switch: `features.showTierTags`.

## Data model (Supabase)

**The owner reviews this before any SQL is run.**

- `sites(id, slug, couple_names, theme jsonb, features jsonb, created_at)`
- `events(id, site_id, kind, title, starts_at, venue, map_url, dress_code, sort)`
- `aso_ebi_groups(id, site_id, name, colour_hex, fabric_note, vendor_name, vendor_whatsapp)`
- `guests(id, site_id, name, token, group_id, rsvp_status, party_size, created_at)`: `token` is unguessable and used for personal links
- `rsvps(id, site_id, guest_id nullable, name, attending, party_size, message, created_at)`
- `song_requests(id, site_id, guest_name, song, artist, created_at)`
- `aso_ebi_orders(id, site_id, group_name, details, name, phone, quantity, created_at)`
- `site_images`: each uploaded photo and its role. Not created yet: it comes with the photo upload page

The real tables and rules are in `supabase/migrations/`.

**RLS**

- Guests/visitors can only INSERT `rsvps`, `song_requests` and `aso_ebi_orders` for a site, and read public site data.
- Only the couple (authenticated owner) can read the guest list, RSVPs, song requests and orders.
- No service-role key in the browser.

## Build order

Do these in order and commit after each.

1. Project scaffold, design tokens, font test, folder structure, feature-flag helper reading from a local JSON first (Supabase later).
2. Hero + event chapters + dress code + WhatsApp RSVP button (mobile first).
3. Aso-ebi cards, gifts page with spray animation, music embed.
4. Nollywood title card, cast, credits, oriki intro (mostly design and content).
5. Supabase: schema, RLS, RSVP + song request forms, couple dashboard.
6. Personal guest links, QR check-in, CSV export.
7. OG images, performance pass (Lighthouse mobile), accessibility pass, Vercel deploy.

## Definition of done for the demo (steps 1–4 + 7 minimum)

- Looks great on a phone, loads fast on a slow connection.
- No console errors, builds cleanly, deployed on Vercel with a working share preview.
- A clean 30-second screen video can be recorded from it.

## Code rules

- TypeScript strict, no `any`. Small components. Accessible by default (semantic HTML, alt text, focus states, contrast).
- Prefer simple solutions. Ask before adding a new dependency.
- Write a few tests for the critical logic (feature flags, RSVP validation).
