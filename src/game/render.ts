import {
  massForm,
  massReadout,
  type Body,
  type Sim,
  absorbTarget,
  canZoomBody,
  influenceOf,
  isRockIce,
  isOreWorld,
  oreTitle,
  shieldUp,
  starOf,
  viewZoom,
  mindSlots,
} from "./sim";
import { marvelsNear, skyShift } from "./places";

let frameW = 800;
let frameH = 600;
const drawOrder: Body[] = [];
const HOLE_DASH = [2, 7];
let ringIntroAt = 0;
const RING_MS = 560;
export function armSelectRing() {
  ringIntroAt = typeof performance !== "undefined" ? performance.now() : Date.now();
}
function selectRingMul(rad: number) {
  if (!ringIntroAt) return 1;
  const now = typeof performance !== "undefined" ? performance.now() : Date.now();
  const u = (now - ringIntroAt) / RING_MS;
  if (u >= 1) return 1;
  const ease = 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;
  const normal = Math.max(8, rad * 1.28);
  const huge = (Math.hypot(frameW, frameH) * 0.68) / normal;
  return huge + (1 - huge) * ease;
}

function lerpBody(b: Body, alpha: number) {
  return {
    x: b.px + (b.x - b.px) * alpha,
    y: b.py + (b.y - b.py) * alpha,
  };
}

const skyImg = new Map<string, HTMLImageElement>();

function skyPhoto(src: string) {
  let img = skyImg.get(src);
  if (!img) {
    img = new Image();
    img.src = src;
    skyImg.set(src, img);
  }
  return img.complete && img.naturalWidth > 0 ? img : null;
}

const flareTints = new Map<string, HTMLCanvasElement>();

function tintFlare(img: HTMLImageElement, r: number, g: number, b: number) {
  const key = `${img.src}|${r}|${g}|${b}`;
  const cached = flareTints.get(key);
  if (cached) return cached;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const g2 = canvas.getContext("2d");
  if (!g2) return img;
  g2.drawImage(img, 0, 0, 512, 512);
  const data = g2.getImageData(0, 0, 512, 512);
  const px = data.data;
  for (let i = 0; i < px.length; i += 4) {
    const lum = (px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11) / 255;
    const a = Math.min(1, Math.max(0, (lum - 0.04) / 0.72));
    const hot = Math.max(0, (lum - 0.45) / 0.55);
    px[i] = Math.min(255, Math.round(r + hot * (255 - r)));
    px[i + 1] = Math.min(255, Math.round(g + hot * (255 - g)));
    px[i + 2] = Math.min(255, Math.round(b + hot * (255 - b)));
    px[i + 3] = Math.round(Math.pow(a, 0.8) * 255);
  }
  g2.putImageData(data, 0, 0);
  flareTints.set(key, canvas);
  return canvas;
}

const fadedMarvels = new Map<string, HTMLCanvasElement>();

function fadedMarvel(img: HTMLImageElement) {
  const cached = fadedMarvels.get(img.src);
  if (cached) return cached;
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 405;
  const g = canvas.getContext("2d");
  if (!g) return img;
  g.drawImage(img, 0, 0, 720, 405);
  g.globalCompositeOperation = "destination-in";
  g.save();
  g.translate(360, 202);
  g.scale(360 / 202, 1);
  const mask = g.createRadialGradient(0, 0, 48, 0, 0, 214);
  mask.addColorStop(0, "rgba(0,0,0,1)");
  mask.addColorStop(0.42, "rgba(0,0,0,0.92)");
  mask.addColorStop(0.68, "rgba(0,0,0,0.38)");
  mask.addColorStop(0.86, "rgba(0,0,0,0.08)");
  mask.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = mask;
  g.fillRect(-420, -260, 840, 520);
  g.restore();
  fadedMarvels.set(img.src, canvas);
  return canvas;
}

type Tag = {
  x: number;
  y: number;
  text: string;
  font: string;
  fill: string;
  stroke?: string;
  width?: number;
};

const tags: Tag[] = [];

function tag(mark: Tag) {
  tags.push(mark);
}

function flushTags(ctx: CanvasRenderingContext2D) {
  if (!tags.length) return;
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  for (const mark of tags) {
    ctx.font = mark.font;
    if (mark.stroke) {
      ctx.lineWidth = mark.width ?? 3;
      ctx.lineJoin = "round";
      ctx.strokeStyle = mark.stroke;
      ctx.strokeText(mark.text, mark.x, mark.y);
    }
    ctx.fillStyle = mark.fill;
    ctx.fillText(mark.text, mark.x, mark.y);
  }
  tags.length = 0;
  ctx.restore();
}

function backdropZoom(sim: Sim, w: number, h: number) {
  const z = sim.zoom > 0 ? sim.zoom : 1;
  const extra = !sim.preview && (sim.inspect ?? 1) > 1 ? Math.min(6, sim.inspect ?? 1) : 1;
  return viewZoom(sim, w, h) / (z * extra);
}

function drawMarvels(ctx: CanvasRenderingContext2D, sim: Sim, w: number, h: number) {
  const zoom = backdropZoom(sim, w, h);
  const dw = Math.max(Math.min(w, h) * 0.92, 2800 * zoom);
  const dh = dw * (9 / 16);
  const pad = Math.hypot(dw, dh) / Math.max(0.05, zoom);
  for (const place of marvelsNear(sim.camX, sim.camY, pad, skyShift(sim))) {
    const sx = w / 2 + (place.x - sim.camX) * zoom;
    const sy = h / 2 - (place.y - sim.camY) * zoom;
    if (sx < -dw || sx > w + dw || sy < -dh || sy > h + dh) continue;
    const img = skyPhoto(place.src);
    if (!img) continue;
    const stamp = fadedMarvel(img);
    ctx.save();
    ctx.globalAlpha = 0.94;
    ctx.drawImage(stamp, sx - dw / 2, sy - dh / 2, dw, dh);
    ctx.restore();
    if (Math.hypot(place.x - sim.camX, place.y - sim.camY) < 2200) {
      tag({
        x: sx,
        y: sy + dh * 0.28,
        text: place.name,
        font: "600 11px Outfit, sans-serif",
        fill: "#b7dcff",
        stroke: "rgba(0,0,0,0.7)",
      });
    }
  }
}

function drawSky(ctx: CanvasRenderingContext2D, sim: Sim, w: number, h: number, camX = sim.camX, camY = sim.camY) {
  for (const s of sim.starField) {
    const x = ((s.sx * w - camX * s.d * 0.55) % w + w) % w;
    const y = ((s.sy * h + camY * s.d * 0.55) % h + h) % h;
    ctx.globalAlpha = s.a;
    ctx.fillStyle = s.c || (s.d > 0.6 ? "#efeae0" : "#9a958a");
    if (s.r < 0.55) ctx.fillRect(x, y, 1, 1);
    else {
      ctx.beginPath();
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  drawMarvels(ctx, sim, w, h);
}

export type DioramaView = {
  yaw: number;
  pitch: number;
  zoom: number;
  time: number;
  selected: number;
  frameId?: number;
  dock?: "side" | "bottom";
};

export type DioramaHit = { id: number; x: number; y: number; r: number };

let gazeX = 0;
let gazeY = 0;
let gazeMul = 1;
let gazeStamp = -1;
let framedId = -1;

function pauseFrame(sim: Sim, star: Body, view: DioramaView) {
  const sel = sim.bodies.find((b) => b.id === view.selected && canZoomBody(b));
  if (sel) return sel;
  const held = sim.bodies.find((b) => b.id === view.frameId && canZoomBody(b));
  return held || star;
}

function framedBody(sim: Sim, star: Body) {
  if (gazeStamp > sim.time + 0.25) framedId = star.id;
  const sel = sim.bodies.find((b) => b.id === sim.selectedId && !b.dead);
  if (!sel) framedId = star.id;
  else if (canZoomBody(sel)) framedId = sel.id;
  const framed = sim.bodies.find((b) => b.id === framedId && canZoomBody(b));
  return framed || star;
}

export const aimPoint = { x: 0, y: 0, on: false };

export function gazeFrameId() {
  return framedId;
}

function easeGaze(sim: Sim, x: number, y: number, mul: number, dt: number) {
  if (gazeStamp < 0 || gazeStamp > sim.time + 0.25) {
    gazeX = x;
    gazeY = y;
    gazeMul = mul;
  }
  gazeStamp = sim.time;
  const k = 1 - Math.exp(-Math.max(0.016, dt) * 6);
  gazeX += (x - gazeX) * k;
  gazeY += (y - gazeY) * k;
  gazeMul += (mul - gazeMul) * k;
}

let pauseDots: { u: number; v: number; d: number; r: number; a: number; color: string }[] | null = null;

const PAUSE_SPECTRA = ["#9bb0ff", "#cad7ff", "#fff4ea", "#ffe3a1", "#ffc48a", "#ff8d6b", "#ff6d8a", "#d7b3ff", "#7ec8ff"];

function pauseStarfield() {
  if (pauseDots) return pauseDots;
  const dots: { u: number; v: number; d: number; r: number; a: number; color: string }[] = [];
  let seed = 0x9e3779b9;
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 720; i++) {
    const near = rnd();
    const spectral = rnd() < 0.25;
    dots.push({
      u: rnd(),
      v: rnd(),
      d: 0.12 + near * 0.88,
      r: (near > 0.94 ? 1.55 : near > 0.78 ? 1.05 : 0.55) * 0.78,
      a: 0.32 + rnd() * 0.68,
      color: spectral ? PAUSE_SPECTRA[(rnd() * PAUSE_SPECTRA.length) | 0] : "#ffffff",
    });
  }
  pauseDots = dots;
  return dots;
}

function drawPauseStars(ctx: CanvasRenderingContext2D, w: number, h: number, view: DioramaView) {
  const dots = pauseStarfield();
  ctx.save();
  for (const s of dots) {
    const slide = s.d;
    const x = ((s.u * w + view.yaw * w * 0.15 * slide) % w + w) % w;
    const y = ((s.v * h + view.pitch * h * 0.19 * slide) % h + h) % h;
    ctx.globalAlpha = s.a;
    ctx.fillStyle = s.color;
    if (s.r < 0.7) ctx.fillRect(x, y, 1, 1);
    else {
      ctx.beginPath();
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

export function renderDiorama(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  w: number,
  h: number,
  view: DioramaView,
): DioramaHit[] {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#07080c";
  ctx.fillRect(0, 0, w, h);
  drawPauseStars(ctx, w, h, view);
  drawSky(ctx, sim, w, h, -view.yaw * w * 0.35, view.pitch * h * 0.35);

  const star = starOf(sim);
  const planets = sim.bodies.filter((b) => canZoomBody(b) && b.kind === "planet");
  const suns = sim.bodies.filter((b) => canZoomBody(b) && b.kind === "sun");
  const sieges = sim.bodies.filter((b) => canZoomBody(b) && b.kind === "siege");
  const rocks = sim.bodies.filter((b) => {
    if (!isRockIce(b)) return false;
    if (b.bound || b.locked || b.parent > 0) return true;
    return Math.hypot(b.x - star.x, b.y - star.y) < 1600;
  });
  let maxR = Math.max(180, star.radius * 5);
  const rel = (b: Body) => ({ x: b.x - star.x, z: b.y - star.y });
  for (const p of planets) maxR = Math.max(maxR, Math.hypot(p.x - star.x, p.y - star.y) + p.radius);
  for (const s of suns) maxR = Math.max(maxR, Math.hypot(s.x - star.x, s.y - star.y) + s.radius);
  for (const s of sieges) maxR = Math.max(maxR, Math.hypot(s.x - star.x, s.y - star.y) + s.radius);
  const landscape = w > h;
  const side = view.dock === "side" && landscape;
  const topInset = side ? 68 : landscape ? 76 : 128;
  const bottomInset = side ? 12 : h * (landscape ? 0.34 : 0.5);
  const rightInset = side ? Math.min(w * 0.46, 352) : 0;
  const viewW = Math.max(72, w - (side ? 28 + rightInset : 36));
  const viewH = Math.max(72, h - topInset - bottomInset);
  const ox = side ? (w - rightInset) / 2 : w / 2;
  const oy = topInset + viewH / 2;
  const yaw = view.yaw;
  const pitch = view.pitch;
  const cyaw = Math.cos(yaw);
  const syaw = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const framed = pauseFrame(sim, star, view);
  const focus = framed.kind === "star" ? { x: 0, z: 0 } : rel(framed);
  const fitRadius = maxR;
  const fx = focus.x;
  const fz = focus.z;
  const dist = fitRadius * 2.15;
  let reachX = 1;
  let reachY = 1;
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const x = Math.cos(a) * fitRadius;
    const z = Math.sin(a) * fitRadius;
    const x1 = x * cyaw + z * syaw;
    const z1 = -x * syaw + z * cyaw;
    const y1 = -z1 * sp;
    const z2 = z1 * cp;
    const f = dist / Math.max(48, dist + z2);
    reachX = Math.max(reachX, Math.abs(x1 * f));
    reachY = Math.max(reachY, Math.abs(y1 * f));
  }
  const fit = Math.min((viewW * 0.46) / reachX, (viewH * 0.46) / reachY);
  const scale = fit * view.zoom;

  const project = (x: number, y: number, z: number) => {
    const x1 = (x - fx) * cyaw + (z - fz) * syaw;
    const z1 = -(x - fx) * syaw + (z - fz) * cyaw;
    const y1 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    const f = dist / Math.max(48, dist + z2);
    return { x: ox + x1 * f * scale, y: oy - y1 * f * scale, f, depth: z2 };
  };

  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1;
  const rings = new Set<number>();
  for (const p of [...planets, ...suns, ...sieges]) {
    const R = Math.round(Math.hypot(p.x - star.x, p.y - star.y));
    if (R < 40 || rings.has(R)) continue;
    rings.add(R);
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const pt = project(Math.cos(a) * R, 0, Math.sin(a) * R);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
  }
  ctx.restore();

  const nodes: { id: number; kind: "star" | "planet" | "sun" | "rock" | "siege"; body: Body | null; x: number; y: number; f: number; depth: number; rad: number }[] = [];
  const origin = project(0, 0, 0);
  const zoom = scale;
  nodes.push({
    id: star.id,
    kind: "star",
    body: star,
    x: origin.x,
    y: origin.y,
    f: origin.f,
    depth: origin.depth,
    rad: Math.max(4, star.radius * zoom),
  });
  const pushOrb = (b: Body, kind: "planet" | "sun" | "rock" | "siege") => {
    const off = rel(b);
    const pt = project(off.x, 0, off.z);
    nodes.push({
      id: b.id,
      kind,
      body: b,
      x: pt.x,
      y: pt.y,
      f: pt.f,
      depth: pt.depth,
      rad: Math.max(kind === "rock" ? 2.2 : 1.4, b.radius * zoom * (kind === "sun" ? 0.72 : 1)),
    });
  };
  for (const b of rocks) pushOrb(b, "rock");
  for (const b of planets) pushOrb(b, "planet");
  for (const b of suns) pushOrb(b, "sun");
  for (const b of sieges) pushOrb(b, "siege");
  nodes.sort((a, b) => b.depth - a.depth);
  const aimed = nodes.find((n) => n.id === view.selected) ?? nodes.find((n) => n.kind === "star");
  if (aimed) {
    aimPoint.x = aimed.x;
    aimPoint.y = aimed.y;
    aimPoint.on = true;
  }
  for (const n of nodes) {
    if (n.kind === "star") drawStar(ctx, sim, n.x, n.y, zoom);
    else if (n.kind === "planet" && n.body) drawDioramaPlanet(ctx, sim, n.body, n.x, n.y, n.rad, origin.x, origin.y, pitch);
    else if (n.kind === "sun") drawCompanion(ctx, n.x, n.y, Math.max(6, n.rad), n.body?.angle ?? 0);
    else if (n.kind === "siege" && n.body) drawSiege(ctx, n.body, n.x, n.y, Math.max(4, n.rad));
    else if (n.kind === "rock" && n.body) drawAsteroid(ctx, n.body, n.x, n.y, Math.max(3, n.rad));
    if (n.id === view.selected) {
      const ring = n.kind === "star" ? Math.max(n.rad * 1.35, 18) : n.rad + 6;
      ctx.beginPath();
      ctx.arc(n.x, n.y, ring, 0, Math.PI * 2);
      ctx.strokeStyle = n.kind === "rock" ? "rgba(214, 228, 236, 0.9)" : n.kind === "star" ? "rgba(255, 236, 190, 0.95)" : "rgba(255,255,255,0.9)";
      ctx.lineWidth = n.kind === "star" ? 2.2 : 1.4;
      ctx.stroke();
    }
  }
  return nodes.map((n) => ({ id: n.id, x: n.x, y: n.y, r: Math.max(n.kind === "rock" ? 14 : 18, n.rad) }));
}

function drawLordStars(ctx: CanvasRenderingContext2D, w: number, h: number, camX: number, camY: number) {
  const dots = lordStarfield();
  ctx.save();
  for (const s of dots) {
    const x = ((s.u * w - camX * s.d * 0.18) % w + w) % w;
    const y = ((s.v * h + camY * s.d * 0.18) % h + h) % h;
    ctx.globalAlpha = s.a;
    ctx.fillStyle = s.color;
    if (s.r < 0.7) ctx.fillRect(x, y, 1, 1);
    else {
      ctx.beginPath();
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

let lordDots: { u: number; v: number; d: number; r: number; a: number; color: string }[] | null = null;

function lordStarfield() {
  if (lordDots) return lordDots;
  const dots: { u: number; v: number; d: number; r: number; a: number; color: string }[] = [];
  let seed = 0x51a7c;
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 240; i++) {
    const near = rnd();
    const spectral = rnd() < 0.22;
    dots.push({
      u: rnd(),
      v: rnd(),
      d: 0.12 + near * 0.88,
      r: near > 0.97 ? 0.85 : 0.4,
      a: 0.28 + rnd() * 0.55,
      color: spectral ? PAUSE_SPECTRA[(rnd() * PAUSE_SPECTRA.length) | 0] : "#ffffff",
    });
  }
  lordDots = dots;
  return dots;
}

export function renderFrame(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  w: number,
  h: number,
  alpha: number,
  frameDt: number,
) {
  ensureAscendFilm();
  frameW = w;
  frameH = h;
  const star = starOf(sim);
  const sw = lerpBody(star, alpha);
  if (sim.preview || sim.ending || sim.over) {
    sim.inspect = 1;
    sim.camX = sw.x;
    sim.camY = sw.y - (sim.preview ? 460 : 0);
  } else {
    const framed = framedBody(sim, star);
    const fp = framed.id === star.id ? sw : lerpBody(framed, alpha);
    easeGaze(sim, fp.x, fp.y, 1, frameDt);
    sim.inspect = 1;
    sim.camX = gazeX;
    sim.camY = gazeY;
  }

  let shx = 0;
  let shy = 0;

  const zoom = viewZoom(sim, w, h);
  const project = (x: number, y: number) =>
    [w / 2 + (x - sim.camX) * zoom + shx, h / 2 - (y - sim.camY) * zoom + shy] as const;

  tags.length = 0;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#07080c";
  ctx.fillRect(0, 0, w, h);
  drawLordStars(ctx, w, h, sim.camX, sim.camY);
  drawSky(ctx, sim, w, h);

  const [sx, sy] = project(sw.x, sw.y);
  const aimed = sim.bodies.find((b) => b.id === sim.selectedId && !b.dead) || star;
  const aimPos = aimed.id === star.id ? sw : lerpBody(aimed, alpha);
  const [aimX, aimY] = project(aimPos.x, aimPos.y);
  aimPoint.x = aimX;
  aimPoint.y = aimY;
  aimPoint.on = true;

  if (!sim.ending) {
    for (const hole of sim.bodies) {
      if (hole.dead || hole.kind !== "hole") continue;
      const [hx, hy] = project(hole.x, hole.y);
      ctx.beginPath();
      ctx.setLineDash(HOLE_DASH);
      ctx.arc(hx, hy, hole.radius * 60 * zoom, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(239, 234, 224, 0.32)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  if (shieldUp(sim)) {
    const shell = influenceOf(sim) * 1.08 * zoom;
    ctx.beginPath();
    ctx.arc(sx, sy, shell, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(186, 230, 255, 0.55)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sx, sy, shell, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 236, 200, ${0.18 + Math.sin(sim.time * 2.2) * 0.08})`;
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  for (const hole of sim.wormholes) {
    const [hx, hy] = project(hole.x, hole.y);
    const t = Math.max(0, hole.life);
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(sim.time * 1.6);
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
    glow.addColorStop(0, `hsla(${hole.hue}, 90%, 78%, ${0.28 * t})`);
    glow.addColorStop(1, `hsla(${hole.hue}, 80%, 40%, 0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `hsla(${hole.hue}, 85%, 76%, ${0.35 + t * 0.55})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 7.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(1.1);
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  drawOrder.length = 0;
  for (let i = 0; i < sim.bodies.length; i++) drawOrder.push(sim.bodies[i]);
  drawOrder.sort((a, b) => rank(a) - rank(b));
  for (const b of drawOrder) {
    if (b.kind === "star") continue;
    drawBody(ctx, sim, b, alpha, zoom, project, sx, sy);
  }

  for (const r of sim.rings) {
    const [x, y] = project(r.x, r.y);
    ctx.beginPath();
    ctx.arc(x, y, (1 - r.life) * 70 + 8, 0, Math.PI * 2);
    ctx.strokeStyle = hexAlpha(r.color, r.life * 0.7);
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  drawStar(ctx, sim, sx, sy, zoom);
  if (!sim.preview) {
    const sel = sim.bodies.find((b) => b.id === sim.selectedId && !b.dead);
    if (sel && sel.kind !== "star") {
      const p = lerpBody(sel, alpha);
      let [x, y] = project(p.x, p.y);
      const bodyRad = sel.kind === "ship" || sel.kind === "raider"
        ? Math.max(1.04, sel.radius * zoom) / 2.5
        : sel.kind === "planet"
          ? sel.radius * zoom
          : Math.max(1.5, sel.radius * zoom);
      const rad = sel.radius * zoom * (sel.kind === "sun" ? 0.85 : 1);
      const ring = Math.max(8, rad + 7);
      const warp = sel.kind === "hole" || sel.kind === "bolt" || sel.kind === "beam" ? null : tidalAt(sim, p.x, p.y);
      ctx.save();
      if (warp && warp.fall > 0.08) {
        const lead = (warp.stretch - 1) * bodyRad * 0.46;
        x += Math.cos(warp.ang) * lead;
        y += Math.sin(warp.ang) * lead;
        ctx.translate(x, y);
        ctx.rotate(warp.ang);
        ctx.scale(warp.stretch, warp.squash);
        ctx.beginPath();
        ctx.arc(0, 0, ring, 0, Math.PI * 2);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, ring, 0, Math.PI * 2);
      }
      ctx.strokeStyle = sel.kind === "asteroid" ? "rgba(214, 228, 236, 0.95)" : "rgba(255, 244, 220, 0.95)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }
  }
  drawWarpCharge(ctx, sim, zoom, project, w, h);
  if (!sim.ending) {
    for (const hole of sim.bodies) {
      if (hole.dead || hole.kind !== "hole") continue;
      drawHoleStreaks(ctx, sim, hole, zoom, project, w, h);
    }
    for (const hole of sim.bodies) {
      if (hole.dead || hole.kind !== "hole") continue;
      const d = Math.hypot(hole.x - sw.x, hole.y - sw.y);
      if (d > hole.radius * 80) continue;
      const [hx, hy] = project(hole.x, hole.y);
      if (hx > 28 && hx < w - 28 && hy > 36 && hy < h - 36) continue;
      drawHoleArrow(ctx, w, h, sw.x, sw.y, hole.x, hole.y);
    }
  }
  if (sim.flare > 0 && sim.flareReach > 0) {
    const { edge, core } = starPalette(sim);
    const t = Math.min(1, sim.flare / Math.max(0.2, sim.flareDur));
    const screenR = Math.max(8, t * sim.flareReach * zoom);
    const fade = t > 0.82 ? Math.max(0, 1 - (t - 0.82) / 0.18) : 1;
    const er = edge[0] ?? 255;
    const eg = edge[1] ?? 180;
    const eb = edge[2] ?? 40;
    const cr = core[0] ?? 255;
    const cg = core[1] ?? 230;
    const cb = core[2] ?? 160;
    const ring = skyPhoto("/ui/flare-ring.jpg");
    const tint = ring ? tintFlare(ring, er, eg, eb) : null;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const shell = ctx.createRadialGradient(sx, sy, Math.max(4, screenR * 0.55), sx, sy, screenR * 1.12);
    shell.addColorStop(0, `rgba(${er}, ${eg}, ${eb}, 0)`);
    shell.addColorStop(0.62, `rgba(${er}, ${eg}, ${eb}, ${0.06 * fade})`);
    shell.addColorStop(0.84, `rgba(${cr}, ${cg}, ${cb}, ${0.28 * fade})`);
    shell.addColorStop(1, `rgba(${er}, ${eg}, ${eb}, 0)`);
    ctx.fillStyle = shell;
    ctx.beginPath();
    ctx.arc(sx, sy, screenR * 1.12, 0, Math.PI * 2);
    ctx.fill();
    if (tint) {
      const size = screenR * 2.4;
      ctx.globalAlpha = 0.92 * fade;
      ctx.drawImage(tint, sx - size / 2, sy - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(sx, sy, screenR, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${0.88 * fade})`;
    ctx.lineWidth = Math.max(5, screenR * 0.04);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sx, sy, screenR * 0.96, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${er}, ${eg}, ${eb}, ${0.35 * fade})`;
    ctx.lineWidth = Math.max(14, screenR * 0.12) * fade;
    ctx.stroke();
    ctx.restore();
  }
  if (sim.ending !== "hole") {
    drawReticle(ctx, sim, alpha, zoom, project);
    drawOffscreenThreats(ctx, sim, w, h, project);
  }

  for (const p of sim.particles) {
    const [x, y] = project(p.x, p.y);
    if (x < -16 || y < -16 || x > w + 16 || y > h + 16) continue;
    const alphaP = Math.max(0, p.life / p.max);
    if (p.hot) ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alphaP;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(x, y, p.radius * (p.hot ? 1.35 : 1), 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }
  ctx.globalAlpha = 1;

  if (sim.over) {
    const t = Math.min(1, sim.overTime / 1.4);
    const rad = (40 + t * Math.max(w, h)) * 0.55;
    const g = ctx.createRadialGradient(sx, sy, 8, sx, sy, rad);
    g.addColorStop(0, `rgba(255, 244, 214, ${0.85 - t * 0.4})`);
    g.addColorStop(0.35, `rgba(240, 162, 2, ${0.45 * (1 - t)})`);
    g.addColorStop(1, "rgba(240, 162, 2, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(sx, sy, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  if ((sim.gamma || 0) > 0) drawGamma(ctx, sim, sx, sy, w, h);
  else if (gammaWas > 0) {
    gammaWas = 0;
    if (gammaFilm && !gammaFilm.paused) gammaFilm.pause();
  }
  drawRadio(ctx, sim, project);
  flushTags(ctx);
  veilBirth(ctx, sim, w, h, sx, sy, zoom);
}

function birthEase(t: number) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
}

function veilBirth(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  w: number,
  h: number,
  sx: number,
  sy: number,
  zoom: number,
) {
  if (typeof sim.veil !== "number" || sim.veil < 0) return;
  const starA = birthEase(sim.veil / 3.8);
  const worldA = sim.veil < 2 ? 0 : birthEase((sim.veil - 2) / 3.8);
  if (worldA >= 0.999) return;
  ctx.save();
  ctx.globalAlpha = 1 - worldA;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
  const extra = worldA >= 1 ? 0 : Math.max(0, (starA - worldA) / (1 - worldA));
  if (extra <= 0.001) return;
  ctx.save();
  ctx.globalAlpha = extra;
  drawStar(ctx, sim, sx, sy, zoom);
  ctx.restore();
}

function drawRadio(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  project: (x: number, y: number) => readonly [number, number],
) {
  if (!sim.radioUntil || sim.radioUntil < sim.time) return;
  const scout = sim.bodies.find((b) => b.id === sim.radioId && !b.dead);
  if (!scout) return;
  const [sx, sy] = project(scout.x, scout.y);
  const life = Math.max(0, Math.min(1, (sim.radioUntil - sim.time) / 1.7));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = `rgba(126, 255, 214, ${0.28 + life * 0.5})`;
  ctx.lineWidth = 1.15;
  ctx.setLineDash([4, 7]);
  let n = 0;
  for (const s of sim.bodies) {
    if (n >= 4) break;
    if (s.dead || s.kind !== "ship" || s.team !== 0 || s.traitor || s.look === 8 || s.look === 18) continue;
    const [x, y] = project(s.x, s.y);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(x, y);
    ctx.stroke();
    n++;
  }
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(sx, sy, 8 + (1 - life) * 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawGamma(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  sx: number,
  sy: number,
  w: number,
  h: number,
) {
  const t = Math.min(1, (sim.gamma || 0) / 7);
  const fade = t > 0.9 ? Math.max(0, 1 - (t - 0.9) / 0.1) : 1;
  const video = ensureGammaFilm();
  if (video) {
    video.muted = true;
    video.volume = 0;
    if (gammaWas <= 0) {
      try {
        video.currentTime = 0;
      } catch {
        /* seek before metadata */
      }
    }
    gammaWas = sim.gamma || 0;
    const dur = video.duration;
    if (Number.isFinite(dur) && dur > 0.4) {
      const span = Math.max(0.2, dur - 0.15);
      const target = t * span;
      if (video.readyState >= 1 && Math.abs((video.currentTime || 0) - target) > 0.22) {
        try {
          video.currentTime = Math.min(Math.max(0, dur - 0.05), Math.max(0, target));
        } catch {
          /* ignore a racing seek */
        }
      }
      const rate = span / 7;
      if (Number.isFinite(rate)) video.playbackRate = Math.min(2.2, Math.max(0.5, rate));
    }
    if (video.paused) {
      const play = video.play();
      if (play) play.catch(() => {});
    }
    if (video.readyState >= 2 && video.videoWidth > 0) {
      const vw = video.videoWidth;
      const vh = video.videoHeight || 720;
      const cover = Math.max(w, h) * (1.05 + t * 0.22);
      const scale = cover / Math.max(vw, 1);
      const dw = vw * scale;
      const dh = vh * scale;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(sim.gammaAng || 0);
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = 0.96 * fade;
      ctx.drawImage(video, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    }
  }
  const still = skyPhoto("/ui/grb.jpg");
  if (still && (!video || video.readyState < 2)) {
    const len = Math.max(w, h) * (0.55 + t * 0.7);
    const wide = len * (still.width / Math.max(1, still.height));
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(sim.gammaAng || 0);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.7 * fade;
    ctx.drawImage(still, -wide / 2, -len / 2, wide, len);
    ctx.restore();
  }
  const pulse = 0.55 + Math.sin((sim.gamma || 0) * 6) * 0.12;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.globalCompositeOperation = "lighter";
  const core = ctx.createRadialGradient(0, 0, 2, 0, 0, 70 + t * 40);
  core.addColorStop(0, `rgba(255,255,255,${pulse * fade})`);
  core.addColorStop(0.35, `rgba(186, 120, 255, ${0.28 * fade})`);
  core.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

let gammaFilm: HTMLVideoElement | null = null;
let gammaWas = 0;

function ensureGammaFilm() {
  if (gammaFilm || typeof document === "undefined") return gammaFilm;
  const v = document.createElement("video");
  v.src = "/ui/grb.mp4?v=3";
  v.muted = true;
  v.defaultMuted = true;
  v.volume = 0;
  v.playsInline = true;
  v.preload = "auto";
  v.loop = false;
  v.setAttribute("playsinline", "true");
  v.setAttribute("muted", "");
  gammaFilm = v;
  v.load();
  return v;
}

export function armGammaFilm() {
  const video = ensureGammaFilm();
  if (!video) return;
  video.muted = true;
  video.volume = 0;
  try {
    video.currentTime = 0;
  } catch {
    /* metadata may still be loading */
  }
  const play = video.play();
  if (play) play.catch(() => {});
}

function drawWarpCharge(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  zoom: number,
  project: (x: number, y: number) => readonly [number, number],
  w: number,
  h: number,
) {
  const charge = sim.warpCharge || 0;
  const flash = sim.warpFlash || 0;
  if (charge <= 0 && flash <= 0) {
    if (warpWas > 0 && warpFilm && !warpFilm.paused) warpFilm.pause();
    warpWas = 0;
    return;
  }
  const video = ensureWarpFilm();
  const star = sim.bodies[0];
  if (!star) return;
  const t = Math.min(1, charge / 5);
  const rise = t * t;
  const burst = t > 0.86 ? (t - 0.86) / 0.14 : 0;
  if (video && charge > 0 && warpWas <= 0) {
    try {
      video.currentTime = 0;
    } catch {
      /* seek before metadata */
    }
  }
  warpWas = charge;
  if (video) {
    video.muted = true;
    video.volume = 0;
    const dur = video.duration;
    if (Number.isFinite(dur) && dur > 0.4) {
      const span = Math.max(0.2, dur - 0.35);
      const target = flash > 0.15 && charge <= 0 ? Math.max(0, dur - 0.18) : (charge / 5) * span;
      if (video.readyState >= 1 && Math.abs((video.currentTime || 0) - target) > 0.35) {
        try {
          video.currentTime = Math.min(Math.max(0, dur - 0.05), Math.max(0, target));
        } catch {
          /* ignore a racing seek */
        }
      }
      const rate = span / 5;
      if (Number.isFinite(rate)) video.playbackRate = Math.min(2.5, Math.max(0.5, rate));
    }
    if (video.paused) {
      const play = video.play();
      if (play) play.catch(() => {});
    }
    if (video.readyState >= 2 && video.videoWidth > 0) {
      const vw = video.videoWidth;
      const vh = video.videoHeight || 720;
      const scale = Math.max(w / vw, h / vh);
      const dw = vw * scale;
      const dh = vh * scale;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = Math.min(1, 0.62 + rise * 0.32 + Math.min(1, flash) * 0.28);
      ctx.drawImage(video, (w - dw) / 2, (h - dh) / 2, dw, dh);
      ctx.restore();
    }
  }
  let reach = influenceOf(sim);
  for (const b of sim.bodies) {
    if (b.dead || !b.locked) continue;
    const d = Math.hypot(b.x - star.x, b.y - star.y) + b.radius + 36;
    if (d > reach) reach = d;
  }
  const core = skyPhoto("/ui/warp-core.jpg");
  const ring = skyPhoto("/ui/warp-ring.jpg");
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const b of sim.bodies) {
    if (b.dead || b.kind === "bolt" || b.kind === "beam" || b.kind === "hole") continue;
    const d = Math.hypot(b.x - star.x, b.y - star.y);
    if (b.kind !== "star" && d > reach) continue;
    const [x, y] = project(b.x, b.y);
    const size = Math.max(18, b.radius * zoom * (1.5 + rise * 2.6) + burst * 16);
    if (core) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(sim.time * 0.85 + b.id);
      ctx.globalAlpha = Math.min(1, 0.28 + rise * 0.62 + burst * 0.3);
      ctx.drawImage(core, -size, -size, size * 2, size * 2);
      ctx.restore();
    } else {
      const hue = (b.id * 53 + sim.time * 90) % 360;
      const alpha = Math.min(1, 0.08 + rise * 0.4);
      const glow = ctx.createRadialGradient(x, y, size * 0.08, x, y, size);
      glow.addColorStop(0, `hsla(${hue}, 100%, 88%, ${alpha})`);
      glow.addColorStop(1, `hsla(${(hue + 80) % 360}, 90%, 52%, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (ring) {
    const [sx, sy] = project(star.x, star.y);
    const size = Math.max(w, h) * (0.18 + rise * 1.05 + burst * 0.25);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(sim.time * 0.28);
    ctx.globalAlpha = Math.min(1, 0.22 + rise * 0.7 + burst * 0.2);
    ctx.drawImage(ring, -size / 2, -size / 2, size, size);
    ctx.restore();
  }
  const wash = Math.max(burst, flash);
  if (wash > 0.12) {
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = `rgba(255,255,255,${Math.min(0.72, wash * 0.55)})`;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
}

let warpFilm: HTMLVideoElement | null = null;
let warpWas = 0;

function ensureWarpFilm() {
  if (warpFilm || typeof document === "undefined") return warpFilm;
  const v = document.createElement("video");
  v.src = "/ui/warp.mp4?v=2";
  v.muted = true;
  v.defaultMuted = true;
  v.volume = 0;
  v.playsInline = true;
  v.preload = "auto";
  v.loop = false;
  v.setAttribute("playsinline", "true");
  v.setAttribute("muted", "");
  warpFilm = v;
  v.load();
  return v;
}

export function armWarpFilm() {
  const video = ensureWarpFilm();
  if (!video) return;
  video.muted = true;
  video.volume = 0;
  try {
    video.currentTime = 0;
  } catch {
    /* metadata may still be loading */
  }
  const play = video.play();
  if (play) play.catch(() => {});
}

function drawHoleArrow(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  starX: number,
  starY: number,
  x: number,
  y: number,
) {
  const ang = Math.atan2(-(y - starY), x - starX);
  const cos = Math.cos(ang);
  const sin = Math.sin(ang);
  const inset = 22;
  const scale = Math.min((w / 2 - inset) / Math.max(0.001, Math.abs(cos)), (h / 2 - inset) / Math.max(0.001, Math.abs(sin)));
  ctx.save();
  ctx.translate(w / 2 + cos * scale, h / 2 + sin * scale);
  ctx.rotate(ang);
  ctx.beginPath();
  ctx.moveTo(13, 0);
  ctx.lineTo(-8, 8);
  ctx.lineTo(-8, -8);
  ctx.closePath();
  ctx.fillStyle = "#07080c";
  ctx.fill();
  ctx.strokeStyle = "#e8c56a";
  ctx.lineWidth = 1.7;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();
}

function drawHoleStreaks(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  hole: Body,
  zoom: number,
  project: (x: number, y: number) => readonly [number, number],
  w: number,
  h: number,
) {
  const [hx, hy] = project(hole.x, hole.y);
  const screenR = hole.radius * 60 * zoom;
  const disk = Math.max(12, hole.radius * zoom) * 3.15;
  if (screenR < disk + 18) return;
  if (hx < -screenR || hy < -screenR || hx > w + screenR || hy > h + screenR) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-w, -h, w * 3, h * 3);
  ctx.arc(hx, hy, disk, 0, Math.PI * 2, true);
  ctx.clip("evenodd");
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.globalCompositeOperation = "lighter";
  const count = 16;
  for (let i = 0; i < count; i++) {
    const period = 0.7 + (i % 4) * 0.12;
    const headT = ((sim.time / period) + i * 0.173) % 1;
    const tailT = Math.max(0, headT - 0.22);
    const ang0 = i * 2.399963 + hole.angle;
    const point = (t: number) => {
      const ang = ang0 + t * 2.8 + sim.time * 0.45;
      const rr = screenR + (disk - screenR) * t;
      const bow = Math.sin(ang * 2 + i) * screenR * 0.03 * (1 - t);
      return {
        x: hx + Math.cos(ang) * (rr + bow),
        y: hy + Math.sin(ang) * (rr + bow) * DISK_OPEN,
      };
    };
    const tail = point(tailT);
    const head = point(headT);
    ctx.beginPath();
    const steps = 8;
    for (let s = 0; s <= steps; s++) {
      const p = point(tailT + ((headT - tailT) * s) / steps);
      if (s === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    const ink = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
    ink.addColorStop(0, "rgba(255, 170, 40, 0)");
    ink.addColorStop(0.45, "rgba(255, 186, 64, 0.18)");
    ink.addColorStop(1, "rgba(255, 236, 190, 0.55)");
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.35;
    ctx.stroke();
  }
  ctx.restore();
}

function drawOffscreenMark(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  starX: number,
  starY: number,
  x: number,
  y: number,
  color: string,
) {
  const ang = Math.atan2(-(y - starY), x - starX);
  const cos = Math.cos(ang);
  const sin = Math.sin(ang);
  const inset = 22;
  const scale = Math.min((w / 2 - inset) / Math.max(0.001, Math.abs(cos)), (h / 2 - inset) / Math.max(0.001, Math.abs(sin)));
  ctx.save();
  ctx.translate(w / 2 + cos * scale, h / 2 + sin * scale);
  ctx.rotate(ang);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(11, 0);
  ctx.lineTo(-7, 7);
  ctx.lineTo(-7, -7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawOffscreenThreats(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  w: number,
  h: number,
  project: (x: number, y: number) => readonly [number, number],
) {
  const star = starOf(sim);
  const threats: { x: number; y: number; d: number }[] = [];
  const friends: { x: number; y: number; d: number }[] = [];
  for (const b of sim.bodies) {
    if (b.dead) continue;
    const enemy = b.kind === "rival" || b.kind === "raider" || (b.team === 1 && (b.kind === "ship" || b.kind === "planet"));
    const friend =
      !enemy &&
      ((b.look === 11 && b.team === 0 && (b.kind === "planet" || b.kind === "sun")) ||
        (b.kind === "ship" && b.team === 0 && b.look === 12 && b.parent < 0) ||
        (b.kind === "ship" && b.team === 0 && b.lane === 9));
    if (!enemy && !friend) continue;
    const d = Math.hypot(b.x - star.x, b.y - star.y);
    if (d > (friend ? 3400 : 2400)) continue;
    const [px, py] = project(b.x, b.y);
    if (px > 24 && px < w - 24 && py > 24 && py < h - 24) continue;
    (enemy ? threats : friends).push({ x: b.x, y: b.y, d });
  }
  threats.sort((a, b) => a.d - b.d);
  friends.sort((a, b) => a.d - b.d);
  for (const t of threats.slice(0, 4)) drawOffscreenMark(ctx, w, h, star.x, star.y, t.x, t.y, "rgba(232, 64, 48, 0.95)");
  for (const t of friends.slice(0, 4)) drawOffscreenMark(ctx, w, h, star.x, star.y, t.x, t.y, "rgba(72, 220, 140, 0.95)");
}

function rank(b: Body) {
  if (b.kind === "hole") return -1;
  if (b.sinking) return 6;
  if (b.kind === "asteroid") return 0;
  if (b.kind === "planet") return 1;
  if (b.kind === "rival") return 2;
  if (b.kind === "sun") return 2;
  if (b.kind === "siege") return 1;
  if (b.kind === "raider") return 2;
  if (b.kind === "ship") return 3;
  if (b.kind === "beam") return 5;
  return 4;
}

function starPalette(sim: Sim) {
  const form = massForm(sim.mass);
  return { edge: form.edge as number[], core: form.core as number[] };
}

function hexAlpha(hex: string, a: number) {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function drawSunSphere(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  rad: number,
  angle: number,
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.clip();
  blitSpinMap(ctx, img, x, y, rad, angle);
  const light = ctx.createRadialGradient(x - rad * 0.32, y - rad * 0.36, rad * 0.04, x, y, rad);
  light.addColorStop(0, "rgba(255,255,255,0.34)");
  light.addColorStop(0.38, "rgba(255,255,255,0.05)");
  light.addColorStop(0.72, "rgba(0,0,0,0)");
  light.addColorStop(1, "rgba(0,0,0,0.46)");
  ctx.fillStyle = light;
  ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  ctx.restore();
}

function drawStephensonCore(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  sx: number,
  sy: number,
  rad: number,
) {
  const a = skyPhoto("/ui/stephenson-a.jpg?v=2");
  if (!a) return;
  const breathe = 1 + Math.sin(sim.time * 0.7) * 0.03;
  drawSunSphere(ctx, a, sx, sy, rad * breathe, starOf(sim).angle);
}

function drawBetelgeuseCore(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  sx: number,
  sy: number,
  rad: number,
) {
  const a = skyPhoto("/ui/betelgeuse-dark.jpg?v=2");
  if (!a) return;
  const breathe = 1 + Math.sin(sim.time * 1.6) * 0.04 + Math.sin(sim.time * 3.4) * 0.015;
  drawSunSphere(ctx, a, sx, sy, rad * breathe, starOf(sim).angle);
}

function drawGodRays(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  rad: number,
  time: number,
  rgb: string,
  count: number,
  reach: number,
) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.globalCompositeOperation = "lighter";
  const paint = (spin: number, n: number, width: number, alpha: number) => {
    ctx.save();
    ctx.rotate(spin);
    for (let i = 0; i < n; i++) {
      const pulse = 0.55 + 0.45 * Math.sin(time * 1.7 + i * 1.3);
      const len = rad * reach * (0.7 + pulse * 0.5);
      ctx.save();
      ctx.rotate((i / n) * Math.PI * 2);
      const g = ctx.createLinearGradient(rad * 0.4, 0, len, 0);
      g.addColorStop(0, `rgba(${rgb}, ${alpha * pulse})`);
      g.addColorStop(0.4, `rgba(${rgb}, ${alpha * pulse * 0.32})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rad * 0.25, -rad * width);
      ctx.lineTo(len, -rad * width * 0.12);
      ctx.lineTo(len, rad * width * 0.12);
      ctx.lineTo(rad * 0.25, rad * width);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  };
  paint(time * 0.18, count, 0.05, 0.5);
  paint(-time * 0.09 + 0.6, Math.max(6, count - 4), 0.08, 0.26);
  ctx.restore();
}

const ASCEND_FOR = 1.15;
let ascendFilm: HTMLVideoElement | null = null;
let ascendWas = 0;
let filmScratch: HTMLCanvasElement | null = null;

function armFilm(src: string, current: HTMLVideoElement | null) {
  if (current || typeof document === "undefined") return current;
  const v = document.createElement("video");
  v.src = src;
  v.muted = true;
  v.defaultMuted = true;
  v.volume = 0;
  v.playsInline = true;
  v.preload = "auto";
  v.loop = false;
  v.setAttribute("playsinline", "true");
  v.setAttribute("muted", "");
  v.load();
  return v;
}

function ensureAscendFilm() {
  ascendFilm = armFilm("/ui/ascend.mp4?v=6", ascendFilm);
  return ascendFilm;
}

function scrubFilm(video: HTMLVideoElement, u: number, span: number) {
  video.muted = true;
  video.volume = 0;
  const dur = video.duration;
  if (Number.isFinite(dur) && dur > 0.4) {
    const target = Math.min(1, Math.max(0, u)) * Math.max(0.05, dur - 0.06);
    if (video.readyState >= 1 && Math.abs((video.currentTime || 0) - target) > 0.08) {
      try {
        video.currentTime = Math.min(Math.max(0, dur - 0.04), Math.max(0, target));
      } catch {
        /* ignore a racing seek */
      }
    }
    const rate = dur / Math.max(0.2, span);
    if (Number.isFinite(rate)) video.playbackRate = Math.min(8, Math.max(0.5, rate));
  }
  if (video.paused) {
    const play = video.play();
    if (play) play.catch(() => {});
  }
}

function blitMaskedFilm(
  ctx: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  sx: number,
  sy: number,
  cover: number,
  alpha: number,
) {
  if (video.readyState < 2 || video.videoWidth <= 0 || alpha <= 0.01) return;
  const size = 512;
  if (!filmScratch) {
    filmScratch = document.createElement("canvas");
    filmScratch.width = size;
    filmScratch.height = size;
  }
  const sctx = filmScratch.getContext("2d");
  if (!sctx) return;
  sctx.setTransform(1, 0, 0, 1, 0, 0);
  sctx.globalCompositeOperation = "source-over";
  sctx.clearRect(0, 0, size, size);
  sctx.drawImage(video, 0, 0, size, size);
  sctx.globalCompositeOperation = "destination-in";
  const mask = sctx.createRadialGradient(size / 2, size / 2, size * 0.04, size / 2, size / 2, size * 0.5);
  mask.addColorStop(0, "rgba(0,0,0,1)");
  mask.addColorStop(0.7, "rgba(0,0,0,1)");
  mask.addColorStop(0.9, "rgba(0,0,0,0.35)");
  mask.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = mask;
  sctx.fillRect(0, 0, size, size);
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = alpha;
  ctx.drawImage(filmScratch, sx - cover / 2, sy - cover / 2, cover, cover);
  ctx.restore();
}

function drawAscendBurst(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  sx: number,
  sy: number,
  rad: number,
) {
  const left = sim.ascend || 0;
  const u = 1 - Math.min(1, left / ASCEND_FOR);
  const env = u < 0.05 ? u / 0.05 : u > 0.78 ? Math.max(0, (1 - u) / 0.22) : 1;
  const video = ensureAscendFilm();
  if (video && ascendWas <= 0) {
    try {
      video.currentTime = 0;
    } catch {
      /* seek before metadata */
    }
  }
  if (video) scrubFilm(video, u, ASCEND_FOR);
  const cover = Math.max(rad * 5.1, 124);
  if (video) blitMaskedFilm(ctx, video, sx, sy, cover, 0.96 * env);
  ascendWas = left;
  const glowR = Math.max(rad * 2.55, 78);
  const glow = ctx.createRadialGradient(sx, sy, rad * 0.12, sx, sy, glowR);
  glow.addColorStop(0, `rgba(255, 246, 210, ${0.62 * env})`);
  glow.addColorStop(0.34, `rgba(255, 196, 64, ${0.28 * env})`);
  glow.addColorStop(1, "rgba(240, 160, 40, 0)");
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  drawGodRays(ctx, sx, sy, rad, sim.time * 2.4, "255, 214, 96", 10, 1.7 * env + 0.35);
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  sx: number,
  sy: number,
  zoom: number,
) {
  const star = starOf(sim);
  if (sim.rebirth === "hole" && sim.rebirthPhase === "line") return;
  const { edge, core } = starPalette(sim);
  const fed = Math.max(0, Math.min(1, sim.fed));
  const pulse = sim.juice ? 1 + Math.sin(sim.time * 2.2) * 0.02 : 1;
  const size = 1 + fed * 0.06;
  let rad = star.radius * size * zoom * pulse;
  if (sim.ending === "burn") rad = Math.max(2, star.radius * (1 - sim.endingTime / 2.1)) * zoom;
  const collapsing = sim.ending === "hole" || (sim.rebirth === "hole" && (sim.rebirthPhase === "drink" || sim.rebirthPhase === "shrink"));
  const edgeR = edge[0] ?? 255;
  const edgeG = edge[1] ?? 180;
  const edgeB = edge[2] ?? 40;
  const coreR = core[0] ?? 255;
  const coreG = core[1] ?? 230;
  const coreB = core[2] ?? 180;
  const coreInner = `rgb(${coreR}, ${coreG}, ${coreB})`;
  const coreMid = `rgb(${Math.min(255, Math.round(edgeR * 0.45 + coreR * 0.55))}, ${Math.min(255, Math.round(edgeG * 0.45 + coreG * 0.55))}, ${Math.min(255, Math.round(edgeB * 0.45 + coreB * 0.55))})`;
  const layer = massReadout(sim.mass).layer;
  const bright = layer === 4 ? 0.42 + fed * 0.1 : layer === 2 ? 0.46 + fed * 0.1 : 0.28 + fed * 0.16;
  let spin = 0;
  if (sim.ending === "void") {
    const maw = sim.bodies.find((b) => b.id === sim.voidId && b.kind === "hole");
    if (maw) spin = Math.atan2(-(maw.y - star.y), maw.x - star.x);
  }
  const nearHole = sim.ending !== "void" && !collapsing ? tidalAt(sim, star.x, star.y) : null;
  ctx.save();
  if (sim.ending === "void") {
    const stretch = 1 + sim.endingTime * 3.6;
    const squash = Math.max(0.07, 1 - sim.endingTime * 0.46);
    ctx.translate(sx, sy);
    ctx.rotate(spin);
    ctx.translate((stretch - 1) * rad * 0.42, 0);
    ctx.scale(stretch, squash);
    ctx.translate(-sx, -sy);
  } else if (nearHole && nearHole.fall > 0.08) {
    ctx.translate(sx, sy);
    ctx.rotate(nearHole.ang);
    ctx.translate((nearHole.stretch - 1) * rad * 0.42, 0);
    ctx.scale(nearHole.stretch, nearHole.squash);
    ctx.rotate(-nearHole.ang);
    ctx.translate(-sx, -sy);
  }

  if (collapsing) {
    const morph = sim.ending === "hole" ? Math.min(1, sim.endingTime / 0.7) : 1;
    ctx.globalAlpha = Math.max(0, 1 - morph);
  }

  if ((sim.ascend || 0) > 0 && sim.ending !== "void") drawAscendBurst(ctx, sim, sx, sy, rad);
  else if (ascendWas > 0) {
    ascendWas = 0;
    if (ascendFilm && !ascendFilm.paused) ascendFilm.pause();
  }

  if (layer >= 2 && sim.ending !== "void" && !collapsing) {
    const ray = layer === 2
      ? { rgb: "255, 255, 255", n: 12, reach: 2.9 }
      : layer === 3
        ? { rgb: "255, 146, 42", n: 14, reach: 2.4 }
        : { rgb: "210, 78, 28", n: 14, reach: 2.4 };
    drawGodRays(ctx, sx, sy, rad, sim.time, ray.rgb, ray.n, ray.reach);
  }

  const haloReach = layer === 4 ? 3.6 : layer === 3 ? 1.45 : 2.3 + fed * 0.5;
  const halo = ctx.createRadialGradient(sx, sy, rad * 0.2, sx, sy, rad * haloReach);
  halo.addColorStop(0, `rgba(${edgeR}, ${edgeG}, ${edgeB}, ${bright})`);
  halo.addColorStop(0.45, `rgba(${edgeR}, ${edgeG}, ${edgeB}, ${bright * 0.35})`);
  halo.addColorStop(1, `rgba(${edgeR}, ${edgeG}, ${edgeB}, 0)`);
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(sx, sy, rad * haloReach, 0, Math.PI * 2);
  ctx.fill();

  const bodyReach = layer === 4 ? 1.12 : layer === 3 ? 1.05 : 1.55;
  const drift = layer === 3 || layer === 4 ? Math.sin(sim.time * (layer === 4 ? 0.45 : 0.9)) * rad * 0.14 : 0;
  const driftY = layer === 3 || layer === 4 ? Math.cos(sim.time * (layer === 4 ? 0.38 : 0.72)) * rad * 0.11 : 0;
  const body = ctx.createRadialGradient(sx - rad * 0.22 + drift, sy - rad * 0.26 + driftY, rad * 0.04, sx, sy, rad * bodyReach);
  body.addColorStop(0, coreInner);
  body.addColorStop(0.22, coreMid);
  if (layer === 3 || layer === 4) {
    body.addColorStop(0.62, `rgba(${edgeR}, ${edgeG}, ${edgeB}, 0.98)`);
    body.addColorStop(0.86, `rgba(${edgeR}, ${edgeG}, ${edgeB}, 0.9)`);
    body.addColorStop(1, `rgba(${edgeR}, ${edgeG}, ${edgeB}, 0.12)`);
  } else {
    body.addColorStop(0.48, `rgba(${edgeR}, ${edgeG}, ${edgeB}, 0.92)`);
    body.addColorStop(0.72, `rgba(${edgeR}, ${edgeG}, ${edgeB}, 0.38)`);
    body.addColorStop(1, `rgba(${edgeR}, ${edgeG}, ${edgeB}, 0)`);
  }
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(sx, sy, rad * bodyReach, 0, Math.PI * 2);
  ctx.fill();
  if (layer === 3 && sim.ending !== "void") drawBetelgeuseCore(ctx, sim, sx, sy, rad);
  else if (layer === 4 && sim.ending !== "void") {
    drawStephensonCore(ctx, sim, sx, sy, rad);
    ctx.save();
    ctx.shadowColor = "rgba(255, 196, 80, 0.95)";
    ctx.shadowBlur = Math.max(5, rad * 0.16);
    ctx.beginPath();
    ctx.arc(sx, sy, rad * 1.015, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 214, 120, 0.95)";
    ctx.lineWidth = Math.max(1.2, rad * 0.028);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255, 236, 180, 0.85)";
    ctx.lineWidth = Math.max(0.6, rad * 0.01);
    ctx.stroke();
    ctx.restore();
  } else if (sim.ending !== "void") {
    const src = layer === 0
      ? "/ui/brown-dwarf.jpg?v=2"
      : layer === 1
        ? "/ui/yellow-star.jpg?v=2"
        : "/ui/brilliant-star.jpg?v=2";
    const granules = skyPhoto(src);
    if (granules) drawSunSphere(ctx, granules, sx, sy, rad * 0.98, star.angle);
  }

  if (collapsing) {
    const morph = sim.ending === "hole" ? Math.min(1, sim.endingTime / 0.7) : 1;
    const fade = sim.rebirthPhase === "shrink"
      ? Math.max(0, 1 - Math.max(0, (sim.rebirthTime || 0) - 1.05) / 0.7)
      : Math.max(morph, 0.9);
    ctx.restore();
    ctx.save();
    drawCloseShow(ctx, sx, sy, Math.max(rad, 2), sim.time, Math.min(1, fade));
    ctx.restore();
    return;
  }

  if (layer === 3 && sim.ending !== "void") {
    for (let i = 0; i < 7; i++) {
      const a = sim.time * (0.7 + i * 0.17) + i * 1.15;
      const reach = rad * (0.28 + (i % 3) * 0.16);
      const ox = Math.cos(a) * reach;
      const oy = Math.sin(a * 0.73 + i) * reach * 0.82;
      const blob = ctx.createRadialGradient(sx + ox, sy + oy, rad * 0.02, sx + ox, sy + oy, rad * 0.34);
      blob.addColorStop(0, i % 2 === 0 ? "rgba(255, 170, 60, 0.45)" : "rgba(180, 36, 8, 0.4)");
      blob.addColorStop(0.45, "rgba(120, 24, 4, 0.16)");
      blob.addColorStop(1, "rgba(120, 16, 0, 0)");
      ctx.fillStyle = blob;
      ctx.beginPath();
      ctx.arc(sx + ox, sy + oy, rad * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }
    const glow = 0.22 + Math.sin(sim.time * 2.2) * 0.08;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.beginPath();
    ctx.arc(sx, sy, rad * 1.06, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 186, 64, ${glow})`;
    ctx.lineWidth = Math.max(3.5, rad * 0.07);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sx, sy, rad * 1.01, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 226, 140, ${0.38 + glow * 0.45})`;
    ctx.lineWidth = Math.max(1.15, rad * 0.016);
    ctx.stroke();
    ctx.restore();
  }

  if (star.flash > 0) {
    const flash = ctx.createRadialGradient(sx, sy, rad * 0.05, sx, sy, rad * 1.15);
    flash.addColorStop(0, `rgba(255,255,255,${Math.min(0.7, star.flash * 2.2)})`);
    flash.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = flash;
    ctx.beginPath();
    ctx.arc(sx, sy, rad * 1.15, 0, Math.PI * 2);
    ctx.fill();
  }
  if (sim.selectedId === star.id && !sim.ending) {
    const mul = selectRingMul(rad);
    const weight = mul > 1.2 ? Math.min(2.6, 1 + Math.log2(mul) * 0.28) : 1;
    ctx.beginPath();
    ctx.arc(sx, sy, rad * 1.16 * mul, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 236, 190, 0.95)";
    ctx.lineWidth = Math.max(1.05, rad * 0.028) * weight;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sx, sy, rad * 1.28 * mul, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 210, 120, 0.72)";
    ctx.lineWidth = Math.max(1.35, rad * 0.04) * weight;
    ctx.stroke();
  }
  ctx.restore();
  if (nearHole && nearHole.fall > 0.08) {
    drawTidalTail(ctx, sx, sy, sx + (nearHole.hx - star.x) * zoom, sy - (nearHole.hy - star.y) * zoom, nearHole.fall, rad);
  } else if (sim.ending === "void") {
    const maw = sim.bodies.find((b) => b.id === sim.voidId && b.kind === "hole");
    if (maw) {
      const fall = Math.min(1, 0.55 + sim.endingTime * 0.35);
      drawTidalTail(ctx, sx, sy, sx + (maw.x - star.x) * zoom, sy - (maw.y - star.y) * zoom, fall, rad);
    }
  }
}

const DISK_OPEN = 0.58;

function paintFilaments(ctx: CanvasRenderingContext2D, rad: number, time: number, gain: number) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const lanes = [1.15, 1.36, 1.62, 1.94, 2.32, 2.76, 3.24];
  for (let lane = lanes.length - 1; lane >= 0; lane--) {
    const u = lane / (lanes.length - 1);
    const orbit = rad * (lanes[lane] ?? 2);
    const omega = 7.6 / Math.pow(lanes[lane] ?? 2, 1.5);
    const amp = rad * (0.016 + u * 0.028);
    const hairs = lane < 2 ? 26 : lane < 5 ? 18 : 12;
    const width = Math.max(0.65, rad * (0.034 - u * 0.022));
    for (let i = 0; i < hairs; i++) {
      const seed = lane * 19.7 + i * 2.399963;
      const span = 0.38 + (i % 5) * 0.09;
      const a0 = seed + time * omega;
      const a1 = a0 + span;
      const mid = (a0 + a1) * 0.5;
      const wob = (a: number, k = 1) => Math.sin(a * 5 + time * 6.2 + seed) * amp * k + Math.sin(a * 2 - time * 3.1 + seed * 0.7) * amp * 0.45 * k;
      const r0 = orbit + wob(a0);
      const r1 = orbit + wob(a1);
      const rm = orbit + wob(mid, 1.7);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0);
      ctx.quadraticCurveTo(Math.cos(mid) * rm, Math.sin(mid) * rm, Math.cos(a1) * r1, Math.sin(a1) * r1);
      const hot = Math.pow(Math.max(0, Math.cos(mid)), 1.6);
      const near = Math.max(0, Math.sin(mid));
      const inner = 1 - u;
      const g = Math.round(150 + 86 * inner + 28 * hot);
      const b = Math.round(36 + 70 * hot + 48 * inner);
      const alpha = (0.2 + inner * 0.5 + hot * 0.28) * (0.62 + near * 0.55) * gain;
      ctx.strokeStyle = `rgba(255,${Math.min(255, g)},${Math.min(255, b)},${Math.min(1, alpha)})`;
      ctx.lineWidth = width * (0.7 + hot * 0.9) * (i % 3 === 0 ? 0.45 : 1);
      ctx.stroke();
    }
  }
}

export function armSealFilm() {}

function drawCloseShow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  core: number,
  time: number,
  alpha: number,
) {
  const tr = ctx.getTransform();
  const viewW = ctx.canvas.width / (tr.a || 1);
  const viewH = ctx.canvas.height / (tr.d || 1);
  const view = Math.max(viewW, viewH);
  const fade = Math.max(0, Math.min(1, alpha));
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = fade;
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (let arm = 0; arm < 3; arm++) {
    for (let hair = 0; hair < 2; hair++) {
      const base = time * 2.6 + (arm / 3) * Math.PI * 2 + hair * 0.16;
      ctx.beginPath();
      const steps = 22;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const ease = t * t;
        const rr = view * 0.46 * (1 - ease) + core * 3.15 * ease + hair * 8;
        const aa = base + t * 4.2;
        const px = Math.cos(aa) * rr;
        const py = Math.sin(aa) * rr * DISK_OPEN;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = `rgba(255, ${210 - hair * 28}, ${78 + hair * 24}, ${0.34 - hair * 0.12})`;
      ctx.lineWidth = 2.4 - hair * 0.8;
      ctx.stroke();
    }
  }
  const jetReach = Math.max(core * 4.2, Math.min(view * 0.42, Math.max(72, core * 11)));
  for (const side of [-1, 1]) {
    const beam = ctx.createLinearGradient(0, side * core * 0.7, 0, side * jetReach);
    beam.addColorStop(0, "rgba(255, 244, 210, 0)");
    beam.addColorStop(0.12, "rgba(255, 220, 140, 0.72)");
    beam.addColorStop(0.45, "rgba(255, 176, 48, 0.28)");
    beam.addColorStop(1, "rgba(255, 140, 30, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(-core * 0.28, side * core * 0.75);
    ctx.lineTo(core * 0.28, side * core * 0.75);
    ctx.lineTo(core * 0.04, side * jetReach);
    ctx.lineTo(-core * 0.04, side * jetReach);
    ctx.closePath();
    ctx.fill();
    for (let i = 0; i < 7; i++) {
      const flick = (time * 1.6 + i / 7) % 1;
      const y = side * (core + flick * (jetReach - core));
      ctx.fillStyle = `rgba(255, 250, 230, ${(1 - flick) * 0.9})`;
      ctx.beginPath();
      ctx.arc(Math.sin(time * 3 + i) * core * 0.06, y, Math.max(0.8, core * 0.035 * (1 - flick * 0.5)), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const pulse = (time * 0.85) % 1;
  ctx.beginPath();
  ctx.ellipse(0, 0, core * (2.2 + pulse * 6.5), core * (2.2 + pulse * 6.5) * DISK_OPEN, 0, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(255, 196, 80, ${(1 - pulse) * 0.4})`;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
  drawGargantua(ctx, x, y, Math.max(2, core), time * 3.1);
}
function drawSealBurst(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  hole: { orbitR: number; radius: number },
  px: number,
  py: number,
  zoom: number,
) {
  const left = sim.sealLeft || 0;
  const alpha = Math.max(0, Math.min(1, (6 - left) / 0.28, left / 0.55));
  drawCloseShow(ctx, px, py, Math.max(2, hole.radius * zoom), sim.time, alpha);
}

function drawGargantua(ctx: CanvasRenderingContext2D, x: number, y: number, rad: number, time: number) {
  ctx.save();
  ctx.translate(x, y);
  const glow = ctx.createRadialGradient(0, 0, rad * 0.8, 0, 0, rad * 4.4);
  glow.addColorStop(0, "rgba(255, 214, 120, 0)");
  glow.addColorStop(0.42, "rgba(255, 176, 48, 0.14)");
  glow.addColorStop(0.7, "rgba(255, 140, 32, 0.05)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, rad * 4.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.scale(1, DISK_OPEN);
  const disk = ctx.createRadialGradient(0, 0, rad * 1.02, 0, 0, rad * 3.35);
  disk.addColorStop(0, "rgba(255, 220, 140, 0)");
  disk.addColorStop(0.14, "rgba(255, 198, 84, 0.34)");
  disk.addColorStop(0.42, "rgba(255, 150, 32, 0.16)");
  disk.addColorStop(1, "rgba(80, 36, 6, 0)");
  ctx.fillStyle = disk;
  ctx.beginPath();
  ctx.arc(0, 0, rad * 3.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.scale(1, DISK_OPEN);
  paintFilaments(ctx, rad, time, 0.92);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(0, 0, rad, 0, Math.PI * 2);
  ctx.fillStyle = "#000";
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.rect(-rad * 5, rad * 0.72, rad * 10, rad * 3.2);
  ctx.clip();
  ctx.globalCompositeOperation = "lighter";
  ctx.scale(1, DISK_OPEN);
  paintFilaments(ctx, rad, time, 0.72);
  ctx.restore();

  ctx.globalCompositeOperation = "lighter";
  ctx.beginPath();
  ctx.arc(0, 0, rad * 1.07, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 186, 70, 0.85)";
  ctx.lineWidth = Math.max(1.2, rad * 0.055);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, rad * 1.02, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 248, 220, 0.95)";
  ctx.lineWidth = Math.max(0.8, rad * 0.02);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, rad * 1.045, Math.PI * 0.08, Math.PI * 0.92);
  ctx.strokeStyle = "rgba(255, 252, 236, 0.95)";
  ctx.lineWidth = Math.max(1.3, rad * 0.04);
  ctx.stroke();

  const glint = time * 8.2;
  for (let i = 0; i < 3; i++) {
    const a = glint * (1 - i * 0.18) + i * 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, rad * (1.03 + i * 0.012), a - 0.42, a + 0.28);
    ctx.strokeStyle = `rgba(255, 252, 240, ${0.75 - i * 0.18})`;
    ctx.lineWidth = Math.max(1, rad * 0.028);
    ctx.stroke();
  }

  for (let i = 0; i < 5; i++) {
    const orbit = rad * (1.28 + i * 0.34);
    const a = time * (7.2 / Math.pow(1.2 + i * 0.34, 1.45)) + i * 1.7;
    const kx = Math.cos(a) * orbit;
    const ky = Math.sin(a) * orbit * DISK_OPEN;
    if (kx * kx + ky * ky < rad * rad * 1.12) continue;
    const hot = Math.pow(Math.max(0, Math.cos(a)), 1.4);
    ctx.fillStyle = hot > 0.45 ? "rgba(255, 252, 236, 0.95)" : "rgba(255, 196, 80, 0.75)";
    ctx.beginPath();
    ctx.ellipse(kx, ky, Math.max(1.1, rad * 0.055 * (1 + hot)), Math.max(0.6, rad * 0.028), a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

let tidalTime = Number.NaN;
let tidalCount = -1;
const frameHoles: Body[] = [];
function holesNow(sim: Sim) {
  if (tidalTime === sim.time && tidalCount === sim.bodies.length) return frameHoles;
  tidalTime = sim.time;
  tidalCount = sim.bodies.length;
  frameHoles.length = 0;
  for (let i = 0; i < sim.bodies.length; i++) {
    const hole = sim.bodies[i];
    if (!hole.dead && hole.kind === "hole") frameHoles.push(hole);
  }
  return frameHoles;
}
function tidalAt(sim: Sim, x: number, y: number) {
  const holes = holesNow(sim);
  let best: { hx: number; hy: number; fall: number; ang: number; stretch: number; squash: number } | null = null;
  for (let i = 0; i < holes.length; i++) {
    const h = holes[i];
    const dx = h.x - x;
    const dy = h.y - y;
    const d = Math.hypot(dx, dy) || 1;
    const reach = Math.max(280, h.radius * 30);
    if (d >= reach) continue;
    const fall = 1 - d / reach;
    if (best && fall <= best.fall) continue;
    best = {
      hx: h.x,
      hy: h.y,
      fall,
      ang: Math.atan2(-dy, dx),
      stretch: 1 + fall * fall * 6.4,
      squash: Math.max(0.12, 1 - fall * 0.88),
    };
  }
  return best;
}

function warpTint(b: Body) {
  if (b.kind === "planet") return `hsla(${b.hue}, 62%, 64%, 0.9)`;
  if (b.kind === "asteroid") return "rgba(214, 206, 190, 0.85)";
  if (b.kind === "sun" || b.kind === "rival") return "rgba(255, 196, 90, 0.9)";
  return "rgba(255, 228, 186, 0.8)";
}

function drawTidalTail(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  hx: number,
  hy: number,
  fall: number,
  rad: number,
) {
  if (fall < 0.1) return;
  const ang = Math.atan2(hy - py, hx - px);
  const dist = Math.hypot(hx - px, hy - py);
  const len = Math.min(dist * 0.94, rad * (1.6 + fall * 16));
  const half = rad * Math.max(0.12, 0.9 - fall * 0.78);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(ang);
  ctx.globalCompositeOperation = "lighter";
  const ink = ctx.createLinearGradient(0, 0, len, 0);
  ink.addColorStop(0, `rgba(255, 220, 150, ${0.05 + fall * 0.28})`);
  ink.addColorStop(0.35, `rgba(255, 168, 48, ${0.18 + fall * 0.35})`);
  ink.addColorStop(1, "rgba(255, 140, 30, 0)");
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(0, -half);
  ctx.quadraticCurveTo(len * 0.45, -half * 0.15, len, 0);
  ctx.quadraticCurveTo(len * 0.45, half * 0.15, 0, half);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(rad * 0.15, 0);
  ctx.lineTo(len * (0.62 + fall * 0.3), 0);
  ctx.strokeStyle = `rgba(255, 246, 220, ${0.25 + fall * 0.55})`;
  ctx.lineWidth = Math.max(0.8, rad * (0.12 - fall * 0.06));
  ctx.stroke();
  ctx.restore();
}

function drawWarpGhost(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  hx: number,
  hy: number,
  rad: number,
  fall: number,
  color: string,
) {
  if (fall < 0.42) return;
  const ang = Math.atan2(hy - py, hx - px);
  const dist = Math.hypot(hx - px, hy - py);
  const along = Math.min(dist * 0.72, rad * (4 + fall * 10));
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(ang);
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = Math.min(0.8, (fall - 0.42) * 1.35);
  for (let i = 0; i < 3; i++) {
    const t = 0.22 + i * 0.22;
    const gx = along * t;
    const gy = 0;
    const rx = rad * (0.85 + fall * 1.4) * (1 - t * 0.35);
    const ry = rad * Math.max(0.08, 0.55 - fall * 0.4 - i * 0.06);
    ctx.beginPath();
    ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.restore();
}

function drawBody(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  b: Body,
  alpha: number,
  zoom: number,
  project: (x: number, y: number) => readonly [number, number],
  starX: number,
  starY: number,
) {
  const pos = lerpBody(b, alpha);
  const [px, py] = project(pos.x, pos.y);
  const rad = b.kind === "ship" || b.kind === "raider"
    ? Math.max(1.04, b.radius * zoom) / 2.5
    : b.kind === "planet"
      ? b.radius * zoom
      : Math.max(1.5, b.radius * zoom);
  let span = rad * 1.4 + 32;
  if (b.kind === "hole") span = Math.max(span, b.radius * zoom * 4.8);
  else if (b.name === "Earth" || b.name === "Nibiru") span = rad * 3.6;
  else if (b.life >= 7 && b.team === 0) span = Math.max(span, rad * 2);
  if (b.comet || b.sinking) span = Math.max(span, 180);
  if (px < -span || py < -span || px > frameW + span || py > frameH + span) return;

  if ((b.comet || b.sinking) && b.trail.length > 1) {
    ctx.beginPath();
    b.trail.forEach((p, i) => {
      const [x, y] = project(p.x, p.y);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = b.sinking ? "rgba(255, 214, 120, 0.7)" : "rgba(159, 215, 232, 0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  if (b.kind === "ship" && b.team === 0 && !b.traitor && b.grace > 0.04) return;

  const warp = b.kind === "hole" || b.kind === "bolt" || b.kind === "beam" ? null : tidalAt(sim, pos.x, pos.y);
  const paintSprite = () => {
  if (b.kind === "asteroid") drawAsteroid(ctx, b, px, py, rad);
  else if (b.kind === "planet") {
    if ((b.dawn || 0) > 0) drawLifeDawn(ctx, px, py, rad, b.dawn || 0);
    drawPlanet(ctx, sim, b, px, py, rad, starX, starY);
    if (b.team === 0 && b.affinity === 2 && Math.floor(b.life) >= 3) drawWard(ctx, px, py, rad, "Warden");
    else if (b.team === 0 && b.affinity === 3 && Math.floor(b.life) >= 1) drawManaHalo(ctx, px, py, rad);
    else if ((b.name === "Earth" || b.name === "Nibiru") && sim.bodies.some((s) => !s.dead && s.kind === "ship" && s.look === 8 && s.lane === 4 && s.team === 0 && Math.hypot(s.x - b.x, s.y - b.y) < b.radius + 80)) {
      drawWard(ctx, px, py, rad, b.name);
    }
  }
  else if (b.kind === "hole") {
    if (sim.sealId === b.id && (sim.sealLeft || 0) > 0) drawSealBurst(ctx, sim, b, px, py, zoom);
    else drawGargantua(ctx, px, py, Math.max(8, b.radius * zoom), sim.time + b.angle);
  }
  else if (b.kind === "rival") drawRival(ctx, sim, b, px, py, rad);
  else if (b.kind === "sun") {
    if (b.look === 11) drawBlueSun(ctx, px, py, rad);
    else if (b.look === 9 || b.look === 13) drawRival(ctx, sim, b, px, py, rad);
    else {
      drawCompanion(ctx, px, py, rad, b.angle);
      if (b.locked && b.name) {
        tag({
          x: px,
          y: py - rad * 1.9 - 6,
          text: b.name,
          font: "600 11px Outfit, sans-serif",
          fill: "#ffe7a8",
          stroke: "rgba(0, 0, 0, 0.78)",
        });
      }
    }
  }
  else if (b.kind === "siege") {
    drawSiege(ctx, b, px, py, rad);
    if (b.life >= 1 && b.cool <= 0 && b.lifeStun > 0.04) {
      const [tx, ty] = project(b.anchorX, b.anchorY);
      drawSiegeLightning(ctx, px, py, rad, Math.min(1, b.lifeStun / 3), tx, ty);
    }
  }
  else if (b.kind === "ship") {
    drawShipField(ctx, b, px, py, rad);
    const color = rankColor(shipLevel(sim, b));
    const hostile = b.team === 1;
    const spectral = !hostile && shipLevel(sim, b) >= 6;
    if (b.look === 17) drawCelestial(ctx, b, px, py, Math.max(3.2, rad * 1.35), sim.time);
    else if (b.look === 12 || b.look === 18) drawSaucer(ctx, b, px, py, rad, sim.time);
    else if (b.look === 8) drawTug(ctx, b, px, py, rad, color, hostile, spectral);
    else drawChevron(ctx, b, px, py, color, rad, hostile, spectral);
    if (b.look === 16 && b.hp > b.maxHp * 0.4) drawWard(ctx, px, py, rad * 3.4, "Warden");
  }
  else if (b.kind === "raider") {
    drawShipField(ctx, b, px, py, rad);
    drawChevron(ctx, b, px, py, "#e85d4c", rad, true);
  }
  else if (b.kind === "bolt") {
    ctx.fillStyle = b.mark >= 2 ? "#ffb15a" : b.team === 1 ? "#e85d4c" : "#efeae0";
    ctx.beginPath();
    ctx.arc(px, py, Math.max(1.6, rad), 0, Math.PI * 2);
    ctx.fill();
  } else if (b.kind === "beam") {
    const [x2, y2] = project(b.vx, b.vy);
    const heal = b.volatile;
    const tug = b.look === 1;
    const siegeBeam = b.look === 2;
    const apexBeam = b.look === 3;
    if (siegeBeam) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = "rgba(255, 40, 28, 0.28)";
      ctx.lineWidth = 22;
      ctx.stroke();
      ctx.strokeStyle = "#ff2a1c";
      ctx.lineWidth = 3.2;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 220, 214, 0.95)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    } else if (b.look === 7) {
      const hue = Number.isFinite(b.hue) ? b.hue : 280;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `hsla(${hue}, 100%, 72%, 0.35)`;
      ctx.lineWidth = 3.2;
      ctx.stroke();
      ctx.strokeStyle = `hsla(${(hue + 36) % 360}, 100%, 78%, 0.9)`;
      ctx.lineWidth = 1.05;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
      ctx.lineWidth = 0.45;
      ctx.stroke();
      ctx.restore();
    } else if (b.look === 5) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = "rgba(80, 170, 255, 0.35)";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.strokeStyle = "#3aa0ff";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.strokeStyle = "#eaf6ff";
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    } else if (apexBeam) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = "rgba(255, 214, 130, 0.22)";
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 250, 236, 0.95)";
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.restore();
    } else if (!tug && !heal && b.look === 0) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = "rgba(255, 36, 24, 0.28)";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = "#ff2418";
      ctx.lineWidth = 1.05;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 236, 230, 0.95)";
      ctx.lineWidth = 0.4;
      ctx.stroke();
      ctx.restore();
    } else if (b.look === 4) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = "rgba(40, 220, 110, 0.45)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = "#7dffb0";
      ctx.lineWidth = 0.55;
      ctx.stroke();
      ctx.restore();
    } else {
    ctx.strokeStyle = tug
      ? "rgba(255, 196, 90, 0.75)"
      : heal
        ? "rgba(80, 255, 150, 0.55)"
        : "rgba(255, 70, 48, 0.85)";
    ctx.lineWidth = tug ? 3.5 : heal ? 7 : 2;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = tug ? "rgba(255, 244, 210, 0.95)" : heal ? "rgba(210, 255, 190, 0.95)" : "#fff";
    ctx.lineWidth = heal ? 1.8 : 1.1;
    ctx.stroke();
    }
  }

  if (b.flash > 0 && b.kind !== "bolt") {
    ctx.globalAlpha = Math.min(0.8, b.flash * 2.5);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  };

  if (warp && warp.fall > 0.08) {
    const [hx, hy] = project(warp.hx, warp.hy);
    drawWarpGhost(ctx, px, py, hx, hy, rad, warp.fall, warpTint(b));
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(warp.ang);
    ctx.translate((warp.stretch - 1) * rad * 0.46, 0);
    ctx.scale(warp.stretch, warp.squash);
    ctx.rotate(-warp.ang);
    ctx.translate(-px, -py);
    paintSprite();
    ctx.restore();
    drawTidalTail(ctx, px, py, hx, hy, warp.fall, rad);
  } else {
    paintSprite();
  }

  if (b.kind === "planet" && (b.banner > 0 || b.id === sim.selectedId)) {
    tag({
      x: px,
      y: py - rad - 20,
      text: b.name,
      font: "600 12px Outfit, sans-serif",
      fill: b.team === 1 ? "#ffb0a4" : "#f7f5f2",
      stroke: "rgba(0, 0, 0, 0.78)",
    });
  }
  if (b.kind === "siege" && b.team === 0 && b.id === sim.selectedId) {
    tag({
      x: px,
      y: py - rad - 16,
      text: "Thanastra",
      font: "600 12px Outfit, sans-serif",
      fill: "#f6efe2",
      stroke: "rgba(0, 0, 0, 0.78)",
    });
  }
  if (isOreWorld(b) && (b.banner > 0 || b.id === sim.selectedId)) {
    tag({
      x: px,
      y: py - rad - 20,
      text: oreTitle(b),
      font: "600 12px Outfit, sans-serif",
      fill: "#f7f5f2",
      stroke: "rgba(0, 0, 0, 0.78)",
    });
  }
}

function drawShipField(
  ctx: CanvasRenderingContext2D,
  b: Body,
  px: number,
  py: number,
  rad: number,
) {
  if (b.look === 8 && b.lane === 4) return;
  if (b.look === 12 || b.look === 17 || b.look === 18) return;
  if (b.maxHp <= 20 || b.hp <= 12) return;
  const shield = Math.max(0, Math.min(1, (b.hp - 12) / (b.maxHp - 12)));
  const screen = Math.atan2(-b.vy, b.vx);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(screen);
  ctx.beginPath();
  if (b.look === 8) {
    ctx.beginPath();
    ctx.arc(0, 0, rad * 1.45, 0, Math.PI * 2);
  } else {
    const s = 1.35;
    ctx.moveTo(rad * 1.7 * s, 0);
    ctx.lineTo(-rad * 0.55 * s, rad * 0.98 * s);
    ctx.lineTo(-rad * 0.12 * s, 0);
    ctx.lineTo(-rad * 0.55 * s, -rad * 0.98 * s);
    ctx.closePath();
  }
  ctx.fillStyle = b.team === 1
    ? `rgba(255, 120, 96, ${0.34 + shield * 0.28})`
    : `rgba(170, 220, 255, ${0.36 + shield * 0.26})`;
  ctx.fill();
  ctx.strokeStyle = b.team === 1
    ? `rgba(255, 170, 150, ${0.55 + shield * 0.3})`
    : `rgba(210, 236, 255, ${0.6 + shield * 0.3})`;
  ctx.lineWidth = Math.max(0.45, rad * 0.22);
  ctx.stroke();
  ctx.restore();
}

function drawWard(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  rad: number,
  name: string,
) {
  const blue = name === "Nibiru";
  const fort = name === "Warden";
  ctx.save();
  ctx.beginPath();
  ctx.arc(px, py, rad + 11, 0, Math.PI * 2);
  ctx.fillStyle = fort ? "rgba(120, 210, 255, 0.16)" : blue ? "rgba(70, 160, 255, 0.22)" : "rgba(255, 214, 120, 0.2)";
  ctx.fill();
  ctx.lineWidth = fort ? 1.6 : 1.3;
  ctx.strokeStyle = fort ? "rgba(190, 235, 255, 0.95)" : blue ? "rgba(170, 220, 255, 0.9)" : "rgba(255, 236, 190, 0.9)";
  ctx.stroke();
  ctx.restore();
}

function drawManaHalo(ctx: CanvasRenderingContext2D, px: number, py: number, rad: number) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(px, py, rad + 8, 0, Math.PI * 2);
  ctx.setLineDash([3, 4]);
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = "rgba(232, 197, 106, 0.92)";
  ctx.stroke();
  ctx.restore();
}

function drawSiege(
  ctx: CanvasRenderingContext2D,
  b: Body,
  px: number,
  py: number,
  rad: number,
) {
  const dark = b.cool > 12;
  const hostile = b.team === 1;
  const img = !hostile ? skyPhoto("/ui/thanastra.png?v=1") : null;
  ctx.save();
  if (dark) ctx.globalAlpha = 0.45;
  if (img) {
    ctx.save();
    ctx.translate(px, py);
    if (b.life >= 1 && b.cool < 0.05) {
      ctx.shadowColor = "rgba(57, 229, 138, 0.85)";
      ctx.shadowBlur = Math.max(6, rad * 0.45);
    }
    drawCoverSpin(ctx, img, rad, b.angle);
    ctx.restore();
    if (b.life < 1) {
      ctx.save();
      ctx.globalAlpha = (dark ? 0.45 : 1) * (0.62 * (1 - b.life));
      ctx.fillStyle = "#05070a";
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else {
  ctx.fillStyle = dark ? "#8d939c" : hostile ? "#4a2428" : "#f4f6f8";
  ctx.beginPath();
  ctx.arc(px, py, rad, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#9aa3ad";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(b.angle);
  ctx.fillStyle = dark ? "#6e757e" : "#d7dde4";
  ctx.fillRect(rad * 0.2, -rad * 0.14, rad * 1.05, rad * 0.28);
  ctx.fillStyle = hostile ? "#ff6a5a" : "#ff3b30";
  ctx.fillRect(rad * 1.12, -rad * 0.09, rad * 0.22, rad * 0.18);
  ctx.restore();
  ctx.strokeStyle = "rgba(120, 128, 138, 0.85)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(px, py, rad * 0.92, Math.max(2, rad * 0.2), b.angle, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(px, py, rad * 0.55, Math.max(1.5, rad * 0.12), b.angle + 0.6, 0, Math.PI * 2);
  ctx.stroke();
  const charge = b.life >= 1 ? Math.min(1, b.lifeStun / 3) : b.life;
  ctx.fillStyle = `rgba(255, 248, 236, ${0.35 + charge * 0.6})`;
  ctx.beginPath();
  ctx.arc(px, py, rad * (0.18 + charge * 0.28), 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d5dae0";
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const a = b.angle + i;
    ctx.beginPath();
    ctx.moveTo(px + Math.cos(a) * rad * 0.35, py + Math.sin(a) * rad * 0.35);
    ctx.lineTo(px + Math.cos(a) * rad * 0.92, py + Math.sin(a) * rad * 0.92);
    ctx.stroke();
  }
  }
  if (b.life < 1) {
    ctx.strokeStyle = b.team === 0 ? "rgba(57, 229, 138, 0.9)" : "rgba(90, 98, 108, 0.9)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, rad + 8, -Math.PI / 2, -Math.PI / 2 + Math.max(0.02, b.life) * Math.PI * 2);
    ctx.stroke();
  }
  if (b.life >= 1 && b.cool > 0.05) {
    const cap = b.cool > 10.5 ? 60 : 10;
    const fill = 1 - Math.min(1, b.cool / cap);
    ctx.strokeStyle = "rgba(16, 12, 12, 0.75)";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(px, py, rad + 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#ff3b30";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(px, py, rad + 9, -Math.PI / 2, -Math.PI / 2 + Math.max(0.02, fill) * Math.PI * 2);
    ctx.stroke();
  } else if (b.life >= 1 && b.lifeStun > 0.04) {
    ctx.strokeStyle = "rgba(255, 220, 140, 0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, rad + 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#fff1c2";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(px, py, rad + 9, -Math.PI / 2, -Math.PI / 2 + Math.min(1, b.lifeStun / 3) * Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSiegeLightning(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  rad: number,
  charge: number,
  tx: number,
  ty: number,
) {
  const bolts = 5 + Math.floor(charge * 4);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  for (let n = 0; n < bolts; n++) {
    const aim = n === 0 ? Math.atan2(ty - py, tx - px) : Math.random() * Math.PI * 2;
    const len = rad * (2.4 + charge * 4.2) * (0.65 + Math.random() * 0.7);
    const jag = rad * (0.35 + charge * 0.85);
    strokeBolt(ctx, px, py, aim, len, jag, charge);
  }
  ctx.restore();
}

function strokeBolt(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  ang: number,
  len: number,
  jag: number,
  charge: number,
) {
  const nx = Math.cos(ang);
  const ny = Math.sin(ang);
  const steps = 7;
  ctx.beginPath();
  ctx.moveTo(x, y);
  let px = x;
  let py = y;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const side = (Math.random() - 0.5) * 2 * jag * (1 - t * 0.35);
    px = x + nx * len * t - ny * side;
    py = y + ny * len * t + nx * side;
    ctx.lineTo(px, py);
    if (i === 3 || i === 5) {
      const fork = ang + (Math.random() - 0.5) * 1.4;
      const fl = len * 0.38;
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(fork) * fl, py + Math.sin(fork) * fl);
      ctx.moveTo(px, py);
    }
  }
  ctx.strokeStyle = `rgba(150, 190, 255, ${0.28 + charge * 0.35})`;
  ctx.lineWidth = 7 + charge * 8;
  ctx.stroke();
  ctx.strokeStyle = `rgba(255, 244, 220, ${0.75 + charge * 0.2})`;
  ctx.lineWidth = 2.2 + charge * 1.6;
  ctx.stroke();
}

function drawCompanion(ctx: CanvasRenderingContext2D, px: number, py: number, rad: number, angle = 0) {
  const halo = ctx.createRadialGradient(px, py, rad * 0.2, px, py, rad * 3.2);
  halo.addColorStop(0, "rgba(255, 248, 230, 0.9)");
  halo.addColorStop(0.35, "rgba(255, 214, 120, 0.45)");
  halo.addColorStop(1, "rgba(240, 162, 2, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(px, py, rad * 3.2, 0, Math.PI * 2);
  ctx.fill();
  const skin = skyPhoto("/ui/yellow-star.jpg?v=2");
  if (skin) drawSunSphere(ctx, skin, px, py, rad, angle);
  else {
    const body = ctx.createRadialGradient(px - rad * 0.22, py - rad * 0.24, rad * 0.05, px, py, rad * 1.7);
    body.addColorStop(0, "rgba(255, 250, 240, 1)");
    body.addColorStop(0.28, "rgba(255, 224, 138, 0.95)");
    body.addColorStop(0.55, "rgba(232, 163, 23, 0.55)");
    body.addColorStop(0.78, "rgba(232, 163, 23, 0.16)");
    body.addColorStop(1, "rgba(232, 163, 23, 0)");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(px, py, rad * 1.7, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBlueSun(ctx: CanvasRenderingContext2D, px: number, py: number, rad: number) {
  const halo = ctx.createRadialGradient(px, py, rad * 0.15, px, py, rad * 3.4);
  halo.addColorStop(0, "rgba(236, 246, 255, 0.95)");
  halo.addColorStop(0.35, "rgba(120, 186, 255, 0.45)");
  halo.addColorStop(1, "rgba(70, 120, 255, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(px, py, rad * 3.4, 0, Math.PI * 2);
  ctx.fill();
  const body = ctx.createRadialGradient(px - rad * 0.2, py - rad * 0.22, rad * 0.04, px, py, rad * 1.75);
  body.addColorStop(0, "rgba(255, 255, 255, 1)");
  body.addColorStop(0.26, "rgba(197, 228, 255, 0.95)");
  body.addColorStop(0.55, "rgba(90, 160, 232, 0.5)");
  body.addColorStop(0.8, "rgba(70, 130, 230, 0.14)");
  body.addColorStop(1, "rgba(70, 120, 255, 0)");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(px, py, rad * 1.75, 0, Math.PI * 2);
  ctx.fill();
}

function drawRival(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  b: Body,
  px: number,
  py: number,
  rad: number,
) {
  if (b.look === 9 && b.radius >= 80) {
    const halo = ctx.createRadialGradient(px, py, rad * 0.15, px, py, rad * 3.15);
    halo.addColorStop(0, "rgba(255, 186, 48, 0.62)");
    halo.addColorStop(0.28, "rgba(180, 24, 8, 0.42)");
    halo.addColorStop(0.62, "rgba(28, 4, 2, 0.28)");
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(px, py, rad * 3.15, 0, Math.PI * 2);
    ctx.fill();
    drawStephensonCore(ctx, sim, px, py, rad);
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, rad * 0.98, 0, Math.PI * 2);
    ctx.clip();
    for (let i = 0; i < 5; i++) {
      const a = sim.time * (0.16 + i * 0.03) + i * 1.3;
      const reach = rad * (0.16 + (i % 3) * 0.18);
      const ox = Math.cos(a) * reach;
      const oy = Math.sin(a * 0.8 + i) * reach * 0.66;
      const cool = ctx.createRadialGradient(px + ox, py + oy, rad * 0.02, px + ox, py + oy, rad * 0.34);
      cool.addColorStop(0, "rgba(12, 2, 1, 0.8)");
      cool.addColorStop(1, "rgba(40, 8, 4, 0)");
      ctx.fillStyle = cool;
      ctx.beginPath();
      ctx.arc(px + ox, py + oy, rad * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    tag({
      x: px,
      y: py - rad - 14,
      text: b.name || "Nemesis",
      font: "600 12px Outfit, sans-serif",
      fill: "#ffb089",
      stroke: "rgba(0, 0, 0, 0.78)",
    });
    return;
  }
  const glow = ctx.createRadialGradient(px, py, rad * 0.2, px, py, rad * 4);
  glow.addColorStop(0, "rgba(255, 180, 120, 0.9)");
  glow.addColorStop(0.25, "rgba(232, 93, 76, 0.55)");
  glow.addColorStop(1, "rgba(232, 93, 76, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(px, py, rad * 4, 0, Math.PI * 2);
  ctx.fill();
  const core = ctx.createRadialGradient(px - rad * 0.18, py - rad * 0.2, rad * 0.05, px, py, rad * 1.8);
  core.addColorStop(0, "rgba(255, 231, 194, 1)");
  core.addColorStop(0.28, "rgba(255, 122, 69, 0.92)");
  core.addColorStop(0.58, "rgba(154, 42, 34, 0.45)");
  core.addColorStop(0.82, "rgba(154, 42, 34, 0.12)");
  core.addColorStop(1, "rgba(154, 42, 34, 0)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(px, py, rad * 1.8, 0, Math.PI * 2);
  ctx.fill();
  const skin = skyPhoto("/ui/betelgeuse-dark.jpg?v=2");
  if (skin) drawSunSphere(ctx, skin, px, py, rad * 0.96, b.angle);
  tag({
    x: px,
    y: py - rad - 10,
    text: b.name || "Enemy star",
    font: "600 12px Outfit, sans-serif",
    fill: "#e85d4c",
    stroke: "rgba(0, 0, 0, 0.78)",
  });
}

function drawFitSprite(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  rad: number,
  angle: number,
  alpha = 1,
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const aspect = iw / ih;
  const box = rad * 2;
  const dw = aspect >= 1 ? box : box * aspect;
  const dh = aspect >= 1 ? box / aspect : box;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.rotate(angle);
  ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
}

function drawCoverSpin(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  rad: number,
  angle: number,
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const side = Math.min(iw, ih);
  const sx = (iw - side) / 2;
  const sy = (ih - side) / 2;
  ctx.save();
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.arc(0, 0, rad, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(img, sx, sy, side, side, -rad, -rad, rad * 2, rad * 2);
  ctx.restore();
}

function drawAsteroid(
  ctx: CanvasRenderingContext2D,
  b: Body,
  px: number,
  py: number,
  rad: number,
) {
  ctx.save();
  ctx.translate(px, py);
  if (isOreWorld(b)) {
    const title = oreTitle(b);
    if (title === "Gold Ingot") {
      const img = skyPhoto("/planets/gold.png?v=4");
      if (img) drawFitSprite(ctx, img, rad * 1.15, b.angle);
      else {
        ctx.beginPath();
        ctx.arc(0, 0, rad, 0, Math.PI * 2);
        ctx.fillStyle = "#e2b340";
        ctx.fill();
      }
      ctx.restore();
      return;
    }
    const img = skyPhoto("/planets/diamond.jpg?v=2");
    if (img) {
      ctx.rotate(b.angle);
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.clip();
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const side = Math.min(iw, ih);
      ctx.drawImage(img, (iw - side) / 2, (ih - side) / 2, side, side, -rad, -rad, rad * 2, rad * 2);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.fillStyle = "#d7f4ff";
      ctx.fill();
    }
    ctx.restore();
    return;
  }
  const sprite = skyPhoto(b.volatile ? "/planets/ice.png?v=4" : "/planets/rock.png?v=4");
  if (sprite) {
    drawFitSprite(ctx, sprite, rad * 1.05, b.angle);
    ctx.restore();
    return;
  }
  ctx.rotate(b.angle);
  ctx.beginPath();
  const n = b.shape.length || 1;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = rad * (b.shape[i] ?? 1);
    const x = Math.cos(a) * rr;
    const y = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = b.volatile ? "#8eb8c4" : "#4a453f";
  ctx.fill();
  ctx.strokeStyle = b.volatile ? "#d5eef5" : "#241f1b";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

function paintExotic(
  ctx: CanvasRenderingContext2D,
  b: Body,
  px: number,
  py: number,
  rad: number,
) {
  const look = b.look;
  if (look === 12) {
    ctx.fillStyle = "rgba(230, 250, 255, 0.85)";
    for (let i = 0; i < 6; i++) {
      const a = b.angle + i;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(a) * rad * 0.7, py + Math.sin(a) * rad * 0.45);
      ctx.lineTo(px + Math.cos(a + 0.5) * rad * 0.35, py + Math.sin(a + 0.5) * rad * 0.7);
      ctx.closePath();
      ctx.fill();
    }
  } else if (look === 13) {
    ctx.fillStyle = "rgba(40, 28, 24, 0.9)";
    ctx.fillRect(px - rad, py, rad * 2, rad);
    ctx.fillStyle = "rgba(255, 220, 140, 0.85)";
    ctx.fillRect(px - rad, py - rad, rad * 2, rad);
    ctx.fillStyle = "rgba(180, 60, 20, 0.7)";
    for (let i = 0; i < 5; i++) {
      const a = b.angle + i * 1.2;
      ctx.beginPath();
      ctx.arc(px + Math.cos(a) * rad * 0.3, py + rad * 0.35, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (look === 14) {
    ctx.strokeStyle = "rgba(180, 230, 255, 0.7)";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) {
      const x = px - rad * 0.6 + i * rad * 0.22;
      ctx.beginPath();
      ctx.moveTo(x, py - rad * 0.5);
      ctx.lineTo(x - rad * 0.08, py + rad * 0.55);
      ctx.stroke();
    }
  } else if (look === 15) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.beginPath();
    ctx.arc(px, py, rad * 0.92, 0, Math.PI * 2);
    ctx.fill();
  } else if (look === 16) {
    ctx.fillStyle = "rgba(255, 180, 120, 0.45)";
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px - rad * 2.4, py - rad * 0.45);
    ctx.lineTo(px - rad * 2.1, py + rad * 0.5);
    ctx.closePath();
    ctx.fill();
  } else if (look === 17) {
    ctx.fillStyle = "rgba(255, 245, 250, 0.35)";
    ctx.beginPath();
    ctx.arc(px - rad * 0.2, py - rad * 0.15, rad * 0.45, 0, Math.PI * 2);
    ctx.arc(px + rad * 0.25, py + rad * 0.1, rad * 0.38, 0, Math.PI * 2);
    ctx.fill();
  } else if (look === 19) {
    ctx.fillStyle = "rgba(210, 214, 220, 0.55)";
    ctx.beginPath();
    ctx.arc(px - rad * 0.2, py - rad * 0.25, rad * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.arc(px + rad * 0.25, py + rad * 0.15, rad * 0.16, 0, Math.PI * 2);
    ctx.fill();
  } else if (look === 20) {
    ctx.fillStyle = "rgba(120, 255, 220, 0.28)";
    ctx.beginPath();
    ctx.ellipse(px, py + rad * 0.15, rad * 0.7, rad * 0.28, 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (look === 22) {
    ctx.strokeStyle = "rgba(255, 90, 30, 0.85)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(px - rad * 0.6, py - rad * 0.2);
    ctx.lineTo(px, py + rad * 0.15);
    ctx.lineTo(px + rad * 0.45, py - rad * 0.35);
    ctx.moveTo(px - rad * 0.2, py + rad * 0.4);
    ctx.lineTo(px + rad * 0.35, py + rad * 0.05);
    ctx.stroke();
  } else if (look === 23) {
    ctx.fillStyle = "rgba(230, 250, 255, 0.7)";
    for (let i = 0; i < 4; i++) {
      const a = b.angle + i * 1.4;
      ctx.beginPath();
      ctx.arc(px + Math.cos(a) * rad * 0.35, py + Math.sin(a) * rad * 0.3, rad * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (look === 24) {
    ctx.fillStyle = "rgba(255, 190, 230, 0.45)";
    ctx.beginPath();
    ctx.arc(px - rad * 0.2, py - rad * 0.1, rad * 0.5, 0, Math.PI * 2);
    ctx.arc(px + rad * 0.25, py + rad * 0.15, rad * 0.36, 0, Math.PI * 2);
    ctx.fill();
  } else if (look === 25) {
    ctx.fillStyle = "rgba(160, 210, 255, 0.35)";
    ctx.beginPath();
    ctx.ellipse(px + rad * 0.9, py, rad * 0.7, rad * 0.28, 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (look === 26) {
    ctx.fillStyle = "rgba(90, 20, 120, 0.45)";
    ctx.beginPath();
    ctx.ellipse(px, py, rad * 0.7, rad * 0.28, b.angle, 0, Math.PI * 2);
    ctx.fill();
  } else if (look === 27) {
    ctx.fillStyle = "rgba(255, 220, 120, 0.55)";
    ctx.beginPath();
    ctx.ellipse(px - rad * 0.2, py - rad * 0.25, rad * 0.35, rad * 0.16, -0.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (look === 29) {
    ctx.fillStyle = "rgba(20, 80, 70, 0.4)";
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(px - rad, py - rad * 0.6 + i * rad * 0.35, rad * 2, rad * 0.08);
    }
  } else if (look === 30) {
    ctx.fillStyle = "rgba(210, 180, 255, 0.75)";
    ctx.beginPath();
    ctx.moveTo(px, py - rad * 0.55);
    ctx.lineTo(px + rad * 0.4, py);
    ctx.lineTo(px, py + rad * 0.55);
    ctx.lineTo(px - rad * 0.4, py);
    ctx.closePath();
    ctx.fill();
  } else if (look === 31) {
    ctx.strokeStyle = "rgba(180, 90, 40, 0.75)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(px, py, rad * 1.5, rad * 0.32, -0.4, 0, Math.PI * 2);
    ctx.stroke();
  }
}

const planetArt = new Map<string, HTMLImageElement>();

function planetFile(b: Body) {
  if (b.look === 40) return "";
  const named: Record<string, string> = {
    Mercury: "mercury",
    Venus: "venus",
    Earth: "earth",
    Mars: "mars",
    Jupiter: "jupiter",
    Saturn: "saturn",
    Uranus: "uranus",
    Neptune: "neptune",
    Pluto: "pluto",
    Nibiru: "nibiru",
    Dunes: "mars",
    Icicles: "uranus",
  };
  const byLook: Record<number, string> = {
    0: "mercury",
    1: "venus",
    2: "earth",
    3: "mars",
    4: "jupiter",
    5: "saturn",
    6: "uranus",
    7: "lava",
    8: "hot",
    9: "ocean",
    10: "jupiter",
    11: "pluto",
    12: "earth",
    13: "lava",
    14: "ocean",
    15: "pluto",
    16: "mars",
    17: "venus",
    18: "saturn",
    19: "mercury",
    20: "ocean",
    21: "pluto",
    22: "lava",
    23: "uranus",
    24: "venus",
    25: "neptune",
    26: "hot",
    27: "jupiter",
    28: "mercury",
    29: "ocean",
    30: "hot",
    31: "mars",
  };
  return named[b.name] || byLook[b.look] || "mercury";
}

function loadPlanet(src: string) {
  let img = planetArt.get(src);
  if (!img) {
    img = new Image();
    img.src = src;
    planetArt.set(src, img);
  }
  return img.complete && img.naturalWidth > 0 ? img : null;
}

const spunMaps = new Map<string, HTMLCanvasElement>();

function spinSource(img: HTMLImageElement) {
  if (img.width <= img.height * 1.15) return img;
  const cached = spunMaps.get(img.src);
  if (cached) return cached;
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const fade = Math.max(16, Math.round(w * 0.08));
  const sheet = document.createElement("canvas");
  sheet.width = w;
  sheet.height = h;
  const g = sheet.getContext("2d");
  if (!g) return img;
  g.drawImage(img, 0, 0, w, h);
  const strip = document.createElement("canvas");
  strip.width = fade;
  strip.height = h;
  const sg = strip.getContext("2d");
  if (sg) {
    sg.drawImage(img, w - fade, 0, fade, h, 0, 0, fade, h);
    sg.globalCompositeOperation = "destination-in";
    const into = sg.createLinearGradient(0, 0, fade, 0);
    into.addColorStop(0, "rgba(0,0,0,0.9)");
    into.addColorStop(1, "rgba(0,0,0,0)");
    sg.fillStyle = into;
    sg.fillRect(0, 0, fade, h);
    g.drawImage(strip, 0, 0);
    sg.globalCompositeOperation = "source-over";
    sg.clearRect(0, 0, fade, h);
    sg.drawImage(img, 0, 0, fade, h, 0, 0, fade, h);
    sg.globalCompositeOperation = "destination-in";
    const back = sg.createLinearGradient(0, 0, fade, 0);
    back.addColorStop(0, "rgba(0,0,0,0)");
    back.addColorStop(1, "rgba(0,0,0,0.9)");
    sg.fillStyle = back;
    sg.fillRect(0, 0, fade, h);
    g.drawImage(strip, w - fade, 0);
  }
  spunMaps.set(img.src, sheet);
  return sheet;
}

function blitSpinMap(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  rad: number,
  angle: number,
) {
  const src = spinSource(img);
  const sw = src.width || img.width;
  const sh = src.height || img.height;
  const destH = rad * 2;
  const wide = sw > sh * 1.15;
  const destW = wide ? destH * (sw / sh) : destH;
  if (!wide) {
    const cover = destH * 1.62;
    ctx.drawImage(src, x - cover / 2, y - cover / 2, cover, cover);
    return;
  }
  const turn = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2);
  const origin = x - turn * destW;
  ctx.drawImage(src, origin - destW, y - rad, destW, destH);
  ctx.drawImage(src, origin, y - rad, destW, destH);
  ctx.drawImage(src, origin + destW, y - rad, destW, destH);
}

function drawAxialDisc(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  rad: number,
  angle: number,
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.clip();
  blitSpinMap(ctx, img, x, y, rad, angle);
  const light = ctx.createRadialGradient(x - rad * 0.34, y - rad * 0.38, rad * 0.05, x, y, rad);
  light.addColorStop(0, "rgba(255,255,255,0.2)");
  light.addColorStop(0.42, "rgba(255,255,255,0)");
  light.addColorStop(1, "rgba(0,0,0,0.58)");
  ctx.fillStyle = light;
  ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  ctx.restore();
}

function planetMap(b: Body) {
  const file = planetFile(b);
  if (!file) return null;
  return loadPlanet(`/planets/map/${file}.jpg`) || loadPlanet(`/planets/3d/${file}.jpg`) || loadPlanet(`/planets/${file}.jpg`);
}

function planetPhoto(b: Body) {
  const file = planetFile(b);
  if (!file) return null;
  return loadPlanet(`/planets/${file}.jpg`);
}

function pausePlanetPhoto(b: Body) {
  const file = planetFile(b);
  if (!file) return null;
  return loadPlanet(`/planets/map/${file}.jpg`) || loadPlanet(`/planets/3d/${file}.jpg`) || planetPhoto(b);
}

function ringedWorld(b: Body) {
  return b.look === 5 || b.look === 18 || b.name === "Saturn";
}

function drawPlanetRings(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rad: number,
  pitch: number,
  front: boolean,
  color = "rgba(226, 206, 158, 0.72)",
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.42);
  const sy = Math.sin(pitch);
  const mag = Math.max(0.16, Math.abs(sy));
  ctx.scale(1, mag);
  const near = sy < 0 ? !front : front;
  ctx.beginPath();
  ctx.arc(0, 0, rad * 2.15, near ? 0 : Math.PI, near ? Math.PI : Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.4, rad * 0.22);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, rad * 1.62, near ? 0 : Math.PI, near ? Math.PI : Math.PI * 2);
  ctx.strokeStyle = color.replace("0.72", "0.4").replace("0.82", "0.45");
  ctx.lineWidth = Math.max(0.8, rad * 0.08);
  ctx.stroke();
  ctx.restore();
}

function ringPaint(b: Body) {
  if (b.look === 40) {
    if (b.shape[0] !== 1) return "";
    const h = b.shape[1] ?? 40;
    return `hsla(${h}, 58%, 72%, 0.82)`;
  }
  if (b.look === 5 || b.look === 18 || b.name === "Saturn") return "rgba(226, 206, 158, 0.72)";
  return "";
}

function drawDioramaPlanet(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  b: Body,
  x: number,
  y: number,
  rad: number,
  starX: number,
  starY: number,
  pitch: number,
) {
  if ((b.dawn || 0) > 0) drawLifeDawn(ctx, x, y, rad, b.dawn || 0);
  const dx = starX - x;
  const dy = starY - y;
  const dist = Math.hypot(dx, dy) || 1;
  const lx = dx / dist;
  const ly = dy / dist;
  const ring = ringPaint(b);
  if (b.look === 40) {
    drawForgedGlobe(
      ctx,
      x,
      y,
      rad,
      b.angle,
      b.hue,
      (b.shape?.[0] ?? 0) === 1,
      b.shape?.[1] ?? 40,
      b.shape?.[2] ?? 0,
    );
    const room = mindRoom(sim, b);
    if (room.cap > 0 && (room.stars > 0 || b.life > 0.02)) {
      const pip = Math.max(2.2, rad * (room.cap > 5 ? 0.28 : 0.42));
      drawMindStars(ctx, x, y - rad - pip * 1.8, pip, room, b.team === 1 ? "#e85d4c" : "#f0a202");
    }
    if (b.team === 0 && b.affinity === 3 && room.stars >= 1) drawManaHalo(ctx, x, y, rad);
    return;
  }
  if (ring) drawPlanetRings(ctx, x, y, rad, pitch, false, ring);

  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.clip();
  const photo = planetMap(b) || pausePlanetPhoto(b);
  if (photo) drawAxialDisc(ctx, photo, x, y, rad, b.angle);
  else {
    ctx.fillStyle = `hsl(${b.hue} 42% 42%)`;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  const shade = ctx.createLinearGradient(x + lx * rad, y + ly * rad, x - lx * rad, y - ly * rad);
  shade.addColorStop(0, "rgba(255,255,255,0.16)");
  shade.addColorStop(0.38, "rgba(0,0,0,0)");
  shade.addColorStop(0.72, "rgba(0,0,0,0.28)");
  shade.addColorStop(1, "rgba(0,0,0,0.62)");
  ctx.fillStyle = shade;
  ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  const limb = ctx.createRadialGradient(x, y, rad * 0.62, x, y, rad);
  limb.addColorStop(0, "rgba(0,0,0,0)");
  limb.addColorStop(1, "rgba(0,0,0,0.38)");
  ctx.fillStyle = limb;
  ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  const spec = ctx.createRadialGradient(x + lx * rad * 0.42, y + ly * rad * 0.42, 0, x + lx * rad * 0.42, y + ly * rad * 0.42, rad * 0.38);
  spec.addColorStop(0, "rgba(255,255,255,0.28)");
  spec.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = spec;
  ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  ctx.restore();

  const rim = b.name === "Earth" ? "rgba(150, 196, 255, 0.7)" : b.name === "Nibiru" ? "rgba(90, 220, 255, 0.75)" : "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.strokeStyle = rim;
  ctx.lineWidth = Math.max(1, rad * 0.07);
  ctx.stroke();
  if (ringedWorld(b) || ring) drawPlanetRings(ctx, x, y, rad, pitch, true, ring || "rgba(226, 206, 158, 0.72)");

  if (b.name === "Earth" || b.name === "Nibiru") {
    const glow = ctx.createRadialGradient(x, y, rad, x, y, rad * 2.2);
    glow.addColorStop(0, "rgba(0,0,0,0)");
    glow.addColorStop(0.35, b.name === "Nibiru" ? "rgba(70, 170, 255, 0.45)" : "rgba(255, 196, 55, 0.42)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, rad * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  const room = mindRoom(sim, b);
  if (room.cap > 0 && (room.stars > 0 || b.life > 0.02)) {
    const pip = Math.max(2.2, rad * (room.cap > 5 ? 0.28 : 0.42));
    drawMindStars(ctx, x, y - rad - pip * 1.8, pip, room, b.team === 1 ? "#e85d4c" : "#f0a202");
  }
  if (b.team === 0 && b.affinity === 3 && room.stars >= 1) drawManaHalo(ctx, x, y, rad);
}

function paintWorld(
  ctx: CanvasRenderingContext2D,
  b: Body,
  px: number,
  py: number,
  rad: number,
) {
  const look = b.look;
  if (look >= 12) {
    paintExotic(ctx, b, px, py, rad);
    return;
  }
  if (look === 2 || look === 9) {
    ctx.fillStyle = look === 9 ? "rgba(20, 90, 110, 0.45)" : "rgba(40, 120, 70, 0.55)";
    for (let i = 0; i < 4; i++) {
      const a = b.angle + i * 1.5;
      ctx.beginPath();
      ctx.ellipse(
        px + Math.cos(a) * rad * 0.3,
        py + Math.sin(a) * rad * 0.25,
        rad * 0.38,
        rad * 0.18,
        a,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  } else if (look === 4 || look === 8 || look === 10) {
    const stripe = look === 8 ? "rgba(40, 20, 50, 0.45)" : look === 10 ? "rgba(90, 50, 20, 0.4)" : "rgba(120, 70, 30, 0.4)";
    ctx.fillStyle = stripe;
    for (let i = 0; i < 5; i++) {
      const yy = py - rad * 0.7 + i * rad * 0.32;
      ctx.fillRect(px - rad, yy, rad * 2, rad * 0.1);
    }
    if (look === 4 || look === 8) {
      ctx.fillStyle = look === 8 ? "rgba(180, 80, 200, 0.8)" : "rgba(180, 60, 40, 0.85)";
      ctx.beginPath();
      ctx.ellipse(px + rad * 0.2, py + rad * 0.15, rad * 0.22, rad * 0.14, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (look === 7) {
    ctx.strokeStyle = "rgba(255, 150, 40, 0.85)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(px - rad * 0.4, py - rad * 0.2);
    ctx.lineTo(px, py + rad * 0.1);
    ctx.lineTo(px + rad * 0.35, py - rad * 0.05);
    ctx.stroke();
  } else if (look === 0 || look === 3 || look === 11) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    for (let i = 0; i < 5; i++) {
      const a = b.angle + i;
      ctx.beginPath();
      ctx.arc(px + Math.cos(a) * rad * 0.35, py + Math.sin(a) * rad * 0.3, rad * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (look === 1 || look === 6) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    for (let i = 0; i < 3; i++) {
      const yy = py - rad * 0.4 + i * rad * 0.32;
      ctx.beginPath();
      ctx.ellipse(px, yy, rad * 0.9, rad * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (b.life >= 1) {
    ctx.fillStyle = b.team === 1 ? "rgba(255, 90, 60, 0.95)" : "rgba(255, 214, 120, 0.9)";
    for (let i = 0; i < 6; i++) {
      const a = b.angle + i * 1.2;
      const rr = rad * (0.22 + (i % 3) * 0.16);
      ctx.fillRect(px + Math.cos(a) * rr, py + Math.sin(a) * rr * 0.75, 1.5, 1.5);
    }
  }
  if (b.team === 1) {
    ctx.fillStyle = "rgba(160, 30, 20, 0.28)";
    ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
  }
}

function paintForgeDisc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rad: number,
  angle: number,
  hue: number,
  img: HTMLImageElement | null,
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.clip();
  if (img) {
    ctx.fillStyle = `hsl(${hue} 42% 36%)`;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    blitSpinMap(ctx, img, x, y, rad, angle);
    ctx.globalCompositeOperation = "color";
    ctx.fillStyle = `hsl(${hue} 58% 46%)`;
    ctx.fillRect(x - rad - 2, y - rad - 2, rad * 2 + 4, rad * 2 + 4);
    ctx.globalCompositeOperation = "source-over";
  } else {
    ctx.fillStyle = `hsl(${hue} 46% 38%)`;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  const light = ctx.createRadialGradient(x - rad * 0.34, y - rad * 0.38, rad * 0.05, x, y, rad);
  light.addColorStop(0, "rgba(255,255,255,0.34)");
  light.addColorStop(0.42, "rgba(255,255,255,0)");
  light.addColorStop(1, "rgba(0,0,0,0.62)");
  ctx.fillStyle = light;
  ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  const limb = ctx.createRadialGradient(x, y, rad * 0.72, x, y, rad);
  limb.addColorStop(0, "rgba(0,0,0,0)");
  limb.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = limb;
  ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,248,236,0.45)";
  ctx.lineWidth = Math.max(1, rad * 0.035);
  ctx.stroke();
}

export function drawForgeMoon(ctx: CanvasRenderingContext2D, x: number, y: number, rad: number) {
  const img = loadPlanet("/planets/forge/moon.jpg");
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.clip();
  if (img) {
    const span = rad * 2.42;
    ctx.drawImage(img, x - span / 2, y - span / 2, span, span);
  } else {
    ctx.fillStyle = "#c4bfb6";
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  const shade = ctx.createRadialGradient(x - rad * 0.28, y - rad * 0.32, rad * 0.08, x, y, rad);
  shade.addColorStop(0, "rgba(255,255,255,0.16)");
  shade.addColorStop(0.55, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,0.5)");
  ctx.fillStyle = shade;
  ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  ctx.restore();
}

function strokeForgeRings(
  ctx: CanvasRenderingContext2D,
  rad: number,
  flat: number,
  hue: number,
  front: boolean,
) {
  ctx.save();
  const span = rad * 3.4;
  ctx.beginPath();
  ctx.rect(-span, front ? 0 : -span, span * 2, span);
  ctx.clip();
  const bands = [
    { scale: 2.15, width: 0.11, light: 78, alpha: 0.92 },
    { scale: 1.92, width: 0.045, light: 64, alpha: 0.55 },
    { scale: 1.7, width: 0.07, light: 82, alpha: 0.78 },
  ];
  for (const band of bands) {
    ctx.beginPath();
    ctx.ellipse(0, 0, rad * band.scale, rad * band.scale * flat, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `hsla(${hue}, 52%, ${band.light}%, ${band.alpha})`;
    ctx.lineWidth = Math.max(1.2, rad * band.width);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawForgedGlobe(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rad: number,
  angle: number,
  hue: number,
  rings: boolean,
  ringHue: number,
  tiltDeg: number,
) {
  const tilt = (Math.max(0, Math.min(90, tiltDeg)) * Math.PI) / 180;
  const flat = Math.min(1, 0.55 + 0.45 * Math.sin(tilt));
  const photo = loadPlanet("/planets/forge/surface.jpg");
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  if (rings) strokeForgeRings(ctx, rad, flat, ringHue, false);
  paintForgeDisc(ctx, 0, 0, rad, angle, hue, photo);
  if (rings) strokeForgeRings(ctx, rad, flat, ringHue, true);
  ctx.restore();
}

function drawLifeDawn(ctx: CanvasRenderingContext2D, px: number, py: number, rad: number, left: number) {
  if (!(left > 0)) return;
  const age = 10 - left;
  const pulse = 0.5 - 0.5 * Math.cos(age * Math.PI);
  if (pulse < 0.015) return;
  const reach = Math.max(rad * 18, 240);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(px, py, rad * 0.2, px, py, reach);
  glow.addColorStop(0, `rgba(255, 238, 186, ${0.85 * pulse})`);
  glow.addColorStop(0.16, `rgba(255, 204, 84, ${0.5 * pulse})`);
  glow.addColorStop(0.42, `rgba(226, 150, 32, ${0.2 * pulse})`);
  glow.addColorStop(1, "rgba(160, 96, 16, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(px, py, reach, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPlanet(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  b: Body,
  px: number,
  py: number,
  rad: number,
  starX: number,
  starY: number,
) {
  const dx = starX - px;
  const dy = starY - py;
  const d = Math.hypot(dx, dy) || 1;
  const ox = (dx / d) * rad * 0.42;
  const oy = (dy / d) * rad * 0.42;
  const hostile = b.team === 1;
  const exotic =
    b.look === 12 ? ["#f4fbff", "#9fd7e8", "#1a3a44"] :
    b.look === 13 ? ["#fff1c2", "#c45520", "#2a140e"] :
    b.look === 14 ? ["#d7f4ff", "#1f6fd6", "#071428"] :
    b.look === 15 ? ["#2a2a32", "#0c0c10", "#000"] :
    b.look === 16 ? ["#ffd0a8", "#a85a32", "#2a120c"] :
    b.look === 17 ? ["#fff7fb", "#f0b6d0", "#c48ab0"] :
    b.look === 18 ? ["#ffe6b0", "#c4883a", "#3a2410"] :
    b.look === 19 ? ["#f2f4f8", "#8a909c", "#2a2e34"] :
    b.look === 20 ? ["#d8fff4", "#1aa88a", "#063830"] :
    b.look === 21 ? ["#4a3028", "#140c0c", "#000"] :
    b.look === 22 ? ["#ffb080", "#c43a12", "#2a0c06"] :
    b.look === 23 ? ["#f4fbff", "#d5eef8", "#6a8ea0"] :
    b.look === 24 ? ["#ffe4f4", "#e090c8", "#5a3058"] :
    b.look === 25 ? ["#d7ecff", "#3a78c8", "#102040"] :
    b.look === 26 ? ["#f0c8ff", "#7a38a8", "#240828"] :
    b.look === 27 ? ["#fff1b8", "#e0a020", "#4a3010"] :
    b.look === 28 ? ["#d8d2c8", "#6a645c", "#1c1a18"] :
    b.look === 29 ? ["#c8fff0", "#1a9a84", "#042824"] :
    b.look === 30 ? ["#f0e6ff", "#7a5ad8", "#1a1030"] :
    b.look === 31 ? ["#f0c090", "#a85a28", "#2a1408"] :
    null;
  const base = hostile ? "hsl(8 48% 34%)" : exotic ? exotic[1] : `hsl(${b.hue} 42% 42%)`;
  const lit = hostile ? "hsl(18 72% 52%)" : exotic ? exotic[0] : `hsl(${b.hue} 48% 62%)`;
  const edge = exotic ? exotic[2] : "#14120f";
  ctx.save();
  if (b.look === 40) {
    drawForgedGlobe(
      ctx,
      px,
      py,
      rad,
      b.angle,
      b.hue,
      (b.shape?.[0] ?? 0) === 1,
      b.shape?.[1] ?? 40,
      b.shape?.[2] ?? 0,
    );
  } else {
  const g = ctx.createRadialGradient(px - ox, py - oy, rad * 0.2, px, py, rad);
  g.addColorStop(0, lit);
  g.addColorStop(0.55, base);
  g.addColorStop(1, edge);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(px, py, rad, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = hostile ? "rgba(255, 186, 168, 0.85)" : "rgba(255, 248, 236, 0.72)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(px, py, rad, 0, Math.PI * 2);
  ctx.clip();
  const photo = planetMap(b);
  if (photo) {
    drawAxialDisc(ctx, photo, px, py, rad, b.angle);
    const shade = ctx.createRadialGradient(px - ox, py - oy, rad * 0.15, px, py, rad * 1.05);
    shade.addColorStop(0, "rgba(255,255,255,0.08)");
    shade.addColorStop(0.55, "rgba(0,0,0,0)");
    shade.addColorStop(1, "rgba(0,0,0,0.72)");
    ctx.fillStyle = shade;
    ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
  } else paintWorld(ctx, b, px, py, rad);
  ctx.restore();

  const painted = ringPaint(b);
  if (painted && b.look !== 18 && !hostile) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.35);
    ctx.beginPath();
    ctx.ellipse(0, 0, rad * 1.85, rad * 0.38, 0, 0, Math.PI * 2);
    ctx.strokeStyle = painted;
    ctx.lineWidth = Math.max(2, rad * 0.12);
    ctx.stroke();
    ctx.restore();
  }
  if (b.look === 18 && !hostile) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.5);
    ctx.strokeStyle = "rgba(255, 214, 150, 0.75)";
    ctx.lineWidth = Math.max(1.5, rad * 0.06);
    for (const scale of [2.4, 3.3, 4.4]) {
      ctx.beginPath();
      ctx.ellipse(0, 0, rad * scale, rad * scale * 0.16, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
  if (b.look === 20) {
    ctx.beginPath();
    ctx.arc(px, py, rad + 4, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(120, 255, 220, 0.45)";
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  }

  ctx.restore();

  if (b.jewel && !hostile) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(b.angle * 0.2);
    ctx.strokeStyle = "rgba(236, 252, 255, 0.9)";
    ctx.lineWidth = Math.max(0.5, rad * 0.055);
    ctx.beginPath();
    ctx.moveTo(0, -rad * 0.78);
    ctx.lineTo(rad * 0.62, -rad * 0.08);
    ctx.lineTo(0, rad * 0.82);
    ctx.lineTo(-rad * 0.62, -rad * 0.08);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-rad * 0.62, -rad * 0.08);
    ctx.lineTo(rad * 0.62, -rad * 0.08);
    ctx.moveTo(0, -rad * 0.78);
    ctx.lineTo(0, rad * 0.82);
    ctx.stroke();
    ctx.restore();
  }

  if (b.name === "Nibiru") {
    const shine = ctx.createRadialGradient(px, py, rad * 0.96, px, py, rad * 3.3);
    shine.addColorStop(0, "rgba(80, 190, 255, 0)");
    shine.addColorStop(0.18, "rgba(70, 170, 255, 0.7)");
    shine.addColorStop(0.46, "rgba(40, 110, 220, 0.26)");
    shine.addColorStop(1, "rgba(16, 40, 120, 0)");
    ctx.fillStyle = shine;
    ctx.beginPath();
    ctx.arc(px, py, rad * 3.3, 0, Math.PI * 2);
    ctx.fill();
  }

  if (b.name === "Earth") {
    const shine = ctx.createRadialGradient(px, py, rad * 0.96, px, py, rad * 3.4);
    shine.addColorStop(0, "rgba(255, 210, 80, 0)");
    shine.addColorStop(0.16, "rgba(255, 196, 55, 0.72)");
    shine.addColorStop(0.42, "rgba(232, 164, 32, 0.28)");
    shine.addColorStop(1, "rgba(160, 100, 16, 0)");
    ctx.fillStyle = shine;
    ctx.beginPath();
    ctx.arc(px, py, rad * 3.4, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!hostile && b.life >= 7 && b.team === 0) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const glow = ctx.createRadialGradient(px, py, rad * 0.9, px, py, rad * 1.85);
    glow.addColorStop(0, "rgba(255, 220, 120, 0)");
    glow.addColorStop(0.55, "rgba(255, 196, 70, 0.55)");
    glow.addColorStop(1, "rgba(255, 170, 40, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(px, py, rad * 1.85, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, rad * 1.12, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 236, 170, 0.95)";
    ctx.lineWidth = Math.max(1.4, rad * 0.09);
    ctx.stroke();
    ctx.restore();
  } else if (!hostile && b.life >= 5 && b.team === 0) {
    ctx.beginPath();
    ctx.arc(px, py, rad * 1.45, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(190, 236, 255, 0.75)";
    ctx.lineWidth = Math.max(0.4, rad * 0.08);
    ctx.stroke();
  }

  const room = mindRoom(sim, b);
  const stars = room.stars;
  const frac = b.life - Math.floor(b.life);
  if (!hostile && stars < room.natural && b.life > 0.02) {
    const marked = b.name === "Earth" || b.name === "Nibiru";
    ctx.beginPath();
    ctx.arc(px, py, rad * 1.28, 0, Math.PI * 2);
    ctx.strokeStyle = marked ? "rgba(8, 16, 28, 0.82)" : "rgba(60, 191, 160, 0.16)";
    ctx.lineWidth = Math.max(0.35, rad * (marked ? 0.16 : 0.07));
    ctx.stroke();
    if (frac > 0.02) {
      ctx.beginPath();
      ctx.arc(px, py, rad * 1.28, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
      ctx.strokeStyle = b.name === "Nibiru" ? "#d6f4ff" : marked ? "#b8ffe4" : "rgba(60, 191, 160, 0.9)";
      ctx.lineWidth = Math.max(0.35, rad * (marked ? 0.12 : 0.08));
      ctx.stroke();
    }
  }
  if (room.cap > 0 && (stars > 0 || b.life > 0.02)) {
    const pip = rad * (room.cap > 5 ? 0.3 : 0.46);
    drawMindStars(ctx, px, py - rad - pip * 2.2, pip, room, hostile ? "#e85d4c" : "#f0a202");
  }
}

function mindRoom(sim: Sim, b: Body) {
  const slot = mindSlots(sim, b);
  return { stars: slot.stars, cap: slot.cap, natural: slot.natural };
}

function drawMindStars(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pip: number,
  room: { stars: number; cap: number },
  fill: string,
) {
  const gap = pip * 2.45;
  for (let i = 0; i < room.cap; i++) {
    glyphStar(ctx, x + (i - (room.cap - 1) / 2) * gap, y, pip, fill, i >= room.stars);
  }
}

function glyphStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string,
  outline = false,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * (Math.PI / 5);
    const rr = i % 2 === 0 ? r : r * 0.42;
    const px = Math.cos(a) * rr;
    const py = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (outline) {
    ctx.strokeStyle = fill;
    ctx.lineWidth = Math.max(0.7, r * 0.22);
    ctx.stroke();
  } else {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.restore();
}

function rankColor(level: number) {
  const n = Math.floor(level);
  if (n >= 5) return "#ffe08a";
  if (n >= 4) return "#e6b325";
  if (n >= 3) return "#b56cff";
  if (n >= 2) return "#4c9bff";
  return "#f7f5f2";
}

function shipLevel(sim: Sim, b: Body) {
  const home = sim.bodies.find((p) => p.id === b.parent && !p.dead && p.kind === "planet");
  if (home) return home.life;
  if (b.mark > 0 && b.mark < 7) return b.mark;
  return 1;
}

function drawCelestial(
  ctx: CanvasRenderingContext2D,
  b: Body,
  px: number,
  py: number,
  rad: number,
  time: number,
) {
  const img = skyPhoto("/ui/celestial.jpg");
  const hue = Number.isFinite(b.hue) ? b.hue : 280;
  const pulse = 0.84 + Math.sin(time * 3.2 + b.id) * 0.16;
  ctx.save();
  ctx.translate(px, py);
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(0, 0, rad * 0.15, 0, 0, rad * 2.5);
  glow.addColorStop(0, `hsla(${hue}, 100%, 82%, ${0.9 * pulse})`);
  glow.addColorStop(0.42, `hsla(${(hue + 48) % 360}, 100%, 64%, 0.32)`);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, rad * 2.5, 0, Math.PI * 2);
  ctx.fill();
  if (img) {
    ctx.globalAlpha = 0.92 * pulse;
    const s = rad * 3.4;
    ctx.drawImage(img, -s / 2, -s / 2, s, s);
  }
  ctx.restore();
}

function drawSaucer(
  ctx: CanvasRenderingContext2D,
  b: Body,
  px: number,
  py: number,
  rad: number,
  time: number,
) {
  const img = skyPhoto("/ui/saucer-metal.jpg");
  const rx = Math.max(0.55, rad * 1.85);
  const ry = rx * 0.38;
  const spin = time * 1.15 + b.id * 0.7;
  ctx.save();
  ctx.translate(px, py);
  ctx.fillStyle = "rgba(150, 214, 255, 0.16)";
  ctx.beginPath();
  ctx.ellipse(0, ry * 0.2, rx * 1.08, ry * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();
  if (img) {
    ctx.save();
    ctx.scale(1, 0.38);
    drawAxialDisc(ctx, img, 0, 0, rx, spin);
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(236, 246, 255, 0.92)";
    ctx.lineWidth = Math.max(0.3, rx * 0.04);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, ry * 0.08, rx * 0.78, ry * 0.62, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(90, 220, 255, 0.7)";
    ctx.lineWidth = Math.max(0.6, rx * 0.028);
    ctx.stroke();
    const dome = ctx.createRadialGradient(-rx * 0.06, -ry * 1.1, rx * 0.02, 0, -ry * 0.35, rx * 0.36);
    dome.addColorStop(0, "rgba(255,255,255,0.96)");
    dome.addColorStop(0.42, "rgba(160, 220, 255, 0.62)");
    dome.addColorStop(1, "rgba(30, 80, 160, 0)");
    ctx.fillStyle = dome;
    ctx.beginPath();
    ctx.ellipse(0, -ry * 0.2, rx * 0.22, ry * 0.95, 0, Math.PI, 0);
    ctx.fill();
    const glint = ctx.createLinearGradient(-rx, -ry, rx * 0.2, ry);
    glint.addColorStop(0, "rgba(255,255,255,0.28)");
    glint.addColorStop(0.35, "rgba(255,255,255,0)");
    ctx.fillStyle = glint;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = "#d7e6f4";
    ctx.beginPath();
    ctx.ellipse(0, ry * 0.15, rx * 0.92, ry * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#9ec4e4";
    ctx.beginPath();
    ctx.ellipse(0, ry * 0.35, rx * 0.72, ry * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = Math.max(0.6, rx * 0.04);
    ctx.beginPath();
    ctx.ellipse(0, ry * 0.15, rx * 0.92, ry * 0.85, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  if (b.parent < 0) {
    tag({
      x: px,
      y: py - ry - 8,
      text: "Visitor",
      font: "600 11px Outfit, sans-serif",
      fill: "#d6ecff",
      stroke: "rgba(0, 0, 0, 0.78)",
    });
  }
}

function paintSpectral(ctx: CanvasRenderingContext2D, src: string, rad: number) {
  const img = skyPhoto(src);
  if (!img) return false;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = 0.74;
  const side = rad * 5.4;
  ctx.drawImage(img, -side / 2, -side / 2, side, side);
  ctx.restore();
  return true;
}

function drawTug(
  ctx: CanvasRenderingContext2D,
  b: Body,
  px: number,
  py: number,
  rad: number,
  color: string,
  hostile: boolean,
  spectral = false,
) {
  const screen = Math.atan2(-b.vy, b.vx);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(screen);
  const r = Math.max(rad, 2.4);
  if (spectral && paintSpectral(ctx, "/ui/spectral-scout.jpg?v=1", r * 1.15)) {
    ctx.restore();
    return;
  }
  ctx.strokeStyle = hostile ? "#e85d4c" : color;
  ctx.lineWidth = Math.max(0.8, r * 0.22);
  ctx.lineCap = "round";
  const gap = 0.62;
  ctx.beginPath();
  ctx.arc(0, 0, r, gap, Math.PI * 2 - gap);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(r * 0.92, 0);
  ctx.stroke();
  ctx.restore();
}

function drawChevron(
  ctx: CanvasRenderingContext2D,
  b: Body,
  px: number,
  py: number,
  color: string,
  rad: number,
  hostile = false,
  spectral = false,
) {
  const screen = Math.atan2(-b.vy, b.vx);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(screen);
  if (spectral && paintSpectral(ctx, "/ui/spectral-attack.jpg?v=1", Math.max(rad, 2.2))) {
    ctx.restore();
    return;
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(rad * 1.75, 0);
  ctx.lineTo(-rad * 0.7, rad * 1.02);
  ctx.lineTo(-rad * 0.18, 0);
  ctx.lineTo(-rad * 0.7, -rad * 1.02);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = Math.max(0.35, rad * 0.2);
  ctx.strokeStyle = hostile ? "#ffd2c8" : "rgba(255, 255, 255, 0.9)";
  ctx.stroke();
  ctx.restore();
}

function drawReticle(
  ctx: CanvasRenderingContext2D,
  sim: Sim,
  alpha: number,
  zoom: number,
  project: (x: number, y: number) => readonly [number, number],
) {
  const meal = absorbTarget(sim);
  const b = meal ?? sim.bodies.find((o) => o.id === sim.releaseId);
  if (!b) return;
  const pos = lerpBody(b, alpha);
  const [x, y] = project(pos.x, pos.y);
  const rad = b.radius * zoom + 12;
  const chosen = meal && meal.id === sim.selectedId;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sim.time * 1.4);
  ctx.strokeStyle = chosen ? "rgba(255, 236, 180, 0.98)" : "rgba(240, 162, 2, 0.95)";
  ctx.lineWidth = chosen ? 2.5 : 2;
  ctx.setLineDash(chosen ? [] : [4, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, rad, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}
