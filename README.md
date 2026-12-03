# Naija wedding invitation sites

One Next.js template for Nigerian wedding invitations, sold in three packages.
The full spec is in [project_brief.md](project_brief.md), and the visual style in [DESIGN.md](DESIGN.md).

```bash
npm install
npm run dev        # http://localhost:3000, style guide at /style-guide
npm test           # needs Node 22.18+ (runs TypeScript directly)
npm run typecheck
npm run lint
npm run build
```

It needs a `.env.local` file, and the same two variables in Vercel's project settings:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

## Add or update a site

The live page reads from Supabase, not from the JSON file. After editing the JSON:

1. `npm run site:sql data/sites/bisola-tunde.json` checks it and writes `supabase/sites/bisola-tunde.sql`.
2. Paste that file into Supabase's SQL Editor and run it. RSVPs, guests and song requests are kept.
3. The page updates within about five minutes.

## Where things live

| Path | Purpose |
| --- | --- |
| `app/` | Routes, fonts and design tokens (`globals.css`) |
| `components/` | Shared UI |
| `data/sites/*.json` | Each client's content. Load it into Supabase with `npm run site:sql` |
| `supabase/migrations/` | Database tables and access rules |
| `lib/supabase.ts`, `app/actions.ts` | Reading the site, and saving RSVPs and song requests |
| `assets/fonts/` | Fonts for the WhatsApp share image only. Rebuilt by `scripts/build-og-font.py` |
| `lib/features.ts` | Which package includes which feature |
| `lib/site-schema.ts` | Shape of the client config, checked at build time |
| `lib/site.ts` | The one place site data is loaded |
