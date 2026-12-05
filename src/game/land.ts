// @ts-nocheck
import { armArkWatch, arkWatchState, centerOf, curseSpots, dojoMasterGod, dressSpots, folkSpots, footGround, godVisit, groundAt, metrics, mouthCells, nightNow, noteArkTheft, portalAt, portalCells, propBlocks, propsFor, resetArkWatch, residentPost, restoreArkWatch, rocketLook, scaleOf, seatHere, skyLook, skyName, CYCLE, tileBlocked, titanMonks, titanPlant } from "./land-world";
import { hasArt, crystalWorld, peopleById, peopleFor } from "./land-peoples";
import { folkName, vantName } from "./land-names";

export function freshLand() {
	return {
		on: false,
		x: .5,
		y: .5,
		face: 2,
		side: 1,
		step: 0,
		anim: 0,
		rush: 0,
		gear: "walk",
		sonic: false,
		boost: 0,
		burst: false,
		dropping: false,
		dropT: 0,
		dropWait: false,
		punch: 0,
		jab: 0,
		jabDur: 0.22,
		guard: 0,
		fist: 1,
		meleeHeld: false,
		meleeT: 0,
		winding: false,
		kick: 0,
		lungeLeft: 0,
		flameMul: 1,
		fireBeam: false,
		iceBeam: false,
		cues: [],
		charging: false,
		boltArmed: false,
		boltWind: 0,
		boltFlurry: false,
		boltZap: 0,
		boltTick: 0,
		charge: 0,
		attackT: 0,
		firing: 0,
		beamLen: 0,
		shot: 0,
		ball: 0,
		bx: 0,
		by: 0,
		bvx: 0,
		bvy: 0,
		hp: 1,
		kit: 0,
		place: "",
		door: 1,
		swing: 0,
		beamTravel: 0,
		ouch: 0,
		ouchT: 0,
		zone: "pad",
		clock: 180,
		moons: 0,
		starEdge: [255, 186, 64],
		starCore: [255, 244, 214],
		med: 0,
		medYears: 0,
		medGrant: 0,
		medLock: false,
		seat: false,
		posing: false,
		stars: 1,
		veil: 0,
		veilPhase: "",
		veilGo: null,
		veilFast: true,
		veilHold: 0,
		zoom: 1,
		year: 0,
		accursed: false,
		doom: null,
		doomLine: "",
		art: heroArt,
		arts: heroArts.slice(),
		sanctMed: heroSanct,
		pushTap: false,
		hitDmg: 0,
		mark: "",
		energy: 0,
		powering: false,
		powerStill: false,
		powerHeld: 0,
		energyFilled: false,
		stance: 0,
		shock: 0,
		shockCd: 0,
		quake: 0,
		jolt: 0,
		strike: false,
		rite: "",
		riteT: 0,
		riteArt: "",
		riteList: [] as string[],
		iceSealed: false,
		sanctHold: "",
		riteClear: false,
		weather: "fair",
		folkEra: 0,
		weatherNote: "",
		godLine: "",
		war: false,
		hero: false,
		prominence: 0,
		promDelta: 0,
		warSeed: 1,
		warFlee: false,
		warEnd: "",
		fleeZone: "",
		pendingWar: false,
		podKey: "",
		pods: null,
		podJet: 0,
		podQuake: 0,
		intro: "",
		scriptFire: false,
		planetId: 0,
		afterNote: "",
		afterLine: "",
		laterT: 0,
		powerT: 0,
		alertT: 0,
		alertPulse: -1,
		fleetLeft: false,
		fleetKind: "",
		invadeGod: "",
		invadeArt: "",
		invadeTitle: "",
		invadeGender: "m",
		defendGod: "",
		defendArt: "",
		defendTitle: "",
		defendGender: "m",
		firstWar: false,
		downed: false,
		preview: false,
		duel: null as null | { on: boolean; kind: string; id: string; paused: boolean; used?: Record<string, number> },
		duelPrompt: "" as string,
		dojoAsked: false,
		tradePrompt: "" as string,
		tradeCd: 0,
		bankPrompt: "" as string,
		bankCd: 0,
		arkHold: false,
		arkPull: 0,
		arkStorm: 0,
		arkReady: false,
		arkTale: "" as string,
		arkTaleT: 0,
		arkDoomAt: 0,
		arkFlash: 0,
		arkHitX: 0,
		arkHitY: 0,
		tapLine: null as null | { id: string; say: string; t: number },
		one: [0, 0, 0, 0, 0, 0]
	};
}
var walk = [];
var punch = [];
var drop = null;
var arena = null;
var chargePose = null;
var releasePose = null;
var shotPose = null;
var beam = null;
var airPose = null;
var hitPose = null;
var settlePose = null;
var stride = [];
var sitPose = null;
var sanctuary = null;
var jabA = null;
var jabB = null;
var meleeDown = null;
var meleeUp = null;
var punchSide = [null, null, null];
var punchDown = null;
var punchChamber = null;
var punchUp = null;
var punchLeft = null;
var kickSide = null;
var kickDownImg = null;
var kickUp = null;
var kiDown = null;
var kiUp = null;
var kiSide = null;
var chargeDown = null;
var chargeUp = null;
var chargeSide = null;
var chargeLeft = null;
var releaseDown = null;
var releaseUp = null;
var releaseSide = null;
var releaseLeft = null;
var hoverSide = null;
var hoverDown = null;
var hoverUp = null;
var runDown = null;
var runDownB = null;
var runUp = null;
var runUpB = null;
var runSide = null;
var runSideB = null;
var flyDown = null;
var flyUp = null;
var flySide = null;
var flyLeft = null;
var cruiseDown = null;
var cruiseUp = null;
var cruiseSide = null;
var cruiseLeft = null;
var walkDownA = null;
var walkDownB = null;
var walkUpA = null;
var walkUpB = null;
var walkSide = [];
var powerDown = null;
var powerUp = null;
var powerSide = null;
var stanceDown = null;
var stanceUp = null;
var stanceSide = null;
var pushChargeDown = null;
var pushChargeUp = null;
var pushChargeSide = null;
var pushChargeLeft = null;
var pushReleaseDown = null;
var pushReleaseUp = null;
var pushReleaseSide = null;
var pushReleaseLeft = null;
var pushTapDown = null;
var pushTapUp = null;
var pushTapSide = null;
var pushTapLeft = null;
var fireChargeDown = null;
var fireChargeUp = null;
var fireChargeSide = null;
var fireChargeLeft = null;
var fireReleaseDown = null;
var fireReleaseUp = null;
var fireReleaseSide = null;
var fireReleaseLeft = null;
var fireTapDown = null;
var fireTapUp = null;
var fireTapSide = null;
var fireTapLeft = null;
var iceTapDown = null;
var iceTapUp = null;
var iceTapSide = null;
var iceTapLeft = null;
var iceReleaseDown = null;
var iceReleaseUp = null;
var iceReleaseSide = null;
var iceReleaseLeft = null;
var iceChargeDown = null;
var iceChargeUp = null;
var iceChargeSide = null;
var iceChargeLeft = null;
var tapDown = null;
var tapUp = null;
var tapSide = null;
var tapLeft = null;
var boltDown = null;
var boltUp = null;
var boltSide = null;
var boltLeft = null;
var boltChargeDown = null;
var boltChargeUp = null;
var boltChargeSide = null;
var boltChargeLeft = null;
var boltFireDown = null;
var boltFireUp = null;
var boltFireSide = null;
var boltFireLeft = null;
var fireballImg = null;
var flameJet = null;
var flameFrames = [null, null, null, null];
var burnFrames = [null, null, null];
var podImg = null;
var plasmaRifle = null;
var plasmaSword = null;
var plasmaBolt = null;
var podSeen = new Map();
var guardPose = null;
export const ICE_YEARS = 10800;
export const KI_YEARS = 16200;
export const LIGHTNING_YEARS = 27000;
var heroArt = "push";
var heroArts = ["push"];
var heroSanct = 0;
var sanctGifts = new Map();
const ART_GATES = [["fire", 10000], ["ice", ICE_YEARS], ["ki", KI_YEARS], ["lightning", LIGHTNING_YEARS]];
function artDue(years, arts) {
	const owned = Array.isArray(arts) ? arts : [];
	for (let i = 0; i < ART_GATES.length; i++) {
		const name = ART_GATES[i][0];
		const need = ART_GATES[i][1];
		if (owned.indexOf(name) >= 0) continue;
		if (years >= need) return name;
		return "";
	}
	return "";
}
export function nextSanctArt(land) {
	const years = Math.max(0, Number(land && land.sanctMed) || heroSanct || 0);
	const arts = land && Array.isArray(land.arts) ? land.arts : heroArts;
	const place = land && land.place || "";
	for (let i = 0; i < ART_GATES.length; i++) {
		const name = ART_GATES[i][0];
		const need = ART_GATES[i][1];
		if (arts.indexOf(name) >= 0) continue;
		return { name, need, left: Math.max(0, need - years), ready: years >= need, spent: !!(place && sanctGifts.get(place)), starOk: (name !== "ki" && name !== "lightning") || ((land && land.stars) | 0) >= 3 };
	}
	return null;
}
export function sanctGiftSnapshot() {
	const out = {};
	for (const [place, art] of sanctGifts) if (place && art) out[place] = art;
	return out;
}
export function restoreSanctGifts(raw) {
	sanctGifts.clear();
	if (!raw || typeof raw !== "object") return;
	for (const place of Object.keys(raw)) {
		const art = raw[place];
		if (art === "fire" || art === "ice" || art === "ki" || art === "lightning") sanctGifts.set(place, art);
	}
}
function claimFirstGift() {
	if (sanctGifts.size) return;
	if (heroArts.indexOf("fire") < 0) return;
	if (firstWorld) sanctGifts.set(firstWorld, "fire");
}
var armed = false;
var CHAR = .058;
var TAP = .2;
var TALL = [
	1,
	1,
	.82,
	1,
	1.16,
	1.2,
	1.08,
	1,
	1
];
var folks = [];
var folkKey = "";
var dojos = /* @__PURE__ */ new Map();
var kinships = /* @__PURE__ */ new Map();
var bolts = [];
var civDown = [];
var civSide = [];
var civUp = [];
var civMelee = [];
var civPush = [];
export function armLandArt() {
	if (typeof Image === "undefined") return;
	if (!armed) {
		armed = true;
		for (let i = 0; i < 16; i++) {
			const img = new Image();
			img.src = `/land/walk/${String(i).padStart(2, "0")}.png?v=neo1`;
			walk.push(img);
		}
		for (let i = 0; i < 3; i++) {
			const img = new Image();
			img.src = `/land/punch/${String(i).padStart(2, "0")}.png`;
			punch.push(img);
		}
		drop = new Image();
		drop.src = "/land/drop.png";
	}
	if (!chargePose) {
		chargePose = new Image();
		chargePose.src = "/land/charge.png?v=neo1";
	}
	if (!releasePose) {
		releasePose = new Image();
		releasePose.src = "/land/release.png?v=neo1";
	}
	if (!shotPose) {
		shotPose = new Image();
		shotPose.src = "/land/shot.png";
	}
	if (!beam) {
		beam = new Image();
		beam.src = "/land/beam.png";
	}
	if (!airPose) {
		airPose = new Image();
		airPose.src = "/land/pose-air.png?v=land3";
		hitPose = new Image();
		hitPose.src = "/land/pose-hit.png?v=land3";
		settlePose = new Image();
		settlePose.src = "/land/pose-settle.png?v=land3";
	}
	if (!sitPose) {
		sitPose = new Image();
		sitPose.src = "/land/pose-meditate.png?v=med2";
		jabA = new Image();
		jabA.src = "/land/jab-a.png?v=neo1";
		jabB = new Image();
		jabB.src = "/land/jab-b.png?v=neo1";
		guardPose = new Image();
		guardPose.src = "/land/guard.png?v=neo1";
		meleeDown = new Image();
		meleeDown.src = "/land/one/melee-down.png?v=neo1";
		meleeUp = new Image();
		meleeUp.src = "/land/one/melee-up.png?v=neo1";
		for (let i = 0; i < 3; i++) {
			const img = new Image();
			img.src = `/land/one/punch-side-${i}.png?v=punch5`;
			punchSide[i] = img;
		}
		punchDown = new Image();
		punchDown.src = "/land/one/punch-down.png?v=punch5";
		punchChamber = new Image();
		punchChamber.src = "/land/one/punch-chamber.png?v=punch5";
		punchUp = new Image();
		punchUp.src = "/land/one/punch-up.png?v=punch5";
		punchLeft = new Image();
		punchLeft.src = "/land/one/punch-left.png?v=punch5";
		kickSide = new Image();
		kickSide.src = "/land/one/kick-side.png?v=strike1";
		kickDownImg = new Image();
		kickDownImg.src = "/land/one/kick-down.png?v=strike1";
		kickUp = new Image();
		kickUp.src = "/land/one/kick-up.png?v=strike1";
		kiDown = new Image();
		kiDown.src = "/land/one/ki-down.png?v=neo1";
		kiUp = new Image();
		kiUp.src = "/land/one/ki-up.png?v=neo1";
		kiSide = new Image();
		kiSide.src = "/land/one/ki-side.png?v=neo1";
		chargeDown = new Image();
		chargeDown.src = "/land/one/charge-down.png?v=ki5";
		chargeUp = new Image();
		chargeUp.src = "/land/one/charge-up.png?v=ki5";
		chargeSide = new Image();
		chargeSide.src = "/land/one/charge-side.png?v=ki5";
		chargeLeft = new Image();
		chargeLeft.src = "/land/one/charge-left.png?v=ki5";
		releaseDown = new Image();
		releaseDown.src = "/land/one/release-down.png?v=ki5";
		releaseUp = new Image();
		releaseUp.src = "/land/one/release-up.png?v=ki5";
		releaseSide = new Image();
		releaseSide.src = "/land/one/release-side.png?v=ki5";
		releaseLeft = new Image();
		releaseLeft.src = "/land/one/release-left.png?v=ki5";
		hoverSide = new Image();
		hoverSide.src = "/land/one/hover-side.png?v=neo1";
		hoverDown = new Image();
		hoverDown.src = "/land/one/hover-down.png?v=neo1";
		hoverUp = new Image();
		hoverUp.src = "/land/one/hover-up.png?v=neo1";
		runDown = new Image();
		runDown.src = "/land/one/run-down.png?v=neo1";
		runDownB = new Image();
		runDownB.src = "/land/one/run-down-b.png?v=neo1";
		runUp = new Image();
		runUp.src = "/land/one/run-up.png?v=neo1";
		runUpB = new Image();
		runUpB.src = "/land/one/run-up-b.png?v=neo1";
		runSide = new Image();
		runSide.src = "/land/one/run-side.png?v=neo1";
		runSideB = new Image();
		runSideB.src = "/land/one/run-side-b.png?v=neo1";
		flyDown = new Image();
		flyDown.src = "/land/one/fly-down.png?v=fly4";
		flyUp = new Image();
		flyUp.src = "/land/one/fly-up.png?v=fly5";
		flySide = new Image();
		flySide.src = "/land/one/fly-side.png?v=fly4";
		flyLeft = new Image();
		flyLeft.src = "/land/one/fly-left.png?v=fly4";
		cruiseDown = new Image();
		cruiseDown.src = "/land/one/cruise-down.png?v=cruise1";
		cruiseUp = new Image();
		cruiseUp.src = "/land/one/cruise-up.png?v=cruise1";
		cruiseSide = new Image();
		cruiseSide.src = "/land/one/cruise-side.png?v=cruise1";
		cruiseLeft = new Image();
		cruiseLeft.src = "/land/one/cruise-left.png?v=cruise1";
		walkDownA = new Image();
		walkDownA.src = "/land/one/walk-down-a.png?v=walk3";
		walkDownB = new Image();
		walkDownB.src = "/land/one/walk-down-b.png?v=walk3";
		walkUpA = new Image();
		walkUpA.src = "/land/one/walk-up-a.png?v=walk3";
		walkUpB = new Image();
		walkUpB.src = "/land/one/walk-up-b.png?v=walk3";
		walkSide = [];
		for (let i = 0; i < 9; i++) {
			const img = new Image();
			img.src = `/land/one/walk-side-${String(i).padStart(2, "0")}.png?v=walk6`;
			walkSide.push(img);
		}
		powerDown = new Image();
		powerDown.src = "/land/one/power-down.png?v=pow2";
		powerUp = new Image();
		powerUp.src = "/land/one/power-up.png?v=pow2";
		powerSide = new Image();
		powerSide.src = "/land/one/power-side.png?v=pow2";
		stanceDown = new Image();
		stanceDown.src = "/land/one/stance-down.png?v=pow2";
		stanceUp = new Image();
		stanceUp.src = "/land/one/stance-up.png?v=pow2";
		stanceSide = new Image();
		stanceSide.src = "/land/one/stance-side.png?v=pow2";
		pushChargeDown = new Image();
		pushChargeDown.src = "/land/one/push-charge-down.png?v=push4";
		pushChargeUp = new Image();
		pushChargeUp.src = "/land/one/push-charge-up.png?v=push4";
		pushChargeSide = new Image();
		pushChargeSide.src = "/land/one/push-charge-side.png?v=push4";
		pushChargeLeft = new Image();
		pushChargeLeft.src = "/land/one/push-charge-left.png?v=push4";
		pushReleaseDown = new Image();
		pushReleaseDown.src = "/land/one/push-release-down.png?v=push4";
		pushReleaseUp = new Image();
		pushReleaseUp.src = "/land/one/push-release-up.png?v=push4";
		pushReleaseSide = new Image();
		pushReleaseSide.src = "/land/one/push-release-side.png?v=push4";
		pushReleaseLeft = new Image();
		pushReleaseLeft.src = "/land/one/push-release-left.png?v=push4";
		pushTapDown = new Image();
		pushTapDown.src = "/land/one/push-tap-down.png?v=neo1";
		pushTapUp = new Image();
		pushTapUp.src = "/land/one/push-tap-up.png?v=neo1";
		pushTapSide = new Image();
		pushTapSide.src = "/land/one/push-tap-side.png?v=neo1";
		pushTapLeft = new Image();
		pushTapLeft.src = "/land/one/push-tap-left.png?v=neo1";
		fireChargeDown = new Image();
		fireChargeDown.src = "/land/one/fire-charge-down.png?v=fire11";
		fireChargeUp = new Image();
		fireChargeUp.src = "/land/one/fire-charge-up.png?v=fire11";
		fireChargeSide = new Image();
		fireChargeSide.src = "/land/one/fire-charge-side.png?v=fire11";
		fireChargeLeft = new Image();
		fireChargeLeft.src = "/land/one/fire-charge-left.png?v=fire11";
		fireReleaseDown = new Image();
		fireReleaseDown.src = "/land/one/fire-release-down.png?v=fire9";
		fireReleaseUp = new Image();
		fireReleaseUp.src = "/land/one/fire-release-up.png?v=fire9";
		fireReleaseSide = new Image();
		fireReleaseSide.src = "/land/one/fire-release-side.png?v=fire9";
		fireReleaseLeft = new Image();
		fireReleaseLeft.src = "/land/one/fire-release-left.png?v=fire9";
		fireTapDown = new Image();
		fireTapDown.src = "/land/one/fire-tap-down.png?v=firetap3";
		fireTapUp = new Image();
		fireTapUp.src = "/land/one/fire-tap-up.png?v=firetap3";
		fireTapSide = new Image();
		fireTapSide.src = "/land/one/fire-tap-side.png?v=firetap3";
		fireTapLeft = new Image();
		fireTapLeft.src = "/land/one/fire-tap-left.png?v=firetap3";
		iceTapDown = new Image();
		iceTapDown.src = "/land/one/ice-tap-down.png?v=icetap1";
		iceTapUp = new Image();
		iceTapUp.src = "/land/one/ice-tap-up.png?v=icetap1";
		iceTapSide = new Image();
		iceTapSide.src = "/land/one/ice-tap-side.png?v=icetap1";
		iceTapLeft = new Image();
		iceTapLeft.src = "/land/one/ice-tap-left.png?v=icetap1";
		iceReleaseDown = new Image();
		iceReleaseDown.src = "/land/one/ice-release-down.png?v=ice2";
		iceReleaseUp = new Image();
		iceReleaseUp.src = "/land/one/ice-release-up.png?v=ice2";
		iceReleaseSide = new Image();
		iceReleaseSide.src = "/land/one/ice-release-side.png?v=ice2";
		iceReleaseLeft = new Image();
		iceReleaseLeft.src = "/land/one/ice-release-left.png?v=ice2";
		iceChargeDown = new Image();
		iceChargeDown.src = "/land/one/ice-charge-down.png?v=ice1";
		iceChargeUp = new Image();
		iceChargeUp.src = "/land/one/ice-charge-up.png?v=ice1";
		iceChargeSide = new Image();
		iceChargeSide.src = "/land/one/ice-charge-side.png?v=ice1";
		iceChargeLeft = new Image();
		iceChargeLeft.src = "/land/one/ice-charge-left.png?v=ice1";
		tapDown = new Image();
		tapDown.src = "/land/one/tap-down.png?v=tap1";
		tapUp = new Image();
		tapUp.src = "/land/one/tap-up.png?v=tap1";
		tapSide = new Image();
		tapSide.src = "/land/one/tap-side.png?v=tap1";
		tapLeft = new Image();
		tapLeft.src = "/land/one/tap-left.png?v=tap1";
		boltDown = new Image();
		boltDown.src = "/land/one/lightning-down.png?v=bolt2";
		boltUp = new Image();
		boltUp.src = "/land/one/lightning-up.png?v=bolt2";
		boltSide = new Image();
		boltSide.src = "/land/one/lightning-side.png?v=bolt2";
		boltLeft = new Image();
		boltLeft.src = "/land/one/lightning-left.png?v=bolt2";
		boltChargeDown = new Image();
		boltChargeDown.src = "/land/one/lightning-charge-down.png?v=storm1";
		boltChargeUp = new Image();
		boltChargeUp.src = "/land/one/lightning-charge-up.png?v=storm1";
		boltChargeSide = new Image();
		boltChargeSide.src = "/land/one/lightning-charge-side.png?v=storm1";
		boltChargeLeft = new Image();
		boltChargeLeft.src = "/land/one/lightning-charge-left.png?v=storm1";
		boltFireDown = new Image();
		boltFireDown.src = "/land/one/lightning-fire-down.png?v=storm1";
		boltFireUp = new Image();
		boltFireUp.src = "/land/one/lightning-fire-up.png?v=storm1";
		boltFireSide = new Image();
		boltFireSide.src = "/land/one/lightning-fire-side.png?v=storm1";
		boltFireLeft = new Image();
		boltFireLeft.src = "/land/one/lightning-fire-left.png?v=storm1";
		fireballImg = new Image();
		fireballImg.src = "/land/fx/fireball.png?v=fire5";
		flameJet = new Image();
		flameJet.src = "/land/fx/flame-0.png?v=fire10";
		for (let i = 0; i < 4; i++) {
			const img = new Image();
			img.src = `/land/fx/flame-${i}.png?v=fire10`;
			flameFrames[i] = img;
		}
		for (let i = 0; i < 3; i++) {
			const img = new Image();
			img.src = `/land/fx/burn-${i}.png?v=fire10`;
			burnFrames[i] = img;
		}
		podImg = new Image();
		podImg.src = "/land/fx/pod.png?v=vant1";
		plasmaRifle = new Image();
		plasmaRifle.src = "/land/fx/plasma-rifle.png?v=red1";
		plasmaSword = new Image();
		plasmaSword.src = "/land/fx/plasma-sword.png?v=red1";
		plasmaBolt = new Image();
		plasmaBolt.src = "/land/fx/plasma-bolt.png?v=red1";
		for (const name of ["00", "01"]) {
			const img = new Image();
			img.src = `/land/walk2/${name}.png?v=neo1`;
			stride.push(img);
		}
	}
}
export const DROP_FALL = 0.575;
export const DROP_HIT = 1.075;
export const DROP_END = 3.575;
export function beginLand(land, kit = 0, name = "", stars = 1, accursed = false) {
	armLandArt();
	const keptOne = land && Array.isArray(land.one) ? land.one.slice() : [0, 0, 0, 0, 0, 0];
	const next = freshLand();
	next.on = true;
	next.dropping = true;
	next.dropWait = true;
	next.face = 0;
	const spot = landingSpot();
	next.x = spot.x;
	next.y = spot.y;
	const who = name.trim().toLowerCase();
	next.place = name.trim();
	next.kit = peopleFor(next.place).id;
	if (who === "earth") next.kit = 0;
	if (who === "nibiru") next.kit = 1;
	const n = Math.floor(Number(stars));
	next.stars = Math.max(0, Math.min(7, Number.isFinite(n) ? n : 1));
	next.accursed = !!accursed;
	next.zone = "pad";
	motes.length = 0;
	wrecks.length = 0;
	prints.length = 0;
	sandMark.clear();
	weatherCache.clear();
	thawSheets.clear();
	Object.assign(land, next);
	land.one = keptOne;
	for (const [key, pods] of podSeen) {
		if (!String(key).startsWith(`${next.place}|`)) continue;
		for (const pod of pods) {
			pod.opened = true;
			pod.hit = true;
			pod.sonic = true;
			pod.t = POD_FALL + POD_HATCH;
		}
	}
	if (!firstWorld && next.place) firstWorld = next.place;
	land.firstWorld = firstWorld;
	rememberArts(land);
	if (groundCache) groundCache.clear();
	heliumBooms.length = 0;
}
var LAND_ZONES = {
	pad: 1,
	town: 1,
	homes: 1,
	sanctuary: 1,
	grounds: 1,
	hall: 1,
	arena: 1,
	lab: 1,
	house: 1,
	fields: 1,
	meadow: 1,
	beach: 1,
	cave: 1,
	crystal: 1,
	stalag: 1,
	temple: 1,
	maze: 1,
	station: 1,
	base: 1,
	yard: 1,
	bridge: 1,
	depot: 1,
	bank: 1,
	vault: 1,
	scenic: 1,
	side: 1,
	tech: 1,
	road: 1,
	lane: 1,
	ark: 1,
	vista: 1
};
export function rememberArts(land) {
	const ok = (name) => name === "push" || name === "ki" || name === "fire" || name === "ice" || name === "lightning";
	const art = ok(land.art) ? land.art : "push";
	const list = Array.isArray(land.arts) ? land.arts.filter(ok) : [];
	if (list.indexOf("push") < 0) list.unshift("push");
	heroSanct = Math.max(0, Number(land.sanctMed) || 0);
	const iceAt = list.indexOf("ice");
	if (heroSanct < ICE_YEARS && iceAt >= 0) {
		list.splice(iceAt, 1);
		land.iceSealed = true;
	}
	let next = list.indexOf(art) >= 0 ? art : "push";
	if (art === "ice" && next !== "ice") {
		if (list.indexOf("fire") >= 0) next = "fire";
		else if (list.indexOf("ki") >= 0) next = "ki";
	}
	heroArt = next;
	heroArts = list;
	land.art = heroArt;
	land.arts = heroArts.slice();
	land.sanctMed = heroSanct;
	claimFirstGift();
}
export function grantSanctuaryYears(land, years) {
	if (land.zone !== "sanctuary") return "";
	heroSanct += Math.max(0, Number(years) || 0);
	land.sanctMed = heroSanct;
	if (land.place) {
		if (!guideSanct) guideSanct = land.place;
		if (land.place === guideSanct) guideSat = true;
	}
	land.sanctHold = "";
	land.kiStars = false;
	const place = land.place || "";
	const spent = place && sanctGifts.get(place);
	const due = artDue(heroSanct, heroArts);
	if (spent) {
		if (due) land.sanctHold = due;
		land.arts = heroArts.slice();
		return "";
	}
	if (!due) {
		land.arts = heroArts.slice();
		return "";
	}
	if ((due === "ki" || due === "lightning") && ((land.stars | 0) < 3)) {
		land.kiStars = true;
		land.starArt = due;
		land.arts = heroArts.slice();
		return "";
	}
	heroArts = heroArts.concat([due]);
	if (place) sanctGifts.set(place, due);
	land.arts = heroArts.slice();
	land.riteList = [due];
	land.riteArt = due;
	land.rite = "wait";
	land.art = due;
	heroArt = due;
	return due;
}
export function forceScriptFire(land) {
	land.scriptFire = true;
	if (heroArts.indexOf("fire") < 0) heroArts = heroArts.concat(["fire"]);
	const place = land.place || "";
	if (place && !sanctGifts.has(place)) sanctGifts.set(place, "fire");
	land.arts = heroArts.slice();
	land.riteList = ["fire"];
	land.riteArt = "fire";
	land.rite = "wait";
	land.art = "fire";
	heroArt = "fire";
	land.sanctHold = "";
}
export function resetVant(place) {
	const prefix = `${place}:vant`;
	for (const key of [...gone]) if (String(key).startsWith(prefix)) gone.delete(key);
	for (const key of [...folkHp.keys()]) if (String(key).startsWith(prefix)) folkHp.delete(key);
	for (const key of [...podSeen.keys()]) if (String(key).startsWith(`${place}|`)) podSeen.delete(key);
	godRoam.delete(place);
	for (const key of [...podScrap]) if (String(key).startsWith(`${place}|`)) podScrap.delete(key);
	for (const key of [...podHull.keys()]) if (String(key).startsWith(`${place}|`)) podHull.delete(key);
	folkKey = "";
}
export function bindWar(land, war) {
	if (!land) return;
	if (land.warFlee) return;
	if (land.pendingWar || land.intro === "years" || land.intro === "rite" || land.intro === "alert" || land.intro === "power") {
		land.war = false;
		land.hero = false;
		return;
	}
	const active = !!(war && war.active);
	const earned = !!(war && war.hero && !war.active);
	const show = earned && (land.stars | 0) > 1 && !land.accursed;
	if (!!land.war !== active || !!land.hero !== show) folkKey = "";
	land.war = active;
	land.hero = show;
	if (war && war.seed) land.warSeed = war.seed | 0;
	if (active && war) {
		land.invadeGod = war.godId || "";
		land.invadeArt = war.godArt || "ki";
		land.invadeTitle = war.godTitle || "";
		land.invadeGender = war.godGender === "f" ? "f" : "m";
		land.defendGod = war.defendId || "";
		land.defendArt = war.defendArt || "push";
		land.defendTitle = war.defendTitle || "";
		land.defendGender = war.defendGender === "f" ? "f" : "m";
		land.firstWar = !!war.first;
	} else if (!active) {
		land.invadeGod = "";
		land.invadeTitle = "";
		land.defendGod = "";
		land.defendTitle = "";
		land.firstWar = false;
	}
}
var climates = /* @__PURE__ */ new Map();
var weatherCache = /* @__PURE__ */ new Map();
var gustCache = /* @__PURE__ */ new Map();
function climateOf(place) {
	const name = String(place || "");
	let row = climates.get(name);
	if (!row) {
		row = { weather: "fair", era: 0 };
		climates.set(name, row);
	}
	return row;
}
export function adoptClimate(land, weather, era) {
	const row = climateOf(land && land.place);
	if (weather === "fair" || weather === "rain" || weather === "snow" || weather === "leaves") row.weather = weather;
	if (era != null && Number.isFinite(Number(era))) row.era = Math.max(0, Math.floor(Number(era)));
	if (land) {
		land.weather = row.weather;
		land.folkEra = row.era;
	}
	return row;
}
export function passPlanetYears(land) {
	const row = climateOf(land.place);
	row.era += 1;
	const opts = ["fair", "rain", "snow", "leaves"].filter((kind) => kind !== row.weather);
	row.weather = opts[(Math.random() * opts.length) | 0];
	const before = skyName(land.clock || 0);
	let after = before;
	if (Math.random() < 0.5) {
		land.clock = (land.clock || 0) + CYCLE * 0.5;
		after = skyName(land.clock);
	}
	land.weather = row.weather;
	land.folkEra = row.era;
	folkKey = "";
	const sky = row.weather === "snow" ? "Snow has settled over this world." : row.weather === "rain" ? "Rain has come to this world." : row.weather === "leaves" ? "Leaves have fallen across this world." : "The sky has cleared over this world.";
	const day = after === before ? "" : after === "Night" ? " Night has fallen." : after === "Day" ? " Day has returned." : after === "Dusk" ? " Dusk has settled." : " Dawn is breaking.";
	land.weatherNote = sky + day;
	weatherCache.clear();
	thawSheets.clear();
	return true;
}
export function chooseArt(land, name) {
	if (heroArts.indexOf(name) < 0) return false;
	heroArt = name;
	land.art = name;
	return true;
}
var firstWorld = "";
var guideSanct = "";
var guideSat = false;
export function setFirstWorld(name) {
	firstWorld = String(name || "").trim();
}
export function firstWorldName() {
	return firstWorld;
}
export function guideSanctuary() {
	return { place: guideSanct, sat: guideSat };
}
export function restoreGuideSanctuary(place, sat) {
	guideSanct = String(place || "");
	guideSat = !!sat;
}
export function clearLandMemory() {
	firstWorld = "";
	guideSanct = "";
	guideSat = false;
	broken.clear();
	ruins.clear();
	gone.clear();
	folkHp.clear();
	modernGod.clear();
	fruitLeft.clear();
	basketStrikes.clear();
	props = [];
	folks = [];
	bolts = [];
	propKey = "";
	folkKey = "";
	looted.clear();
	spoils = [];
	arkWrath.clear();
	arkPeace.clear();
	arkTold.clear();
	arkSeen.clear();
	arkFled.clear();
	climates.clear();
	weatherCache.clear();
	thawSheets.clear();
	dojos.clear();
	kinships.clear();
	sanctGifts.clear();
	podSeen.clear();
	godRoam.clear();
	podScrap.clear();
	podHull.clear();
	podLists.clear();
	godGreeted = false;
	resetArkWatch();
}
export function invadeGodLives(land) {
	if (!land || !land.invadeGod || !land.war) return false;
	const key = `${land.place}:god-invade-${land.invadeGod}`;
	if (gone.has(key)) return false;
	const hp = folkHp.get(key);
	if (hp != null && hp <= 0) return false;
	return true;
}
var clipOuter = null;
var clipRun = null;
function holdWorld() {
	return {
		firstWorld,
		guideSanct,
		guideSat,
		broken,
		ruins,
		gone,
		folkHp,
		modernGod,
		fruitLeft,
		basketStrikes,
		looted,
		arkWrath,
		arkPeace,
		arkTold,
		arkSeen,
		arkFled,
		angered,
		shrineWrath,
		props,
		propKey,
		folks,
		folkKey,
		bolts,
		godGreeted,
		dojos,
		kinships,
		prints,
		motes,
		sandMark,
		climates,
		arkOwed: arkWatchState().owed,
		arkWatch: arkWatchState().place,
	};
}
function blankWorld() {
	firstWorld = "";
	guideSanct = "";
	guideSat = false;
	broken = /* @__PURE__ */ new Set();
	ruins = /* @__PURE__ */ new Map();
	gone = /* @__PURE__ */ new Set();
	folkHp = /* @__PURE__ */ new Map();
	modernGod = /* @__PURE__ */ new Set();
	fruitLeft = /* @__PURE__ */ new Map();
	basketStrikes = /* @__PURE__ */ new Map();
	looted = /* @__PURE__ */ new Set();
	arkWrath = /* @__PURE__ */ new Map();
	arkPeace = /* @__PURE__ */ new Set();
	arkTold = /* @__PURE__ */ new Set();
	arkSeen = /* @__PURE__ */ new Set();
	arkFled = /* @__PURE__ */ new Set();
	angered = /* @__PURE__ */ new Set();
	shrineWrath = /* @__PURE__ */ new Set();
	props = [];
	propKey = "";
	folks = [];
	folkKey = "";
	bolts = [];
	godGreeted = false;
	dojos = /* @__PURE__ */ new Map();
	kinships = /* @__PURE__ */ new Map();
	prints = [];
	motes = [];
	sandMark = /* @__PURE__ */ new Map();
	climates = /* @__PURE__ */ new Map();
}
function restoreWorld(snap) {
	if (!snap) return;
	firstWorld = snap.firstWorld;
	if (snap.guideSanct != null) guideSanct = snap.guideSanct;
	if (snap.guideSat != null) guideSat = !!snap.guideSat;
	broken = snap.broken;
	ruins = snap.ruins;
	gone = snap.gone;
	folkHp = snap.folkHp;
	if (snap.modernGod) modernGod = snap.modernGod;
	if (snap.fruitLeft) fruitLeft = snap.fruitLeft;
	if (snap.basketStrikes) basketStrikes = snap.basketStrikes;
	looted = snap.looted;
	if (snap.arkWrath) arkWrath = snap.arkWrath;
	if (snap.arkPeace) arkPeace = snap.arkPeace;
	if (snap.arkTold) arkTold = snap.arkTold;
	if (snap.arkSeen) arkSeen = snap.arkSeen;
	if (snap.arkFled) arkFled = snap.arkFled;
	angered = snap.angered;
	shrineWrath = snap.shrineWrath;
	props = snap.props;
	propKey = snap.propKey;
	folks = snap.folks;
	folkKey = snap.folkKey;
	bolts = snap.bolts;
	godGreeted = snap.godGreeted;
	if (snap.dojos) dojos = snap.dojos;
	if (snap.kinships) kinships = snap.kinships;
	prints = snap.prints;
	motes = snap.motes;
	sandMark = snap.sandMark;
	climates = snap.climates;
	if ("arkOwed" in snap || "arkWatch" in snap) restoreArkWatch(!!snap.arkOwed, snap.arkWatch || "");
}
const LAND_CLIPS = [
	{ zone: "town", kit: 0, place: "Earth", stars: 4, clock: 220, dur: 8.4, art: "ki", god: "ares", godArt: "push", title: "Ares", gender: "m" },
	{ zone: "town", kit: 2, place: "Lyra", stars: 3, clock: 200, dur: 8.2, art: "fire", god: "", godArt: "ki", title: "", gender: "m" },
	{ zone: "pad", kit: 4, place: "Vega", stars: 4, clock: 240, dur: 8.6, art: "ki", god: "durga", godArt: "ki", title: "Durga", gender: "f" },
	{ zone: "grounds", kit: 5, place: "Altair", stars: 2, clock: 180, dur: 8.2, art: "push", god: "", godArt: "push", title: "", gender: "m" }
];
let clipPick = 0;
export function landClipActive() {
	return !!clipRun;
}
function stageClipFight(land) {
	if (land.clipStaged) return;
	land.clipStaged = true;
	const { cols, rows } = metrics(land.zone);
	const foes = folks.filter((folk) => folk.hp > 0 && (folk.camp === "siege" || folk.camp === "vant"));
	const god = foes.find((folk) => folk.camp === "siege");
	const rest = foes.filter((folk) => folk !== god);
	const spots = god ? [[2.5, 0.15], [-1.7, 1.55], [1.7, -1.7], [2.9, 1.45]] : [[1.7, 0.35], [-1.6, 1.35], [1.15, -1.55], [2.5, 1.2], [-2.1, -0.45]];
	const list = god ? [god, ...rest] : rest;
	list.forEach((folk, i) => {
		const spot = spots[i] || spots[spots.length - 1];
		const nx = land.x + spot[0] / cols;
		const ny = land.y + spot[1] / rows;
		if (openWalk(land, nx, ny, true)) {
			folk.x = nx;
			folk.y = ny;
			folk.tx = nx;
			folk.ty = ny;
		}
		folk.hp = folk.camp === "siege" ? 480 : 260;
		folk.hostile = true;
		if (folk.camp === "siege") folk.ai = "fight";
	});
	land.face = 2;
	land.side = 1;
}
function clipPilot(land, t) {
	const { cols, rows } = metrics(land.zone);
	let best = null;
	let bestD = 1e9;
	for (const folk of folks) {
		if (folk.hp <= 0) continue;
		if (folk.camp !== "siege" && folk.camp !== "vant") continue;
		const d = Math.hypot((folk.x - land.x) * cols, (folk.y - land.y) * rows);
		if (d < bestD) {
			bestD = d;
			best = folk;
		}
	}
	let ax = 0;
	let ay = 0;
	let melee = false;
	let attack = false;
	if (!best) return { ax, ay, melee, attack };
	const dx = best.x - land.x;
	const dy = best.y - land.y;
	const dist = Math.hypot(dx, dy) || 1e-4;
	const phase = t % 3.6;
	if (bestD > 1.7 && phase < 1.05) {
		ax = dx / dist * 0.92;
		ay = -dy / dist * 0.92;
	} else if (phase < 0.22 || (phase >= 0.72 && phase < 0.94)) melee = true;
	else if (phase >= 1.15 && phase < 1.62) melee = true;
	else if (phase >= 1.85 && phase < 2.08) attack = true;
	else if (phase >= 2.28 && phase < 3.15) attack = true;
	else if (bestD > 2.8) {
		ax = dx / dist * 0.8;
		ay = -dy / dist * 0.8;
	}
	return { ax, ay, melee, attack };
}
export function beginLandClip() {
	if (!clipOuter) clipOuter = holdWorld();
	blankWorld();
	armLandArt();
	const scene = LAND_CLIPS[clipPick % LAND_CLIPS.length];
	clipPick += 1;
	const land = freshLand();
	land.on = true;
	land.preview = true;
	land.dropping = false;
	land.place = scene.place;
	land.kit = scene.kit;
	land.zone = scene.zone;
	land.clock = scene.clock;
	land.stars = scene.stars;
	land.zoom = 1.16;
	land.face = 2;
	land.side = 1;
	land.art = scene.art;
	land.arts = ["push", "ki", "fire"];
	land.energy = 1;
	land.hp = 1;
	land.war = true;
	land.warSeed = 11 + clipPick;
	land.firstWar = false;
	if (scene.god) {
		land.invadeGod = scene.god;
		land.invadeArt = scene.godArt;
		land.invadeTitle = scene.title;
		land.invadeGender = scene.gender;
	}
	const mid = midCell(land);
	land.x = mid.x;
	land.y = mid.y;
	land.firstWorld = scene.place;
	clipRun = { land, scene, t: 0 };
	return true;
}
export function stepLandClip(dt) {
	if (!clipRun) return false;
	const step = Math.min(.05, Math.max(0, dt || 0));
	clipRun.t += step;
	const land = clipRun.land;
	land.energy = 1;
	land.art = clipRun.scene.art;
	land.hp = 1;
	land.downed = false;
	const move = clipPilot(land, clipRun.t);
	stepLand(land, move.ax, move.ay, move.melee, false, step, move.attack);
	stageClipFight(land);
	land.hp = 1;
	land.downed = false;
	land.preview = true;
	if (land.veilPhase) {
		land.veilPhase = "";
		land.veil = 0;
		land.veilGo = null;
	}
	return clipRun.t < clipRun.scene.dur;
}
export function renderLandClip(ctx, w, h) {
	if (!clipRun) return;
	renderLand(ctx, w, h, clipRun.land);
}
export function endLandClip() {
	clipRun = null;
	if (!clipOuter) return;
	const snap = clipOuter;
	clipOuter = null;
	restoreWorld(snap);
}
export function resumeLand(land, snap) {
	armLandArt();
	const keptOne = land && Array.isArray(land.one) ? land.one.slice() : [0, 0, 0, 0, 0, 0];
	const next = freshLand();
	next.on = true;
	next.dropping = false;
	next.zone = snap && LAND_ZONES[snap.zone] ? snap.zone : "pad";
	next.x = Math.min(.98, Math.max(.02, Number(snap?.x) || .5));
	next.y = Math.min(.98, Math.max(.02, Number(snap?.y) || .5));
	next.face = snap && (snap.face === 0 || snap.face === 1 || snap.face === 2 || snap.face === 3) ? snap.face : 2;
	next.side = snap && snap.side < 0 ? -1 : 1;
	next.door = Number.isFinite(Number(snap?.door)) ? Number(snap.door) : 0;
	next.place = String(snap?.place || "").trim();
	next.kit = peopleFor(next.place).id;
	const stars = Math.floor(Number(snap?.stars));
	next.stars = Math.max(0, Math.min(7, Number.isFinite(stars) ? stars : 1));
	next.accursed = !!snap?.accursed;
	next.clock = Number(snap?.clock) || 180;
	next.zoom = Math.min(2.15, Math.max(.62, Number(snap?.zoom) || 1));
	next.hp = Math.max(.15, Math.min(1, Number(snap?.hp) || 1));
	if (snap && (snap.art === "push" || snap.art === "ki" || snap.art === "fire" || snap.art === "ice" || snap.art === "lightning")) next.art = snap.art;
	if (snap && Array.isArray(snap.arts) && snap.arts.length) next.arts = snap.arts.slice();
	if (snap && Number.isFinite(Number(snap.sanctMed))) next.sanctMed = Math.max(0, Number(snap.sanctMed));
	Object.assign(land, next);
	land.one = keptOne;
	if (snap && snap.firstWorld) firstWorld = String(snap.firstWorld).trim();
	else if (!firstWorld && next.place) firstWorld = next.place;
	land.firstWorld = firstWorld;
	rememberArts(land);
	adoptClimate(land, snap && snap.weather, snap && snap.folkEra);
	if (groundCache) groundCache.clear();
	weatherCache.clear();
	thawSheets.clear();
}
var props = [];
var propKey = "";
var propPlace = "";
var propZone = "";
var propKit = null;
var propDoor = null;
var propWet = -1;
var blockBits = null;
var blockCols = 0;
var blockRows = 0;
var blockDirty = true;
var broken = /* @__PURE__ */ new Set();
var ruins = /* @__PURE__ */ new Map();
function ruinYears(p) {
	if (p.id === "seat-arch") return 0;
	if (p.kind === "hall" || p.kind === "lab" || p.kind === "arena" || p.kind === "station" || p.kind === "fuel" || p.kind === "silo" || p.kind === "rocket" || p.kind === "ufo") return 1000;
	if (p.kind === "titan") return 0;
	return 100;
}
function markRuin(land, p) {
	const key = saveKey(land, p.id);
	const years = ruinYears(p);
	ruins.set(key, { at: land.year || 0, need: years, forever: years <= 0 });
}
export function tickRuins(year) {
	let changed = false;
	for (const [key, ruin] of ruins) {
		if (ruin.forever) continue;
		if (year - ruin.at >= ruin.need) {
			ruins.delete(key);
			broken.delete(key);
			changed = true;
		}
	}
	if (changed) propKey = "";
}
export function planetScars(place) {
	const prefix = `${place}:`;
	const out = [];
	for (const [key, ruin] of ruins) {
		if (!String(key).startsWith(prefix)) continue;
		out.push({ id: String(key).slice(prefix.length), at: ruin.at, need: ruin.need, forever: !!ruin.forever });
	}
	return out;
}
export function applyScars(place, list) {
	const prefix = `${place}:`;
	for (const key of [...broken]) if (String(key).startsWith(prefix)) broken.delete(key);
	for (const key of [...ruins.keys()]) if (String(key).startsWith(prefix)) ruins.delete(key);
	for (const scar of list || []) {
		if (!scar || !scar.id) continue;
		const key = prefix + scar.id;
		const forever = !!scar.forever || !(scar.need > 0);
		ruins.set(key, { at: Number(scar.at) || 0, need: Number(scar.need) || 0, forever });
		broken.add(key);
	}
	propKey = "";
}
function stationDown(land) {
	return broken.has(`${land.place}:station:station`);
}
export function judgeStars(land, p) {
	const main = p.kind === "hall" || p.kind === "lab" || p.kind === "arena";
	const station = p.kind === "station";
	if (!main && !station) return;
	const hall = broken.has(`${land.place}:town:hall`);
	const lab = broken.has(`${land.place}:town:lab`);
	const arena = broken.has(`${land.place}:grounds:arena`);
	const sky = stationDown(land);
	const all = hall && lab && arena;
	const intact = !hall && !lab && !arena;
	let target = null;
	if (all && sky) target = 0;
	else if (all && !sky) target = 1;
	else if (sky && intact) target = 1;
	if (target == null) return;
	if (land.accursed && Math.floor(land.stars) === target) return;
	land.doom = target;
	land.accursed = true;
	land.doomLine = target === 0
		? "The halls and the station are gone. This world is barren. They name you The Accursed One."
		: sky && intact
			? "The station is gone. The world falls to one star. They name you The Accursed One."
			: "The hall, the lab, and the dojo are gone. One star remains. They name you The Accursed One.";
}
var gone = /* @__PURE__ */ new Set();
var looted = /* @__PURE__ */ new Set();
var spoils = [];
var arkWrath = /* @__PURE__ */ new Map();
var arkPeace = /* @__PURE__ */ new Set();
var arkTold = /* @__PURE__ */ new Set();
var arkSeen = /* @__PURE__ */ new Set();
var arkFled = /* @__PURE__ */ new Set();
const ARK_MANA = 240;
var LOOT_GOLD = { pottery: 8, relic: 14, sarcophagus: 22, chest: 220, ark: 90 };
var LOOT_NAME = { pottery: "gold pottery", relic: "gold artifact", sarcophagus: "gold sarcophagus", chest: "treasure chest", ark: "Ark of the Covenant" };
var folkHp = /* @__PURE__ */ new Map();
var modernGod = /* @__PURE__ */ new Set();
function keepFolkHp(land, folk) {
	const key = `${land.place}:${folk.id}`;
	folkHp.set(key, folk.hp);
	if (folk.camp === "defend" && folk.role === "god") modernGod.add(key);
}
function keptGodHp(place, id, saved, max) {
	const key = `${place}:${id}`;
	if (saved > 0 && saved <= 760 && !modernGod.has(key)) {
		const hp = Math.max(1, Math.round(saved * (6400 / 760)));
		folkHp.set(key, hp);
		modernGod.add(key);
		return Math.min(max || hp, hp);
	}
	if (saved > 0) modernGod.add(key);
	return Math.min(max || saved, saved);
}
var fruitLeft = /* @__PURE__ */ new Map();
var basketStrikes = /* @__PURE__ */ new Map();
var angered = /* @__PURE__ */ new Set();
var shrineWrath = /* @__PURE__ */ new Set();
var pics = /* @__PURE__ */ new Map();
function pic(src) {
	let img = pics.get(src);
	if (!img) {
		img = new Image();
		img.src = src;
		pics.set(src, img);
	}
	return img;
}
function signFile(label) {
	const word = String(label || "").toLowerCase().split(/[^a-z]+/).filter(Boolean)[0] || "";
	if (word === "home" || word === "homes") return "homes";
	if (word === "sanctuary") return "sanctuary";
	if (word === "arena" || word === "dojo") return "arena";
	if (word === "seat") return "seat";
	return "town";
}
var signSheets = /* @__PURE__ */ new Map();
function paintSign(kit, label) {
	const word = String(label || "Town").trim() || "Town";
	const n = ((kit % 64) + 64) % 64;
	const key = `sign6|${n}|${word}`;
	const hit = signSheets.get(key);
	if (hit) return hit;
	if (typeof document === "undefined") return null;
	const hue = ((peopleById(n).hue % 360) + 360) % 360;
	const crystal = crystalWorld(n);
	const style = styleOf(n);
	const cnv = document.createElement("canvas");
	cnv.width = 220;
	cnv.height = 300;
	const g = cnv.getContext("2d");
	if (!g) return null;
	const hsl = (h, s, l, a) => a == null ? `hsl(${h} ${s}% ${l}%)` : `hsla(${h} ${s}% ${l}% / ${a})`;
	const hot = style === 2 || style === 4 || hue < 40;
	const cool = style === 1 || style === 8 || (hue > 160 && hue < 250);
	const wood = !crystal && style < 10;
	const board = crystal ? hsl(hue, 55, 42) : wood ? (style === 1 ? "#1c2433" : "#f4e6cc") : hsl(hue, 42, style >= 10 ? 18 : 30);
	const edge = crystal ? hsl(hue, 72, 78) : wood ? (style === 1 ? "#e8c56a" : hsl(hue, 46, 28)) : hsl(hue, 64, 62);
	const ink = crystal || style === 1 || style >= 10 ? "#f7f3ea" : "#2a2118";
	const post = crystal ? hsl(hue, 28, 58) : wood ? (hot ? "#8a5a32" : "#6b4428") : hsl(hue, 24, 26);
	const postHi = crystal ? hsl(hue, 42, 82) : wood ? "#d7b48a" : hsl(hue, 32, 48);
	g.clearRect(0, 0, 220, 300);
	g.fillStyle = "rgba(0,0,0,0.28)";
	g.beginPath();
	g.ellipse(112, 286, 30, 7, 0, 0, Math.PI * 2);
	g.fill();
	const postGrad = g.createLinearGradient(96, 0, 126, 0);
	postGrad.addColorStop(0, post);
	postGrad.addColorStop(0.42, postHi);
	postGrad.addColorStop(1, post);
	g.fillStyle = postGrad;
	g.beginPath();
	g.moveTo(102, 168);
	g.lineTo(118, 168);
	g.lineTo(122, 278);
	g.lineTo(98, 278);
	g.closePath();
	g.fill();
	g.fillStyle = "rgba(0,0,0,0.16)";
	g.fillRect(100, 190, 20, 3);
	g.fillRect(100, 220, 20, 3);
	g.save();
	g.translate(110, 104);
	g.beginPath();
	g.roundRect(-84, -72, 172, 150, 8);
	g.fillStyle = "rgba(0,0,0,0.32)";
	g.fill();
	g.translate(-2, -3);
	g.beginPath();
	g.roundRect(-84, -72, 172, 150, 8);
	const face = g.createLinearGradient(-84, -72, 80, 70);
	face.addColorStop(0, crystal ? hsl(hue, 48, 72) : wood && style !== 1 ? "#fff6e4" : board);
	face.addColorStop(0.48, board);
	face.addColorStop(1, crystal ? hsl(hue, 62, 28) : wood && style !== 1 ? "#e4cfae" : hsl(hue, 34, style >= 10 ? 11 : 22));
	g.fillStyle = face;
	g.fill();
	g.lineWidth = 8;
	g.strokeStyle = edge;
	g.stroke();
	g.lineWidth = 2;
	g.strokeStyle = crystal ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.35)";
	g.beginPath();
	g.roundRect(-70, -58, 140, 122, 4);
	g.stroke();
	g.save();
	g.translate(0, -36);
	g.strokeStyle = edge;
	g.fillStyle = edge;
	g.lineWidth = 2.5;
	g.lineCap = "round";
	if (crystal) {
		g.beginPath();
		g.moveTo(0, -15);
		g.lineTo(11, 0);
		g.lineTo(0, 15);
		g.lineTo(-11, 0);
		g.closePath();
		g.fill();
		g.strokeStyle = "rgba(255,255,255,0.85)";
		g.stroke();
	} else if (hot) {
		g.beginPath();
		g.arc(0, 0, 7, 0, Math.PI * 2);
		g.fill();
		for (let i = 0; i < 8; i++) {
			const a = i / 8 * Math.PI * 2;
			g.beginPath();
			g.moveTo(Math.cos(a) * 10, Math.sin(a) * 10);
			g.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
			g.stroke();
		}
	} else if (cool) {
		g.beginPath();
		g.arc(0, 1, 7, 0, Math.PI * 2);
		g.stroke();
		g.beginPath();
		g.ellipse(0, 1, 16, 5.5, 0.45, 0, Math.PI * 2);
		g.stroke();
	} else if (style === 0) {
		g.beginPath();
		g.moveTo(0, -14);
		g.bezierCurveTo(16, -6, 10, 10, 0, 16);
		g.bezierCurveTo(-10, 10, -16, -6, 0, -14);
		g.fill();
		g.beginPath();
		g.moveTo(0, 16);
		g.lineTo(0, 2);
		g.stroke();
	} else {
		g.beginPath();
		g.moveTo(0, -14);
		g.lineTo(4, -4);
		g.lineTo(14, 0);
		g.lineTo(4, 4);
		g.lineTo(0, 14);
		g.lineTo(-4, 4);
		g.lineTo(-14, 0);
		g.lineTo(-4, -4);
		g.closePath();
		g.fill();
	}
	g.restore();
	const size = word.length > 9 ? 26 : word.length > 7 ? 32 : 40;
	g.font = `600 ${size}px Georgia, Palatino, serif`;
	g.textAlign = "center";
	g.textBaseline = "middle";
	g.lineWidth = 4;
	g.strokeStyle = wood && style !== 1 ? "rgba(255,248,236,0.65)" : "rgba(0,0,0,0.45)";
	g.strokeText(word, 0, 16);
	g.fillStyle = ink;
	g.fillText(word, 0, 16);
	g.strokeStyle = edge;
	g.lineWidth = 1.6;
	g.beginPath();
	g.moveTo(-34, 40);
	g.lineTo(34, 40);
	g.stroke();
	g.restore();
	signSheets.set(key, cnv);
	return cnv;
}
function homePiece(kit, name) {
	if (kit > 8) kit = 0;
	const img = pic(`/land/props/furn/${kit}/${name}.png?v=home2`);
	if (ready(img) || !img.complete) return img;
	if (kit !== 0) {
		const earth = pic(`/land/props/furn/0/${name}.png?v=home2`);
		if (ready(earth) || !earth.complete) return earth;
	}
	return img;
}
function houseLived(land, p) {
	if (!land || land.zone !== "house") return false;
	const night = nightNow(land.clock || 0);
	const door = land.door | 0;
	if (p.id === "bed-w") return night;
	if (p.id === "bed-e") return night && door !== 3;
	if (p.id === "couch") return night ? door !== 2 : door === 1 || door === 3;
	if (p.id === "table") return night ? door === 1 || door === 3 : door === 2 || door === 3;
	return false;
}
function landTile(name) {
	if (name === "grass" || name === "path" || name === "water" || name === "floor") return `${name}.jpg?v=full`;
	return `${name}.png`;
}
function craftOf(kit, kind) {
	const n = ((kit % 64) + 64) % 64;
	const own = pic(`/land/craft/${n}/${kind}.png?v=craft1`);
	if (ready(own) || !own.complete) return own;
	const alt = pic(`/land/craft/${n % 24}/${kind}.png?v=craft1`);
	if (ready(alt) || !alt.complete) return alt;
	return pic(kind === "rocket" ? "/land/props/rocket.png?v=scale1" : "/land/props/station.png?v=scale1");
}
function propArt(kit, p) {
	if (p.kind === "titan") return pic(`/land/titans/${(p.variant | 0) % 4}.png?v=titan2`);
	if (p.kind === "rocket" && p.ship) return pic(`/land/ships/${p.ship}.png?v=ship2`);
	if (p.kind === "sign") return paintSign(kit, p.label);
	if (typeof p.kind === "string" && p.kind.indexOf("crop-") === 0) {
		const which = p.kind.slice(5);
		const style = styleOf(kit);
		if (style >= 10) {
			const styled = pic(`/land/crops/${style}/${which}.png?v=crop2`);
			if (ready(styled) || !styled.complete) return styled;
		}
		const cropKit = kit >= 0 && kit <= 8 ? kit : 0;
		const img = pic(`/land/crops/${cropKit}/${which}.png`);
		return img;
	}
	if (p.kind === "lamp") {
		const own = ((kit % 64) + 64) % 64;
		const src = archKit(own);
		const paths = [];
		if (own <= 8) paths.push(`/land/lamps/${own}.png`);
		if (paths[paths.length - 1] !== `/land/lamps/${src}.png`) paths.push(`/land/lamps/${src}.png`);
		if (src !== 0) paths.push("/land/lamps/0.png");
		const img = firstPic(paths);
		if (ready(img) && crystalWorld(own)) return crystalSprite(img, peopleById(own).hue || 200);
		if (ready(img) && own > 8) return tintWorld(img, own);
		return img;
	}
	if (p.kind === "bed" || p.kind === "couch" || p.kind === "table" || p.kind === "dresser" || p.kind === "rug" || p.kind === "shelf" || p.kind === "hearth") {
		const occupied = p.lived && (p.kind === "bed" || p.kind === "couch" || p.kind === "table");
		const name = occupied ? `${p.kind}-in` : p.kind;
		if (occupied && kinOn(kit, p.id)) {
			const alt = pic(`/land/kin/${kit <= 1 ? kit : 0}/${name}.png?v=kin1`);
			if (ready(alt) || !alt.complete) return alt;
		}
		return homePiece(kit, name);
	}
	if (p.kind === "fire") return pic("/land/props/fire.png");
	if (p.kind === "picnic") return pic("/land/props/picnic.png");
	if (p.kind === "rocket") return craftOf(kit, "rocket");
	if (p.kind === "launch") return pic("/land/props/launch.png?v=st2");
	if (p.kind === "ufo") return pic("/land/props/ufo.png");
	if (p.kind === "station") return craftOf(kit, "station");
	if (p.kind === "fuel") return pic("/land/props/fuel.png?v=scale1");
	if (p.kind === "silo") return pic("/land/props/silo.png?v=scale1");
	if (p.kind === "console" || p.kind === "screen" || p.kind === "desk") {
		const file = p.kind === "console" ? "/land/props/console.png?v=st1" : p.kind === "screen" ? "/land/props/screen.png?v=st2" : "/land/props/desk.png?v=st2";
		const img = pic(file);
		if (kit > 0 && ready(img)) return tintWorld(img, kit);
		return img;
	}
	if (p.kind === "fence" || p.kind === "bridge" || p.kind === "tree") return null;
	return propSprite(kit, p.kind);
}
function firstPic(srcs) {
	let last = null;
	for (let i = 0; i < srcs.length; i++) {
		const img = pic(srcs[i]);
		last = img;
		if (img.complete && img.naturalWidth > 2) return img;
		if (!img.complete) return img;
	}
	return last || pic(srcs[0]);
}
const DOJO_LOOK = [
	{ wall: "#efe4d2", beam: "#4a3424", roof: "#3c2c24", base: "#6e6258", cloth: "#8c2e28", trim: "#f4ead8" },
	{ wall: "#f7f1e6", beam: "#8a1e18", roof: "#a32018", base: "#c4a46a", cloth: "#e8c56a", trim: "#fff8ee" },
	{ wall: "#d8c09a", beam: "#5c4632", roof: "#8a7048", base: "#b09878", cloth: "#6a4030", trim: "#f0e0c4" },
	{ wall: "#f0c8a0", beam: "#8a4528", roof: "#c45a32", base: "#d08858", cloth: "#f2d2a4", trim: "#fbe6cc" },
	{ wall: "#d7e6f4", beam: "#7e98b0", roof: "#b7c8d8", base: "#eef4fa", cloth: "#7fd0ff", trim: "#f7fbff" },
	{ wall: "#6e543c", beam: "#3a2818", roof: "#4a3018", base: "#8a6844", cloth: "#e0a040", trim: "#c8a070" },
	{ wall: "#f6f2ea", beam: "#d9d1c4", roof: "#efe8dc", base: "#fbf8f2", cloth: "#e8c56a", trim: "#fffdf8" },
	{ wall: "#d8f0f2", beam: "#5a98a4", roof: "#9ad4dc", base: "#e7f7f8", cloth: "#e8ffff", trim: "#f6ffff" },
	{ wall: "#f0d4c8", beam: "#8a3030", roof: "#a84838", base: "#c47868", cloth: "#f0c070", trim: "#f8e4da" }
];
function dojoLook(kit) {
	const n = ((kit % 64) + 64) % 64;
	const family = archKit(n);
	const look = DOJO_LOOK[family] || DOJO_LOOK[0];
	return { ...look, family, n, hue: peopleById(n).hue || 30 };
}
function dojoCloth(look) {
	return `hsl(${look.hue} 62% 42%)`;
}
var dojoSprites = /* @__PURE__ */ new Map();
const DOJO_ART = { 0: 0, 1: 1, 2: 2, 3: 2, 4: 4, 5: 5, 6: 0, 7: 1, 8: 8 };
function dojoArt(kit) {
	const look = dojoLook(kit);
	return DOJO_ART[look.family] ?? 0;
}
function dojoSprite(kit) {
	const img = pic(`/land/dojo/face-${dojoArt(kit)}.png?v=dojo2`);
	if (ready(img)) return img;
	if (!img.complete) return null;
	const look = dojoLook(kit);
	const hit = dojoSprites.get(look.n);
	if (hit) return hit;
	if (typeof document === "undefined") return null;
	const cnv = document.createElement("canvas");
	cnv.width = 560;
	cnv.height = 460;
	const g = cnv.getContext("2d");
	if (!g) return null;
	drawDojoFace(g, look);
	dojoSprites.set(look.n, cnv);
	return cnv;
}
function drawDojoFace(g, look) {
	const w = 560;
	const h = 460;
	const wing = look.n % 4 === 0 ? 36 : 0;
	const tall = 18 + (look.n % 3) * 16;
	const doorW = 78 + (look.n % 3) * 18;
	g.save();
	g.translate(0, 8);
	g.fillStyle = "rgba(0,0,0,0.28)";
	g.beginPath();
	g.ellipse(w / 2, h - 28, 210 + wing, 22, 0, 0, Math.PI * 2);
	g.fill();
	const left = 70 - wing;
	const right = w - 70 + wing;
	const foot = h - 36;
	const wallTop = 168 - tall;
	g.fillStyle = look.base;
	g.fillRect(left - 8, foot - 28, right - left + 16, 34);
	g.fillStyle = look.wall;
	g.fillRect(left, wallTop, right - left, foot - 28 - wallTop);
	g.fillStyle = look.beam;
	g.fillRect(left, wallTop, 14, foot - 28 - wallTop);
	g.fillRect(right - 14, wallTop, 14, foot - 28 - wallTop);
	g.fillRect(left, foot - 42, right - left, 14);
	const posts = 2 + (look.n % 3);
	for (let i = 1; i < posts; i++) {
		const x = left + ((right - left) * i) / posts;
		g.fillRect(x - 5, wallTop, 10, foot - 42 - wallTop);
	}
	g.fillStyle = "rgba(0,0,0,0.08)";
	for (let y = wallTop + 18; y < foot - 48; y += 22) g.fillRect(left + 16, y, right - left - 32, 2);
	drawDojoRoof(g, look, left - 18, right + 18, wallTop + 8, tall);
	const doorX = w / 2 - doorW / 2;
	const doorY = foot - 150;
	g.fillStyle = "#1a120e";
	g.fillRect(doorX, doorY, doorW, foot - 28 - doorY);
	g.fillStyle = dojoCloth(look);
	g.globalAlpha = 0.9;
	g.fillRect(doorX + 8, doorY + 10, doorW * 0.42, foot - 40 - doorY);
	g.globalAlpha = 0.55;
	g.fillRect(doorX + doorW * 0.5, doorY + 10, doorW * 0.42, foot - 40 - doorY);
	g.globalAlpha = 1;
	g.fillStyle = look.trim;
	g.fillRect(w / 2 - 46, doorY + 36, 92, 8);
	g.fillStyle = look.beam;
	g.fillRect(doorX - 8, doorY, doorW + 16, 12);
	const lamps = 2 + (look.n % 2);
	for (let i = 0; i < lamps; i++) {
		const x = left + 36 + ((right - left - 72) * i) / Math.max(1, lamps - 1);
		g.fillStyle = look.beam;
		g.fillRect(x, wallTop + 24, 4, 28);
		g.fillStyle = "#f3c56a";
		g.beginPath();
		g.arc(x + 2, wallTop + 58, 7, 0, Math.PI * 2);
		g.fill();
	}
	drawDojoCrest(g, look, w / 2, wallTop + 36);
	g.restore();
}
function drawDojoRoof(g, look, left, right, y, tall) {
	const mid = (left + right) / 2;
	const rise = 78 + tall;
	g.fillStyle = look.roof;
	const family = look.family;
	if (family === 1) {
		g.beginPath();
		g.moveTo(left + 10, y + 8);
		g.quadraticCurveTo(mid, y - rise, right - 10, y + 8);
		g.lineTo(right, y + 28);
		g.quadraticCurveTo(mid, y - rise + 36, left, y + 28);
		g.closePath();
		g.fill();
		g.fillStyle = look.cloth;
		g.fillRect(mid - 8, y - rise + 18, 16, 28);
	} else if (family === 2) {
		g.fillRect(left, y - 18, right - left, 36);
		g.fillStyle = look.trim;
		g.fillRect(left + 8, y - 28, right - left - 16, 12);
	} else if (family === 3) {
		g.fillRect(left + 16, y - 10, right - left - 32, 28);
		g.fillRect(left + 36, y - 32, right - left - 72, 24);
		g.fillRect(mid - 40, y - 52, 80, 22);
	} else if (family === 4) {
		g.beginPath();
		g.ellipse(mid, y + 10, (right - left) * 0.42, rise, 0, Math.PI, 0);
		g.fill();
		g.strokeStyle = look.trim;
		g.lineWidth = 4;
		g.stroke();
		g.beginPath();
		g.moveTo(mid, y + 10 - rise);
		g.lineTo(mid, y + 8);
		g.moveTo(mid - 70, y - 10);
		g.lineTo(mid + 70, y - 10);
		g.stroke();
	} else if (family === 6) {
		g.beginPath();
		g.moveTo(left + 20, y + 16);
		g.lineTo(mid, y - rise * 0.55);
		g.lineTo(right - 20, y + 16);
		g.closePath();
		g.fill();
		g.strokeStyle = look.cloth;
		g.lineWidth = 5;
		g.beginPath();
		g.ellipse(mid, y - 6, (right - left) * 0.46, 16, 0, 0, Math.PI * 2);
		g.stroke();
	} else if (family === 7) {
		g.beginPath();
		g.moveTo(mid, y - rise);
		g.lineTo(right - 24, y + 16);
		g.lineTo(left + 24, y + 16);
		g.closePath();
		g.fill();
		g.fillStyle = "rgba(255,255,255,0.45)";
		g.beginPath();
		g.moveTo(mid, y - rise + 16);
		g.lineTo(mid + 36, y + 8);
		g.lineTo(mid - 10, y + 8);
		g.closePath();
		g.fill();
	} else {
		g.beginPath();
		g.moveTo(left, y + 20);
		g.lineTo(mid, y - rise);
		g.lineTo(right, y + 20);
		g.closePath();
		g.fill();
		g.fillStyle = look.beam;
		g.fillRect(mid - 10, y - rise - 16, 20, 22);
	}
	if (family === 5 || family === 0) {
		g.fillStyle = look.base;
		g.fillRect(right - 70, y - 8, 26, 34);
	}
}
function drawDojoCrest(g, look, x, y) {
	g.save();
	g.translate(x, y);
	g.fillStyle = dojoCloth(look);
	const mark = look.n % 5;
	g.beginPath();
	if (mark === 0) g.arc(0, 0, 16, 0, Math.PI * 2);
	else if (mark === 1) {
		g.moveTo(0, -18);
		g.lineTo(16, 0);
		g.lineTo(0, 18);
		g.lineTo(-16, 0);
	} else if (mark === 2) {
		g.arc(0, 0, 8, 0, Math.PI * 2);
		g.moveTo(18, 0);
		g.arc(0, 0, 18, 0, Math.PI * 2);
	} else if (mark === 3) {
		g.moveTo(0, -16);
		g.lineTo(14, 12);
		g.lineTo(-14, 12);
	} else {
		g.rect(-14, -14, 28, 28);
	}
	g.fill();
	g.restore();
}
function paintDojoRoom(kit, cols, rows, grid) {
	const art = dojoArt(kit);
	const room = pic(`/land/dojo/room-${art}.jpg?v=dojo2`);
	const key = `dojo-room:${art}:${cols}x${rows}:${crystalWorld(kit) ? "gem3" : "plain"}`;
	const cached = groundCache.get(key);
	if (cached) return cached;
	if (!room.complete) return null;
	if (!(room.naturalWidth > 8) || typeof document === "undefined") return null;
	const w = cols * TILE;
	const h = rows * TILE;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d");
	if (!g) return null;
	g.imageSmoothingEnabled = true;
	g.imageSmoothingQuality = "high";
	g.drawImage(room, 0, 0, w, h);
	if (crystalWorld(kit)) crystalizeContext(g, w, h, peopleById(kit).hue || 200);
	groundCache.set(key, cnv);
	return cnv;
}
const AUTHORED_OBELISK = { 0: 1, 1: 1, 2: 1, 3: 1, 6: 1 };
const obeliskCache = new Map();
function obeliskArt(kit) {
	const n = ((kit % 64) + 64) % 64;
	if (AUTHORED_OBELISK[n]) return pic(`/land/rebuild/${n}/spire.png?v=spire4`);
	const hit = obeliskCache.get(n);
	if (hit) return hit;
	const painted = paintObelisk(n);
	if (painted) obeliskCache.set(n, painted);
	return painted || pic("/land/rebuild/0/spire.png?v=spire4");
}
function paintObelisk(n) {
	if (typeof document === "undefined") return null;
	const people = peopleById(n);
	const hue = ((people.hue % 360) + 360) % 360;
	const crystal = crystalWorld(n);
	const species = String(people.species || "");
	let seed = (Math.imul(n + 1, 0x9e3779b9) ^ 0x85ebca6b) >>> 0;
	const rnd = () => {
		seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
		return seed / 4294967296;
	};
	const W = 420;
	const H = 1560;
	const cnv = document.createElement("canvas");
	cnv.width = W;
	cnv.height = H;
	const g = cnv.getContext("2d");
	if (!g) return null;
	const hot = hue < 36 || hue > 344;
	const cold = hue > 165 && hue < 220;
	const stone = crystal ? `hsl(${hue} 42% 58%)` : hot ? `hsl(${hue} 22% 34%)` : cold ? `hsl(${hue} 16% 72%)` : `hsl(${(hue + 28) % 360} 18% ${38 + (n % 5) * 2}%)`;
	const shade = crystal ? `hsl(${hue} 48% 32%)` : hot ? `hsl(${hue} 28% 16%)` : `hsl(${hue} 16% 22%)`;
	const lite = crystal ? `hsl(${(hue + 18) % 360} 55% 78%)` : `hsl(${(hue + 24) % 360} 22% 74%)`;
	const ink = crystal ? `hsl(${(hue + 40) % 360} 70% 86%)` : `hsl(42 78% ${54 + (n % 3) * 4}%)`;
	const inkDark = `hsl(${(hue + 20) % 360} 40% 28%)`;
	const cx = W * 0.5;
	const capH = 78 + rnd() * 34;
	const plinth = 86 + rnd() * 28;
	const top = 28 + capH;
	const bot = H - plinth - 18;
	const topW = 54 + rnd() * 22;
	const botW = 168 + rnd() * 36;
	const lx = (y) => {
		const t = (y - top) / Math.max(1, bot - top);
		return cx - (topW + (botW - topW) * t) * 0.5;
	};
	const rx = (y) => {
		const t = (y - top) / Math.max(1, bot - top);
		return cx + (topW + (botW - topW) * t) * 0.5;
	};
	g.beginPath();
	g.moveTo(cx, top - capH);
	g.lineTo(cx + topW * 0.56, top + 2);
	g.lineTo(cx - topW * 0.56, top + 2);
	g.closePath();
	const cap = g.createLinearGradient(cx - topW, top - capH, cx + topW, top);
	cap.addColorStop(0, lite);
	cap.addColorStop(0.45, ink);
	cap.addColorStop(1, shade);
	g.fillStyle = cap;
	g.fill();
	g.strokeStyle = inkDark;
	g.lineWidth = 2;
	g.stroke();
	g.beginPath();
	g.moveTo(lx(top), top);
	g.lineTo(rx(top), top);
	g.lineTo(rx(bot), bot);
	g.lineTo(lx(bot), bot);
	g.closePath();
	const shaft = g.createLinearGradient(lx(bot), 0, rx(bot), 0);
	shaft.addColorStop(0, shade);
	shaft.addColorStop(0.18, stone);
	shaft.addColorStop(0.48, lite);
	shaft.addColorStop(0.72, stone);
	shaft.addColorStop(1, shade);
	g.fillStyle = shaft;
	g.fill();
	g.save();
	g.clip();
	const bands = 2 + (n % 3);
	for (let i = 0; i < bands; i++) {
		const y = top + (bot - top) * (0.16 + i * (0.7 / bands));
		g.fillStyle = ink;
		g.globalAlpha = 0.9;
		g.fillRect(lx(y) + 6, y, rx(y) - lx(y) - 12, 7 + (n % 2));
		g.globalAlpha = 1;
	}
	const style = n % 7;
	const rows = 7 + (n % 5);
	const colX = cx;
	for (let i = 0; i < rows; i++) {
		const y = top + 36 + ((bot - top - 70) * (i + 0.5)) / rows;
		const w = Math.min(rx(y) - lx(y) - 28, 78);
		drawObeliskMark(g, colX, y, w, style, (n * 3 + i * 5) % 9, ink, inkDark);
	}
	if (n % 2 === 0) {
		for (let i = 0; i < rows - 1; i++) {
			const y = top + 48 + ((bot - top - 90) * (i + 0.5)) / rows;
			const side = (i % 2 === 0 ? -1 : 1) * (18 + (n % 4) * 3);
			drawObeliskMark(g, cx + side, y, 22, (style + 3) % 7, (i + n) % 9, inkDark, ink);
		}
	}
	if (crystal) {
		g.globalAlpha = 0.18;
		g.strokeStyle = lite;
		g.lineWidth = 2;
		for (let i = 0; i < 5; i++) {
			const y = top + (bot - top) * (0.12 + i * 0.16);
			g.beginPath();
			g.moveTo(cx, y);
			g.lineTo(cx + 16, y + 22);
			g.lineTo(cx, y + 44);
			g.lineTo(cx - 16, y + 22);
			g.closePath();
			g.stroke();
		}
		g.globalAlpha = 1;
	} else if (hot) {
		g.strokeStyle = "rgba(255, 120, 40, 0.55)";
		g.lineWidth = 2;
		g.beginPath();
		g.moveTo(cx - 8, top + 40);
		g.lineTo(cx + 6, (top + bot) * 0.45);
		g.lineTo(cx - 4, bot - 30);
		g.stroke();
	} else if (cold) {
		g.strokeStyle = "rgba(255,255,255,0.45)";
		g.lineWidth = 1.4;
		for (let i = 0; i < 4; i++) {
			const y = top + 50 + i * ((bot - top) / 5);
			g.beginPath();
			g.moveTo(lx(y) + 10, y);
			g.lineTo(cx, y + 18);
			g.lineTo(rx(y) - 10, y + 4);
			g.stroke();
		}
	}
	g.restore();
	const wingY = top + 8;
	g.strokeStyle = ink;
	g.fillStyle = ink;
	g.lineWidth = 3;
	g.beginPath();
	g.arc(cx, wingY + 10, 9 + (n % 3), 0, Math.PI * 2);
	g.fill();
	const span = 34 + (n % 5) * 6;
	g.beginPath();
	g.moveTo(cx - 8, wingY + 10);
	g.quadraticCurveTo(cx - span, wingY - 8 - (n % 4) * 3, cx - span - 8, wingY + 16);
	g.moveTo(cx + 8, wingY + 10);
	g.quadraticCurveTo(cx + span, wingY - 8 - (n % 4) * 3, cx + span + 8, wingY + 16);
	g.stroke();
	const cartY = top + (bot - top) * 0.22;
	g.strokeStyle = ink;
	g.lineWidth = 3;
	g.beginPath();
	g.roundRect(cx - 28, cartY - 22, 56, 46, 16);
	g.stroke();
	drawSpeciesSigil(g, cx, cartY, species, ink);
	const step = 1 + (n % 3);
	for (let i = 0; i < step; i++) {
		const y = bot + i * (plinth / step);
		const grow = 16 + i * 14;
		g.fillStyle = i % 2 ? shade : stone;
		g.fillRect(lx(bot) - grow, y, rx(bot) - lx(bot) + grow * 2, plinth / step);
		g.strokeStyle = inkDark;
		g.strokeRect(lx(bot) - grow, y, rx(bot) - lx(bot) + grow * 2, plinth / step);
	}
	return cnv;
}
function drawObeliskMark(g, x, y, w, style, glyph, ink, dark) {
	g.save();
	g.translate(x, y);
	g.strokeStyle = ink;
	g.fillStyle = ink;
	g.lineWidth = Math.max(1.6, w * 0.06);
	g.lineCap = "round";
	g.lineJoin = "round";
	const h = w * 0.72;
	if (style === 0) {
		if (glyph % 3 === 0) {
			g.beginPath();
			g.arc(0, -h * 0.05, h * 0.28, 0, Math.PI * 2);
			g.stroke();
			g.beginPath();
			g.moveTo(-h * 0.45, h * 0.15);
			g.quadraticCurveTo(0, -h * 0.2, h * 0.5, h * 0.05);
			g.stroke();
		} else if (glyph % 3 === 1) {
			g.beginPath();
			g.moveTo(-w * 0.2, h * 0.35);
			g.lineTo(0, -h * 0.4);
			g.lineTo(w * 0.16, h * 0.35);
			g.moveTo(0, -h * 0.05);
			g.lineTo(w * 0.28, -h * 0.2);
			g.stroke();
		} else {
			g.beginPath();
			g.moveTo(-w * 0.32, -h * 0.2);
			g.lineTo(w * 0.32, -h * 0.2);
			g.moveTo(-w * 0.22, 0);
			g.lineTo(w * 0.28, 0.08 * h);
			g.moveTo(-w * 0.3, h * 0.22);
			g.lineTo(w * 0.2, h * 0.28);
			g.stroke();
		}
	} else if (style === 1) {
		for (let i = 0; i < 3; i++) {
			g.beginPath();
			g.moveTo(-w * 0.28 + i * w * 0.18, h * 0.3);
			g.lineTo(-w * 0.05 + i * w * 0.12, -h * 0.35);
			g.stroke();
		}
	} else if (style === 2) {
		g.beginPath();
		g.arc(0, 0, h * 0.32, 0, Math.PI * 2);
		g.stroke();
		g.beginPath();
		g.arc(0, 0, h * 0.12, 0, Math.PI * 2);
		g.fill();
	} else if (style === 3) {
		g.strokeRect(-w * 0.22, -h * 0.32, w * 0.44, h * 0.64);
		g.beginPath();
		g.moveTo(0, -h * 0.32);
		g.lineTo(0, h * 0.32);
		g.stroke();
	} else if (style === 4) {
		g.beginPath();
		g.moveTo(0, h * 0.34);
		g.lineTo(-w * 0.16, 0);
		g.lineTo(0, -h * 0.38);
		g.lineTo(w * 0.16, -h * 0.02);
		g.closePath();
		g.stroke();
	} else if (style === 5) {
		g.beginPath();
		g.moveTo(-w * 0.34, 0);
		g.bezierCurveTo(-w * 0.1, -h * 0.4, w * 0.1, h * 0.4, w * 0.34, 0);
		g.stroke();
	} else {
		g.beginPath();
		g.moveTo(0, -h * 0.36);
		g.lineTo(w * 0.2, 0);
		g.lineTo(0, h * 0.36);
		g.lineTo(-w * 0.2, 0);
		g.closePath();
		g.stroke();
	}
	if (dark && glyph % 4 === 0) {
		g.strokeStyle = dark;
		g.globalAlpha = 0.65;
		g.beginPath();
		g.moveTo(-w * 0.3, h * 0.42);
		g.lineTo(w * 0.3, h * 0.42);
		g.stroke();
	}
	g.restore();
}
function drawSpeciesSigil(g, x, y, species, ink) {
	g.save();
	g.translate(x, y);
	g.strokeStyle = ink;
	g.fillStyle = ink;
	g.lineWidth = 2;
	const s = species.toLowerCase();
	if (s.includes("bat") || s.includes("moth") || s.includes("butterfly")) {
		g.beginPath();
		g.moveTo(0, 2);
		g.quadraticCurveTo(-16, -10, -8, 8);
		g.quadraticCurveTo(-4, 2, 0, 2);
		g.quadraticCurveTo(4, 2, 8, 8);
		g.quadraticCurveTo(16, -10, 0, 2);
		g.stroke();
	} else if (s.includes("crane") || s.includes("swan") || s.includes("bird") || s.includes("falcon") || s.includes("flamingo") || s.includes("owl")) {
		g.beginPath();
		g.moveTo(-8, 6);
		g.quadraticCurveTo(0, -12, 10, 2);
		g.lineTo(4, 4);
		g.stroke();
	} else if (s.includes("scarab") || s.includes("beetle") || s.includes("crab")) {
		g.beginPath();
		g.ellipse(0, 0, 8, 5, 0, 0, Math.PI * 2);
		g.stroke();
		g.beginPath();
		g.moveTo(-6, -2);
		g.lineTo(-12, -8);
		g.moveTo(6, -2);
		g.lineTo(12, -8);
		g.stroke();
	} else if (s.includes("fox") || s.includes("wolf") || s.includes("lynx") || s.includes("cat")) {
		g.beginPath();
		g.moveTo(-8, 6);
		g.lineTo(-6, -8);
		g.lineTo(0, -2);
		g.lineTo(6, -8);
		g.lineTo(8, 6);
		g.stroke();
	} else if (s.includes("squid") || s.includes("frog") || s.includes("seal") || s.includes("turtle") || s.includes("shrimp")) {
		g.beginPath();
		g.arc(0, -2, 5, 0, Math.PI * 2);
		g.moveTo(-4, 4);
		g.quadraticCurveTo(-10, 12, -2, 8);
		g.moveTo(4, 4);
		g.quadraticCurveTo(10, 12, 2, 8);
		g.stroke();
	} else {
		g.beginPath();
		g.arc(0, 0, 6, 0, Math.PI * 2);
		g.moveTo(0, -11);
		g.lineTo(0, -6);
		g.moveTo(0, 6);
		g.lineTo(0, 11);
		g.moveTo(-11, 0);
		g.lineTo(-6, 0);
		g.moveTo(6, 0);
		g.lineTo(11, 0);
		g.stroke();
	}
	g.restore();
}
function propSprite(kit, kind) {
	const own = ((kit % 64) + 64) % 64;
	if (kind === "spire") return obeliskArt(own);
	const style = styleOf(own);
	if (style >= 10 && (kind === "house" || kind === "hall" || kind === "lab")) {
		const built = pic(`/land/rebuild/${style}/house.png?v=style1`);
		if (!built.complete || built.naturalWidth > 8) return built;
	}
	if (kind === "arch") {
		const img = pic(`/land/arches/${own}.png?v=arch2`);
		if (crystalWorld(own) && ready(img)) return crystalSprite(img, peopleById(own).hue || 200);
		return img;
	}
	if (kind === "arena") {
		const painted = dojoSprite(own);
		if (painted) return painted;
	}
	const names = [kind];
	if (kind === "lab") names.push("hall", "house");
	const known = { arch: 1, arena: 1, bed: 1, couch: 1, hall: 1, house: 1, lab: 1, spire: 1, table: 1, sign: 1 };
	if (!known[kind]) return null;
	const src = archKit(own);
	const paths = [];
	const spireQ = kind === "spire" ? "?v=spire4" : "";
	for (const name of names) {
		const q = name === "spire" ? spireQ : "";
		if (own <= 8) paths.push(`/land/rebuild/${own}/${landTile(name)}${q}`);
		paths.push(`/land/rebuild/${src}/${landTile(name)}${q}`);
		if (src !== 0) paths.push(`/land/rebuild/0/${landTile(name)}${q}`);
	}
	const img = firstPic(paths);
	if (ready(img) && crystalWorld(own)) return crystalSprite(img, peopleById(own).hue || 200);
	if (ready(img) && own > 8) return tintWorld(img, own);
	return img;
}
function saveKey(land, id) {
	return land.zone === "house" || land.zone === "hall" || land.zone === "arena" || land.zone === "lab" || land.zone === "bridge" || land.zone === "depot" ? `${land.place}:${land.zone}:${land.door}:${id}` : `${land.place}:${land.zone}:${id}`;
}
function launchPadFor(zone, rocket) {
	const { cols, rows } = metrics(zone);
	const wide = rocket.ship ? 5 : (rocket.rocketScale || 1) > 1.6 ? 6 : 4;
	const tall = 3;
	let c = rocket.c - Math.floor((wide - (rocket.cw || 2)) / 2);
	let r = rocket.r + (rocket.ch || 2) - tall;
	c = Math.max(0, Math.min(Math.max(0, cols - wide), c));
	r = Math.max(0, Math.min(Math.max(0, rows - tall), r));
	return {
		id: `pad-${rocket.id}`,
		kind: "launch",
		c,
		r,
		cw: wide,
		ch: tall,
		block: "none",
		hp: 0,
		tall: 0.45,
		layer: "ground",
		hpNow: 0,
		hurt: 0,
		hit: -1,
		num: 0,
		numT: 0,
		taken: false
	};
}
function towerQuota(zone) {
	const major = { town: 2, homes: 2, pad: 2, sanctuary: 2, grounds: 2, fields: 2, meadow: 2, beach: 2, bank: 2, scenic: 2, base: 2, station: 2, yard: 2, temple: 2 };
	if (major[zone]) return major[zone];
	if (zone === "road" || zone === "lane" || zone === "side" || zone === "tech") return 1;
	return 0;
}
function towerDry(land, c, r) {
	const ch = groundAt(land.zone, c, r, land.kit);
	if (ch !== "g" && ch !== "p" && ch !== "T" && ch !== "S") return false;
	if (seatHere(land.zone, c, r)) return false;
	const { cols, rows } = metrics(land.zone);
	const spots = [[0.5, 0.5], [0.2, 0.5], [0.8, 0.5], [0.5, 0.2], [0.5, 0.8]];
	for (const [dx, dy] of spots) {
		if (overWater(land, (c + dx) / cols, (r + dy) / rows)) return false;
	}
	return true;
}
function towerCrowded(list, c, r) {
	for (const p of list) {
		if (p.kind === "sign" || p.kind === "lamp" || p.kind === "fire" || p.kind === "spire") continue;
		if (p.block === "none" && String(p.kind).indexOf("crop-") !== 0) continue;
		if (c >= p.c - 1 && r >= p.r - 1 && c < p.c + (p.cw || 1) + 1 && r < p.r + (p.ch || 1) + 1) return true;
	}
	return false;
}
function layTowers(land) {
	const want = towerQuota(land.zone);
	props = props.filter((p) => p.kind !== "spire");
	if (!want) return;
	const { cols, rows } = metrics(land.zone);
	const salt = kinHash(`${land.place}|${land.zone}|tower2`);
	const spots = [];
	for (let r = 2; r < rows - 2; r++) {
		for (let c = 2; c < cols - 2; c++) {
			if (!towerDry(land, c, r) || towerCrowded(props, c, r)) continue;
			const ch = groundAt(land.zone, c, r, land.kit);
			spots.push({ c, r, grass: ch === "g" ? 0 : 1, h: kinHash(`${salt}|${c}|${r}`) });
		}
	}
	spots.sort((a, b) => a.grass - b.grass || a.h - b.h);
	const picked = [];
	const gap = want > 1 ? 7 : 4;
	for (const spot of spots) {
		if (picked.length >= want) break;
		if (picked.some((held) => Math.hypot(held.c - spot.c, held.r - spot.r) < gap)) continue;
		picked.push(spot);
	}
	picked.forEach((spot, i) => {
		const id = `tower-${i}`;
		const hp = 210;
		props.push({
			id,
			kind: "spire",
			c: spot.c,
			r: spot.r,
			cw: 1,
			ch: 1,
			block: "all",
			hp,
			tall: 3.5,
			layer: "sort",
			hpNow: broken.has(saveKey(land, id)) ? 0 : hp,
			hurt: 0,
			hit: -1,
			num: 0,
			numT: 0,
			taken: false
		});
	});
}
function ensureProps(land) {
	const door = land.door | 0;
	const kit = land.kit | 0;
	if (propKey && propPlace === land.place && propZone === land.zone && propKit === kit && propDoor === door && propWet === 1) return;
	const wetReady = !maskSrc(land) || !!ensureWater(land);
	const wet = wetReady ? 1 : 0;
	if (propKey && propPlace === land.place && propZone === land.zone && propKit === kit && propDoor === door && propWet === wet) return;
	const key = `${land.place}:${land.zone}:${kit}:${door}:soak3:${wet}`;
	propKey = key;
	propPlace = land.place;
	propZone = land.zone;
	propKit = kit;
	propDoor = door;
	propWet = wet;
	const SOAK = { house: 1, hall: 1, lab: 1, arena: 1, station: 1, fuel: 1, silo: 1, rocket: 1, arch: 1, spire: 1, ufo: 1 };
	props = propsFor(land.zone, land.kit, land.door | 0).map((p) => {
		const hp = SOAK[p.kind] ? p.hp * 3 : p.hp;
		return {
		...p,
		hp,
		hpNow: hp === 0 ? 0 : broken.has(saveKey(land, p.id)) ? 0 : hp,
		hurt: 0,
		hit: -1,
		num: 0,
		numT: 0,
		taken: looted.has(saveKey(land, p.id))
		};
	});
	if (land.zone === "town") {
		const plant = titanPlant(land.place);
		if (plant) {
			const n = scaleOf("town");
			const goneTree = broken.has(saveKey(land, "titan"));
			props.push({
				id: "titan",
				kind: "titan",
				c: plant.c * n,
				r: plant.r * n,
				cw: n,
				ch: n,
				block: "all",
				hp: 160,
				tall: 14,
				layer: "sort",
				variant: plant.variant,
				hpNow: goneTree ? 0 : 160,
				hurt: 0,
				hit: -1,
				num: 0,
				numT: 0,
				taken: false
			});
		}
	}
	if (land.zone === "station") {
		const look = rocketLook(land.place);
		const pads = [];
		for (const p of props) {
			if (p.kind !== "rocket") continue;
			p.rocketScale = look.scale;
			p.ship = look.ship;
			pads.push(launchPadFor(land.zone, p));
		}
		props.push(...pads);
	}
	layTowers(land);
	blockDirty = true;
}
function lootAmount(kind) {
	if (kind === "crop-tree" || kind === "crop-bush") return 0;
	return LOOT_GOLD[kind] || 0;
}
function lootable(kind) {
	return kind === "crop-tree" || kind === "crop-bush" || !!LOOT_GOLD[kind];
}
export function lootNear(land) {
	if (!land?.on || land.veilPhase) return null;
	const woman = basketNear(land);
	if (woman) return woman;
	ensureProps(land);
	const { cols, rows } = metrics(land.zone);
	let best = null;
	let bestD = 1.7;
	const worldLoot = land.zone === "maze" || land.zone === "ark" || land.zone === "fields";
	if (worldLoot) {
		for (const p of props) {
			if (!lootable(p.kind) || p.taken || (p.hp > 0 && p.hpNow <= 0)) continue;
			const cx = (p.c + p.cw / 2) / cols;
			const cy = (p.r + p.ch / 2) / rows;
			const d = Math.hypot((land.x - cx) * cols, (land.y - cy) * rows);
			if (d < bestD) {
				bestD = d;
				best = { id: p.id, kind: p.kind, amount: p.kind === "crop-tree" || p.kind === "crop-bush" ? 0 : lootAmount(p.kind), name: p.kind === "crop-tree" || p.kind === "crop-bush" ? "fruit" : (LOOT_NAME[p.kind] || "relic"), purse: "gold" };
			}
		}
	}
	const door = spoilDoor(land);
	for (const drop of spoils) {
		if (drop.place !== land.place || drop.zone !== land.zone || (drop.door | 0) !== door) continue;
		const d = Math.hypot((land.x - drop.x) * cols, (land.y - drop.y) * rows);
		if (d < bestD) {
			bestD = d;
			best = { id: drop.id, kind: drop.kind, amount: drop.amount, name: drop.name, purse: drop.purse };
		}
	}
	return best;
}
function kinOf(place) {
	const key = place || "";
	let rec = kinships.get(key);
	if (!rec) {
		rec = { women: [], home: -1, asks: {}, union: -1, arts: {} };
		kinships.set(key, rec);
	}
	return rec;
}
function childDue(land) {
	const kin = land && kinships.get(land.place || "");
	if (!kin || !(kin.women && kin.women.length) || !(kin.union >= 0)) return false;
	return (land.year || 0) - kin.union >= 1;
}
function childMax(land) {
	const def = oneMul(land, 3) * oneMul(land, 5);
	return Math.max(30, Math.round(90 * def * 0.5));
}
function childPost(land) {
	if (!childDue(land)) return "";
	if (land.hearth && land.zone === "house") return "";
	if (land.war && !land.warFlee) return "war";
	if (land.zone === "arena") return "dojo";
	if (land.zone === "sanctuary") return "seat";
	return "";
}
function motherOf(land, id) {
	const kin = land && kinships.get(land.place || "");
	return !!(kin && kin.women && kin.women.some((w) => w.id === id));
}
function birthMother(land, id) {
	const kin = land && kinships.get(land.place || "");
	return !!(childDue(land) && kin && kin.women && kin.women[0] && kin.women[0].id === id);
}
function offerStay(land, folk) {
	if (!land || !folk || land.kinAsk) return false;
	const kin = kinOf(land.place);
	if (kin.women.some((w) => w.id === folk.id)) return false;
	if (kin.women.length >= 3) return false;
	const asked = kin.asks[folk.id] || 0;
	if (asked >= 2) return false;
	land.kinAsk = { id: folk.id, name: folk.name || "She", reconsider: asked === 1 };
	folk.say = asked === 1 ? "Will you stay with me? It would mean the world to me if you reconsidered." : STAY_LINES[Math.abs(kinHash(folk.id)) % STAY_LINES.length];
	folk.sayT = 3.8;
	folk.sayCd = 2.4;
	return true;
}
export function answerStay(land, yes) {
	if (!land || !land.kinAsk) return false;
	const id = land.kinAsk.id;
	const reconsider = !!land.kinAsk.reconsider;
	const folk = folks.find((one) => one.id === id);
	const kin = kinOf(land.place);
	land.kinAsk = null;
	if (!yes) {
		if (!reconsider) {
			kin.asks[id] = 1;
			if (folk) {
				folk.reask = true;
				folk.reaskT = 0;
			}
		} else kin.asks[id] = 2;
		return false;
	}
	if (kin.women.length >= 3 && !kin.women.some((w) => w.id === id)) return false;
	if (!kin.women.some((w) => w.id === id)) kin.women.push({ id, name: (folk && folk.name) || "She" });
	if (!(kin.home >= 0)) kin.home = Math.abs(kinHash(id)) % 6;
	if (!(kin.union >= 0)) kin.union = land.year || 0;
	kin.asks[id] = 2;
	if (folk) folk.reask = false;
	return true;
}
export function kinSnapshot(place) {
	const rec = kinships.get(place || "");
	if (!rec) return null;
	const women = (rec.women || []).slice(0, 3).map((w) => ({ id: w.id, name: w.name || "" }));
	const asks = {};
	if (rec.asks) {
		for (const key of Object.keys(rec.asks)) {
			const n = rec.asks[key] | 0;
			if (n) asks[key] = n;
		}
	}
	const arts = {};
	if (rec.arts) {
		for (const name of ["fire", "ice", "push", "ki", "lightning"]) if (rec.arts[name]) arts[name] = 1;
	}
	if (!women.length && !(rec.union >= 0) && !Object.keys(asks).length && !Object.keys(arts).length) return null;
	return { women, home: typeof rec.home === "number" ? rec.home : -1, asks, union: rec.union >= 0 ? rec.union : -1, arts };
}
export function restoreKin(place, snap) {
	if (!place || !snap) return;
	const women = [];
	const src = Array.isArray(snap.women) ? snap.women : [];
	for (let i = 0; i < src.length && women.length < 3; i++) {
		const id = String(src[i] && src[i].id || "");
		if (!id || women.some((w) => w.id === id)) continue;
		women.push({ id, name: String(src[i].name || "") });
	}
	const asks = {};
	if (snap.asks) for (const key of Object.keys(snap.asks)) asks[key] = snap.asks[key] | 0;
	const arts = {};
	if (snap.arts) for (const name of ["fire", "ice", "push", "ki", "lightning"]) if (snap.arts[name]) arts[name] = 1;
	kinships.set(place, {
		women,
		home: typeof snap.home === "number" ? snap.home : -1,
		asks,
		union: typeof snap.union === "number" ? snap.union : -1,
		arts
	});
}
export function rememberKin(place, snap) {
	if (!place || !snap || kinships.has(place)) return;
	restoreKin(place, snap);
}
function basketNear(land) {
	const { cols, rows } = metrics(land.zone);
	let best = null;
	let bestD = 2.8;
	let marked = null;
	for (const folk of folks) {
		if (folk.camp !== "admire" || folk.hp <= 0 || (folk.fruit ?? 3) <= 0 || (folk.strikes || 0) >= 2) continue;
		const d = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
		const reach = land.mark === folk.id ? 3.6 : 2.8;
		if (d > reach) continue;
		if (land.mark === folk.id) marked = folk;
		if (d < bestD) {
			bestD = d;
			best = folk;
		}
	}
	const pick = marked || best;
	if (!pick) return null;
	return { id: pick.id, kind: "basket", amount: pick.fruit ?? 3, name: "fruit" };
}
function tasteFruit(land, offering) {
	land.hp = Math.min(1, (land.hp || 0) + 0.06);
	land.energy = Math.min(1, (land.energy || 0) + (offering ? 0.30 : 1 / 3));
}
export function takeLoot(land, id) {
	if (!land?.on) return 0;
	if (String(id).indexOf("admire-") === 0) {
		const folk = folks.find((one) => one.id === id && one.camp === "admire" && one.hp > 0);
		if (!folk || (folk.fruit ?? 3) <= 0) return 0;
		const { cols, rows } = metrics(land.zone);
		if (Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows) > 3.6) return 0;
		folk.fruit = (folk.fruit ?? 3) - 1;
		fruitLeft.set(`${land.place}:${folk.id}`, folk.fruit);
		tasteFruit(land, true);
		queueProminence(land, 0.035);
		if (folk.fruit <= 0 && !offerStay(land, folk)) {
			folk.say = STAY_LINES[Math.abs(kinHash(folk.id)) % STAY_LINES.length];
			folk.sayT = 3.4;
			folk.sayCd = 3.2;
		}
		return -1;
	}
	if (String(id).indexOf("spoil-") === 0) {
		const door = spoilDoor(land);
		const at = spoils.findIndex((drop) => drop.id === id && drop.place === land.place && drop.zone === land.zone && (drop.door | 0) === door);
		if (at < 0) return 0;
		const drop = spoils[at];
		const { cols, rows } = metrics(land.zone);
		if (Math.hypot((land.x - drop.x) * cols, (land.y - drop.y) * rows) > 1.7) return 0;
		spoils.splice(at, 1);
		return drop.amount;
	}
	ensureProps(land);
	const p = props.find((item) => item.id === id);
	if (!p || p.taken || !lootable(p.kind)) return 0;
	const near = lootNear(land);
	const heldArk = p.kind === "ark" && land.zone === "ark" && (land.arkReady || (land.arkPull || 0) >= 9.95);
	if ((!near || near.id !== id) && !heldArk) return 0;
	p.taken = true;
	blockDirty = true;
	looted.add(saveKey(land, id));
	if (p.kind === "ark" && land.place) {
		arkWrath.set(land.place, land.year || 0);
		arkPeace.delete(land.place);
		noteArkTheft();
		propKey = "";
	}
	if (p.kind === "crop-tree" || p.kind === "crop-bush") {
		tasteFruit(land);
		return -1;
	}
	return lootAmount(p.kind);
}
export function lootPoint(land, id) {
	const drop = spoils.find((item) => item.id === id && item.place === land.place);
	if (drop) return { x: drop.x, y: drop.y };
	ensureProps(land);
	const p = props.find((item) => item.id === id);
	const { cols, rows } = metrics(land.zone || "pad");
	if (!p) return { x: land.x, y: Math.max(0, land.y - 0.04) };
	return { x: (p.c + p.cw / 2) / cols, y: (p.r + p.ch * 0.42) / rows };
}
var lookMix = 0;
var lookX = 0;
var lookY = 0;
var lookClock = -1;
function cameraOf(land, w, h) {
	const { cols, rows } = metrics(land.zone || "pad");
	const aw = cols * TILE;
	const ah = rows * TILE;
	const charPx = 768 * CHAR;
	const base = Math.min(2.15, Math.max(0.62, land.zoom || 1));
	let folk = null;
	if (land.mark) {
		for (let i = 0; i < folks.length; i++) {
			if (folks[i].id === land.mark && folks[i].hp > 0) {
				folk = folks[i];
				break;
			}
		}
	}
	const clock = land.clock || 0;
	if (clock !== lookClock) {
		lookClock = clock;
		const dt = Math.min(0.05, land.stepDt || 0.016);
		const k = 1 - Math.exp(-dt * 5.2);
		lookMix += ((folk ? 1 : 0) - lookMix) * k;
	}
	if (folk) {
		lookX = folk.x;
		lookY = folk.y;
	}
	const zoom = Math.min(2.15, base * (1 + 0.1 * lookMix));
	const scale = h * 0.078 / charPx * zoom;
	const viewW = w / scale;
	const viewH = h / scale;
	const heroY = worldY(land, viewH, ah);
	const focusY = land.dropping ? land.y : heroY;
	const cx = land.x + (lookX - land.x) * lookMix;
	const cy = focusY + (lookY - focusY) * lookMix;
	let camX = cx * aw - viewW / 2;
	let camY = cy * ah - viewH * 0.46;
	if (land.zone === "side") camY -= viewH * 0.22 * (1 - lookMix);
	if (land.zone === "vista") camY += viewH * 0.16 * (1 - lookMix);
	camX = aw < viewW ? (aw - viewW) / 2 : Math.min(Math.max(0, aw - viewW), Math.max(0, camX));
	camY = ah < viewH ? (ah - viewH) / 2 : Math.min(Math.max(0, ah - viewH), Math.max(0, camY));
	return { cols, rows, aw, ah, charPx, scale, viewW, viewH, camX, camY, zoom, heroY };
}
export function landScreen(land, w, h, nx, ny) {
	const cam = cameraOf(land, w, h);
	return { x: (nx * cam.aw - cam.camX) * cam.scale, y: (ny * cam.ah - cam.camY) * cam.scale };
}
export function arkManaGift() {
	return ARK_MANA;
}
function refreshArk(land) {
	if (!land?.place) return;
	const at = arkWrath.get(land.place);
	if (at == null) return;
	if ((land.year || 0) - at < 100) return;
	arkWrath.delete(land.place);
	arkPeace.delete(land.place);
	looted.delete(`${land.place}:ark:ark`);
	if (arkFled.delete(land.place)) {
		gone.delete(`${land.place}:ark-guard`);
		folkHp.delete(`${land.place}:ark-guard`);
		folkKey = "";
	}
	propKey = "";
}
function arkHot(land) {
	refreshArk(land);
	return !!(land?.place && arkWrath.has(land.place) && !arkPeace.has(land.place));
}
export function arkRecord(place) {
	if (!place || !arkWrath.has(place)) return null;
	return { at: arkWrath.get(place) || 0, peace: arkPeace.has(place) };
}
export function pardonArk(place) {
	if (place && arkWrath.has(place)) arkPeace.add(place);
}
export function lootSnapshot(place) {
	const prefix = `${place}:`;
	const out = [];
	for (const key of looted) if (String(key).startsWith(prefix)) out.push(String(key).slice(prefix.length));
	return out;
}
export function spoilSnapshot(place) {
	const out = [];
	for (const drop of spoils) {
		if (drop.place !== place) continue;
		out.push({ zone: drop.zone, door: drop.door | 0, id: drop.id, kind: drop.kind, amount: drop.amount, x: drop.x, y: drop.y, name: drop.name, purse: drop.purse });
	}
	return out;
}
export function applySpoils(place, rows) {
	if (!place) return;
	spoils = spoils.filter((drop) => drop.place !== place);
	for (const row of rows || []) {
		if (!row || !row.id) continue;
		spoils.push({
			place,
			zone: row.zone || "town",
			door: row.door | 0,
			id: String(row.id),
			kind: row.kind || "piece",
			amount: Math.max(1, Math.round(Number(row.amount) || 1)),
			x: Number(row.x) || 0.5,
			y: Number(row.y) || 0.5,
			name: row.name || "gold piece",
			purse: row.purse === "manna" ? "manna" : "gold"
		});
	}
}
function spoilDoor(land) {
	const zone = land && land.zone;
	if (zone === "house" || zone === "hall" || zone === "arena" || zone === "lab" || zone === "bridge" || zone === "depot") return land.door | 0;
	return 0;
}
function carriesManna(folk) {
	if (!folk || folk.beast || folk.camp === "watch") return false;
	if (folk.boss || folk.camp === "siege") return true;
	const role = folk.role;
	if (role === "god" || role === "master" || role === "banker" || role === "commander" || role === "chief" || role === "general") return true;
	return !!folk.key;
}
function spoilOffer(folk) {
	if (carriesManna(folk)) return "manna";
	if (folk.camp === "vant" || folk.camp === "siege") return "nugget";
	const roll = Math.random();
	if (roll < 0.58) return "piece";
	if (roll < 0.72) return "nugget";
	if (roll < 0.76) return "manna";
	return "";
}
function spoilPay(kind) {
	if (kind === "manna") return { kind, amount: 8 + ((Math.random() * 9) | 0), name: "manna", purse: "manna" };
	if (kind === "nugget") return { kind, amount: 70 + ((Math.random() * 51) | 0), name: "gold nugget", purse: "gold" };
	return { kind: "piece", amount: 6 + ((Math.random() * 7) | 0), name: "gold piece", purse: "gold" };
}
function dropSpoil(land, folk, burned) {
	if (!land?.place || !folk || folk.beast) return;
	if (burned) {
		if (!folk.playerBurn) return;
	} else if (land.swing >= 4000) return;
	const kind = spoilOffer(folk);
	if (!kind) return;
	const door = spoilDoor(land);
	const id = `spoil-${land.zone}-${door}-${folk.id}`;
	if (spoils.some((drop) => drop.place === land.place && drop.id === id)) return;
	const pay = spoilPay(kind);
	spoils.push({
		place: land.place,
		zone: land.zone,
		door,
		id,
		kind: pay.kind,
		amount: pay.amount,
		x: Math.max(0.04, Math.min(0.96, folk.x)),
		y: Math.max(0.04, Math.min(0.96, folk.y)),
		name: pay.name,
		purse: pay.purse
	});
}
function fellByOne(land, folk, burned) {
	dropSpoil(land, folk, !!burned);
}
export function applyLoot(place, ids) {
	if (!place) return;
	const prefix = `${place}:`;
	for (const key of [...looted]) if (String(key).startsWith(prefix)) looted.delete(key);
	for (const id of ids || []) looted.add(prefix + id);
	propKey = "";
}
export function applyArk(place, at, peace) {
	if (!place) return;
	arkWrath.delete(place);
	arkPeace.delete(place);
	if (at == null || Number.isNaN(Number(at))) return;
	arkWrath.set(place, Number(at) || 0);
	if (peace) arkPeace.add(place);
}
export function arkFledOf(place) {
	return !!(place && arkFled.has(place));
}
export function applyArkFlee(place, fled) {
	if (!place) return;
	const key = `${place}:ark-guard`;
	if (fled) {
		arkFled.add(place);
		gone.add(key);
		folkHp.set(key, 0);
		folkKey = "";
		return;
	}
	if (!arkFled.delete(place)) return;
	gone.delete(key);
	if (folkHp.get(key) === 0) folkHp.delete(key);
	folkKey = "";
}
export function arkToldOf(place) {
	return !!(place && arkTold.has(place));
}
export function arkSeenOf(place) {
	return !!(place && arkSeen.has(place));
}
export function applyArkTale(place, seen) {
	if (!place) return;
	const key = `${place}:ark-thief`;
	if (seen) {
		arkSeen.add(place);
		arkTold.add(place);
		gone.add(key);
		folkHp.set(key, 0);
	} else {
		arkSeen.delete(place);
		arkTold.delete(place);
		gone.delete(key);
		if (folkHp.get(key) === 0) folkHp.delete(key);
	}
	folkKey = "";
}
function isMonk(folk) {
	if (!folk || folk.role === "god" || folk.hp <= 0) return false;
	return folk.role === "monk" || String(folk.id).indexOf("monk") >= 0;
}
function offerTrade(land) {
	if (!land || land.zone !== "lab" || land.tradePrompt || land.med > 0 || land.downed || land.dropping || land.veilPhase) return;
	if ((land.tradeCd || 0) > 0) return;
	const folk = folks.find((one) => one.id === "k-lab" && one.hp > 0);
	if (!folk) return;
	const { cols, rows } = metrics("lab");
	const dist = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
	if (dist > 1.5) return;
	land.tradePrompt = "offer";
	folk.say = "Would you like to trade?";
	folk.sayT = 2.8;
	folk.sayCd = 4;
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
}
function offerBank(land) {
	if (!land || land.zone !== "vault" || land.bankPrompt || land.med > 0 || land.downed || land.dropping || land.veilPhase) return;
	if ((land.bankCd || 0) > 0) return;
	const folk = folks.find((one) => one.id === "banker" && one.hp > 0);
	if (!folk) return;
	const { cols, rows } = metrics("vault");
	const dist = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
	if (dist > 1.6) return;
	land.bankPrompt = "offer";
	folk.say = "Deposit gold?";
	folk.sayT = 2.8;
	folk.sayCd = 4;
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
}
function propGone(p) {
	return p.hp > 0 && p.hpNow <= 0;
}
function rebuildBlocks(land) {
	const { cols, rows } = metrics(land.zone);
	const n = cols * rows;
	if (!blockBits || blockBits.length !== n) blockBits = new Uint8Array(n);
	else blockBits.fill(0);
	blockCols = cols;
	blockRows = rows;
	for (const p of props) {
		if (p.taken || propGone(p) || p.block === "none") continue;
		if (p.kind === "fence" || p.kind === "bridge" || p.kind === "tree") continue;
		const c0 = p.c < 0 ? 0 : p.c;
		const r0 = p.r < 0 ? 0 : p.r;
		const c1 = p.c + p.cw > cols ? cols : p.c + p.cw;
		const r1 = p.r + p.ch > rows ? rows : p.r + p.ch;
		for (let rr = r0; rr < r1; rr++) {
			const row = rr * cols;
			for (let cc = c0; cc < c1; cc++) if (propBlocks(p, cc, rr)) blockBits[row + cc] = 1;
		}
	}
	blockDirty = false;
}
function blockedCell(land, c, r) {
	if (blockDirty || !blockBits) rebuildBlocks(land);
	else if (c >= 0 && r >= 0) {
		const { cols } = metrics(land.zone);
		if (cols !== blockCols) rebuildBlocks(land);
	}
	if (!blockBits || c < 0 || r < 0 || c >= blockCols || r >= blockRows) return false;
	return blockBits[r * blockCols + c] === 1;
}
function maskSrc(land) {
	const zone = land.zone;
	if (zone === "town" || zone === "homes" || zone === "pad" || zone === "sanctuary" || zone === "grounds") {
		const kit = ((land.kit % 64) + 64) % 64;
		if (kit > 8) return "";
		return `/land/water/${kit}/${zone}.png`;
	}
	if (zone === "fields") return `/land/water/wild/${land.kit >= 2 ? "fieldsx" : "fields"}.png`;
	if (zone === "meadow" || zone === "beach") return `/land/water/wild/${zone}.png`;
	return "";
}
var waterBits = /* @__PURE__ */ new Map();
function ensureWater(land) {
	const src = maskSrc(land);
	if (!src) return null;
	const hit = waterBits.get(src);
	if (hit) return hit.bits ? hit : null;
	const img = pic(src);
	if (!ready(img) || typeof document === "undefined") return null;
	const cnv = document.createElement("canvas");
	cnv.width = img.naturalWidth;
	cnv.height = img.naturalHeight;
	const g = cnv.getContext("2d", { willReadFrequently: true });
	if (!g) return null;
	g.drawImage(img, 0, 0);
	const data = g.getImageData(0, 0, cnv.width, cnv.height).data;
	const bits = new Uint8Array(cnv.width * cnv.height);
	let drops = 0;
	for (let i = 0; i < bits.length; i++) {
		if (data[i * 4] > 128) {
			bits[i] = 1;
			drops++;
		}
	}
	const rec = drops > bits.length * 0.004 ? { w: cnv.width, h: cnv.height, bits } : { w: 0, h: 0, bits: null };
	waterBits.set(src, rec);
	return rec.bits ? rec : null;
}
function wetAt(land, x, y) {
	const mask = ensureWater(land);
	if (!mask) return false;
	if (x < 0 || y < 0 || x >= 1 || y >= 1) return false;
	const mx = Math.max(0, Math.min(mask.w - 1, x * mask.w | 0));
	const my = Math.max(0, Math.min(mask.h - 1, y * mask.h | 0));
	return mask.bits[my * mask.w + mx] === 1;
}
function feetWet(land, x, y) {
	const { cols, rows } = metrics(land.zone);
	const rx = 0.11 / cols;
	const ry = 0.08 / rows;
	return wetAt(land, x, y) || wetAt(land, x - rx, y) || wetAt(land, x + rx, y) || wetAt(land, x, y - ry) || wetAt(land, x, y + ry);
}
function overWater(land, x, y) {
	if (feetWet(land, x, y)) return true;
	const { cols, rows } = metrics(land.zone);
	return groundAt(land.zone, Math.floor(x * cols), Math.floor(y * rows), land.kit) === "w";
}
function solid(land, x, y, flying) {
	ensureProps(land);
	if (x < 0 || y < 0 || x >= 1 || y >= 1) return true;
	const { cols, rows } = metrics(land.zone);
	const c = Math.floor(x * cols);
	const r = Math.floor(y * rows);
	const ch = groundAt(land.zone, c, r, land.kit);
	if (ch === "#" || ch === "H") return true;
	if (ch === "X" && !flying) return true;
	if (blockedCell(land, c, r)) return true;
	if (flying) return false;
	const src = maskSrc(land);
	if (src) {
		if (!ensureWater(land)) {
			if (ch === "w") return true;
		} else if (feetWet(land, x, y)) return true;
	} else if (ch === "w") return true;
	return false;
}
function pullDry(land, x, y) {
	if (!wetAt(land, x, y)) return null;
	const { cols, rows } = metrics(land.zone);
	for (let rad = 1; rad <= 16; rad++) {
		for (let i = 0; i < 24; i++) {
			const ang = i / 24 * Math.PI * 2;
			const nx = x + Math.cos(ang) * rad / cols;
			const ny = y + Math.sin(ang) * rad / rows;
			if (nx > 0.03 && nx < 0.97 && ny > 0.03 && ny < 0.97 && !solid(land, nx, ny)) return { x: nx, y: ny };
		}
	}
	return null;
}
function probeSolid(land, x, y, flying) {
	if (x < 0 || y < 0 || x >= 1 || y >= 1) return false;
	return solid(land, x, y, flying);
}
function openWalk(land, x, y, flying) {
	const { cols, rows } = metrics(land.zone);
	const rx = .18 / cols;
	const ry = .12 / rows;
	return !solid(land, x, y, flying) && !probeSolid(land, x - rx, y, flying) && !probeSolid(land, x + rx, y, flying) && !probeSolid(land, x, y - ry, flying) && !probeSolid(land, x, y + ry, flying);
}
function folkNear(land, x, y, pad = 0.58) {
	const { cols, rows } = metrics(land.zone);
	for (const folk of folks) {
		if (!folk || folk.hp <= 0) continue;
		const reach = folk.id === "ark-guard" && land.zone === "ark" ? 0.74 : pad;
		if (Math.hypot((x - folk.x) * cols, (y - folk.y) * rows) < reach) return folk;
	}
	return null;
}
function ramFolks(land) {
	const { cols, rows } = metrics(land.zone);
	const dc = land.face === 1 ? -1 : land.face === 2 ? 1 : 0;
	const dr = land.face === 0 ? 1 : land.face === 3 ? -1 : 0;
	const now = land.clock || 0;
	for (const folk of folks) {
		if (!folk || folk.hp <= 0) continue;
		if (Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows) > 0.9) continue;
		if ((folk.ramAt || 0) > now - 0.42) continue;
		folk.ramAt = now;
		const tiles = 8;
		const alongX = tiles / cols * 3.1 + 0.2;
		const alongY = tiles / rows * 3.1 + 0.2;
		const half = (v) => v * 0.5 + 0.09;
		folk.kx = dc * half(alongX);
		folk.ky = dr * half(alongY);
		folk.tx = folk.x;
		folk.ty = folk.y;
	}
}
function flightTouch(mark, land, gap) {
	const now = land.clock || 0;
	if ((mark.flyHit || 0) > now - gap) return false;
	mark.flyHit = now;
	return true;
}
function flightHurtProp(land, p, amount) {
	if (!p || p.hp <= 0 || p.hpNow <= 0 || p.taken) return;
	if (!flightTouch(p, land, 0.42)) return;
	const prev = land.swing;
	land.flightSwing = (land.flightSwing || 0) + 1;
	land.swing = 3000 + (land.flightSwing % 900);
	hurtProp(land, p, amount);
	land.swing = prev;
}
function flightPath(land, x, y, cols, rows) {
	const dx = (x - land.x) * cols;
	const dy = (y - land.y) * rows;
	if (Math.hypot(dx, dy) < 0.82) return true;
	const dc = land.face === 1 ? -1 : land.face === 2 ? 1 : 0;
	const dr = land.face === 0 ? 1 : land.face === 3 ? -1 : 0;
	const along = dx * dc + dy * dr;
	const side = Math.hypot(dx - dc * along, dy - dr * along);
	return along > -0.35 && along < 1.75 && side < 0.92;
}
function stepFlightAura(land, dt) {
	const art = land.art || "push";
	land.flightGlow = art === "push" ? "" : art;
	if (art === "ki") {
		land.kiWard = true;
		return;
	}
	const { cols, rows } = metrics(land.zone);
	const rank = artRank(land);
	if (art === "push") {
		const prev = land.pushTap;
		land.pushTap = true;
		const punch = Math.round(4 * rank.dmg);
		for (const folk of folks) {
			if (!folk || folk.hp <= 0) continue;
			if (!flightPath(land, folk.x, folk.y, cols, rows)) continue;
			if (!flightTouch(folk, land, 0.48)) continue;
			const saved = land.swing;
			land.flightSwing = (land.flightSwing || 0) + 1;
			land.swing = 3000 + (land.flightSwing % 900);
			hurtFolk(folk, land, punch);
			land.swing = saved;
			shoveFolk(folk, land);
		}
		for (const p of props) {
			if (!p || p.hp <= 0 || p.hpNow <= 0) continue;
			const cx = (p.c + (p.cw || 1) / 2) / cols;
			const cy = (p.r + (p.ch || 1) / 2) / rows;
			if (!flightPath(land, cx, cy, cols, rows)) continue;
			flightHurtProp(land, p, punch);
		}
		land.pushTap = prev;
		const savedSwing = land.swing;
		land.flightSwing = (land.flightSwing || 0) + 1;
		land.swing = 3000 + (land.flightSwing % 900);
		blastPods(land, 1.7, punch);
		land.swing = savedSwing;
		return;
	}
	const reach = art === "lightning" ? 2.9 : 2.7;
	const punch = Math.round((art === "lightning" ? 14 : 7) * rank.dmg);
	for (const folk of folks) {
		if (!folk || folk.hp <= 0) continue;
		const dist = Math.hypot((folk.x - land.x) * cols, (folk.y - land.y) * rows);
		if (dist > reach) continue;
		if (art === "ice") {
			if (flightTouch(folk, land, 0.2)) freezeFolk(folk, 3, land);
			continue;
		}
		if (!flightTouch(folk, land, art === "lightning" ? 0.34 : 0.4)) continue;
		const saved = land.swing;
		land.flightSwing = (land.flightSwing || 0) + 1;
		land.swing = 3000 + (land.flightSwing % 900);
		hurtFolk(folk, land, punch);
		land.swing = saved;
		if (art === "fire") igniteFolk(folk, 5, land);
	}
	const savedSwing = land.swing;
	land.flightSwing = (land.flightSwing || 0) + 1;
	land.swing = 3000 + (land.flightSwing % 900);
	blastPods(land, reach, punch);
	land.swing = savedSwing;
}
function indoorZone(zone) {
	return zone === "house" || zone === "hall" || zone === "arena" || zone === "lab" || zone === "bridge" || zone === "depot" || zone === "maze" || zone === "vault" || zone === "ark";
}
function enter(land, zone, x, y) {
	if (land.hearth && land.zone === "house" && zone !== "house") {
		land.hearth = false;
		land.hearthSaid = false;
	}
	land.zone = zone;
	land.x = x;
	land.y = y;
	land.step = 0;
	land.seat = false;
}
function rimOf(zone, c, r) {
	const { cols, rows } = metrics(zone);
	if (c < 0 || r < 0 || c >= cols || r >= rows) return "";
	const depth = mouthCells(zone);
	const dn = r;
	const ds = rows - 1 - r;
	const dw = c;
	const de = cols - 1 - c;
	const m = Math.min(dn, ds, dw, de);
	if (m > depth) return "";
	if (dn === m && ds !== m) return "n";
	if (ds === m && dn !== m) return "s";
	if (dw === m && de !== m) return "w";
	return "e";
}
function cellOpen(zone, c, r, door, kit) {
	const { cols, rows } = metrics(zone);
	if (c < 0 || r < 0 || c >= cols || r >= rows) return false;
	if (portalAt(zone, c, r, door, kit)) return false;
	return !tileBlocked(zone, c, r, /* @__PURE__ */ new Set(), kit);
}
function insideRim(zone, edge, c, r, door, kit) {
	const { cols, rows } = metrics(zone);
	const reach = mouthCells(zone) + 3;
	for (let depth = 0; depth <= reach; depth++) {
		for (let slide = 0; slide <= reach; slide++) {
			const signs = slide === 0 ? [0] : [-1, 1];
			for (let s = 0; s < signs.length; s++) {
				const off = slide * signs[s];
				let cc = c;
				let rr = r;
				if (edge === "n") {
					rr = depth;
					cc = c + off;
				} else if (edge === "s") {
					rr = rows - 1 - depth;
					cc = c + off;
				} else if (edge === "w") {
					cc = depth;
					rr = r + off;
				} else if (edge === "e") {
					cc = cols - 1 - depth;
					rr = r + off;
				} else return null;
				if (cellOpen(zone, cc, rr, door, kit)) return { c: cc, r: rr };
			}
		}
	}
	return null;
}
function landingCell(land, gate, srcC, srcR) {
	if (indoorZone(land.zone)) return { c: gate.c, r: gate.r };
	const from = rimOf(land.zone, srcC, srcR);
	if (!from) return { c: gate.c, r: gate.r };
	const want = from === "n" ? "s" : from === "s" ? "n" : from === "w" ? "e" : "w";
	const at = rimOf(gate.zone, gate.c, gate.r);
	if (at === want) return { c: gate.c, r: gate.r };
	if (at && at !== from) return { c: gate.c, r: gate.r };
	const { cols, rows } = metrics(gate.zone);
	const fx = (gate.c + .5) / cols;
	const fy = (gate.r + .5) / rows;
	const wrong = from === "s" && fy > .34 || from === "n" && fy < .66 || from === "e" && fx > .34 || from === "w" && fx < .66;
	if (!wrong && at !== from) return { c: gate.c, r: gate.r };
	const fixed = insideRim(gate.zone, want, gate.c, gate.r, gate.door, land.kit);
	return fixed || { c: gate.c, r: gate.r };
}
function door(land) {
	if (land.preview || land.veilPhase) return;
	if (stopHearth(land)) return;
	const { cols, rows } = metrics(land.zone);
	const c = Math.min(cols - 1, Math.max(0, Math.floor(land.x * cols)));
	const r = Math.min(rows - 1, Math.max(0, Math.floor(land.y * rows)));
	const gate = portalAt(land.zone, c, r, land.door, land.kit);
	if (!gate) return;
	if (gate.need && broken.has(saveKey(land, gate.need))) return;
	const landAt = landingCell(land, gate, c, r);
	const spot = centerOf(gate.zone, landAt.c, landAt.r);
	const indoors = indoorZone(land.zone) || indoorZone(gate.zone);
	land.veilFast = indoors;
	land.veilHold = 0;
	land.veilPhase = "out";
	land.veil = land.veil || 0;
	land.veilGo = { zone: gate.zone, x: spot.x, y: spot.y, door: gate.door };
}
function folkLife(spot) {
	if (spot.hostile) return 220;
	if (spot.beast === "prowl") return 140;
	if (spot.beast === "mount") return 170;
	if (spot.beast) return 110;
	if (spot.cast === "twin") return 420;
	if (spot.role === "monk") return 190;
	if (spot.role === "god") return 210;
	return 170;
}
function blankFolk(spot) {
	return {
		id: spot.id,
		x: spot.x,
		y: spot.y,
		face: spot.face,
		tx: spot.x,
		ty: spot.y,
		wait: .4,
		step: 0,
		hurt: 0,
		ai: "",
		atk: 0,
		atkCd: .4,
		say: "",
		sayT: 0,
		sayCd: 0,
		key: spot.key,
		hit: -1,
		num: 0,
		numT: 0,
		pose: spot.pose,
		scale: spot.scale,
		wander: spot.wander,
		chat: spot.chat,
		name: "",
		role: spot.role || "folk",
		gender: spot.gender || "m",
		cast: spot.cast || "",
		era: spot.era || "plain",
		beast: spot.beast || "",
		ride: spot.ride || "",
		hostile: !!spot.hostile,
		arm: spot.arm || "",
		god: spot.god || "",
		art: spot.art || "",
		title: spot.title || "",
		hover: !!spot.hover,
		vow: !!spot.vow,
		gear: "walk",
		rush: 0,
		kick: 0,
		beamDmg: 0,
		jab: 0,
		fist: 0,
		guard: 0,
		firing: 0,
		beamTravel: 0,
		beamLen: 0,
		beamHit: false,
		shot: 0,
		ball: 0,
		ballHit: false,
		bx: spot.x,
		by: spot.y,
		bvx: 0,
		bvy: 0,
		side: 1,
		hp: folkLife(spot),
		max: folkLife(spot),
		camp: spot.camp || "",
		child: !!spot.child,
		post: spot.post || "",
		skin: spot.skin || 0,
		boss: !!spot.boss,
		ward: spot.ward || "",
		homeX: spot.x,
		homeY: spot.y,
		down: 0,
		pokeT: 0,
		pokeId: "",
		sealed: false,
		slash: 0,
		mix: 0
	};
}
function zoneDead(land) {
	const dead = /* @__PURE__ */ new Set();
	const prefix = `${land.place}:${land.zone}:`;
	for (const key of broken) {
		if (!String(key).startsWith(prefix)) continue;
		const rest = String(key).slice(prefix.length);
		dead.add(rest.includes(":") ? rest.slice(rest.indexOf(":") + 1) : rest);
	}
	return dead;
}
function openCells(land) {
	const zone = land.zone;
	const kit = land.kit | 0;
	const { cols, rows } = metrics(zone);
	const dead = zoneDead(land);
	const cells = [];
	for (let r = 1; r < rows - 1; r++) {
		for (let c = 1; c < cols - 1; c++) {
			if (tileBlocked(zone, c, r, dead, kit)) continue;
			if (portalAt(zone, c, r, land.door, kit)) continue;
			const pos = centerOf(zone, c, r);
			if (Math.hypot(pos.x - land.x, pos.y - land.y) < 1.8 / cols) continue;
			cells.push({ c, r, x: pos.x, y: pos.y });
		}
	}
	return cells;
}
function shiftCrowd(spots, land) {
	const era = climateOf(land.place).era | 0;
	if (!era || !spots.length) return;
	let seed = 2166136261;
	const salt = `${land.place}|${era}|${land.zone}|${land.door}`;
	for (let i = 0; i < salt.length; i++) seed = Math.imul(seed ^ salt.charCodeAt(i), 16777619);
	seed >>>= 0;
	const rng = () => {
		seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
		return seed / 4294967296;
	};
	const rooted = (spot) => spot.role === "god" || spot.role === "master" || spot.vow || spot.pose === "kneel" || spot.pose === "sleep" || String(spot.id).indexOf("god-monk") === 0 || String(spot.id).indexOf("ark-monk") === 0 || String(spot.id).indexOf("grove-monk") === 0 || String(spot.id).indexOf("dojo-") === 0 || spot.id === "k-arena" || spot.id === "ark-thief" || spot.id === "ark-guard" || spot.camp === "vant" || spot.camp === "admire" || spot.camp === "watch";
	const cells = openCells(land);
	if (cells.length) {
		const used = /* @__PURE__ */ new Set();
		const take = () => {
			for (let n = 0; n < 28; n++) {
				const cell = cells[(rng() * cells.length) | 0];
				const key = `${cell.c},${cell.r}`;
				if (used.has(key)) continue;
				used.add(key);
				return cell;
			}
			return cells[(rng() * cells.length) | 0];
		};
		const atCell = /* @__PURE__ */ new Map();
		for (const spot of spots) {
			if (rooted(spot) || spot.ride) continue;
			const cell = take();
			spot.x = cell.x;
			spot.y = cell.y;
			spot.face = (rng() * 4) | 0;
			atCell.set(spot.id, cell);
		}
		for (const spot of spots) {
			if (!spot.ride) continue;
			const cell = atCell.get(spot.ride);
			if (!cell) continue;
			spot.x = cell.x;
			spot.y = cell.y;
		}
	}
	const beds = spots.filter((spot) => spot.pose === "sleep");
	if (beds.length > 1) {
		const pts = beds.map((spot) => ({ x: spot.x, y: spot.y, face: spot.face }));
		const turn = era % pts.length;
		beds.forEach((spot, i) => {
			const p = pts[(i + turn) % pts.length];
			spot.x = p.x;
			spot.y = p.y;
			spot.face = p.face;
		});
	}
}
function gatePos(land, salt) {
	const cells = portalCells(land.zone, land.door | 0, land.kit | 0);
	if (!cells.length) return midCell(land);
	const cell = cells[kinHash(`${land.place}|${land.zone}|${salt}`) % cells.length];
	return centerOf(land.zone, cell.c, cell.r);
}
function deitySpot(id, cell, def, camp) {
	const siege = camp === "siege";
	return {
		id,
		x: cell.x,
		y: cell.y,
		face: 0,
		pose: "stand",
		scale: siege ? 1.16 : 1.1,
		key: "",
		wander: false,
		chat: siege ? [`${def.title} stands with the invaders.`, "This world was promised."] : [`${def.title} will not let them pass.`, "Stay behind me. I will cross every tile."],
		role: "god",
		gender: def.gender === "f" ? "f" : "m",
		cast: "",
		era: "plain",
		beast: "",
		ride: "",
		hostile: siege,
		arm: "",
		god: def.id,
		art: def.art || (siege ? "ki" : "push"),
		title: def.title,
		hover: true,
		vow: false,
		camp,
		skin: 0,
		boss: false,
		ward: ""
	};
}
function ensureFolks(land) {
	if (land.warFlee) {
		if (land.fleeZone && land.fleeZone !== land.zone) {
			land.warFlee = false;
			folks = folks.filter((folk) => folk.camp !== "vant" && folk.camp !== "siege");
			folkKey = "";
		} else {
			land.fleeZone = land.zone;
			return;
		}
	}
	const night = nightNow(land.clock);
	const masterOut = masterAbsent(land) ? 1 : 0;
	const duelId = land.duel && land.duel.on ? land.duel.id || "" : "";
	const post = childPost(land);
	const kinMark = (() => {
		const kin = kinships.get(land.place || "");
		return kin && kin.women && kin.women.length ? kin.women.map((w) => w.id).join(",") : "";
	})();
	const key = `${land.place}:${land.zone}:${land.kit}:${land.stars}:${land.accursed ? 1 : 0}:${night}:${land.door}:${climateOf(land.place).era}:${land.war ? 1 : 0}:${land.hero ? 1 : 0}:${repBand(land)}:${land.warSeed || 0}:${land.invadeGod || ""}:${land.defendGod || ""}:${masterOut}:${duelId}:${post}:${land.hearth ? 1 : 0}:${kinMark}`;
	if (folkKey === key) return;
	if (land.zone === "ark" && land.place && !looted.has(`${land.place}:ark:ark`) && !broken.has(`${land.place}:ark:ark`)) armArkWatch(land.place);
	folkKey = key;
	bolts = [];
	let spots = folkSpots(land.zone, night, land.door, land.place, land.kit);
	if (land.accursed) spots = curseSpots(spots, land.zone, land.kit);
	const party = godVisit(land.place, land.zone, !!(land.firstWorld && land.place === land.firstWorld));
	if (party.length && !spots.some((spot) => spot.role === "god")) spots = spots.concat(party);
	spots = dressSpots(spots, land.stars || 1, land.kit);
	if (land.zone === "town") {
		const plant = titanPlant(land.place);
		if (plant) spots = spots.concat(titanMonks(plant, broken.has(`${land.place}:town:titan`)));
	}
	if (land.war) spots = spots.concat(vantSpots(land));
	if (land.war && land.invadeGod) {
		const cell = gatePos(land, `in-${land.invadeGod}`);
		spots.push(deitySpot(`god-invade-${land.invadeGod}`, cell, {
			id: land.invadeGod,
			art: land.invadeArt || "ki",
			title: land.invadeTitle || "A god",
			gender: land.invadeGender || "m"
		}, "siege"));
	}
	if (land.war && land.defendGod) {
		const deadGod = gone.has(`${land.place}:god-${land.defendGod}`);
		const roam = deadGod ? null : defenderRoam(land);
		const here = !!(roam && roam.zone === land.zone);
		if (!here) spots = spots.filter((spot) => !(spot.role === "god" && spot.god === land.defendGod && spot.camp !== "siege"));
		else {
			const home = spots.find((spot) => spot.role === "god" && spot.god === land.defendGod && spot.camp !== "siege");
			if (home) {
				home.camp = "defend";
				home.hover = true;
				home.art = land.defendArt || home.art;
				home.title = land.defendTitle || home.title;
				home.gender = land.defendGender || home.gender;
				if (roam.fresh) {
					roam.x = home.x;
					roam.y = home.y;
					roam.zone = land.zone;
					roam.door = land.door | 0;
					roam.fresh = false;
				} else {
					if ((roam.door | 0) !== (land.door | 0)) {
						const cells = portalCells(land.zone, land.door | 0, land.kit | 0);
						const cell = cells && cells.length ? cells[0] : null;
						if (cell) {
							const at = centerOf(land.zone, cell.c, cell.r);
							roam.x = at.x;
							roam.y = at.y;
						}
						roam.door = land.door | 0;
					}
					home.x = roam.x;
					home.y = roam.y;
				}
			} else {
				const cell = { x: roam.x, y: roam.y };
				spots.push(deitySpot(`god-${land.defendGod}`, cell, {
					id: land.defendGod,
					art: land.defendArt || "push",
					title: land.defendTitle || "A god",
					gender: land.defendGender || "m"
				}, "defend"));
				roam.fresh = false;
			}
		}
	}
	if (!land.war) spots = spots.concat(escortSpots(land));
	shiftCrowd(spots, land);
	if (land.zone === "arena") {
		const deity = dojoMasterGod(land.place, !!(land.firstWorld && land.place === land.firstWorld));
		const master = spots.find((spot) => spot.id === "dojo-master");
		if (deity && master) {
			master.god = deity.id;
			master.title = deity.title;
			master.gender = deity.gender;
			master.chat = [
				`I am ${deity.title}. This mat is mine.`,
				deity.line,
				"I am the guardian of this planet. State your business.",
				"Most bow in my presence. The rest have perished.",
				"I sense something special about you…"
			];
		}
	}
	if (masterOut) spots = spots.filter((spot) => spot.id !== "dojo-master");
	if (kinHome(land)) {
		spots = hearthSpots(land);
		if (post === "war") spots.push(childSpot(land, post));
	} else if (post) spots.push(childSpot(land, post));
	if (land.zone === "arena" && land.duel && land.duel.on) seatDojo(spots, land);
	const keptPlace = new Map();
	for (let i = 0; i < folks.length; i++) {
		const one = folks[i];
		if (one.camp === "admire" || one.camp === "watch") keptPlace.set(one.id, one);
	}
	folks = spots.filter((spot) => !gone.has(`${land.place}:${spot.id}`)).map((spot) => {
		const folk = blankFolk(spot);
		if (spot.boss) folk.name = "Marshal Ash Vant";
		else if (spot.camp === "vant") folk.name = vantName(land.place, spot.id, folk.gender);
		else if (spot.role === "master") folk.name = spot.title || "Master";
		else folk.name = spot.role === "god" && spot.title ? spot.title : folkName(land.kit, land.place, spot.id, folk.gender, folk.beast);
		if (spot.camp === "hearth") {
			const kin = kinships.get(land.place || "");
			const kept = kin && kin.women && kin.women.find((w) => w.id === spot.id);
			if (kept && kept.name) folk.name = kept.name;
		}
		if (spot.boss) {
			folk.max = 840;
			folk.hp = 840;
		} else if (spot.camp === "vant") {
			folk.max = spot.cast ? 105 : 130;
			folk.hp = folk.max;
		} else if (spot.camp === "siege") {
			folk.max = 490;
			folk.hp = 490;
		} else if (spot.camp === "defend") {
			folk.max = 6400;
			folk.hp = 6400;
		}
		if (spot.role === "master") {
			folk.max = 380;
			folk.hp = 380;
		} else if (String(spot.id).indexOf("dojo-s") === 0) {
			folk.max = 90;
			folk.hp = 90;
			folk.pupil = true;
		}
		const saved = folkHp.get(`${land.place}:${spot.id}`);
		if (saved !== void 0 && !(spot.camp === "vant" && !spot.boss)) {
			if (spot.camp === "defend" && spot.role === "god") folk.hp = keptGodHp(land.place, spot.id, saved, folk.max || 6400);
			else folk.hp = Math.min(folk.max || saved, saved);
		}
		if (folk.camp === "admire") {
			const key = `${land.place}:${folk.id}`;
			folk.fruit = fruitLeft.has(key) ? fruitLeft.get(key) : 3;
			folk.strikes = basketStrikes.get(key) || 0;
			folk.met = false;
		}
		if (spot.child) {
			folk.child = true;
			folk.post = spot.post || post;
			folk.name = "Star Pupil";
			folk.scale = 0.62;
			folk.max = childMax(land);
			folk.hp = folk.max;
			gone.delete(`${land.place}:star-pupil`);
		}
		const prev = keptPlace.get(folk.id);
		if (prev && (folk.camp === "admire" || folk.camp === "watch")) {
			folk.x = prev.x;
			folk.y = prev.y;
			folk.face = prev.face;
			folk.met = prev.met;
			if (folk.camp === "admire") {
				folk.fruit = prev.fruit;
				folk.strikes = prev.strikes || 0;
			}
		}
		return folk;
	}).filter((folk) => folk.hp > 0);
	if (land.tapLine) {
		const one = folks.find((folk) => folk.id === land.tapLine.id);
		if (one) {
			one.say = land.tapLine.say;
			one.sayT = land.tapLine.t || 3.6;
			one.sayCd = 5;
			one.pose = "sit";
			one.ai = "";
		}
		land.tapLine = null;
	}
	if (land.mark && !folks.some((folk) => folk.id === land.mark && folk.hp > 0)) land.mark = "";
}
function wrapSay(ctx, text, maxW) {
	const words = String(text || "").split(" ");
	const lines = [];
	let cur = "";
	for (let i = 0; i < words.length; i++) {
		const next = cur ? cur + " " + words[i] : words[i];
		if (cur && ctx.measureText(next).width > maxW) {
			lines.push(cur);
			cur = words[i];
		} else cur = next;
	}
	if (cur) lines.push(cur);
	return lines.length ? lines.slice(0, 3) : [""];
}
function folkLine(land, folk) {
	if (String(folk.id).indexOf("grove-monk") === 0) {
		const lines = folk.chat && folk.chat.length ? folk.chat : TITAN_GRUDGE;
		return lines[(Math.random() * lines.length) | 0];
	}
	if (land.hero && folk.camp !== "vant") {
		if (folk.camp === "admire") {
			if (birthMother(land, folk.id)) return "I have a son that has taken a liking to you. Please teach him what you can. I am forever grateful for your blessing to me and this planet.";
			return offeringLine(land, folk, true);
		}
		return HERO_LINES[Math.abs(kinHash(folk.id)) % HERO_LINES.length];
	}
	const lines = folk.chat.length ? folk.chat : [`Welcome to ${land.place || "this world"}.`];
	return lines[Math.floor(Math.random() * lines.length)];
}
const GOD_GREET = [
	"I am the guardian of this planet. State your business.",
	"Most bow in my presence. The rest have perished.",
	"I sense something special about you…",
	"You walk where gods stand. Few do.",
	"Name yourself, or kneel."
];
function maybeGodSpeak(folk, land, distTiles) {
	if (!folk || folk.hp <= 0 || distTiles > 7.2) return;
	if (land.dropping || land.med > 0 || (land.veil || 0) > 0.4) return;
	if ((folk.sayCd || 0) > 0 || (folk.jab || 0) > 0.05) return;
	const own = folk.chat && folk.chat.length ? folk.chat : [];
	const bag = folk.camp === "siege" ? (own.length ? own : ["This world was promised."]) : GOD_GREET.concat(own);
	folk.say = bag[Math.abs(kinHash(folk.id + "|" + ((land.clock || 0) | 0))) % bag.length];
	folk.sayT = 3.8;
	folk.sayCd = 5.8;
}
function hurtFolk(folk, land, amount) {
	if (folk.child) {
		const dueling = !!(land.duel && land.duel.on && !land.duel.paused && land.duel.id === folk.id);
		if (!dueling) return;
	}
	if (folk.hp <= 0 || folk.hit === land.swing) return;
	folk.hit = land.swing;
	folk.hp = Math.max(0, folk.hp - amount);
	folk.hurt = .36;
	folk.num = amount;
	folk.numT = .7;
	folk.sayT = 0;
	if (folk.camp === "admire" && land.swing < 4000) {
		const key = `${land.place}:${folk.id}`;
		const n = (basketStrikes.get(key) || 0) + 1;
		basketStrikes.set(key, n);
		folk.strikes = n;
		if (n >= 2 && folk.hp <= 0) {
			folk.hp = 1;
			folkHp.set(key, 1);
		}
		if (n === 2) {
			folk.say = "You hurt me. I am leaving.";
			folk.sayT = 2.4;
			folk.sayCd = 4;
			folk.ai = "flee";
		}
	}
	if (!(folk.camp === "vant" && !folk.boss)) keepFolkHp(land, folk);
	if (folk.role === "god" && !(land.swing >= 4000) && folk.camp !== "siege") angered.add(`${land.place}:${folk.id}`);
	if (land.fireBeam && folk.hp > 0) igniteFolk(folk, Math.max(3, Math.round((amount || 8) * .4)), land);
	const dueling = !!(land.duel && land.duel.on && land.duel.id === folk.id);
	const official = dueling && !land.duel.paused;
	if (folk.role === "master" && !(land.swing >= 4000)) noteMasterLesson(land, folk);
	if (folk.hp <= 0) {
		if (folk.child) {
			folk.hp = Math.max(1, folk.max || 1);
			folk.burn = 0;
			keepFolkHp(land, folk);
			if (dueling && !land.duel.paused && !(land.swing >= 4000)) winDuel(land, folk);
			return;
		}
		if (dueling && !(land.swing >= 4000)) {
			folk.hp = Math.max(1, folk.max || 1);
			folk.burn = 0;
			keepFolkHp(land, folk);
			if (!land.duel.paused) winDuel(land, folk);
			return;
		}
		if (dueling) {
			land.duel = null;
			land.duelPrompt = "";
		}
		if (folk.role === "master") noteMasterDeath(land);
		if (folk.camp === "vant" && !folk.boss) folk.down = 11;
		else gone.add(`${land.place}:${folk.id}`);
		if (land.mark === folk.id) land.mark = "";
		if (handsOfOne(land) && invaderOf(folk) && invading(land)) queueProminence(land, invaderFall(folk));
		else if (handsOfOne(land) && !folk.beast && folk.camp !== "vant" && folk.camp !== "siege" && folk.camp !== "watch") queueProminence(land, -0.05);
		if (folk.boss) crushInvasion(land);
		fellByOne(land, folk);
		return;
	}
	if (handsOfOne(land) && invaderOf(folk) && invading(land)) queueProminence(land, invaderHit(folk));
	if (folk.camp === "admire" && (folk.strikes || 0) >= 2) {
		folk.ai = "flee";
		return;
	}
	if (folk.role === "master" && !official && !(land.swing >= 4000)) {
		folk.ai = "fight";
		folk.enraged = true;
		folk.pose = "stand";
		return;
	}
	if (String(folk.id || "").indexOf("dojo-") === 0 && !(land.swing >= 4000)) {
		if (!folk.ai) folk.ai = "fight";
		return;
	}
	if (folk.cast === "twin") {
		folk.ai = "fight";
		return;
	}
	if (folk.beast) {
		folk.ai = folk.beast === "prowl" || Math.random() < .45 ? "fight" : "flee";
		return;
	}
	if (!folk.ai) {
		const roll = Math.random();
		folk.ai = roll < .7 ? "flee" : roll < .9 ? "fight" : "still";
	}
}
function freezeFolk(folk, seconds, land) {
	if (!folk || folk.hp <= 0) return;
	if (folk.child) {
		const dueling = !!(land && land.duel && land.duel.on && !land.duel.paused && land.duel.id === folk.id);
		if (!dueling) return;
	}
	folk.burn = 0;
	folk.burnAcc = 0;
	folk.freeze = Math.max(folk.freeze || 0, seconds || 3);
	folk.kx = 0;
	folk.ky = 0;
	folk.gait = false;
	folk.firing = 0;
	folk.jab = 0;
	folk.ball = 0;
}
function thawFolk(folk) {
	if (!folk) return;
	folk.freeze = 0;
}
function igniteFolk(folk, dps, land) {
	if (!folk || folk.hp <= 0) return;
	if (folk.child) {
		const dueling = !!(land && land.duel && land.duel.on && !land.duel.paused && land.duel.id === folk.id);
		if (!dueling) return;
	}
	const add = dps || 4;
	folk.burn = Math.min(12, (folk.burn || 0) + 2.2);
	folk.burnDps = Math.min(40, (folk.burnDps || 0) + add);
	if (!land || !(land.swing >= 4000)) folk.playerBurn = true;
}
function landingSpot() {
	const { cols, rows } = metrics("pad");
	const n = cols > 40 ? 2 : 1;
	return { x: 17.94 * n / cols, y: 6.7 * n / rows };
}
function builtOfStone(p, kit) {
	if (!p) return false;
	const kind = p.kind;
	if (kind === "spire" || kind === "arch") return true;
	if (kind !== "house" && kind !== "hall" && kind !== "lab" && kind !== "arena") return false;
	const family = archKit(kit | 0);
	return family !== 0 && family !== 5;
}
function igniteProp(p, kit) {
	if (!p || p.hp <= 0 || builtOfStone(p, kit)) return;
	const kind = p.kind;
	if (String(kind).indexOf("crop-") === 0) {
		p.burn = Math.max(p.burn || 0, 8);
		return;
	}
	if (kind !== "house" && kind !== "hall" && kind !== "lab" && kind !== "arena" && kind !== "station" && kind !== "fuel" && kind !== "silo" && kind !== "rocket" && kind !== "arch" && kind !== "spire" && kind !== "ufo" && kind !== "titan") return;
	p.burn = Math.max(p.burn || 0, 10);
}
function scorchFolk(folk, land, amount) {
	if (folk.child) {
		const dueling = !!(land && land.duel && land.duel.on && !land.duel.paused && land.duel.id === folk.id);
		if (!dueling) return;
	}
	if (folk.hp <= 0) return;
	folk.hp = Math.max(0, folk.hp - amount);
	folk.hurt = .28;
	folk.num = amount;
	folk.numT = .55;
	if (!(folk.camp === "vant" && !folk.boss)) keepFolkHp(land, folk);
	if (folk.hp <= 0) {
		folk.burn = 0;
		const dueling = !!(land.duel && land.duel.on && land.duel.id === folk.id);
		if (dueling) {
			folk.hp = Math.max(1, folk.max || 1);
			keepFolkHp(land, folk);
			if (!land.duel.paused) winDuel(land, folk);
			return;
		}
		if (folk.role === "master") noteMasterDeath(land);
		if (folk.camp === "vant" && !folk.boss) folk.down = 11;
		else gone.add(`${land.place}:${folk.id}`);
		if (land.mark === folk.id) land.mark = "";
		if (folk.playerBurn && invaderOf(folk) && invading(land)) queueProminence(land, invaderFall(folk));
		else if (folk.playerBurn && !folk.beast && folk.camp !== "vant" && folk.camp !== "siege" && folk.camp !== "watch") queueProminence(land, -0.05);
		if (folk.boss) crushInvasion(land);
		fellByOne(land, folk, true);
	} else if (folk.playerBurn && invaderOf(folk) && invading(land)) queueProminence(land, invaderHit(folk) * 0.65);
}
function covers(p, c, r) {
	return c >= p.c && r >= p.r && c < p.c + p.cw && r < p.r + p.ch;
}
function energyRank(amount) {
	const e = amount || 0;
	if (e >= 0.999) return { dmg: 5, range: 3 };
	if (e >= 2 / 3) return { dmg: 2, range: 2 };
	return { dmg: 1, range: 1 };
}
function oneMul(land, index) {
	const bag = land && land.one;
	const n = Math.max(0, Math.min(3, Math.floor(Number(bag && bag[index]) || 0)));
	return Math.pow(1.5, n);
}
function artRank(land) {
	const rank = energyRank(land && land.energy);
	return { dmg: rank.dmg * oneMul(land, 1), range: rank.range };
}
function dmg() {
	return 8 + Math.floor(Math.random() * 7);
}
function aimTiles(land) {
	const { cols, rows } = metrics(land.zone);
	const cells = [];
	const c0 = Math.floor(land.x * cols);
	const r0 = Math.floor(land.y * rows);
	const dc = land.face === 1 ? -1 : land.face === 2 ? 1 : 0;
	const dr = land.face === 3 ? -1 : land.face === 0 ? 1 : 0;
	if (land.jab > .05) cells.push({
		c: c0 + dc,
		r: r0 + dr
	});
	if (land.firing > 0) {
		const reach = land.beamLen * Math.max(.2, land.beamTravel);
		const span = land.face === 0 || land.face === 3 ? rows : cols;
		const n = Math.max(1, Math.round(reach * span));
		for (let i = 1; i <= n; i++) cells.push({
			c: c0 + dc * i,
			r: r0 + dr * i
		});
	}
	if (land.ball > 0) cells.push({
		c: Math.floor(land.bx * cols),
		r: Math.floor(land.by * rows)
	});
	return cells;
}
function hurtProp(land, p, amount) {
	if (p.hp <= 0 || p.hpNow <= 0 || p.hit === land.swing) return;
	p.hit = land.swing;
	p.hpNow = Math.max(0, p.hpNow - amount);
	p.hurt = .18;
	p.num = amount;
	p.numT = .7;
	if (land.fireBeam) igniteProp(p, land.kit);
	if (land.zone === "sanctuary" || land.zone === "temple") shrineWrath.add(`${land.place}:${land.zone}`);
	if (p.hpNow <= 0) {
		blockDirty = true;
		broken.add(saveKey(land, p.id));
		markRuin(land, p);
		if (p.kind === "ark") fellArk(land);
		if (p.kind === "titan") fellTitan(land);
		if (p.kind === "silo") detonateSilo(land, p, true);
		else wreckProp(land, p);
		if (INFRA[p.kind] && !(invading(land) && handsOfOne(land))) queueProminence(land, -0.025);
		judgeStars(land, p);
	}
}
const ARK_GRUDGE = [
	"The Ark is gone. Every monk on this world saw who took it.",
	"Put the covenant back. We will not kneel to a thief.",
	"One hundred years. That is how long we will hunt you."
];
const TITAN_GRUDGE = [
	"You destroyed it. We will say that until the end of this world.",
	"The sky-tree is gone, and you are the one who felled it.",
	"We knelt to it. You cut it down. That is not forgotten.",
	"The town remembers. You destroyed the colossus."
];
function fellTitan(land) {
	for (const folk of folks) {
		if (String(folk.id).indexOf("grove-monk") !== 0) continue;
		folk.hostile = true;
		folk.ai = "fight";
		folk.pose = "stand";
		folk.cast = folk.cast || "blue";
		folk.wander = false;
		folk.chat = TITAN_GRUDGE;
		folk.say = TITAN_GRUDGE[Math.abs(kinHash(folk.id)) % TITAN_GRUDGE.length];
		folk.sayT = 3.4;
		folk.sayCd = 1.4;
	}
	land.godLine = "";
}
const INFRA = {
	house: 1,
	hall: 1,
	lab: 1,
	arena: 1,
	station: 1,
	fuel: 1,
	silo: 1,
	rocket: 1,
	ufo: 1,
	lamp: 1,
	spire: 1,
	arch: 1,
	sign: 1,
	launch: 1,
	fence: 1,
	bridge: 1,
	console: 1,
	desk: 1,
	screen: 1
};
function smashProp(land, p, amount) {
	if (!p || p.hp <= 0 || p.hpNow <= 0 || p.id === "seat-arch") return;
	if (!INFRA[p.kind]) return;
	const now = land.clock || 0;
	if (p.smashAt && now - p.smashAt < 0.45) return;
	p.smashAt = now;
	p.hpNow = Math.max(0, p.hpNow - amount);
	p.hurt = 0.18;
	p.num = amount;
	p.numT = 0.7;
	if (p.hpNow <= 0) {
		blockDirty = true;
		broken.add(saveKey(land, p.id));
		markRuin(land, p);
		if (p.kind === "silo") detonateSilo(land, p, false);
		else wreckProp(land, p);
	}
}
var heliumBooms = [];
function detonateSilo(land, p, blamed) {
	if (!p || p.kind !== "silo" || p.detonated) return;
	p.detonated = true;
	const { cols, rows } = metrics(land.zone);
	const x = (p.c + p.cw / 2) / cols;
	const y = (p.r + p.ch * 0.5) / rows;
	heliumBooms.push({ x, y, age: 0, life: 1.45, zone: land.zone });
	wreckProp(land, p, true);
	land.quake = Math.max(land.quake || 0, 1.2);
	hear(land, "boom");
	const reach = 7.4;
	const pd = Math.hypot((land.x - x) * cols, (land.y - y) * rows);
	if (pd < reach && !land.downed) {
		const fall = 1 - pd / reach;
		nick(land, 0.5 + fall * fall * 0.85);
	}
	const saved = land.swing;
	land.swing = blamed ? saved + 1 : 4200 + (heliumBooms.length % 50);
	for (const folk of folks) {
		if (folk.hp <= 0) continue;
		const d = Math.hypot((folk.x - x) * cols, (folk.y - y) * rows);
		if (d >= reach) continue;
		const fall = 1 - d / reach;
		hurtFolk(folk, land, Math.round(260 + fall * fall * 300));
		if (folk.hp > 0) igniteFolk(folk, 4, land);
	}
	land.swing = saved;
	for (const other of props) {
		if (other === p || other.kind !== "silo" || other.detonated || other.hpNow <= 0) continue;
		const ox = (other.c + other.cw / 2) / cols;
		const oy = (other.r + other.ch * 0.5) / rows;
		if (Math.hypot((ox - x) * cols, (oy - y) * rows) >= reach * 0.72) continue;
		other.hpNow = 0;
		blockDirty = true;
		broken.add(saveKey(land, other.id));
		markRuin(land, other);
		if (blamed) {
			if (!invading(land)) queueProminence(land, -0.025);
			judgeStars(land, other);
		}
		detonateSilo(land, other, blamed);
	}
}
function stepHelium(land, dt) {
	for (let i = heliumBooms.length - 1; i >= 0; i--) {
		const boom = heliumBooms[i];
		boom.age += dt;
		if (boom.age >= boom.life || boom.zone !== land.zone) heliumBooms.splice(i, 1);
	}
}
function drawHeliumBooms(ctx, land) {
	if (!heliumBooms.length) return;
	const { cols, rows } = metrics(land.zone);
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	for (const boom of heliumBooms) {
		if (boom.zone !== land.zone) continue;
		const u = Math.min(1, boom.age / boom.life);
		const grow = 1 - (1 - Math.min(1, u / 0.26)) ** 3;
		const fade = u < 0.34 ? 1 : Math.max(0, 1 - (u - 0.34) / 0.66);
		const radius = TILE * (2.4 + grow * 8.6);
		const x = boom.x * cols * TILE;
		const y = boom.y * rows * TILE;
		ctx.strokeStyle = `rgba(255, 196, 110, ${0.8 * fade})`;
		ctx.lineWidth = Math.max(4, TILE * 0.16);
		ctx.beginPath();
		ctx.arc(x, y, radius * (0.78 + u * 0.42), 0, Math.PI * 2);
		ctx.stroke();
		const ball = ctx.createRadialGradient(x, y - radius * 0.04, radius * 0.04, x, y, radius);
		ball.addColorStop(0, `rgba(255, 250, 230, ${0.96 * fade})`);
		ball.addColorStop(0.16, `rgba(255, 226, 140, ${0.92 * fade})`);
		ball.addColorStop(0.4, `rgba(255, 168, 86, ${0.74 * fade})`);
		ball.addColorStop(0.68, `rgba(255, 122, 78, ${0.4 * fade})`);
		ball.addColorStop(1, "rgba(255, 96, 120, 0)");
		ctx.fillStyle = ball;
		ctx.beginPath();
		ctx.arc(x, y, radius, 0, Math.PI * 2);
		ctx.fill();
		if (u < 0.2) {
			ctx.fillStyle = `rgba(255, 252, 240, ${(1 - u / 0.2) * 0.8})`;
			ctx.beginPath();
			ctx.arc(x, y, radius * 0.42, 0, Math.PI * 2);
			ctx.fill();
		}
	}
	ctx.restore();
}
var wrecks = [];
function hueTone(h, lift) {
	const hue = ((h % 360) + 360) % 360;
	const v = Math.min(1, 0.72 + (lift || 0));
	const c = v * 0.62;
	const x = c * (1 - Math.abs((hue / 60) % 2 - 1));
	const m = v - c;
	const hp = hue / 60;
	let r = 0;
	let g = 0;
	let b = 0;
	if (hp < 1) { r = c; g = x; }
	else if (hp < 2) { r = x; g = c; }
	else if (hp < 3) { g = c; b = x; }
	else if (hp < 4) { g = x; b = c; }
	else if (hp < 5) { r = x; b = c; }
	else { r = c; b = x; }
	return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}
function wreckLook(land, p) {
	const kind = p.kind || "";
	const kit = land.kit | 0;
	const stone = [[186, 178, 164], [120, 114, 106], [222, 214, 200], [78, 74, 68]];
	const clay = [[232, 214, 186], [168, 78, 52], [120, 86, 58], [90, 84, 78]];
	const wood = [[166, 108, 58], [92, 58, 32], [210, 164, 104], [62, 40, 24]];
	const metal = [[186, 198, 208], [96, 110, 124], [230, 236, 240], [232, 197, 106]];
	const leaf = [[108, 164, 62], [196, 214, 96], [54, 96, 36], [130, 92, 52]];
	const gold = [[246, 206, 96], [255, 236, 170], [176, 120, 36], [255, 250, 220]];
	let bits = stone;
	let smoke = [96, 90, 84];
	let spark = [255, 196, 110];
	let mass = Math.min(1.8, 0.5 + (p.cw || 1) * (p.ch || 1) * 0.1);
	if (kind === "lamp" || kind === "hearth") {
		const glass = {
			0: [[255, 196, 64], [255, 236, 160], [64, 68, 76], [255, 250, 220]],
			1: [[255, 210, 160], [255, 176, 200], [196, 150, 64], [255, 244, 220]],
			2: [[255, 160, 48], [255, 214, 120], [110, 62, 28], [255, 240, 200]],
			3: [[150, 220, 110], [220, 255, 180], [60, 100, 40], [255, 255, 210]],
			4: [[255, 84, 54], [255, 176, 72], [80, 24, 20], [255, 220, 160]],
			5: [[255, 146, 40], [255, 204, 110], [120, 60, 20], [255, 236, 190]],
			6: [[214, 136, 68], [255, 196, 120], [96, 52, 28], [255, 226, 180]],
			7: [[96, 206, 255], [198, 242, 255], [32, 74, 168], [255, 255, 255]],
			8: [[190, 136, 255], [224, 204, 255], [74, 36, 136], [255, 255, 255]]
		}[archKit(kit)] || [[255, 196, 64], [255, 236, 160], [64, 68, 76], [255, 250, 220]];
		bits = glass;
		smoke = [88, 76, 62];
		spark = glass[0];
		mass = 0.58;
	} else if (kind === "house" || kind === "hall" || kind === "lab" || kind === "arena") {
		bits = clay;
		smoke = [70, 64, 58];
		spark = [255, 148, 58];
		mass = kind === "house" ? 1.55 : 1.8;
	} else if (kind === "station" || kind === "fuel" || kind === "silo" || kind === "rocket" || kind === "ufo" || kind === "launch" || kind === "console" || kind === "desk" || kind === "screen") {
		bits = metal;
		smoke = [34, 38, 44];
		spark = kind === "silo" || kind === "fuel" ? [255, 176, 64] : [140, 220, 255];
		mass = kind === "station" || kind === "silo" ? 2.05 : kind === "console" || kind === "desk" || kind === "screen" ? 0.72 : 1.35;
	} else if (kind === "arch" || kind === "spire" || kind === "sign") {
		bits = stone;
		smoke = [108, 102, 94];
		spark = [255, 214, 150];
		mass = kind === "arch" ? 1.25 : kind === "spire" ? 0.95 : 0.55;
	} else if (kind === "fence" || kind === "bridge") {
		bits = wood;
		smoke = [86, 68, 48];
		spark = [255, 160, 70];
		mass = kind === "bridge" ? 1.2 : 0.6;
	} else if (kind === "titan" || kind === "tree" || String(kind).indexOf("crop-") === 0) {
		bits = kind === "titan" ? wood : leaf;
		smoke = [68, 62, 46];
		spark = [255, 186, 64];
		mass = kind === "titan" ? 2 : 0.55;
	} else if (kind === "ark" || kind === "urn" || kind === "chest" || kind === "relic" || kind === "sarc") {
		bits = gold;
		smoke = [116, 88, 40];
		spark = [255, 226, 130];
		mass = kind === "ark" ? 1.75 : 0.58;
	}
	if (crystalWorld(kit) && kind !== "lamp") {
		const hue = (peopleById(kit).hue || 200);
		bits = bits.map((tone, i) => (i === 0 || i === 3 ? hueTone(hue, i ? 0.16 : 0) : tone));
		spark = hueTone(hue, 0.22);
	}
	return { bits, smoke, spark, mass };
}
function wreckProp(land, p, silent) {
	if (!land || !p) return;
	const look = wreckLook(land, p);
	const mass = look.mass;
	const cx = p.c + (p.cw || 1) / 2;
	const foot = p.kind === "spire" ? p.r + 0.68 : p.r + (p.ch || 1);
	const zone = land.zone;
	const chunks = Math.round(16 + mass * 24);
	for (let i = 0; i < chunks; i++) {
		const slab = i < Math.max(2, Math.round(mass * 3));
		const ang = Math.random() * Math.PI * 2;
		const speed = (2.2 + Math.random() * 6.4) * (0.55 + mass * 0.22);
		wrecks.push({
			kind: "bit",
			zone,
			x: p.c + Math.random() * (p.cw || 1),
			y: p.r + Math.random() * Math.max(0.35, (p.ch || 1) * 0.9),
			vx: Math.cos(ang) * speed * (0.45 + Math.random() * 0.7),
			vy: -(2.4 + Math.random() * 8.5) * (0.62 + mass * 0.28),
			grav: 17,
			drag: 0.35,
			life: 0.72 + Math.random() * 0.9,
			max: 1.6,
			rot: Math.random() * 6.2,
			spin: (Math.random() - 0.5) * (7 + mass * 5),
			size: (slab ? 8 + mass * 5 : 2.5 + Math.random() * 4.5) * (0.75 + mass * 0.2),
			color: look.bits[(i + (slab ? 1 : 0)) % look.bits.length],
			shape: slab ? 2 : i % 3,
			floor: foot - 0.04,
			delay: Math.random() * 0.05
		});
	}
	const sparks = Math.round(10 + mass * 16);
	for (let i = 0; i < sparks; i++) {
		const ang = Math.random() * Math.PI * 2;
		const speed = 2.5 + Math.random() * 8 * Math.max(0.6, mass);
		wrecks.push({
			kind: "spark",
			zone,
			x: cx + (Math.random() - 0.5) * (p.cw || 1) * 0.7,
			y: foot - Math.max(0.4, (p.tall || p.ch || 1) * (0.25 + Math.random() * 0.55)),
			vx: Math.cos(ang) * speed,
			vy: -Math.random() * speed - 1.2,
			grav: 9,
			life: 0.22 + Math.random() * 0.42,
			max: 0.64,
			size: 1.6 + Math.random() * 2.6,
			color: i % 4 === 0 ? [255, 250, 230] : look.spark,
			delay: Math.random() * 0.04
		});
	}
	const columns = mass >= 1.65 ? 5 : mass >= 1.1 ? 3 : 1;
	const puffs = mass >= 1.65 ? 6 : mass >= 1.1 ? 4 : 2;
	for (let col = 0; col < columns; col++) {
		const sx = p.c + (p.cw || 1) * ((col + 1) / (columns + 1));
		for (let k = 0; k < puffs; k++) {
			const life = (mass >= 1.1 ? 1.25 : 0.62) + Math.random() * 0.85;
			wrecks.push({
				kind: "smoke",
				zone,
				x: sx + (Math.random() - 0.5) * 0.55,
				y: p.r + (p.ch || 1) * (0.2 + Math.random() * 0.4),
				vx: (Math.random() - 0.5) * (0.28 + mass * 0.16),
				vy: -(0.7 + Math.random() * 1.35) * (mass >= 1.1 ? 1.35 : 0.8),
				grav: 0.22,
				drag: 0.7,
				life,
				max: life,
				size: TILE * (0.26 + mass * 0.18) * (0.6 + Math.random() * 0.55),
				grow: 1.7 + mass,
				color: look.smoke,
				delay: k * 0.08 + col * 0.03
			});
		}
	}
	const dusts = Math.round(5 + mass * 7);
	for (let i = 0; i < dusts; i++) {
		const dir = i % 2 === 0 ? -1 : 1;
		const life = 0.4 + Math.random() * 0.45;
		wrecks.push({
			kind: "dust",
			zone,
			x: cx + (Math.random() - 0.5) * (p.cw || 1) * 0.4,
			y: foot - 0.02,
			vx: dir * (1.1 + Math.random() * 3.4 * Math.min(1.5, mass)),
			vy: -0.2 - Math.random() * 0.55,
			grav: 1.4,
			drag: 1.5,
			life,
			max: life,
			size: TILE * (0.18 + Math.random() * 0.22),
			grow: 1.8,
			color: look.bits[2],
			delay: Math.random() * 0.05
		});
	}
	if (mass >= 0.85) {
		wrecks.push({
			kind: "ring",
			zone,
			x: cx,
			y: foot - 0.06,
			vx: 0,
			vy: 0,
			life: 0.5,
			max: 0.5,
			size: TILE * (0.85 + mass * 0.9),
			color: mass >= 1.45 ? [255, 214, 150] : [214, 198, 170]
		});
	}
	if (mass >= 1.4) {
		wrecks.push({
			kind: "flash",
			zone,
			x: cx,
			y: foot - Math.max(0.5, (p.tall || p.ch || 1) * 0.42),
			vx: 0,
			vy: 0,
			life: 0.16,
			max: 0.16,
			size: TILE * (1.3 + mass * 0.85),
			color: look.spark
		});
	}
	if (wrecks.length > 280) wrecks.splice(0, wrecks.length - 280);
	if (silent) return;
	if (mass >= 1.1) hear(land, "boom");
	else hear(land, "land-hit");
	land.quake = Math.max(land.quake || 0, mass >= 1.55 ? 0.74 : mass >= 1 ? 0.38 : 0.16);
}
function stepWrecks(land, dt) {
	for (let i = wrecks.length - 1; i >= 0; i--) {
		const w = wrecks[i];
		if (!land || w.zone !== land.zone) {
			wrecks.splice(i, 1);
			continue;
		}
		if (w.delay > 0) {
			w.delay -= dt;
			continue;
		}
		w.life -= dt;
		if (w.life <= 0) {
			wrecks.splice(i, 1);
			continue;
		}
		w.vy += (w.grav || 0) * dt;
		const damp = Math.min(0.5, (w.drag || 0) * dt);
		if (damp) {
			w.vx *= 1 - damp;
			if (w.kind === "smoke" || w.kind === "dust") w.vy *= 1 - damp * 0.45;
		}
		w.x += w.vx * dt;
		w.y += w.vy * dt;
		if (w.spin) w.rot = (w.rot || 0) + w.spin * dt;
		if (w.kind === "bit" && w.floor != null && w.y > w.floor && w.vy > 0) {
			w.y = w.floor;
			if (!w.bounced) {
				w.vy *= -0.34;
				w.vx *= 0.52;
				w.spin *= 0.45;
				w.bounced = 1;
			} else w.vy = 0;
		}
	}
}
function drawWrecks(ctx, land) {
	if (!wrecks.length) return;
	const list = [];
	for (let i = 0; i < wrecks.length; i++) {
		const w = wrecks[i];
		if (w.zone === land.zone && !(w.delay > 0)) list.push(w);
	}
	if (!list.length) return;
	ctx.save();
	for (let i = 0; i < list.length; i++) {
		const w = list[i];
		if (w.kind !== "smoke" && w.kind !== "dust") continue;
		const u = 1 - w.life / (w.max || w.life || 1);
		const fade = Math.max(0, w.life / (w.max || 1));
		const rad = w.size * (1 + u * (w.grow || 1));
		const x = w.x * TILE;
		const y = w.y * TILE;
		const r = w.color[0];
		const g = w.color[1];
		const b = w.color[2];
		const a = (w.kind === "dust" ? 0.32 : 0.5) * fade;
		const grd = ctx.createRadialGradient(x, y - rad * 0.08, rad * 0.08, x, y, rad);
		grd.addColorStop(0, `rgba(${r},${g},${b},${a})`);
		grd.addColorStop(0.42, `rgba(${Math.max(0, r - 18)},${Math.max(0, g - 16)},${Math.max(0, b - 12)},${a * 0.55})`);
		grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
		ctx.fillStyle = grd;
		ctx.beginPath();
		ctx.ellipse(x, y, rad * (w.kind === "dust" ? 1.4 : 0.78), rad, 0, 0, Math.PI * 2);
		ctx.fill();
	}
	for (let i = 0; i < list.length; i++) {
		const w = list[i];
		if (w.kind !== "bit") continue;
		const fade = Math.max(0.15, Math.min(1, w.life / 0.4));
		const x = w.x * TILE;
		const y = w.y * TILE;
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(w.rot || 0);
		ctx.globalAlpha = fade;
		ctx.fillStyle = `rgb(${w.color[0]},${w.color[1]},${w.color[2]})`;
		const s = w.size;
		if (w.shape === 2) ctx.fillRect(-s * 0.95, -s * 0.2, s * 1.9, s * 0.42);
		else if (w.shape === 1) {
			ctx.beginPath();
			ctx.moveTo(0, -s * 0.72);
			ctx.lineTo(s * 0.58, s * 0.42);
			ctx.lineTo(-s * 0.42, s * 0.34);
			ctx.closePath();
			ctx.fill();
		} else ctx.fillRect(-s * 0.42, -s * 0.42, s * 0.84, s * 0.84);
		ctx.globalAlpha = fade * 0.45;
		ctx.fillStyle = "#fff";
		ctx.fillRect(-s * 0.18, -s * 0.18, s * 0.2, s * 0.12);
		ctx.restore();
	}
	ctx.globalCompositeOperation = "lighter";
	for (let i = 0; i < list.length; i++) {
		const w = list[i];
		if (w.kind !== "spark" && w.kind !== "flash") continue;
		const fade = Math.max(0, w.life / (w.max || 0.4));
		const x = w.x * TILE;
		const y = w.y * TILE;
		const r = w.color[0];
		const g = w.color[1];
		const b = w.color[2];
		if (w.kind === "flash") {
			const rad = w.size * (1.15 - fade * 0.35);
			const grd = ctx.createRadialGradient(x, y, 0, x, y, rad);
			grd.addColorStop(0, `rgba(255,255,245,${0.95 * fade})`);
			grd.addColorStop(0.28, `rgba(${r},${g},${b},${0.7 * fade})`);
			grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
			ctx.fillStyle = grd;
			ctx.beginPath();
			ctx.arc(x, y, rad, 0, Math.PI * 2);
			ctx.fill();
			continue;
		}
		ctx.globalAlpha = fade;
		ctx.fillStyle = `rgb(${r},${g},${b})`;
		ctx.fillRect(x - w.size * 0.5, y - w.size * 0.5, Math.max(1.5, w.size), Math.max(1.5, w.size));
	}
	ctx.globalCompositeOperation = "source-over";
	ctx.globalAlpha = 1;
	for (let i = 0; i < list.length; i++) {
		const w = list[i];
		if (w.kind !== "ring") continue;
		const u = 1 - w.life / (w.max || 1);
		const fade = Math.max(0, 1 - u);
		const x = w.x * TILE;
		const y = w.y * TILE;
		const rad = w.size * (0.28 + u * 2.8);
		const r = w.color[0];
		const g = w.color[1];
		const b = w.color[2];
		ctx.strokeStyle = `rgba(${r},${g},${b},${0.7 * fade})`;
		ctx.lineWidth = Math.max(1.5, 6 * (1 - u));
		ctx.beginPath();
		ctx.ellipse(x, y, rad, rad * 0.4, 0, 0, Math.PI * 2);
		ctx.stroke();
	}
	ctx.restore();
}
function nearestInfra(folk, cols, rows) {
	let best = null;
	let dist = 1e9;
	for (const p of props) {
		if (p.hp <= 0 || p.hpNow <= 0 || p.id === "seat-arch" || !INFRA[p.kind]) continue;
		const cx = (p.c + p.cw / 2) / cols;
		const cy = (p.r + p.ch * 0.72) / rows;
		const d = Math.hypot((cx - folk.x) * cols, (cy - folk.y) * rows);
		if (d < dist) {
			dist = d;
			best = { prop: p, dist, x: cx, y: cy };
		}
	}
	return best;
}
function shoveFolk(folk, land, tap) {
	const { cols, rows } = metrics(land.zone);
	const dc = land.face === 1 ? -1 : land.face === 2 ? 1 : 0;
	const dr = land.face === 0 ? 1 : land.face === 3 ? -1 : 0;
	const charged = tap == null ? !land.pushTap : !tap;
	const reach = energyRank(land.energy || 0).range;
	const tiles = charged ? 9 + reach * 3.5 : 3.4;
	const decay = 2.6;
	const stop = 0.18;
	folk.kx = dc * (tiles / cols * decay + stop);
	folk.ky = dr * (tiles / rows * decay + stop);
	folk.tx = folk.x;
	folk.ty = folk.y;
}
function strike(land) {
	ensureProps(land);
	const hits = attackBoxes(land);
	if (hits.length) {
		const { cols, rows } = metrics(land.zone);
		const aw = cols * TILE;
		const ah = rows * TILE;
		const tall = (TALL[land.kit] ?? 1) * 768 * CHAR;
		const amount = land.hitDmg > 0 ? land.hitDmg : dmg();
		for (const p of props) {
			if (p.hp <= 0 || p.hpNow <= 0) continue;
			if (hits.some((box) => overlap(box, propHitBox(land.kit, p)))) hurtProp(land, p, amount);
		}
		for (const folk of folks) {
			if (folk.hp <= 0) continue;
			if (hits.some((box) => overlap(box, folkHitBox(folk, aw, ah, tall)))) {
				const before = folk.hit;
				hurtFolk(folk, land, amount);
				const pushing = (land.art || "push") === "push" && land.firing > 0;
				const beamFire = (land.art || "") === "fire" && !!(land.fireBeam && land.firing > 0);
				const ballFire = (land.art || "") === "fire" && land.ball > 0 && land.ballKind === "fire" && !beamFire;
				const landed = before !== land.swing && folk.hit === land.swing;
				if (pushing && landed) shoveFolk(folk, land);
				if (beamFire && landed && folk.flameShove !== land.flameMark) {
					folk.flameShove = land.flameMark;
					shoveFolk(folk, land, false);
				}
				if (ballFire && landed) {
					shoveFolk(folk, land, true);
					if (folk.hp > 0) igniteFolk(folk, 4, land);
				}
				if (land.iceBeam && land.firing > 0) freezeFolk(folk, 3, land);
				else if (beamFire || ballFire && !(land.jab > 0.04) && !(land.firing > 0)) thawFolk(folk);
			}
		}
		touchPods(land, hits, amount);
	}
	for (const orb of land.orbs || []) hitOrb(land, orb);
}
function hitOrb(land, orb) {
	if (!orb || orb.life <= 0) return;
	const { cols, rows } = metrics(land.zone);
	const aw = cols * TILE;
	const ah = rows * TILE;
	const rad = 768 * CHAR * 0.3;
	const box = { x: orb.x * aw - rad, y: orb.y * ah - rad, w: rad * 2, h: rad * 2 };
	if (!orb.struck) orb.struck = new Set();
	const savedSwing = land.swing;
	const savedDmg = land.hitDmg;
	const savedKind = land.ballKind;
	const savedBeam = land.fireBeam;
	land.swing = orb.swing;
	land.hitDmg = orb.dmg || savedDmg;
	land.ballKind = orb.kind;
	land.fireBeam = false;
	const tall = (TALL[land.kit] ?? 1) * 768 * CHAR;
	for (const p of props) {
		if (p.hp <= 0 || p.hpNow <= 0) continue;
		const key = "p:" + p.id;
		if (orb.struck.has(key) || !overlap(box, propHitBox(land.kit, p))) continue;
		orb.struck.add(key);
		const prev = p.hit;
		hurtProp(land, p, land.hitDmg);
		p.hit = prev;
	}
	for (const folk of folks) {
		if (folk.hp <= 0) continue;
		const key = "f:" + folk.id;
		if (orb.struck.has(key) || !overlap(box, folkHitBox(folk, aw, ah, tall))) continue;
		orb.struck.add(key);
		const prev = folk.hit;
		hurtFolk(folk, land, land.hitDmg);
		const landed = prev !== land.swing && folk.hit === land.swing;
		folk.hit = prev;
		if (landed && orb.kind === "fire" && folk.hp > 0) {
			igniteFolk(folk, 4, land);
			shoveFolk(folk, land, true);
		}
	}
	touchPods(land, [box], land.hitDmg);
	land.swing = savedSwing;
	land.hitDmg = savedDmg;
	land.ballKind = savedKind;
	land.fireBeam = savedBeam;
}
function overlap(a, b) {
	return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function beamShape(land, aw) {
	const h = 768 * CHAR;
	const body = h * 1.26;
	const art = land.art || "push";
	const length = (land.beamLen || 0) * aw;
	if (art === "fire" && land.fireBeam) {
		const mul = land.flameMul > 0 ? land.flameMul : 1;
		const thick = h * 0.5;
		const t = Math.max(0.16, Math.min(1, land.beamTravel || 0));
		const reach = Math.max(thick * 3.6 * mul, length * t);
		const girth = Math.max(thick * 1.65 * mul, Math.min(thick * 3.15 * mul, reach * 0.32));
		return { reach, girth, mul, hand: h * 0.2 };
	}
	if (art === "ice" && land.iceBeam) {
		const t = Math.max(0.85, Math.min(1, land.beamTravel || 0));
		const reach = Math.max(h * 5.5, length * t);
		return { reach, girth: Math.max(1.2, h * 0.022), mul: 1, hand: h * 0.16 };
	}
	if (art === "push") {
		const t = Math.max(0.2, Math.min(1, land.beamTravel || 0));
		const len = Math.max(body * (land.pushTap ? 0.62 : 0.22), length * t);
		const rad = body * (land.pushTap ? 0.22 : 0.34);
		return { reach: len * 0.82 + rad * 0.55, girth: rad * 1.85, mul: 1, hand: land.pushTap ? body * 0.36 : body * 0.06 };
	}
	const t = Math.max(0.12, Math.min(1, land.beamTravel || 0));
	const thick = h * 0.42;
	const radius = Math.max(3, thick * 0.42);
	const ball = radius * 2.35;
	const reach = Math.max(thick * 1.6, length * t) + ball * 0.8;
	return { reach, girth: Math.max(thick * 1.15, ball * 1.25), mul: 1, hand: h * 0.16 };
}
function oneLift(land, h) {
	const clock = land.clock || 0;
	if (land.pose === "hover") return h * 0.34 + Math.sin(clock * 7) * h * 0.08;
	if (land.boltArmed || land.boltFlurry) return h * 0.24 + Math.sin(clock * 5.2) * h * 0.03;
	return 0;
}
function rayBox(x0, y0, ang, len, thick) {
	const ex = x0 + Math.cos(ang) * len;
	const ey = y0 + Math.sin(ang) * len;
	return {
		x: Math.min(x0, ex) - thick * 0.5,
		y: Math.min(y0, ey) - thick * 0.5,
		w: Math.abs(ex - x0) + thick,
		h: Math.abs(ey - y0) + thick
	};
}
function heroBoltOrigins(land, feetX, feetY, h) {
	const height = h * 1.26;
	const pose = onePose(land);
	const bodyW = spanOf(pose.img, height);
	const lift = oneLift(land, h);
	const ang = heading(land.face);
	const anchor = boltAnchor(pose.img, land.face);
	const planted = feetY - lift;
	if (anchor && bodyW > 0) {
		const main = handPoint(feetX, planted, bodyW, height, anchor.fx, anchor.fy, false);
		if (land.face === 0 || land.face === 3) {
			const off = handPoint(feetX, planted, bodyW, height, 1 - anchor.fx, anchor.fy, false);
			return { ang, height, hands: [main, off] };
		}
		const off = [main[0] - Math.cos(ang) * height * 0.04, main[1] + height * 0.07];
		return { ang, height, hands: [main, off] };
	}
	const fallback = [feetX + Math.cos(ang) * height * 0.36, planted - height * (land.face === 3 ? 0.58 : 0.46)];
	return { ang, height, hands: [fallback, fallback] };
}
function attackBoxes(land) {
	const { cols, rows } = metrics(land.zone);
	const aw = cols * TILE;
	const ah = rows * TILE;
	const feetX = land.x * aw;
	const feetY = land.y * ah;
	const h = 768 * CHAR;
	const boxes = [];
	const dc = land.face === 1 ? -1 : land.face === 2 ? 1 : 0;
	const dr = land.face === 0 ? 1 : land.face === 3 ? -1 : 0;
	if (land.jab > 0.04) {
		const dur = land.jabDur || 0.22;
		const t = Math.max(0, Math.min(1, 1 - land.jab / dur));
		const reach = land.kick ? h * (0.48 + 0.68 * Math.min(1, t * 1.2)) : h * (0.18 + 0.74 * t);
		const thick = h * (land.kick ? 0.52 : 0.58);
		const chest = land.kick ? h * 0.4 : h * 0.74;
		if (dc) {
			const len = reach + h * 0.06;
			boxes.push({
				x: dc < 0 ? feetX - len : feetX - h * 0.06,
				y: feetY - chest,
				w: len,
				h: thick
			});
		} else if (dr > 0) {
			boxes.push({ x: feetX - thick * 0.55, y: feetY - h * 0.36, w: thick * 1.1, h: reach });
		} else {
			boxes.push({ x: feetX - thick * 0.55, y: feetY - h * 0.4 - reach, w: thick * 1.1, h: reach });
		}
	}
	if (land.firing > 0 && (land.art || "") === "lightning") {
		const shot = heroBoltOrigins(land, feetX, feetY, h);
		const len = Math.max(shot.height * 2, (land.beamLen || 0) * aw);
		const thick = shot.height * (land.boltFlurry ? 0.58 : 0.7);
		const spreads = land.boltFlurry ? [-0.62, -0.28, 0, 0.3, 0.64] : [0];
		const hands = land.boltFlurry ? shot.hands : [shot.hands[0]];
		for (const hand of hands) {
			for (const spread of spreads) {
				const reach = len * (land.boltFlurry ? 0.94 - Math.abs(spread) * 0.25 : 1);
				boxes.push(rayBox(hand[0], hand[1], shot.ang + spread, reach, thick));
			}
		}
	} else if (land.firing > 0) {
		const shaped = beamShape(land, aw);
		const len = shaped.reach;
		const thick = Math.max(shaped.girth, h * 0.36);
		const hand = shaped.hand || h * 0.16;
		if ((land.art || "") === "fire" && land.fireBeam) {
			const pose = onePose(land);
			const height = h * (pose.mul || 1) * 1.26;
			const bodyW = spanOf(pose.img, height);
			const lift = oneLift(land, h);
			const [hx, hy] = fireHand(pose.img, land.face, feetX, feetY - lift, bodyW, height, pose.flip);
			boxes.push(rayBox(hx, hy, heading(land.face), len, Math.max(shaped.girth, h * 0.28)));
		} else if (dc) {
			boxes.push({
				x: dc < 0 ? feetX - hand - len : feetX + hand,
				y: feetY - h * 0.58 - thick * 0.5,
				w: len,
				h: thick
			});
		} else if (dr > 0) {
			boxes.push({ x: feetX - thick * 0.5, y: feetY - h * 0.2, w: thick, h: len });
		} else {
			boxes.push({ x: feetX - thick * 0.5, y: feetY - h * 0.62 - len, w: thick, h: len });
		}
	}
	if (land.ball > 0) {
		const rad = h * 0.3;
		const dt = land.stepDt || 0.016;
		const x1 = land.bx * aw;
		const y1 = land.by * ah;
		const x0 = (land.bx - (land.bvx || 0) * dt) * aw;
		const y0 = (land.by - (land.bvy || 0) * dt) * ah;
		boxes.push({
			x: Math.min(x0, x1) - rad,
			y: Math.min(y0, y1) - rad,
			w: Math.abs(x1 - x0) + rad * 2,
			h: Math.abs(y1 - y0) + rad * 2
		});
	}
	return boxes;
}
function folkHitBox(folk, aw, ah, tall) {
	const h = folk.cast === "twin" ? 768 * CHAR : tall * (folk.scale || 1);
	const w = h * .42;
	return { x: folk.x * aw - w / 2, y: folk.y * ah - h, w, h };
}
function aimMark(land) {
	if (!land.mark) return;
	const folk = folks.find((one) => one.id === land.mark && one.hp > 0);
	if (!folk) {
		land.mark = "";
		return;
	}
	const dx = folk.x - land.x;
	const dy = folk.y - land.y;
	if (Math.abs(dx) < .004 && Math.abs(dy) < .004) return;
	land.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	if (Math.abs(dx) > .001) land.side = dx < 0 ? -1 : 1;
}
function landView(land, w, h) {
	return cameraOf(land, w, h);
}
export function pickLandFolk(land, w, h, sx, sy) {
	ensureFolks(land);
	const view = landView(land, w, h);
	const wx = sx / view.scale + view.camX;
	const wy = sy / view.scale + view.camY;
	const tall = (TALL[land.kit] ?? 1) * 768 * CHAR;
	let best = null;
	let bestD = 1e12;
	for (const folk of folks) {
		if (folk.hp <= 0) continue;
		const box = folkHitBox(folk, view.aw, view.ah, tall);
		const pad = 22;
		if (wx < box.x - pad || wx > box.x + box.w + pad || wy < box.y - pad || wy > box.y + box.h + pad) continue;
		const dx = wx - (box.x + box.w / 2);
		const dy = wy - (box.y + box.h / 2);
		const d = dx * dx + dy * dy;
		if (d < bestD) {
			bestD = d;
			best = folk;
		}
	}
	land.mark = best ? best.id : "";
	return best ? best.name : "";
}
function lightFire(ctx, land, aw, ah, charPx, heroY) {
	const clock = land.clock || 0;
	const ball = land.ball > 0 && land.ballKind === "fire";
	const jet = (land.art || "") === "fire" && land.firing > 0 && land.fireBeam;
	if (!ball && !jet) return;
	if (land.face === 3) return;
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	if (ball) {
		const x = land.bx * aw;
		const y = land.by * ah;
		const pulse = .82 + .18 * Math.sin(clock * 16);
		const reach = charPx * (1.05 + pulse * .28);
		const glow = ctx.createRadialGradient(x, y, charPx * .04, x, y, reach);
		glow.addColorStop(0, `rgba(255, 248, 220, ${.9 * pulse})`);
		glow.addColorStop(.22, `rgba(255, 186, 60, ${.5 * pulse})`);
		glow.addColorStop(.55, `rgba(255, 96, 18, ${.2 * pulse})`);
		glow.addColorStop(1, "rgba(255, 40, 0, 0)");
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.arc(x, y, reach, 0, Math.PI * 2);
		ctx.fill();
	}
	if (jet) {
		const pose = onePose(land);
		const height = charPx * pose.mul * 1.26;
		const bob = land.pose === "hover" ? Math.sin(clock * 7) * charPx * .08 : 0;
		const lift = land.pose === "hover" ? charPx * .34 + bob : bob;
		const bodyW = spanOf(pose.img, height);
		if (bodyW > 0) {
			const ang = heading(land.face);
			const [bx, by] = fireHand(pose.img, land.face, land.x * aw, heroY * ah - lift, bodyW, height, pose.flip);
			const shaped = beamShape(land, aw);
			const reach = shaped.reach;
			const pulse = .8 + .2 * Math.sin(clock * 18);
			const mul = shaped.mul || 1;
			for (let i = 0; i < 6; i++) {
				const u = (i + .4) / 6;
				const dist = reach * u;
				const x = bx + Math.cos(ang) * dist;
				const y = by + Math.sin(ang) * dist;
				const rad = charPx * (.55 + u * .85) * pulse * mul;
				const glow = ctx.createRadialGradient(x, y, rad * .12, x, y, rad);
				const hot = .72 - u * .28;
				glow.addColorStop(0, `rgba(255, 236, 190, ${hot * pulse})`);
				glow.addColorStop(.4, `rgba(255, 140, 36, ${hot * .45 * pulse})`);
				glow.addColorStop(1, "rgba(255, 50, 0, 0)");
				ctx.fillStyle = glow;
				ctx.beginPath();
				ctx.arc(x, y, rad, 0, Math.PI * 2);
				ctx.fill();
			}
		}
	}
	ctx.restore();
	if (ball) drawOrb(ctx, land.bx * aw, land.by * ah, charPx * .16, "fire");
	if (jet) {
		const pose = onePose(land);
		const height = charPx * pose.mul * 1.26;
		const bob = land.pose === "hover" ? Math.sin(clock * 7) * charPx * .08 : 0;
		const lift = land.pose === "hover" ? charPx * .34 + bob : bob;
		const bodyW = spanOf(pose.img, height);
		if (bodyW > 0) {
			const ang = heading(land.face);
			const [bx, by] = fireHand(pose.img, land.face, land.x * aw, heroY * ah - lift, bodyW, height, pose.flip);
			const shaped = beamShape(land, aw);
			drawFlame(ctx, bx, by, ang, shaped.reach, shaped.girth, clock);
		}
	}
}
function drawMark(ctx, land, tall) {
	if (!land.mark) return;
	const folk = folks.find((one) => one.id === land.mark && one.hp > 0);
	if (!folk) {
		land.mark = "";
		return;
	}
	const { cols, rows } = metrics(land.zone);
	const fx = folk.x * cols * TILE;
	const fy = folk.y * rows * TILE;
	const h = (folk.cast === "twin" ? 768 * CHAR : tall * (folk.scale || 1));
	ctx.save();
	ctx.strokeStyle = "rgba(232,197,106,0.95)";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.ellipse(fx, fy + 2, Math.max(10, h * .28), Math.max(4, h * .09), 0, 0, Math.PI * 2);
	ctx.stroke();
	const name = folk.name || "Someone";
	ctx.font = "600 13px sans-serif";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	const width = Math.ceil(ctx.measureText(name).width);
	const bw = width + 16;
	const bh = 18;
	const bx = fx - bw / 2;
	const by = fy + Math.max(10, h * 0.06);
	ctx.fillStyle = "rgba(8,10,16,0.86)";
	ctx.fillRect(bx, by, bw, bh);
	ctx.strokeStyle = "rgba(232,197,106,0.85)";
	ctx.strokeRect(bx, by, bw, bh);
	ctx.fillStyle = "#fff6e4";
	ctx.fillText(name, fx, by + bh / 2 + 0.5);
	ctx.restore();
}
function propHitBox(kit, p) {
	const img = propArt(kit, p);
	const size = ready(img) ? propSize(p, img) : { dw: p.cw * TILE, dh: Math.max(TILE, (p.tall || 1) * TILE) };
	const foot = propFoot(p);
	return { x: foot.cx - size.dw / 2, y: foot.foot - size.dh, w: size.dw, h: size.dh };
}
function nick(land, amount) {
	if (land && land.kiWard) return;
	const taken = Math.max(0, amount) * 0.64 / (oneMul(land, 3) * oneMul(land, 5));
	land.hp = Math.max(0, land.hp - taken);
	land.ouch = Math.max(1, Math.round(taken * 100));
	land.ouchT = .36;
	if (land.duel && land.duel.on && !land.duel.paused && land.hp <= 0.05) {
		land.hp = 0.22;
		loseDuel(land);
	}
}
const DOJO_SEATS = [[2, 2], [9, 2], [10, 5], [9, 6], [2, 6], [1, 4], [6, 1]];
function dojoOf(place) {
	const key = place || "";
	let rec = dojos.get(key);
	if (!rec) {
		rec = { deadAt: -1, arts: {}, bouts: 0, shown: false };
		dojos.set(key, rec);
	}
	return rec;
}
function masterAbsent(land) {
	const rec = dojoOf(land && land.place);
	if (rec.deadAt < 0) return false;
	if (dojoMasterGod(land && land.place, !!(land && land.firstWorld && land.place === land.firstWorld))) return true;
	const year = land && land.year || 0;
	if (year - rec.deadAt < 2160) return true;
	rec.deadAt = -1;
	const id = `${land.place}:dojo-master`;
	gone.delete(id);
	folkHp.delete(id);
	return false;
}
function masterReady(land, art) {
	const rec = dojoOf(land && land.place);
	const at = rec.arts && rec.arts[art];
	return at != null && (land && land.year || 0) >= at;
}
function noteMasterLesson(land, folk) {
	if (!land || !folk || folk.role !== "master" || land.swing >= 4000) return;
	if ((land.jab || 0) > 0.04 && !(land.firing > 0) && !((land.ball || 0) > 0) && !((land.shock || 0) > 0)) return;
	const art = land.art || "";
	const energy = (art === "fire" || art === "ice" || art === "push" || art === "ki") && ((land.firing || 0) > 0 || (land.ball || 0) > 0 || (land.shock || 0) > 0);
	if (!energy) return;
	const rec = dojoOf(land.place);
	rec.shown = true;
	if ((art === "fire" || art === "ice" || art === "push" || art === "ki") && rec.arts[art] == null) rec.arts[art] = (land.year || 0) + 100;
	if (land.duel && land.duel.on && land.duel.id === folk.id && (art === "fire" || art === "ice" || art === "push" || art === "ki")) {
		if (!land.duel.used) land.duel.used = {};
		land.duel.used[art] = 1;
	}
}
export function grantInnatePush(place, year, stars) {
	if (!place || (stars | 0) < 3) return;
	const rec = dojoOf(place);
	if (rec.shown) return;
	if (rec.arts.push != null) return;
	rec.arts.push = Math.max(0, Number(year) || 0);
}
function noteMasterDeath(land) {
	const rec = dojoOf(land.place);
	rec.deadAt = land.year || 0;
	gone.add(`${land.place}:dojo-master`);
	folkKey = "";
}
function commitDuelLessons(land) {
	const duel = land && land.duel;
	if (!duel || duel.kind !== "master" || !duel.used) return;
	const rec = dojoOf(land.place);
	const unlock = (land.year || 0) + 100;
	for (const art of ["fire", "ice", "push", "ki"]) {
		if (!duel.used[art]) continue;
		rec.shown = true;
		if (rec.arts[art] == null) rec.arts[art] = unlock;
	}
}
function winDuel(land, folk) {
	commitDuelLessons(land);
	if (folk) {
		folk.hp = Math.max(1, folk.max || 1);
		folk.burn = 0;
		folk.freeze = 0;
		folk.firing = 0;
		folk.ball = 0;
		folk.jab = 0;
		folk.ai = "";
		folk.enraged = false;
		folk.say = "I'm tapping out!";
		folk.sayT = 3.6;
		folk.sayCd = 5;
		folk.pose = "sit";
		keepFolkHp(land, folk);
		land.tapLine = { id: folk.id, say: "I'm tapping out!", t: 3.6 };
	}
	land.hp = 1;
	land.firing = 0;
	land.ball = 0;
	land.duel = null;
	land.duelPrompt = "";
	folkKey = "";
}
function loseDuel(land) {
	if (!land.duel || !land.duel.on || land.duel.paused) return;
	land.duel.paused = true;
	land.hp = 0.22;
	land.duelPrompt = "rematch";
	land.firing = 0;
	land.ball = 0;
	land.jab = 0;
	land.kick = 0;
	land.attackT = 0;
	land.charging = false;
	const foe = folks.find((one) => one.id === land.duel.id);
	if (foe) {
		foe.firing = 0;
		foe.ball = 0;
		foe.jab = 0;
		foe.atk = 0;
	}
}
function beginDuel(land, kind) {
	if (!land || land.zone !== "arena") return false;
	let id = "";
	if (kind === "master") {
		if (masterAbsent(land) || gone.has(`${land.place}:dojo-master`)) return false;
		id = "dojo-master";
	} else if (kind === "pupil") {
		if (!childDue(land)) return false;
		id = "star-pupil";
		gone.delete(`${land.place}:star-pupil`);
	} else {
		for (let i = 0; i < 4; i++) {
			const sid = `dojo-s${i}`;
			if (!gone.has(`${land.place}:${sid}`)) {
				id = sid;
				break;
			}
		}
		if (!id) return false;
	}
	const first = kind === "master" && !(dojoOf(land.place).bouts > 0);
	if (kind === "master") dojoOf(land.place).bouts = (dojoOf(land.place).bouts || 0) + 1;
	land.hp = 1;
	land.firing = 0;
	land.ball = 0;
	land.duel = { on: true, kind, id, used: {}, paused: false, first };
	land.duelPrompt = "";
	const foe = folks.find((one) => one.id === id);
	const max = kind === "pupil" ? childMax(land) : foe && foe.max ? foe.max : kind === "master" ? 380 : 90;
	if (foe) {
		foe.hp = max;
		foe.max = max;
		foe.ai = "fight";
		foe.enraged = false;
		foe.burn = 0;
		foe.freeze = 0;
		foe.firing = 0;
		foe.ball = 0;
		foe.jab = 0;
	}
	folkHp.set(`${land.place}:${id}`, max);
	folkKey = "";
	return true;
}
function rematchDuel(land) {
	const duel = land && land.duel;
	if (!duel) return;
	duel.on = true;
	duel.paused = false;
	land.duelPrompt = "";
	land.hp = 1;
	land.firing = 0;
	land.ball = 0;
	land.jab = 0;
	const foe = folks.find((one) => one.id === duel.id);
	const max = duel.kind === "pupil" ? childMax(land) : foe && foe.max ? foe.max : duel.kind === "master" ? 380 : 90;
	if (foe) {
		foe.hp = max;
		foe.max = max;
		foe.ai = "fight";
		foe.enraged = false;
		foe.burn = 0;
		foe.freeze = 0;
		foe.firing = 0;
		foe.ball = 0;
		foe.jab = 0;
		foe.hurt = 0;
	}
	folkHp.set(`${land.place}:${duel.id}`, max);
	folkKey = "";
}
export function answerDuel(land, pick) {
	if (!land) return;
	const prompt = land.duelPrompt;
	if (prompt === "offer") {
		land.duelPrompt = pick === "yes" ? "who" : "";
		land.dojoAsked = true;
		return;
	}
	if (prompt === "who") {
		if (pick === "master" || pick === "student" || pick === "pupil") beginDuel(land, pick);
		else if (pick === "no") land.duelPrompt = "";
		return;
	}
	if (prompt === "rematch") {
		if (pick === "yes") rematchDuel(land);
		else {
			commitDuelLessons(land);
			land.duel = null;
			land.duelPrompt = "";
			land.hp = Math.max(0.22, land.hp || 0);
			folkKey = "";
		}
	}
}
export function dojoChoices(land) {
	const rec = dojoOf(land && land.place);
	const year = land && land.year || 0;
	const place = land && land.place || "";
	let masterWait = 0;
	let masterGone = false;
	if (rec.deadAt >= 0) {
		if (dojoMasterGod(place, !!(land && land.firstWorld && place === land.firstWorld))) masterGone = true;
		else if (year - rec.deadAt < 2160) masterWait = Math.max(1, Math.ceil(2160 - (year - rec.deadAt)));
	}
	let student = false;
	for (let i = 0; i < 4; i++) if (!gone.has(`${place}:dojo-s${i}`)) student = true;
	return { masterWait, student, masterGone, pupil: childDue(land) };
}
export function dojoSnapshot(place) {
	const rec = dojos.get(place || "");
	if (!rec) return null;
	const arts = {};
	if (rec.arts) {
		if (rec.arts.fire != null) arts.fire = rec.arts.fire;
		if (rec.arts.ice != null) arts.ice = rec.arts.ice;
		if (rec.arts.push != null) arts.push = rec.arts.push;
		if (rec.arts.ki != null) arts.ki = rec.arts.ki;
	}
	const learned = arts.fire != null || arts.ice != null || arts.push != null || arts.ki != null;
	const bouts = rec.bouts || 0;
	const shown = !!rec.shown;
	if (rec.deadAt < 0 && !learned && !bouts && !shown) return null;
	return { deadAt: rec.deadAt, arts, bouts, shown };
}
export function rememberDojo(place, snap) {
	if (!place || !snap || dojos.has(place)) return;
	restoreDojo(place, snap);
}
export function restoreDojo(place, snap) {
	if (!place || !snap) return;
	const arts = {};
	const src = snap.arts || {};
	if (src.fire != null) arts.fire = src.fire;
	if (src.ice != null) arts.ice = src.ice;
	if (src.push != null) arts.push = src.push;
	if (src.ki != null) arts.ki = src.ki;
	const shown = snap.shown != null ? !!snap.shown : arts.fire != null || arts.ice != null || arts.push != null || arts.ki != null;
	const bouts = snap.bouts || (shown ? 1 : 0);
	dojos.set(place, { deadAt: typeof snap.deadAt === "number" ? snap.deadAt : -1, arts, bouts, shown });
}
export function sealDojo(land) {
	if (!land) return null;
	if (land.duel && land.duel.on) commitDuelLessons(land);
	land.duel = null;
	land.duelPrompt = "";
	land.dojoAsked = false;
	return dojoSnapshot(land.place);
}
function seatDojo(spots, land) {
	const foeId = land.duel && land.duel.id;
	for (const spot of spots) {
		if (!foeId || spot.id !== foeId) continue;
		const mid = centerOf("arena", 6, 4);
		spot.x = mid.x;
		spot.y = mid.y;
		spot.pose = "stand";
		spot.wander = false;
	}
	let n = 0;
	for (const spot of spots) {
		if (String(spot.id).indexOf("dojo-") !== 0) continue;
		if (foeId && spot.id === foeId) continue;
		const cell = DOJO_SEATS[n] || DOJO_SEATS[DOJO_SEATS.length - 1];
		n += 1;
		const pos = centerOf("arena", cell[0], cell[1]);
		spot.x = pos.x;
		spot.y = pos.y;
		spot.pose = "sit";
		spot.face = 0;
		spot.wander = false;
	}
}
function offerDojo(land, folk, cols, rows) {
	if (!land || land.zone !== "arena" || land.dojoAsked || land.duelPrompt) return;
	if (land.duel && land.duel.on) return;
	if (land.med > 0 || land.downed || land.dropping || land.veilPhase) return;
	const dist = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
	if (dist > 1.45) return;
	land.duelPrompt = "offer";
	land.dojoAsked = true;
	folk.say = "Would you like to duel today?";
	folk.sayT = 2.8;
	folk.sayCd = 4;
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
}
function kiNative(land) {
	return ((land && land.stars) | 0) >= 4;
}
function masterArts(land) {
	const duel = land && land.duel;
	if (duel && duel.on && !duel.paused && duel.kind === "master" && duel.first) return [];
	const arts = [];
	if (masterReady(land, "push")) arts.push("push");
	if (masterReady(land, "fire")) arts.push("fire");
	if (masterReady(land, "ice")) arts.push("ice");
	if (masterReady(land, "ki") || kiNative(land)) arts.push("ki");
	const god = dojoMasterGod(land && land.place, !!(land && land.firstWorld && land.place === land.firstWorld));
	if (god && !(god.art === "ki" && !kiNative(land) && !masterReady(land, "ki")) && arts.indexOf(god.art) < 0) arts.push(god.art);
	return arts;
}
function studentArts(land) {
	const rec = dojoOf(land && land.place);
	const year = land && land.year || 0;
	const arts = ["push"];
	for (const name of ["fire", "ice", "ki"]) {
		const at = rec.arts && rec.arts[name];
		if (at != null && year >= at + 200) arts.push(name);
	}
	if (kiNative(land) && arts.indexOf("ki") < 0) arts.push("ki");
	return arts;
}
function masterBeamHits(folk, land, cols, rows) {
	const dx = (land.x - folk.x) * cols;
	const dy = (land.y - folk.y) * rows;
	const dc = folk.face === 1 ? -1 : folk.face === 2 ? 1 : 0;
	const dr = folk.face === 3 ? -1 : folk.face === 0 ? 1 : 0;
	const along = dc ? dx * dc : dy * dr;
	const side = dc ? Math.abs(dy) : Math.abs(dx);
	const len = Math.max(1.8, (folk.beamLen || 0.18) * Math.max(cols, rows));
	if (!(along > 0.25 && along < len && side < 0.9)) return;
	folk.beamHit = true;
	const scale = folk.pupil ? 0.45 : 1;
	if (folk.art === "push") nick(land, 0.012 * scale);
	else nick(land, 0.022 * scale);
	for (const other of folks) {
		if (other === folk || other.hp <= 0) continue;
		if (!beamFolk(folk, other, cols, rows, len)) continue;
		if (folk.art === "ice") {
			pokeFolk(other, land, 6, folk.id);
			freezeFolk(other, 1, land);
		} else if (folk.art === "fire") {
			thawFolk(other);
			pokeFolk(other, land, 8, folk.id);
		} else pokeFolk(other, land, 5, folk.id);
	}
}
function tickMasterVolley(folk, land, dt, cols, rows) {
	if (folk.jab > 0) folk.jab = Math.max(0, folk.jab - dt);
	else folk.kick = 0;
	if (folk.shot > 0) folk.shot = Math.max(0, folk.shot - dt);
	if (folk.firing > 0) {
		folk.firing = Math.max(0, folk.firing - dt);
		folk.beamTravel = Math.min(1, (folk.beamTravel || 0) + dt * 1.8);
		if (!folk.beamHit && folk.beamTravel > 0.45) masterBeamHits(folk, land, cols, rows);
	} else folk.beamHit = false;
	if (!(folk.ball > 0)) return;
	folk.ball -= dt;
	folk.bx += folk.bvx * dt;
	folk.by += folk.bvy * dt;
	if (!folk.ballHit) {
		if (Math.hypot((folk.bx - land.x) * cols, (folk.by - land.y) * rows) < 1.05) {
			folk.ballHit = true;
			nick(land, folk.ballDmg || 0.016);
		} else {
			for (const other of folks) {
				if (other === folk || other.hp <= 0) continue;
				if (Math.hypot((folk.bx - other.x) * cols, (folk.by - other.y) * rows) >= 0.9) continue;
				folk.ballHit = true;
				if (folk.ballKind === "fire") thawFolk(other);
				pokeFolk(other, land, folk.ballKind === "ice" ? 6 : 8, folk.id);
				break;
			}
		}
	}
	if (folk.ball <= 0 || folk.bx < -0.02 || folk.bx > 1.02 || folk.by < -0.02 || folk.by > 1.02) folk.ball = 0;
}
function castMasterArt(folk, land, art, dist, cols, rows, cd) {
	folk.art = art;
	if (art === "push") {
		if (dist > 2.35) return false;
		folk.firing = 0.22;
		folk.beamLen = folk.pupil ? 0.1 : 0.16;
		folk.beamTravel = 0;
		folk.beamHit = false;
		folk.atkCd = cd;
		hear(land, "push");
		return true;
	}
	if (art === "fire") {
		if (dist > 3.05) {
			launchFolkBall(folk, (folk.pupil ? 0.008 : 0.016), land, cols, rows, "fire");
			folk.atkCd = cd;
			return true;
		}
		folk.firing = 0.4;
		folk.beamLen = folk.pupil ? 0.12 : 0.2;
		folk.beamTravel = 0;
		folk.beamHit = false;
		folk.atkCd = cd;
		hear(land, "flame");
		return true;
	}
	if (art === "ice") {
		if (dist > 3.15) {
			launchFolkBall(folk, (folk.pupil ? 0.008 : 0.016), land, cols, rows, "ice");
			folk.atkCd = cd;
			return true;
		}
		folk.firing = 0.4;
		folk.beamLen = folk.pupil ? 0.13 : 0.22;
		folk.beamTravel = 0.72;
		folk.beamHit = false;
		folk.atkCd = cd;
		hear(land, "ice-beam");
		return true;
	}
	if (art === "ki") {
		if (dist > 3.2) {
			launchFolkBall(folk, folk.pupil ? 0.008 : 0.016, land, cols, rows, "ki");
			folk.atkCd = cd;
			return true;
		}
		folk.firing = 0.42;
		folk.beamLen = folk.pupil ? 0.12 : 0.18;
		folk.beamTravel = 0;
		folk.beamHit = false;
		folk.atkCd = cd;
		hear(land, "ki");
		return true;
	}
	return false;
}
function stepDojoMaster(folk, land, dt, cols, rows) {
	const official = !!(land.duel && land.duel.on && !land.duel.paused && land.duel.id === folk.id);
	const enraged = !!folk.enraged && !official;
	tickMasterVolley(folk, land, dt, cols, rows);
	if (land.duel && land.duel.on && land.duel.paused && land.duel.id === folk.id) {
		folk.gait = false;
		folk.pose = "stand";
		folk.firing = 0;
		folk.ball = 0;
		folk.jab = 0;
		return;
	}
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	const dist = Math.hypot(dx * cols, dy * rows) || 1e-4;
	faceFolk(folk, land, cols, rows);
	folk.pose = "stand";
	const busy = folk.jab > 0 || folk.firing > 0 || folk.shot > 0 || folk.ball > 0;
	if (folk.atkCd > 0) folk.atkCd = Math.max(0, folk.atkCd - dt);
	const arts = masterArts(land);
	const hoverOk = (land.stars | 0) >= 5;
	if (!busy && folk.atkCd <= 0) {
		const artTurn = enraged && arts.length && (folk.artIx || 0) % 3 === 2;
		const kick = !artTurn && dist >= 1.15 && dist < 1.75;
		if (dist < 1.15 && !artTurn) {
			folk.jab = 0.16;
			folk.kick = 0;
			folk.atk = 0.22;
			folk.atkCd = enraged ? 0.48 : 0.7;
			folk.artIx = (folk.artIx || 0) + 1;
			nick(land, enraged ? 0.048 : 0.036);
		} else if (kick) {
			folk.jab = 0.2;
			folk.kick = 1;
			folk.atk = 0.28;
			folk.atkCd = enraged ? 0.5 : 0.74;
			folk.artIx = (folk.artIx || 0) + 1;
			lungeFolk(folk, land, 0.62, cols, rows);
			nick(land, enraged ? 0.058 : 0.044);
		} else if (arts.length) {
			const order = dist < 2.2 ? ["push", "ki", "ice", "fire"] : dist < 3.4 ? ["ki", "ice", "fire", "push"] : ["ki", "fire", "ice", "push"];
			const cd = enraged ? 0.52 : 0.92;
			let cast = false;
			for (let n = 0; n < order.length && !cast; n++) {
				const name = order[(n + (folk.artIx || 0)) % order.length];
				if (arts.indexOf(name) < 0) continue;
				cast = castMasterArt(folk, land, name, dist, cols, rows, cd);
			}
			if (cast) folk.artIx = (folk.artIx || 0) + 1;
		}
	}
	const canFly = hoverOk;
	if (busy || dist < 1.15) {
		folk.gait = false;
		folk.gear = canFly && (folk.rush || 0) >= 2 ? "hover" : "walk";
		if (!canFly) folk.rush = 0;
		return;
	}
	if (canFly) folk.rush = Math.min(9, (folk.rush || 0) + dt);
	else folk.rush = 0;
	const flying = canFly && folk.rush >= 2;
	folk.gear = flying ? "fly" : "walk";
	const pace = flying ? 3.15 : enraged ? 2.45 : 2.15;
	const ux = dx * cols / dist;
	const uy = dy * rows / dist;
	const nx = folk.x + ux * pace * dt / cols;
	const ny = folk.y + uy * pace * dt / rows;
	if (openWalk(land, nx, ny, flying)) {
		folk.x = nx;
		folk.y = ny;
	} else if (openWalk(land, nx, folk.y, flying)) folk.x = nx;
	else if (openWalk(land, folk.x, ny, flying)) folk.y = ny;
	folk.gait = !flying;
	folk.step += dt;
}
function lungeFolk(folk, land, reach, cols, rows) {
	const dc = folk.face === 1 ? -1 : folk.face === 2 ? 1 : 0;
	const dr = folk.face === 3 ? -1 : folk.face === 0 ? 1 : 0;
	const nx = folk.x + dc * reach / cols;
	const ny = folk.y + dr * reach / rows;
	if (openWalk(land, nx, ny, false)) {
		folk.x = nx;
		folk.y = ny;
	}
}
function stepDojoStudent(folk, land, dt, cols, rows) {
	folk.pupil = true;
	tickMasterVolley(folk, land, dt, cols, rows);
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	const dist = Math.hypot(dx * cols, dy * rows) || 1e-4;
	folk.pose = "stand";
	faceFolk(folk, land, cols, rows);
	if (folk.atkCd > 0) folk.atkCd = Math.max(0, folk.atkCd - dt);
	const busy = folk.jab > 0 || folk.firing > 0 || folk.shot > 0 || folk.ball > 0;
	const arts = studentArts(land);
	if (!busy && folk.atkCd <= 0) {
		const wantArt = arts.length && (folk.artIx || 0) % 3 === 2 && dist > 1.2 && dist < 3.4;
		if (wantArt && castMasterArt(folk, land, arts[(folk.artIx || 0) % arts.length], dist, cols, rows, 1.45)) {
			folk.artIx = (folk.artIx || 0) + 1;
			return;
		}
		if (dist < 1.05) {
			folk.jab = 0.16;
			folk.kick = 0;
			folk.atk = 0.22;
			folk.atkCd = 0.95;
			folk.artIx = (folk.artIx || 0) + 1;
			nick(land, 0.02);
			folk.gait = false;
			return;
		}
		if (dist < 1.6) {
			folk.jab = 0.18;
			folk.kick = 1;
			folk.atk = 0.24;
			folk.atkCd = 1.05;
			folk.artIx = (folk.artIx || 0) + 1;
			lungeFolk(folk, land, 0.42, cols, rows);
			nick(land, 0.024);
			folk.gait = false;
			return;
		}
	}
	if (busy || dist <= 1.05) {
		folk.gait = false;
		return;
	}
	const n = Math.hypot(dx, dy) || 1e-4;
	moveFolk(folk, land, dx / n, dy / n, 1.7, dt, cols, rows);
}
function stepDojoFolk(folk, land, dt, cols, rows) {
	const arena = land.zone === "arena";
	const duel = arena && land.duel && land.duel.on ? land.duel : null;
	if (folk.id === "k-arena") {
		if (!duel && !land.duelPrompt) offerDojo(land, folk, cols, rows);
		if (land.duelPrompt || duel) {
			folk.gait = false;
			folk.firing = 0;
			folk.ball = 0;
			folk.jab = 0;
			faceFolk(folk, land, cols, rows);
			return true;
		}
		return false;
	}
	const dojo = folk.role === "master" || String(folk.id || "").indexOf("dojo-") === 0;
	if (!dojo || !arena) return false;
	const watching = duel && duel.id !== folk.id && !(folk.role === "master" && (folk.enraged || folk.ai === "fight"));
	if (watching) {
		folk.pose = "sit";
		folk.gait = false;
		folk.step = 0;
		folk.firing = 0;
		folk.ball = 0;
		return true;
	}
	if (duel && duel.id === folk.id && duel.paused) {
		folk.pose = "stand";
		folk.gait = false;
		folk.firing = 0;
		folk.ball = 0;
		folk.jab = 0;
		return true;
	}
	if (folk.role === "master" && (folk.enraged || (duel && duel.id === folk.id))) {
		stepDojoMaster(folk, land, dt, cols, rows);
		return true;
	}
	if (String(folk.id || "").indexOf("dojo-s") === 0 && ((duel && duel.id === folk.id) || folk.ai === "fight")) {
		stepDojoStudent(folk, land, dt, cols, rows);
		return true;
	}
	return false;
}
function fellArk(land) {
	if (!land?.place) return;
	arkWrath.set(land.place, land.year || 0);
	arkPeace.delete(land.place);
}
function lightsOut(land) {
	refreshArk(land);
	if (!land?.place) return false;
	return arkWrath.has(land.place) || broken.has(`${land.place}:ark:ark`);
}
const HEAL_REACH = 4.05;
function mendAtSpire(land, dt) {
	if (!(land.hp > 0) || land.hp >= 1 || !dt || lightsOut(land)) return;
	const zone = land.zone;
	if (!zone) return;
	const { cols, rows } = metrics(zone);
	const pc = land.x * cols;
	const pr = land.y * rows;
	for (const p of props) {
		if (p.kind !== "spire" || !(p.hpNow > 0)) continue;
		const dx = p.c + p.cw / 2 - pc;
		const dy = p.r + p.ch / 2 - pr;
		if (Math.hypot(dx, dy) > HEAL_REACH) continue;
		land.hp = Math.min(1, land.hp + dt * 0.0442);
		return;
	}
}
export function nearLivingSpire(land) {
	if (!land || !land.on || !land.zone) return false;
	const { cols, rows } = metrics(land.zone);
	const pc = land.x * cols;
	const pr = land.y * rows;
	for (const p of props) {
		if (p.kind !== "spire" || !(p.hpNow > 0)) continue;
		const dx = p.c + p.cw / 2 - pc;
		const dy = p.r + p.ch / 2 - pr;
		if (Math.hypot(dx, dy) <= HEAL_REACH) return true;
	}
	return false;
}
function faceFolk(folk, land, cols, rows) {
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	if (Math.abs(dx) > .001) folk.side = dx < 0 ? -1 : 1;
	return { dx, dy };
}
function launchFolkBallAt(folk, tx, ty, cols, rows, land, kind) {
	const dx = tx - folk.x;
	const dy = ty - folk.y;
	const dist = Math.hypot(dx, dy) || 1e-4;
	const speed = kind === "ice" ? 1.55 : .62;
	const vx = dx / dist * speed;
	const vy = dy / dist * speed;
	folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	folk.bx = folk.x + vx * .04;
	folk.by = folk.y + vy * .04;
	folk.bvx = vx;
	folk.bvy = vy;
	folk.ball = kind === "ice" ? .55 : 1.05;
	folk.ballHit = false;
	folk.ballKind = kind || "";
	folk.shot = .28;
	hear(land, kind === "ice" ? "ice" : folk.art === "fire" ? "fire" : "ki");
}
function launchFolkBall(folk, dmg, land, cols, rows, kind) {
	const speed = kind === "ice" ? 1.55 : .72;
	let vx = 0;
	let vy = 0;
	if (land && cols) {
		const dx = land.x - folk.x;
		const dy = land.y - folk.y;
		const dist = Math.hypot(dx, dy) || 1e-4;
		vx = dx / dist * speed;
		vy = dy / dist * speed;
		folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	} else if (folk.face === 1) vx = -speed;
	else if (folk.face === 2) vx = speed;
	else if (folk.face === 3) vy = -speed;
	else vy = speed;
	folk.bx = folk.x + vx * .04;
	folk.by = folk.y + vy * .04;
	folk.bvx = vx;
	folk.bvy = vy;
	folk.ball = kind === "ice" ? .5 : 1.15;
	folk.ballHit = false;
	folk.shot = .28;
	folk.ballDmg = dmg;
	folk.ballKind = kind || "";
	hear(land, kind === "ice" ? "ice" : folk.art === "fire" ? "fire" : "ki");
}
function tickWarBall(folk, land, dt, cols, rows) {
	if (!(folk.ball > 0)) return;
	folk.ball -= dt;
	folk.bx += folk.bvx * dt;
	folk.by += folk.bvy * dt;
	if (!folk.ballHit) {
		const invade = folk.camp === "siege";
		const duel = !!(land.firstWar && invade);
		const defender = duel ? folks.find((one) => one.camp === "defend" && one.hp > 0) : null;
		const close = Math.hypot((folk.bx - land.x) * cols, (folk.by - land.y) * rows) < 1.05;
		if (invade && close && !(defender && Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows) > 3.8)) {
			folk.ballHit = true;
			nick(land, .07);
		}
		if (!folk.ballHit) {
			for (const other of folks) {
				if (other === folk || other.hp <= 0) continue;
				if (duel && defender && other !== defender) continue;
				const foe = invade ? other.camp !== "vant" && other.camp !== "siege" : other.camp === "vant" || other.camp === "siege";
				if (!foe) continue;
				if (Math.hypot((folk.bx - other.x) * cols, (folk.by - other.y) * rows) < .95) {
					folk.ballHit = true;
					pokeFolk(other, land, invade ? 24 : 20, folk.id);
					if (folk.ballKind === "fire" || folk.art === "fire") thawFolk(other);
					break;
				}
			}
		}
		if (!folk.ballHit && invade && !defender) {
			const pile = nearestInfra({ x: folk.bx, y: folk.by }, cols, rows);
			if (pile && pile.dist < 1.5) {
				folk.ballHit = true;
				smashProp(land, pile.prop, 22);
			}
		}
	}
	if (folk.ball <= 0 || folk.bx < -.04 || folk.bx > 1.04 || folk.by < -.04 || folk.by > 1.04) folk.ball = 0;
}
function defendMark(folk, cols, rows) {
	let best = null;
	let dist = 120;
	for (const other of folks) {
		if (other.hp <= 0 || other === folk || other.sealed) continue;
		if (other.camp !== "vant" && other.camp !== "siege") continue;
		const d = Math.hypot((other.x - folk.x) * cols, (other.y - folk.y) * rows);
		if (d < dist) {
			dist = d;
			best = other;
		}
	}
	return best ? { kind: "folk", x: best.x, y: best.y, folk: best, dist } : null;
}
function invadeMark(folk, land, cols, rows) {
	const pDist = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
	if (folk.woke) {
		let child = null;
		let wd = 1e9;
		for (const other of folks) {
			if (!other.child || other.hp <= 0) continue;
			const d = Math.hypot((other.x - folk.x) * cols, (other.y - folk.y) * rows);
			if (d < wd) {
				wd = d;
				child = other;
			}
		}
		if (child && wd <= pDist + 0.25) return { kind: "folk", x: child.x, y: child.y, folk: child, dist: wd };
	}
	if (land.firstWar) {
		const defender = folks.find((one) => one.camp === "defend" && one.hp > 0);
		if (defender) {
			const d = Math.hypot((defender.x - folk.x) * cols, (defender.y - folk.y) * rows);
			if (pDist < 3.8) return { kind: "one", x: land.x, y: land.y, dist: pDist };
			return { kind: "folk", x: defender.x, y: defender.y, folk: defender, dist: d };
		}
	}
	const native = nearestNative(folk, cols, rows, 90);
	const pile = nearestInfra(folk, cols, rows);
	if (pDist < 6.2) return { kind: "one", x: land.x, y: land.y, dist: pDist };
	if (native) return { kind: "folk", x: native.folk.x, y: native.folk.y, folk: native.folk, dist: native.dist };
	if (pile) return { kind: "prop", x: pile.x, y: pile.y, prop: pile.prop, dist: pile.dist };
	if (pDist < 60) return { kind: "one", x: land.x, y: land.y, dist: pDist };
	return null;
}
function flyGod(folk, land, tx, ty, dt, cols, rows, pace) {
	const dx = tx - folk.x;
	const dy = ty - folk.y;
	const dist = Math.hypot(dx, dy) || 1e-4;
	folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	folk.rush = Math.min(9, (folk.rush || 0) + dt);
	const flying = (folk.rush || 0) >= 1.2;
	folk.gear = flying ? "fly" : "walk";
	folk.gait = !flying;
	const nx = folk.x + dx / dist * pace * dt / cols;
	const ny = folk.y + dy / dist * pace * dt / rows;
	if (openWalk(land, nx, ny, flying)) {
		folk.x = nx;
		folk.y = ny;
	} else if (openWalk(land, nx, folk.y, flying)) folk.x = nx;
	else if (openWalk(land, folk.x, ny, flying)) folk.y = ny;
	folk.step += dt;
}
function patrolGod(folk, land, dt, cols, rows) {
	const cells = portalCells(land.zone, land.door | 0, land.kit | 0);
	const left = Math.hypot(((folk.tx || 0) - folk.x) * cols, ((folk.ty || 0) - folk.y) * rows);
	if (folk.tx == null || left < 1.3) {
		let pick = null;
		let score = -1;
		for (const cell of cells) {
			const pos = centerOf(land.zone, cell.c, cell.r);
			const d = Math.hypot((pos.x - folk.x) * cols, (pos.y - folk.y) * rows);
			const salt = kinHash(`${folk.id}|${cell.c}|${cell.r}|${(land.clock || 0) | 0}`) % 5;
			if (d + salt > score) {
				score = d + salt;
				pick = pos;
			}
		}
		if (!pick) pick = { x: .5, y: .5 };
		folk.tx = pick.x;
		folk.ty = pick.y;
	}
	flyGod(folk, land, folk.tx, folk.ty, dt, cols, rows, 3.5);
}
var godRoam = new Map();
var linkCache = new Map();
function defenderRoam(land) {
	if (!land || !land.war || land.warFlee || land.preview || !land.defendGod) return null;
	if (gone.has(`${land.place}:god-${land.defendGod}`)) return null;
	const place = land.place || "";
	let row = godRoam.get(place);
	if (row && row.id === land.defendGod && row.seed === (land.warSeed | 0)) return row;
	const first = !!(land.firstWorld && place === land.firstWorld);
	const post = residentPost(place, first);
	const zone = post ? post.zone : "sanctuary";
	const cell = centerOf(zone, post ? post.c : 12, post ? post.r : 9);
	const saved = folkHp.get(`${place}:god-${land.defendGod}`);
	const hp = saved > 0 ? keptGodHp(place, `god-${land.defendGod}`, saved, 6400) : 6400;
	row = {
		id: land.defendGod,
		seed: land.warSeed | 0,
		zone,
		door: 0,
		x: cell.x,
		y: cell.y,
		hp,
		fresh: true
	};
	godRoam.set(place, row);
	return row;
}
function syncDefender(land, folk) {
	const roam = defenderRoam(land);
	if (!roam) return;
	roam.zone = land.zone;
	roam.door = land.door | 0;
	roam.x = folk.x;
	roam.y = folk.y;
	roam.hp = folk.hp;
	roam.fresh = false;
}
function linksOf(zone, door, kit) {
	const key = `${zone}|${door | 0}|${kit | 0}`;
	const hit = linkCache.get(key);
	if (hit) return hit;
	const cells = portalCells(zone, door | 0, kit | 0);
	const links = [];
	const seen = new Set();
	for (const cell of cells) {
		const gate = portalAt(zone, cell.c, cell.r, door | 0, kit | 0);
		if (!gate || !gate.zone) continue;
		const id = `${gate.zone}|${gate.door | 0}`;
		if (seen.has(id)) continue;
		seen.add(id);
		const from = centerOf(zone, cell.c, cell.r);
		const at = centerOf(gate.zone, gate.c, gate.r);
		links.push({ fx: from.x, fy: from.y, zone: gate.zone, door: gate.door | 0, x: at.x, y: at.y });
	}
	linkCache.set(key, links);
	return links;
}
var hopCache = new Map();
function firstHop(zone, door, kit, goal) {
	if (!goal || zone === goal) return null;
	const key = `${zone}|${door | 0}|${kit | 0}|${goal}`;
	if (hopCache.has(key)) return hopCache.get(key);
	if (hopCache.size > 800) hopCache.clear();
	const start = `${zone}|${door | 0}`;
	const q = [start];
	const prev = new Map();
	const seen = new Set([start]);
	while (q.length) {
		const cur = q.shift();
		const bar = cur.indexOf("|");
		const cz = cur.slice(0, bar);
		const cd = Number(cur.slice(bar + 1));
		const links = linksOf(cz, cd, kit);
		for (const link of links) {
			const id = `${link.zone}|${link.door}`;
			if (seen.has(id)) continue;
			seen.add(id);
			prev.set(id, { parent: cur, link });
			if (link.zone === goal) {
				let hop = prev.get(id);
				while (hop && hop.parent !== start) hop = prev.get(hop.parent);
				const step = hop ? hop.link : link;
				hopCache.set(key, step);
				return step;
			}
			q.push(id);
		}
	}
	hopCache.set(key, null);
	return null;
}
function huntZone(land, godZone) {
	if (!land || !land.war || land.warFlee) return "";
	if (godZone !== land.zone) return land.zone;
	const local = folks.some((folk) => folk.hp > 0 && !folk.sealed && (folk.camp === "vant" || folk.camp === "siege"));
	const dropping = (land.pods || []).some((pod) => !pod.dead && !pod.opened);
	if (local || dropping) return "";
	if (!gone.has(`${land.place}:vant-general`) && land.zone !== "station") return "station";
	return "";
}
function arriveDefender(land, roam) {
	if ((roam.door | 0) !== (land.door | 0)) {
		const cells = portalCells(land.zone, land.door | 0, land.kit | 0);
		const cell = cells && cells.length ? cells[0] : null;
		if (cell) {
			const at = centerOf(land.zone, cell.c, cell.r);
			roam.x = at.x;
			roam.y = at.y;
		}
		roam.door = land.door | 0;
	}
	plantDefender(land);
}
function plantDefender(land) {
	const roam = defenderRoam(land);
	if (!roam || roam.zone !== land.zone) return;
	if (folks.some((folk) => folk.role === "god" && folk.god === land.defendGod && folk.hp > 0)) return;
	const spot = deitySpot(`god-${land.defendGod}`, { x: roam.x, y: roam.y }, {
		id: land.defendGod,
		art: land.defendArt || "push",
		title: land.defendTitle || "A god",
		gender: land.defendGender || "m"
	}, "defend");
	spot.x = roam.x;
	spot.y = roam.y;
	const folk = blankFolk(spot);
	folk.name = spot.title || "A god";
	folk.max = 6400;
	folk.hp = Math.min(6400, roam.hp > 0 ? roam.hp : 6400);
	const saved = folkHp.get(`${land.place}:${spot.id}`);
	if (saved > 0) folk.hp = keptGodHp(land.place, spot.id, saved, folk.max);
	folks.push(folk);
}
function departDefender(land, folk, hop) {
	const roam = defenderRoam(land);
	if (!roam || !hop) return;
	roam.zone = hop.zone;
	roam.x = hop.x;
	roam.y = hop.y;
	roam.door = hop.door | 0;
	roam.hp = folk.hp;
	roam.fresh = false;
	keepFolkHp(land, folk);
	const i = folks.indexOf(folk);
	if (i >= 0) folks.splice(i, 1);
	if (roam.zone === land.zone) arriveDefender(land, roam);
}
function stepDefendTravel(folk, land, dt, cols, rows) {
	syncDefender(land, folk);
	const goal = huntZone(land, land.zone);
	if (!goal) return false;
	const hop = firstHop(land.zone, land.door | 0, land.kit | 0, goal);
	if (!hop) return false;
	const hopId = `${hop.zone}|${hop.door}`;
	if (folk.hopId !== hopId) {
		folk.hopId = hopId;
		folk.hopX = folk.x;
		folk.hopY = folk.y;
		folk.hopTick = 0;
	}
	const dist = Math.hypot((hop.fx - folk.x) * cols, (hop.fy - folk.y) * rows);
	folk.hopTick = (folk.hopTick || 0) + dt;
	let stuck = false;
	if (folk.hopTick > 0.85) {
		const moved = Math.hypot((folk.x - (folk.hopX ?? folk.x)) * cols, (folk.y - (folk.hopY ?? folk.y)) * rows);
		stuck = moved < 0.35;
		folk.hopX = folk.x;
		folk.hopY = folk.y;
		folk.hopTick = 0;
	}
	if (dist < 2.15 || stuck) {
		folk.leaving = hop;
		return true;
	}
	flyGod(folk, land, hop.fx, hop.fy, dt, cols, rows, 4.35);
	syncDefender(land, folk);
	return true;
}
function stepRoamingDefender(land, dt) {
	const roam = defenderRoam(land);
	if (!roam) return;
	if (folks.some((folk) => folk.camp === "defend" && folk.role === "god" && folk.hp > 0)) return;
	if (roam.zone === land.zone) {
		arriveDefender(land, roam);
		return;
	}
	const goal = huntZone(land, roam.zone);
	const hop = firstHop(roam.zone, roam.door | 0, land.kit | 0, goal);
	if (!hop) return;
	const { cols, rows } = metrics(roam.zone);
	const dx = hop.fx - roam.x;
	const dy = hop.fy - roam.y;
	const dist = Math.hypot(dx * cols, dy * rows) || 1e-4;
	roam.fresh = false;
	if (dist < 1.35) {
		roam.zone = hop.zone;
		roam.x = hop.x;
		roam.y = hop.y;
		roam.door = hop.door | 0;
		if (roam.zone === land.zone) arriveDefender(land, roam);
		return;
	}
	const step = Math.min(1, 6.8 * dt / dist);
	roam.x += dx * step;
	roam.y += dy * step;
}
function flushDefenders(land, dt) {
	for (let i = folks.length - 1; i >= 0; i--) {
		const folk = folks[i];
		if (!folk.leaving) continue;
		const hop = folk.leaving;
		folk.leaving = null;
		departDefender(land, folk, hop);
	}
	stepRoamingDefender(land, dt);
}
function beamFolk(folk, other, cols, rows, len) {
	const dc = folk.face === 1 ? -1 : folk.face === 2 ? 1 : 0;
	const dr = folk.face === 3 ? -1 : folk.face === 0 ? 1 : 0;
	const dx = (other.x - folk.x) * cols;
	const dy = (other.y - folk.y) * rows;
	const along = dc ? dx * dc : dy * dr;
	const side = dc ? Math.abs(dy) : Math.abs(dx);
	return along > .3 && along < len && side < .9;
}
function castIceBeam(folk, land, cols, rows) {
	folk.firing = .46;
	folk.beamLen = .72;
	folk.beamTravel = .9;
	folk.beamHit = true;
	folk.iceBeam = true;
	folk.atk = .36;
	folk.atkCd = 1.25;
	const span = Math.max(cols, rows);
	const len = Math.max(5.5, folk.beamLen * span);
	const guard = folk.camp === "defend";
	for (const other of folks) {
		if (other === folk || other.hp <= 0) continue;
		if (guard && other.camp !== "vant" && other.camp !== "siege") continue;
		if (!beamFolk(folk, other, cols, rows, len)) continue;
		pokeFolk(other, land, 16, folk.id);
		freezeFolk(other, 3, land);
	}
	if (guard) {
		hear(land, "ice-beam");
		return;
	}
	const dx = (land.x - folk.x) * cols;
	const dy = (land.y - folk.y) * rows;
	const dc = folk.face === 1 ? -1 : folk.face === 2 ? 1 : 0;
	const dr = folk.face === 3 ? -1 : folk.face === 0 ? 1 : 0;
	const along = dc ? dx * dc : dy * dr;
	const side = dc ? Math.abs(dy) : Math.abs(dx);
	if (along > .3 && along < len && side < .95) nick(land, .06);
	hear(land, "ice-beam");
}
function stepWarGod(folk, land, dt, cols, rows) {
	if (folk.camp === "defend") syncDefender(land, folk);
	if (folk.art === "ki" && !kiNative(land)) folk.art = "push";
	if (folk.jab > 0) folk.jab = Math.max(0, folk.jab - dt);
	if (folk.shot > 0) folk.shot = Math.max(0, folk.shot - dt);
	if (folk.firing > 0) folk.firing = Math.max(0, folk.firing - dt);
	tickWarBall(folk, land, dt, cols, rows);
	if (land.warFlee || folk.ai === "flee") {
		fleeOff(folk, dt, cols, rows);
		if (folk.hp <= 0) gone.add(`${land.place}:${folk.id}`);
		return;
	}
	const seen = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
	maybeGodSpeak(folk, land, seen);
	const invade = folk.camp === "siege";
	const mark = invade ? invadeMark(folk, land, cols, rows) : defendMark(folk, cols, rows);
	if (!mark) {
		if (!invade && stepDefendTravel(folk, land, dt, cols, rows)) return;
		patrolGod(folk, land, dt, cols, rows);
		return;
	}
	const dx = mark.x - folk.x;
	const dy = mark.y - folk.y;
	const dist = Math.hypot(dx * cols, dy * rows) || 1e-4;
	folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	if (invade) {
		folk.arm = "";
		const busy = folk.jab > 0 || folk.firing > 0 || folk.shot > 0 || folk.ball > 0;
		if (folk.atkCd > 0) folk.atkCd = Math.max(0, folk.atkCd - dt);
		const meleeTurn = ((folk.mix || 0) % 2) === 1;
		const guarding = land.firstWar && folks.some((one) => one.camp === "defend" && one.hp > 0);
		if (!busy && dist < 1.42) {
			folk.jab = .2;
			folk.atk = .28;
			folk.atkCd = .48;
			folk.mix = (folk.mix || 0) + 1;
			if (mark.folk) pokeFolk(mark.folk, land, 32, folk.id);
			else if (mark.kind === "one") nick(land, .055);
			else if (mark.prop && !guarding) smashProp(land, mark.prop, 30);
		} else if (!busy && !meleeTurn && dist > 1.5 && dist < 7.6) {
			folk.mix = (folk.mix || 0) + 1;
			if (folk.art === "ki") {
				launchFolkBallAt(folk, mark.x, mark.y, cols, rows, land);
				folk.atkCd = .9;
			} else if (folk.art === "ice") {
				if (dist > 3.6) {
					launchFolkBallAt(folk, mark.x, mark.y, cols, rows, land, "ice");
					folk.atkCd = .72;
				} else castIceBeam(folk, land, cols, rows);
			} else if (folk.art === "fire") {
				launchFolkBallAt(folk, mark.x, mark.y, cols, rows, land, "fire");
				folk.atkCd = .84;
			} else {
				folk.art = folk.art || "push";
				folk.firing = .22;
				folk.atkCd = .86;
				hear(land, "push");
				if (mark.folk) pokeFolk(mark.folk, land, 18, folk.id);
				else if (mark.kind === "one") nick(land, .06);
				else if (mark.prop && !guarding) smashProp(land, mark.prop, 18);
			}
		}
		if (dist > 1.12) flyGod(folk, land, mark.x, mark.y, dt, cols, rows, meleeTurn ? 4.05 : 3.45);
		else {
			folk.gait = false;
			folk.gear = "hover";
		}
		return;
	}
	const busy = folk.jab > 0 || folk.firing > 0 || folk.shot > 0 || folk.ball > 0;
	if (folk.atkCd > 0) folk.atkCd = Math.max(0, folk.atkCd - dt);
	else if (!busy && dist < 1.25 && mark.folk) {
		folk.jab = .18;
		folk.atk = .24;
		folk.atkCd = .58;
		pokeFolk(mark.folk, land, invade ? 30 : 24, folk.id);
	} else if (!busy && invade && dist < 1.4 && mark.prop && !(land.firstWar && folks.some((one) => one.camp === "defend" && one.hp > 0))) {
		folk.jab = .18;
		folk.atkCd = .62;
		smashProp(land, mark.prop, 28);
	} else if (!busy && folk.art === "ki" && dist > 1.4 && dist < 7.2) {
		launchFolkBallAt(folk, mark.x, mark.y, cols, rows, land);
		folk.atkCd = .95;
	} else if (!busy && folk.art === "ice" && dist > 1.3 && dist < 8.2) {
		if (dist > 3.6) {
			launchFolkBallAt(folk, mark.x, mark.y, cols, rows, land, "ice");
			folk.atkCd = .72;
		} else castIceBeam(folk, land, cols, rows);
	} else if (!busy && dist > 1.2 && dist < 3.6) {
		folk.firing = .22;
		folk.atkCd = .9;
		hear(land, folk.art === "ki" ? "ki-beam" : folk.art === "fire" ? "flame" : "push");
		if (mark.folk) pokeFolk(mark.folk, land, invade ? 18 : 22, folk.id);
		else if (mark.prop) smashProp(land, mark.prop, 18);
	}
	if (dist > 1.15) flyGod(folk, land, mark.x, mark.y, dt, cols, rows, folk.art === "ki" ? 3.7 : 3.35);
	else {
		folk.gait = false;
		folk.gear = "hover";
	}
}
function beamHits(folk, land, cols, rows) {
	if (folk.beamHit || folk.firing <= 0) return;
	const dx = (land.x - folk.x) * cols;
	const dy = (land.y - folk.y) * rows;
	const dc = folk.face === 1 ? -1 : folk.face === 2 ? 1 : 0;
	const dr = folk.face === 3 ? -1 : folk.face === 0 ? 1 : 0;
	const along = dc ? dx * dc : dy * dr;
	const side = dc ? Math.abs(dy) : Math.abs(dx);
	const span = dc ? cols : rows;
	const len = Math.max(2.6, (folk.beamLen || .2) * span);
	const traveled = len * Math.max(.4, Math.min(1, folk.beamTravel || .45));
	if (along > .2 && along < traveled + .45 && side < .95) {
		folk.beamHit = true;
		nick(land, folk.beamDmg || (folk.cast === "twin" ? .12 : .08));
	}
}
function pushHits(folk, land, cols, rows) {
	if (folk.beamHit || folk.firing <= 0) return;
	const dist = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
	if (dist < 2.5) {
		folk.beamHit = true;
		nick(land, .02);
	}
}
function stepGod(folk, land, dt, cols, rows) {
	if (folk.art === "ki" && !kiNative(land)) folk.art = "push";
	if (folk.jab > 0) folk.jab = Math.max(0, folk.jab - dt);
	if (folk.shot > 0) folk.shot = Math.max(0, folk.shot - dt);
	if (folk.firing > 0) {
		folk.firing = Math.max(0, folk.firing - dt);
		folk.beamTravel = Math.min(1, folk.beamTravel + dt * 1.7);
		if (folk.art === "ki") beamHits(folk, land, cols, rows);
		else if (folk.art !== "ice") pushHits(folk, land, cols, rows);
	} else folk.beamHit = false;
	if (folk.ball > 0) {
		folk.ball -= dt;
		folk.bx += folk.bvx * dt;
		folk.by += folk.bvy * dt;
		if (!folk.ballHit && Math.hypot((folk.bx - land.x) * cols, (folk.by - land.y) * rows) < 1.15) {
			folk.ballHit = true;
			nick(land, folk.ballDmg || .045);
		}
		if (folk.ball <= 0 || folk.bx < -.02 || folk.bx > 1.02 || folk.by < -.02 || folk.by > 1.02) folk.ball = 0;
	}
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	const distTiles = Math.hypot(dx * cols, dy * rows) || 1e-4;
	faceFolk(folk, land, cols, rows);
	const busy = folk.jab > 0 || folk.firing > 0 || folk.shot > 0;
	if (folk.atkCd > 0) folk.atkCd = Math.max(0, folk.atkCd - dt);
	else if (!busy && distTiles < 1.25) {
		folk.kick = folk.kick ? 0 : 1;
		folk.jab = .16;
		folk.atk = .22;
		folk.atkCd = .72;
		nick(land, .03);
	} else if (!busy && folk.art === "push" && distTiles < 2.4) {
		folk.firing = .2;
		folk.beamLen = .06;
		folk.beamTravel = 0;
		folk.beamHit = false;
		folk.atk = .2;
		folk.atkCd = 1.15;
		hear(land, "push");
	} else if (!busy && folk.art === "ice" && distTiles < 7.6) {
		if (distTiles > 3.3) {
			launchFolkBall(folk, .05, land, cols, rows, "ice");
			folk.atkCd = .8;
		} else castIceBeam(folk, land, cols, rows);
	} else if (!busy && folk.art === "ki" && distTiles < 4.2) {
		folk.beamDmg = .06;
		if (((folk.id || "").length + Math.floor(land.clock || 0)) % 2 === 0) {
			launchFolkBall(folk, .045, land, cols, rows);
			folk.atkCd = 1.25;
		} else {
			folk.firing = .42;
			folk.beamLen = .18;
			folk.beamTravel = 0;
			folk.beamHit = false;
			folk.atk = .34;
			folk.atkCd = 1.4;
			hear(land, "ki-beam");
		}
	}
	if (busy || distTiles < 1.2) {
		folk.gait = false;
		folk.gear = (folk.rush || 0) >= 2 ? "hover" : "walk";
		return;
	}
	folk.rush = Math.min(9, (folk.rush || 0) + dt);
	const flying = folk.rush >= 2;
	folk.gear = flying ? "fly" : "walk";
	const pace = flying ? 3.55 : 2.5;
	const ux = dx * cols / distTiles;
	const uy = dy * rows / distTiles;
	const nx = folk.x + ux * pace * dt / cols;
	const ny = folk.y + uy * pace * dt / rows;
	if (openWalk(land, nx, ny, flying)) {
		folk.x = nx;
		folk.y = ny;
	} else if (openWalk(land, nx, folk.y, flying)) folk.x = nx;
	else if (openWalk(land, folk.x, ny, flying)) folk.y = ny;
	folk.gait = !flying;
	folk.step += dt;
}
const MONK_SEE = ["The One.", "I know you.", "I will kneel.", "You are The One."];
function stepTwin(folk, land, dt, cols, rows) {
	folk.ai = "fight";
	if (folk.jab > 0) folk.jab = Math.max(0, folk.jab - dt);
	if (folk.shot > 0) folk.shot = Math.max(0, folk.shot - dt);
	if (folk.firing > 0) {
		folk.firing = Math.max(0, folk.firing - dt);
		folk.beamTravel = Math.min(1, folk.beamTravel + dt * 1.7);
		beamHits(folk, land, cols, rows);
	} else folk.beamHit = false;
	if (folk.ball > 0) {
		folk.ball -= dt;
		folk.bx += folk.bvx * dt;
		folk.by += folk.bvy * dt;
		if (!folk.ballHit && Math.hypot((folk.bx - land.x) * cols, (folk.by - land.y) * rows) < 1.15) {
			folk.ballHit = true;
			nick(land, folk.ballDmg || .09);
		}
		if (folk.ball <= 0 || folk.bx < -.02 || folk.bx > 1.02 || folk.by < -.02 || folk.by > 1.02) folk.ball = 0;
	}
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	const distTiles = Math.hypot(dx * cols, dy * rows) || 1e-4;
	folk.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	if (Math.abs(dx) > .001) folk.side = dx < 0 ? -1 : 1;
	const busy = folk.jab > 0 || folk.firing > 0 || folk.shot > 0;
	if (folk.atkCd > 0) folk.atkCd = Math.max(0, folk.atkCd - dt);
	else if (!busy && distTiles < 1.3) {
		folk.fist = folk.fist ? 0 : 1;
		folk.jab = .16;
		folk.atk = .2;
		folk.atkCd = .62;
		nick(land, .06);
	} else if (!busy && distTiles < 4.4) {
		folk.firing = .5;
		folk.beamLen = .4;
		folk.beamTravel = 0;
		folk.beamHit = false;
		folk.atk = .4;
		folk.atkCd = 1.4;
		hear(land, "ki-beam");
	} else if (!busy && distTiles < 7) {
		launchFolkBall(folk, .09, land, cols, rows);
		folk.atkCd = 1.15;
	}
	if (busy || distTiles < 1.2) return;
	const speed = 1.65 * dt;
	const ux = dx * cols / distTiles;
	const uy = dy * rows / distTiles;
	const nx = folk.x + ux * speed / cols;
	const ny = folk.y + uy * speed / rows;
	if (!solid(land, nx, ny)) {
		folk.x = nx;
		folk.y = ny;
		folk.step += dt;
		folk.gait = true;
	}
}
function stepBeast(folk, land, dt, cols, rows) {
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	const distTiles = Math.hypot(dx * cols, dy * rows) || 1e-4;
	if (folk.hostile && !folk.ai && distTiles < 16) {
		folk.ai = "fight";
		if (folk.sayCd <= 0) {
			folk.say = folkLine(land, folk);
			folk.sayT = 2.2;
			folk.sayCd = 6;
		}
	}
	if (!folk.ai && distTiles < 1.35 && folk.sayCd <= 0 && land.jab <= 0 && land.firing <= 0 && land.med <= 0) {
		const dog = folk.beast === "pet" && land.kit <= 1;
		if (!dog) {
			folk.say = folkLine(land, folk);
			folk.sayT = 2.6;
			folk.sayCd = 5;
		}
		folk.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	}
	if (!folk.ai) {
		if (!folk.wander) {
			folk.step = 0;
			return;
		}
		if (folk.wait > 0) {
			folk.wait -= dt;
			return;
		}
		const wx = folk.tx - folk.x;
		const wy = folk.ty - folk.y;
		const wdTiles = Math.hypot(wx * cols, wy * rows);
		if (wdTiles < .2) {
			folk.wait = 1 + Math.random() * 1.8;
			const ang = Math.random() * Math.PI * 2;
			const hop = .6 + Math.random() * .9;
			const nx = folk.x + Math.cos(ang) * hop / cols;
			const ny = folk.y + Math.sin(ang) * hop / rows;
			folk.tx = solid(land, nx, ny) ? folk.x : nx;
			folk.ty = solid(land, nx, ny) ? folk.y : ny;
			return;
		}
		const scale = Math.min(1, .9 * dt / wdTiles);
		const nx = folk.x + wx * scale;
		const ny = folk.y + wy * scale;
		if (!solid(land, nx, ny)) {
			folk.x = nx;
			folk.y = ny;
			folk.step += dt;
			folk.gait = true;
			if (Math.abs(wx * cols) > Math.abs(wy * rows)) folk.face = wx < 0 ? 1 : 2;
			else folk.face = wy < 0 ? 3 : 0;
			stampSand(land, folk.x, folk.y, folk.face, folk.id, true);
		} else folk.wait = .4;
		return;
	}
	if (folk.ai === "still") {
		folk.step = 0;
		return;
	}
	const ux = dx * cols / distTiles;
	const uy = dy * rows / distTiles;
	let mx = 0;
	let my = 0;
	if (folk.ai === "flee") {
		mx = -ux;
		my = -uy;
	} else if (distTiles > 1.05) {
		mx = ux;
		my = uy;
	} else if (folk.atkCd <= 0) {
		folk.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
		folk.atk = .28;
		folk.atkCd = .95;
		nick(land, folk.beast === "prowl" ? .045 : .03);
	}
	if (mx === 0 && my === 0) return;
	const speed = (folk.ai === "flee" ? 2.4 : folk.beast === "mount" ? 1.7 : 1.35) * dt;
	const nx = folk.x + mx * speed / cols;
	const ny = folk.y + my * speed / rows;
	if (!solid(land, nx, ny)) {
		folk.x = nx;
		folk.y = ny;
		folk.gait = true;
		stampSand(land, folk.x, folk.y, folk.face, folk.id, true);
	}
	folk.step += dt;
	if (Math.abs(mx) > Math.abs(my)) folk.face = mx < 0 ? 1 : 2;
	else folk.face = my < 0 ? 3 : 0;
}
const HERO_LINES = [
	"The One. We saw you stand.",
	"You have our respect.",
	"The Marshal fell. We remember who did it.",
	"Walk freely, hero.",
	"This world is still ours because of you.",
	"I will tell them your name."
];
const STAY_LINES = [
	"The basket is empty. Will you stay with me?",
	"I have given you all the fruit I have. Will you stay?",
	"There is nothing left to offer. Stay with me?"
];
function offeringLine(land, folk, first) {
	const place = land.place || "this";
	const lines = [
		`Welcome to ${place} planet! Please accept this humble offering if you will!`,
		"We welcome you to our home! Please accept this offering!"
	];
	const salt = first ? folk.id : folk.id + "|" + ((land.clock || 0) | 0);
	return lines[Math.abs(kinHash(salt)) % lines.length];
}
const WATCH_LINES = [
	"We're watching you.",
	"Better go back the way you came.",
	"This town does not want you.",
	"Keep your hands off the houses.",
	"One wrong step and we remember.",
	"You are not welcome here.",
	"Turn around. The pad is that way.",
	"We saw what you did. So did everyone."
];
function invading(land) {
	return !!(land && land.war && !land.warFlee);
}
function handsOfOne(land) {
	return !!(land && !(land.swing >= 4000));
}
function invaderOf(folk) {
	return !!(folk && (folk.camp === "vant" || folk.camp === "siege"));
}
function invaderHit(folk) {
	return folk.boss || folk.role === "general" || folk.role === "god" ? 0.02 : 0.012;
}
function invaderFall(folk) {
	return folk.boss || folk.role === "general" || folk.role === "god" ? 0.5 : 0.22;
}
function queueProminence(land, delta) {
	land.promDelta = (land.promDelta || 0) + delta;
	land.prominence = Math.max(-1, Math.min(1, (Number(land.prominence) || 0) + delta));
}
function repBand(land) {
	const n = Math.max(-1, Math.min(1, Number(land.prominence) || 0));
	if (n > 0.02) return `y${Math.ceil(n * 5)}`;
	if (n < -0.02) return `i${Math.ceil(-n * 5)}`;
	return "0";
}
const VANT_RACES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 17, 21, 22, 26, 45, 46];
function midCell(land) {
	const cells = openCells(land);
	if (!cells.length) return { x: .5, y: .55 };
	let best = cells[0];
	let score = 99;
	for (const cell of cells) {
		const d = Math.hypot(cell.x - .5, cell.y - .52);
		if (d < score) {
			score = d;
			best = cell;
		}
	}
	return best;
}
function vantSpot(land, id, cell, kind) {
	const seed = kinHash(`${land.place}|${land.warSeed}|${id}`);
	const skin = VANT_RACES[seed % VANT_RACES.length];
	const female = kind === "mage" ? (seed & 1) === 1 : seed % 7 === 0;
	const arm = (seed & 4) ? "psword" : "plasma";
	const blade = arm === "psword";
	return {
		id,
		x: cell.x,
		y: cell.y,
		face: seed % 4,
		pose: "stand",
		scale: kind === "general" ? 1.24 : 1,
		key: "",
		wander: false,
		chat: kind === "general" ? ["I am Marshal Ash Vant. This world is occupied.", "Hold until I fall. Not before.", blade ? "The blade stays with me." : "The rifle stays with me."] : blade ? ["Plasma blade.", "Close in. Cut them down.", "Fists if they slip the edge.", "We leave when the Marshal says."] : ["Plasma live.", "Black cloth, open sights.", "Fists when they get close.", "We leave when the Marshal says."],
		role: "folk",
		gender: female ? "f" : "m",
		cast: kind === "mage" ? (seed & 2) ? "blue" : "yellow" : "",
		era: "plain",
		beast: "",
		ride: "",
		hostile: true,
		arm,
		god: "",
		art: "",
		title: kind === "general" ? "Marshal Ash Vant" : "",
		hover: false,
		vow: false,
		camp: "vant",
		skin,
		boss: kind === "general",
		ward: ""
	};
}
function vantSpots(land) {
	const zone = land.zone;
	const cells = openCells(land);
	const take = (i) => cells.length ? cells[(kinHash(`${land.place}|${zone}|${i}`) + i * 3) % cells.length] : { x: .35 + (i % 3) * .12, y: .48 };
	const spots = [];
	if (zone === "station") spots.push(vantSpot(land, "vant-general", midCell(land), "general"));
	for (let i = 0; i < 3; i++) {
		const spot = vantSpot(land, `vant-${zone}-sol-${i}`, take(i + 1), "soldier");
		if (zone === "station" && i < 2) spot.ward = "vant-general";
		spots.push(spot);
	}
	for (let i = 0; i < 2; i++) {
		const spot = vantSpot(land, `vant-${zone}-mage-${i}`, take(i + 8), "mage");
		spot.gender = i === 0 ? "m" : "f";
		spot.cast = i === 0 ? "yellow" : "blue";
		if (zone === "station" && i === 0) spot.ward = "vant-general";
		spots.push(spot);
	}
	const troop = spots.filter((spot) => !spot.boss);
	if (troop.length > 1 && troop.every((spot) => spot.arm === troop[0].arm)) {
		const spot = troop[0];
		spot.arm = spot.arm === "plasma" ? "psword" : "plasma";
		spot.chat = spot.arm === "psword" ? ["Plasma blade.", "Close in. Cut them down.", "Fists if they slip the edge.", "We leave when the Marshal says."] : ["Plasma live.", "Black cloth, open sights.", "Fists when they get close.", "We leave when the Marshal says."];
	}
	return spots;
}
function admireSpots(land) {
	return escortSpots(land);
}
function escortSpots(land) {
	if (land.war) return [];
	if (land.zone !== "pad" && land.zone !== "town") return [];
	const rep = Math.max(-1, Math.min(1, Number(land.prominence) || 0));
	if (rep < -0.02) {
		const n = Math.min(5, Math.max(1, Math.ceil(Math.abs(rep) * 5)));
		const cells = openCells(land);
		const spots = [];
		for (let i = 0; i < n; i++) {
			const cell = cells.length ? cells[(i * 2) % cells.length] : { x: land.x, y: Math.min(.9, land.y + .08) };
			spots.push({
				id: `watch-${i}`,
				x: cell.x,
				y: cell.y,
				face: 0,
				pose: "stand",
				scale: 1,
				key: "",
				wander: false,
				chat: WATCH_LINES,
				role: "commander",
				gender: "m",
				cast: "",
				era: "plain",
				beast: "",
				ride: "",
				hostile: false,
				arm: "",
				god: "",
				art: "",
				title: "",
				hover: false,
				vow: false,
				camp: "watch"
			});
		}
		return spots;
	}
	const n = Math.min(5, Math.max(1, Math.ceil(Math.max(0.2, rep) * 5)));
	const { cols, rows } = metrics(land.zone);
	const spots = [];
	for (let i = 0; i < n; i++) {
		let cell = null;
		for (let ring = 0; ring < 4 && !cell; ring++) {
			const dist = 3.3 + ring * 1.15;
			const ang = i * (Math.PI * 2 / n) + 0.6 + ring * 0.8;
			const x = Math.min(0.94, Math.max(0.06, land.x + Math.cos(ang) * dist / cols));
			const y = Math.min(0.94, Math.max(0.06, land.y + Math.sin(ang) * dist / rows));
			if (!solid(land, x, y)) cell = { x, y };
		}
		if (!cell) {
			const cells = openCells(land);
			cell = cells.length ? cells[(i * 3) % cells.length] : { x: land.x, y: Math.min(.9, land.y + .08) };
		}
		spots.push({
			id: `admire-${i}`,
			x: cell.x,
			y: cell.y,
			face: 0,
			pose: "stand",
			scale: 1,
			key: "",
			wander: false,
			chat: [],
			role: "greeter",
			gender: "f",
			cast: "",
			era: "plain",
			beast: "",
			ride: "",
			hostile: false,
			arm: "",
			god: "",
			art: "",
			title: "",
			hover: false,
			vow: false,
			camp: "admire"
		});
	}
	const kin = kinships.get(land.place || "");
	if (kin && kin.women && kin.women.length) {
		const stay = new Set(kin.women.map((w) => w.id));
		return spots.filter((spot) => !stay.has(spot.id));
	}
	return spots;
}
var gifted = /* @__PURE__ */ new Set();
function yangLoved(land) {
	return !!(land && !land.war && (Number(land.prominence) || 0) >= 0.5);
}
function residentOf(folk) {
	if (!folk || folk.hp <= 0 || folk.beast || folk.child || folk.hostile) return false;
	const camp = folk.camp;
	if (camp === "vant" || camp === "siege" || camp === "watch" || camp === "defend" || camp === "hearth" || camp === "kin") return false;
	if (folk.role === "god" || folk.role === "master" || folk.role === "banker") return false;
	if (folk.ai === "fight" || folk.ai === "flee") return false;
	if (folk.pose === "sleep") return false;
	return true;
}
function bowingNow(folk, land) {
	const phase = (land.clock || 0) + (kinHash(folk.id) % 90) * 0.13;
	return phase % 4.8 < 1.65;
}
function layCoin(land, folk) {
	if (!land || !land.place || land.hearth) return;
	const year = Math.floor(Number(land.year) || 0);
	const key = `${land.place}:${folk.id}:${year}`;
	if (gifted.has(key)) return;
	gifted.add(key);
	const door = spoilDoor(land);
	const id = `spoil-${land.zone}-${door}-gift-${folk.id}-${year}`;
	if (spoils.some((drop) => drop.id === id && drop.place === land.place)) return;
	const { cols, rows } = metrics(land.zone);
	const dx = land.x - folk.x;
	const dy = land.y - folk.y;
	const n = Math.hypot(dx, dy) || 1e-4;
	let x = folk.x + (dx / n) * 0.75 / cols;
	let y = folk.y + (dy / n) * 0.75 / rows;
	if (solid(land, x, y)) {
		x = folk.x;
		y = Math.min(0.96, folk.y + 0.4 / rows);
	}
	spoils.push({
		place: land.place,
		zone: land.zone,
		door,
		id,
		kind: "piece",
		amount: 6 + (kinHash(key) % 8),
		x: Math.max(0.04, Math.min(0.96, x)),
		y: Math.max(0.04, Math.min(0.96, y)),
		name: "gold piece",
		purse: "gold"
	});
}
function stepHomage(folk, land, dt, cols, rows) {
	if (!yangLoved(land) || !residentOf(folk)) {
		if (folk.pose === "bow") folk.pose = "stand";
		if (folk.gift === 1) folk.gift = 0;
		return false;
	}
	const dx = (land.x - folk.x) * cols;
	const dy = (land.y - folk.y) * rows;
	const dist = Math.hypot(dx, dy);
	if (folk.gift === 1) {
		folk.pose = "stand";
		if (dist > 1.25) {
			moveFolk(folk, land, dx / (dist || 1), dy / (dist || 1), 2.35, dt, cols, rows);
			return true;
		}
		layCoin(land, folk);
		folk.gift = 2;
		folk.pose = "bow";
		folk.gait = false;
		folk.say = "For you.";
		folk.sayT = 1.6;
		folk.sayCd = 5;
		return true;
	}
	if (dist > 9.2) {
		if (folk.pose === "bow") folk.pose = "stand";
		return false;
	}
	const year = Math.floor(Number(land.year) || 0);
	const key = `${land.place}:${folk.id}:${year}`;
	const offers = kinHash(folk.id + "|gift") % 5 < 3;
	if (offers && folk.gift !== 2 && !gifted.has(key) && dist > 1.35 && dist < 8.6) {
		folk.gift = 1;
		folk.pose = "stand";
		return true;
	}
	folk.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	if (bowingNow(folk, land)) {
		folk.pose = "bow";
		folk.gait = false;
		folk.wander = false;
		return true;
	}
	if (folk.pose === "bow") folk.pose = "stand";
	return false;
}
function moveFolk(folk, land, mx, my, speed, dt, cols, rows) {
	if (!mx && !my) return false;
	const nx = folk.x + mx * speed * dt / cols;
	const ny = folk.y + my * speed * dt / rows;
	let moved = false;
	if (!solid(land, nx, ny)) {
		folk.x = nx;
		folk.y = ny;
		moved = true;
	} else if (!solid(land, nx, folk.y)) {
		folk.x = nx;
		moved = true;
	} else if (!solid(land, folk.x, ny)) {
		folk.y = ny;
		moved = true;
	}
	if (moved) {
		folk.gait = true;
		folk.step += dt;
		if (Math.abs(mx) > Math.abs(my)) folk.face = mx < 0 ? 1 : 2;
		else if (my) folk.face = my < 0 ? 3 : 0;
	}
	return moved;
}
function nearestNative(folk, cols, rows, reach) {
	let best = null;
	let dist = reach;
	for (const other of folks) {
		if (other === folk || other.hp <= 0) continue;
		if (other.camp === "vant" || other.camp === "siege" || other.camp === "admire" || other.cast === "twin" || other.child) continue;
		const d = Math.hypot((other.x - folk.x) * cols, (other.y - folk.y) * rows);
		if (d < dist) {
			dist = d;
			best = other;
		}
	}
	return best ? { folk: best, dist } : null;
}
function pokeFolk(folk, land, amount, fromId) {
	if (!folk || folk.hp <= 0) return;
	if (folk.pokeId === fromId && (folk.pokeT || 0) > 0) return;
	folk.pokeId = fromId;
	folk.pokeT = .45;
	let hit = amount;
	if (folk.camp === "defend" && folk.role === "god") {
		const from = folks.find((one) => one.id === fromId);
		if (from && (from.camp === "vant" || from.camp === "siege")) hit = Math.max(1, Math.round(amount * 0.1));
	}
	const swing = land.swing;
	land.swing = 4000 + (kinHash(String(fromId)) % 50000);
	hurtFolk(folk, land, hit);
	land.swing = swing;
}
function fleeOff(folk, dt, cols, rows) {
	if (!folk.fxDir) {
		const opts = [[folk.x, -1, 0], [1 - folk.x, 1, 0], [folk.y, 0, -1], [1 - folk.y, 0, 1]];
		opts.sort((a, b) => a[0] - b[0]);
		folk.fxDir = [opts[0][1], opts[0][2]];
	}
	const speed = 6.4;
	folk.x += folk.fxDir[0] * speed * dt / cols;
	folk.y += folk.fxDir[1] * speed * dt / rows;
	folk.gait = true;
	folk.step += dt;
	folk.ai = "flee";
	if (folk.fxDir[0]) folk.face = folk.fxDir[0] < 0 ? 1 : 2;
	else folk.face = folk.fxDir[1] < 0 ? 3 : 0;
	if (folk.x < -.03 || folk.x > 1.03 || folk.y < -.03 || folk.y > 1.03) folk.hp = 0;
}
function crushInvasion(land) {
	if (!land.war || land.warFlee) return;
	land.war = false;
	land.warFlee = true;
	land.fleeZone = land.zone;
	const hero = (land.stars | 0) > 1 && !land.accursed;
	land.warEnd = hero ? "hero" : "fallen";
	land.hero = false;
	gone.add(`${land.place}:vant-general`);
	folkHp.set(`${land.place}:vant-general`, 0);
	for (const folk of folks) {
		if ((folk.camp === "vant" || folk.camp === "siege") && folk.hp > 0) {
			folk.ai = "flee";
			folk.fxDir = null;
			folk.firing = 0;
			folk.ball = 0;
		}
	}
}
function stepVant(folk, land, dt, cols, rows) {
	if (folk.firing > 0) {
		folk.firing = Math.max(0, folk.firing - dt);
		folk.beamTravel = Math.min(1, (folk.beamTravel || 0) + dt * 1.8);
	}
	if (folk.ball > 0) {
		folk.ball -= dt;
		folk.bx += folk.bvx * dt;
		folk.by += folk.bvy * dt;
		if (!folk.ballHit) {
			const plasma = folk.arm === "plasma" && !folk.ballKind;
			if (plasma && folk.bx0 != null) {
				const flown = Math.hypot((folk.bx - folk.bx0) * cols, (folk.by - folk.by0) * rows);
				if (flown > 3.6) folk.ball = 0;
			}
			if (folk.ball > 0 && Math.hypot((folk.bx - land.x) * cols, (folk.by - land.y) * rows) < (plasma ? 0.72 : 1.05)) {
				folk.ballHit = true;
				nick(land, folk.ballDmg || .06);
			} else if (folk.ball > 0) {
				for (const other of folks) {
					if (other.hp <= 0 || other.camp === "vant" || other.camp === "siege") continue;
					if (Math.hypot((folk.bx - other.x) * cols, (folk.by - other.y) * rows) < (plasma ? 0.64 : .9)) {
						folk.ballHit = true;
						pokeFolk(other, land, plasma ? 6 : 13, folk.id);
						break;
					}
				}
				if (!folk.ballHit) {
					const pile = nearestInfra(folk, cols, rows);
					if (pile && Math.hypot((folk.bx - pile.x) * cols, (folk.by - pile.y) * rows) < (plasma ? 0.95 : 1.45)) {
						folk.ballHit = true;
						smashProp(land, pile.prop, plasma ? 8 : 16);
					}
				}
			}
		}
		if (folk.ball <= 0 || folk.bx < -.04 || folk.bx > 1.04 || folk.by < -.04 || folk.by > 1.04) folk.ball = 0;
	}
	if (land.warFlee || folk.ai === "flee") {
		fleeOff(folk, dt, cols, rows);
		return;
	}
	let gen = null;
	if (folk.ward) gen = folks.find((other) => other.boss && other.hp > 0) || null;
	if (folk.ward && gen) {
		const gd = Math.hypot((folk.x - gen.x) * cols, (folk.y - gen.y) * rows);
		if (gd > 2.7) {
			const dx = gen.x - folk.x;
			const dy = gen.y - folk.y;
			const dist = Math.hypot(dx, dy) || 1e-4;
			moveFolk(folk, land, dx / dist, dy / dist, 2.7, dt, cols, rows);
			return;
		}
	}
	const pDist = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
	const native = nearestNative(folk, cols, rows, 80);
	const pile = nearestInfra(folk, cols, rows);
	if (folk.boss) {
		const hx = folk.homeX || folk.x;
		const hy = folk.homeY || folk.y;
		const hd = Math.hypot((folk.x - hx) * cols, (folk.y - hy) * rows);
		const threat = pDist < 5.5 || (native && native.dist < 5.5);
		if (hd > 2.3 && !threat) {
			const dx = hx - folk.x;
			const dy = hy - folk.y;
			const dist = Math.hypot(dx, dy) || 1e-4;
			moveFolk(folk, land, dx / dist, dy / dist, 1.55, dt, cols, rows);
			return;
		}
	}
	let tx = land.x;
	let ty = land.y;
	let td = pDist;
	let victim = null;
	let prop = null;
	if (folk.woke) {
		let child = null;
		let wd = 1e9;
		for (const other of folks) {
			if (!other.child || other.hp <= 0) continue;
			const d = Math.hypot((other.x - folk.x) * cols, (other.y - folk.y) * rows);
			if (d < wd) {
				wd = d;
				child = other;
			}
		}
		if (child && wd <= pDist + 0.25) {
			tx = child.x;
			ty = child.y;
			td = wd;
			victim = child;
		}
	}
	if (victim) {
		tx = victim.x;
		ty = victim.y;
	} else if (pDist < 6.2) {
		tx = land.x;
		ty = land.y;
		td = pDist;
	} else if (native) {
		tx = native.folk.x;
		ty = native.folk.y;
		td = native.dist;
		victim = native.folk;
	} else if (pile) {
		tx = pile.x;
		ty = pile.y;
		td = pile.dist;
		prop = pile.prop;
	}
	const dx = tx - folk.x;
	const dy = ty - folk.y;
	const dist = Math.hypot(dx, dy) || 1e-4;
	const ux = dx / dist;
	const uy = dy / dist;
	const rifle = folk.arm === "plasma";
	const sword = folk.arm === "psword";
	const mage = !rifle && !sword && (folk.cast === "yellow" || folk.cast === "blue");
	const kiOk = kiNative(land);
	folk.pose = "stand";
	const close = td <= (sword ? 0.7 : 1.12);
	const busyShot = folk.firing > 0 || folk.ball > 0 || (folk.slash || 0) > 0.05;
	if ((sword || rifle || mage) && close) {
		if (!busyShot && folk.atkCd <= 0) {
			folk.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
			const punch = !sword || ((folk.mix || 0) % 3) === 2;
			folk.mix = (folk.mix || 0) + 1;
			if (sword && !punch) {
				folk.slash = .3;
				folk.atk = .34;
				folk.atkCd = .56;
				if (victim) pokeFolk(victim, land, 18, folk.id);
				else if (prop) smashProp(land, prop, 20);
				else nick(land, .052);
			} else {
				folk.atk = .26;
				folk.atkCd = .64;
				if (victim) pokeFolk(victim, land, 14, folk.id);
				else if (prop) smashProp(land, prop, 16);
				else nick(land, .046);
			}
		}
		return;
	}
	if (sword) {
		moveFolk(folk, land, ux, uy, 2.6, dt, cols, rows);
		return;
	}
	const ranged = rifle || folk.cast === "yellow" || folk.cast === "blue";
	if (ranged) {
		const adx = dx * cols;
		const ady = dy * rows;
		const horizontal = Math.abs(adx) >= Math.abs(ady);
		const side = horizontal ? Math.abs(ady) : Math.abs(adx);
		const along = horizontal ? Math.abs(adx) : Math.abs(ady);
		const reach = mage && !kiOk ? 2.45 : folk.cast === "blue" ? 4.6 : rifle ? 3.6 : 5.2;
		const aligned = side < .75;
		const inReach = along > .85 && along < reach;
		if (!(aligned && inReach) || folk.firing > 0 || folk.ball > 0) {
			if (!(folk.firing > 0 || folk.ball > 0)) moveFolk(folk, land, Math.sign(adx) || 0, Math.sign(ady) || 0, rifle ? 2.15 : 2.25, dt, cols, rows);
		} else if (folk.atkCd <= 0) {
			folk.face = horizontal ? adx < 0 ? 1 : 2 : ady < 0 ? 3 : 0;
			if (rifle) {
				const flight = .48;
				const tile = Math.max(8, (cols + rows) / 2);
				const speed = 3.6 / (flight * tile);
				folk.bvx = ux * speed;
				folk.bvy = uy * speed;
				folk.bx0 = folk.x;
				folk.by0 = folk.y;
				folk.bx = folk.x + folk.bvx * .04;
				folk.by = folk.y + folk.bvy * .04;
				folk.ball = flight;
				folk.ballHit = false;
				folk.ballDmg = .022;
				folk.ballKind = "";
				folk.atkCd = .72;
			} else if (mage && !kiOk) {
				folk.art = "push";
				folk.firing = .22;
				folk.beamLen = .1;
				folk.beamTravel = 0;
				folk.atkCd = 1.05;
				hear(land, "push");
				if (victim) pokeFolk(victim, land, 12, folk.id);
				else if (prop) smashProp(land, prop, 14);
				else nick(land, .035);
			} else if (folk.cast === "blue") {
				folk.art = "ki";
				folk.firing = .48;
				folk.beamLen = .34;
				folk.beamTravel = 0;
				folk.atkCd = 1.15;
				hear(land, "ki-beam");
				if (victim) pokeFolk(victim, land, 18, folk.id);
				else if (prop) smashProp(land, prop, 24);
				else nick(land, .08);
			} else {
				folk.art = "ki";
				const speed = .58;
				folk.bvx = ux * speed;
				folk.bvy = uy * speed;
				folk.bx = folk.x + folk.bvx * .08;
				folk.by = folk.y + folk.bvy * .08;
				folk.ball = 1.05;
				folk.ballHit = false;
				folk.ballDmg = .06;
				folk.ballKind = "ki";
				folk.atkCd = 1.05;
				hear(land, "ki");
			}
		}
		return;
	}
	if (td > 1.05) moveFolk(folk, land, ux, uy, 2.35, dt, cols, rows);
	else if (folk.atkCd <= 0) {
		folk.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
		folk.atk = .28;
		folk.atkCd = .7;
		if (victim) pokeFolk(victim, land, 16, folk.id);
		else if (prop) smashProp(land, prop, 22);
		else nick(land, .05);
	}
}
var campPack = [];
function campLiving(camp) {
	campPack.length = 0;
	for (let i = 0; i < folks.length; i++) {
		const one = folks[i];
		if (one.camp === camp && one.hp > 0) campPack.push(one);
	}
	return campPack;
}
function stepAdmire(folk, land, dt, cols, rows) {
	if (folk.camp === "watch") {
		const pack = campLiving(folk.camp);
		const count = Math.max(1, pack.length);
		const slot = Math.max(0, pack.indexOf(folk));
		const spread = slot - (count - 1) / 2;
		const fx = land.face === 1 ? -1 : land.face === 2 ? 1 : 0;
		const fy = land.face === 3 ? -1 : land.face === 0 ? 1 : 0;
		const tx = Math.min(.96, Math.max(.04, land.x + (-fx * 1.2 + fy * spread * .9) / cols));
		const ty = Math.min(.96, Math.max(.04, land.y + (-fy * 1.2 + -fx * spread * .9) / rows));
		const dx = tx - folk.x;
		const dy = ty - folk.y;
		const dist = Math.hypot(dx * cols, dy * rows);
		if (dist > .4) {
			const n = Math.hypot(dx, dy) || 1e-4;
			moveFolk(folk, land, dx / n, dy / n, 2.5, dt, cols, rows);
		} else {
			folk.gait = false;
			const faceX = land.x - folk.x;
			const faceY = land.y - folk.y;
			folk.face = Math.abs(faceX) > Math.abs(faceY) ? faceX < 0 ? 1 : 2 : faceY < 0 ? 3 : 0;
		}
		if (folk.sayCd <= 0) {
			folk.say = WATCH_LINES[Math.abs(kinHash(folk.id + "|" + ((land.clock || 0) | 0))) % WATCH_LINES.length];
			folk.sayT = 2.6;
			folk.sayCd = 4.2;
		}
		return;
	}
	const strikes = folk.strikes || basketStrikes.get(`${land.place}:${folk.id}`) || 0;
	if (strikes >= 2) {
		const key = `${land.place}:${folk.id}`;
		const dx = folk.x - land.x;
		const dy = folk.y - land.y;
		const n = Math.hypot(dx, dy) || 1e-4;
		const moved = moveFolk(folk, land, dx / n, dy / n, 4.6, dt, cols, rows);
		if (!moved) fleeOff(folk, dt, cols, rows);
		if (folk.hp <= 0 || folk.x < -0.02 || folk.x > 1.02 || folk.y < -0.02 || folk.y > 1.02) {
			folk.hp = 0;
			gone.add(key);
			folkHp.set(key, 0);
			if (land.mark === folk.id) land.mark = "";
		}
		return;
	}
	if (folk.fruit == null) folk.fruit = 3;
	const born = birthMother(land, folk.id);
	if (folk.reask) {
		folk.reaskT = (folk.reaskT || 0) + dt;
		const adx = land.x - folk.x;
		const ady = land.y - folk.y;
		const adist = Math.hypot(adx * cols, ady * rows);
		if (adist > 0.55) {
			const n = Math.hypot(adx, ady) || 1e-4;
			moveFolk(folk, land, adx / n, ady / n, 1.7, dt, cols, rows);
		} else folk.gait = false;
		folk.face = Math.abs(adx * cols) > Math.abs(ady * rows) ? adx < 0 ? 1 : 2 : ady < 0 ? 3 : 0;
		if ((adist < 0.72 || folk.reaskT > 5) && !land.kinAsk) {
			folk.reask = false;
			offerStay(land, folk);
		}
		return;
	}
	const greeted = !!folk.met;
	let tx = land.x;
	let ty = land.y;
	if (greeted && (folk.fruit ?? 3) > 0) {
		const pack = campLiving(folk.camp);
		const count = Math.max(1, pack.length);
		const slot = Math.max(0, pack.indexOf(folk));
		const spread = slot - (count - 1) / 2;
		const fx = land.face === 1 ? -1 : land.face === 2 ? 1 : 0;
		const fy = land.face === 3 ? -1 : land.face === 0 ? 1 : 0;
		tx = Math.min(.96, Math.max(.04, land.x + (fx * 0.95 + fy * spread * 0.7) / cols));
		ty = Math.min(.96, Math.max(.04, land.y + (fy * 0.95 - fx * spread * 0.7) / rows));
	} else if (greeted) {
		const pack = campLiving(folk.camp);
		const count = Math.max(1, pack.length);
		const slot = Math.max(0, pack.indexOf(folk));
		const spread = slot - (count - 1) / 2;
		const fx = land.face === 1 ? -1 : land.face === 2 ? 1 : 0;
		const fy = land.face === 3 ? -1 : land.face === 0 ? 1 : 0;
		tx = Math.min(.96, Math.max(.04, land.x + (-fx * 1.2 + fy * spread * .9) / cols));
		ty = Math.min(.96, Math.max(.04, land.y + (-fy * 1.2 + -fx * spread * .9) / rows));
	}
	const dx = tx - folk.x;
	const dy = ty - folk.y;
	const dist = Math.hypot(dx * cols, dy * rows);
	if (!greeted && dist < 1.15) {
		folk.met = true;
		folk.gait = false;
		const faceX = land.x - folk.x;
		const faceY = land.y - folk.y;
		folk.face = Math.abs(faceX) > Math.abs(faceY) ? faceX < 0 ? 1 : 2 : faceY < 0 ? 3 : 0;
		folk.say = offeringLine(land, folk, true);
		folk.sayT = 3.6;
		folk.sayCd = 4.8;
		return;
	}
	if (dist > (greeted ? .4 : 1.15)) {
		const n = Math.hypot(dx, dy) || 1e-4;
		moveFolk(folk, land, dx / n, dy / n, greeted ? 1.25 : 1.05, dt, cols, rows);
	} else {
		folk.gait = false;
		const faceX = land.x - folk.x;
		const faceY = land.y - folk.y;
		folk.face = Math.abs(faceX) > Math.abs(faceY) ? faceX < 0 ? 1 : 2 : faceY < 0 ? 3 : 0;
		if (yangLoved(land) && (folk.fruit || 0) <= 0 && bowingNow(folk, land)) folk.pose = "bow";
		else if (folk.pose === "bow") folk.pose = "stand";
		if (yangLoved(land) && (folk.fruit || 0) <= 0 && kinHash(folk.id + "|gift") % 5 < 3) layCoin(land, folk);
	}
	if (!folk.met || folk.sayCd > 0) return;
	if (born) {
		folk.say = "I have a son that has taken a liking to you. Please teach him what you can. I am forever grateful for your blessing to me and this planet.";
		folk.sayT = 4.4;
		folk.sayCd = 9;
		return;
	}
	if (motherOf(land, folk.id)) return;
	if ((folk.fruit || 0) <= 0) {
		const kin = kinships.get(land.place || "");
		if (kin && (kin.asks[folk.id] || 0) >= 2) return;
		folk.say = STAY_LINES[Math.abs(kinHash(folk.id + "|" + ((land.clock || 0) | 0))) % STAY_LINES.length];
	} else folk.say = offeringLine(land, folk, false);
	folk.sayT = 2.8;
	folk.sayCd = folk.camp === "watch" ? 4.2 : 4.6;
}
function tryFightVant(folk, land, dt, cols, rows) {
	if (!land.war || land.warFlee) return false;
	if (folk.camp === "vant" || folk.camp === "admire" || folk.camp === "watch" || folk.role === "god" || folk.cast === "twin") return false;
	let best = null;
	let dist = 8.2;
	for (const other of folks) {
		if (other.camp !== "vant" && other.camp !== "siege" || other.hp <= 0) continue;
		const d = Math.hypot((other.x - folk.x) * cols, (other.y - folk.y) * rows);
		if (d < dist) {
			dist = d;
			best = other;
		}
	}
	if (!best) return false;
	const pDist = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
	if (folk.hostile && folk.ai === "fight" && pDist + .4 < dist) return false;
	const dx = best.x - folk.x;
	const dy = best.y - folk.y;
	const n = Math.hypot(dx, dy) || 1e-4;
	folk.pose = "stand";
	folk.ai = "fight";
	if (dist > 1.05) moveFolk(folk, land, dx / n, dy / n, 2.05, dt, cols, rows);
	else if ((folk.atkCd || 0) <= 0) {
		folk.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
		folk.atk = .26;
		folk.atkCd = .85;
		pokeFolk(best, land, 8 + (kinHash(folk.id) % 5), folk.id);
	}
	return true;
}
function arkSpot() {
	const ark = props.find((p) => p.id === "ark" && p.kind === "ark");
	if (!ark) return null;
	const { cols, rows } = metrics("ark");
	return { ark, cols, rows, x: (ark.c + ark.cw / 2) / cols, y: (ark.r + ark.ch / 2) / rows };
}
function faceTiles(folk, x, y, cols, rows) {
	const dx = (x - folk.x) * cols;
	const dy = (y - folk.y) * rows;
	if (Math.abs(dx) < 0.04 && Math.abs(dy) < 0.04) return;
	folk.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
}
function markArkTold(land) {
	if (!land?.place) return;
	arkSeen.add(land.place);
	if (!arkTold.has(land.place)) {
		arkTold.add(land.place);
		gone.add(`${land.place}:ark-thief`);
	}
	land.arkTale = "done";
}
function hushArkThief(land) {
	const thief = folks.find((folk) => folk.id === "ark-thief" && folk.hp > 0);
	if (!thief) return;
	thief.hp = 0;
	thief.sayT = 0;
	thief.numT = 0;
	gone.add(`${land.place}:ark-thief`);
	folkHp.set(`${land.place}:ark-thief`, 0);
}
function stepArkHold(land, dt) {
	const holding = !!land.arkHold && land.zone === "ark";
	if (!holding) {
		land.arkPull = 0;
		land.arkStorm = 0;
		land.arkZap = 0;
		return;
	}
	const spot = arkSpot();
	if (!spot || spot.ark.taken) {
		land.arkPull = 0;
		land.arkStorm = 0;
		land.arkHold = false;
		return;
	}
	land.arkPull = Math.min(10, (land.arkPull || 0) + dt);
	land.arkStorm = 1;
	boltArkMonk(land);
	land.arkZap = (land.arkZap || 0) + dt;
	if (land.arkZap >= 0.45) {
		land.arkZap = 0;
		const prev = land.swing;
		land.arkBolt = (land.arkBolt || 0) + 1;
		land.swing = 7000 + (land.arkBolt % 2000);
		for (const folk of folks) {
			if (!folk || folk.hp <= 0 || folk.role === "god" || folk.id === "ark-guard") continue;
			hurtFolk(folk, land, 16);
		}
		land.swing = prev;
	}
	if (land.arkPull >= 10 && !land.arkReady) land.arkReady = true;
}
function seatArkChase(land) {
	const { cols, rows } = metrics("ark");
	const thief = folks.find((folk) => folk.id === "ark-thief" && folk.hp > 0);
	const guard = folks.find((folk) => folk.id === "ark-guard" && folk.hp > 0);
	if (thief) {
		thief.x = 11.5 / cols;
		thief.y = 12.35 / rows;
		thief.gait = true;
		thief.face = 3;
		thief.say = "It shall be mine!";
		thief.sayT = 1.6;
	}
	if (guard) {
		guard.x = 12.8 / cols;
		guard.y = 13.15 / rows;
		guard.gait = true;
		guard.face = 3;
		guard.say = "No don't touch it!";
		guard.sayT = 1.4;
	}
}
function stepArkTale(land, dt) {
	if ((land.arkFlash || 0) > 0) land.arkFlash = Math.max(0, land.arkFlash - dt);
	if (land.zone !== "ark") {
		if (land.place && arkFled.has(land.place) && !gone.has(`${land.place}:ark-guard`)) {
			gone.add(`${land.place}:ark-guard`);
			folkHp.set(`${land.place}:ark-guard`, 0);
		}
		if (!land.arkHold) {
			land.arkPull = 0;
			land.arkStorm = 0;
		}
		return;
	}
	ensureProps(land);
	const spot = arkSpot();
	if (!spot) return;
	if (spot.ark.taken) {
		markArkTold(land);
		hushArkThief(land);
		stepArkHold(land, dt);
		return;
	}
	const seen = !!(land.place && arkSeen.has(land.place));
	if (seen) land.arkTale = "done";
	else if (land.arkTale === "done") {
		land.arkTale = "";
		land.arkTaleT = 0;
		if (land.place) arkTold.delete(land.place);
	}
	const mid = land.arkTale === "pursue" || land.arkTale === "shout" || land.arkTale === "chase" || land.arkTale === "struck" || land.arkTale === "mourn";
	if (!seen && land.place && !mid) {
		const key = `${land.place}:ark-thief`;
		if (gone.has(key) || folkHp.get(key) === 0) {
			gone.delete(key);
			folkHp.delete(key);
			arkTold.delete(land.place);
			folkKey = "";
			land.arkTale = "wait";
			land.arkTaleT = 0;
			land.arkDoomAt = 0;
			return;
		}
	}
	const thiefAlive = folks.some((folk) => folk.id === "ark-thief" && folk.hp > 0);
	if (!seen && !thiefAlive) {
		if (!land.arkTale || land.arkTale === "wait" || land.arkTale === "pursue" || land.arkTale === "shout" || land.arkTale === "chase") {
			land.arkTale = "mourn";
			land.arkTaleT = 0;
		}
	} else if (!land.arkTale) {
		land.arkTale = "wait";
		land.arkTaleT = 0;
	}
	const veiled = (land.veil || 0) > 0.4;
	if (!veiled && (!land.arkTale || land.arkTale === "wait" || land.arkTale === "pursue" || land.arkTale === "shout")) {
		land.arkTale = "chase";
		land.arkTaleT = 0.35;
		land.arkDoomAt = 0;
		seatArkChase(land);
	} else if (veiled && (land.arkTale === "wait" || land.arkTale === "pursue" || land.arkTale === "shout" || !land.arkTale)) {
		land.arkTaleT = 0;
	} else if (land.arkTale && land.arkTale !== "done") {
		land.arkTaleT = (land.arkTaleT || 0) + dt;
		if (land.arkTale === "struck" && land.arkTaleT >= 0.28) {
			land.arkTale = "mourn";
			land.arkTaleT = 0;
		} else if (land.arkTale === "mourn" && land.arkTaleT >= 2.4) markArkTold(land);
	}
	stepArkHold(land, dt);
}
function boltThief(land, folk) {
	const prev = land.swing;
	land.swing = 9000;
	hurtFolk(folk, land, 999);
	land.swing = prev;
	land.arkTale = "struck";
	land.arkTaleT = 0;
	land.arkFlash = 0.72;
	land.arkHitX = folk.x;
	land.arkHitY = folk.y;
	hear(land, "ark-bolt");
}
function hushArkMonk(land, folk) {
	folk.hp = 0;
	folk.sayT = 0;
	folk.bolting = false;
	folk.gait = false;
	if (!land?.place) return;
	arkFled.add(land.place);
	gone.add(`${land.place}:ark-guard`);
	folkHp.set(`${land.place}:ark-guard`, 0);
}
function boltArkMonk(land) {
	if (!land?.place || arkFled.has(land.place)) return;
	const monk = folks.find((folk) => folk.id === "ark-guard" && folk.hp > 0);
	if (!monk || monk.bolting) return;
	monk.bolting = true;
	monk.wander = false;
	monk.hostile = false;
	monk.ai = "flee";
	monk.pose = "stand";
	monk.say = "HOLY CRAP!";
	monk.sayT = 2.6;
	arkFled.add(land.place);
	hear(land, "scream");
}
function runArkMonk(land, folk, dt, cols, rows) {
	folk.bolting = true;
	folk.wander = false;
	folk.hostile = false;
	folk.ai = "flee";
	folk.pose = "stand";
	folk.say = "HOLY CRAP!";
	folk.sayT = 1.6;
	folk.boltT = (folk.boltT || 0) + dt;
	const fc = folk.x * cols;
	const fr = folk.y * rows;
	if (folk.boltT > 3.4 || (fr >= 13.55 && fc >= 8.6 && fc <= 13.1)) {
		hushArkMonk(land, folk);
		return;
	}
	let tx = 10.7;
	let ty = 14.35;
	if (fr < 12.15) {
		if (fc >= 13.2) {
			tx = Math.min(15.4, Math.max(14.2, fc));
			ty = 12.7;
		} else if (fc <= 8.8) {
			tx = Math.max(3.6, Math.min(8.2, fc));
			ty = 12.7;
		} else {
			tx = fc < 11 ? 8.2 : 14.2;
			ty = Math.max(fr + 1.4, 10.2);
		}
	}
	const dx = tx - fc;
	const dy = ty - fr;
	const dist = Math.hypot(dx, dy) || 1e-4;
	const speed = 5.6;
	if (!moveFolk(folk, land, dx / dist, dy / dist, speed, dt, cols, rows)) {
		if (!moveFolk(folk, land, 0, 1, speed, dt, cols, rows)) moveFolk(folk, land, fc > 11 ? -1 : 1, 0.35, speed, dt, cols, rows);
	}
	folk.step += dt * 2.6;
	folk.gait = true;
}
function stepArkFolk(folk, land, dt, cols, rows) {
	if (land.zone !== "ark" || (folk.id !== "ark-thief" && folk.id !== "ark-guard")) return false;
	if (folk.id === "ark-guard" && folk.hp > 0 && (folk.bolting || (land.place && arkFled.has(land.place)))) {
		runArkMonk(land, folk, dt, cols, rows);
		return true;
	}
	const spot = arkSpot();
	const hot = arkHot(land);
	const told = !!(land.place && arkSeen.has(land.place));
	if (!spot || spot.ark.taken || hot) {
		if (folk.id === "ark-thief") return true;
		return false;
	}
	const tale = land.arkTale || "";
	folk.wander = false;
	folk.hostile = false;
	folk.ai = "";
	folk.pose = "stand";
	if (folk.id === "ark-thief") {
		if (told || tale === "done" || tale === "mourn" || tale === "struck") return true;
		if (tale === "wait" || !tale) {
			folk.say = "";
			folk.sayT = 0;
			folk.gait = false;
			return true;
		}
		if (tale === "pursue") {
			folk.say = "";
			folk.sayT = 0;
			const guard = folks.find((one) => one.id === "ark-guard" && one.hp > 0);
			let dx = -1;
			let dy = 0.15;
			if (guard) {
				dx = folk.x - guard.x;
				dy = folk.y - guard.y;
			}
			const fc = folk.x * cols;
			const fr = folk.y * rows;
			if (fr < 10.4) dy = 1;
			if (fc < 4.2) dx = 1;
			else if (fc > 16.2) dx = -1;
			const dist = Math.hypot(dx, dy) || 1e-4;
			moveFolk(folk, land, dx / dist, dy / dist, 2.35, dt, cols, rows);
			return true;
		}
		folk.say = "It shall be mine!";
		folk.sayT = 1.6;
		faceTiles(folk, spot.x, spot.y, cols, rows);
		if (tale !== "chase") {
			folk.gait = false;
			return true;
		}
		const dx = (spot.x - folk.x) * cols;
		const dy = (spot.y - folk.y) * rows;
		const dist = Math.hypot(dx, dy);
		const seen = land.arkTaleT || 0;
		const touching = dist < 1.72 || (seen > 2.8 && dist < 3.4);
		if (touching) {
			if (!(land.arkDoomAt > 0)) land.arkDoomAt = Math.max(seen, 0.01);
			faceTiles(folk, spot.x, spot.y, cols, rows);
			if (seen >= land.arkDoomAt + 3) {
				boltThief(land, folk);
				return true;
			}
			folk.gait = true;
			folk.step += dt * 2.2;
			return true;
		}
		moveFolk(folk, land, dx / dist, dy / dist, 3.1, dt, cols, rows);
		return true;
	}
	if (!told && tale && tale !== "done") {
		folk.cast = folk.cast || "blue";
		const thief = folks.find((one) => one.id === "ark-thief" && one.hp > 0);
		if (tale === "mourn" || tale === "struck" || !thief) {
			if (folk.say !== "Not another one…") {
				folk.say = "Not another one…";
				folk.sayT = 3.2;
			}
			folk.gait = false;
			if (thief) faceTiles(folk, thief.x, thief.y, cols, rows);
			else faceTiles(folk, spot.x, spot.y, cols, rows);
			return true;
		}
		if (tale === "wait" || tale === "pursue") {
			folk.say = "";
			folk.sayT = 0;
			if (!thief || tale === "wait") {
				folk.gait = false;
				if (thief) faceTiles(folk, thief.x, thief.y, cols, rows);
				return true;
			}
			const dx = (thief.x - folk.x) * cols;
			const dy = (thief.y - folk.y) * rows;
			const dist = Math.hypot(dx, dy) || 1e-4;
			if (dist > 1.15) moveFolk(folk, land, dx / dist, dy / dist, 3.15, dt, cols, rows);
			else {
				folk.gait = false;
				faceTiles(folk, thief.x, thief.y, cols, rows);
			}
			return true;
		}
		folk.say = "No don't touch it!";
		folk.sayT = 1.4;
		if (tale === "shout") {
			folk.gait = false;
			faceTiles(folk, thief.x, thief.y, cols, rows);
			return true;
		}
		const dx = (thief.x - folk.x) * cols;
		const dy = (thief.y - folk.y) * rows;
		const dist = Math.hypot(dx, dy) || 1e-4;
		if (dist > 0.95) moveFolk(folk, land, dx / dist, dy / dist, 2.35, dt, cols, rows);
		else {
			folk.gait = false;
			faceTiles(folk, thief.x, thief.y, cols, rows);
		}
		return true;
	}
	const pdx = (land.x - spot.x) * cols;
	const pdy = (land.y - spot.y) * rows;
	const pd = Math.hypot(pdx, pdy);
	if (pd > 5.5) {
		const homeX = spot.x + 3.4 / cols;
		const homeY = spot.y - 0.4 / rows;
		const hx = (homeX - folk.x) * cols;
		const hy = (homeY - folk.y) * rows;
		const hd = Math.hypot(hx, hy);
		if (hd > 0.4) moveFolk(folk, land, hx / hd, hy / hd, 1.85, dt, cols, rows);
		else {
			folk.gait = false;
			faceTiles(folk, spot.x, spot.y, cols, rows);
		}
		return true;
	}
	const along = pd < 1.9 ? pd + 0.9 : Math.max(2.05, Math.min(pd - 0.85, 2.7));
	let tx = spot.x + (pdx / (pd || 1)) * along / cols;
	let ty = spot.y + (pdy / (pd || 1)) * along / rows;
	if (solid(land, tx, ty)) {
		const nudge = along + (pd < 1.9 ? 0.45 : -0.45);
		tx = spot.x + (pdx / (pd || 1)) * nudge / cols;
		ty = spot.y + (pdy / (pd || 1)) * nudge / rows;
	}
	const dx = (tx - folk.x) * cols;
	const dy = (ty - folk.y) * rows;
	const dist = Math.hypot(dx, dy);
	if (dist > 0.3) moveFolk(folk, land, dx / (dist || 1), dy / (dist || 1), 2.55, dt, cols, rows);
	else {
		folk.gait = false;
		faceTiles(folk, land.x, land.y, cols, rows);
	}
	if ((folk.sayCd || 0) <= 0) {
		folk.say = "Hands off.";
		folk.sayT = 2.2;
		folk.sayCd = 4.6;
	}
	return true;
}
function sanctWater() {
	const { cols, rows } = metrics("sanctuary");
	let best = null;
	let score = 1e9;
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (groundAt("sanctuary", c, r) !== "w") continue;
			const pos = centerOf("sanctuary", c, r);
			const d = Math.abs(pos.x - 0.5) + Math.abs(pos.y - 0.18);
			if (d < score) {
				score = d;
				best = pos;
			}
		}
	}
	return best || { x: 0.5, y: 0.22 };
}
function kinHome(land) {
	if (!land || land.zone !== "house") return false;
	const kin = kinships.get(land.place || "");
	if (!kin || !(kin.women && kin.women.length) || !(kin.home >= 0)) return false;
	return (land.door | 0) === (kin.home | 0);
}
function withChild(land, folk) {
	if (!land || !folk || folk.hp <= 0) return false;
	const kin = kinships.get(land.place || "");
	if (!kin || !(kin.union >= 0) || !kin.women || !kin.women[0] || kin.women[0].id !== folk.id) return false;
	return (land.year || 0) - kin.union < 1;
}
function hearthVisit(land) {
	if (!land || !land.hearth || land.zone !== "house") return false;
	const kin = kinships.get(land.place || "");
	if (!kin || !(kin.home >= 0)) return false;
	return (land.door | 0) === (kin.home | 0);
}
function hearthSpots(land) {
	const kin = kinOf(land.place);
	const seats = [[4, 4], [8, 4], [6, 3]];
	return kin.women.slice(0, 3).map((w, i) => {
		const cell = seats[i] || seats[0];
		const at = centerOf("house", cell[0], cell[1]);
		return {
			id: w.id,
			x: at.x,
			y: at.y,
			face: 0,
			pose: "stand",
			scale: 1,
			key: "",
			wander: false,
			chat: [],
			role: "folk",
			gender: "f",
			cast: "",
			era: "plain",
			beast: "",
			ride: "",
			hostile: false,
			arm: "",
			god: "",
			art: "",
			title: "",
			hover: false,
			vow: false,
			camp: "hearth",
			skin: 0,
			boss: false,
			ward: ""
		};
	});
}
function childSpot(land, post) {
	let x = land.x;
	let y = land.y;
	if (post === "seat") {
		const at = sanctWater();
		x = at.x;
		y = at.y;
	} else if (post === "dojo") {
		const at = centerOf("arena", 6, 2);
		x = at.x;
		y = at.y;
	} else {
		const { cols, rows } = metrics(land.zone);
		x = Math.min(0.94, Math.max(0.06, land.x - 1.4 / cols));
		y = Math.min(0.94, Math.max(0.06, land.y));
	}
	return {
		id: "star-pupil",
		x,
		y,
		face: post === "seat" ? 0 : 2,
		pose: post === "seat" ? "hover" : "stand",
		scale: 0.62,
		key: "",
		wander: false,
		chat: [],
		role: "folk",
		gender: "m",
		cast: "",
		era: "plain",
		beast: "",
		ride: "",
		hostile: false,
		arm: "",
		god: "",
		art: "",
		title: "",
		hover: post === "seat",
		vow: false,
		camp: "kin",
		skin: 0,
		boss: false,
		ward: "",
		child: true,
		post
	};
}
function stopHearth(land) {
	if (!land.hearth || land.hearthSaid || land.zone !== "house") return false;
	const cells = portalCells("house", land.door | 0, land.kit | 0);
	if (!cells.length) return false;
	const { cols, rows } = metrics("house");
	let door = null;
	for (const cell of cells) {
		const at = centerOf("house", cell.c, cell.r);
		if (Math.hypot((land.x - at.x) * cols, (land.y - at.y) * rows) < 1.45) {
			door = cell;
			break;
		}
	}
	if (!door) return false;
	const back = centerOf("house", door.c, Math.max(1, door.r - 2));
	land.x = back.x;
	land.y = back.y;
	let speaker = null;
	for (let i = folks.length - 1; i >= 0; i--) {
		if (folks[i].hp > 0 && folks[i].camp === "hearth") {
			speaker = folks[i];
			break;
		}
	}
	if (speaker) {
		const dx = land.x - speaker.x;
		const dy = land.y - speaker.y;
		speaker.face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0);
		speaker.say = "Please remember me, I'll never forget you.";
		speaker.sayT = 4.2;
		speaker.sayCd = 6;
	}
	land.hearthSaid = true;
	return true;
}
export function enterHearth(land) {
	if (!land) return;
	const kin = kinOf(land.place);
	const door = kin.home >= 0 ? kin.home : 0;
	const spot = centerOf("house", 6, 5);
	land.hearth = true;
	land.hearthSaid = false;
	land.kinAsk = null;
	land.door = door;
	enter(land, "house", spot.x, spot.y);
	land.door = door;
	land.veilPhase = "";
	land.veil = 0;
	land.veilGo = null;
	folkKey = "";
	ensureFolks(land);
	const last = kin.women[kin.women.length - 1];
	const speaker = last && folks.find((one) => one.id === last.id && one.hp > 0);
	if (speaker) {
		speaker.say = "You made me very happy. I am unworthy.";
		speaker.sayT = 6.5;
		speaker.sayCd = 8;
	}
}
function childArts(land) {
	const kin = kinships.get(land && land.place || "");
	const arts = [];
	if (!kin || !kin.arts) return arts;
	for (const name of ["push", "fire", "ice", "ki", "lightning"]) if (kin.arts[name]) arts.push(name);
	return arts;
}
function childVsOne(land, raw) {
	const def = oneMul(land, 3) * oneMul(land, 5);
	const bar = Math.max(30, 90 * def * 0.5);
	const frac = Math.max(1, raw) * 0.5 / bar;
	nick(land, frac * def / 0.64);
}
function childStrike(target, land, raw) {
	if (!target || target.hp <= 0) return;
	if (target.camp === "vant" || target.camp === "siege") target.woke = true;
	pokeFolk(target, land, Math.max(1, Math.round(raw * 0.5)), "star-pupil");
}
function nearestInvader(folk, cols, rows) {
	let best = null;
	let dist = 80;
	for (const other of folks) {
		if (other.hp <= 0 || (other.camp !== "vant" && other.camp !== "siege")) continue;
		const d = Math.hypot((other.x - folk.x) * cols, (other.y - folk.y) * rows);
		if (d < dist) {
			dist = d;
			best = other;
		}
	}
	return best;
}
function watchChildLesson(land) {
	const duel = land && land.duel;
	if (!duel || !duel.on || duel.paused || duel.kind !== "pupil") return;
	const art = land.art || "";
	if (art !== "fire" && art !== "ice" && art !== "push" && art !== "ki" && art !== "lightning") return;
	const using = (land.firing || 0) > 0 || (land.ball || 0) > 0 || (land.shock || 0) > 0 || land.boltFlurry || (land.shot || 0) > 0;
	if (!using) return;
	const kin = kinOf(land.place);
	if (!kin.arts) kin.arts = {};
	kin.arts[art] = 1;
}
function castChildArt(folk, land, art, victim, live, dist, cols, rows) {
	folk.art = art;
	folk.beamHit = false;
	folk.beamTravel = 0;
	const raw = art === "lightning" ? 36 * oneMul(land, 1) : art === "fire" ? 28 * oneMul(land, 1) : art === "ice" ? 22 * oneMul(land, 1) : 16 * oneMul(land, 1);
	if (art === "lightning" || dist < 3.2) {
		folk.firing = art === "lightning" ? 0.34 : 0.28;
		folk.beamLen = art === "lightning" ? 0.28 : 0.16;
		folk.atkCd = 0.9;
		hear(land, art === "fire" ? "flame" : art === "ice" ? "ice-beam" : art === "ki" ? "ki" : art === "lightning" ? "lightning" : "push");
		folk.pendingRaw = raw;
		return;
	}
	const tx = live ? land.x : victim ? victim.x : land.x;
	const ty = live ? land.y : victim ? victim.y : land.y;
	const dx = tx - folk.x;
	const dy = ty - folk.y;
	const n = Math.hypot(dx, dy) || 1e-4;
	const speed = art === "ice" ? 1.4 : 0.7;
	folk.bvx = dx / n * speed;
	folk.bvy = dy / n * speed;
	folk.bx = folk.x + folk.bvx * 0.05;
	folk.by = folk.y + folk.bvy * 0.05;
	folk.ball = 0.9;
	folk.ballHit = false;
	folk.ballDmg = raw;
	folk.ballKind = art;
	folk.atkCd = 1;
	hear(land, art === "fire" ? "flame" : art === "ice" ? "ice" : art === "ki" ? "ki" : "push");
}
function stepChild(folk, land, dt, cols, rows) {
	const dueling = !!(land.duel && land.duel.on && land.duel.id === folk.id);
	const live = dueling && !land.duel.paused;
	if (!live) {
		folk.burn = 0;
		folk.freeze = 0;
		folk.max = childMax(land);
		if (!(folk.hp > 0)) folk.hp = folk.max;
		else folk.hp = folk.max;
	}
	if (folk.firing > 0) {
		folk.firing = Math.max(0, folk.firing - dt);
		folk.beamTravel = Math.min(1, (folk.beamTravel || 0) + dt * 1.8);
		if (!folk.beamHit && folk.beamTravel > 0.4 && folk.pendingRaw) {
			folk.beamHit = true;
			if (live) childVsOne(land, folk.pendingRaw);
			else {
				const foe = nearestInvader(folk, cols, rows);
				if (foe && Math.hypot((foe.x - folk.x) * cols, (foe.y - folk.y) * rows) < 4.8) childStrike(foe, land, folk.pendingRaw);
			}
		}
	} else folk.beamHit = false;
	if (folk.jab > 0) folk.jab = Math.max(0, folk.jab - dt);
	else folk.kick = 0;
	if (folk.shot > 0) folk.shot = Math.max(0, folk.shot - dt);
	if (folk.ball > 0) {
		folk.ball -= dt;
		folk.bx += (folk.bvx || 0) * dt;
		folk.by += (folk.bvy || 0) * dt;
		if (!folk.ballHit) {
			const tx = live ? land.x : folk.aimX;
			const ty = live ? land.y : folk.aimY;
			if (tx != null && Math.hypot((folk.bx - tx) * cols, (folk.by - ty) * rows) < 1.05) {
				folk.ballHit = true;
				if (live) childVsOne(land, folk.ballDmg || 16);
				else {
					const foe = nearestInvader(folk, cols, rows);
					if (foe) childStrike(foe, land, folk.ballDmg || 16);
				}
			}
		}
		if (folk.ball <= 0 || folk.bx < -0.04 || folk.bx > 1.04 || folk.by < -0.04 || folk.by > 1.04) folk.ball = 0;
	}
	if ((folk.atkCd || 0) > 0) folk.atkCd = Math.max(0, folk.atkCd - dt);
	if (folk.post === "seat" && !land.war) {
		const at = sanctWater();
		folk.x = at.x;
		folk.y = at.y;
		folk.pose = "hover";
		folk.gear = "hover";
		folk.face = 0;
		folk.gait = false;
		folk.firing = 0;
		folk.ball = 0;
		return;
	}
	if (dueling && land.duel.paused) {
		folk.gait = false;
		folk.pose = "sit";
		folk.gear = "walk";
		folk.firing = 0;
		folk.ball = 0;
		return;
	}
	if (!live && land.zone === "arena" && !land.war) {
		const watching = !!(land.duel && land.duel.on && land.duel.id !== folk.id);
		const spot = centerOf("arena", watching ? 2 : 6, 2);
		folk.pose = watching ? "sit" : "stand";
		folk.gear = "walk";
		const dx = spot.x - folk.x;
		const dy = spot.y - folk.y;
		const dist = Math.hypot(dx * cols, dy * rows);
		if (dist > 0.35) {
			const n = Math.hypot(dx, dy) || 1e-4;
			moveFolk(folk, land, dx / n, dy / n, 1.8, dt, cols, rows);
		} else folk.gait = false;
		return;
	}
	let tx = land.x;
	let ty = land.y;
	let victim = null;
	if (!live) {
		victim = nearestInvader(folk, cols, rows);
		if (!victim) {
			const dx = land.x - folk.x;
			const dy = land.y - folk.y;
			const dist = Math.hypot(dx * cols, dy * rows);
			folk.pose = "hover";
			if (dist > 1.8) {
				const n = Math.hypot(dx, dy) || 1e-4;
				folk.gear = "fly";
				moveFolk(folk, land, dx / n, dy / n, 3.3, dt, cols, rows);
			} else {
				folk.gear = "hover";
				folk.gait = false;
			}
			return;
		}
		tx = victim.x;
		ty = victim.y;
	}
	const dx = tx - folk.x;
	const dy = ty - folk.y;
	const dist = Math.hypot(dx * cols, dy * rows) || 1e-4;
	folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
	folk.aimX = tx;
	folk.aimY = ty;
	const busy = folk.jab > 0 || folk.firing > 0 || folk.ball > 0;
	const arts = childArts(land);
	if (!busy && folk.atkCd <= 0) {
		const rawMelee = dmg() * oneMul(land, 4);
		if (dist < 1.15) {
			folk.jab = 0.16;
			folk.pose = "stand";
			folk.gear = live ? "walk" : "hover";
			folk.atkCd = 0.72;
			if (live) childVsOne(land, rawMelee);
			else childStrike(victim, land, rawMelee);
		} else if (arts.length && dist < 6.8) {
			const art = arts[(folk.artIx || 0) % arts.length];
			folk.artIx = (folk.artIx || 0) + 1;
			castChildArt(folk, land, art, victim, live, dist, cols, rows);
		}
	}
	if (dist > 1.08) {
		folk.gear = "fly";
		folk.pose = "walk";
		const n = Math.hypot(dx, dy) || 1e-4;
		const pace = 3.35;
		const nx = folk.x + dx / n * pace * dt / cols;
		const ny = folk.y + dy / n * pace * dt / rows;
		if (openWalk(land, nx, ny, true)) {
			folk.x = nx;
			folk.y = ny;
		} else moveFolk(folk, land, dx / n, dy / n, pace, dt, cols, rows);
		folk.gait = false;
		folk.step += dt;
	} else {
		folk.gait = false;
		folk.gear = "hover";
	}
}
function stepFolks(land, dt) {
	if (land.zone !== "arena") {
		land.dojoAsked = false;
		if (land.duel && land.duel.on) {
			commitDuelLessons(land);
			land.duel = null;
			land.duelPrompt = "";
		} else if (land.duelPrompt) land.duelPrompt = "";
	}
	ensureFolks(land);
	watchChildLesson(land);
	syncPods(land, dt);
	refreshArk(land);
	if ((land.tradeCd || 0) > 0) land.tradeCd = Math.max(0, land.tradeCd - dt);
	if ((land.bankCd || 0) > 0) land.bankCd = Math.max(0, land.bankCd - dt);
	if (land.zone === "lab" && land.tradePrompt) {
		const keeper = folks.find((one) => one.id === "k-lab" && one.hp > 0);
		const room = metrics("lab");
		const away = !keeper || Math.hypot((land.x - keeper.x) * room.cols, (land.y - keeper.y) * room.rows) > 2.4;
		if (away) land.tradePrompt = "";
	}
	if (land.zone === "vault" && land.bankPrompt) {
		const teller = folks.find((one) => one.id === "banker" && one.hp > 0);
		const room = metrics("vault");
		const away = !teller || Math.hypot((land.x - teller.x) * room.cols, (land.y - teller.y) * room.rows) > 2.4;
		if (away) land.bankPrompt = "";
	} else if (land.zone !== "vault") land.bankPrompt = "";
	offerTrade(land);
	offerBank(land);
	stepArkTale(land, dt);
	const mind = (land.kit === 2 || land.kit === 5) && !peopleSprite(land.kit, 0, "m");
	const { cols, rows } = metrics(land.zone);
	for (const folk of folks) {
		if (folk.hurt > 0) folk.hurt = Math.max(0, folk.hurt - dt);
		if (folk.sayT > 0) folk.sayT = Math.max(0, folk.sayT - dt);
		if (folk.sayCd > 0) folk.sayCd = Math.max(0, folk.sayCd - dt);
		if (folk.numT > 0) folk.numT = Math.max(0, folk.numT - dt);
		if (folk.atk > 0) folk.atk = Math.max(0, folk.atk - dt);
		if ((folk.slash || 0) > 0) folk.slash = Math.max(0, folk.slash - dt);
		if (folk.atkCd > 0) folk.atkCd = Math.max(0, folk.atkCd - dt);
		if ((folk.pokeT || 0) > 0) folk.pokeT = Math.max(0, folk.pokeT - dt);
		if (folk.hp <= 0) {
			if (folk.camp === "vant" && !folk.boss && land.war && !land.warFlee && !folk.podDead) {
				folk.down = (folk.down == null ? 11 : folk.down) - dt;
				if (folk.down <= 0) {
					folk.hp = folk.max || 130;
					folk.x = folk.homeX || .5;
					folk.y = folk.homeY || .5;
					folk.hurt = 0;
					folk.ai = "";
					folk.down = 0;
				}
			}
			continue;
		}
		if (folk.sealed) {
			folk.gait = false;
			folk.ball = 0;
			folk.firing = 0;
			continue;
		}
		if ((folk.burn || 0) > 0) {
			folk.burn = Math.max(0, folk.burn - dt);
			if (folk.burn <= 0) folk.burnDps = 0;
			else {
				folk.burnAcc = (folk.burnAcc || 0) + dt;
				if (folk.burnAcc >= .5) {
					const ticks = Math.floor(folk.burnAcc / .5);
					folk.burnAcc -= ticks * .5;
					scorchFolk(folk, land, Math.max(1, Math.round((folk.burnDps || 4) * .5 * ticks)));
				}
			}
			if (folk.hp <= 0) continue;
		}
		if ((folk.freeze || 0) > 0) {
			folk.freeze = Math.max(0, folk.freeze - dt);
			folk.kx = 0;
			folk.ky = 0;
			folk.gait = false;
			folk.firing = 0;
			folk.jab = 0;
			if (folk.freeze > 0) continue;
		}
		if (folk.kx || folk.ky) {
			const nx = folk.x + folk.kx * dt;
			const ny = folk.y + folk.ky * dt;
			if (!solid(land, nx, folk.y)) folk.x = nx;
			if (!solid(land, folk.x, ny)) folk.y = ny;
			folk.tx = folk.x;
			folk.ty = folk.y;
			folk.kx *= Math.exp(-dt * 2.6);
			folk.ky *= Math.exp(-dt * 2.6);
			if (Math.hypot(folk.kx, folk.ky) < 0.18) {
				folk.kx = 0;
				folk.ky = 0;
			}
			continue;
		}
		if (!land.sonic && folk.hp > 0) {
			const dx = (folk.x - land.x) * cols;
			const dy = (folk.y - land.y) * rows;
			const dist = Math.hypot(dx, dy);
			if (dist < 0.58 && dist > 0.001) {
				const need = 0.58 - dist;
				const ux = dx / dist;
				const uy = dy / dist;
				const nx = folk.x + ux * need / cols;
				const ny = folk.y + uy * need / rows;
				if (!solid(land, nx, folk.y)) folk.x = nx;
				if (!solid(land, folk.x, ny)) folk.y = ny;
			}
		}
		if (stepArkFolk(folk, land, dt, cols, rows)) continue;
		if (folk.camp === "vant") {
			stepVant(folk, land, dt, cols, rows);
			continue;
		}
		if (folk.camp === "admire" || folk.camp === "watch") {
			stepAdmire(folk, land, dt, cols, rows);
			continue;
		}
	if (folk.camp === "hearth") {
		const hx = (folk.homeX || folk.x) - folk.x;
		const hy = (folk.homeY || folk.y) - folk.y;
		const home = Math.hypot(hx * cols, hy * rows);
		if (home > 0.35) moveFolk(folk, land, hx / (Math.hypot(hx, hy) || 1), hy / (Math.hypot(hx, hy) || 1), 1.15, dt, cols, rows);
		else folk.gait = false;
		const dx = land.x - folk.x;
		const dy = land.y - folk.y;
		const near = Math.hypot(dx * cols, dy * rows);
		if (near < 6) folk.face = Math.abs(dx * cols) > Math.abs(dy * rows) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
		if (yangLoved(land) && near < 6 && bowingNow(folk, land)) folk.pose = "bow";
		else if (folk.pose === "bow") folk.pose = "stand";
		if (!land.hearth && yangLoved(land) && near < 3.4 && kinHash(folk.id + "|gift") % 2 === 0) layCoin(land, folk);
		if (birthMother(land, folk.id) && near < 2.4 && folk.sayCd <= 0 && land.jab <= 0 && land.firing <= 0) {
			folk.say = "I have a son that has taken a liking to you. Please teach him what you can. I am forever grateful for your blessing to me and this planet.";
			folk.sayT = 4.4;
			folk.sayCd = 9;
		}
		continue;
	}
		if (folk.child) {
			stepChild(folk, land, dt, cols, rows);
			continue;
		}
		if (folk.camp === "defend") {
			stepWarGod(folk, land, dt, cols, rows);
			continue;
		}
		if (folk.camp === "siege") {
			stepWarGod(folk, land, dt, cols, rows);
			continue;
		}
		if (stepDojoFolk(folk, land, dt, cols, rows)) continue;
		if (stepHomage(folk, land, dt, cols, rows)) continue;
		folk.gait = false;
		const flyingNow = folk.gear === "fly" || folk.gear === "hover";
		const ashore = flyingNow ? null : pullDry(land, folk.x, folk.y);
		if (ashore) {
			folk.x = ashore.x;
			folk.y = ashore.y;
			folk.tx = ashore.x;
			folk.ty = ashore.y;
		}
		if (folk.cast === "twin") {
			stepTwin(folk, land, dt, cols, rows);
			continue;
		}
		if (folk.role === "god") {
			const provoked = angered.has(`${land.place}:${folk.id}`) || shrineWrath.has(`${land.place}:${land.zone}`);
			if (provoked) folk.ai = "fight";
			if (folk.ai === "fight") {
				folk.pose = "stand";
				stepGod(folk, land, dt, cols, rows);
				continue;
			}
			folk.wander = false;
			folk.gait = false;
			folk.step = 0;
			folk.gear = folk.hover ? "hover" : "walk";
			folk.pose = "stand";
			const nearGod = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
			if (nearGod < 7.2) faceFolk(folk, land, cols, rows);
			maybeGodSpeak(folk, land, nearGod);
			continue;
		}
		if (folk.vow) {
			folk.pose = "kneel";
			folk.face = 0;
			folk.step = 0;
			folk.gait = false;
			folk.wander = false;
			continue;
		}
		if (String(folk.id).indexOf("grove-monk") === 0) {
			const fallen = broken.has(`${land.place}:town:titan`);
			if (arkHot(land)) {
				folk.pose = "stand";
				folk.hostile = true;
				folk.cast = folk.cast || "blue";
				folk.wander = false;
				if (!folk.ai || folk.ai === "still") folk.ai = "fight";
				if (!folk.chat || folk.chat === TITAN_GRUDGE) folk.chat = ARK_GRUDGE;
			} else if (!fallen) {
				folk.pose = "kneel";
				folk.hostile = false;
				folk.ai = "";
				folk.wander = false;
				folk.gait = false;
				folk.step = 0;
				const near = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
				if (near < 3.4 && folk.sayCd <= 0 && land.jab <= 0 && land.firing <= 0) {
					folk.say = folkLine(land, folk);
					folk.sayT = 2.8;
					folk.sayCd = 6.5;
				}
				continue;
			}
			folk.pose = "stand";
			folk.hostile = true;
			folk.cast = folk.cast || "blue";
			if (!folk.ai || folk.ai === "still") folk.ai = "fight";
			if (!folk.chat || !folk.chat.length) folk.chat = TITAN_GRUDGE;
			const nearTree = Math.hypot((land.x - folk.x) * cols, (land.y - folk.y) * rows);
			if (nearTree < 7.2 && folk.sayCd <= 0) {
				folk.say = folkLine(land, folk);
				folk.sayT = 2.6;
				folk.sayCd = 5.2;
			}
		}
		if (tryFightVant(folk, land, dt, cols, rows)) continue;
		if (folk.beast) {
			stepBeast(folk, land, dt, cols, rows);
			continue;
		}
		if (folk.firing > 0) {
			folk.firing = Math.max(0, folk.firing - dt);
			folk.beamTravel = Math.min(1, folk.beamTravel + dt * 1.7);
			if (folk.art === "push") pushHits(folk, land, cols, rows);
			else beamHits(folk, land, cols, rows);
		}
		if (folk.shot > 0) folk.shot = Math.max(0, folk.shot - dt);
		if (folk.ball > 0) {
			folk.ball -= dt;
			folk.bx += folk.bvx * dt;
			folk.by += folk.bvy * dt;
			if (!folk.ballHit && Math.hypot((folk.bx - land.x) * cols, (folk.by - land.y) * rows) < 1.15) {
				folk.ballHit = true;
				nick(land, folk.ballDmg || .07);
			}
			if (folk.ball <= 0 || folk.bx < -.02 || folk.bx > 1.02 || folk.by < -.02 || folk.by > 1.02) folk.ball = 0;
		}
		const dx = land.x - folk.x;
		const dy = land.y - folk.y;
		const distTiles = Math.hypot(dx * cols, dy * rows) || 1e-4;
		const dist = Math.hypot(dx, dy) || 1e-4;
		const treeMonk = String(folk.id).indexOf("grove-monk") === 0 && broken.has(`${land.place}:town:titan`);
		if (isMonk(folk) && folk.ai === "fight" && !arkHot(land) && !treeMonk) {
			folk.ai = "";
			folk.hostile = false;
			if (folk.chat === ARK_GRUDGE) folk.chat = [];
		}
		if (!folk.ai && arkHot(land) && isMonk(folk) && distTiles < 16) {
			folk.hostile = true;
			folk.ai = "fight";
			folk.pose = "stand";
			folk.cast = folk.cast || "blue";
			folk.wander = false;
			if (!folk.chat || !folk.chat.length) folk.chat = ARK_GRUDGE;
		}
		if (!folk.ai && folk.role === "monk" && folk.pose !== "sleep" && folk.pose !== "sit") {
			if (distTiles < 2.3 || (folk.pose === "kneel" && distTiles < 3.2)) {
				folk.pose = "kneel";
				folk.face = 0;
				folk.step = 0;
				if (folk.sayCd <= 0) {
					folk.say = MONK_SEE[Math.abs(kinHash(folk.id)) % MONK_SEE.length];
					folk.sayT = 2.6;
					folk.sayCd = 7;
				}
				continue;
			}
			if (folk.pose === "kneel") folk.pose = "stand";
		}
		if (folk.hostile && !folk.ai && distTiles < 16) {
			folk.ai = "fight";
			folk.pose = "stand";
			if (folk.sayCd <= 0) {
				folk.say = folkLine(land, folk);
				folk.sayT = 2.2;
				folk.sayCd = 6;
			}
		}
		if (!folk.ai && distTiles < (folk.god ? 6.4 : 1.25) && folk.sayCd <= 0 && land.jab <= 0 && land.firing <= 0 && land.med <= 0) {
			if (folk.god) {
				maybeGodSpeak(folk, land, distTiles);
				faceFolk(folk, land, cols, rows);
			} else {
				folk.say = folkLine(land, folk);
				folk.sayT = 2.8;
				folk.sayCd = 4.2;
				if (folk.role !== "commander" && folk.role !== "chief" && folk.role !== "greeter") folk.face = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 1 : 2 : dy < 0 ? 3 : 0;
			}
		}
		if (!folk.ai) {
			if (!folk.wander || folk.pose !== "stand") {
				folk.step = 0;
				continue;
			}
			if (folk.wait > 0) {
				folk.wait -= dt;
				continue;
			}
			const wx = folk.tx - folk.x;
			const wy = folk.ty - folk.y;
			const wdTiles = Math.hypot(wx * cols, wy * rows);
			if (wdTiles < .2) {
				folk.wait = .8 + Math.random() * 1.4;
				const ang = Math.random() * Math.PI * 2;
				const hop = .7 + Math.random() * 1.1;
				const nx = folk.x + Math.cos(ang) * hop / cols;
				const ny = folk.y + Math.sin(ang) * hop / rows;
				folk.tx = solid(land, nx, ny) ? folk.x : nx;
				folk.ty = solid(land, nx, ny) ? folk.y : ny;
				continue;
			}
			const scale = Math.min(1, 1.05 * dt / wdTiles);
			const nx = folk.x + wx * scale;
			const ny = folk.y + wy * scale;
			if (!solid(land, nx, ny)) {
				folk.x = nx;
				folk.y = ny;
				folk.step += dt;
				folk.gait = true;
				if (Math.abs(wx * cols) > Math.abs(wy * rows)) folk.face = wx < 0 ? 1 : 2;
				else folk.face = wy < 0 ? 3 : 0;
				stampSand(land, folk.x, folk.y, folk.face, folk.id, false);
			} else folk.wait = .4;
			continue;
		}
		if (folk.ai === "still") {
			folk.step = 0;
			continue;
		}
		const ux = dx * cols / distTiles;
		const uy = dy * rows / distTiles;
		const adx = dx * cols;
		const ady = dy * rows;
		const monk = isMonk(folk);
		const allowKi = kiNative(land) || (monk && studentArts(land).indexOf("ki") >= 0);
		const ranged = (folk.cast === "yellow" && (folk.arm === "plasma" || kiNative(land))) || (folk.cast === "blue" && allowKi);
		let mx = 0;
		let my = 0;
		if (folk.ai === "flee") {
			mx = -ux;
			my = -uy;
		} else if (monk && folk.cast === "blue" && !allowKi && distTiles > 1.15 && distTiles < 2.45 && folk.atkCd <= 0 && folk.firing <= 0 && folk.ball <= 0) {
			folk.art = "push";
			folk.face = Math.abs(adx) >= Math.abs(ady) ? adx < 0 ? 1 : 2 : ady < 0 ? 3 : 0;
			folk.firing = .22;
			folk.beamLen = .08;
			folk.beamTravel = 0;
			folk.beamHit = false;
			folk.atk = .2;
			folk.atkCd = 1.05;
			hear(land, "push");
		} else if (ranged) {
			const horizontal = Math.abs(adx) >= Math.abs(ady);
			const side = horizontal ? Math.abs(ady) : Math.abs(adx);
			const along = horizontal ? Math.abs(adx) : Math.abs(ady);
			const reach = folk.cast === "yellow" ? 5.4 : 4.2;
			const aligned = side < .62;
			const inReach = along > .85 && along < reach;
			if (!(aligned && inReach) || folk.firing > 0 || folk.ball > 0) {
				mx = Math.sign(adx) || 0;
				my = Math.sign(ady) || 0;
				if (!aligned) {
					if (horizontal) mx *= .4;
					else my *= .4;
				}
				if (folk.firing > 0 || folk.ball > 0) {
					mx = 0;
					my = 0;
				}
			} else if (folk.atkCd <= 0) {
				folk.face = horizontal ? adx < 0 ? 1 : 2 : ady < 0 ? 3 : 0;
				if (folk.cast === "yellow") {
					if (folk.arm !== "plasma") folk.art = "ki";
					launchFolkBall(folk, .08, land, cols, rows, folk.arm === "plasma" ? "" : "ki");
					folk.atk = .28;
					folk.atkCd = 1.05;
				} else {
					folk.art = "ki";
					folk.firing = .52;
					folk.beamLen = Math.min(.46, (along + 1.35) / Math.max(cols, rows));
					folk.beamTravel = 0;
					folk.beamHit = false;
					folk.beamDmg = .085;
					folk.atk = .42;
					folk.atkCd = 1.15;
					hear(land, "ki-beam");
				}
			}
		} else if (distTiles > 1.05) {
			mx = ux;
			my = uy;
		} else if (folk.atkCd <= 0) {
			folk.face = Math.abs(adx) > Math.abs(ady) ? adx < 0 ? 1 : 2 : ady < 0 ? 3 : 0;
			if (mind && folk.role !== "farmer" && folk.cast !== "yellow" && folk.cast !== "blue") {
				folk.atk = .34;
				folk.atkCd = 1.05;
				const px = Math.min(.98, Math.max(.02, land.x + dx / dist * .08));
				const py = Math.min(.98, Math.max(.02, land.y + dy / dist * .08));
				if (!solid(land, px, py)) {
					land.x = px;
					land.y = py;
				}
				nick(land, .045);
			} else {
				folk.atk = .32;
				folk.atkCd = .72;
				nick(land, .055);
			}
		}
		if (mx === 0 && my === 0) {
			if (folk.ai === "fight" && folk.firing <= 0 && folk.ball <= 0) folk.face = Math.abs(adx) > Math.abs(ady) ? adx < 0 ? 1 : 2 : ady < 0 ? 3 : 0;
			continue;
		}
		const speed = (folk.ai === "flee" ? 2.4 : ranged ? 2.15 : 2.35) * dt;
		const nx = folk.x + mx * speed / cols;
		const ny = folk.y + my * speed / rows;
		let moved = false;
		if (!solid(land, nx, ny)) {
			folk.x = nx;
			folk.y = ny;
			moved = true;
		} else if (!solid(land, nx, folk.y)) {
			folk.x = nx;
			moved = true;
		} else if (!solid(land, folk.x, ny)) {
			folk.y = ny;
			moved = true;
		} else {
			const sx = folk.x - my * speed / cols;
			const sy = folk.y + mx * speed / rows;
			if (!solid(land, sx, sy)) {
				folk.x = sx;
				folk.y = sy;
				moved = true;
			}
		}
		if (moved) {
			folk.gait = true;
			folk.step += dt;
			stampSand(land, folk.x, folk.y, folk.face, folk.id, false);
			if (Math.abs(mx) > Math.abs(my)) folk.face = mx < 0 ? 1 : 2;
			else if (my) folk.face = my < 0 ? 3 : 0;
		}
	}
	for (const folk of folks) {
		if (!folk.ride || folk.hp <= 0) continue;
		const mount = folks.find((other) => other.id === folk.ride && other.hp > 0);
		if (!mount) continue;
		folk.x = mount.x;
		folk.y = mount.y;
		folk.face = mount.face;
		folk.step = mount.step;
	}
	arkShock(land, dt);
	let kept = 0;
	for (let i = 0; i < folks.length; i++) {
		const folk = folks[i];
		if (folk.hp > 0 || folk.numT > 0 || (folk.camp === "vant" && !folk.boss && land.war && !land.warFlee)) folks[kept++] = folk;
	}
	folks.length = kept;
	if (land.warFlee && !folks.some((folk) => (folk.camp === "vant" || folk.camp === "siege") && folk.hp > 0)) {
		land.warFlee = false;
		folkKey = "";
	}
	flushDefenders(land, dt);
	noticeGod(land);
}
var godGreeted = false;
function noticeGod(land) {
	if (godGreeted || land.godLine) return;
	if (land.dropping || land.med > 0 || land.rite) return;
	if (land.veilPhase && land.veilPhase !== "in") return;
	if ((land.veil || 0) > 0.4) return;
	const { cols, rows } = metrics(land.zone);
	for (const folk of folks) {
		if (folk.role !== "god" || folk.hp <= 0 || folk.camp === "siege") continue;
		const dist = Math.hypot((folk.x - land.x) * cols, (folk.y - land.y) * rows);
		if (dist > 8.5) continue;
		godGreeted = true;
		land.godLine = "You… you seem familiar…";
		folk.say = GOD_GREET[Math.abs(kinHash(folk.id)) % 3];
		folk.sayT = 4.2;
		folk.sayCd = 6;
		return;
	}
}
function hear(land, name) {
	if (!land || land.preview || !name) return;
	if (!land.cues) land.cues = [];
	land.cues.push(name);
}
export function beginLevelUp(land) {
	if (!land || !land.on || land.levelUp) return false;
	land.levelSaved = land.energy || 0;
	land.levelUp = 0.001;
	land.levelT = 0;
	land.levelPhase = "charge";
	land.levelDone = false;
	land.levelBits = null;
	land.levelPip2 = 0;
	land.levelPip3 = 0;
	land.powering = true;
	land.powerStill = true;
	land.posing = false;
	land.charging = false;
	land.firing = 0;
	land.shot = 0;
	land.boltArmed = false;
	land.jab = 0;
	land.energy = 0;
	land.energyFilled = false;
	land.stance = 0;
	land.shock = 0;
	land.quake = 0;
	hear(land, "charge1");
	return true;
}
function seedLevelBits() {
	const bits = [];
	for (let i = 0; i < 52; i++) {
		const a = Math.random() * Math.PI * 2;
		const streak = i < 18;
		const sp = 36 + Math.random() * 150;
		const bit = {
			ox: Math.cos(a) * (6 + Math.random() * 16),
			oy: Math.sin(a) * (5 + Math.random() * 12) - 8,
			vx: Math.cos(a) * sp * (streak ? 0.22 : 0.62),
			vy: -70 - Math.random() * (streak ? 210 : 120),
			life: 0.8 + Math.random() * 0.75,
			max: 0,
			streak,
			w: Math.random()
		};
		bit.max = bit.life;
		bits.push(bit);
	}
	return bits;
}
export function stepLevelUp(land, dt) {
	if (!land || !(land.levelUp > 0)) return false;
	const step = Math.min(0.05, Math.max(0, dt || 0));
	land.clock = (land.clock || 0) + step;
	land.levelT = (land.levelT || 0) + step;
	const t = land.levelT;
	const charge = 1.55;
	const total = 3.6;
	if (t < charge) {
		land.levelPhase = "charge";
		land.powering = true;
		land.powerStill = true;
		land.posing = false;
		land.stance = 0;
		land.shock = 0;
		land.energy = Math.min(1, t / charge);
		if (!land.levelPip2 && t >= charge * 0.42) {
			land.levelPip2 = 1;
			hear(land, "charge2");
		}
		if (!land.levelPip3 && t >= charge * 0.78) {
			land.levelPip3 = 1;
			hear(land, "charge3");
		}
	} else if (t < total) {
		if (land.levelPhase !== "burst") {
			land.levelPhase = "burst";
			land.powering = false;
			land.powerStill = false;
			land.energy = 1;
			land.energyFilled = true;
			land.stance = 1.2;
			land.shock = 0;
			land.quake = 0;
			land.levelBits = seedLevelBits();
			hear(land, "level-up");
		}
		land.levelU = (t - charge) / (total - charge);
		const bits = land.levelBits;
		if (bits) {
			for (const bit of bits) {
				bit.ox += bit.vx * step;
				bit.oy += bit.vy * step;
				bit.vx *= 0.985;
				bit.life -= step;
			}
		}
	} else {
		land.levelUp = 0;
		land.levelT = 0;
		land.levelPhase = "";
		land.levelU = 0;
		land.powering = false;
		land.powerStill = false;
		land.stance = 0;
		land.energy = land.levelSaved || 0;
		land.energyFilled = (land.energy || 0) >= 0.999;
		land.levelBits = null;
		land.shock = 0;
		land.levelDone = true;
	}
	return true;
}
function spendEnergy(land, amount) {
	if (!land || !(amount > 0)) return;
	land.energy = Math.max(0, (land.energy || 0) - amount);
}
function castLightning(land, charged, power) {
	const { cols } = metrics(land.zone);
	const rank = artRank(land);
	const tiles = (charged ? 11 : 8) + (rank.range - 1) * 3;
	land.fireBeam = false;
	land.iceBeam = false;
	land.pushTap = false;
	land.boltArmed = false;
	land.boltWind = 0;
	land.boltFlurry = false;
	land.firing = 0.36;
	land.beamLen = tiles / Math.max(1, cols);
	land.beamTravel = 1;
	const punch = charged ? 52 * (1 + (power || 0) * 0.45) : 40;
	land.hitDmg = Math.round(punch * rank.dmg);
	land.swing += 1;
	hear(land, "lightning");
}
function stepBoltAura(land, dt) {
	land.boltZap = (land.boltZap || 0) + dt;
	if (land.boltZap < 0.34) return;
	land.boltZap = 0;
	land.boltAuraN = (land.boltAuraN || 0) + 1;
	if (land.boltAuraN > 4) return;
	land.swing += 1;
	const { cols, rows } = metrics(land.zone);
	for (const folk of folks) {
		if (!folk || folk.hp <= 0) continue;
		const dist = Math.hypot((folk.x - land.x) * cols, (folk.y - land.y) * rows);
		if (dist > 3) continue;
		hurtFolk(folk, land, Math.max(1, Math.round(8 * oneMul(land, 1))));
	}
	blastPods(land, 3, Math.max(1, Math.round(8 * oneMul(land, 1))));
}
function beginBoltFlurry(land, holding) {
	const rank = artRank(land);
	const { cols } = metrics(land.zone);
	land.boltArmed = false;
	land.boltWind = 0;
	land.boltZap = 0;
	land.boltTick = 0;
	land.boltFlurry = true;
	land.boltGrace = holding ? 0 : 0.42;
	land.charging = true;
	land.attackT = 1.37;
	land.fireBeam = false;
	land.iceBeam = false;
	land.pushTap = false;
	land.firing = holding ? 0.34 : 0.42;
	land.beamLen = (13 + (rank.range - 1) * 3) / Math.max(1, cols);
	land.beamTravel = 1;
	land.hitDmg = Math.round(16 * rank.dmg);
	land.swing += 1;
	spendEnergy(land, 0.08);
	hear(land, "lightning");
}
function flightKick(land) {
	if (!land || land.gear !== "fly" || land.pose === "hover" || land.dropping) return null;
	const ax = land.ax || 0;
	const ay = land.ay || 0;
	const sp = Math.hypot(ax, ay);
	if (sp < 0.16) return null;
	const pace = (land.sonic ? 10.65 * (1 + (land.boost || 0)) : 7.1) * oneMul(land, 0);
	const { cols, rows } = metrics(land.zone);
	const speed = pace * Math.min(1, sp);
	return { vx: ax * pace / cols, vy: -ay * pace / rows, mul: 1 + speed / 12 };
}
function applyFlight(land) {
	const owns = land.ball > 0 && land.ballSwing === land.swing;
	const kick = flightKick(land);
	if (kick) {
		land.hitDmg = Math.max(1, Math.round((land.hitDmg || 0) * kick.mul));
		if (owns) {
			land.bvx = (land.bvx || 0) + kick.vx;
			land.bvy = (land.bvy || 0) + kick.vy;
		}
		if (land.firing > 0) land.beamLen = (land.beamLen || 0) + Math.hypot(kick.vx, kick.vy) * 0.28;
	}
	if (owns) land.ballDmg = land.hitDmg;
}
function archiveBall(land) {
	if (!(land.ball > 0)) return;
	if (!land.orbs) land.orbs = [];
	land.orbs.push({ kind: land.ballKind, x: land.bx, y: land.by, vx: land.bvx, vy: land.bvy, life: land.ball, dmg: land.ballDmg || land.hitDmg, swing: land.ballSwing || land.swing });
	if (land.orbs.length > 14) land.orbs.shift();
	land.ball = 0;
}
function kiShotImg(face) {
	if (face === 0 && ready(releaseDown)) return releaseDown;
	if (face === 3 && ready(releaseUp)) return releaseUp;
	if (face === 1 && ready(releaseLeft)) return releaseLeft;
	if (ready(releaseSide)) return releaseSide;
	return null;
}
function fireTapImg(face) {
	if (face === 0 && ready(fireTapDown)) return fireTapDown;
	if (face === 3 && ready(fireTapUp)) return fireTapUp;
	if (face === 1 && ready(fireTapLeft)) return fireTapLeft;
	if (ready(fireTapSide)) return fireTapSide;
	return null;
}
function iceTapImg(face) {
	if (face === 0 && ready(iceTapDown)) return iceTapDown;
	if (face === 3 && ready(iceTapUp)) return iceTapUp;
	if (face === 1 && ready(iceTapLeft)) return iceTapLeft;
	if (ready(iceTapSide)) return iceTapSide;
	return null;
}
function launchBall(land, kind) {
	archiveBall(land);
	const speed = .72;
	let vx = 0;
	let vy = 0;
	if (land.face === 1) vx = -.72;
	else if (land.face === 2) vx = speed;
	else if (land.face === 3) vy = -.72;
	else vy = speed;
	const reachX = CHAR * .42;
	const handY = CHAR * .8;
	let planted = false;
	const shotKind = kind === "fire" ? "fire" : kind === "ice" ? "ice" : "ki";
	{
		const posed = shotKind === "ice" ? iceTapImg(land.face) : shotKind === "fire" ? fireTapImg(land.face) : kiShotImg(land.face);
		const src = posed || (ready(shotPose) ? shotPose : null);
		if (src) {
			const img = stageOne(src);
			if (bitmapSize(img)) {
				const { cols, rows } = metrics(land.zone);
				const aw = cols * TILE;
				const ah = rows * TILE;
				const height = 768 * CHAR * 1.26;
				const bodyW = spanOf(img, height);
				const flip = !posed && land.face === 1;
				const [hx, hy] = (shotKind === "ice" ? iceHand : fireHand)(img, land.face, land.x * aw, land.y * ah, bodyW, height, flip);
				const ang = heading(land.face);
				const nudge = height * (shotKind === "ice" ? 0.16 : 0.12);
				land.bx = (hx + Math.cos(ang) * nudge) / aw;
				land.by = (hy + Math.sin(ang) * nudge) / ah;
				planted = true;
			}
		}
	}
	if (!planted) {
		if (land.face === 1) {
			land.bx = land.x - reachX;
			land.by = land.y - handY;
		} else if (land.face === 2) {
			land.bx = land.x + reachX;
			land.by = land.y - handY;
		} else if (land.face === 3) {
			land.bx = land.x - CHAR * .12;
			land.by = land.y - CHAR * .86;
		} else {
			land.bx = land.x - CHAR * .16;
			land.by = land.y - CHAR * .78;
		}
	}
	land.ballKind = kind === "fire" ? "fire" : kind === "ice" ? "ice" : "ki";
	const pace = land.ballKind === "fire" ? .8 : land.ballKind === "ice" ? 2.2 : 1;
	land.bvx = vx * pace;
	land.bvy = vy * pace;
	land.ball = land.ballKind === "fire" ? .7 : land.ballKind === "ice" ? .42 : 1.15;
	land.shot = 0;
	land.swing += 1;
	land.ballSwing = land.swing;
	land.ballDmg = land.hitDmg;
}
function stepShock(land, dt) {
	land.shock += dt;
	const dur = .95;
	if (land.rite) {
		if (land.shock > dur + .04) land.shock = 0;
		return;
	}
	const t = Math.min(1, land.shock / dur);
	const drawn = 0.35 + t * 7.4;
	const radius = drawn * 0.7;
	const { cols, rows } = metrics(land.zone);
	const push = (land.art || "push") === "push";
	const art = land.art || "push";
	const amount = (art === "fire" ? 22 : push ? 18 : 64) * oneMul(land, 1);
	const hitId = land.swing;
	for (const folk of folks) {
		if (folk.hp <= 0 || folk.shockHit === hitId) continue;
		const dx = (folk.x - land.x) * cols;
		const dy = (folk.y - land.y) * rows;
		const dist = Math.hypot(dx, dy) || .001;
		if (dist > radius) continue;
		folk.shockHit = hitId;
		hurtFolk(folk, land, amount);
		if (art === "fire") igniteFolk(folk, 6, land);
		const tiles = push ? 4.2 : 2.4;
		folk.kx = dx / dist * (tiles / cols * 2.6 + 0.18);
		folk.ky = dy / dist * (tiles / rows * 2.6 + 0.18);
	}
	for (const p of props) {
		if (p.hp <= 0 || p.hpNow <= 0 || p.shockHit === hitId) continue;
		const cx = (p.c + p.cw / 2) / cols;
		const cy = (p.r + p.ch / 2) / rows;
		const dx = (cx - land.x) * cols;
		const dy = (cy - land.y) * rows;
		const dist = Math.hypot(dx, dy) || .001;
		if (dist > radius) continue;
		p.shockHit = hitId;
		hurtProp(land, p, amount);
		if (art === "fire") igniteProp(p, land.kit);
	}
	blastPods(land, radius, amount);
	if (land.shock > dur + .04) land.shock = 0;
}
function startPunch(land) {
	land.kick = 0;
	land.lungeLeft = 0;
	land.jabDur = 0.22;
	land.jab = 0.22;
	land.guard = 0;
	land.hitDmg = Math.max(1, Math.round((9 + Math.floor(Math.random() * 6)) * oneMul(land, 4)));
	land.swing += 1;
}
function startKick(land) {
	land.kick = 1;
	land.lungeLeft = 0.58;
	land.jabDur = 0.32;
	land.jab = 0.32;
	land.guard = 0;
	land.hitDmg = Math.max(1, Math.round((16 + Math.floor(Math.random() * 7)) * oneMul(land, 4)));
	land.swing += 1;
}
function stepLunge(land, dt) {
	if (!(land.lungeLeft > 0)) return;
	const { cols, rows } = metrics(land.zone);
	const step = Math.min(land.lungeLeft, dt * 6.2);
	land.lungeLeft -= step;
	const dc = land.face === 1 ? -1 : land.face === 2 ? 1 : 0;
	const dr = land.face === 0 ? 1 : land.face === 3 ? -1 : 0;
	const nx = land.x + dc * step / cols;
	const ny = land.y + dr * step / rows;
	const flying = land.gear === "fly" || land.skim;
	if (openWalk(land, nx, ny, flying)) {
		land.x = nx;
		land.y = ny;
	} else if (dc && openWalk(land, nx, land.y, flying)) land.x = nx;
	else if (dr && openWalk(land, land.x, ny, flying)) land.y = ny;
	else land.lungeLeft = 0;
	land.x = Math.min(0.999, Math.max(0.0008, land.x));
	land.y = Math.min(0.999, Math.max(0.0008, land.y));
}
function tapArt(land) {
	land.strike = false;
	land.stance = 0;
	land.attackT = 0;
	land.charging = false;
	archiveBall(land);
	const art = land.art || "push";
	const rank = artRank(land);
	if (art === "push") {
		land.fireBeam = false;
		land.iceBeam = false;
		land.firing = .24;
		land.beamLen = .045 * rank.range;
		land.hitDmg = Math.round(4 * rank.dmg);
		land.pushTap = true;
		land.beamTravel = 0;
		land.swing += 1;
		hear(land, "push");
	} else if (art === "fire") {
		land.firing = 0;
		land.fireBeam = false;
		land.iceBeam = false;
		land.pushTap = false;
		land.hitDmg = Math.round(7 * rank.dmg);
		launchBall(land, "fire");
		land.shot = 0.36;
		land.ball *= rank.range;
		hear(land, "fire");
	} else if (art === "ice") {
		land.firing = 0;
		land.fireBeam = false;
		land.iceBeam = false;
		land.pushTap = false;
		land.hitDmg = Math.round(7 * rank.dmg);
		launchBall(land, "ice");
		land.shot = 0.36;
		land.ball *= rank.range;
		hear(land, "ice");
	} else if (art === "lightning") {
		castLightning(land, false, 0);
	} else {
		land.firing = 0;
		land.fireBeam = false;
		land.iceBeam = false;
		land.pushTap = false;
		land.hitDmg = Math.round(dmg() * rank.dmg);
		launchBall(land);
		land.ball *= rank.range;
		hear(land, "ki");
	}
	applyFlight(land);
}
function holster(land, keepCharge) {
	land.firing = 0;
	land.fireBeam = false;
	land.iceBeam = false;
	land.boltArmed = false;
	land.boltWind = 0;
	land.boltFlurry = false;
	land.boltZap = 0;
	if (keepCharge) return;
	land.powering = false;
	land.powerStill = false;
	land.powerHeld = 0;
	land.charge = 0;
	land.charging = false;
	land.orbs = [];
}
export function stepLand(land, ax, ay, melee, energy, dt, attack) {
	if (!land.on) {
		holster(land, false);
		land.strike = false;
		land.attackT = 0;
		land.meleeT = 0;
		land.winding = false;
		return;
	}
	land.stepDt = dt;
	land.clock += dt;
	land.kiWard = false;
	land.flightGlow = "";
	stepHelium(land, dt);
	stepWrecks(land, dt);
	tickRuins(land.year || 0);
	ensureProps(land);
	for (const prop of props) {
		if (prop.hurt > 0) prop.hurt = Math.max(0, prop.hurt - dt);
		if (prop.numT > 0) prop.numT = Math.max(0, prop.numT - dt);
		if (builtOfStone(prop, land.kit)) prop.burn = 0;
		else if (prop.burn > 0) prop.burn = Math.max(0, prop.burn - dt);
	}
	mendAtSpire(land, dt);
	if (land.downed) {
		land.posing = false;
		holster(land, false);
		land.attackT = 0;
		land.meleeT = 0;
		land.winding = false;
		land.dropping = false;
		land.hp = 0;
		stepFolks(land, dt);
		return;
	}
	if (land.shockCd > 0) land.shockCd = Math.max(0, land.shockCd - dt);
	if (land.quake > 0) land.quake = Math.max(0, land.quake - dt);
	if ((land.jolt || 0) > 0) land.jolt = Math.max(0, land.jolt - dt * 5.5);
	if (land.shock > 0) stepShock(land, dt);
	if (land.intro === "alert") {
		land.posing = true;
		holster(land, false);
		land.attackT = 0;
		land.meleeT = 0;
		land.winding = false;
		stepFolks(land, dt);
		return;
	}
	if (land.med > 0 && land.rite !== "charge" && land.rite !== "burst") {
		if (land.intro === "years" && land.med >= 3.05) land.med = 3.1;
		else land.med += dt;
	}
	if (land.rite === "wait" && land.med >= 4.95) {
		land.med = 5.2;
		land.rite = "ring";
		land.riteT = 0;
		land.posing = true;
		hear(land, "hum");
		if (land.riteArt) {
			land.art = land.riteArt;
			heroArt = land.riteArt;
		}
	}
	if (land.rite === "ring" || land.rite === "charge" || land.rite === "burst") {
		land.riteT += dt;
		if (land.rite === "ring") {
			land.med = 5.2;
			land.posing = true;
			land.powering = false;
			if (land.riteT >= 2.7) {
				land.rite = "charge";
				land.riteT = 0;
				land.med = 0;
				land.posing = false;
				land.powering = true;
				land.powerStill = true;
				land.energy = 0;
				land.energyFilled = false;
				hear(land, "hum-off");
			}
		} else if (land.rite === "charge") {
			land.med = 0;
			land.posing = false;
			land.powering = true;
			land.powerStill = true;
			land.energy = Math.min(1, land.riteT / 3);
			if (land.riteT >= 3) {
				land.rite = "burst";
				land.riteT = 0;
				land.powering = false;
				land.powerStill = false;
				land.energy = 1;
				land.energyFilled = true;
				land.stance = 1.3;
				land.shock = .001;
				land.swing += 1;
			}
		} else if (land.riteT >= 1.2) {
			land.rite = "";
			land.riteT = 0;
			land.stance = 0;
			land.posing = false;
			land.med = 0;
			land.powering = false;
			land.powerStill = false;
			land.shock = 0;
			land.riteClear = true;
		}
		holster(land, land.rite === "charge");
		stepFolks(land, dt);
		return;
	}
	if (land.veilPhase) {
		const fast = land.veilFast !== false;
		if (land.veilPhase === "out") {
			land.veil = Math.min(1, (land.veil || 0) + dt * (fast ? 9 : 4.8));
			if (land.veil >= 1 && land.veilGo) {
				enter(land, land.veilGo.zone, land.veilGo.x, land.veilGo.y);
				land.door = land.veilGo.door;
				land.veilGo = null;
				if (fast) land.veilPhase = "in";
				else {
					land.veilPhase = "hold";
					land.veilHold = 0.12;
				}
			}
		} else if (land.veilPhase === "hold") {
			land.veil = 1;
			land.veilHold = (land.veilHold || 0) - dt;
			if (land.veilHold <= 0) land.veilPhase = "in";
		} else {
			land.veil = Math.max(0, (land.veil || 0) - dt * (fast ? 6 : 3.6));
			if (land.veil <= 0) {
				land.veil = 0;
				land.veilPhase = "";
			}
		}
		land.meleeT = 0;
		land.winding = false;
		holster(land, false);
		stepFolks(land, dt);
		return;
	}
	if (land.med > 0) {
		land.meleeT = 0;
		land.winding = false;
		holster(land, false);
		stepFolks(land, dt);
		return;
	}
	land.kiWard = (land.energy || 0) > 0.012 && !!energy && (land.art || "push") === "ki" && land.gear === "fly" && land.pose !== "hover" && !land.dropping;
	stepFolks(land, dt);
	if (land.jab > 0) {
		if (land.kick) stepLunge(land, dt);
		land.jab = Math.max(0, land.jab - dt);
		if (land.jab === 0) {
			land.guard = 3;
			land.kick = 0;
			land.lungeLeft = 0;
		}
	} else if (land.guard > 0) land.guard = Math.max(0, land.guard - dt);
	if (land.firing > 0) {
		const channel = !!(land.boltFlurry && (land.art || "") === "lightning");
		if (!channel) land.firing = Math.max(0, land.firing - dt);
		land.beamTravel = Math.min(1, land.beamTravel + dt * (land.fireBeam ? 2.6 : 1.7));
		if (land.fireBeam && (land.art || "") === "fire") {
			land.flameTick = (land.flameTick || 0) + dt;
			if (land.flameTick >= 0.18) {
				land.flameTick = 0;
				land.swing += 1;
			}
		}
		if (land.boltFlurry && (channel || land.firing > 0)) {
			land.boltTick = (land.boltTick || 0) + dt;
			if (land.boltTick >= 0.22) {
				land.boltTick = 0;
				land.swing += 1;
			}
		}
		if (!channel && land.firing === 0) {
			land.fireBeam = false;
			land.iceBeam = false;
			land.boltFlurry = false;
		}
	}
	if (land.shot > 0) land.shot = Math.max(0, land.shot - dt);
	if (land.ball > 0) {
		land.ball -= dt;
		land.bx += land.bvx * dt;
		land.by += land.bvy * dt;
		if (land.ball <= 0 || land.bx < -.02 || land.bx > 1.02 || land.by < -.02 || land.by > 1.02) land.ball = 0;
	}
	if (land.orbs && land.orbs.length) {
		for (let i = land.orbs.length - 1; i >= 0; i--) {
			const orb = land.orbs[i];
			orb.life -= dt;
			orb.x += orb.vx * dt;
			orb.y += orb.vy * dt;
			if (orb.life <= 0 || orb.x < -.02 || orb.x > 1.02 || orb.y < -.02 || orb.y > 1.02) land.orbs.splice(i, 1);
		}
	}
	let moving = false;
	if ((land.art || "") !== "lightning" && (land.boltArmed || land.boltFlurry)) {
		land.boltArmed = false;
		land.boltWind = 0;
		land.boltZap = 0;
		land.boltFlurry = false;
		land.charging = false;
	}
	land.ax = ax;
	land.ay = ay;
	const aloft = land.gear === "fly" || land.pose === "hover" || land.skim;
	if (!aloft) {
		const dry = pullDry(land, land.x, land.y);
		if (dry) {
			land.x = dry.x;
			land.y = dry.y;
			land.skim = false;
		}
	}
	if (Math.hypot(ax, ay) <= .16 && (melee || energy || land.jab > 0 || land.firing > 0 || land.charging)) aimMark(land);
	if (land.dropping) {
		if (!land.dropWait && (land.dropT || 0) < DROP_FALL) land.face = 0;
		if (!land.dropWait) {
			land.dropT += dt;
			if (land.dropT >= DROP_END) land.dropping = false;
		}
	} else if (land.gear === "fly" && land.pose !== "hover") {
		if (attack) {
			if (!land.airTap && land.jab <= 0) {
				land.airTap = true;
				tapArt(land);
			}
		} else land.airTap = false;
		if (melee) {
			if (!land.airPunch && land.jab <= 0) {
				land.airPunch = true;
				startPunch(land);
			}
		} else land.airPunch = false;
		land.attackT = 0;
		land.charging = false;
		land.meleeT = 0;
		land.winding = false;
		if (energy && land.jab <= 0 && land.firing <= 0 && land.stance <= 0 && (land.energy || 0) > 0.012) {
			land.strike = false;
			land.charge = Math.min(12, land.charge + dt);
			if (land.charge >= TAP) {
				land.powering = true;
				land.powerHeld = (land.powerHeld || 0) + dt;
			}
			land.powerStill = false;
		} else if (land.charge > 0) {
			land.powering = false;
			land.powerStill = false;
			land.powerHeld = 0;
			land.charge = 0;
			land.energyFilled = false;
		}
		moving = true;
	} else if ((land.art || "") === "lightning" && land.jab <= 0 && (land.stance || 0) <= 0 && (land.boltArmed || land.boltFlurry || attack || (land.attackT || 0) > 0)) {
		moving = false;
		if (Math.hypot(ax, ay) > 0.2) {
			if (Math.abs(ax) > Math.abs(ay)) land.face = ax < 0 ? 1 : 2;
			else land.face = ay > 0 ? 3 : 0;
			if (Math.abs(ax) > 0.12) land.side = ax < 0 ? -1 : 1;
		}
		if (land.boltFlurry) {
			const juice = (land.energy || 0) > 0.012;
			if (attack && juice) {
				land.boltGrace = 0;
				land.firing = 0.34;
				land.charging = true;
				land.attackT = 1.37;
				spendEnergy(land, dt * 0.5);
				if ((land.energy || 0) <= 0.012) {
					land.energy = 0;
					land.boltGrace = 0.06;
				}
			} else if ((land.boltGrace || 0) > 0) {
				land.boltGrace = Math.max(0, land.boltGrace - dt);
				land.firing = 0.28;
				land.charging = true;
				land.attackT = 1.37;
			} else {
				land.firing = 0;
				land.boltFlurry = false;
				land.charging = false;
				land.attackT = 0;
			}
		} else if (!land.boltArmed) {
			if (attack) {
				land.attackT = (land.attackT || 0) + dt;
				if (land.attackT >= 0.14) {
					land.boltArmed = true;
					land.boltWind = 0;
					land.boltZap = 0;
					land.boltAuraN = 0;
					land.charging = true;
					land.attackT = 0;
					hear(land, "lightning");
				}
			} else if ((land.attackT || 0) > 0) {
				land.attackT = 0;
				land.charging = false;
				castLightning(land, false, 0);
			}
		}
		if (land.boltArmed) {
			land.charging = true;
			land.boltWind = Math.min(1, (land.boltWind || 0) + dt);
			land.attackT = 0.14 + land.boltWind * (1.37 - 0.14);
			stepBoltAura(land, dt);
			if ((land.boltWind || 0) >= 1) beginBoltFlurry(land, !!attack);
		}
	} else if ((land.firing > 0 || land.shot > 0) && !attack && !(land.attackT > 0)) moving = false;
	else if (attack && land.jab <= 0 && (land.stance <= 0 || (land.art || "push") === "fire")) {
		land.strike = false;
		land.stance = 0;
		land.attackT = (land.attackT || 0) + dt;
		land.charging = (land.attackT || 0) >= .12;
		land.pushTap = false;
		moving = false;
	} else if ((land.attackT || 0) > 0) {
		const held = land.attackT;
		land.attackT = 0;
		land.charging = false;
		land.strike = false;
		const art = land.art || "push";
		const rank = artRank(land);
		const charged = held >= .32;
		const power = Math.max(0, Math.min(1, (held - .32) / 1.05));
		archiveBall(land);
		if (art === "push") {
			land.fireBeam = false;
			land.iceBeam = false;
			land.firing = charged ? .42 : .24;
			land.beamLen = (charged ? .06 + power * .16 : .045) * rank.range;
			land.hitDmg = Math.round((charged ? 8 + power * 22 : 4) * rank.dmg);
			land.pushTap = !charged;
			land.beamTravel = 0;
			land.swing += 1;
			if (charged) spendEnergy(land, 0.045);
			hear(land, charged ? "push-heavy" : "push");
		} else if (art === "fire" && charged) {
			land.pushTap = false;
			land.fireBeam = true;
			land.iceBeam = false;
			land.firing = 1.65;
			const energy = Math.max(0, Math.min(1, land.energy || 0));
			land.flameMul = 0.22 + 0.78 * energy * power;
			land.beamLen = 0.51 * land.flameMul;
			land.hitDmg = Math.round((12 + power * 16) * rank.dmg);
			land.beamTravel = 0.12;
			land.swing += 1;
			land.flameMark = land.swing;
			land.flameTick = 0;
			spendEnergy(land, 0.07);
			hear(land, "flame");
		} else if (art === "fire") {
			land.firing = 0;
			land.fireBeam = false;
			land.iceBeam = false;
			land.pushTap = false;
			land.hitDmg = Math.round(7 * rank.dmg);
			launchBall(land, "fire");
			land.shot = 0.36;
			land.ball *= rank.range;
			hear(land, "fire");
		} else if (art === "ice" && charged) {
			land.fireBeam = false;
			land.iceBeam = true;
			land.pushTap = false;
			land.firing = .48;
			land.beamLen = (.62 + power * .45) * Math.max(1.6, rank.range);
			land.hitDmg = Math.round((10 + power * 18) * rank.dmg);
			land.beamTravel = .86;
			land.swing += 1;
			spendEnergy(land, 0.05);
			hear(land, "ice-beam");
		} else if (art === "ice") {
			land.firing = 0;
			land.fireBeam = false;
			land.iceBeam = false;
			land.pushTap = false;
			land.hitDmg = Math.round(7 * rank.dmg);
			launchBall(land, "ice");
			land.ball *= rank.range;
			hear(land, "ice");
		} else if (art === "lightning") {
			castLightning(land, charged, power);
		} else if (charged) {
			land.fireBeam = false;
			land.iceBeam = false;
			land.pushTap = false;
			land.firing = .5;
			land.beamLen = (.14 + power * .12) * rank.range;
			land.hitDmg = Math.round(dmg() * rank.dmg * (1 + power));
			land.beamTravel = 0;
			land.swing += 1;
			spendEnergy(land, 0.06);
			hear(land, "ki-beam");
		} else {
			land.firing = 0;
			land.fireBeam = false;
			land.hitDmg = Math.round(dmg() * rank.dmg);
			land.pushTap = false;
			launchBall(land);
			land.ball *= rank.range;
			hear(land, "ki");
		}
		applyFlight(land);
		moving = false;
	} else if (land.strike && !land.powering && land.stance <= 0 && land.jab <= 0) {
		land.strike = false;
		const art = land.art || "push";
		const rank = artRank(land);
		archiveBall(land);
		if (art === "push") {
			land.fireBeam = false;
			land.iceBeam = false;
			land.firing = .26;
			land.beamLen = .05 * rank.range;
			land.hitDmg = Math.round(4 * rank.dmg);
			land.pushTap = true;
			land.beamTravel = 0;
			land.swing += 1;
			hear(land, "push");
		} else if (art === "fire") {
			land.firing = 0;
			land.fireBeam = false;
			land.iceBeam = false;
			land.hitDmg = Math.round(7 * rank.dmg);
			land.pushTap = false;
			launchBall(land, "fire");
			land.shot = 0.36;
			land.ball *= rank.range;
			hear(land, "fire");
		} else if (art === "ice") {
			land.firing = 0;
			land.fireBeam = false;
			land.iceBeam = false;
			land.hitDmg = Math.round(7 * rank.dmg);
			land.pushTap = false;
			launchBall(land, "ice");
			land.ball *= rank.range;
			hear(land, "ice");
		} else if (art === "lightning") {
			castLightning(land, false, 0);
		} else {
			land.firing = 0;
			land.fireBeam = false;
			land.hitDmg = Math.round(dmg() * rank.dmg);
			land.pushTap = false;
			launchBall(land);
			land.ball *= rank.range;
			hear(land, "ki");
		}
		applyFlight(land);
		moving = false;
	} else if (energy && land.jab <= 0 && land.firing <= 0 && land.stance <= 0) {
		land.strike = false;
		land.charge = Math.min(12, land.charge + dt);
		if (land.charge >= TAP) {
			const still = Math.hypot(ax, ay) <= .16;
			land.powering = true;
			land.powerStill = still;
			if (still) {
				land.powerHeld = (land.powerHeld || 0) + dt;
				const before = land.energy || 0;
				const t0 = land.powerHeld - dt;
				const gain = dt * (1 / 17.5 + (3 / 122.5) * (t0 + land.powerHeld) * 0.5) * oneMul(land, 2);
				land.energy = Math.min(1, before + gain);
				if (before < 1 && land.energy >= 1) land.energyFilled = true;
			}
		} else land.powerStill = false;
		moving = true;
	} else if (land.charge > 0) {
		land.strike = false;
		if (land.powering) {
			land.stance = 1.2;
			const full = (land.energy || 0) >= .999;
			const earned = !!land.energyFilled || (land.powerHeld || 0) >= 1.2;
			if (full && earned && (land.shockCd || 0) <= 0) {
				land.shock = .001;
				land.quake = .42;
				land.jolt = 1;
				land.shockCd = 3.4;
				land.swing += 1;
			}
			land.energyFilled = false;
			land.powering = false;
			land.powerStill = false;
			land.powerHeld = 0;
			land.charging = false;
			land.charge = 0;
		} else {
			land.charging = false;
			land.powerStill = false;
			land.charge = 0;
		}
	} else if (land.stance > 0) {
		land.stance = Math.max(0, land.stance - dt);
		if (Math.hypot(ax, ay) > .22) land.stance = 0;
	} else if (melee && land.jab <= 0) {
		land.meleeT = (land.meleeT || 0) + dt;
		land.winding = land.meleeT >= 0.1;
		if (Math.hypot(ax, ay) > 0.2) {
			if (Math.abs(ax) > Math.abs(ay)) land.face = ax < 0 ? 1 : 2;
			else land.face = ay > 0 ? 3 : 0;
			if (Math.abs(ax) > 0.12) land.side = ax < 0 ? -1 : 1;
		}
		moving = false;
	} else if ((land.meleeT || 0) > 0 && land.jab <= 0) {
		const held = land.meleeT;
		land.meleeT = 0;
		land.winding = false;
		if (held >= 0.32) startKick(land);
		else startPunch(land);
		moving = false;
	} else {
		moving = land.jab <= 0;
	}
	land.meleeHeld = melee;
	if (moving) {
		const sp = Math.hypot(ax, ay);
		const { cols, rows } = metrics(land.zone);
		if (sp > .16) {
			land.guard = 0;
			land.rush = Math.min(9, (land.rush || 0) + dt);
			const flightJuice = (land.energy || 0) > 0.012;
			const wantBoom = !!energy && land.jab <= 0 && land.firing <= 0 && land.stance <= 0 && !land.dropping;
			const wasSonic = !!land.sonic;
			const wasCruise = (land.flyTime || 0) >= 3;
			land.flyTime = (land.flyTime || 0) + dt;
			land.gear = "fly";
			land.pose = "fly";
			if (wantBoom) {
				land.burst = true;
				land.rush = Math.max(land.rush, 2);
				if (flightJuice) {
					const cap = (land.art || "") === "lightning" ? 0.7 : 0.3;
					if ((land.boost || 0) > cap) land.boost = Math.max(cap, land.boost - dt * 0.9);
					else land.boost = Math.min(cap, (land.boost || 0) + dt * (cap > 0.3 ? 2.4 : 0.2));
				} else {
					land.boost = 0;
					land.powering = false;
					land.kiWard = false;
					land.flightGlow = "";
				}
			} else {
				land.burst = false;
				land.boost = Math.max(0, (land.boost || 0) - dt * 0.75);
				land.flightGlow = "";
				land.kiWard = false;
			}
			land.sonic = wantBoom;
			if (!wasCruise && land.flyTime >= 3 && !land.sonic) {
				land.boom = .4;
				hear(land, "sonic-arm");
			}
			if (land.sonic && !wasSonic) {
				land.boom = Math.max(land.boom || 0, .55);
				land.cone = 2.6;
				hear(land, "sonic");
			}
			if (land.sonic) land.cone = Math.max(0, (land.cone || 0) - dt);
			else land.cone = 0;
			const cruise = land.flyTime >= 3 ? 7.1 * oneMul(land, 0) : 2.5;
			const pace = land.sonic ? 10.65 * (1 + (land.boost || 0)) * oneMul(land, 0) : cruise;
			const room = (x, y) => openWalk(land, x, y, true) && (land.sonic || !folkNear(land, x, y));
			const nx = land.x + ax * pace * dt / cols;
			const ny = land.y - ay * pace * dt / rows;
			if (room(nx, ny)) {
				land.x = nx;
				land.y = ny;
			} else if (room(nx, land.y)) land.x = nx;
			else if (room(land.x, ny)) land.y = ny;
			land.x = Math.min(0.999, Math.max(0.0008, land.x));
			land.y = Math.min(0.999, Math.max(0.0008, land.y));
			if (land.sonic) ramFolks(land);
			land.walkAnim = 0;
			land.skim = overWater(land, land.x, land.y);
			land.anim += dt;
			const stepEvery = land.sonic ? .08 : land.flyTime >= 3 ? .12 : .28;
			if (land.anim >= stepEvery) {
				land.anim = 0;
				land.step = (land.step + 1) % 4;
			}
			if (Math.abs(ax) > Math.abs(ay)) land.face = ax < 0 ? 1 : 2;
			else land.face = ay > 0 ? 3 : 0;
			if (Math.abs(ax) > .12) land.side = ax < 0 ? -1 : 1;
			door(land);
			if (land.sonic && flightJuice) {
				spendEnergy(land, dt * 0.07);
				if ((land.energy || 0) <= 0.012) {
					land.energy = 0;
					land.powering = false;
					land.kiWard = false;
					land.flightGlow = "";
					land.boost = 0;
				} else stepFlightAura(land, dt);
			} else if (land.sonic) {
				land.flightGlow = "";
				land.kiWard = false;
				land.boost = 0;
			}
		} else if (land.skim || overWater(land, land.x, land.y)) {
			land.skim = true;
			land.sonic = false;
			land.cone = 0;
			land.boost = 0;
			land.flyTime = 0;
			land.flightGlow = "";
			land.kiWard = false;
			land.gear = "fly";
			land.pose = "hover";
			land.rush = Math.min(4.2, Math.max(2.4, land.rush || 2.4));
			land.step = 0;
			land.anim = 0;
		} else {
			land.skim = false;
			land.sonic = false;
			land.cone = 0;
			land.boost = 0;
			land.flyTime = 0;
			land.flightGlow = "";
			land.kiWard = false;
			land.rush = 0;
			land.gear = "walk";
			land.pose = "walk";
			land.step = 0;
			land.anim = 0;
			land.walkAnim = 0;
			door(land);
		}
	} else {
		land.sonic = false;
		land.cone = 0;
		land.boost = 0;
		land.flyTime = 0;
		land.flightGlow = "";
		land.kiWard = false;
	}
	const here = metrics(land.zone);
	land.seat = land.med <= 0 && !land.accursed && seatHere(land.zone, Math.floor(land.x * here.cols), Math.floor(land.y * here.rows)) && !broken.has(`${land.place}:sanctuary:seat-arch`);
	if (!guideSat && land.zone === "sanctuary" && land.place && !guideSanct) {
		guideSanct = land.place;
		if ((land.sanctMed || 0) > 0) guideSat = true;
	}
	if (land.ouchT > 0) land.ouchT = Math.max(0, land.ouchT - dt);
	if (!land.dropping) strike(land);
	if (land.boom > 0) land.boom = Math.max(0, land.boom - dt);
	stepWake(land, dt);
	stepMotes(land, dt);
	stepPrints(dt);
	meltFire(land);
}
var tintCache = /* @__PURE__ */ new Map();
var TWIN_RGB = [
	[220, 48, 48],
	[48, 120, 255],
	[236, 240, 248],
	[48, 200, 90]
];
function twinRgb(place) {
	let h = 2166136261;
	const s = String(place || "world");
	for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
	return TWIN_RGB[(h >>> 0) % TWIN_RGB.length];
}
function spanOf(img, height) {
	const size = bitmapSize(img);
	if (!size || !size[1]) return height * .5;
	return height * (size[0] / size[1]);
}
function bitmapSize(img) {
	if (!img) return null;
	if (typeof HTMLCanvasElement !== "undefined" && img instanceof HTMLCanvasElement) {
		if (img.width < 2 || img.height < 2) return null;
		return [img.width, img.height];
	}
	if (!img.complete || img.naturalWidth < 2) return null;
	return [img.naturalWidth, img.naturalHeight];
}
const STAGE_BODY = 340;
const STAGE_H = 496;
const STAGE_FOOT = 490;
var stageMemo = /* @__PURE__ */ new WeakMap();
var stageSeq = 1;
function stageOne(img) {
	if (!ready(img) || typeof document === "undefined") return img;
	if (img._stageId) return img;
	const hit = stageMemo.get(img);
	if (hit) return hit;
	const size = bitmapSize(img);
	if (!size) return img;
	try {
		const sampleH = 96;
		const sampleScale = sampleH / size[1];
		const sampleW = Math.max(1, Math.round(size[0] * sampleScale));
		const sample = document.createElement("canvas");
		sample.width = sampleW;
		sample.height = sampleH;
		const sg = sample.getContext("2d", { willReadFrequently: true });
		if (!sg) return img;
		sg.imageSmoothingEnabled = false;
		sg.drawImage(img, 0, 0, sampleW, sampleH);
		const data = sg.getImageData(0, 0, sampleW, sampleH);
		const px = data.data;
		let top = sampleH;
		let bot = -1;
		let minX = sampleW;
		let maxX = -1;
		for (let y = 0; y < sampleH; y++) {
			for (let x = 0; x < sampleW; x++) {
				if (px[(y * sampleW + x) * 4 + 3] <= 24) continue;
				if (y < top) top = y;
				if (y > bot) bot = y;
				if (x < minX) minX = x;
				if (x > maxX) maxX = x;
			}
		}
		if (bot < 0) {
			stageMemo.set(img, img);
			return img;
		}
		let mass = 0;
		let massX = 0;
		const cut = top + Math.max(1, bot - top) * 0.42;
		for (let y = top; y <= cut; y++) {
			for (let x = minX; x <= maxX; x++) {
				if (px[(y * sampleW + x) * 4 + 3] <= 24) continue;
				massX += x;
				mass++;
			}
		}
		const anchorX = ((mass ? massX / mass : (minX + maxX) / 2)) / sampleScale;
		const anchorY = bot / sampleScale;
		const drawScale = STAGE_BODY / Math.max(1, (bot - top + 1) / sampleScale);
		const left = (anchorX - minX / sampleScale) * drawScale;
		const right = (maxX / sampleScale - anchorX) * drawScale;
		const half = Math.min(560, Math.max(left, right) + 10);
		const W = Math.max(32, Math.ceil(half * 2));
		const canvas = document.createElement("canvas");
		canvas.width = W;
		canvas.height = STAGE_H;
		const cg = canvas.getContext("2d", { willReadFrequently: true });
		if (!cg) return img;
		cg.imageSmoothingEnabled = false;
		const ox = Math.round(W / 2 - anchorX * drawScale);
		const oy = Math.round(STAGE_FOOT - anchorY * drawScale);
		cg.drawImage(img, ox, oy, Math.max(1, Math.ceil(size[0] * drawScale)), Math.max(1, Math.ceil(size[1] * drawScale)));
		const out = cg.getImageData(0, 0, W, STAGE_H);
		const sp = out.data;
		for (let i = 0; i < sp.length; i += 4) {
			if (sp[i + 3] < 16) continue;
			const r = sp[i];
			const g0 = sp[i + 1];
			const b = sp[i + 2];
			const lum = r * 0.3 + g0 * 0.5 + b * 0.2;
			const mx = Math.max(r, g0, b);
			const mn = Math.min(r, g0, b);
			if (mx - mn > 48 && lum > 70) continue;
			sp[i] = lum * 0.77;
			sp[i + 1] = lum;
			sp[i + 2] = lum * 1.36;
		}
		cg.putImageData(out, 0, 0);
		canvas._stageId = `${img.src || "one"}:${size[0]}x${size[1]}:${stageSeq++}`;
		stageMemo.set(img, canvas);
		return canvas;
	} catch {
		stageMemo.set(img, img);
		return img;
	}
}
/** Recolor The One's live sprites. Seven-star arena twins read these same frames, so a new One pose shows up on them too. */
function tintOne(img, place) {
	const size = bitmapSize(img);
	if (!size || typeof document === "undefined") return img;
	const stageId = img && img._stageId ? img._stageId : "";
	if (typeof HTMLCanvasElement !== "undefined" && img instanceof HTMLCanvasElement && !stageId) return img;
	const rgb = twinRgb(place);
	const srcKey = stageId || (img && img.src) || "";
	const key = `${srcKey}|${size[0]}x${size[1]}|${rgb[0]},${rgb[1]},${rgb[2]}`;
	const cached = tintCache.get(key);
	if (cached) return cached;
	const c = document.createElement("canvas");
	c.width = size[0];
	c.height = size[1];
	const g = c.getContext("2d", { willReadFrequently: true });
	if (!g) return img;
	g.drawImage(img, 0, 0);
	const data = g.getImageData(0, 0, c.width, c.height);
	const px = data.data;
	const white = rgb[0] > 200 && rgb[1] > 200 && rgb[2] > 200;
	for (let i = 0; i < px.length; i += 4) {
		if (px[i + 3] < 12) continue;
		const l = px[i] * .299 + px[i + 1] * .587 + px[i + 2] * .114;
		if (l > 196) continue;
		const shade = white ? Math.min(1, l / 255 * .35 + .78) : Math.min(1, l / 255 * 1.7 + .22);
		px[i] = rgb[0] * shade;
		px[i + 1] = rgb[1] * shade;
		px[i + 2] = rgb[2] * shade;
	}
	g.putImageData(data, 0, 0);
	tintCache.set(key, c);
	return c;
}
function farmerImg(kit, face) {
	if (kit > 8) return null;
	const dir = ["down", "left", "right", "up"][face] || "down";
	const img = pic(`/land/farmers/${kit}/${dir}.png`);
	if (ready(img) || !img.complete) return ready(img) ? img : null;
	if (kit === 1) {
		const alt = pic(`/land/farmers/0/${dir}.png`);
		if (ready(alt)) return alt;
	}
	return null;
}
function beastImg(kit, beast, face) {
	if (kit > 8) kit = 2 + (kit % 7);
	const front = face === 0 || face === 3;
	if (kit <= 1) {
		const name = beast === "mount" ? front ? "horse-front" : "horse-side" : front ? "dog-front" : "dog-side";
		const img = pic(`/land/beasts/${kit}/${name}.png?v=face`);
		if (ready(img)) return img;
		if (!img.complete) return null;
		const alt = pic(`/land/beasts/0/${name}.png?v=face`);
		return ready(alt) ? alt : null;
	}
	const name = beast === "prowl" ? front ? "mean-front" : "mean-side" : front ? "kind-front" : "kind-side";
	const img = pic(`/land/beasts/${kit}/${name}.png?v=face`);
	return ready(img) ? img : null;
}
function arkShock(land, dt) {
	if (land.zone !== "ark" || (land.arkStorm || 0) > 0) return;
	const ark = props.find((p) => p.id === "ark" && p.kind === "ark" && !p.taken);
	if (!ark) return;
	const { cols, rows } = metrics("ark");
	const ax = (ark.c + (ark.cw || 3) / 2) / cols;
	const ay = (ark.r + (ark.ch || 2) / 2) / rows;
	for (const folk of folks) {
		if (folk.hp <= 0 || folk.role === "god") continue;
		if (folk.id === "ark-guard") continue;
		if (folk.id === "ark-thief" && !(land.place && arkSeen.has(land.place))) continue;
		const d = Math.hypot((folk.x - ax) * cols, (folk.y - ay) * rows);
		if (d > 2.15) {
			folk.zap = 0;
			continue;
		}
		folk.zap = (folk.zap || 0) + dt;
		if (folk.zap < 0.42) continue;
		folk.zap = 0;
		const prev = land.swing;
		land.arkBolt = (land.arkBolt || 0) + 1;
		land.swing = 5000 + (land.arkBolt % 2000);
		hurtFolk(folk, land, 18);
		land.swing = prev;
	}
}
function goldFile(kind) {
	if (kind === "pottery") return "urn";
	if (kind === "relic") return "relic";
	if (kind === "sarcophagus") return "sarc";
	if (kind === "chest") return "chest";
	if (kind === "ark") return "ark";
	return "";
}
function drawArkBolts(ctx, x, y, time) {
	ctx.save();
	ctx.translate(x, y);
	ctx.globalCompositeOperation = "lighter";
	ctx.lineCap = "round";
	for (let i = 0; i < 8; i++) {
		const phase = time * 11 + i * 1.35;
		if (Math.sin(phase) < 0.05) continue;
		const side = i % 2 ? 1 : -1;
		const reach = TILE * (0.28 + (i % 4) * 0.16);
		const x0 = side * TILE * (0.22 + (i % 3) * 0.08);
		const y0 = -TILE * (0.35 + (i % 2) * 0.18);
		const x1 = x0 + side * reach;
		const y1 = y0 - TILE * (0.08 + (i % 3) * 0.1) + Math.sin(phase * 2) * TILE * 0.06;
		ctx.globalAlpha = 0.45 + 0.5 * Math.abs(Math.sin(phase * 2.4));
		ctx.strokeStyle = i % 3 === 0 ? "rgba(230,246,255,0.95)" : "rgba(90,170,255,0.9)";
		ctx.lineWidth = i % 3 === 0 ? 1.15 : 0.7;
		ctx.beginPath();
		ctx.moveTo(x0, y0);
		ctx.quadraticCurveTo((x0 + x1) / 2 + side * TILE * 0.14 * Math.sin(phase), (y0 + y1) / 2 - TILE * 0.16, x1, y1);
		ctx.stroke();
	}
	ctx.restore();
}
function boltTree(x0, y0, x1, y1, seed, time, depth, out) {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy) || 1;
	const nx = -dy / len;
	const ny = dx / len;
	const steps = depth === 0 ? 16 : depth === 1 ? 10 : 6;
	const amp = TILE * (depth === 0 ? 0.32 : depth === 1 ? 0.18 : 0.1);
	const pts = [[x0, y0]];
	for (let s = 1; s < steps; s++) {
		const t = s / steps;
		const wobble = Math.sin(seed * 9.7 + time * 31 + s * 2.6) * amp * (0.4 + (s % 3) * 0.3);
		pts.push([x0 + dx * t + nx * wobble, y0 + dy * t + ny * wobble]);
	}
	pts.push([x1, y1]);
	out.push({ pts, depth });
	if (depth >= 2) return;
	const forks = depth === 0 ? 4 : 2;
	for (let f = 0; f < forks; f++) {
		const span = Math.max(1, pts.length - 4);
		const idx = 2 + (Math.abs(Math.sin(seed * 4.1 + f * 2.7)) * span) | 0;
		const at = pts[Math.max(1, Math.min(pts.length - 2, idx))];
		const base = Math.atan2(dy, dx);
		const turn = (f % 2 === 0 ? 1 : -1) * (0.5 + (f % 3) * 0.32) + Math.sin(time * 17 + seed + f) * 0.45;
		const reach = len * (depth === 0 ? 0.46 : 0.36);
		boltTree(at[0], at[1], at[0] + Math.cos(base + turn) * reach, at[1] + Math.sin(base + turn) * reach, seed * 5 + f * 3 + 1, time, depth + 1, out);
	}
}
function strokeTree(ctx, tree, widths) {
	for (const seg of tree) {
		ctx.lineWidth = widths[seg.depth] || widths[2];
		ctx.beginPath();
		ctx.moveTo(seg.pts[0][0], seg.pts[0][1]);
		for (let i = 1; i < seg.pts.length; i++) ctx.lineTo(seg.pts[i][0], seg.pts[i][1]);
		ctx.stroke();
	}
}
function drawArkStorm(ctx, land, aw, ah) {
	if (land.zone !== "ark") return;
	const storm = (land.arkStorm || 0) > 0;
	const flash = (land.arkFlash || 0) > 0;
	if (!storm && !flash) return;
	const ax = aw * 0.5;
	const ay = ah * 0.5;
	const time = land.clock || 0;
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	if (storm) {
		const wash = 0.1 + 0.06 * Math.abs(Math.sin(time * 18));
		ctx.fillStyle = `rgba(56, 126, 255, ${wash})`;
		ctx.fillRect(0, 0, aw, ah);
	} else {
		ctx.fillStyle = `rgba(180, 220, 255, ${0.16 * Math.min(1, (land.arkFlash || 0) / 0.4)})`;
		ctx.fillRect(0, 0, aw, ah);
	}
	const bolts = storm ? 46 : 4;
	const reach = Math.hypot(aw, ah) * 0.58;
	for (let i = 0; i < bolts; i++) {
		const flick = storm ? Math.sin(time * 21 + i * 1.7) : 1;
		if (storm && flick < -0.55) continue;
		let x1 = ax;
		let y1 = ay;
		if (storm) {
			const ang = (i / bolts) * Math.PI * 2 + Math.sin(time * 7 + i) * 0.35;
			x1 = ax + Math.cos(ang) * reach * (0.72 + (i % 5) * 0.07);
			y1 = ay + Math.sin(ang) * reach * (0.72 + (i % 5) * 0.07);
		} else {
			x1 = (land.arkHitX || 0.5) * aw;
			y1 = (land.arkHitY || 0.62) * ah;
			x1 += Math.cos(i * 2.2) * TILE * 1.4;
			y1 += Math.sin(i * 2.2) * TILE * 1.1;
		}
		const tree = [];
		boltTree(ax, ay, x1, y1, i + 3, time, 0, tree);
		const alpha = storm ? 0.42 + 0.5 * Math.abs(flick) : 0.9;
		ctx.globalAlpha = alpha * 0.72;
		ctx.strokeStyle = "rgba(70, 150, 255, 0.9)";
		strokeTree(ctx, tree, [2.1, 1.15, 0.6]);
		ctx.globalAlpha = Math.min(1, alpha);
		ctx.strokeStyle = "rgba(236, 246, 255, 0.95)";
		strokeTree(ctx, tree, [0.7, 0.45, 0.28]);
	}
	const core = ctx.createRadialGradient(ax, ay, TILE * 0.08, ax, ay, TILE * (storm ? 1.7 : 1.3));
	core.addColorStop(0, "rgba(255,255,255,0.85)");
	core.addColorStop(0.22, "rgba(150, 206, 255, 0.35)");
	core.addColorStop(1, "rgba(40, 90, 255, 0)");
	ctx.globalAlpha = storm ? 0.7 : 0.9;
	ctx.fillStyle = core;
	ctx.beginPath();
	ctx.arc(ax, ay, TILE * (storm ? 1.7 : 1.3), 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawYangStar(ctx, x, y, size, time, glow) {
	const pulse = 0.72 + 0.28 * Math.sin((time || 0) * 4.4);
	const s = size || 16;
	ctx.save();
	ctx.translate(x, y);
	ctx.scale(s / 64, s / 64);
	ctx.translate(-32, -32);
	ctx.shadowColor = "rgba(255, 220, 120, 0.98)";
	ctx.shadowBlur = (glow == null ? 16 : 22) * pulse;
	ctx.fillStyle = "#fff4c2";
	ctx.strokeStyle = "#fff6d2";
	ctx.lineWidth = 3.2;
	ctx.lineJoin = "round";
	ctx.beginPath();
	ctx.moveTo(32, 1.5);
	ctx.lineTo(37.2, 24.2);
	ctx.lineTo(60.5, 32);
	ctx.lineTo(37.2, 39.8);
	ctx.lineTo(32, 62.5);
	ctx.lineTo(26.8, 39.8);
	ctx.lineTo(3.5, 32);
	ctx.lineTo(26.8, 24.2);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.globalCompositeOperation = "lighter";
	ctx.fillStyle = `rgba(255, 255, 236, ${0.55 * pulse})`;
	ctx.beginPath();
	ctx.arc(32, 32, 7, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function lootRing(ctx, x, y, rx, ry, time) {
	const pulse = 0.55 + 0.45 * Math.sin((time || 0) * 3.2);
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	ctx.shadowColor = "rgba(255, 210, 90, 0.95)";
	ctx.shadowBlur = 12 + 8 * pulse;
	ctx.strokeStyle = `rgba(255, 220, 130, ${0.55 + 0.4 * pulse})`;
	ctx.lineWidth = 2.4;
	ctx.beginPath();
	ctx.ellipse(x, y, Math.max(7, rx), Math.max(6, ry), 0, 0, Math.PI * 2);
	ctx.stroke();
	ctx.restore();
}
function traceGold(ctx, img, dx, dy, dw, dh, time) {
	const pulse = 0.62 + 0.38 * Math.sin((time || 0) * 3.2);
	const o = 1.6 + pulse * 1.3;
	ctx.save();
	ctx.shadowColor = "rgba(255, 206, 80, 0.95)";
	ctx.shadowBlur = 14;
	ctx.globalAlpha = 0.5 + 0.4 * pulse;
	ctx.filter = "sepia(1) saturate(5) brightness(1.55)";
	for (let i = 0; i < 6; i++) {
		const a = i / 6 * Math.PI * 2;
		ctx.drawImage(img, dx + Math.cos(a) * o, dy + Math.sin(a) * o, dw, dh);
	}
	ctx.restore();
}
function drawSpoil(ctx, x, y, drop, time) {
	const bob = Math.sin((time || 0) * 2.6 + x * 0.07) * 2.2;
	const py = y + bob;
	ctx.save();
	ctx.fillStyle = "rgba(0,0,0,0.32)";
	ctx.beginPath();
	ctx.ellipse(x, y - 1, drop.kind === "piece" ? 10 : 14, 4, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.shadowColor = "rgba(255, 214, 110, 0.9)";
	ctx.shadowBlur = 16;
	if (drop.kind === "manna") {
		const s = 16;
		const top = py - s * 1.35;
		const base = py - 2;
		const left = ctx.createLinearGradient(x - s, top, x, base);
		left.addColorStop(0, "#ffffff");
		left.addColorStop(0.45, "#fff1c4");
		left.addColorStop(1, "#e8c56a");
		ctx.beginPath();
		ctx.moveTo(x, top);
		ctx.lineTo(x - s * 0.72, base);
		ctx.lineTo(x, base - s * 0.22);
		ctx.closePath();
		ctx.fillStyle = left;
		ctx.fill();
		ctx.strokeStyle = "rgba(255, 244, 210, 0.95)";
		ctx.lineWidth = 1.6;
		ctx.stroke();
		const right = ctx.createLinearGradient(x, top, x + s, base);
		right.addColorStop(0, "#fffef8");
		right.addColorStop(0.5, "#ffe08a");
		right.addColorStop(1, "#c8963a");
		ctx.beginPath();
		ctx.moveTo(x, top);
		ctx.lineTo(x + s * 0.72, base);
		ctx.lineTo(x, base - s * 0.22);
		ctx.closePath();
		ctx.fillStyle = right;
		ctx.fill();
		ctx.stroke();
		lootRing(ctx, x, py - s * 0.62, s * 0.85, s * 0.72, time);
	} else if (drop.kind === "nugget") {
		ctx.beginPath();
		ctx.moveTo(x - 17, py - 8);
		ctx.lineTo(x - 20, py - 16);
		ctx.lineTo(x - 12, py - 22);
		ctx.lineTo(x - 6, py - 15);
		ctx.lineTo(x - 1, py - 24);
		ctx.lineTo(x + 7, py - 18);
		ctx.lineTo(x + 16, py - 20);
		ctx.lineTo(x + 20, py - 11);
		ctx.lineTo(x + 15, py - 4);
		ctx.lineTo(x + 7, py - 1);
		ctx.lineTo(x - 1, py - 3);
		ctx.lineTo(x - 9, py + 1);
		ctx.lineTo(x - 16, py - 2);
		ctx.closePath();
		const lump = ctx.createLinearGradient(x - 16, py - 24, x + 14, py);
		lump.addColorStop(0, "#fff6d0");
		lump.addColorStop(0.35, "#f2c14b");
		lump.addColorStop(0.72, "#c48a22");
		lump.addColorStop(1, "#8a5a14");
		ctx.fillStyle = lump;
		ctx.fill();
		ctx.strokeStyle = "rgba(255, 236, 180, 0.95)";
		ctx.lineWidth = 1.5;
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(x - 8, py - 16);
		ctx.lineTo(x - 2, py - 12);
		ctx.lineTo(x + 4, py - 17);
		ctx.strokeStyle = "rgba(255, 250, 220, 0.85)";
		ctx.lineWidth = 1.4;
		ctx.stroke();
		lootRing(ctx, x, py - 12, 20, 14, time);
	} else {
		const r = 13;
		const cy = py - 12;
		ctx.beginPath();
		ctx.ellipse(x, cy + 3.2, r, r * 0.42, 0, 0, Math.PI * 2);
		ctx.fillStyle = "#8a5a14";
		ctx.fill();
		const face = ctx.createRadialGradient(x - 4, cy - 4, 1.5, x, cy, r);
		face.addColorStop(0, "#fff8dc");
		face.addColorStop(0.42, "#f0c14a");
		face.addColorStop(1, "#b8862a");
		ctx.beginPath();
		ctx.arc(x, cy, r, 0, Math.PI * 2);
		ctx.fillStyle = face;
		ctx.fill();
		ctx.lineWidth = 2;
		ctx.strokeStyle = "#fff6d4";
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(x, cy, r * 0.72, 0, Math.PI * 2);
		ctx.lineWidth = 1.3;
		ctx.strokeStyle = "rgba(120, 72, 16, 0.6)";
		ctx.stroke();
		drawYangStar(ctx, x, cy, 11, time, 0.85);
		lootRing(ctx, x, cy, 16, 16, time);
	}
	ctx.restore();
}
function drawLoot(ctx, item, time) {
	const taken = !!item.p.taken;
	const kind = item.p.kind;
	const x = item.cx;
	const y = item.foot;
	const file = goldFile(kind);
	const img = file ? pic(`/land/gold/${file}.png?v=gold1`) : null;
	const heights = { pottery: 0.9, relic: 1.05, sarcophagus: 1.45, chest: 0.92, ark: 1.7 };
	ctx.save();
	ctx.fillStyle = "rgba(0,0,0,0.35)";
	ctx.beginPath();
	ctx.ellipse(x, y - 2, TILE * (kind === "ark" ? 0.7 : 0.32), TILE * 0.1, 0, 0, Math.PI * 2);
	ctx.fill();
	if (ready(img)) {
		const h = TILE * (heights[kind] || 1);
		const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
		const dh = h;
		const dw = dh * aspect;
		if (!taken && kind === "ark") {
			ctx.save();
			ctx.globalCompositeOperation = "lighter";
			const rad = Math.max(dw, dh) * 4.4;
			const glow = ctx.createRadialGradient(x, y - dh * 0.5, rad * 0.015, x, y - dh * 0.44, rad);
			glow.addColorStop(0, "rgba(255,250,236,0.28)");
			glow.addColorStop(0.1, "rgba(255,232,170,0.16)");
			glow.addColorStop(0.28, "rgba(236,186,72,0.08)");
			glow.addColorStop(0.52, "rgba(214,156,48,0.035)");
			glow.addColorStop(0.78, "rgba(180,120,32,0.01)");
			glow.addColorStop(1, "rgba(180,120,32,0)");
			ctx.fillStyle = glow;
			ctx.beginPath();
			ctx.arc(x, y - dh * 0.46, rad, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		} else if (!taken) {
			ctx.save();
			ctx.globalCompositeOperation = "lighter";
			const glow = ctx.createRadialGradient(x, y - dh * 0.45, TILE * 0.05, x, y - dh * 0.4, Math.max(dw, dh) * 0.72);
			glow.addColorStop(0, "rgba(255,226,140,0.7)");
			glow.addColorStop(0.45, "rgba(232,176,48,0.22)");
			glow.addColorStop(1, "rgba(232,176,48,0)");
			ctx.fillStyle = glow;
			ctx.beginPath();
			ctx.ellipse(x, y - dh * 0.42, dw * 0.62, dh * 0.62, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		}
		ctx.globalAlpha = taken ? 0.45 : 1;
		if (!taken) traceGold(ctx, img, x - dw / 2, y - dh, dw, dh, time);
		ctx.drawImage(img, x - dw / 2, y - dh, dw, dh);
		ctx.restore();
		if (kind === "ark" && !taken) drawArkBolts(ctx, x, y - dh * 0.42, time || 0);
		return;
	}
	const gold = taken ? "#8d7350" : "#e8c56a";
	const deep = taken ? "#4a3a28" : "#8a5a18";
	const shine = taken ? "#cbb892" : "#fff1c4";
	if (kind === "sarcophagus") {
		ctx.fillStyle = deep;
		ctx.fillRect(x - TILE * 0.28, y - TILE * 1.05, TILE * 0.56, TILE * 0.92);
		ctx.fillStyle = gold;
		ctx.fillRect(x - TILE * 0.24, y - TILE * 1.0, TILE * 0.48, TILE * 0.82);
		ctx.fillStyle = deep;
		ctx.fillRect(x - TILE * 0.16, y - TILE * 0.86, TILE * 0.32, TILE * 0.16);
		ctx.fillStyle = shine;
		ctx.fillRect(x - TILE * 0.04, y - TILE * 0.72, TILE * 0.08, TILE * 0.28);
	} else if (kind === "pottery") {
		ctx.fillStyle = gold;
		ctx.beginPath();
		ctx.ellipse(x, y - TILE * 0.38, TILE * 0.2, TILE * 0.28, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = deep;
		ctx.fillRect(x - TILE * 0.07, y - TILE * 0.72, TILE * 0.14, TILE * 0.16);
		ctx.fillStyle = shine;
		ctx.beginPath();
		ctx.ellipse(x - TILE * 0.05, y - TILE * 0.46, TILE * 0.05, TILE * 0.1, 0, 0, Math.PI * 2);
		ctx.fill();
	} else if (kind === "chest") {
		ctx.fillStyle = deep;
		ctx.fillRect(x - TILE * 0.32, y - TILE * 0.62, TILE * 0.64, TILE * 0.46);
		ctx.fillStyle = gold;
		ctx.fillRect(x - TILE * 0.28, y - TILE * 0.72, TILE * 0.56, TILE * 0.22);
		ctx.fillRect(x - TILE * 0.28, y - TILE * 0.46, TILE * 0.56, TILE * 0.26);
		ctx.fillStyle = shine;
		ctx.beginPath();
		ctx.arc(x, y - TILE * 0.4, TILE * 0.06, 0, Math.PI * 2);
		ctx.fill();
		if (!taken) {
			ctx.globalAlpha = 0.35;
			ctx.fillStyle = "#fff6d0";
			ctx.beginPath();
			ctx.arc(x, y - TILE * 0.5, TILE * 0.34, 0, Math.PI * 2);
			ctx.fill();
		}
	} else if (kind === "ark") {
		ctx.fillStyle = deep;
		ctx.fillRect(x - TILE * 0.46, y - TILE * 0.7, TILE * 0.92, TILE * 0.42);
		ctx.fillStyle = gold;
		ctx.fillRect(x - TILE * 0.4, y - TILE * 0.78, TILE * 0.8, TILE * 0.16);
		ctx.fillRect(x - TILE * 0.42, y - TILE * 0.58, TILE * 0.84, TILE * 0.28);
		ctx.fillStyle = shine;
		ctx.beginPath();
		ctx.moveTo(x - TILE * 0.34, y - TILE * 0.7);
		ctx.lineTo(x - TILE * 0.16, y - TILE * 1.05);
		ctx.lineTo(x - TILE * 0.02, y - TILE * 0.7);
		ctx.fill();
		ctx.beginPath();
		ctx.moveTo(x + TILE * 0.02, y - TILE * 0.7);
		ctx.lineTo(x + TILE * 0.16, y - TILE * 1.05);
		ctx.lineTo(x + TILE * 0.34, y - TILE * 0.7);
		ctx.fill();
		ctx.fillStyle = deep;
		ctx.fillRect(x - TILE * 0.03, y - TILE * 0.95, TILE * 0.06, TILE * 0.22);
	} else {
		ctx.fillStyle = gold;
		ctx.beginPath();
		ctx.moveTo(x, y - TILE * 0.95);
		ctx.lineTo(x + TILE * 0.22, y - TILE * 0.22);
		ctx.lineTo(x - TILE * 0.22, y - TILE * 0.22);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = shine;
		ctx.fillRect(x - TILE * 0.04, y - TILE * 0.7, TILE * 0.08, TILE * 0.22);
	}
	if (!taken) lootRing(ctx, x, y - TILE * 0.5, TILE * (kind === "ark" ? 0.62 : 0.4), TILE * (kind === "sarcophagus" || kind === "ark" ? 0.55 : 0.38), time);
	ctx.restore();
}
function paintCrop(ctx, kit, item) {
	const colors = ["#c6a24a", "#d7c27a", "#c9b7e2", "#3faf62", "#d7e7f2", "#e0a84a", "#cbb89a", "#3aa0c8", "#d2643a"];
	ctx.fillStyle = colors[kit] || "#7d9a45";
	const bh = item.p.kind === "crop-bush" ? TILE * .55 : item.p.kind === "crop-tree" ? TILE * 1.35 : TILE * .95;
	ctx.fillRect(item.cx - TILE * .16, item.foot - bh, TILE * .32, bh);
}
var CREW_RGB = [
	[232, 210, 160],
	[70, 130, 220],
	[200, 214, 228],
	[110, 150, 80],
	[180, 220, 235],
	[210, 160, 70],
	[186, 100, 64],
	[50, 160, 168],
	[186, 64, 48]
];
function tintCrew(img, kit) {
	const size = bitmapSize(img);
	if (!size || typeof document === "undefined" || !kit) return img;
	const rgb = CREW_RGB[kit] || CREW_RGB[0];
	const key = `crew|${img.src}|${kit}`;
	const cached = tintCache.get(key);
	if (cached) return cached;
	const c = document.createElement("canvas");
	c.width = size[0];
	c.height = size[1];
	const g = c.getContext("2d", { willReadFrequently: true });
	if (!g) return img;
	g.drawImage(img, 0, 0);
	const data = g.getImageData(0, 0, c.width, c.height);
	const px = data.data;
	for (let i = 0; i < px.length; i += 4) {
		if (px[i + 3] < 16) continue;
		px[i] = Math.round(px[i] * .62 + rgb[0] * .38);
		px[i + 1] = Math.round(px[i + 1] * .62 + rgb[1] * .38);
		px[i + 2] = Math.round(px[i + 2] * .62 + rgb[2] * .38);
	}
	g.putImageData(data, 0, 0);
	tintCache.set(key, c);
	return c;
}
function crewSpecies(kit) {
	const n = ((kit % 64) + 64) % 64;
	if (n <= 8) return n;
	return archKit(n);
}
function crewFile(species, role, dir) {
	if (role === "astronaut") return [`/land/crew/${species}/astronaut-${dir}.png?v=head1`, `/land/crew/astronaut-${dir}.png?v=head1`];
	if (role === "commander") return [`/land/crew/${species}/commander-${dir}.png?v=head1`, `/land/crew/${species}/commander-down.png?v=head1`, "/land/crew/0/commander-down.png?v=head1"];
	if (role === "chief") return ["/land/crew/chief-down.png?v=head1"];
	return [`/land/crew/${species}/general-${dir}.png?v=head1`, `/land/crew/0/general-${dir}.png?v=head1`];
}
function crewImg(kit, role, face) {
	const dir = face === 3 ? "up" : face === 0 ? "down" : "side";
	const n = ((kit % 64) + 64) % 64;
	const species = role === "chief" ? 0 : crewSpecies(n);
	const roleName = role === "commander" || role === "astronaut" || role === "general" || role === "chief" ? role : "astronaut";
	const paths = crewFile(species, roleName, dir);
	if (dir !== "down") paths.push(...crewFile(species, roleName, "down"));
	const img = firstPic(paths);
	if (!img) return null;
	const src = String(img.src || "");
	const used = src.indexOf("-side") >= 0 ? "side" : src.indexOf("-up") >= 0 ? "up" : "down";
	if (n !== species && n > 8 && ready(img)) {
		const tinted = tintWorld(img, n);
		if (tinted) tinted.crewDir = used;
		return tinted;
	}
	img.crewDir = used;
	return img;
}
var poseCache = /* @__PURE__ */ new Map();
var BODIES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 17, 21, 22, 26, 45, 46];
function worldTint(kit) {
	if (kit <= 1) return 0;
	return (Math.abs(kit) * 137 + 40) % 360;
}
function bodyKit(kit) {
	if (BODIES.indexOf(kit) >= 0) return kit;
	return BODIES[Math.abs(kit) % BODIES.length];
}
function basketImg(kit, folk) {
	const sources = [];
	if (kit <= 1) {
		if (kinOn(kit, folk.id)) sources.push(`/land/kin/${kit}/f-basket.png?v=bask2`);
		sources.push(`/land/civ/${kit}/basket.png?v=bask2`, `/land/kin/${kit}/f-basket.png?v=bask2`);
	} else {
		sources.push(`/land/peoples/${bodyKit(kit)}/f-basket.png?v=bask2`);
	}
	for (let i = 0; i < sources.length; i++) {
		const img = pic(sources[i]);
		if (ready(img)) {
			if (kit > 1 && bodyKit(kit) !== kit) return tintHue(img, worldTint(kit));
			return img;
		}
		if (!img.complete) return null;
	}
	return null;
}
function peopleSprite(kit, face, gender) {
	if (kit <= 1) return null;
	const g = gender === "f" ? "f" : "m";
	const dir = face === 3 ? "up" : face === 0 ? "down" : "side";
	const key = kit + g + dir;
	if (poseCache.has(key)) return poseCache.get(key);
	const body = bodyKit(kit);
	const preferred = g + "-" + dir;
	const names = [preferred, g + "-down", g + "-side", g + "-up"];
	let waiting = false;
	for (let i = 0; i < names.length; i++) {
		const img = pic("/land/peoples/" + body + "/" + names[i] + ".png?v=folk3");
		if (!img.complete) {
			if (names[i] === preferred) return null;
			waiting = true;
			continue;
		}
		if (ready(img)) {
			const pose = { img, flip: face === 1 && names[i].slice(-5) === "-side", tint: body === kit ? 0 : worldTint(kit) };
			if (names[i] === preferred || !waiting) poseCache.set(key, pose);
			return pose;
		}
	}
	if (waiting) return null;
	poseCache.set(key, null);
	return null;
}
function wear(pose) {
	if (!pose || !pose.img) return null;
	return pose.tint ? tintHue(pose.img, pose.tint) : pose.img;
}
function monkKneel(kit, folk) {
	const g = folk && folk.gender === "f" ? "f" : "m";
	if (kit <= 1 && folk && kinOn(kit, folk.id)) {
		const kin = pic(`/land/kin/${kit}/monk-kneel.png?v=kneel3`);
		if (ready(kin)) return kin;
		if (!kin.complete) return null;
	}
	if (kit > 1) {
		const body = bodyKit(kit);
		const own = pic(`/land/peoples/${body}/${g}-kneel.png?v=folk3`);
		if (ready(own)) return body !== kit ? tintHue(own, worldTint(kit)) : own;
		if (!own.complete) return null;
		const stand = pic(`/land/peoples/${body}/${g}-down.png?v=folk3`);
		if (ready(stand)) return body !== kit ? tintHue(stand, worldTint(kit)) : stand;
		if (!stand.complete) return null;
		return null;
	}
	const role = pic(`/land/roles/${kit}/plain/monk-kneel.png?v=kneel3`);
	return ready(role) ? role : null;
}
function godSprite(id) {
	if (!id) return null;
	const img = pic(`/land/gods/${id}.png?v=god1`);
	return ready(img) ? img : null;
}
function kinHash(id) {
	let h = 2166136261;
	const s = String(id || "folk");
	for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
	return h >>> 0;
}
function kinOn(kit, id) {
	return (kit === 0 || kit === 1) && (kinHash(id) & 1) === 0;
}
function kinImg(kit, role, face, gender) {
	const g = gender === "f" ? "f" : "m";
	const dir = face === 3 ? "up" : face === 0 ? "down" : "side";
	const costume = role === "farmer" || role === "elder" || role === "monk" || role === "scientist" || role === "white" || role === "commander" || role === "general" || role === "astronaut";
	const folders = kit === 1 ? [1, 0] : [0];
	const pick = (names) => {
		let waiting = false;
		for (let k = 0; k < folders.length; k++) {
			for (let n = 0; n < names.length; n++) {
				const img = pic(`/land/kin/${folders[k]}/${names[n]}.png?v=kin3`);
				if (ready(img)) return { img, flip: face === 1 && names[n].slice(-5) === "-side" };
				if (!img.complete) waiting = true;
			}
		}
		return waiting ? null : false;
	};
	if (costume) {
		const roleHit = pick([`${role}-${dir}`, `${role}-down`, `${role}-side`, `${role}-up`]);
		if (roleHit) return roleHit;
		if (roleHit === null) return null;
	}
	const genderHit = pick([`${g}-${dir}`, `${g}-down`, `${g}-side`, `${g}-up`]);
	return genderHit || null;
}
function ensureCiv(kit) {
	const n = kit | 0;
	const i = n >= 0 && n <= 8 ? n : ((Math.abs(n) % 9) + 9) % 9;
	if (civDown[i]) return i;
	const load = (file) => {
		const img = new Image();
		img.src = `/land/civ/${i}/${file}.png?v=head1`;
		return img;
	};
	civDown[i] = load("down");
	civSide[i] = load("side");
	civUp[i] = load("up");
	if (i !== 2 && i !== 5) civMelee[i] = load("melee");
	if (i === 2 || i === 5) civPush[i] = load("push");
	return i;
}
function civOf(kit, face) {
	const i = ensureCiv(kit);
	if (face === 3) return civUp[i];
	if (face === 1 || face === 2) return civSide[i];
	return civDown[i];
}
function roleImg(kit, era, role, face) {
	if (kit > 8) return null;
	if (role !== "elder" && role !== "monk" && role !== "white" && role !== "scientist") return null;
	const dir = ["down", "left", "right", "up"][face] || "down";
	const eraName = era === "future" ? "future" : "plain";
	const first = pic(`/land/roles/${kit}/${eraName}/${role}-${dir}.png?v=head1`);
	if (ready(first)) return first;
	if (!first.complete) return null;
	const other = eraName === "future" ? "plain" : "future";
	const second = pic(`/land/roles/${kit}/${other}/${role}-${dir}.png?v=head1`);
	return ready(second) ? second : null;
}
function strikePose(state) {
	const face = state.face;
	if (state.kick) {
		if (face === 0 && ready(kickDownImg)) return { img: kickDownImg, flip: false, mul: 1, beam: false };
		if (face === 3 && ready(kickUp)) return { img: kickUp, flip: false, mul: 1, beam: false };
		if (ready(kickSide)) return { img: kickSide, flip: face === 1, mul: 1, beam: false };
		return null;
	}
	let frame = 0;
	if (state.jab > 0) {
		const dur = state.jabDur || 0.22;
		const t = 1 - state.jab / dur;
		frame = t < 0.36 ? 0 : t < 0.66 ? 1 : 2;
	}
	if (face === 0) {
		const chamber = frame === 0 && ready(punchChamber);
		const img = chamber ? punchChamber : punchDown;
		if (ready(img)) return { img, flip: false, mul: 1, beam: false };
	}
	if (face === 3 && ready(punchUp)) return { img: punchUp, flip: false, mul: 1, beam: false };
	if (face === 1 && ready(punchLeft)) return { img: punchLeft, flip: false, mul: 1, beam: false };
	const side = punchSide[frame] || punchSide[2];
	if (ready(side)) return { img: side, flip: false, mul: 1, beam: false };
	return null;
}
function tapRelease(state) {
	if (!state || state.charging) return false;
	const art = state.art || "ki";
	if (art === "push") return state.firing > 0 && !!state.pushTap;
	if (state.firing > 0) return false;
	return state.shot > 0;
}
// The One and every seven-star arena twin share this pose picker. Add new One poses here and the twin follows.
function onePose(state) {
	const pose = pickOnePose(state);
	if (pose && pose.img) pose.img = stageOne(pose.img);
	return pose;
}
function pickOnePose(state) {
	const frame = ((state.step % 4) + 4) % 4;
	if (state.downed) {
		const img = (state.dropT || 0) < 0.45 ? hitPose : settlePose;
		return { img: img ?? drop, flip: false, mul: 1, beam: false };
	}
	if (state.med > 0 || state.posing) return {
		img: sitPose ?? drop,
		flip: false,
		mul: 1,
		beam: false
	};
	if (state.dropping) {
		const t = state.dropT || 0;
		const img = t < DROP_FALL ? airPose : t < DROP_HIT ? hitPose : settlePose;
		return {
			img: img ?? drop,
			flip: false,
			mul: 1,
			beam: false
		};
	}
	if ((state.art || "ki") === "fire" && state.charging && !(state.firing > 0 && state.fireBeam) && ready(fireChargeDown)) {
		const down = fireChargeDown;
		const up = fireChargeUp;
		const side = fireChargeSide;
		const left = fireChargeLeft;
		if (state.face === 0 && ready(down)) return { img: down, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(up)) return { img: up, flip: false, mul: 1, beam: false };
		if (state.face === 1 && ready(left)) return { img: left, flip: false, mul: 1, beam: false };
		if (ready(side)) return { img: side, flip: state.face === 1, mul: 1, beam: false };
	}
	if ((state.art || "ki") === "fire" && state.firing > 0 && state.fireBeam && ready(fireReleaseDown)) {
		const down = fireReleaseDown;
		const up = fireReleaseUp;
		const side = fireReleaseSide;
		const left = fireReleaseLeft;
		if (state.face === 0 && ready(down)) return { img: down, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(up)) return { img: up, flip: false, mul: 1, beam: false };
		if (state.face === 1 && ready(left)) return { img: left, flip: false, mul: 1, beam: false };
		if (ready(side)) return { img: side, flip: state.face === 1, mul: 1, beam: false };
	}
	if ((state.art || "") === "ice" && state.charging && !(state.firing > 0 && state.iceBeam) && ready(iceChargeDown)) {
		const down = iceChargeDown;
		const up = iceChargeUp;
		const side = iceChargeSide;
		const left = iceChargeLeft;
		if (state.face === 0 && ready(down)) return { img: down, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(up)) return { img: up, flip: false, mul: 1, beam: false };
		if (state.face === 1 && ready(left)) return { img: left, flip: false, mul: 1, beam: false };
		if (ready(side)) return { img: side, flip: false, mul: 1, beam: false };
	}
	if ((state.art || "") === "ice" && state.firing > 0 && state.iceBeam && ready(iceReleaseDown)) {
		const down = iceReleaseDown;
		const up = iceReleaseUp;
		const side = iceReleaseSide;
		const left = iceReleaseLeft;
		if (state.face === 0 && ready(down)) return { img: down, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(up)) return { img: up, flip: false, mul: 1, beam: false };
		if (state.face === 1 && ready(left)) return { img: left, flip: false, mul: 1, beam: false };
		if (ready(side)) return { img: side, flip: false, mul: 1, beam: false };
	}
	if ((state.art || "") === "lightning" && (state.boltArmed || state.charging || state.firing > 0)) {
		const firing = state.firing > 0 && !state.boltArmed;
		const down = firing ? boltFireDown : boltChargeDown;
		const up = firing ? boltFireUp : boltChargeUp;
		const side = firing ? boltFireSide : boltChargeSide;
		const left = firing ? boltFireLeft : boltChargeLeft;
		const img = state.face === 0 ? down : state.face === 3 ? up : state.face === 1 ? left : side;
		if (ready(img)) return { img, flip: false, mul: 1, beam: false };
		const old = state.face === 0 ? boltDown : state.face === 3 ? boltUp : state.face === 1 ? boltLeft : boltSide;
		if (ready(old)) return { img: old, flip: false, mul: 1, beam: false };
	}
	if ((state.art || "") === "fire" && (state.shot || 0) > 0 && ready(fireTapDown)) {
		const down = fireTapDown;
		const up = fireTapUp;
		const side = fireTapSide;
		const left = fireTapLeft;
		if (state.face === 0 && ready(down)) return { img: down, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(up)) return { img: up, flip: false, mul: 1, beam: false };
		if (state.face === 1 && ready(left)) return { img: left, flip: false, mul: 1, beam: false };
		if (ready(side)) return { img: side, flip: state.face === 1, mul: 1, beam: false };
	}
	if ((state.art || "") === "ice" && (state.shot || 0) > 0 && ready(iceTapDown)) {
		const down = iceTapDown;
		const up = iceTapUp;
		const side = iceTapSide;
		const left = iceTapLeft;
		if (state.face === 0 && ready(down)) return { img: down, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(up)) return { img: up, flip: false, mul: 1, beam: false };
		if (state.face === 1 && ready(left)) return { img: left, flip: false, mul: 1, beam: false };
		if (ready(side)) return { img: side, flip: state.face === 1, mul: 1, beam: false };
	}
	if (ready(tapDown) && tapRelease(state)) {
		const down = tapDown;
		const up = tapUp;
		const side = tapSide;
		const left = tapLeft;
		if (state.face === 0 && ready(down)) return { img: down, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(up)) return { img: up, flip: false, mul: 1, beam: false };
		if (state.face === 1 && ready(left)) return { img: left, flip: false, mul: 1, beam: false };
		if (ready(side)) return { img: side, flip: false, mul: 1, beam: false };
	}
	if (state.powering && state.powerStill && ready(powerDown)) return {
		img: dyedCharge(state.kit | 0, state.zone || "pad"),
		flip: false,
		mul: 1,
		beam: false
	};
	if (state.stance > 0 && ready(stanceDown)) return {
		img: stanceDown,
		flip: false,
		mul: 1,
		beam: false
	};
	if (state.charging || state.firing > 0) {
		const art = state.art || "ki";
		const firing = state.firing > 0;
		const pushTap = art === "push" && !!state.pushTap;
		let down;
		let up;
		let side;
		let left = null;
		if (art === "fire") {
			down = fireChargeDown;
			up = fireChargeUp;
			side = fireChargeSide;
			left = fireChargeLeft;
		} else if (art === "push" && !firing) {
			down = pushChargeDown;
			up = pushChargeUp;
			side = pushChargeSide;
			left = pushChargeLeft;
		} else if (art === "push" && firing && pushTap) {
			down = pushTapDown;
			up = pushTapUp;
			side = pushTapSide;
			left = pushTapLeft;
		} else if (art === "push" && firing && !pushTap) {
			down = pushReleaseDown;
			up = pushReleaseUp;
			side = pushReleaseSide;
			left = pushReleaseLeft;
		} else if (art === "ice" && !firing) {
			down = iceChargeDown;
			up = iceChargeUp;
			side = iceChargeSide;
			left = iceChargeLeft;
		} else {
			down = firing ? releaseDown : chargeDown;
			up = firing ? releaseUp : chargeUp;
			side = firing ? releaseSide : chargeSide;
			left = firing ? releaseLeft : chargeLeft;
		}
		const beam = art === "ki" && firing;
		if (state.face === 0 && ready(down)) return { img: down, flip: false, mul: 1, beam };
		if (state.face === 3 && ready(up)) return { img: up, flip: false, mul: 1, beam };
		if (state.face === 1 && ready(left)) return { img: left, flip: false, mul: 1, beam };
		if (ready(side)) return { img: side, flip: state.face === 1, mul: 1, beam };
		return {
			img: firing ? releasePose : chargePose,
			flip: state.face === 1,
			mul: 1,
			beam
		};
	}
	if ((state.art || "ki") === "ki" && state.shot > 0 && ready(releaseDown)) {
		if (state.face === 0) return { img: releaseDown, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(releaseUp)) return { img: releaseUp, flip: false, mul: 1, beam: false };
		if (state.face === 1 && ready(releaseLeft)) return { img: releaseLeft, flip: false, mul: 1, beam: false };
		if (ready(releaseSide)) return { img: releaseSide, flip: false, mul: 1, beam: false };
	}
	if (state.shot > 0) return {
		img: shotPose,
		flip: state.face === 1,
		mul: 1,
		beam: false
	};
	if (state.jab > 0 || state.winding) {
		const posed = strikePose(state);
		if (posed) return posed;
		if (state.face === 0 && ready(meleeDown)) return {
			img: meleeDown,
			flip: false,
			mul: 1,
			beam: false
		};
		if (state.face === 3 && ready(meleeUp)) return {
			img: meleeUp,
			flip: false,
			mul: 1,
			beam: false
		};
		return {
			img: (state.fist ? jabB : jabA) ?? drop,
			flip: state.face === 1,
			mul: 1,
			beam: false
		};
	}
	if (state.guard > 0) return {
		img: guardPose ?? drop,
		flip: state.face === 1,
		mul: 1,
		beam: false
	};
	if (state.pose === "hover") {
		if (state.face === 0 && ready(hoverDown)) return { img: hoverDown, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(hoverUp)) return { img: hoverUp, flip: false, mul: 1, beam: false };
		if (ready(hoverSide)) return { img: hoverSide, flip: state.face === 2, mul: 1, beam: false };
	}
	if (state.gear === "fly") {
		const sonic = !!state.sonic;
		const down = sonic ? flyDown : cruiseDown;
		const up = sonic ? flyUp : cruiseUp;
		const side = sonic ? flySide : cruiseSide;
		const left = sonic ? flyLeft : cruiseLeft;
		if (state.face === 0 && ready(down)) return { img: down, flip: false, mul: 1, beam: false };
		if (state.face === 3 && ready(up)) return { img: up, flip: false, mul: 1, beam: false };
		if (state.face === 1 && ready(left)) return { img: left, flip: false, mul: 1, beam: false };
		if (ready(side)) return { img: side, flip: sonic && state.face === 1, mul: 1, beam: false };
	}
	const pace = state.step % 2;
	if (state.face === 0 && ready(walkDownA) && ready(walkDownB)) return {
		img: pace ? walkDownB : walkDownA,
		flip: false,
		mul: 1,
		beam: false
	};
	if (state.face === 3 && ready(walkUpA) && ready(walkUpB)) return {
		img: pace ? walkUpB : walkUpA,
		flip: false,
		mul: 1,
		beam: false
	};
	if ((state.face === 1 || state.face === 2) && walkSide.length && ready(walkSide[0])) {
		const n = walkSide.length;
		const moving = (state.walkAnim || 0) > 0.02;
		const idx = moving ? Math.floor(state.walkAnim / 0.085) % n : 0;
		const img = ready(walkSide[idx]) ? walkSide[idx] : walkSide[0];
		return {
			img,
			flip: state.face === 1,
			mul: 1,
			beam: false
		};
	}
	if (state.face === 0) return {
		img: walk[frame] ?? drop,
		flip: false,
		mul: 1,
		beam: false
	};
	if (state.face === 3) {
		const base = walk[12] ?? drop;
		return {
			img: state.step ? strideOf(base, state.step % 2) : base,
			flip: false,
			mul: 1,
			beam: false
		};
	}
	if (stride.length >= 2 && stride[0]?.complete && stride[1]?.complete) return {
		img: stride[frame % stride.length] ?? drop,
		flip: state.face === 1,
		mul: 1,
		beam: false
	};
	return {
		img: walk[8 + frame] ?? drop,
		flip: state.face === 1,
		mul: 1,
		beam: false
	};
}
function drawOrb(ctx, x, y, radius, kind) {
	if (kind === "fire" && ready(fireballImg)) {
		const s = radius * 2.05;
		ctx.save();
		ctx.globalCompositeOperation = "lighter";
		ctx.globalAlpha = 0.85;
		ctx.drawImage(fireballImg, x - s / 2, y - s / 2, s, s);
		ctx.restore();
		ctx.drawImage(fireballImg, x - s / 2, y - s / 2, s, s);
		return;
	}
	ctx.fillStyle = "#ffe14a";
	ctx.beginPath();
	ctx.arc(x, y, radius, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#fff8d0";
	ctx.beginPath();
	ctx.arc(x - radius * .15, y - radius * .15, radius * .42, 0, Math.PI * 2);
	ctx.fill();
}
function drawIcicle(ctx, x, y, radius, ang) {
	const len = Math.max(10, radius * 3.4);
	const wid = Math.max(2.5, radius * 0.42);
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(ang);
	ctx.fillStyle = "rgba(176, 220, 255, 0.95)";
	ctx.beginPath();
	ctx.moveTo(len * 0.68, 0);
	ctx.lineTo(-len * 0.28, -wid);
	ctx.lineTo(-len * 0.42, 0);
	ctx.lineTo(-len * 0.28, wid);
	ctx.closePath();
	ctx.fill();
	ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
	ctx.beginPath();
	ctx.moveTo(len * 0.68, 0);
	ctx.lineTo(-len * 0.05, -wid * 0.28);
	ctx.lineTo(-len * 0.05, wid * 0.28);
	ctx.closePath();
	ctx.fill();
	ctx.restore();
}
function folkBeam(ctx, folk, feetX, feetY, height, bodyW, span) {
	if (folk.firing <= 0) return;
	const ang = folk.face === 1 ? Math.PI : folk.face === 2 ? 0 : folk.face === 3 ? -Math.PI / 2 : Math.PI / 2;
	const flip = folk.face === 1;
	const [hx, hy] = (folk.art === "ice" ? iceOrigin : beamOrigin)(folk.face, feetX, feetY, bodyW, height, flip);
	if (folk.art === "ice") {
		drawIce(ctx, hx, hy, ang, (folk.beamLen || .72) * span, Math.max(3, height * .06), folk.beamTravel || .9);
		return;
	}
	if (folk.art === "fire") {
		const clock = typeof performance !== "undefined" ? performance.now() / 1000 : 0;
		drawFlame(ctx, hx, hy, ang, (folk.beamLen || .2) * span, Math.max(6, height * .22), clock);
		return;
	}
	if (folk.art === "push") {
		drawPush(ctx, hx, hy, folk.face, height, (folk.beamLen || .16) * span, folk.beamTravel || .4, false);
		return;
	}
	drawKame(ctx, hx, hy, ang, (folk.beamLen || .24) * span, height * .34, folk.beamTravel || .3);
}
var flashCanvas = null;
var strideCache = /* @__PURE__ */ new Map();
function strideOf(img, phase) {
	if (!img || typeof document === "undefined") return img;
	const size = bitmapSize(img);
	if (!size) return img;
	let pair = strideCache.get(img);
	if (!pair) {
		pair = [makeStride(img, 0), makeStride(img, 1)];
		strideCache.set(img, pair);
	}
	return pair[phase & 1] || img;
}
function makeStride(img, phase) {
	const w = img.naturalWidth || img.width;
	const h = img.naturalHeight || img.height;
	if (w < 2 || h < 2) return img;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d", { willReadFrequently: true });
	if (!g) return img;
	g.drawImage(img, 0, 0);
	const frame = g.getImageData(0, 0, w, h);
	const pix = frame.data;
	const src = new Uint8ClampedArray(pix);
	let x0 = w;
	let y0 = h;
	let x1 = 0;
	let y1 = 0;
	for (let y = 0; y < h; y++) {
		for (let x = 0; x < w; x++) {
			if (src[(y * w + x) * 4 + 3] < 16) continue;
			if (x < x0) x0 = x;
			if (y < y0) y0 = y;
			if (x > x1) x1 = x;
			if (y > y1) y1 = y;
		}
	}
	if (x1 <= x0 || y1 <= y0) return img;
	const bh = y1 - y0 + 1;
	const lift = Math.max(6, bh * 0.08 | 0);
	const legY = y0 + (bh * 0.78 | 0);
	const span = Math.max(1, y1 - legY);
	let sum = 0;
	let n = 0;
	for (let y = legY; y <= y1; y++) {
		for (let x = x0; x <= x1; x++) {
			if (src[(y * w + x) * 4 + 3] > 20) {
				sum += x;
				n++;
			}
		}
	}
	const cx = n ? sum / n : (x0 + x1) / 2;
	pix.fill(0);
	for (let y = 0; y < h; y++) {
		for (let x = 0; x < w; x++) {
			const i = (y * w + x) * 4;
			if (src[i + 3] < 16) continue;
			const lifting = y >= legY && (phase === 0 ? x < cx : x >= cx);
			let nx = x;
			let ny = y;
			if (lifting) {
				const t = (y - legY) / span;
				ny = legY + t * (span - lift) | 0;
				nx = x + (phase === 0 ? -1 : 1);
				if (nx < 0) nx = 0;
				else if (nx >= w) nx = w - 1;
				if (ny < 0) ny = 0;
				else if (ny >= h) ny = h - 1;
			}
			const j = (ny * w + nx) * 4;
			if (pix[j + 3] < src[i + 3]) {
				pix[j] = src[i];
				pix[j + 1] = src[i + 1];
				pix[j + 2] = src[i + 2];
				pix[j + 3] = src[i + 3];
			}
		}
	}
	g.putImageData(frame, 0, 0);
	return cnv;
}
function gaitFrame(sprite, folk) {
	if (!sprite || !folk.gait || folk.ride || folk.pose === "sit" || folk.pose === "sleep") return sprite;
	return strideOf(sprite, folk.step * 6 | 0);
}
var castShade = 0;
function paint(ctx, img, x, y, height, flip, flash = false) {
	const size = bitmapSize(img);
	if (!size) return 0;
	const w = height * (size[0] / size[1]);
	const dim = castShade > 0.05 && !flash;
	if (dim) {
		ctx.save();
		ctx.filter = `brightness(${(1 - Math.min(0.62, castShade * 0.58)).toFixed(3)})`;
	}
	let drawn = 0;
	if (flash && typeof document !== "undefined") {
		if (!flashCanvas) flashCanvas = document.createElement("canvas");
		const pw = Math.max(1, Math.ceil(w));
		const ph = Math.max(1, Math.ceil(height));
		if (flashCanvas.width !== pw) flashCanvas.width = pw;
		if (flashCanvas.height !== ph) flashCanvas.height = ph;
		const g = flashCanvas.getContext("2d");
		if (g) {
			g.globalCompositeOperation = "source-over";
			g.clearRect(0, 0, pw, ph);
			g.imageSmoothingEnabled = false;
			g.save();
			if (flip) {
				g.translate(pw, 0);
				g.scale(-1, 1);
			}
			g.drawImage(img, 0, 0, pw, ph);
			g.restore();
			g.globalCompositeOperation = "source-atop";
			g.fillStyle = "#ffffff";
			g.fillRect(0, 0, pw, ph);
			g.globalCompositeOperation = "source-over";
			ctx.drawImage(flashCanvas, x - w / 2, y - height, w, height);
			drawn = w;
		}
	}
	if (!drawn && !flip) {
		if (ctx.imageSmoothingEnabled) ctx.imageSmoothingEnabled = false;
		ctx.drawImage(img, x - w / 2, y - height, w, height);
		drawn = w;
	} else if (!drawn) {
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(-1, 1);
		ctx.imageSmoothingEnabled = false;
		ctx.drawImage(img, -w / 2, -height, w, height);
		ctx.restore();
		drawn = w;
	}
	if (dim) ctx.restore();
	return drawn;
}
var inkMemo = new WeakMap();
function inkBlack(img) {
	if (!img) return img;
	const hit = inkMemo.get(img);
	if (hit) return hit;
	const size = bitmapSize(img);
	if (!size || typeof document === "undefined") return img;
	const c = document.createElement("canvas");
	c.width = size[0];
	c.height = size[1];
	const g = c.getContext("2d", { willReadFrequently: true });
	if (!g) return img;
	g.drawImage(img, 0, 0, c.width, c.height);
	const data = g.getImageData(0, 0, c.width, c.height);
	const px = data.data;
	for (let i = 0; i < px.length; i += 4) {
		if (px[i + 3] < 16) continue;
		const r = px[i];
		const g0 = px[i + 1];
		const b = px[i + 2];
		const skin = r > 80 && r > g0 + 10 && r > b + 14 && g0 > 35 && b < r * .95 && r < 250;
		if (skin) {
			px[i] = Math.min(255, r * .9);
			px[i + 1] = Math.min(255, g0 * .86);
			px[i + 2] = Math.min(255, b * .82);
		} else {
			const lum = r * .3 + g0 * .5 + b * .2;
			const v = 6 + lum * .14;
			px[i] = v * .72;
			px[i + 1] = v * .78;
			px[i + 2] = v;
		}
	}
	g.putImageData(data, 0, 0);
	inkMemo.set(img, c);
	return c;
}
function vantSprite(folk) {
	const kit = folk.skin | 0;
	const born = peopleSprite(kit, folk.face, folk.gender);
	if (born && born.img) return { img: inkBlack(wear(born)), flip: !!born.flip };
	const civ = civOf(kit > 8 ? kit % 9 : kit, folk.face);
	return { img: inkBlack(civ), flip: folk.face === 1 };
}
function drawHood(ctx, fx, fy, height, face) {
	ctx.save();
	ctx.translate(fx, fy - height * .78);
	ctx.fillStyle = "#07080c";
	ctx.beginPath();
	if (face === 3) ctx.ellipse(0, height * .02, height * .2, height * .16, 0, 0, Math.PI * 2);
	else if (face === 0) {
		ctx.ellipse(0, 0, height * .18, height * .11, 0, Math.PI, Math.PI * 2);
		ctx.lineTo(height * .16, height * .1);
		ctx.quadraticCurveTo(0, height * .16, -height * .16, height * .1);
	} else {
		const s = face === 1 ? -1 : 1;
		ctx.ellipse(s * height * .02, 0, height * .16, height * .12, 0, Math.PI * .9, Math.PI * 2.05);
		ctx.quadraticCurveTo(s * height * .08, height * .14, -s * height * .02, height * .05);
	}
	ctx.fill();
	ctx.restore();
}
function drawPlasma(ctx, x, y, r, ang) {
	if (ready(plasmaBolt)) {
		const w = Math.max(22, r * 7.4);
		const aspect = plasmaBolt.naturalWidth / Math.max(1, plasmaBolt.naturalHeight);
		const h = w / aspect;
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(ang || 0);
		ctx.imageSmoothingEnabled = true;
		ctx.drawImage(plasmaBolt, -w * 0.62, -h / 2, w, h);
		ctx.restore();
		return;
	}
	ctx.save();
	ctx.fillStyle = "rgba(255, 48, 32, 0.4)";
	ctx.beginPath();
	ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#fff1ea";
	ctx.beginPath();
	ctx.arc(x, y, r, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function podKeyOf(land) {
	return `${land.place}|${land.zone}|${land.warSeed || 1}`;
}
const POD_FALL = 0.62;
const POD_HATCH = 0.4;
function releaseSealed() {
	for (const folk of folks) {
		if (!folk.sealed) continue;
		folk.sealed = false;
		if (folk.x < 0 || folk.y < 0) {
			folk.x = folk.homeX > 0 ? folk.homeX : .5;
			folk.y = folk.homeY > 0 ? folk.homeY : .55;
		}
	}
}
function holdSealed(land) {
	for (const pod of land.pods || []) {
		if (pod.opened) continue;
		const folk = folks.find((one) => one.id === pod.folkId);
		if (!folk || folk.hp <= 0) continue;
		folk.sealed = true;
		folk.x = -4;
		folk.y = -4;
		folk.ball = 0;
		folk.firing = 0;
		folk.gait = false;
	}
}
function podSite(land, folk, i, taken) {
	const { cols, rows } = metrics(land.zone);
	const cells = openCells(land);
	let best = null;
	let score = -1;
	const seed = kinHash(`${folk.id}|pod|${i}|${land.warSeed || 1}`);
	for (let n = 0; n < cells.length; n++) {
		const cell = cells[(seed + n * 5) % cells.length];
		const d = Math.hypot((cell.x - land.x) * cols, (cell.y - land.y) * rows);
		if (d < 2.6 || d > 8.2) continue;
		if (taken.some((p) => Math.hypot((p.x - cell.x) * cols, (p.y - cell.y) * rows) < 2.1)) continue;
		const s = 6 - Math.abs(d - 5);
		if (s > score) {
			score = s;
			best = cell;
		}
	}
	if (best) return best;
	return { x: folk.homeX || folk.x, y: folk.homeY || folk.y };
}
var podScrap = new Set();
var podHull = new Map();
const POD_HP = 72;
function podStaticKey(land, x, y) {
	return `${land.place}|${land.zone}|${Math.round(x * 400)}|${Math.round(y * 400)}`;
}
function podLift(land, pod) {
	const age = (land.clock || 0) - (pod.go || 0);
	if (age < 0 || pod.hit || age >= POD_FALL) return 0;
	const u = Math.min(1, age / POD_FALL);
	const ease = u * u * u;
	return (1 - ease) * TILE * 6.8;
}
function podBoxOf(land, x, y, lift) {
	const { cols, rows } = metrics(land.zone);
	const aw = cols * TILE;
	const ah = rows * TILE;
	const px = x * aw;
	const py = y * ah - (lift || 0);
	const w = TILE * 1.05;
	const h = TILE * 1.45;
	return { x: px - w / 2, y: py - h * 0.82, w, h };
}
function burstPod(land, x, y, lift) {
	const { cols, rows } = metrics(land.zone);
	const up = (lift || 0) / TILE;
	wreckProp(land, {
		id: "pod",
		kind: "rocket",
		c: x * cols - 0.55,
		r: y * rows - 1.05 - up,
		cw: 1.1,
		ch: 1.15,
		tall: 1.3
	}, false);
}
function killPod(land, pod) {
	if (!pod || pod.dead) return;
	const hatching = !pod.opened;
	pod.dead = true;
	pod.opened = true;
	pod.hp = 0;
	if (hatching) {
		const folk = folks.find((one) => one.id === pod.folkId);
		if (folk && folk.hp > 0) {
			folk.podDead = true;
			folk.sealed = false;
			folk.hp = 0;
			folk.x = -8;
			folk.y = -8;
			folk.ball = 0;
			folk.firing = 0;
			gone.add(`${land.place}:${folk.id}`);
			folkHp.set(`${land.place}:${folk.id}`, 0);
		}
	}
	burstPod(land, pod.x, pod.y, podLift(land, pod));
}
function nickPod(land, pod, amount) {
	if (!pod || pod.dead) return;
	if ((land.clock || 0) < (pod.go || 0)) return;
	if (pod.swing === land.swing) return;
	pod.swing = land.swing;
	pod.hp = (pod.hp == null ? POD_HP : pod.hp) - amount;
	if (pod.hp <= 0) killPod(land, pod);
}
function nickStaticPod(land, x, y, amount) {
	const key = podStaticKey(land, x, y);
	if (podScrap.has(key)) return;
	if (podHull.get(key + ":hit") === land.swing) return;
	podHull.set(key + ":hit", land.swing);
	const hp = (podHull.get(key) == null ? POD_HP : podHull.get(key)) - amount;
	if (hp <= 0) {
		podScrap.add(key);
		podHull.delete(key);
		podHull.delete(key + ":hit");
		burstPod(land, x, y, 0);
	} else podHull.set(key, hp);
}
function eachPod(land, fn) {
	for (const pod of land.pods || []) {
		if (pod.dead || (land.clock || 0) < (pod.go || 0)) continue;
		fn(pod);
	}
}
function eachStaticPod(land, fn) {
	const live = land.pods || [];
	for (const spot of podList(land)) {
		if (podScrap.has(podStaticKey(land, spot.x, spot.y))) continue;
		if (live.some((pod) => !pod.dead && Math.hypot(pod.x - spot.x, pod.y - spot.y) < 0.07)) continue;
		fn(spot);
	}
}
function touchPods(land, boxes, amount) {
	if (!land || !land.war || land.warFlee || !boxes || !boxes.length || !(amount > 0)) return;
	eachPod(land, (pod) => {
		const box = podBoxOf(land, pod.x, pod.y, podLift(land, pod));
		if (boxes.some((hit) => overlap(hit, box))) nickPod(land, pod, amount);
	});
	eachStaticPod(land, (spot) => {
		const box = podBoxOf(land, spot.x, spot.y, 0);
		if (boxes.some((hit) => overlap(hit, box))) nickStaticPod(land, spot.x, spot.y, amount);
	});
}
function blastPods(land, radius, amount) {
	if (!land || !land.war || land.warFlee || !(radius > 0) || !(amount > 0)) return;
	const { cols, rows } = metrics(land.zone);
	const near = (x, y, lift) => {
		const dx = (x - land.x) * cols;
		const dy = (y - land.y) * rows;
		return Math.hypot(dx, dy, ((lift || 0) / TILE) * 0.7) <= radius + 0.65;
	};
	eachPod(land, (pod) => {
		if (near(pod.x, pod.y, podLift(land, pod))) nickPod(land, pod, amount);
	});
	eachStaticPod(land, (spot) => {
		if (near(spot.x, spot.y, 0)) nickStaticPod(land, spot.x, spot.y, amount);
	});
}
function spawnPods(land) {
	const pool = folks.filter((folk) => folk.camp === "vant" && folk.hp > 0 && !folk.boss && !folk.ward);
	pool.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
	const n = Math.min(pool.length, 2 + (kinHash(podKeyOf(land)) % 2));
	const taken = [];
	const now = land.clock || 0;
	let wait = 0.5;
	if (land.dropping) {
		const left = land.dropWait ? 2.6 : Math.max(0, DROP_END - (land.dropT || 0));
		wait = left + 0.55;
	}
	const pods = [];
	for (let i = 0; i < n; i++) {
		const folk = pool[i];
		const site = podSite(land, folk, i, taken);
		folk.homeX = site.x;
		folk.homeY = site.y;
		folk.sealed = true;
		folk.x = -4;
		folk.y = -4;
		const pod = {
			id: `pod-${folk.id}`,
			folkId: folk.id,
			x: site.x,
			y: site.y,
			go: now + wait + i * 1.4,
			t: 0,
			sonic: false,
			hit: false,
			opened: false,
			dead: false,
			hp: POD_HP,
			swing: -1
		};
		taken.push(pod);
		pods.push(pod);
	}
	return pods;
}
function openPod(land, pod) {
	pod.opened = true;
	const folk = folks.find((one) => one.id === pod.folkId);
	if (!folk || folk.hp <= 0) return;
	folk.sealed = false;
	folk.x = pod.x;
	folk.y = Math.min(.96, pod.y + .03);
	folk.homeX = folk.x;
	folk.homeY = folk.y;
	folk.face = 0;
	folk.gait = true;
	folk.say = folk.arm === "psword" ? "Blade out." : "Plasma live.";
	folk.sayT = 1.35;
	folk.sayCd = 2.4;
}
function syncPods(land, dt) {
	if ((land.podQuake || 0) > 0) land.podQuake = Math.max(0, land.podQuake - dt * 0.34);
	if (land.preview || land.intro === "alert" || land.pendingWar) {
		land.podJet = 0;
		return;
	}
	if (!land.war || land.warFlee) {
		land.podJet = 0;
		releaseSealed();
		if (land.pods) for (const pod of land.pods) pod.opened = true;
		return;
	}
	const key = podKeyOf(land);
	if (land.podKey !== key) {
		const saved = podSeen.get(key);
		if (saved) land.pods = saved;
		else {
			land.pods = spawnPods(land);
			hear(land, "sonic-arm");
		}
		land.podKey = key;
		podSeen.set(key, land.pods);
	}
	holdSealed(land);
	let jet = 0;
	const now = land.clock || 0;
	for (const pod of land.pods || []) {
		if (pod.opened) continue;
		const age = now - pod.go;
		if (age < 0) continue;
		pod.t = age;
		if (age < POD_FALL) {
			jet = 1;
			if (!pod.sonic && age >= POD_FALL * 0.62) {
				pod.sonic = true;
				hear(land, "sonic-pod");
			}
		} else if (!pod.hit) {
			pod.hit = true;
			if (age < POD_FALL + 0.4) {
				hear(land, "land-hit");
				land.podQuake = Math.max(land.podQuake || 0, 1);
				land.quake = Math.max(land.quake || 0, 1.05);
			}
		}
		if (age >= POD_FALL + POD_HATCH) openPod(land, pod);
	}
	land.podJet = jet;
}
var podLists = /* @__PURE__ */ new Map();
function podList(land) {
	const key = `${land.place}|${land.zone}|${land.door | 0}|${land.kit | 0}|${land.warSeed || 1}`;
	const hit = podLists.get(key);
	if (hit) return hit;
	const { cols, rows } = metrics(land.zone);
	let seed = kinHash(`${land.place}|${land.zone}|${land.warSeed || 1}|pod`);
	const rng = () => {
		seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
		return seed / 4294967296;
	};
	const n = 2 + (seed % 3);
	const out = [];
	for (let i = 0; i < n; i++) {
		for (let t = 0; t < 24; t++) {
			const c = 1 + ((rng() * Math.max(1, cols - 2)) | 0);
			const r = 1 + ((rng() * Math.max(1, rows - 2)) | 0);
			const pos = centerOf(land.zone, c, r);
			if (solid(land, pos.x, pos.y)) continue;
			out.push(pos);
			break;
		}
	}
	if (propKey) {
		if (podLists.size > 64) podLists.clear();
		podLists.set(key, out);
	}
	return out;
}
function stampPod(ctx, x, y, scale) {
	const dw = TILE * 1.45 * scale;
	if (ready(podImg)) {
		const dh = dw * (podImg.naturalHeight / Math.max(1, podImg.naturalWidth));
		ctx.drawImage(podImg, x - dw / 2, y - dh * .78, dw, dh);
		return dh;
	}
	ctx.save();
	ctx.fillStyle = "#12151c";
	ctx.beginPath();
	ctx.ellipse(x, y - dw * .32, dw * .36, dw * .52, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
	return dw * .9;
}
function drawPods(ctx, land, aw, ah) {
	if ((!land.war && !land.warFlee) || land.preview) return;
	const live = land.pods || [];
	if (ready(podImg)) {
		const spots = podList(land);
		for (const spot of spots) {
			if (podScrap.has(podStaticKey(land, spot.x, spot.y))) continue;
			if (live.some((pod) => !pod.dead && Math.hypot(pod.x - spot.x, pod.y - spot.y) < .07)) continue;
			stampPod(ctx, spot.x * aw, spot.y * ah, 1);
		}
	}
	for (const pod of live) {
		if (pod.dead || (land.clock || 0) < pod.go || !pod.hit) continue;
		const x = pod.x * aw;
		const y = pod.y * ah;
		stampPod(ctx, x, y, 1);
		if (!pod.opened) {
			const u = Math.min(1, Math.max(0, (pod.t - POD_FALL) / POD_HATCH));
			ctx.save();
			ctx.globalCompositeOperation = "lighter";
			ctx.fillStyle = `rgba(140, 230, 255, ${0.35 + u * 0.45})`;
			ctx.fillRect(x - 2 - u * 5, y - TILE * .55, 4 + u * 10, TILE * .42);
			ctx.restore();
		}
	}
}
function drawFallingPods(ctx, land, aw, ah) {
	if (!land.war || land.preview) return;
	for (const pod of land.pods || []) {
		if (pod.dead) continue;
		if ((land.clock || 0) < pod.go || pod.hit) {
			if (pod.hit && pod.t - POD_FALL < 0.32) {
				const age = pod.t - POD_FALL;
				const a = 1 - age / 0.32;
				const x = pod.x * aw;
				const y = pod.y * ah;
				ctx.save();
				ctx.globalCompositeOperation = "lighter";
				ctx.fillStyle = `rgba(255,255,255,${0.45 * a})`;
				ctx.beginPath();
				ctx.arc(x, y - TILE * .2, TILE * (0.35 + age * 3.2), 0, Math.PI * 2);
				ctx.fill();
				ctx.strokeStyle = `rgba(190, 244, 255, ${0.7 * a})`;
				ctx.lineWidth = 3;
				ctx.beginPath();
				ctx.arc(x, y - TILE * .15, TILE * (0.55 + age * 2.4), 0, Math.PI * 2);
				ctx.stroke();
				ctx.restore();
			}
			continue;
		}
		const u = Math.min(1, (pod.t || 0) / POD_FALL);
		const ease = u * u * u;
		const x = pod.x * aw;
		const groundY = pod.y * ah;
		const y = groundY - (1 - ease) * TILE * 6.8;
		const scale = 0.18 + 0.9 * ease;
		ctx.save();
		ctx.globalCompositeOperation = "lighter";
		const tail = TILE * (1.6 + ease * 5.2);
		const streak = ctx.createLinearGradient(x, y - tail, x, y + TILE * .2);
		streak.addColorStop(0, "rgba(255,255,255,0)");
		streak.addColorStop(.55, `rgba(210, 246, 255, ${0.28 + ease * 0.35})`);
		streak.addColorStop(1, "rgba(255,255,255,0.9)");
		ctx.strokeStyle = streak;
		ctx.lineWidth = 2 + ease * 5;
		ctx.beginPath();
		ctx.moveTo(x, y - tail);
		ctx.lineTo(x, Math.min(groundY, y + TILE * .15));
		ctx.stroke();
		ctx.restore();
		stampPod(ctx, x, y, scale);
	}
}
function handPoint(feetX, feetY, bodyW, height, fx, fy, flip) {
	const x = (flip ? -1 : 1) * (-bodyW / 2 + fx * bodyW);
	const y = -height + fy * height;
	return [feetX + x, feetY + y];
}
var boltMemo = /* @__PURE__ */ new WeakMap();
function boltAnchor(img, face) {
	const faceN = face | 0;
	if (!img || typeof HTMLCanvasElement === "undefined" || !(img instanceof HTMLCanvasElement) || img.width < 2 || img.height < 2) return null;
	let bag = boltMemo.get(img);
	if (bag && bag[faceN]) return bag[faceN];
	const found = scanBoltHand(img, faceN);
	if (!found) return null;
	if (!bag) {
		bag = {};
		boltMemo.set(img, bag);
	}
	bag[faceN] = found;
	return found;
}
function scanBoltHand(img, face) {
	const w = img.width;
	const h = img.height;
	const g = img.getContext("2d", { willReadFrequently: true });
	if (!g) return null;
	let data;
	try {
		data = g.getImageData(0, 0, w, h).data;
	} catch {
		return null;
	}
	const opaque = (x, y) => data[(y * w + x) * 4 + 3] > 24;
	let minX = w;
	let minY = h;
	let maxX = -1;
	let maxY = -1;
	for (let y = 0; y < h; y++) {
		let n = 0;
		let rowMin = w;
		let rowMax = -1;
		for (let x = 0; x < w; x++) {
			if (!opaque(x, y)) continue;
			n++;
			if (x < rowMin) rowMin = x;
			if (x > rowMax) rowMax = x;
		}
		if (n < 8) continue;
		if (n > w * 0.9) {
			let near = 0;
			for (let dy = 1; dy <= 6 && y + dy < h; dy++) {
				for (let x = 0; x < w; x += 4) if (opaque(x, y + dy)) near++;
			}
			if (near < 8) continue;
		}
		if (rowMin < minX) minX = rowMin;
		if (rowMax > maxX) maxX = rowMax;
		if (y < minY) minY = y;
		if (y > maxY) maxY = y;
	}
	if (maxX < 0) return null;
	const span = Math.max(1, maxY - minY);
	let y0 = minY;
	let y1 = minY + span * 0.5;
	let wantRight = face === 2;
	if (face === 0) {
		y0 = minY + span * 0.3;
		y1 = minY + span * 0.68;
		wantRight = true;
	} else if (face === 3) {
		y0 = minY;
		y1 = minY + span * 0.55;
		wantRight = false;
	} else if (face === 1) wantRight = false;
	const mid = (y0 + y1) / 2;
	let best = null;
	const yA = Math.max(0, Math.floor(y0));
	const yB = Math.min(h - 1, Math.ceil(y1));
	for (let y = yA; y <= yB; y++) {
		for (let x = minX; x <= maxX; x++) {
			if (!opaque(x, y)) continue;
			if (!best) {
				best = [x, y];
				continue;
			}
			const better = wantRight ? x > best[0] : x < best[0];
			const tie = x === best[0] && Math.abs(y - mid) < Math.abs(best[1] - mid);
			if (better || tie) best = [x, y];
		}
	}
	if (!best) return null;
	return { fx: (best[0] + 0.5) / w, fy: (best[1] + 0.5) / h };
}
function worldY(land, viewH, ah) {
	if (!land.dropping || land.dropWait || (land.dropT || 0) >= DROP_FALL) return land.y;
	const fall = Math.min(1, land.dropT / DROP_FALL);
	const eased = fall * fall;
	const span = viewH && ah ? (viewH * 0.3) / ah : 0.16;
	const start = Math.max(0.012, land.y - span);
	return start + (land.y - start) * eased;
}
function beamOrigin(face, feetX, feetY, bodyW, height, flip) {
	if (face === 0) return handPoint(feetX, feetY, bodyW, height, .5, .42, false);
	if (face === 3) return handPoint(feetX, feetY, bodyW, height, .62, .34, false);
	const fx = face === 1 && !flip ? .12 : .9;
	const fy = face === 1 && !flip ? .4 : .48;
	return handPoint(feetX, feetY, bodyW || height * .5, height, fx, fy, flip);
}
function fireOrigin(face, feetX, feetY, bodyW, height, flip) {
	if (face === 0) return handPoint(feetX, feetY, bodyW, height, .5, .5, false);
	if (face === 3) return handPoint(feetX, feetY, bodyW, height, .5, .42, false);
	if (face === 1 && !flip) return handPoint(feetX, feetY, bodyW, height, .08, .48, false);
	return handPoint(feetX, feetY, bodyW || height * .5, height, .92, .48, flip);
}
var palmMemo = /* @__PURE__ */ new WeakMap();
function fireHand(img, face, feetX, feetY, bodyW, height, flip) {
	const src = img && img._stageId ? img : stageOne(img);
	const look = flip ? 2 : face | 0;
	const anchor = palmAnchor(src, look);
	if (anchor && bodyW > 0) return handPoint(feetX, feetY, bodyW, height, anchor.fx, anchor.fy, !!flip);
	return fireOrigin(face, feetX, feetY, bodyW, height, flip);
}
function palmAnchor(img, face) {
	const faceN = face | 0;
	if (!img || typeof HTMLCanvasElement === "undefined" || !(img instanceof HTMLCanvasElement) || img.width < 2 || img.height < 2) return null;
	let bag = palmMemo.get(img);
	if (bag && bag[faceN]) return bag[faceN];
	const found = scanPalm(img, faceN);
	if (!found) return null;
	if (!bag) {
		bag = {};
		palmMemo.set(img, bag);
	}
	bag[faceN] = found;
	return found;
}
function scanPalm(img, face) {
	const w = img.width;
	const h = img.height;
	const g = img.getContext("2d", { willReadFrequently: true });
	if (!g) return null;
	let data;
	try {
		data = g.getImageData(0, 0, w, h).data;
	} catch {
		return null;
	}
	const opaque = (x, y) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3] > 24;
	let minX = w;
	let minY = h;
	let maxX = -1;
	let maxY = -1;
	for (let y = 0; y < h; y++) {
		let n = 0;
		let rowMin = w;
		let rowMax = -1;
		for (let x = 0; x < w; x++) {
			if (!opaque(x, y)) continue;
			n++;
			if (x < rowMin) rowMin = x;
			if (x > rowMax) rowMax = x;
		}
		if (n < 6) continue;
		if (rowMin < minX) minX = rowMin;
		if (rowMax > maxX) maxX = rowMax;
		if (y < minY) minY = y;
		if (y > maxY) maxY = y;
	}
	if (maxX < 0) return null;
	const span = Math.max(1, maxY - minY);
	const y0 = face === 0 ? minY + span * 0.12 : face === 3 ? minY + span * 0.1 : minY + span * 0.04;
	const y1 = face === 0 ? minY + span * 0.36 : face === 3 ? minY + span * 0.34 : minY + span * 0.64;
	const pts = [];
	for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(h - 1, Math.ceil(y1)); y++) {
		for (let x = minX; x <= maxX; x++) if (opaque(x, y)) pts.push(x, y);
	}
	if (pts.length < 8) return null;
	let ax = 0;
	let ay = 0;
	let n = 0;
	if (face === 1 || face === 2) {
		const want = face === 2 ? 1 : -1;
		let edge = face === 2 ? -1 : w;
		for (let i = 0; i < pts.length; i += 2) {
			const x = pts[i];
			if (want > 0 ? x > edge : x < edge) edge = x;
		}
		for (let i = 0; i < pts.length; i += 2) {
			const x = pts[i];
			const y = pts[i + 1];
			if (Math.abs(x - edge) > 14) continue;
			ax += x;
			ay += y;
			n++;
		}
	} else {
		const mid = (minX + maxX) / 2;
		const half = (maxX - minX) * (face === 0 ? 0.2 : 0.26);
		for (let i = 0; i < pts.length; i += 2) {
			const x = pts[i];
			if (Math.abs(x - mid) > half) continue;
			ax += x;
			ay += pts[i + 1];
			n++;
		}
	}
	if (n < 4) return null;
	return { fx: ax / n / w, fy: ay / n / h };
}
function iceOrigin(face, feetX, feetY, bodyW, height, flip) {
	if (face === 0) return handPoint(feetX, feetY, bodyW, height, .5, .42, false);
	if (face === 3) return handPoint(feetX, feetY, bodyW, height, .5, .28, false);
	if (face === 1 && !flip) return handPoint(feetX, feetY, bodyW, height, .06, .36, false);
	return handPoint(feetX, feetY, bodyW || height * .5, height, .94, .36, flip);
}
var iceMemo = /* @__PURE__ */ new WeakMap();
function iceHand(img, face, feetX, feetY, bodyW, height, flip) {
	const src = img && img._stageId ? img : stageOne(img);
	const look = flip ? 2 : face | 0;
	const anchor = iceAnchor(src, look) || palmAnchor(src, look);
	if (anchor && bodyW > 0) return handPoint(feetX, feetY, bodyW, height, anchor.fx, anchor.fy, !!flip);
	return iceOrigin(face, feetX, feetY, bodyW, height, flip);
}
function iceAnchor(img, face) {
	const faceN = face | 0;
	if (!img || typeof HTMLCanvasElement === "undefined" || !(img instanceof HTMLCanvasElement) || img.width < 2 || img.height < 2) return null;
	let bag = iceMemo.get(img);
	if (bag && bag[faceN]) return bag[faceN];
	const found = scanIcePalm(img, faceN);
	if (!found) return null;
	if (!bag) {
		bag = {};
		iceMemo.set(img, bag);
	}
	bag[faceN] = found;
	return found;
}
function scanIcePalm(img, face) {
	const w = img.width;
	const h = img.height;
	const g = img.getContext("2d");
	if (!g) return null;
	let data;
	try {
		data = g.getImageData(0, 0, w, h).data;
	} catch {
		return null;
	}
	const opaque = (x, y) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3] > 24;
	let minX = w;
	let minY = h;
	let maxX = -1;
	let maxY = -1;
	for (let y = 0; y < h; y++) {
		for (let x = 0; x < w; x++) {
			if (!opaque(x, y)) continue;
			if (x < minX) minX = x;
			if (x > maxX) maxX = x;
			if (y < minY) minY = y;
			if (y > maxY) maxY = y;
		}
	}
	if (maxX < 0) return null;
	const span = Math.max(1, maxY - minY);
	if (face === 1 || face === 2) {
		const y0 = minY + span * 0.1;
		const y1 = minY + span * 0.5;
		let edge = face === 2 ? -1 : w;
		for (let y = y0 | 0; y <= y1; y++) {
			for (let x = minX; x <= maxX; x++) {
				if (!opaque(x, y)) continue;
				if (face === 2 ? x > edge : x < edge) edge = x;
			}
		}
		let ax = 0;
		let ay = 0;
		let n = 0;
		for (let y = y0 | 0; y <= y1; y++) {
			for (let x = minX; x <= maxX; x++) {
				if (!opaque(x, y) || Math.abs(x - edge) > 16) continue;
				ax += x;
				ay += y;
				n++;
			}
		}
		if (n < 4) return null;
		return { fx: ax / n / w, fy: ay / n / h };
	}
	const yA = minY + span * (face === 3 ? 0.16 : 0.22);
	const yB = minY + span * (face === 3 ? 0.46 : 0.55);
	let bestY = (yA + yB) / 2;
	let bestW = -1;
	for (let y = yA | 0; y <= yB; y++) {
		let a = -1;
		let b = -1;
		for (let x = minX; x <= maxX; x++) {
			if (!opaque(x, y)) continue;
			if (a < 0) a = x;
			b = x;
		}
		const width = b - a;
		if (width > bestW) {
			bestW = width;
			bestY = y;
		}
	}
	const mid = (minX + maxX) / 2;
	const half = Math.max(8, (maxX - minX) * 0.22);
	let ax = 0;
	let ay = 0;
	let n = 0;
	const y0 = Math.max(0, bestY - span * 0.04);
	const y1 = Math.min(h - 1, bestY + span * 0.05);
	for (let y = y0 | 0; y <= y1; y++) {
		for (let x = minX; x <= maxX; x++) {
			if (!opaque(x, y) || Math.abs(x - mid) > half) continue;
			ax += x;
			ay += y;
			n++;
		}
	}
	if (n < 4) return null;
	return { fx: ax / n / w, fy: ay / n / h };
}
var wake = [];
var motes = [];
var prints = [];
var sandMark = new Map();
function backTile(face) {
	if (face === 1) return { x: 1, y: 0 };
	if (face === 2) return { x: -1, y: 0 };
	if (face === 3) return { x: 0, y: 1 };
	return { x: 0, y: -1 };
}
function moteKind(mat) {
	if (mat === "grass" || mat === "moss") return "grass";
	if (mat === "soil" || mat === "gravel") return "dirt";
	if (mat === "water") return "water";
	if (mat === "sand") return "sand";
	if (mat === "wood") return "wood";
	if (mat === "stone" || mat === "cut" || mat === "crystal" || mat === "metal" || mat === "deck") return "stone";
	return "dirt";
}
function stepMotes(land, dt) {
	for (let i = motes.length - 1; i >= 0; i--) {
		const m = motes[i];
		m.x += m.vx * dt;
		m.y += m.vy * dt;
		m.life -= dt;
		if (m.life <= 0) motes.splice(i, 1);
	}
	const falling = land.dropping && !land.dropWait && (land.dropT || 0) < DROP_FALL;
	const flying = land.gear === "fly" && land.pose !== "hover" && !land.dropping;
	if (!flying && !falling) return;
	const mat = falling ? "stone" : footGround(land.zone, land.x, land.y, land.kit | 0);
	const kind = moteKind(mat);
	if (!kind) return;
	const sonic = falling || !!land.sonic;
	land.moteT = (land.moteT || 0) + dt;
	if (land.moteT < (sonic ? 0.02 : 0.04)) return;
	land.moteT = 0;
	const { cols, rows } = metrics(land.zone);
	const b = falling ? { x: 0, y: -1 } : backTile(land.face);
	const hereY = falling ? worldY(land) : land.y;
	const count = sonic ? 8 : 3;
	for (let n = 0; n < count; n++) {
		const side = (Math.random() - 0.5) * (sonic ? 0.9 : 0.55);
		const sx = b.y * side;
		const sy = -b.x * side;
		const kick = sonic ? 1.7 : 1;
		motes.push({
			x: land.x + (b.x * (sonic ? 0.42 : 0.28) + sx) / cols,
			y: hereY + (b.y * (sonic ? 0.42 : 0.28) + sy) / rows,
			vx: (b.x * (0.35 + Math.random() * 0.45) * kick + (Math.random() - 0.5) * 0.2) / cols,
			vy: (b.y * (0.35 + Math.random() * 0.45) * kick + (Math.random() - 0.5) * 0.2) / rows,
			life: (sonic ? 0.48 : 0.28) + Math.random() * (sonic ? 0.36 : 0.22),
			kind,
			blue: mat === "moss" || mat === "crystal",
			size: (sonic ? 0.9 : 0.55) + Math.random() * (sonic ? 1.4 : 0.9),
			blade: Math.random() < 0.55
		});
	}
	if (motes.length > (sonic ? 140 : 80)) motes.splice(0, motes.length - (sonic ? 140 : 80));
}
function stepPrints(dt) {
	for (let i = prints.length - 1; i >= 0; i--) {
		prints[i].life -= dt / 2;
		if (prints[i].life <= 0) prints.splice(i, 1);
	}
}
function stampSand(land, x, y, face, key, beast) {
	if (key === "one" && land.gear !== "walk") return;
	if (footGround(land.zone, x, y, land.kit | 0) !== "sand") return;
	const { cols, rows } = metrics(land.zone);
	const prev = sandMark.get(key) || { x: -9, y: -9, side: 0 };
	if (Math.hypot((x - prev.x) * cols, (y - prev.y) * rows) < 0.42) return;
	const side = prev.side ? 0 : 1;
	sandMark.set(key, { x, y, side });
	prints.push({ x, y, face, side, who: beast ? "beast" : "folk", life: 1 });
	if (prints.length > 70) prints.shift();
}
function drawGroundFx(ctx, aw, ah) {
	for (const p of prints) {
		ctx.save();
		ctx.translate(p.x * aw, p.y * ah);
		ctx.rotate(heading(p.face));
		ctx.globalAlpha = 0.42 * Math.max(0, p.life);
		ctx.fillStyle = "rgba(92, 64, 34, 0.8)";
		const wide = p.who === "beast" ? 5.2 : 3.4;
		const long = p.who === "beast" ? 7.4 : 6.2;
		const side = p.side ? wide * 0.7 : -wide * 0.7;
		ctx.beginPath();
		ctx.ellipse(side, 1, wide * 0.46, long * 0.42, 0, 0, Math.PI * 2);
		ctx.fill();
		if (p.who !== "beast") {
			ctx.beginPath();
			ctx.ellipse(side * 0.85, -5.5, wide * 0.28, 2.4, 0, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.restore();
	}
	for (const m of motes) {
		const x = m.x * aw;
		const y = m.y * ah;
		const a = Math.max(0, m.life / 0.5) * (m.kind === "water" ? 0.28 : 0.4);
		ctx.save();
		ctx.globalAlpha = a;
		ctx.translate(x, y);
		if (m.kind === "grass") {
			ctx.rotate((m.side || 0) + m.size);
			ctx.fillStyle = m.blue ? "#3c7ea4" : "#5d7a32";
			if (m.blade) {
				ctx.fillRect(-0.6, -4 * m.size, 1.3, 8 * m.size);
			} else {
				ctx.beginPath();
				ctx.ellipse(0, 0, 2.2 * m.size, 1.3 * m.size, 0, 0, Math.PI * 2);
				ctx.fill();
			}
		} else if (m.kind === "dirt") {
			ctx.fillStyle = m.size > 1 ? "#6a4328" : "#8b5a34";
			ctx.beginPath();
			ctx.ellipse(0, 0, 2.4 * m.size, 1.7 * m.size, m.size, 0, Math.PI * 2);
			ctx.fill();
		} else if (m.kind === "water") {
			ctx.fillStyle = "#e7f6ff";
			ctx.beginPath();
			ctx.arc(0, 0, 1.6 * m.size, 0, Math.PI * 2);
			ctx.fill();
			ctx.globalAlpha = a * 0.7;
			ctx.fillStyle = "#9fd4ea";
			ctx.beginPath();
			ctx.arc(0.6, 0.4, 0.7 * m.size, 0, Math.PI * 2);
			ctx.fill();
		} else if (m.kind === "stone") {
			ctx.fillStyle = m.blue ? "#d7e4ff" : "#b7b1a6";
			ctx.beginPath();
			ctx.moveTo(0, -2.4 * m.size);
			ctx.lineTo(2.1 * m.size, 1.4 * m.size);
			ctx.lineTo(-1.8 * m.size, 1.6 * m.size);
			ctx.closePath();
			ctx.fill();
		} else if (m.kind === "wood") {
			ctx.fillStyle = "#a56a3a";
			ctx.fillRect(-2.2 * m.size, -0.7 * m.size, 4.4 * m.size, 1.4 * m.size);
		} else {
			ctx.fillStyle = m.blade ? "#f0ddb0" : "#c4a56a";
			ctx.fillRect(-1.1 * m.size, -1.1 * m.size, 2.2 * m.size, 2.2 * m.size);
		}
		ctx.restore();
	}
}
function stepWake(land, dt) {
	for (let i = wake.length - 1; i >= 0; i--) {
		wake[i].life -= dt * (wake[i].sonic ? 1.05 : 2.6);
		if (wake[i].life <= 0) wake.splice(i, 1);
	}
	const falling = land.dropping && !land.dropWait && (land.dropT || 0) < DROP_FALL;
	const flying = land.gear === "fly" && land.pose !== "hover" && !land.dropping;
	if (!flying && !falling) return;
	const hereY = falling ? worldY(land) : land.y;
	const last = wake[wake.length - 1];
	if (last && Math.hypot(land.x - last.x, hereY - last.y) > .12) wake.length = 0;
	const gap = falling || land.sonic ? 0.008 : 0.018;
	if (!last || Math.hypot(land.x - last.x, hereY - last.y) > gap) {
		wake.push({ x: land.x, y: hereY, life: falling || land.sonic ? 1.45 : 1, face: falling ? 0 : land.face, sonic: falling || !!land.sonic });
		if (wake.length > (falling || land.sonic ? 20 : 7)) wake.shift();
	}
}
function heading(face) {
	return face === 1 ? Math.PI : face === 2 ? 0 : face === 3 ? -Math.PI / 2 : Math.PI / 2;
}
var boomFx = null;
var ringFx = null;
var trailFx = null;
var coneFx = null;
var vaporFx = null;
var shockFx = null;
function fxArt() {
	if (boomFx) return;
	boomFx = new Image();
	boomFx.src = "/land/fx/boom.png?v=fx2";
	ringFx = new Image();
	ringFx.src = "/land/fx/ring.png?v=fx2";
	trailFx = new Image();
	trailFx.src = "/land/fx/trail.png?v=fx2";
	coneFx = new Image();
	coneFx.src = "/land/fx/cone.png?v=sonic1";
	vaporFx = new Image();
	vaporFx.src = "/land/fx/vapor.png?v=sonic1";
	shockFx = new Image();
	shockFx.src = "/land/fx/shock.png?v=sonic1";
}
function drawWake(ctx, land, aw, ah, height) {
	fxArt();
	if (!ready(trailFx) || !wake.length) return;
	const aspect = trailFx.naturalHeight / Math.max(1, trailFx.naturalWidth);
	ctx.save();
	for (const p of wake) {
		const stretch = p.sonic ? 1.85 : 1;
		const w = height * (.72 + .28 * p.life) * stretch;
		const h = w * aspect * (p.sonic ? 0.72 : 1);
		ctx.save();
		ctx.globalAlpha = (p.sonic ? 0.12 : 0.22) * Math.min(1, p.life);
		ctx.translate(p.x * aw, p.y * ah - height * .42);
		ctx.rotate(heading(p.face));
		if (p.sonic && ready(vaporFx)) {
			const vw = height * (2.8 + 0.5 * p.life);
			const vh = height * (0.55 + 0.22 * p.life);
			ctx.drawImage(vaporFx, -vw * 0.98, -vh / 2, vw, vh);
		} else {
			ctx.drawImage(trailFx, -w * .96, -h / 2, w, h);
		}
		ctx.restore();
	}
	ctx.restore();
}
function drawSonicCone(ctx, land, aw, ah, height, viewH) {
	const falling = land.dropping && !land.dropWait && (land.dropT || 0) < DROP_FALL + 0.1;
	const left = falling ? Math.max(land.cone || 0, 1.6) : land.cone || 0;
	if (left <= 0) return;
	fxArt();
	const fade = Math.min(1, left / 0.55);
	const age = 1 - Math.min(1, left / 2.6);
	const x = land.x * aw;
	const y = worldY(land, viewH, ah) * ah - height * 0.46;
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(heading(land.face));
	if (ready(coneFx)) {
		const w = height * (falling ? 4.6 : 3.15);
		const h = height * (falling ? 2.15 : 1.72);
		ctx.globalAlpha = 0.38 * fade;
		ctx.drawImage(coneFx, -w * 0.9, -h / 2, w, h);
		ctx.globalAlpha = 0.14 * fade;
		ctx.drawImage(coneFx, -w * 1.08, -h * 0.7, w * 1.2, h * 1.35);
	}
	if (ready(shockFx)) {
		const s = height * (1.15 + age * 2.8);
		const sh = s * (shockFx.naturalHeight / Math.max(1, shockFx.naturalWidth));
		ctx.globalAlpha = 0.26 * (1 - age) * fade;
		ctx.drawImage(shockFx, -s * 0.22, -sh / 2, s, sh);
	}
	ctx.restore();
}
function drawBoom(ctx, x, y, face, height, age) {
	fxArt();
	const fade = Math.max(0, 1 - age);
	ctx.save();
	if (ready(boomFx)) {
		const w = height * 1.25;
		const h = w * (boomFx.naturalHeight / Math.max(1, boomFx.naturalWidth));
		ctx.save();
		ctx.globalAlpha = .38 * fade;
		ctx.translate(x, y);
		ctx.rotate(heading(face));
		ctx.drawImage(boomFx, -w * .78, -h / 2, w, h);
		ctx.restore();
	}
	if (ready(ringFx)) {
		const s = height * (.55 + age * .7);
		const rh = s * (ringFx.naturalHeight / Math.max(1, ringFx.naturalWidth));
		ctx.globalAlpha = .22 * fade;
		ctx.drawImage(ringFx, x - s / 2, y - rh / 2, s, rh);
	}
	ctx.restore();
}
function drawAura(ctx, x, y, height, time, energy) {
	const pulse = .72 + Math.sin(time * 2.6) * .1 + energy * .34;
	ctx.save();
	ctx.translate(x, y);
	const haze = ctx.createRadialGradient(0, -height * .1, height * .02, 0, -height * .15, height * 1.45);
	haze.addColorStop(0, `rgba(255,255,255,${0.16 * pulse})`);
	haze.addColorStop(.38, `rgba(245,248,255,${0.07 * pulse})`);
	haze.addColorStop(.7, `rgba(245,248,255,${0.02 * pulse})`);
	haze.addColorStop(1, "rgba(255,255,255,0)");
	ctx.fillStyle = haze;
	ctx.beginPath();
	ctx.ellipse(0, -height * .08, height * 1.2, height * 1.55, 0, 0, Math.PI * 2);
	ctx.fill();
	for (let i = 0; i < 8; i++) {
		const phase = time * (0.42 + (i % 3) * 0.08) + i * 0.77;
		const rise = phase - Math.floor(phase);
		const base = ((i % 5) - 2) * height * 0.26;
		const drift = Math.sin(phase * 1.7) * height * (0.1 + rise * 0.34);
		const py = height * 0.42 - rise * height * 1.7;
		const wide = height * (0.1 + rise * 0.28) * pulse;
		const tall = height * (0.18 + rise * 0.26);
		const alpha = (0.28 + energy * 0.14) * (1 - rise * 0.85);
		const bubble = (bx, by, rx, ry, rot, a) => {
			if (a <= 0.01 || rx < 1) return;
			ctx.save();
			ctx.translate(bx, by);
			ctx.rotate(rot);
			ctx.scale(1, ry / rx);
			const g = ctx.createRadialGradient(0, 0, rx * 0.05, 0, 0, rx);
			g.addColorStop(0, `rgba(255,255,255,${a})`);
			g.addColorStop(0.4, `rgba(246,249,255,${a * 0.5})`);
			g.addColorStop(0.72, `rgba(236,242,250,${a * 0.14})`);
			g.addColorStop(1, "rgba(255,255,255,0)");
			ctx.globalAlpha = 1;
			ctx.fillStyle = g;
			ctx.beginPath();
			ctx.arc(0, 0, rx, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		};
		bubble(base + drift, py, wide, tall, Math.sin(phase) * 0.5, alpha);
		bubble(base + drift * 1.15, py - tall * 0.7, wide * 0.62, tall * 0.48, -Math.sin(phase) * 0.6, alpha * 0.5);
	}
	ctx.restore();
}
function hslByte(h, s, l) {
	const a = s * Math.min(l, 1 - l);
	const f = (n) => {
		const k = (n + h / 30) % 12;
		return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
	};
	return [f(0), f(8), f(4)];
}
function fallbackStone(kit, zone) {
	const named = [
		[[98, 90, 78], [154, 144, 128], [214, 206, 190]],
		[[58, 112, 184], [120, 182, 228], [196, 236, 255]],
		[[112, 98, 86], [170, 150, 128], [216, 198, 174]],
		[[152, 118, 46], [214, 174, 70], [246, 220, 138]],
		[[134, 62, 40], [188, 94, 56], [226, 148, 100]],
		[[158, 116, 60], [216, 166, 84], [246, 214, 138]],
		[[170, 150, 96], [216, 196, 138], [244, 232, 194]],
		[[70, 166, 174], [148, 222, 224], [214, 255, 248]],
		[[34, 70, 154], [76, 116, 208], [154, 194, 242]],
		[[158, 174, 194], [204, 218, 232], [244, 248, 255]]
	];
	let trio = named[kit] || null;
	if (!trio) {
		const b = gradeWild(kit);
		trio = [
			[(b[0] * .45) | 0, (b[1] * .45) | 0, (b[2] * .45) | 0],
			b,
			[Math.min(255, b[0] + 72), Math.min(255, b[1] + 72), Math.min(255, b[2] + 72)]
		];
	}
	if (zone === "crystal") {
		const h = peopleById(kit).hue || 200;
		return [hslByte(h, .62, .4), hslByte((h + 38) % 360, .7, .56), hslByte((h + 200) % 360, .48, .76)];
	}
	if (zone === "cave" || zone === "stalag") return trio.map((c) => [(c[0] * .7) | 0, (c[1] * .7) | 0, (c[2] * .68) | 0]);
	if (zone === "beach") return [[148, 122, 76], [198, 168, 110], [234, 210, 158]];
	if (zone === "temple" || zone === "maze") return [[118, 94, 56], [176, 144, 82], [222, 196, 138]];
	return trio;
}
var stoneColorCache = /* @__PURE__ */ new Map();
var stonePoseCache = /* @__PURE__ */ new Map();
function sampleStone(ground, zone) {
	if (!ground || typeof document === "undefined" || ground.width < 8) return null;
	const sw = Math.max(10, Math.min(72, Math.floor(ground.width / 26)));
	const sh = Math.max(8, Math.min(48, Math.floor(ground.height / 26)));
	const tmp = document.createElement("canvas");
	tmp.width = sw;
	tmp.height = sh;
	const tg = tmp.getContext("2d", { willReadFrequently: true });
	if (!tg) return null;
	tg.drawImage(ground, 0, 0, sw, sh);
	const data = tg.getImageData(0, 0, sw, sh).data;
	const stones = [];
	const gems = [];
	for (let i = 0; i < data.length; i += 4) {
		const r = data[i];
		const g = data[i + 1];
		const b = data[i + 2];
		const max = Math.max(r, g, b);
		const min = Math.min(r, g, b);
		const sat = max - min;
		const l = (r + g + b) / 3;
		if (l < 42 || l > 228) continue;
		if (g > r + 14 && g > b + 8 && g > 48) continue;
		if (b > r + 22 && b > g + 8 && sat < 70 && zone !== "crystal") continue;
		const pix = [r, g, b, l];
		if (sat >= 36 && l > 58) gems.push(pix);
		else if (sat < 46 && l > 56 && l < 205) stones.push(pix);
	}
	const bag = zone === "crystal" && gems.length >= 10 ? gems : stones.length >= 8 ? stones : gems.length >= 8 ? gems : null;
	if (!bag) return null;
	bag.sort((a, b) => a[3] - b[3]);
	const at = (t) => bag[Math.min(bag.length - 1, Math.floor(t * (bag.length - 1)))];
	return [at(.18).slice(0, 3), at(.52).slice(0, 3), at(.86).slice(0, 3)];
}
function stoneTrio(kit, zone) {
	const key = kit + ":" + zone;
	if (stoneColorCache.has(key)) return stoneColorCache.get(key);
	const ground = paintGround(kit, zone);
	if (!ground) return fallbackStone(kit, zone);
	const colors = sampleStone(ground, zone) || fallbackStone(kit, zone);
	stoneColorCache.set(key, colors);
	return colors;
}
function dyedCharge(kit, zone) {
	const key = kit + ":" + zone;
	const hit = stonePoseCache.get(key);
	if (hit) return hit;
	if (!ready(powerDown) || typeof document === "undefined") return powerDown;
	const ground = paintGround(kit, zone);
	if (!ground) return powerDown;
	const colors = stoneTrio(kit, zone);
	if (!colors) return powerDown;
	const c = document.createElement("canvas");
	c.width = powerDown.naturalWidth;
	c.height = powerDown.naturalHeight;
	const g = c.getContext("2d", { willReadFrequently: true });
	if (!g) return powerDown;
	g.imageSmoothingEnabled = false;
	g.drawImage(powerDown, 0, 0);
	const img = g.getImageData(0, 0, c.width, c.height);
	const px = img.data;
	for (let i = 0; i < px.length; i += 4) {
		if (px[i + 3] < 16) continue;
		const r = px[i];
		const gv = px[i + 1];
		const b = px[i + 2];
		const max = Math.max(r, gv, b);
		const min = Math.min(r, gv, b);
		const l = (r + gv + b) / 3;
		if (max - min > 40 || l < 62) continue;
		const tone = l < 110 ? colors[0] : l < 165 ? colors[1] : colors[2];
		const shade = .62 + Math.min(1, (l - 62) / 160) * .55;
		px[i] = Math.max(0, Math.min(255, tone[0] * shade));
		px[i + 1] = Math.max(0, Math.min(255, tone[1] * shade));
		px[i + 2] = Math.max(0, Math.min(255, tone[2] * shade));
	}
	g.putImageData(img, 0, 0);
	stonePoseCache.set(key, c);
	return c;
}
function drawChargeRocks(ctx, x, y, height, time, energy, front, kit, zone, mat) {
	const kind = moteKind(mat || "stone");
	const crystal = mat === "crystal" || zone === "crystal" || zone === "stalag";
	const colors = stoneTrio(kit | 0, zone || "pad");
	const rgb = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
	ctx.save();
	ctx.translate(x, y);
	ctx.imageSmoothingEnabled = true;
	for (let i = 0; i < 8; i++) {
		if ((i % 2 === 0) !== front) continue;
		const ang = time * (0.65 + (i % 3) * .14) + i * 0.9;
		const rad = height * (.72 + energy * .28 + (i % 4) * .06);
		const px = Math.cos(ang) * rad;
		const py = Math.sin(ang * .82) * rad * .62 + Math.sin(time * 1.6 + i) * height * .05;
		const s = height * (0.11 + (i % 3) * 0.035);
		const tone = colors[i % 3];
		ctx.save();
		ctx.translate(px, py);
		ctx.rotate(i * 0.7 + Math.sin(time * 0.8 + i) * 0.35);
		ctx.globalAlpha = .9;
		if (crystal) {
			ctx.fillStyle = rgb(tone);
			ctx.beginPath();
			ctx.moveTo(0, -s * 1.5);
			ctx.lineTo(s * 0.45, -s * 0.2);
			ctx.lineTo(s * 0.7, s * 0.85);
			ctx.lineTo(-s * 0.15, s * 1.15);
			ctx.lineTo(-s * 0.75, s * 0.15);
			ctx.closePath();
			ctx.fill();
			ctx.fillStyle = rgb(colors[2]);
			ctx.beginPath();
			ctx.moveTo(0, -s * 1.5);
			ctx.lineTo(s * 0.2, -s * 0.1);
			ctx.lineTo(-s * 0.12, s * 0.15);
			ctx.closePath();
			ctx.fill();
		} else if (kind === "grass") {
			ctx.fillStyle = i % 2 ? "#5f8a38" : "#3d6a2c";
			ctx.beginPath();
			ctx.moveTo(-s * 0.15, s * 0.4);
			ctx.quadraticCurveTo(-s * 0.55, -s * 0.2, s * 0.05, -s * 1.35);
			ctx.quadraticCurveTo(s * 0.35, -s * 0.15, s * 0.2, s * 0.45);
			ctx.fill();
			ctx.beginPath();
			ctx.moveTo(0, s * 0.35);
			ctx.quadraticCurveTo(s * 0.7, -s * 0.1, s * 0.35, -s * 1.05);
			ctx.quadraticCurveTo(s * 0.15, -s * 0.2, s * 0.05, s * 0.4);
			ctx.fill();
		} else if (kind === "water") {
			ctx.fillStyle = "rgba(190, 230, 255, 0.95)";
			ctx.beginPath();
			ctx.moveTo(0, -s * 1.25);
			ctx.bezierCurveTo(s * 0.85, -s * 0.2, s * 0.7, s * 0.7, 0, s * 0.95);
			ctx.bezierCurveTo(-s * 0.7, s * 0.7, -s * 0.85, -s * 0.2, 0, -s * 1.25);
			ctx.fill();
			ctx.fillStyle = "rgba(255,255,255,0.7)";
			ctx.beginPath();
			ctx.ellipse(-s * 0.18, -s * 0.15, s * 0.18, s * 0.28, -0.4, 0, Math.PI * 2);
			ctx.fill();
		} else if (kind === "sand") {
			ctx.fillStyle = i % 2 ? "#e4d0a2" : "#c6a56a";
			ctx.beginPath();
			ctx.ellipse(0, 0, s * 0.7, s * 0.38, 0.4, 0, Math.PI * 2);
			ctx.fill();
			ctx.beginPath();
			ctx.ellipse(s * 0.45, s * 0.2, s * 0.32, s * 0.18, -0.6, 0, Math.PI * 2);
			ctx.fill();
		} else if (kind === "wood") {
			ctx.fillStyle = "#8d5a32";
			ctx.beginPath();
			ctx.moveTo(-s * 0.9, s * 0.15);
			ctx.lineTo(s * 0.95, -s * 0.28);
			ctx.lineTo(s * 0.8, s * 0.18);
			ctx.lineTo(-s * 0.7, s * 0.42);
			ctx.closePath();
			ctx.fill();
		} else if (kind === "dirt") {
			ctx.fillStyle = i % 2 ? "#6b4328" : "#8d6240";
			ctx.beginPath();
			const n = 6;
			for (let k = 0; k < n; k++) {
				const a = (k / n) * Math.PI * 2;
				const wob = 0.55 + ((i * 3 + k * 5) % 6) / 8;
				const vx = Math.cos(a) * s * wob;
				const vy = Math.sin(a) * s * wob * 0.75;
				if (k === 0) ctx.moveTo(vx, vy);
				else ctx.lineTo(vx, vy);
			}
			ctx.closePath();
			ctx.fill();
		} else {
			ctx.fillStyle = rgb(colors[0]);
			ctx.beginPath();
			const n = 5 + (i % 2);
			for (let k = 0; k < n; k++) {
				const a = (k / n) * Math.PI * 2 - 0.4;
				const wob = 0.62 + ((i * 5 + k * 3) % 5) / 7;
				const vx = Math.cos(a) * s * wob * 1.15;
				const vy = Math.sin(a) * s * wob * 0.9;
				if (k === 0) ctx.moveTo(vx, vy);
				else ctx.lineTo(vx, vy);
			}
			ctx.closePath();
			ctx.fill();
			ctx.fillStyle = rgb(colors[2]);
			ctx.beginPath();
			ctx.moveTo(-s * 0.15, -s * 0.45);
			ctx.lineTo(s * 0.35, -s * 0.1);
			ctx.lineTo(-s * 0.05, s * 0.2);
			ctx.closePath();
			ctx.fill();
		}
		ctx.restore();
	}
	ctx.restore();
}
function drawLevelUp(ctx, hx, hy, height, land) {
	if (!(land.levelUp > 0)) return;
	const time = land.clock || 0;
	ctx.save();
	ctx.translate(hx, hy - height * 0.46);
	ctx.globalCompositeOperation = "lighter";
	if (land.levelPhase !== "burst") {
		const energy = land.energy || 0;
		const rad = height * (0.5 + energy * 0.9);
		const glow = ctx.createRadialGradient(0, 0, height * 0.04, 0, 0, rad);
		glow.addColorStop(0, `rgba(255, 248, 220, ${0.16 + energy * 0.3})`);
		glow.addColorStop(0.42, `rgba(232, 197, 106, ${0.1 + energy * 0.18})`);
		glow.addColorStop(1, "rgba(232, 197, 106, 0)");
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.arc(0, 0, rad, 0, Math.PI * 2);
		ctx.fill();
		for (let i = 0; i < 12; i++) {
			const phase = time * (0.65 + (i % 3) * 0.12) + i * 0.85;
			const rise = phase - Math.floor(phase);
			const x = Math.sin(i * 1.7) * height * (0.12 + energy * 0.38);
			const y = height * 0.32 - rise * height * (0.85 + energy * 0.7);
			ctx.globalAlpha = (1 - rise) * (0.22 + energy * 0.6);
			ctx.strokeStyle = i % 2 ? "#fff6d2" : "#e8c56a";
			ctx.lineWidth = 1.2 + energy * 1.8;
			ctx.beginPath();
			ctx.moveTo(x, y);
			ctx.lineTo(x * 0.35, y - height * (0.12 + energy * 0.1));
			ctx.stroke();
		}
	} else {
		const u = Math.max(0, Math.min(1, land.levelU || 0));
		const fade = 1 - u;
		const radius = height * (0.35 + u * 3.6);
		ctx.globalAlpha = 0.9 * fade;
		ctx.strokeStyle = "#ffe7a8";
		ctx.lineWidth = Math.max(2, 16 * fade);
		ctx.beginPath();
		ctx.arc(0, 0, radius, 0, Math.PI * 2);
		ctx.stroke();
		ctx.globalAlpha = 0.55 * fade;
		ctx.strokeStyle = "#fffaf0";
		ctx.lineWidth = Math.max(1, 6 * fade);
		ctx.beginPath();
		ctx.arc(0, 0, Math.max(4, radius * 0.7), 0, Math.PI * 2);
		ctx.stroke();
		const wash = ctx.createRadialGradient(0, 0, radius * 0.08, 0, 0, radius);
		wash.addColorStop(0, `rgba(255, 250, 230, ${0.62 * fade})`);
		wash.addColorStop(0.35, `rgba(232, 197, 106, ${0.32 * fade})`);
		wash.addColorStop(1, "rgba(160, 100, 16, 0)");
		ctx.globalAlpha = 1;
		ctx.fillStyle = wash;
		ctx.beginPath();
		ctx.arc(0, 0, radius, 0, Math.PI * 2);
		ctx.fill();
		const bits = land.levelBits || [];
		for (const bit of bits) {
			if (bit.life <= 0) continue;
			const alpha = Math.max(0, bit.life / (bit.max || 1));
			ctx.globalAlpha = alpha;
			if (bit.streak) {
				ctx.strokeStyle = "#ffe9a8";
				ctx.lineWidth = 1.6 + bit.w * 1.4;
				ctx.beginPath();
				ctx.moveTo(bit.ox, bit.oy);
				ctx.lineTo(bit.ox * 0.25, bit.oy - 16 - bit.w * 28);
				ctx.stroke();
			} else {
				ctx.fillStyle = bit.w > 0.66 ? "#fff8e4" : "#e8c56a";
				ctx.beginPath();
				ctx.arc(bit.ox, bit.oy, 1.4 + bit.w * 2.4, 0, Math.PI * 2);
				ctx.fill();
			}
		}
	}
	ctx.restore();
}
function drawShock(ctx, x, y, age, art) {
	const dur = .95;
	const t = Math.min(1, age / dur);
	const radius = (0.35 + t * 7.4) * TILE;
	const fade = 1 - t;
	const push = art === "push";
	const fire = art === "fire";
	const ice = art === "ice";
	ctx.save();
	ctx.translate(x, y);
	ctx.globalCompositeOperation = "lighter";
	const ring = fire ? "255,110,28" : ice ? "186,230,255" : push ? "255,255,255" : "176,224,255";
	ctx.globalAlpha = (push ? .4 : .62) * fade;
	ctx.strokeStyle = `rgba(${ring},1)`;
	ctx.lineWidth = Math.max(2, fade * (push ? 11 : 16));
	ctx.beginPath();
	ctx.arc(0, 0, radius, 0, Math.PI * 2);
	ctx.stroke();
	ctx.globalAlpha = (push ? .16 : fire ? .28 : .3) * fade;
	ctx.lineWidth = Math.max(5, fade * 24);
	ctx.beginPath();
	ctx.arc(0, 0, Math.max(4, radius * .84), 0, Math.PI * 2);
	ctx.stroke();
	if (!push) {
		const wash = ctx.createRadialGradient(0, 0, radius * .2, 0, 0, radius);
		if (fire) {
			wash.addColorStop(0, `rgba(255,210,120,${.08 * fade})`);
			wash.addColorStop(.7, `rgba(255,90,20,${.1 * fade})`);
			wash.addColorStop(1, "rgba(180,30,0,0)");
		} else if (ice) {
			wash.addColorStop(0, `rgba(255,255,255,${.1 * fade})`);
			wash.addColorStop(.7, `rgba(150,210,255,${.12 * fade})`);
			wash.addColorStop(1, "rgba(80,160,255,0)");
		} else {
			wash.addColorStop(0, `rgba(210,240,255,${.05 * fade})`);
			wash.addColorStop(.7, `rgba(80,160,255,${.08 * fade})`);
			wash.addColorStop(1, "rgba(40,120,255,0)");
		}
		ctx.globalAlpha = 1;
		ctx.fillStyle = wash;
		ctx.beginPath();
		ctx.arc(0, 0, radius, 0, Math.PI * 2);
		ctx.fill();
	}
	if (fire) {
		const tongues = 16;
		for (let i = 0; i < tongues; i++) {
			const a = (i / tongues) * Math.PI * 2 + t * 3;
			const r0 = radius * .78;
			const r1 = radius * (1.02 + (i % 3) * .08);
			ctx.globalAlpha = .7 * fade;
			ctx.strokeStyle = i % 2 ? "#ffe7a8" : "#ff4a12";
			ctx.lineWidth = Math.max(2, fade * 5);
			ctx.beginPath();
			ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
			ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
			ctx.stroke();
		}
	}
	ctx.restore();
}
function drawPush(ctx, x, y, face, height, reach, travel, tap) {
	const t = Math.max(.2, Math.min(1, travel));
	const len = Math.max(height * .22, reach * t);
	const rad = height * (tap ? .2 : .34);
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(heading(face));
	const cx = len * .82;
	const grad = ctx.createRadialGradient(cx, 0, rad * .08, cx, 0, rad);
	grad.addColorStop(0, "rgba(255,255,255,0.9)");
	grad.addColorStop(.4, "rgba(255,255,255,0.45)");
	grad.addColorStop(1, "rgba(255,255,255,0)");
	ctx.fillStyle = grad;
	ctx.globalAlpha = tap ? .42 : .55;
	ctx.beginPath();
	ctx.arc(cx, 0, rad, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawIce(ctx, hx, hy, ang, length, thick, travel) {
	const reach = Math.max(36, length * Math.max(0.82, Math.min(1, travel || 1)));
	const core = Math.max(0.65, Math.min(2.1, thick * 0.85));
	ctx.save();
	ctx.translate(hx, hy);
	ctx.rotate(ang);
	ctx.globalCompositeOperation = "lighter";
	const glow = ctx.createLinearGradient(0, 0, reach, 0);
	glow.addColorStop(0, "rgba(236, 250, 255, 0.7)");
	glow.addColorStop(0.35, "rgba(150, 214, 255, 0.28)");
	glow.addColorStop(1, "rgba(120, 190, 255, 0)");
	ctx.fillStyle = glow;
	ctx.beginPath();
	ctx.moveTo(0, 0);
	ctx.lineTo(reach, 0);
	ctx.lineWidth = core * 3.2;
	ctx.strokeStyle = glow;
	ctx.stroke();
	ctx.globalCompositeOperation = "source-over";
	ctx.beginPath();
	ctx.moveTo(0, 0);
	const teeth = 18;
	for (let i = 1; i <= teeth; i++) {
		const t = i / teeth;
		const x = reach * t;
		const jag = core * (i % 2 ? 1 : 0.42) * (1 - t * 0.78);
		ctx.lineTo(x, -jag);
	}
	ctx.lineTo(reach + core * 1.6, 0);
	for (let i = teeth; i >= 1; i--) {
		const t = i / teeth;
		const x = reach * t;
		const jag = core * (i % 2 ? 1 : 0.42) * (1 - t * 0.78);
		ctx.lineTo(x, jag);
	}
	ctx.closePath();
	const shaft = ctx.createLinearGradient(0, -core, 0, core);
	shaft.addColorStop(0, "rgba(176, 224, 255, 0.96)");
	shaft.addColorStop(0.5, "rgba(255, 255, 255, 0.98)");
	shaft.addColorStop(1, "rgba(126, 196, 255, 0.96)");
	ctx.fillStyle = shaft;
	ctx.fill();
	ctx.strokeStyle = "rgba(255,255,255,0.95)";
	ctx.lineWidth = Math.max(0.6, core * 0.42);
	ctx.beginPath();
	ctx.moveTo(core * 0.4, 0);
	ctx.lineTo(reach * 0.97, 0);
	ctx.stroke();
	ctx.fillStyle = "rgba(255,255,255,0.92)";
	for (let i = 2; i < teeth; i += 3) {
		const t = i / teeth;
		const x = reach * t;
		const s = core * (0.85 + (i % 4) * 0.12) * (1 - t * 0.35);
		ctx.beginPath();
		ctx.moveTo(x - s * 0.35, 0);
		ctx.lineTo(x, -s);
		ctx.lineTo(x + s * 1.35, 0);
		ctx.lineTo(x, s);
		ctx.closePath();
		ctx.fill();
	}
	ctx.restore();
}
function drawKame(ctx, hx, hy, ang, length, thick, travel) {
	const t = Math.max(.12, Math.min(1, travel));
	const reach = Math.max(thick * 1.6, length * t);
	const radius = Math.max(3, thick * .42);
	const ball = radius * 2.35;
	const shaft = Math.max(radius, reach);
	ctx.save();
	ctx.translate(hx, hy);
	ctx.rotate(ang);
	ctx.fillStyle = "#1f6dff";
	ctx.beginPath();
	ctx.arc(0, 0, radius, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillRect(0, -radius, shaft, radius * 2);
	const start = ctx.createRadialGradient(0, 0, radius * .15, 0, 0, radius * 1.65);
	start.addColorStop(0, "#ffffff");
	start.addColorStop(.35, "#d7f6ff");
	start.addColorStop(.7, "#3ec4ff");
	start.addColorStop(1, "rgba(30,120,255,0)");
	ctx.fillStyle = start;
	ctx.beginPath();
	ctx.arc(0, 0, radius * 1.65, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#7fd8ff";
	ctx.fillRect(0, -radius, shaft, radius * 2);
	ctx.fillStyle = "#f4fbff";
	ctx.beginPath();
	ctx.arc(0, 0, radius * .48, 0, Math.PI * 2);
	ctx.fill();
	const tip = ctx.createRadialGradient(shaft, 0, ball * .08, shaft, 0, ball);
	tip.addColorStop(0, "#ffffff");
	tip.addColorStop(.28, "#e7fbff");
	tip.addColorStop(.55, "#3ecbff");
	tip.addColorStop(.82, "#1a6dff");
	tip.addColorStop(1, "rgba(20,70,220,0)");
	ctx.fillStyle = tip;
	ctx.beginPath();
	ctx.arc(shaft, 0, ball, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#f7fdff";
	ctx.beginPath();
	ctx.arc(shaft, 0, ball * .38, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawBolt(ctx, hx, hy, ang, length, thick, fade, seed) {
	if (!(length > 8) || fade <= 0) return;
	const a = Math.max(0, Math.min(1, fade));
	const n = Math.max(6, Math.min(16, Math.round(length / Math.max(22, thick * 2.2))));
	let s = ((seed | 0) * 1103515245 + 12345) >>> 0;
	const rnd = () => {
		s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
		return (s & 65535) / 65535;
	};
	const zig = (scale) => {
		const pts = [[-Math.min(10, length * 0.025), 0]];
		for (let i = 1; i <= n; i++) {
			const x = length * (i / n);
			const amp = i === n ? 0 : (i % 2 ? 1 : -1) * thick * (0.28 + rnd() * 0.85) * scale;
			pts.push([x, amp]);
		}
		return pts;
	};
	const main = zig(1);
	const forkAt = 2 + (Math.abs(seed | 0) % Math.max(1, n - 4));
	const forkFrom = main[Math.min(main.length - 2, forkAt)] || main[1];
	const fork = [forkFrom.slice(), [
		forkFrom[0] + length * 0.16,
		forkFrom[1] + thick * (1.15 + rnd())
	]];
	ctx.save();
	ctx.translate(hx, hy);
	ctx.rotate(ang);
	ctx.globalCompositeOperation = "lighter";
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	const stroke = (pts, width, color, alpha) => {
		ctx.globalAlpha = alpha * a;
		ctx.strokeStyle = color;
		ctx.lineWidth = width;
		ctx.beginPath();
		ctx.moveTo(pts[0][0], pts[0][1]);
		for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
		ctx.stroke();
	};
	stroke(main, Math.max(3, thick * 0.85), "#6eb6ff", 0.42);
	stroke(main, Math.max(1.6, thick * 0.34), "#e7f6ff", 0.9);
	stroke(main, Math.max(1, thick * 0.12), "#ffffff", 1);
	stroke(fork, Math.max(1.4, thick * 0.28), "#d5ecff", 0.7);
	const tip = main[main.length - 1];
	const glow = ctx.createRadialGradient(tip[0], tip[1], 0, tip[0], tip[1], thick * 1.35);
	glow.addColorStop(0, `rgba(255,255,255,${0.95 * a})`);
	glow.addColorStop(0.35, `rgba(190,225,255,${0.55 * a})`);
	glow.addColorStop(1, "rgba(90,150,255,0)");
	ctx.globalAlpha = 1;
	ctx.fillStyle = glow;
	ctx.beginPath();
	ctx.arc(tip[0], tip[1], thick * 1.35, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawBodyArc(ctx, x, y, time, height) {
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	const bolts = 14;
	const reach = height * 1.7;
	for (let i = 0; i < bolts; i++) {
		const flick = Math.sin(time * 23 + i * 1.7);
		if (flick < -0.32) continue;
		const ang = (i / bolts) * Math.PI * 2 + Math.sin(time * 6 + i) * 0.42;
		const dist = reach * (0.62 + (i % 4) * 0.12);
		const tree = [];
		boltTree(x, y, x + Math.cos(ang) * dist, y + Math.sin(ang) * dist, i + 2, time, 0, tree);
		const alpha = 0.38 + 0.55 * Math.abs(flick);
		ctx.globalAlpha = alpha * 0.7;
		ctx.strokeStyle = "rgba(70, 150, 255, 0.9)";
		strokeTree(ctx, tree, [2.2, 1.15, 0.55]);
		ctx.globalAlpha = Math.min(1, alpha);
		ctx.strokeStyle = "rgba(236, 246, 255, 0.95)";
		strokeTree(ctx, tree, [0.72, 0.4, 0.24]);
	}
	const core = ctx.createRadialGradient(x, y, height * 0.04, x, y, height * 0.55);
	core.addColorStop(0, "rgba(255,255,255,0.75)");
	core.addColorStop(0.32, "rgba(140, 200, 255, 0.28)");
	core.addColorStop(1, "rgba(40, 90, 255, 0)");
	ctx.globalAlpha = 0.8;
	ctx.fillStyle = core;
	ctx.beginPath();
	ctx.arc(x, y, height * 0.55, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawFlightRadiance(ctx, art, x, y, height, time) {
	const clock = time || 0;
	ctx.save();
	ctx.translate(x, y);
	if (art === "ki") {
		const pulse = 0.82 + Math.sin(clock * 6) * 0.08;
		const rx = height * 0.62 * pulse;
		const ry = height * 0.78 * pulse;
		ctx.globalCompositeOperation = "lighter";
		const shell = ctx.createRadialGradient(0, 0, height * 0.08, 0, 0, ry);
		shell.addColorStop(0, "rgba(255,255,255,0.16)");
		shell.addColorStop(0.55, "rgba(255,255,255,0.05)");
		shell.addColorStop(0.82, "rgba(236,244,255,0.22)");
		shell.addColorStop(1, "rgba(255,255,255,0)");
		ctx.fillStyle = shell;
		ctx.beginPath();
		ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.strokeStyle = "rgba(255,255,255,0.9)";
		ctx.lineWidth = 2;
		ctx.globalAlpha = 0.85;
		ctx.beginPath();
		ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
		ctx.stroke();
		ctx.lineWidth = 1.2;
		ctx.globalAlpha = 0.55;
		ctx.beginPath();
		ctx.ellipse(0, 0, rx * 1.12, ry * 1.08, clock * 0.7, 0, Math.PI * 2);
		ctx.stroke();
		ctx.restore();
		return;
	}
	if (art === "ice") {
		ctx.globalCompositeOperation = "lighter";
		const mist = ctx.createRadialGradient(0, 0, height * 0.05, 0, 0, height * 0.9);
		mist.addColorStop(0, "rgba(232,248,255,0.28)");
		mist.addColorStop(0.45, "rgba(170,220,255,0.12)");
		mist.addColorStop(1, "rgba(140,200,255,0)");
		ctx.fillStyle = mist;
		ctx.beginPath();
		ctx.ellipse(0, 0, height * 0.7, height * 0.84, 0, 0, Math.PI * 2);
		ctx.fill();
		for (let i = 0; i < 10; i++) {
			const ang = clock * 1.4 + i * (Math.PI * 2 / 10);
			const dist = height * (0.28 + (i % 3) * 0.16 + Math.sin(clock * 3 + i) * 0.06);
			const sx = Math.cos(ang) * dist;
			const sy = Math.sin(ang) * dist * 0.86;
			ctx.save();
			ctx.translate(sx, sy);
			ctx.rotate(ang + clock);
			ctx.globalAlpha = 0.55 + 0.35 * Math.abs(Math.sin(clock * 4 + i));
			ctx.fillStyle = i % 2 ? "rgba(236,250,255,0.9)" : "rgba(150,210,255,0.75)";
			ctx.beginPath();
			ctx.moveTo(0, -height * 0.09);
			ctx.lineTo(height * 0.035, 0);
			ctx.lineTo(0, height * 0.09);
			ctx.lineTo(-height * 0.035, 0);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
		}
		ctx.restore();
		return;
	}
	if (art === "fire") {
		ctx.globalCompositeOperation = "lighter";
		const glow = ctx.createRadialGradient(0, 0, height * 0.04, 0, 0, height * 0.85);
		glow.addColorStop(0, "rgba(255,220,140,0.35)");
		glow.addColorStop(0.4, "rgba(255,90,20,0.16)");
		glow.addColorStop(1, "rgba(255,40,0,0)");
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.ellipse(0, 0, height * 0.72, height * 0.8, 0, 0, Math.PI * 2);
		ctx.fill();
		const frames = flameFramesReady();
		for (let i = 0; i < 7; i++) {
			const ang = clock * 2.2 + i * 0.9;
			const dist = height * (0.22 + (i % 4) * 0.12);
			const px = Math.cos(ang) * dist;
			const py = Math.sin(ang) * dist * 0.8 - height * 0.04;
			const flick = 0.75 + 0.25 * Math.sin(clock * 14 + i);
			if (frames.length) {
				const img = frames[Math.floor(clock * 10 + i) % frames.length];
				const s = height * 0.34 * flick;
				ctx.globalAlpha = 0.8;
				ctx.drawImage(img, px - s * 0.35, py - s * 0.7, s * 0.7, s);
			} else {
				ctx.globalAlpha = 0.7 * flick;
				ctx.fillStyle = i % 2 ? "#ffd27a" : "#ff6a1a";
				ctx.beginPath();
				ctx.ellipse(px, py, height * 0.06, height * 0.12 * flick, ang, 0, Math.PI * 2);
				ctx.fill();
			}
		}
		ctx.restore();
		return;
	}
	if (art === "lightning") drawBodyArc(ctx, 0, 0, clock, height * 1.15);
	ctx.restore();
}
function drawBoltFlurry(ctx, hands, ang, length, thick, fade, seed, clock) {
	const spreads = [-0.7, -0.42, -0.18, 0.06, 0.28, 0.52, 0.74];
	for (let i = 0; i < hands.length; i++) {
		const origin = hands[i];
		for (let k = 0; k < spreads.length; k++) {
			if ((k + i) % 2 === 1) continue;
			const flick = Math.sin(clock * 32 + k * 2.2 + i * 1.4);
			if (flick < -0.2) continue;
			const reach = length * (0.66 + (k % 3) * 0.14);
			drawBolt(ctx, origin[0], origin[1], ang + spreads[k], reach, thick, fade * (0.55 + 0.45 * Math.abs(flick)), seed + k * 13 + i * 5);
		}
	}
}
function flameFramesReady() {
	const frames = [];
	for (let i = 0; i < flameFrames.length; i++) if (ready(flameFrames[i])) frames.push(flameFrames[i]);
	if (!frames.length && ready(flameJet)) frames.push(flameJet);
	return frames;
}
function drawFlame(ctx, hx, hy, ang, reach, girth, clock) {
	const frames = flameFramesReady();
	if (!frames.length || reach < 2) return;
	const time = clock || 0;
	const n = frames.length;
	const idx = Math.floor(time * 10) % n;
	const img = frames[idx];
	ctx.save();
	ctx.translate(hx, hy);
	ctx.rotate(ang);
	ctx.imageSmoothingEnabled = true;
	ctx.globalCompositeOperation = "lighter";
	ctx.globalAlpha = .32;
	ctx.drawImage(img, -girth * .08, -girth * .72, reach * 1.04, girth * 1.35);
	ctx.globalCompositeOperation = "source-over";
	ctx.globalAlpha = .96;
	ctx.drawImage(img, 0, -girth / 2, reach, girth);
	const next = frames[(idx + 1) % n];
	ctx.globalAlpha = .42;
	ctx.drawImage(next, reach * .04, -girth * .46, reach * .94, girth * .92);
	ctx.restore();
}
function drawIceBlock(ctx, x, feet, h) {
	const bh = h * 1.12;
	const bw = h * 0.78;
	const left = x - bw / 2;
	const top = feet - bh;
	ctx.save();
	ctx.fillStyle = "rgba(198, 232, 255, 0.32)";
	ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.rect(left, top, bw, bh);
	ctx.fill();
	ctx.stroke();
	ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
	ctx.beginPath();
	ctx.moveTo(left + bw * .22, top + 4);
	ctx.lineTo(left + bw * .22, top + bh - 4);
	ctx.moveTo(left + 4, top + bh * .3);
	ctx.lineTo(left + bw - 4, top + bh * .3);
	ctx.stroke();
	ctx.restore();
}
function burnReady() {
	const frames = [];
	for (let i = 0; i < burnFrames.length; i++) if (ready(burnFrames[i])) frames.push(burnFrames[i]);
	return frames;
}
function drawBurn(ctx, x, y, w, h, count, clock, seed) {
	const frames = burnReady();
	if (!frames.length || count < 1) return;
	const time = clock || 0;
	const n = count | 0;
	ctx.save();
	ctx.imageSmoothingEnabled = true;
	for (let i = 0; i < n; i++) {
		const col = n === 1 ? .5 : (i + .4) / n;
		const row = ((Math.abs(seed) + i * 5) % 7) / 7;
		const sway = Math.sin(time * 7 + i + seed) * w * .03;
		const px = x + (col - .5) * w * .8 + sway;
		const py = y - h * (.2 + row * .55);
		const flick = .88 + .14 * Math.sin(time * 14 + i * 1.6);
		const s = TILE * (.4 + (i % 3) * .08) * flick;
		const img = frames[Math.floor(time * 8 + i) % frames.length];
		const iw = img.naturalWidth || img.width;
		const ih = img.naturalHeight || img.height;
		const dw = s * (iw / Math.max(1, ih));
		ctx.globalAlpha = .95;
		ctx.drawImage(img, px - dw / 2, py - s, dw, s);
	}
	ctx.restore();
}
var TILE = 48;
var groundCache = /* @__PURE__ */ new Map();
var archOpenCache = /* @__PURE__ */ new Map();
function archOpenFrac(img) {
	if (!ready(img) || typeof document === "undefined") return 0.45;
	const src = img.src || "";
	const hit = archOpenCache.get(src);
	if (hit) return hit;
	const w = img.naturalWidth || img.width;
	const h = img.naturalHeight || img.height;
	if (!(w > 8) || !(h > 8)) return 0.45;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = 1;
	const g = cnv.getContext("2d", { willReadFrequently: true });
	if (!g) return 0.45;
	g.drawImage(img, 0, Math.round(h * 0.62), w, 1, 0, 0, w, 1);
	const data = g.getImageData(0, 0, w, 1).data;
	let left = w >> 1;
	while (left > 0 && data[left * 4 + 3] < 18) left--;
	let right = w >> 1;
	while (right < w - 1 && data[right * 4 + 3] < 18) right++;
	const open = Math.max(0.22, Math.min(0.78, (right - left) / w));
	archOpenCache.set(src, open);
	return open;
}
function ready(img) {
	return !!bitmapSize(img);
}
function tileOf(kit, name) {
	const style = styleOf(kit);
	if (name === "path" && style >= 10) {
		const styled = pic(`/land/tiles/${style}/path.jpg?v=path3`);
		if (ready(styled)) return styled;
		if (!styled.complete) return null;
	}
	if (kit > 8) return null;
	const img = pic(`/land/rebuild/${kit}/${landTile(name)}`);
	return ready(img) ? img : null;
}
const box = { dw: 0, dh: 0 };
function fitBox(aspect, maxW, maxH) {
	const a = Math.max(.08, aspect || 1);
	let dw = maxW;
	let dh = dw / a;
	if (dh > maxH) {
		dh = maxH;
		dw = dh * a;
	}
	box.dw = dw;
	box.dh = dh;
	return box;
}
function propSize(p, img) {
	const size = bitmapSize(img);
	const aspect = size ? size[0] / Math.max(1, size[1]) : 1;
	if (p.layer === "ground") {
		const boxW = p.cw * TILE;
		const boxH = p.ch * TILE;
		let dw = boxW;
		let dh = dw / aspect;
		if (dh < boxH) {
			dh = boxH;
			dw = dh * aspect;
		}
		return { dw, dh };
	}
	if (p.kind === "fence") return fitBox(aspect, TILE * 1.05, TILE * .9);
	if (p.kind === "arch") {
		let span = Math.max(TILE * 2, p.cw * TILE);
		if (p.id === "seat-arch") span /= Math.max(0.2, archOpenFrac(img));
		return { dw: span, dh: span / Math.max(.08, aspect) };
	}
	if (p.kind === "sign") return fitBox(aspect, TILE * 0.92, TILE * 1.28);
	if (p.kind === "lamp") return fitBox(aspect, TILE * .75, TILE * 1.75);
	if (p.kind === "bed" || p.kind === "couch" || p.kind === "table" || p.kind === "dresser" || p.kind === "shelf" || p.kind === "hearth" || p.kind === "console" || p.kind === "screen" || p.kind === "desk") {
		const cap = p.kind === "screen" ? 2.1 : p.kind === "hearth" || p.kind === "shelf" || p.kind === "dresser" ? 2.4 : p.kind === "console" || p.kind === "desk" ? 1.85 : 1.7;
		return fitBox(aspect, Math.max(TILE * .85, p.cw * TILE), TILE * cap);
	}
	if (p.kind === "fire") return fitBox(aspect, TILE * .95, TILE * .9);
	if (p.kind === "picnic") return fitBox(aspect, TILE * 1.9, TILE * 1.15);
	if (p.kind === "rocket") {
		const scale = p.rocketScale > 0 ? p.rocketScale : 1.08;
		if (p.ship) return fitBox(aspect, TILE * 7.2, TILE * 9.6);
		return fitBox(aspect, TILE * 3.4 * scale, TILE * 9.2 * scale);
	}
	if (p.kind === "launch") return { dw: p.cw * TILE * 1.22, dh: Math.max(TILE * 1.7, p.ch * TILE * 1.15) };
	if (p.kind === "titan") return fitBox(aspect, TILE * 5.6, TILE * 16);
	if (p.kind === "ufo") return fitBox(aspect, TILE * 1.85, TILE * 1.15);
	if (p.kind === "station" || p.kind === "fuel") return fitBox(aspect, p.cw * TILE, p.ch * TILE * 1.05);
	if (p.kind === "silo") return fitBox(aspect, p.cw * TILE * .85, TILE * 4.2);
	if (p.kind === "crop-stalk") return fitBox(aspect, TILE * .7, TILE * 1.35);
	if (p.kind === "crop-bush") return fitBox(aspect, TILE * .9, TILE * 1.05);
	if (p.kind === "crop-tree") return fitBox(aspect, TILE * 1.05, TILE * 1.9);
	if (p.kind === "spire") return fitBox(aspect, TILE * 2.2, TILE * 7.8);
	let dh = p.tall * TILE;
	let dw = dh * aspect;
	const spanW = p.cw * TILE * (p.cw >= 3 ? 1.28 : p.cw >= 2 ? 1.16 : 1);
	if (dw < spanW * .92) {
		dw = spanW;
		dh = dw / aspect;
	}
	return { dw, dh };
}
function propFoot(p) {
	const cx = (p.c + p.cw / 2) * TILE;
	const foot = p.kind === "spire" ? (p.r + 0.68) * TILE : (p.r + p.ch) * TILE;
	return { cx, foot };
}
var ruinMemo = /* @__PURE__ */ new WeakMap();
function collapseOf(img) {
	if (!ready(img) || typeof document === "undefined") return null;
	const hit = ruinMemo.get(img);
	if (hit) return hit;
	const sw = img.naturalWidth || img.width;
	const sh = img.naturalHeight || img.height;
	const src = document.createElement("canvas");
	src.width = sw;
	src.height = sh;
	const sg = src.getContext("2d", { willReadFrequently: true });
	if (!sg) return null;
	sg.imageSmoothingEnabled = false;
	sg.drawImage(img, 0, 0, sw, sh);
	const data = sg.getImageData(0, 0, sw, sh).data;
	let minX = sw;
	let minY = sh;
	let maxX = 0;
	let maxY = 0;
	for (let y = 0; y < sh; y++) {
		for (let x = 0; x < sw; x++) {
			if (data[(y * sw + x) * 4 + 3] > 24) {
				if (x < minX) minX = x;
				if (y < minY) minY = y;
				if (x > maxX) maxX = x;
				if (y > maxY) maxY = y;
			}
		}
	}
	if (maxX <= minX || maxY <= minY) return null;
	const bw = maxX - minX + 1;
	const bh = maxY - minY + 1;
	const base = 0.74;
	const dw = Math.max(1, Math.round(bw * base));
	const dh = Math.max(1, Math.round(bh * base * 0.8));
	const outW = Math.max(1, Math.round(bw * 1.5));
	const outH = Math.max(1, Math.round(bh * 0.95));
	const draft = document.createElement("canvas");
	draft.width = outW;
	draft.height = outH;
	const g = draft.getContext("2d");
	if (!g) return null;
	g.imageSmoothingEnabled = false;
	const ox = (outW - dw) / 2;
	const oy = outH - dh;
	g.save();
	g.beginPath();
	g.rect(0, oy + dh * 0.28, outW, dh);
	g.clip();
	g.drawImage(src, minX, minY, bw, bh, ox, oy, dw, dh);
	g.restore();
	const chunks = [
		[0.02, 0, 0.46, 0.36, -0.18, 0.58, -0.48],
		[0.5, 0, 0.48, 0.32, 0.58, 0.62, 0.55],
		[0.22, 0.16, 0.34, 0.26, 0.08, 0.74, 0.2],
		[0.62, 0.2, 0.28, 0.22, 0.72, 0.8, -0.28]
	];
	for (let i = 0; i < chunks.length; i++) {
		const c = chunks[i];
		const cw = Math.max(1, bw * c[2]);
		const ch = Math.max(1, bh * c[3]);
		g.save();
		g.translate(ox + dw * c[4], oy + dh * c[5]);
		g.rotate(c[6]);
		g.drawImage(src, minX + bw * c[0], minY + bh * c[1], cw, ch, -cw * base * 0.3, -ch * base * 0.2, cw * base, ch * base);
		g.restore();
	}
	const pixels = g.getImageData(0, 0, outW, outH).data;
	let cx0 = outW;
	let cy0 = outH;
	let cx1 = 0;
	let cy1 = 0;
	for (let y = 0; y < outH; y++) {
		for (let x = 0; x < outW; x++) {
			if (pixels[(y * outW + x) * 4 + 3] > 16) {
				if (x < cx0) cx0 = x;
				if (y < cy0) cy0 = y;
				if (x > cx1) cx1 = x;
				if (y > cy1) cy1 = y;
			}
		}
	}
	if (cx1 <= cx0) return null;
	const cnv = document.createElement("canvas");
	cnv.width = cx1 - cx0 + 1;
	cnv.height = cy1 - cy0 + 1;
	const cg = cnv.getContext("2d");
	if (!cg) return null;
	cg.imageSmoothingEnabled = false;
	cg.drawImage(draft, cx0, cy0, cnv.width, cnv.height, 0, 0, cnv.width, cnv.height);
	ashGray(cnv);
	ruinMemo.set(img, cnv);
	return cnv;
}
function ashGray(cnv) {
	const g = cnv.getContext("2d", { willReadFrequently: true });
	if (!g) return;
	const img = g.getImageData(0, 0, cnv.width, cnv.height);
	const d = img.data;
	for (let i = 0; i < d.length; i += 4) {
		if (d[i + 3] < 8) continue;
		const lum = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
		const v = 16 + Math.pow(lum / 255, 0.85) * 74;
		d[i] = v;
		d[i + 1] = v + 1;
		d[i + 2] = v + 4;
	}
	g.putImageData(img, 0, 0);
}
function rubbleImg(kit, p) {
	const live = propArt(kit, p);
	const made = collapseOf(live);
	if (made) return made;
	return null;
}
function rubbleSize(p, img) {
	const size = bitmapSize(img);
	const aspect = size ? size[0] / Math.max(1, size[1]) : 1.4;
	const wide = p.kind === "arch" ? Math.max(TILE * 2, p.cw * TILE) : Math.max(TILE * 0.9, p.cw * TILE * (p.cw >= 3 ? 1.15 : 1.05));
	let dw = wide;
	let dh = dw / aspect;
	const cap = p.kind === "station" || p.kind === "fuel" || p.kind === "hall" || p.kind === "arena" || p.kind === "lab" || p.kind === "house" ? TILE * 2.4 : p.kind === "arch" ? Infinity : TILE * 1.7;
	if (dh > cap) {
		dh = cap;
		dw = dh * aspect;
	}
	return { dw, dh };
}
function stampHeld(ctx, img, length, grip) {
	if (!ready(img)) return false;
	const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
	const w = length;
	const h = w / aspect;
	const prev = ctx.imageSmoothingEnabled;
	ctx.imageSmoothingEnabled = true;
	ctx.drawImage(img, -w * grip, -h / 2, w, h);
	ctx.imageSmoothingEnabled = prev;
	return true;
}
function drawPlasmaSword(ctx, folk, fx, fy, height) {
	const slash = (folk.slash || 0) > 0;
	const face = folk.face;
	const swing = slash ? 1 - Math.min(1, (folk.slash || 0) / .3) : 0;
	ctx.save();
	ctx.translate(fx + (face === 1 ? -height * .06 : height * .1), fy - height * .48);
	const base = face === 1 ? Math.PI : face === 3 ? -Math.PI / 2 : face === 0 ? Math.PI / 2 : 0;
	ctx.rotate(base + (slash ? -1.05 + swing * 1.55 : -0.15));
	if (!stampHeld(ctx, plasmaSword, height * 1.28, 0.14)) {
		ctx.shadowColor = "#ff2a18";
		ctx.shadowBlur = 12;
		const len = height * (slash ? .84 : .66);
		const grd = ctx.createLinearGradient(0, 0, len, 0);
		grd.addColorStop(0, "#2a100e");
		grd.addColorStop(.2, "#ff3b2a");
		grd.addColorStop(.62, "#fff4f0");
		grd.addColorStop(1, "rgba(255, 40, 24, 0)");
		ctx.fillStyle = grd;
		ctx.beginPath();
		ctx.moveTo(height * .08, -4.5);
		ctx.lineTo(len, 0);
		ctx.lineTo(height * .08, 4.5);
		ctx.closePath();
		ctx.fill();
		ctx.shadowBlur = 0;
		ctx.fillStyle = "#9aa7b2";
		ctx.fillRect(0, -4, height * .1, 8);
	}
	ctx.restore();
	if (!slash) return;
	ctx.save();
	ctx.translate(fx, fy - height * .42);
	ctx.strokeStyle = "rgba(255, 70, 48, 0.92)";
	ctx.shadowColor = "#ff2414";
	ctx.shadowBlur = 10;
	ctx.lineWidth = Math.max(2, height * .04);
	ctx.beginPath();
	const a0 = face === 1 ? Math.PI * .55 : face === 2 ? -Math.PI * .2 : face === 3 ? -Math.PI * .95 : Math.PI * .08;
	ctx.arc(0, 0, height * .48, a0, a0 + 1.15);
	ctx.stroke();
	ctx.restore();
}
function drawArm(ctx, folk, fx, fy, height) {
	if (folk.arm === "psword") {
		drawPlasmaSword(ctx, folk, fx, fy, height);
		return;
	}
	if (folk.arm !== "sword" && folk.arm !== "spear" && folk.arm !== "plasma") return;
	ctx.save();
	ctx.translate(fx + (folk.face === 1 ? -height * .1 : height * .12), fy - height * .42);
	ctx.rotate(folk.face === 1 ? Math.PI : folk.face === 3 ? -Math.PI / 2 : folk.face === 0 ? Math.PI / 2 : 0);
	if (folk.arm === "plasma") {
		if (!stampHeld(ctx, plasmaRifle, height * 1.05, 0.3)) {
			ctx.shadowColor = "#ff2a18";
			ctx.shadowBlur = 8;
			ctx.fillStyle = "#6e747c";
			ctx.fillRect(0, -3.5, height * .16, 7);
			ctx.fillStyle = "#ffd0c8";
			ctx.fillRect(height * .14, -1.6, height * .4, 3.2);
			ctx.fillStyle = "#ff3a28";
			ctx.beginPath();
			ctx.arc(height * .56, 0, 3.4, 0, Math.PI * 2);
			ctx.fill();
		}
	} else {
		ctx.fillStyle = folk.arm === "spear" ? "#c4a574" : "#e4e8ee";
		ctx.fillRect(0, -2, folk.arm === "spear" ? height * .72 : height * .4, 4);
		if (folk.arm === "spear") {
			ctx.beginPath();
			ctx.moveTo(height * .72, -5);
			ctx.lineTo(height * .86, 0);
			ctx.lineTo(height * .72, 5);
			ctx.fill();
		}
	}
	ctx.restore();
}
function propSort(zone, p) {
	const { rows } = metrics(zone);
	const lift = p.kind === "arch" || p.doorC === void 0 ? 0 : .62;
	return (p.r + p.ch - lift) / rows;
}
function drawLaunchPad(ctx, cx, foot, dw, dh) {
	const cy = foot - dh * 0.46;
	const rx = Math.max(8, dw * 0.5);
	const ry = Math.max(6, dh * 0.46);
	ctx.save();
	ctx.beginPath();
	ctx.ellipse(cx, cy + ry * 0.08, rx * 1.04, ry * 1.02, 0, 0, Math.PI * 2);
	ctx.fillStyle = "rgba(0,0,0,0.28)";
	ctx.fill();
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
	ctx.fillStyle = "#2c3442";
	ctx.fill();
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx * 0.9, ry * 0.84, 0, 0, Math.PI * 2);
	ctx.fillStyle = "#596579";
	ctx.fill();
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx * 0.78, ry * 0.7, 0, 0, Math.PI * 2);
	ctx.fillStyle = "#3d4656";
	ctx.fill();
	ctx.lineWidth = Math.max(2, dw * 0.016);
	ctx.strokeStyle = "#d24a4a";
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx * 0.94, ry * 0.9, 0, 0, Math.PI * 2);
	ctx.stroke();
	ctx.strokeStyle = "#e8c56a";
	ctx.lineWidth = Math.max(2, dw * 0.02);
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx * 0.7, ry * 0.6, 0, 0, Math.PI * 2);
	ctx.stroke();
	ctx.setLineDash([Math.max(7, dw * 0.045), Math.max(5, dw * 0.03)]);
	ctx.strokeStyle = "#f0d36a";
	ctx.lineWidth = Math.max(2, dw * 0.012);
	ctx.beginPath();
	ctx.ellipse(cx, cy, rx * 0.82, ry * 0.74, 0, 0, Math.PI * 2);
	ctx.stroke();
	ctx.setLineDash([]);
	ctx.strokeStyle = "#f4f7fb";
	ctx.lineWidth = Math.max(1.5, dw * 0.008);
	ctx.beginPath();
	ctx.moveTo(cx - rx * 0.18, cy);
	ctx.lineTo(cx + rx * 0.18, cy);
	ctx.moveTo(cx, cy - ry * 0.2);
	ctx.lineTo(cx, cy + ry * 0.2);
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(cx, cy, Math.max(3, rx * 0.045), 0, Math.PI * 2);
	ctx.fillStyle = "#e8c56a";
	ctx.fill();
	ctx.restore();
}
function stamp(ctx, img, cx, footY, dw, dh, flash) {
	if (flash && typeof document !== "undefined") {
		if (!flashCanvas) flashCanvas = document.createElement("canvas");
		const pw = Math.max(1, Math.ceil(dw));
		const ph = Math.max(1, Math.ceil(dh));
		if (flashCanvas.width !== pw) flashCanvas.width = pw;
		if (flashCanvas.height !== ph) flashCanvas.height = ph;
		const g = flashCanvas.getContext("2d");
		if (g) {
			g.globalCompositeOperation = "source-over";
			g.clearRect(0, 0, pw, ph);
			g.imageSmoothingEnabled = false;
			g.drawImage(img, 0, 0, pw, ph);
			g.globalCompositeOperation = "source-atop";
			g.fillStyle = "#ffffff";
			g.fillRect(0, 0, pw, ph);
			g.globalCompositeOperation = "source-over";
			ctx.drawImage(flashCanvas, cx - dw / 2, footY - dh, dw, dh);
			return;
		}
	}
	ctx.imageSmoothingEnabled = false;
	ctx.drawImage(img, cx - dw / 2, footY - dh, dw, dh);
}
var archGlow = /* @__PURE__ */ new Map();
function archHalo(img) {
	const src = img.src || "";
	if (!src) return null;
	const hit = archGlow.get(src);
	if (hit) return hit;
	const w = img.naturalWidth || img.width;
	const h = img.naturalHeight || img.height;
	if (!(w > 2) || !(h > 2)) return null;
	const pad = 8;
	const solid = document.createElement("canvas");
	solid.width = w + pad * 2;
	solid.height = h + pad * 2;
	const sg = solid.getContext("2d");
	if (!sg) return null;
	sg.drawImage(img, pad, pad);
	sg.globalCompositeOperation = "source-in";
	sg.fillStyle = "#ffe7a0";
	sg.fillRect(0, 0, solid.width, solid.height);
	const halo = document.createElement("canvas");
	halo.width = solid.width;
	halo.height = solid.height;
	const hg = halo.getContext("2d");
	if (!hg) return null;
	const spread = 5;
	for (let i = 0; i < 18; i++) {
		const ang = i / 18 * Math.PI * 2;
		hg.drawImage(solid, Math.cos(ang) * spread, Math.sin(ang) * spread);
	}
	hg.globalCompositeOperation = "destination-out";
	hg.drawImage(solid, 0, 0);
	archGlow.set(src, halo);
	return halo;
}
function drawArchGlow(ctx, img, cx, footY, dw, dh, clock) {
	const halo = archHalo(img);
	if (!halo) return;
	const pulse = 0.78 + 0.22 * Math.sin((clock || 0) * 2.6);
	const pad = 8;
	const sx = dw / Math.max(1, img.naturalWidth || img.width);
	const sy = dh / Math.max(1, img.naturalHeight || img.height);
	ctx.save();
	ctx.globalAlpha = 0.95 * pulse;
	ctx.shadowColor = "rgba(255, 214, 90, 0.95)";
	ctx.shadowBlur = 18;
	ctx.drawImage(halo, cx - dw / 2 - pad * sx, footY - dh - pad * sy, dw + pad * 2 * sx, dh + pad * 2 * sy);
	ctx.restore();
}
function guideArchOn(land, p) {
	return !!p && p.id === "seat-arch" && land.zone === "sanctuary" && land.place && guideSanct === land.place && !guideSat;
}
var dimCanvas = null;
function stampDim(ctx, img, cx, footY, dw, dh) {
	if (typeof document === "undefined") {
		ctx.save();
		ctx.globalAlpha = 0.28;
		ctx.drawImage(img, cx - dw / 2, footY - dh, dw, dh);
		ctx.restore();
		return;
	}
	if (!dimCanvas) dimCanvas = document.createElement("canvas");
	const pw = Math.max(1, Math.ceil(dw));
	const ph = Math.max(1, Math.ceil(dh));
	if (dimCanvas.width !== pw) dimCanvas.width = pw;
	if (dimCanvas.height !== ph) dimCanvas.height = ph;
	const g = dimCanvas.getContext("2d");
	if (!g) return;
	g.globalCompositeOperation = "source-over";
	g.clearRect(0, 0, pw, ph);
	g.imageSmoothingEnabled = false;
	g.drawImage(img, 0, 0, pw, ph);
	g.globalCompositeOperation = "source-atop";
	g.fillStyle = "rgba(6, 8, 14, 0.82)";
	g.fillRect(0, 0, pw, ph);
	g.globalCompositeOperation = "source-over";
	ctx.drawImage(dimCanvas, cx - dw / 2, footY - dh, dw, dh);
}
const ROOF = { house: 1, hall: 1, lab: 1, arena: 1, station: 1, fuel: 1, silo: 1 };
function aboveGround(zone) {
	return !!zone && !indoorZone(zone);
}
export function skyWeather(land) {
	if (!land || !aboveGround(land.zone)) return "fair";
	return climateOf(land.place).weather || "fair";
}
function platePixels(kit, zone) {
	const plate = paintGround(kit, zone);
	if (!plate || !(plate.width > 8) || typeof document === "undefined") return null;
	const cnv = document.createElement("canvas");
	cnv.width = plate.width;
	cnv.height = plate.height;
	const g = cnv.getContext("2d", { willReadFrequently: true });
	if (!g) return null;
	g.drawImage(plate, 0, 0);
	return g.getImageData(0, 0, cnv.width, cnv.height);
}
function hotPixel(data, w, h, x, y) {
	const px = Math.max(0, Math.min(w - 1, x | 0));
	const py = Math.max(0, Math.min(h - 1, y | 0));
	const i = (py * w + px) * 4;
	const r = data[i];
	const g = data[i + 1];
	const b = data[i + 2];
	return r > 190 && r > g + 70 && r > b + 100 && g < 130 && b < 80;
}
function cellLava(px, cols, rows, c, r) {
	if (!px) return false;
	const spots = [[.5, .5], [.32, .38], [.68, .38], [.38, .68], [.66, .64]];
	let hot = 0;
	for (let i = 0; i < spots.length; i++) {
		const x = (c + spots[i][0]) / cols * px.width;
		const y = (r + spots[i][1]) / rows * px.height;
		if (hotPixel(px.data, px.width, px.height, x, y)) hot++;
	}
	return hot >= 3;
}
function soften(src, blur) {
	const cnv = document.createElement("canvas");
	cnv.width = src.width;
	cnv.height = src.height;
	const g = cnv.getContext("2d");
	if (!g) return src;
	g.filter = `blur(${blur}px)`;
	g.drawImage(src, 0, 0);
	g.filter = "none";
	return cnv;
}
function weatherCoat(land) {
	const weather = skyWeather(land);
	if (weather !== "snow" && weather !== "leaves") return null;
	const kit = land.kit | 0;
	const ver = weather === "snow" ? "v5" : "v4";
	const key = `${land.place}|${kit}|${land.zone}|${weather}|${ver}`;
	const hit = weatherCache.get(key);
	if (hit) return hit;
	if (typeof document === "undefined") return null;
	if (weather !== "snow") {
		const field = pic("/land/weather/leaves.png");
		if (!ready(field)) return null;
	}
	const { cols, rows } = metrics(land.zone);
	const w = cols * TILE;
	const h = rows * TILE;
	const px = platePixels(kit, land.zone);
	if (!px) return null;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d");
	if (!g) return null;
	g.imageSmoothingEnabled = true;
	g.imageSmoothingQuality = "high";
	if (weather === "snow") {
		let seed = 2166136261;
		const salt = `${land.place}|${land.zone}|snow5`;
		for (let i = 0; i < salt.length; i++) seed = Math.imul(seed ^ salt.charCodeAt(i), 16777619);
		const unit = (c, r, k) => {
			let n = Math.imul((seed ^ (c * 374761393 + r * 668265263 + k * 1442695041)) >>> 0, 1664525);
			n = (n + 1013904223) >>> 0;
			return n / 4294967296;
		};
		const drift = (x, y, rx, ry, alpha) => {
			const reach = Math.max(rx, ry);
			const grad = g.createRadialGradient(x, y, reach * 0.08, x, y, reach);
			grad.addColorStop(0, `rgba(255,253,250,${alpha})`);
			grad.addColorStop(0.42, `rgba(228,238,248,${alpha * 0.7})`);
			grad.addColorStop(0.74, `rgba(196,214,230,${alpha * 0.22})`);
			grad.addColorStop(1, "rgba(196,214,230,0)");
			g.fillStyle = grad;
			g.beginPath();
			g.ellipse(x, y, rx, ry, unit((x / TILE) | 0, (y / TILE) | 0, 9) * 0.8 - 0.4, 0, Math.PI * 2);
			g.fill();
		};
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				const ch = groundAt(land.zone, c, r, kit);
				if (ch === "#" || ch === "X") continue;
				const n = unit(c, r, 1);
				const n2 = unit(c, r, 2);
				const n3 = unit(c, r, 3);
				if (ch === "w") {
					g.fillStyle = n > 0.55 ? "rgba(214,232,246,0.58)" : "rgba(176,208,228,0.46)";
					g.fillRect(c * TILE, r * TILE, TILE, TILE);
					if (n2 > 0.4) drift((c + 0.25 + n3 * 0.5) * TILE, (r + 0.3 + n * 0.4) * TILE, TILE * (0.32 + n2 * 0.22), TILE * 0.14, 0.5);
					continue;
				}
				const road = ch === "p" || ch === "S" || ch === "T";
				if (n <= (road ? 0.78 : 0.4)) continue;
				const rx = TILE * (road ? 0.18 + n2 * 0.16 : 0.36 + n2 * 0.62);
				const ry = TILE * (road ? 0.1 + n3 * 0.08 : 0.2 + n3 * 0.34);
				const ox = road ? (n2 > 0.5 ? 0.84 : 0.16) : 0.16 + n2 * 0.68;
				const oy = road ? (n3 > 0.5 ? 0.8 : 0.2) : 0.16 + n3 * 0.68;
				drift((c + ox) * TILE, (r + oy) * TILE, rx, ry, road ? 0.5 : 0.72 + n * 0.2);
				if (!road && n > 0.86) drift((c + 1 - ox) * TILE, (r + 0.45) * TILE, rx * 1.05, ry * 0.75, 0.36);
				if (!road && n2 > 0.9) {
					g.fillStyle = "rgba(255,255,255,0.7)";
					g.fillRect((c + n3) * TILE, (r + n * 0.8) * TILE, 1.5, 1.5);
				}
			}
		}
		g.save();
		g.globalCompositeOperation = "destination-out";
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				const ch = groundAt(land.zone, c, r, kit);
				if (ch === "p" || ch === "T" || ch === "S" || ch === "X") continue;
				if (!cellLava(px, cols, rows, c, r)) continue;
				const cx = (c + .5) * TILE;
				const cy = (r + .5) * TILE;
				const rad = TILE * 0.95;
				const grad = g.createRadialGradient(cx, cy, rad * .35, cx, cy, rad);
				grad.addColorStop(0, "rgba(0,0,0,1)");
				grad.addColorStop(.72, "rgba(0,0,0,.9)");
				grad.addColorStop(1, "rgba(0,0,0,0)");
				g.fillStyle = grad;
				g.beginPath();
				g.arc(cx, cy, rad, 0, Math.PI * 2);
				g.fill();
			}
		}
		g.restore();
	} else {
		const maple = pic("/land/weather/maple.png");
		const oak = pic("/land/weather/oak.png");
		let seed = 2166136261;
		const salt = `${land.place}|${land.zone}|leaves`;
		for (let i = 0; i < salt.length; i++) seed = Math.imul(seed ^ salt.charCodeAt(i), 16777619);
		seed >>>= 0;
		const rng = () => {
			seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
			return seed / 4294967296;
		};
		if (ready(maple) && ready(oak)) {
			const n = Math.min(1400, cols * rows * 4);
			for (let i = 0; i < n; i++) {
				const c = (rng() * cols) | 0;
				const r = (rng() * rows) | 0;
				if (groundAt(land.zone, c, r, kit) === "w") continue;
				const img = rng() < .55 ? maple : oak;
				const s = 6 + rng() * 7;
				g.save();
				g.translate((c + rng()) * TILE, (r + rng()) * TILE);
				g.rotate(rng() * Math.PI * 2);
				g.globalAlpha = .55 + rng() * .35;
				g.drawImage(img, -s / 2, -s / 2, s, s * img.naturalHeight / Math.max(1, img.naturalWidth));
				g.restore();
			}
		}
	}
	weatherCache.set(key, cnv);
	return cnv;
}
var thawSheets = /* @__PURE__ */ new Map();
function thawKey(land) {
	return `${land.place}|${land.kit | 0}|${land.zone}|snow|v5`;
}
function snowSheet(land) {
	const thawed = thawSheets.get(thawKey(land));
	if (thawed) return thawed.cnv;
	return weatherCoat(land);
}
function thawSheet(land) {
	const key = thawKey(land);
	const hit = thawSheets.get(key);
	if (hit) return hit;
	const coat = weatherCoat(land);
	if (!coat) return null;
	const cnv = document.createElement("canvas");
	cnv.width = coat.width;
	cnv.height = coat.height;
	const g = cnv.getContext("2d");
	if (!g) return null;
	g.drawImage(coat, 0, 0);
	const sheet = { cnv, g };
	thawSheets.set(key, sheet);
	return sheet;
}
function meltSnow(land, x, y, radius) {
	const sheet = thawSheet(land);
	if (!sheet) return;
	const { cols, rows } = metrics(land.zone);
	const px = x * cols * TILE;
	const py = y * rows * TILE;
	const rad = Math.max(8, radius * TILE);
	const g = sheet.g;
	g.save();
	g.globalCompositeOperation = "destination-out";
	const grad = g.createRadialGradient(px, py, rad * .15, px, py, rad);
	grad.addColorStop(0, "rgba(0,0,0,1)");
	grad.addColorStop(.62, "rgba(0,0,0,.88)");
	grad.addColorStop(1, "rgba(0,0,0,0)");
	g.fillStyle = grad;
	g.beginPath();
	g.arc(px, py, rad, 0, Math.PI * 2);
	g.fill();
	g.restore();
	sheet.holes = sheet.holes || [];
	sheet.holes.push({ x: px, y: py, r: rad });
	if (sheet.holes.length > 120) sheet.holes.shift();
}
function meltFire(land) {
	if (land.rite || skyWeather(land) !== "snow" || (land.art || "") !== "fire") return;
	if (land.ball > 0 && land.ballKind === "fire") meltSnow(land, land.bx, land.by, 1.35);
	if (land.firing > 0 && land.fireBeam) {
		const { cols, rows } = metrics(land.zone);
		const ang = heading(land.face);
		const len = Math.max(.4, (land.beamLen || .14) * cols);
		const steps = Math.max(4, Math.ceil(len));
		for (let i = 0; i <= steps; i++) {
			const d = len * i / steps;
			meltSnow(land, land.x + Math.cos(ang) * d / cols, land.y + Math.sin(ang) * d / rows, 1.2);
		}
	}
	if ((land.shock || 0) > 0) {
		const t = Math.min(1, land.shock / .95);
		meltSnow(land, land.x, land.y, .8 + t * 7.2);
	}
}
function snowMelted(land, p) {
	const sheet = thawSheets.get(thawKey(land));
	if (!sheet || !sheet.holes) return false;
	const { cols, rows } = metrics(land.zone);
	const px = (p.c + p.cw / 2) / cols * sheet.cnv.width;
	const py = (p.r + p.ch / 2) / rows * sheet.cnv.height;
	for (let i = 0; i < sheet.holes.length; i++) {
		const hole = sheet.holes[i];
		const dx = px - hole.x;
		const dy = py - hole.y;
		if (dx * dx + dy * dy < hole.r * hole.r * 0.5) return true;
	}
	return false;
}
function wrapUnit(n, m) {
	if (!(m > 0)) return 0;
	return ((n % m) + m) % m;
}
function drawWeatherAir(ctx, land, camX, camY, viewW, viewH) {
	const weather = skyWeather(land);
	if (weather === "fair" || !(viewW > 8) || !(viewH > 8)) return;
	const t = land.clock || 0;
	ctx.save();
	if (weather === "rain") {
		ctx.fillStyle = "rgba(176, 194, 214, 0.1)";
		ctx.fillRect(camX, camY, viewW, viewH);
		ctx.lineWidth = 1.15;
		ctx.strokeStyle = "rgba(232, 240, 248, 0.72)";
		for (let i = 0; i < 120; i++) {
			const u = (i * 0.61803398875) % 1;
			const v = (i * 0.41421356237) % 1;
			const x = camX + wrapUnit(u * viewW + t * 26, viewW);
			const y = camY + wrapUnit(v * (viewH + 40) + t * 520, viewH + 40) - 20;
			ctx.globalAlpha = 0.28 + (i % 5) * 0.09;
			ctx.beginPath();
			ctx.moveTo(x, y);
			ctx.lineTo(x - 2.2, y + 15);
			ctx.stroke();
		}
	} else if (weather === "snow") {
		if (!flakeBig) flakeBig = snowBit(28, true);
		if (!flakeSmall) flakeSmall = snowBit(12, false);
		ctx.fillStyle = "rgba(210, 224, 240, 0.045)";
		ctx.fillRect(camX, camY, viewW, viewH);
		for (let i = 0; i < 32; i++) {
			const u = (i * 0.61803398875) % 1;
			const v = (i * 0.754877666) % 1;
			const sway = Math.sin(t * (0.35 + (i % 5) * 0.07) + i) * (12 + (i % 6) * 4);
			const fall = 16 + (i % 5) * 8;
			const x = camX + wrapUnit(u * viewW + t * (5 + (i % 4)) + sway, viewW);
			const y = camY + wrapUnit(v * (viewH + 40) + t * fall, viewH + 40) - 20;
			const s = 8 + (i % 5) * 3.2;
			ctx.save();
			ctx.translate(x, y);
			ctx.rotate(t * (0.25 + (i % 3) * 0.15) + i);
			ctx.globalAlpha = 0.42 + (i % 4) * 0.1;
			ctx.drawImage(flakeBig, -s / 2, -s / 2, s, s);
			ctx.restore();
		}
		for (let i = 0; i < 48; i++) {
			const u = (i * 0.41421356237) % 1;
			const v = (i * 0.318309886) % 1;
			const sway = Math.sin(t * 0.8 + i * 0.7) * 8;
			const x = camX + wrapUnit(u * viewW + t * 9 + sway, viewW);
			const y = camY + wrapUnit(v * (viewH + 28) + t * (28 + (i % 7) * 6), viewH + 28) - 14;
			const s = 2.5 + (i % 3);
			ctx.globalAlpha = 0.28 + (i % 5) * 0.08;
			ctx.drawImage(flakeSmall, x - s / 2, y - s / 2, s, s);
		}
	} else {
		const maple = pic("/land/weather/maple.png");
		const oak = pic("/land/weather/oak.png");
		if (ready(maple) && ready(oak)) {
			const { cols, rows } = metrics(land.zone);
			const aw = cols * TILE;
			const ah = rows * TILE;
			const key = `${land.place}|${land.zone}|${aw}x${ah}|flutter`;
			let gust = gustCache.get(key);
			if (!gust) {
				gust = [];
				let seed = 2166136261;
				for (let i = 0; i < key.length; i++) seed = Math.imul(seed ^ key.charCodeAt(i), 16777619);
				const rng = () => {
					seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
					return seed / 4294967296;
				};
				for (let i = 0; i < 28; i++) {
					gust.push({
						x: rng() * aw,
						y: rng() * ah,
						sp: 12 + rng() * 14,
						reach: 28 + rng() * 46,
						freq: 0.55 + rng() * 0.7,
						wind: (rng() - 0.42) * 10,
						ph: rng() * Math.PI * 2,
						spin: 0.6 + rng() * 1.4,
						kind: rng() < 0.5 ? 0 : 1,
						s: 8 + rng() * 4
					});
				}
				gustCache.set(key, gust);
			}
			const dt = Math.min(0.05, land.stepDt || 0.016);
			for (let i = 0; i < gust.length; i++) {
				const leaf = gust[i];
				const swing = Math.sin(t * leaf.freq + leaf.ph);
				const glide = Math.cos(t * leaf.freq + leaf.ph);
				leaf.y += leaf.sp * (0.28 + 0.72 * glide * glide) * dt;
				leaf.x += leaf.wind * dt;
				if (leaf.y > ah + 24) leaf.y = -24;
				if (leaf.x < -48) leaf.x += aw + 96;
				else if (leaf.x > aw + 48) leaf.x -= aw + 96;
				const x = leaf.x + swing * leaf.reach;
				if (x < camX - 36 || x > camX + viewW + 36 || leaf.y < camY - 48 || leaf.y > camY + viewH + 48) continue;
				const img = leaf.kind ? oak : maple;
				ctx.save();
				ctx.translate(x, leaf.y);
				ctx.rotate(swing * 1.15 + Math.sin(t * leaf.spin + leaf.ph) * 0.4);
				ctx.globalAlpha = 0.82;
				ctx.drawImage(img, -leaf.s / 2, -leaf.s / 2, leaf.s, leaf.s * img.naturalHeight / Math.max(1, img.naturalWidth));
				ctx.restore();
			}
		}
	}
	ctx.restore();
}
function snowBit(size, crystal) {
	const cnv = document.createElement("canvas");
	cnv.width = size;
	cnv.height = size;
	const g = cnv.getContext("2d");
	if (!g) return cnv;
	const mid = size / 2;
	const rad = g.createRadialGradient(mid, mid, 0, mid, mid, mid);
	rad.addColorStop(0, "rgba(255,255,255,0.95)");
	rad.addColorStop(0.38, "rgba(232,242,255,0.55)");
	rad.addColorStop(1, "rgba(232,242,255,0)");
	g.fillStyle = rad;
	g.beginPath();
	g.arc(mid, mid, mid - 0.5, 0, Math.PI * 2);
	g.fill();
	if (crystal) {
		g.strokeStyle = "rgba(255,255,255,0.82)";
		g.lineWidth = Math.max(0.7, size * 0.055);
		g.lineCap = "round";
		g.beginPath();
		g.moveTo(mid, size * 0.2);
		g.lineTo(mid, size * 0.8);
		g.moveTo(size * 0.2, mid);
		g.lineTo(size * 0.8, mid);
		g.moveTo(size * 0.3, size * 0.3);
		g.lineTo(size * 0.7, size * 0.7);
		g.moveTo(size * 0.7, size * 0.3);
		g.lineTo(size * 0.3, size * 0.7);
		g.stroke();
	}
	return cnv;
}
var flakeBig = null;
var flakeSmall = null;
function snowCap(ctx, item) {
	const img = pic("/land/weather/roof.png");
	if (!ready(img)) return;
	const dw = item.dw * 0.82;
	const dh = Math.min(item.dh * 0.22, dw * (img.naturalHeight / Math.max(1, img.naturalWidth)));
	ctx.drawImage(img, item.cx - dw / 2, item.foot - item.dh - dh * 0.08, dw, dh);
}
function snowCapLite(ctx, item) {
	const top = item.foot - item.dh;
	const dw = Math.max(8, Math.min(item.dw * 0.78, TILE * 0.72));
	const dh = Math.max(4, Math.min(9, item.dh * 0.14));
	const x = item.cx;
	const y = top + dh * 0.42;
	ctx.save();
	const grad = ctx.createLinearGradient(x, y - dh, x, y + dh);
	grad.addColorStop(0, "rgba(255,255,255,0.96)");
	grad.addColorStop(0.5, "rgba(226,236,248,0.88)");
	grad.addColorStop(1, "rgba(186,206,224,0)");
	ctx.fillStyle = grad;
	ctx.beginPath();
	ctx.ellipse(x, y, dw * 0.5, dh * 0.7, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "rgba(255,255,255,0.75)";
	ctx.beginPath();
	ctx.ellipse(x - dw * 0.08, y - dh * 0.1, dw * 0.22, dh * 0.32, -0.2, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function spireShade(tc, tr) {
	let best = 0;
	for (let i = 0; i < props.length; i++) {
		const p = props[i];
		if (p.kind !== "spire" || !(p.hpNow > 0)) continue;
		const fx = p.c + p.cw / 2;
		const fy = p.r + (p.kind === "spire" ? 0.68 : p.ch);
		const sx = fx + 0.85;
		const sy = fy + 1.15;
		const dx = tc - sx;
		const dy = tr - sy;
		const along = dx * 0.62 + dy * 0.78;
		const across = dx * 0.78 - dy * 0.62;
		const n = along * along / (1.85 * 1.85) + across * across / (0.62 * 0.62);
		if (n < 1) best = Math.max(best, 1 - n);
	}
	return best;
}
function drawSpireShadows(ctx, placed, see) {
	ctx.save();
	for (const item of placed) {
		if (item.p.kind !== "spire" || item.rubble || !(item.p.hpNow > 0)) continue;
		const x = item.cx + TILE * 0.7;
		const y = item.foot + TILE * 0.85;
		if (see && !see(x - TILE * 2.4, y - TILE * 1.6, x + TILE * 2.4, y + TILE * 1.6)) continue;
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(0.68);
		const glow = ctx.createRadialGradient(0, 0, TILE * 0.08, 0, 0, TILE * 1.85);
		glow.addColorStop(0, "rgba(8, 10, 18, 0.5)");
		glow.addColorStop(0.45, "rgba(8, 10, 18, 0.28)");
		glow.addColorStop(1, "rgba(8, 10, 18, 0)");
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.ellipse(0, 0, TILE * 1.85, TILE * 0.58, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}
	ctx.restore();
}
function drawHealRings(ctx, placed, land, see) {
	if (lightsOut(land)) return;
	const rad = HEAL_REACH * TILE;
	const clock = land.clock || 0;
	ctx.save();
	for (const item of placed) {
		if (item.p.kind !== "spire" || item.rubble || !(item.p.hpNow > 0)) continue;
		const x = (item.p.c + item.p.cw / 2) * TILE;
		const y = (item.p.r + item.p.ch / 2) * TILE;
		if (see && !see(x - rad - 8, y - rad - 8, x + rad + 8, y + rad + 8)) continue;
		const pulse = 0.72 + 0.28 * Math.sin(clock * 1.4 + item.p.c * 0.4);
		ctx.shadowColor = `rgba(255, 210, 110, ${0.42 * pulse})`;
		ctx.shadowBlur = 5;
		ctx.strokeStyle = `rgba(232, 196, 106, ${0.22 + 0.16 * pulse})`;
		ctx.lineWidth = 1.35;
		ctx.beginPath();
		ctx.arc(x, y, rad, 0, Math.PI * 2);
		ctx.stroke();
	}
	ctx.restore();
}
function drawSpireAura(ctx, placed, land, cols, rows, see) {
	if (lightsOut(land)) return;
	const pc = land.x * cols;
	const pr = land.y * rows;
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	for (const item of placed) {
		if (item.p.kind !== "spire" || item.rubble) continue;
		const near = Math.hypot(pc - (item.p.c + item.p.cw / 2), pr - (item.p.r + item.p.ch / 2)) <= HEAL_REACH;
		const pulse = .84 + .16 * Math.sin((land.clock || 0) * (near ? 2.2 : 1.05) + item.p.c);
		const reach = TILE * (near ? 2.55 : 1.15) * pulse;
		const hx = item.cx;
		const hy = item.foot - TILE * .04;
		if (see && !see(hx - reach, hy - reach, hx + reach, hy + reach)) continue;
		const glow = ctx.createRadialGradient(hx, hy, TILE * .06, hx, hy, reach);
		const a = (near ? .5 : .18) * pulse;
		glow.addColorStop(0, `rgba(255, 248, 220, ${.72 * a})`);
		glow.addColorStop(.28, `rgba(255, 214, 96, ${.55 * a})`);
		glow.addColorStop(.62, `rgba(232, 168, 42, ${.28 * a})`);
		glow.addColorStop(1, "rgba(160, 100, 16, 0)");
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.arc(hx, hy, reach, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}
function padDoorSpot(kit) {
	const style = styleOf(kit | 0);
	if (style === 4) return { x: 0.5123, y: 0.4269, w: 0.0165, h: 0.0285 };
	return { x: 0.5132, y: 0.4133, w: 0.0202, h: 0.0204 };
}
function drawPadArkLight(ctx, land) {
	if (!land || land.zone !== "pad") return;
	refreshArk(land);
	if (land.place && arkWrath.has(land.place)) return;
	const cells = portalCells("pad", 0, land.kit | 0).filter((cell) => {
		const gate = portalAt("pad", cell.c, cell.r, 0, land.kit | 0);
		return gate && gate.zone === "ark";
	});
	if (!cells.length) return;
	const { cols, rows } = metrics("pad");
	const aw = cols * TILE;
	const ah = rows * TILE;
	const spot = padDoorSpot(land.kit);
	const mouthX = spot.x * aw;
	const mouthY = spot.y * ah;
	const rx = Math.max(TILE * 1.55, spot.w * aw * 1.7);
	const ry = Math.max(TILE * 1.15, spot.h * ah * 1.45);
	const pulse = 0.86 + 0.14 * Math.sin((land.clock || 0) * 2.2);
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	ctx.translate(mouthX, mouthY);
	ctx.scale(rx, ry);
	const pool = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
	pool.addColorStop(0, `rgba(244, 250, 255, ${0.88 * pulse})`);
	pool.addColorStop(0.18, `rgba(190, 228, 255, ${0.42 * pulse})`);
	pool.addColorStop(0.42, `rgba(64, 146, 255, ${0.16 * pulse})`);
	pool.addColorStop(0.68, `rgba(22, 72, 190, ${0.05 * pulse})`);
	pool.addColorStop(1, "rgba(8, 16, 48, 0)");
	ctx.fillStyle = pool;
	ctx.beginPath();
	ctx.arc(0, 0, 1, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawTempleDoor(ctx, land) {
	if (!land || land.zone !== "temple") return;
	const { cols, rows, grid } = metrics("temple");
	let c0 = cols, c1 = -1, r0 = rows, r1 = -1;
	for (let r = 0; r < rows; r++) {
		const row = grid[r] || "";
		for (let c = 0; c < cols; c++) {
			if (row[c] !== "T") continue;
			if (c < c0) c0 = c;
			if (c > c1) c1 = c;
			if (r < r0) r0 = r;
			if (r > r1) r1 = r;
		}
	}
	if (c1 < 0) return;
	const x = (c0 + c1 + 1) * 0.5 * TILE;
	const y = (r0 + r1 + 1) * 0.5 * TILE;
	const pulse = 0.82 + 0.18 * Math.sin((land.clock || 0) * 2.2);
	const rx = TILE * 2.05;
	const ry = TILE * 1.45;
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	ctx.translate(x, y);
	ctx.scale(rx, ry);
	const pool = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
	pool.addColorStop(0, `rgba(244, 250, 255, ${0.82 * pulse})`);
	pool.addColorStop(0.2, `rgba(168, 214, 255, ${0.36 * pulse})`);
	pool.addColorStop(0.48, `rgba(48, 128, 230, ${0.12 * pulse})`);
	pool.addColorStop(0.74, `rgba(18, 60, 170, ${0.035 * pulse})`);
	pool.addColorStop(1, "rgba(8, 16, 40, 0)");
	ctx.fillStyle = pool;
	ctx.beginPath();
	ctx.arc(0, 0, 1, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawCrown(ctx, x, y, s, color) {
	ctx.save();
	ctx.translate(x, y);
	ctx.lineJoin = "round";
	ctx.fillStyle = color;
	ctx.strokeStyle = "rgba(8, 8, 12, 0.85)";
	ctx.lineWidth = Math.max(1.25, s * 0.14);
	ctx.beginPath();
	ctx.moveTo(-s, s * 0.42);
	ctx.lineTo(-s, -s * 0.02);
	ctx.lineTo(-s * 0.48, s * 0.2);
	ctx.lineTo(0, -s * 0.62);
	ctx.lineTo(s * 0.48, s * 0.2);
	ctx.lineTo(s, -s * 0.02);
	ctx.lineTo(s, s * 0.42);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.fillStyle = "#fff6e4";
	ctx.beginPath();
	ctx.arc(0, -s * 0.62, Math.max(1.2, s * 0.12), 0, Math.PI * 2);
	ctx.arc(-s, -s * 0.02, Math.max(1.1, s * 0.1), 0, Math.PI * 2);
	ctx.arc(s, -s * 0.02, Math.max(1.1, s * 0.1), 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
}
function drawEnemyTri(ctx, x, y, s, color) {
	ctx.save();
	ctx.translate(x, y);
	ctx.fillStyle = color;
	ctx.strokeStyle = "rgba(8, 8, 12, 0.88)";
	ctx.lineWidth = Math.max(1.2, s * 0.16);
	ctx.beginPath();
	ctx.moveTo(0, -s);
	ctx.lineTo(s * 0.92, s * 0.72);
	ctx.lineTo(-s * 0.92, s * 0.72);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.restore();
}
function drawAllyArrow(ctx, x, y, s, color) {
	ctx.save();
	ctx.translate(x, y);
	ctx.fillStyle = color;
	ctx.strokeStyle = "rgba(8, 8, 12, 0.8)";
	ctx.lineWidth = Math.max(1.1, s * 0.14);
	ctx.beginPath();
	ctx.moveTo(0, -s * 1.05);
	ctx.lineTo(s * 0.78, -s * 0.05);
	ctx.lineTo(s * 0.28, -s * 0.05);
	ctx.lineTo(s * 0.28, s * 0.85);
	ctx.lineTo(-s * 0.28, s * 0.85);
	ctx.lineTo(-s * 0.28, -s * 0.05);
	ctx.lineTo(-s * 0.78, -s * 0.05);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.restore();
}
function drawRankStar(ctx, x, y, outer) {
	const r = outer || 8;
	const inner = r * 0.42;
	ctx.save();
	ctx.translate(x, y);
	ctx.fillStyle = "#e8c56a";
	ctx.strokeStyle = "#fff6e4";
	ctx.lineWidth = Math.max(1, r * 0.12);
	ctx.beginPath();
	for (let i = 0; i < 10; i++) {
		const ang = -Math.PI / 2 + i * Math.PI / 5;
		const rad = i % 2 ? inner : r;
		const px = Math.cos(ang) * rad;
		const py = Math.sin(ang) * rad;
		if (i === 0) ctx.moveTo(px, py);
		else ctx.lineTo(px, py);
	}
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.restore();
}
function stationEdge(land) {
	const zone = land.zone;
	const door = land.door | 0;
	if (zone === "road") return door === 2 ? "w" : "e";
	if (zone === "lane") return door === 4 ? "s" : "n";
	const edge = {
		tech: "s", pad: "s", side: "s", town: "s", scenic: "s", sanctuary: "s",
		homes: "e", bank: "e", vault: "s", grounds: "w", fields: "n", meadow: "e",
		beach: "n", vista: "n", yard: "w", depot: "n", bridge: "s", base: "s",
		temple: "n", cave: "e", crystal: "s", stalag: "s", maze: "s", house: "s",
		hall: "s", lab: "s", arena: "s", ark: "s"
	};
	return edge[zone] || "";
}
function drawWarArrow(ctx, land, w, h, cam) {
	if (!land || !land.war || land.warFlee) return;
	if (gone.has(`${land.place}:vant-general`)) return;
	const margin = 28;
	let sx = w * 0.5;
	let sy = h * 0.5;
	let onScreen = false;
	const general = folks.find((folk) => folk.boss && folk.camp === "vant" && folk.hp > 0);
	if (general) {
		sx = (general.x * cam.aw - cam.camX) * cam.scale;
		sy = (general.y * cam.ah - cam.camY) * cam.scale;
		onScreen = sx > margin && sx < w - margin && sy > margin && sy < h - margin;
		if (onScreen) return;
	} else if (land.zone === "station") return;
	else {
		const hop = firstHop(land.zone, land.door | 0, land.kit | 0, "station");
		let wx = cam.aw * 0.5;
		let wy = cam.ah * 0.5;
		if (hop) {
			wx = hop.fx * cam.aw;
			wy = hop.fy * cam.ah;
		} else {
			const edge = stationEdge(land);
			if (edge === "n") wy = 0;
			else if (edge === "s") wy = cam.ah;
			else if (edge === "w") wx = 0;
			else if (edge === "e") wx = cam.aw;
			else return;
		}
		const vx = wx - (cam.camX + cam.viewW * 0.5);
		const vy = wy - (cam.camY + cam.viewH * 0.5);
		const mag = Math.hypot(vx, vy) || 1;
		const far = Math.max(cam.viewW, cam.viewH);
		sx = w * 0.5 + (vx / mag) * far * cam.scale;
		sy = h * 0.5 + (vy / mag) * far * cam.scale;
	}
	const ang = Math.atan2(sy - h * 0.5, sx - w * 0.5);
	const cos = Math.cos(ang);
	const sin = Math.sin(ang);
	const inset = 36;
	const reach = Math.min((w * 0.5 - inset) / Math.max(0.001, Math.abs(cos)), (h * 0.5 - inset) / Math.max(0.001, Math.abs(sin)));
	ctx.save();
	ctx.translate(w * 0.5 + cos * reach, h * 0.5 + sin * reach);
	ctx.rotate(ang);
	ctx.fillStyle = "rgba(12, 8, 10, 0.72)";
	ctx.beginPath();
	ctx.arc(-1, 0, 13, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "rgba(255, 58, 58, 0.96)";
	ctx.strokeStyle = "rgba(255, 236, 220, 0.85)";
	ctx.lineWidth = 1.4;
	ctx.beginPath();
	ctx.moveTo(12, 0);
	ctx.lineTo(-8, 7);
	ctx.lineTo(-4.5, 0);
	ctx.lineTo(-8, -7);
	ctx.closePath();
	ctx.fill();
	ctx.stroke();
	ctx.restore();
}
var lampDiscs = new Map();
function lampDisc(rgb) {
	if (typeof document === "undefined") return null;
	const key = rgb[0] + "," + rgb[1] + "," + rgb[2];
	const hit = lampDiscs.get(key);
	if (hit) return hit;
	const cnv = document.createElement("canvas");
	cnv.width = 96;
	cnv.height = 96;
	const g = cnv.getContext("2d");
	if (!g) return null;
	const grd = g.createRadialGradient(48, 48, 1, 48, 48, 48);
	grd.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.55)`);
	grd.addColorStop(0.35, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.18)`);
	grd.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
	g.fillStyle = grd;
	g.beginPath();
	g.arc(48, 48, 48, 0, Math.PI * 2);
	g.fill();
	lampDiscs.set(key, cnv);
	return cnv;
}
export function renderLand(ctx, w, h, land) {
	ensureProps(land);
	ensureFolks(land);
	const kit = Math.max(0, land.kit | 0);
	ensureCiv(kit);
	const { cols, rows } = metrics(land.zone);
	const cam = cameraOf(land, w, h);
	const { aw, ah, charPx, scale, viewW, viewH, camX, camY } = cam;
	const heroY = cam.heroY;
	const see = (x0, y0, x1, y1) => x1 >= camX && x0 <= camX + viewW && y1 >= camY && y0 <= camY + viewH;
	const sky = skyLook(land.clock);
	const indoor = land.zone === "house" || land.zone === "hall" || land.zone === "arena" || land.zone === "lab" || land.zone === "bridge" || land.zone === "depot" || land.zone === "maze" || land.zone === "vault" || land.zone === "ark";
	ctx.clearRect(0, 0, w, h);
	ctx.fillStyle = "#000";
	ctx.fillRect(0, 0, w, h);
	ctx.save();
	let shakeX = 0;
	let shakeY = 0;
	if (land.dropping && land.dropT >= DROP_FALL && land.dropT < DROP_END) {
		const t = land.dropT - DROP_FALL;
		const mag = (1 - t / 3) * 8;
		shakeX = Math.sin(t * 46) * mag;
		shakeY = Math.cos(t * 33) * mag * .65;
	} else if (land.quake > 0 || (land.podQuake || 0) > 0) {
		const mag = Math.max(land.quake || 0, (land.podQuake || 0) * 0.85) * 9;
		shakeX = Math.sin((land.clock || 0) * 52) * mag;
		shakeY = Math.cos((land.clock || 0) * 37) * mag * .6;
	} else if ((land.arkStorm || 0) > 0 || (land.arkFlash || 0) > 0) {
		const pulse = 0.62 + 0.38 * Math.abs(Math.sin((land.clock || 0) * 11));
		const mag = ((land.arkFlash || 0) > 0 ? 12 : 7.5) * pulse;
		shakeX = Math.sin((land.clock || 0) * 74) * mag;
		shakeY = Math.cos((land.clock || 0) * 51) * mag * 0.72;
	} else if (land.powering) {
		const mag = (1.6 + (land.energy || 0) * 3.2) * 0.5;
		shakeX = Math.sin((land.clock || 0) * 38) * mag;
		shakeY = Math.cos((land.clock || 0) * 27) * mag * .7;
	}
	if ((land.jolt || 0) > 0) {
		const mag = land.jolt * 6.5;
		shakeX += Math.sin((land.clock || 0) * 86) * mag;
		shakeY += Math.cos((land.clock || 0) * 63) * mag * 0.65;
	}
	ctx.translate(-camX * scale + shakeX, -camY * scale + shakeY);
	ctx.scale(scale, scale);
	ctx.imageSmoothingEnabled = true;
	ctx.imageSmoothingQuality = "medium";
	const ground = paintGround(kit, land.zone);
	if (ground) {
		if (land.zone === "station") ctx.drawImage(ground, 0, 0, aw, ah);
		else ctx.drawImage(ground, 0, 0);
	}
	drawHorizonSky(ctx, land, aw, ah);
	const coat = weatherCoat(land);
	if (coat) ctx.drawImage(coat, 0, 0);
	drawGroundFx(ctx, aw, ah);
	drawPadArkLight(ctx, land);
	drawTempleDoor(ctx, land);
	ctx.imageSmoothingEnabled = false;
	const tall = (TALL[kit] ?? 1) * charPx;
	const placed = [];
	for (const p of props) {
		const goneProp = propGone(p);
		p.lived = houseLived(land, p);
		const raw = goneProp ? null : propArt(kit, p);
		const live = ready(raw) ? raw : null;
		const crafted = live && (p.kind === "station" || p.kind === "rocket") && String(live.src || "").indexOf("/craft/") >= 0;
		const exotic = (p.kind === "rocket" && p.ship) || p.kind === "titan";
		const shaded = live && !crafted && !exotic && (p.kind === "station" || p.kind === "fuel" || p.kind === "silo" || p.kind === "rocket" || p.kind === "launch") ? kitShade(live, kit) : live;
		const shown = goneProp ? rubbleImg(kit, p) : shaded;
		const size = p.kind === "launch" ? propSize(p, null) : shown && ready(shown) ? goneProp ? rubbleSize(p, shown) : propSize(p, shown) : {
			dw: p.cw * TILE,
			dh: p.tall * TILE
		};
		const at = propFoot(p);
		placed.push({
			p,
			cx: at.cx,
			foot: at.foot,
			dw: size.dw,
			dh: size.dh,
			img: shown,
			rubble: goneProp
		});
	}
	for (const item of placed) {
		if (item.rubble) continue;
		if (item.p.layer !== "ground" || item.p.kind === "fence" || item.p.kind === "bridge" || item.p.kind === "tree") continue;
		if (!see(item.cx - item.dw * .5, item.foot - item.dh, item.cx + item.dw * .5, item.foot + 6)) continue;
		if (item.p.kind === "launch") {
			drawLaunchPad(ctx, item.cx, item.foot, item.dw, item.dh);
			continue;
		}
		if (item.img) stamp(ctx, item.img, item.cx, item.foot, item.dw, item.dh, false);
		else {
			ctx.fillStyle = "rgba(120,124,132,0.9)";
			ctx.fillRect(item.p.c * TILE, item.p.r * TILE, item.p.cw * TILE, item.p.ch * TILE);
		}
	}
	drawSpireShadows(ctx, placed, see);
	drawHealRings(ctx, placed, land, see);
	if (land.war) drawPods(ctx, land, aw, ah);
	const drawFolk = (folk) => {
		if (folk.sealed) return;
		if (folk.hp <= 0 && !(folk.id === "ark-thief" && (land.arkFlash || 0) > 0)) return;
		castShade = spireShade(folk.x * cols, folk.y * rows);
		const mind = (kit === 2 || kit === 5) && !peopleSprite(kit, 0, "m");
		const casting = folk.cast === "yellow" || folk.cast === "blue" || folk.cast === "twin";
		const attacking = folk.atk > .05;
		const fx = folk.x * aw;
		const feet = folk.y * ah;
		let fy = folk.ride ? feet - tall * .5 : feet;
		if (folk.role === "master" && (folk.gear === "fly" || folk.gear === "hover")) fy -= charPx * .3 + Math.sin((land.clock || 0) * 7) * charPx * .05;
		ctx.beginPath();
		ctx.ellipse(fx, feet + 1, charPx * .22, charPx * .07, 0, 0, Math.PI * 2);
		ctx.fillStyle = "rgba(0,0,0,0.35)";
		ctx.fill();
		const flash = folk.hurt > .04 && Math.floor(folk.hurt / .09) % 2 === 0;
		if (folk.child) {
			const pose = onePose({
				dropping: false,
				dropT: 0,
				charging: false,
				firing: folk.firing,
				fireBeam: folk.art === "fire" && folk.firing > 0,
				iceBeam: folk.art === "ice" && folk.firing > 0,
				pushTap: folk.art === "push" && folk.firing > 0,
				shot: folk.shot || 0,
				jab: folk.jab,
				fist: 1,
				guard: 0,
				kick: folk.kick || 0,
				face: folk.face,
				side: folk.side || 1,
				step: Math.floor((folk.step || 0) * 8) % 4,
				walkAnim: folk.gait ? folk.step : 0,
				med: 0,
				posing: false,
				art: folk.art || "push",
				pose: folk.pose === "hover" || folk.gear === "hover" ? "hover" : "walk",
				gear: folk.gear === "fly" ? "fly" : "walk"
			});
			const aloft = folk.pose === "hover" || folk.gear === "fly" || folk.gear === "hover";
			const bob = aloft ? Math.sin((land.clock || 0) * 7) * charPx * 0.05 : 0;
			const lift = aloft ? charPx * 0.2 + bob : 0;
			const tinted = pose.img ? tintOne(pose.img, land.place) : null;
			const height = charPx * (pose.mul || 1) * 1.26 * 0.6;
			const bodyW = spanOf(tinted, height);
			if (pose.beam && bodyW > 0) folkBeam(ctx, folk, fx, fy - lift, height, bodyW, aw);
			paint(ctx, tinted, fx, fy - lift, height, pose.flip, flash);
			return;
		}
		if (folk.role === "master" && folk.god) {
			const sprite = godSprite(folk.god) || civOf(kit, 0);
			const aloft = folk.gear === "fly" || folk.gear === "hover";
			const bob = aloft ? Math.sin((land.clock || 0) * 7) * charPx * .05 : 0;
			const lunge = folk.jab > .04 ? (folk.face === 1 ? -1 : folk.face === 2 ? 1 : 0) * charPx * .04 : 0;
			const height = tall * (folk.scale || 1);
			const bodyW = paint(ctx, aloft ? sprite : gaitFrame(sprite, folk), fx + lunge, fy - bob, height, folk.face === 1, flash);
			if (folk.firing > 0 && bodyW > 0) folkBeam(ctx, folk, fx + lunge, fy - bob, height, bodyW, aw);
			return;
		}
		if (folk.role === "god") {
			const sprite = godSprite(folk.god) || civOf(kit, 0);
			const aloft = folk.gear === "fly" || folk.gear === "hover";
			const bob = aloft ? Math.sin((land.clock || 0) * 7) * charPx * .05 : 0;
			const lunge = folk.jab > .04 ? (folk.face === 1 ? -1 : folk.face === 2 ? 1 : 0) * charPx * .04 : 0;
			const height = tall * (folk.scale || 1);
			const bodyW = paint(ctx, aloft ? sprite : gaitFrame(sprite, folk), fx + lunge, fy - bob, height, folk.face === 1, flash);
			if ((folk.art === "ki" || folk.art === "ice" || folk.art === "push") && folk.firing > 0 && bodyW > 0) folkBeam(ctx, folk, fx, fy - bob, height, bodyW, aw);
			if (folk.title && (folk.camp === "siege" || folk.camp === "defend")) {
				ctx.save();
				ctx.font = `600 ${Math.round(charPx * .16)}px sans-serif`;
				ctx.textAlign = "center";
				ctx.lineWidth = 3;
				ctx.strokeStyle = "rgba(0,0,0,0.8)";
				ctx.fillStyle = folk.camp === "siege" ? "#f0a050" : "#e8c872";
				const label = folk.camp === "siege" ? folk.title : folk.title;
				ctx.strokeText(label, fx, fy - height - charPx * .08);
				ctx.fillText(label, fx, fy - height - charPx * .08);
				ctx.restore();
			}
			return;
		}
		if (folk.camp === "vant") {
			const posed = vantSprite(folk);
			const height = tall * (folk.scale || 1);
			const bodyW = paint(ctx, gaitFrame(posed.img, folk), fx, fy, height, posed.flip, flash);
			if (folk.cast) drawHood(ctx, fx, fy, height, folk.face);
			drawArm(ctx, folk, fx, fy, height);
			if ((folk.cast === "blue" || folk.art === "push" || folk.role === "master" || folk.pupil) && folk.firing > 0 && bodyW > 0) folkBeam(ctx, folk, fx, fy, height, bodyW, aw);
			if (folk.boss) {
				ctx.save();
				ctx.font = `bold ${Math.round(charPx * .2)}px sans-serif`;
				ctx.textAlign = "center";
				ctx.lineWidth = 3;
				ctx.strokeStyle = "rgba(0,0,0,0.85)";
				ctx.fillStyle = "#ff5a5a";
				ctx.strokeText("MARSHAL", fx, fy - height - charPx * .06);
				ctx.fillText("MARSHAL", fx, fy - height - charPx * .06);
				ctx.restore();
			}
			return;
		}
		if (folk.role === "monk" && folk.pose === "kneel") {
			const knelt = monkKneel(kit, folk);
			if (knelt) {
				paint(ctx, knelt, fx, fy, tall * (folk.scale || 1), false, flash);
				return;
			}
		}
		if (folk.role === "greeter") {
			const held = basketImg(kit, folk);
			const born = peopleSprite(kit, 0, "f");
			const kin = kinImg(kit, "folk", 0, "f");
			const sprite = held || (born ? wear(born) : null) || (kin && kin.img) || civOf(kit, 0);
			paint(ctx, sprite, fx, fy, tall * (folk.scale || 1), false, flash);
			return;
		}
		if (folk.beast) {
			const sprite = beastImg(kit, folk.beast, folk.face);
			const height = tall * (folk.scale || .8);
			const stepping = gaitFrame(sprite, folk);
			if (stepping) paint(ctx, stepping, fx, fy, height, folk.face === 1, flash);
			else {
				ctx.fillStyle = folk.beast === "prowl" ? "#6a3040" : "#c4a574";
				ctx.beginPath();
				ctx.ellipse(fx, fy - height * .35, height * .28, height * .22, 0, 0, Math.PI * 2);
				ctx.fill();
			}
			return;
		}
		if (folk.cast !== "twin" && kinOn(kit, folk.id)) {
			const up = folk.ai === "fight" || folk.firing > 0 || folk.ball > 0;
			const sleep = folk.pose === "sleep" && !up;
			const face = sleep ? (folk.face === 2 ? 2 : 1) : folk.pose === "sit" && !up ? 0 : folk.face;
			const kin = kinImg(kit, folk.role, face, folk.gender);
			if (!kin) return;
			let height = tall * (folk.scale || 1);
			if (sleep) {
				ctx.save();
				ctx.translate(fx, fy - charPx * .05);
				ctx.rotate(folk.face === 2 ? Math.PI / 2 : -Math.PI / 2);
				paint(ctx, kin.img, 0, charPx * .12, height * .62, false, flash);
				ctx.restore();
				return;
			}
			if (folk.pose === "sit" && !up) height *= .82;
			const bodyW = paint(ctx, gaitFrame(kin.img, folk), fx, fy, height, kin.flip, flash);
			drawArm(ctx, folk, fx, fy, height);
			if ((folk.cast === "blue" || folk.art === "push" || folk.role === "master" || folk.pupil) && folk.firing > 0 && bodyW > 0) folkBeam(ctx, folk, fx, fy, height, bodyW, aw);
			return;
		}
		if (folk.role === "farmer") {
			const born = peopleSprite(kit, folk.face, folk.gender);
			const sprite = gaitFrame(wear(born) || farmerImg(kit, folk.face) || civOf(kit, folk.face), folk);
			paint(ctx, sprite, fx, fy, tall * (folk.scale || 1), !!(born && born.flip), flash);
			return;
		}
		if (folk.role === "general") {
			const own = crewImg(kit, "general", folk.face);
			const born = peopleSprite(kit, folk.face, folk.gender);
			const sprite = ready(own) ? own : wear(born) || civOf(kit, folk.face);
			const flip = !ready(own) ? !!(born && born.flip) : folk.face === 1;
			paint(ctx, gaitFrame(sprite, folk), fx, fy, tall * (folk.scale || 1), flip, flash);
			return;
		}
		if (folk.role === "commander" || folk.role === "astronaut" || folk.role === "chief") {
			const sprite = crewImg(kit, folk.role, folk.face);
			const frame = folk.gait ? strideOf(sprite, folk.step) : sprite;
			const flip = folk.face === 1 && (!sprite || sprite.crewDir !== "down");
			paint(ctx, ready(frame) ? frame : sprite, fx, fy, tall * (folk.scale || 1), flip, flash);
			return;
		}
		if (folk.cast === "twin") {
			const pose = onePose({
				dropping: false,
				dropT: 0,
				charging: false,
				firing: folk.firing,
				shot: folk.shot,
				jab: folk.jab,
				fist: folk.fist,
				guard: folk.guard,
				face: folk.face,
				side: folk.side || 1,
				step: Math.floor(folk.step * 8) % 4,
				walkAnim: folk.gait ? folk.step : 0,
				med: 0,
				posing: false
			});
			const tinted = pose.img ? tintOne(pose.img, land.place) : null;
			const height = charPx * (pose.mul || 1);
			const bodyW = spanOf(tinted, height);
			if (pose.beam && bodyW > 0) folkBeam(ctx, folk, fx, fy, height, bodyW, aw);
			paint(ctx, tinted, fx, fy, height, pose.flip, flash);
			return;
		}
		const facing = roleImg(kit, folk.era, folk.role, folk.face);
		const up = folk.ai === "fight" || folk.firing > 0 || folk.ball > 0;
		if (folk.pose === "sleep" && !up) {
			const born = peopleSprite(kit, folk.face === 2 ? 2 : 1, folk.gender);
			const sleepImg = wear(born) || roleImg(kit, folk.era, folk.role, folk.face === 2 ? 2 : 1) || civOf(kit, 1);
			ctx.save();
			ctx.translate(fx, fy - charPx * .05);
			ctx.rotate(folk.face === 2 ? Math.PI / 2 : -Math.PI / 2);
			paint(ctx, sleepImg, 0, charPx * .12, tall * folk.scale * .62, false, flash);
			ctx.restore();
			return;
		}
		let sprite = null;
		let flip = false;
		let height = tall * folk.scale;
		const seated = folk.pose === "sit" && !up;
		const born = peopleSprite(kit, seated ? 0 : folk.face, folk.gender);
		if (born) {
			sprite = wear(born);
			flip = born.flip;
			if (seated) height *= .82;
		} else if (attacking && !casting && mind && ready(civPush[kit])) {
			sprite = civPush[kit];
			flip = folk.face === 1;
		} else if (attacking && !casting && !facing && ready(civMelee[kit])) {
			sprite = civMelee[kit];
			flip = folk.face === 1;
		} else if (facing || folk.role === "elder" || folk.role === "monk" || folk.role === "white" || folk.role === "scientist") {
			sprite = (seated ? roleImg(kit, folk.era, folk.role, 0) : facing) || civOf(kit, seated ? 0 : folk.face);
			flip = folk.face === 1 && sprite === civOf(kit, 1);
			if (seated) height *= .82;
		} else {
			sprite = civOf(kit, seated ? 0 : folk.face);
			flip = folk.face === 1;
			if (seated) height *= .82;
		}
		const bodyW = paint(ctx, gaitFrame(sprite, folk), fx, fy, height, flip, flash);
		drawArm(ctx, folk, fx, fy, height);
		if ((folk.cast === "blue" || folk.art === "push" || folk.role === "master" || folk.pupil) && folk.firing > 0 && bodyW > 0) folkBeam(ctx, folk, fx, fy, height, bodyW, aw);
	};
	const drawHero = () => {
		if (land.dropping && land.dropWait) return;
		castShade = spireShade(land.x * cols, land.y * rows);
		const feetX = land.x * aw;
		const feetY = heroY * ah;
		const hurt = land.ouchT > .04 && Math.floor(land.ouchT / .09) % 2 === 0;
		const pose = onePose(land);
		const height = charPx * pose.mul * 1.26;
		const lift = oneLift(land, charPx);
		const hovering = land.pose === "hover" || land.boltArmed || land.boltFlurry;
		ctx.beginPath();
		ctx.ellipse(feetX, feetY + 2, charPx * (hovering ? .2 : .28), charPx * .08, 0, 0, Math.PI * 2);
		ctx.fillStyle = hovering ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.45)";
		ctx.fill();
		const tremor = land.powering && land.powerStill ? 1 : 0;
		const ox = tremor * Math.sin((land.clock || 0) * 23) * 1.4;
		const oy = tremor * Math.cos((land.clock || 0) * 19) * .8;
		const hx = feetX + ox;
		const hy = feetY + oy;
		const bodyW = spanOf(pose.img, height);
		drawWake(ctx, land, aw, ah, height);
		drawSonicCone(ctx, land, aw, ah, height, viewH);
		if (land.powering && land.powerStill) {
			const under = footGround(land.zone, land.x, land.y, land.kit | 0);
			drawAura(ctx, hx, hy - lift - height * .46, height, land.clock || 0, land.energy || 0);
			drawChargeRocks(ctx, hx, hy - lift - height * .4, height, land.clock || 0, land.energy || 0, false, land.kit, land.zone, under);
		}
		if (land.boom > 0) drawBoom(ctx, hx, hy - lift - height * .48, land.face, height, 1 - land.boom / .4);
		const castShots = () => {
			if (pose.beam && bodyW > 0 && (land.art || "ki") !== "fire") {
				const ang = heading(land.face);
				const [bx, by] = fireHand(pose.img, land.face, hx, hy - lift, bodyW, height, pose.flip);
				drawKame(ctx, bx, by, ang, land.beamLen * aw, charPx * .42, land.beamTravel);
			}
			if ((land.art || "") === "lightning" && land.firing > 0 && bodyW > 0) {
				const shot = heroBoltOrigins(land, hx, hy, charPx);
				const fade = Math.max(0, Math.min(1, land.firing / (land.boltFlurry ? 0.8 : 0.36)));
				const len = Math.max(height * 2.1, (land.beamLen || 0) * aw);
				if (land.boltFlurry) drawBoltFlurry(ctx, shot.hands, shot.ang, len, Math.max(6, height * 0.16), fade, land.swing || 1, land.clock || 0);
				else drawBolt(ctx, shot.hands[0][0], shot.hands[0][1], shot.ang, len, Math.max(6, height * 0.2), fade, land.swing || 1);
			}
			if ((land.art || "") === "fire" && land.firing > 0 && land.fireBeam && bodyW > 0) {
				const ang = heading(land.face);
				const [bx, by] = fireHand(pose.img, land.face, hx, hy - lift, bodyW, height, pose.flip);
				const shaped = beamShape(land, aw);
				drawFlame(ctx, bx, by, ang, shaped.reach, shaped.girth, land.clock || 0);
			}
			if ((land.art || "") === "ice" && land.firing > 0 && land.iceBeam && bodyW > 0) {
				const ang = heading(land.face);
				const [bx, by] = iceHand(pose.img, land.face, hx, hy - lift, bodyW, height, pose.flip);
				const shaped = beamShape(land, aw);
				drawIce(ctx, bx, by, ang, shaped.reach, shaped.girth, land.beamTravel);
			}
			if ((land.art || "ki") === "push" && land.firing > 0) {
				let px = hx;
				let py = hy - lift - height * .46;
				if (bodyW > 0) {
					const [bx, by] = fireHand(pose.img, land.face, hx, hy - lift, bodyW, height, pose.flip);
					px = bx;
					py = by;
				}
				drawPush(ctx, px, py, land.face, height, land.beamLen * aw, land.beamTravel, !!land.pushTap);
			}
		};
		if (land.face === 3) castShots();
		paint(ctx, pose.img, hx, hy - lift, height, pose.flip, hurt);
		if (land.levelUp) drawLevelUp(ctx, hx, hy - lift, height, land);
		if (land.flightGlow) drawFlightRadiance(ctx, land.flightGlow, hx, hy - lift - height * 0.46, height, land.clock || 0);
		if ((land.art || "") === "lightning" && land.boltArmed) drawBodyArc(ctx, hx, hy - lift - height * 0.46, land.clock || 0, height);
		if (land.face !== 3) castShots();
		if (land.powering && land.powerStill) drawChargeRocks(ctx, hx, hy - lift - height * .4, height, land.clock || 0, land.energy || 0, true, land.kit, land.zone, footGround(land.zone, land.x, land.y, land.kit | 0));
	};
	const layers = [];
	for (const item of placed) {
		if (item.p.layer === "ground") continue;
		if (!see(item.cx - item.dw * .5, item.foot - item.dh, item.cx + item.dw * .5, item.foot + TILE * .4)) continue;
		layers.push({
			y: propSort(land.zone, item.p),
			draw: () => {
				if (item.p.kind === "fence" || item.p.kind === "bridge" || item.p.kind === "tree") return;
				if (item.rubble) {
					if (item.img) stamp(ctx, item.img, item.cx, item.foot, item.dw, item.dh, false);
					else {
						ctx.fillStyle = "rgba(42,44,48,0.92)";
						ctx.fillRect(item.cx - item.dw / 2, item.foot - item.dh * .55, item.dw, item.dh * .55);
					}
					if ((item.p.burn || 0) > 0) {
						const n = Math.max(2, Math.min(6, Math.round((item.dw * item.dh) / (TILE * TILE))));
						drawBurn(ctx, item.cx, item.foot, item.dw, item.dh * .7, n, land.clock || 0, kinHash(item.p.id));
					}
					return;
				}
				if (item.p.taken) return;
				if (item.img) {
					if (guideArchOn(land, item.p)) drawArchGlow(ctx, item.img, item.cx, item.foot, item.dw, item.dh, land.clock || 0);
					const sign = item.p.kind === "sign";
					if (sign) {
						ctx.save();
						ctx.imageSmoothingEnabled = true;
						ctx.imageSmoothingQuality = "high";
					}
					if (item.p.kind === "lamp" && lightsOut(land)) stampDim(ctx, item.img, item.cx, item.foot, item.dw, item.dh);
					else stamp(ctx, item.img, item.cx, item.foot, item.dw, item.dh, false);
					if (sign) ctx.restore();
					if (lootable(item.p.kind)) lootRing(ctx, item.cx, item.foot - item.dh * 0.45, Math.max(12, item.dw * 0.42), Math.max(12, item.dh * 0.38), land.clock || 0);
				} else if (String(item.p.kind).indexOf("crop-") === 0) {
					paintCrop(ctx, kit, item);
					if (!item.p.taken && lootable(item.p.kind)) lootRing(ctx, item.cx, item.foot - item.dh * 0.45, Math.max(12, item.dw * 0.42), Math.max(12, item.dh * 0.38), land.clock || 0);
				} else if (lootAmount(item.p.kind)) drawLoot(ctx, item, land.clock || 0);
				if (!item.rubble && skyWeather(land) === "snow" && !snowMelted(land, item.p)) {
					if (ROOF[item.p.kind]) snowCap(ctx, item);
					else if (item.p.kind === "spire" || item.p.kind === "lamp" || item.p.kind === "sign") snowCapLite(ctx, item);
				}
				if ((item.p.burn || 0) > 0) {
					const n = Math.max(2, Math.min(8, Math.round((item.dw * item.dh) / (TILE * TILE) * 1.1)));
					drawBurn(ctx, item.cx, item.foot, item.dw, item.dh, n, land.clock || 0, kinHash(item.p.id));
				}
			}
		});
	}
	for (const folk of folks) {
		const fx = folk.x * aw;
		const feet = folk.y * ah;
		const reach = tall * Math.max(1.35, folk.scale || 1) + charPx;
		if (!see(fx - reach, feet - reach, fx + reach, feet + charPx * .25)) continue;
		layers.push({
		y: folk.y + (folk.ride ? .004 : folk.pose === "sleep" ? .12 : .001),
		draw: () => {
			const bow = folk.pose === "bow" && folk.hp > 0;
			if (bow) {
				const ax = folk.x * aw;
				const ay = folk.y * ah;
				ctx.save();
				ctx.translate(ax, ay);
				ctx.rotate(folk.face === 1 ? 0.62 : -0.62);
				ctx.scale(1, 0.88);
				ctx.translate(-ax, -ay);
			}
			drawFolk(folk);
			if (bow) ctx.restore();
			if (folk.role === "master" && folk.hp > 0) {
				const mx = folk.x * aw;
				const my = folk.y * ah;
				const mh = tall * (folk.scale || 1);
				const lift = folk.gear === "fly" || folk.gear === "hover" ? charPx * .34 : 0;
				ctx.save();
				ctx.font = `600 ${Math.round(charPx * .16)}px sans-serif`;
				ctx.textAlign = "center";
				ctx.lineWidth = 3;
				ctx.strokeStyle = "rgba(0,0,0,0.8)";
				ctx.fillStyle = "#e8c56a";
				const label = folk.title || "Master";
				ctx.strokeText(label, mx, my - mh - lift - charPx * .1);
				ctx.fillText(label, mx, my - mh - lift - charPx * .1);
				ctx.restore();
			}
			if ((folk.burn || 0) > 0 && folk.hp > 0) {
				const fx = folk.x * aw;
				const feet = folk.y * ah;
				const fy = folk.ride ? feet - tall * .5 : feet;
				const h = tall * (folk.scale || 1);
				const stacks = Math.max(1, Math.round((folk.burnDps || 4) / 4));
				const n = Math.min(6, 2 + (stacks - 1));
				drawBurn(ctx, fx, fy, h * .7, h, n, land.clock || 0, kinHash(folk.id));
			}
			if ((folk.freeze || 0) > 0 && folk.hp > 0) {
				const fx = folk.x * aw;
				const feet = folk.y * ah;
				const h = (folk.cast === "twin" ? charPx : tall * (folk.scale || 1)) * (folk.ride ? .8 : 1);
				drawIceBlock(ctx, fx, feet, h);
			}
		}
	});
	}
	layers.push({
		y: heroY + .001,
		draw: drawHero
	});
	if (land.ball > 0) layers.push({
		y: land.face === 3 ? Math.min(land.by, land.y - 0.02) : land.face === 0 ? Math.max(land.by, land.y + 0.004) : land.by,
		draw: () => {
			if (land.ballKind === "ice") drawIcicle(ctx, land.bx * aw, land.by * ah, charPx * .1, Math.atan2(land.bvy || 0, land.bvx || 0));
			else drawOrb(ctx, land.bx * aw, land.by * ah, charPx * .16, land.ballKind);
		}
	});
	for (const orb of land.orbs || []) {
		if (!(orb.life > 0)) continue;
		layers.push({
			y: orb.y,
			draw: () => {
				if (orb.kind === "ice") drawIcicle(ctx, orb.x * aw, orb.y * ah, charPx * .1, Math.atan2(orb.vy || 0, orb.vx || 0));
				else drawOrb(ctx, orb.x * aw, orb.y * ah, charPx * .16, orb.kind);
			}
		});
	}
	for (const folk of folks) if (folk.ball > 0) {
		const bx = folk.bx * aw;
		const by = folk.by * ah;
		if (!see(bx - 72, by - 72, bx + 72, by + 72)) continue;
		layers.push({
		y: folk.by,
		draw: () => {
			const r = (folk.cast === "twin" ? charPx : tall * (folk.scale || 1)) * .12;
			if (folk.arm === "plasma") drawPlasma(ctx, folk.bx * aw, folk.by * ah, r, Math.atan2(folk.bvy || 0, folk.bvx || 1));
			else if (folk.ballKind === "ice") drawIcicle(ctx, folk.bx * aw, folk.by * ah, r * .7, Math.atan2(folk.bvy || 0, folk.bvx || 0));
			else if (folk.ballKind === "fire" || folk.art === "fire") drawOrb(ctx, folk.bx * aw, folk.by * ah, r, "fire");
			else drawOrb(ctx, folk.bx * aw, folk.by * ah, r);
		}
	});
	}
	const doorSpoil = spoilDoor(land);
	for (const drop of spoils) {
		if (drop.place !== land.place || drop.zone !== land.zone || (drop.door | 0) !== doorSpoil) continue;
		const sx = drop.x * aw;
		const sy = drop.y * ah;
		if (!see(sx - 40, sy - 56, sx + 40, sy + 14)) continue;
		layers.push({
			y: drop.y,
			draw: () => drawSpoil(ctx, sx, sy, drop, land.clock || 0)
		});
	}
	layers.sort((a, b) => a.y - b.y);
	for (const layer of layers) layer.draw();
	castShade = 0;
	if (land.shock > 0) drawShock(ctx, land.x * aw, heroY * ah, land.shock, land.art || "push");
	const night = (indoor ? sky.dark * .62 : sky.dark);
	if (night > 0.004) {
		ctx.fillStyle = `rgba(6, 10, 28, ${night})`;
		ctx.fillRect(camX - 28, camY - 28, viewW + 56, viewH + 56);
	}
	drawFallingPods(ctx, land, aw, ah);
	drawSpireAura(ctx, placed, land, cols, rows, see);
	lightFire(ctx, land, aw, ah, charPx, heroY);
	drawMark(ctx, land, tall);
	if (indoor && night > 0.02 && !lightsOut(land)) {
		const lamp = ctx.createRadialGradient(aw / 2, ah * .42, TILE, aw / 2, ah * .42, aw * .48);
		lamp.addColorStop(0, `rgba(255, 206, 130, ${0.28 * Math.min(1, sky.glow)})`);
		lamp.addColorStop(1, "rgba(255, 206, 130, 0)");
		ctx.fillStyle = lamp;
		ctx.fillRect(camX - 28, camY - 28, viewW + 56, viewH + 56);
	}
	const lampGlow = [
		[255, 196, 110],
		[255, 186, 120],
		[196, 170, 255],
		[120, 230, 140],
		[186, 220, 255],
		[255, 176, 64],
		[150, 220, 255],
		[80, 190, 255],
		[255, 120, 60]
	][kit] || [255, 196, 110];
	if (sky.glow > 0.03) {
		ctx.save();
		ctx.globalCompositeOperation = "lighter";
		for (const item of placed) {
			if ((item.p.kind !== "lamp" && item.p.kind !== "hearth") || item.rubble) continue;
			if (item.p.kind === "lamp" && lightsOut(land)) continue;
			const pulse = .86 + .14 * Math.sin(land.clock * 2.1 + item.p.c * 1.7 + item.p.r);
			const reach = TILE * (2.15 + pulse * .45);
			const hx = item.cx;
			const hy = item.foot - item.dh * .78;
			if (!see(hx - reach, hy - reach, hx + reach, hy + reach)) continue;
			const a = sky.glow * pulse;
			const disc = lampDisc(lampGlow);
			if (!disc) continue;
			ctx.globalAlpha = a;
			ctx.drawImage(disc, hx - reach, hy - reach, reach * 2, reach * 2);
		}
		ctx.restore();
		for (const item of placed) {
			if ((item.p.kind !== "lamp" && item.p.kind !== "hearth") || item.rubble || !item.img) continue;
			if (item.p.kind === "lamp" && lightsOut(land)) continue;
			if (!see(item.cx - item.dw, item.foot - item.dh, item.cx + item.dw, item.foot + 8)) continue;
			stamp(ctx, item.img, item.cx, item.foot, item.dw, item.dh, false);
		}
	}
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	for (const item of placed) {
		if (item.p.kind !== "fire") continue;
		const pulse = .7 + .3 * Math.sin(land.clock * 7.4 + item.p.c);
		const hx = item.cx;
		const hy = item.foot - item.dh * .62;
		const reach = TILE * (1.05 + pulse * .4);
		if (!see(hx - reach, hy - reach, hx + reach, hy + reach)) continue;
		const a = (.4 + sky.glow * .75) * pulse;
		const glow = ctx.createRadialGradient(hx, hy, TILE * .04, hx, hy, reach);
		glow.addColorStop(0, `rgba(255, 210, 120, ${.7 * a})`);
		glow.addColorStop(.4, `rgba(255, 120, 40, ${.22 * a})`);
		glow.addColorStop(1, "rgba(255, 80, 20, 0)");
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.arc(hx, hy, reach, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
	if (night > 0.05) {
		for (const item of placed) {
			if (item.p.kind !== "fire" || !item.img) continue;
			if (!see(item.cx - item.dw, item.foot - item.dh, item.cx + item.dw, item.foot + 8)) continue;
			stamp(ctx, item.img, item.cx, item.foot, item.dw, item.dh, false);
		}
	}
	for (const item of placed) {
		if (!see(item.cx - item.dw * .5, item.foot - item.dh, item.cx + item.dw * .5, item.foot + 8)) continue;
		if (item.p.hurt > .02 && item.img && !item.rubble) stamp(ctx, item.img, item.cx, item.foot, item.dw, item.dh, true);
		if (!item.rubble && sky.glow > 0.08 && !indoor && (item.p.kind === "house" || item.p.kind === "hall" || item.p.kind === "arena" || item.p.kind === "lab")) {
			const spots = item.p.kind === "house" ? [
				[.34, .46],
				[.58, .4],
				[.46, .58]
			] : [[.4, .48], [.6, .44]];
			ctx.fillStyle = `rgba(255, 214, 120, ${0.95 * Math.min(1, sky.glow)})`;
			for (const [fx, fy] of spots) ctx.fillRect(item.cx - item.dw / 2 + fx * item.dw, item.foot - fy * item.dh, Math.max(3, item.dw * .045), Math.max(4, item.dh * .04));
		}
	}
	const pc = land.x * cols;
	const pr = land.y * rows;
	let nearSign = null;
	let nearD = 1.45;
	for (const item of placed) {
		if (!item.p.label || item.rubble) continue;
		const d = Math.hypot(pc - (item.p.c + item.p.cw / 2), pr - (item.p.r + item.p.ch / 2));
		if (d < nearD) {
			nearD = d;
			nearSign = item;
		}
	}
	if (nearSign) {
		const text = nearSign.p.label;
		ctx.font = `bold ${Math.round(charPx * .26)}px sans-serif`;
		ctx.textAlign = "center";
		const tw = Math.min(ctx.measureText(text).width, charPx * 6.4);
		const pad = charPx * .16;
		const bh = charPx * .48;
		const bx = nearSign.cx - tw / 2 - pad;
		const by = nearSign.foot - nearSign.dh - charPx * .62;
		ctx.fillStyle = "rgba(8,10,16,0.6)";
		ctx.fillRect(bx, by, tw + pad * 2, bh);
		ctx.strokeStyle = "rgba(232,197,106,0.7)";
		ctx.lineWidth = 2;
		ctx.strokeRect(bx, by, tw + pad * 2, bh);
		ctx.fillStyle = "#fff6e4";
		ctx.fillText(text, nearSign.cx, by + bh * .72, tw);
	}
	for (const folk of folks) {
		const fx = folk.x * aw;
		const fy = folk.y * ah;
		if (!see(fx - charPx * 4.2, fy - tall * 2.4, fx + charPx * 4.2, fy + charPx)) continue;
		const head = folk.cast === "twin" ? charPx : tall * folk.scale;
		if (folk.hp > 0 && withChild(land, folk)) {
			const bob = Math.sin((land.clock || 0) * 3.2 + folk.x * 6) * charPx * 0.04;
			const sy = fy - head - charPx * 0.28 + bob;
			ctx.save();
			ctx.globalCompositeOperation = "lighter";
			const glow = ctx.createRadialGradient(fx, sy, 1, fx, sy, charPx * 0.42);
			glow.addColorStop(0, "rgba(255, 236, 170, 0.85)");
			glow.addColorStop(1, "rgba(255, 196, 80, 0)");
			ctx.fillStyle = glow;
			ctx.beginPath();
			ctx.arc(fx, sy, charPx * 0.42, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
			drawYangStar(ctx, fx, sy, charPx * 0.46, land.clock || 0, 1);
		}
		if (folk.hp > 0 && folk.key) {
			const bob = Math.sin((land.clock || 0) * 3.2 + folk.x * 6) * charPx * 0.04;
			let sy = fy - head - charPx * 0.42 + bob;
			if (withChild(land, folk)) sy -= charPx * 0.46;
			drawYangStar(ctx, fx, sy, charPx * 0.32, land.clock || 0, 1);
		}
		if (folk.hp > 0 && folk.hp < folk.max) {
			const bw = charPx * .72;
			const bh = Math.max(3, charPx * .07);
			const by = fy - head - charPx * .16;
			ctx.fillStyle = "rgba(0,0,0,0.72)";
			ctx.fillRect(fx - bw / 2, by, bw, bh);
			ctx.fillStyle = "#e11d2e";
			ctx.fillRect(fx - bw / 2, by, bw * (folk.hp / folk.max), bh);
		}
		if (folk.hp > 0 && land.war && !land.warFlee && !folk.sealed) {
			const bob = Math.sin((land.clock || 0) * 5 + folk.x * 9) * charPx * 0.035;
			const top = fy - head - charPx * (folk.hp < folk.max ? 0.5 : 0.32) + bob;
			if (folk.boss && folk.camp === "vant") drawCrown(ctx, fx, top, charPx * 0.26, "#ff3a3a");
			else if (folk.camp === "vant") drawEnemyTri(ctx, fx, top, charPx * 0.15, "#ff3a3a");
			else if (folk.camp === "defend" && folk.role === "god") drawCrown(ctx, fx, top - charPx * 0.16, charPx * 0.28, "#3dff8a");
			else if (folk.role !== "god" && folk.camp !== "siege" && !folk.beast) drawAllyArrow(ctx, fx, top, charPx * 0.13, "#3dff8a");
		}
		if (folk.role === "god" && folk.hp > 0) {
			const label = String(folk.title || folk.god || "GOD").toUpperCase();
			const aloft = folk.gear === "fly" || folk.gear === "hover";
			const bob = aloft ? Math.sin((land.clock || 0) * 7) * charPx * .05 : 0;
			ctx.font = `bold ${Math.round(charPx * .22)}px sans-serif`;
			ctx.textAlign = "center";
			ctx.lineWidth = 3;
			ctx.strokeStyle = "rgba(0,0,0,0.88)";
			ctx.fillStyle = "#fff6e4";
			const gy = fy - bob - head - charPx * .22;
			ctx.strokeText(label, fx, gy);
			ctx.fillText(label, fx, gy);
		}
		if (folk.numT > 0) {
			const rise = (.7 - folk.numT) * charPx;
			ctx.font = `bold ${Math.round(charPx * .28)}px sans-serif`;
			ctx.textAlign = "center";
			ctx.lineWidth = 3;
			ctx.strokeStyle = "#1a0505";
			ctx.fillStyle = "#fff4d2";
			const ty = fy - head - charPx * .32 - rise;
			ctx.strokeText(String(folk.num), fx, ty);
			ctx.fillText(String(folk.num), fx, ty);
		}
		if (folk.sayT > 0 && folk.say && folk.hp > 0) {
			const scream = folk.say === "HOLY CRAP!";
			const picked = land.mark === folk.id;
			const named = folk.role === "god";
			const aloft = named && (folk.gear === "fly" || folk.gear === "hover");
			const bob = aloft ? Math.sin((land.clock || 0) * 7) * charPx * .05 : 0;
			ctx.font = `bold ${Math.round(charPx * (scream ? .4 : .26))}px sans-serif`;
			ctx.textAlign = "center";
			const maxW = charPx * (scream ? 8.2 : 4.8);
			const lines = scream ? [folk.say] : wrapSay(ctx, folk.say, maxW);
			let tw = 0;
			for (let i = 0; i < lines.length; i++) tw = Math.max(tw, Math.min(maxW, ctx.measureText(lines[i]).width));
			const pad = charPx * (scream ? .2 : .16);
			const lineH = charPx * (scream ? .5 : .32);
			const bh = lineH * lines.length + charPx * .1;
			const jx = scream ? Math.sin((land.clock || 0) * 46) * charPx * .045 : 0;
			const jy = scream ? Math.cos((land.clock || 0) * 37) * charPx * .03 : 0;
			const bx = fx - tw / 2 - pad + jx;
			const by = (picked && !scream
				? fy + Math.max(10, head * 0.06) + 24
				: named
					? fy - bob - head - charPx * .5 - bh
					: fy - head - charPx * (scream ? .96 : .72) - (lines.length - 1) * lineH) + jy;
			ctx.fillStyle = scream ? "rgba(42,8,8,0.82)" : "rgba(8,10,16,0.72)";
			ctx.fillRect(bx, by, tw + pad * 2, bh);
			ctx.strokeStyle = scream ? "rgba(255,214,64,0.95)" : "rgba(232,197,106,0.7)";
			ctx.lineWidth = scream ? 3 : 2;
			ctx.strokeRect(bx, by, tw + pad * 2, bh);
			ctx.fillStyle = scream ? "#ffe566" : "#fff6e4";
			for (let i = 0; i < lines.length; i++) ctx.fillText(lines[i], fx + jx, by + charPx * .28 + i * lineH, tw);
		}
	}
	drawArkStorm(ctx, land, aw, ah);
	drawWeatherAir(ctx, land, camX, camY, viewW, viewH);
	drawWrecks(ctx, land);
	drawHeliumBooms(ctx, land);
	ctx.restore();
	drawWarArrow(ctx, land, w, h, cam);
	if ((land.veil || 0) > .01) {
		ctx.fillStyle = `rgba(0,0,0,${Math.max(0, Math.min(1, land.veil))})`;
		ctx.fillRect(0, 0, w, h);
	}
	if (land.rite === "ring") {
		const height = charPx * 1.26 * scale;
		const feetX = (land.x * aw - camX) * scale + shakeX;
		const feetY = (heroY * ah - camY) * scale + shakeY;
		const fx = feetX;
		const fy = feetY - height * .92;
		const dur = 2.7;
		const u = 1 - (1 - Math.min(1, (land.riteT || 0) / dur)) ** 2;
		const far = Math.hypot(Math.max(fx, w - fx), Math.max(fy, h - fy)) + 12;
		const radius = far * (1 - u);
		if (radius > 0.6) {
			ctx.beginPath();
			ctx.arc(fx, fy, radius, 0, Math.PI * 2);
			ctx.strokeStyle = "rgba(255,255,255,0.94)";
			ctx.lineWidth = 1.35;
			ctx.stroke();
		}
	}
}

function hash(c, r) {
	const n = Math.sin(c * 127.1 + r * 311.7) * 43758.5453;
	return n - Math.floor(n);
}

function cover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number) {
  const ir = img.naturalWidth / img.naturalHeight;
  const cr = w / Math.max(1, h);
  let dw = w;
  let dh = h;
  let dx = 0;
  let dy = 0;
  if (ir > cr) {
    dw = h * ir;
    dx = (w - dw) / 2;
  } else {
    dh = w / ir;
    dy = (h - dh) / 2;
  }
  ctx.drawImage(img, dx, dy, dw, dh);
}

const BANK = ["#d7c091", "#e4c98a", "#c5c8d0", "#b7a06a", "#e7eef2", "#d9c07a", "#cbbba4", "#b7d5d8", "#c98462"];
const WILD_TINT = [
  [0, 0, 0],
  [0, 0, 0],
  [150, 156, 168],
  [70, 150, 78],
  [170, 210, 230],
  [196, 150, 70],
  [150, 140, 124],
  [70, 130, 190],
  [190, 70, 58],
];
function kitShade(img, kit) {
	if (!kit || !ready(img) || typeof document === "undefined") return img;
	const key = `${img.src}:shade:${kit}`;
	const hit = groundCache.get(key);
	if (hit) return hit;
	const cnv = document.createElement("canvas");
	cnv.width = img.naturalWidth;
	cnv.height = img.naturalHeight;
	const g = cnv.getContext("2d");
	if (!g) return img;
	g.drawImage(img, 0, 0);
	const tone = [[0, 0, 0], [70, 120, 220], [210, 220, 235], [50, 150, 70], [170, 210, 240], [210, 140, 40], [170, 150, 110], [30, 140, 180], [190, 50, 40]][kit] || [160, 160, 160];
	g.globalCompositeOperation = "source-atop";
	g.fillStyle = `rgba(${tone[0]},${tone[1]},${tone[2]},0.42)`;
	g.fillRect(0, 0, cnv.width, cnv.height);
	groundCache.set(key, cnv);
	return cnv;
}
function gradeWild(kit: number) {
	if (WILD_TINT[kit]) return WILD_TINT[kit];
	const h = ((peopleById(kit).hue % 360) + 360) % 360 / 60;
	const x = 1 - Math.abs(h % 2 - 1);
	const m = Math.round(255 * 0.35);
	const v = Math.round(255 * 0.72);
	const p = Math.round(m + (v - m) * x);
	const sector = Math.floor(h) % 6;
	if (sector === 0) return [v, p, m];
	if (sector === 1) return [p, v, m];
	if (sector === 2) return [m, v, p];
	if (sector === 3) return [m, p, v];
	if (sector === 4) return [p, m, v];
	return [v, m, p];
}
const WOODS = [
  [16, 48, 22],
  [18, 52, 24],
  [62, 66, 72],
  [12, 42, 22],
  [46, 58, 64],
  [52, 44, 18],
  [54, 48, 44],
  [14, 36, 52],
  [72, 32, 22],
];

const ROAD_LOOK = [
	{ base: "#c4a36a", lite: "#e6d2a4", dark: "#7a5a38", line: "#f4e6c4", bond: 32, course: 16 },
	{ base: "#2c3444", lite: "#4a5568", dark: "#141820", line: "#e2c56a", bond: 40, course: 14 },
	{ base: "#9aa2ac", lite: "#d5dbe2", dark: "#3c444e", line: "#f4f7fb", bond: 48, course: 24 },
	{ base: "#6d7b5c", lite: "#a7b596", dark: "#3a4634", line: "#d5e0c4", bond: 26, course: 14 },
	{ base: "#d7e6f0", lite: "#f7fbff", dark: "#7f9aaf", line: "#ffffff", bond: 46, course: 22 },
	{ base: "#c6a15a", lite: "#efd392", dark: "#6e4c24", line: "#fff1c8", bond: 34, course: 16 },
	{ base: "#c4956a", lite: "#e6c49a", dark: "#7a5332", line: "#f3e0c8", bond: 28, course: 14 },
	{ base: "#2f7f8c", lite: "#7ec8cc", dark: "#163e44", line: "#e7fffb", bond: 30, course: 16 },
	{ base: "#8a4034", lite: "#c46a56", dark: "#3a1814", line: "#f0c2b0", bond: 22, course: 12 }
];
const LANDING_LOOK = [
	{ kind: "pyramid", base: "#c4a36a", lite: "#ead8b0", dark: "#7a5430", line: "#f6e7c8", glow: "#e7a040" },
	{ kind: "pyramid", base: "#3a4458", lite: "#8b97ad", dark: "#1a2030", line: "#e2c56a", glow: "#6ec0ff" },
	{ kind: "pad", base: "#8e96a2", lite: "#d8dee6", dark: "#2e3540", line: "#f5f7fb", glow: "#8fd0ff" },
	{ kind: "pyramid", base: "#6e7c62", lite: "#c5d2b4", dark: "#31402e", line: "#e4ecd4", glow: "#d2e06a" },
	{ kind: "pad", base: "#d5e4ee", lite: "#f7fbff", dark: "#6e8ea6", line: "#ffffff", glow: "#bfe9ff" },
	{ kind: "pad", base: "#c6a15a", lite: "#f0d48a", dark: "#5c3e1c", line: "#fff1c4", glow: "#ffe08a" },
	{ kind: "pyramid", base: "#c4956a", lite: "#f0d2a8", dark: "#6e4528", line: "#f8e6cc", glow: "#e08a3c" },
	{ kind: "pad", base: "#3e8f9a", lite: "#b7e4e4", dark: "#163e44", line: "#f3fffd", glow: "#7dffef" },
	{ kind: "pyramid", base: "#8a4038", lite: "#d48974", dark: "#3a1816", line: "#f0c8bc", glow: "#ffb45a" }
];
function roadCell(zone, c, r, ch) {
	if (zone === "cave" || zone === "crystal" || zone === "stalag" || zone === "temple") return false;
	if (ch === "p") return true;
	const lr = Math.floor(r / Math.max(1, scaleOf(zone)));
	if (zone === "fields" && lr === 6 && ch === "g") return true;
	if (zone === "meadow" && lr === 7 && ch === "g") return true;
	if (zone === "beach" && lr === 6 && ch === "g") return true;
	return false;
}
function paintMouths(g, kit, zone, cols, rows, grid) {
	if (!g || zone !== "cave" || !grid) return;
	for (let r = 0; r < rows; r++) {
		const row = grid[r] || "";
		for (let c = 0; c < cols; c++) {
			const ch = row[c] || "#";
			const x = c * TILE;
			const y = r * TILE;
			if (r === rows - 1) {
				g.fillStyle = "#2a261f";
				g.fillRect(x, y, TILE, TILE);
				g.fillStyle = "rgba(0,0,0,0.35)";
				g.fillRect(x, y, TILE, 8);
			} else if (c >= cols - 2 && ch !== "#") {
				g.fillStyle = "#b08968";
				g.fillRect(x, y, TILE, TILE);
				g.fillStyle = "rgba(255,236,210,0.35)";
				g.fillRect(x + 3, y + TILE * 0.35, TILE - 6, 4);
			}
		}
	}
}
function nibiruBlue(g, w, h) {
	const img = g.getImageData(0, 0, w, h);
	const d = img.data;
	for (let i = 0; i < d.length; i += 4) {
		const r = d[i];
		const gc = d[i + 1];
		const b = d[i + 2];
		if (gc > r + 8 && gc > b + 4 && gc > 34) {
			d[i] = (r * 0.42) | 0;
			d[i + 1] = Math.min(255, (gc * 0.58 + 16) | 0);
			d[i + 2] = Math.min(255, (b * 0.3 + gc * 0.75) | 0);
		}
	}
	g.putImageData(img, 0, 0);
}
function hueMatrix(deg) {
	const a = deg * Math.PI / 180;
	const c = Math.cos(a);
	const s = Math.sin(a);
	return [
		.213 + c * .787 - s * .213, .715 - c * .715 - s * .715, .072 - c * .072 + s * .928,
		.213 - c * .213 + s * .143, .715 + c * .285 + s * .140, .072 - c * .072 - s * .283,
		.213 - c * .213 - s * .787, .715 - c * .715 + s * .715, .072 + c * .928 + s * .072
	];
}
function recolorCanvas(g, w, h, deg) {
	const turn = ((deg % 360) + 360) % 360;
	if (turn < 8 || turn > 352) return;
	const img = g.getImageData(0, 0, w, h);
	const d = img.data;
	const m = hueMatrix(turn);
	for (let i = 0; i < d.length; i += 4) {
		const r = d[i];
		const gv = d[i + 1];
		const b = d[i + 2];
		d[i] = Math.max(0, Math.min(255, m[0] * r + m[1] * gv + m[2] * b));
		d[i + 1] = Math.max(0, Math.min(255, m[3] * r + m[4] * gv + m[5] * b));
		d[i + 2] = Math.max(0, Math.min(255, m[6] * r + m[7] * gv + m[8] * b));
	}
	g.putImageData(img, 0, 0);
}
var hueCache = /* @__PURE__ */ new Map();
function tintHue(img, deg) {
	const turn = ((deg % 360) + 360) % 360;
	if (!turn || turn < 8 || turn > 352 || !ready(img) || typeof document === "undefined") return img;
	const key = img.src + ":" + turn;
	const hit = hueCache.get(key);
	if (hit) return hit;
	const cnv = document.createElement("canvas");
	cnv.width = img.naturalWidth;
	cnv.height = img.naturalHeight;
	const g = cnv.getContext("2d", { willReadFrequently: true });
	if (!g) return img;
	g.drawImage(img, 0, 0);
	recolorCanvas(g, cnv.width, cnv.height, turn);
	hueCache.set(key, cnv);
	return cnv;
}
function tintWorld(img, kit) {
	const deg = worldTint(kit);
	const size = bitmapSize(img);
	if (!size || !deg || typeof document === "undefined") return img;
	const key = `world|${img.src || ""}|${deg}|${size[0]}`;
	const hit = hueCache.get(key);
	if (hit) return hit;
	const cnv = document.createElement("canvas");
	cnv.width = size[0];
	cnv.height = size[1];
	const g = cnv.getContext("2d");
	if (!g) return img;
	g.drawImage(img, 0, 0);
	g.globalCompositeOperation = "color";
	g.globalAlpha = 0.78;
	g.fillStyle = `hsl(${deg} 72% 42%)`;
	g.fillRect(0, 0, cnv.width, cnv.height);
	g.globalCompositeOperation = "destination-in";
	g.globalAlpha = 1;
	g.drawImage(img, 0, 0);
	hueCache.set(key, cnv);
	return cnv;
}
const OWN_PLATES = { pad: 1, town: 1, homes: 1, sanctuary: 1, grounds: 1, hall: 1, arena: 1, lab: 1, house: 1 };
function archKit(kit) {
	const n = ((kit % 64) + 64) % 64;
	if (n <= 8) return n;
	const towns = [0, 1, 2, 3, 4, 5, 6, 7, 8, 0];
	return towns[(Math.abs(n) * 7 + 3) % towns.length];
}
function plateSource(kit, zone) {
	const n = ((kit % 64) + 64) % 64;
	if (zone === "base" || hasArt(n, zone)) return n;
	if (n <= 8 && OWN_PLATES[zone]) return n;
	if (zone === "pad") {
		const pads = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 17, 21, 22, 26, 45, 46];
		return pads[(Math.abs(n) * 7 + 3) % pads.length];
	}
	return archKit(n);
}
function groundPlate(kit, zone) {
	const n = ((kit % 64) + 64) % 64;
	const src = plateSource(n, zone);
	const own = src === n;
	const v = zone === "base" ? "base1" : zone === "sanctuary" ? "sanct3" : own ? "folk1" : "pad3";
	return pic(`/land/plates/${src}/${zone}.jpg?v=${v}`);
}
function usablePlate(kit, zone) {
	const first = groundPlate(kit, zone);
	if (!first.complete || first.naturalWidth > 8) return first;
	const alt = pic(`/land/plates/${archKit(kit)}/${zone}.jpg?v=${zone === "sanctuary" ? "sanct3" : "folk1"}`);
	if (alt !== first && (!alt.complete || alt.naturalWidth > 8)) return alt;
	const earth = pic(`/land/plates/0/${zone}.jpg?v=${zone === "sanctuary" ? "sanct3" : "folk1"}`);
	if (earth !== first && (!earth.complete || earth.naturalWidth > 8)) return earth;
	return first;
}
function stampPlate(g, plate, kit, zone, w, h) {
	const n = ((kit % 64) + 64) % 64;
	const shift = plateSource(n, zone) !== n && n > 1;
	if (plate && plate.naturalWidth > 8) g.drawImage(plate, 0, 0, w, h);
	else {
		g.fillStyle = "#1a222c";
		g.fillRect(0, 0, w, h);
	}
	if (!shift) {
		if (crystalWorld(n)) crystalizeContext(g, w, h, peopleById(n).hue || 200);
		return;
	}
	g.save();
	g.globalCompositeOperation = "color";
	g.globalAlpha = 0.78;
	g.fillStyle = `hsl(${worldTint(n)} 72% 42%)`;
	g.fillRect(0, 0, w, h);
	g.restore();
	if (crystalWorld(n)) crystalizeContext(g, w, h, peopleById(n).hue || 200);
}
function paintLanding(_g, _kit, _cols, _rows, _grid) {
}
function paintDeck(kit, zone, cols, rows, grid) {
	if (zone === "bridge") return paintBridge(kit, cols, rows, grid);
	const key = `deck:${kit}:${zone}`;
	const cached = groundCache.get(key);
	if (cached) return cached;
	if (typeof document === "undefined") return null;
	const w = cols * TILE;
	const h = rows * TILE;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d");
	if (!g) return null;
	const tint = gradeWild(kit);
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			const ch = grid[r]?.[c] ?? "#";
			const x = c * TILE;
			const y = r * TILE;
			if (ch === "#") {
				g.fillStyle = "#10161e";
				g.fillRect(x, y, TILE, TILE);
				g.fillStyle = `rgba(${tint[0]},${tint[1]},${tint[2]},0.45)`;
				g.fillRect(x + 5, y + 6, TILE - 10, 7);
				g.strokeStyle = "rgba(190,220,255,0.28)";
				g.strokeRect(x + 3, y + 3, TILE - 6, TILE - 6);
			} else {
				g.fillStyle = "#1b2633";
				g.fillRect(x, y, TILE, TILE);
				g.strokeStyle = "rgba(255,255,255,0.05)";
				g.strokeRect(x + 3, y + 3, TILE - 6, TILE - 6);
				if ((c + r) % 5 === 0) {
					g.fillStyle = "rgba(90,180,255,0.16)";
					g.fillRect(x + TILE * .46, y, 4, TILE);
				}
			}
		}
	}
	if (zone === "bridge") {
		g.fillStyle = "rgba(120,190,255,0.12)";
		g.fillRect(6 * TILE, 3 * TILE, 4 * TILE, 3 * TILE);
	}
	groundCache.set(key, cnv);
	return cnv;
}
function paintBridge(kit, cols, rows, grid) {
	const n = ((kit % 64) + 64) % 64;
	const art = pic(`/land/craft/${n}/station.png?v=craft1`);
	const key = `bridge:${n}:${cols}x${rows}:hull2`;
	const cached = groundCache.get(key);
	if (cached) return cached;
	if (!art.complete || art.naturalWidth < 8 || typeof document === "undefined") return null;
	const w = cols * TILE;
	const h = rows * TILE;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d");
	if (!g) return null;
	const probe = document.createElement("canvas");
	probe.width = 72;
	probe.height = 72;
	const pg = probe.getContext("2d", { willReadFrequently: true });
	if (!pg) return null;
	pg.drawImage(art, 0, 0, 72, 72);
	const px = pg.getImageData(0, 0, 72, 72).data;
	let hr = 0, hg = 0, hb = 0, hn = 0, ar = 0, ag = 0, ab = 0, an = 0;
	for (let i = 0; i < px.length; i += 4) {
		if (px[i + 3] < 40) continue;
		const R = px[i], G = px[i + 1], B = px[i + 2];
		hr += R; hg += G; hb += B; hn++;
		const max = Math.max(R, G, B), min = Math.min(R, G, B);
		if (max - min > 36 && max > 90) { ar += R; ag += G; ab += B; an++; }
	}
	const hull = hn ? [hr / hn, hg / hn, hb / hn] : [70, 80, 96];
	const accent = an ? [ar / an, ag / an, ab / an] : [Math.min(255, hull[0] + 80), Math.min(255, hull[1] + 70), Math.min(255, hull[2] + 40)];
	const dark = (c, t) => Math.round(c * t);
	g.imageSmoothingEnabled = true;
	g.imageSmoothingQuality = "high";
	g.fillStyle = `rgb(${dark(hull[0], .28)},${dark(hull[1], .28)},${dark(hull[2], .32)})`;
	g.fillRect(0, 0, w, h);
	const sx = art.naturalWidth * .3;
	const sy = art.naturalHeight * .22;
	const sw = art.naturalWidth * .4;
	const sh = art.naturalHeight * .4;
	g.globalAlpha = .5;
	const tw = TILE * 4;
	const th = TILE * 4;
	for (let y = 0; y < h; y += th) {
		for (let x = 0; x < w; x += tw) g.drawImage(art, sx, sy, sw, sh, x, y, tw, th);
	}
	g.globalAlpha = 1;
	g.fillStyle = "rgba(0,0,0,0.38)";
	g.fillRect(0, 0, w, h);
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			const ch = grid[r]?.[c] ?? "#";
			const x = c * TILE;
			const y = r * TILE;
			if (ch === "#") {
				g.fillStyle = `rgb(${dark(hull[0], .16)},${dark(hull[1], .16)},${dark(hull[2], .2)})`;
				g.fillRect(x, y, TILE, TILE);
				g.fillStyle = `rgba(${accent[0] | 0},${accent[1] | 0},${accent[2] | 0},0.85)`;
				g.fillRect(x, y + TILE - 7, TILE, 7);
				g.strokeStyle = "rgba(0,0,0,0.45)";
				g.strokeRect(x + 1.5, y + 1.5, TILE - 3, TILE - 3);
			} else {
				g.strokeStyle = `rgba(${accent[0] | 0},${accent[1] | 0},${accent[2] | 0},0.28)`;
				g.strokeRect(x + 3, y + 3, TILE - 6, TILE - 6);
			}
		}
	}
	const vx = 4 * TILE;
	const vy = TILE * .35;
	const vw = 18 * TILE;
	const vh = 4.2 * TILE;
	g.drawImage(art, vx, vy, vw, vh);
	g.strokeStyle = `rgb(${accent[0] | 0},${accent[1] | 0},${accent[2] | 0})`;
	g.lineWidth = 6;
	g.strokeRect(vx, vy, vw, vh);
	g.lineWidth = 2;
	g.strokeStyle = "rgba(255,255,255,0.35)";
	g.strokeRect(vx + 8, vy + 8, vw - 16, vh - 16);
	groundCache.set(key, cnv);
	return cnv;
}
function paintMaze(kit, cols, rows, grid) {
	const key = `maze3:${kit}:${cols}x${rows}`;
	const cached = groundCache.get(key);
	if (cached) return cached;
	const wall = pic("/land/maze/wall.jpg?v=maze2");
	const floor = pic("/land/maze/floor.jpg?v=maze2");
	if (!wall.complete || !floor.complete) return null;
	if (!(wall.naturalWidth > 8) || !(floor.naturalWidth > 8) || typeof document === "undefined") return null;
	const w = cols * TILE;
	const h = rows * TILE;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d");
	if (!g) return null;
	g.imageSmoothingEnabled = true;
	g.imageSmoothingQuality = "high";
	stampRepeat(g, floor, w, h, TILE * 6);
	layMasked(g, wall, cellMask(cols, rows, grid, (ch) => ch === "#", w, h, 1), w, h, TILE * 6);
	const hue = ((peopleById(kit).hue % 360) + 360) % 360;
	let turn = hue - 32;
	if (turn > 180) turn -= 360;
	if (turn < -180) turn += 360;
	if (Math.abs(turn) > 28 && !crystalWorld(kit)) recolorCanvas(g, w, h, turn * 0.35);
	if (crystalWorld(kit)) crystalizeContext(g, w, h, hue);
	groundCache.set(key, cnv);
	return cnv;
}
function drawHorizonSky(ctx, land, aw, ah) {
	if (land.zone !== "side" && land.zone !== "vista") return;
	const { rows, grid } = metrics(land.zone);
	let top = rows;
	let bot = -1;
	for (let r = 0; r < rows; r++) {
		if ((grid[r] || "").indexOf("H") < 0) continue;
		if (r < top) top = r;
		if (r > bot) bot = r;
	}
	if (bot < 0) return;
	const y0 = top * TILE;
	const y1 = (bot + 1) * TILE;
	const night = nightNow(land.clock || 0);
	if (night) {
		ctx.fillStyle = "rgba(5, 8, 22, 0.55)";
		ctx.fillRect(0, y0, aw, y1 - y0);
	}
	const edge = land.starEdge || [255, 186, 64];
	const core = land.starCore || [255, 244, 214];
	const shoreSouth = land.zone === "vista";
	const band = Math.min(TILE * 7, Math.max(TILE * 3, (y1 - y0) * 0.45));
	const bandY = shoreSouth ? y0 : y1 - band;
	const sx = aw * 0.72;
	const sy = bandY + band * 0.42;
	const rad = TILE * (night ? 1.7 : 2.15);
	if (!night) {
		const halo = ctx.createRadialGradient(sx, sy, rad * 0.2, sx, sy, rad * 3.1);
		halo.addColorStop(0, `rgba(${edge[0]},${edge[1]},${edge[2]},0.55)`);
		halo.addColorStop(0.45, `rgba(${edge[0]},${edge[1]},${edge[2]},0.16)`);
		halo.addColorStop(1, `rgba(${edge[0]},${edge[1]},${edge[2]},0)`);
		ctx.fillStyle = halo;
		ctx.beginPath();
		ctx.arc(sx, sy, rad * 3.1, 0, Math.PI * 2);
		ctx.fill();
		const body = ctx.createRadialGradient(sx - rad * 0.28, sy - rad * 0.32, rad * 0.08, sx, sy, rad);
		body.addColorStop(0, `rgb(${core[0]},${core[1]},${core[2]})`);
		body.addColorStop(0.5, `rgb(${edge[0]},${edge[1]},${edge[2]})`);
		body.addColorStop(1, `rgba(${edge[0]},${edge[1]},${edge[2]},0.92)`);
		ctx.fillStyle = body;
		ctx.beginPath();
		ctx.arc(sx, sy, rad, 0, Math.PI * 2);
		ctx.fill();
	} else if ((land.moons | 0) > 0) {
		ctx.fillStyle = "rgba(236, 232, 214, 0.96)";
		ctx.beginPath();
		ctx.arc(sx, sy, rad, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "rgba(48, 56, 72, 0.38)";
		ctx.beginPath();
		ctx.arc(sx - rad * 0.28, sy - rad * 0.18, rad * 0.22, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.arc(sx + rad * 0.24, sy + rad * 0.16, rad * 0.14, 0, Math.PI * 2);
		ctx.fill();
	}
	const hz = pic("/land/chart/horizon.jpg");
	if (hz.complete && hz.naturalWidth > 8) {
		ctx.save();
		ctx.globalAlpha = night ? 0.34 : 0.55;
		ctx.drawImage(hz, 0, bandY, aw, band);
		ctx.restore();
	}
}
function paintRoute(kit, zone, cols, rows, grid) {
	const chart = {
		scenic: "/land/chart/scenic.jpg?v=px2",
		tech: "/land/chart/tech.jpg?v=px2",
		road: "/land/chart/road.jpg?v=px2",
		lane: "/land/chart/farm.jpg?v=px2",
		vault: "/land/chart/bank.jpg?v=px2",
		ark: "/land/chart/ark.jpg?v=px2",
		vista: "/land/chart/beach.jpg?v=px2",
		side: "/land/chart/side.jpg?v=px2"
	};
	const art = chart[zone] ? pic(chart[zone]) : null;
	const got = !!(art && art.complete && art.naturalWidth > 8);
	const key = `route:${kit}:${zone}:${cols}x${rows}:${got ? 1 : 0}:px5`;
	const cached = groundCache.get(key);
	if (cached) return cached;
	if (typeof document === "undefined") return null;
	const w = cols * TILE;
	const h = rows * TILE;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d");
	if (!g) return null;
	const hue = ((peopleById(kit).hue % 360) + 360) % 360;
	const road = ROAD_LOOK[kit] || ROAD_LOOK[0];
	g.fillStyle = `hsl(${hue} 26% 24%)`;
	g.fillRect(0, 0, w, h);
	if (got) {
		g.save();
		g.globalAlpha = zone === "ark" || zone === "vault" ? 0.96 : 0.9;
		g.drawImage(art, 0, 0, w, h);
		g.restore();
		if (zone !== "vault" && zone !== "ark") {
			g.save();
			g.globalCompositeOperation = "color";
			g.globalAlpha = 0.12;
			g.fillStyle = `hsl(${hue} 58% 44%)`;
			g.fillRect(0, 0, w, h);
			g.restore();
		}
	}
	if (!got) for (let r = 0; r < rows; r++) {
		const row = grid[r] || "";
		for (let c = 0; c < cols; c++) {
			const ch = row[c] || "#";
			const x = c * TILE;
			const y = r * TILE;
			if (ch === "H") {
				const light = 22 + (1 - r / Math.max(1, rows - 1)) * 20;
				g.fillStyle = `hsl(${hue} 46% ${light}%)`;
				g.fillRect(x, y, TILE, TILE);
				const below = grid[r + 1]?.[c];
				if (below && below !== "H") {
					g.fillStyle = `hsl(${(hue + 28) % 360} 22% ${Math.max(14, light - 14)}%)`;
					g.fillRect(x, y + TILE * 0.7, TILE, TILE * 0.3);
				}
			} else if (ch === "#") {
				g.fillStyle = zone === "tech" ? "#1b2430" : zone === "ark" ? "#5c3e12" : "#2e2a26";
				g.fillRect(x, y, TILE, TILE);
				g.fillStyle = zone === "ark" ? "rgba(232,197,106,0.45)" : "rgba(255,255,255,0.07)";
				g.fillRect(x + 3, y + 3, TILE - 6, 5);
			} else if (ch === "w" && !got) {
				const waterHue = (200 + ((hue % 28) - 14) + 360) % 360;
				g.fillStyle = `hsl(${waterHue} 42% 32%)`;
				g.fillRect(x, y, TILE, TILE);
			} else if (ch === "p" && !got) {
				g.fillStyle = zone === "tech" ? "#c5ced8" : road.base;
				g.fillRect(x, y, TILE, TILE);
			} else if (!got) {
				const shift = (c * 3 + r * 5) % 6;
				g.fillStyle = `hsl(${(hue + 78) % 360} 34% ${24 + shift}%)`;
				g.fillRect(x, y, TILE, TILE);
				g.fillStyle = `hsl(${(hue + 140) % 360} 28% ${18 + (shift % 3)}%)`;
				g.fillRect(x, y + TILE * 0.72, TILE, TILE * 0.28);
			}
		}
	}
	groundCache.set(key, cnv);
	return cnv;
}
function stoneRgb(hue, light) {
	const h = ((hue % 360) + 360) % 360 / 60;
	const sat = 0.22 + 0.16 * (1 - Math.min(1, Math.abs(light - 0.52) * 1.6));
	const c = (1 - Math.abs(2 * light - 1)) * sat;
	const x = c * (1 - Math.abs(h % 2 - 1));
	const m = light - c / 2;
	let r = 0;
	let g = 0;
	let b = 0;
	if (h < 1) { r = c; g = x; }
	else if (h < 2) { r = x; g = c; }
	else if (h < 3) { g = c; b = x; }
	else if (h < 4) { g = x; b = c; }
	else if (h < 5) { r = x; b = c; }
	else { r = c; b = x; }
	return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
function gradePyramid(g, w, h, hue) {
	const img = g.getImageData(0, 0, w, h);
	const d = img.data;
	const n = w * h;
	const stone = new Uint8Array(n);
	const xL = (w * 0.34) | 0;
	const xR = Math.min(w - 1, (w * 0.68) | 0);
	for (let y = (h * 0.12) | 0; y < (h * 0.52); y++) {
		for (let x = xL; x <= xR; x++) {
			const i = (y * w + x) * 4;
			const r = d[i];
			const gv = d[i + 1];
			const b = d[i + 2];
			const max = Math.max(r, gv, b);
			const min = Math.min(r, gv, b);
			const sat = (max - min) / Math.max(1, max);
			const lum = (r + gv + b) / 3;
			if (gv > r + 10 && gv > b) continue;
			if (b > r + 18 && b > gv + 6) continue;
			if (r > gv + 4 && r > b + 18 && lum > 75 && sat < 0.58) stone[y * w + x] = 1;
		}
	}
	const span = new Int32Array(h);
	const xa = new Int32Array(h);
	const xb = new Int32Array(h);
	const gap = Math.max(6, (w * 0.02) | 0);
	const yScan0 = (h * 0.12) | 0;
	const yScan1 = (h * 0.52) | 0;
	for (let y = yScan0; y < yScan1; y++) {
		let best = 0;
		let ba = 0;
		let bb = 0;
		let run = -1;
		let hole = 0;
		const row = y * w;
		for (let x = xL; x <= xR + 1; x++) {
			const on = x <= xR && stone[row + x] === 1;
			if (on) {
				if (run < 0) run = x;
				hole = 0;
				continue;
			}
			if (run < 0) continue;
			hole += 1;
			if (x <= xR && hole <= gap) continue;
			const a = run;
			const b = x - hole;
			const width = b - a;
			if (width > best) {
				best = width;
				ba = a;
				bb = b;
			}
			run = -1;
			hole = 0;
		}
		if (best > w * 0.15 && best < w * 0.34) {
			span[y] = best;
			xa[y] = ba;
			xb[y] = bb;
		}
	}
	let yA = -1;
	let yB = -1;
	let curA = -1;
	let prev = -1;
	let bestA = -1;
	let bestB = -1;
	const join = (h * 0.05) | 0;
	for (let y = yScan0; y < yScan1; y++) {
		if (!span[y]) continue;
		if (curA < 0) curA = y;
		else if (y - prev > join) {
			if (prev - curA > bestB - bestA) {
				bestA = curA;
				bestB = prev;
			}
			curA = y;
		}
		prev = y;
	}
	if (curA >= 0 && prev - curA > bestB - bestA) {
		bestA = curA;
		bestB = prev;
	}
	yA = bestA;
	yB = bestB;
	if (yA < 0 || yB - yA < (h * 0.08) | 0) return;
	const mask = new Float32Array(n);
	let lastA = 0;
	let lastB = 0;
	let have = false;
	for (let y = yA; y <= yB; y++) {
		if (span[y]) {
			lastA = xa[y];
			lastB = xb[y];
			have = true;
		}
		if (!have) continue;
		const row = y * w;
		for (let x = lastA; x <= lastB; x++) mask[row + x] = 1;
	}
	const rad = Math.max(10, Math.round(Math.min(w, h) * 0.013));
	const div = 5;
	const dw = Math.max(8, (w / div) | 0);
	const dh = Math.max(8, (h / div) | 0);
	const small = new Float32Array(dw * dh);
	for (let y = 0; y < dh; y++) {
		const sy = Math.min(h - 1, (y * h / dh) | 0);
		for (let x = 0; x < dw; x++) {
			const sx = Math.min(w - 1, (x * w / dw) | 0);
			small[y * dw + x] = mask[sy * w + sx];
		}
	}
	const br = Math.max(1, Math.round(rad / (w / dw)));
	const tmp = new Float32Array(dw * dh);
	const blurAcross = (src, dst, horizontal) => {
		const len = horizontal ? dw : dh;
		const stride = horizontal ? 1 : dw;
		const lines = horizontal ? dh : dw;
		const win = br * 2 + 1;
		for (let line = 0; line < lines; line++) {
			const base = horizontal ? line * dw : line;
			let sum = 0;
			for (let i = -br; i <= br; i++) sum += src[base + Math.max(0, i) * stride];
			for (let i = 0; i < len; i++) {
				dst[base + i * stride] = sum / win;
				sum -= src[base + Math.max(0, i - br) * stride];
				sum += src[base + Math.min(len - 1, i + br + 1) * stride];
			}
		}
	};
	blurAcross(small, tmp, true);
	blurAcross(tmp, small, false);
	blurAcross(small, tmp, true);
	blurAcross(tmp, small, false);
	const sample = (x, y) => {
		const fx = x / w * (dw - 1);
		const fy = y / h * (dh - 1);
		const x0 = fx | 0;
		const y0 = fy | 0;
		const x1 = Math.min(dw - 1, x0 + 1);
		const y1 = Math.min(dh - 1, y0 + 1);
		const tx = fx - x0;
		const ty = fy - y0;
		const i00 = small[y0 * dw + x0];
		const i10 = small[y0 * dw + x1];
		const i01 = small[y1 * dw + x0];
		const i11 = small[y1 * dw + x1];
		return i00 * (1 - tx) * (1 - ty) + i10 * tx * (1 - ty) + i01 * (1 - tx) * ty + i11 * tx * ty;
	};
	const y0 = Math.max(0, yA - rad * 2);
	const y1 = Math.min(h, yB + rad * 3);
	for (let y = y0; y < y1; y++) {
		for (let x = Math.max(0, xL - rad * 2); x < Math.min(w, xR + rad * 2); x++) {
			let a = sample(x, y);
			a = (a - 0.14) / 0.46;
			if (a <= 0) continue;
			if (a > 1) a = 1;
			const i = (y * w + x) * 4;
			const r = d[i];
			const gv = d[i + 1];
			const b = d[i + 2];
			const lum = (r + gv + b) / 3;
			if (gv > r + 14 && gv > b + 6 && a < 0.85) continue;
			if (b > r + 22 && b > gv + 8) continue;
			const tone = stoneRgb(hue, Math.max(0.05, Math.min(0.86, lum / 255)));
			d[i] = r * (1 - a) + tone[0] * a;
			d[i + 1] = gv * (1 - a) + tone[1] * a;
			d[i + 2] = b * (1 - a) + tone[2] * a;
		}
	}
	g.putImageData(img, 0, 0);
}
function gemRgb(H, S, L) {
	const h = ((H % 360) + 360) % 360;
	const c = (1 - Math.abs(2 * L - 1)) * S;
	const x = c * (1 - Math.abs((h / 60) % 2 - 1));
	const m = L - c / 2;
	let r = 0;
	let g = 0;
	let b = 0;
	if (h < 60) { r = c; g = x; }
	else if (h < 120) { r = x; g = c; }
	else if (h < 180) { g = c; b = x; }
	else if (h < 240) { g = x; b = c; }
	else if (h < 300) { r = x; b = c; }
	else { r = c; b = x; }
	return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
function boxBlurLum(src, w, h, rad) {
	const tmp = new Float32Array(src.length);
	const out = new Float32Array(src.length);
	const win = rad * 2 + 1;
	for (let y = 0; y < h; y++) {
		let sum = 0;
		const row = y * w;
		for (let x = -rad; x <= rad; x++) sum += src[row + Math.max(0, Math.min(w - 1, x))];
		for (let x = 0; x < w; x++) {
			tmp[row + x] = sum / win;
			sum -= src[row + Math.max(0, x - rad)];
			sum += src[row + Math.min(w - 1, x + rad + 1)];
		}
	}
	for (let x = 0; x < w; x++) {
		let sum = 0;
		for (let y = -rad; y <= rad; y++) sum += tmp[Math.max(0, Math.min(h - 1, y)) * w + x];
		for (let y = 0; y < h; y++) {
			out[y * w + x] = sum / win;
			sum -= tmp[Math.max(0, y - rad) * w + x];
			sum += tmp[Math.min(h - 1, y + rad + 1) * w + x];
		}
	}
	return out;
}
function crystalizeContext(g, w, h, hue) {
	if (!g || w < 2 || h < 2) return;
	const img = g.getImageData(0, 0, w, h);
	const d = img.data;
	const n = w * h;
	const srcR = new Float32Array(n);
	const srcG = new Float32Array(n);
	const srcB = new Float32Array(n);
	const lum = new Float32Array(n);
	for (let p = 0, i = 0; p < n; p++, i += 4) {
		srcR[p] = d[i];
		srcG[p] = d[i + 1];
		srcB[p] = d[i + 2];
		lum[p] = (srcR[p] + srcG[p] + srcB[p]) / 3;
	}
	const rad = Math.max(4, Math.round(Math.min(w, h) * 0.008));
	const blurR = boxBlurLum(srcR, w, h, rad);
	const blurG = boxBlurLum(srcG, w, h, rad);
	const blurB = boxBlurLum(srcB, w, h, rad);
	const base = ((hue % 360) + 360) % 360;
	for (let p = 0, i = 0; p < n; p++, i += 4) {
		if (d[i + 3] < 8) continue;
		const r = blurR[p];
		const gv = blurG[p];
		const b = blurB[p];
		const L0 = lum[p];
		const Lb = (r + gv + b) / 3;
		const max = Math.max(r, gv, b);
		const min = Math.min(r, gv, b);
		const sat = (max - min) / Math.max(1, max);
		const foliage = gv > r + 8 && gv >= b - 8 && sat > 0.08;
		const water = b > r + 16 && b > gv + 8 && Lb < 170 && sat > 0.08;
		const path = sat < 0.22 && Lb > 145 && Math.abs(r - gv) < 26 && !water && !foliage;
		const warm = r > gv + 12 && r > b + 12 && sat > 0.18 && !water;
		let Hh = (base + 12) % 360;
		let S = 0.38;
		let Lv = Math.max(0.05, Math.min(0.9, L0 / 255 * 0.92 + 0.04));
		if (water) {
			Hh = (base + 200) % 360;
			S = 0.62;
			Lv = Math.max(0.06, Math.min(0.45, L0 / 255 * 0.72 + 0.04));
		} else if (path) {
			Hh = (base + 25) % 360;
			S = 0.07;
			Lv = Math.max(0.62, Math.min(0.93, L0 / 255 * 0.55 + 0.4));
		} else if (foliage) {
			Hh = (base + 145) % 360;
			S = 0.48;
			Lv = Math.max(0.06, Math.min(0.78, L0 / 255 * 0.95));
		} else if (warm) {
			Hh = (base + 40) % 360;
			S = 0.55;
		}
		const tone = gemRgb(Hh, S, Lv);
		d[i] = Math.max(0, Math.min(255, tone[0] * 0.88 + srcR[p] * 0.12));
		d[i + 1] = Math.max(0, Math.min(255, tone[1] * 0.88 + srcG[p] * 0.12));
		d[i + 2] = Math.max(0, Math.min(255, tone[2] * 0.88 + srcB[p] * 0.12));
	}
	g.putImageData(img, 0, 0);
}
function crystalSprite(img, hue) {
	const size = bitmapSize(img);
	if (!size) return img;
	const key = `gem3:${img.src || ""}:${size[0]}x${size[1]}:${hue | 0}`;
	const cached = tintCache.get(key);
	if (cached) return cached;
	const cnv = document.createElement("canvas");
	cnv.width = size[0];
	cnv.height = size[1];
	const g = cnv.getContext("2d");
	if (!g) return img;
	g.drawImage(img, 0, 0);
	crystalizeContext(g, size[0], size[1], hue);
	tintCache.set(key, cnv);
	return cnv;
}
function paintMaster(kit, zone) {
	const file = {
		scenic: "scenic", side: "side", tech: "tech", road: "road", lane: "farm",
		ark: "ark", vista: "vista", pad: "pad", town: "town",
		homes: "homes", sanctuary: "sanctuary", grounds: "grounds", fields: "fields",
		meadow: "meadow", beach: "beach", temple: "temple", station: "station",
		yard: "station", base: "base", cave: "cave", bank: "homes"
	}[zone];
	if (!file) return undefined;
	const style = styleOf(kit);
	const v = file === "pad" ? "gate5" : file === "fields" ? "farm2" : file === "sanctuary" ? "sanct5" : "paint4";
	const styled = pic(`/land/paint/${style}/${file}.jpg?v=${v}`);
	let art = styled;
	let own = true;
	if (styled.complete && !(styled.naturalWidth > 8)) {
		art = pic(`/land/paint/${file}.jpg?v=${v}`);
		own = false;
	}
	if (!art.complete) return null;
	if (!(art.naturalWidth > 8) || typeof document === "undefined") return undefined;
	const { cols, rows } = metrics(zone);
	const rev = crystalWorld(kit) ? "gem3" : "flat";
	const key = `paint:${rev}:${v}:${own ? style : "base"}:${kit}:${zone}:${cols}x${rows}:path3`;
	const cached = groundCache.get(key);
	if (cached) return cached;
	const w = cols * TILE;
	const h = rows * TILE;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d");
	if (!g) return undefined;
	g.imageSmoothingEnabled = true;
	g.imageSmoothingQuality = "high";
	g.drawImage(art, 0, 0, w, h);
	if (!(style >= 10 && own)) {
		if (crystalWorld(kit)) crystalizeContext(g, w, h, peopleById(kit).hue || 200);
		else {
			if (!own && style !== 0) gradeFoliage(g, w, h, styleHue(style));
			if (zone === "pad") gradePyramid(g, w, h, peopleById(kit).hue || 30);
		}
	}
	groundCache.set(key, cnv);
	return cnv;
}
function styleHue(style) {
	return { 0: 118, 1: 205, 2: 28, 4: 8, 6: 42, 8: 232, 10: 200, 11: 140, 12: 118, 13: 152, 14: 275, 15: 42, 16: 88, 17: 340 }[style] ?? 118;
}
function gradeFoliage(g, w, h, target) {
	const img = g.getImageData(0, 0, w, h);
	const d = img.data;
	const th = ((target % 360) + 360) % 360 / 360;
	for (let i = 0; i < d.length; i += 4) {
		const r = d[i] / 255;
		const gv = d[i + 1] / 255;
		const b = d[i + 2] / 255;
		const max = Math.max(r, gv, b);
		const min = Math.min(r, gv, b);
		const sat = max - min;
		if (sat < 0.12 || gv < r || gv < b) continue;
		let h = 0;
		if (max === gv) h = ((b - r) / (sat || 1) + 2) / 6;
		else if (max === r) h = ((gv - b) / (sat || 1)) / 6;
		else h = ((r - gv) / (sat || 1) + 4) / 6;
		if (h < 0) h += 1;
		const next = h * 0.22 + th * 0.78;
		const v = max;
		const c = v * sat;
		const x = c * (1 - Math.abs((next * 6) % 2 - 1));
		const m = v - c;
		let rr = 0, gg = 0, bb = 0;
		const hp = next * 6;
		if (hp < 1) { rr = c; gg = x; }
		else if (hp < 2) { rr = x; gg = c; }
		else if (hp < 3) { gg = c; bb = x; }
		else if (hp < 4) { gg = x; bb = c; }
		else if (hp < 5) { rr = x; bb = c; }
		else { rr = c; bb = x; }
		d[i] = Math.round((rr + m) * 255);
		d[i + 1] = Math.round((gg + m) * 255);
		d[i + 2] = Math.round((bb + m) * 255);
	}
	g.putImageData(img, 0, 0);
}
function legacyStyle(n) {
	if (n === 2 || n === 5) return 2;
	if (n === 4) return 4;
	if (n === 3 || n === 6) return 6;
	if (n === 7 || n === 8) return 8;
	const hue = ((peopleById(n).hue % 360) + 360) % 360;
	if (hue < 25) return 4;
	if (hue < 45) return 2;
	if (hue < 90) return 6;
	if (hue < 150) return 0;
	if (hue < 210) return 8;
	if (hue < 250) return 1;
	return 0;
}
function styleOf(kit) {
	const n = ((kit % 64) + 64) % 64;
	if (n === 0) return 0;
	if (n === 1) return 1;
	// About one world in four keeps the older plates. Earth and Nibiru never move.
	if (((n * 13 + 5) % 4) === 0) return legacyStyle(n);
	return [10, 11, 12, 13, 14, 15, 16, 17][n % 8];
}
function stampRepeat(g, img, w, h, period) {
	g.imageSmoothingEnabled = true;
	g.imageSmoothingQuality = "high";
	for (let y = 0; y < h; y += period) {
		for (let x = 0; x < w; x += period) g.drawImage(img, x, y, period, period);
	}
}
function cellMask(cols, rows, grid, take, w, h, blur) {
	const mask = document.createElement("canvas");
	mask.width = w;
	mask.height = h;
	const mg = mask.getContext("2d");
	if (!mg) return mask;
	mg.fillStyle = "#fff";
	for (let r = 0; r < rows; r++) {
		const row = grid[r] || "";
		for (let c = 0; c < cols; c++) {
			if (take(row[c] || "#")) mg.fillRect(c * TILE, r * TILE, TILE, TILE);
		}
	}
	if (!blur) return mask;
	const soft = document.createElement("canvas");
	soft.width = w;
	soft.height = h;
	const sg = soft.getContext("2d");
	if (!sg) return mask;
	sg.filter = `blur(${blur}px)`;
	sg.drawImage(mask, 0, 0);
	return soft;
}
function layMasked(g, tex, mask, w, h, period) {
	const layer = document.createElement("canvas");
	layer.width = w;
	layer.height = h;
	const lg = layer.getContext("2d");
	if (!lg) return;
	stampRepeat(lg, tex, w, h, period);
	lg.globalCompositeOperation = "destination-in";
	lg.filter = "none";
	lg.drawImage(mask, 0, 0);
	g.drawImage(layer, 0, 0);
}
function paintFromTiles(kit, zone) {
	const style = styleOf(kit);
	const grass = pic(`/land/tiles/${style}/grass.jpg?v=tile1`);
	const path = pic(`/land/tiles/${style}/path.jpg?v=tile1`);
	const water = pic(`/land/tiles/${style}/water.jpg?v=tile1`);
	const floor = pic(`/land/tiles/floor.jpg?v=tile1`);
	const rock = pic(`/land/tiles/2/path.jpg?v=tile1`);
	const pending = [grass, path, water, floor, rock].some((img) => !img.complete);
	if (pending) return null;
	if (!(grass.naturalWidth > 8 && path.naturalWidth > 8 && water.naturalWidth > 8 && rock.naturalWidth > 8) || typeof document === "undefined") return undefined;
	const { cols, rows, grid } = metrics(zone);
	const key = `tile1:${style}:${kit}:${zone}:${cols}x${rows}`;
	const cached = groundCache.get(key);
	if (cached) return cached;
	const w = cols * TILE;
	const h = rows * TILE;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d");
	if (!g) return undefined;
	const indoor = zone === "house" || zone === "hall" || zone === "arena" || zone === "lab" || zone === "vault" || zone === "ark" || zone === "maze" || zone === "bridge" || zone === "depot";
	const period = TILE * 3;
	const base = indoor && floor.naturalWidth > 8 ? floor : grass;
	stampRepeat(g, base, w, h, period);
	const sky = cellMask(cols, rows, grid, (ch) => ch === "H", w, h, 0);
	g.save();
	g.globalCompositeOperation = "destination-out";
	g.drawImage(sky, 0, 0);
	g.restore();
	const walkStone = (ch) => ch === "p" || ch === "T" || ch === "S" || ch === "X";
	layMasked(g, path, cellMask(cols, rows, grid, walkStone, w, h, 10), w, h, period);
	layMasked(g, water, cellMask(cols, rows, grid, (ch) => ch === "w", w, h, 10), w, h, period);
	layMasked(g, rock, cellMask(cols, rows, grid, (ch) => ch === "#", w, h, 0), w, h, period);
	const hue = ((peopleById(kit).hue % 360) + 360) % 360;
	const baseHue = { 0: 110, 1: 205, 2: 24, 4: 12, 6: 46, 8: 222 }[style] ?? 110;
	let turn = hue - baseHue;
	if (turn > 180) turn -= 360;
	if (turn < -180) turn += 360;
	if (Math.abs(turn) > 18) recolorCanvas(g, w, h, turn);
	groundCache.set(key, cnv);
	return cnv;
}
function paintTemple(kit) {
	const pad = paintMaster(kit, "pad");
	if (!pad) return pad === undefined ? undefined : null;
	const { cols, rows } = metrics("temple");
	const key = `ziggurat:${kit}:${cols}x${rows}:upright`;
	const cached = groundCache.get(key);
	if (cached) return cached;
	if (typeof document === "undefined") return null;
	const w = cols * TILE;
	const h = rows * TILE;
	const cnv = document.createElement("canvas");
	cnv.width = w;
	cnv.height = h;
	const g = cnv.getContext("2d");
	if (!g) return null;
	const spot = padDoorSpot(kit);
	const pw = pad.width;
	const ph = pad.height;
	const scale = (22 * TILE) / (0.3 * pw);
	const doorX = 24 * TILE;
	const doorY = 9.2 * TILE;
	g.imageSmoothingEnabled = true;
	g.imageSmoothingQuality = "high";
	g.save();
	g.translate(doorX, doorY);
	g.scale(scale, scale);
	g.translate(-spot.x * pw, -spot.y * ph);
	g.drawImage(pad, 0, 0);
	g.restore();
	groundCache.set(key, cnv);
	return cnv;
}
function paintGround(kit: number, zone: Zone) {
	if (zone === "temple") return paintTemple(kit);
  const painted = paintMaster(kit, zone);
  if (painted !== undefined) return painted;
  const { cols, rows, grid } = metrics(zone);
  if (zone === "scenic" || zone === "side" || zone === "tech" || zone === "road" || zone === "lane" || zone === "vault" || zone === "ark" || zone === "vista") return paintRoute(kit, zone, cols, rows, grid);
  if (zone === "maze") return paintMaze(kit, cols, rows, grid);
  const indoor = zone === "house" || zone === "hall" || zone === "arena" || zone === "lab" || zone === "bridge" || zone === "depot";
  if (zone === "bridge" || zone === "depot") return paintDeck(kit, zone, cols, rows, grid);
  if (zone === "station" || zone === "yard") {
    const plate = pic(zone === "yard" ? "/land/props/station-ground.jpg?v=st1" : `/land/props/station-${kit % 4}.jpg?v=scale1`);
    if (zone === "station") {
      if (!plate.complete || plate.naturalWidth < 8) return null;
      return plate;
    }
    const pkey = `apron:${zone}:${kit}:${cols}x${rows}:shore`;
    const cached = groundCache.get(pkey);
    if (cached) return cached;
    if (!plate.complete || typeof document === "undefined") return null;
    const w = cols * TILE;
    const h = rows * TILE;
    const cnv = document.createElement("canvas");
    cnv.width = w;
    cnv.height = h;
    const g = cnv.getContext("2d");
    if (!g) return null;
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = "high";
    stampPlate(g, plate, kit, zone, w, h);
    paintMouths(g, kit, zone, cols, rows, grid);
    groundCache.set(pkey, cnv);
    return cnv;
  }
  const wild = zone === "fields" || zone === "meadow" || zone === "beach" || zone === "cave" || zone === "crystal" || zone === "stalag" || zone === "temple";
  if (wild) {
    const file = zone === "fields" && kit >= 2 ? "fieldsx" : zone;
    const plate = pic(`/land/wild/${file}.jpg?v=pad3`);
    if (plate.complete && plate.naturalWidth > 8) {
      const pkey = `wild:${kit}:${file}:mouth2`;
      const cached = groundCache.get(pkey);
      if (cached) return cached;
      if (typeof document === "undefined") return null;
      const w = cols * TILE;
      const h = rows * TILE;
      const cnv = document.createElement("canvas");
      cnv.width = w;
      cnv.height = h;
      const g = cnv.getContext("2d");
      if (!g) return null;
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      stampPlate(g, plate, kit, zone, w, h);
      if (kit === 1) nibiruBlue(g, w, h);
      paintMouths(g, kit, zone, cols, rows, grid);
      groundCache.set(pkey, cnv);
      return cnv;
    }
    if (!plate.complete) return null;
  }
  if (indoor) {
    if (zone === "arena") return paintDojoRoom(kit, cols, rows, grid);
    const style = styleOf(kit);
    if (style >= 10 && zone === "house") {
      const room = pic(`/land/paint/${style}/house.jpg?v=room1`);
      if (!room.complete) return null;
      if (room.naturalWidth > 8 && typeof document !== "undefined") {
        const pkey = `${kit}:${zone}:style-room`;
        const cached = groundCache.get(pkey);
        if (cached) return cached;
        const w = cols * TILE;
        const h = rows * TILE;
        const cnv = document.createElement("canvas");
        cnv.width = w;
        cnv.height = h;
        const g = cnv.getContext("2d");
        if (!g) return null;
        g.imageSmoothingEnabled = true;
        g.imageSmoothingQuality = "high";
        g.drawImage(room, 0, 0, w, h);
        groundCache.set(pkey, cnv);
        return cnv;
      }
    }
    const plate = usablePlate(kit, zone);
    if (plate.complete && plate.naturalWidth > 8) {
      const pkey = `${kit}:${zone}:rooms`;
      const cached = groundCache.get(pkey);
      if (cached) return cached;
      if (typeof document === "undefined") return null;
      const w = cols * TILE;
      const h = rows * TILE;
      const cnv = document.createElement("canvas");
      cnv.width = w;
      cnv.height = h;
      const g = cnv.getContext("2d");
      if (!g) return null;
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      stampPlate(g, plate, kit, zone, w, h);
      groundCache.set(pkey, cnv);
      return cnv;
    }
    if (!plate.complete) return null;
  }
  if (!indoor) {
    const plate = usablePlate(kit, zone);
    if (plate.complete && plate.naturalWidth > 8) {
      const pkey = `${kit}:${zone}:${zone === "pad" ? "plat" : "mouth"}`;
      const cached = groundCache.get(pkey);
      if (cached) return cached;
      if (typeof document === "undefined") return null;
      const w = cols * TILE;
      const h = rows * TILE;
      const cnv = document.createElement("canvas");
      cnv.width = w;
      cnv.height = h;
      const g = cnv.getContext("2d");
      if (!g) return null;
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      stampPlate(g, plate, kit, zone, w, h);
      if (zone === "pad") paintLanding(g, kit, cols, rows, grid);
      if (kit === 1) nibiruBlue(g, w, h);
      paintMouths(g, kit, zone, cols, rows, grid);
      groundCache.set(pkey, cnv);
      return cnv;
    }
    if (!plate.complete) return null;
  }
  const grass = tileOf(kit, "grass");
  const path = tileOf(kit, "path");
  const water = tileOf(kit, "water");
  const floor = tileOf(kit, "floor");
  const loaded = indoor ? !!floor : !!(grass && path && water);
  const key = `${kit}:${zone}:roads2`;
  if (loaded) {
    const cached = groundCache.get(key);
    if (cached) return cached;
  }
  if (typeof document === "undefined") return null;
  const w = cols * TILE;
  const h = rows * TILE;
  const cnv = document.createElement("canvas");
  cnv.width = w;
  cnv.height = h;
  const g = cnv.getContext("2d", { willReadFrequently: true });
  if (!g) return null;
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";
  if (indoor) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ch = grid[r]?.[c] ?? "#";
        if (ch === "." && floor) g.drawImage(floor, c * TILE, r * TILE, TILE, TILE);
        else {
          g.fillStyle = ch === "." ? "#6b5344" : "#1a1412";
          g.fillRect(c * TILE, r * TILE, TILE, TILE);
        }
      }
    }
    if (zone === "house") {
      const wall = ["#5c4030", "#3a4460", "#454b56", "#3c5340", "#607484", "#6a5430", "#6a4e3c", "#245058", "#6a342c"][kit] || "#5c4030";
      const plaster = ["#e6d3b4", "#efe4d2", "#e4e6ec", "#e3ecd4", "#f2f6fa", "#f6e6c4", "#f0dcc6", "#e4f3f0", "#f6d0c4"][kit] || "#e6d3b4";
      const wood = ["#4a3424", "#242c40", "#2a3038", "#2a3a2a", "#3e5264", "#4a3818", "#4a3224", "#16343c", "#4a201c"][kit] || "#4a3424";
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if ((grid[r]?.[c] ?? "#") !== "#") continue;
          g.fillStyle = plaster;
          g.fillRect(c * TILE, r * TILE, TILE, TILE);
          g.fillStyle = wall;
          g.fillRect(c * TILE, r * TILE + TILE * .62, TILE, TILE * .38);
        }
      }
      for (const col of [4, 7]) {
        const wx = col * TILE + 6;
        const wy = 8;
        g.fillStyle = "#b9d7ea";
        g.fillRect(wx, wy, TILE - 12, TILE * .48);
        g.fillStyle = "rgba(255,255,255,0.4)";
        g.fillRect(wx + 3, wy + 3, TILE * .28, TILE * .14);
        g.strokeStyle = wood;
        g.lineWidth = 3;
        g.strokeRect(wx - 2, wy - 2, TILE - 8, TILE * .52);
        g.beginPath();
        g.moveTo(wx + (TILE - 12) / 2, wy - 2);
        g.lineTo(wx + (TILE - 12) / 2, wy + TILE * .46);
        g.stroke();
      }
      g.fillStyle = wood;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if ((grid[r]?.[c] ?? "#") === "#") continue;
          const x = c * TILE;
          const y = r * TILE;
          if ((grid[r - 1]?.[c] ?? "#") === "#") g.fillRect(x, y, TILE, 6);
          if ((grid[r + 1]?.[c] ?? "#") === "#") g.fillRect(x, y + TILE - 6, TILE, 6);
          if ((grid[r]?.[c - 1] ?? "#") === "#") g.fillRect(x, y, 6, TILE);
          if ((grid[r]?.[c + 1] ?? "#") === "#") g.fillRect(x, y, 6, TILE);
        }
      }
    }
    if (loaded) groundCache.set(key, cnv);
    return cnv;
  }

  const plate = (img: HTMLImageElement | null, fallback: string) => {
    const layer = document.createElement("canvas");
    layer.width = w;
    layer.height = h;
    const lg = layer.getContext("2d", { willReadFrequently: true });
    if (!lg) return new ImageData(w, h);
    lg.imageSmoothingEnabled = true;
    if (img && img.naturalWidth > 2) cover(lg, img, w, h);
    else {
      lg.fillStyle = fallback;
      lg.fillRect(0, 0, w, h);
    }
    return lg.getImageData(0, 0, w, h);
  };
  const grassPx = plate(grass, "#3f7a34");
  const pathPx = plate(path, "#8b7048");
  const waterPx = plate(water, "#2f6ea8");
  const bank = BANK[kit] ?? BANK[0];
  const br = parseInt(bank.slice(1, 3), 16);
  const bgc = parseInt(bank.slice(3, 5), 16);
  const bb = parseInt(bank.slice(5, 7), 16);
  const woods = WOODS[kit] ?? WOODS[0];

  const step = 8;
  const gw = Math.ceil(w / step) + 3;
  const gh = Math.ceil(h / step) + 3;
  const field = new Float32Array(gw * gh);
  for (let j = 0; j < gh; j++) {
    for (let i = 0; i < gw; i++) {
      const x = (i - 1) * step;
      const y = (j - 1) * step;
      field[j * gw + i] =
        Math.sin(x * 0.067 + y * 0.041) * 9 +
        Math.sin(y * 0.108 - x * 0.033) * 7 +
        Math.sin((x + y * 0.65) * 0.157) * 4.5 +
        Math.sin(x * 0.31 + 2) * Math.cos(y * 0.27) * 2.4;
    }
  }
  const wobble = (x: number, y: number) => {
    const fx = x / step + 1;
    const fy = y / step + 1;
    const i = Math.max(0, Math.min(gw - 2, Math.floor(fx)));
    const j = Math.max(0, Math.min(gh - 2, Math.floor(fy)));
    const tx = fx - Math.floor(fx);
    const ty = fy - Math.floor(fy);
    const a = field[j * gw + i];
    const b = field[j * gw + i + 1];
    const c = field[(j + 1) * gw + i];
    const d = field[(j + 1) * gw + i + 1];
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  };
  const sample = (x: number, y: number) => {
    const c = Math.floor((x + wobble(x, y)) / TILE);
    const r = Math.floor((y + wobble(y + 80, x * 0.8)) / TILE);
    return grid[r]?.[c] ?? "#";
  };

  const G = 0;
  const P = 1;
  const W = 2;
  const C = 3;
  const mats = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const ch = sample(x + 0.5, y + 0.5);
      mats[y * w + x] = ch === "w" ? W : ch === "p" ? P : ch === "#" ? C : G;
    }
  }

  const out = g.createImageData(w, h);
  const gp = grassPx.data;
  const pp = pathPx.data;
  const wp = waterPx.data;
  const od = out.data;
  const near = (x: number, y: number, rad: number) => {
    const spots = [
      [rad, 0],
      [-rad, 0],
      [0, rad],
      [0, -rad],
      [rad * 0.7, rad * 0.7],
      [-rad * 0.7, rad * 0.7],
      [rad * 0.7, -rad * 0.7],
      [-rad * 0.7, -rad * 0.7],
    ];
    for (const [dx, dy] of spots) {
      const xx = x + dx;
      const yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
      if (mats[(yy | 0) * w + (xx | 0)] === W) return true;
    }
    return false;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const m = mats[y * w + x];
      let src = gp;
      let tint = 0;
      if (m === W) src = wp;
      else if (m === P) src = pp;
      else if (m === C) tint = 1;
      const shore = m !== W && m !== C && near(x, y, 11);
      const lip = shore && near(x, y, 5);
      if (shore && m !== W) {
        const grit = lip ? 0.72 : 0.46;
        od[i] = (gp[i] * (1 - grit) + br * grit) | 0;
        od[i + 1] = (gp[i + 1] * (1 - grit) + bgc * grit) | 0;
        od[i + 2] = (gp[i + 2] * (1 - grit) + bb * grit) | 0;
        if (m === P) {
          od[i] = (od[i] * 0.45 + pp[i] * 0.55) | 0;
          od[i + 1] = (od[i + 1] * 0.45 + pp[i + 1] * 0.55) | 0;
          od[i + 2] = (od[i + 2] * 0.45 + pp[i + 2] * 0.55) | 0;
        }
        if (lip && ((x + y * 3) & 7) === 0) {
          od[i] = Math.min(255, od[i] + 50);
          od[i + 1] = Math.min(255, od[i + 1] + 54);
          od[i + 2] = Math.min(255, od[i + 2] + 48);
        }
      } else if (tint) {
        const shade = 0.78 + 0.22 * Math.sin(x * 0.05 + y * 0.02) * Math.sin(y * 0.04);
        od[i] = (gp[i] * 0.28 + woods[0] * shade) | 0;
        od[i + 1] = (gp[i + 1] * 0.28 + woods[1] * shade) | 0;
        od[i + 2] = (gp[i + 2] * 0.28 + woods[2] * shade) | 0;
      } else {
        od[i] = src[i];
        od[i + 1] = src[i + 1];
        od[i + 2] = src[i + 2];
        if (m === P && (kit === 2 || kit === 4 || kit === 6)) {
          od[i] = Math.min(255, src[i] + 28);
          od[i + 1] = Math.min(255, src[i + 1] + 28);
          od[i + 2] = Math.min(255, src[i + 2] + 24);
        }
      }
      let a = 255;
      const n = wobble(x, y);
      const lim = 16 + n * 0.45;
      const edge = Math.min(x, y, w - 1 - x, h - 1 - y);
      if (edge < lim) a = Math.max(0, Math.min(255, (edge / lim) * 255));
      od[i + 3] = a;
    }
  }
  g.putImageData(out, 0, 0);

  g.save();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((grid[r]?.[c] ?? "#") !== "#") continue;
      const jx = (hash(c, r) - 0.5) * TILE * 0.8;
      const jy = (hash(r + 3, c) - 0.5) * TILE * 0.7;
      g.fillStyle = `rgba(${woods[0]},${woods[1]},${woods[2]},0.28)`;
      g.beginPath();
      g.ellipse(c * TILE + TILE * 0.5 + jx, r * TILE + TILE * 0.45 + jy, TILE * (0.55 + hash(c + 2, r) * 0.45), TILE * (0.42 + hash(c, r + 5) * 0.35), hash(c, r) * 3, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.restore();

  if (zone === "town") {
    const cx = 11.15 * TILE;
    const cy = 6.35 * TILE;
    const rx = 3.15 * TILE;
    const ry = 2.85 * TILE;
    const stone = kit === 2 || kit === 4 || kit === 6;
    g.save();
    g.translate(cx, cy);
    g.rotate(stone ? 0 : -0.06);
    g.beginPath();
    if (stone) {
      for (let i = 0; i < 8; i++) {
        const a = -Math.PI / 8 + (i * Math.PI) / 4;
        const x = Math.cos(a) * rx;
        const y = Math.sin(a) * ry;
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.closePath();
    } else g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    g.fillStyle = stone ? "rgba(255,255,255,0.07)" : "rgba(120,86,48,0.08)";
    g.fill();
    g.lineWidth = stone ? 6 : 4;
    g.strokeStyle = stone ? "rgba(86,90,98,0.55)" : "rgba(112,84,48,0.28)";
    g.stroke();
    g.restore();
  }

  const bloom = ["#fff4c2", "#f3e27a", "#f7f7f7", "#ffd0e8", "#f4f7ff", "#ffe08a", "#f0e2c8", "#d6fff8", "#ffd0c2"][kit] ?? "#fff4c2";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = grid[r]?.[c] ?? "#";
      if (ch === "g") {
        const n = hash(c * 3 + 1, r * 5 + 2);
        const floral = kit === 1 ? 0.94 : 0.9;
        if (n > floral) {
          const x = c * TILE + TILE * (0.2 + hash(c, r + 11) * 0.6);
          const y = r * TILE + TILE * (0.25 + hash(c + 4, r) * 0.5);
          g.fillStyle = n > 0.93 ? bloom : "#fffef6";
          for (let k = 0; k < 4; k++) {
            const a = k * 1.6 + n * 4;
            g.beginPath();
            g.ellipse(x + Math.cos(a) * 3.2, y + Math.sin(a) * 2.2, 2.1, 1.3, a, 0, Math.PI * 2);
            g.fill();
          }
          g.fillStyle = "rgba(70,46,24,0.8)";
          g.beginPath();
          g.arc(x, y, 1.1, 0, Math.PI * 2);
          g.fill();
        }
        if (hash(c + 9, r + 2) > 0.96) {
          const x = c * TILE + TILE * hash(c + 1, r);
          const y = r * TILE + TILE * hash(r, c + 3);
          g.fillStyle = "rgba(70,68,64,0.55)";
          g.beginPath();
          g.ellipse(x, y, 4 + hash(c, r) * 5, 3, hash(c, r) * 2, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "rgba(230,226,216,0.35)";
          g.beginPath();
          g.ellipse(x - 1, y - 1, 1.6, 1.1, 0, 0, Math.PI * 2);
          g.fill();
        }
      }
      if (ch !== "w") continue;
      const shore = [grid[r]?.[c - 1], grid[r]?.[c + 1], grid[r - 1]?.[c], grid[r + 1]?.[c]].some((t) => t === "g" || t === "p");
      if (!shore || hash(c, r + 20) < 0.42) continue;
      const x = c * TILE + TILE * hash(c + 2, r);
      const y = r * TILE + TILE * (0.35 + hash(c, r) * 0.4);
      g.strokeStyle = "rgba(214,196,120,0.9)";
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(x, y + 6);
      g.quadraticCurveTo(x + 2, y, x - 1, y - 8);
      g.moveTo(x + 4, y + 5);
      g.quadraticCurveTo(x + 6, y, x + 3, y - 6);
      g.stroke();
    }
  }

  if (zone === "pad") paintLanding(g, kit, cols, rows, grid);
  paintMouths(g, kit, zone, cols, rows, grid);
  if (loaded) groundCache.set(key, cnv);
  return cnv;
}
