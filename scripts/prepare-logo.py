"""Builds the optimised site logos and favicon from the client's converted SVG.

The outlines are hers, unchanged. This only drops the anti-aliasing copies of each
shape, the stray specks inside the tooth and the jagged joins on its pale side.

Run: python scripts/prepare-logo.py   (needs numpy, pillow, opencv-python-headless)
"""
import re
from pathlib import Path
import numpy as np, cv2

ROOT = Path(__file__).resolve().parent.parent
src = (ROOT / "client-assets/brand/shvet-logo-sage.svg").read_text()
paths = [d for d in re.findall(r'<path[^>]* d="([^"]*)"', src)]


def subs(d):
    out = []
    for part in d.split("M"):
        n = list(map(float, re.findall(r"-?[\d.]+", part)))
        if len(n) >= 40:  # specks have far fewer points
            out.append(np.array(n).reshape(-1, 2))
    return out


def simplify(pts, tol=0.32):
    p = cv2.approxPolyDP(pts.astype(np.float32).reshape(-1, 1, 2), tol, True).reshape(-1, 2)
    return "M" + "L".join(f"{x:.1f} {y:.1f}".replace(".0", "") for x, y in p) + "Z"


soft, mid, solid = subs(paths[1]), subs(paths[2]), subs(paths[3])
box = lambda p: (p[:, 0].min(), p[:, 1].min(), p[:, 0].max(), p[:, 1].max())
tooth = max(soft, key=len)                                           # whole tooth ribbon
left = next(p for p in solid if box(p)[0] < 340 and box(p)[2] > 540 and box(p)[3] < 240)
letters = [p for p in mid if box(p)[1] > 200]                        # S H V E T and DENTAL
tick = next(p for p in letters if box(p)[0] > 390 and box(p)[2] > 630 and box(p)[1] < 215)

GRAD = ('<linearGradient id="r" gradientUnits="userSpaceOnUse" x1="640" y1="40" x2="590" y2="440">'
        '<stop offset=".45" stop-opacity=".66" stop-color="{c}"/><stop offset="1" stop-opacity=".5" stop-color="{c}"/></linearGradient>')


def logo(colour):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="47 33 926 501" fill="{colour}" fill-rule="evenodd">'
            + GRAD.format(c=colour)
            + f'<path fill="url(#r)" d="{simplify(tooth)}"/><path d="{simplify(left)}{"".join(map(simplify, letters))}"/></svg>')


out = ROOT / "src/assets/brand"
(out / "shvet-logo-sage.svg").write_text(logo("#72826A"))
(out / "shvet-logo-cream.svg").write_text(logo("#F7F7EC"))

# Favicon: tooth and tick only, slightly thickened so the fine strokes survive at 32px.
mark = f'<path d="{simplify(tooth, .8)}"/><path d="{simplify(tick, .8)}"/>'
(ROOT / "public/favicon.svg").write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="306 22 442 442"><style>g{fill:#55634E;stroke:#55634E}'
    '@media(prefers-color-scheme:dark){g{fill:#F7F7EC;stroke:#F7F7EC}}</style>'
    f'<g stroke-width="11" stroke-linejoin="round" fill-rule="evenodd">{mark}</g></svg>')
(out / "tick.svg").write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="394 200 250 256"><path fill="currentColor" d="{simplify(tick, .8)}"/></svg>')
