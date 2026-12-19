# Camera scanner test

Tests the in-app QR scanner (`src/components/ScannerDialog.tsx`) in headless Chromium with a **fake camera** that plays a video of a QR code. It does not replace testing with a real phone.

```bash
npm run build && npx vite preview --port 4173      # repository root, leave running
cd scripts/scan-test
npm i --no-save playwright qrcode; pip install pillow
node mk.js && python3 y4m.py booth foreign landing unknown   # makes the test videos
node e2e.js        # valid code opens the maker and saves it; foreign, landing and unknown codes are rejected;
                   # camera is switched off; denied / no-camera fall back to the demo; Arabic works
node menu.js       # menu pages (EN/AR, 390 and 320 px), menu QR cards decode, menu QR opens the menu, unknown menu id refused
node trail.js      # My Trail: add, reorder, route link, two tabs, storage failure, 320/390/1280 in EN and AR
node matrix.js     # every sample maker at three code sizes inside the frame
```
Notes: Playwright's Chromium usually has no native `BarcodeDetector`, so these tests exercise the jsQR fallback. The native path (Chrome and Edge on Android, desktop Chrome) was not tested here.
