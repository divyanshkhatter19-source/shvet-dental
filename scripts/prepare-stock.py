"""Grades the free stock photos to sit with the clinic's warm, soft light.

Originals are listed with their source and licence in IMAGE-CREDITS.md.
Run: python -I scripts/prepare-stock.py <folder-with-originals>
"""
import sys
from pathlib import Path
import numpy as np, cv2
from PIL import Image, ImageOps

SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / "src/assets/treatments"
OUT.mkdir(parents=True, exist_ok=True)
# output name: (source id, crop as fractions, saturation, warmth, gamma, tint blues to sage)
JOBS = {
    "root-canal-treatment": ("1588776813677-77aaf5595b83", (0, .1, 1, .97), .8, 3, .98, .5),
    "wisdom-tooth-xray": ("1522849696084-818b29dfe210", (0, 0, 1, .93), 0, 3, .92, 0),
    "wisdom-tooth-xray-detail": ("1522849696084-818b29dfe210", (0, .3, .42, .97), 0, 3, .92, 0),
    "clear-aligner-in-hand": ("1695275857301-19e5a9995108", (0, .06, 1, .98), .75, 4, .96, 1),
    "dental-implant-model": ("1771442873035-474765b40ac6", (0, .08, 1, .92), .75, 5, .92, .6),
    "dental-study-models": ("1612736777093-461fb48101d7", (0, .22, 1, 1), .8, 3, .95, 0),
    "dental-instruments": ("1728102197400-0648e058fddd", (0, 0, 1, .9), .5, 4, .98, .4),
    "porcelain-veneer": ("1660737216881-095afd8fccec", (0, .2, 1, .66), .7, 2, .95, 0),
    "teeth-cleaning": ("1606811971618-4486d14f3f99", (0, 0, 1, 1), .72, 1, .86, 0),
    "gum-check-instruments": ("1606811856475-5e6fcdc6e509", (0, .16, 1, .8), .5, 4, .84, 0),
    "braces-model": ("1620775997427-9175928218d2", (.17, .06, .9, .98), .68, 4, .84, .5),
}
for name, (pid, c, sat, warm, gamma, sage) in JOBS.items():
    im = ImageOps.exif_transpose(Image.open(SRC / f"{pid}.jpg")).convert("RGB")
    w, h = im.size
    im = im.crop((int(c[0] * w), int(c[1] * h), int(c[2] * w), int(c[3] * h)))
    x = np.asarray(im).astype(np.float32) / 255
    lab = cv2.cvtColor(np.clip(x, 0, 1) ** gamma, cv2.COLOR_RGB2LAB)
    a, b = lab[..., 1] * sat, lab[..., 2] * sat
    blue = np.clip(-b / 14, 0, 1) * sage          # clinical blue gloves become a quiet sage
    chroma = np.hypot(a, b)
    a = a * (1 - blue) + (-chroma * .34) * blue
    b = b * (1 - blue) + (chroma * .30) * blue
    lab[..., 1], lab[..., 2] = a + warm * .15, b + warm
    x = np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2RGB), 0, 1)
    u8 = (x * 255).astype(np.uint8)
    if name == "clear-aligner-in-hand":  # the maker's logo and number etched on the tray must not appear
        mask = np.zeros(u8.shape[:2], np.uint8)
        mask[1012:1072, 1214:1298] = 255
        u8 = cv2.inpaint(u8, mask, 5, cv2.INPAINT_TELEA)
    if name == "gum-check-instruments":  # soften the maker's name engraved on the mirror handle
        hh, ww = u8.shape[:2]
        mask = np.zeros((hh, ww), np.float32)
        mask[int(.0 * hh):int(.17 * hh), int(.6 * ww):int(.95 * ww)] = 1
        mask = cv2.GaussianBlur(mask, (0, 0), 14)[..., None]
        u8 = (u8 * (1 - mask) + cv2.medianBlur(u8, 41) * mask).astype(np.uint8)
    Image.fromarray(u8).save(OUT / f"{name}.jpg", quality=90, subsampling=0)
    print(name, im.size)
