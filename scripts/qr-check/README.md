# QR decode check

Measures how often the booth QR codes are read by software decoders at different render sizes (110 to 330 px, device pixel ratio 1 and 2) for the sample makers. It is a regression check, not proof that every phone camera reads every code.

```bash
npm run build && npx vite preview --port 4173   # in the repository root, leave it running
cd scripts/qr-check
npm i --no-save playwright jsqr pngjs
node sweep.mjs                                   # writes out/*.png and prints the jsQR result
pip install opencv-python zxing-cpp
python3 decode.py                                # OpenCV, OpenCV-Aruco and ZXing-C++
```
