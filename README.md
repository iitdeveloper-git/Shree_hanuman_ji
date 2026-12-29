# Shree Dhal Talwar Wale Hanuman Ji: temple trust website

- `npm run dev` starts the site at http://localhost:3000 (Hindi) and `/en` (English)
- `npm test`, `npm run lint`, `npm run build`

Temple facts live in `src/content/site.ts`. `null` shows as [To be added]; never guess a value.
Until `SITE_LIVE=1`, sample content from `src/content/sample.ts` and `public/sample/` is shown with a notice at the top.
Interface wording is in `src/content/ui.ts`, the page list in `src/content/pages.ts`, the sitemap in `docs/sitemap.md`.

Environment: `SITE_URL` is the public address. Search engines are blocked unless `SITE_LIVE=1`. Set both at build time.

## Entrance sound

Settings and permissions are in `src/content/sound.ts`; the bells are generated in `src/lib/templeSound.ts`.

- `public/sound/ram-jaap.m4a`: 28.5-second loop cut from the "Ram Naam Jaap 11000 Times" file supplied by the trust (from audio.com, owner unknown). Played in previews only until `JAAP_PERMISSION_CONFIRMED` is `true`. If permission is refused, delete this file before going live.
- `public/sound/ram-dhun.m4a`: 45.2-second loop, slowed and softened, from ["Ram dhun" at Ramdwara Shahpura](https://commons.wikimedia.org/wiki/File:Ramdwara_ed_f.ogg) by Raamdharmaj (CC0). Used by the live build meanwhile.

## Before going live

- `src/content/site.ts` holds every fact. `null` shows as "[To be added]".
- `src/content/policies.ts` holds draft policies. After the trust approves them, set `policies.approvedOn`.
- The donation form is a design preview and appears only while sample content is on. The live build shows "online donations have not started" until a payment gateway is connected.
- The enquiry form opens the visitor's own WhatsApp or email. Nothing is stored.
