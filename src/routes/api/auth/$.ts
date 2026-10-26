import { createFileRoute } from "@tanstack/react-router";
import { getAuth } from "@/lib/auth/server";

function fail(err: unknown) {
  const message = err instanceof Error ? err.message : "Account server failed";
  return new Response(JSON.stringify({ message }), {
    status: 500,
    headers: { "content-type": "application/json" },
  });
}

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => getAuth().handler(request).catch(fail),
      POST: ({ request }) => getAuth().handler(request).catch(fail),
    },
  },
});
