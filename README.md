# GscAssociates

Website for GSC Associates, built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Pages

The site is organised around the historical record products; company information is deliberately kept further down (home page band and footer).

| Route | Content |
| --- | --- |
| `/` | Historical Record Products: county list, copies by e-mail, ordering and shipping |
| `/historical-records/[county]` | One page per Tennessee county record set (Bedford also lists its original-record CDs) |
| `/historical-records/license` | License agreement |
| `/cart`, `/order/success` | Shopping cart and order confirmation |
| `/systems-engineering` | Company overview, differentiators and links to the pages below |
| `/collaboration`, `/modeling-simulation-analysis`, `/digital-libraries`, `/clients`, `/publications`, `/products` | Company pages carried over from the original site |
| `/contact` | Contact details and contact form |

Addresses from the original site (for example `/recordproducts.html`, `/BCT_Records.html`) are permanently redirected to the new pages; the list is `legacyRedirects` in `next.config.ts`.

## Ordering with Stripe

CD-ROM products have **Buy now** (straight to Stripe Checkout) and **Add to cart** buttons. Copies and searches delivered by e-mail are still ordered by e-mail.

1. Copy `.env.example` to `.env.local` and set `STRIPE_SECRET_KEY` (use a `sk_test_` key while testing). Set the same variable in the hosting environment. Without it, checkout answers that online ordering is unavailable and offers the e-mail fallback.
2. Prices come from `src/lib/records.ts` and are re-checked on the server; the browser never decides what is charged.
3. **Changing USPS postage:** edit `src/content/shipping-rates.json` and redeploy. Postage is looked up from the *total number of CDs* in the order (up to `maxCds`). The Bedford "all thirty CDs" set includes shipping and adds no postage. Larger orders are sent to e-mail.

## Where things live

- `src/lib/site.ts` – contact details, navigation and photo URLs
- `src/lib/records.ts` – historical record products: counties, catalog numbers, prices, CD counts
- `src/content/shipping-rates.json` – USPS postage by number of CDs (edit when rates change)
- `src/lib/order.ts`, `src/lib/shipping.ts`, `src/app/api/checkout/route.ts` – order pricing and Stripe Checkout
- `src/content/*.json` – clients, publications and license text
- `src/components/` – shared UI (header, footer, hero, product list, buy buttons, cart, contact form)
- `public/downloads/` – company brochure and capabilities briefing
- `public/images/` – logo and CD product photos

## Notes

- The contact form and the "Order by e-mail" buttons open the visitor's e-mail program.
- Online record indexes and the sample digital-library volume still link to the original site (`site.legacyUrl` in `src/lib/site.ts`). Keep those files hosted (for example on a subdomain) when the domain moves to this site.
- `src/proxy.ts` returns a real 404 for county URLs that are not in the catalogue.
