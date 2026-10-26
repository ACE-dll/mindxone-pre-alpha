import { getRequest } from "@tanstack/react-start/server";
import { hostAllowed } from "@/game/hosts";

export class SeatError extends Error {
  readonly status = 403;
  constructor() {
    super("This game only runs at mindxone.com");
    this.name = "SeatError";
  }
}

/** Reject a browser that is not on an approved host. No request context is allowed. */
export function assertSeat() {
  const request = getRequest();
  if (!request) return;
  const site = request.headers.get("sec-fetch-site");
  if (site === "cross-site" || site === "same-site") throw new SeatError();
  const origin = request.headers.get("origin");
  if (origin) {
    let host = "";
    try {
      host = new URL(origin).hostname;
    } catch {
      throw new SeatError();
    }
    if (!hostAllowed(host)) throw new SeatError();
    return;
  }
  try {
    if (!hostAllowed(new URL(request.url).hostname)) throw new SeatError();
  } catch (err) {
    if (err instanceof SeatError) throw err;
  }
}
