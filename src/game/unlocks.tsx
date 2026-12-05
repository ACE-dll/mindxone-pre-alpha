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
  "move",
  "leave",
  "name",
  "mind",
  "energy",
  "stores",
  "melee",
  "charge",
  "attack",
  "log",
  "one",
  "pauseMenu",
  "pauseMint",
  "feet",
  "bars",
  "fight",
  "hall",
  "lab",
  "dojo",
  "station",
  "command",
  "fuel",
  "sanctuary",
  "bank",
  "temple",
  "maze",
  "ark",
  "barracks",
  "tower",
] as const;

export type UnlockId = (typeof UNLOCK_IDS)[number];

const SEEN_KEY = "mindxone-unlocks-3";
const HINTS_ON_KEY = "mindxone-hints-live";

export const UNLOCKS: Record<UnlockId, { title: string; body: string; target: string }> = {
  land: {
    title: "Landing",
    body: "You have a planet with life. Rule from a distance or grow relations with its inhabitants. There may be places to visit for The One to grow more powerful and maybe regain some memories.",
    target: "land",
  },
  gold: {
    title: "Gold",
    body: "Collect gold from objects in space. Gold can be used for upgrading stars, planets, and more.",
    target: "gold",
  },
  evolve: {
    title: "Evolve",
    body: "Select a body then press the Evolve button to upgrade that body. Works on Stars and Planets.",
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
    body: "The stick walks. Hold a direction and you fly. Hold Energy while moving to break the sound barrier. That speed spends a little Energy. Let go and you stop.\nLeave, at the top, asks before you return to the sky. It is the L key.",
    target: "move",
  },
  bars: {
    title: "This world",
    body: "The name at the top is the world under you. Under it are the year and your score.\nThe rainbow bar is consciousness. On the ground it is your health. The green bar is Energy.\nGold, diamonds, helium-3, and manna sit in the docks. They are the same stores as the sky.",
    target: "name",
  },
  fight: {
    title: "Fighting",
    body: "Energy is the center button, the Q key. Hold it while you stand still to fill the green bar. A short tap opens the art wheel and time stops.\nEnergy Attack is the large button, F or Space. A tap fires. Hold it to charge, then let go.\nMelee is the round button, the E key.\nThe line under those buttons is the event log. Tap it, or press J.",
    target: "charge",
  },
  move: {
    title: "Move",
    body: "The stick walks. Hold a direction and you fly. Hold Energy while moving to break the sound barrier. That speed spends a little Energy. Let go and you stop.",
    target: "move",
  },
  leave: {
    title: "Leave",
    body: "Press this button to leave the planet.",
    target: "leave",
  },
  name: {
    title: "This world",
    body: "The name at the top is the world under you. Under it are the year and your score.",
    target: "name",
  },
  mind: {
    title: "Consciousness",
    body: "This is your level of awareness. Take too much damage and The One will lose consciousness.",
    target: "mind",
  },
  energy: {
    title: "Energy bar",
    body: "The Energy bar is used for special attacks and flying faster. The more full the bar the more powerful the attack.",
    target: "energy",
  },
  stores: {
    title: "Collectibles",
    body: "Collectibles can be acquired and traded. Manna is the most lucrative.",
    target: "stores",
  },
  melee: {
    title: "Melee",
    body: "Melee is the upper round button, the E key. Tap it to punch. Hold it, then let go, to kick. A kick lunges the way you are facing.",
    target: "melee",
  },
  charge: {
    title: "Energy",
    body: "Tap to select between energy types. Hold to charge the Energy Bar.",
    target: "charge",
  },
  attack: {
    title: "Energy Attack",
    body: "Tap or hold to fire Energy attacks. Holding releases a charged energy attack with more power.",
    target: "attack",
  },
  log: {
    title: "Events",
    body: "The line under the buttons is the event log. Tap it, or press J, for the history.",
    target: "log",
  },
  one: {
    title: "The One",
    body: "Press this button to upgrade The One's abilities. It costs Manna to upgrade.",
    target: "one",
  },
  pauseMenu: {
    title: "Pause",
    body: "Guide explains the game. Save writes this visit. Manage sits beside the selected world's name. It can Land, Destroy, or Evolve, and Affinity is inside it. Create Planet forges a new world. Volume is beside Pause. Resume is the round button. Pixel Version is the chunky picture. HD Version is the original. The switch is under Guide. Sound does not change.",
    target: "pauseMenu",
  },
  pauseMint: {
    title: "Manna",
    body: "Ten tons of gold mint one ton of manna. Open the gold store and mint, or trade gold to the lab keeper on a world. Manna buys the next star of consciousness. The second and third stars cost twice as much.",
    target: "gold",
  },
  hall: {
    title: "Hall",
    body: "This is the town hall. Talk to the people inside. The hall, the lab, and the dojo are the heart of this world. Destroy all three and it falls to one star. Destroy the station as well and it goes barren.",
    target: "",
  },
  lab: {
    title: "Lab",
    body: "The keeper trades. Stand close and say yes. Ten tons of gold buy one ton of manna.",
    target: "",
  },
  dojo: {
    title: "Dojo",
    body: "Talk to the keeper to duel the master or a student. A duel ends in a tap-out, not a death. Students sit and watch. What the master learns stays on this world.",
    target: "",
  },
  station: {
    title: "Space station",
    body: "The rockets stand on the pads. The command hall is the long building. Its door is on the south face. Fuel is the road east.",
    target: "",
  },
  command: {
    title: "Command hall",
    body: "The Space Commander keeps this deck. The screens stay on. The door returns to the pads. Helium-3 is east, past the rockets.",
    target: "",
  },
  fuel: {
    title: "Fuel",
    body: "The chief keeps the helium-3. The silos outside are the tanks. This room is the valves.",
    target: "",
  },
  sanctuary: {
    title: "Sanctuary",
    body: "The seat is the open center, just north of the arch. Stand on it to meditate. The first sit lasts 2,160 years and unlocks Fire. Each sanctuary grants one power. Break the arch and the seat goes quiet.",
    target: "",
  },
  bank: {
    title: "Bank",
    body: "The banker stands behind the counter. Step close to deposit gold.",
    target: "",
  },
  temple: {
    title: "Temple",
    body: "This is the old temple. A door in the stone opens into the labyrinth.",
    target: "",
  },
  maze: {
    title: "Labyrinth",
    body: "Gold pottery, artifacts, and sarcophagi can be looted. The chest is the hardest to find and pays the most. Loot appears when you are close.",
    target: "",
  },
  ark: {
    title: "The Ark",
    body: "This is the gold room under the pyramid. Hold Loot on the Ark. It counts down from ten seconds. Letting go stops the pull.",
    target: "",
  },
  barracks: {
    title: "Barracks",
    body: "The Major General keeps the command barracks. The ranks stand outside and do not break until dismissed.",
    target: "",
  },
  tower: {
    title: "Tower",
    body: "An unbroken tower slowly restores consciousness while you stand inside the faint gold circle.",
    target: "",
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

export function loadHintsOn() {
  try {
    return localStorage.getItem(HINTS_ON_KEY) !== "0";
  } catch {
    return true;
  }
}

export function saveHintsOn(on: boolean) {
  try {
    localStorage.setItem(HINTS_ON_KEY, on ? "1" : "0");
  } catch {
    /* private mode */
  }
}

const GROUND_HINTS = new Set<UnlockId>([
  "move",
  "leave",
  "name",
  "mind",
  "energy",
  "stores",
  "melee",
  "charge",
  "attack",
  "log",
  "one",
  "pauseMenu",
  "feet",
  "bars",
  "fight",
  "hall",
  "lab",
  "dojo",
  "station",
  "command",
  "fuel",
  "sanctuary",
  "bank",
  "temple",
  "maze",
  "ark",
  "barracks",
  "tower",
]);

export function unlockReady(id: UnlockId, onLand: boolean, settled = true) {
  if (id === "move" || id === "name" || id === "pauseMenu" || id === "pauseMint") return false;
  if (GROUND_HINTS.has(id)) return onLand && settled;
  if (!onLand) return true;
  return id === "gold" || id === "manna";
}

export function UnlockCard({
  id,
  onClose,
}: {
  id: UnlockId;
  onClose: () => void;
}) {
  const copy = UNLOCKS[id];
  const [armed, setArmed] = useState(false);
  const [spots, setSpots] = useState<{ x: number; y: number; w: number; h: number }[]>([]);
  const [mask, setMask] = useState({ w: 800, h: 800 });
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
      const next: { x: number; y: number; w: number; h: number }[] = [];
      if (copy.target) {
        const pad = 10;
        const nodes = document.querySelectorAll(`[data-unlock~="${copy.target}"]`);
        for (const node of nodes) {
          const rect = node.getBoundingClientRect();
          if (rect.width <= 2 || rect.height <= 2) continue;
          node.classList.add("unlock-ring");
          marked.push(node);
          next.push({
            x: rect.left - pad,
            y: rect.top - pad,
            w: rect.width + pad * 2,
            h: rect.height + pad * 2,
          });
        }
      }
      setSpots((prev) => {
        if (
          prev.length === next.length &&
          prev.every((spot, i) => spot.x === next[i]!.x && spot.y === next[i]!.y && spot.w === next[i]!.w && spot.h === next[i]!.h)
        ) {
          return prev;
        }
        return next;
      });
      const w = window.innerWidth;
      const h = window.innerHeight;
      setMask((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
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
      <svg className="unlock-note pointer-events-none absolute inset-0 z-[110] h-full w-full" aria-hidden>
        <defs>
          <mask id="hint-dim" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width={mask.w} height={mask.h}>
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            {spots.map((spot, i) => (
              <rect key={i} x={spot.x} y={spot.y} width={spot.w} height={spot.h} rx="18" fill="black" />
            ))}
          </mask>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="rgba(0,0,0,0.62)" mask="url(#hint-dim)" />
      </svg>
      {spots.map((spot, i) => (
        <div
          key={i}
          className="unlock-note pointer-events-none absolute z-[116] rounded-2xl ring-2 ring-[#e8c56a] shadow-[0_0_18px_rgba(232,197,106,0.9)]"
          style={{ left: spot.x, top: spot.y, width: spot.w, height: spot.h }}
        />
      ))}
      <div className="unlock-note absolute inset-0 z-[120]" />
      <div className="unlock-note absolute inset-0 z-[130] flex items-center justify-center px-4 py-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="pointer-events-auto flex max-h-full w-full max-w-sm flex-col rounded-3xl bg-[#0c0d12]/95 p-5 text-white ring-1 ring-[#e8c56a] shadow-2xl">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#e8c56a]">Hint</p>
          <h2 className="mt-1 font-display text-3xl leading-none">{copy.title}</h2>
          <div className="mt-3 min-h-0 overflow-y-auto">
            {lines.map((line) => (
              <p key={line} className="mt-2 text-sm leading-relaxed text-white/85 first:mt-0">{line}</p>
            ))}
          </div>
          <div className="mt-4 shrink-0">
            <button
              type="button"
              className="min-h-11 w-full rounded-full bg-cover bg-center px-4 py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
              onClick={() => { if (armed) onClose(); }}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function HintBook({
  ids,
  live,
  onToggle,
  onClose,
}: {
  ids: UnlockId[];
  live: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  return (
    <div className="side-sheet absolute inset-0 z-[80] flex items-end justify-center bg-black/75 p-3 sm:items-center">
      <div className="side-fit flex max-h-[88%] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-[#0c0d12] ring-1 ring-[#e8c56a]/80">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <p className="inline-flex h-3 items-center" aria-label="MindXOne">
              <img src="/ui/logo.png?v=1" alt="" className="h-full w-auto" />
            </p>
            <h2 className="font-display text-3xl leading-none text-white side-title">Hints</h2>
          </div>
          <button type="button" className="rounded-full px-3 py-1 text-sm text-white ring-1 ring-white/30" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="shrink-0 border-b border-white/10 px-5 py-3">
          <button
            type="button"
            aria-pressed={live}
            className="flex min-h-11 w-full items-center justify-between rounded-full bg-black/40 px-4 py-2.5 text-sm text-white ring-1 ring-[#e8c56a]"
            onClick={onToggle}
          >
            <span>In-game hints</span>
            <span className={live ? "font-medium text-[#e8c56a]" : "font-medium text-white/55"}>{live ? "On" : "Off"}</span>
          </button>
          <p className="mt-2 text-xs leading-snug text-white/60">
            {live
              ? "A new hint stops the game and explains what changed."
              : "New hints are saved here and do not stop the game."}
          </p>
        </div>
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {ids.length === 0 ? (
            <p className="text-sm text-white/70">No hints yet. They appear here as you find them.</p>
          ) : (
            ids.map((id) => {
              const copy = UNLOCKS[id];
              const lines = copy.body.split("\n").filter(Boolean);
              return (
                <article key={id} className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#e8c56a]">Hint</p>
                  <h3 className="mt-1 font-display text-2xl leading-none text-white">{copy.title}</h3>
                  {lines.map((line) => (
                    <p key={line} className="mt-2 text-sm leading-relaxed text-white/85 first:mt-0">{line}</p>
                  ))}
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
