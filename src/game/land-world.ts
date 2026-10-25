import { gatherAt } from "./land-layout";
import { peopleById } from "./land-peoples";

export type Zone = "pad" | "town" | "homes" | "sanctuary" | "grounds" | "hall" | "arena" | "lab" | "house" | "fields" | "meadow" | "beach" | "cave" | "crystal" | "stalag" | "temple" | "maze" | "station" | "base" | "yard" | "bridge" | "depot";

export type PropDef = {
  id: string;
  kind: string;
  c: number;
  r: number;
  cw: number;
  ch: number;
  doorC?: number;
  doorR?: number;
  doorSpan?: number;
  block: "all" | "posts" | "none";
  hp: number;
  tall: number;
  layer: "ground" | "sort";
  label?: string;
};

export type Portal = { zone: Zone; c: number; r: number; door: number; need?: string };

export type FolkSpot = {
  id: string;
  x: number;
  y: number;
  face: number;
  pose: "stand" | "sleep" | "sit" | "kneel";
  scale: number;
  key: "" | "hall" | "arena" | "lab";
  wander: boolean;
  chat: string[];
  role: "elder" | "monk" | "scientist" | "white" | "folk" | "twin" | "farmer" | "commander" | "astronaut" | "chief" | "general" | "greeter" | "god" | "master";
  gender: "m" | "f";
  cast: "" | "yellow" | "blue" | "twin";
  era: "plain" | "future";
  beast: "" | "pet" | "mount" | "prowl";
  ride?: string;
  hostile?: boolean;
  arm?: "" | "sword" | "spear" | "plasma" | "ki";
  god?: string;
  art?: "" | "push" | "ki" | "ice";
  title?: string;
  hover?: boolean;
  vow?: boolean;
};

const TOWN = `
#########pppp###########
#ggggggggppppgggggggggg#
#ggggggggppppgggggggggg#
#gggggggpppppgggggggggg#
#pppppppppppppppppppppp#
#gpgggggggpppgggggpgggg#
#gpggggggppppgggwwwgggg#
#gpggggggppppggwwwwwggg#
#gpggggggppppgwwwwwwggg#
pppppppppppppppppppppppp
#gpggggggppppgggggggggg#
#gpggggggppppgggggggggg#
#ggggggggppppgggggggggg#
#ggggwwgggpppgggggggggg#
#gggwwwwwgpppgggggggggg#
#ggwwwwwwppppgggggggggg#
#gggwwwwwppppgggggggggg#
#########pppp###########
`.trim().split("\n");

const HOMES = `
########################
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#ggpggggggggggggggggggg#
#ggpggggggggggggggggggg#
#ggpgggggggggggggpggggg#
#ggpgggggggggggggpggggg#
pppppppppppppppppppppppp
#gggggggggggggggpgggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#wwwwwwwwwggggggggggggg#
#wwwwwwwwwwwggggggggggg#
########################
`.trim().split("\n");

const PAD = `
################pppp################
#gggggggggggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
#ggggggggggggggXSSSSXgggggggggggggg#
#ggggggggggggggXXTTXXgggggggggggggg#
#ggggggggggggggXXTTXXgggggggggggggg#
#ggggggggggggggXSSSSXgggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
pgggppppppppppppppppppppppppppppggg#
#gggggggggggggggppppggggggggggggggg#
#gwwwwwwwwggggggppppggggggggggggggg#
#gwwwwwwwwggggggppppggggggggggggggg#
#gwwwwwwwwggggggppppggggggggggggggg#
#gwwwwwwwwggggggppppggggggggggggggg#
#gwwwwwwwwggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
################pppp################
`.trim().split("\n");

const SANCTUARY = `
########################
#gggggwwwwwwwwggggggggg#
#gggwwwwwwwwwwwwwgggggg#
#ggggwwwwwwwwwwwggggggg#
#gggggggwwwwwgggggggggg#
#ggggggggwwwwgggggggggg#
#ggwwwwwwwwwwwwwwwwwwgg#
#ggggggggppppgggggggggg#
#ggggggggppppgggggggggg#
#gggggggggggggggggggggg#
#ggggggggppppgggggggggg#
#ggggggggppppgggggggggg#
#ggggggggppppgggggggggg#
#ggggggggppppgggggggggg#
#ggggggggppppgggggggggg#
#########pppp###########
`.trim().split("\n");

const GROUNDS = `
########################
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggwwwwwgggggggg#
#gggggggggwwwwwgggggggg#
pppppppppppppppppppppppp
#ggggggggggwwwwwggggggg#
#ggggggggggwwwwwggggggg#
#gggwwwwwwwgggggggggggg#
#gggwwwwwwwgggggggggggg#
########################
`.trim().split("\n");

const ROOM = `
############
#..........#
#..........#
#..........#
#..........#
#..........#
#..........#
#..........#
####....####
############
`.trim().split("\n");

const FIELDS = `
########################
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
gggggggggggggggggggggggg
#gggggggggggggggggggggg#
#wwgggggggggggggggggggg#
#wwgggggggggggggggggggg#
#wwgggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
########################
`.trim().split("\n");

const MEADOW = `
########################
#gggggggggggggggggggggg#
#ggggggggwwwwwwwggggggg#
#ggggggwwwwwwwwwwwggggg#
#ggggggwwwwwwwwwwwggggg#
#gggggggwwwwwwwwwgggggg#
#ggggggggggwwgggggggggg#
gggggggggggggggggggggggg
#gggggggggggggggggggggg#
#gggwwwwgggggggwwwwwggg#
#gggwwwwgggggggwwwwwggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
########################
`.trim().split("\n");

const BEACH = `
##########pppp##########
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
gggggggggggggggggggggggg
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
wwwwwwwwwwwwwwwwwwwwwwww
wwwwwwwwwwwwwwwwwwwwwwww
wwwwwwwwwwwwwwwwwwwwwwww
wwwwwwwwwwwwwwwwwwwwwwww
wwwwwwwwwwwwwwwwwwwwwwww
`.trim().split("\n");

const CAVE = `
####pppppppppppppppp####
###gggggggggggggggggg###
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
###gggggggggggggggggg###
####pppppppppppppppp####
`.trim().split("\n");

const CRYSTAL = `
###wwwwwwwwwgggwwwwww###
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
#wwwwwwwwwwwgggwwwwwwww#
###wwwwwwwwwgggwwwwww###
`.trim().split("\n");

const STALAG = `
########gggggggg########
#gggggggggggggggggggggg#
#gg##gggggggggggg##gggg#
#g#gggggggggggggggg#ggg#
#ggg##gggggggggg##ggggg#
#gggggggggggggggggggggg#
#g##gggggggggggggg##ggg#
#gggggggggggggggggggggg#
#ggg##gggggggggg##ggggg#
#gggggggggggggggggggggg#
#g#gggggggggggggggg#ggg#
#gg##gggggggggggg##gggg#
#gggggggggggggggggggggg#
########gggggggg########
`.trim().split("\n");

const TEMPLE = `
########################
#ggg##############ggggg#
#ggg#gggggggggggg#ggggg#
#ggg#gggggggggggg#ggggg#
#ggg#gggggggggggg#ggggg#
#ggg#gggggggggggg#ggggg#
#ggg######pppp####ggggg#
#gggggggggppppggggggggg#
#gggggggggppppggggggggg#
#gggggggggppppggggggggg#
#gggggggggppppggggggggg#
#gggggggggppppggggggggg#
#gggggggggppppggggggggg#
###########pppp#########
`.trim().split("\n");

const MAZE = `
########################################
#...........#..#.....#..............#..#
#...........#..#.....#..............#..#
####..####..#..#..#..#..####..####..#..#
#.....#........#..#.....#..#..#.....#..#
#.....#........#..#.....#..#..#.....#..#
#..##########..#..#######..#..#..####..#
#...........#..#..#........#..#..#.....#
#...........#..#..#........#..#..#.....#
#######..#..####..#..#######..#..#..#..#
#...........#........#.....#...........#
#...........#........#.....#...........#
#..#..#######..#######..#..#..#######..#
#..#..#........#..#.....#.....#........#
#..#..#........#..#.....#.....#........#
#..#..#..#######..#..##########..#######
#..#..#.....#.....#........#...........#
#..#..#.....#.....#........#...........#
#..####..#..#..#..#######..##########..#
#..#.....#.....#..#.....#...........#..#
#..#.....#.....#..#.....#...........#..#
#..#..##########..#..#..####..#..#..####
#..#..#...........#..#.....#.....#.....#
#..#..#...........#..#.....#.....#.....#
#..#..#..#######..#..####..#######..#..#
#........#........#..#.................#
#........#........#..#.................#
###################..###################
`.trim().split("\n");

const STATION_GRIDS = [
`
################pppp####################
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggppppppppppppppppppppppp#
#gggggggggggggggppppppppppppppppppppppp#
#gggggggggggggggggggggggggggggggggggppp#
#gggggggggggggggggggggggggggggggggggppp#
#gggggggggggggggggggggggggpppppppppppppp
#gggggggggggggggggggggggggpppppppppppppp
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggppppppppppppppppppppppppppggggg#
#gggggggppppppppppppppppppppppppppggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
########################################
`,
`
################pppp####################
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppppppppppppppppppppp#
#gggggggggggggggppppppppppppppppppppppp#
#gggggggggggggggggggggggggggggggggggppp#
#gggggggggggggggggggggggggggggggggggppp#
#gggggggggggggggggggggggggggggggggggppp#
#gggggggggggggggggggggggggggggggggggppp#
#gggggggggggggggggggggggggggpppppppppppp
#gggggggggggggggggggggggggggpppppppppppp
#wwwwwwwwwggggggggggggggggggggggggggggg#
#wwwwwwwwwggggggggggggggggggggggggggggg#
#wwwwwwwwwggppppppppppppppppppppppggggg#
#wwwwwwwwwggppppppppppppppppppppppggggg#
#wwwwwwwwwggggggggggggggggggggggggggggg#
#wwwwwwwwwggggggggggggggggggggggggggggg#
#wwwwwwwwwggggggggggggggggggggggggggggg#
#wwwwwwwwwggggggggggggggggggggggggggggg#
#wwwwwwwwwggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
########################################
`,
`
################pppp####################
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppppppppppppppppppppp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#gggggggppppppppppppppppppppppppppppgpp#
#gggggggggggggggggggggggggpppppppppppppp
#gggggggggggggggggggggggggpppppppppppppp
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
########################################
`,
`
################pppp####################
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppggggggggggggggggggg#
#gggggggggggggggppppppppppppppppppppppp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggggggggggggpp#
#ggggggggggggggggggggggggggppppppppppppp
#ggggggggggggggggggggggggggppppppppppppp
#gggggggggppppppppppppppppppppppppppggg#
#gggggggggppppppppppppppppppppppppppggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#wwwwwwwwwwwwwggggggggggggggwwwwwwwwwww#
#wwwwwwwwwwwwwggggggggggggggwwwwwwwwwww#
#wwwwwwwwwwwwwggggggggggggggwwwwwwwwwww#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
#wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww#
########################################
`,
].map((text) => text.trim().split("\n"));

type StationPlan = {
  c: number;
  r: number;
  cw: number;
  ch: number;
  doorC: number;
  doorR: number;
  rockets: Array<[number, number]>;
  east: number;
};

const STATION_PLAN: StationPlan[] = [
  { c: 14, r: 8, cw: 12, ch: 7, doorC: 18, doorR: 14, rockets: [[3, 3], [6, 17], [31, 2]], east: 10 },
  { c: 16, r: 6, cw: 12, ch: 8, doorC: 20, doorR: 13, rockets: [[3, 7], [21, 16], [32, 2]], east: 10 },
  { c: 12, r: 6, cw: 14, ch: 8, doorC: 17, doorR: 13, rockets: [[3, 8], [5, 17], [31, 8]], east: 15 },
  { c: 14, r: 5, cw: 13, ch: 8, doorC: 18, doorR: 12, rockets: [[3, 7], [32, 6], [20, 16]], east: 11 },
];

function stationPlan(kit = 0): StationPlan {
  return STATION_PLAN[((kit % 4) + 4) % 4];
}

const STATION = STATION_GRIDS[0];

const BASE = `
########################################
#gggggggggggggggggggggggggggggggggggggg#
#gg##########ggggppppgggg##########gggg#
#gg##########ggggppppgggg##########gggg#
#gg##########ggggppppgggg##########gggg#
#gg##########ggggppppgggg##########gggg#
#ggggggggggggggggppppgggggggggggggggggg#
#ggggggggggggggggppppgggggggggggggggggg#
#gg##########ggggppppgggg##########gggg#
#gg##########ggggppppgggg##########gggg#
#gg##########ggggppppppppppppppppppppppp
#gg##########ggggppppgggg##########gggg#
#gg##########ggggppppgggg##########gggg#
#ggggggggggggggggppppgggggggggggggggggg#
#gggggg####################gggggggggggg#
#gggggg####################gggggggggggg#
#gggggg####################gggggggggggg#
#gggggg####################gggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
########################################
`.trim().split("\n");

const YARD = `
########################
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
pgggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
########################
`.trim().split("\n");

const BRIDGE = `
##########################
#........................#
#........................#
#........................#
#........................#
#........................#
#........................#
#........................#
#........................#
#........................#
#........................#
#........................#
#........................#
#........................#
########..........########
##########################
`.trim().split("\n");

const DEPOT = `
##############
#............#
#............#
#............#
#............#
#............#
#............#
#............#
####......####
##############
`.trim().split("\n");

const GRIDS: Record<Zone, string[]> = {
  town: TOWN,
  homes: HOMES,
  pad: PAD,
  sanctuary: SANCTUARY,
  grounds: GROUNDS,
  hall: ROOM,
  arena: ROOM,
  lab: ROOM,
  house: ROOM,
  fields: FIELDS,
  meadow: MEADOW,
  beach: BEACH,
  cave: CAVE,
  crystal: CRYSTAL,
  stalag: STALAG,
  temple: TEMPLE,
  maze: MAZE,
  station: STATION,
  base: BASE,
  yard: YARD,
  bridge: BRIDGE,
  depot: DEPOT,
};

export function metrics(zone: Zone) {
  const grid = GRIDS[zone];
  return { cols: grid[0].length, rows: grid.length, grid };
}

export function groundAt(zone: Zone, c: number, r: number, kit = 0) {
  const grid = zone === "station" ? STATION_GRIDS[((kit % 4) + 4) % 4] : GRIDS[zone];
  const cols = grid[0].length;
  const rows = grid.length;
  if (c < 0 || r < 0 || c >= cols || r >= rows) return "#";
  return grid[r][c] ?? "#";
}

/** What the foot is actually touching. Pitch follows this, not the zone name. */
export function footGround(zone: string, x: number, y: number, kit = 0): string {
  if (!(zone in GRIDS)) return "grass";
  const z = zone as Zone;
  const { cols, rows } = metrics(z);
  const c = Math.floor(x * cols);
  const r = Math.floor(y * rows);
  if (propsFor(z, kit).some((p) => p.kind === "launch" && inside(p, c, r))) return "deck";
  const ch = groundAt(z, c, r, kit);
  if (ch === "w") return "water";
  if (zone === "house" || zone === "hall") return "wood";
  if (zone === "arena") return "sand";
  if (zone === "lab" || zone === "bridge" || zone === "depot") return "metal";
  if (ch === "T" || ch === "S") return "cut";
  if (ch === "p") {
    if (zone === "station" || zone === "yard") return "metal";
    if (zone === "beach") return "sand";
    if (zone === "fields" || zone === "meadow") return "soil";
    if (zone === "cave" || zone === "stalag" || zone === "temple") return "stone";
    if (zone === "crystal") return "crystal";
    if (kit === 2 || kit === 4 || kit === 7) return "metal";
    return "cut";
  }
  if (zone === "beach") return "sand";
  if (zone === "fields") return "soil";
  if (zone === "meadow" && r === 7) return "soil";
  if (zone === "cave" || zone === "stalag") return "gravel";
  if (zone === "crystal") return "crystal";
  if (zone === "temple" || zone === "maze") return "stone";
  if (zone === "station" || zone === "yard") return "cut";
  if (kit === 5 || kit === 6 || kit === 8) return "soil";
  if (kit === 1) return "moss";
  return "grass";
}

function inside(p: PropDef, c: number, r: number) {
  return c >= p.c && r >= p.r && c < p.c + p.cw && r < p.r + p.ch;
}

export function propBlocks(p: PropDef, c: number, r: number) {
  if (p.block === "none" || !inside(p, c, r)) return false;
  const span = p.doorSpan || 1;
  if (p.doorC != null && p.doorR != null && r === p.doorR && c >= p.doorC && c < p.doorC + span) return false;
  if (p.block === "posts" && c !== p.c && c !== p.c + p.cw - 1) return false;
  return true;
}

function lamp(id: string, c: number, r: number): PropDef {
  return { id, kind: "lamp", c, r, cw: 1, ch: 1, block: "all", hp: 20, tall: 1.7, layer: "sort" };
}

function campfire(id: string, c: number, r: number): PropDef {
  return { id, kind: "fire", c, r, cw: 1, ch: 1, block: "none", hp: 0, tall: 0.72, layer: "sort" };
}

function furn(id: string, kind: string, c: number, r: number, cw: number, ch: number, block: "all" | "none", tall: number, layer: "ground" | "sort" = "sort"): PropDef {
  return { id, kind, c, r, cw, ch, block, hp: 0, tall, layer };
}

function sign(id: string, c: number, r: number, label: string): PropDef {
  return { id, kind: "sign", c, r, cw: 1, ch: 1, block: "all", hp: 18, tall: 0.78, layer: "sort", label };
}

function placedLamps(zone: Zone, kit: number, fallback: Array<[number, number]>): PropDef[] {
  const spots = gatherAt(kit, zone).lamps;
  const list = spots && spots.length ? spots : fallback;
  return list.map(([c, r], i) => lamp(`lamp-${i}`, c, r));
}

function buildProps(zone: Zone, kit = 0): PropDef[] {
  const lay = gatherAt(kit, zone);
  if (zone === "town") {
    return [
      { id: "hall", kind: "hall", c: 1, r: 1, cw: 4, ch: 4, doorC: 2, doorR: 4, block: "all", hp: 150, tall: 4.6, layer: "sort" },
      { id: "lab", kind: "lab", c: 18, r: 1, cw: 4, ch: 4, doorC: 19, doorR: 4, block: "all", hp: 140, tall: 4.6, layer: "sort" },
      { id: "arch", kind: "arch", c: 9, r: 2, cw: 4, ch: 1, block: "posts", hp: 80, tall: 3.4, layer: "sort" },
      { id: "spire", kind: "spire", c: 19, r: 12, cw: 1, ch: 1, block: "all", hp: 70, tall: 3.5, layer: "sort" },
      sign("sign-homes", 1, 10, "Homes"),
      sign("sign-sanctuary", 7, 3, "Sanctuary"),
      sign("sign-arena", 21, 10, "Dojo"),
      ...placedLamps(zone, kit, [[6, 5], [15, 5], [4, 8], [14, 10], [18, 12]]),
    ];
  }
  if (zone === "grounds") {
    return [
      { id: "arena", kind: "arena", c: 16, r: 1, cw: 7, ch: 5, doorC: 19, doorR: 5, block: "all", hp: 150, tall: 4.8, layer: "sort" },
      sign("sign-town", 2, 6, "Town"),
      sign("sign-beach", 20, 9, "Beach"),
      ...(lay.fire ? [campfire("fire", lay.fire[0], lay.fire[1])] : []),
      ...placedLamps(zone, kit, [[5, 5], [8, 5], [4, 9], [18, 8]]),
    ];
  }
  if (zone === "homes") {
    return [
      { id: "house0", kind: "house", c: 2, r: 1, cw: 4, ch: 4, doorC: 3, doorR: 4, block: "all", hp: 100, tall: 4.3, layer: "sort" },
      { id: "house1", kind: "house", c: 16, r: 3, cw: 4, ch: 4, doorC: 17, doorR: 6, block: "all", hp: 100, tall: 4.3, layer: "sort" },
      { id: "house2", kind: "house", c: 10, r: 9, cw: 4, ch: 4, doorC: 11, doorR: 12, block: "all", hp: 100, tall: 4.3, layer: "sort" },
      { id: "house3", kind: "house", c: 15, r: 9, cw: 4, ch: 4, doorC: 16, doorR: 12, block: "all", hp: 100, tall: 4.3, layer: "sort" },
      sign("sign-town", 21, 9, "Town"),
      sign("sign-fields", 2, 7, "Fields"),
      ...placedLamps(zone, kit, [[8, 5], [14, 5], [6, 10], [20, 10]]),
    ];
  }
  if (zone === "pad") {
    return [
      { id: "spire", kind: "spire", c: 25, r: 19, cw: 1, ch: 1, block: "all", hp: 70, tall: 3.5, layer: "sort" },
      ...placedLamps(zone, kit, [[5, 3], [29, 3], [8, 16], [27, 16]]).filter((p) => {
        const ch = groundAt("pad", p.c, p.r);
        return ch === "g" || ch === "p" || ch === "T";
      }),
      sign("sign-station", 12, 10, "Station"),
      sign("sign-base", 4, 10, "Base"),
    ];
  }
  if (zone === "sanctuary") {
    return [
      { id: "seat-arch", kind: "arch", c: 10, r: 9, cw: 4, ch: 1, block: "posts", hp: 70, tall: 3.2, layer: "sort" },
      sign("sign", 7, 10, "Seat"),
      ...placedLamps(zone, kit, [[5, 8], [15, 8], [6, 12], [16, 12]]),
    ];
  }
  if (zone === "house") return [];
  if (zone === "hall" || zone === "lab" || zone === "arena") return [];
  if (zone === "fields") {
    return [
      sign("sign-west", 3, 5, "Meadow"),
      sign("sign-east", 20, 5, "Homes"),
      ...placedLamps(zone, kit, [[8, 5], [14, 5], [6, 7], [16, 7]]),
    ];
  }
  if (zone === "meadow") {
    return [
      sign("sign-west", 3, 6, "Fields"),
      sign("sign-east", 20, 6, "Beach"),
      ...placedLamps(zone, kit, [[6, 8], [14, 8], [18, 8]]),
    ];
  }
  if (zone === "beach") {
    return [
      sign("sign-north", 8, 2, "Cave"),
      sign("sign-west", 3, 5, "Meadow"),
      ...(lay.fire ? [campfire("fire", lay.fire[0], lay.fire[1])] : []),
      ...placedLamps(zone, kit, [[6, 4], [16, 4], [10, 7], [18, 7]]),
    ];
  }
  if (zone === "cave") {
    return [
      sign("sign", 6, 4, "Crystal"),
      lamp("lamp-a", 4, 3),
      lamp("lamp-b", 16, 3),
      lamp("lamp-c", 8, 8),
      lamp("lamp-d", 14, 8),
    ];
  }
  if (zone === "crystal") {
    return [
      sign("sign", 12, 2, "Crystal"),
      lamp("lamp-a", 12, 4),
      lamp("lamp-b", 14, 8),
    ];
  }
  if (zone === "stalag") {
    return [
      sign("sign", 10, 5, "Temple"),
      lamp("lamp-a", 4, 5),
      lamp("lamp-b", 18, 5),
      lamp("lamp-c", 8, 8),
      lamp("lamp-d", 14, 8),
    ];
  }
  if (zone === "temple") {
    return [
      sign("sign", 8, 9, "Maze"),
      lamp("lamp-a", 7, 3),
      lamp("lamp-b", 14, 3),
      lamp("lamp-c", 6, 8),
      lamp("lamp-d", 16, 8),
    ];
  }
  if (zone === "maze") {
    const piece = (id: string, kind: string, c: number, r: number, tall: number): PropDef => ({ id, kind, c, r, cw: 1, ch: 1, block: "all", hp: 0, tall, layer: "sort" });
    return [
      piece("chest", "chest", 13, 1, 1.05),
      piece("sarc-a", "sarcophagus", 13, 8, 1.25),
      piece("sarc-b", "sarcophagus", 7, 5, 1.25),
      piece("relic-a", "relic", 1, 2, 1.15),
      piece("relic-b", "relic", 4, 17, 1.15),
      piece("relic-c", "relic", 10, 26, 1.15),
      piece("pot-a", "pottery", 16, 13, 1.05),
      piece("pot-b", "pottery", 25, 4, 1.05),
      piece("pot-c", "pottery", 37, 20, 1.05),
      piece("pot-d", "pottery", 28, 17, 1.05),
    ];
  }
  if (zone === "station") {
    const plan = stationPlan(kit);
    const rocket = (id: string, c: number, r: number): PropDef => ({ id, kind: "rocket", c, r, cw: 2, ch: 2, block: "all", hp: 140, tall: 5.2, layer: "sort" });
    return [
      { id: "station", kind: "station", c: plan.c, r: plan.r, cw: plan.cw, ch: plan.ch, doorC: plan.doorC, doorR: plan.doorR, doorSpan: 2, block: "all", hp: 260, tall: 3.2, layer: "sort" },
      ...plan.rockets.map(([c, r], i) => rocket(`rocket-${i}`, c, r)),
      sign("sign", 12, 2, "Command"),
    ];
  }
  if (zone === "yard") {
    return [
      { id: "fuel", kind: "fuel", c: 8, r: 7, cw: 5, ch: 4, doorC: 10, doorR: 10, block: "all", hp: 180, tall: 4.2, layer: "sort" },
      { id: "silo-a", kind: "silo", c: 16, r: 2, cw: 2, ch: 2, block: "all", hp: 120, tall: 5.4, layer: "sort" },
      { id: "silo-b", kind: "silo", c: 19, r: 2, cw: 2, ch: 2, block: "all", hp: 120, tall: 5.4, layer: "sort" },
      { id: "silo-c", kind: "silo", c: 16, r: 4, cw: 2, ch: 2, block: "all", hp: 120, tall: 5.4, layer: "sort" },
      sign("sign", 3, 4, "Fuel"),
      lamp("lamp-a", 4, 8),
      lamp("lamp-b", 14, 8),
    ];
  }
  if (zone === "base") {
    return [
      sign("sign", 28, 13, "Base"),
      lamp("lamp-a", 8, 7),
      lamp("lamp-b", 30, 7),
      lamp("lamp-c", 10, 13),
      lamp("lamp-d", 26, 13),
    ];
  }
  if (zone === "bridge") {
    return [
      furn("screen", "screen", 6, 1, 14, 3, "all", 2.4),
      furn("con-w1", "console", 2, 4, 3, 1, "all", 1.35),
      furn("con-w2", "console", 2, 7, 3, 1, "all", 1.35),
      furn("con-w3", "console", 2, 10, 3, 1, "all", 1.35),
      furn("con-e1", "console", 21, 4, 3, 1, "all", 1.35),
      furn("con-e2", "console", 21, 7, 3, 1, "all", 1.35),
      furn("con-e3", "console", 21, 10, 3, 1, "all", 1.35),
      furn("desk-w", "desk", 8, 8, 3, 1, "all", 1.2),
      furn("desk-e", "desk", 15, 8, 3, 1, "all", 1.2),
    ].map((p) => ({ ...p, hp: 48 }));
  }
  if (zone === "depot") {
    return [
      furn("con-a", "console", 2, 2, 2, 1, "all", 1.35),
      furn("con-b", "console", 5, 2, 2, 1, "all", 1.35),
      furn("con-c", "console", 8, 2, 2, 1, "all", 1.35),
      furn("con-d", "console", 11, 2, 2, 1, "all", 1.35),
      furn("screen", "screen", 4, 1, 4, 1, "all", 1.6),
      furn("desk-w", "desk", 2, 4, 2, 1, "all", 1.2),
      furn("desk-e", "desk", 10, 4, 2, 1, "all", 1.2),
    ].map((p) => ({ ...p, hp: 48 }));
  }
  return [];
}

const propCache = new Map<string, PropDef[]>();

export function propsFor(zone: Zone, kit = 0) {
  const key = `${zone}:${kit | 0}`;
  const hit = propCache.get(key);
  if (hit) return hit;
  const list = buildProps(zone, kit | 0).filter((p) => p.kind !== "lamp");
  const all = list.concat(streetLamps(zone, list, kit | 0));
  propCache.set(key, all);
  return all;
}

/** Lamps only on grass beside a paved path, never on water, roads, or buildings. */
function streetLamps(zone: Zone, others: PropDef[], kit = 0): PropDef[] {
  if (zone === "house" || zone === "hall" || zone === "lab" || zone === "arena" || zone === "bridge" || zone === "depot" || zone === "maze") return [];
  const { cols, rows } = metrics(zone);
  const taken = (c: number, r: number) => others.some((p) => inside(p, c, r));
  const shoulders: Array<[number, number]> = [];
  const seen = new Set<string>();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (groundAt(zone, c, r, kit) !== "p") continue;
      for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as Array<[number, number]>) {
        const sc = c + dc;
        const sr = r + dr;
        const key = `${sc},${sr}`;
        if (seen.has(key)) continue;
        if (sc < 1 || sr < 1 || sc >= cols - 1 || sr >= rows - 1) continue;
        const ch = groundAt(zone, sc, sr, kit);
        if (ch !== "g") continue;
        if (taken(sc, sr)) continue;
        seen.add(key);
        shoulders.push([sc, sr]);
      }
    }
  }
  shoulders.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  const gap = cols >= 60 ? 12 : zone === "town" ? 5 : 7;
  const chosen: Array<[number, number]> = [];
  for (const spot of shoulders) {
    if (chosen.some(([x, y]) => Math.hypot(x - spot[0], y - spot[1]) < gap)) continue;
    chosen.push(spot);
  }
  return chosen.map(([c, r], i) => lamp(`lamp-${i}`, c, r));
}

function bridged(zone: Zone, c: number, r: number, dead: Set<string>) {
  return propsFor(zone).some((p) => p.kind === "bridge" && !dead.has(p.id) && inside(p, c, r));
}

export function tileBlocked(zone: Zone, c: number, r: number, dead: Set<string>, kit = 0) {
  const ch = groundAt(zone, c, r, kit);
  if (ch === "#" || ch === "X") return true;
  if (ch === "w" && !bridged(zone, c, r, dead)) return true;
  for (const p of propsFor(zone, kit)) {
    if (dead.has(p.id)) continue;
    if (p.kind === "fence" || p.kind === "bridge" || p.kind === "tree") continue;
    if (propBlocks(p, c, r)) return true;
  }
  return false;
}

export function portalAt(zone: Zone, c: number, r: number, door = 0, kit = 0): Portal | null {
  if (zone === "town") {
    if (r === 0 && c >= 9 && c <= 12) return { zone: "sanctuary", c: 10, r: 14, door: 0 };
    if (r === 17 && c >= 9 && c <= 12) return { zone: "pad", c: 17, r: 1, door: 0 };
    if (r === 9 && c === 0) return { zone: "homes", c: 22, r: 8, door: 0 };
    if (r === 9 && c === 23) return { zone: "grounds", c: 1, r: 7, door: 0 };
    if (c === 2 && r === 4) return { zone: "hall", c: 6, r: 7, door: 0, need: "hall" };
    if (c === 19 && r === 4) return { zone: "lab", c: 6, r: 7, door: 2, need: "lab" };
  } else if (zone === "grounds") {
    if (r === 7 && c === 0) return { zone: "town", c: 22, r: 9, door: 0 };
    if (r === 7 && c === 23) return { zone: "beach", c: 22, r: 6, door: 0 };
    if (c === 19 && r === 5) return { zone: "arena", c: 6, r: 7, door: 1, need: "arena" };
  } else if (zone === "homes") {
    if (r === 8 && c === 23) return { zone: "town", c: 1, r: 9, door: 0 };
    if (r === 8 && c === 0) return { zone: "fields", c: 22, r: 6, door: 0 };
    if (c === 3 && r === 4) return { zone: "house", c: 6, r: 7, door: 0, need: "house0" };
    if (c === 3 && r === 5) return { zone: "house", c: 6, r: 7, door: 0, need: "house0" };
    if (c === 17 && r === 6) return { zone: "house", c: 6, r: 7, door: 1, need: "house1" };
    if (c === 17 && r === 7) return { zone: "house", c: 6, r: 7, door: 1, need: "house1" };
    if (c === 11 && r === 12) return { zone: "house", c: 6, r: 7, door: 2, need: "house2" };
    if (c === 11 && r === 13) return { zone: "house", c: 6, r: 7, door: 2, need: "house2" };
    if (c === 16 && r === 12) return { zone: "house", c: 6, r: 7, door: 3, need: "house3" };
    if (c === 16 && r === 13) return { zone: "house", c: 6, r: 7, door: 3, need: "house3" };
  } else if (zone === "pad") {
    if (r === 0 && c >= 16 && c <= 19) return { zone: "town", c: 10, r: 16, door: 0 };
    if (r === 20 && c >= 16 && c <= 19) return { zone: "station", c: 17, r: 2, door: 0 };
    if (r === 12 && c === 0) return { zone: "base", c: 37, r: 10, door: 0 };
  } else if (zone === "station") {
    const plan = stationPlan(kit);
    if (r === 0 && c >= 16 && c <= 19) return { zone: "pad", c: 17, r: 19, door: 0 };
    if (r === plan.doorR && c >= plan.doorC && c < plan.doorC + 2) return { zone: "bridge", c: 13, r: 13, door: 0, need: "station" };
    if (c === 39 && (r === plan.east || r === plan.east + 1)) return { zone: "yard", c: 1, r: 6, door: 0 };
  } else if (zone === "base") {
    if (c === 39 && r === 10) return { zone: "pad", c: 1, r: 12, door: 0 };
  } else if (zone === "yard") {
    if (c === 0 && r === 6) return { zone: "station", c: 38, r: stationPlan(kit).east, door: 0 };
    if (c === 10 && r === 10) return { zone: "depot", c: 7, r: 6, door: 0, need: "fuel" };
  } else if (zone === "bridge") {
    if (r === 14 && c >= 8 && c <= 17) return { zone: "station", c: stationPlan(kit).doorC, r: stationPlan(kit).doorR + 1, door: 0 };
  } else if (zone === "depot") {
    if (r === 8 && c >= 4 && c <= 9) return { zone: "yard", c: 10, r: 11, door: 0 };
  } else if (zone === "sanctuary") {
    if (r === 15 && c >= 9 && c <= 12) return { zone: "town", c: 10, r: 1, door: 0 };
  } else if (zone === "fields") {
    if (r === 6 && c === 0) return { zone: "meadow", c: 22, r: 7, door: 0 };
    if (r === 6 && c === 23) return { zone: "homes", c: 1, r: 8, door: 0 };
  } else if (zone === "meadow") {
    if (r === 7 && c === 0) return { zone: "fields", c: 1, r: 6, door: 0 };
    if (r === 7 && c === 23) return { zone: "beach", c: 1, r: 6, door: 0 };
  } else if (zone === "beach") {
    if (r === 6 && c === 0) return { zone: "meadow", c: 22, r: 7, door: 0 };
    if (r === 6 && c === 23) return { zone: "grounds", c: 22, r: 7, door: 0 };
    if (r === 0 && c >= 10 && c <= 13) return { zone: "cave", c: 11, r: 12, door: 0 };
  } else if (zone === "cave") {
    if (r === 13 && c >= 4 && c <= 19) return { zone: "beach", c: 11, r: 1, door: 0 };
    if (r === 0 && c >= 4 && c <= 19) return { zone: "crystal", c: 12, r: 12, door: 0 };
  } else if (zone === "crystal") {
    if (r === 13 && c >= 11 && c <= 13) return { zone: "cave", c: 12, r: 1, door: 0 };
    if (r === 0 && c >= 11 && c <= 13) return { zone: "stalag", c: 11, r: 12, door: 0 };
  } else if (zone === "stalag") {
    if (r === 13 && c >= 8 && c <= 15) return { zone: "crystal", c: 12, r: 1, door: 0 };
    if (r === 0 && c >= 8 && c <= 15) return { zone: "temple", c: 12, r: 12, door: 0 };
  } else if (zone === "temple") {
    if (r === 13 && c >= 11 && c <= 14) return { zone: "stalag", c: 11, r: 1, door: 0 };
    if (r === 6 && c >= 10 && c <= 13) return { zone: "maze", c: 19, r: 25, door: 0 };
  } else if (zone === "maze") {
    if (r === 27 && (c === 19 || c === 20)) return { zone: "temple", c: 11, r: 7, door: 0 };
  } else if (r === 8 && c >= 5 && c <= 6 && (zone === "hall" || zone === "arena" || zone === "lab" || zone === "house")) {
    if (zone === "hall") return { zone: "town", c: 2, r: 5, door: 0 };
    if (zone === "arena") return { zone: "grounds", c: 19, r: 6, door: 1 };
    if (zone === "lab") return { zone: "town", c: 19, r: 5, door: 2 };
    const back = [
      { c: 3, r: 6 },
      { c: 17, r: 8 },
      { c: 11, r: 14 },
      { c: 16, r: 14 },
    ][door] ?? { c: 3, r: 6 };
    return { zone: "homes", c: back.c, r: back.r, door };
  }
  return null;
}

const portalCache = new Map<string, { c: number; r: number }[]>();

/** Every door and path that leaves a tile. Not the buildings themselves. */
export function portalCells(zone: Zone, door = 0, kit = 0): { c: number; r: number }[] {
  const key = `${zone}:${door | 0}:${kit | 0}`;
  const hit = portalCache.get(key);
  if (hit) return hit;
  const { cols, rows } = metrics(zone);
  const cells: { c: number; r: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (portalAt(zone, c, r, door, kit)) cells.push({ c, r });
    }
  }
  portalCache.set(key, cells);
  return cells;
}

export function centerOf(zone: Zone, c: number, r: number) {
  const { cols, rows } = metrics(zone);
  return { x: (c + 0.5) / cols, y: (r + 0.5) / rows };
}

export function anchorOf(zone: Zone, p: PropDef) {
  const { cols, rows } = metrics(zone);
  return { x: (p.c + p.cw / 2) / cols, y: (p.r + p.ch) / rows };
}

export const CYCLE = 900;

const SKY_STOPS: { p: number; name: "Day" | "Dusk" | "Night" | "Dawn"; rgb: [number, number, number]; dark: number; glow: number }[] = [
  { p: 0, name: "Dawn", rgb: [27, 40, 56], dark: 0.2, glow: 0.35 },
  { p: 0.08, name: "Day", rgb: [126, 175, 216], dark: 0, glow: 0 },
  { p: 0.42, name: "Day", rgb: [126, 175, 216], dark: 0, glow: 0 },
  { p: 0.5, name: "Dusk", rgb: [196, 106, 74], dark: 0.16, glow: 0.4 },
  { p: 0.58, name: "Dusk", rgb: [36, 20, 51], dark: 0.32, glow: 0.82 },
  { p: 0.68, name: "Night", rgb: [7, 11, 24], dark: 0.55, glow: 1 },
  { p: 0.88, name: "Night", rgb: [7, 11, 24], dark: 0.55, glow: 1 },
  { p: 0.94, name: "Dawn", rgb: [48, 42, 72], dark: 0.28, glow: 0.5 },
  { p: 1, name: "Dawn", rgb: [27, 40, 56], dark: 0.2, glow: 0.35 },
];

function skyEase(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

export function skyLook(clock: number) {
  const p = ((clock % CYCLE) + CYCLE) % CYCLE / CYCLE;
  let i = 0;
  while (i < SKY_STOPS.length - 2 && p >= SKY_STOPS[i + 1].p) i++;
  const a = SKY_STOPS[i];
  const b = SKY_STOPS[i + 1];
  const t = skyEase((p - a.p) / Math.max(0.0001, b.p - a.p));
  return {
    name: t < 0.5 ? a.name : b.name,
    rgb: a.rgb.map((v, k) => Math.round(v + (b.rgb[k] - v) * t)) as [number, number, number],
    dark: a.dark + (b.dark - a.dark) * t,
    glow: a.glow + (b.glow - a.glow) * t,
    p,
  };
}

export function skyName(clock: number): "Day" | "Dusk" | "Night" | "Dawn" {
  return skyLook(clock).name;
}

export function nightNow(clock: number) {
  const p = ((clock % CYCLE) + CYCLE) % CYCLE / CYCLE;
  return p >= 0.64 && p < 0.92;
}

export function seatHere(zone: Zone, c: number, r: number) {
  return zone === "sanctuary" && r >= 7 && r <= 8 && c >= 11 && c <= 12;
}

function welcome(place: string) {
  const name = place || "this world";
  return [
    `Welcome to ${name}.`,
    "That cloak is doing a lot of work.",
    "Wave if you are friendly. Or if the cloak is stuck.",
    "I fixed the fence. It will still break.",
    "The sky changed when you arrived. Rude, but impressive.",
    "Are you the one they spoke of, or just dressed for it?",
  ];
}

function at(zone: Zone, id: string, c: number, r: number, face: number, extra: Partial<FolkSpot> = {}): FolkSpot {
  const pos = centerOf(zone, c, r);
  return {
    id,
    x: pos.x,
    y: pos.y,
    face,
    pose: "stand",
    scale: 1,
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
    ...extra,
  };
}

function mixHash(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return h >>> 0;
}

export type TitanPlant = { c: number; r: number; variant: number; monks: number };

const TITAN_TILES: Array<[number, number]> = [
  [6, 8],
  [4, 6],
  [15, 5],
  [17, 10],
  [5, 11],
  [16, 12],
  [3, 3],
  [8, 12],
];

/** About 15% of worlds grow one sky-tree. The spot is stable for that planet. */
export function titanPlant(place: string): TitanPlant | null {
  const name = String(place || "").trim();
  if (!name) return null;
  const h = mixHash(`${name}:titan`);
  if (h % 100 >= 15) return null;
  const open = TITAN_TILES.filter(([c, r]) => {
    const ch = groundAt("town", c, r);
    return ch === "g" || ch === "p";
  });
  const list = open.length ? open : TITAN_TILES;
  const square = ((h >>> 8) & 1) === 0;
  const spot = square ? (list.find(([c, r]) => c === 6 && r === 8) || list[0]) : list[(h >>> 4) % list.length];
  return { c: spot[0], r: spot[1], variant: (h >>> 12) % 4, monks: 3 + ((h >>> 16) % 3) };
}

const TITAN_WORSHIP = [
  "We kneel. The sky-tree does not.",
  "It was here before the hall. Leave it standing.",
  "This is the height of the town. We keep watch on our knees.",
  "Do not cut it. The square would have no sky.",
];

const TITAN_GRUDGE = [
  "You destroyed it. We will say that until the end of this world.",
  "The sky-tree is gone, and you are the one who felled it.",
  "We knelt to it. You cut it down. That is not forgotten.",
  "The town remembers. You destroyed the colossus.",
];

export function titanMonks(plant: TitanPlant, fallen: boolean): FolkSpot[] {
  const offs: Array<[number, number]> = [[-1, 0], [1, 0], [0, 1], [0, -1], [-1, 1], [1, 1], [-2, 0], [2, 0], [0, 2], [-1, -1]];
  const cells: Array<[number, number]> = [];
  for (const [dc, dr] of offs) {
    const c = plant.c + dc;
    const r = plant.r + dr;
    if (c === plant.c && r === plant.r) continue;
    const ch = groundAt("town", c, r);
    if (ch !== "g" && ch !== "p") continue;
    cells.push([c, r]);
    if (cells.length >= plant.monks) break;
  }
  return cells.map(([c, r], i) => {
    const dx = plant.c - c;
    const dy = plant.r - r;
    const face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : dy < 0 ? 3 : 0;
    return at("town", `grove-monk-${i}`, c, r, face, {
      role: "monk",
      gender: "m",
      cast: "blue",
      pose: fallen ? "stand" : "kneel",
      wander: false,
      hostile: fallen,
      chat: fallen ? TITAN_GRUDGE : TITAN_WORSHIP,
    });
  });
}

/** Rockets are always large. Some worlds cannot fit theirs on the screen. Some fly exotic ships instead. */
export function rocketLook(place: string): { ship: number; scale: number } {
  const h = mixHash(`${String(place || "world").trim()}:rocket`);
  const roll = h % 100;
  if (roll < 34) return { ship: 1 + (h % 3), scale: 1 };
  if (roll < 62) return { ship: 0, scale: 1.9 };
  return { ship: 0, scale: 1.08 };
}

const GREET = [
  "Hello.",
  "Welcome.",
  "Please stay for a while.",
  "Thank you for your blessings.",
  "Please help us.",
  "Please don't be gone long.",
  "It is good that you came.",
  "We are glad you are here.",
  "Bless this place, if you will.",
  "The day is kinder with you in it.",
  "Rest, if you are tired.",
  "We saved a place for you.",
  "You are welcome among us.",
  "May your road be light.",
  "Thank you for seeing us.",
  "We hoped you would come.",
  "Stay as long as the sky allows.",
  "Your presence is a kindness.",
  "Please remember us.",
  "We will keep a light for you.",
  "Be well.",
  "If you need anything, you have only to ask.",
  "The house is open to you.",
  "Please do not leave before you have rested.",
  "We bow to your coming.",
  "It is an honor.",
  "Take what peace you need.",
  "You honor this place by standing in it.",
  "Hello. We are glad.",
  "Come in. There is no hurry.",
];

function greetLines(id: string, role: string) {
  const h = mixHash(id + ":" + role);
  const a = GREET[h % GREET.length];
  const b = GREET[(h >>> 5) % GREET.length];
  const lines = a === b ? [a] : [a, b];
  if (role === "monk") lines.unshift("The One. I know you.");
  else if (role === "greeter") lines.unshift("Welcome. The fruit is for you.");
  else if (role === "general") lines.unshift("Welcome. Walk where you like.");
  else if (role === "commander") lines.unshift("Welcome aboard.");
  else if (role === "chief") lines.unshift("Welcome. You are expected.");
  else if (role === "farmer") lines.unshift("Hello. The fields can wait.");
  else if (role === "elder") lines.unshift("You are welcome here.");
  else if (role === "astronaut") lines.unshift("Welcome. The sky can wait.");
  else lines.unshift("Hello.");
  return lines;
}

type GodDef = { id: string; title: string; art: "push" | "ki" | "ice"; gender: "m" | "f"; line: string };

const GODS: GodDef[] = [
  { id: "zeus", title: "Zeus", art: "ki", gender: "m", line: "The thunder knows you. Stay, if you are peaceful." },
  { id: "hera", title: "Hera", art: "push", gender: "f", line: "You are welcome in my house. Please stay for a while." },
  { id: "poseidon", title: "Poseidon", art: "ice", gender: "m", line: "The sea is calm. Do not make me raise it." },
  { id: "athena", title: "Athena", art: "ki", gender: "f", line: "Wisdom bows to you. Please help us, if you will." },
  { id: "apollo", title: "Apollo", art: "ki", gender: "m", line: "The light is glad you came. Thank you for your blessings." },
  { id: "artemis", title: "Artemis", art: "ice", gender: "f", line: "I see you. The grove is quiet. Please don't be gone long." },
  { id: "ares", title: "Ares", art: "push", gender: "m", line: "I do not draw first. You may pass." },
  { id: "ra", title: "Ra", art: "ki", gender: "m", line: "The sun sees you. Walk in its warmth." },
  { id: "osiris", title: "Osiris", art: "push", gender: "m", line: "Life and the dark both greet you. Stay a while." },
  { id: "isis", title: "Isis", art: "ki", gender: "f", line: "I know your name. Please help us." },
  { id: "horus", title: "Horus", art: "ki", gender: "m", line: "The sky is open. You are welcome under it." },
  { id: "anubis", title: "Anubis", art: "push", gender: "m", line: "I keep the threshold. You may cross it in peace." },
  { id: "thoth", title: "Thoth", art: "ki", gender: "m", line: "I have written that you would come. Thank you for your blessings." },
  { id: "set", title: "Set", art: "ice", gender: "m", line: "The storm sleeps. Do not wake it." },
  { id: "brahma", title: "Brahma", art: "push", gender: "m", line: "Creation pauses to greet you. Please stay." },
  { id: "vishnu", title: "Vishnu", art: "push", gender: "m", line: "Balance holds. You are welcome in it." },
  { id: "shiva", title: "Shiva", art: "ki", gender: "m", line: "I am still. Be still with me, if you can." },
  { id: "ganesha", title: "Ganesha", art: "push", gender: "m", line: "Obstacles step aside. Hello." },
  { id: "hanuman", title: "Hanuman", art: "push", gender: "m", line: "I serve. If you need strength, ask." },
  { id: "durga", title: "Durga", art: "ki", gender: "f", line: "I guard this place. You may enter in peace." },
  { id: "lakshmi", title: "Lakshmi", art: "ki", gender: "f", line: "Fortune smiles. Thank you for your blessings." },
];

/** Fifteen percent of worlds host one god. The first world always has theirs in the sanctuary. */
export function godVisit(place: string, zone: Zone, first = false): FolkSpot[] {
  const roll = mixHash((place || "world") + ":god");
  const forced = !!first && zone === "sanctuary";
  if (!forced && roll % 100 >= 15) return [];
  const god = GODS[(roll >>> 8) % GODS.length];
  const where = (roll >>> 16) % 10;
  const home: Zone = forced ? "sanctuary" : where === 0 ? "town" : where <= 4 ? "temple" : "sanctuary";
  if (zone !== home) return [];
  const lay = home === "sanctuary"
    ? { c: 12, r: 9, monks: [[10, 9], [14, 9], [12, 10]] }
    : home === "temple"
      ? { c: 8, r: 4, monks: [[6, 4], [10, 4], [8, 5]] }
      : { c: 6, r: 5, monks: [[4, 5], [8, 5], [15, 5]] };
  const hover = ((roll >>> 4) & 1) === 0;
  const deity = at(home, `god-${god.id}`, lay.c, lay.r, 0, {
    role: "god",
    god: god.id,
    art: god.art,
    title: god.title,
    gender: god.gender,
    wander: false,
    hover,
    scale: 1.08,
    chat: [],
  });
  const n = 2 + ((roll >>> 12) & 1);
  const monks: FolkSpot[] = [];
  for (let i = 0; i < n; i++) {
    const [c, r] = lay.monks[i];
    monks.push(at(home, `god-monk-${god.id}-${i}`, c, r, 0, {
      role: "monk",
      gender: "m",
      pose: "kneel",
      wander: false,
      vow: true,
      scale: 1,
      chat: [],
    }));
  }
  return [deity, ...monks];
}

/** The god who already lives here, if this world has one. Same roll as a visit. */
export function residentGod(place: string, first = false): GodDef | null {
  const roll = mixHash((place || "world") + ":god");
  if (!first && roll % 100 >= 15) return null;
  return GODS[(roll >>> 8) % GODS.length] ?? null;
}

/** Five percent of dojos are kept by a god. The same world always has the same master. */
export function dojoMasterGod(place: string, first = false): GodDef | null {
  const roll = mixHash(`${place || "world"}:dojo-master`);
  if (roll % 100 >= 5) return null;
  const residentRoll = mixHash(`${place || "world"}:god`);
  const resident = first || residentRoll % 100 < 15 ? GODS[(residentRoll >>> 8) % GODS.length] : null;
  let i = (roll >>> 8) % GODS.length;
  if (resident && GODS[i]?.id === resident.id) i = (i + 1) % GODS.length;
  return GODS[i] ?? null;
}
export function invasionGod(place: string, seed: number, avoid = ""): GodDef {
  const roll = mixHash(`${place || "world"}:invade:${seed | 0}`);
  let i = roll % GODS.length;
  if (GODS[i]?.id === avoid) i = (i + 1 + (roll % Math.max(1, GODS.length - 1))) % GODS.length;
  if (GODS[i]?.id === avoid) i = (i + 1) % GODS.length;
  return GODS[i] ?? GODS[0];
}

export function planInvasion(place: string, seed: number, first: boolean, withGod: boolean) {
  const defender = residentGod(place, first);
  const invader = withGod ? invasionGod(place, seed, defender?.id || "") : null;
  return { seed, god: !!invader, defender, invader };
}

/** Who lives here depends on how many stars the world has, and whether it is rural or advanced. */
export function dressSpots(spots: FolkSpot[], stars: number, kit: number) {
  const s = Math.max(1, Math.min(7, Math.floor(stars) || 1));
  const era: FolkSpot["era"] = s >= 4 ? "future" : "plain";
  const rural = kit === 1 || kit === 3 || kit === 6 || kit === 8;
  const advanced = kit === 0 || kit === 2 || kit === 4 || kit === 5 || kit === 7;
  const bag: FolkSpot["role"][] = [];
  const push = (role: FolkSpot["role"], n: number) => {
    for (let i = 0; i < n; i++) bag.push(role);
  };
  push("monk", s <= 1 ? 9 : s <= 3 ? 4 : 2);
  push("elder", (rural ? 5 : 2) + (s <= 2 ? 2 : 0));
  push("scientist", (advanced ? 4 : 2) + (s >= 6 ? 3 : s >= 4 ? 2 : 0));
  push("white", 3);
  if (s <= 1) push("monk", 4);
  if (!bag.length) bag.push("monk", "elder", "scientist");
  const say: Record<string, string> = {
    elder: era === "future" ? "The robes are newer. The counsel is not." : "I keep what this world remembers.",
    monk: "Stillness is a kind of strength.",
    scientist: era === "future" ? "The cloth is new. The work is the same." : "The instruments are awake.",
    white: "The light answers, if you are gentle.",
    twin: "Another color. The same hands.",
    folk: "",
  };
  for (const spot of spots) {
    if (spot.role === "god" || spot.role === "master" || spot.vow || spot.id.startsWith("god-monk") || spot.id.startsWith("dojo-")) continue;
    spot.era = era;
    if (spot.hostile) {
      if (spot.arm === "plasma") {
        spot.cast = "yellow";
        spot.role = "scientist";
      } else if (spot.arm === "ki") {
        spot.cast = "blue";
        spot.role = "monk";
        spot.gender = "m";
      } else if (spot.beast) {
        spot.role = "folk";
        spot.cast = "";
      } else {
        spot.role = "folk";
        spot.cast = "";
        spot.gender = mixHash(spot.id + "g") % 2 === 0 ? "f" : "m";
      }
      continue;
    }
    if (spot.beast) {
      if (kit <= 1 && spot.beast === "prowl") spot.beast = "pet";
      spot.role = "folk";
      spot.cast = "";
      if (spot.ride) spot.chat = [];
      continue;
    }
    if (spot.ride) {
      spot.role = "folk";
      spot.cast = "";
      spot.wander = false;
      spot.gender = mixHash(spot.id + "g") % 2 === 0 ? "f" : "m";
      continue;
    }
    if (spot.role === "commander" || spot.role === "astronaut" || spot.role === "chief") {
      spot.cast = "";
      spot.era = "future";
      continue;
    }
    if (spot.id.startsWith("home-")) {
      spot.role = "folk";
      spot.cast = "";
      continue;
    }
    if (spot.role === "farmer" || spot.id.startsWith("farm")) {
      spot.role = "farmer";
      spot.cast = "";
      spot.gender = mixHash(spot.id + "g") % 2 === 0 ? "f" : "m";
      continue;
    }
    if (spot.scale < 0.85) {
      spot.role = "folk";
      spot.gender = "f";
      spot.cast = "";
      continue;
    }
    if (spot.id === "k-hall") {
      spot.role = "elder";
      spot.gender = "m";
      spot.cast = "";
    } else if (spot.id === "k-lab") {
      spot.role = "scientist";
      spot.gender = "f";
      spot.cast = "yellow";
    } else if (spot.id === "k-arena") {
      if (s >= 7) {
        spot.role = "twin";
        spot.gender = "m";
        spot.cast = "twin";
      } else {
        spot.role = "monk";
        spot.gender = "m";
        spot.cast = "blue";
      }
    } else if (spot.id === "pilgrim") {
      spot.role = "monk";
      spot.gender = "m";
      spot.cast = "blue";
    } else {
      const role = bag[mixHash(spot.id) % bag.length] ?? "folk";
      spot.role = role;
      if (role === "monk") {
        spot.gender = "m";
        spot.cast = "blue";
      } else if (role === "white") {
        spot.gender = "f";
        spot.cast = "yellow";
      } else if (role === "scientist") {
        const female = mixHash(spot.id + "g") % 2 === 0;
        spot.gender = female ? "f" : "m";
        spot.cast = female ? "yellow" : "";
      } else {
        spot.gender = mixHash(spot.id + "g") % 2 === 0 ? "f" : "m";
        spot.cast = "";
      }
    }
    const line = say[spot.role];
    if (line) spot.chat = [...spot.chat, line];
  }
  for (const spot of spots) {
    if (spot.beast || spot.role === "god" || spot.role === "master" || spot.hostile || spot.vow || spot.id.startsWith("god-monk") || spot.id.startsWith("dojo-") || spot.id === "k-arena") continue;
    spot.chat = greetLines(spot.id, spot.role);
  }
  return spots;
}

function beastsOf(zone: Zone): FolkSpot[] {
  if (zone === "town") {
    return [at("town", "pet-town", 3, 13, 2, { beast: "pet", wander: true, scale: 0.72, chat: [] })];
  }
  if (zone === "homes") {
    return [
      at("homes", "pet-homes", 5, 10, 2, { beast: "pet", wander: true, scale: 0.72, chat: [] }),
      at("homes", "mount-homes", 19, 7, 1, { beast: "mount", wander: true, scale: 1.05, chat: [] }),
      at("homes", "rider-homes", 19, 7, 1, { ride: "mount-homes", chat: ["He goes where the grass is. I go where he goes.", "If you want the road, walk. This one already took the view."] }),
    ];
  }
  if (zone === "grounds") {
    return [
      at("grounds", "pet-grounds", 10, 3, 0, { beast: "pet", wander: true, scale: 0.74, chat: [] }),
      at("grounds", "prowl-grounds", 20, 4, 1, { beast: "prowl", wander: true, scale: 0.9, chat: ["It is watching. It has not decided you are food.", "Leave it alone and it will return the favor. Probably."] }),
    ];
  }
  if (zone === "sanctuary") {
    return [at("sanctuary", "pet-sanct", 4, 11, 2, { beast: "pet", wander: true, scale: 0.72, chat: [] })];
  }
  if (zone === "fields") {
    return [
      at("fields", "pet-fields", 8, 7, 2, { beast: "pet", wander: true, scale: 0.72, chat: [] }),
      at("fields", "pet-fields-b", 4, 4, 1, { beast: "pet", wander: true, scale: 0.7, chat: [] }),
      at("fields", "pet-fields-c", 18, 4, 2, { beast: "pet", wander: true, scale: 0.68, chat: [] }),
      at("fields", "mount-fields", 16, 8, 1, { beast: "mount", wander: true, scale: 1.05, chat: [] }),
      at("fields", "mount-fields-b", 6, 10, 0, { beast: "mount", wander: true, scale: 1.02, chat: [] }),
      at("fields", "prowl-fields", 20, 10, 1, { beast: "prowl", wander: true, scale: 0.86, chat: ["It keeps to the rows.", "The crops are not the point. You are."] }),
      at("fields", "rider-fields", 16, 8, 1, { ride: "mount-fields", chat: ["The rows look better from up here. My back agrees.", "He knows the pond. I know when to stop him."] }),
    ];
  }
  if (zone === "meadow") {
    return [
      at("meadow", "prowl-meadow", 4, 8, 2, { beast: "prowl", wander: true, scale: 0.88, chat: ["The meadow is open. The animal is not sure about you."] }),
      at("meadow", "prowl-meadow-b", 18, 4, 1, { beast: "prowl", wander: true, scale: 0.84, chat: ["Two of them. They do not share."] }),
      at("meadow", "pet-meadow", 8, 10, 0, { beast: "pet", wander: true, scale: 0.7, chat: [] }),
      at("meadow", "pet-meadow-b", 20, 10, 2, { beast: "pet", wander: true, scale: 0.68, chat: [] }),
      at("meadow", "mount-meadow", 6, 5, 1, { beast: "mount", wander: true, scale: 1.04, chat: [] }),
    ];
  }
  if (zone === "beach") {
    return [
      at("beach", "pet-beach", 6, 4, 2, { beast: "pet", wander: true, scale: 0.74, chat: [] }),
      at("beach", "pet-beach-b", 16, 4, 1, { beast: "pet", wander: true, scale: 0.7, chat: [] }),
      at("beach", "prowl-beach", 4, 7, 0, { beast: "prowl", wander: true, scale: 0.86, chat: ["It stays on the sand.", "The water is not its idea."] }),
    ];
  }
  if (zone === "cave") {
    return [
      at("cave", "prowl-cave", 16, 6, 1, { beast: "prowl", wander: true, scale: 0.9, chat: ["Something lives in the dark. It is not hungry yet."] }),
      at("cave", "prowl-cave-b", 8, 8, 2, { beast: "prowl", wander: true, scale: 0.84, chat: ["A second pair of eyes. Also not hungry."] }),
      at("cave", "pet-cave", 12, 4, 0, { beast: "pet", wander: true, scale: 0.68, chat: [] }),
    ];
  }
  if (zone === "crystal") {
    return [
      at("crystal", "prowl-crystal", 8, 6, 2, { beast: "prowl", wander: true, scale: 0.86, chat: ["It walks the dark strip. The crystals are not food."] }),
      at("crystal", "pet-crystal", 16, 8, 1, { beast: "pet", wander: true, scale: 0.7, chat: [] }),
    ];
  }
  if (zone === "stalag") {
    return [
      at("stalag", "prowl-stalag", 6, 6, 2, { beast: "prowl", wander: true, scale: 0.88, chat: ["The spikes are stone. The animal is not."] }),
      at("stalag", "prowl-stalag-b", 18, 8, 1, { beast: "prowl", wander: true, scale: 0.84, chat: ["It keeps its distance. So should you."] }),
    ];
  }
  return [];
}

function farmersOf(zone: Zone): FolkSpot[] {
  const lines = [
    "If it grows, I take the credit. If it dies, it was the weather.",
    "The rows are straight. My back is not.",
    "Do not step in the furrow. I just made it look accidental.",
  ];
  if (zone === "fields") {
    return [
      at("fields", "farm-a", 6, 4, 0, { role: "farmer", wander: true, chat: lines }),
      at("fields", "farm-b", 14, 4, 0, { role: "farmer", wander: true, chat: ["These stalks hum if you listen. I do not.", ...lines] }),
      at("fields", "farm-c", 10, 9, 2, { role: "farmer", wander: true, chat: ["The lower rows drink from the pond. I do the rest.", ...lines] }),
    ];
  }
  return [];
}

const CURSE = [
  "The Accursed One.",
  "You pulled the stars down. We will not forget.",
  "Four stars. Not one word of peace before that.",
  "Leave, Accursed One, or be carried out.",
];

function armsFor(kit: number): Array<"" | "sword" | "spear" | "plasma" | "ki"> {
  if (kit <= 1) return ["sword", "spear", "sword", "spear"];
  if (kit === 2 || kit === 7) return ["plasma", "plasma", "sword", "ki"];
  if (kit === 4) return ["sword", "ki", "spear", "sword"];
  if (kit === 5) return ["ki", "plasma", "ki", "spear"];
  return ["spear", "sword", "spear", "ki"];
}

function soldier(zone: Zone, id: string, c: number, r: number, arm: "" | "sword" | "spear" | "plasma" | "ki" | "beast"): FolkSpot {
  if (arm === "beast") {
    return at(zone, id, c, r, 2, {
      beast: "prowl",
      hostile: true,
      wander: true,
      scale: 0.95,
      chat: ["It was loosed when the stars fell.", "The Accursed One. Hold."],
    });
  }
  return at(zone, id, c, r, 2, {
    arm,
    hostile: true,
    wander: true,
    chat: arm === "ki"
      ? ["The seat is shut. The Accursed One does not meditate here.", "Stillness is over. We answer with the light."]
      : arm === "plasma"
        ? ["Plasma up. The Accursed One is on the ground.", "The station remembers who broke it."]
        : ["Spears and swords for the Accursed One.", "You are named. We do not un-name you."],
  });
}

export function curseSpots(spots: FolkSpot[], zone: Zone, kit: number): FolkSpot[] {
  const arms = armsFor(kit);
  if (zone === "pad") {
    return [
      soldier("pad", "sol-a", 8, 6, arms[0]),
      soldier("pad", "sol-b", 26, 6, arms[1]),
      soldier("pad", "sol-c", 10, 16, arms[2]),
      soldier("pad", "sol-d", 30, 4, "beast"),
    ];
  }
  if (zone === "sanctuary") {
    return [
      soldier("sanctuary", "sol-a", 6, 9, arms[3] || "ki"),
      soldier("sanctuary", "sol-b", 16, 9, "ki"),
      soldier("sanctuary", "sol-c", 8, 12, arms[0]),
      soldier("sanctuary", "sol-d", 18, 12, "beast"),
    ];
  }
  if (zone === "station") {
    return [
      soldier("station", "sol-a", 10, 16, "plasma"),
      soldier("station", "sol-b", 28, 16, arms[0]),
      soldier("station", "sol-c", 22, 18, "beast"),
    ];
  }
  return spots.map((spot) => ({
    ...spot,
    hostile: true,
    pose: "stand" as const,
    chat: CURSE,
    ride: "",
    beast: spot.beast === "pet" ? "prowl" : spot.beast,
  }));
}

const FIRE_LINES = [
  ["The fire is the point. The smoke is the atmosphere.", "The road is right there when you have had enough."],
  ["I brought the wood. They brought the opinions.", "Move your boots. The embers are ambitious."],
  ["Someone has to watch that it stays a fire.", "Pull up a stone. The ground is the seating."],
];

function crowd(zone: Zone, kit: number, which: "fire"): FolkSpot[] {
  const lay = gatherAt(kit, zone);
  const folk = lay.fireFolk;
  if (!folk || !folk.length) return [];
  return folk.map((spot, i) => at(zone, `${which}-${i}`, spot[0], spot[1], spot[2], {
    pose: spot[3],
    chat: FIRE_LINES[Math.min(i, FIRE_LINES.length - 1)],
  }));
}

export function folkSpots(zone: Zone, night: boolean, door: number, place: string, kit = 0): FolkSpot[] {
  const hey = welcome(place);
  if (zone === "town") {
    const pets = beastsOf("town");
    if (night) {
      return [at("town", "guard", 11, 14, 0, { chat: ["The houses are dark.", "Most of them are in bed.", "Even the dog is off the clock."] }), ...pets];
    }
    return [
      at("town", "v0", 7, 6, 2, { wander: true, chat: [...hey, "The hall is west. The lab is east. My sense of direction is mostly a rumor."] }),
      at("town", "v1", 11, 7, 0, { wander: true, chat: [...hey, "Homes are west. Sanctuary is north. The dojo is a walk east, if your knees agree."] }),
      at("town", "v2", 20, 12, 1, { wander: true, chat: ["The river cuts the east road. Stay on the path where it crosses.", "You can walk the grass if you like. The grass will complain."] }),
      at("town", "sq0", 9, 8, 2, { gender: "f", wander: true, chat: ["The square is the wide part of the road. We use all of it.", ...hey] }),
      at("town", "sq1", 14, 8, 1, { gender: "f", wander: true, chat: ["I came for the market. The market is whoever is standing here.", "Your cloak has its own weather."] }),
      at("town", "sq2", 10, 11, 0, { gender: "f", wander: true, chat: ["North is the sanctuary. South is where you landed.", "Stay on the pale stones. They know the way out."] }),
      at("town", "sq3", 13, 11, 3, { gender: "f", chat: ["We fill the square on purpose. An empty square looks like a mistake."] }),
      at("town", "sq4", 8, 10, 2, { wander: true, chat: ["The hall is west. If the door is shut, the building is still listening."] }),
      at("town", "sq5", 16, 10, 1, { gender: "f", wander: true, chat: ["East road for the grounds. The river is only a rumor until you see it."] }),
      ...pets,
    ];
  }
  if (zone === "grounds") {
    const pets = beastsOf("grounds");
    const camp = crowd("grounds", kit, "fire");
    if (night) return [at("grounds", "guard", 5, 7, 2, { chat: ["The pit is dark.", "Town is back across the river. The crops can wait."] }), ...camp, ...pets];
    return [
      at("grounds", "v0", 4, 7, 2, { wander: true, chat: [...hey, "The dojo is up the path. The beach is the long walk east."] }),
      at("grounds", "v1", 15, 4, 1, { wander: true, chat: ["I walk out here when the town feels small.", "The pond is not a shortcut. The road under it is."] }),
      ...camp,
      ...pets,
    ];
  }
  if (zone === "homes") {
    const pets = beastsOf("homes");
    if (night) return pets;
    return [
      at("homes", "r0", 6, 5, 2, { wander: true, chat: [...hey, "The children play until dusk. The weeds play all day."] }),
      at("homes", "r1", 1, 6, 0, { chat: ["Four houses, and none of them share a wall. We tried sharing. It went badly.", "I water the lane every morning. The lane is ungrateful."] }),
      at("homes", "r2", 10, 8, 2, { chat: ["We were just talking.", "You wear the night even in the day. Bold."] }),
      at("homes", "r3", 12, 8, 1, { scale: 0.72, chat: ["Hi.", "Your cloak is huge.", "I have to be home when it gets dark. The cloak does not."] }),
      at("homes", "r5", 8, 7, 2, { wander: true, chat: ["The pond is only for looking.", "The fields start at the west end of this road."] }),
      at("homes", "r6", 12, 13, 3, { chat: ["I sit by the water in the afternoon.", "If a horse looks at you, look back. It is polite.", ...hey] }),
      at("homes", "r7", 20, 8, 1, { wander: true, chat: ["Some of us have families. Some of us have a horse and a rider.", "Town is back east."] }),
      ...pets,
    ];
  }
  if (zone === "house") {
    const who = peopleById(kit | 0);
    const kind = who.species.replace(/-/g, " ");
    const alien = (kit | 0) > 1;
    const lines = alien
      ? [
          `This room was built for the ${kind}. The floor, the fire, the beds.`,
          `We are ${kind}. The house keeps our shape.`,
          `${place || "This world"} sleeps in rooms like this.`,
        ]
      : [
          "The fire is down. The beds are claimed.",
          "Come in. The floor is swept, more or less.",
          "Four houses on the lane. This one is spoken for.",
        ];
    const beds = [
      { id: "home-w", c: 2, r: 3, face: 1, gender: "f" as const },
      { id: "home-e", c: 9, r: 3, face: 2, gender: "m" as const },
    ];
    const up = [
      { id: "home-c", c: 5, r: 5, face: 0, gender: "f" as const },
      { id: "home-d", c: 8, r: 6, face: 1, gender: "m" as const },
    ];
    if (night) {
      const n = 2 + ((Math.abs(kit) + door) % 3);
      const sleepers = beds.map((b) => at("house", b.id, b.c, b.r, b.face, {
        pose: "sleep",
        gender: b.gender,
        wander: false,
        chat: ["I was asleep.", ...lines],
      }));
      const wake = up.map((b) => at("house", b.id, b.c, b.r, b.face, {
        pose: "stand",
        gender: b.gender,
        wander: false,
        chat: lines,
      }));
      return [...sleepers, ...wake].slice(0, n);
    }
    const n = (Math.abs(kit) + door * 2) % 3;
    return up.slice(0, n).map((b) => at("house", b.id, b.c, b.r, b.face, {
      pose: "stand",
      gender: b.gender,
      wander: false,
      chat: lines,
    }));
  }
  if (zone === "hall") {
    return [
      at("hall", "k-hall", 6, 5, 0, { key: "hall", chat: ["The hall is open, whenever you are ready.", "I only came in to ask a question. I stayed for the chairs.", `Welcome to ${place || "the hall"}.`] }),
      at("hall", "h1", 2, 2, 2, { wander: true, chat: ["Meetings last until the tea is gone.", "Your cloak makes the room feel smaller, which is a talent."] }),
      at("hall", "h2", 9, 2, 1, { chat: ["If the table breaks, I was never here.", "I vote we adjourn to the chairs."] }),
      at("hall", "h3", 2, 6, 2, { wander: true, chat: ["The elder talks like the roof is listening.", "I brought a complaint and forgot it when I saw the cloak."] }),
      at("hall", "h4", 9, 6, 1, { chat: ["West road for houses. East road for people who like bruises.", "These walls can fall, if you insist. I would rather they did not."] }),
    ];
  }
  if (zone === "arena") {
    return [
      at("arena", "k-arena", 6, 6, 0, { key: "arena", chat: ["Would you like to duel today?", "The mat is clear. Master or student. Your choice."] }),
      at("arena", "dojo-master", 6, 3, 0, { role: "master", wander: false, scale: 1.08, chat: ["Bow, then begin.", "I teach what I have been shown."] }),
      at("arena", "dojo-s0", 3, 2, 0, { wander: false, chat: ["I am still learning the first step.", "The master says I punch too soon."] }),
      at("arena", "dojo-s1", 9, 2, 0, { wander: false, chat: ["I came to watch the master. I stayed to be hit.", "Students sit when a duel starts."] }),
      at("arena", "dojo-s2", 3, 5, 2, { wander: false, chat: ["My stance is the only thing I trust.", "If I tap out, I mean it."] }),
      at("arena", "dojo-s3", 9, 5, 1, { wander: false, chat: ["The circle is for watching.", "I will sit if you duel."] }),
    ];
  }
  if (zone === "lab") {
    return [
      at("lab", "k-lab", 6, 5, 0, { key: "lab", chat: ["Do not drink the blue one. Or the green one. The clear one is also a no.", "The instruments are here when you need them."] }),
      at("lab", "b1", 5, 2, 0, { chat: ["I labeled the jars. Then I labeled the labels.", "Please do not put the table through the wall."] }),
      at("lab", "b2", 7, 2, 0, { wander: true, chat: ["Science is just cooking with more apologies.", "If it glows, it is not soup."] }),
      at("lab", "b3", 2, 6, 2, { chat: ["I came for a measurement and stayed for the humming.", "The blue one looks like water. It is not water."] }),
      at("lab", "b4", 9, 6, 1, { wander: true, chat: ["Write it down. Then pretend you meant to.", "Your cloak is interfering with the readings. Or my nerves."] }),
    ];
  }
  if (zone === "pad") {
    if (night) return [at("pad", "night", 18, 11, 3, { role: "greeter", gender: "f", wander: false, chat: ["The pad is quiet. The basket can wait until morning.", "We waited. The cloak was worth it."] })];
    const greet = (id: string, c: number, r: number, line: string) => at("pad", id, c, r, 3, { role: "greeter", gender: "f", wander: false, pose: "stand", chat: [line, ...hey, "Town is north. The station is the long road south."] });
    return [
      greet("g0", 12, 9, "You landed. The basket is grain, not a gift I will drop."),
      greet("g1", 23, 9, "The stairs are short. The welcome is not."),
      greet("g2", 14, 10, "I brought water in the basket. The cloak looks thirsty."),
      greet("g3", 21, 10, "Five of us came. The rest are in the town square."),
      greet("g4", 17, 11, "South is the station. The flat top is where you stood."),
      at("pad", "worker", 28, 12, 1, { wander: true, chat: ["Stand by the spire. It mends you, if it is whole.", "Everything here is ambitious."] }),
    ];
  }
  if (zone === "station") {
    if (night) return [at("station", "night", 18, 3, 0, { role: "astronaut", chat: ["The pads are dark. The rockets stay upright.", "North returns to the landing. East is the fuel yard."] })];
    return [
      at("station", "crew", 18, 3, 1, { role: "astronaut", wander: true, chat: [...hey, "The command hall is the long building. The door is on its south face.", "The rockets are on the pads. Fuel is the road east."] }),
      at("station", "crew-b", 24, 4, 2, { role: "astronaut", wander: true, chat: ["Give the engines room. They are taller than the hall.", "The door is the wide opening in the south wall of the hall."] }),
    ];
  }
  if (zone === "yard") {
    if (night) return [at("yard", "night", 5, 9, 0, { role: "astronaut", chat: ["The silos do not sleep. The chief does, sometimes.", "West returns to the station."] })];
    return [
      at("yard", "crew", 5, 6, 2, { role: "astronaut", wander: true, chat: ["Three tanks. One house. The door faces south.", "Do not lean on a silo. They are full."] }),
    ];
  }
  if (zone === "base") {
    const general = at("base", "general", 18, 13, 0, {
      role: "general",
      chat: [
        `I am the Major General of ${place || "this world"}.`,
        "The yard is held. East is the landing, if you still want the sky.",
        "The soldiers keep the walls. I keep the center.",
      ],
    });
    if (night) {
      return [
        general,
        at("base", "sentry", 34, 10, 2, { chat: ["The gate stays open. The general stays on the avenue.", "East returns to the landing."] }),
      ];
    }
    return [
      general,
      at("base", "s0", 14, 10, 2, { wander: true, chat: ["Parade ground. The headquarters is the long block south.", "The general is the one who does not wander."] }),
      at("base", "s1", 26, 10, 1, { gender: "f", wander: true, chat: ["We drill until the light goes. Then we still drill.", "Do not fly the wall. The gate is the honest way."] }),
      at("base", "s2", 18, 7, 0, { wander: true, chat: ["Barracks on both sides. The avenue is the only straight line.", ...hey] }),
    ];
  }
  if (zone === "bridge") {
    return [
      at("bridge", "commander", 13, 6, 0, { role: "commander", chat: [`I am the Space Commander of ${place || "this world"}.`, "The screens stay on. The desks are not a shortcut.", "Helium-3 is a walk east, past the rockets."] }),
      at("bridge", "astro-a", 5, 5, 2, { role: "astronaut", wander: true, chat: ["We keep the aisle clear. The commander does not like boots on the dais.", "That screen is our own station, not someone else's sky."] }),
      at("bridge", "astro-b", 20, 5, 1, { role: "astronaut", wander: true, chat: ["Formal dress on the deck. The suit matches the hull.", "If a console breaks, someone has to explain it. I would rather it was not me."] }),
      at("bridge", "astro-c", 13, 11, 0, { role: "astronaut", wander: true, chat: ["The door behind me returns to the pads.", "Welcome aboard."] }),
    ];
  }
  if (zone === "depot") {
    return [
      at("depot", "chief", 7, 5, 0, { role: "chief", chat: ["I keep the helium-3. The silos outside are the tanks. This room is the valves.", "Do not tap a pipe to see if it is full. It is full.", `Fuel for ${place || "this world"}, measured twice.`] }),
    ];
  }
  if (zone === "sanctuary") {
    const pets = beastsOf("sanctuary");
    if (night) return pets;
    return [at("sanctuary", "pilgrim", 16, 11, 1, { wander: true, chat: ["The seat is the open center, just north of the arch.", "Break the arch and the seat goes quiet.", "I go home when the sky turns. The arch does not grow back.", ...hey] }), ...pets];
  }
  if (zone === "fields") {
    const pets = beastsOf("fields");
    if (night) return pets;
    return [
      at("fields", "v0", 12, 6, 2, { wander: true, chat: [...hey, "Homes are east. The meadow is the other way."] }),
      ...farmersOf("fields"),
      ...pets,
    ];
  }
  if (zone === "meadow") {
    const pets = beastsOf("meadow");
    if (night) return pets;
    return [at("meadow", "v0", 12, 8, 1, { wander: true, chat: ["The upper pond is deep. The path between the ponds is the road.", "Fields west. The sea is east.", ...hey] }), ...pets];
  }
  if (zone === "beach") {
    const pets = beastsOf("beach");
    const fire = crowd("beach", kit, "fire");
    if (night) return [...fire, ...pets];
    return [
      at("beach", "v0", 14, 3, 0, { wander: true, chat: ["The water stops you. The sand does not.", "A cave opens north, between the rocks.", ...hey] }),
      at("beach", "sand-a", 8, 5, 0, { pose: "sit", chat: ["We came to watch the water do nothing. It is very good at it.", "The cave is north, if sitting bores you."] }),
      at("beach", "sand-b", 10, 5, 1, { pose: "sit", chat: ["I said the sand was warm. I was half right.", "If a wave reaches us, we will move. We will not hurry."] }),
      ...crowd("beach", kit, "fire"),
      ...pets,
    ];
  }
  if (zone === "cave") {
    return [at("cave", "v0", 8, 6, 2, { wander: true, chat: ["The floor is the bright strip. The walls are the dark.", "Beach behind you. A brighter cave ahead.", ...hey] }), ...beastsOf("cave")];
  }
  if (zone === "crystal") {
    if (night) return [];
    return [at("crystal", "v0", 12, 6, 0, { chat: ["Stay on the dark path. The crystals are not a suggestion.", "The stone field is north. The cave is south."] })];
  }
  if (zone === "stalag") {
    if (night) return [];
    return [at("stalag", "v0", 12, 6, 3, { wander: true, chat: ["The spikes are stone. They still hurt if you insist.", "An empty temple waits north."] })];
  }
  if (zone === "temple") {
    if (night) return [];
    return [at("temple", "v0", 12, 10, 3, { chat: ["The dark door is the labyrinth. The gold is still in there.", "South is the road out. The chest is the last thing you find.", ...hey] })];
  }
  return [];
}

function bfs(zone: Zone, start: { c: number; r: number }, dead: Set<string>, kit = 0) {
  const { cols, rows } = metrics(zone);
  const seen = new Set<string>();
  const q = [start];
  if (tileBlocked(zone, start.c, start.r, dead, kit)) return seen;
  seen.add(`${start.c},${start.r}`);
  for (let i = 0; i < q.length; i++) {
    const cur = q[i];
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
      const c = cur.c + dc;
      const r = cur.r + dr;
      const key = `${c},${r}`;
      if (c < 0 || r < 0 || c >= cols || r >= rows || seen.has(key) || tileBlocked(zone, c, r, dead, kit)) continue;
      seen.add(key);
      q.push({ c, r });
    }
  }
  return seen;
}

export function auditWorld() {
  const problems: string[] = [];
  for (const zone of Object.keys(GRIDS) as Zone[]) {
    const { cols, rows, grid } = metrics(zone);
    if (grid.some((row) => row.length !== cols)) problems.push(`${zone} ragged`);
    if (grid.length !== rows) problems.push(`${zone} rows`);
  }
  const checks: { zone: Zone; c: number; r: number; name: string }[] = [
    { zone: "pad", c: 17, r: 5, name: "pad-spawn" },
    { zone: "town", c: 10, r: 16, name: "town-from-pad" },
    { zone: "town", c: 22, r: 9, name: "town-from-homes" },
    { zone: "town", c: 10, r: 1, name: "town-from-sanctuary" },
    { zone: "homes", c: 22, r: 8, name: "homes-from-town" },
    { zone: "sanctuary", c: 10, r: 14, name: "sanctuary-from-town" },
    { zone: "grounds", c: 1, r: 7, name: "grounds-from-town" },
    { zone: "grounds", c: 22, r: 7, name: "grounds-from-beach" },
    { zone: "fields", c: 22, r: 6, name: "fields-from-homes" },
    { zone: "meadow", c: 22, r: 7, name: "meadow-from-fields" },
    { zone: "beach", c: 1, r: 6, name: "beach-from-meadow" },
    { zone: "beach", c: 11, r: 1, name: "beach-from-cave" },
    { zone: "cave", c: 11, r: 12, name: "cave-from-beach" },
    { zone: "crystal", c: 12, r: 12, name: "crystal-from-cave" },
    { zone: "stalag", c: 11, r: 12, name: "stalag-from-crystal" },
    { zone: "temple", c: 12, r: 12, name: "temple-from-stalag" },
    { zone: "hall", c: 6, r: 7, name: "room-spawn" },
  ];
  for (const spot of checks) {
    if (tileBlocked(spot.zone, spot.c, spot.r, new Set())) problems.push(`blocked spawn ${spot.name}`);
    if (portalAt(spot.zone, spot.c, spot.r)) problems.push(`spawn is a door ${spot.name}`);
  }
  const open = new Set<string>();
  const reachTown = bfs("town", { c: 10, r: 16 }, open);
  for (const [c, r, name] of [[2, 4, "hall-door"], [19, 4, "lab-door"], [0, 9, "west"], [23, 9, "east"], [10, 17, "south"], [10, 0, "north"]] as const) {
    if (!reachTown.has(`${c},${r}`)) problems.push(`town cannot reach ${name}`);
  }
  if (!reachTown.has("23,9")) problems.push("town cannot reach the east road without a bridge prop");
  const reachHomes = bfs("homes", { c: 22, r: 8 }, open);
  for (const [c, r, name] of [[3, 4, "h0"], [17, 6, "h1"], [11, 12, "h2"], [16, 12, "h3"], [23, 8, "exit"], [0, 8, "fields"]] as const) {
    if (!reachHomes.has(`${c},${r}`)) problems.push(`homes cannot reach ${name}`);
  }
  const reachSan = bfs("sanctuary", { c: 10, r: 14 }, open);
  if (!reachSan.has("11,8") || !reachSan.has("12,7")) problems.push("sanctuary seat unreachable");
  if (!bfs("pad", { c: 17, r: 5 }, open).has("17,0")) problems.push("pad exit unreachable");
  if (!bfs("pad", { c: 17, r: 5 }, open).has("17,20")) problems.push("pad station road unreachable");
  if (!bfs("pad", { c: 17, r: 5 }, open).has("0,12")) problems.push("pad cannot reach the base road");
  const reachBase = bfs("base", { c: 37, r: 10 }, open);
  if (!reachBase.has("39,10")) problems.push("base cannot return to the landing");
  if (!reachBase.has("18,13")) problems.push("base cannot reach the general");
  if (!bfs("yard", { c: 1, r: 6 }, open).has("0,6")) problems.push("yard cannot return to the station");
  if (!bfs("yard", { c: 1, r: 6 }, open).has("10,10")) problems.push("yard cannot reach the fuel door");
  const reachBridge = bfs("bridge", { c: 8, r: 8 }, open);
  if (!reachBridge.has("7,10") || !reachBridge.has("8,10")) problems.push("bridge exit unreachable");
  const reachDepot = bfs("depot", { c: 7, r: 5 }, open);
  if (!reachDepot.has("6,8") || !reachDepot.has("7,8")) problems.push("depot exit unreachable");
  const reachGrounds = bfs("grounds", { c: 1, r: 7 }, open);
  if (!reachGrounds.has("19,5")) problems.push("grounds cannot reach arena door");
  if (!reachGrounds.has("23,7")) problems.push("grounds cannot reach the beach road");
  const reachFields = bfs("fields", { c: 22, r: 6 }, open);
  if (!reachFields.has("0,6")) problems.push("fields cannot reach the meadow road");
  if (!bfs("meadow", { c: 22, r: 7 }, open).has("0,7")) problems.push("meadow cannot reach the fields road");
  const reachBeach = bfs("beach", { c: 1, r: 6 }, open);
  if (!reachBeach.has("23,6")) problems.push("beach cannot reach grounds");
  if (!reachBeach.has("11,0")) problems.push("beach cannot reach the cave");
  if (!bfs("cave", { c: 11, r: 12 }, open).has("12,0")) problems.push("cave cannot reach the crystal road");
  if (!bfs("crystal", { c: 12, r: 12 }, open).has("12,0")) problems.push("crystal cannot reach the stone field");
  if (!bfs("stalag", { c: 11, r: 12 }, open).has("12,0")) problems.push("stalag cannot reach the temple");
  if (!bfs("temple", { c: 12, r: 12 }, open).has("12,6")) problems.push("temple door unreachable");
  if (!bfs("maze", { c: 19, r: 25 }, open).has("19,27")) problems.push("maze exit unreachable");
  if (!bfs("maze", { c: 19, r: 25 }, open).has("14,1")) problems.push("maze chest approach unreachable");
  for (const zone of ["hall", "arena", "lab", "house", "bridge", "depot"] as Zone[]) {
    const start = zone === "bridge" ? { c: 8, r: 8 } : zone === "depot" ? { c: 7, r: 5 } : { c: 6, r: 7 };
    const seen = bfs(zone, start, open);
    if (zone === "bridge") {
      if (!seen.has("7,10")) problems.push("bridge exit unreachable");
    } else if (zone === "depot") {
      if (!seen.has("6,8")) problems.push("depot exit unreachable");
    } else if (!seen.has("5,8") || !seen.has("6,8")) problems.push(`${zone} exit unreachable`);
    const { cols, rows } = metrics(zone);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (!tileBlocked(zone, c, r, open) && !seen.has(`${c},${r}`)) problems.push(`${zone} pocket ${c},${r}`);
      }
    }
  }
  for (const zone of ["town", "homes", "pad", "sanctuary", "grounds", "fields", "meadow", "beach", "cave", "crystal", "stalag", "temple", "maze", "station", "yard", "base"] as Zone[]) {
    const start = zone === "town" ? { c: 10, r: 16 }
      : zone === "homes" ? { c: 22, r: 8 }
      : zone === "pad" ? { c: 17, r: 5 }
      : zone === "station" ? { c: 17, r: 2 }
      : zone === "yard" ? { c: 1, r: 6 }
      : zone === "base" ? { c: 37, r: 10 }
      : zone === "grounds" ? { c: 1, r: 7 }
      : zone === "fields" ? { c: 22, r: 6 }
      : zone === "meadow" ? { c: 22, r: 7 }
      : zone === "beach" ? { c: 1, r: 6 }
      : zone === "cave" ? { c: 11, r: 12 }
      : zone === "crystal" ? { c: 12, r: 12 }
      : zone === "stalag" ? { c: 11, r: 12 }
      : zone === "temple" ? { c: 12, r: 12 }
      : zone === "maze" ? { c: 19, r: 25 }
      : { c: 10, r: 14 };
    if (zone === "station") {
      for (const kit of [0, 1, 2, 3]) {
        const plan = stationPlan(kit);
        const seen = bfs(zone, { c: 17, r: 2 }, open, kit);
        if (!seen.has("17,0")) problems.push(`station ${kit} exit unreachable`);
        if (!seen.has(`${plan.doorC},${plan.doorR}`)) problems.push(`station ${kit} door unreachable`);
        if (!seen.has(`38,${plan.east}`)) problems.push(`station ${kit} fuel road unreachable`);
        const { cols, rows } = metrics(zone);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (!tileBlocked(zone, c, r, open, kit) && !seen.has(`${c},${r}`)) problems.push(`station ${kit} pocket ${c},${r}`);
          }
        }
      }
      continue;
    }
    const seen = bfs(zone, start, open);
    const { cols, rows } = metrics(zone);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (!tileBlocked(zone, c, r, open) && !seen.has(`${c},${r}`)) problems.push(`${zone} pocket ${c},${r}`);
      }
    }
  }
  return problems;
}
