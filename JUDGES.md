# For the judges

**Athari (أثري)**: a QR web platform that turns seasonal festival visitors into year-round customers for Al Dhafra micro-makers. Tatweer Hackathon, Edition 2, Community Track.

Everything below can be checked in this repository or on the live demo. Where something is not real, it says so.

| | |
| --- | --- |
| **Live demo** | https://khoirulabdulloh.github.io/Athari/ (open on a phone; no install; no sign-up needed to browse, a demo login is needed to send an order request) |
| **Demo logins** | Shown on the [login page](https://khoirulabdulloh.github.io/Athari/#/login): buyer, maker and admin |
| **Source** | `src/`, built with Vite, React and TypeScript |
| **History** | More than 40 commits over two days (18-19 December 2026): [commit list](https://github.com/khoirulabdulloh/Athari/commits/main). Commits are grouped by feature (MVP, brand, languages and roles, QR, reviews and maps, hardening, docs). |
| **Hardware** | None. This is a software-only MVP. |

## 1. What to try (3 minutes)

1. Open the demo and press **Scan QR** (header on a laptop, the round button in the middle of the bottom bar on a phone; **Scan Booth QR** on Home does the same). Allow the camera and point it at a booth QR (open a maker's page, press **QR Code** on a second screen and press **Show large QR**: the small card on a laptop screen is hard for a phone camera to read, as we found when testing by phone), or press **Use the demo scan instead**. The maker opens and is saved to **My Pass**.
2. Open a maker and press **Re-Order / Request Batch** (adds to your bag), open the **order bag** (bag icon in the header), press **Review and request order**, and log in as the demo buyer (see the login page; **My Pass** opens). Fill in name, phone and emirate and press **Request Order**.
3. Switch to **العربية** (header). The whole layout flips to right-to-left.
4. Open **Makers**, then the **Cafés & Coffee Shops** filter: two real places, shown as *unclaimed listings*. Press **Menu** or **QR Code** on one: the menu is an **invented sample, labelled as not the real menu**.
5. Open **Trail** and build **My Trail**: add two makers and a place (for example the LIWA sign), move them up or down, and press **Open in Google Maps**. Or press **Use this trail** on one of the four suggested routes. (Google Maps opens in a new tab and is not part of this project.)
6. Log in as the **maker** or **admin** (see the login page) to see the dashboards and the approval flow.
7. On a maker page, press **QR Code** for the printable card. Scanning it with a phone camera should open that maker's page (self-reported: one phone's built-in camera app read the large QR view from a laptop screen on 19 December 2026, while the small card on the same screen did not read; other phones and printed cards are untested).

## 2. How it works

```mermaid
flowchart LR
  QR["Booth QR code<br/>encodes the maker's page URL"] --> Phone["Visitor's phone browser<br/>(static site, no app)"]
  Scanner["In-app camera scanner<br/>(opens only Athari links)"] --> Phone
  QR -.->|scanned by| Scanner
  Phone --> Pass["My Pass<br/>saved makers"]
  Phone --> Bag["Order bag"]
  Bag --> Order["Order request<br/>(simulated)"]
  Phone --> Trail["Trail page<br/>My Trail + suggested trails"]
  Phone --> Maps["Google Maps link<br/>(loads only after a click)"]
  Pass & Bag & Order & Trail --> LS[("Browser localStorage<br/>athari.* keys")]
  Maker["Maker dashboard"] --> Repo["Data layer<br/>src/data/repository.ts<br/>permission checks"]
  Admin["Admin dashboard"] --> Repo
  Phone --> Repo
  Repo --> LS
```

- **No server.** The app is a static site on GitHub Pages. State lives in the visitor's browser (`athari.makers.v1`, `athari.orders.v2`, `athari.users.v1`, `athari.session.v1`, and others).
- **One place for rules.** Every permission check (who may order, review, edit or approve) is in the data layer (`src/data/repository.ts`, `src/data/reviews.ts`), not only in the UI. A real backend could replace that layer behind the same interface.
- **Routing.** Hash routing with a relative base, so it works on any static host without configuration.

## 3. Technical notes

```bash
git clone https://github.com/khoirulabdulloh/Athari.git
cd Athari
npm install
npm run dev       # local development
npm run build     # type-check and production build into dist/
npm run preview   # serve the production build
```

Node.js 22 or newer. The quick start was run from a fresh clone and the build passes. There is no CI test suite; checks were done with headless-browser scripts in `scripts/scan-test` (scanner, menus, My Trail) and `scripts/qr-check` (QR decoding), see section 6.

| Topic | Where |
| --- | --- |
| Pages and components | `src/pages`, `src/components` |
| Data, orders, reviews, rules | `src/data` |
| Demo accounts, roles, login throttle | `src/auth` |
| English and Arabic | `src/i18n/en.ts`, `src/i18n/ar.ts` (a missing Arabic key is a TypeScript error) |
| QR drawing and export | `src/lib/qrPath.ts`, `src/lib/qrExport.ts`, `src/components/AthariQr.tsx` |
| Safe Google Maps links and the My Trail route link | `src/lib/maps.ts` |
| Camera scanner and scan-result validation | `src/components/ScannerDialog.tsx`, `src/components/ScanHost.tsx`, `src/lib/scanTarget.ts` |
| Menus | `src/pages/MenuPage.tsx`, `src/data/makers.ts` (`menu`) |
| My Trail and places | `src/pages/TrailPage.tsx`, `src/lib/myTrail.ts`, `src/data/places.ts` |
| Deploy | `.github/workflows/deploy.yml` (every push to `main`) |

More detail: [`docs/signature-qr.md`](docs/signature-qr.md), [`docs/reviews-and-maps.md`](docs/reviews-and-maps.md), [`docs/accounts-and-security.md`](docs/accounts-and-security.md).

## 4. Novelty: what is new, and where to see it

| Idea | Where to see it |
| --- | --- |
| **My Trail: the visit does not end with the festival.** A visitor turns the makers they met and local places (forts, the LIWA sign) into their own route and opens it in Google Maps, or starts from an Athari trail. It links makers to the places visitors already go to. | **Trail** page, **My Trail** |
| **The booth QR is the start of a relationship, not a menu.** A scan saves the maker to a personal pass for later re-orders and off-peak visits, so value continues after the festival. | Demo scan on Home; **My Pass**; **Trail** |
| **Athari Signature QR.** A branded QR drawn by our own SVG renderer over a real QR symbol: dots for isolated modules, joined rounded shapes for neighbours, rounded finder frames, logo plate in the centre, error correction level H. Not a decorative pattern: it decodes. | `src/lib/qrPath.ts`; booth card in any maker dashboard; sample `docs/brand/signature-qr-sample.svg` |
| **Unclaimed listings for real businesses.** Real places can appear with only public facts (name, address, Maps link) and cannot take orders or reviews until the owner joins. The rules are enforced in the data layer. | **Makers**, filter *Cafés & Coffee Shops*; `canEditMaker`, `placeOrder`, `postReview` in `src/data` |
| **Privacy-first maps.** Google Maps never loads until the visitor presses *Show map*. Listing links pass an allowlist (no redirectors, no look-alike hosts), and the CSP allows framing only two Google hosts. | Any maker page, *Location* card; `src/lib/maps.ts`; CSP in `index.html` |
| **Honest reviews.** The *Verified order* badge is computed each time a review is shown from the author's current orders, so it cannot go stale. Sample reviews are labelled and never verified. | Maker page, reviews section |
| **Arabic as a first-class language.** Full RTL layout using logical CSS, a self-hosted Arabic font, typed dictionaries, and the QR card printed in both languages. | Header language switch |

## 5. What is real, and what is not

| Part | Status |
| --- | --- |
| Live website, routing, English/Arabic, RTL layout | **Real** and deployed |
| In-app camera scanner | **Real code**, tested only with a fake camera feed in headless Chromium (`scripts/scan-test`): valid codes open the right maker; foreign, home-page and unknown codes are refused and never opened; the camera is switched off on close. Self-reported: the in-app Scan button worked once on a real phone on 19 December 2026 (device and browser not recorded; which detector it used was not recorded). Other phones are untested. |
| QR codes and the printable booth card (PNG, SVG, print) | **Real**: they encode the real page address and decode in most of our software tests (see section 6) |
| My Trail (plan a route from makers and places) | **Real** feature, stored in the browser. Place names and the three place photos are real; photos were supplied by the project team and the original photographers were not recorded. Places have no coordinates: map links search by name. The route opens in Google Maps, which is not part of this project. |
| Google Maps buttons and the click-to-load map | **Real** links to Google Maps |
| Menus of Rouie and Redel Cafe | **Invented sample content**, written for the demo at the maintainer's request, no prices, labelled "not the real menu" on the page and on the QR card. Not the cafés' real menus. |
| Rouie and Redel Cafe listings | **Real places**: name, address, Maps link; photos supplied by their owner. No Google reviews, ratings or hours copied. |
| Accounts, roles, admin approval | **Demo**: stored in the browser; password hashing and login throttling exist, but a user with developer tools can edit anything. Not real security. |
| Orders and payments | **Simulated**: nothing is charged and nothing is sent to anyone |
| Makers, products, prices, routes, drive times | **Fictional sample data** |
| Reviews and ratings | **Sample data** plus anything you add yourself in your browser; not shared between visitors |
| "Verified maker (sample)" badge | **Placeholder label** on sample makers for a future verification flow; not a real verification. (Separate from the "Verified order" badge on reviews.) |
| Maker portraits, covers, hero and category photos | **AI-generated illustrations**, labelled as such |
| WhatsApp hand-off, real accounts, payments, delivery | **Not built**: see the roadmap in the [README](README.md#roadmap) |

## 6. Evidence and limits

- **QR decoding:** decoding depends on render size and on the decoder. Measured on 19 December 2026 on the built app with `scripts/qr-check` (6 sample makers, 21 sizes from 110 to 330 px, device pixel ratio 1 and 2, 252 renders of the codes as printed, with `?s=b`): ZXing-C++ read 251 of 252, jsQR about 185 to 196, OpenCV about 153 to 162 and OpenCV-Aruco about 159 to 163 (three runs, with a local address, so the figures vary a little from run to run; codes with the longer public address were not measured). Before the geometry change of 19 December (logo plate 9 instead of 7 modules, finder corner radius 1.2 instead of 0.8) the same check gave 252, 233, 39 and 74: the change trades some jsQR reads for many more OpenCV reads. The in-app scanner tries four scales per frame, which helps jsQR (see `scripts/scan-test`). Rounding module sizes to whole device pixels was tried and did not help. Earlier internal tests with ZXing-C++ and jsQR passed, but those scripts were not kept. Print the codes at 4 cm or larger and test a printed card with real phones before relying on it. Details: [`docs/signature-qr.md`](docs/signature-qr.md).
- **Review rounds (self-reported, not reproducible from the repo):** after each major step, an automated review by AI agents (functional QC and a security review; not a third-party audit) checked the code and the live site. The last round found one layout bug on phones, which was fixed and re-measured, and reported no critical or high security findings.
- **Phones (self-reported):** checked on emulated Pixel 7 and iPhone 13 profiles in English and Arabic over 12 pages: no horizontal overflow, no broken images, no console errors, no requests to other hosts on load. **The page layout was not checked on a physical phone** (see the QR phone test in section 1, step 7, and section 5).
- **Dependencies:** `npm audit --omit=dev` reported 0 vulnerabilities on 19 December 2026 (re-run it to check today).
- **Licence:** MIT.
