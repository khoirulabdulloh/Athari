"""Decodes the PNGs written by sweep.mjs with OpenCV (two detectors) and ZXing-C++."""
import glob
import cv2
import zxingcpp

det = cv2.QRCodeDetector()
aruco = cv2.QRCodeDetectorAruco()
files = sorted(glob.glob('out/*.png'))
cv_ok = ar_ok = zx_ok = 0
for f in files:
    im = cv2.imread(f)
    cv_ok += bool(det.detectAndDecode(im)[0])
    ar_ok += bool(aruco.detectAndDecode(im)[0])
    zx_ok += bool(zxingcpp.read_barcodes(im))
print(f'{len(files)} renders: OpenCV {cv_ok}, OpenCV-Aruco {ar_ok}, ZXing-C++ {zx_ok}')
