<div align="center">

<img src="public/logo.png" alt="Athari logo: the letter A with a winding path and a terracotta sun" width="200" />

# Athari (أثري)

**Turning seasonal visitors into year-round local support for Al Dhafra MSMEs.**

Scan a QR code at a maker's festival booth, hear their story, and keep buying from them long after the festival ends. A mobile-first web prototype in English and Arabic, built for the Tatweer Hackathon (Edition 2, Community Track, Al Dhafra, Abu Dhabi). No app install needed.

<img alt="Status: hackathon prototype" src="https://img.shields.io/badge/status-hackathon%20prototype-B96943?style=flat-square">
<img alt="Built with React and TypeScript" src="https://img.shields.io/badge/built%20with-React%20%2B%20TypeScript-304A3A?style=flat-square">
<img alt="Languages: English and Arabic" src="https://img.shields.io/badge/languages-EN%20%7C%20AR%20(RTL)-304A3A?style=flat-square">
<img alt="Runs on GitHub Pages" src="https://img.shields.io/badge/runs%20on-GitHub%20Pages-304A3A?style=flat-square">
<img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-B96943?style=flat-square">

<img src="docs/screenshots/home-desktop.png" alt="Athari home page on desktop: headline, Explore Makers button, a date basket on a Sadu rug in the desert, then trending makers" width="100%">
<br><sub>Home page. Photos on the home page are illustrative and AI-generated.</sub>

[**Live demo**](https://khoirulabdulloh.github.io/Athari/) ·
[**For the judges**](JUDGES.md) ·
[**Try it in 3 steps**](#try-it-in-3-steps) ·
[**Why Athari**](#why-athari) ·
[**What works today**](#what-works-today) ·
[**Honest status**](#honest-status) ·
[**Quick start**](#quick-start)

</div>

---

## The problem

Every season, large crowds travel to Al Dhafra for the Liwa Festival. They taste honey, buy dates and admire hand-woven crafts. Then the festival ends and most of the value leaves with the crowds.

The people behind these products are often micro-makers: beekeepers, date farmers, weavers, home cooks. Many are largely absent from mainstream delivery and marketplace apps, because of small scale, remote locations and platform fees. A visitor who loved a jar of sidr honey in January usually cannot buy it again in March.

## What Athari does

| Moment | What happens |
| --- | --- |
| **At the festival** | Scan a booth QR code, meet the maker, save them to **My Pass**. |
| **After the festival** | Re-order a batch from anywhere in the UAE. |
| **Off-peak** | Follow short **trails** back to apiaries, farms and workshops, or plan your own with **My Trail**. |

## Try it in 3 steps

1. Open the [live demo](https://khoirulabdulloh.github.io/Athari/) and press **Scan** (round button in the middle of the phone bottom bar), **Scan QR** (laptop header) or **Scan Booth QR** (Home), allow the camera and point it at a booth QR code (open a maker's page, press **QR Code** on another screen and press **Show large QR**; a small QR on a laptop screen is hard for phone cameras to read), or press **Use the demo scan instead**. The maker opens and is saved to My Pass.
2. On the maker page press **Re-Order / Request Batch** (it adds the product to your bag), open the **order bag** (bag icon in the header), press **Review and request order**, and log in as the demo buyer (accounts are on the login page; **My Pass** opens). Fill in name, phone and emirate and press **Request Order**.
3. Open **Trail**: build **My Trail** (add makers and places, reorder, open the stops in Google Maps) or copy one of four suggested off-peak routes with **Use this trail**. Also open **Makers** to browse by category (including cafés), and **Join as a Maker** to see the onboarding checklist.

Demo logins are on the [login page](https://khoirulabdulloh.github.io/Athari/#/login) (buyer, maker and admin).

## A tour

| | |
| --- | --- |
| <img src="docs/screenshots/home-mobile.png" alt="Home on a phone" width="260"><br>**Home.** Booth scan, trending makers and category cards. | <img src="docs/screenshots/home-mobile-ar.png" alt="Home in Arabic, right-to-left" width="260"><br>**Arabic.** Full right-to-left layout; the language choice is remembered. |
| <img src="docs/screenshots/maker-mobile.png" alt="A maker page with story, products and reviews" width="260"><br>**Maker.** Story, products, reviews, map and re-order. | <img src="docs/screenshots/pass-mobile.png" alt="My Pass listing saved makers" width="260"><br>**My Pass.** Every maker the visitor saved, ready to re-order. |
| <img src="docs/screenshots/qr-card-mobile.png" alt="Printable booth QR card" width="260"><br>**Booth QR.** A branded, printable A5 card for each maker. | <img src="docs/screenshots/rouie-maker-mobile.png" alt="An unclaimed café listing" width="260"><br>**Real listings.** Two real cafés, shown as unclaimed until the owner joins. |

![Makers directory with search, category filter and sort](docs/screenshots/makers-desktop.png)

## Why Athari

- **Made for micro-makers.** A printed QR code and a phone are enough to start. There is no platform commission in this prototype.
- **Story first.** Each page leads with the maker, the village and the origin of the product, not just a listing.
- **Not a delivery app.** Delivery and marketplace apps suit city restaurants and shops, and Athari does not replace them. It fills the gap for small, remote makers and for repeat purchases after an event. This is a general, qualitative comparison and names no brand.
- **Bilingual.** English and Arabic with a real right-to-left layout, not a mirrored afterthought.
- **Licensing guidance.** A friendly checklist points makers toward Tajer Abu Dhabi / Mobdea through TAMM and ADAFSA food-safety awareness. It is guidance only; makers must confirm current rules on the official portals.
- **Careful with real businesses.** Real places appear only with a name, address and Google Maps link, labelled as unclaimed, and photos only with the owner's permission.

## What works today

| Area | Highlights |
| --- | --- |
| **Discover** | Home, a makers directory with search, category filter (honey and dates, handicrafts, heritage food, cafés) and sort. |
| **Trails** | Four suggested off-peak trails, and **My Trail**: add makers and six places (LIWA sign, Al Dhafra Fort, Mezaira'a Fort and three more), reorder them, and open the stops in Google Maps (up to 10 stops, kept only in your browser). Any suggested trail can be copied with **Use this trail**. |
| **Scan** | **Scan QR** in the header and in the middle of the phone bottom bar opens the camera and reads booth and menu QR codes. Only Athari links are opened; without a camera there is a demo scan. |
| **Menus** | A menu page and a menu QR card for every maker and café. The menus of the two real cafés are **invented samples with no prices**, labelled as not the real menu on the page and on the card (the downloaded PNG and SVG contain only the QR code). |
| **QR** | Branded booth QR per maker, printable A5 card, **Show large QR** for scanning from a screen, PNG and SVG export. Decoding depends on render size and decoder (measured with `scripts/qr-check`). See [`docs/signature-qr.md`](docs/signature-qr.md). |
| **Buying** | Order bag, order request with emirate choice, My Pass, order status per maker. Orders are simulated. |
| **Accounts** | Buyer, Maker and Admin roles with dashboards and an admin approval flow. Demo only. See [`docs/accounts-and-security.md`](docs/accounts-and-security.md). |
| **Reviews and maps** | Star ratings, written reviews, one maker reply, admin moderation, click-to-load Google map and directions. See [`docs/reviews-and-maps.md`](docs/reviews-and-maps.md). |
| **Languages** | English and Arabic with a self-hosted Arabic font (Tajawal) and Western digits in both. |

## Honest status

Athari is a hackathon **prototype**. What is real and what is not:

- **Sample data is fictional.** The sample makers, products, prices, routes, drive times and seeded reviews are invented. Portraits and covers of four sample makers, the home hero photos and the category photos are AI-generated illustrations.
- **Invented menus and place details.** The menus of Rouie and Redel Cafe were written for the demo and are not their real menus. The three place photos on the Trail page were supplied by the maintainer; the photographer and licence are unknown (see `public/images/README.md`). Places have no coordinates and map links search by name; sample makers only have town-level points, so their pins are approximate.
- **Two real places.** **Rouie** (Madinat Zayed) and **Redel Cafe** (Abu Dhabi) are listed as *unclaimed* with name, address, Google Maps link and photos supplied by their owner. No Google reviews, ratings or hours are copied.
- **Orders and payments are simulated.** Nothing is charged or sent to anyone.
- **No server.** Everything is saved in the visitor's own browser, so reviews and orders are not shared between visitors.
- **Accounts are a demo.** Roles and passwords live in browser storage and can be edited with developer tools. Do not enter a real password.
- **Camera scanning is built** (native `BarcodeDetector` where available, jsQR otherwise) and was tested automatically in headless Chromium with a fake camera feed (`scripts/scan-test`). One manual test on a real phone worked (see below); the native detector path was not tested separately.
- **Real phone test (self-reported, one phone):** on 19 December 2026 the maintainer scanned the **Show large QR** view on a laptop screen with the phone's built-in camera app and it worked. The maintainer also tried the in-app **Scan** button on the same phone and it worked (self-reported; which detector it used was not recorded). Scanning the small card in the dialog from the same laptop screen did not work, which is why the large view exists. Device and browser were not recorded. Other phones and printed cards are not tested; software decoders failed on some sizes (see `JUDGES.md`, section 6).
- **Checked on emulated phones**, not on a physical device: no horizontal overflow, no broken images and no console errors on 12 pages in English and Arabic (earlier in the build), and on the menu and Trail pages at 320, 390 and 1280 px in both languages (automated, see below).
- **Automated checks** live in `scripts/scan-test` (scanner, menus, My Trail; Playwright against a local build) and `scripts/qr-check` (QR decoding); there is no CI test suite. Independent reviews were done by AI agents after each step (not a third-party audit).

## Quick start

Requires Node.js 22 or newer.

```bash
git clone https://github.com/khoirulabdulloh/Athari.git
cd Athari
npm install
npm run dev       # local development
npm run build     # type-check and production build into dist/
npm run preview   # serve the production build
```

Browser checks (optional, need Playwright): see `scripts/scan-test/README.md` and `scripts/qr-check/README.md`.

Print booth QR codes from the deployed address, never from `localhost`: each code encodes the current site address.

## Architecture

| Layer | Where | Responsibility |
| --- | --- | --- |
| Pages and components | `src/pages`, `src/components` | Screens, dashboards, QR card, reviews, map card |
| Data and rules | `src/data` (`repository.ts`, `reviews.ts`) | Makers, orders and reviews, with all permission checks |
| Auth (demo) | `src/auth` | Accounts, roles, login throttle, route guards |
| i18n | `src/i18n` | English and Arabic dictionaries (a missing Arabic key fails the build) |
| QR | `src/lib` | Branded SVG renderer over the `qrcode` matrix, URL builders, scan-result validation (`scanTarget.ts`) |
| Scanner | `src/components/ScannerDialog.tsx`, `ScanHost.tsx` | Camera dialog (native `BarcodeDetector` or jsQR), opened from the layout |
| Trails | `src/pages/TrailPage.tsx`, `src/lib/myTrail.ts`, `src/data/places.ts`, `src/data/trails.ts` | My Trail (browser storage), places, suggested trails |

Stack: Vite, React, TypeScript, Tailwind CSS v4, React Router (hash routing), lucide-react. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Roadmap

- WhatsApp Business hand-off of order requests to the maker.
- Real accounts: Supabase Auth with row-level security and email verification.
- A verified "claim this listing" flow, and TAMM / ADAFSA verification for real "Verified Maker" status.
- A payment gateway and delivery-partner options for cross-emirate orders.

These are plans, not results. Impact goals (more visitor spending staying in Al Dhafra, repeat customers, off-peak visits) are what we are aiming for, not measured outcomes.

## Brand

Palm Green `#304A3A`, Terracotta `#B96943`, Ivory `#FAF7F0`, Desert Sand `#D8B88A`, Ink `#21352A`. See [`docs/brand/`](docs/brand/).

## License and credits

[MIT](LICENSE). Release history is in [`CHANGELOG.md`](CHANGELOG.md). Photo notes: [`public/images/README.md`](public/images/README.md). Arabic font: Tajawal, bundled through `@fontsource/tajawal`.
