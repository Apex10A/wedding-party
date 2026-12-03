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

## Where things live

| Path | Purpose |
| --- | --- |
| `app/` | Routes, fonts and design tokens (`globals.css`) |
| `components/` | Shared UI |
| `data/sites/*.json` | Per-client config: names, theme colours, package flags. Local stand-in for Supabase until step 5 |
| `assets/fonts/` | Fonts for the WhatsApp share image only. Rebuilt by `scripts/build-og-font.py` |
| `lib/features.ts` | Which package includes which feature |
| `lib/site-schema.ts` | Shape of the client config, checked at build time |
| `lib/site.ts` | The one place site data is loaded |
