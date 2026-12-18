# Athari (أثري)

> Turning seasonal visitors into year-round local support for Al Dhafra MSMEs.

Prototype for the **Tatweer Hackathon, Edition 2, Community Track (Al Dhafra, Abu Dhabi)**.

## Problem

Hundreds of thousands of people visit Al Dhafra during peak events such as the Liwa Festival, but the value leaves when the event ends. Micro-makers (beekeepers, date farmers, weavers, home cooks) are mostly missing from delivery apps like Talabat: volumes are small, farms are remote, and commissions are hard to absorb.

## Solution

Athari is a lightweight QR-based web app (no install). A visitor scans a maker's booth QR code at the festival, the maker's story lands in their **My Pass**, and after the festival they can **re-order** from anywhere in the UAE or follow an **off-peak trail** to visit makers in person.

## Why not Talabat?

Delivery apps work well for city restaurants. Athari is built for the gap they leave:

- **Provenance storytelling**: maker, village and story come with every product.
- **No platform commission in this prototype**: requests go directly to the maker (nothing is processed at all). Delivery-app fee structures are built for restaurants and larger vendors.
- **Cross-emirate post-festival re-orders**: Abu Dhabi, Dubai, Al Ain and Al Dhafra.
- **Built for remote makers**: a printed QR code and a phone are enough to start.

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # type-check and production build
npm run preview  # serve the production build
```

## Judge demo flow (3 steps)

1. On **Discover**, tap **Simulate Booth QR Scan**. After a short scan animation you land on a random maker, which is auto-saved to **My Pass**. Open **Booth QR Code** to see the printable QR for that stall.
2. Choose a product, set a quantity and tap **Re-Order / Request Batch**, then open **My Pass**, fill in name, phone and emirate, and tap **Request Order** to get a simulated confirmation with a reference number.
3. Visit **Trail** for four off-peak routes linked to makers, then **Join** to try the maker onboarding form and the TAMM / ADAFSA readiness checklist.

## QR codes and deployment

The QR code encodes the **current origin and path** (`<origin><path>#/maker/<id>`). Print stall QR codes from the **deployed URL** (GitHub Pages or Vercel), never from `localhost`.

GitHub Pages (short version): `npm run build`, then publish the `dist/` folder (for example with the Pages "deploy from branch" or an Actions workflow that uploads `dist`). `base` is `./` and routing is hash-based, so no extra config is needed.

## Tech stack

Vite, React, TypeScript (strict), Tailwind CSS v4, `react-router-dom` (HashRouter, so it works on GitHub Pages), `lucide-react`, `qrcode.react`. State and data live in `localStorage`; there is no backend.

```
src/
  data/        makers.ts, trails.ts (typed sample data)
  lib/         storage.ts (safe localStorage helpers)
  components/  Layout, MakerCard, MakerArt, QrModal, BagDrawer, ...
  pages/       Home, MakerPage, PassPage, TrailPage, OnboardingPage
  store.tsx    saved makers, order bag, order history, toasts
```

## Important notes

- **All makers, prices, routes and drive times are fictional sample data.**
- Orders and payment are **simulated**. Nothing is charged or sent.
- The legal checklist is general guidance, not legal advice. Makers must confirm current requirements on the official [TAMM](https://www.tamm.abudhabi) and [ADAFSA](https://www.adafsa.gov.abudhabi) portals.
- The "verified" badge is a placeholder for a future partner verification flow.

## Roadmap

- WhatsApp Business API: order requests go to the maker, who confirms by WhatsApp.
- TAMM / ADAFSA verification partner flow for real "Verified Maker" status.
- Real payment gateway and delivery partner integration.
- Arabic interface and maker-managed catalogues.
