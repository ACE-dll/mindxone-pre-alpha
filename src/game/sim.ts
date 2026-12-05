// @ts-nocheck
import { freshSky, marvelFar, nearestMarvel, skyShift } from "./places";
export const STAR_MASS = 100;
export const STAR_RADIUS = 30;
export const INFLUENCE = 390;
export const TUG = 598;
export const SCORCH = 82;
export const GREEN_IN = 100;
export const GREEN_OUT = 210;
export const THRUST = 680;
export const MAX_SPEED = 540;
export const FLING = 230;
export const SCOUT_LOOK = 8;

export type Kind = "star" | "asteroid" | "planet" | "ship" | "raider" | "bolt" | "rival" | "beam" | "sun" | "siege" | "hole";

export type Body = {
  id: number; kind: Kind; name: string; x: number; y: number; px: number; py: number;
  vx: number; vy: number; mass: number; radius: number; angle: number; spin: number;
  hp: number; maxHp: number; life: number; lifeStun: number; shipsOn: boolean; volatile: boolean;
  comet: boolean; bound: boolean; captureLock: number; grace: number; flash: number; cool: number;
  dead: boolean; parent: number; team: 0 | 1; ttl: number; lane: number; locked: boolean;
  orbitAng: number; orbitR: number; look: number; traitor: boolean; sinking: boolean; worm: number;
  anchorX: number; anchorY: number; mark: number; hue: number; shape: number[];
  trail: { x: number; y: number }[];
  banner: number;
  surge: boolean;
  gold: number;
  gems: number;
  he3: number;
  jewel: boolean;
  affinity: number;
  affinityLock: boolean;
  ranks: number[];
  fleet: number[];
  settled: number;
  awoke: number;
  accursed?: boolean;
  dawn?: number;
  ruins?: { id: string; at: number; need: number; forever?: boolean }[];
  loot?: string[];
  arkAt?: number;
  arkPeace?: boolean;
  arkTold?: boolean;
  arkSeen?: boolean;
  arkFled?: boolean;
  prize?: boolean;
  weather?: string;
  folkEra?: number;
  bank?: number;
  spoils?: { zone: string; door: number; id: string; kind: string; amount: number; x: number; y: number; name: string; purse: string }[];
  prominence?: number;
  dojo?: { deadAt: number; arts: { fire?: number; ice?: number; push?: number; ki?: number }; bouts?: number; shown?: boolean };
  kin?: { women: { id: string; name: string }[]; home: number; asks: Record<string, number>; union: number; arts: Record<string, number> };
};

export type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; radius: number; color: string; hot: boolean };
export type Ring = { x: number; y: number; life: number; color: string };

export type SimEvent =
  | { type: "capture"; kind: Kind; name?: string }
  | { type: "fling"; kind: Kind; name?: string }
  | { type: "absorb"; volatile: boolean; line?: string; name?: string; kind?: string }
  | { type: "lore"; line: string }
  | { type: "collide"; heavy: boolean }
  | { type: "life"; stage: number; name: string }
  | { type: "ships"; name: string }
  | { type: "raider" }
  | { type: "rogue" }
  | { type: "rival" }
  | { type: "betray" }
  | { type: "ascend"; name?: string }
  | { type: "armada" }
  | { type: "siege"; ready: boolean; lost?: boolean }
  | { type: "hurt" }
  | { type: "shot"; heavy: boolean }
  | { type: "zap" }
  | { type: "dead"; how: "hole" | "burn" | "break" | "void" }
  | { type: "ending"; how: "hole" | "burn" | "void" }
  | { type: "empty" }
  | { type: "fate"; kind: "boom" | "leave" | "rogue" | "war" | "raid" | "curse" | "pardon"; name: string }
  | { type: "warp"; place: string }
  | { type: "quiet"; name: string }
  | { type: "field" }
  | { type: "alert"; name: string }
  | { type: "theft" }
  | { type: "haul" }
  | { type: "flare" }
  | { type: "guest" }
  | { type: "mass"; name: string }
  | { type: "ore"; kind: "gold" | "gem" | "he3"; amount: number; x: number; y: number }
  | { type: "collapse"; how: "hole" | "gamma" }
  | { type: "voice"; line: string; how: "hole" | "gamma" | "note" }
  | { type: "reborn" }
  | { type: "holeMana"; amount: number }
  | { type: "sealed" };

export type Input = { ax: number; ay: number; releaseEdge: boolean; absorbEdge: boolean; absorbChain?: boolean; flareEdge: boolean; pick: { x: number; y: number } | null; releasePower?: number };

export type Sim = {
  bodies: Body[]; particles: Particle[]; rings: Ring[]; time: number; nextId: number; score: number;
  integrity: number; over: boolean; overTime: number; deathSent: boolean; shake: number; juice: boolean;
  camX: number; camY: number; starField: { sx: number; sy: number; d: number; r: number; a: number; c: string }[];
  nebulas: { sx: number; sy: number; r: number; hue: number; a: number; kind?: string; aspect?: number; rot?: number }[];
  wormholes: { x: number; y: number; life: number; hue: number }[];
  realm: number; warpCool: number; warpCharge: number; warpFlash: number;
  travel: number; place: string; sky: number; haven: number;
  skySalt?: number; skyOx?: number; skyOy?: number;
  captiveCount: number; releaseId: number; releaseKind: Kind | null; cometCarry: number; raiderCarry: number;
  rivalCarry: number; fleetCarry: number; asteroidCarry: number; planetCarry: number; beltCarry: number; giftCarry: number; maxIntegrity: number;
  worldCursor: number; acquired: number[]; selectedId: number; inspect?: number; brilliance: number; fed: number;
  thrustX: number; thrustY: number; zoom: number; reach: number; mass: number;
  ending: "" | "hole" | "burn" | "void"; endingTime: number; voidId: number; holeCarry: number; holeNear: boolean; sealId: number; sealLeft: number; sealMaw?: boolean; sealPlayed?: boolean;
  enemySeen: number; superNear: boolean; radioId: number; radioUntil: number; viewW: number; viewH: number;
  fields: { x: number; y: number; seen: boolean; wide?: boolean }[];
  alertId: number;
  crown: number;
  ascended: boolean;
  flare: number;
  flareDur: number;
  flareReach: number;
  flareKill: number;
  flareCool: number;
  flareCap: number;
  once: string[];
  taught?: string[];
  hintRev?: number;
  gamma: number;
  gammaAng: number;
  rebirth: "" | "hole" | "gamma" | "burn";
  rebirthPhase: "" | "drink" | "shrink" | "line" | "plant" | "pity";
  rebirthTime: number;
  lineTime: number;
  voiceSent: boolean;
  keptRanks?: number[] | null;
  ascend: number;
  veil?: number;
  years: number;
  raid: number;
  gold: number;
  gems: number;
  he3: number;
  mana: number;
  one?: number[];
  focus?: number;
  consumed: number;
  swallows: number;
  ores?: number;
  oreAt?: number;
  peak: number;
  flares: number;
  fallen: number;
  lostNames?: string[];
  remade?: string;
  prominence: number;
  forged: boolean;
  preview: boolean;
  chronicle?: { sol: number; text: string; one?: boolean }[];
  land?: {
    on: boolean;
    x: number;
    y: number;
    face: number;
    side: number;
    zone: string;
    door: number;
    kit: number;
    place: string;
    stars: number;
    accursed: boolean;
    clock: number;
    zoom: number;
    hp: number;
    art?: string;
    arts?: string[];
    sanctMed?: number;
    firstWorld?: string;
    weather?: string;
    folkEra?: number;
  } | null;
  art?: string;
  arts?: string[];
  sanctMed?: number;
  sanctGifts?: Record<string, string>;
  firstWorld?: string;
  arkOwed?: boolean;
  arkWatch?: string;
  firstMed?: boolean;
  guideSanct?: string;
  guideSat?: boolean;
  wars?: { place: string; planetId: number; active: boolean; hero: boolean; fleet: boolean; rivalId: number; seed: number; god?: boolean; godId?: string; godArt?: string; godTitle?: string; godGender?: string; defendId?: string; defendArt?: string; defendTitle?: string; defendGender?: string; super?: boolean; first?: boolean }[];
};

export const G = 14e3;
export const LANES = [
	96,
	174,
	244,
	420,
	500,
	580,
	680,
	780,
	880,
	990
];
export const MASS_BANDS = [
	80,
	160,
	320,
	720,
	1100
];
export const LOCK = .9;
var LIFE_CAP = 3;
var SUNS = [
	"Sirius",
	"Vega",
	"Altair",
	"Rigel",
	"Arcturus",
	"Capella",
	"Spica",
	"Antares",
	"Deneb",
	"Canopus"
];
var FOE_STARS = [
	"Malachar",
	"Vexhar",
	"Goreth",
	"Noxis",
	"Skarn",
	"Velkath",
	"Dreadspire",
	"Mordune",
	"Ashkar",
	"Vileth",
	"Kharos",
	"Umbrael",
	"Sorrow",
	"Blightstar",
	"Grimhold",
	"Ravager",
	"Doomwake",
	"Hexara",
	"Cindermaw",
	"Nightbane",
	"Obsidrax",
	"Woe",
	"Skullfire",
	"Thanaxis",
	"Blackvow"
];
var WORLDS = [
	{
		name: "Mercury",
		r: 8,
		hue: 24,
		look: 0
	},
	{
		name: "Venus",
		r: 14,
		hue: 44,
		look: 1
	},
	{
		name: "Earth",
		r: 15,
		hue: 205,
		look: 2
	},
	{
		name: "Mars",
		r: 11,
		hue: 12,
		look: 3
	},
	{
		name: "Jupiter",
		r: 28,
		hue: 32,
		look: 4
	},
	{
		name: "Saturn",
		r: 24,
		hue: 42,
		look: 5
	},
	{
		name: "Uranus",
		r: 18,
		hue: 172,
		look: 6
	},
	{
		name: "Neptune",
		r: 18,
		hue: 222,
		look: 6
	},
	{
		name: "Pluto",
		r: 7,
		hue: 20,
		look: 11
	},
	{
		name: "Kepler-186f",
		r: 14,
		hue: 150,
		look: 2
	},
	{
		name: "Kepler-452b",
		r: 17,
		hue: 78,
		look: 2
	},
	{
		name: "Kepler-22b",
		r: 19,
		hue: 198,
		look: 9
	},
	{
		name: "Kepler-10b",
		r: 12,
		hue: 16,
		look: 7
	},
	{
		name: "Kepler-16b",
		r: 16,
		hue: 28,
		look: 3
	},
	{
		name: "55 Cancri e",
		r: 13,
		hue: 8,
		look: 7
	},
	{
		name: "CoRoT-7b",
		r: 11,
		hue: 6,
		look: 7
	},
	{
		name: "HD 189733b",
		r: 22,
		hue: 210,
		look: 8
	},
	{
		name: "WASP-12b",
		r: 23,
		hue: 350,
		look: 8
	},
	{
		name: "WASP-76b",
		r: 21,
		hue: 26,
		look: 10
	},
	{
		name: "51 Pegasi b",
		r: 20,
		hue: 36,
		look: 4
	},
	{
		name: "Proxima b",
		r: 13,
		hue: 4,
		look: 3
	},
	{
		name: "TRAPPIST-1e",
		r: 14,
		hue: 18,
		look: 2
	},
	{
		name: "TRAPPIST-1f",
		r: 13,
		hue: 190,
		look: 6
	},
	{
		name: "TRAPPIST-1d",
		r: 12,
		hue: 200,
		look: 9
	},
	{
		name: "GJ 1214b",
		r: 16,
		hue: 188,
		look: 9
	},
	{
		name: "K2-18b",
		r: 18,
		hue: 168,
		look: 9
	},
	{
		name: "TOI-700 d",
		r: 14,
		hue: 130,
		look: 2
	},
	{
		name: "TOI-1452b",
		r: 15,
		hue: 202,
		look: 2
	},
	{
		name: "LHS 1140b",
		r: 16,
		hue: 214,
		look: 11
	},
	{
		name: "HR 8799b",
		r: 26,
		hue: 330,
		look: 4
	},
	{
		name: "Beta Pictoris b",
		r: 25,
		hue: 38,
		look: 10
	},
	{
		name: "PDS 70b",
		r: 22,
		hue: 22,
		look: 10
	},
	{
		name: "HAT-P-7b",
		r: 21,
		hue: 260,
		look: 8
	},
	{
		name: "Osiris",
		r: 20,
		hue: 48,
		look: 1
	},
	{
		name: "Gliese 581d",
		r: 17,
		hue: 90,
		look: 3
	},
	{
		name: "VHS 1256b",
		r: 23,
		hue: 18,
		look: 10
	}
];
var EXOTICS = [
	{
		name: "55 Cancri e",
		r: 13,
		hue: 28,
		look: 12
	},
	{
		name: "PSR J1719-1438 b",
		r: 9,
		hue: 185,
		look: 12
	},
	{
		name: "WASP-76b",
		r: 22,
		hue: 32,
		look: 13
	},
	{
		name: "HD 189733b",
		r: 22,
		hue: 215,
		look: 14
	},
	{
		name: "TrES-2b",
		r: 20,
		hue: 220,
		look: 15
	},
	{
		name: "Kepler-1520b",
		r: 11,
		hue: 18,
		look: 16
	},
	{
		name: "Gliese 436b",
		r: 15,
		hue: 200,
		look: 16
	},
	{
		name: "Kepler-51b",
		r: 30,
		hue: 330,
		look: 17
	},
	{
		name: "J1407b",
		r: 22,
		hue: 36,
		look: 18
	},
	{
		name: "TOI-849b",
		r: 12,
		hue: 210,
		look: 19
	},
	{
		name: "K2-18b",
		r: 18,
		hue: 168,
		look: 20
	},
	{
		name: "WASP-12b",
		r: 24,
		hue: 0,
		look: 21
	},
	{
		name: "WASP-103b",
		r: 21,
		hue: 8,
		look: 21
	},
	{
		name: "Io",
		r: 11,
		hue: 14,
		look: 22,
		dense: 1.7
	},
	{
		name: "Enceladus",
		r: 9,
		hue: 188,
		look: 23,
		dense: .4
	},
	{
		name: "Kepler-51d",
		r: 32,
		hue: 318,
		look: 24,
		dense: .32
	},
	{
		name: "HD 209458b",
		r: 23,
		hue: 205,
		look: 25,
		dense: .65
	},
	{
		name: "GJ 504b",
		r: 24,
		hue: 286,
		look: 26,
		dense: .85
	},
	{
		name: "Kepler-10c",
		r: 16,
		hue: 28,
		look: 28,
		dense: 2.2
	},
	{
		name: "WASP-39b",
		r: 22,
		hue: 162,
		look: 29,
		dense: .55
	},
	{
		name: "TOI-178f",
		r: 13,
		hue: 268,
		look: 30,
		dense: 1.25
	},
	{
		name: "Kepler-16b",
		r: 15,
		hue: 16,
		look: 31,
		dense: 1.15
	},
	{
		name: "Upsilon And b",
		r: 20,
		hue: 46,
		look: 27,
		dense: 1.55
	}
];
function rand(min, max) {
	return min + Math.random() * (max - min);
}
function hypot(x, y) {
	return Math.hypot(x, y);
}
export function stageLabel(life) {
	if (life >= 7) return "Benevolence";
	if (life >= 6) return "Chorus";
	if (life >= 5) return "Radiant";
	if (life >= 4) return "Apex";
	if (life >= 3) return "Beam";
	if (life >= 2) return "Cannons";
	if (life >= 1) return "Battery";
	if (life >= .08) return "Awakening";
	return "Barren";
}
function lifeCap(b) {
	if (b && b.life >= 5) return 5;
	return b && (b.name === "Earth" || b.name === "Nibiru") ? 4 : LIFE_CAP;
}
function empathyField(sim) {
	for (const b of sim.bodies) {
		if (!b.dead && b.kind === "planet" && b.team === 0 && b.bound && b.life >= 7) return true;
	}
	return false;
}
function lifeCeiling(sim, b) {
	if (b && (b.life >= 5 || fiveOpen(sim))) return 7;
	return lifeCap(b);
}
function escortWant(life) {
	if (life >= 7) return 0;
	return life >= 2 ? 2 : 1;
}
function weaponTier(life) {
	return Math.max(0, Math.min(4, Math.floor(life)));
}
function tierDuration(life) {
	const tier = Math.floor(life);
	if (tier <= 0) return 600;
	if (tier === 1) return 4320;
	if (tier === 2) return 9600;
	if (tier === 3) return 28800;
	if (tier === 4) return 96000;
	if (tier === 5) return 768000;
	return 2304000;
}
function starToll(life) {
	const tier = Math.floor(life);
	if (tier >= 4) return 3;
	if (tier >= 1) return 2;
	return 1;
}
function fiveOpen(sim) {
	let fours = 0;
	let threes = 0;
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.team !== 0 || !b.bound || !b.locked || b.parent === -4) continue;
		const stage = Math.floor(b.life);
		if (stage >= 4) fours++;
		else if (stage >= 3) threes++;
	}
	return fours >= 1 && threes >= 2;
}
export function starOf(sim: Sim): Body {
	return sim.bodies[0];
}
function makeBody(sim, kind, x, y) {
	const b = {
		id: sim.nextId++,
		kind,
		name: "",
		x,
		y,
		px: x,
		py: y,
		vx: 0,
		vy: 0,
		mass: 1,
		radius: 6,
		angle: rand(0, Math.PI * 2),
		spin: rand(-.6, .6),
		hp: 20,
		maxHp: 20,
		life: 0,
		lifeStun: 0,
		shipsOn: false,
		volatile: false,
		comet: false,
		bound: false,
		captureLock: 0,
		grace: 0,
		flash: 0,
		cool: 0,
		dead: false,
		parent: -1,
		team: 0,
		ttl: 0,
		lane: -1,
		locked: false,
		orbitAng: 0,
		orbitR: 0,
		look: 0,
		traitor: false,
		sinking: false,
		worm: 0,
		anchorX: x,
		anchorY: y,
		mark: 0,
		hue: 30,
		shape: [],
		trail: [],
		banner: 0,
		surge: false,
		gold: 0,
		gems: 0,
		he3: 0,
		jewel: false,
		affinity: 1,
		affinityLock: false,
		ranks: [0, 0, 0, 0, 0],
		fleet: [0, 0, 0, 0, 0],
		settled: -1,
		awoke: -1
	};
	sim.bodies.push(b);
	return b;
}
function asteroidShape() {
	const n = 7;
	const shape = [];
	for (let i = 0; i < n; i++) shape.push(rand(.72, 1.12));
	return shape;
}
const SKY = [
	{ name: "", at: 0, stars: 120, vivid: .1, colors: ["#c8c4bc", "#8d887e"], nebulas: [] as SkyCloud[] },
	{
		name: "Orion Nebula",
		at: 9000,
		stars: 160,
		vivid: .4,
		colors: ["#ffd0e4", "#9af0e4", "#ffe7b0", "#f7fbff"],
		nebulas: [
			{ kind: "glow", sx: 0.4, sy: 0.56, r: 250, hue: 328, a: 0.3, aspect: 0.78, rot: -0.45 },
			{ kind: "glow", sx: 0.64, sy: 0.38, r: 190, hue: 172, a: 0.24, aspect: 0.66, rot: 0.55 },
			{ kind: "glow", sx: 0.46, sy: 0.5, r: 78, hue: 40, a: 0.34, aspect: 1, rot: 0 },
			{ kind: "glow", sx: 0.3, sy: 0.7, r: 150, hue: 336, a: 0.16, aspect: 0.55, rot: 0.3 }
		]
	},
	{
		name: "Rho Ophiuchi",
		at: 22000,
		stars: 150,
		vivid: .45,
		colors: ["#ffc49a", "#8eb4ff", "#ffb0c8", "#fff4e4"],
		nebulas: [
			{ kind: "glow", sx: 0.7, sy: 0.64, r: 300, hue: 22, a: 0.34, aspect: 0.72, rot: -0.35 },
			{ kind: "glow", sx: 0.26, sy: 0.3, r: 210, hue: 222, a: 0.28, aspect: 0.8, rot: 0.2 },
			{ kind: "glow", sx: 0.5, sy: 0.42, r: 170, hue: 346, a: 0.2, aspect: 0.42, rot: 0.7 },
			{ kind: "dust", sx: 0.58, sy: 0.52, r: 130, hue: 20, a: 0.38, aspect: 0.4, rot: 0.45 }
		]
	},
	{
		name: "Lagoon Nebula",
		at: 42000,
		stars: 150,
		vivid: .42,
		colors: ["#ffc4da", "#d8fff8", "#fff6e8"],
		nebulas: [
			{ kind: "glow", sx: 0.28, sy: 0.5, r: 230, hue: 338, a: 0.3, aspect: 0.85, rot: 0 },
			{ kind: "glow", sx: 0.72, sy: 0.48, r: 220, hue: 348, a: 0.28, aspect: 0.8, rot: 0.1 },
			{ kind: "glow", sx: 0.5, sy: 0.3, r: 110, hue: 174, a: 0.16, aspect: 1, rot: 0 },
			{ kind: "dust", sx: 0.5, sy: 0.5, r: 210, hue: 330, a: 0.42, aspect: 0.22, rot: 0.04 }
		]
	},
	{
		name: "Carina Nebula",
		at: 70000,
		stars: 160,
		vivid: .48,
		colors: ["#ffe0a4", "#ffb0a4", "#b8fff4", "#fffaf0"],
		nebulas: [
			{ kind: "glow", sx: 0.5, sy: 0.22, r: 270, hue: 202, a: 0.22, aspect: 0.7, rot: 0 },
			{ kind: "glow", sx: 0.48, sy: 0.72, r: 320, hue: 30, a: 0.32, aspect: 0.42, rot: -0.06 },
			{ kind: "glow", sx: 0.24, sy: 0.62, r: 150, hue: 4, a: 0.22, aspect: 0.8, rot: 0.2 },
			{ kind: "glow", sx: 0.74, sy: 0.4, r: 140, hue: 168, a: 0.18, aspect: 0.75, rot: -0.3 }
		]
	},
	{
		name: "Eagle Nebula",
		at: 110000,
		stars: 140,
		vivid: .4,
		colors: ["#ffe2b0", "#c8fff4", "#fff8ee"],
		nebulas: [
			{ kind: "glow", sx: 0.5, sy: 0.4, r: 320, hue: 166, a: 0.26, aspect: 0.9, rot: 0 },
			{ kind: "glow", sx: 0.5, sy: 0.34, r: 140, hue: 42, a: 0.16, aspect: 1, rot: 0 },
			{ kind: "pillar", sx: 0.36, sy: 0.64, r: 210, hue: 28, a: 0.62, aspect: 1, rot: -0.08 },
			{ kind: "pillar", sx: 0.5, sy: 0.68, r: 240, hue: 24, a: 0.68, aspect: 1, rot: 0.02 },
			{ kind: "pillar", sx: 0.66, sy: 0.62, r: 180, hue: 32, a: 0.55, aspect: 1, rot: 0.1 }
		]
	},
	{
		name: "Veil Nebula",
		at: 160000,
		stars: 130,
		vivid: .35,
		colors: ["#ffd0d4", "#d8fbff", "#ffffff"],
		nebulas: [
			{ kind: "thread", sx: 0.32, sy: 0.4, r: 190, hue: 356, a: 0.75, aspect: 1, rot: 0.45 },
			{ kind: "thread", sx: 0.5, sy: 0.46, r: 210, hue: 186, a: 0.8, aspect: 1, rot: -0.25 },
			{ kind: "thread", sx: 0.64, sy: 0.58, r: 160, hue: 198, a: 0.65, aspect: 1, rot: 0.85 },
			{ kind: "thread", sx: 0.4, sy: 0.66, r: 140, hue: 350, a: 0.55, aspect: 1, rot: 1.15 },
			{ kind: "glow", sx: 0.48, sy: 0.5, r: 70, hue: 190, a: 0.12, aspect: 1, rot: 0 }
		]
	},
	{
		name: "Helix Nebula",
		at: 220000,
		stars: 120,
		vivid: .3,
		colors: ["#e8fffb", "#f6e8ff", "#ffffff"],
		nebulas: [
			{ kind: "ring", sx: 0.5, sy: 0.48, r: 210, hue: 174, a: 0.55, aspect: 0.8, rot: 0 },
			{ kind: "ring", sx: 0.5, sy: 0.48, r: 128, hue: 322, a: 0.42, aspect: 0.8, rot: 0 },
			{ kind: "glow", sx: 0.5, sy: 0.48, r: 46, hue: 48, a: 0.36, aspect: 1, rot: 0 }
		]
	},
	{
		name: "Crab Nebula",
		at: 300000,
		stars: 140,
		vivid: .4,
		colors: ["#d0e6ff", "#ffc2b8", "#fff3b0", "#ffffff"],
		nebulas: [
			{ kind: "glow", sx: 0.5, sy: 0.5, r: 64, hue: 210, a: 0.4, aspect: 1, rot: 0 },
			{ kind: "thread", sx: 0.42, sy: 0.42, r: 150, hue: 8, a: 0.7, aspect: 1, rot: 0.6 },
			{ kind: "thread", sx: 0.58, sy: 0.46, r: 140, hue: 48, a: 0.65, aspect: 1, rot: -0.4 },
			{ kind: "thread", sx: 0.5, sy: 0.6, r: 160, hue: 210, a: 0.6, aspect: 1, rot: 1.3 },
			{ kind: "thread", sx: 0.36, sy: 0.56, r: 120, hue: 6, a: 0.5, aspect: 1, rot: 2.1 }
		]
	},
	{
		name: "Tarantula Nebula",
		at: 400000,
		stars: 150,
		vivid: .45,
		colors: ["#ffd0ee", "#c6e4ff", "#fff6fb"],
		nebulas: [
			{ kind: "glow", sx: 0.48, sy: 0.46, r: 150, hue: 318, a: 0.42, aspect: 0.9, rot: 0 },
			{ kind: "glow", sx: 0.28, sy: 0.38, r: 160, hue: 206, a: 0.2, aspect: 0.45, rot: -0.6 },
			{ kind: "glow", sx: 0.7, sy: 0.58, r: 170, hue: 328, a: 0.22, aspect: 0.4, rot: 0.5 },
			{ kind: "glow", sx: 0.52, sy: 0.74, r: 140, hue: 210, a: 0.18, aspect: 0.5, rot: 1.2 },
			{ kind: "thread", sx: 0.4, sy: 0.5, r: 180, hue: 322, a: 0.45, aspect: 1, rot: 0.3 }
		]
	},
	{
		name: "Cat's Eye",
		at: 520000,
		stars: 110,
		vivid: .28,
		colors: ["#e9fff4", "#ffd8d4", "#ffffff"],
		nebulas: [
			{ kind: "ring", sx: 0.5, sy: 0.48, r: 250, hue: 2, a: 0.28, aspect: 0.92, rot: 0 },
			{ kind: "ring", sx: 0.5, sy: 0.48, r: 188, hue: 148, a: 0.5, aspect: 0.92, rot: 0 },
			{ kind: "ring", sx: 0.5, sy: 0.48, r: 128, hue: 154, a: 0.48, aspect: 0.9, rot: 0 },
			{ kind: "ring", sx: 0.5, sy: 0.48, r: 72, hue: 160, a: 0.55, aspect: 0.88, rot: 0 },
			{ kind: "glow", sx: 0.5, sy: 0.48, r: 28, hue: 150, a: 0.45, aspect: 1, rot: 0 }
		]
	}
];
type SkyCloud = { kind?: string; sx?: number; sy?: number; r: number; hue: number; a: number; aspect?: number; rot?: number };
function regionIndex(travel) {
	let idx = 0;
	for (let i = 0; i < SKY.length; i++) if (travel >= SKY[i].at) idx = i;
	return idx;
}
function paintPalette(sim, colors, stars, vivid, nebulas) {
	sim.starField = [];
	const count = Math.max(8, Math.round(stars * 0.5));
	for (let i = 0; i < count; i++) {
		sim.starField.push({
			sx: Math.random(),
			sy: Math.random(),
			d: rand(.15, .95),
			r: Math.random() < vivid ? rand(.45, .85) : rand(.12, .38),
			a: rand(.28, .8),
			c: colors[i % colors.length] ?? ""
		});
	}
	sim.nebulas = nebulas.map((n) => ({
		sx: n.sx ?? Math.random(),
		sy: n.sy ?? Math.random(),
		r: n.r,
		hue: n.hue,
		a: n.a,
		kind: n.kind ?? "glow",
		aspect: n.aspect ?? 1,
		rot: n.rot ?? 0
	}));
}
function paintPleiadesSky(sim) {
	paintPalette(sim, ["#f7fbff", "#c5e4ff", "#ffffff", "#9ecfff"], 160, .35, [
		{ kind: "glow", sx: 0.34, sy: 0.4, r: 200, hue: 210, a: 0.26, aspect: 0.55, rot: -0.5 },
		{ kind: "glow", sx: 0.66, sy: 0.58, r: 170, hue: 214, a: 0.2, aspect: 0.5, rot: 0.45 },
		{ kind: "glow", sx: 0.48, sy: 0.3, r: 110, hue: 204, a: 0.14, aspect: 0.7, rot: 0.1 }
	]);
}
function refreshSky(sim, force = false) {
	if (sim.haven === 1) {
		sim.sky = -2;
		sim.place = "Pleiades";
		if (force || sim.starField.length === 0) paintPalette(sim, ["#f7fbff", "#d5e8ff", "#ffffff"], 70, .12, []);
	} else {
		const idx = regionIndex(sim.travel);
		if (force || sim.sky !== idx) {
			sim.sky = idx;
			sim.place = SKY[idx]?.name ?? "";
			if (force || sim.starField.length === 0) {
				const sky = SKY[0];
				paintPalette(sim, sky.colors, sky.stars, sky.vivid, []);
			}
		}
	}
	const star = starOf(sim);
	if (!star) return;
	const marvel = nearestMarvel(star.x, star.y, 2000, skyShift(sim));
	if (marvel) sim.place = marvel.name;
}
function spawnPleiades(sim, star) {
	const sisters = ["Alcyone", "Atlas", "Electra", "Maia", "Merope", "Taygeta", "Pleione"];
	const worlds = ["Celaeno", "Sterope", "Halcyon", "Asterope", "Calypso", "Aether", "Nimbus"];
	sisters.forEach((name, i) => {
		const ang = i / sisters.length * Math.PI * 2 + rand(-.15, .15);
		const dist = rand(780, 1480);
		const sun = makeBody(sim, "sun", star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist);
		sun.name = name;
		sun.look = 11;
		sun.radius = name === "Alcyone" ? 22 : rand(15, 18);
		sun.mass = 60;
		sun.hp = 240;
		sun.maxHp = 240;
		sun.hue = 210;
		sun.team = 0;
		sun.anchorX = sun.x;
		sun.anchorY = sun.y;
		sun.captureLock = 8;
		const planet = spawnPlanet(sim, sun.x, sun.y, 0, 0, 0);
		planet.name = worlds[i] ?? "Haven";
		planet.look = 11;
		planet.parent = sun.id;
		planet.bound = false;
		planet.locked = false;
		planet.team = 0;
		planet.life = 1;
		planet.mark = 1;
		planet.orbitR = sun.radius + 78;
		planet.orbitAng = rand(0, Math.PI * 2);
		planet.x = sun.x + Math.cos(planet.orbitAng) * planet.orbitR;
		planet.y = sun.y + Math.sin(planet.orbitAng) * planet.orbitR;
		planet.hue = 205;
		const scout = makeBody(sim, "ship", planet.x, planet.y);
		scout.look = 8;
		scout.lane = 9;
		scout.team = 0;
		scout.parent = planet.id;
		scout.radius = 3.2;
		scout.mass = .4;
		scout.hp = 36;
		scout.maxHp = 36;
		scout.ttl = i * 1.1;
		scout.angle = planet.orbitAng;
	});
}
function grantGift(sim, events, x, y) {
	const gold = rand(14, 22);
	const gems = rand(2.2e6, 4.8e6);
	const he3 = rand(8e6, 1.6e7);
	sim.gold += gold;
	sim.gems += gems;
	sim.he3 += he3;
	emitOre(events, [
		{ kind: "gold", amount: gold },
		{ kind: "gem", amount: gems },
		{ kind: "he3", amount: he3 }
	], x, y);
}
function guideGift(sim, scout, dt, events) {
	const star = starOf(sim);
	const home = sim.bodies.find((p) => p.id === scout.parent && !p.dead && p.kind === "planet");
	const dx = star.x - scout.x;
	const dy = star.y - scout.y;
	const d = hypot(dx, dy) || 1;
	if (d > 5200) {
		scout.ttl = 30;
	}
	if (scout.ttl > 0) {
		scout.ttl -= dt;
		if (home) {
			scout.angle += dt * .8;
			const R = home.radius + 26;
			const tx = home.x + Math.cos(scout.angle) * R;
			const ty = home.y + Math.sin(scout.angle) * R;
			const mx = tx - scout.x;
			const my = ty - scout.y;
			const md = hypot(mx, my) || 1;
			const k = 1 - Math.exp(-5 * dt);
			scout.vx += (mx / md * 90 - scout.vx) * k;
			scout.vy += (my / md * 90 - scout.vy) * k;
		}
		scout.x += scout.vx * dt;
		scout.y += scout.vy * dt;
		return;
	}
	if (d < star.radius + 80) {
		grantGift(sim, events, scout.x, scout.y);
		scout.ttl = 24;
		return;
	}
	const k = 1 - Math.exp(-5 * dt);
	scout.vx += (star.vx + dx / d * 430 - scout.vx) * k;
	scout.vy += (star.vy + dy / d * 430 - scout.vy) * k;
	scout.x += scout.vx * dt;
	scout.y += scout.vy * dt;
}
function tendCluster(sim, dt) {
	const caught = (x, y) => {
		for (const h of sim.bodies) {
			if (h.dead || h.kind !== "hole") continue;
			if (hypot(h.x - x, h.y - y) < h.radius * 12) return true;
		}
		return false;
	};
	for (const sun of sim.bodies) {
		if (sun.dead || sun.kind !== "sun" || sun.look !== 11) continue;
		if (caught(sun.x, sun.y)) continue;
		sun.x = sun.anchorX;
		sun.y = sun.anchorY;
		sun.vx = 0;
		sun.vy = 0;
	}
	for (const p of sim.bodies) {
		if (p.dead || p.kind !== "planet" || p.look !== 11) continue;
		if (caught(p.x, p.y)) continue;
		const sun = sim.bodies.find((s) => s.id === p.parent && s.kind === "sun");
		if (!sun) continue;
		p.orbitAng += dt * .12;
		p.x = sun.x + Math.cos(p.orbitAng) * p.orbitR;
		p.y = sun.y + Math.sin(p.orbitAng) * p.orbitR;
		p.vx = 0;
		p.vy = 0;
		p.bound = false;
		p.locked = false;
	}
}
function openHole(sim, x, y, hue) {
	sim.wormholes.push({
		x,
		y,
		life: 1,
		hue
	});
	if (sim.wormholes.length > 8) sim.wormholes.shift();
}
export function earthSanctum(planet) {
	return !!(planet && !planet.dead && planet.kind === "planet" && planet.name === "Earth" && planet.team === 0 && planet.life >= 4);
}
function invasionHitsEarth(sim, victim, source) {
	if (!earthSanctum(victim) || !source || source === victim) return false;
	if (source.kind === "planet") return source.id !== victim.id;
	const homeId = source.parent > 0 ? source.parent : 0;
	if (!homeId) return false;
	const home = sim.bodies.find((p) => p.id === homeId && p.kind === "planet");
	return !!(home && home.id !== victim.id);
}
export function planetClimb(sim, b) {
	const cap = lifeCeiling(sim, b);
	const stars = Math.max(0, Math.min(7, Math.floor(b.life)));
	const fill = Math.max(0, Math.min(0.999, b.life - stars));
	return { stars, fill, cap };
}
export function mindSlots(sim, b) {
	const climb = planetClimb(sim, b);
	const stars = climb.stars;
	const natural = Math.max(stars, Math.min(7, climb.cap || 0));
	const cap = b && b.team === 0 && stars >= 1 ? 7 : natural;
	return { stars, fill: climb.fill, cap, natural };
}
function earthApex(sim) {
	for (const b of sim.bodies) if (!b.dead && b.kind === "planet" && b.name === "Earth" && b.team === 0 && b.bound && b.life >= 4) return true;
	return false;
}
export function warpUniverse(sim) {
	if (!sim || sim.over || sim.ending || sim.warpCool > 0 || (sim.warpCharge || 0) > 0 || !earthApex(sim)) return false;
	sim.warpCharge = .001;
	return true;
}
function finishWarp(sim, events) {
	const star0 = starOf(sim);
	const first = sim.haven === 0 && sim.realm === 0;
	const roll = first ? 0 : Math.random();
	let tx = star0.x;
	let ty = star0.y;
	let threat = "";
	if (roll < .6) {
		const spot = marvelFar(star0.x, star0.y, skyShift(sim));
		const ang = rand(0, Math.PI * 2);
		const near = rand(220, 980);
		tx = spot.x + Math.cos(ang) * near;
		ty = spot.y + Math.sin(ang) * near;
	} else if (roll < .9) {
		const ang = rand(0, Math.PI * 2);
		const jump = rand(16000, 24000);
		tx = star0.x + Math.cos(ang) * jump;
		ty = star0.y + Math.sin(ang) * jump;
		threat = Math.random() < .5 ? "enemy" : "hole";
	} else {
		const ang = rand(0, Math.PI * 2);
		const jump = rand(18000, 26000);
		tx = star0.x + Math.cos(ang) * jump;
		ty = star0.y + Math.sin(ang) * jump;
	}
	const dx = tx - star0.x;
	const dy = ty - star0.y;
	const moved = new Set();
	const shift = (b) => {
		b.x += dx;
		b.y += dy;
		b.px += dx;
		b.py += dy;
		b.anchorX += dx;
		b.anchorY += dy;
		moved.add(b.id);
	};
	for (const b of sim.bodies) {
		if (b.dead) continue;
		const allied = b.kind === "star" || b.kind === "siege" || b.kind === "sun" && b.look !== 11 && (b.bound || b.locked) || b.kind === "planet" && b.look !== 11 && b.team === 0 && (b.bound || b.locked) || b.kind === "ship" && b.team === 0 && !b.traitor && b.lane !== 9;
		if (allied) shift(b);
	}
	for (const b of sim.bodies) {
		if (b.dead || moved.has(b.id)) continue;
		if (b.kind === "asteroid" && b.parent > 0 && moved.has(b.parent)) shift(b);
		else if ((b.kind === "bolt" || b.kind === "beam") && b.team === 0) shift(b);
	}
	for (const w of sim.wormholes) {
		w.x += dx;
		w.y += dy;
	}
	const star = starOf(sim);
	if (threat === "enemy") spawnSystem(sim, rand(0, Math.PI * 2), rand(1700, 2100), false);
	else if (threat === "hole") {
		const hole = spawnHole(sim, star.x, star.y);
		const edge = hole.radius * rand(47, 56);
		const a = rand(0, Math.PI * 2);
		hole.x = star.x + Math.cos(a) * edge;
		hole.y = star.y + Math.sin(a) * edge;
		hole.anchorX = hole.x;
		hole.anchorY = hole.y;
		hole.px = hole.x;
		hole.py = hole.y;
	}
	if (first) {
		spawnPleiades(sim, star);
		sim.haven = 1;
	} else sim.haven = 2;
	sim.realm += 1;
	sim.travel += hypot(dx, dy);
	refreshSky(sim, true);
	sim.warpCool = 8;
	sim.warpFlash = 1;
	openHole(sim, star.x, star.y, 292);
	events.push({ type: "warp", place: sim.place || "" });
}
export function createSim(): Sim {
	const sky = freshSky();
	const sim = {
		bodies: [],
		particles: [],
		rings: [],
		time: 0,
		nextId: 1,
		score: 0,
		integrity: 100,
		over: false,
		overTime: 0,
		deathSent: false,
		shake: 0,
		juice: true,
		camX: 0,
		camY: 0,
		starField: [],
		nebulas: [],
		wormholes: [],
		realm: 0,
		warpCool: 0,
		warpCharge: 0,
		warpFlash: 0,
		skySalt: sky.salt,
		skyOx: sky.ox,
		skyOy: sky.oy,
		captiveCount: 0,
		releaseId: -1,
		releaseKind: null,
		cometCarry: 8,
		raiderCarry: 20,
		rivalCarry: 8,
		fleetCarry: 0,
		asteroidCarry: 0,
		planetCarry: 0,
		beltCarry: 0,
		giftCarry: 20,
		maxIntegrity: 100,
		worldCursor: 0,
		acquired: [],
		selectedId: -1,
		brilliance: 1,
		fed: 0,
		thrustX: 0,
		thrustY: 0,
		zoom: 1,
		reach: 1,
		mass: 42,
		ending: "",
		endingTime: 0,
		voidId: 0,
		holeCarry: 0,
		holeNear: false,
		sealId: -1,
		sealLeft: 0,
		enemySeen: 0,
		superNear: false,
		radioId: 0,
		radioUntil: 0,
		viewW: 440,
		viewH: 900,
		fields: [],
		alertId: 0,
		crown: 0,
		ascended: false,
		flare: 0,
		flareDur: 1.6,
		flareReach: 0,
		flareKill: 0,
		flareCool: 0,
		flareCap: 60,
		gamma: 0,
		gammaAng: 0,
		rebirth: "",
		rebirthPhase: "",
		rebirthTime: 0,
		lineTime: 0,
		voiceSent: false,
		ascend: 0,
		once: [],
		ashes: [],
		years: 0,
		raid: 0,
		gold: 0,
		gems: 0,
		he3: 0,
		mana: 0,
		one: [0, 0, 0, 0, 0, 0],
		focus: 0,
		consumed: 0,
		swallows: 0,
		peak: 42,
		flares: 0,
		fallen: 0,
		lostNames: [],
		remade: "",
		prominence: 0,
		forged: false,
		preview: false,
		chronicle: [],
		wars: [],
		firstMed: false,
		travel: 0,
		place: "",
		sky: -1,
		haven: 0,
		shieldHp: 0,
		shieldWait: 0,
		shieldHad: false
	};
	const star = makeBody(sim, "star", 0, 0);
	star.mass = 100;
	star.radius = 30;
	star.hp = 100;
	star.maxHp = 100;
	star.name = "Sol";
	star.spin = .15;
	applyMassForm(sim);
	refreshSky(sim, true);
	seedBeginning(sim);
	return sim;
}
function seedBeginning(sim) {
	const heading = rand(0, Math.PI * 2);
	spawnNibiru(sim);
	placeFar(sim, heading);
	ringField(sim);
	spawnField(sim, Math.cos(heading + 1.1) * 3900, Math.sin(heading + 1.1) * 3900);
	spawnField(sim, Math.cos(heading + 3.6) * 4600, Math.sin(heading + 3.6) * 4600);
}
function screenSpan(sim) {
	const w = sim.viewW || 440;
	const h = sim.viewH || 900;
	const zoom = viewZoom(sim, w, h);
	return Math.hypot(w, h) * .5 / Math.max(.08, zoom);
}
function ringField(sim) {
	const star = starOf(sim);
	const reach = screenSpan(sim) * 1.06;
	const lanes = [.86, 1, 1.14];
	const counts = [78, 92, 78];
	for (let lane = 0; lane < lanes.length; lane++) {
		const n = counts[lane];
		const shift = lane * .47;
		for (let i = 0; i < n; i++) {
			const ang = shift + i / n * Math.PI * 2 + rand(-.025, .025);
			const dist = reach * lanes[lane] + rand(-16, 16);
			const icy = (i + lane) % 3 === 0;
			const rock = spawnAsteroid(sim, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist, 0, 0, icy);
			rock.parent = FIELD;
			rock.anchorX = star.x;
			rock.anchorY = star.y;
			rock.orbitR = dist;
			const spin = rand(9, 20);
			rock.vx = -Math.sin(ang) * spin;
			rock.vy = Math.cos(ang) * spin;
			if (icy && i % 6 === 0) {
				rock.radius *= 1.85;
				rock.mass *= 2.2;
			} else if (i % 9 === 0) {
				rock.radius *= 1.4;
				rock.mass *= 1.55;
			}
		}
	}
	for (let i = 0; i < 6; i++) {
		const ang = i / 6 * Math.PI * 2 + rand(-.16, .16);
		const dist = reach * (i % 2 === 0 ? .93 : 1.07);
		const planet = spawnPlanet(sim, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist, 0, 0, 0);
		planet.bound = false;
		planet.locked = false;
		planet.parent = -1;
		planet.team = 0;
		const drift = rand(8, 16);
		planet.vx = -Math.sin(ang) * drift;
		planet.vy = Math.cos(ang) * drift;
	}
}
function oneLine(sim, key, line, events) {
	if (!sim.once) sim.once = [];
	if (sim.once.includes(key)) return;
	sim.once.push(key);
	events.push({ type: "voice", line, how: "note" });
}
function parkPreview(sim, lane, life, earth) {
	const star = starOf(sim);
	const R = laneReach(sim, lane, 15);
	const ang = rand(0, Math.PI * 2);
	const planet = spawnPlanet(sim, 0, 0, 0, 0, earth ? 1 : 0);
	if (earth) {
		planet.name = "Earth";
		planet.look = 2;
		planet.radius = 15;
		planet.hue = 205;
		planet.mass = 17;
		if (!sim.once.includes("Earth")) sim.once.push("Earth");
	}
	planet.team = 0;
	planet.locked = true;
	planet.bound = true;
	planet.parent = -1;
	planet.lane = lane;
	planet.orbitR = R;
	planet.orbitAng = ang;
	planet.life = life;
	planet.mark = Math.floor(life);
	planet.shipsOn = life >= 1;
	planet.x = star.x + Math.cos(ang) * R;
	planet.y = star.y + Math.sin(ang) * R;
	const v = circularSpeed(R) * .9;
	planet.vx = -Math.sin(ang) * v;
	planet.vy = Math.cos(ang) * v;
	const escorts = life >= 4 ? 3 : life >= 3 ? 2 : life >= 1 ? 1 : 0;
	for (let i = 0; i < escorts; i++) spawnShip(sim, planet, i * 1.8);
	if (life >= 2) ensureScouts(sim, planet, 2);
	return planet;
}
function previewRush(sim, n) {
	const star = starOf(sim);
	for (let i = 0; i < n; i++) {
		const ang = rand(0, Math.PI * 2);
		const dist = rand(160, 460);
		const s = makeBody(sim, "ship", star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist);
		s.team = 1;
		s.parent = -1;
		s.radius = 6.4;
		s.mass = .6;
		s.mark = Math.random() < .45 ? 3 : 2;
		s.hp = 48;
		s.maxHp = 48;
		const dx = star.x - s.x;
		const dy = star.y - s.y;
		const d = hypot(dx, dy) || 1;
		s.vx = dx / d * rand(70, 130);
		s.vy = dy / d * rand(70, 130);
	}
}
function previewMeals(sim) {
	const star = starOf(sim);
	for (let i = 0; i < 2 + Math.floor(rand(0, 2)); i++) {
		const rock = spawnAsteroid(sim, star.x + rand(-18, 18), star.y + rand(-18, 18), star.vx, star.vy, Math.random() < .5);
		rock.sinking = true;
		rock.ttl = rand(.12, .62);
		rock.orbitR = rock.radius;
		rock.captureLock = 30;
	}
	for (let i = 0; i < 10; i++) {
		const ang = rand(0, Math.PI * 2);
		const dist = rand(140, 720);
		const x = star.x + Math.cos(ang) * dist;
		const y = star.y + Math.sin(ang) * dist;
		const dx = star.x - x;
		const dy = star.y - y;
		const d = hypot(dx, dy) || 1;
		const speed = rand(40, 160);
		const rock = spawnAsteroid(sim, x, y, dx / d * speed, dy / d * speed, Math.random() < .35);
		if (i % 4 === 0) {
			rock.comet = true;
			rock.radius = 10;
			rock.mass = 7;
			rock.volatile = true;
		}
	}
	const rogue = spawnPlanet(sim, 0, 0, 0, 0, 0);
	const ang = rand(0, Math.PI * 2);
	const dist = rand(380, 640);
	rogue.x = star.x + Math.cos(ang) * dist;
	rogue.y = star.y + Math.sin(ang) * dist;
	rogue.vx = -Math.cos(ang) * rand(70, 120);
	rogue.vy = -Math.sin(ang) * rand(70, 120);
	rogue.team = 0;
	rogue.locked = false;
	rogue.bound = false;
}
function dressExotic(planet) {
	const looks = [13, 14, 16, 17, 18, 20, 22, 24, 26, 29, 30];
	planet.look = looks[Math.floor(rand(0, looks.length))] ?? 14;
	planet.hue = rand(0, 360);
	if (planet.look === 18) planet.radius = Math.max(planet.radius, 16);
}
function previewAim() {
	return -Math.PI / 2 + rand(-.7, .7);
}
function previewSuper(sim, lean = 0) {
	const star = starOf(sim);
	const ang = Math.PI / 2 + lean + rand(-.25, .25);
	const dist = rand(520, 740);
	const sx = star.x + Math.cos(ang) * dist;
	const sy = star.y + Math.sin(ang) * dist;
	const rival = makeBody(sim, "rival", sx, sy);
	rival.name = foeStarName(sim, true);
	rival.look = 9;
	rival.radius = 58;
	rival.mass = 140;
	rival.hp = 900;
	rival.maxHp = 900;
	rival.team = 1;
	rival.hue = 2;
	rival.anchorX = sx;
	rival.anchorY = sy;
	rival.volatile = true;
	for (let i = 0; i < 3; i++) {
		const orbitR = rival.radius + 96 + i * 78;
		const orbitAng = i / 3 * Math.PI * 2 + .4;
		const planet = spawnPlanet(sim, sx + Math.cos(orbitAng) * orbitR, sy + Math.sin(orbitAng) * orbitR, 0, 0);
		planet.team = 1;
		planet.parent = rival.id;
		planet.locked = true;
		planet.bound = false;
		planet.lane = -1;
		planet.life = i === 0 ? 3 : 2;
		planet.mark = Math.floor(planet.life);
		planet.volatile = i === 0;
		planet.orbitAng = orbitAng;
		planet.orbitR = orbitR;
		planet.shipsOn = true;
		spawnShip(sim, planet, .4);
		const ship = sim.bodies.find((s) => !s.dead && s.kind === "ship" && s.parent === planet.id);
		if (ship) {
			ship.radius = 36;
			ship.mass = 24;
			ship.hp = 400;
			ship.maxHp = 400;
		}
	}
}
function previewHole(sim, maw, lean = 0) {
	const star = starOf(sim);
	const ang = Math.PI / 2 + lean + rand(-.3, .3);
	const dist = rand(460, 680);
	const x = star.x + Math.cos(ang) * dist;
	const y = star.y + Math.sin(ang) * dist;
	const hole = spawnHole(sim, x, y);
	hole.anchorX = x;
	hole.anchorY = y;
	hole.radius = maw ? 92 : rand(68, 84);
	if (maw) {
		hole.look = 16;
		hole.name = "Maw";
		hole.mass = 14000;
		for (let i = 0; i < 4; i++) {
			const ring = hole.radius * (i < 2 ? 3.1 : 4.4);
			const a = i / 4 * Math.PI * 2;
			const s = makeBody(sim, "ship", x + Math.cos(a) * ring, y + Math.sin(a) * ring);
			s.parent = hole.id;
			s.team = 1;
			s.look = 16;
			s.mark = 4;
			s.life = 4;
			s.radius = 34;
			s.mass = 20;
			s.hp = 800;
			s.maxHp = 800;
			s.orbitR = ring;
			s.orbitAng = a;
			s.angle = a;
		}
	}
	for (let i = 0; i < 6; i++) {
		const a = rand(0, Math.PI * 2);
		const d = rand(hole.radius * 2.2, hole.radius * 5);
		const rock = spawnAsteroid(sim, x + Math.cos(a) * d, y + Math.sin(a) * d, 0, 0, i % 2 === 0);
		rock.captureLock = 30;
	}
}
const menuSky = { salt: 0, ox: 0, oy: 0, ready: false };
export function createPreview(): Sim {
	const sim = createSim();
	if (!menuSky.ready) {
		menuSky.salt = sim.skySalt;
		menuSky.ox = sim.skyOx;
		menuSky.oy = sim.skyOy;
		menuSky.ready = true;
	} else {
		sim.skySalt = menuSky.salt;
		sim.skyOx = menuSky.ox;
		sim.skyOy = menuSky.oy;
		refreshSky(sim, false);
	}
	const star = sim.bodies[0];
	sim.bodies = [star];
	sim.fields = [];
	sim.particles = [];
	sim.rings = [];
	sim.wormholes = [];
	const scene = Math.floor(rand(0, 11));
	const events = [];
	if (scene === 0) {
		sim.mass = rand(300, 540);
		sim.zoom = rand(.32, .48);
		const n = 3 + Math.floor(rand(0, 3));
		for (let i = 0; i < n; i++) {
			const world = parkPreview(sim, i, rand(.6, 3.2), false);
			if (Math.random() < .45) dressExotic(world);
		}
		spawnSystem(sim, previewAim(), rand(620, 980), Math.random() < .35);
		previewRush(sim, 3 + Math.floor(rand(0, 4)));
	} else if (scene === 1) {
		sim.mass = rand(150, 460);
		sim.zoom = rand(.4, .58);
		parkPreview(sim, 0, rand(2, 3.5), false);
		parkPreview(sim, 1, rand(1, 2.6), false);
		if (Math.random() < .5) {
			const extra = parkPreview(sim, 2, rand(1, 3), false);
			dressExotic(extra);
		}
		spawnGuest(sim, events);
		const guest = sim.bodies.find((b) => b.look === 12 && b.parent < 0);
		if (guest) dropGift(sim, guest);
	} else if (scene === 2) {
		sim.mass = rand(760, 1100);
		sim.zoom = rand(.26, .38);
		const n = 3 + Math.floor(rand(0, 3));
		for (let i = 0; i < n; i++) {
			const world = parkPreview(sim, i, rand(2, 3.6), false);
			dressExotic(world);
			world.radius = rand(13, 24);
			world.mass = world.radius * 1.2;
		}
	} else if (scene === 3) {
		sim.mass = rand(16, 72);
		sim.zoom = rand(.55, .78);
		parkPreview(sim, 0, rand(0, .7), false);
		previewMeals(sim);
	} else if (scene === 4) {
		sim.mass = rand(340, 560);
		sim.zoom = rand(.34, .48);
		parkPreview(sim, 0, 4, true);
		parkPreview(sim, 1, 3, false);
		const third = parkPreview(sim, 2, rand(1.2, 2.8), false);
		if (Math.random() < .5) dressExotic(third);
		spawnSystem(sim, previewAim(), rand(700, 1100), false);
		previewRush(sim, 4 + Math.floor(rand(0, 3)));
	} else if (scene === 5) {
		sim.mass = rand(110, 240);
		sim.zoom = rand(.44, .62);
		const home = parkPreview(sim, 0, 2, false);
		parkPreview(sim, 1, rand(1, 2.4), false);
		const foe = spawnPlanet(sim, 0, 0, 0, 0, 0);
		dressExotic(foe);
		foe.team = 1;
		foe.life = rand(1, 3);
		foe.mark = Math.floor(foe.life);
		const ang = home.orbitAng + rand(-.4, .4);
		foe.x = home.x + Math.cos(ang) * rand(140, 220);
		foe.y = home.y + Math.sin(ang) * rand(140, 220);
		foe.vx = (home.x - foe.x) * rand(.5, .9);
		foe.vy = (home.y - foe.y) * rand(.5, .9);
	} else if (scene === 6) {
		sim.mass = rand(180, 480);
		sim.zoom = rand(.38, .54);
		const n = 2 + Math.floor(rand(0, 3));
		for (let i = 0; i < n; i++) parkPreview(sim, i, rand(1, 3.3), false);
		spawnGuest(sim, events);
		previewRush(sim, 2 + Math.floor(rand(0, 3)));
		if (Math.random() < .5) spawnSystem(sim, previewAim(), rand(780, 1200), false);
	} else if (scene === 8) {
		sim.mass = rand(180, 420);
		sim.zoom = rand(.34, .48);
		parkPreview(sim, 0, rand(1, 2.4), false);
		previewHole(sim, false);
	} else if (scene === 9) {
		sim.mass = rand(260, 520);
		sim.zoom = rand(.3, .42);
		parkPreview(sim, 0, rand(1.4, 2.8), false);
		parkPreview(sim, 1, rand(.4, 1.6), false);
		previewSuper(sim);
	} else if (scene === 10) {
		sim.mass = rand(220, 480);
		sim.zoom = rand(.28, .4);
		previewHole(sim, true, -.7);
		if (Math.random() < .45) previewSuper(sim, .85);
	} else {
		sim.mass = rand(240, 520);
		sim.zoom = rand(.36, .52);
		parkPreview(sim, 0, rand(2, 3), false);
		const meal = parkPreview(sim, 1, rand(0, 1.4), false);
		meal.sinking = true;
		meal.locked = false;
		meal.bound = false;
		meal.ttl = rand(.7, 1.6);
		meal.orbitR = meal.radius;
		const wild = spawnPlanet(sim, 0, 0, 0, 0, 0);
		dressExotic(wild);
		const ang = previewAim();
		const dist = rand(280, 520);
		wild.x = Math.cos(ang) * dist;
		wild.y = Math.sin(ang) * dist;
		wild.vx = -Math.cos(ang) * rand(60, 140);
		wild.vy = -Math.sin(ang) * rand(60, 140);
		previewRush(sim, Math.random() < .5 ? 3 : 0);
	}
	sim.time = scene === 3 ? rand(30, 80) : rand(420, 860);
	sim.peak = sim.mass;
	applyMassForm(sim);
	sim.preview = true;
	return sim;
}
function seedRichness(b) {
	const mass = Math.max(.4, b.mass);
	const roll = Math.random();
	b.gold = 0;
	b.gems = 0;
	b.he3 = 0;
	b.jewel = false;
	if (b.kind === "planet") {
		b.gold = mass * 1.6 * rand(.75, 1.25);
		if (b.name !== "Earth" && b.name !== "Nibiru" && roll < .056) {
			b.jewel = true;
			b.hue = 196;
			b.gems = mass * 4e4 * rand(.75, 1.3) * .64;
		} else if (roll > .832) b.he3 = mass * 2.8e5 * rand(.7, 1.25) * 1.2;
		return;
	}
	if (b.kind !== "asteroid") return;
	if (b.comet) {
		b.gems = mass * rand(.9, 2.1) * .64;
		b.he3 = mass * 1.6e4 * rand(.8, 1.3);
		if (Math.random() < .28) b.gold = mass * .22 * rand(.8, 1.25);
		return;
	}
	if (b.volatile) {
		b.gems = mass * rand(.18, .55) * .64;
		if (Math.random() < .4) b.gold = mass * .14 * rand(.75, 1.3);
		if (Math.random() < .55) b.he3 = mass * 2.2e4 * rand(.75, 1.3);
		return;
	}
	if (!b.volatile) b.gold = mass * .16 * rand(.7, 1.3);
	if (!b.volatile && mass >= 2.05) b.he3 = mass * 4.5e4 * rand(.7, 1.25) * 1.2;
}
function mineTake(remaining, cap, mass, stars) {
	if (remaining <= 1e-6) return 0;
	const quality = Math.min(1, mass / 8 * (1 + Math.max(0, stars) * .55));
	const want = cap * Math.max(.15, quality);
	return Math.min(remaining, cap, want);
}
function harvest(sim, b, all, cargo = 1, mined = false) {
	if (!b || b.team === 1) return [];
	const stars = b.kind === "planet" ? b.life : 0;
	const mass = Math.max(.4, b.mass);
	const haul = Math.max(1, cargo);
	const vault = isOreWorld(b);
	const gold = all && vault ? b.gold * .3 : all ? b.gold : mineTake(b.gold, 1 * haul, mass, stars);
	const gems = all && vault ? b.gems * .3 : all ? b.gems : mineTake(b.gems, 8 * haul, mass, stars);
	const he3 = all && vault ? b.he3 * .3 : all ? b.he3 : mineTake(b.he3, 1.2e5 * haul, mass, stars);
	b.gold = all && vault ? 0 : Math.max(0, b.gold - gold);
	b.gems = all && vault ? 0 : Math.max(0, b.gems - gems);
	b.he3 = all && vault ? 0 : Math.max(0, b.he3 - he3);
	const tax = mined && thanastraBuilding(sim) ? .5 : 1;
	const paidGold = gold * tax;
	const paidGems = gems * tax;
	const paidHe3 = he3 * tax;
	sim.gold += paidGold;
	sim.gems += paidGems;
	sim.he3 += paidHe3;
	const found = [];
	if (paidGold > 1e-4) found.push({ kind: "gold", amount: paidGold });
	if (paidGems > 1e-4) found.push({ kind: "gem", amount: paidGems });
	if (paidHe3 > 1) found.push({ kind: "he3", amount: paidHe3 });
	return found;
}
function emitOre(events, found, x, y) {
	for (const part of found) events.push({
		type: "ore",
		kind: part.kind,
		amount: part.amount,
		x,
		y
	});
}
function hasOre(b) {
	return b.gold > 1e-4 || b.gems > 1e-4 || b.he3 > 1;
}
function stripHarvest(sim, b) {
	const found = [];
	const gold = Math.min(b.gold, b.gold * .02);
	const gems = Math.min(b.gems, b.gems * .02);
	const he3 = Math.min(b.he3, b.he3 * .02);
	b.gold = Math.max(0, b.gold - gold);
	b.gems = Math.max(0, b.gems - gems);
	b.he3 = Math.max(0, b.he3 - he3);
	if (gold > 1e-4) {
		const paid = thanastraBuilding(sim) ? gold * .5 : gold;
		sim.gold += paid;
		found.push({ kind: "gold", amount: paid });
	}
	if (gems > 1e-4) {
		const paid = thanastraBuilding(sim) ? gems * .5 : gems;
		sim.gems += paid;
		found.push({ kind: "gem", amount: paid });
	}
	if (he3 > 1) {
		const paid = thanastraBuilding(sim) ? he3 * .5 : he3;
		sim.he3 += paid;
		found.push({ kind: "he3", amount: paid });
	}
	return found;
}
function fallIntoStar(sim, planet) {
	if (!planet || planet.dead || planet.sinking) return;
	const star = starOf(sim);
	planet.sinking = true;
	planet.locked = false;
	planet.bound = false;
	planet.lane = -1;
	planet.captureLock = 30;
	planet.ttl = SINK_TIME;
	planet.orbitR = planet.radius;
	planet.vx = star.vx;
	planet.vy = star.vy;
	planet.flash = .8;
	planet.worm = 0;
	if (sim.selectedId === planet.id) sim.selectedId = -1;
	sim.acquired = sim.acquired.filter((id) => id !== planet.id);
	burst(sim, planet.x, planet.y, planet.name === "Icicles" ? "#d7f6ff" : "#e7c48a", 14, 70);
	ring(sim, planet.x, planet.y, "#ffd36a");
}
function stripFallTime(level) {
	if (level >= 5) return 48;
	if (level >= 4) return 90;
	if (level >= 3) return 150;
	if (level >= 2) return 300;
	return 600;
}
function touchStrip(sim, planet, scout) {
	if (planet.sinking || planet.dead) return;
	if (planet.name !== "Dunes" && planet.name !== "Icicles") return;
	const home = sim.bodies.find((p) => p.id === scout.parent && !p.dead && p.kind === "planet");
	const level = Math.max(1, Math.min(5, Math.floor(home?.life || 1)));
	if (!planet.shape.length) planet.shape = [0];
	planet.shape[0] = Math.max(planet.shape[0] || 0, level);
	planet.banner = 12;
}
function ageStripMines(sim, dt) {
	for (const planet of sim.bodies) {
		if (planet.dead || planet.sinking) continue;
		if (planet.name !== "Dunes" && planet.name !== "Icicles") continue;
		const level = planet.shape[0] || 0;
		if (level <= 0) continue;
		if (planet.banner <= 0) {
			planet.worm = 0;
			planet.shape[0] = 0;
			continue;
		}
		planet.worm += dt;
		if (planet.worm >= stripFallTime(level)) fallIntoStar(sim, planet);
	}
}
function coalesceDebris(sim, events) {
	const rocks = [];
	for (const b of sim.bodies) {
		if (b.dead || b.sinking || b.kind !== "asteroid" || b.comet) continue;
		if (!b.locked || !b.bound || b.parent >= 0) continue;
		rocks.push(b);
	}
	const used = new Set();
	for (const seed of rocks) {
		if (used.has(seed.id)) continue;
		const cluster = [seed];
		used.add(seed.id);
		let grew = true;
		while (grew) {
			grew = false;
			for (const other of rocks) {
				if (used.has(other.id)) continue;
				let near = false;
				for (const member of cluster) {
					if (hypot(other.x - member.x, other.y - member.y) < 86) {
						near = true;
						break;
					}
				}
				if (!near) continue;
				cluster.push(other);
				used.add(other.id);
				grew = true;
			}
		}
		if (cluster.length >= 5) formDebrisWorld(sim, cluster, events);
	}
}
function formDebrisWorld(sim, cluster, events) {
	if (!canQuiet(sim)) return;
	const star = starOf(sim);
	let x = 0;
	let y = 0;
	let mass = 0;
	let ice = 0;
	let rock = 0;
	let gold = 0;
	let gems = 0;
	for (const b of cluster) {
		x += b.x;
		y += b.y;
		mass += b.mass;
		if (b.volatile) ice++;
		else rock++;
		gold += b.gold;
		gems += b.gems;
	}
	x /= cluster.length;
	y /= cluster.length;
	const dune = ice === 0;
	const icy = rock === 0;
	const world = makeBody(sim, "planet", x, y);
	world.name = dune ? "Dunes" : icy ? "Icicles" : "Dune";
	world.mass = Math.max(16, mass);
	world.radius = Math.min(26, 14 + cluster.length * 0.9);
	world.hp = 110 + world.radius * 3;
	world.maxHp = world.hp;
	world.look = dune ? 3 : icy ? 23 : 0;
	world.hue = dune ? 28 : icy ? 188 : 36;
	world.life = 0;
	world.mark = 0;
	world.team = 0;
	world.spin = worldSpin(world.name, world.look);
	world.gold = dune ? world.mass * 12 : icy ? 0 : Math.max(gold, world.mass * 2);
	world.gems = icy ? world.mass * 1.4e5 * .64 : dune ? 0 : Math.max(gems * 20, world.mass * 2e4) * .64;
	world.he3 = icy ? world.mass * 4.8e4 : 0;
	world.jewel = icy;
	world.volatile = false;
	const dx = x - star.x;
	const dy = y - star.y;
	const ang = Math.atan2(dy, dx);
	const r = Math.max(120, hypot(dx, dy));
	if (!claimLane(sim, world)) {
		world.lane = -1;
		world.orbitR = r;
	}
	world.orbitAng = ang;
	world.locked = true;
	world.bound = true;
	world.parent = -1;
	world.banner = 5;
	world.flash = .45;
	const orbit = world.orbitR > 40 ? world.orbitR : r;
	world.orbitR = orbit;
	world.x = star.x + Math.cos(ang) * orbit;
	world.y = star.y + Math.sin(ang) * orbit;
	const vC = circularSpeed(orbit);
	world.vx = star.vx - Math.sin(ang) * vC;
	world.vy = star.vy + Math.cos(ang) * vC;
	for (const b of cluster) kill(b);
	burst(sim, world.x, world.y, dune ? "#e7c48a" : icy ? "#d7f6ff" : "#efeae0", 18, 80);
	ring(sim, world.x, world.y, dune ? "#f0c060" : "#d7f4ff");
	sim.score += 90;
	events.push({ type: "capture", kind: "planet", name: world.name });
	oneLine(sim, "one:gravity", "Gravity huh…", events);
}
function thanastraBuilding(sim) {
	const siege = sim.bodies.find((b) => !b.dead && b.kind === "siege" && b.team === 0);
	return Boolean(siege && siege.life < 1);
}
function mineMonolith(sim, body, hold) {
	const cut = .008 * Math.max(1, hold);
	const tax = thanastraBuilding(sim) ? .5 : 1;
	const gold = Math.min(body.gold, body.gold * cut);
	const gems = Math.min(body.gems, body.gems * cut);
	const he3 = Math.min(body.he3, body.he3 * cut);
	body.gold = Math.max(0, body.gold - gold);
	body.gems = Math.max(0, body.gems - gems);
	body.he3 = Math.max(0, body.he3 - he3);
	const found = [];
	if (gold > 1e-4) {
		sim.gold += gold * tax;
		found.push({ kind: "gold", amount: gold * tax });
	}
	if (gems > 1e-4) {
		sim.gems += gems * tax;
		found.push({ kind: "gem", amount: gems * tax });
	}
	if (he3 > 1) {
		sim.he3 += he3 * tax;
		found.push({ kind: "he3", amount: he3 * tax });
	}
	return found;
}
function monolithCount(sim) {
	let n = 0;
	for (const b of sim.bodies) if (!b.dead && isOreWorld(b)) n++;
	return n;
}
function placeMonolith(sim) {
	if (monolithCount(sim) >= 2) return false;
	if (!canQuiet(sim)) return false;
	const star = starOf(sim);
	const gold = Math.random() < .5;
	const ang = rand(0, Math.PI * 2);
	const orbit = rand(640, 1080);
	const b = spawnAsteroid(sim, star.x + Math.cos(ang) * orbit, star.y + Math.sin(ang) * orbit, 0, 0, false);
	b.name = gold ? "Gold Ingot" : "Crystal King";
	b.radius = gold ? rand(26, 34) : rand(28, 38);
	b.mass = gold ? rand(48, 78) : rand(56, 90);
	b.parent = -1;
	b.banner = 6;
	b.hue = gold ? 42 : 196;
	b.jewel = !gold;
	b.volatile = false;
	b.comet = false;
	b.hp = 8000;
	b.maxHp = 8000;
	b.shape = Array.from({ length: 12 }, () => rand(.94, 1.05));
	if (!claimLane(sim, b)) {
		kill(b);
		return false;
	}
	b.locked = true;
	b.bound = true;
	b.orbitAng = ang;
	if (gold) {
		b.gold = rand(14000, 28000);
		b.gems = 0;
		b.he3 = 0;
	} else {
		b.gold = 0;
		b.he3 = rand(1.2e7, 2.4e7);
		b.gems = rand(5.5e6, 1.4e7) * .64;
	}
	const R = b.orbitR;
	const speed = circularSpeed(R);
	b.x = star.x + Math.cos(ang) * R;
	b.y = star.y + Math.sin(ang) * R;
	b.vx = star.vx - Math.sin(ang) * speed;
	b.vy = star.vy + Math.cos(ang) * speed;
	return true;
}
function spinMonolith(sim, b, dt) {
	const star = starOf(sim);
	const orbit = Math.max(80, b.orbitR || 760);
	const speed = circularSpeed(orbit);
	b.orbitAng = (b.orbitAng || 0) + dt * speed / orbit;
	const ang = b.orbitAng;
	b.orbitR = orbit;
	b.x = star.x + Math.cos(ang) * orbit;
	b.y = star.y + Math.sin(ang) * orbit;
	b.vx = star.vx - Math.sin(ang) * speed;
	b.vy = star.vy + Math.cos(ang) * speed;
	b.locked = true;
	b.bound = true;
}
function minePlanet(sim, scout, home) {
	let prize = null;
	let prizeD = Infinity;
	let neighbor = null;
	let neighborD = Infinity;
	let own = null;
	for (const b of sim.bodies) {
		if (b.dead || b.sinking) continue;
		const monolith = b.kind === "asteroid" && isOreWorld(b) && b.locked && hasOre(b);
		if (!monolith && (b.kind !== "planet" || b.team !== 0 || !b.bound || !b.locked || b.parent === -4)) continue;
		if (!hasOre(b) && !((b.name === "Dunes" || b.name === "Icicles") && b.worm > 0)) continue;
		const d = hypot(b.x - scout.x, b.y - scout.y);
		if (monolith || b.name === "Dunes" || b.name === "Icicles") {
			if (d < prizeD) {
				prizeD = d;
				prize = b;
			}
			continue;
		}
		if (home && b.id === home.id) {
			own = b;
			continue;
		}
		if (d < neighborD) {
			neighborD = d;
			neighbor = b;
		}
	}
	return prize ?? neighbor ?? own;
}
function guideMine(sim, scout, planet, dt, events) {
	const star = starOf(sim);
	touchStrip(sim, planet, scout);
	if (scout.grace > 0) {
		scout.grace -= dt;
		scout.x = planet.x;
		scout.y = planet.y;
		scout.vx = planet.vx;
		scout.vy = planet.vy;
		if (scout.grace <= 0) {
			scout.lane = -5;
			scout.ttl = 1.8;
			const a = scout.angle || rand(0, Math.PI * 2);
			scout.vx = planet.vx + Math.cos(a) * 110;
			scout.vy = planet.vy + Math.sin(a) * 110;
		}
		return;
	}
	const dx = planet.x - scout.x;
	const dy = planet.y - scout.y;
	const d = hypot(dx, dy) || 1;
	if (d < planet.radius + 30) {
		const miner = sim.bodies.find((p) => p.id === scout.parent && p.kind === "planet");
		const strip = planet.name === "Dunes" || planet.name === "Icicles";
		const monolith = isOreWorld(planet);
		const yieldMul = scout.look === 18 ? 5 : 1;
		const hold = (strip ? 1 : 1) * (1 + .25 * (miner?.fleet?.[3] ?? 0)) * yieldMul;
		const found = monolith ? mineMonolith(sim, planet, hold) : strip ? stripHarvest(sim, planet) : harvest(sim, planet, false, hold, true);
		if (miner && miner.affinity === 0 && !strip) {
			for (const part of found) {
				const extra = part.amount * 0.15;
				part.amount += extra;
				if (part.kind === "gold") sim.gold += extra;
				else if (part.kind === "gem") sim.gems += extra;
				else sim.he3 += extra;
			}
		}
		emitOre(events, found, planet.x, planet.y);
		if (monolith && !hasOre(planet)) {
			burst(sim, planet.x, planet.y, oreTitle(planet) === "Crystal King" ? "#d7f4ff" : "#e2b340", 16, 70);
			kill(planet);
		}
		scout.grace = monolith ? 3.1 : strip ? .4 : 1.5;
		scout.x = planet.x;
		scout.y = planet.y;
		scout.vx = planet.vx;
		scout.vy = planet.vy;
		return;
	}
	const k = 1 - Math.exp(-6 * dt);
	const pace = scout.look === 18 ? 1.35 : 1;
	scout.vx += (star.vx + dx / d * 520 * pace - scout.vx) * k;
	scout.vy += (star.vy + dy / d * 520 * pace - scout.vy) * k;
	scout.x += scout.vx * dt;
	scout.y += scout.vy * dt;
}
function pickWorld(sim, earthChance = 0) {
	if (earthChance > 0 && !sim.once.includes("Earth") && Math.random() < earthChance) {
		return {
			name: "Earth",
			look: 2,
			r: 15,
			hue: 205
		};
	}
	for (let n = 0; n < 10; n++) {
		const list = Math.random() < .5 ? EXOTICS : WORLDS;
		const spec = list[Math.floor(Math.random() * list.length)] ?? WORLDS[0];
		if (spec.name === "Earth" || spec.name === "Nibiru" || sim.once.includes(spec.name)) continue;
		return {
			name: spec.name,
			look: spec.look,
			dense: spec.dense,
			r: Math.max(6, spec.r * rand(.82, 1.2)),
			hue: (spec.hue + rand(-26, 26) + 360) % 360
		};
	}
	return {
		name: "Cinder",
		look: 0,
		r: 9,
		hue: 18
	};
}
function worldSpin(name, look) {
	const day = 0.28;
	const known = {
		Mercury: 58.646,
		Venus: -243.025,
		Earth: 0.997,
		Mars: 1.026,
		Jupiter: 0.4135,
		Saturn: 0.444,
		Uranus: -0.718,
		Neptune: 0.671,
		Pluto: -6.387,
		Nibiru: 0.82
	};
	if (known[name]) return day / known[name];
	if (look === 4 || look === 8 || look === 10) return day / rand(0.38, 0.55);
	if (look === 5) return day / 0.45;
	if (look === 6) return day / rand(0.62, 0.9);
	if (look === 1) return day / -rand(180, 250);
	if (look === 2 || look === 9) return day / rand(0.8, 1.4);
	if (look === 7) return day / rand(1.5, 6);
	return day / rand(6, 50);
}
function spawnPlanet(sim, x, y, vx, vy, earthChance = 0) {
	const spec = pickWorld(sim, earthChance);
	const dense = spec.dense ?? 1;
	const b = makeBody(sim, "planet", x, y);
	b.mass = spec.r * 1.15 * dense;
	b.radius = spec.r;
	b.vx = vx;
	b.vy = vy;
	b.hp = 70 + spec.r * 1.5 * dense;
	b.maxHp = b.hp;
	b.name = spec.name;
	b.hue = spec.hue;
	b.look = spec.look;
	b.spin = worldSpin(spec.name, spec.look);
	if (spec.name === "Earth" || spec.name === "Nibiru") sim.once.push(spec.name);
	seedRichness(b);
	return b;
}
function spawnNibiru(sim) {
	const ang = rand(0, Math.PI * 2);
	const dist = tugOf(sim) + rand(36, 96);
	const b = makeBody(sim, "planet", Math.cos(ang) * dist, Math.sin(ang) * dist);
	b.name = "Nibiru";
	b.look = 2;
	b.hue = 172;
	b.radius = 15;
	b.mass = 17;
	b.hp = 96;
	b.maxHp = 96;
	b.spin = worldSpin("Nibiru", 2);
	b.team = 0;
	sim.once.push("Nibiru");
	seedRichness(b);
	return b;
}
function spawnAsteroid(sim, x, y, vx, vy, icy = false) {
	const mass = icy ? rand(1.4, 3.2) : rand(1.1, 2.8);
	const b = makeBody(sim, "asteroid", x, y);
	b.mass = mass;
	b.radius = 5 + mass * 1.35;
	b.vx = vx;
	b.vy = vy;
	b.volatile = icy;
	b.hue = icy ? 190 : 32;
	b.shape = asteroidShape();
	b.hp = 8;
	b.maxHp = 8;
	seedRichness(b);
	return b;
}
function spawnSun(sim, x, y) {
	const b = makeBody(sim, "sun", x, y);
	b.name = SUNS[sim.worldCursor % SUNS.length] ?? "Sirius";
	sim.worldCursor++;
	b.radius = rand(14, 18);
	b.mass = 55;
	b.hp = 180;
	b.maxHp = 180;
	b.hue = rand(28, 48);
	b.spin = .2;
	b.team = 0;
	return b;
}
function placeFar(sim, heading) {
	spawnPlanet(sim, Math.cos(heading) * 2800, Math.sin(heading) * 2800, 0, 0);
	spawnPlanet(sim, Math.cos(heading + 2.2) * 3600, Math.sin(heading + 2.2) * 3600, 0, 0);
	spawnPlanet(sim, Math.cos(heading + 4.1) * 4500, Math.sin(heading + 4.1) * 4500, 0, 0);
}
const FIELD = -2;
const SIEGE_ORBIT = 1180;
function spawnField(sim, x, y, big = false, earthChance = 0) {
	sim.fields.push({
		x,
		y,
		seen: false
	});
	const n = big ? 24 : 14;
	const spread = big ? 420 : 240;
	for (let i = 0; i < n; i++) {
		const ang = rand(0, Math.PI * 2);
		const dist = rand(24, spread);
		const rock = spawnAsteroid(sim, x + Math.cos(ang) * dist, y + Math.sin(ang) * dist, -Math.sin(ang) * 7, Math.cos(ang) * 7, i >= Math.floor(n * .6));
		rock.parent = FIELD;
		rock.anchorX = x;
		rock.anchorY = y;
		rock.orbitR = dist;
	}
	for (let i = 0; i < (big ? 4 : 2); i++) {
		const ang = rand(0, Math.PI * 2);
		const dist = rand(30, spread);
		const vein = spawnAsteroid(sim, x + Math.cos(ang) * dist, y + Math.sin(ang) * dist, -Math.sin(ang) * 7, Math.cos(ang) * 7, false);
		vein.parent = FIELD;
		vein.anchorX = x;
		vein.anchorY = y;
		vein.orbitR = dist;
	}
	const worlds = big ? 2 : Math.random() < .45 ? 2 : 1;
	for (let i = 0; i < worlds; i++) {
		const ang = rand(0, Math.PI * 2);
		const dist = rand(50, big ? 260 : 170);
		const planet = spawnPlanet(sim, x + Math.cos(ang) * dist, y + Math.sin(ang) * dist, -Math.sin(ang) * 5, Math.cos(ang) * 5, earthChance);
		planet.parent = FIELD;
		planet.anchorX = x;
		planet.anchorY = y;
		planet.orbitR = dist;
	}
}
function scoutCount(sim) {
	let n = 0;
	for (const b of sim.bodies) if (!b.dead && b.kind === "ship" && b.look === 8 && b.team === 0 && !b.traitor) n++;
	return n;
}
function spark(sim, star, ax, ay) {
	if (!sim.juice || sim.particles.length > 70) return;
	const mag = hypot(ax, ay) || 1;
	const bx = -ax / mag;
	const by = -ay / mag;
	sim.particles.push({
		x: star.x + bx * (star.radius * .5) + rand(-1.2, 1.2),
		y: star.y + by * (star.radius * .5) + rand(-1.2, 1.2),
		vx: star.vx + bx * rand(14, 36) + rand(-4, 4),
		vy: star.vy + by * rand(14, 36) + rand(-4, 4),
		life: rand(.1, .22),
		max: .22,
		radius: rand(.28, .55),
		color: massForm(sim.mass).spark,
		hot: false
	});
}
function burst(sim, x, y, color, n, speed) {
	if (!sim.juice) n = Math.min(n, 4);
	for (let i = 0; i < n; i++) {
		if (sim.particles.length > 200) sim.particles.shift();
		const a = rand(0, Math.PI * 2);
		const s = rand(speed * .25, speed);
		sim.particles.push({
			x,
			y,
			vx: Math.cos(a) * s,
			vy: Math.sin(a) * s,
			life: rand(.25, .7),
			max: .7,
			radius: rand(1.2, 2.8),
			color,
			hot: false
		});
	}
}
function ring(sim, x, y, color) {
	sim.rings.push({
		x,
		y,
		life: 1,
		color
	});
	if (sim.rings.length > 12) sim.rings.shift();
}
function laneReach(sim, lane, pad = 20) {
	const star = starOf(sim);
	const i = Math.max(0, Math.min(LANES.length - 1, lane));
	const clear = (star?.radius ?? 30) + pad + 26;
	const shift = Math.max(0, clear - LANES[0]);
	return LANES[i] + shift;
}
function circularSpeed(r) {
	return Math.sqrt(G * 100 / Math.max(40, r));
}
function openLane(sim, far) {
	if (!canLife(sim)) return -1;
	const taken = new Set();
	for (const o of sim.bodies) if (countsAsLife(o) && inOrbit(o) && o.lane >= 0 && o.lane < LIFE_ORBITS) taken.add(o.lane);
	if (far) {
		for (let i = LIFE_ORBITS - 1; i >= 0; i--) if (!taken.has(i)) return i;
	} else {
		for (let i = 0; i < LIFE_ORBITS; i++) if (!taken.has(i)) return i;
	}
	return -1;
}
const LIFE_ORBITS = 7;
const QUIET_ORBITS = 3;
const ORBIT_CAP = 10;
function barrenName(b) {
	return b.name === "Dunes" || b.name === "Icicles" || b.name === "Dune" || b.name === "Rubble";
}
function inOrbit(b) {
	return !!(b && !b.dead && b.locked && b.look !== 11 && b.parent !== -4);
}
function countsAsLife(b) {
	return b.kind === "planet" && b.team === 0 && !barrenName(b);
}
function countsAsQuiet(b) {
	if (!b || b.look === 11) return false;
	if (b.kind === "sun") return true;
	if (b.kind === "planet" && barrenName(b)) return true;
	if (b.kind === "asteroid" && b.parent < 0 && isOreWorld(b)) return true;
	return false;
}
function orbitCensus(sim) {
	let life = 0;
	let quiet = 0;
	for (const b of sim.bodies) {
		if (!inOrbit(b)) continue;
		if (countsAsLife(b)) life++;
		else if (countsAsQuiet(b)) quiet++;
	}
	return { life, quiet, total: life + quiet };
}
function canLife(sim) {
	const c = orbitCensus(sim);
	return c.life < LIFE_ORBITS && c.total < ORBIT_CAP;
}
function canQuiet(sim) {
	const c = orbitCensus(sim);
	return c.quiet < QUIET_ORBITS && c.total < ORBIT_CAP;
}
function starSeatOpen(sim, sun) {
	return !!(sun && sun.prize) || canQuiet(sim);
}
export function worldQuote(moon = false) {
	const scale = moon ? 1.2 : 1;
	return {
		gold: Math.round(18000 * scale),
		gems: Math.round(37500 * scale),
		he3: Math.round(6e8 * scale)
	};
}
export function forgeWorld(sim, spec) {
	if (!sim || sim.ending || sim.over) return "busy";
	const far = Boolean(spec?.far);
	const lane = openLane(sim, far);
	if (lane < 0) return "full";
	const moon = Boolean(spec?.moon);
	if (!payQuote(sim, worldQuote(moon))) return "poor";
	const sizes = [8, 15, 26];
	let name = String(spec?.name || "").trim().slice(0, 24);
	if (/^earth$/i.test(name)) name = "Earth";
	else if (/^nibiru$/i.test(name)) name = "Nibiru";
	const sacred = name === "Earth" || name === "Nibiru";
	const radius = sacred ? 15 : sizes[spec?.size] ?? 15;
	const hue = ((Number(spec?.hue) % 360) + 360) % 360;
	const rings = Boolean(spec?.rings);
	const ringHue = ((Number(spec?.ringHue) % 360) + 360) % 360;
	const star = starOf(sim);
	const R = laneReach(sim, lane, radius);
	const ang = rand(0, Math.PI * 2);
	const b = makeBody(sim, "planet", star.x + Math.cos(ang) * R, star.y + Math.sin(ang) * R);
	const names = ["Vesper", "Ashen", "Lumen", "Morrow", "Quill", "Sable", "Iris", "Cobalt", "Umber", "Cairn"];
	if (!name) name = names[Math.floor(rand(0, names.length))] ?? "Vesper";
	const taken = !sacred && sim.bodies.some((o) => !o.dead && o.name === name);
	b.name = taken ? `${name} II` : name;
	b.look = sacred ? 2 : 40;
	b.hue = sacred ? b.name === "Earth" ? 205 : 172 : hue;
	b.radius = radius;
	b.mass = radius * 1.15;
	b.hp = 70 + radius * 1.6;
	b.maxHp = b.hp;
	b.team = 0;
	b.bound = true;
	b.locked = true;
	b.lane = lane;
	b.parent = -1;
	b.orbitR = R;
	b.orbitAng = ang;
	b.life = 0;
	b.mark = 0;
	b.spin = worldSpin(b.name, sacred ? 2 : 0);
	const tilt = Math.max(0, Math.min(90, Number(spec?.tilt) || 0));
	b.shape = !sacred && rings ? [1, ringHue, tilt] : [0, 0, sacred ? b.name === "Earth" ? 23.44 : 18.6 : tilt];
	if (sacred) {
		b.radius = 15;
		b.mass = 17;
		b.hp = b.name === "Earth" ? 92.5 : 96;
		b.maxHp = b.hp;
		if (!sim.once.includes(b.name)) sim.once.push(b.name);
	}
	b.settled = sim.years;
	b.awoke = -1;
	const vC = circularSpeed(R);
	b.vx = star.vx - Math.sin(ang) * vC;
	b.vy = star.vy + Math.cos(ang) * vC;
	seedRichness(b);
	b.jewel = false;
	if (!sacred) {
		b.hue = hue;
		b.look = 40;
	}
	b.banner = 5;
	if (namedAfterLost(sim, name) || namedAfterLost(sim, b.name)) sim.remade = b.name;
	if (moon) {
		const gap = b.radius + 20;
		const rock = spawnAsteroid(sim, b.x + Math.cos(ang + .7) * gap, b.y + Math.sin(ang + .7) * gap, b.vx, b.vy, false);
		rock.name = "Moon";
		rock.radius = Math.max(3.4, b.radius * .28);
		rock.mass = Math.max(.6, rock.radius * .35);
		rock.grace = 0;
		lockMoon(sim, b, rock);
	}
	sim.score += 120;
	remember(sim, b.id);
	return b.id;
}
function claimLane(sim, b) {
	const quiet = barrenName(b) || isOreWorld(b);
	if (quiet ? !canQuiet(sim) : !canLife(sim)) return false;
	const taken = new Set();
	const lo = quiet ? LIFE_ORBITS : 0;
	const hi = quiet ? LANES.length : LIFE_ORBITS;
	for (const o of sim.bodies) {
		if (o === b || o.dead || !o.locked) continue;
		if (o.kind !== "planet" && o.kind !== "asteroid") continue;
		if (o.lane >= lo && o.lane < hi) taken.add(o.lane);
	}
	let i = quiet ? hi - 1 : lo;
	if (quiet) {
		while (i >= lo && taken.has(i)) i--;
		if (i < lo) return false;
	} else {
		while (i < hi && taken.has(i)) i++;
		if (i >= hi) return false;
	}
	b.lane = i;
	b.orbitR = laneReach(sim, i, b.radius);
	return true;
}
export function influenceOf(sim) {
	const star = starOf(sim);
	const well = 1 + .1 * (star?.ranks?.[1] ?? 0);
	return 390 * (sim.reach > 0 ? sim.reach : 1) * well;
}
export function tugOf(sim) {
	return 598 * (sim.reach > 0 ? sim.reach : 1);
}
export function shiftProminence(sim, delta, body) {
	if (!body || body.kind !== "planet" || !delta) return 0;
	const next = Math.max(-1, Math.min(1, (Number(body.prominence) || 0) + delta));
	body.prominence = next;
	return next;
}
export function releaseNearest(sim, events, power = 1) {
	const star = starOf(sim);
	const best = sim.bodies.find((b) => b.id === sim.selectedId && !b.dead);
	if (!best || best.kind === "star" || isPlayerSiege(best)) return { type: "empty" };
	const bestD = hypot(best.x - star.x, best.y - star.y) || 1;
	let nx = (best.x - star.x) / bestD;
	let ny = (best.y - star.y) / bestD;
	const boost = Math.max(1, power);
	if (boost > 6) {
		let foe = null;
		let foeD = 3400;
		for (const b of sim.bodies) {
			if (b.dead || b.id === best.id) continue;
			const enemy = (b.kind === "planet" || b.kind === "sun" || b.kind === "rival") && b.team !== 0;
			if (!enemy) continue;
			const d = hypot(b.x - star.x, b.y - star.y);
			if (d < foeD) {
				foeD = d;
				foe = b;
			}
		}
		if (foe) {
			const d = hypot(foe.x - best.x, foe.y - best.y) || 1;
			nx = (foe.x - best.x) / d;
			ny = (foe.y - best.y) / d;
		}
	}
	if (best.kind === "planet" && Math.floor(best.life) >= 1) shiftProminence(sim, -0.22, best);
	best.bound = false;
	best.locked = false;
	best.captureLock = best.kind === "planet" || best.kind === "sun" ? 24 : LOCK;
	best.lane = -1;
	best.orbitR = 0;
	sim.acquired = sim.acquired.filter((id) => id !== best.id);
	if (sim.selectedId === best.id) sim.selectedId = star.id;
	const heavy = best.kind === "planet" || best.kind === "sun";
	const speed = (heavy ? Math.max(460, influenceOf(sim) * .85) : 230) * boost;
	best.vx = star.vx + nx * speed;
	best.vy = star.vy + ny * speed;
	best.flash = .25;
	if (best.kind === "planet") {
		if (best.ttl > 0) {
			const other = sim.bodies.find((p) => p.id === best.ttl && p.kind === "planet");
			if (other && other.ttl === best.id) other.ttl = 0;
			best.ttl = 0;
		}
		best.parent = -4;
		best.traitor = false;
		shedMass(sim, Math.max(8, best.mass * 1.2), events);
		for (const s of sim.bodies) {
			if (s.dead || s.kind !== "ship" || s.parent !== best.id) continue;
			s.traitor = false;
			s.team = best.team;
			s.grace = 0;
			s.vx = best.vx;
			s.vy = best.vy;
		}
	} else best.parent = -1;
	burst(sim, best.x, best.y, "#efeae0", 10, 90);
	ring(sim, star.x, star.y, "#f0a202");
	return {
		type: "fling",
		kind: best.kind,
		name: best.name
	};
}
function remember(sim, id) {
	sim.acquired = sim.acquired.filter((n) => n !== id);
	sim.acquired.push(id);
	if (sim.acquired.length > 24) sim.acquired.shift();
}
function captiveBody(sim, id) {
	const b = sim.bodies.find((o) => o.id === id && !o.dead);
	if (!b || !b.bound || b.sinking || b.parent === -4) return null;
	if (b.kind === "planet" && b.locked && b.parent < 0) return b;
	if (b.kind === "sun" && b.locked) return b;
	if (b.kind === "asteroid" && b.locked && b.parent < 0) return b;
	return null;
}
export function absorbTarget(sim) {
	const star = starOf(sim);
	const picked = sim.bodies.find((o) => o.id === sim.selectedId && !o.dead);
	if (picked && isPlayerSiege(picked)) return picked;
	if (picked && picked.id !== star.id) {
		const held = captiveBody(sim, picked.id);
		if (held) return held;
	}
	const rocks = [];
	const worlds = [];
	for (const b of sim.bodies) {
		const c = captiveBody(sim, b.id);
		if (!c) continue;
		if (c.kind === "planet") worlds.push(c);
		else rocks.push(c);
	}
	const bySize = (a, b) => a.radius - b.radius || a.id - b.id;
	if (rocks.length) {
		rocks.sort(bySize);
		return rocks[0];
	}
	if (!worlds.length) return null;
	worlds.sort(bySize);
	return worlds[0];
}
export function canZoomBody(b) {
	if (!b || b.dead) return false;
	if (b.kind === "star") return true;
	if (b.kind === "planet" && b.bound && (b.team === 0 || (b.locked && b.parent < 0))) return true;
	if (b.kind === "sun" && b.bound && b.locked && b.look !== 11) return true;
	if (b.kind === "siege" && b.team === 0) return true;
	return false;
}
export function isRockIce(b) {
	return !!(b && !b.dead && b.kind === "asteroid" && b.team !== 1);
}
export function oreTitle(b) {
	if (!b) return "";
	if (b.name === "Gold Ingot" || b.name === "Nugget") return "Gold Ingot";
	if (b.name === "Crystal King" || b.name === "Diamond") return "Crystal King";
	return "";
}
export function isOreWorld(b) {
	return !!oreTitle(b);
}
export function isPlayerSiege(b) {
	return !!(b && !b.dead && b.kind === "siege" && b.team === 0);
}
export function pickBody(sim, x, y) {
	const star = starOf(sim);
	let best = null;
	let bestD = Infinity;
	for (const b of sim.bodies) {
		if (b.dead || b.kind === "star") continue;
		const rock = isRockIce(b);
		const siege = isPlayerSiege(b);
		if (!canZoomBody(b) && !rock && !siege) continue;
		const d = hypot(b.x - x, b.y - y);
		const slop = (siege ? 40 : rock ? 28 : 36) + b.radius;
		if (d <= slop && d < bestD) {
			bestD = d;
			best = b;
		}
	}
	const ds = hypot(star.x - x, star.y - y);
	if (ds <= star.radius + 48 && (!best || ds < bestD)) best = star;
	sim.selectedId = best ? best.id : star.id;
}
export function viewZoom(sim, w, h) {
	const z = sim.zoom > 0 ? sim.zoom : 1;
	const extra = !sim.preview && sim.inspect > 1 ? Math.min(6, sim.inspect) : 1;
	return Math.min(w, h) * .78 / 600 * z * extra;
}
function ringRadius(sim) {
	const w = sim.viewW || 440;
	const h = sim.viewH || 900;
	const zoom = viewZoom(sim, w, h);
	const half = Math.hypot(w, h) * .5 / Math.max(.08, zoom);
	return Math.max(1400, Math.min(12000, half * 1.18 + 160));
}
function holdRing(sim, ship, dt, events) {
	if (ship.lane !== 6) return false;
	const star = starOf(sim);
	ship.lifeStun -= dt;
	const R = ship.orbitR || ringRadius(sim);
	ship.orbitAng += dt * .12;
	const tx = star.x + Math.cos(ship.orbitAng) * R;
	const ty = star.y + Math.sin(ship.orbitAng) * R;
	const k = 1 - Math.exp(-3.2 * dt);
	ship.vx += ((tx - ship.x) * 2.2 - ship.vx) * k;
	ship.vy += ((ty - ship.y) * 2.2 - ship.vy) * k;
	ship.x += ship.vx * dt;
	ship.y += ship.vy * dt;
	if (ship.lifeStun > 0) return true;
	ship.lane = -1;
	if (ship.banner === 1) {
		ship.banner = 0;
		events.push({ type: "armada" });
	}
	return true;
}
function stageAttackers(sim, rivalId) {
	const star = starOf(sim);
	const rim = ringRadius(sim);
	const ships = [];
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.team !== 1 || s.look === 16) continue;
		const home = sim.bodies.find((p) => p.id === s.parent && !p.dead);
		if (!home || home.parent !== rivalId) continue;
		ships.push(s);
	}
	if (!ships.length) return;
	const base = rand(0, Math.PI * 2);
	for (let i = 0; i < ships.length; i++) {
		const s = ships[i];
		const a = base + i / ships.length * Math.PI * 2;
		const R = rim + (i % 2) * 48;
		s.lane = 6;
		s.orbitR = R;
		s.orbitAng = a;
		s.lifeStun = 9;
		s.x = star.x + Math.cos(a) * R;
		s.y = star.y + Math.sin(a) * R;
		s.px = s.x;
		s.py = s.y;
		s.vx = star.vx;
		s.vy = star.vy;
	}
}
export function worldFromScreen(sim, sx, sy, w, h) {
	const zoom = viewZoom(sim, w, h);
	return {
		x: sim.camX + (sx - w / 2) / zoom,
		y: sim.camY - (sy - h / 2) / zoom
	};
}
function reinforce(sim, meal) {
	let host = null;
	for (const p of sim.bodies) {
		if (p.dead || p.kind !== "planet" || p.team !== 0 || !p.bound || p.life < 1) continue;
		if (!host || p.life > host.life) host = p;
	}
	if (!host) return 0;
	const n = Math.min(3, Math.max(1, Math.round(meal.mass / 8)));
	let have = 0;
	for (const s of sim.bodies) if (!s.dead && s.kind === "ship" && s.parent === host.id) have++;
	for (let i = 0; i < n; i++) spawnShip(sim, host, have + i);
	return n;
}
var SINK_TIME = .78;
var SINK_RUSH = .3;
function swallowGain(b) {
	const mass = Math.max(.5, b.mass);
	return {
		radius: Math.min(7, mass * .09),
		bright: Math.min(1.7, mass * .05),
		fed: Math.min(.6, mass * .015)
	};
}
function finishSwallow(sim, best, events) {
	const star = starOf(sim);
	const turned = best.traitor;
	let lifted = 0;
	if (best.kind === "sun") {
		sim.planetCarry = -32;
		for (const p of sim.bodies) {
			if (p.dead || p.sinking || p === best || p.kind !== "planet" || p.team !== 0 || !p.bound || !p.locked) continue;
			if (Math.floor(p.life) >= lifeCap(p)) continue;
			p.life = Math.min(lifeCap(p), p.life + 1 / starToll(p.life));
			lifted++;
		}
	}
	const siege = sim.bodies.find((b) => !b.dead && b.kind === "siege" && b.life < 1);
	if (siege && (best.kind === "planet" || best.kind === "asteroid")) siege.life = Math.min(1, siege.life + best.mass * 1.5 / 600);
	const added = best.kind === "sun" ? 0 : reinforce(sim, best);
	const bump = Math.min(.18, Math.max(.4, best.mass) * .0042);
	for (const p of sim.bodies) {
		if (p.dead || p.sinking || p === best || p.kind !== "planet" || p.team !== 0 || !p.bound) continue;
		if (p.life >= lifeCap(p)) continue;
		p.life = Math.min(lifeCap(p), p.life + bump / starToll(p.life));
	}
	sim.score += Math.round(50 + best.mass * 8 + best.life * 20) + added * 40;
	emitOre(events, harvest(sim, best, true), star.x, star.y);
	star.flash = .45;
	gainMass(sim, best.mass, events);
	sim.swallows += 1;
	if (best.kind === "asteroid") {
		sim.ores = (sim.ores || 0) + 1;
		if (!(sim.oreAt >= 5)) sim.oreAt = 5 + Math.floor(Math.random() * 6);
		if (sim.ores === sim.oreAt) {
			oneLine(sim, "one:gold", "So there's gold inside these things? …Interesting", events);
			oneLine(sim, "one:goldmake", "Wonder what I can make with Gold…", events);
		}
	}
	if (best.kind === "planet") markLost(sim, best);
	kill(best);
	if (turned) sim.rings.push({
		x: star.x,
		y: star.y,
		life: 1,
		color: "#e85d4c"
	});
	const volatile = best.volatile || best.kind === "planet";
	events.push(lifted > 0 || best.kind === "sun" ? { type: "ascend", name: best.name } : turned ? { type: "betray" } : {
		type: "absorb",
		volatile,
		name: best.name,
		kind: best.kind
	});
}
function advanceSinking(sim, dt, events) {
	const star = starOf(sim);
	for (const b of sim.bodies) {
		if (b.dead || !b.sinking) continue;
		const prev = b.ttl;
		b.ttl -= dt;
		const span = b.captureLock > 0 && b.captureLock < 1.2 ? b.captureLock : SINK_TIME;
		const before = 1 - prev / span;
		const after = 1 - Math.max(0, b.ttl) / span;
		const slice = Math.max(0, after - before);
		const gain = swallowGain(b);
		const heal = (b.kind === "sun" ? 140 : b.kind === "planet" ? 36 : b.volatile ? 16 : 12) * slice;
		sim.brilliance = Math.min(2.6, sim.brilliance + gain.bright * slice);
		sim.fed = Math.min(1, sim.fed + gain.fed * slice);
		sim.maxIntegrity = Math.min(420, sim.maxIntegrity + heal);
		sim.integrity = Math.min(sim.maxIntegrity, sim.integrity + heal);
		const step = Math.min(1, dt / Math.max(dt, prev));
		b.x += (star.x - b.x) * step;
		b.y += (star.y - b.y) * step;
		b.vx = star.vx;
		b.vy = star.vy;
		b.radius = Math.max(.6, b.orbitR * Math.max(0, b.ttl) / span);
		b.trail.push({
			x: b.x,
			y: b.y
		});
		if (b.trail.length > 8) b.trail.shift();
		if (b.ttl > 0) continue;
		b.x = star.x;
		b.y = star.y;
		finishSwallow(sim, b, events);
	}
}
const THANASTRA_LORE = [
	"A clay tablet from the old river cities lists kings who reigned for thousands of years. The scribe asked for hazard pay.",
	"Sumerian bookkeeping says the sky keeps a payroll. Most of the line items are barley. One of them is not.",
	"A tablet argues the gods got bored and went home. Overtime, it notes, was never paid.",
	"The emerald tablets say as above, so below. Thanastra read that and ate the comma.",
	"Thoth carved on green stone that the wise become light. He left the cannon out of the footnotes.",
	"A green tablet claims the universe is a thought that forgot itself. The thought would like its evenings back.",
	"The halls of Amenti keep every record. They are closed for inventory. They have been closed since the records began.",
	"In 1947 a ranch found foil that refused to stay crumpled. The foil has ignored every follow-up.",
	"A forest in England lit up for one December night. The trees signed something with the fog and will not discuss it.",
	"A city watched a mile of lights drift in formation, then agree it had been weather.",
	"A white capsule with no wings outflew a navy. The ocean kept the footage and the opinion.",
	"A man beside a desert hangar said the craft were already inside. The hangar said it was shelving.",
	"Someone in green armor found a ring the size of a bad workplace and decided to live there.",
	"A polite blue door opens in the sky and a quarrelsome team shows up. They still split the bill wrong.",
	"A man in a metal suit apologizes by exploding the problem. The apology echoes for several blocks.",
	"A round shield leaves, thinks it over, and comes back. Confidence is apparently a material.",
	"Yell loud enough and a drill the size of a city gets taller. Zoning has not caught up.",
	"People scream until their hair changes color. The barber bills by the octave.",
	"A boy collects glowing spheres and shouts at the horizon. The horizon shouts back, louder, and wins.",
	"Two short friends carried one cursed ring toward a volcano, mostly because lunch was rumored to be that way.",
	"A purple collector kept pocketing stones until the sky asked him to sit. He did not sit.",
	"A farm kid took advice from a glowing retiree and a bin that talked. The bin was the sensible one."
];
function ruinThanastra(sim, siege, events) {
	if (!siege || siege.dead || siege.kind !== "siege" || siege.team !== 0) return;
	burst(sim, siege.x, siege.y, "#9dffc4", 16, 90);
	ring(sim, siege.x, siege.y, "#39e58a");
	siege.life = .01;
	siege.mark = 0;
	siege.hp = siege.maxHp || 800;
	siege.maxHp = siege.maxHp || 800;
	siege.radius = 16;
	siege.cool = 0;
	siege.lifeStun = 0;
	siege.flash = .8;
	events?.push({ type: "siege", ready: false, lost: true });
}
function thanastraLore() {
	return THANASTRA_LORE[Math.floor(Math.random() * THANASTRA_LORE.length)];
}
function swallowThanastra(sim, siege, events) {
	if (!(siege.life >= 1)) {
		return {
			type: "lore",
			line: "Thanastra is not finished. A finished cannon pays a planet of gold and helium-3."
		};
	}
	const mass = 17;
	const gold = mass * 1.6 * rand(.85, 1.15);
	const he3 = mass * 2.8e5 * rand(.85, 1.15) * 1.2;
	sim.gold += gold;
	sim.he3 += he3;
	const star = starOf(sim);
	emitOre(events, [{
		kind: "gold",
		amount: gold
	}, {
		kind: "he3",
		amount: he3
	}], siege.x, siege.y);
	burst(sim, siege.x, siege.y, "#fff6e4", 18, 110);
	ring(sim, star.x, star.y, "#e8c56a");
	star.flash = .45;
	sim.score += Math.round(120 + gold * 6);
	sim.swallows += 1;
	sim.forged = false;
	sim.ateCannon = true;
	if (sim.selectedId === siege.id) sim.selectedId = star.id;
	kill(siege);
	return {
		type: "absorb",
		volatile: false,
		line: "Thanastra was absorbed. You received a planet's worth of gold and helium-3."
	};
}
export function absorbNearest(sim, events, rush = false) {
	const picked = sim.bodies.find((o) => o.id === sim.selectedId && isPlayerSiege(o));
	if (picked) return swallowThanastra(sim, picked, events);
	const star = starOf(sim);
	const best = absorbTarget(sim);
	if (!best) return { type: "empty" };
	let turned = false;
	for (const s of sim.bodies) {
		if (s.dead || s.parent !== best.id) continue;
		if (s.kind === "ship") {
			if (best.team === 0 && s.team === 0) {
				s.traitor = true;
				s.team = 1;
				s.parent = -1;
				s.mark = Math.max(s.mark, weaponTier(best.life));
				s.cool = .4;
				turned = true;
			}
			continue;
		}
		if (s.kind === "asteroid") kill(s);
	}
	best.sinking = true;
	best.traitor = turned;
	best.locked = false;
	best.bound = false;
	best.lane = -1;
	best.captureLock = rush ? SINK_RUSH : 30;
	best.ttl = rush ? SINK_RUSH : SINK_TIME;
	best.orbitR = best.radius;
	best.vx = star.vx;
	best.vy = star.vy;
	sim.acquired = sim.acquired.filter((id) => id !== best.id);
	if (sim.selectedId === best.id) sim.selectedId = -1;
	if (!playerWorldsAlive(sim)) {
		for (const s of sim.bodies) {
			if (s.dead || s.kind !== "ship") continue;
			const home = sim.bodies.find((p) => p.id === s.parent && !p.dead && p.kind === "planet");
			if (home && home.parent === -4) continue;
			if (s.team === 1 && !s.traitor) continue;
			s.traitor = true;
			s.team = 1;
			s.parent = -1;
			s.grace = 0;
			s.lane = -1;
			s.look = s.look === 8 ? 0 : s.look;
			s.cool = Math.max(s.cool, .25);
		}
	}
	return null;
}
function absorbNextInOrbit(sim, events) {
	if (!absorbTarget(sim)) return { type: "empty" };
	return absorbNearest(sim, events, true);
}
function playerWorldsAlive(sim) {
	let n = 0;
	for (const p of sim.bodies) {
		if (p.dead || p.sinking || p.kind !== "planet" || p.team !== 0 || p.parent === -4) continue;
		if (p.bound || p.locked) n++;
	}
	return n;
}
function moonCount(sim, planetId) {
	let n = 0;
	for (const b of sim.bodies) if (!b.dead && b.kind === "asteroid" && b.parent === planetId) n++;
	return n;
}
function lockMoon(sim, planet, rock) {
	if (rock.dead || planet.dead || rock.parent >= 0 || rock.grace > 0) return false;
	if (planet.kind !== "planet" || !planet.locked || planet.team > 1) return false;
	const n = moonCount(sim, planet.id);
	if (n >= 3) return false;
	rock.parent = planet.id;
	rock.locked = true;
	rock.bound = false;
	rock.lane = -1;
	rock.captureLock = 0;
	rock.orbitAng = Math.atan2(rock.y - planet.y, rock.x - planet.x);
	rock.orbitR = planet.radius + 16 + n * 12;
	rock.flash = .28;
	return true;
}
function rivalWorlds(sim, rivalId) {
	let n = 0;
	for (const b of sim.bodies) if (!b.dead && b.kind === "planet" && b.parent === rivalId) n++;
	return n;
}
function rivalFleet(sim, rivalId) {
	let n = 0;
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.team !== 1) continue;
		if (s.parent === rivalId) {
			n++;
			continue;
		}
		const home = sim.bodies.find((p) => p.id === s.parent && !p.dead && p.kind === "planet");
		if (home && home.parent === rivalId) n++;
	}
	return n;
}
function pacifyRival(sim, rival, events) {
	if (rival.dead || rival.kind !== "rival") return;
	rival.kind = "sun";
	rival.team = 0;
	rival.volatile = false;
	rival.locked = false;
	rival.bound = false;
	rival.traitor = false;
	rival.prize = true;
	if (rival.look !== 9) rival.look = 13;
	rival.hp = Math.max(80, rival.hp);
	rival.maxHp = Math.max(rival.maxHp, rival.hp);
	for (const s of sim.bodies) if (!s.dead && s.kind === "ship" && s.parent === rival.id) kill(s);
	ring(sim, rival.x, rival.y, "#fff6e4");
	events.push({
		type: "quiet",
		name: rival.name
	});
}
function yieldRival(sim, rival, events) {
	if (!rival || rival.dead || rival.kind !== "rival") return;
	if (rivalFleet(sim, rival.id) > 0) return;
	for (const p of sim.bodies) {
		if (p.dead || p.parent !== rival.id) continue;
		if (p.kind !== "planet") continue;
		p.parent = -1;
		p.locked = false;
		p.bound = false;
		p.shipsOn = false;
		p.captureLock = 1.2;
	}
	settleInvasion(sim, rival, events);
	pacifyRival(sim, rival, events);
}
function settleInvasion(sim, rival, events) {
	const wars = sim.wars || [];
	const war = wars.find((w) => w && (w.rivalId === rival.id || (rival.invasionPlace && w.place === rival.invasionPlace)));
	if (!war || !war.active) return;
	war.active = false;
	war.hero = false;
	war.fleet = false;
	const world = worldHere(sim, war.place) || sim.bodies.find((b) => b.kind === "planet" && b.id === war.planetId);
	shiftProminence(sim, 0.16, world);
	events.push({
		type: "voice",
		line: "The Vant star is broken. The invasion is over. No one on the ground saw you save them.",
		how: "note"
	});
}
function destroyRival(sim, rival, events) {
	settleInvasion(sim, rival, events);
	if (rivalWorlds(sim, rival.id) === 0) {
		pacifyRival(sim, rival, events);
		return;
	}
	burst(sim, rival.x, rival.y, "#e85d4c", 22, 140);
	ring(sim, rival.x, rival.y, "#f0a202");
	sim.score += 900;
	if (sim.juice) sim.shake = Math.max(sim.shake, 12);
	for (const s of sim.bodies) if (!s.dead && s.kind === "ship" && s.parent === rival.id) kill(s);
	kill(rival);
	events.push({
		type: "collide",
		heavy: true
	});
}
function starOrbitR(sim, sun) {
	let maxR = laneReach(sim, LANES.length - 1, 24);
	for (const o of sim.bodies) {
		if (o.dead || o === sun || !o.locked) continue;
		if (o.kind === "planet" || (o.kind === "asteroid" && o.parent < 0 && o.lane >= 0)) maxR = Math.max(maxR, (o.orbitR || 0) + o.radius);
	}
	const peers = [];
	for (const o of sim.bodies) if (!o.dead && o.kind === "sun" && o.locked && o.look !== 11) peers.push(o);
	peers.sort((a, b) => a.id - b.id);
	let index = 0;
	for (const o of peers) {
		if (o === sun) break;
		index++;
	}
	return maxR + sun.radius + 90 + index * 180;
}
function seatStar(sim, b) {
	const star = starOf(sim);
	const R = starOrbitR(sim, b);
	const ang = Math.atan2(b.y - star.y, b.x - star.x);
	b.lane = -1;
	b.orbitAng = ang;
	b.orbitR = R;
	b.x = star.x + Math.cos(ang) * R;
	b.y = star.y + Math.sin(ang) * R;
	const vC = circularSpeed(R);
	b.vx = star.vx - Math.sin(ang) * vC;
	b.vy = star.vy + Math.cos(ang) * vC;
	b.locked = true;
	b.bound = true;
	b.parent = -1;
}
function lockOrbits(sim, dt) {
	const star = starOf(sim);
	for (const b of sim.bodies) {
		if (b.dead || !b.locked || b.kind !== "planet" || !b.bound) continue;
		if (b.team !== 0 && !b.accursed) continue;
		const raw = b.lane >= 0 && b.lane < LANES.length ? laneReach(sim, b.lane, b.radius) : b.orbitR > 40 ? b.orbitR : laneReach(sim, 1, b.radius);
		const target = Math.max(raw, star.radius + b.radius + 28);
		const from = b.orbitR > 20 ? b.orbitR : target;
		const R = from + (target - from) * (1 - Math.exp(-1.8 * dt));
		b.orbitR = Math.abs(R - target) < .4 ? target : R;
		b.orbitAng += circularSpeed(Math.max(48, b.orbitR)) / Math.max(48, b.orbitR) * dt;
		const c = Math.cos(b.orbitAng);
		const s = Math.sin(b.orbitAng);
		b.x = star.x + c * R;
		b.y = star.y + s * R;
		const vC = circularSpeed(R);
		b.vx = star.vx - s * vC;
		b.vy = star.vy + c * vC;
	}
	for (const b of sim.bodies) {
		if (b.dead || !b.locked || b.kind !== "sun" || !b.bound || b.look === 11) continue;
		const target = starOrbitR(sim, b);
		const from = b.orbitR > 20 ? b.orbitR : target;
		const R = from + (target - from) * (1 - Math.exp(-1.1 * dt));
		b.orbitR = Math.abs(R - target) < .6 ? target : R;
		b.orbitAng += circularSpeed(R) / R * dt;
		const c = Math.cos(b.orbitAng);
		const s = Math.sin(b.orbitAng);
		b.x = star.x + c * R;
		b.y = star.y + s * R;
		const vC = circularSpeed(R);
		b.vx = star.vx - s * vC;
		b.vy = star.vy + c * vC;
	}
	for (const b of sim.bodies) {
		if (b.dead || !b.locked || b.kind !== "siege") continue;
		const R = SIEGE_ORBIT;
		b.orbitR = R;
		b.bound = true;
		b.orbitAng += circularSpeed(R) / R * dt;
		const c = Math.cos(b.orbitAng);
		const s = Math.sin(b.orbitAng);
		b.x = star.x + c * R;
		b.y = star.y + s * R;
		const vC = circularSpeed(R);
		b.vx = star.vx - s * vC;
		b.vy = star.vy + c * vC;
	}
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "rival") continue;
		b.x = b.anchorX;
		b.y = b.anchorY;
		b.vx = 0;
		b.vy = 0;
	}
	for (const b of sim.bodies) {
		if (b.dead || !b.locked || b.kind !== "planet" || b.team !== 1) continue;
		const host = sim.bodies.find((p) => p.id === b.parent && !p.dead && p.kind === "rival");
		if (!host) continue;
		const R = b.orbitR > 40 ? b.orbitR : 160;
		b.orbitR = R;
		b.orbitAng += circularSpeed(R) / R * .55 * dt;
		const c = Math.cos(b.orbitAng);
		const s = Math.sin(b.orbitAng);
		b.x = host.x + c * R;
		b.y = host.y + s * R;
		b.vx = 0;
		b.vy = 0;
	}
	for (const b of sim.bodies) {
		if (b.dead || !b.locked || b.kind !== "asteroid" || b.parent >= 0 || !b.bound) continue;
		if (b.lane >= LIFE_ORBITS && b.lane < LANES.length) {
			const target = Math.max(laneReach(sim, b.lane, b.radius), star.radius + b.radius + 28);
			const from = b.orbitR > 20 ? b.orbitR : target;
			const R = from + (target - from) * (1 - Math.exp(-1.8 * dt));
			b.orbitR = Math.abs(R - target) < .4 ? target : R;
			b.orbitAng += circularSpeed(Math.max(48, b.orbitR)) / Math.max(48, b.orbitR) * dt;
			const c = Math.cos(b.orbitAng);
			const s = Math.sin(b.orbitAng);
			b.x = star.x + c * b.orbitR;
			b.y = star.y + s * b.orbitR;
			const vC = circularSpeed(b.orbitR);
			b.vx = star.vx - s * vC;
			b.vy = star.vy + c * vC;
			continue;
		}
		const R = Math.max(star.radius + b.radius + 20, Math.min(Math.max(star.radius + 80, 360), b.orbitR || 200));
		b.orbitR = R;
		b.orbitAng += circularSpeed(R) / R * dt;
		const c = Math.cos(b.orbitAng);
		const s = Math.sin(b.orbitAng);
		b.x = star.x + c * R;
		b.y = star.y + s * R;
		const vC = circularSpeed(R);
		b.vx = star.vx - s * vC;
		b.vy = star.vy + c * vC;
	}
	for (const b of sim.bodies) {
		if (b.dead || !b.locked || b.kind !== "asteroid" || b.parent < 0) continue;
		const host = sim.bodies.find((p) => p.id === b.parent && !p.dead && p.kind === "planet");
		if (!host) {
			b.locked = false;
			b.parent = -1;
			continue;
		}
		const R = b.orbitR > 8 ? b.orbitR : host.radius + 18;
		b.orbitR = R;
		const w = 1.5 + 36 / R;
		b.orbitAng += w * dt;
		const c = Math.cos(b.orbitAng);
		const s = Math.sin(b.orbitAng);
		b.x = host.x + c * R;
		b.y = host.y + s * R;
		b.vx = host.vx - s * R * w;
		b.vy = host.vy + c * R * w;
	}
}
function inertia(b) {
	if (b.kind === "star") return 900;
	return Math.max(.4, b.mass);
}
function separateAndBounce(a, b, restitution) {
	let dx = b.x - a.x;
	let dy = b.y - a.y;
	let r = hypot(dx, dy);
	const min = a.radius + b.radius;
	if (r < .001) {
		dx = 1;
		dy = 0;
		r = 1;
	}
	const nx = dx / r;
	const ny = dy / r;
	const overlap = min - r;
	if (overlap > 0) {
		const ia = 1 / inertia(a);
		const ib = 1 / inertia(b);
		const inv = ia + ib;
		a.x -= nx * overlap * (ia / inv);
		a.y -= ny * overlap * (ia / inv);
		b.x += nx * overlap * (ib / inv);
		b.y += ny * overlap * (ib / inv);
	}
	const rvx = b.vx - a.vx;
	const rvy = b.vy - a.vy;
	const velN = rvx * nx + rvy * ny;
	if (velN > 0) return Math.hypot(rvx, rvy);
	const ia = 1 / inertia(a);
	const ib = 1 / inertia(b);
	const j = -(1 + restitution) * velN / (ia + ib);
	a.vx -= j * ia * nx;
	a.vy -= j * ia * ny;
	b.vx += j * ib * nx;
	b.vy += j * ib * ny;
	return Math.hypot(rvx, rvy);
}
function kill(b) {
	b.dead = true;
	b.bound = false;
}
function massCap() {
	let total = 0;
	for (const band of MASS_BANDS) total += band;
	return total;
}
function singularityFloor() {
	let total = 0;
	for (let i = 0; i < MASS_BANDS.length - 1; i++) total += MASS_BANDS[i];
	return total;
}
const MASS_NAMES = ["Brown Dwarf", "Yellow Star", "Brilliant Star", "Betelgeuse", "Stephenson 2-18"];
const MASS_FORMS = [
	{ radius: 24, reach: .82, edge: [142, 34, 12], core: [168, 48, 18], spark: "#a33216" },
	{ radius: 36, reach: 1.2, edge: [232, 168, 36], core: [255, 236, 148], spark: "#ffd36a" },
	{ radius: 50, reach: 1.62, edge: [255, 255, 255], core: [255, 255, 255], spark: "#ffffff" },
	{ radius: 100, reach: 2.2, edge: [118, 20, 6], core: [188, 58, 12], spark: "#d04410" },
	{ radius: 136, reach: 2.55, edge: [196, 64, 22], core: [150, 36, 12], spark: "#c43a14" }
];
export function massReadout(mass) {
	const names = MASS_NAMES;
	const last = MASS_BANDS.length - 1;
	let left = Math.max(0, mass);
	for (let i = 0; i < MASS_BANDS.length; i++) {
		const band = MASS_BANDS[i];
		if (left < band || i === last) {
			const fill = Math.max(0, Math.min(1, left / band));
			const singularity = i === last && fill >= .8;
			return {
				layer: i,
				fill,
				warn: singularity,
				name: singularity ? "Singularity" : names[i] ?? "Mass"
			};
		}
		left -= band;
	}
	return {
		layer: last,
		fill: 1,
		warn: true,
		name: "Singularity"
	};
}
export function massForm(mass) {
	const layer = massReadout(mass).layer;
	return MASS_FORMS[layer] ?? MASS_FORMS[0];
}
function applyMassForm(sim) {
	if (sim.ending) return;
	const form = massForm(sim.mass);
	const star = starOf(sim);
	star.radius = form.radius;
	sim.reach = form.reach;
}
function beginEnding(sim, how, events) {
	if (sim.ending || sim.over) return;
	sim.ending = how;
	sim.endingTime = 0;
	if (how === "hole") starOf(sim).anchorX = Math.max(8, starOf(sim).radius);
	events.push({
		type: "ending",
		how
	});
	if (how === "void") events.push({ type: "voice", line: "Pity…", how: "hole" });
}
function beginBurnout(sim, events) {
	if (sim.rebirth || sim.ending || sim.over) return;
	const star = starOf(sim);
	sim.keptRanks = (star?.ranks || [0, 0, 0, 0, 0]).slice();
	sim.rebirth = "burn";
	sim.rebirthPhase = "pity";
	sim.rebirthTime = 0;
	sim.voiceSent = false;
	if (star) {
		star.vx = 0;
		star.vy = 0;
		star.anchorX = Math.max(8, star.radius);
	}
	events.push({ type: "ending", how: "burn" });
	events.push({ type: "voice", line: "Pity…", how: "note" });
}
function gainMass(sim, amount, events) {
	if (sim.ending || amount <= 0) return;
	const before = massReadout(sim.mass).name;
	const appetite = 1 + .1 * (starOf(sim).ranks?.[4] ?? 0);
	amount *= appetite;
	sim.mass += amount;
	sim.consumed += amount;
	if (sim.mass > sim.peak) sim.peak = sim.mass;
	const after = massReadout(sim.mass).name;
	if (after !== before && after !== "Singularity") {
		events.push({ type: "mass", name: after });
		sim.ascend = 1.15;
		if (before === "Brown Dwarf") oneLine(sim, "one:bigger", "Bigger?", events);
		if (after === "Stephenson 2-18") oneLine(sim, "one:big", "Now that is big.", events);
	}
	const cap = massCap();
	if (sim.mass >= cap) {
		sim.mass = cap;
		beginRebirth(sim, "hole", events);
	}
}
function shedMass(sim, amount, events) {
	if (sim.ending || amount <= 0) return;
	sim.mass = Math.max(0, sim.mass - amount);
	if (sim.mass <= 0) beginBurnout(sim, events);
}
function easeSingularity(sim, amount) {
	if (sim.ending || amount <= 0) return;
	const floor = singularityFloor();
	if (sim.mass <= floor) return;
	sim.mass = Math.max(floor, sim.mass - amount);
}
function beginRebirth(sim, how, events) {
	if (sim.rebirth || sim.ending || sim.over) return;
	sim.rebirth = how;
	sim.rebirthPhase = how === "gamma" ? "line" : "drink";
	sim.rebirthTime = 0;
	sim.lineTime = 0;
	sim.voiceSent = false;
	const star = starOf(sim);
	if (!star) return;
	star.vx = 0;
	star.vy = 0;
	if (how === "hole") {
		star.anchorX = Math.max(18, star.radius);
		events.push({ type: "collapse", how: "hole" });
	}
}
function drinkLight(sim, star, dt, heavy) {
	const cap = heavy ? 560 : 180;
	const n = heavy ? 22 : 6;
	const hues = ["#fff6e4", "#ffffff", "#ffd36a", "#ff8a32", "#9ad7ff", "#ffe7a8"];
	if (sim.particles.length < cap) {
		for (let i = 0; i < n; i++) {
			const a = rand(0, Math.PI * 2);
			const rr = Math.max(40, star.radius) * rand(2.4, 9);
			const spin = rand(50, 160);
			sim.particles.push({
				x: star.x + Math.cos(a) * rr,
				y: star.y + Math.sin(a) * rr * .4,
				vx: -Math.cos(a) * rand(110, 280) - Math.sin(a) * spin,
				vy: -Math.sin(a) * rand(40, 140) + Math.cos(a) * spin * .35,
				life: rand(.45, 1.05),
				max: 1.05,
				radius: rand(1.2, 3.6),
				color: hues[Math.floor(rand(0, hues.length))] ?? "#fff6e4",
				hot: true
			});
		}
	}
	for (const p of sim.particles) {
		const dx = star.x - p.x;
		const dy = star.y - p.y;
		const d = hypot(dx, dy) || 1;
		const pull = heavy ? 780 : 220;
		p.vx += dx / d * pull * dt;
		p.vy += dy / d * pull * dt;
		if (d < Math.max(8, star.radius * .55)) p.life = 0;
	}
}
function holeManna(sim, planet) {
	if (!sim || !planet || planet.holePaid || planet.kind !== "planet" || planet.team !== 0) return;
	planet.holePaid = true;
	const stars = Math.max(0, Math.floor(Number(planet.life) || 0));
	if (stars <= 0) return;
	const gain = stars * 10;
	sim.mana = (sim.mana || 0) + gain;
	sim.holeMana = (sim.holeMana || 0) + gain;
}
function pullInto(sim, star, dt) {
	for (const b of sim.bodies) {
		if (b.dead || b.kind === "star") continue;
		const dx = star.x - b.x;
		const dy = star.y - b.y;
		const d = hypot(dx, dy) || 1;
		const speed = Math.max(2200, d * 1.8);
		const step = Math.min(d, speed * dt);
		b.x += dx / d * step;
		b.y += dy / d * step;
		b.vx = dx / d * speed;
		b.vy = dy / d * speed;
		b.radius = Math.max(.15, b.radius * (1 - dt * 1.8));
		if (d < Math.max(24, star.radius * 1.1)) {
			if (b.kind === "planet") {
				if (sim.rebirth === "hole") holeManna(sim, b);
				markLost(sim, b);
			}
			burst(sim, b.x, b.y, "#fff6e4", 6, 40);
			kill(b);
		}
	}
}
function playBurnPity(sim, dt, events) {
	sim.rebirthTime += dt;
	const star = starOf(sim);
	if (star) {
		const from = star.anchorX > 2 ? star.anchorX : star.radius || 24;
		const t = Math.min(1, sim.rebirthTime / 2.4);
		star.radius = Math.max(0.6, from * (1 - t));
		star.flash = 0.55 * (1 - t);
		star.vx = 0;
		star.vy = 0;
	}
	for (const p of sim.particles) {
		p.life -= dt * 0.7;
		p.x += p.vx * dt * 0.12;
		p.y += p.vy * dt * 0.12;
	}
	keepLiving(sim.particles, (p) => p.life > 0);
	if (sim.rebirthTime < 3.4) return;
	plantBrownDwarf(sim, events, "Let's try this one.");
}
function playRebirth(sim, dt, events) {
	if (sim.rebirth === "burn" && sim.rebirthPhase === "pity") {
		playBurnPity(sim, dt, events);
		return;
	}
	const star = starOf(sim);
	if (!star) {
		sim.rebirthPhase = "plant";
	}
	if (sim.rebirthPhase === "plant") {
		plantBrownDwarf(sim, events);
		return;
	}
	if (sim.rebirth === "hole" && sim.rebirthPhase === "drink") {
		sim.rebirthTime += dt;
		const birth = star.anchorX > 8 ? star.anchorX : 24;
		const grow = Math.min(1, sim.rebirthTime / 1.35);
		const eased = 1 - (1 - grow) * (1 - grow) * (1 - grow);
		star.radius = birth * (1 + eased * 11);
		star.flash = 1;
		star.vx = 0;
		star.vy = 0;
		drinkLight(sim, star, dt, true);
		pullInto(sim, star, dt);
		if (sim.rebirthTime >= 2.55) {
			sim.rebirthPhase = "shrink";
			sim.rebirthTime = 0;
			star.anchorY = star.radius;
		}
	} else if (sim.rebirth === "hole" && sim.rebirthPhase === "shrink") {
		sim.rebirthTime += dt;
		const from = star.anchorY || star.radius || 40;
		const t = Math.min(1, sim.rebirthTime / 1.75);
		star.radius = Math.max(.2, from * (1 - t * t));
		star.flash = .35 * (1 - t);
		star.vx = 0;
		star.vy = 0;
		drinkLight(sim, star, dt, t < .55);
		if (t >= 1) {
			events.push({ type: "sealed" });
			plantBrownDwarf(sim, events);
			return;
		}
	} else if (sim.rebirthPhase === "line") {
		plantBrownDwarf(sim, events);
		return;
	}
	for (const p of sim.particles) {
		p.life -= dt;
		p.x += p.vx * dt;
		p.y += p.vy * dt;
	}
	keepLiving(sim.particles, (p) => p.life > 0);
}
function plantBrownDwarf(sim, events, line) {
	if (sim.rebirth === "hole") {
		for (const b of sim.bodies) if (!b.dead && b.kind === "planet") holeManna(sim, b);
	}
	const gained = sim.holeMana || 0;
	sim.holeMana = 0;
	const gold = sim.gold || 0;
	const gems = sim.gems || 0;
	const he3 = sim.he3 || 0;
	const mana = sim.mana || 0;
	const score = sim.score || 0;
	const ranks = Array.isArray(sim.keptRanks) ? sim.keptRanks.slice() : null;
	for (const b of sim.bodies) if (b.kind === "planet" && !b.dead) markLost(sim, b);
	sim.bodies = [];
	sim.particles = [];
	sim.rings = [];
	sim.nextId = 1;
	sim.mass = 42;
	sim.years = Math.max(0, Number(sim.sanctMed) || 0);
	sim.ending = "";
	sim.endingTime = 0;
	sim.over = false;
	sim.overTime = 0;
	sim.deathSent = false;
	sim.gamma = 0;
	sim.rebirth = "";
	sim.rebirthPhase = "";
	sim.rebirthTime = 0;
	sim.lineTime = 0;
	sim.voiceSent = false;
	sim.keptRanks = null;
	sim.forged = false;
	sim.wars = [];
	sim.camX = 0;
	sim.camY = 0;
	sim.zoom = 1;
	sim.inspect = 1;
	sim.peak = 42;
	sim.brilliance = 1;
	sim.fed = 0;
	sim.flare = 0;
	sim.flareCool = 0;
	sim.warpCharge = 0;
	sim.warpCool = 0;
	sim.warpFlash = 0;
	sim.shieldHp = 0;
	sim.shieldHad = false;
	sim.shieldWait = 0;
	sim.integrity = sim.maxIntegrity || 100;
	sim.releaseId = -1;
	sim.releaseKind = null;
	sim.selectedId = -1;
	sim.acquired = [];
	sim.worldCursor = 0;
	sim.haven = 0;
	sim.realm = 0;
	sim.travel = 0;
	sim.place = "";
	sim.sky = -1;
	sim.holeNear = false;
	sim.sealId = -1;
	sim.sealLeft = 0;
	sim.sealMaw = false;
	sim.sealPlayed = false;
	sim.superNear = false;
	sim.enemySeen = 0;
	sim.voidId = 0;
	sim.ascend = 0;
	sim.shake = 0;
	sim.fields = [];
	sim.wormholes = [];
	sim.starField = [];
	sim.nebulas = [];
	sim.gold = gold;
	sim.gems = gems;
	sim.he3 = he3;
	sim.mana = mana;
	sim.score = score;
	sim.prominence = Math.max(-1, Math.min(1, Number(sim.prominence) || 0));
	const sky = freshSky();
	sim.skySalt = sky.salt;
	sim.skyOx = sky.ox;
	sim.skyOy = sky.oy;
	const star = makeBody(sim, "star", 0, 0);
	star.mass = 100;
	star.radius = 30;
	star.hp = 100;
	star.maxHp = 100;
	star.name = "Sol";
	star.spin = .15;
	if (ranks) star.ranks = [0, 1, 2, 3, 4].map((i) => Math.max(0, Math.floor(Number(ranks[i]) || 0)));
	applyMassForm(sim);
	refreshSky(sim, true);
	seedBeginning(sim);
	events.push({
		type: "voice",
		line: line || (Math.random() < .5 ? "Let's try this again" : "That was fun. Again!"),
		how: "note"
	});
	events.push({ type: "reborn" });
	if (gained > 0) events.push({ type: "holeMana", amount: gained });
}
export function acceptVoice(sim) {
	if (!sim || sim.rebirthPhase !== "line") return;
	sim.rebirthPhase = "plant";
}
function playEnding(sim, dt, events) {
	sim.endingTime += dt;
	const star = starOf(sim);
	const hole = sim.ending === "hole";
	const swallowed = sim.ending === "void";
	if (hole) {
		const birth = star.anchorX > 8 ? star.anchorX : Math.max(8, star.radius);
		const grow = Math.min(1, sim.endingTime / 1.15);
		const eased = 1 - (1 - grow) * (1 - grow) * (1 - grow);
		star.radius = birth * (1 + eased * 9);
		star.flash = .35;
		for (const b of sim.bodies) {
			if (b.dead || b.kind === "star") continue;
			const dx = star.x - b.x;
			const dy = star.y - b.y;
			const d = hypot(dx, dy) || 1;
			const speed = Math.max(1600, d * 1.35);
			const step = Math.min(d, speed * dt);
			b.x += dx / d * step;
			b.y += dy / d * step;
			b.vx = dx / d * speed;
			b.vy = dy / d * speed;
			b.radius = Math.max(.15, b.radius * (1 - dt * 1.4));
			if (d < star.radius * 1.15) {
				burst(sim, b.x, b.y, "#ffb15a", 4, 30);
				kill(b);
			}
		}
	} else if (swallowed) {
		const maw = sim.bodies.find((b) => b.id === sim.voidId && !b.dead && b.kind === "hole");
		if (maw) {
			const dx = maw.x - star.x;
			const dy = maw.y - star.y;
			const d = hypot(dx, dy) || 1;
			star.x += dx / d * Math.min(d, 240 * dt);
			star.y += dy / d * Math.min(d, 240 * dt);
			star.vx = dx / d * 80;
			star.vy = dy / d * 80;
			star.radius = Math.max(.4, star.radius * (1 - dt * .7));
			if (sim.particles.length < 100) {
				sim.particles.push({
					x: star.x + rand(-star.radius, star.radius),
					y: star.y + rand(-star.radius, star.radius),
					vx: dx / d * rand(40, 160),
					vy: dy / d * rand(40, 160),
					life: .4,
					max: .4,
					radius: rand(.8, 1.8),
					color: Math.random() < .4 ? "#fff6e4" : "#ff7a2a",
					hot: true
				});
			}
		}
	} else {
		star.radius = Math.max(1.5, star.radius - dt * 16);
		star.flash = Math.max(star.flash, .35);
	}
	for (const p of sim.particles) {
		p.life -= dt;
		p.x += p.vx * dt;
		p.y += p.vy * dt;
	}
	keepLiving(sim.particles, (p) => p.life > 0);
	const done = hole ? 5.2 : swallowed ? 2.7 : 2.1;
	if (sim.endingTime >= done && !sim.deathSent) {
		sim.deathSent = true;
		const line = swallowed
			? "The dark took that star. Another will do."
			: hole
				? "Too much mass. A quieter star."
				: "Let's try this one.";
		plantBrownDwarf(sim, events, line);
	}
}
function spawnHole(sim, x, y) {
	const hole = makeBody(sim, "hole", x, y);
	hole.name = "Black Hole";
	hole.radius = rand(86, 112) * .7;
	hole.mass = 9000;
	hole.hp = 1e9;
	hole.maxHp = 1e9;
	hole.anchorX = x;
	hole.anchorY = y;
	hole.spin = .4;
	hole.team = 0;
	hole.hue = 18;
	return hole;
}
function guideMawShip(sim, ship, dt, events) {
	const hole = sim.bodies.find((h) => h.id === ship.parent && !h.dead && h.kind === "hole");
	if (!hole) {
		kill(ship);
		return;
	}
	const star = starOf(sim);
	const sd = hypot(star.x - hole.x, star.y - hole.y);
	const home = hypot(ship.x - hole.x, ship.y - hole.y);
	const rim = hole.radius * 2.4;
	const R = Math.max(ship.orbitR || hole.radius * 3.4, rim);
	if (sd > 2100) {
		const w = R > hole.radius * 4 ? .42 : .62;
		ship.orbitAng += dt * w;
		const c = Math.cos(ship.orbitAng);
		const s = Math.sin(ship.orbitAng);
		ship.x = hole.x + c * R;
		ship.y = hole.y + s * R;
		ship.vx = -s * R * w;
		ship.vy = c * R * w;
		return;
	}
	if (home > 2500 || home < rim) {
		ship.orbitAng += dt * .5;
		const tx = hole.x + Math.cos(ship.orbitAng) * R;
		const ty = hole.y + Math.sin(ship.orbitAng) * R;
		const k = 1 - Math.exp(-4 * dt);
		ship.vx += ((tx - ship.x) * 1.6 - ship.vx) * k;
		ship.vy += ((ty - ship.y) * 1.6 - ship.vy) * k;
		ship.x += ship.vx * dt;
		ship.y += ship.vy * dt;
		return;
	}
	ship.mark = 4;
	const prey = attackTarget(sim, ship) ?? star;
	pressAttack(sim, ship, prey, star, dt, events, true);
}
function spawnMaw(sim, ang, dist) {
	if (sim.preview) return;
	const star = starOf(sim);
	const x = star.x + Math.cos(ang) * dist;
	const y = star.y + Math.sin(ang) * dist;
	for (const o of sim.bodies) {
		if (o.dead) continue;
		if ((o.kind === "hole" || o.kind === "rival") && hypot(o.x - x, o.y - y) < 1800) return;
	}
	const hole = spawnHole(sim, x, y);
	hole.look = 16;
	hole.name = "Maw";
	hole.radius = 118 * .7;
	hole.mass = 14000;
	hole.mark = 0;
	hole.surge = false;
	for (let i = 0; i < 6; i++) {
		const ring = i < 3 ? hole.radius * 3.15 : hole.radius * 4.55;
		const a = i % 3 / 3 * Math.PI * 2 + (i < 3 ? 0 : .52);
		const s = makeBody(sim, "ship", x + Math.cos(a) * ring, y + Math.sin(a) * ring);
		s.parent = hole.id;
		s.team = 1;
		s.look = 16;
		s.mark = 4;
		s.life = 4;
		s.radius = 78;
		s.mass = 52;
		s.hp = 1100;
		s.maxHp = 1100;
		s.orbitR = ring;
		s.orbitAng = a;
		s.angle = a;
	}
}
function tendHoles(sim, dt, events) {
	if (sim.ending || sim.over) return;
	const star = starOf(sim);
	let nearest = Infinity;
	let superNear = false;
	for (const hole of sim.bodies) {
		if (hole.dead || hole.kind !== "hole") continue;
		hole.x = hole.anchorX;
		hole.y = hole.anchorY;
		hole.vx = 0;
		hole.vy = 0;
		hole.angle += dt * .35;
		if (sim.sealId === hole.id && (sim.sealLeft || 0) > 0) {
			const base = hole.orbitR > 8 ? hole.orbitR : hole.radius;
			hole.orbitR = base;
			sim.sealLeft = Math.max(0, sim.sealLeft - dt);
			const shut = 1 - sim.sealLeft / 6;
			hole.radius = Math.max(.3, base * (1 - shut) * (1 - shut));
			if (sim.particles.length < 240) {
				for (let i = 0; i < 8; i++) {
					const jet = i < 2 ? (i === 0 ? -Math.PI / 2 : Math.PI / 2) : rand(0, Math.PI * 2);
					const ang = jet + rand(-.18, .18);
					sim.particles.push({
						x: hole.x + Math.cos(ang) * base * rand(.05, .45),
						y: hole.y + Math.sin(ang) * base * rand(.05, .35),
						vx: Math.cos(ang) * rand(90, 460),
						vy: Math.sin(ang) * rand(90, 460),
						life: rand(.22, .65),
						max: .65,
						radius: rand(1.5, 3.6),
						color: i % 3 === 0 ? "#fff6dc" : i % 3 === 1 ? "#ffb43a" : "#ffe08a",
						hot: true
					});
				}
			}
			if (sim.sealLeft <= 0) {
				for (const s of sim.bodies) if (!s.dead && s.parent === hole.id && s.kind === "ship") kill(s);
				burst(sim, hole.x, hole.y, "#ffffff", 26, 240);
				kill(hole);
				sim.sealId = -1;
				events.push({ type: "sealed" });
				continue;
			}
		}
		const span = sim.sealId === hole.id && hole.orbitR > 8 ? hole.orbitR : hole.radius;
		const sdx = hole.x - star.x;
		const sdy = hole.y - star.y;
		const sd = hypot(sdx, sdy) || 1;
		if (sd < nearest) nearest = sd;
		if (hole.look === 16 && sd < 9000) superNear = true;
		const warn = span * 80;
		const grip = span * 45;
		if (sd < warn && hole.banner <= 0) {
			hole.banner = 8;
			events.push({ type: "alert", name: "a massive black hole" });
		}
		if (hole.look === 16 && sd < 2000 && !hole.surge) {
			hole.surge = true;
			events.push({ type: "alert", name: "a maw fleet" });
		}
		if (sd > warn * 1.15) hole.banner = 0;
		if (!sim.preview && sd < grip) {
			const fall = 1 - sd / grip;
			let accel = (220 + 1500 * fall * fall) * 5;
			const layer = massReadout(sim.mass).layer;
			const betel = layer >= 3;
			if (betel) {
				const thrust = 680 * (1 + .05 * layer);
				accel = Math.min(accel, thrust * .62);
			}
			star.vx += sdx / sd * accel * dt;
			star.vy += sdy / sd * accel * dt;
			if (!betel) {
				star.x += sdx / sd * Math.min(sd, accel * .35 * dt);
				star.y += sdy / sd * Math.min(sd, accel * .35 * dt);
			}
		}
		const betelDoom = massReadout(sim.mass).layer >= 3;
		if (!sim.preview && sd < (betelDoom ? span * 1.05 : span * 2.35)) {
			sim.voidId = hole.id;
			beginEnding(sim, "void", events);
			return;
		}
		const reach = span * 60;
		if (sim.particles.length < 120 && Math.random() < .65) {
			const a = rand(0, Math.PI * 2);
			const rr = hole.radius * rand(1.25, 2.6);
			sim.particles.push({
				x: hole.x + Math.cos(a) * rr,
				y: hole.y + Math.sin(a) * rr * .32,
				vx: -Math.cos(a) * rand(30, 90),
				vy: -Math.sin(a) * rand(8, 24),
				life: .45,
				max: .45,
				radius: rand(.7, 1.6),
				color: Math.random() < .35 ? "#fff4e0" : "#ff8a32",
				hot: true
			});
		}
		const shell = shieldUp(sim) ? influenceOf(sim) * 1.08 : 0;
		for (const b of sim.bodies) {
			if (b.dead || b === hole || b.kind === "star" || b.kind === "hole" || b.kind === "beam" || b.kind === "bolt") continue;
			if (b.look === 16 && b.parent === hole.id) continue;
			const dx = hole.x - b.x;
			const dy = hole.y - b.y;
			const d = hypot(dx, dy) || 1;
			if (d > reach) continue;
			const inside = shell > 0 && hypot(b.x - star.x, b.y - star.y) < shell + b.radius;
			const close = d < span * 5.5;
			const pull = inside ? close ? .7 : .16 : 1;
			const fall = Math.pow(1 - d / reach, 1.35);
			const nx = dx / d;
			const ny = dy / d;
			b.vx += nx * (160 + 900 * fall) * 5 * pull * dt - ny * 450 * fall * pull * dt;
			b.vy += ny * (160 + 900 * fall) * 5 * pull * dt + nx * 450 * fall * pull * dt;
			b.x += nx * Math.min(d, (70 + 640 * fall) * 5 * pull * dt) - ny * 600 * fall * pull * dt;
			b.y += ny * Math.min(d, (70 + 640 * fall) * 5 * pull * dt) + nx * 600 * fall * pull * dt;
			b.angle += dt * 4 * fall;
			const strip = inside ? span * 4.2 : span * 25;
			const devour = inside ? span * 1.7 : span * .9;
			if ((b.kind === "planet" || b.kind === "sun" || b.kind === "siege" || b.kind === "asteroid") && b.locked && d < strip) {
				b.locked = false;
				b.bound = false;
				b.captureLock = 2.5;
			}
			if (d < span * 1.7) b.radius = Math.max(.35, b.radius * (1 - dt * 1.1 * pull));
			if (d < devour) {
				if (b.kind === "planet") markLost(sim, b);
				if (b.kind === "planet" || b.kind === "sun") events.push({ type: "collide", heavy: true });
				else if (b.kind === "ship" || b.kind === "siege") events.push({ type: "collide", heavy: false });
				kill(b);
			}
		}
	}
	sim.holeNear = nearest < 9000;
	sim.superNear = superNear;
}
export function sealHole(sim) {
	if (!sim || sim.ending || sim.over || sim.rebirth) return false;
	if ((sim.sealLeft || 0) > 0) return false;
	const star = starOf(sim);
	let best = null;
	let bestD = 9000;
	for (const hole of sim.bodies) {
		if (hole.dead || hole.kind !== "hole") continue;
		const d = hypot(hole.x - star.x, hole.y - star.y);
		if (d < bestD) {
			best = hole;
			bestD = d;
		}
	}
	if (!best) return false;
	sim.sealId = best.id;
	sim.sealLeft = 6;
	sim.sealMaw = best.look === 16;
	best.orbitR = best.radius;
	return true;
}
function hurtStar(sim, amount, events) {
	if (sim.over || sim.ending) return;
	let dmg = amount;
	if (massReadout(sim.mass).layer === 3) dmg *= .2;
	dmg /= 1 + .15 * (starOf(sim).ranks?.[0] ?? 0);
	sim.integrity = Math.max(0, sim.integrity - dmg);
	events.push({ type: "hurt" });
	shedMass(sim, dmg * .5, events);
}
function absorbAsteroid(sim, rock, host, events) {
	host.mass += rock.mass * .85;
	if (host.kind === "planet") {
		host.hp = Math.min(host.maxHp, host.hp + (rock.volatile ? 10 : 6));
		if (rock.volatile) host.life = Math.min(lifeCap(host), host.life + .05 / starToll(host.life));
		else host.life = Math.min(lifeCap(host), host.life + .01 / starToll(host.life));
		host.radius = Math.min(32, host.radius + (rock.volatile ? .35 : .15));
	}
	sim.score += rock.volatile ? 40 : 22;
	burst(sim, rock.x, rock.y, rock.volatile ? "#9fd7e8" : "#c4b39a", 8, 50);
	kill(rock);
}
function claimWorld(sim, planet, events) {
	if (!planet || planet.dead || planet.kind !== "planet" || planet.team !== 1 || planet.life >= 3) return false;
	for (const s of sim.bodies) if (s.kind === "ship" && s.parent === planet.id) kill(s);
	const star = starOf(sim);
	const dx = star.x - planet.x;
	const dy = star.y - planet.y;
	const d = hypot(dx, dy) || 1;
	planet.team = 0;
	planet.locked = false;
	planet.bound = false;
	planet.parent = -1;
	planet.traitor = false;
	planet.volatile = false;
	planet.shipsOn = false;
	planet.life = Math.min(.3, planet.life);
	planet.mark = 0;
	planet.hp = Math.max(planet.maxHp * .45, 28);
	planet.lane = -1;
	planet.captureLock = 1.4;
	planet.vx = star.vx + dx / d * 78;
	planet.vy = star.vy + dy / d * 78;
	ring(sim, planet.x, planet.y, "#3cbfa0");
	events.push({
		type: "capture",
		kind: "planet",
		name: planet.name
	});
	oneLine(sim, "one:gravity", "Gravity huh…", events);
	return true;
}
function shatterPlanet(sim, planet, events, reformable = true) {
	markLost(sim, planet);
	if (reformable && planet.team === 0) rememberAsh(sim, planet);
	burst(sim, planet.x, planet.y, "#e85d4c", 16, 120);
	ring(sim, planet.x, planet.y, "#e85d4c");
	for (let i = 0; i < 4; i++) {
		const a = i / 4 * Math.PI * 2 + .2;
		const rock = spawnAsteroid(sim, planet.x + Math.cos(a) * 8, planet.y + Math.sin(a) * 8, planet.vx + Math.cos(a) * rand(40, 90), planet.vy + Math.sin(a) * rand(40, 90), i === 0);
		rock.grace = .45;
	}
	for (const s of sim.bodies) if (s.kind === "ship" && s.parent === planet.id) kill(s);
	kill(planet);
	if (planet.team === 0) sim.fallen += 1;
	events.push({
		type: "collide",
		heavy: true
	});
	if (planet.team === 1 && planet.parent > 0) {
		const host = sim.bodies.find((b) => b.id === planet.parent && !b.dead && b.kind === "rival");
		if (host && rivalWorlds(sim, host.id) === 0) {
			settleInvasion(sim, host, events);
			pacifyRival(sim, host, events);
		}
	}
}
export function scrapPlanet(sim, id) {
	const events = [];
	const planet = sim.bodies.find((b) => b.id === id && !b.dead && b.kind === "planet");
	if (!planet) return events;
	shatterPlanet(sim, planet, events, true);
	if (sim.selectedId === planet.id) sim.selectedId = starOf(sim).id;
	return events;
}
function resolveCraft(sim, a, b, events) {
	const shipA = a.kind === "ship";
	const shipB = b.kind === "ship";
	if (shipA && shipB) {
		if (a.team === b.team) return true;
		if (a.look === 17 || b.look === 17) {
			const being = a.look === 17 ? a : b;
			const other = being === a ? b : a;
			if (other.look !== 17) {
				separateAndBounce(being, other, .25);
				burst(sim, other.x, other.y, "#e7d4ff", 10, 70);
				kill(other);
			}
			return true;
		}
		if (a.look === 12 || b.look === 12) {
			const guest = a.look === 12 ? a : b;
			const other = guest === a ? b : a;
			separateAndBounce(guest, other, .45);
			other.hp -= 48;
			other.flash = .2;
			guest.hp -= 3;
			if (other.hp <= 0) kill(other);
			return true;
		}
		burst(sim, (a.x + b.x) / 2, (a.y + b.y) / 2, "#e85d4c", 8, 50);
		kill(a);
		kill(b);
		return true;
	}
	const ship = shipA ? a : shipB ? b : null;
	const world = ship === a ? b : ship === b ? a : null;
	if (!ship || !world || world.kind !== "planet") return false;
	if (ship.team === 1 && world.team === 0) {
		if (ship.parent === world.id) return true;
		if (ship.look === 17) {
			separateAndBounce(ship, world, .2);
			return true;
		}
		if (world.life >= 7) {
			separateAndBounce(ship, world, .7);
			burst(sim, ship.x, ship.y, "#ffe08a", 12, 80);
			world.flash = .28;
			kill(ship);
			return true;
		}
		if (empathyField(sim) || world.life >= 5 || invasionHitsEarth(sim, world, ship)) {
			separateAndBounce(ship, world, .55);
			ship.hp -= 6;
			world.flash = .12;
			if (ship.hp <= 0) kill(ship);
			return true;
		}
		world.hp -= 18;
		world.life = Math.max(0, world.life - .18);
		world.lifeStun = Math.max(world.lifeStun, .8);
		world.flash = .2;
		burst(sim, ship.x, ship.y, "#e85d4c", 8, 60);
		kill(ship);
		events.push({
			type: "collide",
			heavy: true
		});
		if (world.hp <= 0) shatterPlanet(sim, world, events);
		return true;
	}
	if (ship.team === 0 && world.team === 1) {
		world.hp -= 12;
		world.flash = .16;
		separateAndBounce(ship, world, .4);
		if (world.hp <= 0) {
			sim.score += 500;
			shatterPlanet(sim, world, events);
		}
		return true;
	}
	return true;
}
function resolveRival(sim, a, b, events) {
	const rival = a.kind === "rival" ? a : b;
	const other = rival === a ? b : a;
	if (other.kind === "rival") {
		separateAndBounce(a, b, .4);
		return;
	}
	if (other.kind === "bolt") {
		if (other.team === 0) {
			rival.hp -= 11;
			rival.flash = .14;
			burst(sim, other.x, other.y, "#f0a202", 4, 30);
			if (rival.hp <= 0) destroyRival(sim, rival, events);
		}
		kill(other);
		return;
	}
	if (other.kind === "ship") {
		if (other.team === 0) {
			if (other.look === 12) {
				separateAndBounce(rival, other, .35);
				rival.hp -= 40;
				other.hp -= 6;
				other.flash = .16;
				if (rival.hp <= 0) destroyRival(sim, rival, events);
				return;
			}
			rival.hp -= 16;
			rival.flash = .16;
			burst(sim, other.x, other.y, "#efeae0", 6, 40);
			kill(other);
			if (rival.hp <= 0) destroyRival(sim, rival, events);
		}
		return;
	}
	if (other.kind === "star") {
		hurtStar(sim, 12, events);
		rival.hp -= 22;
		rival.flash = .3;
		separateAndBounce(rival, other, .5);
		if (rival.hp <= 0) destroyRival(sim, rival, events);
		return;
	}
	if (other.kind === "planet" && other.team === 0) {
		other.hp -= 20;
		other.life = Math.max(0, other.life - .12);
		other.lifeStun = Math.max(other.lifeStun, .7);
		other.flash = .25;
		rival.hp -= 8;
		separateAndBounce(rival, other, .35);
		events.push({
			type: "collide",
			heavy: true
		});
		if (other.hp <= 0) shatterPlanet(sim, other, events);
		if (rival.hp <= 0) destroyRival(sim, rival, events);
		return;
	}
	if (other.kind === "asteroid" && other.parent < 0) {
		rival.hp = Math.min(rival.maxHp, rival.hp + 5);
		burst(sim, other.x, other.y, other.volatile ? "#9fd7e8" : "#c4b39a", 6, 40);
		kill(other);
	}
}
function shieldEarned(sim) {
	return countTier(sim, 3) >= 2 && !sim.ending && !sim.over;
}
function tendShields(sim, dt) {
	if (!shieldEarned(sim)) {
		sim.shieldHad = false;
		sim.shieldHp = 0;
		sim.shieldWait = 0;
		return;
	}
	if (!sim.shieldHad) {
		sim.shieldHad = true;
		sim.shieldHp = 800;
		sim.shieldWait = 0;
	}
	if (sim.shieldWait > 0) {
		sim.shieldWait = Math.max(0, sim.shieldWait - dt);
		sim.shieldHp = 800 * (1 - sim.shieldWait / 90);
		if (sim.shieldWait <= 0) {
			sim.shieldWait = 0;
			sim.shieldHp = 800;
		}
	}
}
export function shieldUp(sim) {
	return shieldEarned(sim) && sim.shieldHad && sim.shieldWait <= 0 && sim.shieldHp > 0;
}
function hurtShield(sim, amount) {
	if (!shieldUp(sim) || amount <= 0) return;
	sim.shieldHp = Math.max(0, sim.shieldHp - amount);
	if (sim.shieldHp <= 0) {
		sim.shieldHp = 0;
		sim.shieldWait = 90;
	}
}
function shieldStrikes(b) {
	if (b.team !== 1) return false;
	return b.kind === "ship" || b.kind === "raider" || b.kind === "planet" || b.kind === "rival" || b.kind === "siege" || b.kind === "bolt";
}
function guardRealm(sim, dt) {
	if (!shieldUp(sim)) return;
	const star = starOf(sim);
	const shell = influenceOf(sim) * 1.08;
	for (const b of sim.bodies) {
		if (b.dead || !shieldStrikes(b)) continue;
		const dx = b.x - star.x;
		const dy = b.y - star.y;
		const d = hypot(dx, dy) || 1;
		const skin = b.kind === "bolt" ? 0 : b.radius;
		if (d > shell + skin) continue;
		const nx = dx / d;
		const ny = dy / d;
		b.x = star.x + nx * (shell + skin + 8);
		b.y = star.y + ny * (shell + skin + 8);
		const out = b.vx * nx + b.vy * ny;
		if (out < 80) {
			b.vx += nx * (180 - out);
			b.vy += ny * (180 - out);
		}
		b.flash = Math.max(b.flash, .12);
		if (b.kind === "bolt") {
			kill(b);
			hurtShield(sim, 18);
		} else if (b.kind === "planet") hurtShield(sim, 70 * dt);
		else if (b.kind === "rival") hurtShield(sim, 90 * dt);
		else if (b.kind === "siege") hurtShield(sim, 80 * dt);
		else hurtShield(sim, 42 * dt);
		star.flash = Math.max(star.flash, .2);
	}
}
function handleCollision(sim, a, b, events) {
	if (a.sinking || b.sinking) return;
	if (a.grace > 0 || b.grace > 0) return;
	if (a.kind === "siege" || b.kind === "siege") {
		if (hypot(b.x - a.x, b.y - a.y) < a.radius + b.radius) {
			separateAndBounce(a, b, .25);
			const siege = a.kind === "siege" ? a : b;
			const other = siege === a ? b : a;
			if (siege.team === 0 && other.team === 1 && (other.kind === "ship" || other.kind === "raider" || other.kind === "planet")) {
				siege.hp -= other.kind === "planet" ? 70 : 36;
				siege.flash = .3;
				if (siege.hp <= 0) ruinThanastra(sim, siege, events);
			}
		}
		return;
	}
	const dist = hypot(b.x - a.x, b.y - a.y);
	if (dist >= a.radius + b.radius) return;
	if (a.kind === "rival" || b.kind === "rival") {
		resolveRival(sim, a, b, events);
		return;
	}
	if (resolveCraft(sim, a, b, events)) return;
	const star = a.kind === "star" ? a : b.kind === "star" ? b : null;
	const other = star ? star === a ? b : a : null;
	if (star && other) {
		if (other.kind === "bolt") {
			if (other.team === 1) hurtStar(sim, other.mark >= 2 ? 18 : 12, events);
			kill(other);
			return;
		}
		if (other.kind === "ship") {
			if (other.team === 1) {
				hurtStar(sim, 22, events);
				burst(sim, other.x, other.y, "#e85d4c", 8, 70);
				kill(other);
			}
			return;
		}
		if (other.kind === "planet" && other.team === 0 && (other.locked || other.bound)) {
			const dx = other.x - star.x;
			const dy = other.y - star.y;
			const d = hypot(dx, dy) || 1;
			const safe = star.radius + other.radius + 30;
			if (d < safe) {
				other.x = star.x + dx / d * safe;
				other.y = star.y + dy / d * safe;
				other.orbitR = Math.max(other.orbitR, safe);
			}
			return;
		}
		if (other.kind === "sun" && (other.locked || other.bound)) {
			const dx = other.x - star.x;
			const dy = other.y - star.y;
			const d = hypot(dx, dy) || 1;
			const safe = star.radius + other.radius + 40;
			if (d < safe) {
				other.x = star.x + dx / d * safe;
				other.y = star.y + dy / d * safe;
				other.orbitR = Math.max(other.orbitR, safe);
			}
			return;
		}
		if (other.kind === "asteroid" && !other.comet) {
			if (hypot(other.vx - star.vx, other.vy - star.vy) < 170) {
				sim.score += 8;
				burst(sim, other.x, other.y, "#f0a202", 6, 40);
				kill(other);
				return;
			}
		}
		if (other.kind === "raider") {
			hurtStar(sim, 14, events);
			burst(sim, other.x, other.y, "#e85d4c", 10, 80);
			kill(other);
			events.push({ type: "raider" });
			return;
		}
		if (other.flash > 0 && (other.kind === "planet" || other.comet)) {
			separateAndBounce(star, other, .25);
			return;
		}
		const rel = separateAndBounce(star, other, .45);
		other.flash = .2;
		star.flash = .15;
		if (other.comet || other.kind === "planet") {
			hurtStar(sim, Math.min(22, rel * (other.mass / 28) * .045), events);
			if (other.kind === "planet") {
				other.hp -= rel * .12;
				other.lifeStun = Math.max(other.lifeStun, 1.4);
				other.life = Math.max(0, other.life - .25);
				events.push({
					type: "collide",
					heavy: true
				});
				if (other.hp <= 0) shatterPlanet(sim, other, events);
			} else {
				burst(sim, other.x, other.y, "#efeae0", 12, 100);
				kill(other);
			}
		}
		return;
	}
	const rock = a.kind === "asteroid" ? a : b.kind === "asteroid" ? b : null;
	const planet = a.kind === "planet" ? a : b.kind === "planet" ? b : null;
	if (rock && planet && rock !== planet) {
		if (rock.parent >= 0) {
			separateAndBounce(rock, planet, .12);
			return;
		}
		const rel = hypot(rock.vx - planet.vx, rock.vy - planet.vy);
		if (rel < 180 && lockMoon(sim, planet, rock)) {
			events.push({
				type: "capture",
				kind: "asteroid"
			});
			return;
		}
		if (rock.comet || rel > 240) {
			planet.hp -= rock.comet ? 28 : 12;
			planet.lifeStun = Math.max(planet.lifeStun, 1.1);
			planet.life = Math.max(0, planet.life - (rock.comet ? .45 : .12));
			planet.flash = .25;
			burst(sim, rock.x, rock.y, "#e85d4c", 12, 90);
			sim.score += 30;
			kill(rock);
			events.push({
				type: "collide",
				heavy: Boolean(rock.comet)
			});
			if (sim.juice) sim.shake = Math.max(sim.shake, rock.comet ? 8 : 3);
			if (planet.hp <= 0) shatterPlanet(sim, planet, events);
			return;
		}
		absorbAsteroid(sim, rock, planet, events);
		return;
	}
	if (a.kind === "planet" && b.kind === "planet") {
		if (a.locked && b.locked && a.bound && b.bound && a.team === b.team) return;
		const fresh = a.flash <= 0 && b.flash <= 0;
		const rel = separateAndBounce(a, b, fresh ? .32 : .08);
		if (!fresh) return;
		const hit = rel * .22;
		const guardA = earthSanctum(a);
		const guardB = earthSanctum(b);
		if (!guardA) {
			a.hp -= hit;
			a.life = Math.max(0, a.life - .2);
		}
		if (!guardB) {
			b.hp -= hit;
			b.life = Math.max(0, b.life - .2);
		}
		a.lifeStun = Math.max(a.lifeStun, guardA ? .2 : 1.3);
		b.lifeStun = Math.max(b.lifeStun, guardB ? .2 : 1.3);
		a.flash = .3;
		b.flash = .3;
		burst(sim, (a.x + b.x) / 2, (a.y + b.y) / 2, "#efeae0", 14, 70);
		if (sim.juice) sim.shake = Math.max(sim.shake, Math.min(14, rel * .05));
		events.push({
			type: "collide",
			heavy: rel > 50
		});
		if (a.hp <= 0 && !a.dead) shatterPlanet(sim, a, events);
		if (b.hp <= 0 && !b.dead) shatterPlanet(sim, b, events);
		return;
	}
	if (a.kind === "asteroid" && b.kind === "asteroid") {
		if (separateAndBounce(a, b, .55) > 150 && sim.bodies.length < 80) burst(sim, (a.x + b.x) / 2, (a.y + b.y) / 2, "#8a8075", 6, 40);
		return;
	}
	const bolt = a.kind === "bolt" ? a : b.kind === "bolt" ? b : null;
	const victim = bolt ? bolt === a ? b : a : null;
	if (bolt && victim) {
		if (victim.kind === "bolt") {
			kill(bolt);
			kill(victim);
			return;
		}
		if (victim.kind === "raider" && bolt.team === 0) {
			victim.hp -= 14;
			victim.flash = .15;
			kill(bolt);
			burst(sim, victim.x, victim.y, "#e85d4c", 5, 40);
			if (victim.hp <= 0) {
				kill(victim);
				sim.score += 150;
				burst(sim, victim.x, victim.y, "#e85d4c", 12, 80);
				events.push({ type: "raider" });
			}
			return;
		}
		if (victim.look === 12 && victim.kind === "ship" && victim.team === 0 && !victim.traitor) {
			victim.hp -= 2;
			victim.flash = .08;
			kill(bolt);
			if (victim.hp <= 0) {
				burst(sim, victim.x, victim.y, "#9fd7ff", 14, 80);
				kill(victim);
			}
			return;
		}
		if (victim.kind === "ship" && victim.look === 17 && victim.team === 0 && !victim.traitor) {
			kill(bolt);
			return;
		}
		if (victim.kind === "ship" && victim.look === 17 && victim.hp > 900) {
			victim.maxHp = 640;
			victim.hp = 640;
		}
		if (victim.kind === "siege" && victim.team === 0 && bolt.team === 1) {
			victim.hp -= bolt.mark >= 3 ? 36 : bolt.mark >= 2 ? 22 : 12;
			victim.flash = .22;
			kill(bolt);
			burst(sim, victim.x, victim.y, "#9dffc4", 6, 40);
			if (victim.hp <= 0) ruinThanastra(sim, victim, events);
			return;
		}
		if (victim.kind === "ship" && bolt.team === 1) {
			const dmg = (bolt.mark >= 4 ? 28 : bolt.mark >= 3 ? 18 : bolt.mark >= 2 ? 12 : 8) * punchOf(sim, bolt) / guardOf(sim, victim);
			victim.hp -= dmg;
			victim.flash = .16;
			kill(bolt);
			burst(sim, victim.x, victim.y, "#9fd7e8", 4, 30);
			if (victim.hp <= 0) {
				kill(victim);
				events.push({
					type: "collide",
					heavy: true
				});
			}
			return;
		}
		if (victim.kind === "planet" && invasionHitsEarth(sim, victim, bolt)) {
			kill(bolt);
			victim.flash = .12;
			return;
		}
		if (victim.kind === "planet" && bolt.parent > 0 && victim.ttl === bolt.parent && victim.id !== bolt.parent) {
			victim.hp -= bolt.mark >= 2 ? 22 : 12;
			victim.flash = .16;
			victim.lifeStun = Math.max(victim.lifeStun, .35);
			kill(bolt);
			if (victim.hp <= 0) shatterPlanet(sim, victim, events);
			return;
		}
		if (victim.kind === "planet" && victim.traitor && bolt.team === 0) {
			victim.hp -= (bolt.mark >= 4 ? 48 : bolt.mark >= 2 ? 28 : 14) * punchOf(sim, bolt);
			victim.life = Math.max(0, victim.life - .2);
			victim.lifeStun = Math.max(victim.lifeStun, .45);
			victim.flash = .22;
			kill(bolt);
			burst(sim, victim.x, victim.y, "#e85d4c", 6, 40);
			if (victim.hp <= 0) shatterPlanet(sim, victim, events);
			return;
		}
		if (victim.kind === "planet" && bolt.team === 1 && victim.team === 0) {
			if (bolt.parent === victim.id || wardBlocks(sim, victim)) {
				kill(bolt);
				victim.flash = .1;
				return;
			}
			if (victim.life >= 5 || empathyField(sim)) {
				kill(bolt);
				victim.flash = .1;
				return;
			}
			victim.hp -= (bolt.mark >= 2 ? 26 : 11) * punchOf(sim, bolt) / guardOf(sim, victim);
			victim.lifeStun = Math.max(victim.lifeStun, .4);
			victim.flash = .12;
			kill(bolt);
			if (victim.hp <= 0) shatterPlanet(sim, victim, events);
			return;
		}
		if (victim.kind === "ship" && bolt.team === 0 && victim.team === 1) {
			victim.hp -= fieldSoak(victim, (bolt.mark >= 4 ? 30 : bolt.mark >= 3 ? 20 : 12) * punchOf(sim, bolt) / guardOf(sim, victim));
			victim.flash = .12;
			kill(bolt);
			burst(sim, victim.x, victim.y, "#e85d4c", 5, 40);
			if (victim.hp <= 0) {
				kill(victim);
				sim.score += 80;
				burst(sim, victim.x, victim.y, "#e85d4c", 8, 60);
				events.push({
					type: "collide",
					heavy: true
				});
			}
			return;
		}
		if (victim.kind === "planet" && bolt.team === 0 && victim.team === 1) {
			kill(bolt);
			if (victim.life >= 3) {
				victim.hp -= (bolt.mark >= 4 ? 48 : bolt.mark >= 2 ? 28 : 12) * punchOf(sim, bolt);
				victim.flash = .14;
				if (victim.hp <= 0) {
					sim.score += 500;
					shatterPlanet(sim, victim, events);
				}
			} else {
				victim.hp -= (bolt.mark >= 2 ? 16 : 9) * punchOf(sim, bolt);
				victim.flash = .12;
				victim.lifeStun = Math.max(victim.lifeStun, .25);
				if (victim.hp <= 0) claimWorld(sim, victim, events);
			}
			return;
		}
		if (victim.kind !== "star") kill(bolt);
		return;
	}
		if (a.kind === "raider" && b.kind === "planet" || b.kind === "raider" && a.kind === "planet") {
		const raider = a.kind === "raider" ? a : b;
		const world = a.kind === "planet" ? a : b;
		if (!wardBlocks(sim, world)) {
			world.hp -= 22;
			world.life = Math.max(0, world.life - .3);
		}
		world.lifeStun = Math.max(world.lifeStun, 1);
		world.flash = .25;
		burst(sim, raider.x, raider.y, "#e85d4c", 10, 70);
		kill(raider);
		events.push({
			type: "collide",
			heavy: true
		});
		if (world.hp <= 0) shatterPlanet(sim, world, events);
		return;
	}
	if (a.kind === "raider" && b.kind === "ship") {
		kill(a);
		kill(b);
		events.push({
			type: "collide",
			heavy: true
		});
		burst(sim, a.x, a.y, "#e85d4c", 8, 50);
		return;
	}
	if (b.kind === "raider" && a.kind === "ship") {
		kill(a);
		kill(b);
		events.push({
			type: "collide",
			heavy: true
		});
		burst(sim, a.x, a.y, "#e85d4c", 8, 50);
	}
}
function pullToward(b, x, y, mass, dt, limit) {
	const dx = x - b.x;
	const dy = y - b.y;
	const r2 = dx * dx + dy * dy;
	const r = Math.sqrt(r2);
	if (r > limit || r < .001) return;
	const soft = r2 + 220;
	let acc = G * mass / soft;
	if (acc > 460) acc = 460;
	b.vx += dx / r * acc * dt;
	b.vy += dy / r * acc * dt;
}
function updateBound(sim, events) {
	const star = starOf(sim);
	const influence = influenceOf(sim);
	let nearest = null;
	let best = Infinity;
	let count = 0;
	for (const b of sim.bodies) {
		if (b.dead || b.sinking) continue;
		if (b.look === 11 && (b.kind === "planet" || b.kind === "sun")) {
			b.bound = false;
			b.locked = false;
			continue;
		}
		if (b.kind === "siege") {
			if (b.team === 0) b.bound = true;
			continue;
		}
		if (b.kind !== "planet" && b.kind !== "asteroid" && b.kind !== "sun") {
			if (b.kind !== "star") b.bound = false;
			continue;
		}
		if (b.kind === "asteroid" && b.parent >= 0) {
			b.bound = false;
			continue;
		}
		if (b.captureLock > 0) {
			b.bound = false;
			continue;
		}
		if (b.kind === "planet" && b.parent === -4) {
			b.bound = false;
			b.locked = false;
			continue;
		}
		const dx = b.x - star.x;
		const dy = b.y - star.y;
		const r = hypot(dx, dy) || 1;
		const was = b.bound;
		const rvx = b.vx - star.vx;
		const rvy = b.vy - star.vy;
		const rel = hypot(rvx, rvy);
		const energy = .5 * (rvx * rvx + rvy * rvy) - G * 100 / r;
		if (b.kind === "planet" && b.team === 1) {
			if (b.locked && b.parent >= 0) continue;
			if (b.locked && b.parent < 0) {
				b.bound = true;
				count++;
				if (r < best) {
					best = r;
					nearest = b;
				}
				continue;
			}
			b.bound = false;
			b.captureLock = 2;
			b.lane = -1;
			b.locked = false;
			continue;
		}
		if (b.locked && b.kind === "asteroid" && b.parent < 0) {
			b.bound = true;
			count++;
			if (r < best) {
				best = r;
				nearest = b;
			}
			continue;
		}
		if (b.kind === "sun" && b.locked) {
			b.bound = true;
			count++;
			if (r < best) {
				best = r;
				nearest = b;
			}
			continue;
		}
		if (b.kind === "planet" && b.locked) {
			b.bound = true;
			count++;
			if (r < best) {
				best = r;
				nearest = b;
			}
			continue;
		}
		if (b.kind === "planet" && !b.locked) {
			const open = barrenName(b) ? canQuiet(sim) : canLife(sim);
			if (!open) {
				b.bound = false;
				continue;
			}
		}
		if (b.kind === "planet") b.bound = r < (was ? influence * 1.5 : influence * 1.28);
		else if (b.kind === "sun") {
			const reach = was ? influence * 1.45 : influence * 1.2;
			b.bound = starSeatOpen(sim, b) && r < reach;
		} else {
			const reach = was ? influence * 1.12 : influence;
			const scoop = rel < (b.comet ? 210 : 360);
			if (!was) b.bound = r < reach && (scoop || energy < -20);
			else b.bound = r < reach && (energy < 200 || rel < 420);
		}
		if (b.bound && !was) {
			const nx = dx / r;
			const tx = -(dy / r);
			const ty = nx;
			if (b.kind === "planet") {
				if (!claimLane(sim, b)) {
					b.bound = false;
					b.locked = false;
					b.captureLock = .45;
					continue;
				}
				const vC = circularSpeed(b.orbitR) * .9;
				b.vx = star.vx + tx * vC;
				b.vy = star.vy + ty * vC;
				b.locked = true;
				b.orbitAng = Math.atan2(dy, dx);
				b.orbitR = Math.max(star.radius + b.radius + 14, r);
				b.banner = 5;
				if (!(b.settled >= 0)) b.settled = sim.years;
				sim.score += 120;
				remember(sim, b.id);
			} else if (b.kind === "sun") {
				if (!starSeatOpen(sim, b)) {
					b.bound = false;
					b.locked = false;
					b.captureLock = .45;
					continue;
				}
				seatStar(sim, b);
				sim.score += 500;
				remember(sim, b.id);
			} else {
				const damp = .32;
				b.vx = star.vx + rvx * damp + tx * 36;
				b.vy = star.vy + rvy * damp + ty * 36;
				b.locked = true;
				b.parent = -1;
				b.comet = false;
				b.orbitAng = Math.atan2(dy, dx);
				b.orbitR = Math.max(star.radius + b.radius + 12, r);
				sim.score += 15;
				remember(sim, b.id);
			}
			b.flash = .35;
			ring(sim, b.x, b.y, b.kind === "planet" ? "#3cbfa0" : b.kind === "sun" ? "#fff6e4" : "#f0a202");
			events.push({
				type: "capture",
				kind: b.kind,
				name: b.name
			});
			if (b.kind === "planet") oneLine(sim, "one:gravity", "Gravity huh…", events);
		}
		if (b.bound) {
			count++;
			if (r < best) {
				best = r;
				nearest = b;
			}
		}
	}
	sim.captiveCount = count;
	const picked = sim.bodies.find((b) => b.id === sim.selectedId && !b.dead);
	if (picked && picked.kind !== "star" && !isPlayerSiege(picked)) {
		sim.releaseId = picked.id;
		sim.releaseKind = picked.kind;
	} else {
		sim.releaseId = -1;
		sim.releaseKind = null;
	}
}
function laneSpring(sim, b, dt) {
	if (b.lane < 0) return;
	const target = laneReach(sim, b.lane, b.radius);
	if (target === void 0) return;
	const star = starOf(sim);
	const dx = b.x - star.x;
	const dy = b.y - star.y;
	const r = hypot(dx, dy) || 1;
	const nx = dx / r;
	const ny = dy / r;
	const tx = -ny;
	const ty = nx;
	const rvx = b.vx - star.vx;
	const rvy = b.vy - star.vy;
	const vr = rvx * nx + rvy * ny;
	const vt = rvx * tx + rvy * ty;
	const desiredVr = Math.max(-36, Math.min(36, -(r - target) * .85));
	const vC = circularSpeed(target);
	const kR = 1 - Math.exp(-.85 * dt);
	const kT = 1 - Math.exp(-.45 * dt);
	b.vx += nx * (desiredVr - vr) * kR;
	b.vy += ny * (desiredVr - vr) * kR;
	b.vx += tx * (vC - vt) * kT;
	b.vy += ty * (vC - vt) * kT;
}
function spawnShip(sim, planet, phase) {
	const s = makeBody(sim, "ship", planet.x, planet.y);
	s.parent = planet.id;
	s.angle = phase;
	s.radius = 5.6;
	s.mass = .5;
	s.team = planet.team;
	const elite = planet.life >= 3 && (planet.team === 0 || planet.volatile);
	const apex = planet.life >= 4;
	const plate = planet.team === 0 ? 1 + .12 * (planet.fleet?.[0] ?? 0) : 1;
	s.hp = (apex ? 96 : elite ? 72 : 36) * plate;
	s.maxHp = s.hp;
	s.mark = planet.team === 1 ? Math.min(3, weaponTier(planet.life)) : weaponTier(planet.life);
	s.vx = planet.vx;
	s.vy = planet.vy;
	return s;
}
function spawnScout(sim, planet) {
	const s = spawnShip(sim, planet, rand(0, Math.PI * 2));
	s.look = 8;
	s.mark = 0;
	s.radius = 6.6;
	const plate = planet.team === 0 ? 1 + .12 * (planet.fleet?.[0] ?? 0) : 1;
	s.hp = 32 * plate;
	s.maxHp = s.hp;
	s.ttl = 0;
	s.team = planet.team;
	return s;
}
function spawnCelestial(sim, planet, phase) {
	const s = makeBody(sim, "ship", planet.x, planet.y);
	s.parent = planet.id;
	s.look = 17;
	s.team = 0;
	s.angle = phase;
	s.radius = 8.4;
	s.mass = .2;
	s.hp = 1e9;
	s.maxHp = 1e9;
	s.mark = 7;
	s.hue = Math.round((planet.id * 53 + phase * 47) % 360);
	s.vx = planet.vx;
	s.vy = planet.vy;
	return s;
}
function ensureCelestials(sim, planet, n = 3) {
	if (planet.dead) return;
	let have = 0;
	for (const s of sim.bodies) if (!s.dead && s.kind === "ship" && s.parent === planet.id && s.look === 17) have++;
	while (have < n) {
		spawnCelestial(sim, planet, have * 2.1);
		have++;
	}
}
function spawnUfoScout(sim, planet) {
	const s = spawnScout(sim, planet);
	s.look = 18;
	s.radius = 7.4;
	s.hue = 46;
	return s;
}
function ensureUfoScouts(sim, planet, n = 2) {
	if (planet.dead || planet.traitor) return;
	let have = 0;
	for (const s of sim.bodies) if (!s.dead && s.kind === "ship" && s.parent === planet.id && s.look === 18) have++;
	while (have < n) {
		spawnUfoScout(sim, planet);
		have++;
	}
}
function markLost(sim, planet) {
	if (!sim || !planet || planet.kind !== "planet") return;
	const name = String(planet.name || "").trim();
	if (name.length < 2) return;
	if (!sim.lostNames) sim.lostNames = [];
	const key = name.toLowerCase();
	if (sim.lostNames.some((n) => String(n).trim().toLowerCase() === key)) return;
	sim.lostNames.push(name);
	if (sim.lostNames.length > 64) sim.lostNames.shift();
}
function namedAfterLost(sim, label) {
	const key = String(label || "").trim().toLowerCase();
	if (key.length < 2 || !sim?.lostNames) return false;
	return sim.lostNames.some((n) => String(n).trim().toLowerCase() === key);
}
function rememberAsh(sim, planet) {
	if (!sim.ashes) sim.ashes = [];
	sim.ashes = sim.ashes.filter((a) => a.until > sim.time);
	sim.ashes.push({
		until: sim.time + 3,
		name: planet.name,
		life: planet.life,
		radius: planet.radius,
		mass: planet.mass,
		hue: planet.hue,
		look: planet.look,
		team: planet.team,
		gold: planet.gold,
		gems: planet.gems,
		he3: planet.he3,
		jewel: planet.jewel,
		affinity: planet.affinity,
		affinityLock: planet.affinityLock,
		bound: planet.bound,
		locked: planet.locked,
		orbitR: planet.orbitR,
		orbitAng: planet.orbitAng,
		x: planet.x,
		y: planet.y,
		volatile: planet.volatile
	});
	if (sim.ashes.length > 8) sim.ashes.shift();
}
function reformAsh(sim, ash) {
	const star = starOf(sim);
	const b = makeBody(sim, "planet", ash.x, ash.y);
	b.name = ash.name;
	b.life = ash.life;
	b.mark = Math.floor(ash.life);
	b.radius = ash.radius;
	b.mass = ash.mass;
	b.hue = ash.hue;
	b.look = ash.look;
	b.team = ash.team ?? 0;
	b.gold = ash.gold ?? 0;
	b.gems = ash.gems ?? 0;
	b.he3 = ash.he3 ?? 0;
	b.jewel = Boolean(ash.jewel);
	b.affinity = ash.affinity ?? 1;
	b.affinityLock = Boolean(ash.affinityLock);
	b.bound = Boolean(ash.bound);
	b.locked = Boolean(ash.locked);
	b.orbitR = ash.orbitR ?? 0;
	b.orbitAng = ash.orbitAng ?? 0;
	b.volatile = Boolean(ash.volatile);
	b.hp = 80 + b.radius * 1.5;
	b.maxHp = b.hp;
	b.shipsOn = b.life >= 1;
	b.spin = worldSpin(b.name, b.look);
	if (b.bound && b.orbitR > 40) {
		b.x = star.x + Math.cos(b.orbitAng) * b.orbitR;
		b.y = star.y + Math.sin(b.orbitAng) * b.orbitR;
	}
	b.vx = star.vx;
	b.vy = star.vy;
	ash.until = 0;
	ring(sim, b.x, b.y, "#ffe08a");
	burst(sim, b.x, b.y, "#fff6e4", 18, 90);
	return b;
}
function mercyTarget(sim, being) {
	if (!sim.ashes) sim.ashes = [];
	for (const ash of sim.ashes) {
		if (ash.until >= sim.time) return { kind: "ash", ash };
	}
	let best = null;
	let bestS = Infinity;
	for (const b of sim.bodies) {
		if (b.dead || b === being || b.look === 17) continue;
		let rank = -1;
		if (b.kind === "hole") rank = 0;
		else if (b.look === 16 || (b.kind === "siege" && b.team === 1)) rank = 1;
		else if (b.kind === "raider") rank = 2;
		else if (b.kind === "ship" && b.team === 1) rank = 3;
		else if (b.kind === "planet" && b.team === 1) rank = 4;
		if (rank < 0) continue;
		const d = hypot(b.x - being.x, b.y - being.y);
		const score = rank * 100000 + d;
		if (score < bestS) {
			bestS = score;
			best = b;
		}
	}
	return best ? { kind: "foe", body: best } : null;
}
function blinkBeing(b, x, y, vx, vy) {
	b.x = x;
	b.y = y;
	b.px = x;
	b.py = y;
	b.vx = vx;
	b.vy = vy;
	b.flash = .28;
}
function fireMercy(sim, from, target, events) {
	const dx = target.x - from.x;
	const dy = target.y - from.y;
	const len = hypot(dx, dy) || 1;
	const nx = dx / len;
	const ny = dy / len;
	const end = Math.min(len, 1700);
	const beam = makeBody(sim, "beam", from.x, from.y);
	beam.vx = from.x + nx * end;
	beam.vy = from.y + ny * end;
	beam.team = 0;
	beam.ttl = .32;
	beam.parent = from.id;
	beam.radius = 1.1;
	beam.look = 7;
	beam.hue = from.hue;
	if (target.kind === "hole") {
		for (const s of sim.bodies) if (!s.dead && s.kind === "ship" && s.parent === target.id) kill(s);
		burst(sim, target.x, target.y, "#d6c6ff", 18, 110);
		ring(sim, target.x, target.y, "#ffe08a");
		kill(target);
	} else if (target.kind === "planet") {
		shatterPlanet(sim, target, events, false);
	} else {
		burst(sim, target.x, target.y, "#efe6ff", 12, 80);
		kill(target);
	}
	events.push({ type: "shot", heavy: true });
}
function guideCelestial(sim, b, dt, events) {
	const star = starOf(sim);
	const home = sim.bodies.find((p) => p.id === b.parent && !p.dead && p.kind === "planet") ?? null;
	const job = mercyTarget(sim, b);
	if (job && job.kind === "ash") {
		const ash = job.ash;
		if (ash.until < sim.time) return;
		const d = hypot(ash.x - b.x, ash.y - b.y);
		if (d > 200) blinkBeing(b, ash.x + rand(-24, 24), ash.y + rand(-24, 24), star.vx, star.vy);
		else reformAsh(sim, ash);
		return;
	}
	if (job && job.body && !job.body.dead) {
		const foe = job.body;
		const d = hypot(foe.x - b.x, foe.y - b.y) || 1;
		if (d > 820) {
			const ang = Math.atan2(foe.y - b.y, foe.x - b.x);
			blinkBeing(b, foe.x - Math.cos(ang) * 150, foe.y - Math.sin(ang) * 150, foe.vx, foe.vy);
		} else {
			const k = 1 - Math.exp(-9 * dt);
			const speed = 2100;
			b.vx += (foe.vx + (foe.x - b.x) / d * speed - b.vx) * k;
			b.vy += (foe.vy + (foe.y - b.y) / d * speed - b.vy) * k;
			b.x += b.vx * dt;
			b.y += b.vy * dt;
		}
		if (b.cool <= 0 && hypot(foe.x - b.x, foe.y - b.y) < 1200) {
			fireMercy(sim, b, foe, events);
			b.cool = .62;
		}
		return;
	}
	const hub = home || star;
	b.angle += dt * 1.6;
	const R = (hub.radius || 30) + 52;
	const tx = hub.x + Math.cos(b.angle) * R;
	const ty = hub.y + Math.sin(b.angle) * R;
	const dx = tx - b.x;
	const dy = ty - b.y;
	const d = hypot(dx, dy) || 1;
	if (d > 1200) blinkBeing(b, tx, ty, hub.vx, hub.vy);
	else {
		const k = 1 - Math.exp(-7 * dt);
		b.vx += (hub.vx + dx / d * 980 - b.vx) * k;
		b.vy += (hub.vy + dy / d * 980 - b.vy) * k;
		b.x += b.vx * dt;
		b.y += b.vy * dt;
	}
}
function ensureScouts(sim, planet, n = 2, force = false) {
	if (planet.dead || planet.traitor) return;
	if (!force && planet.life < 2) return;
	let have = 0;
	for (const s of sim.bodies) if (!s.dead && s.kind === "ship" && s.parent === planet.id && s.look === 8) have++;
	while (have < n) {
		spawnScout(sim, planet);
		have++;
	}
}
function tugBeam(sim, from, to, green = false) {
	const look = green ? 4 : 1;
	let beam = null;
	for (const b of sim.bodies) {
		if (!b.dead && b.kind === "beam" && b.look === look && b.parent === from.id) {
			beam = b;
			break;
		}
	}
	if (!beam) {
		beam = makeBody(sim, "beam", from.x, from.y);
		beam.look = look;
		beam.parent = from.id;
		beam.team = from.team;
		beam.radius = 1.6;
	}
	beam.x = from.x;
	beam.y = from.y;
	beam.vx = to.x;
	beam.vy = to.y;
	beam.ttl = .16;
}
function feedWorld(sim, home, mass, icy, mult = 1) {
	if (!home || home.dead || home.kind !== "planet" || home.traitor || home.team !== 0) return false;
	const ice = icy ? 1.4 : 1;
	const empathy = empathyField(sim) ? 2 : 1;
	let gain = Math.sqrt(Math.max(.5, mass)) * 80 * ice * mult * empathy / tierDuration(Math.max(0, home.life));
	const open = (p) => !p.dead && p.kind === "planet" && p.team === 0 && p.bound && p.locked && !p.traitor && p.parent !== -4 && p.life < lifeCeiling(sim, p);
	let poured = false;
	if (open(home)) {
		const room = lifeCeiling(sim, home) - home.life;
		const take = Math.min(room, gain);
		home.life += take;
		gain -= take;
		poured = take > 0;
	}
	if (gain > 8e-4) {
		const others = [];
		for (const p of sim.bodies) if (p !== home && open(p)) others.push(p);
		if (others.length) {
			const share = gain / others.length;
			for (const p of others) {
				p.life = Math.min(lifeCeiling(sim, p), p.life + share);
				poured = true;
			}
		}
	}
	if (!poured) return false;
	burst(sim, home.x, home.y, icy ? "#9fd7e8" : "#f7f5f2", 8, 64);
	ring(sim, home.x, home.y, "#e6b325");
	sim.score += Math.round(12 + mass * 4);
	return true;
}
function claimCargo(sim, scout, cargo, home) {
	cargo.locked = false;
	cargo.bound = false;
	cargo.lane = -1;
	cargo.parent = -1;
	cargo.captureLock = .6;
	cargo.sinking = false;
	scout.ttl = cargo.id;
	if (isOreWorld(cargo)) {
		scout.lane = 1;
		return;
	}
	if (cargo.kind === "planet" || cargo.kind === "sun") {
		scout.lane = 3;
		return;
	}
	const room = home && !home.traitor && home.locked && home.team === 0 && moonCount(sim, home.id) < 3;
	scout.lane = room && Math.random() < .3 ? 2 : 1;
}
function orbitOpen(sim) {
	return canLife(sim);
}
function sunOpen(sim) {
	return canQuiet(sim);
}
function claimedByScout(sim, scout, id) {
	return sim.bodies.some((s) => s !== scout && !s.dead && s.kind === "ship" && s.look === 8 && s.ttl === id);
}
function haulNeed(kind) {
	return kind === "sun" ? 5 : 2;
}
function haulCount(sim, id) {
	let n = 0;
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.look !== 8 || s.team !== 0 || s.traitor || s.lane !== 3 || s.ttl !== id) continue;
		n++;
	}
	return n;
}
function haulLead(sim, id) {
	let lead = 0;
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.look !== 8 || s.lane !== 3 || s.ttl !== id) continue;
		if (!lead || s.id < lead) lead = s.id;
	}
	return lead;
}
function scoutCanHaul(sim, scout) {
	const home = sim.bodies.find((p) => p.id === scout.parent && !p.dead && p.kind === "planet" && p.team === 0 && !p.traitor);
	return Boolean(home && home.life >= 3);
}
function scoutTarget(sim, scout) {
	const gift = looseGift(sim, scout);
	if (gift) return gift;
	const home = sim.bodies.find((p) => p.id === scout.parent && !p.dead && p.kind === "planet" && p.team === 0 && !p.traitor);
	const elite = Boolean(home && home.life >= 3);
	let joining = null;
	let joinD = 9800;
	let world = null;
	let worldD = 9800;
	if (elite) {
		const lanes = orbitOpen(sim);
		const suns = sunOpen(sim);
		for (const b of sim.bodies) {
			if (b.dead || b.sinking || b.bound || b.locked || b.parent === -4 || b.traitor) continue;
			if (b.kind === "planet") {
				if (!(barrenName(b) ? suns : lanes) || b.team !== 0) continue;
			} else if (b.kind === "sun") {
				if (b.look === 11) continue;
				if (!suns && !b.prize) continue;
			} else continue;
			const have = haulCount(sim, b.id);
			if (have >= haulNeed(b.kind)) continue;
			const d = hypot(b.x - scout.x, b.y - scout.y);
			if (have > 0 && d < joinD) {
				joinD = d;
				joining = b;
			} else if (have === 0 && d < worldD) {
				worldD = d;
				world = b;
			}
		}
	}
	if (joining) return joining;
	if (world) return world;
	let rock = null;
	let rockD = 6800;
	for (const b of sim.bodies) {
		if (b.dead || b.sinking || b.kind !== "asteroid" || b.comet) continue;
		if (isOreWorld(b)) continue;
		if (b.bound || b.locked || b.parent >= 0) continue;
		if (claimedByScout(sim, scout, b.id)) continue;
		const d = hypot(b.x - scout.x, b.y - scout.y);
		const rich = b.gold > .05 ? .82 : 1;
		if (d < 6800 && d * rich < rockD) {
			rockD = d * rich;
			rock = b;
		}
	}
	return rock;
}
function settleScoutWorld(sim, body, events) {
	const star = starOf(sim);
	const dx = body.x - star.x;
	const dy = body.y - star.y;
	const r = hypot(dx, dy) || 1;
	const ang = Math.atan2(dy, dx);
	if (body.kind === "planet") {
		if (!claimLane(sim, body)) return false;
		const laneR = body.orbitR;
		body.x = star.x + Math.cos(ang) * laneR;
		body.y = star.y + Math.sin(ang) * laneR;
		body.orbitAng = ang;
		body.orbitR = laneR;
		const tx = -Math.sin(ang);
		const ty = Math.cos(ang);
		const vC = circularSpeed(laneR) * .9;
		body.vx = star.vx + tx * vC;
		body.vy = star.vy + ty * vC;
		body.team = 0;
		body.banner = 5;
		sim.score += 120;
	} else if (body.kind === "sun") {
		if (body.look === 11 || !starSeatOpen(sim, body)) return false;
		seatStar(sim, body);
		sim.score += 500;
	} else return false;
	body.locked = true;
	body.bound = true;
	body.parent = -1;
	body.captureLock = 0;
	body.sinking = false;
	body.flash = .35;
	remember(sim, body.id);
	ring(sim, body.x, body.y, body.kind === "planet" ? "#3cbfa0" : "#fff6e4");
	events.push({
		type: "capture",
		kind: body.kind,
		name: body.name
	});
	if (body.kind === "planet") oneLine(sim, "one:gravity", "Gravity huh…", events);
	return true;
}
function scoutAlert(sim, scout, events) {
	let best = null;
	let bestD = 1600;
	for (const r of sim.bodies) {
		if (r.dead || r === scout) continue;
		const hostile = r.kind === "rival" || r.kind === "raider" || r.look === 16 || (r.team === 1 && (r.kind === "ship" || r.kind === "planet" || r.kind === "siege"));
		if (!hostile) continue;
		const d = hypot(r.x - scout.x, r.y - scout.y);
		if (d < bestD) {
			bestD = d;
			best = r;
		}
	}
	if (!best) return;
	let host = best;
	if (best.kind === "ship" || best.kind === "planet" || best.kind === "siege") {
		const home = sim.bodies.find((b) => b.id === best.parent && !b.dead);
		if (home && home.kind === "rival") host = home;
		else if (home && home.kind === "planet") {
			const sun = sim.bodies.find((b) => b.id === home.parent && !b.dead && b.kind === "rival");
			host = sun || home;
		} else if (home && home.kind === "hole") host = best;
	}
	sim.enemySeen = Math.max(sim.enemySeen || 0, 12);
	if ((sim.radioUntil || 0) <= sim.time) {
		sim.radioId = scout.id;
		sim.radioUntil = sim.time + 1.7;
	}
	if (sim.alertId === host.id) return;
	sim.alertId = host.id;
	events.push({
		type: "alert",
		name: host.name || "enemy ships"
	});
}
function alertTarget(sim) {
	if (!sim.alertId) return null;
	const mark = sim.bodies.find((b) => b.id === sim.alertId && !b.dead && (b.kind === "rival" || b.kind === "hole" && b.look === 16 || b.kind === "ship" && b.team === 1 || b.kind === "planet" && b.team === 1));
	if (!mark) {
		sim.alertId = 0;
		return null;
	}
	return mark;
}
function guideWormhole(sim, scout, home, dt, events) {
	const star = starOf(sim);
	if (scout.mark !== 7) {
		scout.mark = 7;
		if (scout.lifeStun <= 0) scout.lifeStun = 4 + scout.id % 4 * 5;
	}
	if (scout.worm > 0) scout.lifeStun -= dt;
	if (scout.worm === 0) {
		if (scout.ttl > 0) return false;
		if (scout.lifeStun > 0) {
			scout.lifeStun -= dt;
			return false;
		}
		scout.worm = 1;
		scout.lifeStun = 1.05;
		scout.anchorX = scout.x;
		scout.anchorY = scout.y;
		openHole(sim, scout.x, scout.y, 280);
		return true;
	}
	if (scout.worm === 1) {
		const k = 1 - Math.exp(-8 * dt);
		scout.vx += ((scout.anchorX - scout.x) * 6 - scout.vx) * k;
		scout.vy += ((scout.anchorY - scout.y) * 6 - scout.vy) * k;
		scout.x += scout.vx * dt;
		scout.y += scout.vy * dt;
		if (scout.lifeStun <= 0) {
			scout.worm = 2;
			scout.grace = 2.8;
			scout.lifeStun = 2.2;
			scout.ttl = 0;
			scout.lane = -1;
			scout.x = home.x;
			scout.y = home.y;
			scout.vx = home.vx;
			scout.vy = home.vy;
		}
		return true;
	}
	if (scout.worm === 2) {
		scout.grace = Math.max(scout.grace, .2);
		scout.x = home.x;
		scout.y = home.y;
		scout.vx = home.vx;
		scout.vy = home.vy;
		if (scout.lifeStun <= 0) {
			const ang = rand(0, Math.PI * 2);
			const dist = star.radius + 78;
			scout.x = star.x + Math.cos(ang) * dist;
			scout.y = star.y + Math.sin(ang) * dist;
			scout.px = scout.x;
			scout.py = scout.y;
			scout.vx = star.vx;
			scout.vy = star.vy;
			scout.grace = 0;
			scout.worm = 3;
			scout.lifeStun = .8;
			openHole(sim, scout.x, scout.y, 168);
			const rock = spawnAsteroid(sim, scout.x, scout.y, star.vx, star.vy, true);
			rock.mass = 26;
			rock.radius = 16;
			if (feedWorld(sim, home, rock.mass, true, 2.4)) events.push({ type: "haul" });
			kill(rock);
			sim.integrity = Math.min(sim.maxIntegrity, sim.integrity + 6);
			sim.score += 280;
		}
		return true;
	}
	if (scout.lifeStun <= 0) {
		scout.worm = 0;
		scout.lifeStun = 28;
		scout.lane = -1;
	}
	return true;
}
function escortExile(ship, home, dt) {
	ship.grace = 0;
	ship.traitor = false;
	ship.angle += dt * .7;
	const orbit = home.radius + 26;
	const tx = home.x + Math.cos(ship.angle) * orbit;
	const ty = home.y + Math.sin(ship.angle) * orbit;
	const k = 1 - Math.exp(-5 * dt);
	ship.vx += (home.vx + (tx - ship.x) * 3 - ship.vx) * k;
	ship.vy += (home.vy + (ty - ship.y) * 3 - ship.vy) * k;
	ship.x += ship.vx * dt;
	ship.y += ship.vy * dt;
}
function guideApexHaul(sim, ship, home, dt, events) {
	if (ship.captureLock > 0) {
		ship.captureLock -= dt;
		return false;
	}
	const star = starOf(sim);
	const ang = rand(0, Math.PI * 2);
	const dist = rand(4800, 9200);
	openHole(sim, ship.x, ship.y, 196);
	openHole(sim, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist, 42);
	const back = rand(0, Math.PI * 2);
	ship.x = home.x + Math.cos(back) * (home.radius + 30);
	ship.y = home.y + Math.sin(back) * (home.radius + 30);
	ship.vx = home.vx;
	ship.vy = home.vy;
	ship.px = ship.x;
	ship.py = ship.y;
	openHole(sim, ship.x, ship.y, 168);
	gainMass(sim, 5, events);
	sim.integrity = Math.min(sim.maxIntegrity, sim.integrity + 6);
	feedWorld(sim, home, 16, false, 1.5);
	if (moonCount(sim, home.id) < 3) {
		const rock = spawnAsteroid(sim, home.x, home.y, home.vx, home.vy, Math.random() < .5);
		rock.mass = 3.2;
		lockMoon(sim, home, rock);
	}
	events.push({ type: "haul" });
	ship.captureLock = 16 + ship.id % 6;
	return true;
}
function ascendSystem(sim, events) {
	if (sim.ascended) return;
	sim.ascended = true;
	for (const p of sim.bodies) {
		if (p.dead || p.kind !== "planet" || p.team !== 0 || !p.bound || !p.locked || p.parent === -4) continue;
		const was = p.mark >= 5 && p.life >= 5;
		p.life = 5;
		p.mark = 5;
		if (!was) events.push({
			type: "life",
			stage: 5,
			name: p.name
		});
		ensureHomeSaucer(sim, p);
	}
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.team !== 0 || s.traitor) continue;
		const home = sim.bodies.find((p) => p.id === s.parent && p.kind === "planet" && p.life >= 5);
		if (!home) continue;
		s.mark = 5;
		if (s.mass < 2) {
			s.radius *= 2;
			s.mass = 2;
		}
	}
	ring(sim, starOf(sim).x, starOf(sim).y, "#fff6e4");
}
function affinityHome(sim, body) {
	if (!body) return null;
	if (body.kind === "planet") return body;
	return sim.bodies.find((p) => p.id === body.parent && p.kind === "planet") ?? null;
}
function punchOf(sim, body) {
	const home = affinityHome(sim, body);
	let punch = 1;
	if (home && home.team === 0 && home.affinity === 0 && home.life >= 1) punch *= 1.15;
	if (home && home.team === 0) punch *= 1 + .12 * (home.fleet?.[1] ?? 0);
	return punch;
}
function guardOf(sim, body) {
	const home = affinityHome(sim, body);
	if (!home || home.team !== 0) return 1;
	let guard = 1;
	if (home.affinity === 2 && home.life >= 1) guard *= 1.15;
	if (home.affinity === 3 && home.life >= 1) guard *= body.kind === "planet" ? 0.55 : 0.75;
	if (body.kind === "planet") guard *= 1 + .12 * (home.ranks?.[1] ?? 0);
	if (body.kind === "ship") guard *= 1 + .12 * (home.fleet?.[0] ?? 0);
	return guard;
}
function conquestTarget(sim, scout) {
	let best = null;
	let bestD = 9800;
	for (const b of sim.bodies) {
		if (b.dead || b === scout) continue;
		if (!(b.kind === "rival" || b.kind === "planet" && b.team === 1)) continue;
		const d = hypot(b.x - scout.x, b.y - scout.y);
		if (d < bestD) {
			bestD = d;
			best = b;
		}
	}
	return best;
}
function tradeTarget(sim, scout, home) {
	let best = null;
	let bestD = 8600;
	for (const b of sim.bodies) {
		if (b.dead || b === home || b.kind !== "planet" || b.team !== 0 || b.bound) continue;
		const d = hypot(b.x - scout.x, b.y - scout.y);
		if (d < bestD) {
			bestD = d;
			best = b;
		}
	}
	return best;
}
function payTrade(sim, home, friend, events) {
	const stars = Math.max(1, Math.floor(home.life));
	const gold = (6 + friend.mass * 0.35) * stars;
	const gems = (900000 + friend.mass * 28000) * stars;
	const he3 = (2500000 + friend.mass * 60000) * stars;
	sim.gold += gold;
	sim.gems += gems;
	sim.he3 += he3;
	emitOre(events, [
		{ kind: "gold", amount: gold },
		{ kind: "gem", amount: gems },
		{ kind: "he3", amount: he3 }
	], friend.x, friend.y);
}
function steerScout(sim, scout, dt, tx, ty, speed) {
	const star = starOf(sim);
	const dx = tx - scout.x;
	const dy = ty - scout.y;
	const d = hypot(dx, dy) || 1;
	const k = 1 - Math.exp(-4.2 * dt);
	scout.vx += (star.vx + dx / d * speed - scout.vx) * k;
	scout.vy += (star.vy + dy / d * speed - scout.vy) * k;
	scout.x += scout.vx * dt;
	scout.y += scout.vy * dt;
	return d;
}
export function setAffinity(sim, id, affinity) {
	const b = sim.bodies.find((p) => p.id === id && !p.dead && p.kind === "planet" && p.team === 0);
	const pick = Math.floor(Number(affinity));
	if (!b || b.affinityLock || Math.floor(b.life) < 1 || Math.floor(b.life) >= 4) return false;
	if (pick < 0 || pick > 3) return false;
	b.affinity = pick;
	return true;
}
export const STAR_UPS = [
	{ name: "Hull", blurb: "The star soaks more damage.", slot: 0 },
	{ name: "Gravity well", blurb: "The capture field reaches farther.", slot: 1 },
	{ name: "Drive", blurb: "The star moves faster.", slot: 2 },
	{ name: "Appetite", blurb: "Swallowed bodies add more mass.", slot: 4 }
];
export const WORLD_UPS = [
	{ name: "Growth", blurb: "This world levels faster." },
	{ name: "Crust", blurb: "The world takes less damage." },
	{ name: "Moons", blurb: "Each moon speeds leveling more." },
	{ name: "Bounty", blurb: "Deposits on this world grow richer." },
	{ name: "Beacon", blurb: "Visiting ships raise the world faster." }
];
export const SHIP_UPS = [
	{ name: "Armor", blurb: "Ships from this world have more health." },
	{ name: "Guns", blurb: "Their weapons hit harder." },
	{ name: "Engines", blurb: "Attack ships move faster." },
	{ name: "Hold", blurb: "Scouts carry more from each visit." },
	{ name: "Wings", blurb: "Scouts fly faster." }
];
const UP_MAX = 5;
const UP_WEIGHT = { gold: 1, he3: .7, gem: .49 };
const UP_BASE = { gold: 27, he3: 570000, gem: 21 };
function upStep(rank) {
	return Math.pow(1.85, Math.max(0, rank));
}
function rankToll(rank) {
	if (rank >= 4) return 3;
	if (rank === 3) return 2;
	return 1;
}
export function quoteUpgrade(track, rank, index = 0) {
	const step = upStep(rank) * rankToll(rank);
	if (track === "star") return { gold: Math.round(UP_BASE.gold * UP_WEIGHT.gold * step), gems: 0, he3: 0 };
	if (track === "ship") {
		if (index === 1 || index === 2 || index === 4) return { gold: Math.round(UP_BASE.gold * 1.35 * step), gems: 0, he3: 0 };
		return { gold: 0, gems: 0, he3: Math.round(UP_BASE.he3 * UP_WEIGHT.he3 * step) };
	}
	return { gold: 0, gems: Math.round(UP_BASE.gem * UP_WEIGHT.gem * step * 10) / 10, he3: 0 };
}
export function thanastraQuote() {
	const step = upStep(6) * 2.4;
	return {
		gold: Math.round(UP_BASE.gold * UP_WEIGHT.gold * step),
		gems: Math.round(UP_BASE.gem * UP_WEIGHT.gem * step * 10) / 10,
		he3: Math.round(UP_BASE.he3 * UP_WEIGHT.he3 * step)
	};
}
function payQuote(sim, cost) {
	if (sim.gold + 1e-6 < cost.gold || sim.gems + 1e-6 < cost.gems || sim.he3 + 1e-6 < cost.he3) return false;
	sim.gold -= cost.gold;
	sim.gems -= cost.gems;
	sim.he3 -= cost.he3;
	return true;
}
export function starManaCost(stars) {
	const n = Math.max(0, Math.min(6, Math.floor(Number(stars) || 0)));
	const cost = 10 * Math.pow(10, n);
	return n === 1 || n === 2 ? cost * 2 : cost;
}
export function mintMana(sim, gold) {
	if (!sim || sim.ending || sim.over) return 0;
	const spend = Math.floor(Number(gold) / 10) * 10;
	if (spend < 10 || sim.gold + 1e-6 < spend) return 0;
	sim.gold -= spend;
	sim.mana = (sim.mana || 0) + spend / 10;
	return spend / 10;
}
function worldHere(sim, place) {
	const name = String(place || "");
	if (!name) return null;
	return sim.bodies.find((b) => b.kind === "planet" && !b.dead && b.name === name) || null;
}
function nudgeLife(body, sim, amount) {
	if (!body || !(amount > 0)) return;
	const cap = lifeCeiling(sim, body);
	if (body.life >= cap) return;
	body.life = Math.min(cap, body.life + amount);
}
export function depositGold(sim, place, gold) {
	if (!sim || sim.ending || sim.over) return null;
	const spend = Math.floor(Number(gold) / 10) * 10;
	if (spend < 10 || sim.gold + 1e-6 < spend) return null;
	const body = worldHere(sim, place);
	if (!body || body.team !== 0) return null;
	sim.gold -= spend;
	body.bank = (Number(body.bank) || 0) + spend;
	const rep = spend / 8000;
	shiftProminence(sim, rep, body);
	nudgeLife(body, sim, spend / 50000);
	return { gold: spend, rep };
}
export function buyPlanetMana(sim, place, gold) {
	if (!sim || sim.ending || sim.over) return null;
	const spend = Math.floor(Number(gold) / 10) * 10;
	if (spend < 10 || sim.gold + 1e-6 < spend) return null;
	sim.gold -= spend;
	const mana = spend / 10;
	sim.mana = (sim.mana || 0) + mana;
	nudgeLife(worldHere(sim, place), sim, spend / 140000);
	return { gold: spend, mana };
}
export const ONE_UPS = ["Flight Speed", "Energy", "Charge Speed", "Defense", "Melee", "Health"];
export function oneRanksOf(sim) {
	const raw = sim && sim.one;
	return [0, 1, 2, 3, 4, 5].map((i) => Math.max(0, Math.min(3, Math.floor(Number(raw && raw[i]) || 0))));
}
export function oneManaCost(rank) {
	const n = Math.max(0, Math.min(2, Math.floor(Number(rank) || 0)));
	return 100 * Math.pow(10, n);
}
export function focusRankOf(sim) {
	return Math.max(0, Math.min(3, Math.floor(Number(sim && sim.focus) || 0)));
}
export function medCapOf(sim) {
	return 2160 + focusRankOf(sim) * 2160;
}
export function buyFocus(sim) {
	if (!sim) return false;
	const rank = focusRankOf(sim);
	if (rank >= 3) return false;
	const cost = oneManaCost(rank);
	if ((sim.mana || 0) + 1e-6 < cost) return false;
	sim.mana -= cost;
	sim.focus = rank + 1;
	return true;
}
export function buyOne(sim, index) {
	if (!sim || index < 0 || index > 5) return false;
	if (!Array.isArray(sim.one) || sim.one.length < 6) sim.one = [0, 0, 0, 0, 0, 0];
	const rank = Math.max(0, Math.min(3, Math.floor(Number(sim.one[index]) || 0)));
	if (rank >= 3) return false;
	const cost = oneManaCost(rank);
	if ((sim.mana || 0) + 1e-6 < cost) return false;
	sim.mana -= cost;
	sim.one[index] = rank + 1;
	return true;
}
export function fillConsciousness(sim, id) {
	const b = sim.bodies.find((p) => p.id === id && !p.dead && p.kind === "planet" && p.team === 0);
	if (!b) return false;
	const stars = Math.floor(b.life);
	if (stars >= 7) return false;
	const cost = starManaCost(stars);
	if ((sim.mana || 0) + 1e-6 < cost) return false;
	sim.mana -= cost;
	shiftProminence(sim, 0.16, b);
	const stage = stars + 1;
	b.life = stage;
	b.mark = stage;
	sim.score += 150 * stage;
	b.gold *= 1 + stage * .18;
	if (b.jewel) b.gems *= 1 + stage * .22;
	if (b.he3 > 0) b.he3 *= 1 + stage * .18;
	if (stage === 5) ascendSystem(sim, []);
	if (stage === 7) {
		b.affinityLock = true;
		if (b.affinity === 0) b.affinity = 1;
	}
	if (stage >= 4 && b.name === "Earth" && b.ttl > 0) {
		const foe = sim.bodies.find((p) => p.id === b.ttl && p.kind === "planet");
		if (foe && foe.ttl === b.id) foe.ttl = 0;
		b.ttl = 0;
	}
	if (stage >= 4 && !b.affinityLock) {
		b.affinityLock = true;
		if (b.affinity !== 3) b.affinity = b.name === "Nibiru" ? 0 : b.name === "Earth" ? 1 : Math.floor(Math.random() * 3);
	}
	return true;
}
export function buyUpgrade(sim, id, track, index) {
	const body = sim.bodies.find((b) => b.id === id && !b.dead);
	if (!body || index < 0 || index > 4) return false;
	if (track === "star" && (body.kind !== "star" || index === 3)) return false;
	if (track !== "star" && (body.kind !== "planet" || body.team !== 0)) return false;
	const bag = track === "ship" ? body.fleet : body.ranks;
	const rank = bag[index] ?? 0;
	if (rank >= UP_MAX) return false;
	if (!payQuote(sim, quoteUpgrade(track, rank, index))) return false;
	bag[index] = rank + 1;
	if (track === "star" && index === 0) {
		const next = 100 * (1 + .15 * bag[0]);
		const gain = next - sim.maxIntegrity;
		sim.maxIntegrity = next;
		sim.integrity = Math.min(sim.maxIntegrity, sim.integrity + Math.max(0, gain));
	}
	if (track === "world" && index === 3) {
		body.gold *= 1.3;
		body.gems *= 1.3;
		body.he3 *= 1.3;
	}
	if (track === "ship" && index === 0) {
		for (const s of sim.bodies) {
			if (s.dead || s.kind !== "ship" || s.parent !== body.id) continue;
			s.maxHp *= 1.12;
			s.hp = Math.min(s.maxHp, s.hp + s.maxHp * .12);
		}
	}
	return true;
}
export function flourishBody(sim, id) {
	const body = sim.bodies.find((b) => b.id === id && !b.dead);
	const host = body || starOf(sim);
	if (!host) return;
	ring(sim, host.x, host.y, "#ffe7a8");
	ring(sim, host.x, host.y, "#f0a202");
	burst(sim, host.x, host.y, "#fff6d2", 22, 120);
	burst(sim, host.x, host.y, "#f0a202", 12, 70);
}
export function buyThanastra(sim) {
	if (sim.ending || sim.over) return false;
	const existing = sim.bodies.find((b) => !b.dead && b.kind === "siege" && b.team === 0);
	if (sim.forged && existing && existing.life >= 1) return false;
	if (!payQuote(sim, thanastraQuote())) return false;
	sim.forged = true;
	const siege = existing ?? spawnSiege(sim);
	siege.life = 1;
	siege.mark = 1;
	siege.radius = 58;
	siege.cool = 0;
	return true;
}
const FAR_WORLDS = ["Kite", "Mote", "Cinder", "Pebble", "Drift", "Halo", "Ember", "Wisp", "Lumen", "Shard"];
const FAR_SUNS = ["Spark", "Glim", "Wick", "Emberling", "Cinderstar"];
function chorusBusy(sim, homeId, self) {
	for (const s of sim.bodies) {
		if (s.dead || s === self || s.kind !== "ship" || s.look !== 8 || s.parent !== homeId) continue;
		if (s.worm >= 8 && s.worm <= 11) return true;
	}
	return false;
}
function chorusPrize(sim, scout) {
	const ang = rand(0, Math.PI * 2);
	const x = scout.x + Math.cos(ang) * 46;
	const y = scout.y + Math.sin(ang) * 46;
	if (Math.random() < .42) {
		const b = makeBody(sim, "sun", x, y);
		b.name = FAR_SUNS[Math.floor(Math.random() * FAR_SUNS.length)];
		b.radius = rand(12, 20);
		b.mass = rand(10, 22);
		b.look = 0;
		b.mark = 8;
		b.gold = b.mass * .45 * rand(.8, 1.3);
		b.he3 = b.mass * 2.4e4 * rand(.8, 1.3);
		b.hp = 40;
		b.maxHp = 40;
		b.captureLock = 3;
		return b;
	}
	const spec = WORLDS[Math.floor(Math.random() * WORLDS.length)];
	const b = makeBody(sim, "planet", x, y);
	b.name = FAR_WORLDS[Math.floor(Math.random() * FAR_WORLDS.length)];
	b.radius = rand(8, 16);
	b.mass = rand(6, 16);
	b.hue = spec.hue;
	b.look = spec.look;
	b.life = 0;
	b.team = 0;
	b.mark = 8;
	b.gold = b.mass * .4 * rand(.8, 1.4);
	if (Math.random() < .35) b.gems = b.mass * 500;
	b.he3 = b.mass * 3.2e4 * rand(.8, 1.3);
	b.hp = 60;
	b.maxHp = 60;
	b.spin = worldSpin(b.name, b.look);
	b.captureLock = 3;
	return b;
}
function chorusFind(sim, scout) {
	let best = null;
	let bestD = 4200;
	for (const b of sim.bodies) {
		if (b.dead || b.sinking || b.bound || b.locked || b.parent >= 0 || b.mark === 8) continue;
		if (b.kind === "planet") {
			if (b.team === 1 || b.life >= 1) continue;
		} else if (b.kind === "sun") {
			if (b.look === 9 || b.look === 11 || b.radius > 28) continue;
		} else continue;
		const d = hypot(b.x - scout.x, b.y - scout.y);
		if (d < bestD) {
			bestD = d;
			best = b;
		}
	}
	return best || chorusPrize(sim, scout);
}
function dropChorus(scout) {
	scout.ttl = 0;
	scout.lane = -1;
	scout.worm = 0;
}
function guideChorus(sim, scout, home, dt, events) {
	const star = starOf(sim);
	if (scout.worm < 8) {
		if (scout.cool > 0 || scout.ttl > 0 || chorusBusy(sim, home.id, scout)) return false;
		scout.worm = 8;
		scout.lifeStun = .55;
		scout.lane = -1;
		openHole(sim, scout.x, scout.y, 188);
		return true;
	}
	scout.lifeStun -= dt;
	if (scout.worm === 8) {
		if (scout.lifeStun > 0) return true;
		const ang = rand(0, Math.PI * 2);
		const dist = rand(16000, 24000);
		const x = star.x + Math.cos(ang) * dist;
		const y = star.y + Math.sin(ang) * dist;
		blinkBeing(scout, x, y, 0, 0);
		openHole(sim, x, y, 200);
		scout.worm = 9;
		scout.lifeStun = .9;
		return true;
	}
	let cargo = sim.bodies.find((b) => b.id === scout.ttl && !b.dead && !b.sinking && (b.kind === "planet" || b.kind === "sun"));
	if (scout.worm === 9) {
		if (scout.lifeStun > 0) return true;
		if (!cargo) {
			cargo = chorusFind(sim, scout);
			scout.ttl = cargo.id;
			scout.lane = 3;
			cargo.bound = false;
			cargo.locked = false;
			cargo.parent = -1;
			cargo.captureLock = 3;
		}
		tugBeam(sim, scout, cargo, true);
		const hold = 36 + cargo.radius;
		const dx = cargo.x - scout.x;
		const dy = cargo.y - scout.y;
		const d = hypot(dx, dy) || 1;
		if (d > hold + 8) steerScout(sim, scout, dt, cargo.x, cargo.y, 280);
		else {
			const back = star.radius + 180;
			const ang = Math.atan2(scout.y - star.y, scout.x - star.x);
			const x = star.x + Math.cos(ang) * back;
			const y = star.y + Math.sin(ang) * back;
			blinkBeing(scout, x, y, star.vx, star.vy);
			blinkBeing(cargo, x - Math.cos(ang) * hold, y - Math.sin(ang) * hold, star.vx, star.vy);
			openHole(sim, x, y, 168);
			scout.worm = 11;
			scout.lifeStun = 2.6;
		}
		return true;
	}
	if (!cargo) {
		dropChorus(scout);
		scout.cool = 12;
		return false;
	}
	cargo.captureLock = 1.4;
	cargo.bound = false;
	cargo.locked = false;
	const dx = star.x - scout.x;
	const dy = star.y - scout.y;
	const d = hypot(dx, dy) || 1;
	steerScout(sim, scout, dt, star.x, star.y, 380);
	cargo.x = scout.x - dx / d * (scout.radius + cargo.radius + 10);
	cargo.y = scout.y - dy / d * (scout.radius + cargo.radius + 10);
	cargo.vx = scout.vx;
	cargo.vy = scout.vy;
	tugBeam(sim, scout, cargo, true);
	if (d < star.radius + 72) {
		finishSwallow(sim, cargo, events);
		dropChorus(scout);
		scout.cool = 34 + scout.id % 5 * 3;
	}
	return true;
}
function guideScout(sim, scout, dt, events) {
	const star = starOf(sim);
	const home = sim.bodies.find((p) => p.id === scout.parent && !p.dead && p.kind === "planet") ?? null;
	if (home && home.parent === -4) {
		escortExile(scout, home, dt);
		return;
	}
	if (scout.team === 0) scoutAlert(sim, scout, events);
	if (home && home.team === 0 && !home.traitor && home.life >= 6) {
		if (guideChorus(sim, scout, home, dt, events)) return;
	} else if (scout.worm >= 8) {
		const lost = sim.bodies.find((b) => b.id === scout.ttl && !b.dead && b.mark === 8);
		if (lost) lost.dead = true;
		dropChorus(scout);
	}
	if (home && home.team === 0 && !home.traitor && home.life >= 1 && home.affinity === 0 && !empathyField(sim)) {
		const prey = conquestTarget(sim, scout);
		if (prey) {
			steerScout(sim, scout, dt, prey.x, prey.y, 540);
			scoutAlert(sim, scout, events);
			return;
		}
	} else if (home && home.team === 0 && !home.traitor && home.life >= 1 && home.affinity === 1 && scout.cool <= 0) {
		const friend = tradeTarget(sim, scout, home);
		if (friend) {
			const d = hypot(friend.x - scout.x, friend.y - scout.y);
			if (d < friend.radius + 36) {
				payTrade(sim, home, friend, events);
				scout.cool = 18;
				return;
			}
			steerScout(sim, scout, dt, friend.x, friend.y, 520);
			return;
		}
	}
	if (!(home && home.affinity === 0)) {
		const ward = wardPlanet(sim, scout);
		if (ward && !(home && home.affinity === 1)) {
			scout.ttl = 0;
			guideWard(sim, scout, ward, dt);
			return;
		}
	}
	if (scout.lane === 4) scout.lane = -1;
	if (scout.lane === -5) {
		scout.ttl -= dt;
		scout.x += scout.vx * dt;
		scout.y += scout.vy * dt;
		if (scout.ttl <= 0) scout.lane = -1;
		return;
	}
	if (scout.lane !== 3 && !looseGift(sim, scout)) {
		const mine = minePlanet(sim, scout, home);
		if (mine) {
			guideMine(sim, scout, mine, dt, events);
			return;
		}
	}
	if (home && home.life >= 5 && home.team === 0 && !home.traitor) {
		guideApexHaul(sim, scout, home, dt, events);
		return;
	}
	if (home && home.name === "Earth" && home.life >= 4 && home.team === 0 && !home.traitor) {
		if (guideWormhole(sim, scout, home, dt, events)) return;
	} else if (scout.worm) {
		scout.worm = 0;
		scout.grace = 0;
	}
	if (home && home.life >= 3 && !home.traitor) {
		const plate = 1 + .12 * (home.fleet?.[0] ?? 0);
		const cap = 56 * plate;
		if (scout.maxHp < cap) {
			scout.maxHp = cap;
			scout.hp = Math.max(scout.hp, cap * .7);
		} else if (scout.flash <= 0 && scout.hp < scout.maxHp) scout.hp = Math.min(scout.maxHp, scout.hp + 5 * dt);
	} else if (scout.maxHp > 32 * (1 + .12 * (home?.fleet?.[0] ?? 0))) {
		const cap = 32 * (1 + .12 * (home?.fleet?.[0] ?? 0));
		scout.maxHp = cap;
		scout.hp = Math.min(cap, scout.hp);
	}
	scoutAlert(sim, scout, events);
	let cargo = sim.bodies.find((b) => b.id === scout.ttl && !b.dead && !b.sinking && (b.kind === "asteroid" || b.kind === "planet" || b.kind === "sun"));
	if (scout.ttl > 0 && !cargo) {
		scout.ttl = 0;
		scout.lane = -1;
	}
	if (scout.lane === 2 && (!home || moonCount(sim, home.id) >= 3)) scout.lane = 1;
	let destX = star.x;
	let destY = star.y;
	let speed = 504;
	if (!cargo) {
		const found = scoutTarget(sim, scout);
		if (found && hypot(found.x - scout.x, found.y - scout.y) < found.radius + 28) {
			claimCargo(sim, scout, found, home);
			cargo = found;
		} else if (found) {
			destX = found.x;
			destY = found.y;
			speed = 525;
		} else {
			const R = 2600 + (sim.time * 160 + scout.id * 210) % 3800;
			const ang = scout.angle + dt * .42;
			scout.angle = ang;
			destX = star.x + Math.cos(ang) * R;
			destY = star.y + Math.sin(ang) * R;
			speed = 555;
		}
	}
	if (cargo && (cargo.kind === "planet" || cargo.kind === "sun")) {
		if (cargo.locked || cargo.bound || !scoutCanHaul(sim, scout)) {
			cargo.captureLock = 1.5;
			scout.ttl = 0;
			scout.lane = -1;
			cargo = null;
		} else {
			scout.lane = 3;
			cargo.captureLock = 1;
			const need = haulNeed(cargo.kind);
			const have = haulCount(sim, cargo.id);
			if (have < need || scout.id !== haulLead(sim, cargo.id)) {
				const ang = scout.id * 1.3 + sim.time * 1.2;
				const ring = cargo.radius + 26;
				destX = cargo.x + Math.cos(ang) * ring;
				destY = cargo.y + Math.sin(ang) * ring;
				speed = 240;
				tugBeam(sim, scout, cargo, true);
			} else {
				cargo.locked = false;
				cargo.bound = false;
				cargo.parent = -1;
				const hx = star.x;
				const hy = star.y;
				const dx = hx - scout.x;
				const dy = hy - scout.y;
				const d = hypot(dx, dy) || 1;
				speed = 360;
				destX = hx;
				destY = hy;
				cargo.x = scout.x - dx / d * (scout.radius + cargo.radius + 10);
				cargo.y = scout.y - dy / d * (scout.radius + cargo.radius + 10);
				cargo.vx = scout.vx;
				cargo.vy = scout.vy;
				tugBeam(sim, scout, cargo, true);
				if (d < star.radius + 90 && settleScoutWorld(sim, cargo, events)) {
					for (const s of sim.bodies) {
						if (s.ttl === cargo.id) {
							s.ttl = 0;
							if (s.lane === 3) s.lane = -1;
						}
					}
				}
			}
		}
	} else if (cargo) {
		cargo.locked = false;
		cargo.bound = false;
		cargo.parent = -1;
		cargo.captureLock = .5;
		const haulHome = Boolean(home && !home.traitor && home.team === 0);
		const hx = haulHome ? home.x : star.x;
		const hy = haulHome ? home.y : star.y;
		const dx = hx - scout.x;
		const dy = hy - scout.y;
		const d = hypot(dx, dy) || 1;
		speed = 460;
		destX = hx;
		destY = hy;
		cargo.x = scout.x - dx / d * (scout.radius + cargo.radius + 6);
		cargo.y = scout.y - dy / d * (scout.radius + cargo.radius + 6);
		cargo.vx = scout.vx;
		cargo.vy = scout.vy;
		tugBeam(sim, scout, cargo);
		if (haulHome && d < home.radius + 36) {
			if (hasOre(cargo)) emitOre(events, harvest(sim, cargo, true, 1, true), home.x, home.y);
			const icy = cargo.volatile;
			const mass = cargo.mass;
			const mooned = scout.lane === 2 && lockMoon(sim, home, cargo);
			if (feedWorld(sim, home, mass, icy, .5)) events.push({
				type: "absorb",
				volatile: Boolean(icy)
			});
			if (!mooned) kill(cargo);
			scout.ttl = 0;
			scout.lane = -1;
			cargo = null;
		} else if (!haulHome && d < star.radius + 48) {
			cargo.sinking = true;
			cargo.ttl = SINK_TIME;
			cargo.locked = false;
			cargo.bound = false;
			cargo.captureLock = 30;
			cargo.orbitR = cargo.radius;
			cargo.vx = star.vx;
			cargo.vy = star.vy;
			scout.ttl = 0;
			scout.lane = -1;
			cargo = null;
		}
	}
	const dx = destX - scout.x;
	const dy = destY - scout.y;
	const d = hypot(dx, dy) || 1;
	if (scout.team === 0 && home) speed *= 1 + .1 * (home.fleet?.[4] ?? 0);
	const k = 1 - Math.exp(-6 * dt);
	scout.vx += (star.vx + dx / d * speed - scout.vx) * k;
	scout.vy += (star.vy + dy / d * speed - scout.vy) * k;
	scout.x += scout.vx * dt;
	scout.y += scout.vy * dt;
}
function playerWorldCount(sim) {
	let n = 0;
	for (const b of sim.bodies) if (!b.dead && b.kind === "planet" && b.team === 0 && b.bound && b.locked) n++;
	return n;
}
function guideEnemyScout(sim, scout, dt, events) {
	const star = starOf(sim);
	const home = sim.bodies.find((p) => p.id === scout.parent && !p.dead && p.kind === "planet" && p.team === 1) ?? null;
	if (!home) {
		kill(scout);
		return;
	}
	let cargo = sim.bodies.find((b) => b.id === scout.ttl && !b.dead && !b.sinking && b.kind === "asteroid");
	if (scout.ttl > 0 && !cargo) scout.ttl = 0;
	let destX = star.x;
	let destY = star.y;
	let speed = 555;
	if (!cargo) {
		let moon = null;
		let moonD = 6400;
		let moonScore = Infinity;
		for (const b of sim.bodies) {
			if (b.dead || b.sinking || b.kind !== "asteroid" || b.parent < 0) continue;
			const host = sim.bodies.find((p) => p.id === b.parent && !p.dead && p.kind === "planet" && p.team === 0);
			if (!host) continue;
			if (sim.bodies.some((s) => s !== scout && !s.dead && s.kind === "ship" && s.look === 8 && s.ttl === b.id)) continue;
			const d = hypot(b.x - scout.x, b.y - scout.y);
			const life = Math.floor(host.life);
			if (d > (life >= 4 ? 9000 : 6400)) continue;
			const score = d - (life >= 4 ? 5200 : life * 380);
			if (score < moonScore) {
				moonScore = score;
				moonD = d;
				moon = b;
			}
		}
		if (moon && moonD < moon.radius + 20) {
			moon.locked = false;
			moon.bound = false;
			moon.parent = -1;
			moon.lane = -1;
			moon.captureLock = .8;
			moon.grace = 1.6;
			scout.ttl = moon.id;
			cargo = moon;
			events.push({ type: "theft" });
		} else if (moon) {
			destX = moon.x;
			destY = moon.y;
			speed = 525;
		} else {
			const R = 700 + (scout.id * 90) % 500;
			const ang = scout.angle + dt * .5;
			scout.angle = ang;
			destX = star.x + Math.cos(ang) * R;
			destY = star.y + Math.sin(ang) * R;
		}
	}
	if (cargo) {
		cargo.locked = false;
		cargo.bound = false;
		cargo.parent = -1;
		cargo.captureLock = .6;
		const dx = home.x - scout.x;
		const dy = home.y - scout.y;
		const d = hypot(dx, dy) || 1;
		speed = 480;
		destX = home.x;
		destY = home.y;
		cargo.x = scout.x - dx / d * (scout.radius + cargo.radius + 6);
		cargo.y = scout.y - dy / d * (scout.radius + cargo.radius + 6);
		cargo.vx = scout.vx;
		cargo.vy = scout.vy;
		tugBeam(sim, scout, cargo);
		if (d < home.radius + 36) {
			if (lockMoon(sim, home, cargo)) scout.ttl = 0;
			else if (moonCount(sim, home.id) >= 3) {
				scout.ttl = 0;
				cargo.captureLock = 2;
			}
		}
	}
	const dx = destX - scout.x;
	const dy = destY - scout.y;
	const d = hypot(dx, dy) || 1;
	const k = 1 - Math.exp(-6 * dt);
	scout.vx += (star.vx + dx / d * speed - scout.vx) * k;
	scout.vy += (star.vy + dy / d * speed - scout.vy) * k;
	scout.x += scout.vx * dt;
	scout.y += scout.vy * dt;
}
function discFoe(o) {
	if (!o || o.dead) return false;
	return o.kind === "raider" || o.kind === "rival" || o.kind === "siege" && o.team === 1 || (o.kind === "ship" || o.kind === "planet") && o.team === 1;
}
function pulseDisc(sim, disc, target, dt, events) {
	if (!discFoe(target)) {
		disc.shape[0] = 0;
		return;
	}
	const d = hypot(target.x - disc.x, target.y - disc.y);
	if (d > 900) return;
	disc.cool -= dt;
	if (disc.cool > 0) return;
	let left = disc.shape[0] || 0;
	if (left <= 0) left = 3;
	const hit = fireBeam(sim, disc, target.x, target.y, events, 0, false);
	if (!hit) {
		disc.cool = .16;
		return;
	}
	left -= 1;
	disc.shape[0] = left;
	disc.cool = left > 0 ? .1 : 1.2;
}
function fire(sim, from, tx, ty, team, power = 1, events) {
	if (sim.bodies.reduce((n, b) => n + (b.kind === "bolt" && !b.dead ? 1 : 0), 0) >= 14) return;
	const d = hypot(tx - from.x, ty - from.y) || 1;
	const nx = (tx - from.x) / d;
	const ny = (ty - from.y) / d;
	const b = makeBody(sim, "bolt", from.x + nx * (from.radius + 5), from.y + ny * (from.radius + 5));
	b.vx = from.vx + nx * (power >= 3 ? 250 : power >= 2 ? 190 : 260);
	b.vy = from.vy + ny * (power >= 3 ? 250 : power >= 2 ? 190 : 260);
	b.team = team;
	b.ttl = 1.45;
	b.radius = power >= 3 ? 5.4 : power >= 2 ? 4.4 : 2.4;
	b.mark = power;
	b.mass = .3;
	b.hp = 1;
	b.parent = from.parent > 0 ? from.parent : from.id;
	events?.push({
		type: "shot",
		heavy: false
	});
}
function beamHits(from, o) {
	if (from.kind === "ship" && o.kind === "planet" && from.parent === o.id) return false;
	const team = from.team;
	if (o.kind === "star") return team === 1;
	if (o.kind === "rival") return team === 0;
	if (o.kind === "planet") return o.team !== team;
	if (o.kind === "ship") return o.team !== team;
	if (o.kind === "siege") return o.team !== team;
	return false;
}
function fieldSoak(b, dmg) {
	if (b && b.kind === "ship" && b.look === 16 && b.hp > b.maxHp * .4) return dmg * .62;
	return dmg;
}
function applyBeamHit(sim, hit, events, apex = false, god = false, from = null) {
	if (hit && hit.kind === "ship" && hit.look === 17 && hit.team === 0 && !hit.traitor) return;
	if (hit && hit.kind === "ship" && hit.look === 17 && hit.hp > 900) {
		hit.maxHp = 640;
		hit.hp = 640;
	}
	hit.flash = .45;
	events?.push({ type: "zap" });
	const mul = (from && from.look === 12 ? 8 : 1) * (god ? 10 : 1) * punchOf(sim, from) / guardOf(sim, hit);
	if (hit.kind === "star") {
		hurtStar(sim, (apex ? 28 : 18) * mul, events);
		return;
	}
	if (hit.kind === "planet") {
		if (hit.team === 0 && !hit.traitor && (hit.life >= 5 || empathyField(sim) || wardBlocks(sim, hit) || invasionHitsEarth(sim, hit, from))) {
			hit.flash = .16;
			return;
		}
		if (hit.team === 1 && hit.life < 3) {
			hit.hp -= (apex ? 36 : 22) * mul;
			hit.lifeStun = Math.max(hit.lifeStun, .3);
			if (hit.hp <= 0) claimWorld(sim, hit, events);
			return;
		}
		hit.hp -= (apex ? 240 : 90) * mul;
		const starsBefore = Math.floor(hit.life);
		hit.life = Math.max(0, hit.life - (apex ? .8 : .4) * (god ? 2 : 1));
		const playerHit = !!(from && from.team === 0);
		burst(sim, hit.x, hit.y, "#b6ffd0", 14, 90);
		if (hit.hp <= 0) {
			if (playerHit) shiftProminence(sim, -0.22, hit);
			shatterPlanet(sim, hit, events);
		} else if (playerHit) {
			const lost = starsBefore - Math.floor(hit.life);
			if (lost > 0) shiftProminence(sim, -0.14 * lost, hit);
		}
		return;
	}
	if (hit.kind === "rival") {
		const bite = from && from.look === 12 ? 90 : (apex ? 84 : 40) * mul;
		hit.hp -= bite;
		hit.flash = .4;
		burst(sim, hit.x, hit.y, "#ffb089", 8, 55);
		if (hit.hp <= 0) destroyRival(sim, hit, events);
		return;
	}
	if (hit.kind === "siege" && hit.team === 0) {
		hit.hp -= (apex ? 90 : 42) * mul;
		hit.flash = .4;
		if (hit.hp <= 0) ruinThanastra(sim, hit, events);
		return;
	}
	if (hit.kind === "siege" && hit.team === 1) {
		hit.hp -= 48;
		hit.flash = .35;
		if (hit.hp <= 0) kill(hit);
		return;
	}
	if (hit.kind === "raider") {
		kill(hit);
		return;
	}
	if (hit.look === 12 && hit.kind === "ship" && hit.team === 0 && !hit.traitor) {
		hit.hp -= apex ? 36 : 5;
		hit.flash = .2;
		if (hit.hp <= 0) {
			burst(sim, hit.x, hit.y, "#9fd7ff", 16, 90);
			kill(hit);
		}
		return;
	}
	if (hit.kind === "ship") {
		burst(sim, hit.x, hit.y, "#efeae0", 6, 40);
		hit.hp -= fieldSoak(hit, (apex ? 52 : 24) * mul);
		if (hit.hp <= 0) {
			kill(hit);
			events.push({
				type: "collide",
				heavy: true
			});
		}
	}
}
function fireBeam(sim, from, tx, ty, events, shake = 7, apex = false) {
	const dx = tx - from.x;
	const dy = ty - from.y;
	const len = hypot(dx, dy) || 1;
	const nx = dx / len;
	const ny = dy / len;
	const reach = Math.min(len, from.look === 12 ? 1100 : 680);
	if (from.look === 12) {
		const hits = [];
		for (const o of sim.bodies) {
			if (!discFoe(o) || o === from) continue;
			const ox = o.x - from.x;
			const oy = o.y - from.y;
			const t = ox * nx + oy * ny;
			if (t < from.radius || t > reach + o.radius) continue;
			if (hypot(ox - nx * t, oy - ny * t) <= o.radius + 8) hits.push({ t, body: o });
		}
		hits.sort((a, c) => a.t - c.t);
		const h = hits[0];
		if (!h) return false;
		applyBeamHit(sim, h.body, events, false, false, from);
		const beam = makeBody(sim, "beam", from.x + nx * (from.radius + 2), from.y + ny * (from.radius + 2));
		beam.vx = from.x + nx * h.t;
		beam.vy = from.y + ny * h.t;
		beam.team = from.team;
		beam.ttl = .07;
		beam.parent = from.id;
		beam.radius = 1.4;
		beam.look = 5;
		events.push({ type: "shot", heavy: false });
		return true;
	}
	const hits = [];
	for (const o of sim.bodies) {
		if (o.dead || o === from || o.kind === "bolt" || o.kind === "beam") continue;
		if (!beamHits(from, o)) continue;
		const ox = o.x - from.x;
		const oy = o.y - from.y;
		const t = ox * nx + oy * ny;
		if (t < 8 || t > reach + o.radius) continue;
		if (hypot(ox - nx * t, oy - ny * t) <= o.radius + 12) hits.push({
			t,
			body: o
		});
	}
	hits.sort((a, c) => a.t - c.t);
	let endT = reach;
	const shellOn = from.team === 1 && shieldUp(sim);
	const star = starOf(sim);
	const shell = influenceOf(sim) * 1.08;
	if (shellOn && hypot(from.x - star.x, from.y - star.y) > shell) {
		const ox = star.x - from.x;
		const oy = star.y - from.y;
		const toward = ox * nx + oy * ny;
		if (toward > 0) {
			const perp = hypot(ox - nx * toward, oy - ny * toward);
			if (perp < shell) {
				const along = Math.sqrt(Math.max(0, shell * shell - perp * perp));
				const hitAt = toward - along;
				if (hitAt < endT) {
					endT = Math.max(8, hitAt);
					hurtShield(sim, apex ? 36 : 16);
					events?.push({ type: "zap" });
				}
			}
		}
	}
	const god = from.team === 0 && from.look !== 12 && (from.mark >= 5 || from.life >= 5);
	for (const h of hits) {
		if (shellOn && hypot(h.body.x - star.x, h.body.y - star.y) < shell - 6 && hypot(from.x - star.x, from.y - star.y) > shell) break;
		endT = h.t;
		applyBeamHit(sim, h.body, events, apex || god, god, from);
		if (h.body.kind === "planet" || h.body.kind === "star" || h.body.kind === "rival") break;
	}
	endT = Math.max(18, endT);
	const beam = makeBody(sim, "beam", from.x, from.y);
	beam.vx = from.x + nx * endT;
	beam.vy = from.y + ny * endT;
	beam.team = from.team;
	beam.ttl = from.look === 12 ? .32 : apex ? .62 : .45;
	beam.parent = from.id;
	beam.radius = from.look === 12 ? 3.2 : apex ? 12 : 2;
	beam.look = from.look === 12 ? 5 : apex ? 3 : 0;
	if (sim.juice && shake > 0) sim.shake = Math.max(sim.shake, shake);
	events.push({
		type: "shot",
		heavy: true
	});
	return true;
}
function fateOf(sim, planet, events) {
	if (empathyField(sim) || planet.life >= 7) return;
	const roll = Math.random();
	if (roll < .01) {
		shatterPlanet(sim, planet, events);
		events.push({
			type: "fate",
			kind: "boom",
			name: planet.name
		});
		return;
	}
	if (roll < .035) {
		planet.life = 0;
		planet.mark = 0;
		planet.shipsOn = false;
		planet.traitor = false;
		planet.ttl = 0;
		for (const s of sim.bodies) if (s.kind === "ship" && s.parent === planet.id) kill(s);
		events.push({
			type: "fate",
			kind: "leave",
			name: planet.name
		});
		return;
	}
	if (roll < .085) {
		planet.traitor = true;
		for (const s of sim.bodies) {
			if (s.dead || s.kind !== "ship" || s.parent !== planet.id || s.look === 8) continue;
			s.traitor = true;
			s.team = 1;
			s.grace = 0;
		}
		events.push({
			type: "fate",
			kind: "rogue",
			name: planet.name
		});
		return;
	}
	if (roll < .135) {
		let other = null;
		for (const p of sim.bodies) {
			if (p.dead || p === planet || p.kind !== "planet" || p.team !== 0 || !p.locked || !p.bound) continue;
			if (p.traitor || p.life < 3 || p.ttl > 0 || earthSanctum(p)) continue;
			other = p;
			break;
		}
		if (!other) return;
		planet.ttl = other.id;
		other.ttl = planet.id;
		events.push({
			type: "fate",
			kind: "war",
			name: planet.name
		});
	}
}
function curseWorld(sim, planet) {
	if (!planet || planet.dead || planet.kind !== "planet") return false;
	if (planet.team === 1 && planet.accursed) return false;
	planet.accursed = true;
	planet.team = 1;
	planet.volatile = true;
	planet.traitor = false;
	planet.shipsOn = true;
	planet.locked = true;
	planet.bound = true;
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.parent !== planet.id) continue;
		s.team = 1;
		s.traitor = false;
		s.grace = 0;
	}
	let have = 0;
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.parent !== planet.id) continue;
		if (s.look === 8 || s.look === 17 || s.look === 18) continue;
		have++;
	}
	const want = Math.max(2, escortWant(planet.life));
	while (have < want) {
		spawnShip(sim, planet, have * 1.7);
		have++;
	}
	return true;
}
function absolveWorld(sim, planet) {
	if (!planet || planet.dead || planet.kind !== "planet") return;
	planet.accursed = false;
	planet.team = 0;
	planet.volatile = false;
	planet.traitor = false;
	planet.locked = true;
	planet.bound = true;
	if (planet.parent > 0) {
		const host = sim.bodies.find((p) => p.id === planet.parent && !p.dead);
		if (!host || host.kind !== "rival") planet.parent = -1;
	}
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.parent !== planet.id) continue;
		s.team = 0;
		s.traitor = false;
	}
}
function growLife(sim, dt, events) {
	const star = starOf(sim);
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || !b.accursed || b.team === 1) continue;
		if (curseWorld(sim, b)) events.push({ type: "fate", kind: "curse", name: b.name || "A world" });
	}
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || !b.bound) continue;
		if (b.team === 1 && !b.accursed) continue;
		if (b.name === "Dunes" || b.name === "Icicles" || b.name === "Dune" || b.name === "Rubble") {
		b.life = 0;
		b.mark = 0;
		continue;
	}
	const r = hypot(b.x - star.x, b.y - star.y);
		if (b.locked && b.bound && !(b.settled >= 0)) b.settled = sim.years;
		if (b.life >= 1 && !(b.awoke >= 0)) b.awoke = sim.years;
		if (earthSanctum(b) && b.ttl > 0) {
			const foe = sim.bodies.find((p) => p.id === b.ttl && p.kind === "planet");
			if (foe && foe.ttl === b.id) foe.ttl = 0;
			b.ttl = 0;
		}
		if (b.lifeStun <= 0 && r >= 82 && b.life < lifeCeiling(sim, b)) {
			const help = 1 + visitBoost(sim, b);
			const earth = b.name === "Earth" && b.life < 3 ? 1.5 : 1;
			const nibiru = b.name === "Nibiru" ? b.life < 3 ? 1.2 : .85 : 1;
			const surge = b.surge && b.life < 3 ? 4 : 1;
			const starRate = [1, 3, 5, 7, 8][massReadout(sim.mass).layer] ?? 1;
			const moons = Math.min(3, moonCount(sim, b.id));
			const moonRate = 1 + moons * (.1 + .04 * (b.ranks?.[2] ?? 0));
			const affinity = b.affinity === 3 ? 2 : b.affinity === 1 ? 1.15 : 1;
			const growth = 1 + .12 * (b.ranks?.[0] ?? 0);
			const banked = 1 + Math.min(0.28, (Number(b.bank) || 0) / 25000);
			const empathy = empathyField(sim) ? 2 : 1;
			const cap = lifeCeiling(sim, b);
			b.life = Math.min(cap, b.life + dt * help * earth * nibiru * surge * starRate * moonRate * affinity * growth * banked * empathy / tierDuration(b.life));
			if (b.accursed && b.life >= 4) {
				absolveWorld(sim, b);
				events.push({ type: "fate", kind: "pardon", name: b.name || "A world" });
			}
		}
		if (b.surge && b.life >= 3) b.surge = false;
		const capNow = lifeCeiling(sim, b);
		const next = Math.floor(Math.min(capNow, b.life));
		for (let stage = b.mark + 1; stage <= next; stage++) {
			b.mark = stage;
			sim.score += 150 * stage;
			events.push({
				type: "life",
				stage,
				name: b.name
			});
			b.gold *= 1 + stage * .18;
			if (b.jewel) b.gems *= 1 + stage * .22;
			if (b.he3 > 0) b.he3 *= 1 + stage * .18;
			if (stage === 1) {
				const firstLife = !sim.once?.includes("one:life");
				oneLine(sim, "one:woah", "Woah something interesting.", events);
				oneLine(sim, "one:life", "I think I'll call it. LIFE", events);
				if (firstLife) b.dawn = 10;
			}
			if (stage === 3) fateOf(sim, b, events);
			if (stage === 5) ascendSystem(sim, events);
			if (stage === 7) {
				b.affinityLock = true;
				if (b.affinity === 0) b.affinity = 1;
			}
			if (stage >= 4 && b.name === "Earth" && b.ttl > 0) {
				const foe = sim.bodies.find((p) => p.id === b.ttl && p.kind === "planet");
				if (foe && foe.ttl === b.id) foe.ttl = 0;
				b.ttl = 0;
			}
			if (stage >= 4 && !b.affinityLock) {
				b.affinityLock = true;
				if (b.affinity !== 3) b.affinity = b.name === "Nibiru" ? 0 : b.name === "Earth" ? 1 : Math.floor(Math.random() * 3);
			}
		}
		if (b.dead) continue;
		if (b.life < 1) b.mark = 0;
		if (b.life >= 1) {
			const want = b.traitor ? 0 : escortWant(b.life);
			let have = 0;
			for (const s of sim.bodies) {
				if (s.dead || s.kind !== "ship" || s.parent !== b.id) continue;
				if (s.look === 8 || s.look === 12 || s.look === 17 || s.look === 18) continue;
				have++;
			}
			if (!b.shipsOn && !b.traitor) {
				b.shipsOn = true;
				sim.score += 500;
				events.push({
					type: "ships",
					name: b.name
				});
				ring(sim, b.x, b.y, "#3cbfa0");
			}
			let phase = have;
			while (have < want) {
				spawnShip(sim, b, phase * 2.1);
				have++;
				phase++;
			}
			if (b.traitor) for (const s of sim.bodies) {
				if (s.dead || s.kind !== "ship" || s.parent !== b.id || s.look === 8) continue;
				s.traitor = true;
				s.team = 1;
			}
			if (b.team === 0 && !b.traitor && b.life >= 7) {
				for (const s of sim.bodies) {
					if (s.dead || s.kind !== "ship" || s.parent !== b.id) continue;
					if (s.look === 12 || s.look === 17 || s.look === 18) continue;
					kill(s);
				}
				ensureCelestials(sim, b, 3);
				ensureUfoScouts(sim, b, 2);
			} else if (b.team === 0 && !b.traitor && b.life >= 2) {
				for (const s of sim.bodies) {
					if (s.dead || s.kind !== "ship" || s.parent !== b.id) continue;
					if (s.look === 17 || s.look === 18) kill(s);
				}
				ensureScouts(sim, b, 2);
			}
		} else if (b.shipsOn && b.life < .85) {
			b.shipsOn = false;
			for (const s of sim.bodies) if (s.kind === "ship" && s.parent === b.id) kill(s);
		}
	}
}
function playerTier(sim) {
	let tier = 0;
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.team !== 0 || !b.bound) continue;
		tier = Math.max(tier, Math.min(3, Math.floor(b.life)));
	}
	return tier;
}
function starWealth(sim) {
	let sum = 0;
	let prize = false;
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.team !== 0 || !b.bound || !b.locked) continue;
		const life = Math.floor(b.life);
		if (life <= 0) continue;
		sum += life;
		if (life >= 4) prize = true;
	}
	return { sum, prize };
}
function lootWorld(sim) {
	let best = null;
	let life = 3;
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.team !== 0 || !b.bound || b.traitor) continue;
		const n = Math.floor(b.life);
		if (n > life) {
			life = n;
			best = b;
		}
	}
	return best;
}
function foeStarName(sim, nemesis) {
	if (nemesis) return "Nemesis";
	const used = new Set();
	for (const b of sim.bodies) if (!b.dead && (b.kind === "rival" || b.kind === "sun")) used.add(b.name);
	const open = FOE_STARS.filter((name) => !used.has(name));
	const pool = open.length ? open : FOE_STARS;
	return pool[Math.floor(rand(0, pool.length))] ?? "Malachar";
}
function spawnSystem(sim, ang, dist = rand(3600, 4600), superSystem = false) {
	const star = starOf(sim);
	const giant = Boolean(superSystem && !sim.preview);
	const rim = ringRadius(sim);
	dist = Math.max(dist, rim + (giant ? 700 : 380));
	const sx = star.x + Math.cos(ang) * dist;
	const sy = star.y + Math.sin(ang) * dist;
	const clear = giant ? 1600 : 900;
	for (const o of sim.bodies) {
		if (o.dead || o.kind !== "rival") continue;
		if (hypot(o.x - sx, o.y - sy) < clear) return;
	}
	const tier = Math.min(3, playerTier(sim));
	if (tier < 1) return;
	const apex = !superSystem && countTier(sim, 3) >= 3 && Math.random() < .04;
	const owned = playerWorldCount(sim);
	const rival = makeBody(sim, "rival", sx, sy);
	rival.name = foeStarName(sim, giant || superSystem);
	rival.look = superSystem ? 9 : 0;
	rival.radius = giant ? 136 : superSystem ? 26 : 20;
	rival.mass = giant ? 420 : superSystem ? 90 : 70;
	rival.hp = giant ? 1680 + owned * 30 : superSystem ? 280 + owned * 40 : apex ? 320 : 220;
	rival.maxHp = rival.hp;
	rival.team = 1;
	rival.hue = giant ? 16 : superSystem ? 2 : 8;
	rival.anchorX = sx;
	rival.anchorY = sy;
	rival.vx = 0;
	rival.vy = 0;
	rival.mark = 0;
	rival.volatile = apex || giant;
	const worlds = giant ? 8 + Math.floor(rand(0, 3)) : superSystem ? Math.max(2, owned) : apex || tier >= 2 ? 2 : 1;
	for (let i = 0; i < worlds; i++) {
		const orbitR = giant ? rival.radius + 78 + i * 72 : 160 + i * 130;
		const orbitAng = rand(0, Math.PI * 2);
		const planet = spawnPlanet(sim, sx + Math.cos(orbitAng) * orbitR, sy + Math.sin(orbitAng) * orbitR, 0, 0);
		planet.team = 1;
		planet.parent = rival.id;
		planet.locked = true;
		planet.bound = false;
		planet.lane = -1;
		let tierLife = apex ? 3 : tier;
		if (giant) {
			if (i < 2) tierLife = 3;
			else if (i < 5) tierLife = Math.random() < .5 ? 3 : 2;
			else tierLife = 1 + Math.floor(rand(0, 2));
		}
		planet.life = Math.min(3, tierLife);
		planet.mark = Math.floor(planet.life);
		planet.volatile = giant ? planet.life >= 3 : apex;
		planet.orbitAng = orbitAng;
		planet.orbitR = orbitR;
		planet.shipsOn = true;
		planet.vx = 0;
		planet.vy = 0;
		spawnShip(sim, planet, .5);
		if ((giant && planet.life >= 2) || (!giant && (tier >= 2 || apex))) spawnShip(sim, planet, 2.6);
		ensureScouts(sim, planet, 2, superSystem);
	}
	if (!giant && countTier(sim, 3) >= 3 && Math.random() < .08) spawnEnemySiege(sim, rival);
	if (giant || superSystem) {
		for (const s of sim.bodies) {
			if (s.dead || s.kind !== "ship" || s.team !== 1 || s.look === 8 || s.look === 18) continue;
			const home = sim.bodies.find((p) => p.id === s.parent && !p.dead);
			if (!home || home.parent !== rival.id) continue;
			s.radius = 78;
			s.mass = 52;
			s.hp = 1100;
			s.maxHp = 1100;
		}
	}
	stageAttackers(sim, rival.id);
}
export function warFor(sim, place) {
	if (!sim || !place) return null;
	if (!Array.isArray(sim.wars)) sim.wars = [];
	return sim.wars.find((w) => w && w.place === place) || null;
}
export function beginPlanetWar(sim, place, planetId, plan) {
	if (!sim || !place) return null;
	if (!Array.isArray(sim.wars)) sim.wars = [];
	let war = sim.wars.find((w) => w && w.place === place);
	if (war && war.active) return war;
	const stamp = (row) => {
		const invader = plan && plan.invader;
		const defender = plan && plan.defender;
		row.seed = plan && plan.seed ? plan.seed | 0 : row.seed || ((Math.random() * 1e9) | 0);
		row.god = !!(plan && plan.god && invader);
		row.godId = row.god ? invader.id : "";
		row.godArt = invader ? invader.art : "";
		row.godTitle = invader ? invader.title : "";
		row.godGender = invader && invader.gender === "f" ? "f" : "m";
		row.defendId = defender ? defender.id : "";
		row.defendArt = defender ? defender.art : "";
		row.defendTitle = defender ? defender.title : "";
		row.defendGender = defender && defender.gender === "f" ? "f" : "m";
		row.super = false;
		row.first = !!(plan && plan.first);
	};
	if (!war) {
		war = {
			place,
			planetId: planetId || 0,
			active: true,
			hero: false,
			fleet: false,
			rivalId: 0,
			seed: (Math.random() * 1e9) | 0
		};
		stamp(war);
		sim.wars.push(war);
	} else {
		war.active = true;
		war.hero = false;
		war.fleet = false;
		war.rivalId = 0;
		war.planetId = planetId || war.planetId || 0;
		stamp(war);
	}
	return war;
}
export function endPlanetWar(sim, place, hero) {
	const war = warFor(sim, place);
	if (!war) return;
	war.active = false;
	war.hero = !!hero;
}
function spawnInvasionSystem(sim) {
	const star = starOf(sim);
	for (let attempt = 0; attempt < 6; attempt++) {
		const ang = rand(0, Math.PI * 2);
		const dist = rand(2600, 4200);
		const sx = star.x + Math.cos(ang) * dist;
		const sy = star.y + Math.sin(ang) * dist;
		let blocked = false;
		for (const o of sim.bodies) {
			if (o.dead || o.kind !== "rival") continue;
			if (hypot(o.x - sx, o.y - sy) < 700) blocked = true;
		}
		if (blocked) continue;
		const rival = makeBody(sim, "rival", sx, sy);
		rival.name = "Vant";
		rival.look = 0;
		rival.radius = 24;
		rival.mass = 80;
		rival.hp = 360;
		rival.maxHp = 360;
		rival.team = 1;
		rival.hue = 0;
		rival.anchorX = sx;
		rival.anchorY = sy;
		rival.vx = 0;
		rival.vy = 0;
		rival.mark = 0;
		rival.volatile = false;
		for (let i = 0; i < 2; i++) {
			const orbitR = 160 + i * 130;
			const orbitAng = rand(0, Math.PI * 2);
			const planet = spawnPlanet(sim, sx + Math.cos(orbitAng) * orbitR, sy + Math.sin(orbitAng) * orbitR, 0, 0);
			planet.team = 1;
			planet.parent = rival.id;
			planet.locked = true;
			planet.bound = false;
			planet.lane = -1;
			planet.life = i === 0 ? 2 : 1;
			planet.mark = Math.floor(planet.life);
			planet.volatile = false;
			planet.orbitAng = orbitAng;
			planet.orbitR = orbitR;
			planet.shipsOn = true;
			planet.vx = 0;
			planet.vy = 0;
			spawnShip(sim, planet, .5);
			spawnShip(sim, planet, 2.2);
			ensureScouts(sim, planet, 2);
		}
		stageAttackers(sim, rival.id);
		return rival;
	}
	return null;
}
function spawnSuperInvasion(sim) {
	const star = starOf(sim);
	const owned = Math.max(1, playerWorldCount(sim));
	for (let attempt = 0; attempt < 8; attempt++) {
		const ang = rand(0, Math.PI * 2);
		const dist = rand(3400, 4800);
		const sx = star.x + Math.cos(ang) * dist;
		const sy = star.y + Math.sin(ang) * dist;
		let blocked = false;
		for (const o of sim.bodies) {
			if (o.dead || o.kind !== "rival") continue;
			if (hypot(o.x - sx, o.y - sy) < 1500) blocked = true;
		}
		if (blocked) continue;
		const rival = makeBody(sim, "rival", sx, sy);
		rival.name = foeStarName(sim, true);
		rival.look = 9;
		rival.radius = 136;
		rival.mass = 420;
		rival.hp = 1680 + owned * 30;
		rival.maxHp = rival.hp;
		rival.team = 1;
		rival.hue = 16;
		rival.anchorX = sx;
		rival.anchorY = sy;
		rival.vx = 0;
		rival.vy = 0;
		rival.mark = 0;
		rival.volatile = true;
		const worlds = 8 + Math.floor(rand(0, 3));
		for (let i = 0; i < worlds; i++) {
			const orbitR = rival.radius + 78 + i * 72;
			const orbitAng = rand(0, Math.PI * 2);
			const planet = spawnPlanet(sim, sx + Math.cos(orbitAng) * orbitR, sy + Math.sin(orbitAng) * orbitR, 0, 0);
			planet.team = 1;
			planet.parent = rival.id;
			planet.locked = true;
			planet.bound = false;
			planet.lane = -1;
			let tierLife = 1;
			if (i < 2) tierLife = 3;
			else if (i < 5) tierLife = Math.random() < .5 ? 3 : 2;
			else tierLife = 1 + Math.floor(rand(0, 2));
			planet.life = tierLife;
			planet.mark = Math.floor(planet.life);
			planet.volatile = planet.life >= 3;
			planet.orbitAng = orbitAng;
			planet.orbitR = orbitR;
			planet.shipsOn = true;
			planet.vx = 0;
			planet.vy = 0;
			spawnShip(sim, planet, .5);
			if (planet.life >= 2) spawnShip(sim, planet, 2.6);
			ensureScouts(sim, planet, 2, true);
		}
		for (const s of sim.bodies) {
			if (s.dead || s.kind !== "ship" || s.team !== 1 || s.look === 8 || s.look === 18) continue;
			const home = sim.bodies.find((p) => p.id === s.parent && !p.dead);
			if (!home || home.parent !== rival.id) continue;
			s.radius = 78;
			s.mass = 52;
			s.hp = 1100;
			s.maxHp = 1100;
		}
		stageAttackers(sim, rival.id);
		return rival;
	}
	return null;
}
export function raiseInvasionFleet(sim, place, superFleet = false) {
	if (!sim || !place) return "";
	const war = warFor(sim, place);
	if (!war || !war.active || war.fleet) return "";
	let rival = superFleet ? spawnSuperInvasion(sim) : null;
	let kind = rival ? "super" : "";
	if (!rival) {
		rival = spawnInvasionSystem(sim);
		kind = rival ? "vant" : "";
	}
	if (!rival) return "";
	war.fleet = true;
	war.super = kind === "super";
	war.rivalId = rival.id;
	rival.invasionPlace = place;
	if (kind === "super") rival.name = war.godTitle ? `${war.godTitle} Host` : rival.name || "Nemesis";
	else rival.name = "Vant";
	return kind;
}
function spawnBelt(sim) {
	const star = starOf(sim);
	const sp = hypot(star.vx, star.vy);
	const travel = sp > 20 ? Math.atan2(star.vy, star.vx) : rand(0, Math.PI * 2);
	const ang = travel + (Math.random() < .5 ? 1 : -1) * rand(1.5, 2.5);
	const dist = rand(12500, 17500);
	const x = star.x + Math.cos(ang) * dist;
	const y = star.y + Math.sin(ang) * dist;
	const axis = ang + Math.PI / 2;
	const length = rand(9000, 13200);
	sim.fields.push({ x, y, seen: false, wide: true });
	const count = 234;
	for (let i = 0; i < count; i++) {
		const t = (i / (count - 1) - .5) * length;
		const jitter = rand(-330, 330);
		const px = x + Math.cos(axis) * t + Math.cos(axis + Math.PI / 2) * jitter;
		const py = y + Math.sin(axis) * t + Math.sin(axis + Math.PI / 2) * jitter;
		const rock = spawnAsteroid(sim, px, py, -Math.sin(axis) * 5, Math.cos(axis) * 5, i % 4 === 0);
		rock.parent = FIELD;
		rock.anchorX = px;
		rock.anchorY = py;
		rock.orbitR = rand(12, 40);
		if (i === Math.floor(count / 2)) {
			rock.anchorX = x;
			rock.anchorY = y;
		}
		if (i % 6 === 0) {
			rock.radius *= 1.7;
			rock.mass *= 2;
			seedRichness(rock);
		}
	}
}
function tendFields(sim, dt, events) {
	const star = starOf(sim);
	const live = [];
	for (const field of sim.fields) {
		if (sim.bodies.some((b) => !b.dead && b.parent === FIELD && Math.abs(b.anchorX - field.x) < 40 && Math.abs(b.anchorY - field.y) < 40)) live.push(field);
	}
	sim.fields = live;
	for (const b of sim.bodies) {
		if (b.dead || b.bound || b.locked || b.sinking || b.parent !== FIELD) continue;
		const dx = b.x - b.anchorX;
		const dy = b.y - b.anchorY;
		const r = hypot(dx, dy) || 1;
		b.vx += (-dy / r * 9 - b.vx) * Math.min(1, dt * .6);
		b.vy += (dx / r * 9 - b.vy) * Math.min(1, dt * .6);
		if (r > Math.max(30, b.orbitR) + 70) {
			b.vx -= dx / r * 14 * dt;
			b.vy -= dy / r * 14 * dt;
		}
	}
	for (const field of sim.fields) {
		if (!field.seen && hypot(field.x - star.x, field.y - star.y) < (field.wide ? 380 : 720)) {
			field.seen = true;
			events.push({ type: "field" });
		}
	}
	const scouts = scoutCount(sim);
	if (sim.fields.filter((field) => hypot(field.x - star.x, field.y - star.y) < 8200).length < (scouts > 0 ? 6 : 4) && sim.bodies.length < 110 && sim.time > 8) {
		const sp = hypot(star.vx, star.vy);
		const ang = sp > 20 ? Math.atan2(star.vy, star.vx) + rand(-.8, .8) : rand(0, Math.PI * 2);
		const dist = rand(3800, 5200);
		spawnField(sim, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist, scouts > 0, .18);
	}
	const belts = sim.fields.filter((field) => field.wide).length;
	if (sim.time > 260 && belts < 4) sim.beltCarry += dt;
	if (sim.time > 260 && belts < 4 && sim.beltCarry > 60 && sim.bodies.length < 640) {
		sim.beltCarry = 0;
		spawnBelt(sim);
	}
}
function maintainField(sim, dt, events) {
	const star = starOf(sim);
	sim.asteroidCarry += dt;
	sim.planetCarry += dt;
	sim.cometCarry += dt;
	let asteroids = 0;
	let rivals = 0;
	for (const b of sim.bodies) {
		if (b.dead) continue;
		if (b.kind === "asteroid" && !b.comet && b.parent === -1 && !isOreWorld(b)) asteroids++;
		if (b.kind === "rival" && b.look !== 9) rivals++;
		if (b.kind !== "star" && b.kind !== "ship") {
			const dist = hypot(b.x - star.x, b.y - star.y);
			const towed = sim.bodies.some((s) => !s.dead && s.look === 8 && s.ttl === b.id);
			const far = b.look === 12 ? 20000 : b.parent === FIELD ? 20000 : b.kind === "hole" ? 28000 : b.kind === "rival" || b.kind === "planet" && b.team === 1 ? 18000 : b.kind === "siege" && b.team === 1 ? 9000 : b.kind === "sun" || b.kind === "planet" && !b.bound ? 6200 : b.kind === "asteroid" && b.parent >= 0 ? 2200 : b.kind === "asteroid" ? 4500 : b.team === 1 ? 1500 : b.bound ? 1800 : 980;
			if (!towed && dist > far && b.kind !== "bolt" && b.kind !== "beam") kill(b);
		}
	}
	if (asteroids < 18 && sim.asteroidCarry > 3.5 && sim.bodies.length < 96) {
		sim.asteroidCarry = 0;
		const ang = rand(0, Math.PI * 2);
		const dist = rand(1600, 2200);
		spawnAsteroid(sim, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist, star.vx * .15 + rand(-12, 12), star.vy * .15 + rand(-12, 12), Math.random() < .18);
	}
	sim.giftCarry = (sim.giftCarry || 0) + dt;
	if (sim.time > 70 && sim.giftCarry > 42 && monolithCount(sim) < 2 && sim.bodies.length < 110) {
		sim.giftCarry = 0;
		placeMonolith(sim);
	}
	let holes = 0;
	for (const b of sim.bodies) if (!b.dead && b.kind === "hole") holes++;
	if (sim.time > 45 && holes < 4) sim.holeCarry += dt;
	if (sim.time > 45 && holes < 4 && sim.holeCarry > 18 && sim.bodies.length < 110) {
		sim.holeCarry = 0;
		const ang = rand(0, Math.PI * 2);
		const dist = rand(11000, 16000);
		spawnHole(sim, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist);
	}
	let loose = 0;
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.team !== 0 || b.bound || b.locked) continue;
		if (hypot(b.x - star.x, b.y - star.y) < 5400) loose++;
	}
	if (!sim.bodies.some((b) => !b.dead && b.sinking && b.kind === "sun") && sim.time > 180 && loose < 3 && sim.planetCarry > 11 && sim.bodies.length < 96) {
		sim.planetCarry = 0;
		const ang = hypot(star.vx, star.vy) > 30 ? Math.atan2(star.vy, star.vx) : rand(0, Math.PI * 2);
		const dist = rand(2e3, 3200);
		spawnPlanet(sim, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist, star.vx * .1, star.vy * .1, .18);
	}
	let suns = 0;
	for (const b of sim.bodies) if (!b.dead && b.kind === "sun") suns++;
	const scouting = scoutCount(sim) > 0;
	if (suns < (scouting ? 2 : 1)) sim.rivalCarry += dt;
	if (suns < (scouting ? 2 : 1) && sim.rivalCarry > (scouting ? 80 : 210) && sim.bodies.length < 90) {
		sim.rivalCarry = 0;
		if (Math.random() < (scouting ? .75 : .35)) {
			const ang = rand(0, Math.PI * 2);
			const dist = rand(3400, 4600);
			spawnSun(sim, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist);
		}
	}
	if (sim.cometCarry > 35 && sim.bodies.length < 70) {
		sim.cometCarry = 0;
		const ang = rand(0, Math.PI * 2);
		const dist = 1800;
		const tx = star.x + rand(-80, 80);
		const ty = star.y + rand(-80, 80);
		const x = star.x + Math.cos(ang) * dist;
		const y = star.y + Math.sin(ang) * dist;
		const d = hypot(tx - x, ty - y) || 1;
		const rock = spawnAsteroid(sim, x, y, (tx - x) / d * 170, (ty - y) / d * 170, true);
		rock.comet = true;
		rock.radius = 10;
		rock.mass = 7;
		rock.volatile = true;
		seedRichness(rock);
	}
	tendFields(sim, dt, events);
	const tier = playerTier(sim);
	const wealth = starWealth(sim);
	const pull = Math.max(0, Math.min(1, wealth.sum / 42));
	const hot = countTier(sim, 3) >= 2;
	const calm = sim.time < 300;
	const haste = 0.9 / (1 + pull * 1.35) * (wealth.prize ? 0.7 : 1);
	const ufoPull = sim.bodies.some((b) => !b.dead && b.kind === "ship" && b.look === 18 && b.team === 0);
	const guestOdds = Math.min(ufoPull ? .9 : .64, (0.26 + pull * 0.38) * (ufoPull ? 2 : 1));
	if (!calm && tier >= 1) sim.fleetCarry += dt;
	let armada = 0;
	for (const b of sim.bodies) if (!b.dead && b.kind === "ship" && b.team === 1 && b.parent < 0) armada++;
	const fleetWait = (hot ? 40 : tier >= 3 ? 48 : tier >= 2 ? 62 : 95) * haste;
	const armadaCap = (hot ? 5 : tier >= 3 ? 4 : tier >= 2 ? 3 : 2) + (pull >= .45 ? 1 : 0) + (wealth.prize ? 1 : 0);
	if (!calm && tier >= 1 && armada < armadaCap && sim.fleetCarry > fleetWait && sim.bodies.length < 90) {
		sim.fleetCarry = 0;
		if (Math.random() < guestOdds) spawnGuest(sim, events);
		else spawnArmada(sim, events);
	}
	const systemCap = Math.min(3, (hot ? 2 : 1) + (pull >= .36 ? 1 : 0) + (wealth.prize ? 1 : 0));
	const systemWait = (hot ? 48 : tier >= 3 ? 62 : tier >= 2 ? 78 : 110) * haste / 1.3;
	if (!calm && tier >= 1 && rivals < systemCap) sim.raiderCarry += dt;
	const owned = playerWorldCount(sim);
	const superOn = sim.bodies.some((b) => !b.dead && b.kind === "rival" && b.look === 9);
	const canSuper = !superOn && tier >= 2 && owned >= 2;
	const mawOn = sim.bodies.some((b) => !b.dead && b.kind === "hole" && b.look === 16);
	const canMaw = !mawOn && !sim.preview && tier >= 2 && owned >= 2;
	if (!calm && tier >= 1 && rivals < systemCap && sim.raiderCarry > systemWait && sim.bodies.length < 150) {
		sim.raiderCarry = 0;
		const prize = lootWorld(sim);
		const aim = prize && Math.floor(prize.life) >= 4 ? Math.atan2(prize.y - star.y, prize.x - star.x) + rand(-.35, .35) : rand(0, Math.PI * 2);
		const makeMaw = canMaw && Math.random() < .065;
		const makeSuper = !makeMaw && canSuper && Math.random() < .16;
		if (Math.random() < guestOdds) spawnGuest(sim, events);
		else if (makeMaw) spawnMaw(sim, aim, rand(4200, 5200));
		else if (makeSuper || sim.bodies.length < 80) spawnSystem(sim, aim, makeSuper ? rand(4000, 4600) : rand(3600, 4600), makeSuper);
	}
	const starNow = starOf(sim);
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "rival" || b.mark !== 0) continue;
		const notice = b.radius >= 80 ? 1560 : 820;
		if (hypot(b.x - starNow.x, b.y - starNow.y) < notice) {
			b.mark = 1;
			events.push({ type: "rival" });
		}
	}
}
var VISIT_BOOST = [
	0,
	.5,
	1,
	1.7,
	2.35,
	2.9
];
var VISIT_SECONDS = [
	0,
	16,
	36,
	64,
	96,
	120
];
function steerShip(ship, star, tx, ty, speed, dt) {
	const dx = tx - ship.x;
	const dy = ty - ship.y;
	const d = hypot(dx, dy) || 1;
	const k = 1 - Math.exp(-8 * dt);
	ship.vx += (star.vx + dx / d * speed - ship.vx) * k;
	ship.vy += (star.vy + dy / d * speed - ship.vy) * k;
	ship.x += ship.vx * dt;
	ship.y += ship.vy * dt;
}
function visitBoost(sim, planet) {
	let bonus = 0;
	const reach = planet.radius + 70;
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.team !== 0 || s.traitor) continue;
		if (s.look === 8 || s.parent === planet.id || s.orbitR > 0 || s.mark < 1) continue;
		if (hypot(s.x - planet.x, s.y - planet.y) > reach) continue;
		bonus += VISIT_BOOST[Math.min(5, s.mark)] ?? 0;
	}
	return Math.min(3.4, bonus) * (1 + .12 * (planet.ranks?.[4] ?? 0));
}
function fireHeal(sim, from, star) {
	const beam = makeBody(sim, "beam", from.x, from.y);
	beam.vx = star.x;
	beam.vy = star.y;
	beam.team = 0;
	beam.ttl = .42;
	beam.parent = from.id;
	beam.radius = 1.4;
	beam.volatile = true;
}
function threatOf(r) {
	return r.kind === "ship" && r.team === 1 || r.kind === "planet" && r.team === 1 || r.kind === "asteroid" && r.comet && r.parent < 0;
}
function allyThreat(sim, ship) {
	const star = starOf(sim);
	let best = null;
	let bestS = Infinity;
	for (const r of sim.bodies) {
		if (r.dead || r === ship || !threatOf(r)) continue;
		let limit = 860;
		let pri = 2;
		if (r.kind === "ship") {
			limit = 1100;
			pri = 0;
		} else if (r.kind === "asteroid") {
			if (hypot(r.x - star.x, r.y - star.y) > 840) continue;
			limit = 500;
			pri = 1;
		} else if (r.kind === "rival") pri = 3;
		const d = hypot(r.x - ship.x, r.y - ship.y);
		if (d > limit) continue;
		const score = pri * 1e4 + d;
		if (score < bestS) {
			bestS = score;
			best = r;
		}
	}
	if (best) {
		ship.orbitR = best.id;
		return best;
	}
	const stickyId = Math.round(ship.orbitR);
	if (stickyId > 0) {
		const keep = sim.bodies.find((r) => r.id === stickyId && !r.dead && threatOf(r));
		if (keep) {
			const leash = keep.kind === "ship" ? 1600 : keep.kind === "asteroid" ? 720 : 1240;
			if (hypot(keep.x - ship.x, keep.y - ship.y) < leash) return keep;
		}
	}
	ship.orbitR = 0;
	return null;
}
function pickVisit(sim, ship, home) {
	const worlds = [];
	const load = /* @__PURE__ */ new Map();
	for (const o of sim.bodies) {
		if (o.dead || o.sinking || o.kind !== "planet" || o.team !== 0 || !o.bound || !o.locked) continue;
		if (o.id === home.id) continue;
		worlds.push(o);
	}
	for (const s of sim.bodies) {
		if (s.dead || s === ship || s.kind !== "ship" || s.team !== 0 || s.traitor) continue;
		if (s.lane > 0) load.set(s.lane, (load.get(s.lane) ?? 0) + 1);
	}
	let pool = worlds.filter((p) => p.id !== ship.captureLock);
	if (pool.length === 0) pool = worlds;
	let best = null;
	let score = Infinity;
	for (const p of pool) {
		const visitors = load.get(p.id) ?? 0;
		const d = hypot(p.x - ship.x, p.y - ship.y);
		const s = p.life * 10 + visitors * 4 + d * .0015;
		if (s < score) {
			score = s;
			best = p;
		}
	}
	return best;
}
function allyDestination(sim, ship, home) {
	if (ship.lane > 0) {
		const current = sim.bodies.find((p) => p.id === ship.lane && !p.dead && !p.sinking && p.kind === "planet" && p.team === 0 && p.bound && p.locked);
		if (current && current.id !== home.id) return current;
	}
	const next = pickVisit(sim, ship, home);
	if (next) {
		if (ship.lane !== next.id) ship.ttl = 0;
		ship.lane = next.id;
		return next;
	}
	ship.lane = home.id;
	return home;
}
function flyVisit(ship, dest, home, star, dt) {
	const alone = dest.id === home.id;
	if (ship.grace > 0 && (alone || dest.id !== ship.lane)) ship.grace = 0;
	if (!alone && ship.grace > 0) {
		ship.grace -= dt;
		ship.x = dest.x;
		ship.y = dest.y;
		ship.vx = dest.vx;
		ship.vy = dest.vy;
		ship.px = dest.x;
		ship.py = dest.y;
		if (ship.grace > 0) return;
		ship.captureLock = dest.id;
		ship.lane = -1;
		const lift = dest.radius + 40;
		const a = ship.angle;
		ship.x = dest.x + Math.cos(a) * lift;
		ship.y = dest.y + Math.sin(a) * lift;
		ship.vx = dest.vx + Math.cos(a) * 70;
		ship.vy = dest.vy + Math.sin(a) * 70;
		return;
	}
	if (!alone) {
		if (hypot(dest.x - ship.x, dest.y - ship.y) < dest.radius + 26) {
			ship.grace = 2;
			ship.lane = dest.id;
			ship.x = dest.x;
			ship.y = dest.y;
			ship.vx = dest.vx;
			ship.vy = dest.vy;
			ship.px = dest.x;
			ship.py = dest.y;
			ship.trail.length = 0;
			if (ship.mark >= 1 && dest.life < lifeCap(dest)) {
				const sec = VISIT_SECONDS[Math.min(5, ship.mark)] ?? 0;
				dest.life = Math.min(lifeCap(dest), dest.life + sec / tierDuration(dest.life));
			}
			return;
		}
		steerShip(ship, star, dest.x, dest.y, 210, dt);
		return;
	}
	const orbitR = 150 + ship.id % 4 * 42;
	if (hypot(dest.x - ship.x, dest.y - ship.y) < orbitR + 22) {
		if (ship.ttl <= 0) ship.ttl = 5.5;
		ship.ttl -= dt;
		ship.angle += dt * .65;
		steerShip(ship, star, dest.x + Math.cos(ship.angle) * orbitR, dest.y + Math.sin(ship.angle) * orbitR, 112, dt);
		if (ship.ttl <= 0) {
			ship.captureLock = dest.id;
			ship.lane = -1;
		}
	} else steerShip(ship, star, dest.x, dest.y, 210, dt);
}
function pressAttack(sim, ship, prey, star, dt, events, fierce = false) {
	ship.orbitR = prey.id;
	const hold = prey.kind === "ship" ? 100 : prey.kind === "planet" ? 172 : prey.kind === "rival" ? 210 : 78;
	const dx = prey.x - ship.x;
	const dy = prey.y - ship.y;
	const dist = hypot(dx, dy) || 1;
	let tx = prey.x;
	let ty = prey.y;
	if (dist < hold) {
		tx = prey.x - dx / dist * hold;
		ty = prey.y - dy / dist * hold;
	}
	const pace = ship.team === 0 ? 1 + .1 * (affinityHome(sim, ship)?.fleet?.[2] ?? 0) : 1;
	const speed = (ship.mark >= 4 ? 504 : prey.kind === "ship" ? fierce ? 460 : 320 : fierce ? 380 : 260) * .7 * pace;
	steerShip(ship, star, tx, ty, speed, dt);
	if (ship.cool > 0 || dist > (ship.mark >= 4 ? 980 : fierce ? 820 : 560)) return;
	const power = ship.mark >= 4 ? 4 : ship.mark >= 3 ? 3 : ship.mark >= 2 ? 2 : 1;
	const civil = prey.kind === "planet" && prey.team === ship.team;
	const obliterate = prey.kind === "planet" && prey.life >= 3;
	if (!civil && (ship.mark >= 5 || ship.mark >= 4 && (prey.kind === "ship" || obliterate))) {
		fireBeam(sim, ship, prey.x, prey.y, events, 0, true);
		ship.cool = .72;
	} else if (!civil && power >= 3 && obliterate) {
		fireBeam(sim, ship, prey.x, prey.y, events, 0);
		ship.cool = fierce ? .85 : 1.15;
	} else {
		fire(sim, ship, prey.x, prey.y, 0, civil ? 2 : Math.min(3, power), events);
		ship.cool = power >= 4 ? .28 : power >= 3 ? .34 : power >= 2 ? .46 : .58;
	}
}
function sacredList(sim) {
	const list = [];
	for (const p of sim.bodies) {
		if (p.dead || p.kind !== "planet" || p.team !== 0 || p.traitor || p.parent === -4) continue;
		if (!p.bound || !p.locked) continue;
		if (p.name === "Earth" || p.name === "Nibiru") list.push(p);
	}
	return list;
}
function threatNear(sim, planet, reach) {
	for (const r of sim.bodies) {
		if (r.dead || r === planet) continue;
		const hostile = r.kind === "rival" || r.kind === "ship" && (r.team === 1 || r.traitor) || r.kind === "planet" && r.team === 1;
		if (!hostile) continue;
		if (hypot(r.x - planet.x, r.y - planet.y) < reach) return true;
	}
	return false;
}
function wardPlanet(sim, scout) {
	const homes = sacredList(sim);
	if (!homes.length) return null;
	const hot = homes.filter((p) => threatNear(sim, p, 1100));
	const pool = hot.length ? hot : atWar(sim) ? homes : null;
	if (!pool) return null;
	return pool[scout.id % pool.length];
}
function guideWard(sim, scout, planet, dt) {
	const star = starOf(sim);
	const ang = scout.id * 1.7 + sim.time * 1.7;
	const orbit = planet.radius + 34;
	const tx = planet.x + Math.cos(ang) * orbit;
	const ty = planet.y + Math.sin(ang) * orbit;
	const dx = tx - scout.x;
	const dy = ty - scout.y;
	const d = hypot(dx, dy) || 1;
	const k = 1 - Math.exp(-6 * dt);
	scout.lane = 4;
	scout.vx += (star.vx + dx / d * 280 - scout.vx) * k;
	scout.vy += (star.vy + dy / d * 280 - scout.vy) * k;
	scout.x += scout.vx * dt;
	scout.y += scout.vy * dt;
}
function wardBlocks(sim, planet) {
	if (!planet || planet.kind !== "planet" || planet.team !== 0) return false;
	if (planet.affinity === 2 && Math.floor(planet.life) >= 3) return true;
	if (planet.name !== "Earth" && planet.name !== "Nibiru") return false;
	for (const s of sim.bodies) {
		if (s.dead || s.kind !== "ship" || s.look !== 8 || s.lane !== 4 || s.team !== 0 || s.traitor) continue;
		if (hypot(s.x - planet.x, s.y - planet.y) < planet.radius + 78) return true;
	}
	return false;
}
function manaHome(sim, ship) {
	if (!ship || ship.traitor || ship.team !== 0 || ship.parent <= 0) return null;
	const home = sim.bodies.find((p) => p.id === ship.parent && !p.dead && p.kind === "planet" && p.team === 0);
	if (!home || home.affinity !== 3 || home.life < 1 || home.parent === -4) return null;
	return home;
}
function dockMana(sim, ship, home, dt) {
	const star = starOf(sim);
	ship.ttl = 0;
	ship.lane = -1;
	ship.orbitR = 0;
	ship.grace = 0;
	const orbit = home.radius + 26 + (ship.id % 5) * 11;
	ship.angle += dt * 0.9;
	const tx = home.x + Math.cos(ship.angle) * orbit;
	const ty = home.y + Math.sin(ship.angle) * orbit;
	const dist = hypot(ship.x - home.x, ship.y - home.y);
	const pace = ship.look === 17 ? 1400 : 480;
	steerShip(ship, star, tx, ty, dist > orbit + 70 ? pace : 150, dt);
	if (dist < home.radius + 96) {
		const stars = Math.max(1, Math.floor(home.life));
		const pace = 1 + Math.min(1, (Number(home.bank) || 0) / 20000);
		sim.mana = (sim.mana || 0) + dt * 0.012 * stars * stars * pace;
	}
}
function sacredPrey(sim) {
	const homes = sacredList(sim);
	if (!homes.length) return null;
	let best = null;
	let bestS = Infinity;
	for (const r of sim.bodies) {
		if (r.dead) continue;
		const hostile = r.kind === "rival" || r.kind === "ship" && (r.team === 1 || r.traitor) || r.kind === "planet" && r.team === 1;
		if (!hostile) continue;
		let near = Infinity;
		for (const h of homes) near = Math.min(near, hypot(r.x - h.x, r.y - h.y));
		if (near > 1200) continue;
		const score = (r.kind === "ship" ? 0 : r.kind === "planet" ? 1 : 2) * 1e4 + near;
		if (score < bestS) {
			bestS = score;
			best = r;
		}
	}
	return best;
}
function tendEmpathy(sim) {
	if (!sim.ashes) sim.ashes = [];
	keepLiving(sim.ashes, (a) => a.until > sim.time - .05);
	if (!empathyField(sim)) return;
	for (const p of sim.bodies) {
		if (p.dead || p.kind !== "planet" || p.team !== 0) continue;
		if (p.traitor) {
			p.traitor = false;
			for (const s of sim.bodies) {
				if (s.dead || s.kind !== "ship" || s.parent !== p.id) continue;
				s.traitor = false;
				if (s.team === 1) s.team = 0;
			}
		}
		if (p.ttl > 0) {
			const foe = sim.bodies.find((o) => o.id === p.ttl && o.kind === "planet");
			if (foe && foe.team === 0) {
				foe.ttl = 0;
				p.ttl = 0;
			}
		}
	}
}
function nibiruRaid(sim, dt, events) {
	if (empathyField(sim)) return;
	sim.raid += dt;
	if (sim.raid < 20) return;
	sim.raid = 0;
	const earth = sim.bodies.find((p) => !p.dead && p.kind === "planet" && p.name === "Earth" && p.team === 0 && p.bound && p.locked && !p.traitor && p.life >= 1);
	const nibiru = sim.bodies.find((p) => !p.dead && p.kind === "planet" && p.name === "Nibiru" && p.team === 0 && p.bound && p.locked && !p.traitor);
	if (!earth || !nibiru || Math.random() >= .1) return;
	if (earth.life >= 4) {
		earth.flash = Math.max(earth.flash, .4);
		nibiru.flash = .3;
		ring(sim, earth.x, earth.y, "#f0a202");
		return;
	}
	earth.life = 0;
	earth.mark = 0;
	earth.shipsOn = false;
	earth.surge = false;
	earth.flash = .8;
	nibiru.flash = .6;
	for (const s of sim.bodies) if (s.kind === "ship" && s.parent === earth.id) kill(s);
	burst(sim, earth.x, earth.y, "#7ec8ff", 16, 90);
	events.push({
		type: "fate",
		kind: "raid",
		name: "Earth"
	});
}
function atWar(sim) {
	const star = starOf(sim);
	for (const r of sim.bodies) {
		if (r.dead) continue;
		if (!(r.kind === "ship" && r.team === 1 || r.kind === "planet" && r.team === 1 || r.kind === "rival")) continue;
		if (hypot(r.x - star.x, r.y - star.y) < 1600) return true;
	}
	return false;
}
function warPrey(sim, ship) {
	let best = null;
	let bestS = Infinity;
	for (const r of sim.bodies) {
		if (r.dead) continue;
		if (!(r.kind === "ship" && r.team === 1 || r.kind === "planet" && r.team === 1)) continue;
		const d = hypot(r.x - ship.x, r.y - ship.y);
		if (d > 2400) continue;
		const score = (r.kind === "ship" ? 0 : 1) * 1e4 + d;
		if (score < bestS) {
			bestS = score;
			best = r;
		}
	}
	return best;
}
function gammaReady(sim) {
	if (!sim || sim.ending || sim.over || (sim.gamma || 0) > 0) return false;
	const mass = massReadout(sim.mass);
	return mass.layer >= 4 && mass.fill >= .9;
}
export function beginGamma(sim) {
	if (!gammaReady(sim)) return false;
	sim.gamma = .001;
	sim.gammaAng = rand(0, Math.PI);
	const star = starOf(sim);
	star.vx = 0;
	star.vy = 0;
	star.flash = 1;
	return true;
}
function gammaOwned(b) {
	if (b.kind === "planet" && b.team === 0) return true;
	if (b.kind === "ship" && b.team === 0) return true;
	if (b.kind === "siege" && b.team === 0) return true;
	if ((b.kind === "sun" || b.kind === "asteroid") && b.team === 0 && (b.bound || b.locked || b.parent > 0)) return true;
	return false;
}
function playGamma(sim, dt, events) {
	sim.gamma += dt;
	const star = starOf(sim);
	const ang = sim.gammaAng || 0;
	const ax = Math.cos(ang);
	const ay = Math.sin(ang);
	star.vx = 0;
	star.vy = 0;
	star.flash = Math.max(star.flash, .8);
	const hues = ["#ffffff", "#9ad7ff", "#c084fc", "#f0c14a", "#5eead4", "#ff7ad9"];
	if (sim.particles.length < 180) {
		for (let side = -1; side <= 1; side += 2) {
			const reach = 40 + sim.gamma * 220;
			const along = rand(star.radius, reach);
			const spread = rand(-18, 18);
			sim.particles.push({
				x: star.x + ax * side * along - ay * spread,
				y: star.y + ay * side * along + ax * spread,
				vx: ax * side * rand(180, 520),
				vy: ay * side * rand(180, 520),
				life: rand(.35, .9),
				max: .9,
				radius: rand(1.1, 3.2),
				color: hues[Math.floor(rand(0, hues.length))] ?? "#ffffff",
				hot: true
			});
		}
	}
	for (const b of sim.bodies) {
		if (b.dead || b === star || !gammaOwned(b)) continue;
		const side = b.id % 2 === 0 ? 1 : -1;
		b.vx += ax * side * 520 * dt;
		b.vy += ay * side * 520 * dt;
		b.x += b.vx * dt;
		b.y += b.vy * dt;
	}
	for (const p of sim.particles) {
		p.life -= dt;
		p.x += p.vx * dt;
		p.y += p.vy * dt;
	}
	keepLiving(sim.particles, (p) => p.life > 0);
	for (const r of sim.rings) r.life -= dt * .35;
	keepLiving(sim.rings, (r) => r.life > 0);
	if (sim.gamma < 7) return;
	finishGamma(sim, events);
}
function finishGamma(sim, events) {
	sim.gamma = 0;
	beginRebirth(sim, "gamma", events);
}
function castFlare(sim, events) {
	if (sim.ending || sim.over || sim.rebirth || (sim.gamma || 0) > 0 || sim.mass < 2) return;
	if (massReadout(sim.mass).layer < 2) return;
	beginRebirth(sim, "hole", events);
}
function advanceFlare(sim, dt, events) {
	if (sim.flareCool > 0) sim.flareCool = Math.max(0, sim.flareCool - dt);
	if (sim.flare <= 0 || sim.flareDur <= 0) return;
	const prev = Math.min(1, sim.flare / sim.flareDur) * sim.flareReach;
	sim.flare += dt;
	const now = Math.min(1, sim.flare / sim.flareDur) * sim.flareReach;
	const star = starOf(sim);
	for (const b of sim.bodies) {
		if (b.dead || b === star) continue;
		const d = hypot(b.x - star.x, b.y - star.y);
		if (d > now + b.radius + 40 || d + b.radius < prev - 40) continue;
		const key = "flare:" + b.id;
		if (sim.once.includes(key)) continue;
		let hit = false;
		if (b.kind === "planet" && b.team === 0 && b.bound && b.locked && b.parent !== -4) {
			const before = Math.floor(b.life);
			b.life = Math.max(0, b.life - 2);
			b.mark = Math.min(b.mark, Math.floor(b.life));
			const lost = before - Math.floor(b.life);
			if (lost > 0) shiftProminence(sim, -0.14 * lost, b);
			b.surge = false;
			if (b.life < 4) b.affinityLock = false;
			if (b.life < 1) b.shipsOn = false;
			burst(sim, b.x, b.y, "#fff6e4", 6, 70);
			hit = true;
		}
		if ((b.kind === "ship" || b.kind === "raider") && d <= sim.flareKill + b.radius) {
			if (b.look === 17) {
				hit = true;
			} else {
			if (b.look === 12 && b.parent < 0) plunderGuest(sim, b, events);
			burst(sim, b.x, b.y, "#fff6e4", 5, 80);
			kill(b);
			hit = true;
			}
		} else if (b.kind === "siege" && b.team === 0) {
			b.cool = Math.max(b.cool, 60);
			b.lifeStun = 0;
			b.flash = .7;
			hit = true;
		}
		if (hit) sim.once.push(key);
	}
	if (sim.flare >= sim.flareDur) sim.flare = 0;
}
function countTier(sim, tier) {
	let n = 0;
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.team !== 0 || !b.bound || !b.locked) continue;
		if (b.life >= tier) n++;
	}
	return n;
}
function spawnSiege(sim) {
	const star = starOf(sim);
	const b = makeBody(sim, "siege", star.x + SIEGE_ORBIT, star.y);
	b.name = "Thanastra";
	b.team = 0;
	b.bound = true;
	b.locked = true;
	b.orbitR = SIEGE_ORBIT;
	b.orbitAng = 0;
	b.radius = 16;
	b.mass = 80;
	b.hp = 800;
	b.maxHp = 800;
	b.life = 0;
	b.parent = -1;
	return b;
}
function updateSiege(sim, dt, events) {
	let siege = sim.bodies.find((b) => !b.dead && b.kind === "siege" && b.team === 0);
	const quiet = !!sim.ateCannon;
	sim.ateCannon = false;
	if (!siege && !sim.forged && countTier(sim, 4) >= 1 && !sim.ending && !sim.over) {
		siege = spawnSiege(sim);
		siege.life = .01;
		siege.mark = 0;
		if (!quiet) events.push({ type: "siege", ready: false });
	}
	if (!siege) {
		if (!sim.forged) return;
		siege = spawnSiege(sim);
		siege.life = 1;
		siege.mark = 1;
		siege.radius = 58;
		events.push({
			type: "siege",
			ready: true
		});
		return;
	}
	if (siege.cool > 0) {
		siege.cool -= dt;
		siege.lifeStun = 0;
		if (siege.life < 1) siege.radius = 16 + siege.life * 42;
		return;
	}
	if (siege.life < 1) {
		const fours = countTier(sim, 4);
		if (fours >= 1) siege.life = Math.min(1, siege.life + dt * (1 + fours) / 900);
		siege.radius = 16 + siege.life * 42;
		const star = starOf(sim);
		siege.angle = Math.atan2(siege.y - star.y, siege.x - star.x) + Math.PI / 2;
		if (siege.life < 1) return;
	}
	siege.radius = 58;
	if (siege.mark === 0) {
		siege.mark = 1;
		sim.forged = true;
		siege.cool = 0;
		events.push({
			type: "siege",
			ready: true
		});
	}
	const star = starOf(sim);
	let prey = null;
	let best = 1100;
	for (const r of sim.bodies) {
		if (r.dead || r.kind !== "planet" || r.team !== 1 || r.life < 3) continue;
		const d = hypot(r.x - star.x, r.y - star.y);
		if (d < best) {
			best = d;
			prey = r;
		}
	}
	if (!prey) {
		siege.angle = Math.atan2(siege.y - star.y, siege.x - star.x) + Math.PI / 2;
		siege.lifeStun = Math.max(0, siege.lifeStun - dt * .8);
		return;
	}
	siege.anchorX = prey.x;
	siege.anchorY = prey.y;
	siege.lifeStun = Math.min(3, siege.lifeStun + dt);
	siege.angle = Math.atan2(prey.y - siege.y, prey.x - siege.x);
	siege.flash = .35;
	if (siege.lifeStun < 3) return;
	const ax = siege.x;
	const ay = siege.y;
	const dx = prey.x - ax;
	const dy = prey.y - ay;
	const len = hypot(dx, dy) || 1;
	const nx = dx / len;
	const ny = dy / len;
	const ex = prey.x + nx * 48;
	const ey = prey.y + ny * 48;
	const beamW = 18;
	const doomed = [];
	let starHit = false;
	for (const o of sim.bodies) {
		if (o.dead || o === siege || o.kind === "beam") continue;
		const abx = ex - ax;
		const aby = ey - ay;
		const apx = o.x - ax;
		const apy = o.y - ay;
		const ab2 = abx * abx + aby * aby || 1;
		let t = (apx * abx + apy * aby) / ab2;
		t = Math.max(0, Math.min(1, t));
		const dist = hypot(o.x - (ax + abx * t), o.y - (ay + aby * t));
		if (dist > o.radius + beamW) continue;
		if (o.kind === "star") starHit = true;
		else doomed.push(o);
	}
	for (const o of doomed) {
		if (o.dead) continue;
		if (o.kind === "planet") shatterPlanet(sim, o, events);
		else if (o.look === 12) continue;
		else if (o.kind === "rival") destroyRival(sim, o, events);
		else {
			burst(sim, o.x, o.y, "#ff3b30", 6, 70);
			kill(o);
		}
	}
	const beam = makeBody(sim, "beam", siege.x, siege.y);
	beam.vx = ex;
	beam.vy = ey;
	beam.team = 0;
	beam.ttl = .28;
	beam.parent = siege.id;
	beam.radius = 8;
	beam.look = 2;
	for (let i = 0; i < 10; i++) {
		const u = i / 9;
		burst(sim, ax + (ex - ax) * u, ay + (ey - ay) * u, i % 2 ? "#ff4a3a" : "#ffd0c8", 1, 24);
	}
	ring(sim, prey.x, prey.y, "#ff3b30");
	siege.lifeStun = 0;
	siege.cool = 10;
	sim.score += 800;
	events.push({
		type: "shot",
		heavy: true
	});
	events.push({ type: "zap" });
	if (starHit && !sim.over && !sim.ending) {
		const star = starOf(sim);
		star.flash = 1;
		sim.over = true;
		sim.deathSent = true;
		events.push({
			type: "dead",
			how: "break"
		});
	}
}
function guestCount(sim) {
	let n = 0;
	for (const b of sim.bodies) if (!b.dead && b.kind === "ship" && b.look === 12 && b.parent < 0) n++;
	return n;
}
function giftCount(sim) {
	let n = 0;
	for (const b of sim.bodies) if (!b.dead && isOreWorld(b)) n++;
	return n;
}
function looseGift(sim, scout) {
	let best = null;
	let bestD = 9000;
	for (const b of sim.bodies) {
		if (b.dead || b.sinking || b.bound || b.locked) continue;
		if (!isOreWorld(b)) continue;
		if (scout && claimedByScout(sim, scout, b.id)) continue;
		const d = hypot(b.x - (scout ? scout.x : b.x), b.y - (scout ? scout.y : b.y));
		if (d < bestD) {
			bestD = d;
			best = b;
		}
	}
	return best;
}
function blinkGuest(guest, x, y) {
	guest.x = x;
	guest.y = y;
	guest.vx = 0;
	guest.vy = 0;
	guest.flash = .35;
}
function dropGift(sim, _guest) {
	placeMonolith(sim);
}
function ensureHomeSaucer(sim, planet) {
	if (!planet || planet.dead || planet.team !== 0) return;
	for (const s of sim.bodies) if (!s.dead && s.kind === "ship" && s.look === 12 && s.parent === planet.id) return;
	const s = makeBody(sim, "ship", planet.x + planet.radius + 18, planet.y);
	s.look = 12;
	s.team = 0;
	s.parent = planet.id;
	s.name = "Saucer";
	s.radius = 18;
	s.mass = 8;
	s.hp = 2400;
	s.maxHp = 2400;
	s.mark = 5;
	s.vx = planet.vx;
	s.vy = planet.vy;
	s.hue = 196;
	s.orbitR = rand(1, 3);
}
function systemThreat(sim) {
	const star = starOf(sim);
	let best = null;
	let bestD = 1400;
	for (const r of sim.bodies) {
		if (r.dead) continue;
		const bad = r.kind === "ship" && r.team === 1 || r.kind === "planet" && r.team === 1 || r.kind === "rival" || r.kind === "siege" && r.team === 1;
		if (!bad) continue;
		const d = hypot(r.x - star.x, r.y - star.y);
		if (d < bestD) {
			bestD = d;
			best = r;
		}
	}
	return best;
}
function nearestFreeSun(sim) {
	const star = starOf(sim);
	let best = null;
	let bestD = 1e9;
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "sun" || b.locked || b.bound || b.look === 11 || b.team === 1 || b.sinking) continue;
		const d = hypot(b.x - star.x, b.y - star.y);
		if (d < bestD) {
			bestD = d;
			best = b;
		}
	}
	return best;
}
function guideHomeSaucer(sim, saucer, dt, events) {
	const star = starOf(sim);
	const threat = systemThreat(sim);
	if (threat) {
		saucer.grace = 0;
		const d = hypot(threat.x - saucer.x, threat.y - saucer.y);
		if (d > 260) {
			const ang = rand(0, Math.PI * 2);
			blinkGuest(saucer, threat.x + Math.cos(ang) * 160, threat.y + Math.sin(ang) * 160);
			saucer.vx = threat.vx;
			saucer.vy = threat.vy;
			ring(sim, saucer.x, saucer.y, "#9fd7ff");
		}
		saucer.cool -= dt;
		pulseDisc(sim, saucer, threat, 0, events);
		return;
	}
	const cargo = saucer.ttl > 0 ? sim.bodies.find((b) => b.id === saucer.ttl && !b.dead && b.kind === "sun" && !b.locked) : null;
	if (cargo && sunOpen(sim)) {
		saucer.grace = 0;
		const ang = rand(0, Math.PI * 2);
		const dist = star.radius + cargo.radius + 120;
		blinkGuest(saucer, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist);
		saucer.vx = star.vx;
		saucer.vy = star.vy;
		cargo.x = saucer.x;
		cargo.y = saucer.y;
		cargo.vx = star.vx;
		cargo.vy = star.vy;
		cargo.locked = false;
		cargo.bound = false;
		if (settleScoutWorld(sim, cargo, events)) saucer.ttl = 0;
		return;
	}
	if (saucer.ttl > 0 && !cargo) saucer.ttl = 0;
	const sun = nearestFreeSun(sim);
	if (sun) {
		blinkGuest(saucer, sun.x + sun.radius + 24, sun.y);
		saucer.vx = sun.vx;
		saucer.vy = sun.vy;
		saucer.ttl = sun.id;
		saucer.grace = .4;
		return;
	}
	saucer.orbitR -= dt;
	saucer.grace = 0.3;
	if (saucer.orbitR <= 0) {
		const ang = rand(0, Math.PI * 2);
		const dist = rand(7200, 11000);
		blinkGuest(saucer, star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist);
		saucer.orbitR = rand(5, 9);
	}
}
function plunderGuest(sim, guest, events) {
	const gold = rand(280, 460);
	const gems = rand(8e7, 1.5e8);
	const he3 = rand(2.2e8, 4e8);
	sim.gold += gold;
	sim.gems += gems;
	sim.he3 += he3;
	emitOre(events, [
		{ kind: "gold", amount: gold },
		{ kind: "gem", amount: gems },
		{ kind: "he3", amount: he3 }
	], guest.x, guest.y);
	const home = sim.bodies.find((p) => p.id === guest.anchorY && !p.dead && p.kind === "planet");
	if (!home || home.team === 1) return;
	const star = starOf(sim);
	const ang = rand(0, Math.PI * 2);
	const dist = rand(640, 860);
	home.x = star.x + Math.cos(ang) * dist;
	home.y = star.y + Math.sin(ang) * dist;
	home.vx = star.vx;
	home.vy = star.vy;
	home.look = 0;
	home.team = 1;
	home.volatile = true;
	home.bound = false;
	home.locked = false;
	home.parent = -1;
	home.life = Math.max(3, home.life);
	home.mark = Math.max(3, Math.floor(home.life));
	home.shipsOn = true;
	home.captureLock = 6;
	home.hp = Math.max(home.hp, 220);
	home.maxHp = Math.max(home.maxHp, 220);
	for (let i = 0; i < 5; i++) {
		const s = spawnShip(sim, home, i * 1.2);
		s.team = 1;
		s.mark = 3;
		s.hp = 160;
		s.maxHp = 160;
		s.vx = home.vx;
		s.vy = home.vy;
	}
	events.push({ type: "fate", kind: "rogue", name: home.name });
}
function guestHome(sim, guest) {
	const star = starOf(sim);
	const names = ["Halcyon", "Aether", "Celaeno", "Calypso", "Nimbus", "Asterope"];
	const ang = rand(0, Math.PI * 2);
	const dist = rand(2100, 3200);
	const home = makeBody(sim, "planet", star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist);
	home.name = names[Math.floor(rand(0, names.length))] ?? "Halcyon";
	home.look = 11;
	home.team = 0;
	home.radius = rand(13, 16);
	home.mass = 16;
	home.hp = 120;
	home.maxHp = 120;
	home.life = rand(1, 2.4);
	home.mark = Math.floor(home.life);
	home.hue = rand(160, 210);
	home.bound = false;
	home.locked = false;
	home.parent = -1;
	home.captureLock = 40;
	home.spin = worldSpin(home.name, 11);
	seedRichness(home);
	guest.anchorY = home.id;
}
function blessLanding(sim, world, events) {
	if (!world || world.dead || world.kind !== "planet" || world.team !== 0 || world.life >= 4) return false;
	const next = Math.min(4, Math.floor(world.life) + 1);
	if (next <= Math.floor(world.life)) return false;
	world.life = next;
	world.mark = next;
	world.flash = .45;
	ring(sim, world.x, world.y, "#7dffb0");
	events.push({ type: "life", stage: next, name: world.name });
	return true;
}
function playerVisitWorld(sim, guest) {
	const worlds = [];
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.team !== 0 || !b.bound || !b.locked || b.parent === -4) continue;
		worlds.push(b);
	}
	if (!worlds.length) return null;
	const ripe = worlds.filter((b) => b.life < 4);
	const pool = ripe.length ? ripe : worlds;
	return pool[Math.floor(rand(0, pool.length))] ?? null;
}
function spawnGuest(sim, events) {
	const room = sim.bodies.some((b) => !b.dead && b.kind === "ship" && b.look === 18 && b.team === 0) ? 4 : 2;
	if (guestCount(sim) >= room) return false;
	const star = starOf(sim);
	const ang = rand(0, Math.PI * 2);
	const dist = rand(320, 680);
	const s = makeBody(sim, "ship", star.x + Math.cos(ang) * dist, star.y + Math.sin(ang) * dist);
	s.look = 12;
	s.team = 0;
	s.parent = -1;
	s.name = "Visitor";
	s.radius = 22;
	s.mass = 48;
	s.hp = 9000;
	s.maxHp = 9000;
	s.mark = 4;
	s.vx = star.vx;
	s.vy = star.vy;
	s.worm = rand(46, 74);
	s.orbitR = rand(5, 9);
	s.banner = 5;
	s.hue = 196;
	s.affinity = 0;
	s.lifeStun = rand(12, 26);
	s.anchorX = 0;
	s.anchorY = 0;
	guestHome(sim, s);
	ring(sim, s.x, s.y, "#7ec8ff");
	events.push({ type: "guest" });
	return true;
}
function guideGuest(sim, guest, dt, events) {
	const star = starOf(sim);
	guest.worm -= dt;
	guest.angle += dt * 1.4;
	let foe = null;
	let foeD = 860;
	for (const r of sim.bodies) {
		if (r.dead || r === guest) continue;
		const bad = r.kind === "ship" && r.team === 1 || r.kind === "planet" && r.team === 1 || r.kind === "rival" || r.kind === "siege" && r.team === 1;
		if (!bad) continue;
		const d = hypot(r.x - guest.x, r.y - guest.y);
		if (d < foeD) {
			foeD = d;
			foe = r;
		}
	}
	if (foe) {
		guest.cool -= dt;
		guest.ttl -= dt;
		if (guest.ttl <= 0) {
			const ang = rand(0, Math.PI * 2);
			const hop = rand(140, 260);
			blinkGuest(guest, foe.x + Math.cos(ang) * hop, foe.y + Math.sin(ang) * hop);
			guest.vx = foe.vx;
			guest.vy = foe.vy;
			ring(sim, guest.x, guest.y, "#9fd7ff");
			guest.ttl = rand(1.6, 2.6);
		}
		const dx = foe.x - guest.x;
		const dy = foe.y - guest.y;
		const d = hypot(dx, dy) || 1;
		const k = 1 - Math.exp(-4 * dt);
		guest.vx += (foe.vx + -dy / d * 90 - guest.vx) * k;
		guest.vy += (foe.vy + dx / d * 90 - guest.vy) * k;
		guest.x += guest.vx * dt;
		guest.y += guest.vy * dt;
		if (d < 900) pulseDisc(sim, guest, foe, 0, events);
		return;
	}
	const world = guest.anchorX > 0 ? sim.bodies.find((p) => p.id === guest.anchorX && !p.dead && p.kind === "planet" && p.team === 0 && p.bound) : null;
	if ((guest.affinity === 1 || guest.affinity === 2) && !world) guest.affinity = 0;
	if (guest.affinity === 1 && world) {
		const dx = world.x - guest.x;
		const dy = world.y - guest.y;
		const d = hypot(dx, dy) || 1;
		const k = 1 - Math.exp(-2.6 * dt);
		guest.vx += (world.vx + dx / d * 220 - guest.vx) * k;
		guest.vy += (world.vy + dy / d * 220 - guest.vy) * k;
		guest.x += guest.vx * dt;
		guest.y += guest.vy * dt;
		if (d < world.radius + 24) {
			blessLanding(sim, world, events);
			guest.affinity = 2;
			guest.grace = 2;
			guest.worm = Math.max(guest.worm, rand(150, 210));
			guest.lifeStun = .15;
			guest.x = world.x;
			guest.y = world.y;
			guest.vx = world.vx;
			guest.vy = world.vy;
			ring(sim, world.x, world.y, "#7dffb0");
		}
		return;
	}
	if (guest.affinity === 2 && world) {
		if (guest.grace > 0) {
			guest.grace -= dt;
			guest.x = world.x;
			guest.y = world.y;
			guest.vx = world.vx;
			guest.vy = world.vy;
			return;
		}
		guest.lifeStun -= dt;
		if (guest.lifeStun <= 0) {
			const next = playerVisitWorld(sim, guest);
			if (next) guest.anchorX = next.id;
			guest.lifeStun = rand(16, 30);
		}
		const tx = world.x + Math.cos(guest.angle) * (world.radius + 48);
		const ty = world.y + Math.sin(guest.angle) * (world.radius + 48);
		const dx = tx - guest.x;
		const dy = ty - guest.y;
		const d = hypot(dx, dy) || 1;
		const k = 1 - Math.exp(-2.2 * dt);
		guest.vx += (world.vx + dx / d * 160 - guest.vx) * k;
		guest.vy += (world.vy + dy / d * 160 - guest.vy) * k;
		guest.x += guest.vx * dt;
		guest.y += guest.vy * dt;
		return;
	}
	if (guest.affinity === 0) {
		guest.lifeStun -= dt;
		if (guest.lifeStun <= 0) {
			const next = playerVisitWorld(sim, guest);
			if (next && Math.random() < .62) {
				guest.affinity = 1;
				guest.anchorX = next.id;
			}
			guest.lifeStun = rand(16, 34);
		}
	}
	const away = hypot(guest.x - star.x, guest.y - star.y);
	if (away > 980) {
		const ang = rand(0, Math.PI * 2);
		blinkGuest(guest, star.x + Math.cos(ang) * rand(280, 620), star.y + Math.sin(ang) * rand(280, 620));
		guest.vx = star.vx;
		guest.vy = star.vy;
		ring(sim, guest.x, guest.y, "#7ec8ff");
	}
	guest.orbitR -= dt;
	if (guest.orbitR <= 0) {
		dropGift(sim, guest);
		const ang = rand(0, Math.PI * 2);
		blinkGuest(guest, star.x + Math.cos(ang) * rand(260, 700), star.y + Math.sin(ang) * rand(260, 700));
		guest.vx = star.vx;
		guest.vy = star.vy;
		ring(sim, guest.x, guest.y, "#d6ecff");
		guest.orbitR = rand(6, 11);
	} else {
		const ang = guest.angle * .35;
		const tx = star.x + Math.cos(ang) * 480;
		const ty = star.y + Math.sin(ang) * 480;
		const dx = tx - guest.x;
		const dy = ty - guest.y;
		const d = hypot(dx, dy) || 1;
		const k = 1 - Math.exp(-2.2 * dt);
		guest.vx += (star.vx + dx / d * 160 - guest.vx) * k;
		guest.vy += (star.vy + dy / d * 160 - guest.vy) * k;
		guest.x += guest.vx * dt;
		guest.y += guest.vy * dt;
	}
	if (guest.worm <= 0) {
		ring(sim, guest.x, guest.y, "#d6ecff");
		kill(guest);
	}
}
function spawnEnemySiege(sim, rival) {
	const ang = rand(0, Math.PI * 2);
	const orbitR = rival.radius + 230;
	const b = makeBody(sim, "siege", rival.x + Math.cos(ang) * orbitR, rival.y + Math.sin(ang) * orbitR);
	b.name = "Thanastra";
	b.team = 1;
	b.parent = rival.id;
	b.radius = 22;
	b.mass = 70;
	b.hp = 900;
	b.maxHp = 900;
	b.life = 1;
	b.mark = 1;
	b.orbitR = orbitR;
	b.orbitAng = ang;
	b.cool = rand(8, 16);
	b.bound = false;
	b.locked = false;
	return b;
}
function updateEnemySiege(sim, dt, events) {
	for (const siege of sim.bodies) {
		if (siege.dead || siege.kind !== "siege" || siege.team !== 1) continue;
		const host = sim.bodies.find((r) => r.id === siege.parent && !r.dead && r.kind === "rival");
		if (!host) {
			kill(siege);
			continue;
		}
		siege.orbitAng += dt * .4;
		siege.x = host.x + Math.cos(siege.orbitAng) * siege.orbitR;
		siege.y = host.y + Math.sin(siege.orbitAng) * siege.orbitR;
		siege.vx = host.vx;
		siege.vy = host.vy;
		if (siege.cool > 0) {
			siege.cool -= dt;
			siege.lifeStun = 0;
			continue;
		}
		let prey = null;
		let best = 1e9;
		for (const r of sim.bodies) {
			if (r.dead) continue;
			const guest = r.kind === "ship" && r.look === 12;
			const world = r.kind === "planet" && r.team === 0 && (r.bound || r.locked);
			const craft = r.kind === "ship" && r.team === 0 && r.look !== 12 && r.look !== 8;
			const cannon = r.kind === "siege" && r.team === 0;
			if (!guest && !world && !craft && !cannon) continue;
			const d = hypot(r.x - siege.x, r.y - siege.y);
			if (d > 1500) continue;
			const life = world ? Math.floor(r.life) : 0;
			const score = cannon ? d - 4200 : (life >= 4 ? 0 : guest ? 1 : craft ? 2 : 3) * 10000 + d;
			if (score < best) {
				best = score;
				prey = r;
			}
		}
		if (!prey) {
			siege.angle += dt * 0.4;
			siege.lifeStun = Math.max(0, siege.lifeStun - dt);
			continue;
		}
		siege.angle = Math.atan2(prey.y - siege.y, prey.x - siege.x);
		siege.anchorX = prey.x;
		siege.anchorY = prey.y;
		siege.lifeStun = Math.min(3, siege.lifeStun + dt);
		siege.flash = .3;
		if (siege.lifeStun < 3) continue;
		const ax = siege.x;
		const ay = siege.y;
		const dx = prey.x - ax;
		const dy = prey.y - ay;
		const len = hypot(dx, dy) || 1;
		const nx = dx / len;
		const ny = dy / len;
		if (shieldUp(sim)) {
			const star = starOf(sim);
			const shell = influenceOf(sim) * 1.08;
			if (hypot(ax - star.x, ay - star.y) > shell) {
				const ox = star.x - ax;
				const oy = star.y - ay;
				const toward = ox * nx + oy * ny;
				const perp = hypot(ox - nx * toward, oy - ny * toward);
				if (toward > 0 && perp < shell) {
					const along = Math.sqrt(Math.max(0, shell * shell - perp * perp));
					const hitAt = toward - along;
					if (hitAt < len) {
						hurtShield(sim, 90);
						const beam = makeBody(sim, "beam", siege.x, siege.y);
						beam.vx = ax + nx * Math.max(8, hitAt);
						beam.vy = ay + ny * Math.max(8, hitAt);
						beam.team = 1;
						beam.ttl = .28;
						beam.parent = siege.id;
						beam.radius = 8;
						beam.look = 2;
						siege.lifeStun = 0;
						siege.cool = 14;
						events.push({ type: "shot", heavy: true });
						events.push({ type: "zap" });
						continue;
					}
				}
			}
		}
		const ex = prey.x + nx * 40;
		const ey = prey.y + ny * 40;
		for (const o of sim.bodies) {
			if (o.dead || o === siege || o.kind === "beam" || o.kind === "bolt") continue;
			const abx = ex - ax;
			const aby = ey - ay;
			const apx = o.x - ax;
			const apy = o.y - ay;
			const ab2 = abx * abx + aby * aby || 1;
			let t = (apx * abx + apy * aby) / ab2;
			t = Math.max(0, Math.min(1, t));
			if (hypot(o.x - (ax + abx * t), o.y - (ay + aby * t)) > o.radius + 16) continue;
			if (o.kind === "star") hurtStar(sim, 36, events);
			else if (o.kind === "siege" && o.team === 0) {
				o.hp -= 260;
				o.flash = .5;
				if (o.hp <= 0) ruinThanastra(sim, o, events);
			} else if (o.look === 12 || o.kind === "ship" && o.team === 0) {
				burst(sim, o.x, o.y, "#ffb4a8", 10, 70);
				kill(o);
			} else if (o.kind === "planet" && o.team === 0) shatterPlanet(sim, o, events);
		}
		const beam = makeBody(sim, "beam", siege.x, siege.y);
		beam.vx = ex;
		beam.vy = ey;
		beam.team = 1;
		beam.ttl = .28;
		beam.parent = siege.id;
		beam.radius = 8;
		beam.look = 2;
		ring(sim, prey.x, prey.y, "#ff3b30");
		siege.lifeStun = 0;
		siege.cool = 14;
		events.push({ type: "shot", heavy: true });
		events.push({ type: "zap" });
	}
}
function spawnArmada(sim, events) {
	const star = starOf(sim);
	const tier = playerTier(sim);
	const rim = ringRadius(sim);
	const n = tier >= 3 ? 4 + Math.floor(rand(0, 3)) : tier >= 2 ? 3 : 2;
	const base = rand(0, Math.PI * 2);
	for (let i = 0; i < n; i++) {
		const a = base + i / n * Math.PI * 2;
		const R = rim + rand(-20, 70);
		const s = makeBody(sim, "ship", star.x + Math.cos(a) * R, star.y + Math.sin(a) * R);
		s.team = 1;
		s.parent = -1;
		s.radius = 6.4;
		s.mass = .6;
		s.mark = tier >= 3 && i === 0 ? 3 : Math.min(tier, 2);
		s.hp = 42;
		s.maxHp = 42;
		s.lane = 6;
		s.orbitR = R;
		s.orbitAng = a;
		s.lifeStun = 8 + rand(0, 1.5);
		s.banner = i === 0 ? 1 : 0;
		s.vx = star.vx;
		s.vy = star.vy;
	}
}
function attackTarget(sim, ship) {
	const star = starOf(sim);
	let craft = null;
	let craftD = Infinity;
	let world = null;
	let worldD = Infinity;
	let cannon = null;
	let cannonD = Infinity;
	for (const r of sim.bodies) {
		if (r.dead || r === ship) continue;
		const d = hypot(r.x - ship.x, r.y - ship.y);
		if (r.kind === "siege" && r.team === 0) {
			const score = r.life >= 1 ? d * .15 - 2800 : d;
			if (score < cannonD) {
				cannonD = score;
				cannon = r;
			}
		} else if (r.kind === "ship" && r.team === 0 && d < craftD) {
			craftD = d;
			craft = r;
		} else if (r.kind === "planet" && r.team === 0 && !r.traitor && r.id !== ship.parent && r.life > 0) {
			if (earthSanctum(r)) {
				const home = bodyById.get(ship.parent);
				const parentPlanet = home ? home.kind === "planet" : sim.bodies.some((p) => p.id === ship.parent && p.kind === "planet");
				if (parentPlanet) continue;
			}
			const life = Math.floor(r.life);
			const score = life >= 4 ? d * .12 - 2400 : d - life * 90;
			if (score < worldD) {
				worldD = score;
				world = r;
			}
		}
	}
	if (cannon && cannon.life >= 1 && (!craft || craftD > 200)) return cannon;
	if (world && Math.floor(world.life) >= 4 && (!craft || craftD > 260)) return world;
	return craft ?? cannon ?? world ?? star;
}
function keepLiving(list, pred) {
	let w = 0;
	for (let i = 0; i < list.length; i++) if (pred(list[i], i)) list[w++] = list[i];
	list.length = w;
}
var bodyById = new Map();
function reindexBodies(sim) {
	bodyById.clear();
	const list = sim.bodies;
	for (let i = 0; i < list.length; i++) bodyById.set(list[i].id, list[i]);
}
function pairCollide(sim, events) {
	const list = sim.bodies;
	const live = [];
	let maxR = 48;
	for (let i = 0; i < list.length; i++) {
		const a = list[i];
		if (a.dead || a.kind === "hole" || a.kind === "beam") continue;
		if (a.radius > maxR) maxR = a.radius;
		live.push(a);
	}
	const n = live.length;
	if (n < 2) return;
	const cell = Math.max(96, maxR * 2);
	const buckets = new Map();
	for (let i = 0; i < n; i++) {
		const a = live[i];
		const key = Math.floor(a.x / cell) + ":" + Math.floor(a.y / cell);
		let bucket = buckets.get(key);
		if (!bucket) {
			bucket = [];
			buckets.set(key, bucket);
		}
		bucket.push(a);
	}
	for (let i = 0; i < n; i++) {
		const a = live[i];
		const ix = Math.floor(a.x / cell);
		const iy = Math.floor(a.y / cell);
		for (let oy = -1; oy <= 1; oy++) {
			for (let ox = -1; ox <= 1; ox++) {
				const bucket = buckets.get((ix + ox) + ":" + (iy + oy));
				if (!bucket) continue;
				for (let k = 0; k < bucket.length; k++) {
					const b = bucket[k];
					if (b.id <= a.id) continue;
					if (a.kind === "ship" && b.kind === "ship" && a.team === b.team) continue;
					if (a.kind === "ship" && b.kind === "asteroid") continue;
					if (b.kind === "ship" && a.kind === "asteroid") continue;
					const reach = a.radius + b.radius;
					const dx = a.x - b.x;
					const dy = a.y - b.y;
					if (dx * dx + dy * dy >= reach * reach) continue;
					handleCollision(sim, a, b, events);
				}
			}
		}
	}
}
export function stepSim(sim: Sim, dt: number, input: Input): SimEvent[] {
	const events = [];
	sim.time += dt;
	if ((sim.ascend || 0) > 0) sim.ascend = Math.max(0, sim.ascend - dt);
	if (!sim.ending && !sim.over && !sim.rebirth && !(sim.gamma > 0)) {
		const pace = [1, .6, .1, .1, .1][massReadout(sim.mass).layer] ?? 1;
		sim.years += dt / pace;
	}
	if ((sim.sanctMed || 0) > sim.years) sim.years = sim.sanctMed || 0;
	if (sim.rebirth) {
		playRebirth(sim, dt, events);
		return events;
	}
	if (sim.ending) {
		playEnding(sim, dt, events);
		return events;
	}
	if ((sim.gamma || 0) > 0) {
		playGamma(sim, dt, events);
		return events;
	}
	if (sim.over) {
		sim.overTime += dt;
		sim.shake *= Math.exp(-3 * dt);
		for (const p of sim.particles) {
			p.life -= dt;
			p.x += p.vx * dt;
			p.y += p.vy * dt;
		}
		keepLiving(sim.particles, (p) => p.life > 0);
		for (const r of sim.rings) r.life -= dt * .8;
		keepLiving(sim.rings, (r) => r.life > 0);
		return events;
	}
	reindexBodies(sim);
	const star = starOf(sim);
	const mag = hypot(input.ax, input.ay);
	let scale = 1;
	if (mag > 1) scale = 1 / mag;
	const layer = massReadout(sim.mass).layer;
	const heft = 1 + .05 * layer;
	const drive = (1 + .08 * (star.ranks?.[2] ?? 0)) * heft;
	const tvx = input.ax * scale * 680 * drive * dt;
	const tvy = input.ay * scale * 680 * drive * dt;
	if (mag > .01) {
		const ox = star.vx;
		const oy = star.vy;
		star.vx += tvx;
		star.vy += tvy;
		if (layer > 0) {
			const ax = input.ax * scale;
			const ay = input.ay * scale;
			const along = star.vx * ax + star.vy * ay;
			const px = star.vx - ax * along;
			const py = star.vy - ay * along;
			const keep = Math.exp(-.05 * layer * 8 * dt);
			star.vx = ax * along + px * keep;
			star.vy = ay * along + py * keep;
		}
		const sp = hypot(star.vx, star.vy);
		const cap = 540 * heft;
		if (sp > cap) {
			star.vx = star.vx / sp * cap;
			star.vy = star.vy / sp * cap;
		}
		const dvx = star.vx - ox;
		const dvy = star.vy - oy;
		for (const b of sim.bodies) {
			if (b.dead) continue;
			if (b.team !== 0) {
				const orbiting = b.locked && b.bound && b.parent < 0 && (b.kind === "planet" || b.kind === "asteroid" || b.kind === "sun");
				if (!orbiting) continue;
			}
			if (b.kind === "ship") {
				const home = bodyById.get(b.parent);
				if (home && home.kind === "planet" && home.parent === -4) continue;
			}
			const escort = b.kind === "ship";
			const glued = b.locked && (b.kind === "planet" || b.kind === "asteroid" || b.kind === "sun" || b.kind === "siege");
			const riding = b.bound && (b.kind === "planet" || b.kind === "asteroid" || b.kind === "sun" || b.kind === "siege");
			if (!glued && !riding && !escort) continue;
			const share = glued || escort ? 1 : .92;
			b.vx += dvx * share;
			b.vy += dvy * share;
		}
		sim.thrustX = input.ax * scale;
		sim.thrustY = input.ay * scale;
		spark(sim, star, input.ax * scale, input.ay * scale);
	} else {
		sim.thrustX = 0;
		sim.thrustY = 0;
	}
	if (input.pick) pickBody(sim, input.pick.x, input.pick.y);
	if (input.absorbEdge) {
		const ev = input.absorbChain ? absorbNextInOrbit(sim, events) : absorbNearest(sim, events);
		if (ev) events.push(ev);
	} else if (input.releaseEdge) {
		const ev = releaseNearest(sim, events, input.releasePower || 1);
		if (ev) events.push(ev);
	}
	if (input.flareEdge) castFlare(sim, events);
	updateBound(sim, events);
	const planets = [];
	const rivals = [];
	const hauled = new Set();
	for (const b of sim.bodies) {
		if (b.dead) continue;
		if (b.kind === "planet") planets.push(b);
		else if (b.kind === "rival") rivals.push(b);
		if (b.look === 8) hauled.add(b.ttl);
	}
	for (const b of sim.bodies) {
		if (b.dead || b === star || b.sinking) continue;
		if (b.kind === "ship" || b.kind === "bolt" || b.kind === "beam" || b.kind === "raider" || b.kind === "rival" || b.kind === "hole") continue;
		if (b.kind === "asteroid" && b.parent < 0 && b.grace <= 0 && !isOreWorld(b) && !hauled.has(b.id)) for (const p of planets) {
			if (!p.locked || p.team !== 0) continue;
			const d = hypot(b.x - p.x, b.y - p.y);
			const rel = hypot(b.vx - p.vx, b.vy - p.vy);
			if (d < p.radius + 40 && rel < 170 && lockMoon(sim, p, b)) {
				events.push({
					type: "capture",
					kind: "asteroid"
				});
				break;
			}
		}
		if (b.look === 11 && (b.kind === "planet" || b.kind === "sun")) continue;
		if (b.locked && (b.kind === "asteroid" || b.kind === "sun" || b.kind === "siege" || b.kind === "planet" && b.bound)) {
			if (b.kind === "asteroid" && isOreWorld(b)) {
				if (b.name === "Nugget") b.name = "Gold Ingot";
				else if (b.name === "Diamond") b.name = "Crystal King";
				spinMonolith(sim, b, dt);
			}
			continue;
		}
		if (b.captureLock > 0) continue;
		if (b.kind === "planet" && b.parent === -4) continue;
		if (b.kind === "planet" && b.bound) {
			laneSpring(sim, b, dt);
			continue;
		}
		const limit = b.bound ? influenceOf(sim) : tugOf(sim);
		pullToward(b, star.x, star.y, 100, dt, limit);
		if (b.kind === "asteroid") {
			for (const p of planets) {
				if (p.dead || p === b) continue;
				pullToward(b, p.x, p.y, p.mass * .55, dt, p.radius * 9);
			}
			for (let r = 0; r < rivals.length; r++) pullToward(b, rivals[r].x, rivals[r].y, rivals[r].mass, dt, 240);
		}
	}
	star.spin = 0.5 * (1 + massReadout(sim.mass).layer);
	for (const b of sim.bodies) {
		if (b.dead || b.sinking || b.kind === "ship" || b.kind === "beam") continue;
		b.x += b.vx * dt;
		b.y += b.vy * dt;
		if (b.kind === "star") sim.travel += hypot(b.vx, b.vy) * dt;
		b.angle += b.spin * dt;
		if (b.captureLock > 0) b.captureLock -= dt;
		if (b.grace > 0) b.grace -= dt;
		if (b.flash > 0) b.flash -= dt;
		if (b.dawn > 0) b.dawn -= dt;
		if (b.banner > 0) b.banner -= dt;
		if (b.lifeStun > 0 && b.kind !== "siege") b.lifeStun -= dt;
		if (b.cool > 0 && b.kind !== "siege") b.cool -= dt;
		if (b.kind === "bolt") {
			b.ttl -= dt;
			if (b.ttl <= 0) b.dead = true;
		}
		if (b.comet) {
			b.trail.push({
				x: b.x,
				y: b.y
			});
			if (b.trail.length > 12) b.trail.shift();
		}
	}
	if (star.flash > 0) star.flash -= dt;
	tendShields(sim, dt);
	guardRealm(sim, dt);
	pairCollide(sim, events);
	tendCluster(sim, dt);
	refreshSky(sim);
	lockOrbits(sim, dt);
	coalesceDebris(sim, events);
	advanceSinking(sim, dt, events);
	growLife(sim, dt, events);
	tendEmpathy(sim);
	nibiruRaid(sim, dt, events);
	const starNow = starOf(sim);
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "rival") continue;
		yieldRival(sim, b, events);
	}
	const fleetOf = new Map();
	for (let i = 0; i < sim.bodies.length; i++) {
		const s = sim.bodies[i];
		if (s.dead || s.kind !== "ship") continue;
		let row = fleetOf.get(s.parent);
		if (!row) {
			row = { escorts: 0, scouts: 0 };
			fleetOf.set(s.parent, row);
		}
		if (s.look === 8) row.scouts++;
		else row.escorts++;
	}
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.team !== 1 || b.shipsOn === false) continue;
		const row = fleetOf.get(b.id);
		const escorts = row ? row.escorts : 0;
		const scouts = row ? row.scouts : 0;
		const want = escortWant(b.life);
		if (escorts < want && b.cool <= 0) {
			spawnShip(sim, b, escorts * 2.1);
			b.cool = 4;
		}
		if (scouts < 2) {
			const host = bodyById.get(b.parent);
			ensureScouts(sim, b, 2, Boolean(host && !host.dead && host.kind === "rival" && host.look === 9));
		}
	}
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "rival") continue;
		b.x = b.anchorX;
		b.y = b.anchorY;
		b.vx = 0;
		b.vy = 0;
	}
	reindexBodies(sim);
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "ship") continue;
		if (b.cool > 0) b.cool -= dt;
		if (b.flash > 0) b.flash -= dt;
		if (sim.ascended && b.team === 0 && !b.traitor && b.mass < 2) {
			const grown = bodyById.get(b.parent);
			if (grown && !grown.dead && grown.kind === "planet" && grown.life >= 5) {
				b.radius *= 2;
				b.mass = 2;
				b.mark = 5;
			}
		}
		if (b.team === 1 && b.mark > 3 && b.look !== 16) b.mark = 3;
		if (b.lane === 6 && b.team === 1) {
			if (holdRing(sim, b, dt, events)) continue;
		}
		if (b.look === 16) {
			guideMawShip(sim, b, dt, events);
			continue;
		}
		const kiln = manaHome(sim, b);
		if (kiln) {
			dockMana(sim, b, kiln, dt);
			continue;
		}
		if (b.look === 17) {
			guideCelestial(sim, b, dt, events);
			continue;
		}
		if ((b.look === 8 || b.look === 18) && !b.traitor) {
			if (b.lane === 9) {
				guideGift(sim, b, dt, events);
				continue;
			}
			if (b.team === 1) guideEnemyScout(sim, b, dt, events);
			else guideScout(sim, b, dt, events);
			continue;
		}
		if (b.look === 12) {
			if (b.parent > 0) guideHomeSaucer(sim, b, dt, events);
			else guideGuest(sim, b, dt, events);
			continue;
		}
		if (b.traitor) {
			const prey = attackTarget(sim, b) ?? starNow;
			const dx = prey.x - b.x;
			const dy = prey.y - b.y;
			const d = hypot(dx, dy) || 1;
			const hold = 130;
			let sx = dx;
			let sy = dy;
			if (d < hold) {
				sx = prey.x - dx / d * hold - b.x;
				sy = prey.y - dy / d * hold - b.y;
			}
			const sd = hypot(sx, sy) || 1;
			const k = 1 - Math.exp(-3.2 * dt);
			b.vx += (starNow.vx + sx / sd * 119 - b.vx) * k;
			b.vy += (starNow.vy + sy / sd * 119 - b.vy) * k;
			b.x += b.vx * dt;
			b.y += b.vy * dt;
			if (b.cool <= 0 && d < 360) {
				if (b.mark >= 3) fireBeam(sim, b, prey.x, prey.y, events);
				else fire(sim, b, prey.x, prey.y, 1, b.mark >= 2 ? 2 : 1, events);
				b.cool = b.mark >= 3 ? 2.4 : .85;
			}
			continue;
		}
		let parent = bodyById.get(b.parent);
		if (!parent || parent.dead || (parent.kind !== "planet" && parent.kind !== "rival")) parent = null;
		if (parent && parent.kind === "planet" && parent.parent === -4) {
			escortExile(b, parent, dt);
			continue;
		}
		if (!parent) {
			if (b.team === 1) {
				const prey = attackTarget(sim, b) ?? starNow;
				const dx = prey.x - b.x;
				const dy = prey.y - b.y;
				const d = hypot(dx, dy) || 1;
				const hold = prey.kind === "star" ? 150 : 110;
				let sx = dx;
				let sy = dy;
				if (d < hold) {
					sx = prey.x - dx / d * hold - b.x;
					sy = prey.y - dy / d * hold - b.y;
				}
				const sd = hypot(sx, sy) || 1;
				const k = 1 - Math.exp(-3.4 * dt);
				b.vx += (starNow.vx + sx / sd * 147 - b.vx) * k;
				b.vy += (starNow.vy + sy / sd * 147 - b.vy) * k;
				b.x += b.vx * dt;
				b.y += b.vy * dt;
				if (b.cool <= 0 && d < 380) {
					if (b.mark >= 3) fireBeam(sim, b, prey.x, prey.y, events);
					else fire(sim, b, prey.x, prey.y, 1, 2, events);
					b.cool = b.mark >= 3 ? 2.2 : .7;
				}
				continue;
			}
			kill(b);
			continue;
		}
		const hostile = parent.team === 1;
		if (!hostile) {
			if (parent.life >= 5) {
				b.mark = 5;
				if (b.maxHp < 120) {
					b.maxHp = 120;
					b.hp = Math.min(120, b.hp + 48);
				}
			} else if (parent.name === "Earth" && parent.life >= 4) {
				if (b.maxHp < 96) {
					b.maxHp = 96;
					b.hp = Math.min(96, b.hp + 48);
				}
				b.mark = 4;
			} else if (parent.life >= 3 && b.maxHp < 72) {
				b.maxHp = 72;
				b.hp = Math.min(72, b.hp + 36);
			}
			if (b.mark < 4) b.mark = weaponTier(parent.life);
			if (b.maxHp < 36) {
				b.maxHp = 36;
				b.hp = Math.max(b.hp, 36);
			}
			if (b.flash <= 0 && b.hp < b.maxHp) b.hp = Math.min(b.maxHp, b.hp + 6 * dt);
			if (b.lifeStun > 0) b.lifeStun -= dt;
			const guard = sacredPrey(sim);
			if (guard) {
				if (b.grace > 0) b.grace = 0;
				b.lane = -1;
				pressAttack(sim, b, guard, starNow, dt, events, true);
				continue;
			}
			if (parent.ttl > 0) {
				const foe = sim.bodies.find((p) => p.id === parent.ttl && !p.dead && p.kind === "planet" && p.ttl === parent.id);
				if (foe) {
					if (b.grace > 0) b.grace = 0;
					b.lane = -1;
					pressAttack(sim, b, foe, starNow, dt, events, true);
					continue;
				}
				const fallen = sim.bodies.find((p) => p.id === parent.ttl && p.kind === "planet" && p.ttl === parent.id);
				if (!fallen || fallen.dead) parent.ttl = 0;
			}
			const threat = (atWar(sim) ? warPrey(sim, b) ?? allyThreat(sim, b) : allyThreat(sim, b)) ?? alertTarget(sim);
			if (threat) {
				if (b.grace > 0) b.grace = 0;
				b.lane = -1;
				pressAttack(sim, b, threat, starNow, dt, events, atWar(sim));
			} else {
				if (parent.life >= 5) guideApexHaul(sim, b, parent, dt, events);
				b.orbitR = 0;
				flyVisit(b, allyDestination(sim, b, parent), parent, starNow, dt);
				if (b.grace <= 0 && b.mark >= 3 && sim.integrity + .5 < sim.maxIntegrity) {
					sim.integrity = Math.min(sim.maxIntegrity, sim.integrity + 1.1 * dt);
					if (b.lifeStun <= 0) {
						fireHeal(sim, b, starNow);
						b.lifeStun = 1.15;
					}
				}
			}
			continue;
		}
		if (hostile && !parent.accursed) {
			if (parent.volatile && parent.life >= 3) {
				if (b.maxHp < 72) {
					b.maxHp = 72;
					b.hp = Math.min(72, b.hp + 36);
				}
				b.mark = 3;
			} else if (b.maxHp < 36) {
				b.maxHp = 36;
				b.hp = Math.max(b.hp, 36);
			}
			b.mark = Math.min(3, b.mark);
			if (b.mark >= 4 || parent.volatile && parent.life >= 3) {
				if (b.flash <= 0 && b.hp < b.maxHp) b.hp = Math.min(b.maxHp, b.hp + 6 * dt);
			}
			const prize = lootWorld(sim);
			const leash = prize ? 5200 : 900;
			const away = prize ? hypot(prize.x - parent.x, prize.y - parent.y) : hypot(starNow.x - parent.x, starNow.y - parent.y);
			if (away > leash) {
				b.angle += dt * .9;
				const orbit = parent.radius + 28;
				const nx = Math.cos(b.angle);
				const ny = Math.sin(b.angle);
				b.x = parent.x + nx * orbit;
				b.y = parent.y + ny * orbit;
				b.vx = parent.vx;
				b.vy = parent.vy;
				continue;
			}
		}
		const prey = attackTarget(sim, b);
		if (!prey) continue;
		const home = hypot(b.x - parent.x, b.y - parent.y);
		const prize = hostile ? lootWorld(sim) : null;
		const hunting = prize && hypot(prize.x - parent.x, prize.y - parent.y) < 5200;
		const returning = hostile && !hunting && home > 430;
		const destX = returning ? parent.x : prey.x;
		const destY = returning ? parent.y : prey.y;
		const td = hypot(destX - b.x, destY - b.y) || 1;
		const hold = !returning && prey.kind !== "ship" ? 160 : 0;
		let dx = destX - b.x;
		let dy = destY - b.y;
		if (hold > 0 && td < hold) {
			const nx = dx / td;
			const ny = dy / td;
			dx = destX - nx * hold - b.x;
			dy = destY - ny * hold - b.y;
		}
		const d = hypot(dx, dy) || 1;
		const pace = b.team === 0 ? 1 + .1 * (parent.fleet?.[2] ?? 0) : 1;
		const speed = (b.mark >= 4 ? 504 : hostile ? 168 : 180) * .7 * pace;
		const k = 1 - Math.exp(-3.2 * dt);
		b.vx += (starNow.vx + dx / d * speed - b.vx) * k;
		b.vy += (starNow.vy + dy / d * speed - b.vy) * k;
		b.x += b.vx * dt;
		b.y += b.vy * dt;
		if (!returning && b.cool <= 0 && td < (b.mark >= 4 ? 720 : hostile ? 420 : 320)) {
			const apex = b.mark >= 4;
			const heavy = hostile && parent.volatile && b.mark >= 3;
			if ((apex || heavy) && (prey.kind === "ship" || prey.kind === "planet" || prey.kind === "star" || prey.kind === "siege")) {
				fireBeam(sim, b, prey.x, prey.y, events, apex ? 0 : 2, apex);
				b.cool = apex ? .7 : 1.5;
			} else {
				const power = apex || heavy ? 3 : parent.kind === "rival" || parent.life >= 2 ? 2 : 1;
				fire(sim, b, prey.x, prey.y, hostile ? 1 : 0, power, events);
				b.cool = apex ? .4 : hostile ? .85 : .58;
			}
		}
	}
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.cool > 0) continue;
		if (!b.accursed && b.life < 3) continue;
		if (b.team === 0 && !b.bound) continue;
		if (b.team === 0 && b.affinity === 3) continue;
		if (b.team === 1 && !b.volatile && !b.accursed) continue;
		if (b.team === 1) {
			const host = sim.bodies.find((p) => p.id === b.parent && p.kind === "rival" && !p.dead);
			const dist = host ? hypot(starNow.x - host.x, starNow.y - host.y) : hypot(starNow.x - b.x, starNow.y - b.y);
			if (dist > (b.accursed ? 2200 : 900)) continue;
		}
		let prey = null;
		let best = Infinity;
		for (const r of sim.bodies) {
			if (r.dead) continue;
			const d = hypot(r.x - b.x, r.y - b.y);
			if (b.team === 1) {
				let pri = -1;
				if (r.kind === "siege" && r.team === 0) pri = r.life >= 1 ? -1 : 1;
				else if (r.kind === "ship" && r.team === 0) pri = 0;
				else if (r.kind === "planet" && r.team === 0 && !r.traitor && !earthSanctum(r)) pri = 1;
				else if (r.kind === "star") pri = 2;
				if (pri < 0 || d > (b.accursed ? 1600 : 900)) continue;
				const score = pri * 1e4 + d;
				if (score < best) {
					best = score;
					prey = r;
				}
				continue;
			}
			let pri = -1;
			if (r.kind === "ship" && r.team === 1) pri = 0;
			else if (r.kind === "planet" && r.team === 1 && r.life >= 3) pri = 1;
			if (pri < 0 || d > 640) continue;
			const score = pri * 1e4 + d;
			if (score < best) {
				best = score;
				prey = r;
			}
		}
		if (!prey) continue;
		fireBeam(sim, b, prey.x, prey.y, events, 0, b.life >= 4);
		b.cool = 3.4;
	}
	ageStripMines(sim, dt);
	updateSiege(sim, dt, events);
	updateEnemySiege(sim, dt, events);
	advanceFlare(sim, dt, events);
	const settle = 1 + sim.fed * .4;
	sim.brilliance += (settle - sim.brilliance) * Math.min(1, dt * .85);
	sim.integrity = Math.min(sim.maxIntegrity, sim.integrity + dt * .25);
	sim.shake *= Math.exp(-3.2 * dt);
	for (const p of sim.particles) {
		p.life -= dt;
		p.x += p.vx * dt;
		p.y += p.vy * dt;
		p.vx *= .98;
		p.vy *= .98;
	}
	keepLiving(sim.particles, (p) => p.life > 0);
	for (const r of sim.rings) r.life -= dt * 1.1;
	keepLiving(sim.rings, (r) => r.life > 0);
	maintainField(sim, dt, events);
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "beam") continue;
		b.ttl -= dt;
		if (b.ttl <= 0) b.dead = true;
		if (b.volatile) {
			const star = starOf(sim);
			b.vx = star.x;
			b.vy = star.y;
		}
		const src = sim.bodies.find((p) => p.id === b.parent && !p.dead);
		if (src) {
			b.x = src.x;
			b.y = src.y;
		}
	}
	keepLiving(sim.bodies, (b, i) => i === 0 || !b.dead);
	if (sim.warpCool > 0) sim.warpCool = Math.max(0, sim.warpCool - dt);
	if ((sim.warpFlash || 0) > 0) sim.warpFlash = Math.max(0, sim.warpFlash - dt / .4);
	if ((sim.warpCharge || 0) > 0 && !sim.ending && !sim.over) {
		sim.warpCharge += dt;
		if (sim.warpCharge >= 5) {
			sim.warpCharge = 0;
			finishWarp(sim, events);
		}
	} else if (sim.ending || sim.over) sim.warpCharge = 0;
	for (const w of sim.wormholes) w.life -= dt * .5;
	keepLiving(sim.wormholes, (w) => w.life > 0);
	applyMassForm(sim);
	sim.enemySeen = Math.max(0, (sim.enemySeen || 0) - dt);
	if (typeof sim.veil === "number" && sim.veil >= 0) {
		sim.veil += dt;
		if (sim.veil > 8) sim.veil = -1;
	}
	tendHoles(sim, dt, events);
	return events;
}
function playerSystemMass(sim) {
	let total = sim.mass || 0;
	const worlds = new Set();
	for (const b of sim.bodies) {
		if (b.dead || b.sinking || b.kind === "star") continue;
		if (b.kind === "planet" && b.team === 0 && b.bound && b.locked && b.parent !== -4) {
			total += b.mass || 0;
			worlds.add(b.id);
		} else if (b.kind === "sun" && b.team !== 1 && b.bound && b.locked && b.look !== 11) total += b.mass || 0;
	}
	for (const b of sim.bodies) {
		if (b.dead || b.sinking || b.kind !== "asteroid" || b.team === 1) continue;
		if (b.parent > 0 && worlds.has(b.parent)) total += b.mass || 0;
		else if (b.locked && b.bound && b.parent < 0) total += b.mass || 0;
	}
	return total;
}
export function snapshotHud(sim) {
	let best = null;
	for (const b of sim.bodies) {
		if (b.dead || b.kind !== "planet" || b.team === 1) continue;
		if (!best || b.life > best.life) best = b;
	}
	const meal = absorbTarget(sim);
	const target = sim.bodies.find((b) => b.id === sim.releaseId);
	const mass = massReadout(sim.mass);
	const system = playerSystemMass(sim);
	const focus = sim.bodies.find((b) => b.id === sim.selectedId && !b.dead);
	const siege = sim.bodies.find((b) => !b.dead && b.kind === "siege" && b.team === 0);
	let siegeLine = "";
	let siegeFill = -1;
	if (siege) {
		if (siege.life < 1 && siege.cool > .2) siegeLine = "Thanastra · offline";
		else if (siege.life < 1) siegeLine = `Thanastra · ${Math.floor(siege.life * 100)}%`;
		else if (siege.cool > 12) {
			siegeLine = "Thanastra · offline";
			siegeFill = 1 - Math.min(1, siege.cool / 60);
		} else if (siege.cool > .2) {
			siegeLine = `Thanastra · ${Math.ceil(siege.cool)}s`;
			siegeFill = 1 - Math.min(1, siege.cool / 10);
		} else if (siege.lifeStun > .15) siegeLine = "Thanastra · priming";
		else siegeLine = "Thanastra · ready";
	}
	return {
		score: Math.floor(sim.score),
		integrity: Math.round(sim.integrity),
		maxIntegrity: Math.round(sim.maxIntegrity),
		captives: sim.captiveCount,
		release: target ? target.kind === "siege" ? "Thanastra" : oreTitle(target) || (target.kind === "planet" || target.kind === "sun" ? target.name : target.volatile ? "Ice" : "Rock") : "—",
		releaseKind: sim.releaseKind,
		absorb: meal ? meal.kind === "siege" ? "Thanastra" : oreTitle(meal) || (meal.kind === "planet" || meal.kind === "sun" ? meal.name : meal.volatile ? "Ice" : "Rock") : "—",
		lifeLine: best && best.life >= 1 ? `${best.name} · ${stageLabel(best.life)}` : "No stars yet",
		siegeLine,
		siegeFill,
		mass: sim.mass,
		systemMass: system,
		massLayer: mass.layer,
		massFill: mass.fill,
		massWarn: mass.warn,
		massName: mass.name,
		mindFill: Math.max(0, Math.min(1, starWealth(sim).sum / 42)),
		mindStars: starWealth(sim).sum,
		ending: sim.ending,
		over: sim.over,
		canWarp: earthApex(sim),
		warpReady: sim.warpCool <= 0 && !(sim.warpCharge > 0) && !sim.ending && !sim.over,
		warpCharging: (sim.warpCharge || 0) > 0,
		flareCool: sim.flareCool,
		flareFill: sim.flareCool > 0 ? 1 - sim.flareCool / (sim.flareCap || 60) : 1,
		flareReady: !gammaReady(sim) && mass.layer >= 2 && sim.flareCool <= 0 && sim.flare <= 0 && !sim.ending && !sim.over && !(sim.gamma > 0),
		gammaReady: gammaReady(sim),
		gammaOn: (sim.gamma || 0) > 0,
		focusId: focus && (focus.kind === "star" || focus.kind === "planet" && focus.team === 0) ? focus.id : -1,
		focusKind: focus && focus.kind === "star" ? "star" : focus && focus.kind === "planet" && focus.team === 0 ? "planet" : "",
		focusName: focus && (focus.kind === "star" || focus.kind === "planet" && focus.team === 0) ? focus.name || "Star" : "",
		years: sim.years,
		place: sim.place,
		holeNear: sim.holeNear,
		sealing: (sim.sealLeft || 0) > 0,
		enemySeen: (sim.enemySeen || 0) > 0,
		superNear: !!sim.superNear,
		gold: sim.gold,
		gems: sim.gems,
		he3: sim.he3,
		mana: sim.mana || 0,
		prominence: Math.max(-1, Math.min(1, Number(sim.prominence) || 0)),
		shieldShow: sim.shieldHad,
		shieldFill: sim.shieldHad ? Math.max(0, Math.min(1, sim.shieldHp / 800)) : 0
	};
}