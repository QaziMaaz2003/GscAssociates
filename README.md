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

| Route | Content |
| --- | --- |
| `/` | Home |
| `/collaboration` | Research and Development in Collaboration |
| `/modeling-simulation-analysis` | Modelling, Simulation, and Analysis |
| `/digital-libraries` | Digital Libraries |
| `/clients` | Some Clients of GSC Associates |
| `/publications` | Selected Publications |
| `/products` | Software products (MMS, Macintosh software, OEM) |
| `/historical-records` | Historical Record Products, ordering and shipping |
| `/historical-records/[county]` | One page per Tennessee county record set |
| `/historical-records/license` | License agreement |
| `/contact` | Contact details and contact form |

## Where things live

- `src/lib/site.ts` – contact details, navigation and photo URLs
- `src/lib/records.ts` – historical record products: counties, catalog numbers, prices, shipping costs
- `src/content/*.json` – clients, publications and license text
- `src/components/` – shared UI (header, footer, hero, product list, contact form)
- `public/downloads/` – company brochure and capabilities briefing
- `public/images/` – logo and CD product photos

## Notes

- Products are listed only. The "Order by e-mail" buttons and the contact form open the visitor's e-mail program; there is no backend or payment processing yet.
- Online record indexes and the sample digital-library volume still link to the original site (`site.legacyUrl` in `src/lib/site.ts`).
- `src/proxy.ts` returns a real 404 for county URLs that are not in the catalogue.
