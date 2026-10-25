#!/usr/bin/env python3
"""Build precise water masks and dry gathering spots from painted land plates."""
from PIL import Image, ImageDraw
import json, os, collections

ROOT = "/workspace/public/land"
OUT = "/workspace/public/land/water"
QA = "/workspace/screenshots/masks"

def blue_score(r, g, b):
    return (b - r) + 0.35 * (b - g)

def seed_px(r, g, b, cut):
    # Violet flora: red channel is part of the flower, not the pond.
    if r > 78 and b > 70 and g + 14 < b and g + 8 < r:
        return False
    if b < 26 or b < r + 12:
        return False
    if g + 10 < r and r > 40:
        return False
    score = blue_score(r, g, b)
    if score < cut:
        return False
    # Bright teal / azure, or navy that is actually bluer than the grass shadows.
    if b > 88 and r < 78:
        return True
    if r <= 58 and g <= b - 8 and b <= 100 and b >= r + 16:
        return True
    return False

def path_px(r, g, b):
    mx, mn = max(r, g, b), min(r, g, b)
    if 95 <= r <= 250 and 70 <= g <= 230 and b <= r - 22 and g > b + 12 and r - g < 85 and g - b > 18:
        return True
    if mx > 158 and mx - mn < 38 and r > 145 and g > 135 and b > 112:
        return True
    return False

def veg_px(r, g, b):
    if g > 70 and g > r + 14 and g > b + 10:
        return True
    if r > 70 and b > 75 and g + 18 < min(r, b) and max(r, g, b) > 90:
        return True
    return False

def build_mask(im):
    w, h = im.size
    sw, sh = w // 2, h // 2
    small = im.resize((sw, sh), Image.Resampling.BOX)
    px = small.load()
    src = [[px[x, y] for x in range(sw)] for y in range(sh)]
    scores = []
    for y in range(0, sh, 3):
        row = src[y]
        for x in range(0, sw, 3):
            scores.append(blue_score(*row[x]))
    scores.sort()
    p99 = scores[int(len(scores) * 0.99)]
    cut = max(24.0, p99 * 0.60)
    m = [[1 if seed_px(*src[y][x], cut) else 0 for x in range(sw)] for y in range(sh)]

    def dilate(srcm, rad):
        dst = [[0] * sw for _ in range(sh)]
        for y in range(sh):
            row = srcm[y]
            for x in range(sw):
                if not row[x]:
                    continue
                y0, y1 = max(0, y - rad), min(sh, y + rad + 1)
                x0, x1 = max(0, x - rad), min(sw, x + rad + 1)
                for yy in range(y0, y1):
                    drow = dst[yy]
                    for xx in range(x0, x1):
                        drow[xx] = 1
        return dst

    def erode(srcm, rad):
        dst = [[0] * sw for _ in range(sh)]
        for y in range(rad, sh - rad):
            for x in range(rad, sw - rad):
                ok = 1
                for yy in range(y - rad, y + rad + 1):
                    row = srcm[yy]
                    for xx in range(x - rad, x + rad + 1):
                        if not row[xx]:
                            ok = 0
                            break
                    if not ok:
                        break
                dst[y][x] = ok
        return dst

    closed = erode(dilate(m, 3), 3)
    # Dark pond centers (ember / stone) are neutral-black inside a bright rim.
    grown = [row[:] for row in closed]
    stack = [(x, y) for y in range(sh) for x in range(sw) if closed[y][x]]
    while stack:
        x, y = stack.pop()
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if nx < 0 or ny < 0 or nx >= sw or ny >= sh or grown[ny][nx]:
                continue
            R, G, B = src[ny][nx]
            mx = max(R, G, B)
            if mx <= 46 and R < B + 20 and G < B + 16 and R < 70 and not path_px(R, G, B) and not veg_px(R, G, B):
                grown[ny][nx] = 1
                stack.append((nx, ny))
    closed = grown
    # Fill holes (reeds, lily gaps) not connected to the border.
    seen = [[0] * sw for _ in range(sh)]
    stack = []
    for x in range(sw):
        stack.append((x, 0)); stack.append((x, sh - 1))
    for y in range(sh):
        stack.append((0, y)); stack.append((sw - 1, y))
    while stack:
        x, y = stack.pop()
        if x < 0 or y < 0 or x >= sw or y >= sh or seen[y][x] or closed[y][x]:
            continue
        seen[y][x] = 1
        stack.append((x + 1, y)); stack.append((x - 1, y)); stack.append((x, y + 1)); stack.append((x, y - 1))
    holes = []
    hid = [[0] * sw for _ in range(sh)]
    cur = 0
    for y in range(sh):
        for x in range(sw):
            if closed[y][x] or seen[y][x] or hid[y][x]:
                continue
            cur += 1
            stack = [(x, y)]
            hid[y][x] = cur
            cells = []
            while stack:
                cx, cy = stack.pop()
                cells.append((cx, cy))
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = cx + dx, cy + dy
                    if 0 <= nx < sw and 0 <= ny < sh and not closed[ny][nx] and not seen[ny][nx] and not hid[ny][nx]:
                        hid[ny][nx] = cur
                        stack.append((nx, ny))
            if len(cells) <= 4500:
                holes.extend(cells)
    for x, y in holes:
        closed[y][x] = 1
    # Drop specks. Real ponds are large; glowing flowers are not.
    seen = [[0] * sw for _ in range(sh)]
    keep = [[0] * sw for _ in range(sh)]
    min_n = 900  # 2px cells; ~3600 source px, a bit over one tile
    for y in range(sh):
        for x in range(sw):
            if not closed[y][x] or seen[y][x]:
                continue
            stack = [(x, y)]
            seen[y][x] = 1
            cells = []
            while stack:
                cx, cy = stack.pop()
                cells.append((cx, cy))
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = cx + dx, cy + dy
                    if 0 <= nx < sw and 0 <= ny < sh and closed[ny][nx] and not seen[ny][nx]:
                        seen[ny][nx] = 1
                        stack.append((nx, ny))
            if len(cells) >= min_n:
                for cx, cy in cells:
                    keep[cy][cx] = 1
    # A leak across a dark map touches the border and is huge. Real ponds sit inland.
    # Vivid ocean (the beach) is allowed to touch the border.
    seen = [[0] * sw for _ in range(sh)]
    area = sw * sh
    for y in range(sh):
        for x in range(sw):
            if not keep[y][x] or seen[y][x]:
                continue
            stack = [(x, y)]
            seen[y][x] = 1
            cells = []
            touch = False
            sr = sg = sb = 0
            while stack:
                cx, cy = stack.pop()
                cells.append((cx, cy))
                if cx == 0 or cy == 0 or cx == sw - 1 or cy == sh - 1:
                    touch = True
                R, G, B = src[cy][cx]
                sr += R; sg += G; sb += B
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = cx + dx, cy + dy
                    if 0 <= nx < sw and 0 <= ny < sh and keep[ny][nx] and not seen[ny][nx]:
                        seen[ny][nx] = 1
                        stack.append((nx, ny))
            n = len(cells)
            dark = sb / n < sr / n + 28
            huge = n > area * 0.30 and dark
            edge = touch and n > area * 0.20 and dark
            if huge or edge:
                for cx, cy in cells:
                    keep[cy][cx] = 0
    # Give the path back. A road pixel stays walkable; water painted over a road is not path-colored.
    for y in range(sh):
        for x in range(sw):
            if keep[y][x] and path_px(*src[y][x]):
                keep[y][x] = 0
    return keep, src

def clear_gates(keep, grid):
    sh, sw = len(keep), len(keep[0])
    rows, cols = len(grid), len(grid[0])
    tw, th = sw / cols, sh / rows
    for r in range(rows):
        for c in range(cols):
            border = r == 0 or r == rows - 1 or c == 0 or c == cols - 1
            if not border or grid[r][c] != "p":
                continue
            cells = [(c, r)]
            if r == 0 and r + 1 < rows:
                cells.append((c, r + 1))
            elif r == rows - 1 and r - 1 >= 0:
                cells.append((c, r - 1))
            elif c == 0 and c + 1 < cols:
                cells.append((c + 1, r))
            elif c == cols - 1 and c - 1 >= 0:
                cells.append((c - 1, r))
            for cc, rr in cells:
                if grid[rr][cc] == "#":
                    continue
                x0, x1 = int(cc * tw), int((cc + 1) * tw)
                y0, y1 = int(rr * th), int((rr + 1) * th)
                for y in range(max(0, y0), min(sh, y1)):
                    row = keep[y]
                    for x in range(max(0, x0), min(sw, x1)):
                        row[x] = 0

def save_mask(keep, path):
    sh, sw = len(keep), len(keep[0])
    im = Image.new("L", (sw, sh), 0)
    px = im.load()
    for y in range(sh):
        for x in range(sw):
            if keep[y][x]:
                px[x, y] = 255
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path)

def tile_stats(keep, src, cols, rows):
    sh, sw = len(keep), len(keep[0])
    tw, th = sw / cols, sh / rows
    stats = []
    for r in range(rows):
        row = []
        for c in range(cols):
            x0, x1 = int(c * tw), int((c + 1) * tw)
            y0, y1 = int(r * th), int((r + 1) * th)
            n = water = path = veg = purp = 0
            rv = gv = bv = 0
            rs = []
            for y in range(y0, y1, 2):
                for x in range(x0, x1, 2):
                    R, G, B = src[y][x]
                    n += 1
                    rv += R; gv += G; bv += B
                    if keep[y][x]:
                        water += 1
                    if path_px(R, G, B):
                        path += 1
                    if veg_px(R, G, B):
                        veg += 1
                    if R > 70 and B > 75 and G + 16 < min(R, B):
                        purp += 1
                    rs.append(R)
            mean = rv / max(1, n)
            var = sum((v - mean) ** 2 for v in rs) / max(1, n)
            row.append({
                "w": water / n,
                "p": path / n,
                "v": veg / n,
                "u": purp / n,
                "var": var,
            })
        stats.append(row)
    return stats

# zone grids (rows) just for # walls — duplicated lightly from land-world
GRIDS = {}

def load_grids():
    # import via a tiny parse of the TS file's template strings is fragile.
    # Hardcode dimensions; walls come from reading the same templates by exec of extracted arrays.
    pass

# Pull grids by evaluating the const blocks. Safer: duplicate the wall test by importing metrics through a JSON dump.
# We'll parse the template literals named TOWN, HOMES, etc.

def parse_grids():
    text = open("/workspace/src/game/land-world.ts").read()
    names = ["TOWN","HOMES","PAD","SANCTUARY","GROUNDS","FIELDS","MEADOW","BEACH","CAVE","CRYSTAL","STALAG","TEMPLE","STATION"]
    zones = {"TOWN":"town","HOMES":"homes","PAD":"pad","SANCTUARY":"sanctuary","GROUNDS":"grounds","FIELDS":"fields","MEADOW":"meadow","BEACH":"beach","CAVE":"cave","CRYSTAL":"crystal","STALAG":"stalag","TEMPLE":"temple","STATION":"station"}
    for name in names:
        i = text.find(f"const {name} = `")
        if i < 0:
            raise SystemExit(name)
        j = text.find("`", i + len(name) + 10)
        raw = text[i + len(f"const {name} = `"):j]
        rows = [ln for ln in raw.strip("\n").split("\n")]
        GRIDS[zones[name]] = rows

BUILDINGS = {
    "town": [(1,1,4,4),(18,1,4,4),(9,2,4,1),(22,12,1,1)],
    "grounds": [(16,1,7,5)],
    "homes": [(2,1,4,4),(16,3,4,4),(10,9,4,4),(15,9,4,4)],
    "pad": [(4,11,1,1),(19,11,1,1)],
    "sanctuary": [(9,10,4,1)],
}

DOORS = {
    "town": [(2,4),(19,4)],
    "grounds": [(19,5)],
    "homes": [(3,4),(17,6),(11,12),(16,12)],
    "sanctuary": [(10,10),(11,10)],
}

def forbidden(zone, c, r, grid):
    rows, cols = len(grid), len(grid[0])
    if c < 0 or r < 0 or c >= cols or r >= rows:
        return True
    if grid[r][c] == "#":
        return True
    for bc, br, bw, bh in BUILDINGS.get(zone, []):
        if bc - 0 <= c < bc + bw and br - 0 <= r < br + bh:
            return True
    for dc, dr in DOORS.get(zone, []):
        if abs(c - dc) + abs(r - dr) <= 1:
            return True
    return False

def adjacent_path(stats, c, r, grid=None):
    rows, cols = len(stats), len(stats[0])
    for dc, dr in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nc, nr = c + dc, r + dr
        if not (0 <= nc < cols and 0 <= nr < rows):
            continue
        if stats[nr][nc]["p"] > 0.42:
            return True
        if grid is not None and grid[nr][nc] == "p":
            return True
    return False

def open_ground(st):
    return st["w"] < 0.06 and st["v"] < 0.22 and st["var"] < 900 and st["p"] < 0.55

def lamp_score(stats, grid, c, r, allow_road):
    st = stats[r][c]
    if st["w"] > 0.05 or st["u"] > 0.22 or st["var"] > 2200:
        return None
    roadish = grid[r][c] == "p" or st["p"] > 0.45
    if not adjacent_path(stats, c, r, grid) and not roadish:
        return None
    if not allow_road and roadish:
        return None
    verge = 1.8 if not roadish else 0.15
    return (1 - st["u"]) * 2 + (1 - min(1, st["var"] / 2200)) + verge - st["w"] * 3

def pick_lamps(zone, stats, grid, count, min_dist):
    rows, cols = len(stats), len(stats[0])
    gw = 3 if count >= 5 else 2
    gh = 2 if rows >= 12 else 1
    picked = []
    def consider(allow_road):
        for gy in range(gh):
            for gx in range(gw):
                if len(picked) >= count:
                    return
                x0, x1 = max(1, gx * cols // gw), min(cols - 1, (gx + 1) * cols // gw)
                y0, y1 = max(1, gy * rows // gh), min(rows - 1, (gy + 1) * rows // gh)
                best = None
                for r in range(y0, y1):
                    for c in range(x0, x1):
                        if r <= 1 or c <= 1 or r >= rows - 2 or c >= cols - 2:
                            continue
                        if forbidden(zone, c, r, grid):
                            continue
                        if any(abs(c - pc) + abs(r - pr) < min_dist for pc, pr in picked):
                            continue
                        score = lamp_score(stats, grid, c, r, allow_road)
                        if score is None:
                            continue
                        if best is None or score > best[0]:
                            best = (score, c, r)
                if best and best[0] > 1.3:
                    picked.append((best[1], best[2]))
    consider(False)
    if len(picked) < count:
        consider(True)
    return picked[:count]

def region_ok(stats, grid, zone, c, r, cw, ch, loose=False):
    rows, cols = len(stats), len(stats[0])
    margin = 2 if loose else 3
    u_max = 0.4 if loose else 0.16
    var_max = 2800 if loose else 1600
    p_max = 0.42 if loose else 0.22
    if c < margin or r < margin or c + cw >= cols - margin or r + ch >= rows - margin:
        return False
    for yy in range(r, r + ch):
        for xx in range(c, c + cw):
            if forbidden(zone, xx, yy, grid):
                return False
            if grid[yy][xx] == "p":
                return False
            st = stats[yy][xx]
            if st["w"] > 0.06 or st["u"] > u_max or st["var"] > var_max or st["p"] > p_max:
                return False
    touch = False
    for yy in range(r - 1, r + ch + 1):
        for xx in range(c - 1, c + cw + 1):
            if 0 <= xx < cols and 0 <= yy < rows and (grid[yy][xx] == "p" or stats[yy][xx]["p"] > 0.45):
                touch = True
    return touch

def pick_clearing(zone, stats, grid, cw, ch, loose=False):
    rows, cols = len(stats), len(stats[0])
    best = None
    for r in range(rows):
        for c in range(cols):
            if not region_ok(stats, grid, zone, c, r, cw, ch, loose):
                continue
            # score: lower veg, closer path, not on map edge
            veg = sum(stats[yy][xx]["v"] for yy in range(r, r+ch) for xx in range(c, c+cw))
            path_near = 0
            for yy in range(r - 1, r + ch + 1):
                for xx in range(c - 1, c + cw + 1):
                    if 0 <= xx < cols and 0 <= yy < rows:
                        path_near = max(path_near, stats[yy][xx]["p"])
            score = path_near * 3 - veg * 4
            if best is None or score > best[0]:
                best = (score, c, r)
    return None if best is None else (best[1], best[2])

def dry_tile(stats, grid, zone, c, r):
    rows, cols = len(stats), len(stats[0])
    if c < 0 or r < 0 or c >= cols or r >= rows:
        return False
    if forbidden(zone, c, r, grid):
        return False
    st = stats[r][c]
    return st["w"] < 0.08 and st["u"] < 0.28 and st["var"] < 2400

def attach_folk(rec, stats, grid, zone):
    if rec.get("picnic"):
        c, r = rec["picnic"]
        folk = []
        if dry_tile(stats, grid, zone, c, r):
            folk.append([c, r, 2, "sit"])
        if dry_tile(stats, grid, zone, c + 1, r):
            folk.append([c + 1, r, 1, "sit"])
        for sc, sr, face in ((c - 1, r, 2), (c + 2, r, 1), (c, r - 1, 0), (c + 1, r - 1, 0), (c, r + 1, 3), (c + 1, r + 1, 3)):
            if dry_tile(stats, grid, zone, sc, sr):
                folk.append([sc, sr, face, "stand"])
                break
        rec["picnicFolk"] = folk
    if rec.get("fire"):
        c, r = rec["fire"]
        folk = []
        seats = ((c - 1, r, 2), (c + 1, r, 1), (c, r + 1, 3), (c - 1, r + 1, 2), (c + 1, r + 1, 1))
        for sc, sr, face in seats:
            if dry_tile(stats, grid, zone, sc, sr) and len([f for f in folk if f[3] == "sit"]) < 2:
                folk.append([sc, sr, face, "sit"])
        for sc, sr, face in ((c, r - 1, 0), (c - 1, r - 1, 2), (c + 1, r - 1, 1), (c + 2, r, 1)):
            if dry_tile(stats, grid, zone, sc, sr) and not any(f[0] == sc and f[1] == sr for f in folk):
                folk.append([sc, sr, face, "stand"])
                break
        rec["fireFolk"] = folk

def main():
    parse_grids()
    os.makedirs(QA, exist_ok=True)
    jobs = []
    for kit in range(9):
        for zone in ("town", "grounds", "homes", "pad", "sanctuary"):
            jobs.append((f"{ROOT}/plates/{kit}/{zone}.png", f"{OUT}/{kit}/{zone}.png", zone, kit))
    for zone, file in (("beach","beach"),("meadow","meadow"),("fields","fields"),("fields","fieldsx")):
        jobs.append((f"{ROOT}/wild/{file}.png", f"{OUT}/wild/{file}.png", zone, 0 if file != "fieldsx" else 2))

    layouts = {str(k): {} for k in range(9)}
    previews = []
    for src, dest, zone, kit in jobs:
        im = Image.open(src).convert("RGB")
        keep, small = build_mask(im)
        clear_gates(keep, GRIDS[zone])
        save_mask(keep, dest)
        grid = GRIDS[zone]
        cols, rows = len(grid[0]), len(grid)
        stats = tile_stats(keep, small, cols, rows)
        water_tiles = sum(1 for r in range(rows) for c in range(cols) if stats[r][c]["w"] > 0.45)
        print(f"{dest.split('water/')[-1]:22} waterTiles~{water_tiles:3}")
        # preview
        sh, sw = len(keep), len(keep[0])
        vis = Image.new("RGB", (sw, sh))
        vp = vis.load()
        for y in range(sh):
            for x in range(sw):
                R, G, B = small[y][x]
                if keep[y][x]:
                    vp[x, y] = (30, 80, 255)
                else:
                    vp[x, y] = (R, G, B)
        key = f"{kit}:{zone}:{os.path.basename(dest)}"
        previews.append((key, vis, stats, zone, kit, os.path.basename(dest)))

        rec = layouts[str(kit)].setdefault(zone if "fieldsx" not in dest else "fieldsx", {})
        if zone in ("town", "grounds", "homes", "pad", "sanctuary"):
            n = {"town": 5, "grounds": 4, "homes": 4, "pad": 3, "sanctuary": 3}[zone]
            rec["lamps"] = pick_lamps(zone, stats, grid, n, 4)
        if zone == "town":
            spot = pick_clearing(zone, stats, grid, 2, 1) or pick_clearing(zone, stats, grid, 2, 1, True)
            rec["picnic"] = spot
        if zone == "grounds":
            spot = pick_clearing(zone, stats, grid, 1, 1) or pick_clearing(zone, stats, grid, 1, 1, True)
            rec["fire"] = spot
        if zone == "homes":
            spot = pick_clearing(zone, stats, grid, 2, 1) or pick_clearing(zone, stats, grid, 2, 1, True)
            rec["picnic"] = spot
        if zone == "beach" and "wild/beach" in dest:
            spot = pick_clearing(zone, stats, grid, 1, 1)
            for k in layouts:
                layouts[k].setdefault("beach", {})["fire"] = spot
                layouts[k]["beach"]["lamps"] = pick_lamps(zone, stats, grid, 3, 5)
        if zone == "meadow" and dest.endswith("meadow.png"):
            lamps = pick_lamps(zone, stats, grid, 3, 5)
            for k in layouts:
                layouts[k].setdefault("meadow", {})["lamps"] = lamps
        if zone == "fields" and dest.endswith("/fields.png"):
            lamps = pick_lamps(zone, stats, grid, 3, 5)
            layouts["0"].setdefault("fields", {})["lamps"] = lamps
            layouts["1"].setdefault("fields", {})["lamps"] = lamps
        if zone == "fields" and dest.endswith("fieldsx.png"):
            lamps = pick_lamps(zone, stats, grid, 3, 5)
            for k in range(2, 9):
                layouts[str(k)].setdefault("fields", {})["lamps"] = lamps
        if zone == "beach" and not rec.get("fire"):
            shore = None
            for r in range(1, rows - 1):
                for c in range(2, cols - 2):
                    if grid[r][c] == "#" or stats[r][c]["w"] > 0.08:
                        continue
                    if any(stats[rr][cc]["w"] > 0.55 for rr, cc in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)) if 0<=cc<cols and 0<=rr<rows):
                        shore = (c, r)
                        break
                if shore:
                    break
            rec["fire"] = shore
            for k in layouts:
                layouts[k].setdefault("beach", {})["fire"] = shore
        attach_folk(rec, stats, grid, zone)
        if zone == "beach":
            for k in layouts:
                layouts[k]["beach"]["fireFolk"] = rec.get("fireFolk")
                layouts[k]["beach"]["fire"] = rec.get("fire")

    # draw placement dots on town/grounds previews and save contact sheets
    def sheet(which, zone):
        cells = [p for p in previews if p[3] == zone and p[0].endswith(which if which != zone else f"{zone}.png") or (p[3]==zone and not p[0].startswith("wild") and which=="kit")]
        return cells

    def dump_sheet(items, name, cols_n=3):
        if not items:
            return
        # normalize size
        w = max(im.width for _, im, *_ in items)
        h = max(im.height for _, im, *_ in items)
        tw, th = w // 3, h // 3
        sheet = Image.new("RGB", (tw * cols_n, th * ((len(items)+cols_n-1)//cols_n)), (0,0,0))
        for i, (key, im, stats, zone, kit, base) in enumerate(items):
            d = im.copy().resize((tw, th), Image.Resampling.NEAREST)
            dr = ImageDraw.Draw(d)
            lay = layouts[str(kit)].get(zone if base != "fieldsx.png" else "fieldsx", {})
            # lamps
            zone_key = "fieldsx" if base == "fieldsx.png" else zone
            lay = layouts[str(kit)].get(zone_key, layouts[str(min(kit,2) if zone in ("beach","meadow") else kit)].get(zone, {}))
            def dot(c, r, col, rad=4):
                if c is None:
                    return
                x = int((c + 0.5) / len(stats[0]) * tw)
                y = int((r + 0.5) / len(stats) * th)
                dr.ellipse((x-rad, y-rad, x+rad, y+rad), fill=col)
            for c, r in lay.get("lamps") or []:
                dot(c, r, (255, 210, 40), 5)
            if lay.get("picnic"):
                c, r = lay["picnic"]
                dot(c, r, (255, 80, 80), 6)
                dot(c+1, r, (255, 80, 80), 6)
            if lay.get("fire"):
                dot(*lay["fire"], (255, 120, 20), 6)
            dr.rectangle((0,0,36,16), fill=(0,0,0))
            dr.text((2,2), f"{kit}", fill=(255,255,0))
            sheet.paste(d, ((i % cols_n) * tw, (i // cols_n) * th))
        sheet.save(f"{QA}/{name}.jpg", quality=70)
        print("sheet", name, sheet.size)

    towns = [p for p in previews if p[3]=="town"]
    grounds = [p for p in previews if p[3]=="grounds"]
    homes = [p for p in previews if p[3]=="homes"]
    pads = [p for p in previews if p[3]=="pad"]
    sanc = [p for p in previews if p[3]=="sanctuary"]
    wild = [p for p in previews if "wild" in p[1].__class__.__name__ or p[5] in ("beach.png","meadow.png","fields.png","fieldsx.png")]
    # previews for wild are included; filter by filename
    wild = [p for p in previews if p[5] in ("beach.png","meadow.png","fields.png","fieldsx.png")]
    dump_sheet(towns, "qa-town", 3)
    dump_sheet(grounds, "qa-grounds", 3)
    dump_sheet(homes, "qa-homes", 3)
    dump_sheet(pads, "qa-pad", 3)
    dump_sheet(sanc, "qa-sanctuary", 3)
    dump_sheet(wild, "qa-wild", 2)

    # print placements
    for kit in range(9):
        t = layouts[str(kit)].get("town", {})
        g = layouts[str(kit)].get("grounds", {})
        print(f"kit {kit} picnic {t.get('picnic')} lampsT {t.get('lamps')} fire {g.get('fire')} lampsG {g.get('lamps')}")
    json.dump(layouts, open("/tmp/qa/layouts.json","w"))
    print("layouts", len(layouts))

if __name__ == "__main__":
    main()
