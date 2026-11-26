import { useEffect, useState } from "react";

export const UNLOCK_IDS = [
  "land",
  "gold",
  "evolve",
  "manna",
  "hostile",
  "friendly",
  "guest",
  "sealed",
  "warp",
  "flare",
] as const;

export type UnlockId = (typeof UNLOCK_IDS)[number];

const SEEN_KEY = "mindxone-unlocks";

export const UNLOCKS: Record<UnlockId, { title: string; body: string; target: string }> = {
  land: {
    title: "Landing",
    body: "This world has life. Select it, then press Land. The joystick moves you. Leave returns you to the sky.",
    target: "land",
  },
  gold: {
    title: "Gold",
    body: "Gold is in the dock. Open it, then press Manna. Ten tons of gold make one ton of manna.",
    target: "gold",
  },
  evolve: {
    title: "Upgrades",
    body: "Select your star and press Evolve. Pause, then Manage, does the same for a planet. Gold, diamonds, and helium-3 pay the cost.",
    target: "evolve",
  },
  manna: {
    title: "Manna",
    body: "Manna sits in its own dock. On a world, The One spends it on speed, energy, defense, melee, and health.",
    target: "manna",
  },
  hostile: {
    title: "Hostile system",
    body: "A foreign star is here, with its own worlds and ships. The red warning means they are close. Steer away, or absorb what they send.",
    target: "hostile",
  },
  friendly: {
    title: "Friendly system",
    body: "These stars are not enemies. Catch their worlds if you want them. Their scouts are heavy, and they are on your side.",
    target: "place",
  },
  guest: {
    title: "Friendly world",
    body: "A friendly world arrived. It can raise consciousness and leave resources. It will not attack.",
    target: "place",
  },
  sealed: {
    title: "Black hole closed",
    body: "The hole is shut. You kept what it did not take. When another is close, the red Black hole button appears. Press it, or B, until it closes.",
    target: "seal",
  },
  warp: {
    title: "Warp",
    body: "Earth has four stars. Warp jumps to another part of the sky. It needs a moment between jumps.",
    target: "warp",
  },
  flare: {
    title: "Black Hole",
    body: "The button under the log is live. It asks before it turns this star into a black hole. At the edge of collapse it becomes a gamma ray burst instead.",
    target: "flare",
  },
};

export function isUnlockId(value: string): value is UnlockId {
  return (UNLOCK_IDS as readonly string[]).includes(value);
}

export function loadSeen(): Set<UnlockId> {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((id): id is UnlockId => typeof id === "string" && isUnlockId(id)));
  } catch {
    return new Set();
  }
}

export function saveSeen(seen: Set<UnlockId>) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
  } catch {
    /* private mode */
  }
}

export function unlockReady(id: UnlockId, onLand: boolean) {
  if (!onLand) return true;
  return id === "gold" || id === "manna";
}

type Spot = { left: number; top: number; width: number; height: number };

export function UnlockCard({
  id,
  waiting,
  onClose,
  onSkip,
}: {
  id: UnlockId;
  waiting: number;
  onClose: () => void;
  onSkip: () => void;
}) {
  const copy = UNLOCKS[id];
  const [spot, setSpot] = useState<Spot | null>(null);
  useEffect(() => {
    let marked: Element[] = [];
    const read = () => {
      for (const node of marked) node.classList.remove("unlock-ring");
      marked = [];
      const nodes = document.querySelectorAll(`[data-unlock="${copy.target}"]`);
      let found: Spot | null = null;
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.width <= 2 || rect.height <= 2) continue;
        node.classList.add("unlock-ring");
        marked.push(node);
        if (!found) found = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
      }
      setSpot((prev) => {
        if (!found && !prev) return prev;
        if (found && prev && Math.abs(found.top - prev.top) < 1 && Math.abs(found.left - prev.left) < 1 && Math.abs(found.width - prev.width) < 1) return prev;
        return found;
      });
    };
    read();
    const timer = window.setInterval(read, 200);
    window.addEventListener("resize", read);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", read);
      for (const node of marked) node.classList.remove("unlock-ring");
    };
  }, [copy.target]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code !== "Escape" && event.code !== "Enter") return;
      event.preventDefault();
      event.stopPropagation();
      onClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);
  const tall = typeof window !== "undefined" ? window.innerHeight : 800;
  const mid = spot ? spot.top + spot.height / 2 : 0;
  const pinTop = !!spot && mid > tall * 0.52;
  return (
    <>
      <div className="absolute inset-0 z-[15] bg-black/45" />
      <div className="absolute inset-0 z-[70]" />
      <div
        className={
          "absolute inset-x-0 z-[85] flex justify-center px-4 " +
          (pinTop
            ? "top-[max(0.75rem,env(safe-area-inset-top))]"
            : "bottom-[max(0.75rem,env(safe-area-inset-bottom))]")
        }
      >
        <div className="w-full max-w-sm rounded-3xl bg-[#0c0d12]/95 p-5 text-white ring-1 ring-[#e8c56a] shadow-2xl">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#e8c56a]">New</p>
          <h2 className="mt-1 font-display text-3xl leading-none">{copy.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/85">{copy.body}</p>
          <div className={waiting > 0 ? "mt-4 grid grid-cols-2 gap-2" : "mt-4"}>
            <button
              type="button"
              className="min-h-11 rounded-full bg-cover bg-center px-4 py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
              onClick={onClose}
            >
              Close
            </button>
            {waiting > 0 ? (
              <button
                type="button"
                className="min-h-11 rounded-full bg-black/55 px-4 py-2.5 text-sm text-white ring-1 ring-white/30"
                onClick={onSkip}
              >
                Skip {waiting} more
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
