import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SolarXGame } from "@/game/solar-x";
import { seatArts } from "@/game/land";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [phase, setPhase] = useState<"wait" | "play" | "locked" | "down">("wait");
  useEffect(() => {
    let gone = false;
    (async () => {
      const { hostAllowed } = await import("@/game/hosts");
      if (!hostAllowed()) {
        if (!gone) setPhase("locked");
        return;
      }
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await fetch("/api/seat", { credentials: "same-origin" });
          if (res.ok) {
            const data = (await res.json()) as { gates?: unknown };
            if (seatArts(data.gates)) {
              if (!gone) setPhase("play");
              return;
            }
          }
        } catch {
          /* retry */
        }
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
      if (!gone) setPhase("down");
    })();
    return () => {
      gone = true;
    };
  }, []);
  if (phase === "play") return <SolarXGame />;
  if (phase === "wait") return <div className="fixed inset-0 bg-black" />;
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-3 bg-black px-8 text-center">
      <p className="font-display text-2xl text-[#e8c56a]">MindXOne</p>
      <p className="max-w-sm text-sm text-white/80">
        {phase === "locked"
          ? "This game only runs at mindxone.com."
          : "The sanctuary records could not be reached. Reload the page."}
      </p>
    </div>
  );
}
