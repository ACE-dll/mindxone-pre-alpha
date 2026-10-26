/** Marker so the production build can find this chunk. */
export const SEAT_CLIENT = "seat-client";

const roots = ["mindxone.com", "mindxone.grok.me"];

export function hostAllowed(hostname?: string) {
  const host = String(hostname ?? (typeof location === "undefined" ? "" : location.hostname))
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "")
    .replace(/^\[|\]$/g, "");
  if (host === SEAT_CLIENT) return false;
  if (host === "localhost" || host === "127.0.0.1" || host === "::1") return true;
  if (host.endsWith(".grok-sandbox.com")) return true;
  for (const root of roots) {
    if (host === root || host === `www.${root}`) return true;
  }
  return false;
}
