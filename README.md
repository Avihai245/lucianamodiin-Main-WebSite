# לוצ'נה מודיעין, אתר תדמית

Next.js (App Router), TypeScript, CSS. Deployed on AWS Amplify (Frankfurt), auto-build from `main`.

- `npm run dev`, `npm run build`
- Images: put sources in `media-src/` (not committed) and run `node scripts/optimize-images.mjs media-src`.
- Leads: `/api/lead` forwards to the Merge AI webhook (override with `LEAD_WEBHOOK_URL`).
- Content: `lib/site.ts` (contact, hours, links), `lib/menu.ts` (menu), `lib/picks.ts` (which photo goes where).
