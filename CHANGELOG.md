# Changelog

All notable changes to Athari are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Manual release workflow (`.github/workflows/release.yml`, run from the Actions tab; draft by default) and `docs/releasing.md`.

## [1.0.0] - 2026-12-19

First complete submission build for the Tatweer Hackathon. Version numbers follow the state of the prototype, not a production guarantee: see the honest status in `README.md`.

### Added
- **My Trail** on the Trail page: add makers and places (LIWA sign, Al Dhafra Fort, Mezaira'a Fort and three place stops without photos), reorder, remove, open in Google Maps (up to 10 stops, stored in the browser), and copy a suggested trail with "Use this trail". Changes made in another tab are merged, not overwritten. Test: `scripts/scan-test/trail.js`.
- **Menu pages and menu QR codes** (`#/menu/<id>`): products with prices for makers, a text-only menu for the unclaimed cafés. The café menus are invented samples without prices and are labelled as not the real menu on the page and on the card. The booth QR dialog has Booth card and Menu card tabs; the scanner opens menu codes. Test: `scripts/scan-test/menu.js`.
- **Scan QR** in the main navigation: a button in the desktop header and a raised button in the centre of the phone bottom bar open the camera scanner from any page (the scanner now lives in the layout, not only on Home). "Join as a Maker" moved from the phone bottom bar to the footer to make room.
- **Show large QR** in the booth QR dialog: a wider view with only the code, for scanning from a screen. The QR on the card is also about 10% larger.
- Camera QR scanner (`ScannerDialog`, opened from the layout so it works on every page and closes when the page changes): native `BarcodeDetector` or lazily loaded jsQR at four scales per frame; only Athari maker links are opened (`parseScan`); denied or missing camera falls back to the demo scan; the camera stops on close. `scripts/scan-test` tests it with a fake camera.
- Booth QR codes now encode `?s=b` so a scan with any phone camera saves the maker to My Pass.
- `scripts/qr-check`: repeatable QR decode check (jsQR, OpenCV, ZXing-C++) over sample makers and sizes.
- MIT `LICENSE`. README rewritten for judges; detailed notes moved to `docs/signature-qr.md`, `docs/reviews-and-maps.md` and `docs/accounts-and-security.md`.
- Illustrative AI-generated photos: home hero (crossfade), category cards, Ghayathi Palm Weavers; owner-supplied photos for Rouie and Redel Cafe.
- Home categories scroll sideways on phones.
- Rouie and Redel Cafe added to the makers directory as unclaimed listings (new category "Cafés & Coffee Shops", `Maker.listing`, optional coordinates, claim link to `/register?role=maker`); Rouie is a maker stop on the Heritage Crafts Trail. Orders and Athari reviews are rejected for unclaimed listings.
- Maker reviews and ratings: 1 to 5 stars with text (10 to 600 characters), one review per buyer per maker, "Verified order" badge, one maker reply per review, admin hide/show/delete, average and breakdown on the maker page, rating summary on maker cards and Home, a "Top rated" sort, "My reviews" for buyers, and Reviews tabs for makers and admins. Bilingual fictional sample reviews are labelled as samples. Stored in `athari.reviews.v1` with a strict validator.
- Google Maps: Location card on maker pages (Open in Google Maps, Get directions, click-to-load embedded map with no request to Google before the click), "Map" links on the trails, and a Location tab in the maker dashboard with validated coordinates and an optional Google Maps listing link. Sample makers have approximate town-level coordinates. CSP gains `frame-src https://maps.google.com https://www.google.com`.
- Athari Signature QR: a branded, real QR code (error correction H, 4-module quiet zone, rounded joined modules, rounded finder frames with terracotta centres, Athari mark in the centre) drawn by our own SVG renderer (`src/components/AthariQr.tsx`, `src/lib/qrPath.ts`), generated per maker from the actual maker id.
- Booth QR card (`src/components/BoothQrCard.tsx`): printable A5 portrait card in English and Arabic with the maker name, area, category, link and a "save to My Pass" line; Download QR as PNG or SVG.
- Landing page QR for organisers in the admin dashboard (overview), with the same card, print and download actions.
- English and Arabic interface with full right-to-left layout, a language switch in the header, and a small dependency-free i18n layer (`src/i18n`). All data content (makers, products, trails, categories) is bilingual.
- New `/makers` directory page with search, category filter (`?category=`), sorting, a live result count and an empty state. "Explore Makers", "View all makers" and the category cards now open it. "Makers" added to the top and bottom navigation.
- Illustrative portrait and cover photos for three sample makers, with fallback to the illustration or initial if a file fails to load.
- Richer fictional maker histories: a two-paragraph origin story and a vertical timeline for all six makers.
- Footer and maker-page note: "Illustrative AI-generated portraits. Sample makers are fictional."
- Screenshots: makers directory, and Arabic home and maker pages.
- Demo accounts and three roles (Buyer, Maker, Admin): `/login`, `/register`, `/account` and role dashboards under `/dashboard`, an account menu in the header, and role-guarded routes. Passwords are hashed with PBKDF2, logins are throttled, and demo accounts are seeded on first load. See "Accounts and roles (demo)" in the README for the honest limits.
- Makers are now dynamic (`src/data/repository.ts`): new maker accounts create a pending profile that an admin approves; pending, rejected and suspended makers are hidden from public pages and trails.
- Maker dashboard: bilingual profile editor, product add/edit/delete, incoming order requests with Confirm, Mark fulfilled and Decline, portrait and cover upload resized in the browser, and the booth QR code.
- Admin dashboard: counters, maker approvals, Verified badge, users enable/disable, all orders, and a typed-confirmation reset of demo data.
- Orders belong to a buyer account and carry a status per maker (new, confirmed, fulfilled, declined), shown to the buyer.
- Screenshots: login, register, orders, maker and admin dashboards, and an Arabic dashboard.

### Changed
- QR geometry tuned after measurement: logo plate 7 modules (was 9) and finder corner radius 0.8 (was 1.2), so OpenCV reads many more renders and jsQR somewhat fewer; ZXing-C++ is unchanged. Figures: `JUDGES.md` section 6 and `docs/signature-qr.md`.
- The QR dialog now shows the booth card instead of a plain black-and-white code. Printing outputs only the card, centred on one A5 page. `makerUrl` moved to `src/lib/urls.ts`.
- Dependencies: `qrcode` (encoding) added, `qrcode.react` removed.
- Only buyer accounts can send order requests; guests are sent to log in with the bag kept, and maker and admin accounts see a clear message.
- `/onboarding` keeps the readiness checklist but now links to `/register?role=maker` instead of a preview form (checklist progress is tied to the maker account).
- Mezaira'a Khalas Farm now has a male owner (Hamad) so the story matches the sample photo.
- The full maker grid moved from Home to `/makers`. Home keeps the hero, trending makers, categories and the "Why not a delivery app?" strip.
- The desktop top navigation now starts at 1024 px so five items fit; below that the bottom navigation is used.
- Orders are stored by maker and product id, so history follows the language. Orders saved by version 0.1.0 on a device are not shown.

### Fixed
- Google Maps link validation tightened: only `google.com`, `www.google.com` and `maps.google.com` under `/maps` (no My Maps, no `/url?q=` redirectors, no encoded slashes or dot segments, no `http` values in query parameters), `goo.gl/maps`, and a single `maps.app.goo.gl/<code>`; `g.page` removed; tracking parameters and fragments are dropped.
- Review author names, review text, replies and location addresses are stripped of control, zero-width and bidi-control characters; the minimum length is measured after cleaning, and author names are wrapped in `<bdi>`.
- Review moderation integrity: an author cannot delete or re-post over a review an admin hid; editing after a maker reply keeps the reply with an "edited after this reply" note; replies need a visible review and an approved maker; duplicate review ids are dropped on load; location and maker name fields have length caps in the storage validator.
- "Verified order" is computed from the author's current orders on every render, not only when the review is saved.
- The separate "Local outlets" section was removed in favour of unclaimed maker listings.
- Corrupt saved data no longer causes a permanent white screen: stored makers, users, orders and bag are validated item by item and fall back to the sample data, and an error screen offers "Reset demo data and reload" in English and Arabic.
- Logging in or registering straight after the first load no longer fails: both wait for the demo accounts to be seeded, and the buttons stay disabled until accounts are ready.
- Production Content-Security-Policy is now `connect-src 'self'` only. Dev-only sources (websocket and localhost for hot reload) are added by a Vite plugin while serving.
- Failed browser-storage writes (for example a full quota after a photo upload) now show an error instead of "saved".
- A user disabled, or a session changed, in another tab is picked up through the storage event.
- Login throttling is serialised, re-reads its state before writing, uses a Map and keeps at most 50 entries.
- Demo accounts show Arabic display names on Arabic pages.
- Order status lookups use `Object.hasOwn`.

## [0.1.0] - 2026-12-18

First public prototype, built for the Tatweer Hackathon (Edition 2, Community Track, Al Dhafra).

### Added
- Discovery home page with hero, trending makers, browse by category and a filterable maker grid.
- Maker profile with origin story, verification badge placeholder, product catalogue and a "Save to My Pass" toggle.
- Booth QR scan simulation and a printable booth QR code for every maker.
- Order bag and simulated post-festival order request (Abu Dhabi, Dubai, Al Ain, Al Dhafra) with a reference number.
- Four off-peak trails linking makers and cultural stops.
- Maker onboarding with a TAMM / Tajer Abu Dhabi / Mobdea and ADAFSA readiness checklist and a preview application.
- Athari logo, favicon, social preview image and the official colour palette.
- Optional real maker photos (`public/images/makers/`) with an illustrated fallback.
- README written for hackathon judges, with screenshots.
- GitHub Pages deployment through GitHub Actions.

### Notes
- All makers, products and prices are fictional sample data. Orders and payments are simulated; data stays in the visitor's browser.
