# Athari Signature QR

Every maker booth gets its own branded QR code, drawn as flat SVG from a real, scannable QR symbol (not a decorative pattern).

![Booth QR card, English](screenshots/qr-card-mobile.png) ![Booth QR card, Arabic](screenshots/qr-card-ar.png) ![Printed A5 card](screenshots/qr-card-print.png)

- **Look:** circular dots for isolated modules, adjacent modules joined into smooth rounded shapes, rounded-square finder frames with a terracotta "desert sun" centre, and the Athari mark at the centre. No shadows or gradients.
- **Colours:** modules and finder frames `#304A3A`, finder centre `#B96943`, background `#FAF7F0`, text `#21352A`, card border `#D8B88A` (one file: `src/lib/brandColors.ts`).
- **Reliability:** error correction level H, a 4-module quiet zone on every side, finder, timing and format modules kept, and a small logo plate (at most 4.5% of the symbol) in the centre.
- **Dynamic:** nothing is a stored image. `makerUrl(id)` in `src/lib/urls.ts` builds the profile link from the real maker id and the current site address, and the `AthariQr` component draws it at render time. `landingUrl()` gives the general landing-page code (admin dashboard, "Landing page QR").
- **Print and export:** the QR dialog prints only the booth card (A5 portrait, exact colours) and downloads the QR alone as PNG (1600 px) or SVG (logo embedded, opens standalone). A sample is in `docs/brand/signature-qr-sample.svg`.
- **Decoding:** decoding is scale-dependent. In a re-check on 19 December 2026 with jsQR on the live build, five sample makers decoded at most render sizes, but a few combinations failed (for example the Sadu Circle code at about 200 px, and the Khalas Farm code at about 550 px); OpenCV also failed on one Sadu render. Earlier internal tests with ZXing-C++ and jsQR passed, but those scripts are not in this repository. Treat the codes as scannable when printed at 4 cm or larger, and test a printed card with real phones before relying on it.
- **Print size:** in earlier internal tests decoding worked from renders about 80 to 120 px wide, but see the scale-dependence noted above, so print the QR itself at least 3 cm wide, ideally 4 cm or more for booth posters and laminated surfaces (the A5 card prints it at about 7 cm).
- **Accepted trade-off:** the logo plate can cover the central alignment pattern (seen in versions 7 and 8). Error correction H and the other alignment patterns remain. Some renders still failed in the later jsQR re-check (see Decoding above).
- **Not tested on phones:** Android and iOS camera apps were not tested here. Test a printed card with both before the event.
