"""Draws the line illustrations used where no accurate free photo exists.

Run: python scripts/draw-treatments.py   (standard library only)
"""
from math import atan2, cos, degrees, hypot, pi, sin
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src/assets/drawings"
OUT.mkdir(parents=True, exist_ok=True)
W, H = 900, 600
MIST, LINE, SAGE, TINT, IVORY, BRASS, WHITE = "#eef1ea", "#55634e", "#72826a", "#d5dfcc", "#fbfaf3", "#a8874f", "#ffffff"


def save(name, title, body, defs=""):
    (OUT / f"{name}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><title>{title}</title>'
        f'<defs>{defs}</defs><path fill="{MIST}" d="M0 0h{W}v{H}H0z"/>'
        f'<g fill="none" stroke="{LINE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>\n')


def curve(a, b, leg, n=600):
    """A dental arch seen from above: half an ellipse, then two short legs. Runs left back, front, right back."""
    pts = [(-a - leg * .06 * (1 - i / 60), leg * (1 - i / 60)) for i in range(60)]
    pts += [(-a * cos(pi * i / n), -b * sin(pi * i / n)) for i in range(n + 1)]
    pts += [(a + leg * .06 * i / 60, leg * i / 60) for i in range(1, 61)]
    return pts


def walk(pts):
    d = [0.0]
    for p, q in zip(pts, pts[1:]):
        d.append(d[-1] + hypot(q[0] - p[0], q[1] - p[1]))
    return d


def at(pts, d, s):
    i = min(range(len(d)), key=lambda k: abs(d[k] - s))
    p, q = pts[max(0, i - 6)], pts[min(len(pts) - 1, i + 6)]
    return pts[i], degrees(atan2(q[1] - p[1], q[0] - p[0]))


def arch(cx, cy, k, a, b, leg, side, flip=1, fill=IVORY):
    """side: (width, depth) in mm for each tooth from the middle to the back."""
    pts = curve(a, b, leg)
    d = walk(pts)
    mid, out = d[-1] / 2, []
    for sgn in (-1, 1):
        s = 0
        for w, dep in side:
            (x, y), ang = at(pts, d, mid + sgn * (s + w / 2))
            s += w + .25
            ww, dd, r = w * k, dep * k, min(w, dep) * k * .42
            groove = ""
            if w > 6.8 and dep >= 8.5:
                groove = f'<path stroke-width="1.8" stroke="{SAGE}" d="M{-ww*.24:.1f} 0H{ww*.24:.1f}' + (f'M{-ww*.08:.1f} {-dd*.2:.1f}V{dd*.2:.1f}' if w > 8 else '') + '"/>'
            out.append(f'<g transform="translate({cx + x*k:.1f} {cy + y*k*flip:.1f}) rotate({ang*flip:.1f})">'
                       f'<rect fill="{fill}" x="{-ww/2:.1f}" y="{-dd/2:.1f}" width="{ww:.1f}" height="{dd:.1f}" rx="{r:.1f}"/>{groove}</g>')
    return "".join(out)


def path(cx, cy, k, pts, flip=1, lo=0.0, hi=1.0):
    d = walk(pts)
    keep = [p for p, s in zip(pts, d) if lo * d[-1] <= s <= hi * d[-1]][::5]
    return "M" + "L".join(f"{cx + x*k:.1f} {cy + y*k*flip:.1f}" for x, y in keep)


ADULT = [(8.5, 6.6), (6.8, 6.2), (7.6, 7.6), (7, 9), (6.9, 9), (10.2, 11), (9.6, 11)]
MILK = [(6.6, 5), (5.3, 4.8), (6.7, 6), (7.2, 8.6), (8.6, 9.6)]

# Retainers: a fixed wire behind the front teeth, and a removable clear tray.
c = curve(25, 34, 16)
inner = curve(21.4, 29.6, 16)
tray = path(655, 345, 5.6, c)
save("retainers", "Retainers",
     arch(255, 345, 5.6, 25, 34, 16, ADULT)
     + f'<path stroke="{BRASS}" stroke-width="5" d="{path(255, 345, 5.6, inner, 1, .31, .69)}"/>'
     + f'<path stroke-width="75" d="{tray}"/><path stroke="#fff" stroke-width="69" d="{tray}"/>'
     + '<g stroke-width="2" opacity=".55">' + arch(655, 345, 5.6, 25, 34, 16, ADULT, fill="none") + "</g>")

# Night and sports guards: a slim clear one and a thicker, softer one.
t1, t2 = path(250, 340, 5.4, c), path(650, 345, 5.6, c)
save("night-and-sports-guards", "Night guard and sports guard",
     f'<path stroke-width="72" d="{t1}"/><path stroke="#fff" stroke-width="66" d="{t1}"/>'
     f'<path stroke="{TINT}" stroke-width="30" d="{t1}"/>'
     f'<path stroke-width="100" d="{t2}"/><path stroke="{SAGE}" stroke-width="94" d="{t2}"/>'
     f'<path stroke="{LINE}" stroke-width="54" d="{t2}"/><path stroke="#8d9c84" stroke-width="49" d="{t2}"/>'
     '<g stroke-width="2.2" opacity=".75">' + arch(650, 345, 5.6, 25, 34, 16, [(w, dd * .72) for w, dd in ADULT], fill="none") + "</g>")

# Children: all twenty milk teeth, and a small brush.
brush = (f'<g transform="translate(655 300) rotate(24)"><path fill="{SAGE}" d="M-26 -52c0-16 11-26 26-26s26 10 26 26c0 34-10 46-10 84 0 44 14 70 14 128 0 30-12 44-30 44s-30-14-30-44c0-58 14-84 14-128 0-38-10-50-10-84Z"/>'
         f'<path fill="{WHITE}" d="M-22 -170h44a8 8 0 0 1 8 8v66a22 22 0 0 1-22 22h-16a22 22 0 0 1-22-22v-66a8 8 0 0 1 8-8Z"/>'
         f'<path stroke="{BRASS}" stroke-width="4" d="M-15 -156v26M0 -156v26M15 -156v26M-15 -118v24M0 -118v24M15 -118v24"/>'
         f'<path stroke="#d5dfcc" stroke-width="5" d="M0 118v46"/></g>')
save("milk-teeth-and-small-brush", "A child's twenty milk teeth and a small toothbrush",
     arch(300, 268, 6.6, 19, 22, 5, MILK) + arch(300, 332, 6.6, 18, 21, 5, MILK, flip=-1) + brush)

# Whitening: a shade guide, from deeper to lighter natural shades.
shades = ["#dcc79c", "#e3d2ad", "#e9dbbd", "#eee3cb", "#f3ebd9", "#f8f3e7", "#fdfbf5"]
tabs = ""
for i, col in enumerate(shades):
    x = 156 + i * 98
    tabs += (f'<path stroke="{SAGE}" stroke-width="9" d="M{x} 196v66"/>'
             f'<path fill="{col}" d="M{x-31} 292c0-24 12-36 31-36s31 12 31 36c0 28 6 62 6 96 0 26-14 38-37 38s-37-12-37-38c0-34 6-68 6-96Z"/>'
             f'<path stroke="#fff" stroke-width="5" opacity=".75" d="M{x-17} 300c-1 24-5 44-6 70"/>')
save("tooth-shade-guide", "A tooth shade guide",
     f'<rect fill="{WHITE}" x="92" y="140" width="716" height="62" rx="31"/><path stroke="{BRASS}" d="M126 171h648"/>' + tabs)

# Fillings: a molar, its tooth-coloured filling, and the light that sets it.
defs = ('<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dfa8" stop-opacity=".95"/><stop offset="1" stop-color="#f6dfa8" stop-opacity=".25"/></linearGradient>')
save("tooth-coloured-filling", "A tooth-coloured filling being set with a light",
     f'<path fill="{IVORY}" d="M292 288c-6-48 26-80 66-74 26 4 36 18 62 18s36-14 62-18c40-6 72 26 66 74-4 36-20 60-26 100-8 54-8 142-40 142-30 0-24-96-62-96s-32 96-62 96c-32 0-32-88-40-142-6-40-22-64-26-100Z"/>'
     f'<path stroke="{SAGE}" stroke-width="2.4" d="M316 352c30 22 66 30 104 30s74-8 104-30"/>'
     f'<path stroke="none" fill="url(#g)" d="M398 158h44l34 78c-10 34-32 48-56 48s-46-14-56-48Z"/>'
     f'<path fill="#fffdf6" stroke="{BRASS}" d="M366 219c18 7 30 13 54 13s36-6 54-13c4 36-18 66-54 66s-58-30-54-66Z"/>'
     f'<path fill="{WHITE}" d="M396 158c-3-52 20-84 76-90l196-20c24-2 40 12 42 34s-12 38-36 40l-186 18c-28 3-42 8-44 18Z"/>'
     f'<path stroke="{SAGE}" stroke-width="2.400" d="M560 60l6 62"/><path fill="{SAGE}" d="M396 144h50v18h-50z"/>'.replace("2.400", "2.4"), defs)
