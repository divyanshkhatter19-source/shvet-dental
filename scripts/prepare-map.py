"""Draws the small street map from OpenStreetMap data (ODbL, credited under the map).

Run: python scripts/prepare-map.py <overpass.json>
"""
import json, math, sys
from pathlib import Path
LAT, LON = 26.7930855, 75.854241
W, H, M = 960, 600, 1250          # pixels, pixels, metres across
s = W / M
kx, ky = 111320 * math.cos(math.radians(LAT)), 110950
pt = lambda p: ((p["lon"] - LON) * kx * s + W / 2, H / 2 - (p["lat"] - LAT) * ky * s)
layers = {"park": [], "small": [], "mid": [], "main": []}
for e in json.load(open(sys.argv[1]))["elements"]:
    g, t = e.get("geometry"), e.get("tags", {})
    if not g: continue
    pts = [pt(p) for p in g]
    if not any(-60 < x < W + 60 and -60 < y < H + 60 for x, y in pts): continue
    d = "M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in pts)
    kind = t.get("highway")
    if t.get("leisure") == "park": layers["park"].append(d + "Z")
    elif kind in ("secondary", "primary"): layers["main"].append(d)
    elif kind in ("tertiary", "unclassified"): layers["mid"].append(d)
    elif kind in ("residential", "service"): layers["small"].append(d)
j = "".join
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><path fill="#E6EBDF" d="M0 0h{W}v{H}H0z"/>'
       f'<path fill="#D3DDC9" d="{j(layers["park"])}"/><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">'
       f'<path stroke-width="7" d="{j(layers["small"])}"/><path stroke-width="13" d="{j(layers["mid"])}"/><path stroke-width="19" d="{j(layers["main"])}"/></g></svg>')
out = Path(__file__).resolve().parent.parent / "src/assets/map/jagatpura-streets.svg"
out.write_text(svg); print(len(svg), {k: len(v) for k, v in layers.items()})
