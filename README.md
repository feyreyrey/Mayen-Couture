# Mayen

Storefront for Mayen, a modern clothing brand. Next.js (App Router), React, TypeScript and Tailwind CSS v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Where things live

| To change | Edit |
| --- | --- |
| Name, contact details, menus, policy pages | `src/lib/site.ts` |
| Products, prices, collections | `src/lib/products.ts` |
| Product photos | `public/images/products/<slug>.jpg` and `<slug>-detail.jpg` |
| Colors, type, animation | `src/app/globals.css` |
| Homepage | `src/app/page.tsx` |

Set `NEXT_PUBLIC_SITE_URL` to the live address when deploying.

## Still placeholder

- Sizes, descriptions, and the names of pieces that have no price yet. Caftan, dress, set and jumpsuit photos are Mayen's own; all others are from Unsplash (free licence); IDs are in `scripts/fetch-placeholder-images.sh`.
- Checkout and newsletter sign-up are not connected. Search the code for `TODO`.
- Our story, contact details and all policy pages.

## Motion

Animation is native CSS: scroll-driven timelines, `@starting-style`, `::details-content` and view transitions. Browsers without support show the finished layout, and reduced-motion settings are respected.
