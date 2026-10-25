"""Chroma-key Land props and pack per-civilization tiles."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

SRC = Path("/workspace/artifacts/imagine_images")
OUT = Path("/workspace/public/land/rebuild")
QA = Path("/workspace/screenshots/qa-land")

def find(prefix: str) -> Path:
    hits = sorted(SRC.glob(prefix + "*.jpg")) + sorted(SRC.glob(prefix + "*.png"))
    if not hits:
        raise SystemExit(f"missing {prefix}")
    return hits[0]

GRASS = ["ced703a4", "28edb085", "1b1e5e5c", "42d6f6c0", "9fb0f668", "0d4bbaa6", "f4b76e7a", "ba474353", "ecbc1cc8"]
PATH = ["62e1568c", "eeeeb4e6", "f1e4e857", "248a92b8", "b7f05fe7", "020ac6b9", "04977a2c", "a17e1fe0", "7b3870d9"]
HOUSE = ["75e30b82", "8f940ccb", "32fe363c", "00129a8b", "8efb44ad", "c9a305f5", "4080175f", "def90cd5", "0e8d5837"]
HALL = ["17c9ec36", "0e72b8a7", "0bad254c", "cddc6099", "2e8d0834", "07c5c976", "a114a022", "9837dc52", "5d01c6d6"]
ARENA = ["e60c4c46", "4bdada9b", "0d2ed602", "ea46e58d", "518f1dcf", "cc08a1cc", "3034d28e", "6fc40886", "543065b6"]
LAB = ["d186c6f8", "f52f615b", "4bccf7d4", "423dea89", "dc58e07b", "f2598c97", "5f322844", "607ebdac", "cb3dccb9"]
ARCH = ["50d83f9b", "e4d1d7bf", "b96c9d3a", "81ea7597", "f845986f", "4bbb3362", "7ef3156d", "be0a9b5f", "d222c422"]
WATER = "4539ee3e"
COMMON = {
    "fence": "426ada53",
    "spire": "cb87c2e1",
    "bridge": "d8ec6b4f",
    "bed": "bff4c6ac",
    "couch": "17909419",
    "table": "7c76cd48",
    "sign": "99b88f19",
    "tree": "9edc72dc",
}
# identity, gold, steel, jungle, marble, amber, stone, blue, red
TINTS = [
    (1.00, 1.00, 1.00),
    (1.18, 0.96, 0.62),
    (0.72, 0.86, 1.00),
    (0.62, 1.08, 0.55),
    (1.05, 1.04, 1.12),
    (1.22, 0.78, 0.36),
    (0.80, 0.76, 0.70),
    (0.55, 0.78, 1.28),
    (1.28, 0.46, 0.40),
]

def chroma(im: Image.Image) -> Image.Image:
    im = im.convert("RGBA")
    arr = np.array(im).astype(np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    dist = np.sqrt((r - 255.0) ** 2 + g ** 2 + (b - 255.0) ** 2)
    pink = (r > 160) & (b > 140) & (g < 145) & ((r + b) * 0.5 - g > 50)
    alpha = arr[:, :, 3]
    alpha[(dist < 88) | pink] = 0
    soft = (dist >= 88) & (dist < 128) & (alpha > 0)
    alpha = np.where(soft, alpha * ((dist - 88) / 40), alpha)
    arr[:, :, 3] = alpha
    for _ in range(4):
        a = arr[:, :, 3]
        trans = a < 28
        neigh = trans.copy()
        neigh[1:] |= trans[:-1]
        neigh[:-1] |= trans[1:]
        neigh[:, 1:] |= trans[:, :-1]
        neigh[:, :-1] |= trans[:, 1:]
        spill = np.minimum(r, b) - g
        bad = neigh & (spill > 26) & (r > 125) & (b > 95) & (a > 0)
        arr[:, :, 3] = np.where(bad, 0, a)
    a = arr[:, :, 3]
    spill = np.clip(np.minimum(r, b) - g, 0, None)
    edge = (a > 0) & (spill > 16) & (r > 90) & (b > 70)
    arr[:, :, 0] = np.where(edge, np.clip(r - spill * 0.92, 0, 255), r)
    arr[:, :, 2] = np.where(edge, np.clip(b - spill * 0.92, 0, 255), b)
    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")
    box = out.getbbox()
    return out.crop(box) if box else out

def polish(im: Image.Image) -> Image.Image:
    arr = np.array(im.convert("RGBA")).astype(np.float32)
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
    spill = np.minimum(r, b) - g
    pink = (spill > 20) & (r > 110) & (b > 85)
    arr[:, :, 3] = np.where(pink & (a < 220), 0, a)
    edge = pink & (arr[:, :, 3] > 0)
    arr[:, :, 0] = np.where(edge, np.clip(r - spill, 0, 255), r)
    arr[:, :, 2] = np.where(edge, np.clip(b - spill, 0, 255), b)
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")

def fit(im: Image.Image, max_side: int) -> Image.Image:
    w, h = im.size
    scale = max_side / max(w, h)
    if scale >= 1:
        return im
    return im.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.Resampling.LANCZOS)

def tint(im: Image.Image, mul) -> Image.Image:
    arr = np.array(im).astype(np.float32)
    arr[:, :, 0] *= mul[0]
    arr[:, :, 1] *= mul[1]
    arr[:, :, 2] *= mul[2]
    np.clip(arr, 0, 255, out=arr)
    return Image.fromarray(arr.astype(np.uint8), im.mode)

def edge_error(im: Image.Image):
    a = np.array(im.convert("RGB")).astype(np.int16)
    lr = float(np.abs(a[:, 0] - a[:, -1]).mean())
    tb = float(np.abs(a[0, :] - a[-1, :]).mean())
    return lr, tb

def seam_fix(im: Image.Image, band: int = 18) -> Image.Image:
    a = np.array(im.convert("RGB")).astype(np.float32)
    h, w, _ = a.shape
    out = a.copy()
    for i in range(band):
        t = (i + 0.5) / band
        s = t * t * (3 - 2 * t)
        out[:, i] = a[:, i] * s + a[:, -1] * (1 - s)
        out[:, -1 - i] = a[:, -1 - i] * s + a[:, 0] * (1 - s)
        out[i, :] = out[i, :] * s + a[-1, :] * (1 - s)
        out[-1 - i, :] = out[-1 - i, :] * s + a[0, :] * (1 - s)
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))

def as_tile(path: Path) -> Image.Image:
    im = Image.open(path).convert("RGB")
    side = min(im.size)
    left = (im.width - side) // 2
    top = (im.height - side) // 2
    # inset a little so a vignette does not become the seam
    inset = int(side * 0.08)
    im = im.crop((left + inset, top + inset, left + side - inset, top + side - inset))
    im = im.resize((128, 128), Image.Resampling.LANCZOS)
    lr, tb = edge_error(im)
    if max(lr, tb) > 14:
        im = seam_fix(im)
    return im

def make_floor(mul) -> Image.Image:
    size = 128
    rng = np.random.default_rng(4)
    arr = np.zeros((size, size, 3), np.float32)
    for y in range(size):
        plank = y // 16
        for x in range(size):
            seam = (y % 16) < 2
            nail = (x + plank * 19) % 32 < 2 and 4 < (y % 16) < 12
            grain = ((x // 2 + plank) % 5) == 0
            if seam:
                col = (62, 42, 28)
            elif nail:
                col = (40, 28, 18)
            elif grain:
                col = (146, 108, 72)
            else:
                col = (124, 90, 60)
            noise = rng.integers(-6, 7)
            arr[y, x] = [max(0, min(255, c + noise)) for c in col]
    im = Image.fromarray(arr.astype(np.uint8), "RGB")
    return tint(im, mul)

def save_tile(im: Image.Image, path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "PNG")

def main():
    report = []
    tiles = {i: {} for i in range(9)}
    for i in range(9):
        tiles[i]["grass"] = as_tile(find(GRASS[i]))
        tiles[i]["path"] = as_tile(find(PATH[i]))
        tiles[i]["water"] = tint(as_tile(find(WATER)), TINTS[i])
        tiles[i]["floor"] = make_floor(TINTS[i])
        for name, lr, tb in (
            ("grass", *edge_error(tiles[i]["grass"])),
            ("path", *edge_error(tiles[i]["path"])),
            ("water", *edge_error(tiles[i]["water"])),
        ):
            report.append(f"kit {i} {name} seam L/R {lr:.1f} T/B {tb:.1f}")
        for name, prefix in (("house", HOUSE[i]), ("hall", HALL[i]), ("arena", ARENA[i]), ("lab", LAB[i]), ("arch", ARCH[i])):
            keyed = polish(fit(chroma(Image.open(find(prefix))), 420))
            tiles[i][name] = keyed
        for name, prefix in COMMON.items():
            keyed = polish(fit(chroma(Image.open(find(prefix))), 420))
            tiles[i][name] = tint(keyed, TINTS[i])
        folder = OUT / str(i)
        folder.mkdir(parents=True, exist_ok=True)
        for name, im in tiles[i].items():
            im.save(folder / f"{name}.png", "PNG")
        arch = tiles[i]["arch"]
        a = np.array(arch)
        cx, cy = arch.width // 2, int(arch.height * 0.55)
        sample = a[cy - 4 : cy + 4, cx - 4 : cx + 4, 3]
        report.append(f"kit {i} arch {arch.size} center alpha mean {float(sample.mean()):.1f}")
    QA.mkdir(parents=True, exist_ok=True)
    # 2x2 seam sheets
    sheet = Image.new("RGB", (128 * 4, 128 * 6), (0, 0, 0))
    for row, kit in enumerate((0, 2)):
        for col, name in enumerate(("grass", "path", "water")):
            tile = tiles[kit][name].convert("RGB")
            block = Image.new("RGB", (256, 256))
            for dy in (0, 128):
                for dx in (0, 128):
                    block.paste(tile, (dx, dy))
            sheet.paste(block.resize((128, 128), Image.Resampling.NEAREST), (col * 128, row * 128))
    sheet.save(QA / "seams.png")
    print("\n".join(report))

if __name__ == "__main__":
    main()
