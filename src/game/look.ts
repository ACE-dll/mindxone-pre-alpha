export type ArtLook = "pixel" | "hd";

const KEY = "mindxone-look";
export const PIXEL_BLOCK = 2;

let current: ArtLook = "pixel";
let scratch: HTMLCanvasElement | null = null;

export function artLook() {
  return current;
}

export function bootLook() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "hd" || saved === "pixel") current = saved;
  } catch {
    /* private mode or the server */
  }
  return current;
}

export function setArtLook(next: ArtLook) {
  current = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* private mode */
  }
}

function pixelScratch(w: number, h: number) {
  if (!scratch) scratch = document.createElement("canvas");
  const sw = Math.max(1, Math.floor(w));
  const sh = Math.max(1, Math.floor(h));
  if (scratch.width !== sw || scratch.height !== sh) {
    scratch.width = sw;
    scratch.height = sh;
  }
  return scratch;
}

export function prepareWorld(view: HTMLCanvasElement, fallback: CanvasRenderingContext2D, w: number, h: number) {
  const pixel = current === "pixel";
  view.style.imageRendering = pixel ? "pixelated" : "auto";
  if (!pixel) {
    const raw = window.devicePixelRatio || 1;
    const dpr = Math.min(Math.min(w, h) < 520 ? 1.5 : 2, raw);
    const bw = Math.max(1, Math.floor(w * dpr));
    const bh = Math.max(1, Math.floor(h * dpr));
    if (view.width !== bw || view.height !== bh) {
      view.width = bw;
      view.height = bh;
    }
    fallback.setTransform(dpr, 0, 0, dpr, 0, 0);
    return fallback;
  }
  const plate = pixelScratch(w, h);
  const g = plate.getContext("2d");
  if (!g) return fallback;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.imageSmoothingEnabled = true;
  return g;
}

export function presentWorld(view: HTMLCanvasElement, w: number, h: number) {
  if (current !== "pixel") return;
  const plate = pixelScratch(w, h);
  const bw = Math.max(1, Math.floor(w / PIXEL_BLOCK));
  const bh = Math.max(1, Math.floor(h / PIXEL_BLOCK));
  if (view.width !== bw || view.height !== bh) {
    view.width = bw;
    view.height = bh;
  }
  const out = view.getContext("2d");
  if (!out) return;
  out.setTransform(1, 0, 0, 1, 0, 0);
  out.imageSmoothingEnabled = true;
  out.imageSmoothingQuality = "low";
  out.clearRect(0, 0, bw, bh);
  out.drawImage(plate, 0, 0, bw, bh);
}
