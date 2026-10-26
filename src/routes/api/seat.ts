import { createFileRoute } from "@tanstack/react-router";
import { assertSeat } from "@/lib/auth/seat.server";

const GATES = [
  ["fire", 10000],
  ["ice", 10800],
  ["ki", 100000],
] as const;

export const Route = createFileRoute("/api/seat")({
  server: {
    handlers: {
      GET: () => {
        try {
          assertSeat();
        } catch {
          return new Response("This game only runs at mindxone.com", { status: 403 });
        }
        return Response.json({ ok: true, gates: GATES });
      },
    },
  },
});
