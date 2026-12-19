# For the judges

**Athari (أثري)**: a QR web platform that turns seasonal festival visitors into year-round customers for Al Dhafra micro-makers. Tatweer Hackathon, Edition 2, Community Track.

Everything below can be checked in this repository or on the live demo. Where something is not real, it says so.

| | |
| --- | --- |
| **Live demo** | https://khoirulabdulloh.github.io/Athari/ (open on a phone; no install, no sign-up needed) |
| **Demo logins** | Shown on the [login page](https://khoirulabdulloh.github.io/Athari/#/login): buyer, maker and admin |
| **Source** | `src/`, built with Vite, React and TypeScript |
| **History** | 23 commits over two days (18-19 December 2026): [commit list](https://github.com/khoirulabdulloh/Athari/commits/main). Each step (MVP, brand, languages, roles, QR, reviews and maps, hardening) is its own commit. |
| **Hardware** | None. This is a software-only MVP. |

## 1. What to try (3 minutes)

1. Open the demo and press **Scan Booth QR (demo)**. A sample maker opens and is saved to **My Pass**.
2. Open a maker, choose a product, send a **re-order request**. You get a reference number.
3. Switch to **العربية** (header). The whole layout flips to right-to-left.
4. Open **Makers**, then the **Cafés & Coffee Shops** filter: two real places, shown as *unclaimed listings*.
5. Log in as the **maker** or **admin** (see the login page) to see the dashboards and the approval flow.
6. On a maker page, press **Booth QR Code** for the printable card. Scanning it with a phone camera should open that maker's page (we tested decoding in software only, not with physical cameras).

## 2. How it works

```mermaid
flowchart LR
  QR["Booth QR code<br/>encodes the maker's page URL"] --> Phone["Visitor's phone browser<br/>(static site, no app)"]
  Phone --> Pass["My Pass<br/>saved makers"]
  Phone --> Bag["Order bag"]
  Bag --> Order["Order request<br/>(simulated)"]
  Phone --> Trail["Off-peak trails"]
  Phone --> Maps["Google Maps link<br/>(loads only after a click)"]
  Pass & Bag & Order --> LS[("Browser localStorage<br/>athari.* keys")]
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

Node.js 22. The quick start was run from a fresh clone and the build passes. There is no automated test suite; checks were done with headless-browser scripts (see section 6).

| Topic | Where |
| --- | --- |
| Pages and components | `src/pages`, `src/components` |
| Data, orders, reviews, rules | `src/data` |
| Demo accounts, roles, login throttle | `src/auth` |
| English and Arabic | `src/i18n/en.ts`, `src/i18n/ar.ts` (a missing Arabic key is a TypeScript error) |
| QR drawing and export | `src/lib/qrPath.ts`, `src/lib/qrExport.ts`, `src/components/AthariQr.tsx` |
| Safe Google Maps links | `src/lib/maps.ts` |
| Deploy | `.github/workflows/deploy.yml` (every push to `main`) |

More detail: [`docs/signature-qr.md`](docs/signature-qr.md), [`docs/reviews-and-maps.md`](docs/reviews-and-maps.md), [`docs/accounts-and-security.md`](docs/accounts-and-security.md).

## 4. Novelty: what is new, and where to see it

| Idea | Where to see it |
| --- | --- |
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
| QR codes and the printable booth card (PNG, SVG, print) | **Real**: they encode the real page address and decode in tests |
| Google Maps buttons and the click-to-load map | **Real** links to Google Maps |
| Rouie and Redel Cafe listings | **Real places**: name, address, Maps link; photos supplied by their owner. No Google reviews, ratings or hours copied. |
| Accounts, roles, admin approval | **Demo**: stored in the browser; password hashing and login throttling exist, but a user with developer tools can edit anything. Not real security. |
| Orders and payments | **Simulated**: nothing is charged and nothing is sent to anyone |
| Makers, products, prices, routes, drive times | **Fictional sample data** |
| Reviews and ratings | **Sample data** plus anything you add yourself in your browser; not shared between visitors |
| Maker portraits, covers, hero and category photos | **AI-generated illustrations**, labelled as such |
| WhatsApp hand-off, real accounts, payments, delivery | **Not built**: see the roadmap in the [README](README.md#roadmap) |

## 6. Evidence and limits

- **QR decoding:** rendered codes decoded in a headless browser with two decoders (ZXing-C++ and jsQR): 48 of 48 test renders for the sample makers and landing code, in English and Arabic, at several sizes, rotated and slightly blurred. **Not tested with real phone cameras.** Details: [`docs/signature-qr.md`](docs/signature-qr.md).
- **Review rounds:** after each major step, an independent automated review (functional QC and a security review, both run by AI agents, not a third-party audit) checked the code and the live site. The last round found one layout bug on phones, which was fixed and re-measured. No critical or high security findings were reported.
- **Phones:** checked on emulated Pixel 7 and iPhone 13 profiles in English and Arabic over 12 pages: no horizontal overflow, no broken images, no console errors, no requests to other hosts on load. **Not checked on a physical phone.**
- **Dependencies:** `npm audit --omit=dev` reported 0 vulnerabilities at the last check.
- **Licence:** MIT.
