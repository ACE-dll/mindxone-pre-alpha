import { useEffect, useRef } from "react";

type Spot = {
  id: string;
  zone: string;
  door?: number;
  name: string;
  short: string;
  x: number;
  y: number;
  w: number;
  h: number;
  buildings: string[];
  tint: string;
};

type Pt = { x: number; y: number };

const PLACE = { w: 148, h: 96 };
const ROAD = { w: 112, h: 56 };
const CIVIC = "#1c1914";
const WILD = "#141a14";
const STONE = "#16141c";
const METAL = "#121820";
const GOLD = "#1c160e";
const PATH = "#141210";

const SPOTS: Spot[] = [
  { id: "sanctuary", zone: "sanctuary", name: "Sanctuary", short: "Sanctuary", x: 700, y: 70, ...PLACE, buildings: ["Seat"], tint: GOLD },
  { id: "scenic", zone: "scenic", name: "Scenic Road", short: "Scenic", x: 700, y: 185, ...ROAD, buildings: [], tint: PATH },
  { id: "town", zone: "town", name: "Town", short: "Town", x: 700, y: 310, ...PLACE, buildings: ["Hall", "Lab", "Arch"], tint: CIVIC },
  { id: "side", zone: "side", name: "Horizon", short: "Horizon", x: 700, y: 435, ...ROAD, buildings: [], tint: PATH },
  { id: "pad", zone: "pad", name: "Pyramid", short: "Pyramid", x: 700, y: 560, ...PLACE, buildings: ["Ark"], tint: GOLD },
  { id: "tech", zone: "tech", name: "High Road", short: "High Rd", x: 700, y: 685, ...ROAD, buildings: [], tint: METAL },
  { id: "station", zone: "station", name: "Station", short: "Station", x: 700, y: 810, ...PLACE, buildings: ["Command"], tint: METAL },
  { id: "vista", zone: "vista", name: "Overlook", short: "Overlook", x: 360, y: 960, ...ROAD, buildings: [], tint: PATH },
  { id: "beach", zone: "beach", name: "Beach", short: "Beach", x: 1460, y: 960, ...PLACE, buildings: [], tint: WILD },
  { id: "road-w", zone: "road", door: 0, name: "West Road", short: "W Road", x: 540, y: 310, ...ROAD, buildings: [], tint: PATH },
  { id: "homes", zone: "homes", name: "Homes", short: "Homes", x: 360, y: 310, ...PLACE, buildings: ["Houses"], tint: CIVIC },
  { id: "bank", zone: "bank", name: "Bank", short: "Bank", x: 190, y: 310, ...PLACE, buildings: ["Vault"], tint: CIVIC },
  { id: "lane-farm", zone: "lane", door: 1, name: "Farm Lane", short: "Farm Ln", x: 360, y: 435, ...ROAD, buildings: [], tint: PATH },
  { id: "fields", zone: "fields", name: "Farm", short: "Farm", x: 360, y: 560, ...PLACE, buildings: [], tint: WILD },
  { id: "meadow", zone: "meadow", name: "Meadow", short: "Meadow", x: 190, y: 560, ...PLACE, buildings: [], tint: WILD },
  { id: "road-e", zone: "road", door: 2, name: "East Road", short: "E Road", x: 940, y: 310, ...ROAD, buildings: [], tint: PATH },
  { id: "grounds", zone: "grounds", name: "Dojo", short: "Dojo", x: 1180, y: 310, ...PLACE, buildings: ["Arena"], tint: CIVIC },
  { id: "lane-base", zone: "lane", door: 4, name: "Base Lane", short: "Base Ln", x: 1180, y: 185, ...ROAD, buildings: [], tint: PATH },
  { id: "base", zone: "base", name: "Base", short: "Base", x: 1180, y: 70, ...PLACE, buildings: ["Barracks"], tint: CIVIC },
  { id: "lane-temple", zone: "lane", door: 3, name: "Temple Lane", short: "Temple Ln", x: 1180, y: 435, ...ROAD, buildings: [], tint: PATH },
  { id: "temple", zone: "temple", name: "Temple", short: "Temple", x: 1180, y: 560, ...PLACE, buildings: ["Labyrinth"], tint: STONE },
  { id: "stalag", zone: "stalag", name: "Stalagmites", short: "Stalag", x: 1180, y: 685, ...PLACE, buildings: [], tint: STONE },
  { id: "crystal", zone: "crystal", name: "Crystal", short: "Crystal", x: 1180, y: 810, ...PLACE, buildings: [], tint: STONE },
  { id: "cave", zone: "cave", name: "Cave", short: "Cave", x: 1180, y: 960, ...PLACE, buildings: [], tint: STONE },
  { id: "yard", zone: "yard", name: "Fuel Yard", short: "Fuel", x: 940, y: 810, ...PLACE, buildings: ["Fuel"], tint: METAL },
];

const LINKS: { a: string; b: string; via?: Pt[] }[] = [
  { a: "sanctuary", b: "scenic" },
  { a: "scenic", b: "town" },
  { a: "town", b: "side" },
  { a: "side", b: "pad" },
  { a: "pad", b: "tech" },
  { a: "tech", b: "station" },
  { a: "station", b: "vista" },
  { a: "station", b: "yard" },
  { a: "station", b: "beach", via: [{ x: 700, y: 1075 }, { x: 1460, y: 1075 }] },
  { a: "beach", b: "cave" },
  { a: "cave", b: "crystal" },
  { a: "crystal", b: "stalag" },
  { a: "stalag", b: "temple" },
  { a: "temple", b: "lane-temple" },
  { a: "lane-temple", b: "grounds" },
  { a: "grounds", b: "lane-base" },
  { a: "lane-base", b: "base" },
  { a: "grounds", b: "road-e" },
  { a: "road-e", b: "town" },
  { a: "town", b: "road-w" },
  { a: "road-w", b: "homes" },
  { a: "homes", b: "bank" },
  { a: "homes", b: "lane-farm" },
  { a: "lane-farm", b: "fields" },
  { a: "fields", b: "meadow" },
];

const INDOORS: Record<string, { id: string; building: string }> = {
  hall: { id: "town", building: "Hall" },
  lab: { id: "town", building: "Lab" },
  house: { id: "homes", building: "Houses" },
  arena: { id: "grounds", building: "Arena" },
  vault: { id: "bank", building: "Vault" },
  ark: { id: "pad", building: "Ark" },
  bridge: { id: "station", building: "Command" },
  depot: { id: "yard", building: "Fuel" },
  maze: { id: "temple", building: "Labyrinth" },
};

function spotById(id: string) {
  return SPOTS.find((spot) => spot.id === id) || SPOTS[2];
}

export function landMapHere(zone: string, door: number) {
  const inside = INDOORS[zone];
  if (inside) {
    const spot = spotById(inside.id);
    return { spot, building: inside.building, indoors: true };
  }
  if (zone === "road") return { spot: spotById(door === 2 ? "road-e" : "road-w"), building: "", indoors: false };
  if (zone === "lane") {
    const id = door === 4 ? "lane-base" : door === 3 ? "lane-temple" : "lane-farm";
    return { spot: spotById(id), building: "", indoors: false };
  }
  const spot = SPOTS.find((item) => item.zone === zone && item.door == null) || SPOTS[2];
  return { spot, building: "", indoors: false };
}

function edgePoint(spot: Spot, tx: number, ty: number) {
  const dx = tx - spot.x;
  const dy = ty - spot.y;
  if (!dx && !dy) return { x: spot.x, y: spot.y };
  const sx = (spot.w / 2) / Math.abs(dx);
  const sy = (spot.h / 2) / Math.abs(dy);
  const s = Math.min(sx, sy);
  return { x: spot.x + dx * s, y: spot.y + dy * s };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function ink(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, fill: string) {
  const hit = /(\d+(?:\.\d+)?)px/.exec(ctx.font);
  ctx.lineWidth = Math.max(1.6, (hit ? Number(hit[1]) : 12) * 0.16);
  ctx.strokeStyle = "rgba(0,0,0,0.88)";
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

/** Static gold black hole, the same disk and photon ring as Star Lord mode, without the spin. */
function drawGoldHole(ctx: CanvasRenderingContext2D, x: number, y: number, rad: number) {
  const open = 0.5;
  ctx.save();
  ctx.translate(x, y);
  const glow = ctx.createRadialGradient(0, 0, rad * 0.7, 0, 0, rad * 3.6);
  glow.addColorStop(0, "rgba(255, 214, 120, 0)");
  glow.addColorStop(0.4, "rgba(255, 176, 48, 0.42)");
  glow.addColorStop(0.72, "rgba(255, 140, 32, 0.12)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, rad * 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.scale(1, open);
  const disk = ctx.createRadialGradient(0, 0, rad * 1.05, 0, 0, rad * 2.7);
  disk.addColorStop(0, "rgba(255, 220, 140, 0)");
  disk.addColorStop(0.18, "rgba(255, 206, 96, 0.9)");
  disk.addColorStop(0.48, "rgba(232, 150, 40, 0.55)");
  disk.addColorStop(1, "rgba(80, 36, 6, 0)");
  ctx.fillStyle = disk;
  ctx.beginPath();
  ctx.arc(0, 0, rad * 2.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineCap = "round";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, rad * (1.25 + i * 0.32), 0.4 + i * 0.85, 1.7 + i * 0.7);
    ctx.strokeStyle = i % 2 ? "rgba(255, 236, 190, 0.8)" : "rgba(255, 186, 70, 0.7)";
    ctx.lineWidth = Math.max(0.6, rad * 0.07);
    ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(0, 0, rad, 0, Math.PI * 2);
  ctx.fillStyle = "#000";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, rad * 1.08, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 186, 70, 0.95)";
  ctx.lineWidth = Math.max(1.1, rad * 0.14);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, rad * 1.02, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 248, 220, 0.95)";
  ctx.lineWidth = Math.max(0.6, rad * 0.05);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, rad * 1.05, Math.PI * 1.12, Math.PI * 1.88);
  ctx.strokeStyle = "rgba(255, 252, 236, 0.98)";
  ctx.lineWidth = Math.max(1.2, rad * 0.1);
  ctx.stroke();
  ctx.restore();
}

function worldBounds() {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const take = (x: number, y: number, pad = 0) => {
    if (x - pad < minX) minX = x - pad;
    if (y - pad < minY) minY = y - pad;
    if (x + pad > maxX) maxX = x + pad;
    if (y + pad > maxY) maxY = y + pad;
  };
  for (const spot of SPOTS) {
    take(spot.x - spot.w / 2, spot.y - spot.h / 2);
    take(spot.x + spot.w / 2, spot.y + spot.h / 2);
  }
  for (const link of LINKS) for (const p of link.via || []) take(p.x, p.y, 16);
  return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY };
}

export function LandMap({
  zone,
  door,
  nx,
  ny,
  place,
  onClose,
}: {
  zone: string;
  door: number;
  nx: number;
  ny: number;
  place: string;
  onClose: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const view = useRef({ x: 0, y: 0, z: 1 });
  const here = landMapHere(zone, door);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const bounds = worldBounds();
    const pointers = new Map<number, Pt>();
    let pinch: { dist: number; z: number; mx: number; my: number } | null = null;
    let alive = true;

    const limits = () => {
      const rect = wrap.getBoundingClientRect();
      const pad = 36;
      const minZ = Math.min((rect.width - 24) / bounds.w, (rect.height - 24) / bounds.h);
      return { rect, minZ: Math.max(0.18, minZ), maxZ: 2.8, pad };
    };

    const clampView = () => {
      const { rect, minZ, maxZ } = limits();
      view.current.z = Math.max(minZ, Math.min(maxZ, view.current.z));
      const z = view.current.z;
      const left = bounds.minX * z + view.current.x;
      const right = bounds.maxX * z + view.current.x;
      const top = bounds.minY * z + view.current.y;
      const bot = bounds.maxY * z + view.current.y;
      if (right < 64) view.current.x += 64 - right;
      if (left > rect.width - 64) view.current.x -= left - (rect.width - 64);
      if (bot < 64) view.current.y += 64 - bot;
      if (top > rect.height - 64) view.current.y -= top - (rect.height - 64);
    };

    const focusYou = (readable: boolean) => {
      const { rect, minZ, maxZ } = limits();
      const spot = here.spot;
      let z = view.current.z;
      if (readable) {
        z = Math.min(rect.width / (spot.w * 3.1), rect.height / (spot.h * 4.4));
        z = Math.max(minZ, Math.min(maxZ, Math.max(0.85, z)));
      }
      view.current.z = z;
      view.current.x = rect.width / 2 - spot.x * z;
      view.current.y = rect.height / 2 - spot.y * z;
      clampView();
    };

    const draw = () => {
      if (!alive) return;
      const { rect } = limits();
      const dpr = Math.min(2.5, window.devicePixelRatio || 1);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#07080c";
      ctx.fillRect(0, 0, w, h);
      const z = view.current.z;
      ctx.save();
      ctx.translate(view.current.x, view.current.y);
      ctx.scale(z, z);

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const link of LINKS) {
        const a = spotById(link.a);
        const b = spotById(link.b);
        const via = link.via || [];
        const start = via[0] || b;
        const end = via[via.length - 1] || a;
        const pts = [edgePoint(a, start.x, start.y), ...via, edgePoint(b, end.x, end.y)];
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.strokeStyle = "rgba(72, 52, 18, 0.95)";
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = "rgba(232, 197, 106, 0.92)";
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      const you = here.spot;
      for (const spot of SPOTS) {
        const x = spot.x - spot.w / 2;
        const y = spot.y - spot.h / 2;
        const current = spot.id === you.id;
        roundRect(ctx, x, y, spot.w, spot.h, 10);
        ctx.fillStyle = current ? "#2a2418" : spot.tint;
        ctx.fill();
        ctx.lineWidth = current ? 2.6 : 1.25;
        ctx.strokeStyle = current ? "#e8c56a" : "rgba(232, 197, 106, 0.38)";
        ctx.stroke();
      }
      ctx.restore();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const spot of SPOTS) {
        const sw = spot.w * z;
        const sh = spot.h * z;
        if (sw < 28 || sh < 16) continue;
        const sx = spot.x * z + view.current.x;
        const sy = spot.y * z + view.current.y;
        const titleSize = Math.max(9, Math.min(16, sh * 0.34));
        let size = titleSize;
        let title = sw < 86 ? spot.short : spot.name;
        ctx.font = `600 ${size}px Outfit, sans-serif`;
        const fit = (word: string) => {
          ctx.font = `600 ${size}px Outfit, sans-serif`;
          while (size > 7 && ctx.measureText(word).width > sw - 8) {
            size -= 0.5;
            ctx.font = `600 ${size}px Outfit, sans-serif`;
          }
          return ctx.measureText(word).width <= sw - 6;
        };
        if (!fit(title)) {
          title = spot.short;
          size = titleSize;
          if (!fit(title)) continue;
        }
        const showBuildings = spot.buildings.length > 0 && sh > 44 && sw > 64;
        const titleY = sy - sh * (showBuildings ? 0.34 : 0.24);
        ink(ctx, title, sx, titleY, spot.id === you.id ? "#fff6e4" : "#f3ead6");
        if (!showBuildings) continue;
        let sub = Math.max(8, Math.min(12, size * 0.74));
        const line = spot.buildings.join(" · ");
        ctx.font = `500 ${sub}px Outfit, sans-serif`;
        while (sub > 7 && ctx.measureText(line).width > sw - 8) {
          sub -= 0.5;
          ctx.font = `500 ${sub}px Outfit, sans-serif`;
        }
        if (ctx.measureText(line).width > sw - 6) continue;
        const hot = !!here.building && spot.id === you.id;
        ink(ctx, line, sx, sy - sh * 0.14, hot ? "#fff1c4" : "rgba(232, 197, 106, 0.92)");
      }

      const spot = you;
      const padX = Math.min(16, spot.w * 0.14);
      const padTop = spot.h * (spot.buildings.length ? 0.62 : 0.5);
      const padBot = spot.h * 0.12;
      let mx = spot.x;
      let my = spot.y + spot.h * 0.28;
      if (!here.indoors) {
        const u = Math.max(0, Math.min(1, nx));
        const v = Math.max(0, Math.min(1, ny));
        mx = spot.x - spot.w / 2 + padX + u * (spot.w - padX * 2);
        my = spot.y - spot.h / 2 + padTop + v * (spot.h - padTop - padBot);
      }
      const cap = Math.min(spot.w, spot.h) * 0.22 * z;
      const screen = Math.max(9, Math.min(14, cap));
      drawGoldHole(ctx, mx * z + view.current.x, my * z + view.current.y, screen);
    };

    const zoomAt = (sx: number, sy: number, next: number) => {
      const { minZ, maxZ } = limits();
      const z0 = view.current.z;
      const z1 = Math.max(minZ, Math.min(maxZ, next));
      const wx = (sx - view.current.x) / z0;
      const wy = (sy - view.current.y) / z0;
      view.current.z = z1;
      view.current.x = sx - wx * z1;
      view.current.y = sy - wy * z1;
      clampView();
      draw();
    };

    let primed = false;
    const settle = () => {
      const rect = wrap.getBoundingClientRect();
      if (!primed && rect.width > 40 && rect.height > 40) {
        primed = true;
        focusYou(true);
      } else clampView();
      draw();
    };

    settle();
    document.fonts?.ready.then(() => { if (alive) draw(); }).catch(() => {});

    const observer = new ResizeObserver(settle);
    observer.observe(wrap);

    const local = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onDown = (e: PointerEvent) => {
      wrap.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, local(e));
      if (pointers.size === 2) {
        const pts = [...pointers.values()];
        pinch = {
          dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1,
          z: view.current.z,
          mx: (pts[0].x + pts[1].x) / 2,
          my: (pts[0].y + pts[1].y) / 2,
        };
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!pointers.has(e.pointerId)) return;
      const prev = pointers.get(e.pointerId)!;
      const at = local(e);
      pointers.set(e.pointerId, at);
      if (pointers.size >= 2 && pinch) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
        const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
        zoomAt(mid.x, mid.y, pinch.z * (dist / pinch.dist));
        view.current.x += mid.x - pinch.mx;
        view.current.y += mid.y - pinch.my;
        pinch = { ...pinch, mx: mid.x, my: mid.y };
        clampView();
        draw();
        return;
      }
      if (pointers.size === 1) {
        view.current.x += at.x - prev.x;
        view.current.y += at.y - prev.y;
        clampView();
        draw();
      }
    };
    const onUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinch = null;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const at = local(e as unknown as PointerEvent);
      zoomAt(at.x, at.y, view.current.z * (e.deltaY < 0 ? 1.1 : 0.9));
    };
    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerup", onUp);
    wrap.addEventListener("pointercancel", onUp);
    wrap.addEventListener("wheel", onWheel, { passive: false });

    const root = wrap.parentElement;
    const zoomOut = root?.querySelector<HTMLButtonElement>("[data-map-zoom='out']");
    const zoomIn = root?.querySelector<HTMLButtonElement>("[data-map-zoom='in']");
    const youBtn = root?.querySelector<HTMLButtonElement>("[data-map-you]");
    const onOut = () => {
      const { rect } = limits();
      zoomAt(rect.width / 2, rect.height / 2, view.current.z / 1.25);
    };
    const onIn = () => {
      const { rect } = limits();
      zoomAt(rect.width / 2, rect.height / 2, view.current.z * 1.25);
    };
    const onYou = () => { focusYou(true); draw(); };
    zoomOut?.addEventListener("click", onOut);
    zoomIn?.addEventListener("click", onIn);
    youBtn?.addEventListener("click", onYou);

    return () => {
      alive = false;
      observer.disconnect();
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerup", onUp);
      wrap.removeEventListener("pointercancel", onUp);
      wrap.removeEventListener("wheel", onWheel);
      zoomOut?.removeEventListener("click", onOut);
      zoomIn?.removeEventListener("click", onIn);
      youBtn?.removeEventListener("click", onYou);
    };
  }, [here.spot, here.building, here.indoors, nx, ny]);

  const where = here.building ? `${here.spot.name} · ${here.building}` : here.spot.name;

  return (
    <div className="absolute inset-0 z-[70] flex flex-col bg-[#07080c] text-white">
      <header className="flex items-center justify-between gap-3 px-3 pt-[max(0.55rem,env(safe-area-inset-top))] pb-2">
        <div className="min-w-0">
          <h2 className="truncate font-display text-2xl leading-none text-white">{place}</h2>
          <p className="mt-1 text-[11px] text-[#e8c56a]">North is up. The gold hole is you.</p>
        </div>
        <button type="button" className="shrink-0 rounded-full px-3 py-1.5 text-sm text-white ring-1 ring-white/30" onClick={onClose}>
          Close
        </button>
      </header>
      <div ref={wrapRef} className="relative min-h-0 flex-1 touch-none">
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      </div>
      <footer className="flex items-center justify-between gap-2 px-3 pt-2 pb-[max(0.7rem,env(safe-area-inset-bottom))]">
        <p className="min-w-0 truncate text-xs text-[#fff6e4]">You are in {where}</p>
        <div className="flex shrink-0 items-center gap-1.5">
          <button type="button" data-map-zoom="out" className="grid size-11 place-items-center rounded-full bg-black/70 text-lg text-[#fff6e4] ring-1 ring-[#e8c56a]" aria-label="Zoom out">−</button>
          <button type="button" data-map-zoom="in" className="grid size-11 place-items-center rounded-full bg-black/70 text-lg text-[#fff6e4] ring-1 ring-[#e8c56a]" aria-label="Zoom in">+</button>
          <button type="button" data-map-you className="rounded-full bg-cover bg-center px-3 py-2 text-xs font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]" style={{ backgroundImage: "url(/ui/medallion.jpg)" }}>
            You
          </button>
        </div>
      </footer>
    </div>
  );
}
