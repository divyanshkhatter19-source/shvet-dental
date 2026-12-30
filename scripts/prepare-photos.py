"""Crops, colour-corrects and tidies the client's clinic photos into src/assets/clinic.

Only walls, marks, stickers and reflections are retouched. Portraits get one global
colour correction and a crop, nothing else. Output files carry no EXIF or location data.

Run: python scripts/prepare-photos.py   (needs numpy, pillow, opencv-python-headless)
"""
from pathlib import Path
import numpy as np, cv2
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "client-assets/clinic-photos", ROOT / "src/assets/clinic"
OUT.mkdir(parents=True, exist_ok=True)


def load(name):
    return np.asarray(Image.open(SRC / f"{name}.jpg").convert("RGB")).astype(np.float32) / 255


def balance(im, patch, target=(1.0, .975, .94), strength=.9):
    """Scale the channels so that a wall patch (x0,y0,x1,y1) becomes warm off-white."""
    x0, y0, x1, y1 = patch
    lin = im ** 2.2
    m = np.median(lin[y0:y1, x0:x1].reshape(-1, 3), axis=0)
    t = np.array(target) ** 2.2
    gain = (t / m); gain /= gain.mean() if gain.mean() > 0 else 1
    gain = 1 + (gain - 1) * strength
    return np.clip(lin * gain, 0, 1) ** (1 / 2.2)


def decast(im, pink=.5, yellow=.75, glow=0):
    """Calm the leftover pink and orange cast from the tent. Greens are left alone. Rooms only."""
    lab = cv2.cvtColor(im.astype(np.float32), cv2.COLOR_RGB2LAB)
    a, b = lab[..., 1], lab[..., 2]
    lab[..., 1] = np.where(a > 0, a * pink, a)
    lab[..., 2] = np.where(b > 0, b * yellow, b * .6)
    a, b = lab[..., 1].copy(), lab[..., 2].copy()
    # The desk laminate is sage, not teal; the arch light is warm, not green.
    lab[..., 2] += np.clip((-a - 1) / 4, 0, 1) * np.clip((6 - b) / 6, 0, 1) * 7
    lab[..., 1] += np.clip((b - 9) / 14, 0, 1) * np.clip((3 - a) / 5, 0, 1) * np.clip((lab[..., 0] - 45) / 25, 0, 1) * glow
    return np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2RGB), 0, 1)


def sage_desk(im, amount=1.0):
    """The camera turned the sage desk laminate blue-grey. Bring it back; pale ledges go neutral."""
    lab = cv2.cvtColor(im.astype(np.float32), cv2.COLOR_RGB2LAB)
    L, a, b = lab[..., 0], lab[..., 1].copy(), lab[..., 2].copy()
    soft = lambda x: cv2.GaussianBlur(np.clip(x, 0, 1), (0, 0), 3)
    cool = soft((3.5 - b) / 3)
    desk = cool * soft((79 - L) / 6) * soft((L - 25) / 10) * soft((14 - np.hypot(a, b)) / 5) * amount
    pale = cool * soft((L - 74) / 6) * amount
    lab[..., 1] = a - 5.5 * desk - np.maximum(a, 0) * .6 * pale
    lab[..., 2] = b + 7.5 * desk + (np.maximum(-b, 0) + 1.5) * pale
    return np.clip(cv2.cvtColor(lab, cv2.COLOR_LAB2RGB), 0, 1)


def lift(im, gamma=.88, white=.98):
    return np.clip(im / white, 0, 1) ** gamma


def heal(im, boxes, radius=9):
    """Fill small marks on plain surfaces from their surroundings."""
    u8 = (im * 255).astype(np.uint8)
    for x0, y0, x1, y1 in boxes:
        pad = 60
        X0, Y0, X1, Y1 = max(0, x0 - pad), max(0, y0 - pad), x1 + pad, y1 + pad
        tile = u8[Y0:Y1, X0:X1].copy()
        mask = np.zeros(tile.shape[:2], np.uint8)
        mask[y0 - Y0:y1 - Y0, x0 - X0:x1 - X0] = 255
        filled = cv2.inpaint(tile, mask, radius, cv2.INPAINT_TELEA)
        noise = np.random.default_rng(1).normal(0, 1.2, tile.shape)
        soft = cv2.GaussianBlur(mask.astype(np.float32) / 255, (0, 0), 4)[..., None]
        blur = cv2.GaussianBlur(filled, (0, 0), 6) + noise
        u8[Y0:Y1, X0:X1] = np.clip(tile * (1 - soft) + blur * soft, 0, 255)
    return u8.astype(np.float32) / 255


def save(im, name, crop, width):
    x0, y0, x1, y1 = crop
    out = Image.fromarray((np.clip(im[y0:y1, x0:x1], 0, 1) * 255).astype(np.uint8))
    if out.width > width:
        out = out.resize((width, round(out.height * width / out.width)), Image.LANCZOS)
    out.save(OUT / f"{name}.jpg", quality=92, subsampling=0)
    print(name, out.size)


# Reception, wide. Crop starts below the AC. Marks are healed, the mirror's opening-day reflection is muted.
im = load("reception-wide-DSC_7410")
# Bare wall above the logo: carry the clean wall colour up over the filler marks and the AC's shadow.
x0, x1, y1 = 1566, 2990, 284
clean = cv2.GaussianBlur(im[y1 - 2:y1 + 9, x0:x1].mean(axis=0, keepdims=True), (0, 0), 18, borderType=cv2.BORDER_REPLICATE)
fade = np.zeros(im.shape[:2], np.float32)
fade[:y1 - 4, x0 + 14:x1 - 60] = 1
fade = cv2.GaussianBlur(fade, (0, 0), 7)[..., None]
wall = im.copy()
wall[:y1 + 24, x0:x1] = clean + np.random.default_rng(1).normal(0, .004, (y1 + 24, x1 - x0, 1))
im = im * (1 - fade) + wall * fade
mirror = np.zeros(im.shape[:2], np.uint8)
poly = np.array([[470,130],[560,95],[680,110],[690,170],[665,230],[720,340],[755,420],[715,500],[750,600],[775,700],[745,790],
                 [712,880],[712,1030],[455,1000],[445,860],[400,700],[440,600],[510,500],[448,390],[510,290]]) * 1.3577
cv2.fillPoly(mirror, [poly.astype(np.int32)], 255)
m = cv2.GaussianBlur(mirror.astype(np.float32) / 255, (0, 0), 5)[..., None]
im = decast(balance(im, (1200, 350, 1500, 900)), .5, .78)
hsv = cv2.cvtColor(im, cv2.COLOR_RGB2HSV)
green = ((hsv[..., 0] > 62) & (hsv[..., 0] < 170)).astype(np.float32)[..., None]
green *= (hsv[..., 2:3] < .72)
green[:1040] = 0  # only the real plant at the bottom keeps its colour
grey = im.mean(axis=2, keepdims=True) * np.array([1.0, .985, .955])
quiet = grey * .8 + im * .2
im = im * (1 - m * (1 - green)) + quiet * m * (1 - green)
im = lift(im, .84)
save(im, "reception-sofa-mirror", (60, 142, 3200, 2129), 2800)

# Reception, tall: sofa, desk and the glowing arch behind. Cropped away from AC, ceiling and garlands.
im = load("reception-tall-DSC_7408")
im = heal(im, [(668, 1060, 860, 1168)])
im = lift(decast(balance(im, (380, 1420, 800, 1560)), .5, .8, 7), .88)
im = sage_desk(im, .8)
save(im, "reception-to-consultation-room", (0, 1100, 1880, 2920), 1600)

im = load("reception-desk-DSC_7411")
im = lift(decast(balance(im, (1000, 900, 1300, 1150), strength=.8), .45, .8), .8)
im = sage_desk(im)
save(im, "reception-desk", (215, 860, 1500, 2900), 1300)

im = load("consultation-desk-wide-DSC_7418")
im = lift(decast(balance(im, (2750, 900, 3000, 1500), strength=.9), .4, .85, 7), .54)
save(im, "consultation-desk", (1530, 0, 3080, 2050), 1500)

im = load("consultation-room-tall-DSC_7414")
im = lift(decast(balance(im, (1000, 1300, 1100, 1700), strength=.6), .6, .85, 6), .74)
save(im, "consultation-room", (1015, 906, 1900, 1962), 885)

im = load("treatment-room-DSC_7399")
im = lift(decast(balance(im, (900, 280, 1200, 370)), .5, .85), .72)
save(im, "treatment-room", (676, 312, 1790, 1240), 1114)

im = load("dental-chair-DSC_7397")
im = lift(decast(balance(im, (400, 1080, 600, 1130), strength=.6), .5, .85), .88)
save(im, "dental-chair", (40, 475, 1330, 1870), 1290)

# X-ray unit only. The supplier's sticker is healed because it carries a slogan the site cannot repeat.
im = load("xray-unit-DSC_7396")
im = heal(im, [(792, 1088, 962, 1158)])
im = lift(decast(balance(im, (300, 300, 650, 800)), .45, .8), .86)
box = im[1290:1700, 0:300]  # the bright green dispenser beside it goes neutral
im[1290:1700, 0:300] = box.mean(axis=2, keepdims=True) * np.array([1, .985, .96])
save(im, "xray-unit", (195, 775, 1240, 1700), 1045)

# Portraits: one global correction, then a crop to the arch. No retouching.
for n, crop in (("7803", (606, 228, 1846, 2432)), ("7804", (530, 162, 1808, 2440))):
    im = load(f"dr-suhani-portrait-DSC_{n}")
    im = balance(im, (1950, 1300, 2100, 2300) if n == "7803" else (1900, 1300, 2100, 2300), strength=.8)
    save(im, f"dr-suhani-singhal-{n}", crop, 1200)
