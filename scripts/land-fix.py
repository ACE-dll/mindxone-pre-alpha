"""Fix leftover flat backgrounds and the worst path seams."""
from pathlib import Path
import numpy as np
from PIL import Image

SRC = Path("/workspace/artifacts/imagine_images")
OUT = Path("/workspace/public/land/rebuild")
QA = Path("/workspace/screenshots/qa-land")

def find(prefix: str) -> Path:
    hits = sorted(SRC.glob(prefix + "*"))
    if not hits:
        raise SystemExit(prefix)
    return hits[0]

def key_flat(im: Image.Image, tol: float = 34) -> Image.Image:
    arr = np.array(im.convert("RGBA")).astype(np.float32)
    h, w = arr.shape[:2]
    samples = np.stack([arr[1, 1], arr[1, w - 2], arr[h - 2, 1], arr[h - 2, w - 2]])
    if float(samples[:, 3].mean()) < 40:
        return im
    if float(samples[:, :3].std(axis=0).max()) > 22:
        return im
    bg = samples[:, :3].mean(axis=0)
    dist = np.sqrt(((arr[:, :, :3] - bg) ** 2).sum(axis=2))
    if float((dist < tol).mean()) < 0.08:
        return im
    arr[:, :, 3] = np.where(dist < tol, 0, arr[:, :, 3])
    soft = (dist >= tol) & (dist < tol + 24)
    arr[:, :, 3] = np.where(soft, arr[:, :, 3] * ((dist - tol) / 24), arr[:, :, 3])
    # eat near-bg fringe
    for _ in range(3):
        a = arr[:, :, 3]
        trans = a < 24
        neigh = trans.copy()
        neigh[1:] |= trans[:-1]
        neigh[:-1] |= trans[1:]
        neigh[:, 1:] |= trans[:, :-1]
        neigh[:, :-1] |= trans[:, 1:]
        arr[:, :, 3] = np.where(neigh & (dist < tol + 18) & (a > 0), 0, a)
    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")
    box = out.getbbox()
    return out.crop(box) if box else out

def offset_seamless(im: Image.Image, band: int = 36) -> Image.Image:
    a = np.array(im.convert("RGB")).astype(np.float32)
    h, w, _ = a.shape
    b = np.roll(np.roll(a, h // 2, 0), w // 2, 1)
    xs = np.minimum(np.arange(w), np.arange(w)[::-1]).astype(np.float32)
    ys = np.minimum(np.arange(h), np.arange(h)[::-1]).astype(np.float32)
    mx = np.clip(xs / band, 0, 1)
    my = np.clip(ys / band, 0, 1)
    mask = np.minimum(mx[None, :], my[:, None])
    mask = mask * mask * (3 - 2 * mask)
    out = a * mask[:, :, None] + b * (1 - mask[:, :, None])
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))

def as_tile(path: Path) -> Image.Image:
    im = Image.open(path).convert("RGB")
    side = min(im.size)
    left = (im.width - side) // 2
    top = (im.height - side) // 2
    inset = int(side * 0.06)
    im = im.crop((left + inset, top + inset, left + side - inset, top + side - inset))
    im = im.resize((128, 128), Image.Resampling.LANCZOS)
    return offset_seamless(im, 34)

PATH = ["62e1568c", "eeeeb4e6", "f1e4e857", "248a92b8", "b7f05fe7", "020ac6b9", "04977a2c", "a17e1fe0", "7b3870d9"]

def main():
    fixed = []
    for kit in range(9):
        folder = OUT / str(kit)
        for png in folder.glob("*.png"):
            if png.stem in {"grass", "path", "water", "floor"}:
                continue
            im = Image.open(png)
            nxt = key_flat(im)
            if nxt.size != im.size or np.array(nxt)[:, :, 3].mean() < np.array(im.convert("RGBA"))[:, :, 3].mean() - 1:
                nxt.save(png)
                fixed.append(f"{kit}/{png.name}")
        tile = as_tile(find(PATH[kit]))
        tile.save(folder / "path.png")
    print("rekeyed", ", ".join(fixed) or "none")
    # show path 0
    QA.mkdir(parents=True, exist_ok=True)
    p = Image.open(OUT / "0" / "path.png").convert("RGB")
    sheet = Image.new("RGB", (256, 256))
    for dy in (0, 128):
        for dx in (0, 128):
            sheet.paste(p, (dx, dy))
    sheet.save(QA / "path0-fixed.png")

if __name__ == "__main__":
    main()
