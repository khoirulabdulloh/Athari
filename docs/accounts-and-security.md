# Accounts, roles and security notes (demo)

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
| ![Login](screenshots/login-mobile.png) | ![Register](screenshots/register-mobile.png) |

| Buyer orders | Maker dashboard (Arabic) |
| --- | --- |
| ![Buyer orders](screenshots/orders-customer-mobile.png) | ![Maker dashboard in Arabic](screenshots/dashboard-maker-mobile-ar.png) |

![Maker dashboard](screenshots/dashboard-maker-desktop.png)

![Admin dashboard](screenshots/dashboard-admin-desktop.png)

## Other known limits

- GitHub Pages cannot send a `frame-ancestors` header, so other sites can frame this demo page. The risk is low because the demo has no sensitive actions and stores nothing on a server.
- The embedded Google map could not be loaded in the test sandbox, so its loaded state was checked with a stub; the URL and attributes are verified.
