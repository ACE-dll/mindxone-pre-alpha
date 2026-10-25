"""Compose land maps with collision dots so doors and arches can be checked."""
import json
from pathlib import Path
from PIL import Image, ImageDraw

TILE = 48
WORLD = json.load(open("/tmp/world.json"))
ROOT = Path("/workspace/public/land/rebuild")
OUT = Path("/workspace/screenshots/qa-land")

def load(kit: int, name: str) -> Image.Image:
    return Image.open(ROOT / str(kit) / f"{name}.png").convert("RGBA")

def prop_size(p, im):
    aspect = im.width / max(1, im.height)
    if p["layer"] == "ground":
        box_w = p["cw"] * TILE
        box_h = p["ch"] * TILE
        dw = box_w
        dh = dw / aspect
        if dh < box_h:
            dh = box_h
            dw = dh * aspect
        return dw, dh
    if p["kind"] == "fence":
        return TILE * 1.05, TILE * 0.82
    if p["kind"] == "arch":
        return p["cw"] * TILE, TILE * 2.35
    span_h = p["tall"] * TILE
    dh = span_h
    dw = dh * aspect
    span_w = p["cw"] * TILE * (1.28 if p["cw"] >= 3 else 1.16 if p["cw"] >= 2 else 1)
    if dw < span_w * 0.92:
        dw = span_w
        dh = dw / aspect
    return dw, dh

def render(zone: str, kit: int, night: bool = False) -> Image.Image:
    z = WORLD[zone]
    cols, rows = z["cols"], z["rows"]
    canvas = Image.new("RGBA", (cols * TILE, rows * TILE), (18, 16, 14, 255))
    tiles = {
        "g": load(kit, "grass").resize((TILE, TILE), Image.Resampling.NEAREST),
        "p": load(kit, "path").resize((TILE, TILE), Image.Resampling.NEAREST),
        "w": load(kit, "water").resize((TILE, TILE), Image.Resampling.NEAREST),
        ".": load(kit, "floor").resize((TILE, TILE), Image.Resampling.NEAREST),
    }
    for r, row in enumerate(z["grid"]):
        for c, ch in enumerate(row):
            if ch in tiles:
                canvas.paste(tiles[ch], (c * TILE, r * TILE))
    cache = {}

    def sprite(kind):
        if kind not in cache:
            cache[kind] = load(kit, kind if (ROOT / str(kit) / f"{kind}.png").exists() else "house")
        return cache[kind]

    placed = []
    for p in z["props"]:
        im = sprite(p["kind"])
        dw, dh = prop_size(p, im)
        cx = (p["c"] + p["cw"] / 2) * TILE
        foot = (p["r"] + p["ch"]) * TILE
        placed.append((p, im.resize((max(1, round(dw)), max(1, round(dh))), Image.Resampling.LANCZOS), dw, dh, cx, foot))
    for p, spr, dw, dh, cx, foot in placed:
        if p["layer"] == "ground":
            canvas.alpha_composite(spr, (round(cx - dw / 2), round(foot - dh)))
    layers = []
    for p, spr, dw, dh, cx, foot in placed:
        if p["layer"] == "ground":
            continue
        lift = 0 if p["kind"] == "arch" or "doorC" not in p else 0.62
        layers.append(((p["r"] + p["ch"] - lift) / rows, "prop", spr, dw, dh, cx, foot, p))
    heroes = []
    if zone == "town":
        heroes = [(7.5, 7.45), (8.2, 10.4)]
    for hx, hy in heroes:
        layers.append((hy / rows + 0.001, "hero", hx, hy))
    for folk in (z["night"] if night else z["day"]):
        layers.append((folk["y"] + 0.001, "folk", folk))
    layers.sort(key=lambda item: item[0])
    draw = ImageDraw.Draw(canvas)
    for item in layers:
        if item[1] == "prop":
            _, _, spr, dw, dh, cx, foot, p = item
            canvas.alpha_composite(spr, (round(cx - dw / 2), round(foot - dh)))
            if p.get("label"):
                draw.text((cx - 18, foot - dh * 0.62), p["label"], fill=(243, 226, 194, 255))
        elif item[1] == "hero":
            _, _, hx, hy = item
            px, py = hx * TILE, hy * TILE
            draw.ellipse([px - 8, py - 34, px + 8, py], fill=(10, 8, 14, 255))
            draw.ellipse([px - 5, py - 42, px + 5, py - 30], fill=(28, 22, 32, 255))
        else:
            folk = item[2]
            px, py = folk["x"] * cols * TILE, folk["y"] * rows * TILE
            rad = 7 * folk.get("scale", 1)
            draw.ellipse([px - rad, py - rad * 2.2, px + rad, py], fill=(80, 170, 255, 255))
    if night:
        shade = Image.new("RGBA", canvas.size, (6, 10, 28, 140))
        canvas = Image.alpha_composite(canvas, shade)
        draw = ImageDraw.Draw(canvas)
    blocked = {tuple(pair) for pair in z["blocked"]}
    for r in range(rows):
        for c in range(cols):
            if (c, r) in blocked:
                draw.ellipse([c * TILE + 18, r * TILE + 18, c * TILE + 28, r * TILE + 28], fill=(255, 48, 48, 210))
    for p in z["props"]:
        if "doorC" in p:
            c, r = p["doorC"], p["doorR"]
            draw.rectangle([c * TILE + 6, r * TILE + 6, (c + 1) * TILE - 6, (r + 1) * TILE - 6], outline=(255, 220, 60, 255), width=3)
    return canvas

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    jobs = [
        ("town", 2, False, "town-gray.png"),
        ("town", 0, False, "town-earth.png"),
        ("homes", 2, False, "homes-gray.png"),
        ("homes", 2, True, "homes-night.png"),
        ("sanctuary", 2, False, "sanctuary-gray.png"),
        ("pad", 2, False, "pad-gray.png"),
        ("house", 2, True, "house-night.png"),
        ("town", 4, False, "town-nordic.png"),
        ("town", 8, False, "town-red.png"),
    ]
    for zone, kit, night, name in jobs:
        im = render(zone, kit, night)
        im.convert("RGB").save(OUT / name, quality=90)
        print(name, im.size)

if __name__ == "__main__":
    main()
