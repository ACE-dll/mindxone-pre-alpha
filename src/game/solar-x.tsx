import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, TriangleAlert, Volume2, VolumeX } from "lucide-react";
import { AudioEngine } from "./audio";
import { renderDiorama, renderFrame, drawForgedGlobe, drawForgeMoon, armWarpFilm, armGammaFilm, armSealFilm, armSelectRing, gazeFrameId, aimPoint } from "./render";
import { artLook, bootLook, prepareWorld, presentWorld, setArtLook, type ArtLook } from "./look";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { LoginDialog, SavesDialog } from "./account-ui";
import { HintBook, isUnlockId, loadHintsOn, saveHintsOn, unlockReady, UnlockCard, type UnlockId } from "./unlocks";
import { freshSky } from "./places";
import { DROP_END, DROP_FALL, ICE_YEARS, adoptClimate, answerDuel, answerStay, applyArk, applyArkFlee, applyArkTale, applyLoot, applyScars, applySpoils, arkFledOf, arkManaGift, arkRecord, arkSeenOf, arkToldOf, armLandArt, beginLand, beginLevelUp, bindWar, chooseArt, clearLandMemory, dojoChoices, dojoSnapshot, endLandClip, enterHearth, firstWorldName, forceScriptFire, freshLand, grantInnatePush, grantSanctuaryYears, guideSanctuary, invadeGodLives, kinSnapshot, landClipActive, landScreen, lootNear, lootPoint, lootSnapshot, nextSanctArt, pardonArk, passPlanetYears, skyWeather, nearLivingSpire, pickLandFolk, planetScars, rememberArts, rememberDojo, rememberKin, renderLand, resetVant, restoreDojo, restoreGuideSanctuary, restoreKin, restoreSanctGifts, resumeLand, sanctGiftSnapshot, sealDojo, setFirstWorld, spoilSnapshot, stepLand, stepLevelUp, takeLoot } from "./land";
import { arkWatchState, resetArkWatch, restoreArkWatch } from "./land-world";
import { footGround, planInvasion } from "./land-world";
import { LandMap } from "./land-map";
import {
  createSim,
  createPreview,
  snapshotHud,
  starOf,
  stepSim,
  canZoomBody,
  isRockIce,
  isPlayerSiege,
  setAffinity,
  buyUpgrade,
  buyThanastra,
  quoteUpgrade,
  thanastraQuote,
  forgeWorld,
  worldQuote,
  mintMana,
  depositGold,
  buyPlanetMana,
  fillConsciousness,
  buyOne,
  buyFocus,
  oneRanksOf,
  oneManaCost,
  focusRankOf,
  medCapOf,
  ONE_UPS,
  flourishBody,
  shiftProminence,
  starManaCost,
  LANES,
  STAR_UPS,
  WORLD_UPS,
  SHIP_UPS,
  massReadout,
  massForm,
  viewZoom,
  warpUniverse,
  beginGamma,
  sealHole,
  scrapPlanet,
  worldFromScreen,
  mindSlots,
  stageLabel,
  type Input,
  type Sim,
  type SimEvent,
  type Body,
  beginPlanetWar,
  endPlanetWar,
  raiseInvasionFleet,
  warFor,
} from "./sim";

function foesClose(sim: Sim, w: number, h: number) {
  const star = starOf(sim);
  const zoom = viewZoom(sim, w, h);
  for (const b of sim.bodies) {
    if (b.dead) continue;
    const enemy =
      b.kind === "rival" ||
      b.kind === "raider" ||
      (b.team === 1 && (b.kind === "ship" || b.kind === "planet" || b.kind === "siege"));
    if (!enemy) continue;
    const dx = b.x - star.x;
    const dy = b.y - star.y;
    const px = w / 2 + dx * zoom;
    const py = h / 2 - dy * zoom;
    if (px > -90 && px < w + 90 && py > -90 && py < h + 90) return true;
    if (Math.hypot(dx, dy) < 2400) return true;
  }
  return false;
}
const STEP = 1 / 60;
const BEST_KEY = "solar-x-best-score";

const HINTS = [
  "You are The One.",
  "Absorb takes a world. Release throws it.",
  "Hold Release to throw harder.",
  "Tap a body to select it. You control the zoom.",
  "Mine rocks and ice for gold, diamonds, and helium-3.",
  "Ten tons of gold make one ton of manna.",
  "The next two stars cost twice the manna.",
  "At six stars, scouts drag worlds home.",
  "The thin bar is total consciousness.",
  "Affinity changes how a world grows.",
  "Manna affinity recalls ships. It grows fastest.",
  "The mass bar is the star. Empty burns. Full collapses.",
  "Black Hole needs a Brilliant Star.",
  "At 90% singularity, a gamma ray burst clears the sky. You keep your resources.",
  "Warp jumps to a new part of the sky.",
  "Black holes pull. A hotter star climbs out.",
  "Pause to save, forge, and turn the camera.",
  "Thanastra fires. Absorb it for gold and helium-3.",
  "Seven stars is empathy. Wars stop.",
  "Scouts spot enemies before they attack.",
  "Earth and Nibiru can reach seven stars.",
  "A planet you create grows life. Name it Earth or Nibiru and it is that world.",
  "The white bar is a visitor's shield.",
  "This line teaches. The box under Black Hole is the log.",
];

function useLandscape() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(orientation: landscape)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return wide;
}

function useShortLandscape() {
  const [short, setShort] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(orientation: landscape) and (max-height: 520px)");
    const sync = () => setShort(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  return short;
}

type Mode = "menu" | "play" | "paused" | "dead";

type Hud = {
  score: number;
  integrity: number;
  maxIntegrity: number;
  captives: number;
  release: string;
  releaseKind: string | null;
  absorb: string;
  lifeLine: string;
  siegeLine: string;
  siegeFill: number;
  massLayer: number;
  massFill: number;
  massWarn: boolean;
  massName: string;
  systemMass: number;
  mindFill: number;
  mindStars: number;
  canWarp: boolean;
  warpReady: boolean;
  warpCharging: boolean;
  flareCool: number;
  flareFill: number;
  flareReady: boolean;
  gammaReady: boolean;
  gammaOn: boolean;
  focusId: number;
  focusKind: string;
  focusName: string;
  years: number;
  place: string;
  holeNear: boolean;
  sealing: boolean;
  enemySeen: boolean;
  superNear: boolean;
  gold: number;
  gems: number;
  he3: number;
  mana: number;
  prominence: number;
  shieldShow: boolean;
  shieldFill: number;
  ending: string;
};

declare global {
  interface Window {
    __controlsTest?: {
      getYaw: () => number;
      getSpeed: () => number;
      setKeys?: (codes: string[]) => void;
    };
  }
}

function freshSim() {
  const sim = createSim();
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    sim.juice = false;
  }
  return sim;
}

function fieldFocused() {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement)) return false;
  if (t.isContentEditable) return true;
  const tag = t.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

function detectPc() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

let pcInput = false;
const pcWatchers = new Set<() => void>();

function setPcInput(next: boolean) {
  if (pcInput === next) return;
  pcInput = next;
  pcWatchers.forEach((fn) => fn());
}

function usePcInput() {
  const [on, setOn] = useState(pcInput);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setPcInput(mq.matches);
    apply();
    const fn = () => setOn(pcInput);
    pcWatchers.add(fn);
    mq.addEventListener("change", apply);
    return () => {
      pcWatchers.delete(fn);
      mq.removeEventListener("change", apply);
    };
  }, []);
  return on;
}

type Scheme = "keys" | "xbox" | "playstation";
let scheme: Scheme = "keys";
const schemeWatchers = new Set<() => void>();

function setScheme(next: Scheme) {
  if (scheme === next) return;
  scheme = next;
  schemeWatchers.forEach((fn) => fn());
}

function useScheme() {
  const [now, setNow] = useState(scheme);
  useEffect(() => {
    const fn = () => setNow(scheme);
    schemeWatchers.add(fn);
    return () => {
      schemeWatchers.delete(fn);
    };
  }, []);
  return now;
}

function schemeName(kind: Scheme) {
  if (kind === "xbox") return "Xbox";
  if (kind === "playstation") return "PlayStation";
  return "Keyboard";
}

function padFamily(id: string): "xbox" | "playstation" {
  const s = id.toLowerCase();
  if (s.includes("054c") || s.includes("sony") || s.includes("dualshock") || s.includes("dualsense") || s.includes("playstation") || s.includes("wireless controller")) return "playstation";
  return "xbox";
}

const PAD_HINT: Record<"xbox" | "playstation", Record<string, string>> = {
  xbox: {
    Q: "Y",
    E: "LT",
    F: "RT",
    R: "A",
    Enter: "A",
    B: "B",
    J: "X",
    K: "View",
    P: "Menu",
    V: "RB",
    L: "B",
    G: "View",
    N: "X",
    M: "LB",
    C: "X",
    O: "RB",
    U: "Y",
  },
  playstation: {
    Q: "△",
    E: "L2",
    F: "R2",
    R: "✕",
    Enter: "✕",
    B: "○",
    J: "□",
    K: "Share",
    P: "Opt",
    V: "R1",
    L: "○",
    G: "Share",
    N: "□",
    M: "L1",
    C: "□",
    O: "R1",
    U: "△",
  },
};

function KeyHint({ k, inset = false }: { k: string; inset?: boolean }) {
  const pc = usePcInput();
  const kind = useScheme();
  if (!pc) return null;
  const label = kind === "keys" ? k : PAD_HINT[kind][k];
  if (!label) return null;
  return (
    <kbd className={"pointer-events-none absolute z-20 grid h-4 min-w-4 place-items-center rounded bg-black/85 px-1 text-[9px] font-semibold leading-none text-[#fff6e4] ring-1 ring-white/50 " + (inset ? "top-0.5 right-1" : "-top-1.5 -right-1.5")}>
      {label}
    </kbd>
  );
}

function viewportDrift() {
  const scrolled = Math.abs(window.scrollX) > 2 || Math.abs(window.scrollY) > 2;
  const vv = window.visualViewport;
  if (!vv) return scrolled;
  const scale = vv.scale || 1;
  return scrolled || Math.abs(vv.offsetLeft) > 8 || Math.abs(vv.offsetTop) > 8 || scale > 1.02;
}

const VIEWPORT_LOCK =
  "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover";

function artLabel(art?: string) {
  if (art === "ki") return "Ki";
  if (art === "fire") return "Fire";
  if (art === "ice") return "Ice";
  if (art === "lightning") return "Lightning";
  return "Air";
}

function ProminenceBar({ value }: { value: number }) {
  const t = Math.max(-1, Math.min(1, value || 0));
  const at = ((t + 1) / 2) * 100;
  const gold: [number, number, number] = [232, 197, 106];
  const toward = t < 0 ? ([8, 8, 8] as [number, number, number]) : ([255, 255, 255] as [number, number, number]);
  const u = Math.abs(t);
  const fill = `rgb(${gold.map((c, i) => Math.round(c + (toward[i] - c) * u)).join(",")})`;
  return (
    <div className="pointer-events-none flex w-[min(70vw,15.5rem)] items-center gap-1.5" aria-label="Prominence">
      <span className="w-6 shrink-0 text-right font-display text-[10px] uppercase leading-none tracking-[0.12em] text-white">
        Yin
      </span>
      <div
        className="relative h-[6px] min-w-0 flex-1 rounded-full"
        style={{
          background: "linear-gradient(90deg, #ffffff 0%, #b9b9b9 34%, #2a2a2a 66%, #050505 100%)",
          outline: "1px solid #e8c56a",
          outlineOffset: 0,
        }}
      >
        <svg
          viewBox="0 0 64 64"
          className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_3px_rgba(232,197,106,0.85)]"
          style={{ left: `${at}%` }}
          aria-hidden
        >
          <path fill={fill} stroke="#e8c56a" strokeWidth="3.2" strokeLinejoin="round" d="M32 1.5 37.2 24.2 60.5 32 37.2 39.8 32 62.5 26.8 39.8 3.5 32 26.8 24.2Z" />
        </svg>
      </div>
      <span
        className="w-8 shrink-0 font-display text-[10px] uppercase leading-none tracking-[0.12em] text-black"
        style={{ WebkitTextStroke: "0.45px #e8c56a" }}
      >
        Yang
      </span>
    </div>
  );
}

function EnergyGlyph({ id, className = "" }: { id: string; className?: string }) {
  const gold = "#e8c56a";
  if (id === "fire") {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden>
        <path fill={gold} d="M32 4c1 10 10 14 12 26 2 10-4 22-12 28-8-6-14-18-12-28C22 18 30 14 32 4z" />
        <path fill="#fff6e4" d="M32 26c1 6 6 8 6 14 1 6-2 12-6 16-4-4-7-10-6-16 0-6 5-8 6-14z" />
      </svg>
    );
  }
  if (id === "ice") {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden>
        <g fill="none" stroke={gold} strokeWidth="3" strokeLinecap="round">
          <path d="M32 8v48M12 20l40 24M12 44l40-24" />
          <path d="M32 8l-6 8M32 8l6 8M32 56l-6-8M32 56l6-8M12 20l10 2M12 20l4 10M52 44l-10-2M52 44l-4-10M12 44l10-2M12 44l4-10M52 20l-10 2M52 20l-4 10" />
        </g>
      </svg>
    );
  }
  if (id === "ki") {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden>
        <path fill={gold} d="M36 4 16 36h14L26 60l24-34H34L36 4z" />
      </svg>
    );
  }
  if (id === "lightning") {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden>
        <path fill={gold} d="M34 2 12 30h12L14 62l30-36H28L42 2h-8z" />
        <path fill={gold} d="M42 26 56 18 48 32 60 28 46 46 50 36 38 40z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <g fill="none" stroke={gold} strokeWidth="3.4" strokeLinecap="round">
        <path d="M8 20h26c7 0 10-3.6 10-7.2S36.2 6 31 6s-7.2 2.6-6.2 6.4" />
        <path d="M6 32h38c8 0 12-4.2 12-8.4" />
        <path d="M10 44h22c7 0 10 3.6 10 7.2S36.6 58 31.4 58s-7.2-2.6-6.2-6.4" />
      </g>
    </svg>
  );
}

function previewSim() {
  const sim = createPreview();
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    sim.juice = false;
  }
  return sim;
}

function storedMix() {
  const base = { sfx: 1, music: 1, loot: 1, muted: false };
  if (typeof window === "undefined") return base;
  try {
    const raw = window.localStorage.getItem("astra-mix");
    if (!raw) return base;
    const p = JSON.parse(raw) as { sfx?: number; music?: number; loot?: number; muted?: boolean };
    const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 1);
    return { sfx: n(p.sfx), music: n(p.music), loot: n(p.loot), muted: Boolean(p.muted) };
  } catch {
    return base;
  }
}

const GROUND_UI: UnlockId[] = [
  "leave",
  "mind",
  "energy",
  "stores",
  "melee",
  "charge",
  "attack",
  "log",
  "one",
];

const PLACE_HINT: Record<string, UnlockId> = {
  hall: "hall",
  lab: "lab",
  arena: "dojo",
  station: "station",
  bridge: "command",
  depot: "fuel",
  sanctuary: "sanctuary",
  vault: "bank",
  temple: "temple",
  maze: "maze",
  ark: "ark",
  base: "barracks",
};

function LookSwitch({ look, onPick }: { look: ArtLook; onPick: (next: ArtLook) => void }) {
  const item = (id: ArtLook, short: string, label: string) => (
    <button
      type="button"
      aria-pressed={look === id}
      aria-label={label}
      className={
        "px-2 py-1 text-[10px] font-semibold tracking-wide " +
        (look === id ? "bg-[#e8c56a] text-[#1a1203]" : "bg-black/55 text-[#fff6e4]")
      }
      onClick={() => onPick(id)}
    >
      {short}
    </button>
  );
  return (
    <div className="pointer-events-auto flex overflow-hidden rounded-full ring-1 ring-[#e8c56a]" role="group" aria-label="Picture. Pixel Version or HD Version.">
      {item("pixel", "Pixel", "Pixel Version")}
      {item("hd", "HD", "HD Version")}
    </div>
  );
}

export function SolarXGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const simRef = useRef<Sim | null>(null);
  const threatHold = useRef(0);
  const modeRef = useRef<Mode>("menu");
  const riteRef = useRef(false);
  const spokeRef = useRef(false);
  const medRef = useRef<HTMLVideoElement | null>(null);
  const filmRef = useRef<HTMLVideoElement | null>(null);
  const [opening, setOpening] = useState(false);
  const [one, setOne] = useState<"off" | "arrive" | "live">("off");
  const [armDown, setArmDown] = useState(true);
  const armTimer = useRef(0);
  const [sealPose, setSealPose] = useState<"" | "open" | "both" | "after">("");
  const sealTimer = useRef(0);
  const [born, setBorn] = useState(true);
  const [uiIn, setUiIn] = useState(true);
  const accRef = useRef(0);
  const keysRef = useRef(new Set<string>());
  const bindRef = useRef<{
    down: (e: KeyboardEvent) => boolean;
    up: (e: KeyboardEvent) => void;
  }>({
    down: () => false,
    up: () => {},
  });
  const qaRef = useRef<string[] | null>(null);
  const joyRef = useRef({ ax: 0, ay: 0 });
  const padEmitRef = useRef(false);
  const padDownRef = useRef<Record<string, boolean>>({});
  const padCodeRef = useRef<Record<string, string>>({});
  const padSteerRef = useRef(false);
  const releaseDownRef = useRef(false);
  const chargeDownRef = useRef(false);
  const attackDownRef = useRef(false);
  const attackHoldRef = useRef(0);
  const [attackHold, setAttackHold] = useState(0);
  const chargeAtRef = useRef(0);
  const dashRef = useRef(false);
  const releasePowerRef = useRef(1);
  const chargeClock = useRef(0);
  const [releaseHold, setReleaseHold] = useState(0);
  const releaseAccRef = useRef(0);
  const releaseLiveRef = useRef(false);
  const absorbDownRef = useRef(false);
  const absorbLiveRef = useRef(false);
  const absorbAccRef = useRef(0);
  const absorbChainRef = useRef(0);
  const flareDownRef = useRef(false);
  const flareLiveRef = useRef(false);
  const pickRef = useRef<{ x: number; y: number } | null>(null);
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const landTapRef = useRef<null | { id: number; x: number; y: number }>(null);
  const pinchRef = useRef<{ dist: number; zoom: number } | null>(null);
  const pinchedRef = useRef(false);
  const audioRef = useRef<AudioEngine | null>(null);
  const gaitRef = useRef({ step: -1, fly: false, shock: 0, stance: 0, tier: 0, windAt: 0, struck: 0 });
  const wakeRef = useRef(false);
  const wakePhase = useRef<"" | "out" | "hold" | "sky" | "ui" | "arm" | "hand" | "ring">("");
  const wakeShown = useRef(-1);
  const wakeAt = useRef(0);
  const [wakeShade, setWakeShade] = useState(0);
  const [uiDrop, setUiDrop] = useState(false);
  const energyFillRef = useRef(0);
  const [energyFill, setEnergyFill] = useState(0);
  const lessonRef = useRef(0);
  const hintText = useRef(HINTS[0]);
  const hintHold = useRef(0);
  const bestRef = useRef(0);
  const hudClock = useRef(0);

  const [mode, setMode] = useState<Mode>("menu");
  const [epitaph, setEpitaph] = useState("The star breaks");
  const [hint, setHint] = useState(HINTS[0]);
  const [notes, setNotes] = useState<{ sol: number; text: string; one?: boolean }[]>([]);
  const [logOpen, setLogOpen] = useState(false);
  const logHeld = useRef(false);
  const [best, setBest] = useState(0);
  const [muted, setMuted] = useState(() => storedMix().muted);
  const [sfxVol, setSfxVol] = useState(() => storedMix().sfx);
  const [musicVol, setMusicVol] = useState(() => storedMix().music);
  const [lootVol, setLootVol] = useState(() => storedMix().loot);
  const [mixOpen, setMixOpen] = useState(false);
  const mixOpenRef = useRef(false);
  mixOpenRef.current = mixOpen;
  const [guideOpen, setGuideOpen] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);
  const [affinityOpen, setAffinityOpen] = useState(false);
  const [look, setLook] = useState<ArtLook>("pixel");
  const [upgradeFx, setUpgradeFx] = useState<{ id: number; label: string } | null>(null);
  const [flareAsk, setFlareAsk] = useState(false);
  const [gammaAsk, setGammaAsk] = useState(false);
  const [voice, setVoice] = useState<null | { line: string; id: number }>(null);
  const voiceSeq = useRef(0);
  const voiceOn = useRef(false);
  const voiceQueue = useRef<string[]>([]);
  const say = (line: string) => {
    const text = line.toUpperCase();
    if (voiceOn.current) {
      voiceQueue.current.push(text);
      return;
    }
    voiceOn.current = true;
    voiceSeq.current += 1;
    setVoice({ line: text, id: voiceSeq.current });
  };
  const finishVoice = (id: number) => {
    const next = voiceQueue.current.shift();
    if (next) {
      voiceSeq.current += 1;
      setVoice({ line: next, id: voiceSeq.current });
      return;
    }
    voiceOn.current = false;
    setVoice((cur) => (cur && cur.id === id ? null : cur));
  };
  const [press, setPress] = useState({ absorb: 0, release: 0, flare: 0 });
  const [evolveOpen, setEvolveOpen] = useState(false);
  const [oneOpen, setOneOpen] = useState(false);
  const [leveling, setLeveling] = useState(false);
  const [oneTick, setOneTick] = useState(0);
  const [mintOpen, setMintOpen] = useState(false);
  const [mintBloom, setMintBloom] = useState(false);
  const [forgeOpen, setForgeOpen] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [landed, setLanded] = useState(false);
  const [wheelOpen, setWheelOpen] = useState(false);
  const wheelRef = useRef(false);
  const wheelSlotRef = useRef(0);
  const [wheelSlot, setWheelSlot] = useState(0);
  const [landName, setLandName] = useState("");
  const [medAsk, setMedAsk] = useState<null | "ask" | "count">(null);
  const medAskRef = useRef<null | "ask" | "count">(null);
  medAskRef.current = medAsk;
  const leaveAskRef = useRef(false);
  const [duelAsk, setDuelAsk] = useState<null | string>(null);
  const [tradeAsk, setTradeAsk] = useState(false);
  const [tradeOpen, setTradeOpen] = useState(false);
  const [bankOpen, setBankOpen] = useState(false);
  const tradeAskRef = useRef(false);
  tradeAskRef.current = tradeAsk;
  const tradeHeld = useRef(false);
  const [bankAsk, setBankAsk] = useState(false);
  const bankAskRef = useRef(false);
  bankAskRef.current = bankAsk;
  const bankHeld = useRef(false);
  const duelAskRef = useRef<null | string>(null);
  duelAskRef.current = duelAsk;
  const [duelMeta, setDuelMeta] = useState<{ masterWait: number; student: boolean; masterGone?: boolean; pupil?: boolean }>({ masterWait: 0, student: true });
  const [stayAsk, setStayAsk] = useState<null | { id: string; name?: string; reconsider?: boolean }>(null);
  const stayAskRef = useRef("");
  const [lootAsk, setLootAsk] = useState<null | { id: string; kind: string; amount: number; name: string; purse?: string }>(null);
  const lootRef = useRef(lootAsk);
  lootRef.current = lootAsk;
  const lootIdRef = useRef("");
  const arkHoldRef = useRef(false);
  const arkPullRef = useRef(0);
  const [arkPull, setArkPull] = useState(0);
  const [medCount, setMedCount] = useState(100);
  const [medHide, setMedHide] = useState(false);
  const [medShade, setMedShade] = useState(0);
  const medShadeRef = useRef(0);
  const veilRef = useRef({ on: false, t: 0, applied: false, hidUi: false, land: false, slow: false });
  const veilApply = useRef<null | (() => void)>(null);
  const washShown = useRef(0);
  const [wash, setWash] = useState(0);
  const [veilDark, setVeilDark] = useState(false);
  const [uiGone, setUiGone] = useState(false);
  const bannerRef = useRef("");
  const [banner, setBanner] = useState<null | { text: string; alpha: number; red: boolean; gold?: boolean }>(null);
  const [leaveAsk, setLeaveAsk] = useState(false);
  leaveAskRef.current = leaveAsk;
  const landRef = useRef(freshLand());
  const [offCenter, setOffCenter] = useState(false);
  const [account, setAccount] = useState<null | "login" | "save" | "load">(null);
  const [accountIntent, setAccountIntent] = useState<"save" | "load">("load");
  const { user, isPending: authPending } = useCurrentUserState();
  useEffect(() => {
    bootLook();
    setLook(artLook());
  }, []);
  useEffect(() => {
    if (!mintBloom) return;
    const timer = window.setTimeout(() => setMintBloom(false), 1400);
    return () => window.clearTimeout(timer);
  }, [mintBloom]);
  useEffect(() => {
    if (!upgradeFx) return;
    const timer = window.setTimeout(() => setUpgradeFx(null), 1150);
    return () => window.clearTimeout(timer);
  }, [upgradeFx]);
  const signedIn = Boolean(user && !user.isDevFallback);
  useEffect(() => {
    if (authPending || !signedIn) return;
    if (window.sessionStorage.getItem("astra-slots") !== "1") return;
    window.sessionStorage.removeItem("astra-slots");
    setAccount((cur) => cur ?? "load");
  }, [authPending, signedIn]);
  const [evolveId, setEvolveId] = useState(-1);
  const flareAskRef = useRef(false);
  const pauseTeachRef = useRef(false);
  const guideHeld = useRef(false);
  const gammaAskRef = useRef(false);
  const mintHeld = useRef(false);
  const uiLock = useRef(false);
  const seenUnlocks = useRef<Set<UnlockId>>(new Set());
  const [acquired, setAcquired] = useState<UnlockId[]>([]);
  const [hintsOn, setHintsOn] = useState(loadHintsOn);
  const hintsOnRef = useRef(true);
  hintsOnRef.current = hintsOn;
  const unlockQueue = useRef<UnlockId[]>([]);
  const cueRef = useRef<UnlockId | null>(null);
  const groundHintArmed = useRef(false);
  const zoneHintRef = useRef("");
  const placeHintRef = useRef<(zone: string) => void>(() => {});
  const towerHintRef = useRef<() => void>(() => {});
  const unlockWatchRef = useRef<(events: SimEvent[] | null, snap: Hud | null) => void>(() => {});
  const [cue, setCue] = useState<UnlockId | null>(null);
  const [cueWaiting, setCueWaiting] = useState(0);
  uiLock.current = forgeOpen || manageOpen || guideOpen || hintsOpen || evolveOpen || oneOpen || mintOpen || tradeOpen || bankOpen || logOpen || mixOpen || account !== null || cue !== null;
  const healRef = useRef<() => void>(() => {});
  const metaSnapRef = useRef(false);
  const [oreOpen, setOreOpen] = useState<OreKind | "manna" | null>(null);
  const [massPop, setMassPop] = useState(0);
  const [motes, setMotes] = useState<LootMote[]>([]);
  const [ticks, setTicks] = useState<LootTick[]>([]);
  const boardRef = useRef<HTMLDivElement>(null);
  const oreRefs = useRef<Record<OreKind, HTMLButtonElement | null>>({ gold: null, gem: null, he3: null });
  const manaRef = useRef<HTMLButtonElement | null>(null);
  const moteSeq = useRef(1);
  const dioramaRef = useRef({
    yaw: 0.7,
    pitch: Math.PI / 2,
    zoom: 1,
    time: 0,
    selected: -1,
    frameId: -1,
    dock: "bottom" as "side" | "bottom",
    moved: false,
    pinched: false,
    gesture: "idle" as "idle" | "orbit" | "pinch",
    travel: 0,
    pose: null as null | { yaw: number; pitch: number },
    zoomAt: 0,
    pointer: null as null | { id: number; x: number; y: number; yaw: number; pitch: number },
  });
  const hitsRef = useRef<{ id: number; x: number; y: number; r: number }[]>([]);
  const [selectedId, setSelectedId] = useState(-1);
  const [draft, setDraft] = useState("");
  const [nameTick, setNameTick] = useState(0);
  const wide = useLandscape();
  const phoneSide = useShortLandscape();
  const pcHud = usePcInput();
  const controlScheme = useScheme();
  const [hud, setHud] = useState<Hud>({
    score: 0,
    integrity: 100,
    maxIntegrity: 100,
    captives: 0,
    release: "—",
    releaseKind: null,
    absorb: "—",
    lifeLine: "No minds yet",
    siegeLine: "",
    siegeFill: -1,
    massLayer: 0,
    massFill: 42 / 80,
    massWarn: false,
    massName: "Brown Dwarf",
    systemMass: 42,
    mindFill: 0,
    mindStars: 0,
    canWarp: false,
    warpReady: false,
    warpCharging: false,
    flareCool: 0,
    flareFill: 1,
    flareReady: false,
    gammaReady: false,
    gammaOn: false,
    focusId: -1,
    focusKind: "",
    focusName: "",
    years: 0,
    place: "",
    holeNear: false,
    sealing: false,
    enemySeen: false,
    superNear: false,
    gold: 0,
    gems: 0,
    he3: 0,
    mana: 0,
    prominence: 0,
    shieldShow: false,
    shieldFill: 0,
    ending: "",
  });
  const massSeen = useRef(hud.massName);
  useEffect(() => {
    if (mode !== "play") {
      massSeen.current = hud.massName;
      return;
    }
    if (massSeen.current !== hud.massName) {
      const prev = massSeen.current;
      massSeen.current = hud.massName;
      if (prev) setMassPop((n) => n + 1);
    }
  }, [hud.massName, mode]);

  function ensureAudio() {
    if (!audioRef.current) audioRef.current = new AudioEngine();
    return audioRef.current;
  }

  useEffect(() => {
    const audio = ensureAudio();
    audio.setSfx(sfxVol);
    audio.setMusic(musicVol);
    audio.setLoot(lootVol);
    audio.setMuted(muted);
    try {
      window.localStorage.setItem("astra-mix", JSON.stringify({ sfx: sfxVol, music: musicVol, loot: lootVol, muted }));
    } catch {
      /* storage can be blocked */
    }
  }, [sfxVol, musicVol, lootVol, muted]);

  function unpinShell() {
    const root = shellRef.current;
    if (!root || !root.style.width) return;
    root.style.left = "";
    root.style.top = "";
    root.style.right = "";
    root.style.bottom = "";
    root.style.width = "";
    root.style.height = "";
  }

  function pinShell() {
    const root = shellRef.current;
    const vv = window.visualViewport;
    if (!root || !vv) return;
    root.style.left = `${vv.offsetLeft}px`;
    root.style.top = `${vv.offsetTop}px`;
    root.style.right = "auto";
    root.style.bottom = "auto";
    root.style.width = `${vv.width}px`;
    root.style.height = `${vv.height}px`;
  }

  function healViewport() {
    if (fieldFocused()) return;
    if (window.scrollX !== 0 || window.scrollY !== 0) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
    const drifted = viewportDrift();
    if (!drifted) {
      unpinShell();
      metaSnapRef.current = false;
      setOffCenter((v) => (v ? false : v));
      return;
    }
    const vv = window.visualViewport;
    if (!metaSnapRef.current && vv && (vv.scale || 1) > 1.02) {
      metaSnapRef.current = true;
      const meta = document.querySelector('meta[name="viewport"]');
      if (meta) {
        meta.setAttribute("content", "width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover");
        requestAnimationFrame(() => meta.setAttribute("content", VIEWPORT_LOCK));
      }
    }
    pinShell();
    setOffCenter((v) => (v ? v : true));
  }
  healRef.current = healViewport;

  function centerScreen() {
    const active = document.activeElement;
    if (active instanceof HTMLElement && active !== document.body) active.blur();
    const sim = simRef.current;
    if (sim) sim.zoom = 1;
    dioramaRef.current.zoom = 1;
    unpinShell();
    metaSnapRef.current = false;
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const meta = document.querySelector('meta[name="viewport"]');
    if (meta) {
      meta.setAttribute("content", "width=device-width, initial-scale=1");
      requestAnimationFrame(() => {
        meta.setAttribute("content", VIEWPORT_LOCK);
        healRef.current();
      });
    } else {
      requestAnimationFrame(() => healRef.current());
    }
    setOffCenter(false);
  }

  function setModeBoth(next: Mode) {
    keysRef.current.clear();
    if (next === "play") {
      setMapOpen(false);
      const active = document.activeElement;
      if (active instanceof HTMLElement && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT")) {
        active.blur();
      }
      window.scrollTo(0, 0);
      const sim = simRef.current;
      if (sim && viewportDrift()) sim.zoom = 1;
      else if (sim && (!Number.isFinite(sim.zoom) || sim.zoom < 0.35 || sim.zoom > 2.2)) sim.zoom = 1;
      requestAnimationFrame(() => healRef.current());
      window.setTimeout(() => healRef.current(), 80);
      window.setTimeout(() => healRef.current(), 320);
    }
    if (next !== "play") {
      joyRef.current = { ax: 0, ay: 0 };
      releaseDownRef.current = false;
      chargeDownRef.current = false;
      attackDownRef.current = false;
      releaseLiveRef.current = false;
      absorbDownRef.current = false;
      absorbLiveRef.current = false;
      absorbAccRef.current = 0;
      absorbChainRef.current = 0;
      flareDownRef.current = false;
      flareLiveRef.current = false;
      arkHoldRef.current = false;
    }
    const was = modeRef.current;
    if ((next === "menu" || next === "dead") && cueRef.current) {
      unlockQueue.current.unshift(cueRef.current);
      cueRef.current = null;
      setCue(null);
      setCueWaiting(unlockQueue.current.length);
    }
    modeRef.current = next;
    if (next === "paused" && was === "play" && pauseTeachRef.current) {
      pauseTeachRef.current = false;
      offerFront(["pauseMenu", "pauseMint"]);
      presentUnlock();
    }
    if (next === "paused" && was !== "paused" && simRef.current) {
      const sim = simRef.current;
      const star = starOf(sim);
      const body = sim.bodies.find((b) => b.id === sim.selectedId && !b.dead);
      if (!body || (!canZoomBody(body) && !isRockIce(body) && !isPlayerSiege(body))) {
        if (!armDown) sim.selectedId = star.id;
      }
      const held = sim.bodies.find((b) => b.id === sim.selectedId && canZoomBody(b));
      const remembered = gazeFrameId();
      dioramaRef.current.zoom = 1;
      dioramaRef.current.pitch = Math.PI / 2;
      dioramaRef.current.selected = sim.selectedId;
      dioramaRef.current.frameId = held ? held.id : body && (isRockIce(body) || isPlayerSiege(body)) && remembered > 0 ? remembered : star.id;
      dioramaRef.current.pinched = false;
      dioramaRef.current.moved = false;
      dioramaRef.current.gesture = "idle";
      dioramaRef.current.travel = 0;
      dioramaRef.current.pose = null;
      dioramaRef.current.pointer = null;
      setSelectedId(sim.selectedId);
      const named = sim.bodies.find((b) => b.id === sim.selectedId);
      if (named) setDraft(named.name || "");
    }
    setMode(next);
  }

  function askFlare() {
    const sim = simRef.current;
    if (!sim || modeRef.current !== "play") return;
    if (!snapshotHud(sim).flareReady) return;
    flareAskRef.current = true;
    setFlareAsk(true);
    setModeBoth("paused");
  }

  function answerFlare(yes: boolean) {
    flareAskRef.current = false;
    setFlareAsk(false);
    setModeBoth("play");
    if (!yes) return;
    flareDownRef.current = true;
    flareLiveRef.current = false;
    ensureAudio().unlock();
  }

  function askGamma() {
    const sim = simRef.current;
    if (!sim || modeRef.current !== "play") return;
    if (!snapshotHud(sim).gammaReady) return;
    gammaAskRef.current = true;
    setGammaAsk(true);
    setModeBoth("paused");
  }

  function answerGamma(yes: boolean) {
    gammaAskRef.current = false;
    setGammaAsk(false);
    setModeBoth("play");
    if (!yes) return;
    const audio = ensureAudio();
    audio.unlock();
    const sim = simRef.current;
    if (sim && beginGamma(sim)) {
      armGammaFilm();
      audio.play("gamma");
    }
  }

  function pushBanner(text: string, alpha: number, red: boolean, gold = false) {
    const key = `${red ? 1 : 0}|${gold ? 1 : 0}|${text}|${alpha < 0.04 ? 0 : alpha.toFixed(2)}`;
    if (bannerRef.current === key) return;
    bannerRef.current = key;
    setBanner(alpha < 0.04 ? null : { text, alpha, red, gold });
  }

  function startMeditation(years: number, first: boolean) {
    const land = landRef.current;
    const sim = simRef.current;
    const cap = medCapOf(sim);
    const span = Math.max(100, Math.min(first ? 2160 : cap, years));
    land.med = 0.01;
    land.medYears = span;
    land.medGrant = span;
    land.medLock = true;
    land.posing = false;
    land.intro = first ? "years" : "";
    land.laterT = 0;
    const beforeMed = Math.max(0, Number(land.sanctMed) || 0);
    grantSanctuaryYears(land, span);
    if (first) forceScriptFire(land);
    if (sim) {
      sim.art = land.art || "push";
      sim.arts = land.arts || ["push"];
      sim.sanctMed = land.sanctMed || 0;
      const gained = Math.max(0, (land.sanctMed || 0) - beforeMed);
      if (gained > 0) sim.years += gained;
      if ((sim.sanctMed || 0) > sim.years) sim.years = sim.sanctMed || 0;
      sim.sanctGifts = sanctGiftSnapshot();
      if (first) sim.firstMed = true;
      const stars = Math.floor(land.stars || 0);
      const war = warFor(sim, land.place);
      if (!(war && war.active)) {
        const god = !!first || Math.random() < 0.5;
        const chance = Math.min(1, 0.05 + ((span - 100) / 2060) * 0.28);
        let invade = first || Math.random() < chance;
        if (stars >= 5 && !god) invade = false;
        if (invade) {
          const seed = (Math.random() * 1e9) | 0;
          const plan = planInvasion(land.place, seed, firstWorldName() === land.place, god);
          beginPlanetWar(sim, land.place, land.planetId || 0, { ...plan, first });
          resetVant(land.place);
          land.pendingWar = true;
        }
      }
    }
    setMedAsk(null);
    setMedHide(true);
    pushBanner("", 0, false);
  }

  function departWorld() {
    const land = landRef.current;
    const sim = simRef.current;
    if (sim && land.place && land.war) {
      const fleet = raiseInvasionFleet(sim, land.place, invadeGodLives(land));
      if (fleet === "super") {
        showHint("You left while a god was invading. A super enemy system is attacking yours.");
        record("A god's host followed you into the sky.");
      } else if (fleet) {
        showHint("You left the invasion unfinished. A Vant star is attacking your system.");
        record("The Vant followed you into the sky.");
      }
    }
    if (sim && land.place) {
      const body = sim.bodies.find((b) => b.kind === "planet" && !b.dead && b.name === land.place);
      const snap = sealDojo(land);
      if (body && snap) body.dojo = snap;
      if (body) {
        body.loot = lootSnapshot(land.place);
        const dropped = spoilSnapshot(land.place);
        if (dropped.length) body.spoils = dropped;
        else delete body.spoils;
        const ark = arkRecord(land.place);
        if (ark) {
          body.arkAt = ark.at;
          body.arkPeace = ark.peace;
        } else {
          delete body.arkAt;
          delete body.arkPeace;
        }
        if (arkToldOf(land.place)) body.arkTold = true;
        else delete body.arkTold;
        if (arkSeenOf(land.place)) body.arkSeen = true;
        else delete body.arkSeen;
        if (arkFledOf(land.place)) body.arkFled = true;
        else delete body.arkFled;
        const kin = kinSnapshot(land.place);
        if (kin) body.kin = kin;
        else delete body.kin;
      }
    }
    land.on = false;
    land.arkHold = false;
    land.arkStorm = 0;
    land.arkPull = 0;
    arkHoldRef.current = false;
    land.posing = false;
    land.med = 0;
    land.intro = "";
    land.pendingWar = false;
    land.kinAsk = null;
    land.hearth = false;
    land.hearthSaid = false;
    setLanded(false);
    setLandName("");
    setLeaveAsk(false);
    setOneOpen(false);
    oneHeld.current = false;
    setMedAsk(null);
    setDuelAsk(null);
    duelAskRef.current = null;
    setStayAsk(null);
    stayAskRef.current = "";
    setTradeAsk(false);
    tradeAskRef.current = false;
    setTradeOpen(false);
    tradeHeld.current = false;
    setBankAsk(false);
    bankAskRef.current = false;
    setBankOpen(false);
    bankHeld.current = false;
    setMedHide(false);
    setMedShade(0);
    pushBanner("", 0, false);
  }

  function beginVeil(apply: () => void, land = false, slow = false) {
    if (veilRef.current.on) return;
    veilRef.current = { on: true, t: 0, applied: false, hidUi: true, land, slow };
    veilApply.current = apply;
    washShown.current = 0;
    setWash(0);
    setVeilDark(!!slow);
    setUiGone(true);
    setManageOpen(false);
    setLeaveAsk(false);
    setMedAsk(null);
    setDuelAsk(null);
    duelAskRef.current = null;
    setStayAsk(null);
    stayAskRef.current = "";
    setTradeAsk(false);
    tradeAskRef.current = false;
    setTradeOpen(false);
    tradeHeld.current = false;
    setBankAsk(false);
    bankAskRef.current = false;
    setBankOpen(false);
    bankHeld.current = false;
    wheelRef.current = false;
    setWheelOpen(false);
    joyRef.current = { ax: 0, ay: 0 };
    attackDownRef.current = false;
    chargeDownRef.current = false;
    absorbDownRef.current = false;
    releaseDownRef.current = false;
    arkHoldRef.current = false;
    flareDownRef.current = false;
  }

  function requestLand(body: { id: number; name: string; life: number; accursed?: boolean; weather?: string; folkEra?: number; ruins?: { id: string; at: number; need: number; forever?: boolean }[]; dojo?: { deadAt: number; arts: { fire?: number; ice?: number; push?: number; ki?: number } } }) {
    if (veilRef.current.on) return;
    if (!(body.life >= 1 || body.accursed)) {
      showHint(`${body.name} has no life yet.`);
      return;
    }
    const sim = simRef.current;
    if (sim) {
      sim.selectedId = body.id;
      setSelectedId(body.id);
    }
    beginVeil(() => landBody(body), true);
  }

  function pickDuel(pick: string) {
    const land = landRef.current;
    answerDuel(land, pick);
    const next = land.duelPrompt || null;
    duelAskRef.current = next;
    setDuelAsk(next);
    if (next === "who") setDuelMeta(dojoChoices(land));
  }

  function pickStay(yes: boolean) {
    const land = landRef.current;
    const go = answerStay(land, yes);
    const ask = land.kinAsk || null;
    stayAskRef.current = ask ? ask.id + (ask.reconsider ? ":2" : ":1") : "";
    setStayAsk(ask);
    if (go) beginVeil(() => enterHearth(landRef.current), false, true);
  }

  function invasionBrief(prefix = "") {
    const sim = simRef.current;
    const land = landRef.current;
    const war = sim ? warFor(sim, land.place) : null;
    const god = war?.godTitle;
    const ally = war?.defendTitle;
    let line = prefix ? `${prefix} ` : "";
    line += "The Vant are on every tile. They kill the people and the animals, and they break the buildings.";
    if (god) line += ` ${god} came with them.`;
    if (ally) line += ` ${ally} crosses the tiles to fight.`;
    return line;
  }

  function showHint(text: string, hold = 14000) {
    hintText.current = text;
    hintHold.current = performance.now() + hold;
    setHint(text);
  }

  function adoptUnlocks(ids: Iterable<string>) {
    const next = new Set<UnlockId>();
    for (const id of ids) if (isUnlockId(id)) next.add(id);
    seenUnlocks.current = next;
    setAcquired([...next]);
    unlockQueue.current = [];
    if (cueRef.current) {
      cueRef.current = null;
      setCue(null);
    }
    setCueWaiting(0);
    groundHintArmed.current = false;
    zoneHintRef.current = "";
  }

  function rememberUnlocks(ids: Iterable<UnlockId>) {
    let changed = false;
    for (const id of ids) {
      if (seenUnlocks.current.has(id)) continue;
      seenUnlocks.current.add(id);
      changed = true;
    }
    if (changed) setAcquired([...seenUnlocks.current]);
  }

  function tuckQueued() {
    if (unlockQueue.current.length === 0) return;
    const ids = unlockQueue.current.splice(0);
    rememberUnlocks(ids);
    setCueWaiting(0);
  }

  function setHintsLive(on: boolean) {
    hintsOnRef.current = on;
    setHintsOn(on);
    saveHintsOn(on);
    if (!on) tuckQueued();
  }

  function offerUnlock(id: UnlockId) {
    if (seenUnlocks.current.has(id)) return;
    if (!hintsOnRef.current) {
      rememberUnlocks([id]);
      return;
    }
    if (cueRef.current === id || unlockQueue.current.includes(id)) return;
    unlockQueue.current.push(id);
    setCueWaiting(unlockQueue.current.length);
  }

  function offerFront(ids: UnlockId[]) {
    if (!hintsOnRef.current) {
      rememberUnlocks(ids);
      return;
    }
    for (let i = ids.length - 1; i >= 0; i--) {
      const id = ids[i]!;
      if (seenUnlocks.current.has(id)) continue;
      const at = unlockQueue.current.indexOf(id);
      if (at >= 0) unlockQueue.current.splice(at, 1);
      if (cueRef.current === id) continue;
      unlockQueue.current.unshift(id);
    }
    setCueWaiting(unlockQueue.current.length);
  }

  function groundSettled() {
    const land = landRef.current;
    const veil = veilRef.current;
    return !!(land.on && !land.dropping && !veil.on && !veil.hidUi);
  }

  function dropHands() {
    joyRef.current = { ax: 0, ay: 0 };
    keysRef.current.clear();
    absorbDownRef.current = false;
    absorbLiveRef.current = false;
    absorbAccRef.current = 0;
    absorbChainRef.current = 0;
    releaseDownRef.current = false;
    releaseLiveRef.current = false;
    releaseAccRef.current = 0;
    chargeDownRef.current = false;
    attackDownRef.current = false;
    dashRef.current = false;
    flareDownRef.current = false;
    flareLiveRef.current = false;
    arkHoldRef.current = false;
    pickRef.current = null;
  }

  function presentUnlock() {
    if (!hintsOnRef.current) {
      tuckQueued();
      return;
    }
    if (cueRef.current || riteRef.current) return;
    const paused = modeRef.current === "paused";
    if (modeRef.current !== "play" && !paused) return;
    if (flareAskRef.current || gammaAskRef.current) return;
    if (forgeOpen || manageOpen || guideOpen || hintsOpen || evolveOpen || oneOpen || mintOpen || tradeOpen || bankOpen || logOpen || mixOpen || account !== null) return;
    if (landRef.current.on && !groundSettled()) return;
    const onLand = landRef.current.on;
    const ready = (id: UnlockId) => paused ? id === "pauseMenu" || id === "pauseMint" : unlockReady(id, onLand, groundSettled());
    const index = unlockQueue.current.findIndex(ready);
    if (index < 0) return;
    const [id] = unlockQueue.current.splice(index, 1);
    cueRef.current = id ?? null;
    if (id === "pauseMenu") setModeBoth("paused");
    setCue(id ?? null);
    setCueWaiting(unlockQueue.current.length);
    dropHands();
  }

  function dismissUnlock(all: boolean) {
    const was = cueRef.current;
    const gone: UnlockId[] = [];
    if (was) gone.push(was);
    if (all) {
      gone.push(...unlockQueue.current);
      unlockQueue.current = [];
    }
    rememberUnlocks(gone);
    const onLand = landRef.current.on;
    let next: UnlockId | null = null;
    const paused = modeRef.current === "paused";
    if (!all && hintsOnRef.current && (modeRef.current === "play" || paused) && !riteRef.current) {
      const ready = (id: UnlockId) => paused ? id === "pauseMenu" || id === "pauseMint" : unlockReady(id, onLand, groundSettled());
      const index = unlockQueue.current.findIndex(ready);
      if (index >= 0) {
        next = unlockQueue.current.splice(index, 1)[0] ?? null;
      }
    }
    cueRef.current = next;
    if (next === "pauseMenu") setModeBoth("paused");
    setCue(next);
    setCueWaiting(unlockQueue.current.length);
    dropHands();
  }

  function silenceUnlocks(sim: Sim) {
    const ids = (sim.hintRev || 0) >= 4 && Array.isArray(sim.taught) ? sim.taught : [];
    adoptUnlocks(ids);
  }

  placeHintRef.current = (zone) => {
    if (!zone || zone === zoneHintRef.current) return;
    const id = PLACE_HINT[zone];
    if (id && !groundSettled()) return;
    zoneHintRef.current = zone;
    if (id) offerFront([id]);
  };

  towerHintRef.current = () => {
    const land = landRef.current;
    if (!land.on || land.intro || !groundSettled()) return;
    if (nearLivingSpire(land)) offerUnlock("tower");
  };

  unlockWatchRef.current = (events, snap) => {
    if (!simRef.current || simRef.current.preview) return;
    const hold = riteRef.current;
    if (events) {
      for (const e of events) {
        if (e.type === "life" && e.stage >= 1) offerUnlock("land");
        else if (e.type === "rival") offerUnlock("hostile");
        else if (e.type === "guest") offerUnlock("guest");
        else if (e.type === "sealed") offerUnlock("sealed");
        else if (e.type === "warp" && ((simRef.current.realm || 0) <= 1 || e.place === "Pleiades")) offerUnlock("friendly");
        else if (e.type === "ore" && e.kind === "gold" && e.amount > 0) {
          offerUnlock("gold");
          offerUnlock("evolve");
        }
      }
    }
    if (snap && modeRef.current === "play" && simRef.current) {
      const live = simRef.current;
      if (snap.lifeLine !== "No stars yet" && snap.lifeLine !== "No minds yet") offerUnlock("land");
      if (snap.gold > 0.05) {
        offerUnlock("gold");
        offerUnlock("evolve");
      }
      if (snap.mana > 0.05) offerUnlock("manna");
      if (snap.canWarp) offerUnlock("warp");
      if (snap.flareReady) offerUnlock("flare");
      if (live.bodies.some((b) => !b.dead && b.kind === "rival")) offerUnlock("hostile");
      if ((live.realm || 0) > 0 || (live.haven || 0) > 0) offerUnlock("friendly");
      if (live.bodies.some((b) => !b.dead && b.kind === "ship" && b.look === 12)) offerUnlock("guest");
    }
    const feetDown = landRef.current.on && groundSettled();
    if (feetDown && !groundHintArmed.current) {
      groundHintArmed.current = true;
      offerFront(GROUND_UI);
    } else if (!landRef.current.on) {
      groundHintArmed.current = false;
    }
    if (!hold) presentUnlock();
  };

  useEffect(() => {
    if (!cue || landRef.current.on) return;
    const sim = simRef.current;
    if (!sim) return;
    if (cue === "land") {
      const planet = sim.bodies.find((b) => !b.dead && b.kind === "planet" && b.team === 0 && b.life >= 1);
      if (planet) {
        sim.selectedId = planet.id;
        setSelectedId(planet.id);
      }
    } else if (cue === "evolve") {
      const star = starOf(sim);
      sim.selectedId = star.id;
      setSelectedId(star.id);
    } else if (cue === "hostile") {
      sim.enemySeen = Math.max(sim.enemySeen || 0, 12);
    }
  }, [cue]);

  function landBody(body: { id: number; name: string; life: number; prominence?: number; spoils?: { zone: string; door: number; id: string; kind: string; amount: number; x: number; y: number; name: string; purse: string }[]; accursed?: boolean; weather?: string; folkEra?: number; ruins?: { id: string; at: number; need: number; forever?: boolean }[]; loot?: string[]; arkAt?: number; arkPeace?: boolean; arkTold?: boolean; arkSeen?: boolean; arkFled?: boolean; dojo?: { deadAt: number; arts: { fire?: number; ice?: number; push?: number; ki?: number } }; kin?: { women: { id: string; name: string }[]; home: number; asks: Record<string, number>; union: number; arts: Record<string, number> } }) {
    const sim = simRef.current;
    if (!sim) return;
    if (!(body.life >= 1 || body.accursed)) {
      showHint(`${body.name} has no life yet.`);
      return;
    }
    if (body.life >= 4) body.accursed = false;
    const cursedNow = !!(body.accursed && body.life < 4);
    beginLand(landRef.current, Math.abs(body.id), body.name || "", Math.floor(body.life), cursedNow);
    applyOne(sim);
    let moons = 0;
    for (const b of sim.bodies) if (!b.dead && b.kind === "asteroid" && b.parent === body.id) moons += 1;
    landRef.current.moons = moons;
    const form = massForm(sim.mass);
    landRef.current.starEdge = form.edge;
    landRef.current.starCore = form.core;
    landRef.current.prominence = Math.max(-1, Math.min(1, Number(body.prominence) || 0));
    sim.prominence = landRef.current.prominence;
    adoptClimate(landRef.current, body.weather, body.folkEra);
    applyScars(body.name || "", body.ruins);
    applyLoot(body.name || "", body.loot);
    applySpoils(body.name || "", body.spoils);
    applyArk(body.name || "", body.arkAt, body.arkPeace);
    applyArkTale(body.name || "", !!body.arkSeen);
    applyArkFlee(body.name || "", !!body.arkFled);
    restoreDojo(body.name || "", body.dojo);
    restoreKin(body.name || "", body.kin);
    landRef.current.year = sim.years;
    grantInnatePush(body.name || "", sim.years, Math.floor(body.life));
    landRef.current.planetId = body.id;
    bindWar(landRef.current, warFor(sim, body.name || ""));
    armLandArt();
    setLandName(body.name || "Planet");
    setLanded(true);
    setManageOpen(false);
    setOneOpen(false);
    oneHeld.current = false;
    showHint(`Landed on ${body.name || "a world"}.`);
    if (modeRef.current !== "play") setModeBoth("play");
    offerFront(GROUND_UI);
    if (cursedNow) showHint("This world names you The Accursed One. They attack on sight, and the seat will not open before four stars.");
  }

  function teach(level: number) {
    if (level <= lessonRef.current) return;
    lessonRef.current = level;
    const text = HINTS[level] ?? HINTS[0]!;
    showHint(text);
  }

  function openMint() {
    setOreOpen(null);
    mintHeld.current = modeRef.current === "play";
    if (mintHeld.current) setModeBoth("paused");
    setMintOpen(true);
  }

  function closeMint() {
    setMintOpen(false);
    if (mintHeld.current) {
      mintHeld.current = false;
      setModeBoth("play");
    }
  }

  function closeTrade() {
    setTradeOpen(false);
    setTradeAsk(false);
    tradeAskRef.current = false;
    const land = landRef.current;
    land.tradePrompt = "";
    land.tradeCd = 8;
    if (tradeHeld.current) {
      tradeHeld.current = false;
      setModeBoth("play");
    }
  }

  function closeBank() {
    setBankOpen(false);
    setBankAsk(false);
    bankAskRef.current = false;
    const land = landRef.current;
    land.bankPrompt = "";
    land.bankCd = 8;
    if (bankHeld.current) {
      bankHeld.current = false;
      setModeBoth("play");
    }
  }

  function record(text: string, one = false) {
    const sim = simRef.current;
    if (!sim || sim.preview) return;
    if (!sim.chronicle) sim.chronicle = [];
    const last = sim.chronicle[sim.chronicle.length - 1];
    if (last && last.text === text && Math.abs(last.sol - (sim.years || 0)) < 0.05) return;
    sim.chronicle.push({ sol: sim.years || 0, text, ...(one ? { one: true } : {}) });
    if (sim.chronicle.length > 100) sim.chronicle.shift();
    setNotes(sim.chronicle.slice());
  }

  function openLog() {
    logHeld.current = modeRef.current === "play";
    if (logHeld.current) setModeBoth("paused");
    setLogOpen(true);
  }

  function closeLog() {
    setLogOpen(false);
    if (logHeld.current) {
      logHeld.current = false;
      setModeBoth("play");
    }
  }

  function onEvents(events: SimEvent[]) {
    unlockWatchRef.current(events, null);
    const audio = audioRef.current;
    let punch: string | null = null;
    for (const e of events) {
      if (e.type === "capture" && (e.kind === "planet" || e.kind === "sun")) record(`${e.name || (e.kind === "sun" ? "A star" : "A planet")} entered orbit.`);
      else if (e.type === "ascend") record(`${e.name || "A star"} was absorbed.`);
      else if (e.type === "absorb" && (e.kind === "planet" || e.kind === "sun")) record(`${e.name || "A world"} was absorbed.`);
      else if (e.type === "absorb" && e.line) record("Thanastra was absorbed.");
      else if (e.type === "mass") {
        record(`Your star became a ${e.name}.`);
        audio?.play("level");
      }
      else if (e.type === "life") {
        record(`${e.name} reached ${e.stage} stars.`);
        if (e.stage === 3 && e.name) {
          const simNow = simRef.current;
          grantInnatePush(e.name, simNow?.years || 0, 3);
          const world = simNow?.bodies.find((b) => b.kind === "planet" && !b.dead && b.name === e.name);
          const snap = dojoSnapshot(e.name);
          if (world && snap) world.dojo = snap;
        }
      }
      else if (e.type === "fate" && e.kind === "war") record(`${e.name} invaded another world.`);
      else if (e.type === "fate" && e.kind === "raid") record("Nibiru invaded Earth.");
      else if (e.type === "fate" && e.kind === "boom") record(`${e.name} shattered.`);
      else if (e.type === "fate" && e.kind === "leave") record(`${e.name} left orbit.`);
      else if (e.type === "fate" && e.kind === "rogue") record(`${e.name} turned hostile.`);
      else if (e.type === "fate" && e.kind === "curse") record(`${e.name} calls you The Accursed One and invades.`);
      else if (e.type === "fate" && e.kind === "pardon") record(`${e.name} no longer calls you The Accursed One.`);
      else if (e.type === "flare") record("Solar flare.");
      else if (e.type === "siege") record(e.lost ? "Thanastra was destroyed." : e.ready ? "Thanastra is ready." : "Thanastra is under construction.");
      else if (e.type === "rival") record("A foreign star arrived.");
      else if (e.type === "armada") record("Enemy ships arrived.");
      else if (e.type === "warp") record(e.place ? `Warped to ${e.place}.` : "Warped.");
      else if (e.type === "guest") record("A friendly world arrived.");
      else if (e.type === "betray") record("A captive changed sides.");
      else if (e.type === "quiet") record(`${e.name} went dark.`);
      else if (e.type === "rogue") record("A world went rogue.");
      else if (e.type === "ships") record(`${e.name} launched ships.`);
      else if (e.type === "ending") record(e.how === "hole" ? "The star collapsed." : e.how === "burn" ? "The star burned out." : "The star was swallowed.");
      else if (e.type === "collapse") record("The star collapsed.");
      else if (e.type === "voice") record(e.line.toUpperCase(), true);
      else if (e.type === "reborn") {
        record("A new brown dwarf.");
        setSealPose("");
        setOne("live");
        handToStar(2000);
      } else if (e.type === "holeMana") record(`${compactAmount(e.amount, 12)} t manna from the worlds the hole swallowed.`);
      else if (e.type === "sealed") record("The black hole closed.");
      else if (e.type === "alert") record(e.name.includes("maw") ? "Warships are circling a black hole." : e.name.includes("black hole") ? "A black hole is ahead." : `Scout report: ${e.name}.`);
      else if (e.type === "theft") record("A moon is being taken.");
      if (e.type === "capture") {
        audio?.play("capture");
        teach(e.kind === "sun" ? 10 : e.kind === "planet" ? 2 : 1);
        if (e.kind === "sun") {
          setArmDown(false);
          reachForStar();
        }
      } else if (e.type === "fling") {
        audio?.play("fling");
        if (e.kind !== "star") teach(3);
      } else if (e.type === "absorb") {
        audio?.play("absorb");
        if (e.line) punch = "Thanastra was absorbed. You gained a planet's worth of gold and helium-3.";
      } else if (e.type === "lore") {
        audio?.play("empty");
        punch = e.line;
      }
      else if (e.type === "ascend") {
        audio?.play("absorb");
        audio?.play("life");
        const text = "That star was absorbed. Your worlds gained consciousness.";
        showHint(text);
      }
      else if (e.type === "betray") {
        audio?.play("betray");
        const text = "A captive changed sides and is now hostile.";
        showHint(text);
      } else if (e.type === "collide") {
        audio?.play("collide");
        if (e.heavy) teach(4);
      } else if (e.type === "shot") audio?.play(e.heavy ? "beam" : "shot");
      else if (e.type === "zap") audio?.play("zap");
      else if (e.type === "flare") {
        audio?.play("boom");
        const text = "Solar flare. Worlds lost two stars. Ships caught in the wave are gone.";
        showHint(text);
      }
      else if (e.type === "life") {
        audio?.play("life");
        if (e.stage === 1) teach(7);
        else if (e.stage === 2) teach(8);
        else if (e.stage === 3) teach(9);
        else if (e.stage === 4) {
          const text = "Earth reached 4 stars. It can keep climbing.";
          showHint(text);
        } else if (e.stage === 5) {
          const text = "A world reached 5 stars. The sky gets more dangerous.";
          showHint(text);
        } else if (e.stage === 7) {
          const text = "A world reached 7 stars. Empathy is on. Growth doubles. Wars and raids stop.";
          showHint(text);
        }
      } else if (e.type === "ships") {
        audio?.play("ships");
        teach(6);
      } else if (e.type === "rogue") {
        audio?.play("raider");
        const text = "A world went rogue. Its ships may turn on you.";
        showHint(text);
      } else if (e.type === "rival") {
        audio?.play("rival");
        const text = "A foreign star arrived. It keeps its own worlds and sends ships.";
        showHint(text);
      } else if (e.type === "armada") {
        audio?.play("raider");
        const text = "Enemy ships arrived.";
        showHint(text);
      } else if (e.type === "guest") {
        const text = "A friendly world arrived. It can raise consciousness and share resources.";
        showHint(text);
      } else if (e.type === "field") {
        const text = "An asteroid field is ahead. Catch the rocks to mine or absorb them.";
        showHint(text);
      } else if (e.type === "theft") {
        const text = "A moon is being taken from its planet.";
        showHint(text);
      } else if (e.type === "haul") {
        audio?.play("absorb");
        const text = "A black hole dropped a gift. Catch it.";
        showHint(text);
      } else if (e.type === "alert") {
        const text = e.name.includes("maw")
          ? "Warships with shields are circling a black hole."
          : e.name.includes("black hole")
          ? "A black hole is ahead. It pulls, and it does not give mass back."
          : `A scout found ${e.name}.`;
        showHint(text);
      } else if (e.type === "siege") {
        audio?.play(e.ready ? "life" : "rival");
        const text = e.ready
          ? "Thanastra is ready. Select it to fire, or absorb it."
          : "Thanastra is being built. Mining pays half until the cannon is finished.";
        showHint(text);
      } else if (e.type === "hurt") audio?.play("hurt");
      else if (e.type === "raider") audio?.play("raider");
      else if (e.type === "empty") audio?.play("empty");
      else if (e.type === "fate") {
        if (e.kind !== "boom") audio?.play(e.kind === "leave" || e.kind === "pardon" ? "fling" : e.kind === "war" || e.kind === "curse" ? "raider" : "betray");
        const text =
          e.kind === "boom"
            ? `${e.name} shattered.`
            : e.kind === "leave"
              ? `${e.name} left orbit.`
              : e.kind === "war"
                ? `${e.name} invaded another world.`
                : e.kind === "raid"
                  ? "Nibiru invaded Earth and stripped its consciousness."
                  : e.kind === "curse"
                    ? `${e.name} calls you The Accursed One. That world is an enemy now.`
                    : e.kind === "pardon"
                      ? `${e.name} no longer calls you The Accursed One.`
                      : `${e.name} changed sides.`;
        showHint(text);
      } else if (e.type === "warp") {
        audio?.play("beam");
        const text = e.place === "Pleiades"
          ? "The Pleiades. Blue stars, friendly worlds, and heavy scouts."
          : e.place
            ? `${e.place}. New sky.`
            : "New sky.";
        showHint(text);
      } else if (e.type === "quiet") {
        audio?.play("capture");
        const text = "That star went quiet. Catch it. Seven worlds already in orbit will not turn it away.";
        showHint(text);
      } else if (e.type === "ending") {
        audio?.play(e.how === "burn" ? "burn" : "hole");
        const text = e.how === "void"
          ? "The dark swallowed the star. The One looks for another."
          : e.how === "hole"
          ? "The star collapsed. Too much mass."
          : "The star burned out. The One looks for another.";
        showHint(text);
      } else if (e.type === "collapse") {
        audio?.play("hole");
      } else if (e.type === "voice") {
        say(e.line);
      } else if (e.type === "sealed") {
        const simNow = simRef.current;
        if (simNow?.sealPlayed) simNow.sealPlayed = false;
        else audio?.play("seal");
        window.clearTimeout(sealTimer.current);
        setSealPose("after");
        sealTimer.current = window.setTimeout(() => setSealPose(""), 2000);
      } else if (e.type === "ore") {
        const board = boardRef.current?.getBoundingClientRect();
        const view = canvasRef.current?.getBoundingClientRect();
        const sim = simRef.current;
        if (board && view && sim) {
          const zoom = viewZoom(sim, view.width, view.height);
          const sx = view.left + view.width / 2 + (e.x - sim.camX) * zoom - board.left;
          const sy = view.top + view.height / 2 - (e.y - sim.camY) * zoom - board.top;
          const icon = oreRefs.current[e.kind]?.getBoundingClientRect();
          const tx = icon ? icon.left + icon.width / 2 - board.left : board.width - 22;
          const ty = icon ? icon.top + icon.height / 2 - board.top : 88;
          const id = moteSeq.current++;
          setMotes((list) => [...list.slice(-16), { id, kind: e.kind, amount: e.amount, x: sx, y: sy, tx, ty }]);
        }
      } else if (e.type === "dead") {
        if (e.how === "hole") setEpitaph("Black hole");
        else if (e.how === "void") setEpitaph("Swallowed");
        else if (e.how === "burn") setEpitaph("The star burns out");
        else {
          audio?.play("dead");
          setEpitaph("The star breaks");
        }
        setModeBoth("dead");
      }
    }
    if (punch) {
      showHint(punch);
    }
  }

  const evolveHeld = useRef(false);
  const oneHeld = useRef(false);
  const oneAskRef = useRef<null | { yes: () => void; no: () => void }>(null);
  function applyOne(sim: Sim | null) {
    const ranks = oneRanksOf(sim);
    if (sim) sim.one = ranks;
    landRef.current.one = ranks.slice();
  }
  function openOne() {
    const sim = simRef.current;
    const land = landRef.current;
    if (sim && land) {
      const years = Math.max(0, Number(sim.sanctMed) || 0, Number(land.sanctMed) || 0);
      sim.sanctMed = years;
      land.sanctMed = years;
      if (years > sim.years) sim.years = years;
    }
    oneHeld.current = modeRef.current === "play";
    if (oneHeld.current) setModeBoth("paused");
    setOneOpen(true);
  }
  function closeOne() {
    setOneOpen(false);
    if (oneHeld.current) {
      oneHeld.current = false;
      setModeBoth("play");
    }
  }
  function openEvolve(id: number) {
    setEvolveId(id);
    evolveHeld.current = modeRef.current === "play";
    if (evolveHeld.current) setModeBoth("paused");
    setEvolveOpen(true);
  }
  function closeEvolve() {
    setEvolveOpen(false);
    if (evolveHeld.current) {
      evolveHeld.current = false;
      setModeBoth("play");
    }
  }
  function packedSim() {
    const sim = simRef.current;
    if (!sim) return "";
    const clone = JSON.parse(JSON.stringify(sim)) as Sim;
    clone.preview = false;
    clone.particles = [];
    clone.rings = [];
    const land = landRef.current;
    if (land.on && land.place) {
      const body = clone.bodies.find((b) => b.kind === "planet" && !b.dead && b.name === land.place);
      if (body) {
        body.ruins = planetScars(land.place);
        body.weather = land.weather || body.weather || "fair";
        body.folkEra = land.folkEra || body.folkEra || 0;
        body.loot = lootSnapshot(land.place);
        const dropped = spoilSnapshot(land.place);
        if (dropped.length) body.spoils = dropped;
        else delete body.spoils;
        const ark = arkRecord(land.place);
        if (ark) {
          body.arkAt = ark.at;
          body.arkPeace = ark.peace;
        } else {
          delete body.arkAt;
          delete body.arkPeace;
        }
        if (arkToldOf(land.place)) body.arkTold = true;
        else delete body.arkTold;
        if (arkSeenOf(land.place)) body.arkSeen = true;
        else delete body.arkSeen;
        if (arkFledOf(land.place)) body.arkFled = true;
        else delete body.arkFled;
        const snap = dojoSnapshot(land.place);
        if (snap) body.dojo = snap;
        const kin = kinSnapshot(land.place);
        if (kin) body.kin = kin;
        else delete body.kin;
      }
      clone.land = {
        on: true,
        x: land.x,
        y: land.y,
        face: land.face,
        side: land.side,
        zone: land.zone,
        door: land.door,
        kit: land.kit,
        place: land.place,
        stars: land.stars,
        accursed: !!land.accursed,
        clock: land.clock,
        zoom: land.zoom || 1,
        hp: land.hp,
        art: land.art || "push",
        arts: land.arts || ["push"],
        sanctMed: land.sanctMed || 0,
        firstWorld: firstWorldName(),
        weather: land.weather || "fair",
        folkEra: land.folkEra || 0,
      };
    } else {
      clone.land = null;
    }
    clone.art = land.art || "push";
    clone.arts = land.arts || ["push"];
    clone.sanctMed = land.sanctMed || 0;
    const satYears = Math.max(0, Number(clone.sanctMed) || 0);
    if (satYears > (clone.years || 0)) clone.years = satYears;
    if (sim && satYears > sim.years) sim.years = satYears;
    clone.sanctGifts = sanctGiftSnapshot();
    clone.firstWorld = firstWorldName();
    clone.taught = [...seenUnlocks.current];
    clone.hintRev = 4;
    const guide = guideSanctuary();
    if (guide.place) clone.guideSanct = guide.place;
    else delete clone.guideSanct;
    if (guide.sat) clone.guideSat = true;
    else delete clone.guideSat;
    const watch = arkWatchState();
    if (watch.owed) clone.arkOwed = true;
    else delete clone.arkOwed;
    if (watch.place) clone.arkWatch = watch.place;
    else delete clone.arkWatch;
    return JSON.stringify(clone);
  }

  function reachForStar() {
    const sim = simRef.current;
    if (!sim || sim.selectedId >= 0) return;
    const star = starOf(sim);
    sim.selectedId = star.id;
    setSelectedId(star.id);
  }

  function handToStar(delayMs = 2000) {
    setUiIn(false);
    setArmDown(true);
    window.clearTimeout(armTimer.current);
    armTimer.current = window.setTimeout(() => {
      setArmDown(false);
      reachForStar();
      armSelectRing();
      armTimer.current = window.setTimeout(() => setUiIn(true), 600);
    }, delayMs);
  }

  function saveLabel() {
    const sim = simRef.current;
    const star = sim?.bodies.find((b) => b.kind === "star" && !b.dead);
    const land = landRef.current;
    const where = land.on && land.place ? `${land.place} · ` : "";
    return `${where}${star?.name || "Star"} · ${yearLabel(sim?.years ?? 0)} years`;
  }

  function savePayload() {
    return packedSim();
  }

  function ignite(silent = false) {
    const audio = ensureAudio();
    audio.setMuted(muted);
    if (!silent) audio.beginPlayScore();
    simRef.current = freshSim();
    simRef.current.taught = [];
    simRef.current.hintRev = 4;
    adoptUnlocks([]);
    applyOne(simRef.current);
    resetArkWatch();
    accRef.current = 0;
    landRef.current.art = "push";
    landRef.current.arts = ["push"];
    landRef.current.sanctMed = 0;
    restoreSanctGifts(null);
    rememberArts(landRef.current);
    lessonRef.current = 0;
    showHint(HINTS[0]!);
    setNotes([]);
    setHud({
      score: 0,
      integrity: 100,
      maxIntegrity: 100,
      captives: 0,
      release: "—",
      releaseKind: null,
      absorb: "—",
      lifeLine: "No minds yet",
      siegeLine: "",
      siegeFill: -1,
      massLayer: 0,
      massFill: 42 / 80,
      massWarn: false,
      massName: "Brown Dwarf",
      systemMass: 42,
      mindFill: 0,
      mindStars: 0,
      canWarp: false,
      warpReady: false,
    warpCharging: false,
      flareCool: 0,
      flareFill: 1,
      flareReady: false,
    gammaReady: false,
    gammaOn: false,
      focusId: -1,
      focusKind: "",
      focusName: "",
      years: 0,
      place: "",
      holeNear: false,
      sealing: false,
      enemySeen: false,
    superNear: false,
      gold: 0,
      gems: 0,
      he3: 0,
      mana: 0,
      prominence: 0,
      shieldShow: false,
      shieldFill: 0,
      ending: "",
    });
    setEpitaph("The star breaks");
    flareAskRef.current = false;
    setFlareAsk(false);
    setOreOpen(null);
    setMotes([]);
    setTicks([]);
    releaseDownRef.current = false;
    chargeDownRef.current = false;
    releaseLiveRef.current = false;
    absorbDownRef.current = false;
    absorbLiveRef.current = false;
    absorbAccRef.current = 0;
    absorbChainRef.current = 0;
    flareDownRef.current = false;
    flareLiveRef.current = false;
    arkHoldRef.current = false;
    joyRef.current = { ax: 0, ay: 0 };
    if (!riteRef.current) {
      setOne("live");
      say("I SEE A LIGHT…");
      handToStar(2000);
    }
    landRef.current.on = false;
    landRef.current.posing = false;
    landRef.current.med = 0;
    setLanded(false);
    setLandName("");
    setLeaveAsk(false);
    setOneOpen(false);
    oneHeld.current = false;
    setMedAsk(null);
    setMedHide(false);
    setMedShade(0);
    setModeBoth("play");
    const active = document.activeElement;
    if (active instanceof HTMLElement) active.blur();
  }

  function beginPlay() {
    endLandClip();
    if (riteRef.current) return;
    const audio = ensureAudio();
    audio.unlock();
    audio.stopHum();
    audio.hush();
    riteRef.current = true;
    spokeRef.current = false;
    setOne("off");
    setBorn(false);
    setUiIn(false);
    document.querySelectorAll("audio").forEach((el) => {
      if (el instanceof HTMLAudioElement) el.pause();
    });
    const prime = (src: string, play: boolean, audible = false) => {
      const film = document.createElement("video");
      film.src = src;
      film.playsInline = true;
      film.preload = "auto";
      film.muted = !audible;
      film.volume = 0;
      film.loop = false;
      film.setAttribute("playsinline", "true");
      const kick = film.play();
      if (kick) {
        void kick.then(() => {
          if (play) return;
          film.pause();
          try { film.currentTime = 0; } catch { /* not ready */ }
        }).catch(() => {});
      }
      return film;
    };
    medRef.current = prime("/ui/one-meditate.mp4", true);
    filmRef.current = prime("/ui/birth.mp4?v=5", false);
    setOpening(true);
  }

  useEffect(() => {
    if (!oreOpen) return;
    const timer = window.setTimeout(() => setOreOpen(null), 3000);
    return () => window.clearTimeout(timer);
  }, [oreOpen]);

  useEffect(() => {
    bootLook();
    const sim = previewSim();
    simRef.current = sim;
    const score = ensureAudio();
    score.startScore(true);
    const kickScore = () => {
      if (riteRef.current) return;
      score.startScore(true);
    };
    window.addEventListener("pointerdown", kickScore, { capture: true, passive: true });
    window.addEventListener("touchstart", kickScore, { capture: true, passive: true });
    try {
      const n = Number(localStorage.getItem(BEST_KEY) || 0);
      if (Number.isFinite(n) && n > 0) {
        bestRef.current = n;
        setBest(n);
      }
    } catch {
      /* private mode */
    }

    const qa =
      import.meta.env.DEV || new URLSearchParams(window.location.search).has("qa");
    if (qa) {
      window.__controlsTest = {
        getYaw: () => {
          const sim = simRef.current;
          if (!sim) return 0;
          const s = starOf(sim);
          return Math.atan2(s.vy, s.vx);
        },
        getSpeed: () => {
          const sim = simRef.current;
          if (!sim) return 0;
          const s = starOf(sim);
          return Math.hypot(s.vx, s.vy);
        },
        setKeys: (codes: string[]) => {
          qaRef.current = codes;
        },
      };
    }

    const typing = (e: KeyboardEvent) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return false;
      if (t.isContentEditable) return true;
      return t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT";
    };
    const down = (e: KeyboardEvent) => {
      if (!padEmitRef.current) setScheme("keys");
      if (bindRef.current.down(e)) return;
      const locked = typing(e) || fieldFocused() || uiLock.current;
      if (locked && !(e.code === "Escape" && mixOpenRef.current)) return;
      if (e.repeat) {
        keysRef.current.add(e.code);
        return;
      }
      if (e.code === "Escape" && mixOpenRef.current) {
        setMixOpen(false);
        return;
      }
      if (typing(e) || fieldFocused() || uiLock.current) return;
      if (landRef.current.levelUp) {
        e.preventDefault();
        return;
      }
      if (modeRef.current === "play") {
        if (
          e.code === "Space" ||
          e.code === "KeyE" ||
          e.code === "KeyF" ||
          e.code === "KeyQ" ||
          e.code === "KeyR" ||
          e.code === "ArrowUp" ||
          e.code === "ArrowDown" ||
          e.code === "ArrowLeft" ||
          e.code === "ArrowRight"
        ) {
          e.preventDefault();
        }
      }
      if (e.code === "KeyP" || e.code === "Escape") {
        if (flareAskRef.current || gammaAskRef.current) {
          flareAskRef.current = false;
          gammaAskRef.current = false;
          setFlareAsk(false);
          setGammaAsk(false);
          setModeBoth("play");
        } else if (modeRef.current === "play") {
          pauseTeachRef.current = true;
          setModeBoth("paused");
        } else if (modeRef.current === "paused") setModeBoth("play");
      }
      if (e.code === "KeyM") {
        ensureAudio().unlock();
        setMixOpen(true);
      }
      keysRef.current.add(e.code);
    };
    const up = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code);
      bindRef.current.up(e);
    };
    const blur = () => keysRef.current.clear();
    window.addEventListener("keydown", down, true);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    const onVis = () => {
      if (document.visibilityState === "visible") audioRef.current?.resume();
    };
    document.addEventListener("visibilitychange", onVis);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    let raf = 0;
    let last = performance.now();
    let viewW = 0;
    let viewH = 0;
    let viewTick = 0;
    const measureView = () => {
      const node = canvasRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      viewW = rect.width;
      viewH = rect.height;
    };
    measureView();
    const viewObserver = typeof ResizeObserver !== "undefined" && canvas ? new ResizeObserver(measureView) : null;
    if (viewObserver && canvas) viewObserver.observe(canvas);
    const onViewport = () => {
      measureView();
      healRef.current();
    };
    window.addEventListener("scroll", onViewport, { passive: true });
    window.visualViewport?.addEventListener("resize", onViewport);
    window.visualViewport?.addEventListener("scroll", onViewport);
    window.addEventListener("focus", onViewport);

    const readAxes = () => {
      const keys = qaRef.current ? new Set(qaRef.current) : keysRef.current;
      let kx = 0;
      let ky = 0;
      if (keys.has("KeyA") || keys.has("ArrowLeft")) kx -= 1;
      if (keys.has("KeyD") || keys.has("ArrowRight")) kx += 1;
      if (keys.has("KeyW") || keys.has("ArrowUp")) ky += 1;
      if (keys.has("KeyS") || keys.has("ArrowDown")) ky -= 1;
      if (veilRef.current.on) return { ax: 0, ay: 0 };
      const kl = Math.hypot(kx, ky);
      if (kl > 1) {
        kx /= kl;
        ky /= kl;
      }
      if (kl > 0) return { ax: kx, ay: ky };
      return { ax: joyRef.current.ax, ay: joyRef.current.ay };
    };

    const emitPad = (code: string, downKey: boolean) => {
      padEmitRef.current = true;
      window.dispatchEvent(new KeyboardEvent(downKey ? "keydown" : "keyup", { code, bubbles: true, cancelable: true }));
      padEmitRef.current = false;
    };
    const padPress = (id: string, code: string, downKey: boolean, tap: boolean) => {
      const prev = !!padDownRef.current[id];
      if (downKey && !prev) {
        padDownRef.current[id] = true;
        padCodeRef.current[id] = tap ? "" : code;
        emitPad(code, true);
        if (tap) emitPad(code, false);
      } else if (!downKey && prev) {
        padDownRef.current[id] = false;
        const was = padCodeRef.current[id];
        if (was) emitPad(was, false);
      }
    };
    const padReleaseAll = () => {
      if (padSteerRef.current) {
        padSteerRef.current = false;
        joyRef.current.ax = 0;
        joyRef.current.ay = 0;
      }
      for (const id of Object.keys(padDownRef.current)) {
        if (padDownRef.current[id]) padPress(id, "", false, false);
      }
    };
    const pollPad = () => {
      const pads = typeof navigator !== "undefined" && navigator.getGamepads ? navigator.getGamepads() : null;
      if (!pads) return;
      let pad: Gamepad | null = null;
      for (const candidate of pads) {
        if (!candidate || !candidate.connected) continue;
        const hot = candidate.buttons.some((button) => button.pressed || button.value > 0.45) || Math.hypot(candidate.axes[0] || 0, candidate.axes[1] || 0) > 0.22;
        if (hot) {
          pad = candidate;
          break;
        }
        if (!pad) pad = candidate;
      }
      if (!pad) {
        padReleaseAll();
        return;
      }
      const family = padFamily(pad.id || "");
      const button = (index: number) => {
        const entry = pad!.buttons[index];
        return !!entry && (entry.pressed || entry.value > 0.55);
      };
      const used = pad.buttons.some((entry) => entry.pressed || entry.value > 0.45) || Math.hypot(pad.axes[0] || 0, pad.axes[1] || 0) > 0.22;
      if (used) setScheme(family);
      let ax = pad.axes[0] || 0;
      let ay = -(pad.axes[1] || 0);
      if (button(14)) ax -= 1;
      if (button(15)) ax += 1;
      if (button(12)) ay += 1;
      if (button(13)) ay -= 1;
      const mag = Math.hypot(ax, ay);
      if (mag > 1) {
        ax /= mag;
        ay /= mag;
      }
      if (mag > 0.22) {
        joyRef.current.ax = ax;
        joyRef.current.ay = ay;
        padSteerRef.current = true;
      } else if (padSteerRef.current) {
        joyRef.current.ax = 0;
        joyRef.current.ay = 0;
        padSteerRef.current = false;
      }
      const asking = !!(medAskRef.current || duelAskRef.current || stayAskRef.current || tradeAskRef.current || bankAskRef.current || flareAskRef.current || gammaAskRef.current || oneAskRef.current || leaveAskRef.current);
      const playing = modeRef.current === "play" && !asking;
      const onLand = !!landRef.current.on;
      padPress("lt", "KeyE", playing && button(6), false);
      padPress("rt", "KeyF", playing && button(7), false);
      padPress("y", onLand ? "KeyQ" : "KeyU", playing && button(3), !onLand);
      const confirm = asking || !onLand || !lootRef.current ? "Enter" : "KeyR";
      padPress("a", confirm, button(0), true);
      const cancel = asking ? "KeyN" : onLand ? "KeyL" : "KeyB";
      padPress("b", cancel, button(1), true);
      padPress("x", "KeyJ", button(2), true);
      padPress("start", "KeyP", button(9), true);
      padPress("back", "KeyK", button(8), true);
      padPress("lb", "KeyM", button(4), true);
      padPress("rb", onLand ? "KeyO" : "KeyV", playing && button(5), true);
    };

    const frame = (now: number) => {
      const frameDt = Math.min(0.05, (now - last) / 1000);
      last = now;
      pollPad();
      const landUp = landRef.current;
      if (landUp.on && landUp.levelUp) {
        stepLevelUp(landUp, frameDt);
        const audioUp = audioRef.current;
        if (audioUp) {
          audioUp.setPower(landUp.levelPhase === "burst" ? 0 : 0.35 + (landUp.energy || 0) * 0.65, false);
          const cues = landUp.cues as string[] | undefined;
          if (cues && cues.length) {
            for (const name of cues) audioUp.play(name);
            cues.length = 0;
          }
        }
        const energyNow = landUp.energy || 0;
        if (Math.abs(energyNow - energyFillRef.current) > 0.012) {
          energyFillRef.current = energyNow;
          setEnergyFill(energyNow);
        }
        if (landUp.levelDone) {
          landUp.levelDone = false;
          audioRef.current?.setPower(0, false);
          setLeveling(false);
        }
      }
      const veil = veilRef.current;
      if (veil.on) {
        veil.t += frameDt;
        const t = veil.t;
        let nextWash = 0;
        let peak = 0;
        let hold = 0;
        let fadeOut = 0;
        if (veil.slow) {
          const fadeTo = 5;
          hold = 0.25;
          fadeOut = 1.8;
          peak = fadeTo;
          if (t < fadeTo) {
            const u = t / fadeTo;
            nextWash = u * u * (3 - 2 * u);
          } else if (t < fadeTo + hold) nextWash = 1;
          else {
            const u = Math.min(1, (t - fadeTo - hold) / fadeOut);
            const s = u * u * (3 - 2 * u);
            nextWash = 1 - s;
          }
        } else {
          const landDive = veil.land;
          const hand = 0.32;
          const flight = 1.9;
          const rise = landDive ? hand + flight - 0.45 : 0.9;
          const fadeIn = landDive ? 0.45 : 0.55;
          hold = 1.16;
          fadeOut = 0.85;
          peak = rise + fadeIn;
          if (t < rise) nextWash = landDive ? 0 : (t / rise) * 0.28;
          else if (t < peak) {
            const u = (t - rise) / fadeIn;
            const s = landDive ? u * u * u : u * u * (3 - 2 * u);
            nextWash = landDive ? s : 0.28 + s * 0.72;
          } else if (t < peak + hold) nextWash = 1;
          else {
            const u = Math.min(1, (t - peak - hold) / fadeOut);
            const s = u * u * (3 - 2 * u);
            nextWash = 1 - s;
          }
        }
        if (t >= peak && !veil.applied) {
          veil.applied = true;
          veilApply.current?.();
        }
        if (t >= peak + hold + fadeOut * 0.92 && landRef.current.dropWait) landRef.current.dropWait = false;
        if (Math.abs(nextWash - washShown.current) > 0.025 || nextWash === 0 || nextWash === 1) {
          washShown.current = nextWash;
          setWash(nextWash);
        }
        const whiteDone = t >= peak + hold + fadeOut && nextWash <= 0.02;
        if (whiteDone || t > 14) {
          veil.on = false;
          veil.slow = false;
          washShown.current = 0;
          setWash(0);
          setVeilDark(false);
        }
      }
      if (veilRef.current.hidUi && !veilRef.current.on && !(landRef.current.on && landRef.current.dropping)) {
        veilRef.current.hidUi = false;
        setUiGone(false);
      }
      const sim = simRef.current;
      const view = canvasRef.current;
      viewTick++;
      if (viewW < 2 || viewH < 2 || viewTick % 30 === 0) measureView();
      if (!sim || !view || !ctx) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const w = viewW;
      const h = viewH;
      const paint = prepareWorld(view, ctx, w, h);

      const modeNow = modeRef.current;
      if (!(landRef.current.on && modeNow === "play")) {
        audioRef.current?.setFly(0);
        audioRef.current?.jet(0);
        audioRef.current?.rumble(0);
        audioRef.current?.setPower(0);
        audioRef.current?.setFlame(0);
        audioRef.current?.arkStorm(0);
        audioRef.current?.weather("");
      }
      const near = (modeNow === "play" || modeNow === "paused") && foesClose(sim, w, h);
      if (near) threatHold.current = 0.7;
      else threatHold.current = Math.max(0, threatHold.current - frameDt);
      if (modeNow === "menu" && !riteRef.current) audioRef.current?.startScore();
      else if (modeNow === "play") audioRef.current?.easeGame();
      audioRef.current?.tick(frameDt, threatHold.current > 0);
      if (modeNow !== "paused" && !cueRef.current && w > 2) {
        let releaseEdge = false;
        let absorbEdge = false;
        let absorbChain = false;
        let flareEdge = false;
        if (modeNow === "play") {
          const keys = qaRef.current ? new Set(qaRef.current) : keysRef.current;
          const downRelease = releaseDownRef.current || keys.has("Space") || keys.has("KeyF");
          const downAbsorb = absorbDownRef.current || keys.has("KeyE");
          const downFlare = flareDownRef.current;
          if (downRelease) {
            if (!releaseLiveRef.current) {
              releaseLiveRef.current = true;
              releaseAccRef.current = 0;
            } else {
              releaseAccRef.current += frameDt;
            }
          } else if (releaseLiveRef.current) {
            releaseEdge = true;
            releasePowerRef.current = 1 + Math.min(1, releaseAccRef.current / 1.6) * 9;
            releaseLiveRef.current = false;
            releaseAccRef.current = 0;
          }
          if (downAbsorb) {
            if (!absorbLiveRef.current) {
              absorbEdge = true;
              absorbLiveRef.current = true;
              absorbAccRef.current = 0;
              absorbChainRef.current = 0;
            } else {
              absorbAccRef.current += frameDt;
              if (absorbAccRef.current >= 0.7) {
                absorbChainRef.current -= frameDt;
                const waiting = sim.bodies.some((b) => !b.dead && b.bound && b.team === 0 && b.locked && (b.kind === "planet" || b.kind === "sun" || (b.kind === "asteroid" && b.parent < 0)));
                if (absorbChainRef.current <= 0 && waiting) {
                  absorbEdge = true;
                  absorbChain = true;
                  absorbChainRef.current = 0.08;
                }
              }
            }
          } else {
            absorbLiveRef.current = false;
            absorbAccRef.current = 0;
            absorbChainRef.current = 0;
          }
          if (downFlare) {
            if (!flareLiveRef.current) flareEdge = true;
          } else {
            flareLiveRef.current = false;
          }
        }

        if (landRef.current.on && modeNow === "play" && wheelRef.current) {
          const axes = readAxes();
          if (Math.hypot(axes.ax, axes.ay) > 0.55) {
            const ang = Math.atan2(axes.ax, axes.ay);
            let idx = Math.round(ang / (Math.PI * 2 / 7));
            idx = ((idx % 7) + 7) % 7;
            if (idx !== wheelSlotRef.current) {
              wheelSlotRef.current = idx;
              const names = ["push", "ki", "fire", "ice", "lightning", "", ""];
              const id = names[idx];
              const owned = landRef.current.arts || ["push"];
              if (id && owned.indexOf(id) >= 0) {
                chooseArt(landRef.current, id);
                sim.art = id;
              }
              setWheelSlot(idx);
            }
          }
        } else if (landRef.current.on && modeNow === "play") {
          sim.years += frameDt / 31557600;
          const landPre = landRef.current;
          const satYears = Math.max(0, Number(sim.sanctMed) || 0, Number(landPre.sanctMed) || 0);
          if (satYears > sim.years) sim.years = satYears;
          if ((landPre.arts || []).indexOf("ice") >= 0 && (landPre.sanctMed || 0) < ICE_YEARS) rememberArts(landPre);
          landPre.year = sim.years;
          const world = sim.bodies.find((b) => b.kind === "planet" && !b.dead && b.name === landPre.place);
          if (landPre.promDelta) {
            if (world) shiftProminence(sim, landPre.promDelta, world);
            landPre.promDelta = 0;
          }
          if (world) landPre.prominence = Math.max(-1, Math.min(1, Number(world.prominence) || 0));
          if (landPre.on) sim.prominence = landPre.prominence || 0;
          if (world) {
            rememberDojo(world.name, world.dojo);
            rememberKin(world.name, world.kin);
            if (world.accursed && world.life >= 4) {
              world.accursed = false;
              landPre.accursed = false;
              showHint(`${world.name} has reached four stars. They no longer call you The Accursed One.`);
            } else if (world.accursed) landPre.accursed = true;
            const stars = Math.floor(world.life);
            if (landPre.doom == null && Number.isFinite(stars)) landPre.stars = Math.max(0, Math.min(7, stars));
            grantInnatePush(landPre.place, landPre.year || sim.years, landPre.stars | 0);
          }
          const axes = readAxes();
          const veiled = veilRef.current.on;
          const asking = medAskRef.current != null || !!(landPre.duelPrompt) || !!landPre.kinAsk;
          landRef.current.posing = asking || !!landRef.current.downed;
          if (landRef.current.downed) landRef.current.dropT = (landRef.current.dropT || 0) + frameDt;
          const keys = qaRef.current ? new Set(qaRef.current) : keysRef.current;
          const melee = absorbDownRef.current || keys.has("KeyE");
          const charging = chargeDownRef.current || keys.has("KeyQ");
          const firing = attackDownRef.current || keys.has("KeyF") || keys.has("Space");
          landPre.arkHold = (arkHoldRef.current || (keys.has("KeyR") && lootRef.current?.kind === "ark")) && landPre.zone === "ark" && !asking && !veiled && !landPre.downed;
          stepLand(
            landRef.current,
            asking || landRef.current.downed || veiled ? 0 : axes.ax,
            asking || landRef.current.downed || veiled ? 0 : axes.ay,
            asking || landRef.current.downed || veiled ? false : melee,
            asking || landRef.current.downed || veiled ? false : charging,
            frameDt,
            asking || landRef.current.downed || veiled ? false : firing,
          );
          const landNow = landRef.current;
          if (landNow.on) sim.prominence = landNow.prominence || 0;
          if (landNow.on) placeHintRef.current(landNow.zone || "");
          if (landNow.on) towerHintRef.current();
          const audioNow = audioRef.current;
          if (audioNow) {
            const onLand = modeNow === "play" && landNow.on;
            const aloft = onLand && !landNow.dropping && landNow.gear === "fly";
            audioNow.setFly(aloft ? landNow.sonic ? 1 : 0.55 : 0);
            const power = onLand && landNow.powering ? 0.35 + (landNow.energy || 0) * 0.65 : 0;
            audioNow.setPower(power, aloft);
            const shaking = onLand && landNow.dropping && !landNow.dropWait && landNow.dropT >= DROP_FALL && landNow.dropT < DROP_END;
            const quake = onLand && (landNow.quake || 0) > 0;
            const charging = onLand && !!landNow.powering;
            const inbound = onLand && landNow.dropping && (landNow.dropWait || (landNow.dropT || 0) < DROP_FALL);
            const podFall = onLand && (landNow.podJet || 0) > 0;
            const podShake = onLand && (landNow.podQuake || 0) > 0;
            if (inbound) audioNow.jet(landNow.dropWait ? 0.9 : 1);
            else if (podFall) audioNow.jet(0.82);
            else {
              gaitRef.current.windAt = 0;
              audioNow.jet(0);
            }
            if (shaking && !gaitRef.current.struck) {
              gaitRef.current.struck = 1;
              audioNow.play("land-hit");
            }
            if (!landNow.dropping) gaitRef.current.struck = 0;
            if (podShake) audioNow.rumble(landNow.podQuake, "land");
            else if (quake) audioNow.rumble(landNow.quake, shaking ? "land" : "quake");
            else if (shaking) audioNow.rumble(1 - (landNow.dropT - DROP_FALL) / 3, "land");
            else if (charging) audioNow.rumble(aloft ? 0.5 : 1, true);
            else audioNow.rumble(0);
            if (landNow.arkReady) {
              const gained = takeLoot(landNow, "ark");
              landNow.arkReady = false;
              landNow.arkPull = 0;
              landNow.arkStorm = 0;
              landNow.arkHold = false;
              arkHoldRef.current = false;
              if (sim && gained > 0) {
                sim.gold += gained;
                sim.mana = (sim.mana || 0) + arkManaGift();
                audioNow.play("ark-crack");
                const spot = lootPoint(landNow, "ark");
                flingLand("gold", gained, spot.x, spot.y);
                flingLand("manna", arkManaGift(), spot.x, spot.y - 0.02);
                showHint(`+${gained} gold and ${arkManaGift()} manna from the Ark of the Covenant. The monks will not forget.`);
              }
              lootIdRef.current = "";
              arkPullRef.current = 0;
              setArkPull(0);
              setLootAsk(null);
            }
            audioNow.arkStorm(onLand && (landNow.arkStorm || 0) > 0 ? 1 : 0);
            const sky = onLand ? skyWeather(landNow) : "fair";
            audioNow.weather(sky === "rain" || sky === "snow" || sky === "leaves" ? sky : "");
            if (onLand && (landNow.shock || 0) > 0 && gaitRef.current.shock === 0) {
              const art = landNow.art || "push";
              audioNow.play(art === "fire" ? "shock-fire" : art === "ki" ? "shock-ki" : art === "ice" ? "shock-ice" : art === "lightning" ? "lightning" : "shock-push");
              gaitRef.current.shock = 1;
            }
            if (!landNow.shock) gaitRef.current.shock = 0;
            const cues = landNow.cues as string[] | undefined;
            if (cues && cues.length) {
              for (const name of cues) audioNow.play(name);
              cues.length = 0;
            }
            audioNow.setFlame(onLand && landNow.fireBeam && (landNow.firing || 0) > 0 ? 1 : 0);
            if (onLand && (landNow.stance || 0) > 0.7 && gaitRef.current.stance === 0) {
              audioNow.play("surge");
              gaitRef.current.stance = 1;
            }
            if (!(landNow.stance > 0)) gaitRef.current.stance = 0;
            const energyNow = onLand ? landNow.energy || 0 : 0;
            const tier = energyNow >= 0.999 ? 3 : energyNow >= 2 / 3 ? 2 : energyNow >= 1 / 3 ? 1 : 0;
            if (onLand && landNow.powering && tier > gaitRef.current.tier) {
              audioNow.play(tier === 1 ? "charge1" : tier === 2 ? "charge2" : "charge3");
            }
            gaitRef.current.tier = onLand ? (landNow.powering ? Math.max(gaitRef.current.tier, tier) : tier) : 0;
            if (Math.abs(energyNow - energyFillRef.current) > 0.012) {
              energyFillRef.current = energyNow;
              setEnergyFill(energyNow);
            }
            const heldNow = onLand ? Math.min(1, (landNow.attackT || 0) / 1.37) : 0;
            if (Math.abs(heldNow - attackHoldRef.current) > 0.015 || (heldNow === 0 && attackHoldRef.current !== 0)) {
              attackHoldRef.current = heldNow;
              setAttackHold(heldNow);
            }
            const walking = onLand && !asking && !aloft && !landNow.dropping && landNow.gear === "walk" && Math.hypot(axes.ax, axes.ay) > 0.16;
            if (walking && landNow.step !== gaitRef.current.step) {
              audioNow.foot(footGround(landNow.zone, landNow.x, landNow.y, landNow.kit), landNow.step);
            }
            gaitRef.current.step = landNow.step;
          }
          if (world && landNow.doom != null) {
            world.life = landNow.doom;
            world.accursed = true;
            world.shipsOn = world.life >= 1;
            landNow.stars = landNow.doom;
            landNow.accursed = true;
            if (landNow.doomLine) showHint(landNow.doomLine);
            landNow.doom = null;
            landNow.doomLine = "";
          }
          if (landNow.godLine) {
            const line = landNow.godLine;
            landNow.godLine = "";
            if (!sim.once) sim.once = [];
            if (!sim.once.includes("one:god")) {
              sim.once.push("one:god");
              say(line);
            }
          }
          if (world) {
            world.ruins = planetScars(landNow.place);
            world.loot = lootSnapshot(landNow.place);
            const dropped = spoilSnapshot(landNow.place);
            if (dropped.length) world.spoils = dropped;
            else delete world.spoils;
            const ark = arkRecord(landNow.place);
            if (ark) {
              world.arkAt = ark.at;
              world.arkPeace = ark.peace;
            } else {
              delete world.arkAt;
              delete world.arkPeace;
            }
            if (arkToldOf(landNow.place)) world.arkTold = true;
            else delete world.arkTold;
            if (arkSeenOf(landNow.place)) world.arkSeen = true;
            else delete world.arkSeen;
            if (arkFledOf(landNow.place)) world.arkFled = true;
            else delete world.arkFled;
            const snap = dojoSnapshot(landNow.place);
            if (snap) world.dojo = snap;
            const kin = kinSnapshot(landNow.place);
            if (kin) world.kin = kin;
            else delete world.kin;
          }
          const prompt = landNow.duelPrompt || "";
          if ((prompt || null) !== (duelAskRef.current || null)) {
            duelAskRef.current = prompt || null;
            setDuelAsk(prompt || null);
            if (prompt === "who") setDuelMeta(dojoChoices(landNow));
          }
          const stay = landNow.kinAsk || null;
          const stayKey = stay ? stay.id + (stay.reconsider ? ":2" : ":1") : "";
          if (stayKey !== stayAskRef.current) {
            stayAskRef.current = stayKey;
            setStayAsk(stay);
          }
          const trading = landNow.tradePrompt === "offer";
          if (trading !== tradeAskRef.current) {
            tradeAskRef.current = trading;
            setTradeAsk(trading);
          }
          const banking = landNow.bankPrompt === "offer";
          if (banking !== bankAskRef.current) {
            bankAskRef.current = banking;
            setBankAsk(banking);
          }
          if (landNow.iceSealed) {
            landNow.iceSealed = false;
            if (sim) {
              sim.art = landNow.art || "push";
              sim.arts = (landNow.arts || ["push"]).slice();
            }
            showHint("Ice is sealed until 10,800 years of meditation.");
          }
          if (landNow.seat && !landNow.medLock && landNow.med <= 0) {
            landNow.medLock = true;
            landNow.posing = true;
            setMedAsk("ask");
            setMedCount(100);
          }
          if (!landNow.seat && landNow.med <= 0) landNow.medLock = false;
          const nearLoot = lootNear(landNow);
          const pullingArk = arkHoldRef.current && landNow.zone === "ark" && (landNow.arkPull || 0) > 0.04;
          const shownLoot = pullingArk && (!nearLoot || nearLoot.id !== "ark")
            ? { id: "ark", kind: "ark", amount: 90, name: "Ark of the Covenant" }
            : nearLoot;
          const lootId = shownLoot ? shownLoot.id : "";
          if (lootId !== lootIdRef.current) {
            lootIdRef.current = lootId;
            setLootAsk(shownLoot);
          }
          const pullNow = landNow.zone === "ark" ? Math.max(0, Math.min(1, (landNow.arkPull || 0) / 10)) : 0;
          if (Math.abs(pullNow - arkPullRef.current) > 0.012 || (pullNow === 0 && arkPullRef.current !== 0)) {
            arkPullRef.current = pullNow;
            setArkPull(pullNow);
          }
          if (landNow.med > 0) {
            const t = landNow.med;
            const shade = t < 1.5 ? 0 : t < 2.95 ? (t - 1.5) / 1.45 : t < 3.35 ? 1 : t < 4.95 ? Math.max(0, 1 - (t - 3.35) / 1.6) : 0;
            if (landNow.medGrant && t >= 2.95) {
              landNow.medGrant = 0;
              const satYears = Math.max(0, Number(sim.sanctMed) || 0, Number(landNow.sanctMed) || 0);
              if (satYears > sim.years) sim.years = satYears;
              passPlanetYears(landNow);
              if (world) {
                world.weather = landNow.weather;
                world.folkEra = landNow.folkEra;
              }
            }
            if (Math.abs(shade - medShadeRef.current) > 0.03) {
              medShadeRef.current = shade;
              setMedShade(shade);
            }
            if (t > 5.15 && !landNow.rite) {
              landNow.med = 0;
              landNow.hp = 1;
              landNow.energy = 0;
              landNow.energyFilled = false;
              landNow.powering = false;
              landNow.powerStill = false;
              landNow.powerHeld = 0;
              energyFillRef.current = 0;
              setEnergyFill(0);
              medShadeRef.current = 0;
              setMedShade(0);
              if (landNow.pendingWar) {
                landNow.intro = "alert";
                landNow.alertT = 0;
                landNow.alertPulse = -1;
                setMedHide(true);
              } else {
                setMedHide(false);
              }
              if (landNow.sanctHold) {
                const held = landNow.sanctHold;
                landNow.sanctHold = "";
                const name = held === "ice" ? "Ice" : held === "ki" ? "Ki" : held === "lightning" ? "Lightning" : "Fire";
                const line = `${name} is ready, but this sanctuary has already given its power. Another world's seat can grant it.`;
                const weather = landNow.weatherNote || "";
                landNow.weatherNote = "";
                if (landNow.pendingWar) landNow.afterNote = weather ? `${line} ${weather}` : line;
                else showHint(weather ? `${line} ${weather}` : line);
              } else if (landNow.kiStars) {
                landNow.kiStars = false;
                const line = landNow.starArt === "lightning"
                  ? "Lightning needs twenty-seven thousand years, and a world of three stars or higher."
                  : "Ki needs sixteen thousand two hundred years, and a world of three stars or higher.";
                const weather = landNow.weatherNote || "";
                landNow.weatherNote = "";
                if (landNow.pendingWar) landNow.afterNote = weather ? `${line} ${weather}` : line;
                else showHint(weather ? `${line} ${weather}` : line);
              } else if (landNow.weatherNote) {
                if (landNow.pendingWar) landNow.afterNote = landNow.weatherNote;
                else showHint(landNow.weatherNote);
                landNow.weatherNote = "";
              }
            }
          }
          if (landNow.riteClear) {
            landNow.riteClear = false;
            landNow.med = 0;
            landNow.posing = false;
            landNow.hp = 1;
            landNow.energy = 0;
            landNow.energyFilled = false;
            landNow.powering = false;
            landNow.powerStill = false;
            landNow.powerHeld = 0;
            energyFillRef.current = 0;
            setEnergyFill(0);
            medShadeRef.current = 0;
            setMedShade(0);
            const scripted = !!landNow.scriptFire;
            landNow.scriptFire = false;
            landNow.intro = "power";
            landNow.powerT = 0;
            setMedHide(true);
            const gained = Array.isArray(landNow.riteList) ? landNow.riteList : [];
            landNow.riteList = [];
            const art = landNow.riteArt || landNow.art;
            if (simRef.current) {
              simRef.current.art = landNow.art || art;
              simRef.current.arts = landNow.arts || ["push"];
              simRef.current.sanctMed = landNow.sanctMed || 0;
              simRef.current.sanctGifts = sanctGiftSnapshot();
            }
            const slot = art === "ki" ? 1 : art === "fire" ? 2 : art === "ice" ? 3 : art === "lightning" ? 4 : 0;
            wheelSlotRef.current = slot;
            setWheelSlot(slot);
            if (!scripted && gained.indexOf("lightning") >= 0) showHint("Twenty-seven thousand years in the sanctuary. Lightning is unlocked. Open Energy to change.");
            else if (!scripted && gained.indexOf("ice") >= 0 && gained.indexOf("fire") >= 0) showHint("Fire and Ice are unlocked. Ice took ten thousand eight hundred years. Open Energy to change.");
            else if (!scripted && gained.indexOf("ki") >= 0) showHint("Sixteen thousand two hundred years in the sanctuary. Ki is unlocked. Open Energy to change.");
            else if (!scripted && gained.indexOf("ice") >= 0) showHint("Ten thousand eight hundred years in the sanctuary. Ice is unlocked. Open Energy to change.");
            else if (!scripted && art === "fire") showHint("Ten thousand years in the sanctuary. Fire is unlocked. Open Energy to change.");
            else if (scripted) landNow.afterNote = landNow.weatherNote ? `Fire is yours. ${landNow.weatherNote}` : "Fire is yours.";
            else if (landNow.weatherNote) showHint(landNow.weatherNote);
            landNow.weatherNote = "";
            say("At last, a new power");
          }
          if (landNow.warEnd) {
            const kind = landNow.warEnd;
            landNow.warEnd = "";
            endPlanetWar(sim, landNow.place, kind === "hero");
            const world = sim.bodies.find((b) => b.kind === "planet" && !b.dead && b.name === landNow.place);
            if (world) {
              shiftProminence(sim, 0.5, world);
              landNow.prominence = world.prominence || 0;
              sim.prominence = landNow.prominence;
            }
            if (kind === "hero") showHint("The Marshal has fallen. This world names you a hero.");
            else showHint("The invaders break. This world is too wounded to call you a hero.");
            landNow.savedT = 0.001;
            record(kind === "hero" ? `${landNow.place} names you a hero.` : `${landNow.place} survives the Vant, but not as your admirers.`);
          }
          if (sim) bindWar(landNow, warFor(sim, landNow.place));
          if (landNow.intro === "years" && landNow.med >= 3) {
            landNow.laterT = (landNow.laterT || 0) + frameDt;
            const full = "2160 Years Later";
            const n = Math.min(full.length, Math.floor(landNow.laterT / 0.075));
            const alpha = Math.min(1, landNow.laterT / 0.35);
            pushBanner(full.slice(0, n), alpha, false);
            if (landNow.laterT > 2.7) {
              landNow.intro = "rite";
              landNow.laterT = 0;
              pushBanner("", 0, false);
            }
          } else if (landNow.intro === "power") {
            landNow.powerT = (landNow.powerT || 0) + frameDt;
            const full = "New Power Unlocked.";
            const t = landNow.powerT;
            const fadeIn = 0.42;
            const hold = 1.65;
            const fadeOut = 0.4;
            const n = Math.min(full.length, Math.max(1, Math.floor(t / 0.042)));
            let alpha = 1;
            if (t < fadeIn) alpha = t / fadeIn;
            else if (t > fadeIn + hold) alpha = Math.max(0, 1 - (t - fadeIn - hold) / fadeOut);
            pushBanner(full.slice(0, n), alpha, false, true);
            if (t > fadeIn + hold + fadeOut) {
              pushBanner("", 0, false, true);
              if (landNow.pendingWar) {
                landNow.intro = "alert";
                landNow.alertT = 0;
                landNow.alertPulse = -1;
                setMedHide(true);
              } else {
                landNow.intro = "";
                setMedHide(false);
              }
            }
          } else if (landNow.intro === "alert") {
            landNow.alertT = (landNow.alertT || 0) + frameDt;
            const pulse = 1.2;
            const pulseIndex = Math.floor(landNow.alertT / pulse);
            if (pulseIndex >= 3) {
              landNow.intro = "";
              landNow.alertT = 0;
              landNow.alertPulse = -1;
              landNow.pendingWar = false;
              pushBanner("", 0, false);
              setMedHide(false);
              if (landNow.afterLine) {
                say(landNow.afterLine);
                landNow.afterLine = "";
              }
              if (landNow.afterNote) {
                showHint(invasionBrief(landNow.afterNote));
                landNow.afterNote = "";
              } else {
                showHint(invasionBrief("Invasion alert."));
              }
              const war = sim ? warFor(sim, landNow.place) : null;
              record(`${landNow.place || "The world"} is invaded by the Vant${war?.godTitle ? `. ${war.godTitle} walks with them` : ""}.`);
              if (sim) bindWar(landNow, warFor(sim, landNow.place));
            } else {
              if ((landNow.alertPulse ?? -1) !== pulseIndex) {
                landNow.alertPulse = pulseIndex;
                ensureAudio().play("invasion");
              }
              const u = (landNow.alertT % pulse) / pulse;
              const alpha = (u < 0.32 ? u / 0.32 : u > 0.72 ? (1 - u) / 0.28 : 1) * 0.82;
              pushBanner("INVASION ALERT", alpha, true);
            }
          } else if ((landNow.savedT || 0) > 0) {
            landNow.savedT += frameDt;
            const full = "INVASION STOPPED";
            const t = landNow.savedT;
            const fadeIn = 0.28;
            const hold = 1.85;
            const fadeOut = 0.5;
            let alpha = 1;
            if (t < fadeIn) alpha = t / fadeIn;
            else if (t > fadeIn + hold) alpha = Math.max(0, 1 - (t - fadeIn - hold) / fadeOut);
            pushBanner(full, alpha, false, true);
            if (t > fadeIn + hold + fadeOut) {
              landNow.savedT = 0;
              pushBanner("", 0, false, true);
            }
          } else if (bannerRef.current) {
            pushBanner("", 0, false);
          }
          if ((landNow.hp || 0) <= 0 && !wakeRef.current && !(landNow.duel && landNow.duel.on)) {
            wakeRef.current = true;
            wakePhase.current = "out";
            wakeAt.current = performance.now();
            landNow.downed = true;
            landNow.dropT = 0;
            landNow.hp = 0;
            landNow.posing = false;
            landNow.med = 0;
            landNow.powering = false;
            landNow.powerStill = false;
            landNow.powerHeld = 0;
            landNow.charge = 0;
            landNow.dropping = false;
            landNow.stance = 0;
            landNow.strike = false;
            landNow.charging = false;
            landNow.attackT = 0;
            if (landNow.war && landNow.place) {
              const fleet = raiseInvasionFleet(sim, landNow.place, invadeGodLives(landNow));
              if (fleet) {
                landNow.fleetLeft = true;
                landNow.fleetKind = fleet;
              }
            }
            setUiDrop(true);
            wakeShown.current = 0;
            setWakeShade(0);
            chargeDownRef.current = false;
            attackDownRef.current = false;
            releaseDownRef.current = false;
            absorbDownRef.current = false;
            arkHoldRef.current = false;
            joyRef.current = { ax: 0, ay: 0 };
          }
        } else if (modeNow === "menu") {
          if (landClipActive()) endLandClip();
          accRef.current = 0;
        } else {
        accRef.current += frameDt;
        let steps = 0;
        let edgeLeft = releaseEdge;
        let absorbLeft = absorbEdge;
        let absorbChainLeft = absorbChain;
        let flareLeft = flareEdge;
        while (accRef.current >= STEP && steps < 5) {
          for (const b of sim.bodies) {
            b.px = b.x;
            b.py = b.y;
          }
          let input: Input;
          if (modeNow === "play" && (riteRef.current || wakeRef.current || veilRef.current.on)) {
            input = { ax: 0, ay: 0, releaseEdge: false, absorbEdge: false, flareEdge: false, pick: null };
          } else if (modeNow === "play") {
            const axes = readAxes();
            input = {
              ax: axes.ax,
              ay: axes.ay,
              releaseEdge: edgeLeft,
              releasePower: edgeLeft ? releasePowerRef.current : 1,
              absorbEdge: absorbLeft,
              absorbChain: absorbChainLeft,
              flareEdge: flareLeft,
              pick: pickRef.current,
            };
            pickRef.current = null;
          } else {
            input = { ax: 0, ay: 0, releaseEdge: false, absorbEdge: false, flareEdge: false, pick: null };
          }
          sim.viewW = w;
          sim.viewH = h;
          const events = stepSim(sim, STEP, input);
          if (modeNow === "play") onEvents(events);
          accRef.current -= STEP;
          steps++;
          edgeLeft = false;
          absorbLeft = false;
          absorbChainLeft = false;
          flareLeft = false;
        }
        if (flareEdge && steps > 0 && !veilRef.current.on && !riteRef.current && !wakeRef.current) {
          flareLiveRef.current = true;
          flareDownRef.current = false;
        }
        if (accRef.current > STEP * 2) accRef.current = 0;
        }
      } else {
        accRef.current = 0;
      }

      if (!(landRef.current.on && modeNow === "play" && landRef.current.fireBeam && (landRef.current.firing || 0) > 0)) {
        audioRef.current?.setFlame(0);
      }

      if (wakeRef.current) {
        const phase = wakePhase.current;
        const elapsed = performance.now() - wakeAt.current;
        if (phase === "out") {
          const u = Math.min(1, elapsed / 2800);
          if (u >= 1 || Math.abs(u - wakeShown.current) > 0.04) {
            wakeShown.current = u;
            setWakeShade(u);
          }
          if (u >= 1) {
            const fallen = landRef.current;
            fallen.on = false;
            fallen.downed = false;
            fallen.hp = 1;
            fallen.posing = false;
            fallen.med = 0;
            const live = simRef.current;
            if (live) {
              live.selectedId = -1;
              setSelectedId(-1);
            }
            setLanded(false);
            setLandName("");
            setLeaveAsk(false);
            setMedAsk(null);
            setMedHide(false);
            setMedShade(0);
            setLootAsk(null);
            setWheelOpen(false);
            wheelRef.current = false;
            setOne("live");
            setArmDown(true);
            setUiIn(false);
            wakePhase.current = "sky";
            wakeAt.current = performance.now();
            wakeShown.current = 1;
            setWakeShade(1);
          }
        } else if (phase === "sky") {
          const u = Math.min(1, elapsed / 2800);
          const shade = 1 - u;
          if (u >= 1 || Math.abs(shade - wakeShown.current) > 0.04) {
            wakeShown.current = shade;
            setWakeShade(shade);
          }
          if (u >= 1) {
            wakeShown.current = 0;
            setWakeShade(0);
            setUiIn(false);
            setUiDrop(false);
            say("What happened…");
            wakePhase.current = "hand";
            wakeAt.current = performance.now();
          }
        } else if (phase === "hand" && elapsed > 1100) {
          setArmDown(false);
          const live = simRef.current;
          if (live) {
            const star = starOf(live);
            live.selectedId = star.id;
            setSelectedId(star.id);
          }
          armSelectRing();
          wakePhase.current = "ring";
          wakeAt.current = performance.now();
        } else if (phase === "ring" && elapsed > 600) {
          setUiIn(true);
          if (landRef.current.fleetLeft) {
            const kind = landRef.current.fleetKind;
            landRef.current.fleetLeft = false;
            landRef.current.fleetKind = "";
            showHint(kind === "super"
              ? "You fell while a god was invading. A super enemy system is attacking yours."
              : "You fell during an invasion. A Vant star is attacking your system.");
          }
          wakePhase.current = "";
          wakeRef.current = false;
        }
      }

      if (w > 2 && h > 2) {
        try {
        const live = simRef.current ?? sim;
        if (modeNow === "menu") {
          paint.fillStyle = "#000";
          paint.fillRect(0, 0, w, h);
        } else if (landRef.current.on) {
          renderLand(paint, w, h, landRef.current);
        } else if (modeNow === "paused") {
          if ((live.ascend || 0) > 0) live.ascend = Math.max(0, live.ascend - frameDt);
          const view = dioramaRef.current;
          view.time += frameDt;
          view.dock = w > h && h <= 520 ? "side" : "bottom";
          const sun = live.bodies.find((b) => b.kind === "star" && !b.dead);
          if (sun) {
            sun.spin = 0.5 * (1 + massReadout(live.mass).layer);
            sun.angle += sun.spin * frameDt;
          }
          for (const b of live.bodies) {
            if (b.dead) continue;
            if (b.kind === "planet") {
              const dir = b.spin < 0 ? -1 : 1;
              b.angle += Math.max(0.75, Math.abs(b.spin)) * dir * frameDt;
            } else if (b.kind === "asteroid") {
              const dir = b.spin < 0 ? -1 : 1;
              b.angle += Math.max(0.7, Math.abs(b.spin)) * dir * frameDt;
            }
          }
          hitsRef.current = renderDiorama(paint, live, w, h, view);
        } else {
          const alpha = STEP === 0 ? 1 : Math.min(1, accRef.current / STEP);
          const shown = simRef.current ?? sim;
          renderFrame(paint, shown, w, h, alpha, frameDt);
        }
        } catch (err) {
          console.error(err);
        }
        presentWorld(view, w, h);
      }

      hudClock.current += frameDt;
      chargeClock.current += frameDt;
      if (chargeClock.current > 0.05) {
        chargeClock.current = 0;
        const held = releaseDownRef.current ? Math.min(1, releaseAccRef.current / 2) : 0;
        setReleaseHold((prev) => (Math.abs(prev - held) > 0.02 ? held : prev));
      }
      if (hudClock.current > 0.12 && simRef.current) {
        hudClock.current = 0;
        healRef.current();
        const snap = snapshotHud(simRef.current);
        unlockWatchRef.current(null, snap);
        if (modeRef.current === "play" && snap.score > bestRef.current) {
          bestRef.current = snap.score;
          setBest(snap.score);
          try {
            localStorage.setItem(BEST_KEY, String(snap.score));
          } catch {
            /* ignore */
          }
        }
        setHud((prev) =>
          prev.score === snap.score &&
          prev.integrity === snap.integrity &&
          prev.maxIntegrity === snap.maxIntegrity &&
          prev.captives === snap.captives &&
          prev.release === snap.release &&
          prev.absorb === snap.absorb &&
          prev.lifeLine === snap.lifeLine &&
          prev.siegeLine === snap.siegeLine &&
          Math.abs(prev.siegeFill - snap.siegeFill) < 0.02 &&
          prev.massLayer === snap.massLayer &&
          prev.massFill === snap.massFill &&
          prev.massWarn === snap.massWarn &&
          prev.massName === snap.massName &&
          Math.abs(prev.systemMass - snap.systemMass) < 0.5 &&
          Math.abs(prev.mindFill - snap.mindFill) < 0.01 &&
          prev.mindStars === snap.mindStars &&
          prev.canWarp === snap.canWarp &&
          prev.warpReady === snap.warpReady &&
          prev.warpCharging === snap.warpCharging &&
          prev.flareReady === snap.flareReady &&
          prev.gammaReady === snap.gammaReady &&
          prev.gammaOn === snap.gammaOn &&
          Math.ceil(prev.flareCool) === Math.ceil(snap.flareCool) &&
          Math.abs(prev.flareFill - snap.flareFill) < 0.004 &&
          Math.floor(prev.years * 10) === Math.floor(snap.years * 10) &&
          prev.place === snap.place &&
          prev.holeNear === snap.holeNear &&
          prev.sealing === snap.sealing &&
          prev.enemySeen === snap.enemySeen &&
          prev.superNear === snap.superNear &&
          Math.round(prev.gold * 100) === Math.round(snap.gold * 100) &&
          Math.round(prev.gems) === Math.round(snap.gems) &&
          Math.round(prev.he3) === Math.round(snap.he3) &&
          Math.round(prev.mana * 100) === Math.round(snap.mana * 100) &&
          Math.abs((prev.prominence || 0) - snap.prominence) < 0.004 &&
          prev.focusId === snap.focusId &&
          prev.shieldShow === snap.shieldShow &&
          Math.abs(prev.shieldFill - snap.shieldFill) < 0.01 &&
          prev.ending === snap.ending
            ? prev
            : {
                score: snap.score,
                integrity: snap.integrity,
                maxIntegrity: snap.maxIntegrity,
                captives: snap.captives,
                release: snap.release,
                releaseKind: snap.releaseKind,
                absorb: snap.absorb,
                lifeLine: snap.lifeLine,
                siegeLine: snap.siegeLine,
                siegeFill: snap.siegeFill,
                massLayer: snap.massLayer,
                massFill: snap.massFill,
                massWarn: snap.massWarn,
                massName: snap.massName,
                systemMass: snap.systemMass,
                mindFill: snap.mindFill,
                mindStars: snap.mindStars,
                canWarp: snap.canWarp,
                warpReady: snap.warpReady,
                warpCharging: snap.warpCharging,
                flareCool: snap.flareCool,
                flareFill: snap.flareFill,
                flareReady: snap.flareReady,
                gammaReady: snap.gammaReady,
                gammaOn: snap.gammaOn,
                focusId: snap.focusId,
                focusKind: snap.focusKind,
                focusName: snap.focusName,
                years: snap.years,
                place: snap.place,
                holeNear: snap.holeNear,
                sealing: snap.sealing,
                enemySeen: snap.enemySeen,
                superNear: snap.superNear,
                gold: snap.gold,
                gems: snap.gems,
                he3: snap.he3,
                mana: snap.mana,
                prominence: snap.prominence,
                shieldShow: snap.shieldShow,
                shieldFill: snap.shieldFill,
                ending: snap.ending,
              },
        );
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      viewObserver?.disconnect();
      window.removeEventListener("pointerdown", kickScore, { capture: true });
      window.removeEventListener("touchstart", kickScore, { capture: true });
      window.removeEventListener("keydown", down, true);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onViewport);
      window.visualViewport?.removeEventListener("resize", onViewport);
      window.visualViewport?.removeEventListener("scroll", onViewport);
      window.removeEventListener("focus", onViewport);
      if (qa) delete window.__controlsTest;
    };
    // The loop closes over stable refs. Mode changes go through modeRef.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pressSave() {
    if (signedIn) setAccount("save");
    else {
      setAccountIntent("save");
      setAccount("login");
    }
  }

  function pressLoad() {
    if (signedIn) setAccount("load");
    else {
      setAccountIntent("load");
      setAccount("login");
    }
  }

  function flingLand(kind: LootKind, amount: number, nx: number, ny: number) {
    const board = boardRef.current?.getBoundingClientRect();
    const view = canvasRef.current?.getBoundingClientRect();
    const land = landRef.current;
    if (!board || !view || view.width < 2) return false;
    const spot = landScreen(land, view.width, view.height, nx, ny);
    const sx = view.left + spot.x - board.left;
    const sy = view.top + spot.y - board.top;
    const icon = (kind === "manna" ? manaRef.current : oreRefs.current[kind])?.getBoundingClientRect();
    const tx = icon ? icon.left + icon.width / 2 - board.left : board.width - 22;
    const ty = icon ? icon.top + icon.height / 2 - board.top : 28;
    const id = moteSeq.current++;
    setMotes((list) => [...list.slice(-16), { id, kind, amount, x: sx, y: sy, tx, ty, land: true }]);
    return true;
  }

  function grabLoot() {
    const sim = simRef.current;
    const found = lootRef.current;
    if (!found || found.kind === "ark") return;
    const gained = takeLoot(landRef.current, found.id);
    if (found.name === "fruit") {
      if (gained < 0) {
        ensureAudio().play("coins", 0.6);
        showHint(found.kind === "basket" ? "The offering is sweet. Energy returns." : "The fruit is sweet. You feel steadier.");
      }
    } else if (sim && gained > 0) {
      const manna = found.purse === "manna" || found.kind === "manna";
      if (manna) sim.mana = (sim.mana || 0) + gained;
      else sim.gold += gained;
      const spot = lootPoint(landRef.current, found.id);
      if (!flingLand(manna ? "manna" : "gold", gained, spot.x, spot.y)) ensureAudio().play(manna ? "upgrade" : "gold-loot", 0.6);
      showHint(manna ? `+${gained} manna.` : `+${gained} gold from the ${found.name}.`);
    }
    lootIdRef.current = "";
    setLootAsk(null);
  }

  function pressSeal() {
    const sim = simRef.current;
    if (!sim || !sealHole(sim)) return;
    const audio = ensureAudio();
    audio.unlock();
    audio.play("seal-shut");
    sim.sealPlayed = true;
    if (sim.sealMaw) {
      say("GOOD RIDDANCE");
      record("GOOD RIDDANCE", true);
    }
    armSealFilm();
    setSealPose("open");
    window.clearTimeout(sealTimer.current);
    sealTimer.current = window.setTimeout(() => setSealPose((pose) => pose === "open" ? "both" : pose), 450);
  }

  function pressWarp() {
    const sim = simRef.current;
    if (!sim) return;
    const audio = ensureAudio();
    audio.unlock();
    if (!warpUniverse(sim)) return;
    armWarpFilm();
    audio.play("beam");
    showHint("Warp is charging.");
  }

  function pressHole() {
    if (hud.gammaReady) {
      setPress((p) => ({ ...p, flare: p.flare + 1 }));
      ensureAudio().unlock();
      askGamma();
      return;
    }
    if (!hud.flareReady) {
      showHint(hud.massName === "Brown Dwarf" || hud.massName === "Yellow Star" ? "Black Hole needs a Brilliant Star or hotter." : "Black Hole is not ready yet.");
      return;
    }
    setPress((p) => ({ ...p, flare: p.flare + 1 }));
    ensureAudio().unlock();
    askFlare();
  }

  function pickArt(index: number) {
    const ids = ["push", "ki", "fire", "ice", "lightning"];
    const id = ids[index];
    if (!id) return;
    const land = landRef.current;
    if ((land.arts || ["push"]).indexOf(id) < 0) return;
    wheelSlotRef.current = index;
    setWheelSlot(index);
    if (chooseArt(land, id) && simRef.current) simRef.current.art = id;
    wheelRef.current = false;
    setWheelOpen(false);
  }

  bindRef.current = {
    down(e) {
      if (fieldFocused()) return false;
      if (e.repeat && e.code !== "ArrowLeft" && e.code !== "ArrowRight") return false;
      if (e.code === "Escape") {
        if (mapOpen) { setMapOpen(false); return true; }
        if (mixOpen) { setMixOpen(false); return true; }
        if (wheelOpen) { wheelRef.current = false; setWheelOpen(false); return true; }
        if (hintsOpen) { setHintsOpen(false); return true; }
        if (guideOpen) { setGuideOpen(false); return true; }
        if (logOpen) { closeLog(); return true; }
        if (oneAskRef.current) { oneAskRef.current.no(); return true; }
        if (oneOpen) { closeOne(); return true; }
        if (evolveOpen) { closeEvolve(); return true; }
        if (manageOpen) { setManageOpen(false); return true; }
        if (forgeOpen) { setForgeOpen(false); return true; }
        if (affinityOpen) { setAffinityOpen(false); return true; }
        if (mintOpen) { closeMint(); return true; }
        if (tradeOpen) { closeTrade(); return true; }
        if (bankOpen) { closeBank(); return true; }
        if (leaveAsk) { setLeaveAsk(false); return true; }
        if (medAsk) { setMedAsk(null); return true; }
        if (stayAsk) { pickStay(false); return true; }
        if (duelAsk) { pickDuel("no"); return true; }
        if (tradeAsk && !tradeOpen) {
          landRef.current.tradePrompt = "";
          landRef.current.tradeCd = 8;
          tradeAskRef.current = false;
          setTradeAsk(false);
          return true;
        }
        if (bankAsk && !bankOpen) {
          landRef.current.bankPrompt = "";
          landRef.current.bankCd = 8;
          bankAskRef.current = false;
          setBankAsk(false);
          return true;
        }
        return false;
      }
      if (oneAskRef.current) {
        if (e.code === "KeyY" || e.code === "Enter") { oneAskRef.current.yes(); return true; }
        if (e.code === "KeyN") { oneAskRef.current.no(); return true; }
        return true;
      }
      if (leaveAsk) {
        if (e.code === "KeyY" || e.code === "Enter") { beginVeil(() => departWorld()); return true; }
        if (e.code === "KeyN") { setLeaveAsk(false); return true; }
        return true;
      }
      if (medAsk === "ask") {
        if (e.code === "KeyY" || e.code === "Enter") {
          const sim = simRef.current;
          const land = landRef.current;
          const seen = !!(sim && (sim.firstMed || (sim.sanctMed || 0) > 0 || (land.sanctMed || 0) > 0));
          if (!seen) startMeditation(2160, true);
          else setMedAsk("count");
          return true;
        }
        if (e.code === "KeyN") { setMedAsk(null); return true; }
        return true;
      }
      if (medAsk === "count") {
        const cap = medCapOf(simRef.current);
        if (e.code === "ArrowLeft" || e.code === "ArrowDown") { setMedCount((n) => Math.max(100, n - 10)); return true; }
        if (e.code === "ArrowRight" || e.code === "ArrowUp") { setMedCount((n) => Math.min(cap, n + 10)); return true; }
        if (e.code === "Enter" || e.code === "KeyY") { startMeditation(Math.max(100, Math.min(cap, medCount)), false); return true; }
        return true;
      }
      if (tradeAsk && !tradeOpen) {
        if (e.code === "KeyY" || e.code === "Enter") {
          landRef.current.tradePrompt = "";
          landRef.current.tradeCd = 8;
          tradeAskRef.current = false;
          setTradeAsk(false);
          tradeHeld.current = modeRef.current === "play";
          if (tradeHeld.current) setModeBoth("paused");
          setTradeOpen(true);
          return true;
        }
        if (e.code === "KeyN") {
          landRef.current.tradePrompt = "";
          landRef.current.tradeCd = 8;
          tradeAskRef.current = false;
          setTradeAsk(false);
          return true;
        }
        return true;
      }
      if (bankAsk && !bankOpen) {
        if (e.code === "KeyY" || e.code === "Enter") {
          landRef.current.bankPrompt = "";
          landRef.current.bankCd = 8;
          bankAskRef.current = false;
          setBankAsk(false);
          bankHeld.current = modeRef.current === "play";
          if (bankHeld.current) setModeBoth("paused");
          setBankOpen(true);
          return true;
        }
        if (e.code === "KeyN") {
          landRef.current.bankPrompt = "";
          landRef.current.bankCd = 8;
          bankAskRef.current = false;
          setBankAsk(false);
          return true;
        }
        return true;
      }
      if (stayAsk) {
        if (e.code === "KeyY" || e.code === "Enter") { pickStay(true); return true; }
        if (e.code === "KeyN") { pickStay(false); return true; }
        return true;
      }
      if (duelAsk) {
        if (duelAsk === "who") {
          if (e.code === "Digit1" || e.code === "KeyM") { pickDuel("master"); return true; }
          if (e.code === "Digit2" || e.code === "KeyS") { pickDuel("student"); return true; }
          if (e.code === "Digit3" || e.code === "KeyP") { if (duelMeta.pupil) pickDuel("pupil"); return true; }
          if (e.code === "KeyN") { pickDuel("no"); return true; }
          return true;
        }
        if (e.code === "KeyY" || e.code === "Enter") { pickDuel("yes"); return true; }
        if (e.code === "KeyN") { pickDuel("no"); return true; }
        return true;
      }
      if (flareAsk || gammaAsk) {
        if (e.code === "KeyY" || e.code === "Enter") {
          if (gammaAsk) answerGamma(true);
          else answerFlare(true);
          return true;
        }
        if (e.code === "KeyN") {
          if (gammaAsk) answerGamma(false);
          else answerFlare(false);
          return true;
        }
      }
      if (manageOpen && !evolveOpen && e.code === "KeyU") {
        const sim = simRef.current;
        const ids = [sim?.selectedId, selectedId, dioramaRef.current.frameId];
        let planetId = -1;
        let starId = -1;
        if (sim) {
          for (const id of ids) {
            if (typeof id !== "number" || id < 0) continue;
            const body = sim.bodies.find((b) => b.id === id && !b.dead);
            if (!body) continue;
            if (planetId < 0 && body.kind === "planet" && body.team === 0) planetId = body.id;
            if (starId < 0 && body.kind === "star") starId = body.id;
          }
        }
        const evolveIdNow = planetId >= 0 ? planetId : starId;
        if (evolveIdNow >= 0) openEvolve(evolveIdNow);
        return true;
      }
      if (uiLock.current) return false;
      if (wheelOpen && landed) {
        if (e.code === "Digit1") { pickArt(0); return true; }
        if (e.code === "Digit2") { pickArt(1); return true; }
        if (e.code === "Digit3") { pickArt(2); return true; }
        if (e.code === "Digit4") { pickArt(3); return true; }
        if (e.code === "Digit5") { pickArt(4); return true; }
      }
      const mode = modeRef.current;
      const onLand = landRef.current.on;
      if (mode === "menu") {
        if (e.code === "Enter") { beginPlay(); return true; }
        if (e.code === "KeyL") { pressLoad(); return true; }
        return false;
      }
      if (e.code === "Digit1") { setOreOpen((cur) => (cur === "gold" ? null : "gold")); return true; }
      if (e.code === "Digit2") { setOreOpen((cur) => (cur === "gem" ? null : "gem")); return true; }
      if (e.code === "Digit3") { setOreOpen((cur) => (cur === "he3" ? null : "he3")); return true; }
      if (e.code === "Digit4") { setOreOpen((cur) => (cur === "manna" ? null : "manna")); return true; }
      if (e.code === "KeyJ") { openLog(); return true; }
      if (e.code === "KeyK") { pressSave(); return true; }
      if (mode === "play" && onLand) {
        if (e.code === "KeyQ") {
          chargeDownRef.current = true;
          chargeAtRef.current = performance.now();
          const keys = keysRef.current;
          const keyed = keys.has("KeyA") || keys.has("KeyD") || keys.has("KeyW") || keys.has("KeyS") || keys.has("ArrowLeft") || keys.has("ArrowRight") || keys.has("ArrowUp") || keys.has("ArrowDown");
          dashRef.current = keyed || Math.hypot(joyRef.current.ax || 0, joyRef.current.ay || 0) > 0.16;
          e.preventDefault();
          return true;
        }
        if (e.code === "KeyR") {
          const loot = lootRef.current;
          if (loot?.kind === "ark") {
            arkHoldRef.current = true;
            ensureAudio().unlock();
          } else if (loot) grabLoot();
          e.preventDefault();
          return true;
        }
        if (e.code === "KeyL") { setLeaveAsk(true); return true; }
        if (e.code === "KeyO") { openOne(); return true; }
      }
      if (mode === "play" && !onLand) {
        if (e.code === "KeyV" && hud.canWarp && hud.warpReady) { pressWarp(); return true; }
        if (e.code === "Enter" && hud.focusKind === "planet") {
          const body = simRef.current?.bodies.find((b) => b.id === hud.focusId && !b.dead && b.kind === "planet");
          if (body) requestLand(body);
          return true;
        }
        if (e.code === "KeyU") {
          const sim = simRef.current;
          const focus = sim?.bodies.find((b) => b.id === sim.selectedId && !b.dead);
          const star = sim ? starOf(sim) : null;
          const id = focus && focus.kind === "planet" && focus.team === 0 ? focus.id : star?.id ?? -1;
          if (id >= 0) openEvolve(id);
          return true;
        }
        if (e.code === "KeyB") {
          if (hud.holeNear && !hud.sealing) pressSeal();
          else pressHole();
          return true;
        }
        if (e.code === "KeyC" && offCenter) { centerScreen(); return true; }
      }
      if (mode === "paused") {
        if (e.code === "KeyG") { setGuideOpen(true); return true; }
        if (e.code === "KeyN") { setManageOpen(true); return true; }
        if (e.code === "KeyU") {
          const sim = simRef.current;
          const body = sim?.bodies.find((b) => b.id === selectedId && !b.dead);
          if (body && (body.kind === "star" || (body.kind === "planet" && body.team === 0))) openEvolve(body.id);
          return true;
        }
        if (e.code === "KeyA" && onLand) { setAffinityOpen(true); return true; }
        if (e.code === "KeyO" && onLand) { openOne(); return true; }
        if (e.code === "KeyC" && !onLand) { setForgeOpen(true); return true; }
      }
      return false;
    },
    up(e) {
      if (e.code === "KeyR") arkHoldRef.current = false;
      if (e.code === "KeyQ") {
        const held = performance.now() - chargeAtRef.current;
        const land = landRef.current;
        const dashing = dashRef.current || !!land.burst;
        dashRef.current = false;
        const charged = !!(land.powering || (land.charge || 0) >= 0.18);
        chargeDownRef.current = false;
        if (!land.on || modeRef.current !== "play") return;
        if (dashing || charged || held >= 280) return;
        const next = !wheelRef.current;
        wheelRef.current = next;
        setWheelOpen(next);
        if (next) {
          const art = land.art || "push";
          const idx = art === "ki" ? 1 : art === "fire" ? 2 : art === "ice" ? 3 : art === "lightning" ? 4 : 0;
          wheelSlotRef.current = idx;
          setWheelSlot(idx);
        }
      }
    },
  };

  return (
    <div
      ref={shellRef}
      className={
        (look === "pixel" ? "pixel-skin " : "") +
        "fixed inset-x-0 top-0 h-dvh touch-none overflow-hidden bg-bg text-fg [&>*:not(canvas):not(.px-svg):not(.med-shade):not(.one-mark):not(.unlock-note)]:transition-opacity [&>*:not(canvas):not(.px-svg):not(.med-shade):not(.one-mark):not(.unlock-note)]:duration-500 " +
        (medHide || uiGone
          ? "[&>*:not(canvas):not(.px-svg):not(.med-shade):not(.one-mark):not(.unlock-note)]:pointer-events-none [&>*:not(canvas):not(.px-svg):not(.med-shade):not(.one-mark):not(.unlock-note)]:opacity-0 "
          : "")
      }
    >
      <style>{`@keyframes loot-tick{from{transform:translate(-50%,0);opacity:1}to{transform:translate(-50%,-16px);opacity:0}}@keyframes mana-wash{0%{opacity:0;transform:scale(1.04)}14%{opacity:1}58%{opacity:.78}100%{opacity:0;transform:scale(1)}}.mana-wash{animation:mana-wash 1.35s ease-out forwards}@keyframes mass-pop{0%{transform:scale(1);text-shadow:0 0 0 transparent}20%{transform:scale(1.16);text-shadow:0 0 12px #ffe7a3,0 0 28px #f0a202}100%{transform:scale(1);text-shadow:0 0 0 transparent}}.mass-pop{display:inline-block;transform-origin:left center;animation:mass-pop 1.15s ease-out}`}</style>
      <svg className="px-svg pointer-events-none absolute h-0 w-0" aria-hidden>
        <filter id="mx-pixel" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feFlood x="1" y="1" height="1" width="1" />
          <feComposite width="2" height="2" />
          <feTile result="a" />
          <feComposite in="SourceGraphic" in2="a" operator="in" />
          <feMorphology operator="dilate" radius="1" />
        </filter>
      </svg>
      <canvas
        ref={canvasRef}
        className="world-canvas absolute inset-0 h-full w-full"
        onPointerDown={(e) => {
          if (veilRef.current.on) return;
          if (landRef.current.on) {
            const rect = e.currentTarget.getBoundingClientRect();
            pointersRef.current.set(e.pointerId, {
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
            });
            if (pointersRef.current.size === 1) {
              landTapRef.current = { id: e.pointerId, x: e.clientX - rect.left, y: e.clientY - rect.top };
            } else {
              landTapRef.current = null;
            }
            if (pointersRef.current.size === 2) {
              const [a, b] = [...pointersRef.current.values()];
              const dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
              if (dist > 8) pinchRef.current = { dist, zoom: landRef.current.zoom || 1 };
            }
            return;
          }
          const rect = e.currentTarget.getBoundingClientRect();
          pointersRef.current.set(e.pointerId, {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
          });
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            /* capture is optional; the gesture still tracks the pointers */
          }
          if (pointersRef.current.size === 2) {
            const [a, b] = [...pointersRef.current.values()];
            const dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
            const sim = simRef.current;
            const zoom = modeRef.current === "paused" ? dioramaRef.current.zoom : sim?.zoom ?? 1;
            if (dist > 8) {
              pinchRef.current = { dist, zoom };
              pinchedRef.current = true;
            }
          }
          if (modeRef.current === "paused") {
            const d = dioramaRef.current;
            if (pointersRef.current.size >= 2) {
              if (!pinchRef.current) {
                const [a, b] = [...pointersRef.current.values()];
                const dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
                pinchRef.current = { dist: Math.max(12, dist), zoom: d.zoom };
              }
              if (d.gesture !== "pinch" && d.pose && d.travel < 48) {
                d.yaw = d.pose.yaw;
                d.pitch = d.pose.pitch;
              }
              d.gesture = "pinch";
              d.pinched = true;
              d.moved = true;
              d.pointer = null;
              return;
            }
            if (d.gesture === "pinch") return;
            d.gesture = "orbit";
            d.travel = 0;
            d.pose = { yaw: d.yaw, pitch: d.pitch };
            d.pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: d.yaw, pitch: d.pitch };
            d.moved = false;
            return;
          }
          if (modeRef.current !== "play") return;
        }}
        onPointerMove={(e) => {
          if (veilRef.current.on) return;
          if (landRef.current.on) {
            if (!pointersRef.current.has(e.pointerId)) return;
            const rect = e.currentTarget.getBoundingClientRect();
            pointersRef.current.set(e.pointerId, {
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
            });
            const pinch = pinchRef.current;
            if (!pinch || pointersRef.current.size < 2) return;
            const [a, b] = [...pointersRef.current.values()];
            const dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
            if (dist < 8) return;
            landRef.current.zoom = Math.min(2.15, Math.max(0.62, pinch.zoom * (dist / pinch.dist)));
            return;
          }
          if (!pointersRef.current.has(e.pointerId)) return;
          const rect = e.currentTarget.getBoundingClientRect();
          pointersRef.current.set(e.pointerId, {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
          });
          if (modeRef.current === "paused") {
            const d = dioramaRef.current;
            if (d.gesture === "pinch" || pointersRef.current.size >= 2) {
              d.gesture = "pinch";
              d.pinched = true;
              d.pointer = null;
              if (pointersRef.current.size >= 2 && pinchRef.current) {
                const [a, b] = [...pointersRef.current.values()];
                const dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
                if (dist > 8) {
                  d.zoom = Math.min(5.5, Math.max(0.35, pinchRef.current.zoom * (dist / pinchRef.current.dist)));
                  d.zoomAt = performance.now();
                }
              }
              return;
            }
            const drag = d.pointer;
            if (d.gesture !== "orbit" || !drag || drag.id !== e.pointerId) return;
            if (performance.now() - d.zoomAt < 360) return;
            const dx = e.clientX - drag.x;
            const dy = e.clientY - drag.y;
            d.travel = Math.hypot(dx, dy);
            if (dx * dx + dy * dy > 100) d.moved = true;
            d.yaw = drag.yaw - dx * 0.008;
            d.pitch = drag.pitch + dy * 0.006;
            return;
          }
          const pinch = pinchRef.current;
          const sim = simRef.current;
          if (!pinch || !sim || pointersRef.current.size < 2) return;
          const [a, b] = [...pointersRef.current.values()];
          const dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
          if (dist < 8) return;
          sim.zoom = Math.min(2.5, Math.max(0.1, pinch.zoom * (dist / pinch.dist)));
        }}
        onPointerUp={(e) => {
          if (veilRef.current.on) {
            pointersRef.current.delete(e.pointerId);
            pinchRef.current = null;
            landTapRef.current = null;
            return;
          }
          const tap = landTapRef.current;
          const landOn = landRef.current.on;
          pointersRef.current.delete(e.pointerId);
          if (pointersRef.current.size < 2) pinchRef.current = null;
          if (landOn) {
            if (tap && tap.id === e.pointerId && pointersRef.current.size === 0) {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              if ((x - tap.x) * (x - tap.x) + (y - tap.y) * (y - tap.y) < 18 * 18) {
                pickLandFolk(landRef.current, rect.width, rect.height, x, y);
              }
            }
            landTapRef.current = null;
            return;
          }
          landTapRef.current = null;
          if (modeRef.current === "paused") {
            const d = dioramaRef.current;
            if (d.gesture === "pinch") {
              d.pointer = null;
              if (pointersRef.current.size === 0) {
                d.gesture = "idle";
                d.pinched = false;
                d.pose = null;
                d.travel = 0;
              }
              return;
            }
            if (d.gesture === "orbit" && d.pointer?.id === e.pointerId && !d.moved) {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              let best: { id: number; d: number; r: number } | null = null;
              for (const hit of hitsRef.current) {
                const dd = Math.hypot(hit.x - x, hit.y - y);
                if (dd > hit.r + 10) continue;
                if (!best || dd < best.d - 4 || (Math.abs(dd - best.d) <= 4 && hit.r < best.r)) {
                  best = { id: hit.id, d: dd, r: hit.r };
                }
              }
              const sim = simRef.current;
              const star = sim ? starOf(sim) : null;
              const body = best && sim ? sim.bodies.find((b) => b.id === best.id && !b.dead) : null;
              const next = body && (canZoomBody(body) || isRockIce(body) || isPlayerSiege(body)) ? body : star;
              if (sim && next) {
                d.selected = next.id;
                sim.selectedId = next.id;
                if (canZoomBody(next)) d.frameId = next.id;
                setSelectedId(next.id);
                setDraft(next.name || "");
              }
            }
            if (d.pointer?.id === e.pointerId) d.pointer = null;
            if (pointersRef.current.size === 0) {
              d.gesture = "idle";
              d.pose = null;
              d.travel = 0;
            }
            return;
          }
          if (modeRef.current !== "play") return;
          if (pinchedRef.current) {
            if (pointersRef.current.size === 0) pinchedRef.current = false;
            return;
          }
          const rect = e.currentTarget.getBoundingClientRect();
          const sim = simRef.current;
          if (!sim) return;
          const spot = worldFromScreen(
            sim,
            e.clientX - rect.left,
            e.clientY - rect.top,
            rect.width,
            rect.height,
          );
          pickRef.current = spot;
        }}
        onPointerCancel={(e) => {
          pointersRef.current.delete(e.pointerId);
          if (pointersRef.current.size < 2) pinchRef.current = null;
          if (pointersRef.current.size === 0) {
            pinchedRef.current = false;
            dioramaRef.current.pinched = false;
            dioramaRef.current.gesture = "idle";
            dioramaRef.current.pointer = null;
            dioramaRef.current.pose = null;
            dioramaRef.current.travel = 0;
          }
        }}
        onWheel={(e) => {
          if (!landRef.current.on) return;
          const z = landRef.current.zoom || 1;
          landRef.current.zoom = Math.min(2.15, Math.max(0.62, z * (e.deltaY < 0 ? 1.08 : 0.92)));
        }}
      />
      <div className={mode !== "menu" && (hud.ending === "hole" || hud.gammaOn) ? "hidden" : "vignette pointer-events-none absolute inset-0"} />

      {born && hud.ending !== "hole" && !hud.gammaOn ? (
        <div className={"absolute top-[max(0.75rem,env(safe-area-inset-top))] left-[max(0.75rem,env(safe-area-inset-left))] z-40 flex flex-col items-start gap-1.5 transition-[opacity,transform] duration-700 ease-in " + (uiDrop ? "translate-y-[110vh] duration-[1200ms] " : "") + (uiIn ? "opacity-100" : "pointer-events-none opacity-0")}>
          {mode === "paused" && !flareAsk && !gammaAsk && !leveling ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-unlock="pauseMenu"
                className="relative rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                onClick={() => setGuideOpen(true)}
              >
                Guide
                <KeyHint k="G" />
              </button>
              {landed ? (
                <button
                  type="button"
                  className="relative rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                  onClick={() => setMapOpen(true)}
                >
                  Map
                </button>
              ) : null}
              <button
                type="button"
                data-unlock="pauseMenu"
                className="relative rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                onClick={pressSave}
              >
                Save
                <KeyHint k="K" />
              </button>
              {landed ? (
                <button
                  type="button"
                  data-unlock="leave"
                  className="relative rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                  onClick={() => setLeaveAsk(true)}
                >
                  Leave
                  <KeyHint k="L" />
                </button>
              ) : null}
            </div>
          ) : mode === "play" ? (
            <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="relative rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
              onClick={pressSave}
            >
              Save
              <KeyHint k="K" />
            </button>
            {landed ? (
              <button
                type="button"
                data-unlock="leave"
                className="relative rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                onClick={() => setLeaveAsk(true)}
              >
                Leave
                <KeyHint k="L" />
              </button>
            ) : null}
            </div>
          ) : null}
          {mode === "paused" && !flareAsk && !gammaAsk && !leveling ? (
            <LookSwitch
              look={look}
              onPick={(next) => {
                setArtLook(next);
                setLook(next);
              }}
            />
          ) : null}
          {pcHud ? (
            <span className="pointer-events-none rounded-full bg-black/70 px-2 py-0.5 text-[9px] tracking-[0.14em] text-[#e8c56a] ring-1 ring-[#e8c56a]/50">
              {schemeName(controlScheme)}
            </span>
          ) : null}
        </div>
      ) : null}

      {cue && (mode === "play" || mode === "paused") ? (
        <UnlockCard id={cue} onClose={() => dismissUnlock(false)} />
      ) : null}

      {logOpen ? (
        <div className="side-sheet absolute inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/75 p-3">
          <div className="side-fit flex max-h-[min(78%,100dvh-1.5rem)] w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-[#0c0d12] ring-1 ring-[#e8c56a]/80">
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <h2 className="font-display text-2xl leading-none text-white">Events</h2>
              <button type="button" className="rounded-full px-3 py-1 text-sm text-white ring-1 ring-white/30" onClick={closeLog}>
                Close
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
              {notes.length === 0 ? (
                <p className="text-sm text-white/70">Nothing has happened yet.</p>
              ) : (
                [...notes].reverse().map((note, i) => (
                  <div key={`${note.sol}-${i}`} className="flex items-baseline justify-between gap-3 border-t border-white/10 py-2">
                    <p className={"text-sm leading-snug " + (oneSpoke(note) ? "text-[#e8c56a]" : "text-white")}>{note.text}</p>
                    <p className="shrink-0 tabular-nums text-[11px] text-[#f4e2a8]">{yearLabel(note.sol)} sol</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : null}

      {mapOpen && landed && mode === "paused" ? (
        <LandMap
          zone={String(landRef.current.zone || "town")}
          door={landRef.current.door | 0}
          nx={Number.isFinite(Number(landRef.current.x)) ? Number(landRef.current.x) : 0.5}
          ny={Number.isFinite(Number(landRef.current.y)) ? Number(landRef.current.y) : 0.5}
          place={landName || "This world"}
          onClose={() => setMapOpen(false)}
        />
      ) : null}

      {guideOpen ? (
        <GuideBook
          onHints={() => setHintsOpen(true)}
          onClose={() => {
            setHintsOpen(false);
            setGuideOpen(false);
            if (guideHeld.current) {
              guideHeld.current = false;
              setModeBoth("play");
            }
          }}
        />
      ) : null}

      {hintsOpen ? (
        <HintBook
          ids={acquired}
          live={hintsOn}
          onToggle={() => setHintsLive(!hintsOn)}
          onClose={() => setHintsOpen(false)}
        />
      ) : null}

      {born && mode !== "menu" && hud.ending !== "hole" && !hud.gammaOn && (
        <div ref={boardRef} className={"safe-pad pointer-events-none absolute inset-0 z-20 flex flex-col transition-[opacity,transform] duration-700 ease-in " + (uiDrop ? "translate-y-[110vh] duration-[1200ms] " : "") + (uiIn ? "opacity-100" : "pointer-events-none opacity-0 [&_*]:pointer-events-none")}>
          <header className="pointer-events-auto relative flex items-center justify-between gap-3">
            <div className={"pointer-events-none absolute inset-x-0 z-30 flex justify-center " + (phoneSide ? "top-[1.55rem]" : "top-[4.15rem]")}>
              {landed ? <ProminenceBar value={hud.prominence || 0} /> : null}
            </div>
            {mode === "paused" && !flareAsk && !gammaAsk && !landed ? (
              <div className={"pointer-events-auto absolute inset-x-0 z-40 flex justify-center " + (phoneSide ? "top-[3.2rem]" : "top-[3.45rem]")}>
                <button
                  type="button"
                  data-unlock="pauseMenu"
                  className={
                    "relative rounded-full bg-cover bg-center font-medium tracking-wide text-[#fff6e4] ring-1 ring-[#e8c56a] " +
                    (phoneSide ? "px-2.5 py-1 text-[11px]" : "px-3.5 py-1.5 text-xs")
                  }
                  style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                  onClick={() => setForgeOpen(true)}
                >
                  Create Planet
                  <KeyHint k="C" />
                </button>
              </div>
            ) : null}
            <div className={"pointer-events-none absolute inset-x-0 top-11 z-30 flex flex-col items-center px-14 " + (wide && !phoneSide && !landed ? "" : "hidden")}>
              {mode === "paused" ? (
                <p className="max-w-full text-center font-display text-xl leading-tight tracking-tight text-fg">
                  {nameTick >= 0 ? simRef.current?.bodies[0]?.name || "Sol" : "Sol"}
                </p>
              ) : phoneSide ? null : (
              <div className="text-center">
                <p className="font-display text-lg leading-none text-fg"><span className="tabular-nums">{yearLabel(hud.years)}</span> <span className="text-[0.72em] tracking-[0.08em]">Years</span></p>
              </div>
              )}
              {!phoneSide && !landed && hud.place ? (
                <p data-unlock="place" className="mt-1 text-center text-[10px] uppercase tracking-[0.28em] text-[#b7dcff]">{hud.place}</p>
              ) : null}
            </div>
            {landed && mode === "play" ? (
              <div data-unlock="name" className={"pointer-events-none absolute inset-x-0 top-0 z-30 flex flex-col items-center " + (phoneSide ? "px-28" : "px-16")}>
                {phoneSide ? (
                  <p className="mt-0.5 max-w-full truncate rounded-md bg-black/55 px-2 py-0.5 text-center text-[11px] leading-none text-white">
                    <span className="font-display tracking-wide">{landName || "Planet"}</span>
                    <span className="mx-1 text-white/50">·</span>
                    <span className="tabular-nums text-white/80">{yearLabel(hud.years)} Years</span>
                  </p>
                ) : (
                <>
                <p className="h-4 leading-none" aria-label="MindXOne">
                  <img src="/ui/logo.png?v=1" alt="" className="mx-auto h-full w-auto" />
                </p>
                <p className="mt-1 max-w-full truncate rounded-md bg-black/60 px-3 py-1 text-center font-display text-lg leading-none tracking-wide text-white">
                  {landName || "Planet"}
                </p>
                <p className="mt-1 text-[10px] text-white/80">
                  <span className="tabular-nums">{yearLabel(hud.years)} Years</span>
                  <span className="mx-1">·</span>
                  {hud.score.toLocaleString()}
                </p>
                </>
                )}
              </div>
            ) : !landed ? (
              <div className={"pointer-events-none absolute inset-x-0 top-0 z-30 flex flex-col items-center " + (mode === "paused" ? "px-[7.5rem]" : "px-16")}>
                <p className="h-4 leading-none" aria-label="MindXOne">
                  <img src="/ui/logo.png?v=1" alt="" className="mx-auto h-full w-auto" />
                </p>
                <p className="mt-0.5 max-w-full truncate text-center text-[10px] text-muted">
                  <span className="tabular-nums text-fg">{yearLabel(hud.years)} Years</span>
                  <span className="mx-1 text-border">·</span>
                  {hud.score.toLocaleString()}
                  {hud.place ? <span data-unlock="place" className="text-[#b7dcff]"> · {hud.place}</span> : null}
                </p>
              </div>
            ) : null}
            <div className={"min-w-0 " + (phoneSide && mode === "paused" ? "ml-[12.5rem] max-w-[28%]" : "ml-[4.85rem] max-w-[34%]")}>
              {mode === "paused" ? (
                <p className="invisible font-display text-xl leading-none" aria-hidden>Sol</p>
              ) : (
                <p className="h-3.5" aria-hidden />
              )}
            </div>
            <div className={phoneSide ? "flex items-center gap-1.5" : "flex flex-col items-end gap-1.5"}>
            <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5">
              <div className="relative">
              <button
                type="button"
                data-unlock="pauseMenu"
                className={
                  "grid place-items-center rounded-full " +
                  (phoneSide ? "size-8 " : "size-10 ") +
                  (landed ? "bg-black/60 text-[#fff6e4] ring-1 ring-[#e8c56a]" : "bg-white/5 text-fg")
                }
                aria-label="Volume"
                onClick={() => {
                  ensureAudio().unlock();
                  setMixOpen(true);
                }}
              >
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
              <KeyHint k="M" />
              </div>
              {mode !== "dead" && !leveling && (
                <div className="relative">
                <button
                  type="button"
                  data-unlock="pauseMenu"
                  className={"grid place-items-center overflow-hidden rounded-full bg-cover bg-center text-[#fff6e4] ring-1 ring-[#e8c56a]/70 " + (phoneSide ? "size-8" : "size-10")}
                  style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                  aria-label={mode === "paused" ? "Resume" : "Pause"}
                  onClick={() => {
                    if (flareAsk) return;
                    if (mode === "paused") {
                      setAffinityOpen(false);
                      setOneOpen(false);
                      oneHeld.current = false;
                      setModeBoth("play");
                      return;
                    }
                    pauseTeachRef.current = true;
                    setModeBoth("paused");
                  }}
                >
                  {mode === "paused" ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
                <KeyHint k="P" />
                </div>
              )}
            </div>
            </div>
            {offCenter && mode !== "dead" ? (
              <button
                type="button"
                className="relative rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#fff6e4] ring-1 ring-[#e8c56a]"
                onClick={centerScreen}
              >
                Center
                <KeyHint k="C" />
              </button>
            ) : null}
            </div>
          </header>
          <div
            className={
              "pointer-events-auto absolute z-20 " +
              "flex flex-nowrap items-start " +
              (phoneSide
                ? mode === "paused"
                  ? landed
                    ? "top-[max(0.35rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 gap-1.5"
                    : "top-[max(0.35rem,env(safe-area-inset-top))] right-[min(48vw,23rem)] left-[7.5rem] justify-center gap-1.5"
                  : "top-[2.65rem] right-[max(0.3rem,env(safe-area-inset-right))] flex-col items-end gap-1"
                : mode === "paused"
                  ? landed
                    ? "top-[max(0.4rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 gap-2"
                    : "top-[calc(max(0.75rem,env(safe-area-inset-top))+6.15rem)] left-1/2 -translate-x-1/2 gap-2"
                  : wide
                    ? "top-[calc(env(safe-area-inset-top,0px)+6.1rem)] right-[calc(env(safe-area-inset-right,0px)+0.8rem)] gap-2"
                    : "top-[calc(env(safe-area-inset-top,0px)+7.15rem)] right-[calc(env(safe-area-inset-right,0px)+0.7rem)] flex-col items-end gap-2")
            }
          >
            {(["gold", "gem", "he3"] as const).map((kind) => (
                <OreDock
                  key={kind}
                  kind={kind}
                  open={oreOpen === kind}
                  hang={
                    mode !== "paused" && !wide && !phoneSide
                      ? "side"
                      : kind === "gold" || kind === "gem"
                        ? "down-left"
                        : "down-right"
                  }
                  bare={mode === "paused"}
                  hud={hud}
                  onMint={kind === "gold" ? openMint : undefined}
                  mark={kind === "gold" ? "gold stores" : "stores"}
                  buttonRef={(node) => {
                    oreRefs.current[kind] = node;
                  }}
                  onToggle={() => setOreOpen((cur) => (cur === kind ? null : kind))}
                  hint={kind === "gold" ? "1" : kind === "gem" ? "2" : "3"}
                />
            ))}
            <ManaDock
              hud={hud}
              open={oreOpen === "manna"}
              hang={mode !== "paused" && !wide && !phoneSide ? "side" : "down-right"}
              bare={mode === "paused"}
              buttonRef={(node) => {
                manaRef.current = node;
              }}
              mark="manna stores"
              onToggle={() => setOreOpen((cur) => (cur === "manna" ? null : "manna"))}
              hint="4"
            />
          </div>
          {motes.map((mote) => (
            <FlyingOre
              key={mote.id}
              mote={mote}
              onArrive={(id) => {
                if (mote.land) {
                  const quiet = 0.6;
                  if (mote.kind === "gold") ensureAudio().play("gold-loot", quiet);
                  else if (mote.kind === "gem") ensureAudio().play("shine", quiet);
                  else if (mote.kind === "he3") ensureAudio().play("techno", quiet);
                  else if (mote.kind === "manna") ensureAudio().play("shine", quiet);
                } else if (mote.kind === "gold") ensureAudio().play("coins");
                else if (mote.kind === "gem") ensureAudio().play("shine");
                else if (mote.kind === "he3") ensureAudio().play("techno");
                setMotes((list) => list.filter((item) => item.id !== id));
                const moteNow = mote;
                setTicks((list) => [
                  ...list.slice(-12),
                  { id, kind: moteNow.kind, amount: moteNow.amount, x: moteNow.tx, y: moteNow.ty },
                ]);
              }}
            />
          ))}
          {ticks.map((tick) => (
            <OreTick
              key={tick.id}
              tick={tick}
              onDone={(id) => setTicks((list) => list.filter((item) => item.id !== id))}
            />
          ))}
          <div className={landed && mode === "play" ? (phoneSide ? "pointer-events-none absolute top-[4.7rem] left-[max(0.35rem,env(safe-area-inset-left))] z-30 w-[7.5rem]" : "pointer-events-none absolute top-[6.35rem] left-[max(1.5rem,env(safe-area-inset-left))] z-30 w-36") : phoneSide && mode === "play" ? "pointer-events-none absolute top-11 left-[max(0.5rem,env(safe-area-inset-left))] z-10 flex w-[8.5rem] flex-col items-start gap-1" : "contents"}>
          <div className={mode === "play" ? (landed ? "pointer-events-none w-full" : phoneSide ? "pointer-events-none w-full" : "pointer-events-none mt-3 w-36 landscape:mt-1") : "hidden"}>
            {landed ? null : (
            <>
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em]">
              <span key={massPop} className={massPop > 0 ? "mass-pop" : "inline-block"} style={{ color: MASS_TINT[hud.massLayer] ?? MASS_TINT[0] }}>{hud.massName}</span>
              {hud.massWarn ? <TriangleAlert className="size-3 text-danger" aria-label="Singularity" /> : null}
            </div>
            <div className="relative mt-1 h-0.5 overflow-hidden rounded-full bg-black/50">
              {hud.massLayer > 0 ? (
                <div
                  className="absolute inset-0 opacity-40"
                  style={{ background: MASS_TINT[hud.massLayer - 1] }}
                />
              ) : null}
              <div
                className={hud.massLayer === 4 ? "stephenson-lava relative h-full" : "relative h-full"}
                style={{
                  width: `${Math.max(0, Math.min(100, hud.massFill * 100))}%`,
                  background: hud.massLayer === 4
                    ? undefined
                    : hud.massLayer === 3
                    ? "linear-gradient(90deg, #8a1808, #ff5a18 45%, #ffd36a)"
                    : MASS_TINT[hud.massLayer] ?? MASS_TINT[0],
                }}
              />
            </div>
            <p className="mt-1 text-[9px] leading-tight tracking-normal text-white/75" aria-label="Total solar system mass">{systemMassLabel(hud.systemMass)}</p>
            </>
            )}
            {landed || hud.mindStars > 0 ? (
            <div className="mt-1.5" data-unlock="mind">
              <div className="flex items-center justify-between gap-1 text-[10px] uppercase tracking-[0.16em] text-[#f4e2a8]">
                <span className="flex min-w-0 items-center gap-1">
                  {landed ? null : <GoldPip />}
                  <span className="truncate">Consciousness</span>
                </span>
                {landed ? null : <span className="shrink-0">{Math.min(42, hud.mindStars)}</span>}
              </div>
              <div className="relative mt-1 h-0.5 overflow-hidden rounded-full bg-black/50" aria-label={landed ? "Health" : "Consciousness and attraction"}>
                <div
                  className="h-full"
                  style={{
                    width: `${Math.max(0, Math.min(100, (landed ? landRef.current.hp : hud.mindFill) * 100))}%`,
                    background: "linear-gradient(90deg, #ff3b3b, #ff9a1f, #ffe14a, #5dff9a, #3ec5ff, #7a5cff, #ff4fd8)",
                    backgroundSize: "9rem 100%",
                  }}
                />
              </div>
            </div>
            ) : null}
            {landed ? (
              <>
              <div className="mt-1.5" aria-label="Energy charge" data-unlock="energy">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#b6ffc9]">Energy</p>
                <div className="mt-1 flex gap-0.5">
                  {[0, 1, 2].map((section) => {
                    const fill = Math.max(0, Math.min(1, energyFill * 3 - section));
                    return (
                      <div key={section} className="h-0.5 flex-1 overflow-hidden rounded-full bg-black/50">
                        <div
                          className="h-full"
                          style={{
                            width: `${fill * 100}%`,
                            background: "#3dff6a",
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
              <button
                type="button"
                data-unlock="one"
                className="pointer-events-auto relative mt-2 w-full rounded-full bg-cover bg-center py-1.5 text-xs font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                onClick={openOne}
              >
                The One
                <KeyHint k="O" />
              </button>
              </>
            ) : null}
            {!landed && hud.shieldShow ? (
              <div className="mt-1.5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-white">Shields</p>
                <div className="relative mt-1 h-0.5 overflow-hidden rounded-full bg-black/50">
                  <div className="h-full bg-white" style={{ width: `${Math.max(0, Math.min(100, hud.shieldFill * 100))}%` }} />
                </div>
              </div>
            ) : null}
            {!landed && hud.siegeLine ? <p className="truncate text-xs text-primary">{hud.siegeLine}</p> : null}
            {!landed && hud.siegeFill >= 0 ? (
              <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10" aria-label="Thanastra recharge">
                <div
                  className="h-full bg-[#ff3b30]"
                  style={{ width: `${Math.max(0, Math.min(100, hud.siegeFill * 100))}%` }}
                />
              </div>
            ) : null}
          </div>
          {mode === "play" && !landed && hud.holeNear ? (
            <button
              type="button"
              disabled={hud.sealing}
              className={(phoneSide ? "pointer-events-auto relative w-fit rounded-full bg-black/75 px-2 py-1 ring-1 ring-[#ff6a2a]/80" : "pointer-events-auto relative mt-3 w-fit rounded-full bg-black/75 px-3 py-1.5 ring-1 ring-[#ff6a2a]/80") + (hud.sealing ? " opacity-70" : "")}
            data-unlock="seal"
              onClick={pressSeal}
            >
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#ffb089]">
                <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" aria-hidden="true">
                  <path d="M12 2.4 22.1 21H1.9L12 2.4Z" fill="#c1121f" stroke="#ffb4b4" strokeWidth="1.15" />
                  <path d="M12 8.4v6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
                  <circle cx="12" cy="17.5" r="1.05" fill="#fff" />
                </svg>
                {hud.sealing ? "Closing" : "Black hole"}
              </span>
              <KeyHint k="B" />
            </button>
          ) : !landed && mode === "play" && (hud.superNear || hud.enemySeen) ? (
            <div data-unlock="hostile" className={phoneSide ? "pointer-events-none w-fit rounded-full bg-black/75 px-2 py-1 ring-1 ring-[#ff6a2a]/80" : "pointer-events-none mt-3 w-fit rounded-full bg-black/75 px-3 py-1.5 ring-1 ring-[#ff6a2a]/80"}>
              <p className={"flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] " + (hud.superNear ? "text-[#ff2a2a]" : "text-[#ffb089]")}>
                <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" aria-hidden="true">
                  <path d="M12 2.4 22.1 21H1.9L12 2.4Z" fill="#c1121f" stroke="#ffb4b4" strokeWidth="1.15" />
                  <path d="M12 8.4v6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
                  <circle cx="12" cy="17.5" r="1.05" fill="#fff" />
                </svg>
                {hud.superNear ? "Super Enemy" : "Enemy detected"}
              </p>
            </div>
          ) : null}
          {!landed && mode === "play" ? (
            <div className="mt-2 flex items-center gap-1.5">
              <button
                type="button"
                className="pointer-events-auto relative w-fit rounded-full bg-cover bg-center px-4 py-1.5 text-xs text-[#fff6e4] ring-1 ring-[#e8c56a]/80"
                style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                data-unlock="evolve"
                onClick={() => {
                  const sim = simRef.current;
                  const focus = sim?.bodies.find((b) => b.id === sim.selectedId && !b.dead);
                  const star = sim ? starOf(sim) : null;
                  const id = focus && focus.kind === "planet" && focus.team === 0 ? focus.id : star?.id ?? -1;
                  if (id >= 0) openEvolve(id);
                }}
              >
                Evolve
                <KeyHint k="U" />
              </button>
              {hud.focusKind === "planet" && (() => {
                const body = simRef.current?.bodies.find((b) => b.id === hud.focusId && !b.dead && b.kind === "planet");
                return !!body && (body.life >= 1 || !!body.accursed);
              })() ? (
                <button
                  type="button"
                  className="pointer-events-auto relative w-fit rounded-full bg-cover bg-center px-4 py-1.5 text-xs text-[#fff6e4] ring-1 ring-[#e8c56a]/80"
                  style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                  data-unlock="land"
                  onClick={() => {
                    const sim = simRef.current;
                    const body = sim?.bodies.find((b) => b.id === hud.focusId && !b.dead && b.kind === "planet");
                    if (body && (body.life >= 1 || body.accursed)) requestLand(body);
                  }}
                >
                  Land
                  <KeyHint k="Enter" />
                </button>
              ) : null}
            </div>
          ) : null}

          {!landed && mode === "play" && hud.canWarp ? (
            <button
              type="button"
              className="pointer-events-auto relative mt-2 w-fit rounded-full bg-cover bg-center px-3 py-1.5 text-xs text-[#fff6e4] ring-1 ring-[#e8c56a]/70 disabled:opacity-40"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
              disabled={!hud.warpReady}
              aria-label={hud.warpReady ? "Warp to another part of the universe" : "Warp cooling down"}
              data-unlock="warp"
              onClick={pressWarp}
            >
              {hud.warpCharging ? "Warping" : "Warp"}
              <KeyHint k="V" />
            </button>
          ) : null}
          </div>

          <div className="flex-1" />

          {mode === "play" && (
              <div className={"grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-end " + (phoneSide ? "gap-1 pb-[max(0.15rem,env(safe-area-inset-bottom))]" : "gap-2")}>
                <div data-unlock="move" className={landed ? (phoneSide ? "origin-bottom-left" : "origin-bottom translate-x-3 -translate-y-3.5 scale-[1.3]") : "ml-2.5 -translate-y-4"}>
                  <Joystick joy={joyRef} compact={phoneSide || !wide} boost={!landed} />
                </div>
                <div className="pointer-events-auto flex min-w-0 flex-col items-center gap-1.5 pb-1">
                  {landed && lootAsk ? (
                    lootAsk.kind === "ark" ? (
                      <button
                        type="button"
                        aria-label="Hold to loot the Ark"
                        className="relative overflow-hidden rounded-full bg-cover bg-center px-5 py-2 text-sm font-medium text-[#fff6e4] select-none touch-none ring-1 ring-[#7eb6ff]"
                        style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                        onPointerDown={(e) => {
                          e.preventDefault();
                          e.currentTarget.setPointerCapture(e.pointerId);
                          arkHoldRef.current = true;
                          ensureAudio().unlock();
                        }}
                        onPointerUp={() => {
                          arkHoldRef.current = false;
                        }}
                        onPointerCancel={() => {
                          arkHoldRef.current = false;
                        }}
                        onLostPointerCapture={() => {
                          arkHoldRef.current = false;
                        }}
                      >
                        <span className="pointer-events-none absolute inset-y-0 left-0 bg-[#3aa0ff]/50" style={{ width: `${Math.round(arkPull * 100)}%` }} />
                        <span className="relative block leading-tight">Hold</span>
                        <span className="relative block text-[10px] leading-tight text-[#d7ecff]">{Math.max(0, Math.ceil((1 - arkPull) * 10))}s</span>
                        <KeyHint k="R" inset />
                      </button>
                    ) : (
                    <button
                      type="button"
                      className="relative z-30 shrink-0 rounded-full bg-cover bg-center px-5 py-2 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onClick={grabLoot}
                    >
                      {lootAsk.name === "fruit" ? "Eat" : "Loot"}
                      <KeyHint k="R" />
                    </button>
                    )
                  ) : null}
                  <div className="relative flex w-full max-w-[9rem] justify-center">
                  {landed ? (
                    <button
                      type="button"
                      data-unlock="charge"
                      aria-label="Energy"
                      className="relative w-full overflow-hidden rounded-full bg-cover bg-center px-3 py-2 text-center text-[#fff6e4] select-none ring-1 ring-[#e8c56a]/80"
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        e.currentTarget.setPointerCapture(e.pointerId);
                        chargeDownRef.current = true;
                        chargeAtRef.current = performance.now();
                        const keys = keysRef.current;
                        const keyed = keys.has("KeyA") || keys.has("KeyD") || keys.has("KeyW") || keys.has("KeyS") || keys.has("ArrowLeft") || keys.has("ArrowRight") || keys.has("ArrowUp") || keys.has("ArrowDown");
                        dashRef.current = keyed || Math.hypot(joyRef.current.ax || 0, joyRef.current.ay || 0) > 0.16;
                        ensureAudio().unlock();
                      }}
                      onPointerUp={() => {
                        const held = performance.now() - chargeAtRef.current;
                        const land = landRef.current;
                        const dashing = dashRef.current || !!land.burst;
                        dashRef.current = false;
                        const charged = !!(land.powering || (land.charge || 0) >= 0.18);
                        chargeDownRef.current = false;
                        if (dashing || charged || held >= 280) return;
                        const next = !wheelRef.current;
                        wheelRef.current = next;
                        setWheelOpen(next);
                        if (next) {
                          const art = land.art || "push";
                          const idx = art === "ki" ? 1 : art === "fire" ? 2 : art === "ice" ? 3 : art === "lightning" ? 4 : 0;
                          wheelSlotRef.current = idx;
                          setWheelSlot(idx);
                        }
                      }}
                      onPointerCancel={() => {
                        chargeDownRef.current = false;
                      }}
                    >
                      <span className="play-sheen pointer-events-none absolute inset-y-0 w-1/2" />
                      <EnergyGlyph id={landRef.current.art || "push"} className="pointer-events-none absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 opacity-80" />
                      <span className="relative block text-[11px] font-medium leading-tight">Energy</span>
                      <span className="relative mt-0.5 block text-[9px] capitalize opacity-80">{artLabel(landRef.current.art)}</span>
                      <KeyHint k="Q" inset />
                    </button>
                  ) : (
                  <>
                  {hud.flareReady || hud.gammaReady ? (
                    <>
                      <span className="flare-halo pointer-events-none absolute -inset-2 rounded-full" />
                      <span className="flare-spin pointer-events-none absolute -inset-1.5 rounded-full" />
                    </>
                  ) : null}
                  {press.flare > 0 ? <span key={press.flare} className="gold-act-ring pointer-events-none absolute -inset-1.5 rounded-full" /> : null}
                  <button
                    type="button"
                    aria-label={hud.gammaReady ? "Gamma ray burst. All resources, planets, and consciousness will be erased" : hud.flareReady ? "Turn the star into a black hole and destroy this solar system" : hud.massName === "Brown Dwarf" || hud.massName === "Yellow Star" ? "Black Hole needs a Brilliant Star or hotter" : "Black Hole is not ready"}
                    className={
                      "relative w-full overflow-hidden rounded-full bg-cover bg-center px-3 py-2 text-center text-[#fff6e4] select-none ring-1 ring-[#e8c56a]/80 " +
                      (hud.flareReady || hud.gammaReady ? "" : "opacity-50")
                    }
                    style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                    data-unlock="flare"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onPointerUp={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      pressHole();
                    }}
                  >
                    {press.flare > 0 ? <span key={press.flare} className="gold-act pointer-events-none absolute inset-0 rounded-full" /> : null}
                    {hud.flareReady || hud.gammaReady ? <span className="play-sheen pointer-events-none absolute inset-y-0 w-1/2" /> : null}
                    {hud.flareCool > 0.05 && !hud.gammaReady && hud.massName !== "Brown Dwarf" && hud.massName !== "Yellow Star" ? (
                      <span className="flare-load" style={{ width: `${Math.max(0, Math.min(100, hud.flareFill * 100))}%` }} />
                    ) : null}
                    <span className={"relative block font-medium leading-tight " + (hud.gammaReady ? "text-[10px]" : "text-[11px]")}>
                      {hud.gammaReady ? "Gamma Ray Burst" : "Black Hole"}
                    </span>
                    <span className="relative mt-0.5 block text-[9px] opacity-80">{hud.gammaReady ? "90% singularity" : flareLabel(hud.flareCool, hud.massName)}</span>
                    <KeyHint k="B" inset />
                  </button>
                  </>
                  )}
                  </div>
                  <button
                    type="button"
                    data-unlock="log"
                    className={"relative mx-auto w-full truncate rounded-md bg-black/80 px-2 text-center leading-tight ring-1 ring-white/30 " + (phoneSide ? "max-w-[7.5rem] py-0.5 text-[9px] " : "max-w-[11rem] py-1 text-[10px] ") + (notes.length && oneSpoke(notes[notes.length - 1]!) ? "text-[#e8c56a]" : "text-[#fff6e4]")}
                    onClick={openLog}
                  >
                    {notes.length ? notes[notes.length - 1]!.text : "Events"}
                    <KeyHint k="J" inset />
                  </button>
                </div>
                <div className={"pointer-events-auto flex items-end " + (phoneSide ? "flex-row gap-2" : "flex-col items-center gap-4 landscape:flex-row landscape:items-end landscape:gap-6")}>
                  <div className="relative">
                    {press.absorb > 0 ? <span key={press.absorb} className="gold-act-ring pointer-events-none absolute -inset-1.5 rounded-full" /> : null}
                    <button
                      type="button"
                      data-unlock="melee"
                      aria-label={landed ? "Melee" : hud.absorb === "—" ? "Absorb, nothing captive" : `Absorb ${hud.absorb}`}
                      className={
                        "relative flex flex-col items-center justify-center overflow-hidden rounded-full bg-cover bg-center text-center text-[#fff6e4] select-none ring-1 ring-[#e8c56a]/70 " +
                        (phoneSide ? "size-12 " : "size-16 ") +
                        (landed || hud.releaseKind ? "" : "opacity-80")
                      }
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        e.currentTarget.setPointerCapture(e.pointerId);
                        absorbDownRef.current = true;
                        setPress((p) => ({ ...p, absorb: p.absorb + 1 }));
                        const audio = ensureAudio();
                        audio.unlock();
                      }}
                      onPointerUp={() => {
                        absorbDownRef.current = false;
                      }}
                      onPointerCancel={() => {
                        absorbDownRef.current = false;
                      }}
                    >
                      {press.absorb > 0 ? <span key={press.absorb} className="gold-act pointer-events-none absolute inset-0 rounded-full" /> : null}
                      <span className="relative text-xs font-medium leading-none">{landed ? "Melee" : "Absorb"}</span>
                      {landed ? null : <span className="relative mt-1 max-w-14 truncate text-[10px] text-muted">{hud.absorb}</span>}
                      <KeyHint k="E" inset />
                    </button>
                  </div>
                  <div className="relative">
                    {press.release > 0 ? <span key={press.release} className="gold-act-ring pointer-events-none absolute -inset-1.5 rounded-full" /> : null}
                    <button
                      type="button"
                      data-unlock="attack"
                      aria-label="Energy Attack"
                      className={
                        "release-btn relative flex flex-col items-center justify-center overflow-hidden rounded-full bg-cover bg-center text-center text-[#fff6e4] select-none ring-1 " +
                        (phoneSide ? "size-14 " : "size-20 ") +
                        (!landed && hud.releaseKind === "planet" ? "ring-danger" : "ring-[#e8c56a]/70")
                      }
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setPress((p) => ({ ...p, release: p.release + 1 }));
                        const audio = ensureAudio();
                        audio.unlock();
                        if (landRef.current.on) {
                          attackDownRef.current = true;
                          return;
                        }
                        releaseDownRef.current = true;
                      }}
                      onPointerUp={() => {
                        attackDownRef.current = false;
                        releaseDownRef.current = false;
                      }}
                      onPointerCancel={() => {
                        attackDownRef.current = false;
                        releaseDownRef.current = false;
                      }}
                    >
                      {press.release > 0 ? <span key={press.release} className="gold-act pointer-events-none absolute inset-0 rounded-full" /> : null}
                      {!landed && releaseHold > 0.02 ? (
                        <span
                          className="pointer-events-none absolute inset-x-0 bottom-0 bg-[#e8c56a]/55"
                          style={{ height: `${releaseHold * 100}%` }}
                        />
                      ) : null}
                      {landed && attackHold > 0.012 ? (
                        <span
                          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8c56a]"
                          style={{
                            width: `${Math.max(16, attackHold * 100)}%`,
                            height: `${Math.max(16, attackHold * 100)}%`,
                            opacity: 0.78,
                            boxShadow: "0 0 14px rgba(232,197,106,0.85)",
                          }}
                        />
                      ) : null}
                      {landed ? (
                        <span className="relative px-0.5 text-center text-[9px] font-medium leading-tight drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)]">Energy<br />Attack</span>
                      ) : (
                        <span className="relative text-sm font-medium leading-none">Release</span>
                      )}
                      {landed ? null : <span className="relative mt-1 text-[10px] text-muted">{releaseHold >= 1 ? "Charged" : hud.release}</span>}
                      <KeyHint k="F" inset />
                    </button>
                  </div>
                </div>
              </div>
          )}
        </div>
      )}

      {mode === "menu" ? (
        <video
          className="pointer-events-none absolute inset-0 h-full w-full bg-black object-cover"
          src="/ui/launch-hole.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
      ) : null}

      {mode === "menu" && (
        <div className={"safe-pad absolute inset-x-0 bottom-0 " + (phoneSide ? "" : "max-h-full overflow-y-auto")}>
          <div className={phoneSide
            ? "relative mx-2 mb-2 flex w-auto items-center gap-3 rounded-2xl bg-bg/85 px-3 py-2 ring-1 ring-[#e8c56a]/40 backdrop-blur-md"
            : "relative mx-auto mb-3 w-[min(100%-1.5rem,22rem)] rounded-2xl bg-bg/85 px-4 py-3 text-center ring-1 ring-[#e8c56a]/35 backdrop-blur-md"}>
            <div className="min-w-0 flex-1">
              {phoneSide ? (
                <h1 className="pointer-events-none absolute top-1.5 left-1/2 z-10 h-5 -translate-x-1/2" aria-label="MindXOne">
                  <img src="/ui/logo.png?v=1" alt="" className="h-full w-auto" />
                </h1>
              ) : null}
              <div className={phoneSide ? "flex items-center gap-2.5" : ""}>
                <img
                  src="/ui/launch-crest.png"
                  alt=""
                  className={phoneSide ? "size-10 shrink-0" : "mx-auto mb-1 size-11"}
                />
                <div className={phoneSide ? "min-w-0 flex-1 text-center" : "min-w-0 text-center"}>
                  {phoneSide ? null : (
                  <h1 className="relative mx-auto flex h-6 items-center justify-center leading-none" aria-label="MindXOne">
                    <img src="/ui/logo.png?v=1" alt="" className="h-full w-auto" />
                  </h1>
                  )}
                  {phoneSide ? (
                    <p className="relative mt-0.5 text-[10px] leading-snug text-fg">The total Minds in the Universe is One.</p>
                  ) : null}
                </div>
              </div>
              {phoneSide ? (
                <>
                <p className="relative mt-0.5 text-[10px] tracking-[0.18em] text-[#e8c56a]">Game by ACE.</p>
                </>
              ) : (
                <>
                  <p className="relative mt-1 text-xs leading-snug text-fg">The total Minds in the Universe is One.</p>
                  <PlayButton onPlay={beginPlay} />
                  <p className="relative mt-2 text-center text-[10px] tracking-[0.18em] text-[#e8c56a]">Game by ACE.</p>
                </>
              )}
            </div>
            {phoneSide ? <PlayButton compact onPlay={beginPlay} /> : null}
          </div>
        </div>
      )}

      {mode === "menu" && !authPending ? (
        <div className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex items-center gap-2">
          <LookSwitch
            look={look}
            onPick={(next) => {
              setArtLook(next);
              setLook(next);
            }}
          />
          <div className="relative">
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full bg-black/50 text-[#fff6e4] ring-1 ring-[#e8c56a]"
            aria-label="Volume"
            onClick={() => {
              ensureAudio().unlock();
              setMixOpen(true);
            }}
          >
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>
          <KeyHint k="M" />
          </div>
          <button
            type="button"
            className="relative rounded-full bg-black/50 px-4 py-2 text-sm text-[#fff6e4] ring-1 ring-[#e8c56a]"
            onClick={pressLoad}
          >
            {signedIn ? "Load Game" : "Login"}
            <KeyHint k="L" />
          </button>
        </div>
      ) : null}

      {mixOpen ? (
        <VolumeMix
          muted={muted}
          sfx={sfxVol}
          music={musicVol}
          loot={lootVol}
          onSfx={setSfxVol}
          onMusic={setMusicVol}
          onLoot={setLootVol}
          onMute={() => setMuted((m) => !m)}
          onClose={() => setMixOpen(false)}
        />
      ) : null}

      {mode === "paused" && gammaAsk && (
        <div className="side-sheet absolute inset-0 z-50 flex items-center justify-center overflow-y-auto bg-bg/70 p-3">
          <div className="side-fit w-full max-w-xs rounded-2xl border border-border bg-surface p-5 text-center">
            <h2 className="font-display text-3xl text-fg side-title">Gamma ray burst</h2>
            <p className="mt-3 text-sm leading-snug text-muted">The sky is cleared. Your gold, gems, helium-3, and manna stay. The One finds a new brown dwarf.</p>
            <button
              type="button"
              className="relative mt-5 w-full rounded-full bg-danger py-3 font-semibold text-white"
              onClick={() => answerGamma(true)}
            >
              Yes
              <KeyHint k="Y" />
            </button>
            <button
              type="button"
              className="relative mt-2 w-full rounded-full bg-white/8 py-3 font-semibold text-fg ring-1 ring-white/15"
              onClick={() => answerGamma(false)}
            >
              No
              <KeyHint k="N" />
            </button>
          </div>
        </div>
      )}

      {voice ? (
        <OneVoice
          key={voice.id}
          line={voice.line}
          held={!!cue}
          onDone={() => finishVoice(voice.id)}
        />
      ) : null}

      {mode === "paused" && flareAsk && (
        <div className="side-sheet absolute inset-0 z-40 flex items-center justify-center overflow-y-auto bg-bg/60 p-3">
          <div className="side-fit w-full max-w-sm rounded-2xl border border-border bg-surface p-5 text-center">
            <h2 className="font-display text-3xl text-fg side-title">Turn Star into Black Hole?</h2>
            <p className="mt-3 text-sm leading-snug text-muted">
              The star squeezes shut. Every world and ship in this system is pulled in and destroyed. Each world leaves ten tons of manna for every star it had.
            </p>
            <button
              type="button"
              className="relative mt-5 w-full rounded-full bg-danger py-3 font-semibold text-white"
              onClick={() => answerFlare(true)}
            >
              Yes
              <KeyHint k="Y" />
            </button>
            <button
              type="button"
              className="relative mt-2 w-full rounded-full bg-white/8 py-3 font-semibold text-fg ring-1 ring-white/15"
              onClick={() => answerFlare(false)}
            >
              No
              <KeyHint k="N" />
            </button>
          </div>
        </div>
      )}

      {mode === "paused" && !flareAsk && !landed ? <PauseOne side={phoneSide} /> : null}

      {mode === "paused" && !flareAsk && !oneOpen && (
        <div className={
          "safe-pad pointer-events-auto absolute z-20 overflow-x-hidden overflow-y-auto bg-black/70 px-4 py-3 " +
          (phoneSide
            ? "top-14 right-0 bottom-0 w-[min(46vw,22rem)] max-h-none"
            : "inset-x-0 bottom-0 max-h-[46%] landscape:max-h-[40%]")
        }>
          {(() => {
            const sim = simRef.current;
            const body = sim?.bodies.find((b) => b.id === selectedId && !b.dead);
            const living = body && body.kind === "planet" && body.team === 0 && Math.floor(body.life) >= 1;
            return (
              <>
                {landed ? (
                  <div className="mb-3 flex gap-2">
                    <button
                      type="button"
                      className="relative min-w-0 flex-1 rounded-full bg-cover bg-center py-2 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onClick={openOne}
                    >
                      The One
                      <KeyHint k="O" />
                    </button>
                    <button
                      type="button"
                      className="relative min-w-0 flex-1 rounded-full bg-cover bg-center py-2 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onClick={() => setMapOpen(true)}
                    >
                      Map
                    </button>
                  </div>
                ) : null}
                {living ? (
                  <div className="mb-3 flex items-center gap-2">
                    <p className="min-w-0 truncate text-[10px] uppercase tracking-[0.22em] text-white">{body.name}</p>
                    <button
                      type="button"
                      data-unlock="pauseMenu"
                      className="relative shrink-0 rounded-full bg-cover bg-center px-3 py-1.5 text-[11px] font-semibold text-white ring-1 ring-[#e8c56a]"
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onClick={() => setManageOpen(true)}
                    >
                      Manage
                      <KeyHint k="N" />
                    </button>
                  </div>
                ) : (
                  <div className="mb-3">
                    <button
                      type="button"
                      data-unlock="pauseMenu"
                      className="relative rounded-full bg-cover bg-center px-3 py-1.5 text-[11px] font-semibold text-white ring-1 ring-[#e8c56a]"
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onClick={() => setManageOpen(true)}
                    >
                      Manage
                      <KeyHint k="N" />
                    </button>
                  </div>
                )}
                {sim && body && body.kind === "planet" ? <PlanetMind sim={sim} body={body} /> : null}
                {selectedId >= 0 ? (
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-white">
                    Name
                    <input
                      value={draft}
                      aria-label="Rename the selected body"
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="words"
                      spellCheck={false}
                      enterKeyHint="done"
                      className="mt-1 w-full rounded-full bg-black/50 px-4 py-2 text-base text-white ring-1 ring-white outline-none"
                      onKeyDown={(e) => {
                        e.stopPropagation();
                        if (e.key === "Enter") e.currentTarget.blur();
                      }}
                      onChange={(e) => {
                        const next = e.target.value.slice(0, 24);
                        setDraft(next);
                        const live = simRef.current;
                        const named = live?.bodies.find((b) => b.id === selectedId);
                        if (named && next.trim()) named.name = next.trim();
                        setNameTick((n) => n + 1);
                      }}
                    />
                  </label>
                ) : null}
                {sim && body && body.kind === "planet" ? (
                  <PlanetDossier sim={sim} body={body} tick={nameTick} />
                ) : (
                  <PauseStats sim={sim} tick={nameTick} />
                )}
              </>
            );
          })()}
        </div>
      )}

      {mode === "paused" && oreOpen ? (
        <PauseOreCard
          kind={oreOpen}
          hud={hud}
          anchor={oreOpen === "manna" ? manaRef.current : oreRefs.current[oreOpen]}
          onMint={oreOpen === "gold" ? openMint : undefined}
        />
      ) : null}

      {mode === "paused" && !flareAsk && forgeOpen && simRef.current ? (
        <WorldForge
          sim={simRef.current}
          onClose={() => setForgeOpen(false)}
          onForged={(id) => {
            const live = simRef.current;
            if (live) live.selectedId = id;
            dioramaRef.current.selected = id;
            dioramaRef.current.frameId = id;
            setSelectedId(id);
            const named = live?.bodies.find((b) => b.id === id);
            if (named) setDraft(named.name);
            if (live?.remade) {
              say("You deserve another chance");
              record("YOU DESERVE ANOTHER CHANCE", true);
              live.remade = "";
            }
            setNameTick((n) => n + 1);
            setForgeOpen(false);
          }}
        />
      ) : null}

      {manageOpen && (mode === "paused" || mode === "play") ? (
        <div className="side-sheet absolute inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-3">
          <div className="side-fit w-full max-w-sm rounded-2xl bg-[#0c0d12] p-5 ring-1 ring-[#e8c56a]/80">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-3xl leading-none text-white">Manage</h2>
              <button type="button" className="rounded-full px-3 py-1 text-sm text-white ring-1 ring-white/30" onClick={() => setManageOpen(false)}>
                Close
              </button>
            </div>
            {(() => {
              const sim = simRef.current;
              const canLand = (b: { life: number; accursed?: boolean; kind?: string; team?: number; dead?: boolean } | null) => !!b && b.kind === "planet" && b.team === 0 && !b.dead && (b.life >= 1 || !!b.accursed);
              const ids = [sim?.selectedId, selectedId, dioramaRef.current.frameId];
              let picked: NonNullable<typeof sim>["bodies"][number] | null = null;
              let starPick: NonNullable<typeof sim>["bodies"][number] | null = null;
              if (sim) {
                for (const id of ids) {
                  if (typeof id !== "number" || id < 0) continue;
                  const body = sim.bodies.find((b) => b.id === id && !b.dead);
                  if (!body) continue;
                  if (!picked && body.kind === "planet" && body.team === 0) picked = body;
                  if (!starPick && body.kind === "star") starPick = body;
                }
              }
              const landOn = canLand(picked) ? picked : null;
              const evolveOn = picked || starPick;
              const cursed = !!(landOn && landOn.accursed && landOn.life < 4);
              return (
                <>
                  <p className="mt-3 text-sm text-white/80">{landOn ? landOn.name : picked ? `${picked.name} has no life yet.` : starPick ? starPick.name : "Select one of your worlds."}</p>
                  {cursed ? <p className="mt-1 text-sm text-[#e8c56a]">They call you The Accursed One.</p> : null}
                  <div className="mt-5 flex flex-col gap-2">
                    {landOn && Math.floor(landOn.life) >= 1 ? (
                      <button
                        type="button"
                        className="relative w-full rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                        style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                        onClick={() => setAffinityOpen(true)}
                      >
                        Affinity
                        <KeyHint k="A" />
                      </button>
                    ) : null}
                    <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={!landed && !landOn}
                      className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:opacity-40"
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onClick={() => {
                        if (landed) {
                          setManageOpen(false);
                          setLeaveAsk(true);
                          return;
                        }
                        if (!landOn || !sim) return;
                        requestLand(landOn);
                      }}
                    >
                      {landed ? "Leave" : "Land"}
                    </button>
                    <button
                      type="button"
                      disabled
                      className="relative flex-1 rounded-full bg-black/40 py-2.5 text-sm font-medium text-white ring-1 ring-[#e8c56a] disabled:opacity-40"
                    >
                      Destroy
                    </button>
                    <button
                      type="button"
                      disabled={!evolveOn}
                      className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:opacity-40"
                      style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                      onClick={() => {
                        if (!evolveOn) return;
                        openEvolve(evolveOn.id);
                      }}
                    >
                      Evolve
                      <KeyHint k="U" />
                    </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      ) : null}

      {leaveAsk ? (
        <div className="absolute inset-0 z-[70] flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-xs rounded-2xl bg-[#0c0d12] p-5 text-center ring-1 ring-[#e8c56a]/80">
            <h2 className="font-display text-3xl leading-none text-white">Leave Planet?</h2>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                onClick={() => beginVeil(() => departWorld())}
              >
                Yes
                <KeyHint k="Y" />
              </button>
              <button
                type="button"
                className="relative flex-1 rounded-full bg-black/40 py-2.5 text-sm font-medium text-white ring-1 ring-[#e8c56a]"
                onClick={() => setLeaveAsk(false)}
              >
                No
                <KeyHint k="N" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {medAsk === "ask" ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[70] flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto w-full max-w-xs rounded-2xl bg-[#0c0d12]/95 p-5 text-center ring-1 ring-[#e8c56a]/80">
            <h2 className="font-display text-3xl leading-none text-white">Meditate?</h2>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                onClick={() => {
                  const sim = simRef.current;
                  const land = landRef.current;
                  const seen = !!(sim && (sim.firstMed || (sim.sanctMed || 0) > 0 || (land.sanctMed || 0) > 0));
                  if (!seen) startMeditation(2160, true);
                  else setMedAsk("count");
                }}
              >
                Yes
                <KeyHint k="Y" />
              </button>
              <button
                type="button"
                className="relative flex-1 rounded-full bg-black/40 py-2.5 text-sm font-medium text-white ring-1 ring-[#e8c56a]"
                onClick={() => {
                  landRef.current.posing = false;
                  setMedAsk(null);
                }}
              >
                No
                <KeyHint k="N" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {medAsk === "count" ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[70] flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto w-full max-w-xs rounded-2xl bg-[#0c0d12]/95 p-5 text-center ring-1 ring-[#e8c56a]/80">
            <h2 className="font-display text-3xl leading-none text-white">Years</h2>
            <p className="mt-4 font-display text-4xl tabular-nums text-white">{medCount}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/55">
              Invasion {Math.round(Math.min(1, 0.05 + ((Math.max(100, medCount) - 100) / 2060) * 0.28) * 100)}%
            </p>
            {(() => {
              const due = nextSanctArt(landRef.current);
              if (!due) return null;
              const label = due.name === "ice" ? "Ice" : due.name === "ki" ? "Ki" : due.name === "lightning" ? "Lightning" : "Fire";
              if (due.spent) {
                return (
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#e8c56a]">
                    This sanctuary has given its power
                  </p>
                );
              }
              if ((due.name === "ki" || due.name === "lightning") && !due.starOk) {
                return (
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#b9e6ff]">
                    {due.ready ? `${label} needs a 3-star world or higher` : `${label} in ${due.left.toLocaleString("en-US")} years, on a 3-star world`}
                  </p>
                );
              }
              return (
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#b9e6ff]">
                  {due.ready ? `This sitting unlocks ${label}` : `${label} in ${due.left.toLocaleString("en-US")} years`}
                </p>
              );
            })()}
            <input
              type="range"
              min={100}
              max={medCapOf(simRef.current)}
              step={10}
              value={Math.min(medCapOf(simRef.current), medCount)}
              onChange={(e) => setMedCount(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer accent-[#e8c56a]"
              aria-label="Years"
            />
            <div className="mt-1 flex justify-between text-[10px] uppercase tracking-[0.16em] text-white/45">
              <span>100</span>
              <span>{medCapOf(simRef.current).toLocaleString("en-US")}</span>
            </div>
            <button
              type="button"
              className="relative mt-5 w-full rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
              onClick={() => startMeditation(Math.max(100, Math.min(medCapOf(simRef.current), medCount)), false)}
            >
              Begin
              <KeyHint k="Enter" />
            </button>
          </div>
        </div>
      ) : null}

      {tradeAsk && !tradeOpen ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[74] flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto w-full max-w-xs rounded-2xl bg-[#0c0d12]/95 p-5 text-center ring-1 ring-[#e8c56a]/80">
            <h2 className="font-display text-2xl leading-tight text-white">Would you like to trade?</h2>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                onClick={() => {
                  landRef.current.tradePrompt = "";
                  landRef.current.tradeCd = 8;
                  tradeAskRef.current = false;
                  setTradeAsk(false);
                  tradeHeld.current = modeRef.current === "play";
                  if (tradeHeld.current) setModeBoth("paused");
                  setTradeOpen(true);
                }}
              >
                Yes
                <KeyHint k="Y" />
              </button>
              <button
                type="button"
                className="relative flex-1 rounded-full bg-black/40 py-2.5 text-sm font-medium text-white ring-1 ring-[#e8c56a]"
                onClick={() => {
                  landRef.current.tradePrompt = "";
                  landRef.current.tradeCd = 8;
                  tradeAskRef.current = false;
                  setTradeAsk(false);
                }}
              >
                No
                <KeyHint k="N" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {bankAsk && !bankOpen ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[74] flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto w-full max-w-xs rounded-2xl bg-[#0c0d12]/95 p-5 text-center ring-1 ring-[#e8c56a]/80">
            <h2 className="font-display text-2xl leading-tight text-white">Deposit gold?</h2>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                onClick={() => {
                  landRef.current.bankPrompt = "";
                  landRef.current.bankCd = 8;
                  bankAskRef.current = false;
                  setBankAsk(false);
                  bankHeld.current = modeRef.current === "play";
                  if (bankHeld.current) setModeBoth("paused");
                  setBankOpen(true);
                }}
              >
                Yes
                <KeyHint k="Y" />
              </button>
              <button
                type="button"
                className="relative flex-1 rounded-full bg-black/40 py-2.5 text-sm font-medium text-white ring-1 ring-[#e8c56a]"
                onClick={() => {
                  landRef.current.bankPrompt = "";
                  landRef.current.bankCd = 8;
                  bankAskRef.current = false;
                  setBankAsk(false);
                }}
              >
                No
                <KeyHint k="N" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {stayAsk ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[75] flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto w-full max-w-xs rounded-2xl bg-[#0c0d12]/95 p-5 text-center ring-1 ring-[#e8c56a]/80">
            <h2 className="font-display text-2xl leading-tight text-white">
              {stayAsk.reconsider ? "Will you stay with me? It would mean the world to me if you reconsidered." : "Will you stay with me?"}
            </h2>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                onClick={() => pickStay(true)}
              >
                Yes
                <KeyHint k="Y" />
              </button>
              <button
                type="button"
                className="relative flex-1 rounded-full bg-black/40 py-2.5 text-sm font-medium text-white ring-1 ring-[#e8c56a]"
                onClick={() => pickStay(false)}
              >
                No
                <KeyHint k="N" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {duelAsk ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[74] flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto w-full max-w-xs rounded-2xl bg-[#0c0d12]/95 p-5 text-center ring-1 ring-[#e8c56a]/80">
            <h2 className="font-display text-2xl leading-tight text-white">
              {duelAsk === "who" ? "Who would you like to duel?" : duelAsk === "rematch" ? "Rematch?" : "Would you like to duel today?"}
            </h2>
            {duelAsk === "who" ? (
              <>
                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    disabled={duelMeta.masterWait > 0 || !!duelMeta.masterGone}
                    className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:cursor-default disabled:opacity-40"
                    style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                    onClick={() => pickDuel("master")}
                  >
                    Master
                    <KeyHint k="1" inset />
                    {duelMeta.masterGone ? (
                      <span className="mt-0.5 block text-[10px] uppercase tracking-[0.12em] text-white/70">Gone</span>
                    ) : duelMeta.masterWait > 0 ? (
                      <span className="mt-0.5 block text-[10px] uppercase tracking-[0.12em] text-white/70">In {duelMeta.masterWait} years</span>
                    ) : null}
                  </button>
                  <button
                    type="button"
                    disabled={!duelMeta.student}
                    className="relative flex-1 rounded-full bg-black/40 py-2.5 text-sm font-medium text-white ring-1 ring-[#e8c56a] disabled:cursor-default disabled:opacity-40"
                    onClick={() => pickDuel("student")}
                  >
                    Student
                    <KeyHint k="2" inset />
                  </button>
                </div>
                {duelMeta.pupil ? (
                  <button
                    type="button"
                    className="relative mt-3 w-full rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                    style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                    onClick={() => pickDuel("pupil")}
                  >
                    Star Pupil
                    <KeyHint k="3" inset />
                  </button>
                ) : null}
                <button type="button" className="mt-3 text-xs uppercase tracking-[0.16em] text-white/55" onClick={() => pickDuel("no")}>
                  No
                <KeyHint k="N" />t now
                </button>
              </>
            ) : (
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                  style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                  onClick={() => pickDuel("yes")}
                >
                  Yes
                <KeyHint k="Y" />
                </button>
                <button
                  type="button"
                  className="relative flex-1 rounded-full bg-black/40 py-2.5 text-sm font-medium text-white ring-1 ring-[#e8c56a]"
                  onClick={() => pickDuel("no")}
                >
                  No
                <KeyHint k="N" />
                </button>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {tradeOpen && simRef.current ? (
        <GoldCounter
          sim={simRef.current}
          place={landRef.current.place}
          tick={nameTick}
          mode="mana"
          onDone={(mana) => {
            ensureAudio().unlock();
            ensureAudio().play("upgrade");
            showHint(`${compactAmount(mana, 12)} t manna. This world inches toward its next star.`);
            setNameTick((n) => n + 1);
          }}
          onClose={closeTrade}
        />
      ) : null}

      {bankOpen && simRef.current ? (
        <GoldCounter
          sim={simRef.current}
          place={landRef.current.place}
          tick={nameTick}
          mode="bank"
          onDone={(gold) => {
            const live = simRef.current;
            if (live) {
              const world = live.bodies.find((b) => b.kind === "planet" && !b.dead && b.name === landRef.current.place);
              landRef.current.prominence = Math.max(-1, Math.min(1, Number(world?.prominence) || 0));
              live.prominence = landRef.current.prominence;
            }
            ensureAudio().unlock();
            ensureAudio().play("upgrade");
            showHint(`The teller takes ${compactAmount(gold, 12)} t gold. This world thinks better of you.`);
            setNameTick((n) => n + 1);
          }}
          onClose={closeBank}
        />
      ) : null}

      <div className="med-shade pointer-events-none absolute inset-0 z-[90] bg-black" style={{ opacity: medShade }} />
      <div className={"med-shade pointer-events-none absolute inset-0 z-[100] " + (veilDark ? "bg-black" : "bg-white")} style={{ opacity: wash }} />
      <div className="pointer-events-none absolute inset-0 z-[92] bg-black" style={{ opacity: wakeShade }} />
      {banner ? (
        <div className="med-shade pointer-events-none absolute inset-0 z-[96] grid place-items-center px-6">
          <p
            className={"text-center font-display leading-none " + (banner.red ? "text-[clamp(2.6rem,11vw,6.4rem)] tracking-[0.14em]" : banner.gold ? "text-[clamp(1.7rem,6.4vw,3.5rem)] tracking-[0.18em]" : "text-[clamp(1.8rem,6vw,3.4rem)] tracking-[0.08em]")}
            style={{
              color: banner.red ? `rgba(255, 42, 48, ${banner.alpha})` : banner.gold ? `rgba(232, 197, 106, ${banner.alpha})` : `rgba(255, 246, 228, ${banner.alpha})`,
              textShadow: banner.red ? "0 0 28px rgba(120, 0, 0, 0.45)" : banner.gold ? "0 0 16px rgba(232, 197, 106, 0.7), 0 0 42px rgba(168, 110, 16, 0.45), 0 2px 12px rgba(0,0,0,0.7)" : "0 2px 18px rgba(0,0,0,0.8)",
            }}
          >
            {banner.text}
          </p>
        </div>
      ) : null}

      {wheelOpen && landed ? (
        <div className="absolute inset-0 z-[80] flex items-center justify-center bg-black/55" onClick={() => { wheelRef.current = false; setWheelOpen(false); }}>
          <div className="relative" style={{ width: 300, height: 300 }} onClick={(e) => e.stopPropagation()}>
            <p className="pointer-events-none absolute inset-x-0 -top-7 text-center text-[10px] uppercase tracking-[0.28em] text-[#e8c56a]">Time holds</p>
            {["Air", "Ki", "Fire", "Ice", "Lightning", "", ""].map((label, i) => {
              const ids = ["push", "ki", "fire", "ice", "lightning", "", ""];
              const id = ids[i] || "";
              const owned = !!(id && (landRef.current.arts || ["push"]).indexOf(id) >= 0);
              const a = -Math.PI / 2 + i * (Math.PI * 2 / 7);
              const x = 150 + Math.cos(a) * 108;
              const y = 150 + Math.sin(a) * 108;
              const on = wheelSlot === i;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={!owned}
                  className={"absolute grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[11px] font-medium " + (owned ? "bg-black/80 text-[#fff6e4] ring-1 " + (on ? "ring-[#e8c56a]" : "ring-white/25") : "bg-black/40 text-transparent ring-1 ring-white/10")}
                  style={{ left: x, top: y }}
                  onClick={() => {
                    wheelSlotRef.current = i;
                    setWheelSlot(i);
                    if (owned && chooseArt(landRef.current, id) && simRef.current) simRef.current.art = id;
                  }}
                >
                  {owned ? (
                    <>
                      <EnergyGlyph id={id} className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 opacity-80" />
                      <span className="relative">{label}</span>
                      {i < 5 ? <KeyHint k={String(i + 1)} inset /> : null}
                    </>
                  ) : ""}
                </button>
              );
            })}
            <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#0c0d12] text-center ring-1 ring-[#e8c56a]/80">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#e8c56a]">Energy</p>
                <p className="font-display text-xl leading-none text-white">{artLabel(landRef.current.art)}</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {account === "login" ? (
        <LoginDialog
          onClose={() => setAccount(null)}
          onReady={() => setAccount(accountIntent)}
        />
      ) : null}
      {account === "save" || account === "load" ? (
        <SavesDialog
          mode={account === "save" ? "save" : "load"}
          label={saveLabel()}
          payload={savePayload()}
          onClose={() => setAccount(null)}
          onLoaded={(raw) => {
            try {
              const next = JSON.parse(raw) as Sim;
              if (!next?.bodies?.length) return;
              next.preview = false;
              if (typeof next.skySalt !== "number") {
                const sky = freshSky();
                next.skySalt = sky.salt;
                next.skyOx = sky.ox;
                next.skyOy = sky.oy;
              }
              simRef.current = next;
              applyOne(next);
              silenceUnlocks(next);
              setNotes([...(next.chronicle || [])]);
              setSelectedId(typeof next.selectedId === "number" ? next.selectedId : -1);
              clearLandMemory();
              restoreSanctGifts(next.sanctGifts);
              for (const body of next.bodies) {
                if (body.kind !== "planet" || !body.name) continue;
                if (body.dojo) restoreDojo(body.name, body.dojo);
                if (body.kin) restoreKin(body.name, body.kin);
                applyLoot(body.name, body.loot);
                applySpoils(body.name, body.spoils);
                applyArk(body.name, body.arkAt, body.arkPeace);
                applyArkTale(body.name, !!body.arkSeen);
                applyArkFlee(body.name, !!body.arkFled);
              }
              if (next.firstWorld) setFirstWorld(next.firstWorld);
              else if (next.land?.firstWorld) setFirstWorld(next.land.firstWorld);
              restoreGuideSanctuary(next.guideSanct || "", !!next.guideSat || (next.sanctMed || 0) > 0);
              restoreArkWatch(!!next.arkOwed, next.arkWatch || "");
              const spot = next.land;
              if (spot?.on && spot.place) {
                resumeLand(landRef.current, spot);
                const body = next.bodies.find((b) => b.kind === "planet" && !b.dead && b.name === spot.place);
                landRef.current.prominence = Math.max(-1, Math.min(1, Number(body?.prominence) || 0));
                next.prominence = landRef.current.prominence;
                applyScars(spot.place, body?.ruins);
                if (body?.dojo) restoreDojo(spot.place, body.dojo);
                landRef.current.year = next.years || 0;
                if (body?.accursed && body.life >= 4) {
                  body.accursed = false;
                  landRef.current.accursed = false;
                } else if (body) {
                  landRef.current.accursed = !!body.accursed;
                  landRef.current.stars = Math.max(0, Math.min(7, Math.floor(body.life)));
                }
                const keptArt = spot.art || next.art || "push";
                const keptArts = (spot.arts && spot.arts.length ? spot.arts : next.arts) || ["push"];
                landRef.current.art = keptArt;
                landRef.current.arts = keptArts;
                landRef.current.sanctMed = spot.sanctMed ?? next.sanctMed ?? 0;
                rememberArts(landRef.current);
                setLandName(spot.place);
                setLanded(true);
              } else {
                landRef.current.on = false;
                landRef.current.posing = false;
                landRef.current.med = 0;
                landRef.current.art = next.art || "push";
                landRef.current.arts = next.arts && next.arts.length ? next.arts : ["push"];
                landRef.current.sanctMed = next.sanctMed || 0;
                rememberArts(landRef.current);
                setLanded(false);
                setLandName("");
              }
              const satYears = Math.max(0, Number(next.sanctMed) || 0, Number(landRef.current.sanctMed) || 0);
              next.sanctMed = satYears;
              landRef.current.sanctMed = satYears;
              if (satYears > (next.years || 0)) next.years = satYears;
              landRef.current.year = next.years || 0;
              rememberArts(landRef.current);
              setLeaveAsk(false);
              setMedAsk(null);
              setMedHide(false);
              setMedShade(0);
              setAccount(null);
              setForgeOpen(false);
              setOne("live");
              ensureAudio().beginLoadedScore();
              setModeBoth("play");
            } catch {
              /* ignore a broken file */
            }
          }}
          onNewGame={() => {
            setAccount(null);
            setForgeOpen(false);
            setEvolveOpen(false);
            setOneOpen(false);
            oneHeld.current = false;
            evolveHeld.current = false;
            setMintOpen(false);
            mintHeld.current = false;
            setTradeOpen(false);
            tradeHeld.current = false;
            setTradeAsk(false);
            tradeAskRef.current = false;
            setBankOpen(false);
            bankHeld.current = false;
            setBankAsk(false);
            bankAskRef.current = false;
            setLogOpen(false);
            logHeld.current = false;
            setGuideOpen(false);
            setManageOpen(false);
            setMapOpen(false);
            guideHeld.current = false;
            gammaAskRef.current = false;
            setGammaAsk(false);
            setSelectedId(-1);
            setDraft("");
            ignite();
          }}
        />
      ) : null}

      {evolveOpen && simRef.current ? (
        <EvolveShop
          sim={simRef.current}
          bodyId={evolveId}
          tick={nameTick}
          onBought={(label) => {
            const audio = ensureAudio();
            audio.unlock();
            audio.play("upgrade");
            const live = simRef.current;
            if (live) flourishBody(live, evolveId);
            setUpgradeFx({ id: performance.now(), label });
            setNameTick((n) => n + 1);
          }}
          onClose={closeEvolve}
        />
      ) : null}

      {oneOpen && simRef.current ? (
        <TheOneShop
          sim={simRef.current}
          land={landRef.current}
          tick={oneTick}
          askRef={oneAskRef}
          hidden={leveling}
          onBuy={(index) => {
            const live = simRef.current;
            const land = landRef.current;
            if (!live || !land.on || land.levelUp) return;
            const ok = index < 0 ? buyFocus(live) : buyOne(live, index);
            if (!ok) return;
            applyOne(live);
            ensureAudio().unlock();
            if (beginLevelUp(land)) setLeveling(true);
            setOneTick((n) => n + 1);
          }}
          onClose={closeOne}
        />
      ) : null}

      {affinityOpen && mode === "paused" && simRef.current ? (
        <AffinityWindow
          sim={simRef.current}
          bodyId={selectedId}
          tick={nameTick}
          onPick={(index) => {
            const live = simRef.current;
            if (!live) return;
            if (setAffinity(live, selectedId, index)) setNameTick((n) => n + 1);
          }}
          onClose={() => setAffinityOpen(false)}
        />
      ) : null}

      {upgradeFx ? <UpgradeBloom key={upgradeFx.id} label={upgradeFx.label} /> : null}

      {mintOpen && simRef.current ? (
        <ManaMint
          sim={simRef.current}
          tick={nameTick}
          blooming={mintBloom}
          onMade={() => {
            const audio = ensureAudio();
            audio.unlock();
            audio.play("mint");
            setMintBloom(true);
            setNameTick((n) => n + 1);
          }}
          onClose={closeMint}
        />
      ) : null}

      {mode === "dead" && (
        <div className="absolute inset-0 flex items-center justify-center overflow-y-auto bg-bg/60 p-3">
          <div className="side-fit w-full max-w-xs rounded-2xl border border-border bg-surface p-5 text-center">
            <h2 className="font-display text-3xl text-fg side-title">{epitaph}</h2>
            <p className="mt-2 text-sm text-muted">
              {hud.score.toLocaleString()} points
              {best > 0 ? ` · best ${best.toLocaleString()}` : ""}
            </p>
            <button
              type="button"
              className="mt-5 w-full rounded-full bg-primary py-3 font-semibold text-primary-fg"
              onClick={() => ignite()}
            >
              Try again
            </button>
          </div>
        </div>
      )}
      {one !== "off" && hud.ending !== "hole" && !hud.gammaOn && !landed ? (
        <TheOneMark arrive={one === "arrive"} depart={!landed && uiGone} rest={armDown} seal={sealPose} absorbRef={absorbDownRef} releaseRef={releaseDownRef} keysRef={keysRef} joyRef={joyRef} simRef={simRef} />
      ) : null}
      {opening ? (
        <Opening
          med={medRef.current}
          bang={filmRef.current}
          onIgnite={() => {
            if (modeRef.current !== "play") ignite(true);
            if (simRef.current) simRef.current.veil = 0;
            const canvas = canvasRef.current;
            const g = canvas?.getContext("2d");
            if (canvas && g) {
              g.setTransform(1, 0, 0, 1, 0, 0);
              g.fillStyle = "#000";
              g.fillRect(0, 0, canvas.width, canvas.height);
            }
            ensureAudio().fadeInScore();
          }}
          onSpeak={() => {
            if (spokeRef.current) return;
            spokeRef.current = true;
            setOne("arrive");
            setBorn(true);
            say("I SEE A LIGHT…");
            handToStar(2000);
          }}
          onHum={() => ensureAudio().startHum()}
          onRelease={() => ensureAudio().releaseHum()}
          onQuiet={() => ensureAudio().stopHum()}
          loud={() => (ensureAudio().muted ? 0 : 1)}
          onDone={() => {
            if (!riteRef.current) return;
            ensureAudio().stopHum();
            const starShown = (simRef.current?.veil ?? -1) >= 0;
            if (modeRef.current !== "play") ignite(true);
            if (starShown && simRef.current) simRef.current.veil = -1;
            setOpening(false);
            riteRef.current = false;
            setBorn(true);
            presentUnlock();
            if (!spokeRef.current) {
              spokeRef.current = true;
              setOne("live");
              if (!starShown) ensureAudio().fadeInScore();
              say("I SEE A LIGHT…");
              handToStar(2000);
            }
          }}
        />
      ) : null}
    </div>
  );
}

const MASS_TINT = ["#b13a1c", "#f0c040", "#ffffff", "#c43a0c", "#ffe7a8"];

function compactAmount(n: number, maxChars: number) {
  if (!Number.isFinite(n)) return "0";
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  const full = abs >= 1000
    ? Math.round(abs).toLocaleString("en-US")
    : abs.toLocaleString("en-US", {
        minimumFractionDigits: abs >= 10 ? 1 : 2,
        maximumFractionDigits: abs >= 10 ? 1 : 2,
      });
  if ((sign + full).length <= maxChars) return sign + full;
  if (abs === 0) return "0";
  if (abs < 1) return sign + abs.toFixed(1);
  const exp = Math.floor(Math.log10(abs));
  const mant = abs / 10 ** exp;
  return `${sign}${mant.toFixed(1)} x 10^${exp}`;
}

function priceLine(cost: { gold: number; gems: number; he3: number }) {
  const parts: string[] = [];
  if (cost.gold > 0) parts.push(`${compactAmount(cost.gold, 12)} t gold`);
  if (cost.he3 > 0) parts.push(`${compactAmount(cost.he3 / 1e6, 10)} M fl oz helium-3`);
  if (cost.gems > 0) parts.push(`${compactAmount(cost.gems, 12)} t diamonds`);
  return parts.join(" · ");
}

function canAfford(sim: Sim, cost: { gold: number; gems: number; he3: number }) {
  return sim.gold + 1e-6 >= cost.gold && sim.gems + 1e-6 >= cost.gems && sim.he3 + 1e-6 >= cost.he3;
}

function HueWheel({ hue, onHue, label }: { hue: number; onHue: (n: number) => void; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const short = useShortLandscape();
  function pick(clientX: number, clientY: number) {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    const x = clientX - (box.left + box.width / 2);
    const y = clientY - (box.top + box.height / 2);
    let deg = (Math.atan2(y, x) * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;
    onHue(deg % 360);
  }
  return (
    <div>
      <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-white">{label}</p>
      <div
        ref={ref}
        className={"relative touch-none rounded-full " + (short ? "size-14" : "size-24 landscape:size-20")}
        style={{ background: "conic-gradient(#ff3b30, #ffcc00, #34c759, #5ac8fa, #5856d6, #ff2d55, #ff3b30)" }}
        onPointerDown={(e) => {
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          pick(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (e.buttons) pick(e.clientX, e.clientY);
        }}
      >
        <div className="pointer-events-none absolute inset-[18%] rounded-full bg-black/80" />
        <div className="pointer-events-none absolute inset-0" style={{ transform: `rotate(${hue}deg)` }}>
          <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 rounded-full bg-white ring-2 ring-black" />
        </div>
      </div>
    </div>
  );
}

function Opening({
  med,
  bang,
  onIgnite,
  onSpeak,
  onDone,
  onHum,
  onRelease,
  onQuiet,
  loud,
}: {
  med: HTMLVideoElement | null;
  bang: HTMLVideoElement | null;
  onIgnite: () => void;
  onSpeak: () => void;
  onDone: () => void;
  onHum: () => void;
  onRelease: () => void;
  onQuiet: () => void;
  loud: () => number;
}) {
  const shell = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLCanvasElement>(null);
  const scratch = useRef<HTMLCanvasElement | null>(null);
  const halt = useRef(false);
  const bag = useRef({ onIgnite, onSpeak, onDone, onHum, onRelease, onQuiet, loud });
  bag.current = { onIgnite, onSpeak, onDone, onHum, onRelease, onQuiet, loud };
  useEffect(() => {
    const clip = med;
    const burst = bang;
    if (!scratch.current) scratch.current = document.createElement("canvas");
    const key = scratch.current;
    let raf = 0;
    let closed = false;
    let phase: "veil" | "in" | "med" | "hold" | "ring" | "dip" | "gap" | "bang" | "dark" | "quote" | "words" | "dawn" = "veil";
    let phaseAt = performance.now();
    let keyed = false;
    let lastStamp = -1;
    let head = { x: 0.5, y: 0.3 };
    let hummed = false;
    let lit = false;
    let spoke = false;
    const enter = (next: typeof phase) => {
      phase = next;
      phaseAt = performance.now();
    };
    const finish = () => {
      if (closed || halt.current) return;
      closed = true;
      bag.current.onQuiet();
      if (clip) clip.pause();
      if (burst) burst.pause();
      bag.current.onDone();
    };
    const keyFrame = () => {
      if (!clip || !clip.videoWidth) return;
      const w = clip.videoWidth;
      const h = clip.videoHeight;
      if (key.width !== w || key.height !== h) {
        key.width = w;
        key.height = h;
      }
      const ktx = key.getContext("2d", { willReadFrequently: true });
      if (!ktx) return;
      ktx.drawImage(clip, 0, 0, w, h);
      const img = ktx.getImageData(0, 0, w, h);
      const d = img.data;
      let minX = w;
      let minY = h;
      let maxX = 0;
      let maxY = 0;
      let seen = 0;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i] ?? 0;
        const g = d[i + 1] ?? 0;
        const b = d[i + 2] ?? 0;
        const gn = g - Math.max(r, b);
        if (g > 60 && gn > 24) {
          d[i + 3] = 0;
          continue;
        }
        if (gn > 8 && g > 36) {
          const t = Math.min(1, (gn - 8) / 36);
          d[i + 3] = Math.round(255 * (1 - t));
          d[i + 1] = Math.min(g, Math.max(r, b));
        }
        if ((d[i + 3] ?? 0) > 40) {
          const p = i >> 2;
          const x = p % w;
          const y = (p / w) | 0;
          if ((x & 1) === 0 && (y & 1) === 0) {
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
            seen += 1;
          }
        }
      }
      ktx.putImageData(img, 0, 0);
      keyed = true;
      if (seen > 20 && maxY > minY) head = { x: (minX + maxX) / 2 / w, y: (minY + (maxY - minY) * 0.055) / h };
    };
    if (clip) {
      clip.muted = true;
      clip.loop = false;
      clip.pause();
      const park = () => {
        try { clip.currentTime = 0; } catch { /* not seekable yet */ }
        keyFrame();
      };
      if (clip.readyState >= 2) park();
      else clip.addEventListener("loadeddata", park, { once: true });
    }
    if (burst) {
      burst.muted = true;
      burst.volume = 0;
      burst.pause();
    }
    if (burst && shell.current && burst.parentElement !== shell.current) {
      burst.playsInline = true;
      burst.style.position = "absolute";
      burst.style.width = "1px";
      burst.style.height = "1px";
      burst.style.opacity = "0";
      burst.style.pointerEvents = "none";
      shell.current.appendChild(burst);
    }
    const smooth = (t: number) => {
      const u = Math.max(0, Math.min(1, t));
      return u * u * (3 - 2 * u);
    };
    const quote = "And as all things have been & arose from one by the meditation of one: so all things have their birth from this one thing by adaptation.";
    const wrapQuote = (ctx: CanvasRenderingContext2D, maxW: number) => {
      const words = quote.split(" ");
      const lines: string[] = [];
      let line = "";
      for (const word of words) {
        const next = line ? `${line} ${word}` : word;
        if (line && ctx.measureText(next).width > maxW) {
          lines.push(line);
          line = word;
        } else line = next;
      }
      if (line) lines.push(line);
      return lines;
    };
    const lines = [
      { text: "WHAT HAPPENED?", type: 1.45, hold: 2.95, out: 0.42 },
      { text: "WHAT AM I?", type: 1.15, hold: 3.05, out: 0.42 },
    ];
    const wordAt = (t: number) => {
      let cursor = 0;
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]!;
        const span = line.type + line.hold + line.out;
        if (t < cursor + span) {
          const local = t - cursor;
          let alpha = 1;
          let shown = line.text;
          if (local < line.type) {
            const n = Math.max(1, Math.ceil(line.text.length * (local / line.type)));
            shown = line.text.slice(0, n);
          } else if (local > line.type + line.hold) alpha = 1 - (local - line.type - line.hold) / line.out;
          return { shown, alpha, done: false };
        }
        cursor += span + (i < lines.length - 1 ? 0.32 : 0);
      }
      return { shown: "", alpha: 0, done: true };
    };
    const smoother = (t: number) => {
      const u = Math.max(0, Math.min(1, t));
      return u * u * u * (u * (u * 6 - 15) + 10);
    };
    const FADE = 2.6;
    const HOLD = 0.45;
    const zoomNow = (local: number) => {
      const vid = clip && Number.isFinite(clip.duration) && clip.duration > 0.5 ? clip.duration : 10;
      const total = FADE + vid + HOLD;
      const elapsed = phase === "in"
        ? local
        : phase === "med"
          ? FADE + (clip ? clip.currentTime : 0)
          : phase === "hold"
            ? FADE + vid + local
            : total;
      return 0.2 + 0.8 * smoother(elapsed / total);
    };
    const drawFigure = (ctx: CanvasRenderingContext2D, width: number, height: number, alpha: number, zoom = 1, blur = 0) => {
      if (!keyed || alpha <= 0) return null;
      const side = Math.min(width, height) * 0.82 * zoom;
      const x = (width - side) / 2;
      const y = (height - side) / 2;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.filter = blur > 0.15 ? `blur(${blur}px)` : "none";
      ctx.drawImage(key, x, y, side, side);
      ctx.filter = "none";
      ctx.restore();
      return { x, y, side };
    };
    const tick = (now: number) => {
      if (closed || halt.current) return;
      const local = (now - phaseAt) / 1000;
      const view = board.current;
      const root = shell.current;
      if (view && root) {
        const rect = view.getBoundingClientRect();
        const dpr = Math.min(3, window.devicePixelRatio || 1);
        const bw = Math.max(1, Math.floor(rect.width * dpr));
        const bh = Math.max(1, Math.floor(rect.height * dpr));
        if (view.width !== bw || view.height !== bh) {
          view.width = bw;
          view.height = bh;
        }
        const ctx = view.getContext("2d");
        if (ctx && rect.width > 2) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, rect.width, rect.height);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          if (phase === "veil") {
            if (clip && clip.readyState >= 2 && !keyed) keyFrame();
            const u = smooth(local / 3);
            drawFigure(ctx, rect.width, rect.height, u, 0.2, (1 - u) * 18);
            if (local >= 3) enter("in");
          } else if (phase === "in") {
            if (clip && clip.readyState >= 2 && !keyed) keyFrame();
            drawFigure(ctx, rect.width, rect.height, 1, zoomNow(local));
            if (local >= FADE) {
              if (clip) void clip.play().catch(() => {});
              enter("med");
            }
          } else if (phase === "med") {
            const stamp = clip ? clip.currentTime : 0;
            if (clip && clip.readyState >= 2 && stamp !== lastStamp) {
              lastStamp = stamp;
              keyFrame();
            }
            drawFigure(ctx, rect.width, rect.height, 1, zoomNow(local));
            const ended = !clip || clip.ended || (clip.duration > 0 && stamp >= clip.duration - 0.05);
            if ((ended && keyed) || local > 12.5) enter("hold");
          } else if (phase === "hold") {
            drawFigure(ctx, rect.width, rect.height, 1, zoomNow(local));
            if (local >= HOLD) enter("ring");
          } else if (phase === "ring") {
            if (!hummed) {
              hummed = true;
              bag.current.onHum();
            }
            const place = drawFigure(ctx, rect.width, rect.height, 1);
            const dur = 2.7;
            const u = 1 - (1 - Math.min(1, local / dur)) ** 2;
            const fx = place ? place.x + head.x * place.side : rect.width / 2;
            const fy = place ? place.y + head.y * place.side : rect.height * 0.38;
            const far = Math.hypot(Math.max(fx, rect.width - fx), Math.max(fy, rect.height - fy)) + 12;
            const radius = far * (1 - u);
            if (radius > 0.6) {
              ctx.beginPath();
              ctx.arc(fx, fy, radius, 0, Math.PI * 2);
              ctx.strokeStyle = "rgba(255,255,255,0.94)";
              ctx.lineWidth = 1.35;
              ctx.stroke();
            }
            if (local >= dur) {
              bag.current.onRelease();
              enter("dip");
            }
          } else if (phase === "dip") {
            drawFigure(ctx, rect.width, rect.height, 1 - smooth(local / 0.45));
            if (local >= 0.45) enter("gap");
          } else if (phase === "gap") {
            if (local >= 1) {
              if (burst) {
                burst.muted = false;
                burst.volume = bag.current.loud();
                try { burst.currentTime = 0; } catch { /* not seekable yet */ }
                void burst.play().catch(() => {});
              }
              enter("bang");
            }
          } else if (phase === "bang") {
            const dur = burst && Number.isFinite(burst.duration) && burst.duration > 0 ? burst.duration : 15;
            const seen = burst ? burst.currentTime : local;
            const left = dur - seen;
            const alpha = left < 3.6 ? Math.max(0, left / 3.6) : 1;
            if (burst) burst.volume = alpha * bag.current.loud();
            if (burst && burst.videoWidth) {
              const vw = burst.videoWidth;
              const vh = burst.videoHeight;
              const fx = 0.44;
              const fy = 0.46;
              const scale = Math.max(
                rect.width / (2 * fx * vw),
                rect.width / (2 * (1 - fx) * vw),
                rect.height / (2 * fy * vh),
                rect.height / (2 * (1 - fy) * vh),
              );
              const dw = vw * scale;
              const dh = vh * scale;
              ctx.save();
              ctx.globalAlpha = alpha;
              ctx.drawImage(burst, rect.width / 2 - fx * dw, rect.height / 2 - fy * dh, dw, dh);
              ctx.restore();
            }
            const ended = !burst || burst.ended || (seen > 0.3 && left <= 0.04) || local > dur + 0.6;
            if (ended) {
              if (burst) {
                burst.volume = 0;
                burst.pause();
              }
              enter("quote");
            }
          } else if (phase === "quote") {
            const fadeIn = 1.6;
            const hold = 6;
            const fadeOut = 1.3;
            let alpha = 1;
            if (local < fadeIn) alpha = smooth(local / fadeIn);
            else if (local > fadeIn + hold) alpha = 1 - smooth((local - fadeIn - hold) / fadeOut);
            if (local >= fadeIn + hold + fadeOut) enter("words");
            else if (alpha > 0.01) {
              const size = Math.max(18, Math.min(28, rect.width * 0.05));
              ctx.save();
              ctx.globalAlpha = alpha;
              ctx.fillStyle = "rgba(244, 236, 214, 0.96)";
              ctx.font = `italic 460 ${size}px Fraunces, "Iowan Old Style", Palatino, Georgia, serif`;
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              const lines = wrapQuote(ctx, Math.min(rect.width * 0.8, 620));
              const lead = size * 1.48;
              const block = lines.length * lead + size * 1.35;
              let y = rect.height / 2 - block / 2 + lead / 2;
              for (const line of lines) {
                ctx.fillText(line, rect.width / 2, y);
                y += lead;
              }
              ctx.font = `italic 460 ${Math.max(13, size * 0.62)}px Fraunces, Palatino, Georgia, serif`;
              ctx.fillStyle = "rgba(232, 197, 106, 0.92)";
              ctx.fillText("— Hermes", rect.width / 2, y + size * 0.45);
              ctx.restore();
            }
          } else if (phase === "dark") {
            if (local >= 2) enter("words");
          } else if (phase === "words") {
            const word = wordAt(local);
            if (word.done) enter("dawn");
            else if (word.shown && word.alpha > 0) {
              const size = 15;
              ctx.save();
              ctx.globalAlpha = Math.max(0, word.alpha);
              ctx.fillStyle = "#e8c56a";
              ctx.font = `500 ${size}px Outfit, system-ui, sans-serif`;
              ctx.letterSpacing = "0.22em";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(word.shown, rect.width / 2, rect.height / 2);
              ctx.letterSpacing = "0px";
              ctx.restore();
            }
          } else {
            if (!lit) {
              lit = true;
              bag.current.onIgnite();
            }
            root.style.opacity = "0";
            root.style.pointerEvents = "none";
            if (!spoke && local >= 2) {
              spoke = true;
              bag.current.onSpeak();
            }
            if (local >= 5.8) finish();
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      bag.current.onQuiet();
      if (clip) clip.pause();
      if (burst) burst.pause();
    };
  }, [bang, med]);
  return (
    <div ref={shell} className="absolute inset-0 z-[90] bg-black">
      <canvas ref={board} className="h-full w-full" />
      <button
        type="button"
        className="absolute right-[max(0.8rem,env(safe-area-inset-right))] bottom-[max(0.8rem,env(safe-area-inset-bottom))] z-10 rounded-full bg-black/45 px-4 py-2 text-xs text-white/80 ring-1 ring-white/30"
        onClick={() => {
          if (halt.current) return;
          halt.current = true;
          bag.current.onQuiet();
          if (med) med.pause();
          if (bang) bang.pause();
          bag.current.onDone();
        }}
      >
        Skip
      </button>
    </div>
  );
}

function OneVoice({ line, onDone, held }: { line: string; onDone: () => void; held: boolean }) {
  const [shown, setShown] = useState("");
  const [alpha, setAlpha] = useState(1);
  const doneRef = useRef(onDone);
  const heldRef = useRef(held);
  doneRef.current = onDone;
  heldRef.current = held;
  useEffect(() => {
    const full = line.toUpperCase();
    const type = Math.min(1.7, Math.max(0.55, full.length * 0.055));
    const hold = 3.05;
    const out = 0.42;
    const start = performance.now();
    let pausedAt = 0;
    let lost = 0;
    let raf = 0;
    const tick = (now: number) => {
      if (heldRef.current) {
        if (!pausedAt) pausedAt = now;
        raf = requestAnimationFrame(tick);
        return;
      }
      if (pausedAt) {
        lost += now - pausedAt;
        pausedAt = 0;
      }
      const t = (now - start - lost) / 1000;
      if (t < type) {
        setShown(full.slice(0, Math.max(1, Math.ceil(full.length * (t / type)))));
        setAlpha(1);
      } else if (t < type + hold) {
        setShown(full);
        setAlpha(1);
      } else if (t < type + hold + out) {
        setShown(full);
        setAlpha(1 - (t - type - hold) / out);
      } else {
        doneRef.current();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [line]);
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[64%] z-30 flex justify-center px-8" style={{ opacity: alpha }}>
      <p className="one-line max-w-sm text-center font-sans text-sm font-medium uppercase leading-snug tracking-[0.22em] text-[#e8c56a]">{shown}</p>
    </div>
  );
}

function PlayButton({ compact, onPlay }: { compact?: boolean; onPlay: () => void }) {
  return (
    <div className={"relative " + (compact ? "w-36 shrink-0" : "mt-2 w-full")}>
      <div className="play-glow pointer-events-none absolute -inset-x-1 -inset-y-1.5" />
      <button
        type="button"
        className="relative z-10 w-full overflow-hidden rounded-full bg-black py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
        onClick={onPlay}
      >
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          src="/ui/play-gold.mp4?v=2"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
        <span className="relative">Play</span>
      </button>
      <KeyHint k="Enter" />
    </div>
  );
}

function VolumeMix({
  muted,
  sfx,
  music,
  loot,
  onSfx,
  onMusic,
  onLoot,
  onMute,
  onClose,
}: {
  muted: boolean;
  sfx: number;
  music: number;
  loot: number;
  onSfx: (n: number) => void;
  onMusic: (n: number) => void;
  onLoot: (n: number) => void;
  onMute: () => void;
  onClose: () => void;
}) {
  const row = (label: string, value: number, onChange: (n: number) => void) => (
    <label className="mt-4 block text-[10px] uppercase tracking-[0.18em] text-white">
      <span className="flex items-center justify-between">
        {label}
        <span className="tabular-nums text-white/70">{Math.round(value * 100)}</span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(value * 100)}
        aria-label={label}
        className="mt-2 h-8 w-full accent-[#e8c56a]"
        onChange={(e) => onChange(Number(e.target.value) / 100)}
      />
    </label>
  );
  return (
    <div className="side-sheet absolute inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/70 p-3">
      <div className="side-fit w-full max-w-sm rounded-2xl bg-[#0c0d12] p-5 ring-1 ring-[#e8c56a]/80">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-3xl leading-none text-white side-title">Volume</h2>
          <button type="button" className="rounded-full px-3 py-1 text-sm text-white ring-1 ring-white/30" onClick={onClose}>
            Close
          </button>
        </div>
        {row("Sound effects", sfx, onSfx)}
        {row("Music", music, onMusic)}
        {row("Collectibles", loot, onLoot)}
        <button
          type="button"
          className={
            "mt-5 w-full rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a] " +
            (muted ? "opacity-70" : "")
          }
          style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
          onClick={onMute}
        >
          {muted ? "Muted" : "Mute"}
        </button>
      </div>
    </div>
  );
}

function PauseOne({ side }: { side: boolean }) {
  const board = useRef<HTMLCanvasElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = vid.current;
    const canvas = board.current;
    if (!video || !canvas) return;
    let dead = false;
    let raf = 0;
    const tick = () => {
      if (dead) return;
      raf = requestAnimationFrame(tick);
      if (video.readyState < 2 || !video.videoWidth) return;
      const css = canvas.clientWidth;
      if (css < 2) return;
      const bw = Math.max(1, Math.round(css));
      const bh = bw;
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, bw, bh);
      const frame = ctx.getImageData(0, 0, bw, bh);
      const d = frame.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i] ?? 0;
        const g = d[i + 1] ?? 0;
        const b = d[i + 2] ?? 0;
        const gn = g - Math.max(r, b);
        if (g > 70 && gn > 28) d[i + 3] = 0;
        else if (gn > 8) {
          d[i + 1] = Math.min(g, Math.max(r, b));
          d[i + 3] = Math.round(255 * (1 - Math.min(1, (gn - 8) / 28)));
        }
      }
      ctx.putImageData(frame, 0, 0);
    };
    const start = () => {
      video.play().catch(() => {});
    };
    video.addEventListener("canplay", start);
    start();
    raf = requestAnimationFrame(tick);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      video.removeEventListener("canplay", start);
      video.pause();
    };
  }, []);
  return (
    <div
      className={
        "pointer-events-none absolute z-[19] aspect-square h-[26vh] max-h-[180px] " +
        (side
          ? "top-16 right-[min(46vw,22rem)] -translate-x-1/2"
          : "right-3 bottom-[calc(46%-0.5rem)] landscape:bottom-[calc(40%-0.5rem)]")
      }
    >
      <video ref={vid} src="/ui/one-idle.mp4" muted loop playsInline preload="auto" className="hidden" />
      <canvas ref={board} className="h-full w-full" />
    </div>
  );
}

function TheOneMark({
  arrive,
  depart,
  rest,
  seal,
  absorbRef,
  releaseRef,
  keysRef,
  joyRef,
  simRef,
}: {
  arrive: boolean;
  depart: boolean;
  rest: boolean;
  seal: "" | "open" | "both" | "after";
  absorbRef: { current: boolean };
  releaseRef: { current: boolean };
  keysRef: { current: Set<string> };
  joyRef: { current: { ax: number; ay: number } };
  simRef: { current: { warpCharge?: number; warpFlash?: number; rebirth?: string } | null };
}) {
  const board = useRef<HTMLCanvasElement>(null);
  const restRef = useRef(rest);
  restRef.current = rest;
  const sealRef = useRef(seal);
  sealRef.current = seal;
  const departRef = useRef(depart);
  departRef.current = depart;
  const [here, setHere] = useState(!arrive);
  useEffect(() => {
    if (!arrive) {
      setHere(true);
      return;
    }
    setHere(false);
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setHere(true));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [arrive]);
  useEffect(() => {
    const canvas = board.current;
    if (!canvas) return;
    const imgs: Record<string, HTMLImageElement> = {};
    for (const name of ["n", "open", "fist", "throw", "warp-open", "warp-fist", "release", "release-out", "absorb-tap", "rest", "seal-open", "seal-fist", "seal-end", "move-u", "move-d", "move-l", "move-r", "dive"]) {
      const img = new Image();
      img.src = name === "dive" ? "/ui/one/dive.png?v=dive1" : `/ui/one/${name}.png?v=17`;
      imgs[name] = img;
    }
    let raf = 0;
    let dead = false;
    let grip = 0;
    let last = performance.now();
    let wasHeld = false;
    let play = false;
    let absorbHold = 0;
    let tapLeft = 0;
    let wasRelease = false;
    let holdT = 0;
    let closeLeft = 0;
    let side = 0;
    let wasWarp = false;
    let warpOpen = 0;
    let lift = 0;
    let diveT = 0;
    let wasClimb = false;
    const tick = (now: number) => {
      if (dead) return;
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const base = imgs.n;
      if (!base?.complete || !base.naturalWidth) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      const pw = parent.clientWidth;
      const ph = parent.clientHeight;
      if (pw < 2 || ph < 2) return;
      const landscape = pw > ph;
      // Idle figure bounds inside the shared sprite sheet. Every pose uses this frame.
      const boxL = 0.282;
      const boxT = 0.07;
      const boxW = 0.477;
      const boxH = 0.852;
      const charW = landscape ? Math.min(pw * 0.22, ph * 0.5) : pw * 0.46;
      const cssW = charW / boxW;
      const cssH = cssW * (base.naturalHeight / base.naturalWidth);
      const charLeft = landscape ? -pw * 0.02 : -pw * 0.04;
      const charTop = landscape ? ph - boxH * cssH + ph * 0.04 : ph * 0.64;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const bw = Math.max(1, Math.round(cssW * dpr));
      const bh = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      canvas.style.left = `${charLeft - boxL * cssW}px`;
      canvas.style.top = `${charTop - boxT * cssH - lift * (ph + cssH * 0.35)}px`;
      canvas.style.bottom = "auto";
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const held = absorbRef.current || keysRef.current.has("KeyE");
      const releasing = releaseRef.current || keysRef.current.has("Space") || keysRef.current.has("KeyF");
      const justUp = wasHeld && !held;
      if (held && !wasHeld) play = true;
      wasHeld = held;
      if (held) {
        absorbHold += dt;
        grip = Math.min(2, grip + dt * 7);
      } else if (play) grip = Math.min(2, grip + dt * 20);
      else grip = Math.max(0, grip - dt * 4.5);
      if (justUp && absorbHold < 0.18) {
        tapLeft = 0.48;
        play = false;
        grip = 0;
      }
      if (!held) absorbHold = 0;
      if (!held && grip >= 2) play = false;
      if (!held && tapLeft > 0) tapLeft = Math.max(0, tapLeft - dt);
      if (releasing) {
        holdT += dt;
        closeLeft = 0;
        side = 0;
      } else if (wasRelease) {
        closeLeft = Math.max(0, 0.16 - holdT);
        side = 0.48;
        holdT = 0;
      }
      wasRelease = releasing;
      if (!releasing) {
        if (closeLeft > 0) closeLeft = Math.max(0, closeLeft - dt);
        else if (side > 0) side = Math.max(0, side - dt);
      }
      const absorbPose = held || grip > 0.08;
      const live = simRef.current;
      const warping = !!live && ((live.warpCharge || 0) > 0 || (live.warpFlash || 0) > 0);
      if (warping && !wasWarp) warpOpen = 0.35;
      wasWarp = warping;
      if (!warping) warpOpen = 0;
      else if (warpOpen > 0) warpOpen = Math.max(0, warpOpen - dt);
      const joy = joyRef.current;
      const keys = keysRef.current;
      const climbing = departRef.current;
      if (climbing) {
        if (!wasClimb) diveT = 0;
        diveT += dt;
      } else diveT = 0;
      wasClimb = climbing;
      lift = 0;
      const handing = climbing && diveT < 0.32;
      let mx = joy.ax;
      let my = joy.ay;
      if (keys.has("KeyA") || keys.has("ArrowLeft")) mx -= 1;
      if (keys.has("KeyD") || keys.has("ArrowRight")) mx += 1;
      if (keys.has("KeyW") || keys.has("ArrowUp")) my += 1;
      if (keys.has("KeyS") || keys.has("ArrowDown")) my -= 1;
      const steer = Math.hypot(mx, my);
      let moveName = "";
      if (steer >= 0.18) {
        const a = Math.atan2(my, mx);
        moveName = a >= Math.PI / 4 && a < (3 * Math.PI) / 4
          ? "move-u"
          : a >= -Math.PI / 4 && a < Math.PI / 4
            ? "move-r"
            : a >= (-3 * Math.PI) / 4 && a < -Math.PI / 4
              ? "move-d"
              : "move-l";
      }
      const posed = sealRef.current === "open" ? "seal-open" : sealRef.current === "both" ? "seal-fist" : sealRef.current === "after" ? "seal-end" : "";
      const collapsing = !!(live && live.rebirth === "hole");
      const name = collapsing
        ? "n"
        : handing
        ? "rest"
        : posed
        ? posed
        : warping
        ? warpOpen > 0 ? "warp-open" : "warp-fist"
        : tapLeft > 0
          ? "absorb-tap"
          : absorbPose
            ? grip < 0.7 ? "n" : grip < 1.45 ? "open" : "fist"
            : (releasing || closeLeft > 0) ? "release" : side > 0 ? "release-out" : moveName ? moveName : restRef.current ? "rest" : "n";
      const diving = climbing && diveT >= 0.32 && imgs.dive?.complete && imgs.dive.naturalWidth;
      if (diving) {
        const dive = imgs.dive;
        const elapsed = diveT - 0.32;
        const burst = 0.4;
        const extra = 1.5;
        const aspect = dive.naturalWidth / Math.max(1, dive.naturalHeight);
        const baseH = landscape ? Math.min(pw * 0.46, ph * 0.78) : pw * 0.96;
        let rush = 1;
        let scale = 0.04;
        if (elapsed <= burst) {
          const u = elapsed / burst;
          rush = u * u * u;
          scale = Math.max(0.04, 1 - rush * 0.96);
        } else {
          const e = Math.min(1, (elapsed - burst) / extra);
          rush = 1;
          scale = 0.04 + (0.008 - 0.04) * e;
        }
        const cssHd = Math.max(1, baseH * scale);
        const cssWd = cssHd * aspect;
        const homeX = charLeft + boxW * cssW * 0.5;
        const homeY = charTop + boxH * cssH * 0.5;
        const tx = aimPoint.on ? aimPoint.x : pw * 0.5;
        const ty = aimPoint.on ? aimPoint.y : ph * 0.42;
        const cx = homeX + (tx - homeX) * rush;
        const cy = homeY + (ty - homeY) * rush;
        const dprD = Math.min(2, window.devicePixelRatio || 1);
        const dbw = Math.max(1, Math.round(cssWd * dprD));
        const dbh = Math.max(1, Math.round(cssHd * dprD));
        if (canvas.width !== dbw || canvas.height !== dbh) {
          canvas.width = dbw;
          canvas.height = dbh;
        }
        canvas.style.width = `${cssWd}px`;
        canvas.style.height = `${cssHd}px`;
        canvas.style.left = `${cx - cssWd / 2}px`;
        canvas.style.top = `${cy - cssHd / 2}px`;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, dbw, dbh);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(dive, 0, 0, dbw, dbh);
        return;
      }
      const sprite = imgs[name]?.complete && imgs[name].naturalWidth ? imgs[name] : base;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, bw, bh);
      ctx.imageSmoothingEnabled = false;
      if (posed) {
        const k = 0.822;
        ctx.drawImage(sprite, bw * 0.0847, bh * 0.0119, bw * k, bh * k);
      } else {
        ctx.drawImage(sprite, 0, 0, bw, bh);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
    };
  }, [absorbRef, releaseRef, keysRef, simRef]);
  return (
    <canvas
      ref={board}
      aria-hidden
      className="one-mark pointer-events-none absolute z-[18]"
      style={{
        opacity: here ? 1 : 0,
        transition: arrive ? "opacity 3.8s ease" : "none",
      }}
    />
  );
}

function UpgradeBloom({ label }: { label: string }) {
  const sparks = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 + 0.2;
    const dist = 78 + (i % 4) * 28;
    return { dx: Math.cos(a) * dist, dy: Math.sin(a) * dist * 0.72, delay: (i % 5) * 0.04 };
  });
  return (
    <div className="pointer-events-none absolute inset-0 z-[80] overflow-hidden">
      <div className="upgrade-flash absolute inset-0" />
      <div className="absolute top-[40%] left-1/2">
        <span className="upgrade-ring" />
        <span className="upgrade-ring upgrade-ring-late" />
        <span className="upgrade-ring upgrade-ring-later" />
        {sparks.map((spark, i) => (
          <span
            key={i}
            className="upgrade-spark"
            style={{
              ["--dx" as string]: `${spark.dx}px`,
              ["--dy" as string]: `${spark.dy}px`,
              animationDelay: `${spark.delay}s`,
            }}
          />
        ))}
      </div>
      <div className="upgrade-title absolute inset-x-6 top-[18%] text-center">
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#f4e2a8]">Upgraded</p>
        <p className="font-display text-4xl leading-none text-white">{label}</p>
      </div>
    </div>
  );
}

const AFFINITY_CARDS = [
  { name: "Aggressive", line: "Ships and the world hit harder. Scouts hunt enemies, and mines pay more." },
  { name: "Explorers", line: "The world grows a little faster. Scouts trade with free worlds for gold, diamonds, and helium-3." },
  { name: "Warden", line: "The world and its ships take less damage. From three stars a ward turns shots aside, and its scouts guard Earth and Nibiru." },
  { name: "Manna", line: "The world grows twice as fast. Ships come home and stay. It does not fire, and it is easier to hurt." },
];

function AffinityWindow({
  sim,
  bodyId,
  tick,
  onPick,
  onClose,
}: {
  sim: Sim;
  bodyId: number;
  tick: number;
  onPick: (index: number) => void;
  onClose: () => void;
}) {
  const body = sim.bodies.find((b) => b.id === bodyId && !b.dead && b.kind === "planet" && b.team === 0);
  if (!body || Math.floor(body.life) < 1) return null;
  const locked = !!(body.affinityLock || Math.floor(body.life) >= 4);
  return (
    <div className="side-sheet absolute inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/75 p-3" data-tick={tick}>
      <div className="side-fit flex max-h-[min(88%,100dvh-1.5rem)] w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-[#0c0d12] ring-1 ring-[#e8c56a]/80">
        <div className="flex items-start justify-between gap-3 px-5 pt-4 pb-2">
          <div className="min-w-0">
            <p className="truncate text-[10px] uppercase tracking-[0.22em] text-[#f4e2a8]">{body.name}</p>
            <h2 className="font-display text-3xl leading-none text-white side-title">Affinity</h2>
          </div>
          <button type="button" className="shrink-0 rounded-full px-3 py-1 text-sm text-white ring-1 ring-white/30" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-5 pb-5">
          <p className="text-[12px] leading-snug text-white/75">
            {locked ? "This choice is locked. Four stars set a civilization, and it stays." : "Choose how this world lives. The choice locks at four stars."}
          </p>
          {AFFINITY_CARDS.map((card, index) => {
            const on = body.affinity === index;
            return (
              <button
                key={card.name}
                type="button"
                disabled={locked}
                aria-pressed={on}
                className={
                  "block w-full rounded-2xl px-3.5 py-3 text-left ring-1 ring-[#e8c56a] disabled:opacity-100 " +
                  (on ? "bg-primary text-[#1a1203]" : "bg-black/40 text-white")
                }
                onClick={() => onPick(index)}
              >
                <span className="block text-sm font-semibold">{card.name}</span>
                <span className={"mt-1 block text-[12px] leading-snug " + (on ? "text-[#1a1203]/80" : "text-white/75")}>{card.line}</span>
              </button>
            );
          })}
          <p className="pt-1 text-[11px] leading-snug text-white/55">At seven stars, empathy turns an Aggressive world into Explorers, and wars go quiet.</p>
        </div>
      </div>
    </div>
  );
}

function GuideBook({ onClose, onHints }: { onClose: () => void; onHints: () => void }) {
  return (
    <div className="side-sheet absolute inset-0 z-[60] flex items-end justify-center bg-black/75 p-3 sm:items-center">
      <div className="side-fit flex max-h-[88%] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-[#0c0d12] ring-1 ring-[#e8c56a]/80">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <p className="inline-flex h-3 items-center" aria-label="MindXOne">
              <img src="/ui/logo.png?v=1" alt="" className="h-full w-auto" />
            </p>
            <h2 className="font-display text-3xl leading-none text-white side-title">Guide</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-full bg-cover bg-center px-3 py-1 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
              onClick={onHints}
            >
              Hints
            </button>
            <button type="button" className="rounded-full px-3 py-1 text-sm text-white ring-1 ring-white/30" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4 text-[15px] leading-snug text-white/90">
          <GuideBlock title="Star Lord controls">
            <p><span className="text-[#e8c56a]">Move.</span> The stick, or W A S D and the arrow keys. The star keeps its drift when you let go. Farther from the center of the stick, the stronger the thrust.</p>
            <p><span className="text-[#e8c56a]">Controller.</span> An Xbox or PlayStation pad uses the same actions. The left stick moves. RT / R2 is Release. LT / L2 is Absorb. A / Cross confirms, loots, and lands. B / Circle is Black Hole in the sky and Leave on the ground. Y / Triangle is Evolve in the sky and Energy on the ground. X / Square opens Events. Menu / Options pauses. View / Share saves. LB / L1 is volume. RB / R1 is Warp in the sky and The One on the ground. The corner label switches to Keyboard, Xbox, or PlayStation based on the last thing you used, and the button marks follow it.</p>
            <p><span className="text-[#e8c56a]">Camera.</span> Drag the sky to turn the view. Pinch, or scroll, to zoom. Center (C) snaps the view back onto the star.</p>
            <p><span className="text-[#e8c56a]">Select.</span> Tap a body. Absorb, Release, Land, Warp, Evolve, and Manage all act on the current selection.</p>
            <p><span className="text-[#e8c56a]">Absorb (E).</span> A tap takes the nearest loose body. Hold it and the star keeps pulling the next body into orbit. The name under the button is what you are holding.</p>
            <p><span className="text-[#e8c56a]">Release (F or Space).</span> Throws what you are holding. Hold the button and a gold fill climbs it. The longer the hold, the harder the throw. A full hold leaves at about ten times the speed of a tap, and it aims toward a nearby enemy. The button rings red when the throw is a planet.</p>
            <p><span className="text-[#e8c56a]">Black Hole (B).</span> Asks first. It needs a Brilliant Star or hotter. At 90% of a singularity the same button is a gamma ray burst. Standing on a black hole’s warning, B seals the hole instead of opening one.</p>
            <p><span className="text-[#e8c56a]">Evolve (U).</span> Always on screen in the sky. It opens the selected world’s upgrades, or your star’s if no world is selected. Land (Enter) sits to its right when the selected world has life.</p>
            <p><span className="text-[#e8c56a]">Warp (V).</span> Appears once warp is charged. Jumps to another part of the universe.</p>
            <p><span className="text-[#e8c56a]">Resources.</span> 1 gold, 2 diamonds, 3 helium-3, 4 manna. Each opens that store.</p>
            <p><span className="text-[#e8c56a]">Events (J).</span> The line under the center button is the latest thing that happened. Open it for the history and the year of each entry.</p>
            <p><span className="text-[#e8c56a]">Pause (P).</span> Volume is beside it (M). Save is K. In the save window, pick a file, then Save writes this visit over it or Load restores it. On the title screen, L opens Load. While paused: Guide is G, Create Planet is C, Manage is N. Manage can Land, Destroy, or Evolve the selection. Escape closes the open sheet. Pixel Version is the chunky picture. HD Version is the original art. The switch is under Guide, and on the title screen. Sound does not change.</p>
          </GuideBlock>
          <GuideBlock title="Land controls">
            <p><span className="text-[#e8c56a]">Move.</span> The same stick, or W A S D and the arrows. He flies as soon as he moves, at the old walking pace. After three seconds of uninterrupted flight he reaches full flight speed. Release and he stops. Standing still over water hovers. Flight crosses water.</p>
            <p><span className="text-[#e8c56a]">Energy (Q).</span> Hold it while he is moving and he breaks the sound barrier, whether or not the Energy bar has charge. The barrier still spends Energy while the bar has any. When the bar is empty he stays supersonic, but the equipped art does not pour off him and he does not climb past the barrier. While the bar has charge he climbs further, thirty percent past supersonic, or seventy percent if Lightning is equipped. Release Energy and he drops back to ordinary flight. Hold Energy while he is standing still to fill the bar. It fills in about seven seconds, and the longer the hold, the faster it climbs. A short tap, when he is not already dashing, opens the art wheel and stops time.</p>
            <p><span className="text-[#e8c56a]">Art wheel.</span> Push the stick toward a slot, or press 1 through 5. 1 Air, 2 Ki, 3 Fire, 4 Ice, 5 Lightning. Slots stay blank until that art is earned. The mark on the Energy button is the art equipped now.</p>
            <p><span className="text-[#e8c56a]">Melee (E).</span> Tap to punch. Hold, then release, to kick. A kick lunges the way he is facing.</p>
            <p><span className="text-[#e8c56a]">Energy Attack (F or Space).</span> A tap fires the equipped art. Hold it and a gold circle fills the button. Release to fire the charged attack. Hold Lightning and, after one second of rising, bolts keep coming until you release or the Energy bar is empty.</p>
            <p><span className="text-[#e8c56a]">Loot / Eat (R).</span> Appears above Energy when something can be taken. Fruit offered by a woman is Eat. It restores 30% Energy. The Ark is different: hold the button. It counts down from ten seconds, and releasing stops the pull.</p>
            <p><span className="text-[#e8c56a]">Leave (L).</span> Asks before you return to the sky. Y or Enter confirms. N refuses. On the ground, L is Leave, not Load.</p>
            <p><span className="text-[#e8c56a]">People and camera.</span> Tap a person to learn their name. The camera eases in, and eases back out when you tap the ground. Scroll or pinch to zoom.</p>
            <p><span className="text-[#e8c56a]">Pause, volume, save, events.</span> Same keys as the sky: P, M, K, J. Guide is in the pause menu. Map, beside Guide, is this world: every tile, the paths between them, and the key buildings. The gold hole is you. North is up. Pinch or use the buttons to zoom.</p>
            <p><span className="text-[#e8c56a]">The One (O).</span> Sits under the Energy bar. Manna buys Flight Speed, Energy, Charge Speed, Defense, Melee, and Health. Each has three levels. Every level is half again as strong. They cost 100 tons, then 1,000, then 10,000. Manage still holds Land, Destroy, and Evolve.</p>
          </GuideBlock>
          <GuideBlock title="The One">
            <p>You are The One. Star Lord is the sky. Land is a world under your feet. Falling does not wipe what you own. Gold, diamonds, helium-3, manna, ship and star upgrades, Ki, and the system you already hold all stay.</p>
          </GuideBlock>
          <GuideBlock title="Your star">
            <p>The tall bar is mass. A brown dwarf is cold and slow. It climbs through yellow, white, and brilliant, then toward a singularity. Empty mass burns the star out. The One pauses, says “Pity…”, finds a new brown dwarf, and says “Let’s try this one.” There is no game over. Gold, diamonds, helium-3, manna, and unlocks stay. The star is new. A full bar collapses it the same way.</p>
            <p>The thin rainbow bar is consciousness: the stars of every world still loyal to you, out of 42. Higher consciousness draws stronger enemies and stronger help.</p>
            <p>Evolve, on your star, buys Hull, Gravity well, Drive, and Appetite. Hull soaks damage. Gravity reaches farther. Drive moves faster. Appetite gets more mass from what you swallow.</p>
            <p>Black Hole needs a Brilliant Star or hotter. Yes turns the star into a black hole. The system is squeezed in and destroyed, then The One wakes on a new brown dwarf. Each world the hole swallows leaves ten tons of manna for every star it had. Your stores stay. At 90% of a singularity the button is a gamma ray burst instead. It clears the sky, the stores stay, and he wakes on a new brown dwarf.</p>
            <p>Warp jumps once it is charged. Black holes pull and do not give mass back. A hot enough star can climb out. Stand on the warning and close the hole.</p>
          </GuideBlock>
          <GuideBlock title="Worlds">
            <p>Catch a planet and it takes an orbit. Rocks and ice are mines. Gold, diamonds, and helium-3 come off them. Ten tons of gold mint one ton of manna. Manna buys the next star of consciousness on a world. The second and third stars cost twice as much. Life grows into stars of consciousness, up to seven. One star wakes the world and launches ships. Three stars can change its fate. Four stars lock an affinity. Five stars ascend the system. Seven stars is empathy: wars go quiet.</p>
            <p>Create Planet forges a world from gold, diamonds, and helium-3. Size, color, rings, tilt, a moon, and a near or far orbit are yours. A moon levels the world faster and costs more. Name it Earth or Nibiru and it becomes that world, with that world’s people and sky.</p>
            <p>Evolve a world for Growth, Crust, Moons, Bounty, and Beacon. Ships from that world can take Armor, Guns, Engines, Hold, and Wings.</p>
            <p>Affinity is inside Manage, beside the selected world's name. The four choices are Aggressive, Explorers, Warden, and Manna. Aggressive hits harder, hunts, and mines more. Explorers grow a little faster and their scouts trade. Warden takes less damage and, from three stars, turns shots aside. Manna grows twice as fast, calls its ships home, and does not fire. At four stars the choice locks. Seven stars is empathy: an Aggressive world becomes Explorers, and wars go quiet.</p>
            <p>Scouts haul ore and can drag moons and far worlds home. At six stars they hunt prizes. Friendly visitors raise consciousness. Nibiru may raid Earth and strip its stars if Earth is still young. Land once a world has life. On the ground, Land becomes Leave.</p>
          </GuideBlock>
          <GuideBlock title="Thanastra">
            <p>A world at four stars starts building Thanastra, a planet-sized weapon in orbit. Forging it from the star’s Evolve menu finishes it with a great deal of gold, helium-3, and diamonds.</p>
            <p>Select Thanastra and it fires at enemy worlds. Absorb it and the star eats a planet’s worth of gold and helium-3. While it is still under construction, mining pays half.</p>
          </GuideBlock>
          <GuideBlock title="Enemies">
            <p>Foreign stars arrive with their own worlds and ships. Raiders and armadas hunt what you hold. Scouts report them before they close. Your ships fight back. Worlds at war send fleets at each other. When every ship of a foreign star is gone, that star goes quiet. Catch it. Seven worlds already in orbit will not turn it away.</p>
            <p>A shield bar means a visitor is protected. Super enemies and black-hole warships are announced on the left.</p>
          </GuideBlock>
          <GuideBlock title="The Accursed One">
            <p>On the ground, the hall, the lab, the dojo, and the space station are the heart of a world. Destroy the hall, the lab, and the dojo and the world falls to one star. Destroy the station as well and it goes barren. Either way, that world names you The Accursed One.</p>
            <p>The keeper in a dojo can start a duel: the master, a student, or, once you have a child on that world, the Star Pupil. A student is an ordinary fight. What a master learns stays on that world. About one dojo in twenty is kept by a god, who stays for the whole game unless killed outside a duel. The master fights like a god and cannot hover before five stars. The first duel with a planet’s master is only punches and kicks. Later duels can use what that master has learned. A duel ends in a tap-out, not a death. Energy The One uses on the master is learned a hundred years later, at a third of The One’s power. If he never uses energy on that master, the master learns Air alone once the world reaches 3 stars. Students cannot use an art until 200 years after their master learned it. Ki is innate only on worlds of four stars or more. Below that, monks use Air and melee until The One shows the master an energy and the students have had those years to learn it. A god who fights with Ki does the same, and uses Air on a lesser world unless that god is the master and was shown Ki.</p>
            <p>An Accursed world leaves your side in Star Lord mode. It keeps its place in the sky, but its ships invade. They attack neighboring worlds, strip what they can, and fire on your star and on Thanastra. They attack on sight if you land again. The sanctuary will not open while they still name you. Raise that world back to four stars and the name is lifted.</p>
          </GuideBlock>
          <GuideBlock title="On the ground">
            <p>He flies the moment he moves, first at a walking pace, then at full flight speed after three seconds. He still comes down on the pad or the pyramid, and the impact shakes the ground. Flight is quiet. He stops against people. At supersonic speed he knocks them back. Holding Energy breaks the barrier even on an empty bar. The art around him only appears while the bar still has Energy.</p>
            <p>Towns, homes, farms, sanctuaries, bases, stations, and fuel yards belong to that world. Walk into a door to enter. At night, homes hold two to four people, some asleep. By day, fewer are home. Walls, desks, and hulls are solid.</p>
            <p>A pale opening at the edge of a tile is a road. North of town, the scenic road reaches the sanctuary. West is the neighborhood, then the bank, and south of the houses the farm. East is the dojo, with the base north of it and the abandoned temple south. South of town the camera tips to the horizon, then the pyramid. The slopes are solid. The stairs are the way down, and the door is cut into the base. Inside is a gold room. Hold Loot on the Ark for ten seconds. South of the pyramid a high-tech road reaches the station. The station’s left side is the command center. Its right side is the launch pads. From the station, one road is the beach overlook and the other is the beach.</p>
            <p>Farm fruit can be eaten. Crops burn if a fire attack hits them. The banker stands behind the counter. A few worlds grow one sky-tree, in the town square or on a quiet tile. Three to five monks kneel to it. Cut it down and those monks stand, fight, and never forget who destroyed it. At the station, rockets stand on painted launch pads. Some worlds keep a large exotic ship there instead. Ancient temples open into labyrinths. Gold pottery, artifacts, and sarcophagi can be looted. The chest is the hardest to find and pays far more.</p>
            <p>When someone falls by The One’s hand, they may drop gold. A gold piece is common. A gold nugget is rare and worth more. Manna, a small white-gold pyramid, is very rare. Invaders carry nuggets. Their leaders, and the key people of a world, carry manna. Anything that can be taken has a gold glow. Walk up and use Loot.</p>
          </GuideBlock>
          <GuideBlock title="Prominence">
            <p>The bar at the top of Land mode sits between Yin and Yang. It belongs to that planet alone. What you do on one world does not follow you to the next.</p>
            <p>Raising a world’s stars with manna, or stopping an invasion, walks the star toward Yang. Outside a war, breaking houses and lamps, killing people, stripping a world’s stars, or throwing a living world away walks it toward Yin. During an invasion, damage to buildings and objects is forgiven and does not move the bar. Hitting an invader moves it toward Yang. Dropping an invader moves it a long way. Dropping the marshal or an invading god moves it further still.</p>
            <p>On the Yang side, women with fruit baskets meet The One on the landing pad and in town. Eat restores 30% Energy. The third offering from the same woman is an invitation to stay. Refuse once and she asks again. Accept and the screen fades. You are in her house, with her, and she tells you that you made her happy. Up to three women can share that house. It is theirs from then on. No one else lives there. The first time you approach the door she asks you to remember her, and she stays where she is. For one year she is pregnant, and a bright gold star hangs over her. Then she has one child: a smaller One, immortal, with half your power and defense, and every art you have unlocked. He is the Star Pupil in the dojo, he meditates over the sanctuary water, and in a war he fights. Invaders ignore him until he hits them. One child per planet.</p>
            <p>At half the bar toward Yang, the people of that planet bow when you are near. Many of them run to you and leave a gold coin. Take it or leave it. On the Yin side the women stay home, and soldiers follow instead.</p>
          </GuideBlock>
          <GuideBlock title="Consciousness">
            <p>On the ground the thin rainbow bar is The One’s consciousness. It empties when he is hit, and every blow lands a fifth lighter than it would have. An unbroken spire slowly restores it while he stands nearby. At zero he does not die for good. The controls drop off the screen and the world fades to black, while the people around him keep moving. Star Lord mode then fades in. The controls come back, and only then does he take his star again and ask what happened. The system, the inventory, and his abilities are unchanged.</p>
          </GuideBlock>
          <GuideBlock title="Energy">
            <p>Air is always on the wheel. Fire is given the first time he meditates. Ice unlocks after 10,800 years of meditation. Ki unlocks after 16,200 years, and only by meditating on a world of three stars or higher. Lightning unlocks after 27,000 years, and only on a world of three stars or higher. Each sanctuary can grant only one of those powers, and one sitting can unlock only one, even if the years would cover more. The next power needs a sanctuary on another world.</p>
            <p>A tap of Energy Attack is a light cast. A hold fills the gold circle and spends a little Energy. A tap does not. Below one third of the bar, attacks are ordinary. At two thirds they hit twice as hard and reach twice as far. Full, they hit five times as hard and reach three times as far. Release at full and a ring leaves his body, the ground shakes, and the shock follows the equipped art.</p>
            <p>Air shoves from the hand and throws back whatever is in a flight path. It shows no extra light. Ki throws a blast. A longer hold throws a heavier beam, and while flying with Energy held, Ki wraps him so blows do not land. Fire throws one ball. A charged Fire attack is a flamethrower that only reaches full length when Energy is full and the gold circle is full. People it hits burn for three seconds. Buildings burn for ten. Gods do not burn. Ice throws a small fast icicle. A charged Ice attack is a long pale beam. Whoever it hits freezes for three seconds, and the burn goes out. A fire attack melts the ice. Lightning throws one bolt. Hold it and he rises for one second, arcs crackling off him. After that second, bolts pour from both hands until you let go or the bar is empty. Lightning spends the bar faster than the other arts and does the most damage.</p>
            <p>You can still be hit while charging. Walking breaks the pose, but the bar keeps filling until he is flying. Flight spends it.</p>
          </GuideBlock>
          <GuideBlock title="Meditation">
            <p>Stand on the sanctuary seat and meditate. The first time only, Yes does not ask how long. He sits for 2,160 years. The screen stays black while “2160 Years Later” is written, then the world fades back and Fire unlocks with the controls still hidden. That sanctuary will not grant another power. Every sitting after that brings the year slider back, from 100 to 2,160. Focus, bought with manna, raises that ceiling by 2,160 years, up to three times. The years add up across worlds.</p>
            <p>At 10,800 years, Ice can join the wheel. At 16,200, Ki can, but only while sitting on a world of three stars or higher, only at a sanctuary that has not given a power yet, and only one power per sitting. At 27,000 years, Lightning joins, on the same terms. Every sitting changes the weather, and sometimes the day turns to night or the night turns back to day. When an art unlocks, a thin white circle closes on his forehead, he charges for three seconds, and a harmless ring of that energy leaves his body. Meditation time counts toward Sol Time. It never passes Sol Time, because Sol Time is always increasing and meditation only increases while he sits.</p>
          </GuideBlock>
          <GuideBlock title="Invasions">
            <p>The first meditation always ends in an invasion. A longer sit is more likely to call the Vant: 100 years is a 5% chance, and 2,160 years is 33%. The slider shows the chance. If they come, large red letters say INVASION ALERT three times, and a klaxon sounds with each flash. Then the Vant are on the ground: mixed peoples in black. Each one carries either a plasma rifle or a plasma sword, and they punch when they get close. Hoods still mark some of them. Marshal Ash Vant waits at the space station. Two soldiers and a hooded fighter stay with him. His troops hold every tile until he falls. He has a great deal of health. They hunt the people and the animals, and they break the buildings. The seat under the sanctuary arch is the one thing they leave standing.</p>
            <p>A god walks with the first invasion, in their own colors, not in black. That god uses energy and melee only. The defending god does not turn on The One. If this world already has a god, that god leaves the shrine and crosses every tile to fight the Vant. A green crown marks them. During the invasion the people wear green arrows. The Marshal wears a red crown, his soldiers wear red triangles, and a red arrow on the edge of the screen points toward him. They hunt every invader on the tile they are standing on, and invader blows barely scratch them. The invading god turns on The One only if he comes close, or after the defending god has fallen. Later invasions bring a god half the time. A world of five stars or more can be invaded only when a god is helping the enemy.</p>
            <p>When the Marshal falls, the Vant on your tile run off the edge and vanish. The world names you a hero. People speak with respect. Some black pods are already on the ground. Others still fall while you are there, at supersonic speed, with the same crack and ground shake as The One’s landing. Invaders climb out of those. Escape pods can be destroyed in the air or after they land. Break one before it opens and that soldier never climbs out. Leave, or fall, before the Marshal is beaten, and a Vant star attacks your system. If a god is still invading when you leave, that star is a super enemy system instead. Destroy it and the invasion ends, but no one on the ground saw you do it, so you are not their hero.</p>
          </GuideBlock>
        </div>
      </div>
    </div>
  );
}

function GuideBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h3 className="font-display text-xl leading-none text-white">{title}</h3>
      {children}
    </section>
  );
}

function forgeTitle(raw: string) {
  const name = raw.trim();
  if (/^earth$/i.test(name)) return "Earth";
  if (/^nibiru$/i.test(name)) return "Nibiru";
  return "";
}

const forgeShots: Record<string, HTMLImageElement> = {};
function forgeShot(title: string) {
  const src = title === "Earth" ? "/planets/earth.jpg" : title === "Nibiru" ? "/planets/nibiru.jpg" : "";
  if (!src) return null;
  let img = forgeShots[src];
  if (!img) {
    img = new Image();
    img.src = src;
    forgeShots[src] = img;
  }
  return img.complete && img.naturalWidth > 0 ? img : null;
}

function WorldPreview({
  hue,
  size,
  rings,
  ringHue,
  tilt,
  moon,
  name,
}: {
  hue: number;
  size: number;
  rings: boolean;
  ringHue: number;
  tilt: number;
  moon: boolean;
  name: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const view = useRef({ hue, size, rings, ringHue, tilt, moon, name });
  view.current = { hue, size, rings, ringHue, tilt, moon, name };
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let frame = 0;
    let last = performance.now();
    let spin = 0;
    const tick = (now: number) => {
      const parent = canvas.parentElement;
      const ctx = canvas.getContext("2d");
      if (parent && ctx) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = Math.max(1, parent.clientWidth);
        const h = Math.max(1, parent.clientHeight);
        const bw = Math.max(1, Math.floor(w * dpr));
        const bh = Math.max(1, Math.floor(h * dpr));
        if (canvas.width !== bw || canvas.height !== bh) {
          canvas.width = bw;
          canvas.height = bh;
        }
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        spin += dt * 0.28;
        const spec = view.current;
        const title = forgeTitle(spec.name);
        const fit = Math.min(w, h);
        const rad = fit * (title ? 0.22 : spec.size === 0 ? 0.16 : spec.size === 2 ? 0.28 : 0.22);
        const cx = w * 0.5;
        const cy = h * 0.42;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        const ang = spin * 1.7;
        const mx = cx + Math.cos(ang) * rad * 2.05;
        const my = cy + Math.sin(ang) * rad * 0.42;
        const mr = rad * 0.32;
        const behind = Math.sin(ang) < 0;
        if (spec.moon && behind) drawForgeMoon(ctx, mx, my, mr);
        const shot = title ? forgeShot(title) : null;
        if (shot) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.clip();
          ctx.translate(cx, cy);
          ctx.rotate(spin);
          ctx.drawImage(shot, -rad, -rad, rad * 2, rad * 2);
          ctx.restore();
        } else {
          drawForgedGlobe(ctx, cx, cy, rad, spin, title === "Nibiru" ? 172 : title === "Earth" ? 205 : spec.hue, title ? false : spec.rings, spec.ringHue, title === "Earth" ? 23.44 : title === "Nibiru" ? 18.6 : spec.tilt);
        }
        if (spec.moon && !behind) drawForgeMoon(ctx, mx, my, mr);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

function WorldForge({
  sim,
  onClose,
  onForged,
}: {
  sim: Sim;
  onClose: () => void;
  onForged: (id: number) => void;
}) {
  const [hue, setHue] = useState(198);
  const [ringHue, setRingHue] = useState(42);
  const [size, setSize] = useState(1);
  const [rings, setRings] = useState(false);
  const [far, setFar] = useState(false);
  const [tilt, setTilt] = useState(18);
  const [moon, setMoon] = useState(false);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const cost = worldQuote(moon);
  const full = sim.bodies.filter((b) => !b.dead && b.kind === "planet" && b.locked && b.lane >= 0).length >= LANES.length;
  const sizes = ["Pluto", "Earth", "Jupiter"];
  function randomize() {
    setHue(Math.random() * 360);
    setRingHue(Math.random() * 360);
    setSize(Math.floor(Math.random() * 3));
    setRings(Math.random() < 0.55);
    setFar(Math.random() < 0.5);
    setTilt(Math.floor(Math.random() * 91));
    setMoon(Math.random() < 0.5);
    setNote("");
  }
  function buy() {
    const result = forgeWorld(sim, { hue, size, rings, ringHue, far, name, tilt, moon });
    if (typeof result === "number") {
      onForged(result);
      return;
    }
    setNote(result === "full" ? "Every orbit is already taken." : "Not enough gold, diamonds, and helium-3.");
  }
  const wide = useLandscape();
  const short = useShortLandscape();
  return (
    <div className={"absolute inset-0 z-50 flex bg-black " + (wide ? "flex-row" : "flex-col")}>
      <div
        className={"relative shrink-0 overflow-hidden bg-cover bg-center " + (wide ? (short ? "h-full w-[34%]" : "h-full w-[42%]") : "h-[30%] max-h-52 w-full")}
        style={{ backgroundImage: "url(/ui/forge-sky.jpg)" }}
      >
        <WorldPreview hue={hue} size={size} rings={rings} ringHue={ringHue} tilt={tilt} moon={moon} name={name} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-black" />
        <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-[10px] uppercase tracking-[0.22em] text-white">
          {forgeTitle(name) || name.trim() || "Unnamed"} · {forgeTitle(name) ? "Earth-size" : sizes[size]}
          {far ? " · far" : " · near"} · {Math.round(tilt)}°{moon ? " · moon" : ""}
        </p>
      </div>
      <div
        className={"flex min-h-0 flex-1 flex-col overflow-hidden bg-cover bg-center " + (wide ? "w-[58%]" : "")}
        style={{ backgroundImage: "url(/ui/forge-panel.jpg)" }}
      >
        <div className={"min-h-0 flex-1 overflow-y-auto " + (short ? "px-3 pt-2 pb-8" : wide ? "px-5 py-5" : "px-6 pb-8 pt-7")}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.22em] text-white">Create</p>
            <h2 className="font-display text-2xl leading-none text-white">New planet</h2>
          </div>
          <button type="button" className="shrink-0 text-sm text-white" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="mt-2 text-[11px] leading-snug text-white/85">It grows life. Name it Earth or Nibiru and it becomes that world.</p>
        <label className="mt-3 block text-[10px] uppercase tracking-[0.18em] text-white">
          Name
          <input
            value={name}
            aria-label="Name the new world"
            placeholder="Vesper"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="words"
            spellCheck={false}
            enterKeyHint="done"
            className="mt-1 w-full rounded-full bg-black/55 px-3 py-1.5 text-base text-white ring-1 ring-white/30 outline-none"
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === "Enter") {
                e.preventDefault();
                e.currentTarget.blur();
              }
            }}
            onChange={(e) => setName(e.target.value.slice(0, 24))}
          />
        </label>
        <div className="mt-3 flex gap-3">
          <HueWheel hue={hue} onHue={setHue} label="Color" />
          <div className={rings ? "" : "pointer-events-none opacity-35"}>
            <HueWheel hue={ringHue} onHue={setRingHue} label="Rings" />
          </div>
        </div>
        <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-white">Size</p>
        <div className="mt-1 flex gap-1.5">
          {sizes.map((label, index) => (
            <button
              key={label}
              type="button"
              className={
                "rounded-full px-2.5 py-1 text-[11px] ring-1 ring-[#e8c56a] " +
                (size === index ? "bg-primary text-[#1a1203]" : "bg-black/40 text-white")
              }
              onClick={() => setSize(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex gap-1.5">
          <button
            type="button"
            className={"rounded-full px-3 py-1 text-[11px] ring-1 ring-[#e8c56a] " + (rings ? "bg-primary text-[#1a1203]" : "bg-black/40 text-white")}
            onClick={() => setRings(true)}
          >
            Rings
          </button>
          <button
            type="button"
            className={"rounded-full px-3 py-1 text-[11px] ring-1 ring-[#e8c56a] " + (!rings ? "bg-primary text-[#1a1203]" : "bg-black/40 text-white")}
            onClick={() => setRings(false)}
          >
            No rings
          </button>
        </div>
        <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-white">Orbit</p>
        <div className="mt-1 flex gap-1.5">
          <button
            type="button"
            className={"rounded-full px-3 py-1 text-[11px] ring-1 ring-[#e8c56a] " + (!far ? "bg-primary text-[#1a1203]" : "bg-black/40 text-white")}
            onClick={() => setFar(false)}
          >
            Near
          </button>
          <button
            type="button"
            className={"rounded-full px-3 py-1 text-[11px] ring-1 ring-[#e8c56a] " + (far ? "bg-primary text-[#1a1203]" : "bg-black/40 text-white")}
            onClick={() => setFar(true)}
          >
            Far
          </button>
        </div>
        <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-white">Moon</p>
        <div className="mt-1 flex gap-1.5">
          <button
            type="button"
            className={"rounded-full px-3 py-1 text-[11px] ring-1 ring-[#e8c56a] " + (moon ? "bg-primary text-[#1a1203]" : "bg-black/40 text-white")}
            onClick={() => setMoon(true)}
          >
            Moon
          </button>
          <button
            type="button"
            className={"rounded-full px-3 py-1 text-[11px] ring-1 ring-[#e8c56a] " + (!moon ? "bg-primary text-[#1a1203]" : "bg-black/40 text-white")}
            onClick={() => setMoon(false)}
          >
            No moon
          </button>
        </div>
        <p className="mt-1 text-[10px] text-white/70">A moon levels this world faster and costs 20% more.</p>
        <label className="mt-3 block text-[10px] uppercase tracking-[0.18em] text-white">
          Axis tilt {Math.round(tilt)}°
          <input
            type="range"
            min={0}
            max={90}
            step={1}
            value={tilt}
            aria-label="Rotational axis tilt in degrees"
            className="mt-1 h-6 w-full accent-[#e8c56a]"
            onChange={(e) => setTilt(Number(e.target.value))}
          />
        </label>
        <button
          type="button"
          className="mt-3 w-fit rounded-full bg-black/40 px-3 py-1 text-[11px] text-white ring-1 ring-white/40"
          onClick={randomize}
        >
          Randomize
        </button>
        <p className="mt-3 text-[11px] text-white">{priceLine(cost)}</p>
        <p className="text-[10px] text-white/75">You hold {compactAmount(sim.gold, 8)} t gold · {compactAmount(sim.gems, 8)} t diamonds · {compactAmount(sim.he3, 8)} fl oz</p>
        {note || full ? <p className="mt-1 text-[11px] text-[#ffb089]">{note || "Every orbit is already taken."}</p> : null}
        <button
          type="button"
          disabled={full || !canAfford(sim, cost)}
          className="mt-3 rounded-full bg-cover bg-center px-4 py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:opacity-40"
          style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
          onClick={buy}
        >
          Create planet
        </button>
        </div>
      </div>
    </div>
  );
}

function oneBoost(rank: number) {
  const mul = Math.pow(1.5, Math.max(0, Math.min(3, Math.floor(rank))));
  return mul.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
}
function mannaPrice(n: number) {
  const rounded = Math.round(n * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}
const ONE_NOTES = [
  "How fast he flies.",
  "How hard energy attacks hit.",
  "How fast a standing charge fills.",
  "How much a blow is softened.",
  "How hard punches and kicks hit.",
  "How much hurt the bar can take.",
];
function sanctArtName(name: string) {
  if (name === "ice") return "Ice";
  if (name === "ki") return "Ki";
  if (name === "lightning") return "Lightning";
  return "Fire";
}

function TheOneShop({
  sim,
  land,
  tick,
  askRef,
  hidden,
  onBuy,
  onClose,
}: {
  sim: Sim;
  land: { sanctMed?: number; arts?: string[]; stars?: number; on?: boolean; place?: string } | null;
  tick: number;
  askRef: { current: null | { yes: () => void; no: () => void } };
  hidden?: boolean;
  onBuy: (index: number) => void;
  onClose: () => void;
}) {
  const ranks = oneRanksOf(sim);
  const focus = focusRankOf(sim);
  const mana = sim.mana || 0;
  const tracked = Math.max(0, Number(sim.sanctMed) || 0, Number(land?.sanctMed) || 0);
  const due = nextSanctArt({
    sanctMed: tracked,
    arts: land?.arts && land.arts.length ? land.arts : sim.arts || ["push"],
    stars: land?.stars || 0,
    place: land?.on ? land.place || "" : "",
  });
  const nextName = due ? sanctArtName(due.name) : "";
  const years = Math.max(tracked, due ? Math.max(0, due.need - due.left) : 0);
  const fill = !due || due.left <= 0 ? 1 : Math.max(0, Math.min(1, years / Math.max(1, due.need)));
  const yearNote = !due
    ? "Every power is unlocked."
    : due.left > 0
      ? `${due.left.toLocaleString("en-US")} more years to unlock ${nextName}.`
      : !due.starOk
        ? `${nextName} needs a world of three stars or higher.`
        : due.spent
          ? `${nextName} is ready. This sanctuary has already given its power.`
          : `${nextName} is ready. Meditate at a sanctuary to unlock it.`;
  const [ask, setAsk] = useState<number | null>(null);
  const pending = ask == null ? null : ask < 0 ? {
    index: -1,
    name: "Focus",
    cost: oneManaCost(focus),
  } : {
    index: ask,
    name: ONE_UPS[ask] || "This attribute",
    cost: oneManaCost(ranks[ask] ?? 0),
  };
  useEffect(() => {
    if (!pending) {
      askRef.current = null;
      return;
    }
    askRef.current = {
      yes: () => {
        onBuy(pending.index);
        setAsk(null);
      },
      no: () => setAsk(null),
    };
    return () => {
      askRef.current = null;
    };
  }, [ask, askRef, onBuy, pending]);
  return (
    <div className={"side-sheet absolute inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/80 p-3 " + (hidden ? "invisible pointer-events-none" : "")} data-tick={tick} aria-hidden={hidden || undefined}>
      <div className="side-fit my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-sm overflow-y-auto rounded-2xl bg-[#0c0d12] p-3.5 ring-1 ring-[#e8c56a]/80">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#e8c56a]">Manna</p>
            <h2 className="font-display text-3xl leading-none text-white">The One</h2>
          </div>
          <button type="button" className="rounded-full px-3 py-1 text-sm text-white ring-1 ring-white/30" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="mt-1.5 text-[11px] leading-snug text-white/80">You hold {compactAmount(mana, 12)} t. Each level is 50% stronger. Levels cost 100 t, then 1,000 t, then 10,000 t.</p>
        <div className="mt-2 border-t border-white/10 pt-2">
          <p className="text-lg font-bold tracking-[0.16em] text-[#e8c56a]">Meditation</p>
          <div className="mt-1 flex items-baseline justify-between gap-2">
            <p className="text-sm font-medium text-white">{years.toLocaleString("en-US")} years</p>
            <p className="shrink-0 text-[11px] text-[#e8c56a]">{due ? nextName : "Complete"}</p>
          </div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/15" aria-label={due ? `${Math.round(fill * 100)} percent toward ${nextName}` : "Every power unlocked"}>
            <div className="h-full rounded-full bg-[#e8c56a]" style={{ width: `${Math.round(fill * 100)}%` }} />
          </div>
          <p className="mt-1 text-[11px] leading-snug text-white/65">{yearNote}</p>
          {(() => {
            const cost = oneManaCost(focus);
            const maxed = focus >= 3;
            const afford = mana + 1e-6 >= cost;
            const cap = (2160 * (1 + focus)).toLocaleString("en-US");
            return (
              <div className="mt-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-medium text-white">Focus</p>
                  <p className="shrink-0 text-[11px] text-[#e8c56a]">{cap} y</p>
                </div>
                <p className="text-[11px] leading-snug text-white/65">How long one sitting can last. Each level adds 2,160 years.</p>
                <div className="mt-1 flex items-center gap-2">
                  <div className="flex flex-1 gap-1" aria-label={`Focus, level ${focus} of 3`}>
                    {[0, 1, 2].map((pip) => (
                      <div key={pip} className={"h-1 flex-1 rounded-full " + (pip < focus ? "bg-[#e8c56a]" : "bg-white/15")} />
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={maxed || !afford}
                    className="relative shrink-0 rounded-full bg-cover bg-center px-3 py-1 text-[11px] font-medium text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:opacity-40"
                    style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                    onClick={() => setAsk(-1)}
                  >
                    {maxed ? "Maxed" : `Lv ${focus + 1} · ${compactAmount(cost, 8)} t`}
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
        <div className="mx-1 mt-6 mb-1 h-px bg-[#e8c56a]/55" aria-hidden="true" />
        {ONE_UPS.map((name, index) => {
          const rank = ranks[index] ?? 0;
          const cost = oneManaCost(rank);
          const maxed = rank >= 3;
          const afford = mana + 1e-6 >= cost;
          return (
            <div key={name} className={(index === 0 ? "mt-1" : "mt-2 border-t border-white/10") + " pt-2"}>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-medium text-white">{name}</p>
                <p className="shrink-0 text-[11px] text-[#e8c56a]">×{oneBoost(rank)}</p>
              </div>
              <p className="text-[11px] leading-snug text-white/65">{ONE_NOTES[index]}</p>
              <div className="mt-1 flex items-center gap-2">
                <div className="flex flex-1 gap-1" aria-label={`${name}, level ${rank} of 3`}>
                  {[0, 1, 2].map((pip) => (
                    <div key={pip} className={"h-1 flex-1 rounded-full " + (pip < rank ? "bg-[#e8c56a]" : "bg-white/15")} />
                  ))}
                </div>
                <button
                  type="button"
                  disabled={maxed || !afford}
                  className="relative shrink-0 rounded-full bg-cover bg-center px-3 py-1 text-[11px] font-medium text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:opacity-40"
                  style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                  onClick={() => setAsk(index)}
                >
                  {maxed ? "Maxed" : `Lv ${rank + 1} · ${compactAmount(cost, 8)} t`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {pending ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-xs rounded-2xl bg-[#0c0d12] p-5 text-center ring-1 ring-[#e8c56a]/80">
            <h2 className="font-display text-3xl leading-none text-white">Upgrade?</h2>
            <p className="mt-3 text-sm leading-snug text-white">{pending.name} costs {compactAmount(pending.cost, 12)} t manna.</p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                className="relative flex-1 rounded-full bg-cover bg-center py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
                style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                onClick={() => {
                  onBuy(pending.index);
                  setAsk(null);
                }}
              >
                Yes
                <KeyHint k="Y" />
              </button>
              <button
                type="button"
                className="relative flex-1 rounded-full bg-black/40 py-2.5 text-sm font-medium text-white ring-1 ring-[#e8c56a]"
                onClick={() => setAsk(null)}
              >
                No
                <KeyHint k="N" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function EvolveShop({
  sim,
  bodyId,
  tick,
  onBought,
  onClose,
}: {
  sim: Sim;
  bodyId: number;
  tick: number;
  onBought: (label: string) => void;
  onClose: () => void;
}) {
  const body = sim.bodies.find((b) => b.id === bodyId && !b.dead);
  const [pulse, setPulse] = useState<{ name: string; n: number } | null>(null);
  if (!body || (body.kind !== "star" && body.kind !== "planet")) return null;
  const star = body.kind === "star";
  const owned = sim.forged || sim.bodies.some((b) => !b.dead && b.kind === "siege");
  const thana = thanastraQuote();
  function bought(label: string) {
    setPulse({ name: label, n: performance.now() });
    onBought(label);
  }
  const rows = (list: { name: string; blurb: string; slot?: number }[], track: "star" | "world" | "ship", bag: number[]) =>
    list.map((item, index) => {
      const slot = item.slot ?? index;
      const rank = bag[slot] ?? 0;
      const cost = quoteUpgrade(track, rank, index);
      const maxed = rank >= 5;
      const lit = pulse?.name === item.name;
      return (
        <div key={lit ? `${item.name}-${pulse.n}` : `${track}-${item.name}`} className={"flex items-center gap-3 border-t border-white/10 py-2 " + (lit ? "upgrade-row rounded-lg px-1" : "")}>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-white">
              {item.name}
              <span className="ml-2 text-[10px] tracking-widest text-white/70">{"●".repeat(rank)}{"○".repeat(5 - rank)}</span>
            </p>
            <p className="text-[11px] text-white/80">{item.blurb}</p>
            <p className="text-[11px] text-white">{maxed ? "Maxed" : priceLine(cost)}</p>
          </div>
          <button
            type="button"
            disabled={maxed || !canAfford(sim, cost)}
            className="shrink-0 rounded-full px-3 py-1.5 text-[11px] text-white ring-1 ring-white disabled:opacity-35"
            onClick={() => {
              if (buyUpgrade(sim, body.id, track, slot)) bought(item.name);
            }}
          >
            Buy
          </button>
        </div>
      );
    });
  return (
    <div className="side-sheet absolute inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/70 p-3" data-tick={tick}>
      <div className="side-fit max-h-[78%] w-full max-w-sm overflow-y-auto rounded-2xl bg-black/85 p-5 ring-1 ring-white/20">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-white">Evolve</p>
            <h2 className="font-display text-3xl text-white side-title">{body.name || "Star"}</h2>
          </div>
          <button type="button" className="text-sm text-white" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="mt-2 text-[11px] leading-snug text-white">
          {compactAmount(sim.gold, 10)} t gold · {compactAmount(sim.he3 / 1e6, 8)} M fl oz helium-3 · {compactAmount(sim.gems, 10)} t diamonds
        </p>
        {star ? (
          <>
            <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-white">Star · gold</p>
            {rows(STAR_UPS, "star", body.ranks)}
            <div key={pulse?.name === "Thanastra" ? pulse.n : "thana"} className={"mt-3 border-t border-white/10 pt-3 " + (pulse?.name === "Thanastra" ? "upgrade-row rounded-lg px-1" : "")}>
              <p className="text-sm text-white">Thanastra</p>
              <p className="text-[11px] text-white/80">Forge the planet-sized weapon. It takes a great deal of gold, helium-3, and diamonds.</p>
              <p className="text-[11px] text-white">{owned ? "Already forged" : priceLine(thana)}</p>
              <button
                type="button"
                disabled={owned || !canAfford(sim, thana)}
                className="mt-2 rounded-full px-3 py-1.5 text-[11px] text-white ring-1 ring-white disabled:opacity-35"
                onClick={() => {
                  if (buyThanastra(sim)) bought("Thanastra");
                }}
              >
                {owned ? "Forged" : "Forge"}
              </button>
            </div>
          </>
        ) : (
          <>
            <ConsciousnessOffer key={pulse?.name === "New star" ? pulse.n : "mind"} sim={sim} body={body} lit={pulse?.name === "New star"} onBought={() => bought("New star")} />
            <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-white">World · diamonds</p>
            {rows(WORLD_UPS, "world", body.ranks)}
            <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-white">Ships · gold or helium-3</p>
            {rows(SHIP_UPS, "ship", body.fleet)}
          </>
        )}
      </div>
    </div>
  );
}

function GoldCounter({
  sim,
  place,
  tick,
  mode,
  onDone,
  onClose,
}: {
  sim: Sim;
  place: string;
  tick: number;
  mode: "bank" | "mana";
  onDone: (amount: number) => void;
  onClose: () => void;
}) {
  const gold = sim.gold || 0;
  const purse = Math.floor(gold / 10) * 10;
  const packs = [100, 1000, 10000, purse].filter((n, i, all) => n >= 10 && n <= purse + 1e-6 && all.indexOf(n) === i);
  const bank = mode === "bank";
  function give(amount: number) {
    if (bank) {
      const got = depositGold(sim, place, amount);
      if (got) onDone(got.gold);
      return;
    }
    const got = buyPlanetMana(sim, place, amount);
    if (got) onDone(got.mana);
  }
  return (
    <div className="side-sheet absolute inset-0 z-[82] flex items-end justify-center bg-black/55 p-3 pb-[max(1rem,env(safe-area-inset-bottom))]" data-tick={tick}>
      <div className="w-full max-w-sm rounded-2xl bg-[#0c0d12]/95 p-5 ring-1 ring-[#e8c56a]/80">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#e8c56a]">{bank ? "Teller" : "Scientist"}</p>
            <h2 className="font-display text-3xl leading-none text-white">{bank ? "Deposit" : "Buy manna"}</h2>
          </div>
          <button type="button" className="min-h-11 px-2 text-sm text-white" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="mt-2 text-[11px] leading-snug text-white/80">
          {bank
            ? "Leave gold with the teller. Your name on this world rises with the amount. The world grows a little faster, and manna comes in faster."
            : "Ten tons of gold buy one ton of manna. This world moves toward its next star, less than a deposit at the bank."}
        </p>
        <p className="mt-2 text-[11px] text-white/75">You hold {compactAmount(gold, 12)} t gold{bank ? "" : ` · ${compactAmount(sim.mana || 0, 12)} t manna`}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {packs.map((amount) => (
            <button
              key={amount}
              type="button"
              className="rounded-full bg-cover bg-center px-3 py-1.5 text-[11px] font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
              onClick={() => give(amount)}
            >
              {amount === purse ? `All · ${compactAmount(amount, 8)} t` : `${compactAmount(amount, 8)} t`}
            </button>
          ))}
        </div>
        {purse < 10 ? <p className="mt-2 text-[11px] text-[#ffb089]">You need at least 10 t gold.</p> : null}
      </div>
    </div>
  );
}

function ConsciousnessOffer({ sim, body, lit, onBought }: { sim: Sim; body: Body; lit?: boolean; onBought: () => void }) {
  const slot = mindSlots(sim, body);
  const stars = slot.stars;
  const cap = Math.max(stars, slot.cap);
  const cost = stars >= cap ? 0 : starManaCost(stars);
  const mana = sim.mana || 0;
  return (
    <div className={"mt-4 " + (lit ? "upgrade-row rounded-lg px-1" : "")}>
      <p className="text-[10px] uppercase tracking-[0.18em] text-white">Consciousness</p>
      <div className="mt-2 flex flex-wrap items-center gap-1" aria-label={`${stars} of ${cap} stars filled`}>
        {Array.from({ length: cap }, (_, i) => (
          i < stars ? <GoldPip key={i} size={16} /> : <StarOutline key={i} size={16} />
        ))}
      </div>
      {stars >= 7 ? (
        <p className="mt-2 text-[11px] text-white">Seven stars.</p>
      ) : (
        <>
          <p className="mt-2 text-[11px] text-white">Next star · {compactAmount(cost, 12)} t manna</p>
          <p className="text-[11px] text-white/75">You hold {compactAmount(mana, 12)} t manna</p>
          <button
            type="button"
            disabled={mana + 1e-6 < cost}
            className="mt-2 rounded-full px-3 py-1.5 text-[11px] text-white ring-1 ring-white disabled:opacity-35"
            onClick={() => {
              if (fillConsciousness(sim, body.id)) {
                pardonArk(body.name);
                if (body.arkAt != null) body.arkPeace = true;
                onBought();
              }
            }}
          >
            Fill
          </button>
        </>
      )}
    </div>
  );
}

function PlanetMind({ sim, body }: { sim: Sim; body: Body }) {
  const slot = mindSlots(sim, body);
  const stars = slot.stars;
  const cap = Math.max(stars, slot.cap);
  const pip = cap > 5 ? 8 : 11;
  return (
    <div className="mb-3 w-full">
      <p className="text-[11px] uppercase tracking-[0.12em] text-[#f4e2a8]">Consciousness</p>
      <div className="mt-1 flex items-center gap-0.5" aria-label={`${stars} of ${cap} ${cap === 1 ? "star" : "stars"}`}>
        {Array.from({ length: cap }, (_, i) => (
          i < stars ? <GoldPip key={i} size={pip} /> : <StarOutline key={i} size={pip} />
        ))}
      </div>
      <div className="relative mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-white/15" aria-label="Progress to the next star">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.max(0, Math.min(100, slot.fill * 100))}%`,
            background: "linear-gradient(90deg, #ff3b3b, #ff9a1f, #ffe14a, #5dff9a, #3ec5ff, #7a5cff, #ff4fd8)",
          }}
        />
      </div>
    </div>
  );
}

const CANON_CLIMATE: Record<string, { au: number; temp: number }> = {
  Mercury: { au: 0.387, temp: 167 },
  Venus: { au: 0.723, temp: 464 },
  Earth: { au: 1, temp: 15 },
  Mars: { au: 1.524, temp: -63 },
  Jupiter: { au: 5.204, temp: -110 },
  Saturn: { au: 9.583, temp: -140 },
  Uranus: { au: 19.191, temp: -195 },
  Neptune: { au: 30.07, temp: -201 },
  Pluto: { au: 39.48, temp: -229 },
  Nibiru: { au: 1.4, temp: -48 },
};

const CANON_TILT: Record<string, number> = {
  Mercury: 0.03,
  Venus: 177.36,
  Earth: 23.44,
  Mars: 25.19,
  Jupiter: 3.13,
  Saturn: 26.73,
  Uranus: 97.77,
  Neptune: 28.32,
  Pluto: 122.53,
  Nibiru: 18.6,
};

function eqCelsius(au: number) {
  return 255 / Math.sqrt(Math.max(0.05, au)) - 273.15;
}

function meanTemp(body: Body, au: number) {
  const canon = CANON_CLIMATE[body.name];
  if (canon) return canon.temp + (eqCelsius(au) - eqCelsius(canon.au));
  let greenhouse = 16;
  if (body.look === 23 || body.name === "Icicles") greenhouse = 3;
  else if (body.look === 3 || body.name === "Dunes") greenhouse = 11;
  if (body.hue < 40 || body.hue > 330) greenhouse += 10;
  if (body.hue > 160 && body.hue < 230) greenhouse -= 6;
  return eqCelsius(au) + greenhouse;
}

function axisTilt(body: Body) {
  if (CANON_TILT[body.name] != null) return CANON_TILT[body.name];
  if (body.look === 40 && body.shape && body.shape.length >= 3) return body.shape[2] ?? 0;
  return ((Math.abs(body.id) * 137) % 1800) / 10;
}

function daySpan(spin: number) {
  if (!Number.isFinite(spin) || Math.abs(spin) < 1e-5) return { days: 0, locked: true };
  return { days: 0.28 / spin, locked: false };
}

function spanText(days: number) {
  const abs = Math.abs(days);
  const retro = days < 0 ? " retrograde" : "";
  if (abs < 2) return `${(abs * 24).toFixed(abs < 0.5 ? 2 : 1)} h${retro}`;
  if (abs < 800) return `${abs.toFixed(abs < 10 ? 2 : 1)} d${retro}`;
  const years = abs / 365.256;
  if (years < 100) return `${years.toFixed(years < 10 ? 2 : 1)} yr${retro}`;
  return `${Math.round(years).toLocaleString()} yr${retro}`;
}

function ageText(years: number) {
  if (!Number.isFinite(years)) return "—";
  const y = Math.max(0, years);
  if (y < 1 / 24) return "Just now";
  if (y < 1) {
    const days = y * 365.256;
    if (days < 2) return `${(days * 24).toFixed(1)} hours`;
    return `${days.toFixed(1)} days`;
  }
  return `${yearLabel(y)} Earth years`;
}

function crowd(n: number) {
  if (n <= 0) return "0";
  if (n < 1e4) return Math.round(n).toLocaleString();
  if (n < 1e6) return `${(n / 1e3).toFixed(1)} thousand`;
  if (n < 1e9) return `${(n / 1e6).toFixed(n >= 1e8 ? 0 : 1)} million`;
  if (n < 1e12) return `${(n / 1e9).toFixed(n >= 1e11 ? 0 : 1)} billion`;
  return `${(n / 1e12).toFixed(2)} trillion`;
}

function populationOf(body: Body) {
  const stars = Math.floor(body.life);
  if (stars < 1) return 0;
  const base = [0, 1.8e6, 4.2e8, 2.6e9, 4.8e10, 3.1e12][Math.min(5, stars)] ?? 3.1e12;
  const frac = body.life - stars;
  const radius = Math.max(0.2, body.radius / 15);
  const jitter = 0.84 + ((Math.abs(body.id) * 13) % 33) / 100;
  return Math.max(1, Math.round(base * (0.62 + frac * 0.7) * radius * radius * jitter));
}

function airOf(body: Body, temp: number) {
  if (body.name === "Venus") return "CO2, crushing";
  if (body.name === "Earth" && temp > -25 && temp < 50 && body.life >= 1) return "N2–O2, breathable";
  if (body.name === "Jupiter" || body.name === "Saturn") return "H2–He, deep";
  if (body.name === "Uranus" || body.name === "Neptune") return "H2–He–CH4";
  if (temp > 280) return "Metal vapor";
  if (temp > 90) return "Hot CO2";
  if (temp < -170) return "N2–CH4 haze";
  if (body.life >= 3) return "Thick, weathered";
  if (body.life >= 1) return "Working atmosphere";
  if (body.name === "Icicles" || body.look === 23) return "Thin nitrogen";
  return "Thin, inert";
}

function tempLabel(c: number) {
  if (!Number.isFinite(c)) return "—";
  if (Math.abs(c) >= 100) return `${Math.round(c)}°C`;
  return `${(Math.round(c * 10) / 10).toFixed(1)}°C`;
}

function PlanetDossier({ sim, body }: { sim: Sim; body: Body; tick: number }) {
  const short = useShortLandscape();
  const star = sim.bodies.find((b) => b.kind === "star");
  const orbitR = body.orbitR > 20 ? body.orbitR : star ? Math.hypot(body.x - star.x, body.y - star.y) : body.orbitR;
  const au = Math.max(0.04, orbitR / 430);
  const km = au * 149597870.7;
  const yearDays = 365.256363 * Math.pow(au, 1.5);
  const orbitSpeed = (2 * Math.PI * km) / (yearDays * 86400);
  const temp = meanTemp(body, au);
  const tilt = axisTilt(body);
  const spin = daySpan(body.spin);
  const radiusKm = body.radius * (6371 / 15);
  const hours = spin.locked ? 0 : Math.abs(spin.days) * 24;
  const equator = hours > 0 ? (2 * Math.PI * radiusKm) / hours : 0;
  const earthR = Math.max(0.05, body.radius / 15);
  const earthM = body.mass / 17;
  const gravity = earthM / (earthR * earthR);
  const escape = 11.186 * Math.sqrt(Math.max(0, earthM / earthR));
  const people = populationOf(body);
  const area = 4 * Math.PI * radiusKm * radiusKm;
  const density = people > 0 ? people / area : 0;
  let attack = 0;
  let scouts = 0;
  let moons = 0;
  for (const b of sim.bodies) {
    if (b.dead) continue;
    if (b.kind === "asteroid" && b.parent === body.id) moons += 1;
    if (b.kind === "ship" && b.parent === body.id) {
      if (b.look === 8) scouts += 1;
      else attack += 1;
    }
  }
  const settled = body.settled;
  const awoke = body.awoke;
  const orbitAge = typeof settled === "number" && settled >= 0 ? sim.years - settled : Number.NaN;
  const mindAge = body.life >= 1 && typeof awoke === "number" && awoke >= 0 ? sim.years - awoke : Number.NaN;
  const foe = body.ttl > 0 ? sim.bodies.find((p) => p.id === body.ttl && p.kind === "planet" && !p.dead) : null;
  const names = ["Aggressive", "Explorers", "Warden", "Manna"];
  const rows: [string, string][] = [
    ["People", body.life >= 1 ? crowd(people) : body.life >= 0.08 ? "Pre-sapient" : "None"],
    ["Density", people > 0 ? `${density >= 100 ? Math.round(density).toLocaleString() : density.toFixed(1)} / km²` : "—"],
    ["In orbit", ageText(orbitAge)],
    ["Intelligence", body.life >= 1 ? ageText(mindAge) : "Not yet"],
    ["Temperature", tempLabel(temp)],
    ["Air", airOf(body, temp)],
    ["Day", spin.locked ? "Locked" : spanText(spin.days)],
    ["Equator", spin.locked ? "—" : `${Math.round(equator).toLocaleString()} km/h`],
    ["Tilt", `${tilt.toFixed(Math.abs(tilt) >= 10 ? 1 : 2)}°`],
    ["Year", spanText(yearDays)],
    ["Orbit speed", `${orbitSpeed.toFixed(orbitSpeed >= 10 ? 1 : 2)} km/s`],
    ["Distance", `${au.toFixed(3)} AU`],
    ["Distance, km", `${Math.round(km).toLocaleString()} km`],
    ["Eccentricity", "0.00"],
    ["Attack ships", String(attack)],
    ["Scout ships", String(scouts)],
    ["Moons", String(moons)],
    ["Mass", `${earthM.toFixed(2)} Earths`],
    ["Radius", `${earthR.toFixed(2)} Earths`],
    ["Radius, km", `${Math.round(radiusKm).toLocaleString()} km`],
    ["Gravity", `${gravity.toFixed(2)} g`],
    ["Escape", `${escape.toFixed(2)} km/s`],
    ["Stage", stageLabel(body.life)],
    ["Affinity", body.life >= 1 ? names[body.affinity] ?? "Explorers" : "Unset"],
    ["Crust", `${Math.round((body.hp / Math.max(1, body.maxHp)) * 100)}%`],
    ["Gold left", `${compactAmount(body.gold, 12)} t`],
    ["Diamonds left", `${compactAmount(body.gems, 12)} t`],
    ["Helium-3 left", `${compactAmount(body.he3 / 1e6, 10)} M fl oz`],
    ["Flux", `${(1 / (au * au)).toFixed(2)}×`],
  ];
  if (foe) rows.push(["At war", foe.name]);
  if (body.accursed && body.life < 4) rows.push(["Menace", "The Accursed One"]);
  if (body.name === "Earth" && body.life >= 4 && body.team === 0) rows.push(["Sanctum", "Invasions fail"]);
  return (
    <div className="mt-3">
      <p className="text-[10px] uppercase tracking-[0.22em] text-[#f4e2a8]">Survey · {body.name}</p>
      <dl className={"mt-2 grid gap-x-3 gap-y-1 text-[11px] leading-snug text-white " + (short ? "grid-cols-1" : "grid-cols-2")}>
        {rows.map(([label, value]) => (
          <div key={label} className="flex min-w-0 items-baseline justify-between gap-2">
            <dt className="shrink-0 text-white/70">{label}</dt>
            <dd className="min-w-0 text-right break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function millionTons(mass: number) {
  const tons = (mass / 100) * 0.08 * 1.9885e18;
  return `${Math.round(tons).toLocaleString()} million tons`;
}

function systemMassLabel(mass: number) {
  const tons = (mass / 100) * 0.08 * 1.9885e18;
  return `${compactAmount(tons, 9)} million tons`;
}

function PauseStats({ sim }: { sim: Sim | null; tick: number }) {
  const short = useShortLandscape();
  if (!sim) return null;
  const star = sim.bodies.find((b) => b.kind === "star");
  let worlds = 0;
  let moons = 0;
  let ships = 0;
  let scouts = 0;
  let cultures = 0;
  let apex = 0;
  for (const b of sim.bodies) {
    if (b.dead) continue;
    if (b.kind === "planet" && b.team === 0 && b.bound && b.locked) {
      worlds += 1;
      cultures = Math.max(cultures, Math.floor(b.life));
      if (b.life >= 4) apex += 1;
    }
    if (b.kind === "asteroid" && b.parent > 0) moons += 1;
    if (b.kind === "ship" && b.team === 0) {
      ships += 1;
      if (b.look === 8) scouts += 1;
    }
  }
  const au = sim.travel / 10000;
  const rows = [
    ["Distance", `${au.toFixed(2)} AU`],
    ["Distance, km", `${Math.round(au * 149597870.7).toLocaleString()} km`],
    ["Star age", `${yearLabel(sim.years)} Earth years`],
    ["Mass consumed", millionTons(sim.consumed)],
    ["Current mass", millionTons(sim.mass)],
    ["Peak mass", millionTons(sim.peak)],
    ["Mass class", snapshotHud(sim).massName],
    ["Bodies absorbed", sim.swallows.toLocaleString()],
    ["Worlds held", String(worlds)],
    ["Moons", String(moons)],
    ["Ships", String(ships)],
    ["Scouts", String(scouts)],
    ["Highest culture", cultures > 0 ? `${cultures} star` : "Barren"],
    ["4 star worlds", String(apex)],
    ["Worlds lost", sim.fallen.toLocaleString()],
    ["Gold", `${compactAmount(sim.gold, 14)} t`],
    ["Diamonds", `${compactAmount(sim.gems, 14)} t`],
    ["Helium-3", `${compactAmount(sim.he3 / 1e6, 12)} million fl oz`],
    ["Warps", String(sim.realm)],
    ["Flares", String(sim.flares)],
    ["Score", sim.score.toLocaleString()],
    ["Integrity", `${Math.round(sim.integrity)} / ${Math.round(sim.maxIntegrity)}`],
    ["System", sim.place || star?.name || "Sol"],
    ["Watch", `${(sim.time / 60).toFixed(1)} min`],
  ];
  return (
    <dl className={"mt-3 grid gap-x-3 gap-y-1 text-[11px] leading-snug text-white " + (short ? "grid-cols-1" : "grid-cols-2")}>
      {rows.map(([label, value]) => (
        <div key={label} className="flex min-w-0 items-baseline justify-between gap-2">
          <dt className="shrink-0">{label}</dt>
          <dd className="min-w-0 text-right break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function StarOutline({ size = 11 }: { size?: number }) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + i * (Math.PI / 5);
    const rr = i % 2 === 0 ? 5.2 : 5.2 * 0.42;
    return `${6 + Math.cos(a) * rr},${6 + Math.sin(a) * rr}`;
  }).join(" ");
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" className="shrink-0">
      <polygon points={points} fill="none" stroke="#f0a202" strokeWidth="0.9" />
    </svg>
  );
}

function GoldPip({ size = 11 }: { size?: number }) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + i * (Math.PI / 5);
    const rr = i % 2 === 0 ? 5.2 : 5.2 * 0.42;
    return `${6 + Math.cos(a) * rr},${6 + Math.sin(a) * rr}`;
  }).join(" ");
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" className="shrink-0">
      <polygon points={points} fill="#f0a202" />
    </svg>
  );
}

function oneSpoke(note: { text: string; one?: boolean }) {
  if (note.one) return true;
  const letters = note.text.replace(/[^A-Za-z]/g, "");
  return letters.length > 2 && note.text === note.text.toUpperCase();
}

function yearLabel(years: number) {
  if (years < 100) return years.toFixed(1);
  return Math.floor(years).toLocaleString();
}

function flareLabel(cool: number, massName: string) {
  if (massName === "Brown Dwarf" || massName === "Yellow Star") return "(not enough mass)";
  if (cool <= 0.05) return "Activate";
  const s = Math.ceil(cool);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

function Joystick({ joy, compact = false, boost = false }: { joy: { current: { ax: number; ay: number } }; compact?: boolean; boost?: boolean }) {
  const pc = usePcInput();
  const scheme = useScheme();
  const baseRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const active = useRef<number | null>(null);

  function place(clientX: number, clientY: number) {
    const base = baseRef.current;
    const knob = knobRef.current;
    if (!base || !knob) return;
    const r = base.getBoundingClientRect();
    const max = r.width * 0.34;
    let dx = clientX - (r.left + r.width / 2);
    let dy = clientY - (r.top + r.height / 2);
    const mag = Math.hypot(dx, dy);
    if (mag > max && mag > 0) {
      dx = (dx / mag) * max;
      dy = (dy / mag) * max;
    }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    let ax = max === 0 ? 0 : dx / max;
    let ay = max === 0 ? 0 : -dy / max;
    if (Math.hypot(ax, ay) < 0.12) {
      ax = 0;
      ay = 0;
    }
    joy.current.ax = ax;
    joy.current.ay = ay;
  }

  function reset() {
    active.current = null;
    joy.current.ax = 0;
    joy.current.ay = 0;
    if (knobRef.current) knobRef.current.style.transform = "translate(0px, 0px)";
  }

  const baseSize = boost ? (compact ? "size-[6.5rem]" : "size-[7.65rem]") : compact ? "size-20" : "size-28";
  const knobSize = boost
    ? compact
      ? "size-[2.6rem] -mt-[1.3rem] -ml-[1.3rem]"
      : "size-12 -mt-6 -ml-6"
    : compact
      ? "size-8 -mt-4 -ml-4"
      : "size-11 -mt-5.5 -ml-5.5";

  return (
    <div className="pointer-events-auto flex flex-col items-center">
      <div
        ref={baseRef}
        className={"relative touch-none rounded-full bg-white/6 ring-1 ring-white/10 backdrop-blur-md " + baseSize}
        role="slider"
        aria-label="Move"
        aria-valuemin={-1}
        aria-valuemax={1}
        aria-valuenow={0}
        onPointerDown={(e) => {
          e.preventDefault();
          active.current = e.pointerId;
          e.currentTarget.setPointerCapture(e.pointerId);
          place(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (active.current !== e.pointerId) return;
          place(e.clientX, e.clientY);
        }}
        onPointerUp={(e) => {
          if (active.current !== e.pointerId) return;
          reset();
        }}
        onPointerCancel={reset}
      >
        <div
          ref={knobRef}
          className={"pointer-events-none absolute top-1/2 left-1/2 rounded-full bg-white " + knobSize}
        />
      </div>
      <span className="mt-1.5 text-[10px] tracking-wide text-muted">Move</span>
      {pc ? <span className="text-[9px] tracking-[0.14em] text-[#e8c56a]/90">{scheme === "keys" ? "WASD" : "Left stick"}</span> : null}
      {pc ? <span className="text-[8px] uppercase tracking-[0.16em] text-white/55">{schemeName(scheme)}</span> : null}
    </div>
  );
}

type OreKind = "gold" | "gem" | "he3";
type LootKind = OreKind | "manna";

type LootMote = {
  id: number;
  kind: LootKind;
  amount: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  land?: boolean;
};

type LootTick = {
  id: number;
  kind: LootKind;
  amount: number;
  x: number;
  y: number;
};

function oreCopy(kind: OreKind, hud: Hud) {
  if (kind === "gold") return { title: "Gold", value: compactAmount(hud.gold, 10), unit: "metric tons" };
  if (kind === "gem") return { title: "Diamonds", value: compactAmount(hud.gems, 10), unit: "tons" };
  return { title: "Helium-3", value: compactAmount(hud.he3 / 1e6, 10), unit: "million fl oz" };
}

function oreDelta(kind: LootKind, amount: number) {
  if (kind === "gold" || kind === "manna") return `+${compactAmount(amount, 10)} t`;
  if (kind === "gem") return `+${compactAmount(amount, 10)} t`;
  return `+${compactAmount(amount / 1e6, 10)} M fl oz`;
}

function OreGlyph({ kind }: { kind: OreKind }) {
  const src = kind === "gold" ? "/ui/gold.jpg" : kind === "gem" ? "/ui/diamond.jpg" : "/ui/fuel.jpg";
  return <img src={src} alt="" className="size-5 rounded-full object-cover" />;
}

type Hang = "side" | "down-left" | "down-right";

function lootPlace(hang: Hang) {
  if (hang === "side") return "right-[calc(100%+0.55rem)] top-1/2 -translate-y-1/2";
  if (hang === "down-left") return "left-0 top-[calc(100%+0.45rem)]";
  return "right-0 top-[calc(100%+0.45rem)]";
}

function OreDock({
  kind,
  open,
  hang,
  hud,
  onToggle,
  onMint,
  mark,
  buttonRef,
  bare = false,
  hint,
}: {
  kind: OreKind;
  open: boolean;
  hang: Hang;
  hud: Hud;
  onToggle: () => void;
  onMint?: () => void;
  mark?: string;
  buttonRef: (node: HTMLButtonElement | null) => void;
  bare?: boolean;
  hint?: string;
}) {
  const copy = oreCopy(kind, hud);
  const mint = kind === "gold" && onMint;
  return (
    <div className={"relative size-8 shrink-0 " + (open && !bare ? "z-30" : "z-10")}>
      {bare ? null : (
      <div
        className={
          "absolute w-[9.25rem] rounded-xl bg-black/80 px-2.5 py-2 text-center ring-1 ring-white/30 backdrop-blur-md transition duration-200 " +
          lootPlace(hang) +
          (open ? " pointer-events-auto opacity-100" : " pointer-events-none opacity-0")
        }
      >
        <p className="text-[10px] uppercase tracking-[0.16em] text-white/70">{copy.title}</p>
        <p className="text-sm leading-tight font-medium tabular-nums text-white">{copy.value}</p>
        <p className="text-[10px] text-white/70">{copy.unit}</p>
        {mint ? (
          <button
            type="button"
            className="pointer-events-auto mt-1.5 rounded-full bg-cover bg-center px-3 py-1 text-[11px] font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
            style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
            onClick={(e) => {
              e.stopPropagation();
              onMint();
            }}
          >
            Manna
          </button>
        ) : null}
      </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        data-unlock={mark}
        aria-label={copy.title}
        aria-expanded={open}
        className={
          "relative z-10 grid size-8 shrink-0 place-items-center overflow-hidden rounded-full ring-1 ring-white transition " +
          (open ? "opacity-100" : "opacity-90")
        }
        onClick={onToggle}
      >
        <OreGlyph kind={kind} />
      </button>
      {hint ? <KeyHint k={hint} /> : null}
    </div>
  );
}

function ManaDock({
  hud,
  open,
  hang,
  onToggle,
  mark,
  buttonRef,
  bare = false,
  hint,
}: {
  hud: Hud;
  open: boolean;
  hang: Hang;
  onToggle: () => void;
  mark?: string;
  buttonRef?: (node: HTMLButtonElement | null) => void;
  bare?: boolean;
  hint?: string;
}) {
  return (
    <div className={"relative size-8 shrink-0 " + (open && !bare ? "z-30" : "z-10")}>
      {bare ? null : (
      <div
        className={
          "absolute w-[9.25rem] rounded-xl bg-black/80 px-2.5 py-2 text-center ring-1 ring-[#e8c56a]/80 backdrop-blur-md transition duration-200 " +
          lootPlace(hang) +
          (open ? " pointer-events-auto opacity-100" : " pointer-events-none opacity-0")
        }
      >
        <p className="text-[10px] uppercase tracking-[0.16em] text-[#f4e2a8]">Manna</p>
        <p className="text-sm leading-tight font-medium tabular-nums text-white">{compactAmount(hud.mana, 10)}</p>
        <p className="text-[10px] text-white/70">metric tons</p>
      </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        data-unlock={mark}
        aria-label="Manna"
        aria-expanded={open}
        className={"relative z-10 grid size-8 shrink-0 place-items-center overflow-hidden rounded-full ring-1 ring-[#e8c56a] transition " + (open ? "opacity-100" : "opacity-90")}
        onClick={onToggle}
      >
        <img src="/ui/mana.png?v=3" alt="" className="size-5 rounded-full object-cover" />
      </button>
      {hint ? <KeyHint k={hint} /> : null}
    </div>
  );
}

function PauseOreCard({
  kind,
  hud,
  anchor,
  onMint,
}: {
  kind: OreKind | "manna";
  hud: Hud;
  anchor: HTMLButtonElement | null;
  onMint?: () => void;
}) {
  const [box, setBox] = useState<{ left: number; top: number } | null>(null);
  useEffect(() => {
    function place() {
      const width = 148;
      const node = anchor;
      const r = node?.getBoundingClientRect();
      const left = r
        ? Math.max(8, Math.min(window.innerWidth - width - 8, r.left + r.width / 2 - width / 2))
        : Math.max(8, (window.innerWidth - width) / 2);
      const top = r ? r.bottom + 10 : 72;
      setBox({ left, top });
    }
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [kind, anchor]);
  const copy = kind === "manna"
    ? { title: "Manna", value: compactAmount(hud.mana, 10), unit: "metric tons", gold: true }
    : { ...oreCopy(kind, hud), gold: false };
  if (!box) return null;
  return (
    <div
      className={"pointer-events-auto fixed z-30 w-[9.25rem] rounded-xl bg-black/90 px-2.5 py-2 text-center ring-1 backdrop-blur-md " + (copy.gold ? "ring-[#e8c56a]/80" : "ring-white/30")}
      style={{ left: box.left, top: box.top }}
    >
      <p className={"text-[10px] uppercase tracking-[0.16em] " + (copy.gold ? "text-[#f4e2a8]" : "text-white/70")}>{copy.title}</p>
      <p className="text-sm leading-tight font-medium tabular-nums text-white">{copy.value}</p>
      <p className="text-[10px] text-white/70">{copy.unit}</p>
      {onMint ? (
        <button
          type="button"
          className="pointer-events-auto mt-1.5 rounded-full bg-cover bg-center px-3 py-1 text-[11px] font-medium text-[#fff6e4] ring-1 ring-[#e8c56a]"
          style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
          onClick={(e) => {
            e.stopPropagation();
            onMint();
          }}
        >
          Manna
        </button>
      ) : null}
    </div>
  );
}

function ManaMint({
  sim,
  tick,
  blooming,
  onMade,
  onClose,
}: {
  sim: Sim;
  tick: number;
  blooming: boolean;
  onMade: () => void;
  onClose: () => void;
}) {
  const maxGold = Math.floor((sim.gold || 0) / 10) * 10;
  const [spend, setSpend] = useState(0);
  const shown = Math.max(0, Math.min(spend, maxGold));
  const manaOut = shown / 10;
  const rayRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = rayRef.current;
    if (!video) return;
    if (!blooming) {
      video.pause();
      return;
    }
    video.muted = true;
    video.currentTime = 0;
    void video.play().catch(() => {});
  }, [blooming]);
  return (
    <div className="absolute inset-0 z-50" data-tick={tick}>
      <div className="absolute inset-0 bg-black/45" />
      <video
        ref={rayRef}
        src="/ui/mana-rays.mp4?v=3"
        playsInline
        muted
        preload="auto"
        className={
          "pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover mix-blend-screen " +
          (blooming ? "mana-wash" : "opacity-0")
        }
      />
      <div className="relative z-10 side-sheet flex h-full items-center justify-center overflow-y-auto p-3">
      <div className="side-fit max-h-[78%] w-full max-w-sm overflow-y-auto rounded-2xl bg-[#0c0d12] p-5 ring-1 ring-[#e8c56a]/70">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src="/ui/mana.png?v=3" alt="" className="size-12 rounded-full object-cover ring-1 ring-[#e8c56a]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#f4e2a8]">Manna</p>
              <h2 className="font-display text-3xl text-white side-title">Create</h2>
            </div>
          </div>
          <button type="button" className="text-sm text-white" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="mt-3 text-[11px] leading-snug text-white/80">10 tons of gold become 1 ton of manna.</p>
        <p className="mt-2 text-[11px] text-white">You hold {compactAmount(sim.gold, 10)} t gold · {compactAmount(sim.mana || 0, 10)} t manna</p>
        <label className="mt-4 block text-[10px] uppercase tracking-[0.18em] text-white">
          Gold to spend · {compactAmount(shown, 10)} t
          <input
            type="range"
            min={0}
            max={Math.max(10, maxGold)}
            step={10}
            value={shown}
            disabled={maxGold < 10}
            aria-label="Gold to turn into manna"
            className="mt-2 h-8 w-full accent-[#e8c56a] disabled:opacity-40"
            onChange={(e) => setSpend(Number(e.target.value))}
          />
        </label>
        <p className="mt-2 text-sm text-white">{compactAmount(shown, 10)} t gold → {compactAmount(manaOut, 10)} t manna</p>
        <button
          type="button"
          disabled={shown < 10}
          className="mt-4 rounded-full bg-cover bg-center px-4 py-2.5 text-sm font-medium text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:opacity-40"
          style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
          onClick={() => {
            if (mintMana(sim, shown) > 0) {
              setSpend(0);
              onMade();
            }
          }}
        >
          Create
        </button>
      </div>
      </div>
    </div>
  );
}

function FlyingOre({ mote, onArrive }: { mote: LootMote; onArrive: (id: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const streaks = useRef<(HTMLDivElement | null)[]>([]);
  const head = useRef<HTMLDivElement>(null);
  const sparks = useRef<(HTMLSpanElement | null)[]>([]);
  const done = useRef(onArrive);
  done.current = onArrive;
  const manna = mote.kind === "manna";
  const color = mote.kind === "gold" ? "#ffd56a" : mote.kind === "gem" ? "#7ec8ff" : manna ? "#fff6e4" : "#5dffb0";
  const hot = mote.kind === "gold" ? "#fff6c8" : mote.kind === "gem" ? "#f4fbff" : manna ? "#fff6e4" : "#eafff4";
  const SPARKS = 14;
  const RIBBONS = 3;
  useEffect(() => {
    const dx = mote.tx - mote.x;
    const dy = mote.ty - mote.y;
    const dist = Math.hypot(dx, dy) || 1;
    const bow = (mote.id % 2 === 0 ? 1 : -1) * Math.min(140, dist * 0.46);
    const cx = (mote.x + mote.tx) / 2 + (-dy / dist) * bow;
    const cy = (mote.y + mote.ty) / 2 + (dx / dist) * bow;
    const travel = 980;
    const start = performance.now();
    const trail: { x: number; y: number }[] = [];
    let raf = 0;
    let timer = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / travel);
      const u = 1 - t;
      const x = u * u * mote.x + 2 * u * t * cx + t * t * mote.tx;
      const y = u * u * mote.y + 2 * u * t * cy + t * t * mote.ty;
      const tx = 2 * u * (cx - mote.x) + 2 * t * (mote.tx - cx);
      const ty = 2 * u * (cy - mote.y) + 2 * t * (mote.ty - cy);
      const ang = Math.atan2(ty, tx);
      const speed = Math.hypot(tx, ty) || 1;
      const len = Math.max(24, Math.min(55, speed * 0.11));
      trail.unshift({ x, y });
      if (trail.length > 22) trail.pop();
      const fade = t > 0.88 ? 1 - (t - 0.88) / 0.12 : 1;
      const rootEl = root.current;
      if (rootEl) {
        rootEl.style.left = `${x}px`;
        rootEl.style.top = `${y}px`;
        rootEl.style.opacity = String(0.72 * fade);
      }
      const nx = -ty / speed;
      const ny = tx / speed;
      for (let i = 0; i < RIBBONS; i++) {
        const el = streaks.current[i];
        if (!el) continue;
        const phase = t * 16 + i * ((Math.PI * 2) / 3);
        const braid = Math.sin(phase) * 2.6;
        const ox = nx * braid;
        const oy = ny * braid;
        const span = len * (i === 1 ? 1 : 0.78);
        el.style.width = `${span}px`;
        el.style.opacity = String(0.55 * fade);
        el.style.transform = `translate(${-span + ox}px, ${-0.6 + oy}px) rotate(${ang}rad)`;
      }
      const headEl = head.current;
      if (headEl) {
        const pulse = 0.86 + 0.1 * Math.sin(t * 42);
        headEl.style.transform = `translate(-2.75px, -2.75px) scale(${pulse})`;
      }
      for (let i = 0; i < SPARKS; i++) {
        const el = sparks.current[i];
        const back = Math.max(1, Math.round((i < 6 ? 1 + i : 4 + i) * 0.5));
        const sample = trail[Math.min(trail.length - 1, back)];
        if (!el || !sample) continue;
        const tail = i >= 6;
        const side = tail ? (i % 2 === 0 ? 1 : -1) * (0.55 + (i % 3) * 0.35) : (i % 2 === 0 ? 1 : -1) * (1.1 + (i % 3) * 0.5);
        const wobble = Math.sin(t * 22 + i * 1.4) * (tail ? 0.8 : 1.2);
        el.style.left = `${sample.x - x + nx * (side + wobble)}px`;
        el.style.top = `${sample.y - y + ny * (side + wobble)}px`;
        const s = tail ? Math.max(0.8, 1.6 - (i - 6) * 0.11) : i < 2 ? 2.2 : Math.max(1, 1.8 - i * 0.11);
        el.style.width = `${s}px`;
        el.style.height = `${s}px`;
        el.style.opacity = String(Math.max(0, fade * (tail ? 0.55 - (i - 6) * 0.05 : 0.62 - i * 0.05)));
      }
      if (t < 1) raf = requestAnimationFrame(step);
      else timer = window.setTimeout(() => done.current(mote.id), 36);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [mote.id, mote.x, mote.y, mote.tx, mote.ty]);
  return (
    <div ref={root} className="pointer-events-none absolute z-30" style={{ left: mote.x, top: mote.y, width: 0, height: 0 }}>
      {Array.from({ length: RIBBONS }, (_, i) => (
        <div
          key={i}
          ref={(el) => {
            streaks.current[i] = el;
          }}
          style={{
            position: "absolute",
            height: i === 1 ? 1.2 : 0.85,
            borderRadius: 999,
            transformOrigin: "100% 50%",
            background: `linear-gradient(90deg, transparent 0%, ${color}22 24%, ${color}88 64%, ${hot}aa 100%)`,
            boxShadow: `0 0 2.5px ${color}66, 0 0 5px ${hot}44`,
          }}
        />
      ))}
      {Array.from({ length: SPARKS }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            sparks.current[i] = el;
          }}
          style={{
            position: "absolute",
            borderRadius: 999,
            background: i % 3 === 0 ? hot : color,
            boxShadow: `0 0 2px ${hot}88, 0 0 4px ${color}55`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
      <div
        ref={head}
        style={{
          position: "absolute",
          width: 5.5,
          height: 5.5,
          borderRadius: 999,
          background: `radial-gradient(circle, ${hot} 0%, ${color} 58%, transparent 100%)`,
          boxShadow: `0 0 3px ${hot}99, 0 0 6px ${color}66`,
        }}
      />
    </div>
  );
}

function OreTick({ tick, onDone }: { tick: LootTick; onDone: (id: number) => void }) {
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const timer = window.setTimeout(() => done.current(tick.id), 900);
    return () => window.clearTimeout(timer);
  }, [tick.id]);
  const color = tick.kind === "gold" ? "#f0c040" : tick.kind === "gem" ? "#d8f6ff" : tick.kind === "manna" ? "#ffffff" : "#7dffb0";
  return (
    <div
      className="pointer-events-none absolute z-30 text-[11px] font-semibold tabular-nums"
      style={{ left: tick.x, top: tick.y - 14, color, animation: "loot-tick 0.9s ease-out forwards" }}
    >
      {oreDelta(tick.kind, tick.amount)}
    </div>
  );
}
