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
| Payments and orders | `src/lib/payments.ts`, `src/lib/orders.ts` |
| Delivery prices and times | `src/lib/delivery.ts` |
| Order emails | `src/lib/email.ts` |

Set `NEXT_PUBLIC_SITE_URL` to the live address when deploying.

## Still placeholder

- Sizes and descriptions, plus the names of three pieces noted in `src/lib/products.ts`.
- The Our story photo is stock from Unsplash (free licence), fetched by `scripts/fetch-placeholder-images.sh`. All product photos are Mayen's own.
- Men is a "coming soon" page: `src/app/shop/men/page.tsx`.
- Checkout uses a stand-in payment page until `PAYSTACK_SECRET_KEY` is set. Setup steps are in `docs/payments.md`.
- Delivery prices, times and countries in `src/lib/delivery.ts` are made up.
- Newsletter sign-up is not connected. Search the code for `TODO`.
- Our story, contact details and all policy pages.

## Motion

Animation is native CSS: scroll-driven timelines, `@starting-style`, `::details-content` and view transitions. Browsers without support show the finished layout, and reduced-motion settings are respected.
