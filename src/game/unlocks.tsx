import { useEffect, useRef, useState } from "react";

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
  "feet",
  "bars",
  "fight",
  "one",
  "pauseMenu",
] as const;

export type UnlockId = (typeof UNLOCK_IDS)[number];

const SEEN_KEY = "mindxone-unlocks-2";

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
  feet: {
    title: "On the ground",
    body: "The stick walks. Hold a direction and you fly. After a few seconds you break the sound barrier. Let go and you stop.\nLeave, at the top, asks before you return to the sky. It is the L key.",
    target: "feet",
  },
  bars: {
    title: "This world",
    body: "The name at the top is the world under you. Under it are the year and your score.\nThe rainbow bar is consciousness. On the ground it is your health. The green bar is Energy.\nGold, diamonds, helium-3, and manna sit in the docks. They are the same stores as the sky.",
    target: "bars",
  },
  fight: {
    title: "Fighting",
    body: "Energy is the center button, the Q key. Hold it while you stand still to fill the green bar. A short tap opens the art wheel and time stops.\nEnergy Attack is the large button, F or Space. A tap fires. Hold it to charge, then let go.\nMelee is the round button, the E key. Loot, or Eat, appears above Energy when you are close. It is the R key.\nThe line under those buttons is the event log. Tap it, or press J.",
    target: "fight",
  },
  one: {
    title: "The One",
    body: "The One sits under the Energy bar. The O key opens it.\nManna buys Flight Speed, Energy, Charge Speed, Defense, Melee, and Health.",
    target: "one",
  },
  pauseMenu: {
    title: "Pause",
    body: "This is the pause menu. Pause is the round button at the top, the P key.\nGuide explains the world. Save keeps this visit. Manage can Land, Destroy, or Evolve.\nVolume is beside Pause. Resume continues. In the sky, pause also has Create Planet.",
    target: "pauseMenu",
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

export function unlockReady(id: UnlockId, onLand: boolean, settled = true) {
  const ground = id === "feet" || id === "bars" || id === "fight" || id === "one" || id === "pauseMenu";
  if (ground) return onLand && settled;
  if (!onLand) return true;
  return id === "gold" || id === "manna";
}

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
  const [armed, setArmed] = useState(false);
  const armedRef = useRef(false);
  useEffect(() => {
    armedRef.current = false;
    setArmed(false);
    const timer = window.setTimeout(() => {
      armedRef.current = true;
      setArmed(true);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [id]);
  useEffect(() => {
    let marked: Element[] = [];
    const read = () => {
      for (const node of marked) node.classList.remove("unlock-ring");
      marked = [];
      const nodes = document.querySelectorAll(`[data-unlock="${copy.target}"]`);
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.width <= 2 || rect.height <= 2) continue;
        node.classList.add("unlock-ring");
        marked.push(node);
      }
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
      if (!armedRef.current) return;
      if (event.code !== "Escape" && event.code !== "Enter") return;
      event.preventDefault();
      event.stopPropagation();
      onClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);
  const lines = copy.body.split("\n").filter(Boolean);
  return (
    <>
      <div className="unlock-note absolute inset-0 z-[110] bg-black/45" />
      <div className="unlock-note absolute inset-0 z-[120]" />
      <div className="unlock-note absolute inset-0 z-[130] flex items-center justify-center px-4 py-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="pointer-events-auto flex max-h-full w-full max-w-sm flex-col rounded-3xl bg-[#0c0d12]/95 p-5 text-white ring-1 ring-[#e8c56a] shadow-2xl">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#e8c56a]">New</p>
          <h2 className="mt-1 font-display text-3xl leading-none">{copy.title}</h2>
          <div className="mt-3 min-h-0 overflow-y-auto">
            {lines.map((line) => (
              <p key={line} className="mt-2 text-sm leading-relaxed text-white/85 first:mt-0">{line}</p>
            ))}
          </div>
          <div className={waiting > 0 ? "mt-4 grid shrink-0 grid-cols-2 gap-2" : "mt-4 shrink-0"}>
            <button
              type="button"
              className="min-h-11 rounded-full bg-cover bg-center px-4 py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
              onClick={() => { if (armed) onClose(); }}
            >
              Close
            </button>
            {waiting > 0 ? (
              <button
                type="button"
                className="min-h-11 rounded-full bg-black/55 px-4 py-2.5 text-sm text-white ring-1 ring-white/30"
                onClick={() => { if (armed) onSkip(); }}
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
