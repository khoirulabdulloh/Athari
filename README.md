<div align="center">

<img src="public/logo.png" alt="Athari logo" width="220" />

# Athari (أثري)

**Turning seasonal visitors into year-round local support for Al Dhafra MSMEs.**

A simple QR-based web platform that connects the festival booth to the maker's workshop, long after the festival ends.

[**Live demo**](https://khoirulabdulloh.github.io/Athari/) · [**Try it in 3 steps**](#try-it-in-3-steps) · [**Screenshots**](#screenshots)

</div>

---

## The problem

Every festival season, large crowds travel to Al Dhafra for the Liwa Festival. They taste honey, buy dates, admire hand-woven crafts and take photos. Then the festival ends, the crowds leave, and so does most of the value.

The people behind these products are often micro-makers: beekeepers, date farmers, weavers, home cooks. Many of them are largely absent from mainstream food-delivery and marketplace apps, because of their small scale, their remote locations and the cost of platform fees. A visitor who loved a jar of sidr honey in January usually has no easy way to buy it again in March.

## What Athari is

Athari is a lightweight web platform that needs no app install. A visitor scans a QR code at a maker's booth and meets the maker through their story. The maker is saved to the visitor's personal **My Pass**, so they can re-order a batch later from anywhere in the UAE, or follow an off-peak trail to visit the farm or workshop in person.

| Moment | What happens |
| --- | --- |
| **At the festival** | Scan a booth QR code, meet the maker, save them to My Pass. |
| **After the festival** | Re-order a batch from anywhere in the UAE: Abu Dhabi, Dubai, Al Ain or Al Dhafra. |
| **Off-peak** | Follow short trails back to apiaries, farms and workshops, outside the busy season. |

## Who it serves

| Who | What they get |
| --- | --- |
| **Visitors** | The story behind what they bought, and an easy way to find and re-order it. |
| **Makers** | A free, simple way to keep customers after the festival, and a guided path toward official licensing. |
| **The region** | More of the visitor spending stays in Al Dhafra communities, and visits spread beyond peak events. |

## Why not a delivery app?

Food-delivery and marketplace apps are excellent for city restaurants and shops. This is true of the whole category, not of any one brand. Athari is not a replacement; it fills the gap these platforms leave for small, remote makers. This comparison is qualitative and general.

| | Typical delivery / marketplace app | Athari |
| --- | --- | --- |
| **Built for** | Restaurants and larger vendors | Micro-makers working from home or farm |
| **Story of the product** | Mostly a listing | Maker, village and origin story come first |
| **Fees** | Platform fee structures made for larger volumes | No platform commission in this prototype; orders go to the maker |
| **Remote locations** | Distance and low volume make joining hard | A printed QR code and a phone are enough to start |
| **After a festival** | Not designed around events | Booth scan leads to later re-orders and trails |

## How it works

**For a visitor**
1. Scan the QR code on a maker's booth (or use the demo scan).
2. Read the maker's story and save them to **My Pass**.
3. After the festival, add products to the order bag and send a re-order request, choosing the emirate for delivery.
4. Explore the **Trail** page for off-peak routes that link makers and cultural stops.

**For a maker**
1. Fill in a short **Join as a Maker** form.
2. Work through a friendly readiness checklist. It points toward the **Tajer Abu Dhabi / Mobdea** licence through **TAMM**, and **ADAFSA** food-safety awareness for honey, dates and food products.
3. Submit a preview application. A printable booth QR code is generated for every maker profile.

The checklist is guidance only. Makers should always confirm the current requirements on the official [TAMM](https://www.tamm.abudhabi) and [ADAFSA](https://www.adafsa.gov.abudhabi) portals.

## Try it in 3 steps

1. Open the [live demo](https://khoirulabdulloh.github.io/Athari/) and press **Scan Booth QR (demo)**. A random maker opens and is saved to My Pass automatically.
2. On the maker page, choose a product and press **Re-Order / Request Batch**, then **Review and request order**. Fill in a name, phone and emirate, and send the request. You get a confirmation with a reference number.
3. Visit **Trail** for four off-peak routes, then **Join as a Maker** to try the onboarding form and checklist.

## Screenshots

| Home (desktop) | Home (mobile) |
| --- | --- |
| ![Home on desktop](docs/screenshots/home-desktop.png) | ![Home on mobile](docs/screenshots/home-mobile.png) |

| Maker | My Pass | Trail |
| --- | --- | --- |
| ![Maker page](docs/screenshots/maker-mobile.png) | ![My Pass](docs/screenshots/pass-mobile.png) | ![Trail](docs/screenshots/trail-mobile.png) |

### Arabic (RTL)

| Home (Arabic) | Maker (Arabic) |
| --- | --- |
| ![Home in Arabic](docs/screenshots/home-mobile-ar.png) | ![Maker page in Arabic](docs/screenshots/maker-mobile-ar.png) |

The directory page (`/makers`) with search, category filter and sort:

![Makers directory](docs/screenshots/makers-desktop.png)

## Languages

Athari is available in **English** and **Arabic** (Modern Standard Arabic, full right-to-left layout). Use the EN | العربية switch in the header. The choice is remembered in the browser, and the first visit follows the browser language. Numbers and prices use Western digits (0-9) in both languages.

## Illustrative photos

The portraits and cover photos shown for four sample makers are illustrative **AI-generated** portraits of **fictional** people. They do not show real makers. Replace them with real, consented photos before any real launch (see [`public/images/README.md`](public/images/README.md)). The other makers use illustrations. The two home hero photos (`hero-1.jpg`, `hero-2.jpg`) are also AI-generated illustrative scenes, mirrored so the subject sits away from the headline. The four home category cards use AI-generated illustrative photos (`public/images/categories/`).

## Accounts and roles (demo)

Athari has three account types. Everything runs in the browser: there is no server, and accounts live in `localStorage`.

| Role | Can do |
| --- | --- |
| **Buyer** (`customer`) | Browse, save makers, fill the bag, and send order requests (only buyers can order). See each maker's status per order in *My orders*. |
| **Maker** | Edit their profile (English and Arabic), manage products, upload a portrait and cover photo (resized in the browser), print the booth QR code, and confirm, fulfil or decline order requests that contain their products. A new maker profile is **pending** and hidden from the public until an admin approves it. |
| **Admin** | Approve, reject or suspend makers, toggle the Verified badge, enable or disable users, see all orders, and reset the demo data. Admin accounts cannot be self-registered. |

Public registration offers only Buyer or Maker. Guests can still browse, save makers and fill the bag; at "Request order" they are sent to log in and the bag is kept.

**Demo accounts** (public, created on first load, shown on the login page):

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@athari.demo` | `AdminDemo#2024` |
| Buyer | `buyer@athari.demo` | `BuyerDemo#2024` |
| Maker (Liwa Sidr Apiary) | `maker@athari.demo` | `MakerDemo#2024` |

**Honest limitation:** roles, users and orders are stored in the browser, so anyone with browser developer tools can edit them. This is a prototype of the flows, not real security. Passwords are hashed with PBKDF2 (SHA-256, random salt) and logins are throttled after 5 failures, but that only protects the demo from accidents. Do not enter a real password. Permission checks are written in the data layer (`src/data/repository.ts`) behind a small interface (`src/auth`), so a real backend can replace them.

**Roadmap for accounts:** Supabase Auth with row-level security, email verification, and WhatsApp order handoff to the maker.

### Accounts and roles gallery

| Login | Register |
| --- | --- |
| ![Login](docs/screenshots/login-mobile.png) | ![Register](docs/screenshots/register-mobile.png) |

| Buyer orders | Maker dashboard (Arabic) |
| --- | --- |
| ![Buyer orders](docs/screenshots/orders-customer-mobile.png) | ![Maker dashboard in Arabic](docs/screenshots/dashboard-maker-mobile-ar.png) |

![Maker dashboard](docs/screenshots/dashboard-maker-desktop.png)

![Admin dashboard](docs/screenshots/dashboard-admin-desktop.png)

## Impact we are aiming for

These are goals, not results.

- More visitor spending staying with Al Dhafra makers after the festival is over.
- Repeat customers for makers who today only sell in person, during peak events.
- More visits to Al Dhafra outside the busy season, through the trails.
- A smoother first step for home-based makers toward official licences and food-safety awareness.

## Honest status

Athari is a hackathon **prototype**.

- The sample makers, products, prices, routes and drive times are **fictional sample data**. The only real places are **Rouie** (Madinat Zayed) and **Redel Cafe** (Abu Dhabi): unclaimed listings with just a name, address and public Google Maps link. No photos, ratings or reviews were copied from Google.
- Orders and payments are **simulated**. Nothing is charged, and nothing is sent to anyone.
- Everything the visitor does is saved only in their own browser (local storage). There is no server or database.
- Accounts, roles and the admin approval flow are a **demo** stored in the browser. They can be edited with developer tools and are not real security.
- The "Verified maker" badge is a placeholder for a future verification flow.
- Reviews, ratings and replies are stored in the browser too, so they are **not shared between visitors**. The seeded reviews are fictional, and locations of the sample makers are approximate.
- GitHub Pages cannot send a `frame-ancestors` header, so other sites can frame this demo page. The risk is low because the demo has no sensitive actions and stores nothing on a server.
- The embedded Google map could not be loaded in the test sandbox, so its loaded state was checked with a stub; the URL and attributes are verified.

## Roadmap

- WhatsApp Business API: order requests handed to the maker, who confirms directly.
- Real accounts: Supabase Auth with row-level security and email verification.
- TAMM / ADAFSA verification partner flow for real "Verified Maker" status.
- Real payment gateway.
- Delivery partner options for cross-emirate orders.

## Athari Signature QR

Every maker booth gets its own branded QR code, drawn as flat SVG from a real, scannable QR symbol (not a decorative pattern).

![Booth QR card, English](docs/screenshots/qr-card-mobile.png) ![Booth QR card, Arabic](docs/screenshots/qr-card-ar.png) ![Printed A5 card](docs/screenshots/qr-card-print.png)

- **Look:** circular dots for isolated modules, adjacent modules joined into smooth rounded shapes, rounded-square finder frames with a terracotta "desert sun" centre, and the Athari mark at the centre. No shadows or gradients.
- **Colours:** modules and finder frames `#304A3A`, finder centre `#B96943`, background `#FAF7F0`, text `#21352A`, card border `#D8B88A` (one file: `src/lib/brandColors.ts`).
- **Reliability:** error correction level H, a 4-module quiet zone on every side, finder, timing and format modules kept, and a small logo plate (at most 4.5% of the symbol) in the centre.
- **Dynamic:** nothing is a stored image. `makerUrl(id)` in `src/lib/urls.ts` builds the profile link from the real maker id and the current site address, and the `AthariQr` component draws it at render time. `landingUrl()` gives the general landing-page code (admin dashboard, "Landing page QR").
- **Print and export:** the QR dialog prints only the booth card (A5 portrait, exact colours) and downloads the QR alone as PNG (1600 px) or SVG (logo embedded, opens standalone). A sample is in `docs/brand/signature-qr-sample.svg`.
- **Tested by decoding:** the rendered codes were decoded in a headless browser with ZXing-C++ and jsQR for all six sample makers, a very long maker id and the landing link, in English and Arabic, at 120 to 1000 px, rotated 10 degrees and slightly blurred.
- **Print size:** decoding worked from renders about 80 to 120 px wide, so print the QR itself at least 3 cm wide, ideally 4 cm or more for booth posters and laminated surfaces (the A5 card prints it at about 7 cm).
- **Accepted trade-off:** the logo plate can cover the central alignment pattern (seen in versions 7 and 8). Error correction H and the other alignment patterns remain, and every tested code still decoded.
- **Not tested on phones:** Android and iOS camera apps were not tested here. Test a printed card with both before the event.

## Reviews and maps

![Maker reviews](docs/screenshots/maker-reviews-mobile.png) ![Arabic reviews](docs/screenshots/reviews-ar.png) ![Maker location card](docs/screenshots/maker-map-before-click-mobile.png) ![Admin reviews](docs/screenshots/admin-reviews-desktop.png)

- **Reviews:** buyers rate a maker from 1 to 5 stars and write 10 to 600 characters. One review per buyer per maker (posting again edits it). The "Verified order" badge is computed every time the review is shown, from the author's current orders: it appears while the maker has confirmed or fulfilled that buyer's order, with no need to re-save the review. Sample reviews never get it. Makers can reply once to each review, and admins can hide, show again or delete any review. Makers cannot review themselves. Average rating, a 5-bar breakdown and a "Top rated" sort are shown. These rules are enforced in `src/data/reviews.ts`, not only in the UI.
- **Sample reviews are fictional:** the seeded reviews and reviewers are invented, labelled "Sample review", and are not real customers or real opinions. No ratings markup (schema.org) is published.
- **Maps:** each maker page has a Location card with "Open in Google Maps", "Get directions" and a **click-to-load** embedded map. Nothing is requested from Google until the visitor presses "Show map". No API key is needed. The sample makers use approximate town-level points, marked as such.
- **Real businesses:** apart from the two unclaimed listings below, real businesses are not copied into Athari. They register themselves, upload their own photos, set their exact location in the dashboard and may paste their own Google Maps listing link, so customers read the genuine Google reviews there.
- **Unclaimed listings:** Rouie (Madinat Zayed) and Redel Cafe (Abu Dhabi) are real entries in the makers directory (category "Cafés & Coffee Shops"), marked "Unclaimed listing". Only the public name, address and Google Maps share link are used; photos, hours, menus and reviews are not copied (they belong to Google and the owners), so there are no products, no Athari reviews, no orders and no Verified badge. The button "View photos and reviews on Google" opens the share link, and "Claim this listing" leads to `/register?role=maker`; the owner then adds products, photos and hours, and an admin approves. Only an admin can edit an unclaimed listing. Rouie is also a stop on the Heritage Crafts Trail. Screenshots: `docs/screenshots/unclaimed-makers-mobile.png`, `rouie-maker-mobile.png`, `rouie-maker-ar.png`.
- **Moderation rules:** an author cannot delete or re-post a review that an admin hid (editing keeps it hidden, and the author is told it is hidden by moderation). If the author edits a review after the maker replied, the reply stays and a small note says so. Makers can reply only to visible reviews while their own profile is approved. Author names, review text and replies are stripped of control, zero-width and bidi-control characters, and the 10-character minimum is measured after cleaning.
- **Safe links:** map URLs are built only from validated coordinates. A listing link must be https and is accepted only as `google.com`, `www.google.com` or `maps.google.com` under `/maps` (My Maps `/maps/d/`, redirectors such as `/url?q=`, encoded slashes, dot segments and `http` values in query parameters are rejected), `goo.gl/maps`, or a single `maps.app.goo.gl/<code>`. Tracking parameters and fragments are dropped when it is stored. The Content-Security-Policy allows framing only `maps.google.com` and `www.google.com`.

## Brand

The mark combines the letter A with a winding path and a terracotta sun, in the Palm Green and Terracotta of Al Dhafra's oases and dunes.

| Colour | Hex |
| --- | --- |
| Palm Green (primary) | `#304A3A` |
| Terracotta (accent) | `#B96943` |
| Ivory (background) | `#FAF7F0` |
| Desert Sand | `#D8B88A` |
| Ink (text) | `#21352A` |
| Soft Green | `#E6EDE5` |
| Muted Text | `#617066` |
| Border | `#DFE3DA` |

See [`docs/brand/colour-palette.png`](docs/brand/colour-palette.png) and [`docs/brand/logo-original.png`](docs/brand/logo-original.png).

## For developers

```bash
npm install
npm run dev       # local development
npm run build     # type-check and production build into dist/
npm run preview   # serve the production build
```

- **Stack:** Vite, React, TypeScript, Tailwind CSS v4, React Router (hash routing), lucide-react, `qrcode` (encoding only; the branded drawing is our own SVG renderer).
- **Deploy:** GitHub Pages. Build, then publish `dist/`. Hash routing and a relative base mean no extra configuration.
- **QR codes:** each QR encodes the current origin and path. Print booth QR codes from the deployed URL, never from `localhost`.
- **Release and repo settings:** `bash scripts/github-setup.sh` creates the tag, release and "About" settings with the GitHub CLI. Release history is in [`CHANGELOG.md`](CHANGELOG.md).
- **Languages:** dictionaries are in `src/i18n/en.ts` and `src/i18n/ar.ts` (a missing Arabic key is a TypeScript error). Data content uses `LocalizedText` (`{ en, ar }`). Arabic font: Tajawal (weights 400, 500, 700, arabic subset) is bundled through `@fontsource/tajawal` and self-hosted, so the CSP needs no font host.
- **Real photos (optional):** see [`public/images/README.md`](public/images/README.md).
