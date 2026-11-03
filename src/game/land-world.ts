import { gatherAt } from "./land-layout";
import { peopleById } from "./land-peoples";

export type Zone = "pad" | "town" | "homes" | "sanctuary" | "grounds" | "hall" | "arena" | "lab" | "house" | "fields" | "meadow" | "beach" | "cave" | "crystal" | "stalag" | "temple" | "maze" | "station" | "base" | "yard" | "bridge" | "depot" | "bank" | "vault" | "scenic" | "side" | "tech" | "road" | "lane" | "ark" | "vista";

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
  doorH?: number;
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
  role: "elder" | "monk" | "scientist" | "white" | "folk" | "twin" | "farmer" | "commander" | "astronaut" | "chief" | "general" | "greeter" | "god" | "master" | "banker";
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
##########pppp##########
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#ggpggggggggggggggggggg#
#ggpggggggggggggggggggg#
#ggpgggggggggggggpggggg#
ppppgggggggggggggpggggg#
ppppgggggggggggggpggggg#
#ppppppppppppppppppppppp
#gggggggggggggggpgggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#wwwwwwwwwggggggggggggg#
#wwwwwwwwwwwggggggggggg#
##########pppp##########
`.trim().split("\n");

const PAD = `
################pppp################
#gggggggggggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
#ggggggggggggXXXXTTTTTXXXXggggggggg#
#ggggggggggggXXXXSSSSSXXXXggggggggg#
#ggggggggggggXXXXSSSSSXXXXggggggggg#
#ggggggggggggXXXXSSSSSXXXXggggggggg#
#ggggggggggggXXXXSSSSSXXXXggggggggg#
#ggggggggggggXXXXSSSSSXXXXggggggggg#
#gggggggggggggggppppggggggggggggggg#
#gggggggggggggggppppggggggggggggggg#
#gggppppppppppppppppppppppppppppggg#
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
##########pppp##########
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggwwwwwgggggggg#
#gggggggggwwwwwgggggggg#
ppppppppppppppppppppppp#
#ggggggggggwwwwwggggggg#
#ggggggggggwwwwwggggggg#
#gggwwwwwwwgggggggggggg#
#gggwwwwwwwgggggggggggg#
##########pppp##########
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
##########pppp##########
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
ggggggggggggggggggggggg#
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
#ggggggggggggggggggggggg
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
ggggggggggggggggggggggg#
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
##gggggggggggggggggggggg
##gggggggggggggggggggggg
##gggggggggggggggggggggg
##gggggggggggggggggggggg
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
##gggggggggggggggggggg##
###gggggggggggggggggg###
########################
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
##########pppp##########
#gggggggggppppggggggggg#
#gggggggggppppggggggggg#
#gggggggggSSSSggggggggg#
#gggggggXXXTTXXXggggggg#
#gggggggXXXXXXXXggggggg#
#ggggggXXXXXXXXXXgggggg#
#ggggggXXXXXXXXXXgggggg#
#ggggggXXXXXXXXXXgggggg#
#gggggggXXXXXXXXggggggg#
#gggggggXXXXXXXXggggggg#
#gggggggggppppggggggggg#
#gggggggggppppggggggggg#
##########pppp##########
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

function grow(lines: string[], n: number) {
  if (n <= 1) return lines;
  const out: string[] = [];
  for (const row of lines) {
    let wide = "";
    for (const ch of row) wide += ch.repeat(n);
    for (let i = 0; i < n; i++) out.push(wide);
  }
  return out;
}

function carveSpan(grid: string[], r: number, c0: number, c1: number, ch = "p") {
  if (r < 0 || r >= grid.length) return;
  const row = grid[r].split("");
  for (let c = Math.max(0, c0); c <= c1 && c < row.length; c++) row[c] = ch;
  grid[r] = row.join("");
}

for (let i = 0; i < STATION_GRIDS.length; i++) STATION_GRIDS[i] = grow(STATION_GRIDS[i], 2);
{
  let cols = 0;
  let rows = 0;
  for (const g of STATION_GRIDS) {
    cols = Math.max(cols, g[0]?.length || 0);
    rows = Math.max(rows, g.length);
  }
  for (const g of STATION_GRIDS) {
    while (g.length < rows) g.push("#".repeat(cols));
    for (let r = 0; r < g.length; r++) if (g[r].length < cols) g[r] += "#".repeat(cols - g[r].length);
  }
}
for (let i = 0; i < STATION_GRIDS.length; i++) {
  const grown = STATION_GRIDS[i];
  const rows = grown.length;
  const cols = grown[0].length;
  const mouths: Array<[number, number]> = [
    [Math.floor(cols * 0.18), Math.floor(cols * 0.18) + 3],
    [Math.floor(cols * 0.62), Math.floor(cols * 0.62) + 3],
  ];
  for (const [a, b] of mouths) {
    const open = (ch: string) => ch === "g" || ch === "p" || ch === "." || ch === "T" || ch === "S";
    const reachesNorth = (c: number, r: number) => {
      if (r < 0 || r >= rows || !open(grown[r][c] || "#")) return false;
      const seen = new Set<string>([`${c},${r}`]);
      const q: Array<[number, number]> = [[c, r]];
      for (let i = 0; i < q.length; i++) {
        const [x, y] = q[i];
        if (y <= 4) return true;
        for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as Array<[number, number]>) {
          const nc = x + dc;
          const nr = y + dr;
          const key = `${nc},${nr}`;
          if (nc < 0 || nr < 0 || nc >= cols || nr >= rows || seen.has(key) || !open(grown[nr][nc] || "#")) continue;
          seen.add(key);
          q.push([nc, nr]);
        }
      }
      return false;
    };
    let join = 6;
    for (let r = rows - 2; r >= 2; r--) {
      if (reachesNorth(a, r)) { join = r; break; }
    }
    for (let r = rows - 1; r > join; r--) carveSpan(grown, r, a, b);
  }
}

const STATION = STATION_GRIDS[0];

const SCALED: Partial<Record<Zone, number>> = {
  town: 2,
  homes: 2,
  sanctuary: 2,
  grounds: 2,
  fields: 2,
  beach: 2,
  pad: 2,
  station: 2,
  temple: 2,
  meadow: 2,
  bank: 2,
};

export function scaleOf(zone: string) {
  return SCALED[zone as Zone] || 1;
}

function blank(cols: number, rows: number, fill = "g") {
  const grid: string[] = [];
  for (let r = 0; r < rows; r++) {
    grid.push(r === 0 || r === rows - 1 ? "#".repeat(cols) : "#" + fill.repeat(Math.max(0, cols - 2)) + "#");
  }
  return grid;
}

function fillRect(grid: string[], r0: number, c0: number, w: number, h: number, ch: string) {
  for (let r = r0; r < r0 + h && r < grid.length; r++) {
    if (r < 0) continue;
    const row = grid[r].split("");
    for (let c = c0; c < c0 + w && c < row.length; c++) if (c >= 0) row[c] = ch;
    grid[r] = row.join("");
  }
}

const SCENIC = blank(18, 32);
fillRect(SCENIC, 0, 7, 4, 32, "p");
fillRect(SCENIC, 5, 2, 4, 3, "w");
fillRect(SCENIC, 12, 13, 4, 3, "w");
fillRect(SCENIC, 20, 2, 4, 3, "w");
fillRect(SCENIC, 24, 13, 3, 3, "w");

const SIDE = blank(22, 36);
fillRect(SIDE, 0, 9, 4, 36, "p");
fillRect(SIDE, 26, 2, 5, 3, "w");
fillRect(SIDE, 30, 15, 5, 3, "w");

const TECH = blank(24, 28);
fillRect(TECH, 0, 10, 4, 28, "p");
fillRect(TECH, 6, 2, 5, 2, "w");
fillRect(TECH, 16, 17, 5, 2, "w");

const ROAD = blank(36, 14);
fillRect(ROAD, 5, 0, 36, 4, "p");
fillRect(ROAD, 1, 4, 6, 3, "w");
fillRect(ROAD, 10, 24, 7, 3, "w");

const LANE = blank(16, 32);
fillRect(LANE, 0, 6, 4, 32, "p");
fillRect(LANE, 8, 1, 4, 3, "w");
fillRect(LANE, 18, 11, 4, 3, "w");

const BANK = `
########################
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#ppppppppppppppppppppppp
#ppppppppppppppppppppppp
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
#ggggggwwwwgggggggggggg#
#gggggwwwwwwggggggggggg#
#ggggggwwwwgggggggggggg#
#gggggggggggggggggggggg#
#gggggggggggggggggggggg#
########################
`.trim().split("\n");

const VAULT = blank(16, 12, ".");
fillRect(VAULT, 10, 6, 4, 1, ".");
fillRect(VAULT, 10, 0, 6, 1, "#");
fillRect(VAULT, 10, 10, 6, 1, "#");

const ARK = blank(22, 16, ".");
fillRect(ARK, 14, 9, 4, 1, ".");
fillRect(ARK, 14, 0, 9, 1, "#");
fillRect(ARK, 14, 13, 9, 1, "#");

const VISTA = blank(26, 28, "g");
fillRect(VISTA, 0, 11, 4, 9, "p");
fillRect(VISTA, 11, 0, 26, 2, "w");
for (let r = 13; r < 28; r++) VISTA[r] = "H".repeat(26);

const BASE = `
########################################
#ggg########gggggggggggggg#########gggg#
#ggg#gggggg#gggggppppggggg#ggggggg#gggg#
#ggg#gggggg#gggggppppggggg#ggggggg#gggg#
#ggg#gggggg#gggggppppggggg#ggggggg#gggg#
#ggg#gggggg#gggggppppggggg####g####gggg#
#ggg####g###gggggppppgggggggggggggggggg#
#ggggggggggggggggppppgggggggggggggggggg#
#gg#########gggggppppgggg##########gggg#
#gg#ggggggg#gggggppppgggg##########gggg#
#gg#ggggggg#gggggpppppppppppppppppppppp#
#gg#ggggggg#gggggppppgggg##########gggg#
#gg####g####gggggppppgggg##########gggg#
#ggggggggggggggggppppgggggggggggggggggg#
#gggggg######pppppppp######gggggggggggg#
#gggggg######pppppppp######gggggggggggg#
#gggggg######pppppppp######gggggggggggg#
#gggggg####################gggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
#gggggggggggggggggggggggggggggggggggggg#
##################pppp##################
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
  town: grow(TOWN, 2),
  homes: grow(HOMES, 2),
  pad: grow(PAD, 2),
  sanctuary: grow(SANCTUARY, 2),
  grounds: grow(GROUNDS, 2),
  hall: ROOM,
  arena: ROOM,
  lab: ROOM,
  house: ROOM,
  fields: grow(FIELDS, 2),
  meadow: grow(MEADOW, 2),
  beach: grow(BEACH, 2),
  cave: CAVE,
  crystal: CRYSTAL,
  stalag: STALAG,
  temple: grow(TEMPLE, 2),
  maze: MAZE,
  station: STATION,
  base: BASE,
  yard: YARD,
  bridge: BRIDGE,
  depot: DEPOT,
  bank: grow(BANK, 2),
  vault: VAULT,
  scenic: SCENIC,
  side: SIDE,
  tech: TECH,
  road: ROAD,
  lane: LANE,
  ark: ARK,
  vista: VISTA,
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
  const lr = Math.floor(r / Math.max(1, scaleOf(zone)));
  if (ch === "H") return "stone";
  if (ch === "w") return "water";
  if (zone === "house" || zone === "hall") return "wood";
  if (zone === "arena") return "sand";
  if (zone === "lab" || zone === "bridge" || zone === "depot" || zone === "tech") return "metal";
  if (zone === "vault") return "wood";
  if (zone === "ark") return "stone";
  if (zone === "vista") return ch === "p" ? "cut" : "sand";
  if (ch === "T" || ch === "S") return "cut";
  if (ch === "p") {
    if (zone === "station" || zone === "yard" || zone === "tech") return "metal";
    if (zone === "beach") return "sand";
    if (zone === "fields" || zone === "meadow") return "soil";
    if (zone === "cave" || zone === "stalag" || zone === "temple") return "stone";
    if (zone === "crystal") return "crystal";
    if (kit === 2 || kit === 4 || kit === 7) return "metal";
    return "cut";
  }
  if (zone === "beach") return "sand";
  if (zone === "fields") return "soil";
  if (zone === "meadow" && lr === 7) return "soil";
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
  const dh = p.doorH || 1;
  if (p.doorC != null && p.doorR != null && r >= p.doorR && r < p.doorR + dh && c >= p.doorC && c < p.doorC + span) return false;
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

function buildProps(zone: Zone, kit = 0, door = 0): PropDef[] {
  const lay = gatherAt(kit, zone);
  if (zone === "town") {
    return [
      { id: "hall", kind: "hall", c: 1, r: 1, cw: 4, ch: 4, doorC: 2, doorR: 4, block: "all", hp: 150, tall: 4.6, layer: "sort" },
      { id: "lab", kind: "lab", c: 18, r: 1, cw: 4, ch: 4, doorC: 19, doorR: 4, block: "all", hp: 140, tall: 4.6, layer: "sort" },
      { id: "arch", kind: "arch", c: 9, r: 2, cw: 4, ch: 1, block: "posts", hp: 80, tall: 3.4, layer: "sort" },
      { id: "spire", kind: "spire", c: 17, r: 10, cw: 1, ch: 1, block: "all", hp: 70, tall: 3.5, layer: "sort" },
      sign("sign-homes", 1, 10, "Homes"),
      sign("sign-sanctuary", 7, 1, "Sanctuary"),
      sign("sign-arena", 21, 10, "Dojo"),
      ...placedLamps(zone, kit, [[6, 5], [15, 5], [4, 8], [14, 10], [18, 12]]),
    ];
  }
  if (zone === "grounds") {
    return [
      { id: "arena", kind: "arena", c: 16, r: 1, cw: 7, ch: 5, doorC: 19, doorR: 5, block: "all", hp: 150, tall: 4.8, layer: "sort" },
      sign("sign-town", 2, 6, "Town"),
      sign("sign-temple", 13, 10, "Temple"),
      sign("sign-base", 9, 2, "Base"),
      ...(lay.fire ? [campfire("fire", lay.fire[0], lay.fire[1])] : []),
      ...placedLamps(zone, kit, [[5, 5], [8, 5], [4, 9], [18, 8]]),
    ];
  }
  if (zone === "homes") {
    return [
      { id: "house0", kind: "house", c: 2, r: 1, cw: 4, ch: 4, doorC: 3, doorR: 4, block: "all", hp: 100, tall: 4.3, layer: "sort" },
      { id: "house1", kind: "house", c: 16, r: 3, cw: 4, ch: 4, doorC: 17, doorR: 6, block: "all", hp: 100, tall: 4.3, layer: "sort" },
      { id: "house2", kind: "house", c: 8, r: 10, cw: 3, ch: 4, doorC: 9, doorR: 13, block: "all", hp: 100, tall: 4.3, layer: "sort" },
      { id: "house3", kind: "house", c: 14, r: 10, cw: 4, ch: 4, doorC: 15, doorR: 13, block: "all", hp: 100, tall: 4.3, layer: "sort" },
      { id: "house4", kind: "house", c: 8, r: 1, cw: 3, ch: 3, doorC: 9, doorR: 3, block: "all", hp: 90, tall: 3.8, layer: "sort" },
      { id: "house5", kind: "house", c: 12, r: 1, cw: 3, ch: 3, doorC: 13, doorR: 3, block: "all", hp: 90, tall: 3.8, layer: "sort" },
      sign("sign-town", 21, 10, "Town"),
      sign("sign-fields", 20, 13, "Farm"),
      sign("sign-bank", 2, 5, "Bank"),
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
      sign("sign-station", 22, 16, "Station"),
      sign("sign-town", 12, 3, "Town"),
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
    const crop = (id: string, kind: string, c: number, r: number): PropDef => ({ id, kind, c, r, cw: 1, ch: 1, block: "none", hp: 24, tall: kind === "crop-tree" ? 1.9 : 1.05, layer: "sort" });
    return [
      sign("sign-west", 3, 5, "Meadow"),
      sign("sign-north", 12, 2, "Homes"),
      crop("crop-a", "crop-tree", 4, 2, ),
      crop("crop-b", "crop-tree", 8, 3),
      crop("crop-c", "crop-tree", 16, 2),
      crop("crop-d", "crop-bush", 18, 4),
      crop("crop-e", "crop-bush", 6, 4),
      crop("crop-f", "crop-stalk", 14, 4),
      crop("crop-g", "crop-tree", 4, 8),
      crop("crop-h", "crop-bush", 8, 9),
      crop("crop-i", "crop-tree", 14, 8),
      crop("crop-j", "crop-bush", 18, 9),
      crop("crop-k", "crop-stalk", 6, 10),
      crop("crop-l", "crop-tree", 11, 10),
      crop("crop-m", "crop-bush", 20, 8),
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
      sign("sign-north", 8, 2, "Station"),
      sign("sign-west", 3, 5, "Cave"),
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
      sign("sign", 8, 1, "Maze"),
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
  if (zone === "bank") {
    return [
      { id: "bank", kind: "hall", c: 8, r: 1, cw: 6, ch: 4, doorC: 10, doorR: 4, block: "all", hp: 160, tall: 4.8, layer: "sort" },
      sign("sign-homes", 20, 4, "Homes"),
      ...placedLamps(zone, kit, [[3, 4], [18, 4], [5, 9], [16, 9]]),
    ];
  }
  if (zone === "vault") {
    return [
      { id: "counter", kind: "desk", c: 2, r: 5, cw: 9, ch: 1, block: "all", hp: 80, tall: 1.15, layer: "sort" },
      sign("sign-out", 8, 8, "Street"),
    ];
  }
  if (zone === "ark") {
    const gold = (id: string, kind: string, c: number, r: number, tall: number, hp: number): PropDef => ({ id, kind, c, r, cw: kind === "ark" ? 3 : 1, ch: kind === "ark" ? 2 : 1, block: "all", hp, tall, layer: "sort" });
    return [
      gold("ark", "ark", 9.5, 7, 1.9, 180),
      gold("chest", "chest", 4, 3, 1.05, 40),
      gold("sarc-a", "sarcophagus", 16, 3, 1.25, 32),
      gold("sarc-b", "sarcophagus", 16, 8, 1.25, 32),
      gold("relic-a", "relic", 3, 8, 1.15, 24),
      gold("relic-b", "relic", 18, 8, 1.15, 24),
      gold("pot-a", "pottery", 4, 11, 1.05, 16),
      gold("pot-b", "pottery", 17, 11, 1.05, 16),
      gold("pot-c", "pottery", 6, 6, 1.05, 16),
    ];
  }
  if (zone === "scenic") {
    return [
      { id: "statue-a", kind: "spire", c: 4, r: 12, cw: 1, ch: 1, block: "all", hp: 70, tall: 3.2, layer: "sort" },
      { id: "statue-b", kind: "spire", c: 15, r: 11, cw: 1, ch: 1, block: "all", hp: 70, tall: 3.2, layer: "sort" },
      { id: "arch", kind: "arch", c: 7, r: 15, cw: 4, ch: 1, block: "posts", hp: 80, tall: 3.2, layer: "sort" },
      sign("sign-n", 5, 2, "Sanctuary"),
      sign("sign-s", 12, 28, "Town"),
    ];
  }
  if (zone === "side") {
    return [
      { id: "statue", kind: "spire", c: 5, r: 22, cw: 1, ch: 1, block: "all", hp: 60, tall: 3, layer: "sort" },
      sign("sign-n", 14, 2, "Town"),
      sign("sign-s", 6, 33, "Pyramid"),
    ];
  }
  if (zone === "tech") {
    return [
      { id: "statue", kind: "spire", c: 4, r: 12, cw: 1, ch: 1, block: "all", hp: 70, tall: 3.4, layer: "sort" },
      sign("sign-n", 6, 2, "Pyramid"),
      sign("sign-s", 16, 24, "Station"),
    ];
  }
  if (zone === "road") {
    return [
      { id: "statue-a", kind: "spire", c: 14, r: 4, cw: 1, ch: 1, block: "all", hp: 60, tall: 3, layer: "sort" },
      { id: "statue-b", kind: "spire", c: 18, r: 9, cw: 1, ch: 1, block: "all", hp: 60, tall: 3, layer: "sort" },
      sign("sign-w", 3, 3, door === 2 ? "Town" : "Homes"),
      sign("sign-e", 31, 10, door === 2 ? "Dojo" : "Town"),
    ];
  }
  if (zone === "lane") {
    const north = door === 4 ? "Base" : door === 3 ? "Dojo" : "Homes";
    const south = door === 4 ? "Dojo" : door === 3 ? "Temple" : "Farm";
    return [
      { id: "statue", kind: "spire", c: 2, r: 14, cw: 1, ch: 1, block: "all", hp: 60, tall: 3, layer: "sort" },
      sign("sign-n", 2, 3, north),
      sign("sign-s", 12, 27, south),
    ];
  }
  if (zone === "vista") {
    return [
      sign("sign-n", 8, 3, "Station"),
    ];
  }
  return [];
}

const propCache = new Map<string, PropDef[]>();

/** Door on the south edge of a building, centered on the sprite. */
function southDoor(lc: number, lr: number, cw: number, ch: number, n: number) {
  const c = lc * n;
  const r = lr * n;
  const wide = cw * n;
  const tall = ch * n;
  let span = Math.max(n, Math.round(wide / 4));
  if (wide % 2 === 0 && span % 2 === 1) span = Math.max(n, span - 1);
  const doorC = c + Math.floor((wide - span) / 2);
  const doorH = n;
  const doorR = r + tall - doorH;
  return { doorC, doorR, doorSpan: span, doorH };
}

function onDoor(c: number, r: number, door: { doorC: number; doorR: number; doorSpan: number; doorH: number }) {
  return c >= door.doorC && c < door.doorC + door.doorSpan && r >= door.doorR && r < door.doorR + door.doorH;
}

function scaleProps(zone: Zone, list: PropDef[]): PropDef[] {
  const n = scaleOf(zone);
  if (n <= 1) return list;
  return list.map((p) => {
    const scaled = {
      ...p,
      c: p.c * n,
      r: p.r * n,
      cw: p.cw * n,
      ch: p.ch * n,
      doorC: p.doorC == null ? undefined : p.doorC * n,
      doorR: p.doorR == null ? undefined : p.doorR * n,
      doorSpan: p.doorC == null ? undefined : (p.doorSpan || 1) * n,
      doorH: p.doorC == null ? undefined : (p.doorH || 1) * n,
    };
    if (p.doorC == null) return scaled;
    if (p.kind !== "house" && p.kind !== "hall" && p.kind !== "lab" && p.kind !== "arena") return scaled;
    const mouth = southDoor(p.c, p.r, p.cw, p.ch, n);
    return { ...scaled, ...mouth };
  });
}

function roadUnder(zone: Zone, p: PropDef) {
  const { cols, rows } = metrics(zone);
  const rowsHere: number[] = [];
  const top = Math.max(0, Math.floor(p.r));
  const bot = Math.min(rows - 1, Math.ceil(p.r + p.ch) - 1);
  for (let r = top; r <= bot; r++) rowsHere.push(r);
  if (!rowsHere.length) rowsHere.push(Math.max(0, Math.min(rows - 1, Math.floor(p.r))));
  for (const extra of [top - 1, bot + 1, top - 2, bot + 2]) {
    if (extra >= 0 && extra < rows && !rowsHere.includes(extra)) rowsHere.push(extra);
  }
  let best: { c: number; cw: number; score: number } | null = null;
  for (let i = 0; i < rowsHere.length; i++) {
    const r = rowsHere[i];
    let c = 0;
    while (c < cols) {
      if (groundAt(zone, c, r) !== "p") {
        c++;
        continue;
      }
      let end = c + 1;
      while (end < cols && groundAt(zone, end, r) === "p") end++;
      const cw = end - c;
      const overlaps = p.c < end && p.c + p.cw > c;
      const near = i < Math.max(1, bot - top + 1);
      if (cw >= 2 && (overlaps || near || i > 0)) {
        const score = (overlaps ? 200 : 0) + (near ? 40 : 0) + cw - Math.abs((c + cw / 2) - (p.c + p.cw / 2));
        if (!best || score > best.score) best = { c, cw, score };
      }
      c = end;
    }
    if (best && best.score >= 200) break;
  }
  return best;
}

/** Painted cobblestone, not the logical p-tiles. Opening of the arch sits on this span. foot is the near lip, in tiles. */
const PAINTED_ROAD: Record<string, { c0: number; c1: number; r: number; foot?: number }> = {
  scenic: { c0: 7.74, c1: 10.32, r: 10, foot: 15.25 },
  town: { c0: 22.54, c1: 25.88, r: 15 },
  pad: { c0: 34.48, c1: 39.35, r: 7 },
};

const ARCH_OPEN: Record<number, number> = {
  0: 0.462,
  1: 0.416,
  2: 0.374,
  3: 0.49,
  4: 0.352,
  5: 0.424,
  6: 0.644,
  7: 0.404,
  8: 0.248,
};

function archIndex(kit: number) {
  const n = ((kit % 64) + 64) % 64;
  if (n <= 8) return n;
  const towns = [0, 1, 2, 3, 4, 5, 6, 7, 8, 0];
  return towns[(Math.abs(n) * 7 + 3) % towns.length];
}

function seatArches(zone: Zone, list: PropDef[], kit = 0) {
  const painted = PAINTED_ROAD[zone];
  return list.map((p) => {
    if (p.kind !== "arch") return p;
    if (zone === "sanctuary") {
      const { cols } = metrics(zone);
      const x0 = 0.448;
      const x1 = 0.552;
      return { ...p, c: x0 * cols, cw: (x1 - x0) * cols, r: 9 * scaleOf(zone), block: "none" as const };
    }
    if (painted) {
      const open = ARCH_OPEN[archIndex(kit)] || 0.4;
      const width = painted.c1 - painted.c0;
      const cw = width / open;
      const c = (painted.c0 + painted.c1) / 2 - cw / 2;
      const foot = painted.foot;
      const r = typeof foot === "number" ? foot - p.ch : painted.r;
      return { ...p, c, r, cw, block: "none" as const };
    }
    const road = roadUnder(zone, p);
    if (!road) return p;
    return { ...p, c: road.c, cw: road.cw };
  });
}

function seatSigns(zone: Zone, list: PropDef[]): PropDef[] {
  const { cols, rows, grid } = metrics(zone);
  const at = (c: number, r: number) => (c < 0 || r < 0 || r >= rows || c >= cols ? "#" : grid[r]?.[c] || "#");
  const road = (c: number, r: number) => {
    const ch = at(c, r);
    return ch === "p" || ch === "S";
  };
  const shoulder = (c: number, r: number) => {
    const ch = at(c, r);
    return ch === "g" || ch === ".";
  };
  return list.map((p) => {
    if (p.kind !== "sign") return p;
    let standing = false;
    for (let y = 0; y < p.ch; y++) for (let x = 0; x < p.cw; x++) if (road(p.c + x, p.r + y)) standing = true;
    if (!standing) return p;
    let best: { c: number; r: number } | null = null;
    let bestD = 99;
    for (let rad = 1; rad <= 8 && !best; rad++) {
      for (let dr = -rad; dr <= rad; dr++) {
        for (let dc = -rad; dc <= rad; dc++) {
          if (Math.max(Math.abs(dc), Math.abs(dr)) !== rad) continue;
          const c = p.c + dc;
          const r = p.r + dr;
          let clear = true;
          let touch = false;
          for (let y = 0; y < p.ch && clear; y++) {
            for (let x = 0; x < p.cw; x++) {
              if (!shoulder(c + x, r + y)) clear = false;
              if (road(c + x + 1, r + y) || road(c + x - 1, r + y) || road(c + x, r + y + 1) || road(c + x, r + y - 1)) touch = true;
            }
          }
          const d = Math.abs(dc) + Math.abs(dr);
          if (clear && touch && d < bestD) {
            bestD = d;
            best = { c, r };
          }
        }
      }
    }
    return best ? { ...p, c: best.c, r: best.r } : p;
  });
}

export function propsFor(zone: Zone, kit = 0, door = 0) {
  const key = `${zone}:${kit | 0}:${door | 0}`;
  const hit = propCache.get(key);
  if (hit) return hit;
  const list = seatSigns(zone, seatArches(zone, scaleProps(zone, buildProps(zone, kit | 0, door | 0)).filter((p) => p.kind !== "lamp"), kit | 0));
  const all = list.concat(streetLamps(zone, list, kit | 0));
  propCache.set(key, all);
  return all;
}

/** Lamps sit on the curb beside the painted street, never in the roadway. */
const CURB_LAMPS: Record<string, Array<[number, number]>> = {
	"1:town": [[4,2],[17,2],[26,2],[40,2],[8,3],[12,6],[45,6],[27,7],[33,7],[2,10],[6,10],[9,10],[15,10],[19,10],[26,10],[29,10],[35,10],[38,10],[41,10],[3,13],[7,15],[13,15],[27,15],[40,15],[2,20],[6,20],[9,20],[15,20],[26,20],[29,20],[35,20],[41,20],[3,23],[17,23],[18,26],[26,26],[18,29],[26,32]],
	"4:pad": [[31,2],[40,2],[31,20],[40,20],[8,23],[16,23],[24,23],[41,23],[49,23],[57,23],[64,24],[8,26],[23,26],[52,26],[41,27],[62,27],[20,29],[28,29],[31,29],[47,29],[51,29],[40,33],[31,37],[40,41]],
	"4:town": [[17,2],[26,2],[40,2],[4,5],[41,5],[8,6],[30,6],[11,7],[27,7],[33,7],[44,7],[2,10],[8,10],[14,10],[19,10],[26,10],[29,10],[35,10],[38,10],[41,10],[3,13],[6,13],[12,15],[43,15],[15,16],[26,17],[40,17],[2,20],[6,20],[9,20],[15,20],[27,20],[33,20],[39,20],[45,20],[3,23],[17,23],[26,23],[18,26],[18,29],[26,29]],
	"8:town": [[17,2],[26,2],[43,2],[7,3],[39,3],[3,6],[30,6],[10,7],[27,7],[33,7],[44,7],[2,10],[6,10],[9,10],[15,10],[19,10],[26,10],[29,10],[35,10],[38,10],[41,10],[3,13],[8,15],[16,15],[43,15],[11,16],[26,17],[40,17],[2,20],[6,20],[9,20],[15,20],[27,20],[33,20],[39,20],[45,20],[3,23],[17,23],[26,23],[18,26],[18,29],[26,29]],
	"base:base": [[17,1],[22,2],[16,4],[24,8],[35,9],[16,11],[21,11],[24,11],[38,11],[13,13],[18,20]],
	"base:beach": [[20,2],[24,2]],
	"base:fields": [[20,2]],
	"base:grounds": [[20,2],[25,2],[40,10],[2,11],[10,11],[18,11],[30,11],[2,16],[10,16],[18,16],[32,16],[40,16],[25,23]],
	"base:homes": [[20,2],[6,7],[5,10],[8,10],[34,11],[31,12],[14,14],[36,14],[2,15],[22,15],[41,15],[16,18],[6,19],[2,20],[10,20],[19,20],[26,20],[29,20],[37,20],[45,20],[25,29]],
	"base:lane": [[5,1],[10,1],[5,8],[10,8],[5,15],[10,15],[5,22],[10,22],[5,29],[10,29]],
	"base:pad": [[31,2],[40,2],[31,20],[40,20],[8,23],[16,23],[24,23],[41,23],[49,23],[57,23],[64,24],[8,26],[42,27],[63,27],[20,29],[30,29],[49,29],[53,29],[40,30],[44,30],[56,30],[31,32],[40,38],[31,40]],
	"base:road": [[1,4],[8,4],[15,4],[22,4],[29,4],[1,9],[8,9],[15,9],[22,9],[29,9]],
	"base:sanctuary": [[17,14],[27,14],[18,18],[17,22],[26,22]],
	"base:scenic": [[6,1],[11,1],[6,8],[11,8],[6,15],[11,15],[6,22],[11,22],[6,29],[11,29]],
	"base:side": [[8,1],[13,1],[8,8],[13,8],[8,15],[13,15],[8,22],[13,22],[8,29],[13,29]],
	"base:station": [[31,2],[40,2],[32,10],[35,11],[43,11],[51,11],[59,11],[67,11],[75,11],[31,13],[38,16],[46,16],[49,16],[52,16],[60,16],[68,16],[71,16],[52,19],[60,19],[68,19],[51,23],[54,24],[62,24],[70,24],[16,29],[24,29],[32,29],[40,29],[48,29],[56,29],[64,29],[68,30],[15,32],[18,34],[26,34],[34,34],[42,34],[50,34],[58,34],[66,34],[14,43],[49,43]],
	"base:tech": [[8,1],[15,1],[8,8],[16,8],[8,15],[15,15],[8,22],[16,22]],
	"base:town": [[5,2],[17,2],[26,2],[40,2],[8,3],[44,3],[10,7],[27,7],[33,7],[2,10],[6,10],[9,10],[15,10],[19,10],[26,10],[29,10],[35,10],[38,10],[41,10],[3,13],[7,15],[13,15],[27,15],[40,15],[17,16],[2,20],[6,20],[9,20],[15,20],[26,20],[29,20],[35,20],[41,20],[3,23],[17,23],[18,26],[26,26],[18,29],[26,32]],
	"base:vista": [[10,1],[15,1],[10,8],[15,8]],
	"base:yard": [[1,6]],
};

function paintStyle(kit: number) {
	const n = ((kit % 64) + 64) % 64;
	if (n === 1) return 1;
	if (n === 2 || n === 5) return 2;
	if (n === 4) return 4;
	if (n === 3 || n === 6) return 6;
	if (n === 7 || n === 8) return 8;
	if (n === 0) return 0;
	const hue = ((peopleById(n).hue % 360) + 360) % 360;
	if (hue < 25) return 4;
	if (hue < 45) return 2;
	if (hue < 90) return 6;
	if (hue < 150) return 0;
	if (hue < 210) return 8;
	if (hue < 250) return 1;
	return 0;
}

function curbSpots(zone: Zone, kit: number) {
	const style = paintStyle(kit);
	return CURB_LAMPS[`${style}:${zone}`] || CURB_LAMPS[`base:${zone}`] || null;
}

/** Lamps only on the side of a street, never in the roadway, on water, or inside a building. */
function nearPortal(zone: Zone, c: number, r: number, kit: number) {
  const doors = zone === "road" ? [0, 2] : zone === "lane" ? [1, 3, 4] : [0];
  for (const door of doors) {
    for (const [dc, dr] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]] as Array<[number, number]>) {
      if (portalAt(zone, c + dc, r + dr, door, kit)) return true;
    }
  }
  return false;
}

function streetLamps(zone: Zone, others: PropDef[], kit = 0): PropDef[] {
  if (zone === "house" || zone === "hall" || zone === "lab" || zone === "arena" || zone === "bridge" || zone === "depot" || zone === "maze" || zone === "vault" || zone === "ark") return [];
  const { cols, rows } = metrics(zone);
  const taken = (c: number, r: number) => others.some((p) => inside(p, c, r));
  const painted = curbSpots(zone, kit);
  if (painted) {
    const out: PropDef[] = [];
    for (let i = 0; i < painted.length; i++) {
      const c = painted[i][0];
      const r = painted[i][1];
      if (c < 1 || r < 1 || c >= cols - 1 || r >= rows - 1) continue;
      if (nearPortal(zone, c, r, kit)) continue;
      if (taken(c, r)) continue;
      const ch = groundAt(zone, c, r, kit);
      if (ch === "#" || ch === "w" || ch === "H" || ch === "X" || ch === "T" || ch === "S") continue;
      out.push(lamp(`lamp-${out.length}`, c, r));
    }
    if (out.length) return out;
  }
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
        if (nearPortal(zone, sc, sr, kit)) continue;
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

function mouthOpen(zone: Zone, c: number, r: number, kit: number) {
  const doors = zone === "road" ? [0, 2] : zone === "lane" ? [1, 3, 4] : [0];
  for (const door of doors) if (portalAt(zone, c, r, door, kit)) return true;
  return false;
}

export function tileBlocked(zone: Zone, c: number, r: number, dead: Set<string>, kit = 0) {
  const ch = groundAt(zone, c, r, kit);
  if ((ch === "#" || ch === "X" || ch === "H") && !mouthOpen(zone, c, r, kit)) return true;
  if (ch === "w" && !bridged(zone, c, r, dead) && !mouthOpen(zone, c, r, kit)) return true;
  for (const p of propsFor(zone, kit)) {
    if (dead.has(p.id)) continue;
    if (p.kind === "fence" || p.kind === "bridge" || p.kind === "tree") continue;
    if (propBlocks(p, c, r)) return true;
  }
  return false;
}

function hit(zone: Zone, c: number, r: number, c0: number, c1: number, r0: number, r1 = r0) {
  const n = scaleOf(zone);
  return c >= c0 * n && c < (c1 + 1) * n && r >= r0 * n && r < (r1 + 1) * n;
}

function arrive(zone: Zone, lc: number, lr: number, from: "n" | "s" | "e" | "w") {
  const n = Math.max(1, scaleOf(zone));
  if (from === "n" || from === "s") return pastMouth(zone, from, lc * n);
  return pastMouth(zone, from, lr * n);
}

function stationGrid(kit = 0) {
  return STATION_GRIDS[((kit % 4) + 4) % 4];
}

function stationSouth(kit = 0) {
  const grid = stationGrid(kit);
  const cols = grid[0].length;
  const rows = grid.length;
  return { cols, rows, left: Math.floor(cols * 0.18), right: Math.floor(cols * 0.62), span: 4 };
}

function stationEdgeOpen(kit: number, r: number) {
  const grid = stationGrid(kit);
  const ch = grid[r]?.[grid[0].length - 1];
  return ch === "p" || ch === "g" || ch === ".";
}

function stationEastMouth(kit: number, c: number, r: number) {
  const grid = stationGrid(kit);
  const cols = grid[0].length;
  const depth = mouthCells("station");
  if (c < cols - depth || c >= cols) return false;
  const ch = grid[r]?.[c];
  if (ch !== "p" && ch !== "g" && ch !== ".") return false;
  for (let row = r - depth; row <= r + depth; row++) if (stationEdgeOpen(kit, row)) return true;
  return false;
}

function stationEastIn(kit = 0, row = -1) {
  const grid = stationGrid(kit);
  const cols = grid[0].length;
  let r = row;
  if (r < 0) {
    r = 0;
    for (let i = 0; i < grid.length; i++) if (stationEdgeOpen(kit, i)) { r = i; break; }
  }
  for (let c = cols - 2; c >= 1; c--) {
    const ch = grid[r][c];
    if (ch === "p" || ch === "g" || ch === ".") return { c, r };
  }
  return { c: Math.max(1, cols - 2), r };
}

function templeDoorStep() {
  const grid = GRIDS.temple;
  let c0 = grid[0].length;
  let c1 = 0;
  let r0 = grid.length;
  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c] !== "T") continue;
      if (c < c0) c0 = c;
      if (c > c1) c1 = c;
      if (r < r0) r0 = r;
    }
  }
  return { c: Math.floor((c0 + c1) / 2), r: Math.max(1, r0 - 1) };
}

/** How far an area-to-area mouth reaches, in cells. About the road end marked on the map. */
export function mouthCells(_zone?: string) {
  return 3;
}

function walkCh(ch: string | undefined) {
  return ch === "p" || ch === "g" || ch === "." || ch === "T";
}

const rimSets = new Map<string, Set<string>>();
const shellCache = new Map<string, PropDef[]>();

function shellBlocks(zone: Zone, c: number, r: number) {
  let list = shellCache.get(zone);
  if (!list) {
    list = scaleProps(zone, buildProps(zone, 0));
    shellCache.set(zone, list);
  }
  return list.some((p) => propBlocks(p, c, r));
}

/** Path mouth on a map edge, plus the walkable ground beside it, several cells deep. Not a building door. */
function onRim(zone: Zone, edge: "n" | "s" | "e" | "w", c: number, r: number) {
  const key = zone + ":" + edge;
  let set = rimSets.get(key);
  if (!set) {
    const { cols, rows, grid } = metrics(zone);
    const depth = mouthCells(zone);
    const shoulder = mouthCells(zone);
    const walk = (cc: number, rr: number) => cc >= 0 && rr >= 0 && cc < cols && rr < rows && walkCh(grid[rr][cc]) && !shellBlocks(zone, cc, rr);
    const isP = (cc: number, rr: number) => grid[rr]?.[cc] === "p";
    set = new Set();
    const runsOf = (idx: number[]) => {
      const sorted = [...new Set(idx)].sort((a, b) => a - b);
      const runs: Array<[number, number]> = [];
      if (!sorted.length) return runs;
      let start = sorted[0];
      let prev = sorted[0];
      for (const n of sorted.slice(1)) {
        if (n > prev + 1) {
          runs.push([start, prev]);
          start = n;
        }
        prev = n;
      }
      runs.push([start, prev]);
      return runs;
    };
    if (edge === "n" || edge === "s") {
      const rim = edge === "n" ? 0 : rows - 1;
      const dir = edge === "n" ? 1 : -1;
      const path: number[] = [];
      for (let col = 0; col < cols; col++) {
        for (let d = 0; d < depth; d++) {
          const rr = rim + dir * d;
          if (rr < 0 || rr >= rows) break;
          if (isP(col, rr)) { path.push(col); break; }
        }
      }
      for (const [a, b] of runsOf(path)) {
        for (let d = 0; d < depth; d++) {
          const rr = rim + dir * d;
          if (rr < 0 || rr >= rows) break;
          let left = a;
          let right = b;
          while (left <= right && !walk(left, rr)) left++;
          while (right >= left && !walk(right, rr)) right--;
          if (left > right) continue;
          const coreL = left;
          const coreR = right;
          while (left - 1 >= coreL - shoulder && walk(left - 1, rr)) left--;
          while (right + 1 <= coreR + shoulder && walk(right + 1, rr)) right++;
          for (let col = left; col <= right; col++) if (walk(col, rr)) set.add(col + "," + rr);
        }
      }
    } else {
      const rim = edge === "w" ? 0 : cols - 1;
      const dir = edge === "w" ? 1 : -1;
      const path: number[] = [];
      for (let row = 0; row < rows; row++) {
        for (let d = 0; d < depth; d++) {
          const col = rim + dir * d;
          if (col < 0 || col >= cols) break;
          if (isP(col, row)) { path.push(row); break; }
        }
      }
      for (const [a, b] of runsOf(path)) {
        for (let d = 0; d < depth; d++) {
          const col = rim + dir * d;
          if (col < 0 || col >= cols) break;
          let top = a;
          let bot = b;
          while (top <= bot && !walk(col, top)) top++;
          while (bot >= top && !walk(col, bot)) bot--;
          if (top > bot) continue;
          const coreT = top;
          const coreB = bot;
          while (top - 1 >= coreT - shoulder && walk(col, top - 1)) top--;
          while (bot + 1 <= coreB + shoulder && walk(col, bot + 1)) bot++;
          for (let row = top; row <= bot; row++) if (walk(col, row)) set.add(col + "," + row);
        }
      }
    }
    rimSets.set(key, set);
  }
  return set.has(c + "," + r);
}

/** Wide edge band around an existing opening. lo/hi are cells on the cross axis. */
function edgeBand(zone: Zone, edge: "n" | "s" | "e" | "w", c: number, r: number, lo: number, hi: number) {
  const depth = mouthCells(zone);
  const shoulder = mouthCells(zone);
  const { cols, rows, grid } = metrics(zone);
  const walk = (cc: number, rr: number) => cc >= 0 && rr >= 0 && cc < cols && rr < rows && walkCh(grid[rr][cc]) && !shellBlocks(zone, cc, rr);
  if (edge === "n" || edge === "s") {
    const dist = edge === "n" ? r : rows - 1 - r;
    if (dist < 0 || dist >= depth || c < lo - shoulder || c > hi + shoulder || !walk(c, r)) return false;
    const from = Math.min(Math.max(c, lo), hi);
    const step = c === from ? 0 : c < from ? 1 : -1;
    for (let x = c; step !== 0 && x !== from; x += step) if (!walk(x, r)) return false;
    return true;
  }
  const dist = edge === "w" ? c : cols - 1 - c;
  if (dist < 0 || dist >= depth || r < lo - shoulder || r > hi + shoulder || !walk(c, r)) return false;
  const from = Math.min(Math.max(r, lo), hi);
  const step = r === from ? 0 : r < from ? 1 : -1;
  for (let y = r; step !== 0 && y !== from; y += step) if (!walk(c, y)) return false;
  return true;
}

/** First cell past a widened mouth, so arriving does not immediately walk back out. */
function pastMouth(zone: Zone, edge: "n" | "s" | "e" | "w", cross: number) {
  const { cols, rows, grid } = metrics(zone);
  const inset = mouthCells(zone);
  const open = (cc: number, rr: number) => {
    if (cc < 0 || rr < 0 || cc >= cols || rr >= rows) return false;
    const ch = grid[rr][cc];
    return ch === "p" || ch === "g" || ch === ".";
  };
  const hunt = (rr: number, cc: number, horizontal: boolean) => {
    for (let dist = inset; dist <= inset + 8; dist++) {
      const a = horizontal ? (edge === "w" ? dist : cols - 1 - dist) : cc;
      const b = horizontal ? rr : (edge === "n" ? dist : rows - 1 - dist);
      if (a < 0 || b < 0 || a >= cols || b >= rows) continue;
      for (let slide = 0; slide <= 8; slide++) {
        const offs = slide === 0 ? [0] : [-slide, slide];
        for (const off of offs) {
          const x = horizontal ? a : cross + off;
          const y = horizontal ? cross + off : b;
          if (open(x, y)) return { c: x, r: y };
        }
      }
    }
    return { c: Math.max(0, Math.min(cols - 1, cross)), r: Math.max(1, Math.min(rows - 2, edge === "n" ? inset : rows - 1 - inset)) };
  };
  if (edge === "w" || edge === "e") return hunt(cross, 0, true);
  return hunt(0, cross, false);
}

export function portalAt(zone: Zone, c: number, r: number, door = 0, kit = 0): Portal | null {
  const home = (lc: number, lr: number, cw: number, ch: number, which: number, need: string): Portal | null => {
    const mouth = southDoor(lc, lr, cw, ch, scaleOf("homes"));
    if (!onDoor(c, r, mouth)) return null;
    return { zone: "house", c: 6, r: 7, door: which, need };
  };
  if (zone === "town") {
    if (onRim("town", "n", c, r)) return { zone: "scenic", ...pastMouth("scenic", "s", 8), door: 0 };
    if (onRim("town", "s", c, r)) return { zone: "side", ...pastMouth("side", "n", 10), door: 0 };
    if (onRim("town", "w", c, r)) return { zone: "road", ...pastMouth("road", "e", 6), door: 0 };
    if (onRim("town", "e", c, r)) return { zone: "road", ...pastMouth("road", "w", 6), door: 2 };
    if (onDoor(c, r, southDoor(1, 1, 4, 4, scaleOf("town")))) return { zone: "hall", c: 6, r: 7, door: 0, need: "hall" };
    if (onDoor(c, r, southDoor(18, 1, 4, 4, scaleOf("town")))) return { zone: "lab", c: 6, r: 7, door: 2, need: "lab" };
  } else if (zone === "scenic") {
    if (onRim("scenic", "n", c, r)) return { zone: "sanctuary", ...arrive("sanctuary", 10, 15, "s"), door: 0 };
    if (onRim("scenic", "s", c, r)) return { zone: "town", ...arrive("town", 10, 0, "n"), door: 0 };
  } else if (zone === "side") {
    if (onRim("side", "n", c, r)) return { zone: "town", ...arrive("town", 10, 17, "s"), door: 0 };
    if (onRim("side", "s", c, r)) return { zone: "pad", ...arrive("pad", 17, 0, "n"), door: 0 };
  } else if (zone === "road") {
    const west = onRim("road", "w", c, r);
    const east = onRim("road", "e", c, r);
    if (door === 2) {
      if (west) return { zone: "town", ...arrive("town", 23, 9, "e"), door: 0 };
      if (east) return { zone: "grounds", ...arrive("grounds", 0, 7, "w"), door: 0 };
    } else {
      if (west) return { zone: "homes", ...arrive("homes", 23, 8, "e"), door: 0 };
      if (east) return { zone: "town", ...arrive("town", 0, 9, "w"), door: 0 };
    }
  } else if (zone === "lane") {
    const north = onRim("lane", "n", c, r);
    const south = onRim("lane", "s", c, r);
    if (door === 3) {
      if (north) return { zone: "grounds", ...arrive("grounds", 11, 12, "s"), door: 0 };
      if (south) return { zone: "temple", ...arrive("temple", 11, 0, "n"), door: 0 };
    } else if (door === 4) {
      if (north) return { zone: "base", ...pastMouth("base", "s", 19), door: 0 };
      if (south) return { zone: "grounds", ...arrive("grounds", 11, 0, "n"), door: 0 };
    } else {
      if (north) return { zone: "homes", ...arrive("homes", 12, 15, "s"), door: 0 };
      if (south) return { zone: "fields", ...arrive("fields", 11, 0, "n"), door: 0 };
    }
  } else if (zone === "grounds") {
    if (onRim("grounds", "w", c, r)) return { zone: "road", ...pastMouth("road", "e", 6), door: 2 };
    if (onRim("grounds", "n", c, r)) return { zone: "lane", ...pastMouth("lane", "s", 7), door: 4 };
    if (onRim("grounds", "s", c, r)) return { zone: "lane", ...pastMouth("lane", "n", 7), door: 3 };
    if (onDoor(c, r, southDoor(16, 1, 7, 5, scaleOf("grounds")))) return { zone: "arena", c: 6, r: 7, door: 1, need: "arena" };
  } else if (zone === "homes") {
    if (onRim("homes", "w", c, r)) return { zone: "bank", ...pastMouth("bank", "e", 13), door: 0 };
    if (onRim("homes", "s", c, r)) return { zone: "lane", ...pastMouth("lane", "n", 7), door: 1 };
    if (onRim("homes", "e", c, r)) return { zone: "road", ...pastMouth("road", "w", 6), door: 0 };
    const houses: Array<[number, number, number, number, number, string]> = [[2, 1, 4, 4, 0, "house0"], [16, 3, 4, 4, 1, "house1"], [8, 10, 3, 4, 2, "house2"], [14, 10, 4, 4, 3, "house3"], [8, 1, 3, 3, 4, "house4"], [12, 1, 3, 3, 5, "house5"]];
    for (const [lc, lr, cw, ch, which, need] of houses) {
      const gate = home(lc, lr, cw, ch, which, need);
      if (gate) return gate;
    }
  } else if (zone === "bank") {
    if (onRim("bank", "e", c, r)) return { zone: "homes", ...pastMouth("homes", "w", 13), door: 0 };
    const mouth = southDoor(8, 1, 6, 4, scaleOf("bank"));
    if (onDoor(c, r, mouth)) return { zone: "vault", c: 7, r: 8, door: 0, need: "bank" };
  } else if (zone === "vault") {
    if (r === 10 && c >= 6 && c <= 9) {
      const mouth = southDoor(8, 1, 6, 4, scaleOf("bank"));
      return { zone: "bank", c: mouth.doorC + Math.floor(mouth.doorSpan / 2), r: mouth.doorR + mouth.doorH, door: 0 };
    }
  } else if (zone === "pad") {
    if (onRim("pad", "n", c, r)) return { zone: "side", ...pastMouth("side", "s", 10), door: 0 };
    if (onRim("pad", "s", c, r)) return { zone: "tech", ...pastMouth("tech", "n", 11), door: 0 };
    if (hit("pad", c, r, 17, 21, 9)) return { zone: "ark", c: 10, r: 12, door: 0 };
  } else if (zone === "ark") {
    if (r === 14 && c >= 9 && c <= 12) return { zone: "pad", c: 36, r: 22, door: 0 };
  } else if (zone === "tech") {
    if (onRim("tech", "n", c, r)) return { zone: "pad", ...arrive("pad", 17, 21, "s"), door: 0 };
    if (onRim("tech", "s", c, r)) return { zone: "station", ...pastMouth("station", "n", 34), door: 0 };
  } else if (zone === "station") {
    const plan = stationPlan(kit);
    const n = scaleOf("station");
    const south = stationSouth(kit);
    const wide = mouthCells("station");
    if (edgeBand("station", "n", c, r, 32, 39)) return { zone: "tech", ...pastMouth("tech", "s", 11), door: 0 };
    if (r === south.rows - 1 && c >= south.left - wide && c < south.left + south.span + wide) return { zone: "vista", ...pastMouth("vista", "n", 12), door: 0 };
    if (r === south.rows - 1 && c >= south.right - wide && c < south.right + south.span + wide) return { zone: "beach", ...arrive("beach", 11, 0, "n"), door: 0 };
    const dc = plan.doorC * n;
    const dr = plan.doorR * n;
    if (r >= dr && r < dr + n && c >= dc && c < dc + 2 * n) return { zone: "bridge", c: 13, r: 12, door: 0, need: "station" };
    if (stationEastMouth(kit, c, r)) return { zone: "yard", ...pastMouth("yard", "w", 6), door: 0 };
  } else if (zone === "vista") {
    if (edgeBand("vista", "n", c, r, 11, 14)) {
      const south = stationSouth(kit);
      return { zone: "station", c: south.left, r: south.rows - 2, door: 0 };
    }
  } else if (zone === "base") {
    if (edgeBand("base", "s", c, r, 18, 21)) return { zone: "lane", ...pastMouth("lane", "n", 7), door: 4 };
  } else if (zone === "yard") {
    if (edgeBand("yard", "w", c, r, 6, 6)) {
      const back = stationEastIn(kit);
      return { zone: "station", ...pastMouth("station", "e", back.r), door: 0 };
    }
    if (c === 10 && r === 10) return { zone: "depot", c: 7, r: 5, door: 0, need: "fuel" };
  } else if (zone === "bridge") {
    if (r === 13 && c >= 8 && c <= 17) {
      const plan = stationPlan(kit);
      const n = scaleOf("station");
      return { zone: "station", c: plan.doorC * n + 1, r: plan.doorR * n + n, door: 0 };
    }
  } else if (zone === "depot") {
    if (r === 6 && c >= 4 && c <= 9) return { zone: "yard", c: 10, r: 11, door: 0 };
  } else if (zone === "sanctuary") {
    if (onRim("sanctuary", "s", c, r)) return { zone: "scenic", ...pastMouth("scenic", "n", 8), door: 0 };
  } else if (zone === "fields") {
    if (onRim("fields", "n", c, r)) return { zone: "lane", ...pastMouth("lane", "s", 7), door: 1 };
    if (edgeBand("fields", "w", c, r, 12, 13)) return { zone: "meadow", ...pastMouth("meadow", "e", 14), door: 0 };
  } else if (zone === "meadow") {
    if (edgeBand("meadow", "e", c, r, 14, 15)) return { zone: "fields", ...arrive("fields", 0, 6, "w"), door: 0 };
  } else if (zone === "beach") {
    if (onRim("beach", "n", c, r)) {
      const south = stationSouth(kit);
      return { zone: "station", c: south.right, r: south.rows - 2, door: 0 };
    }
    if (edgeBand("beach", "w", c, r, 12, 13)) return { zone: "cave", ...pastMouth("cave", "e", 5), door: 0 };
  } else if (zone === "cave") {
    if (edgeBand("cave", "e", c, r, 4, 7)) return { zone: "beach", ...arrive("beach", 0, 6, "w"), door: 0 };
    if (edgeBand("cave", "n", c, r, 4, 19)) return { zone: "crystal", ...pastMouth("crystal", "s", 12), door: 0 };
  } else if (zone === "crystal") {
    if (edgeBand("crystal", "s", c, r, 12, 14)) return { zone: "cave", ...pastMouth("cave", "n", 12), door: 0 };
    if (edgeBand("crystal", "n", c, r, 12, 14)) return { zone: "stalag", ...pastMouth("stalag", "s", 11), door: 0 };
  } else if (zone === "stalag") {
    if (edgeBand("stalag", "s", c, r, 8, 15)) return { zone: "crystal", ...pastMouth("crystal", "n", 12), door: 0 };
    if (edgeBand("stalag", "n", c, r, 8, 15)) return { zone: "temple", ...arrive("temple", 12, 13, "s"), door: 0 };
  } else if (zone === "temple") {
    if (onRim("temple", "n", c, r)) return { zone: "lane", ...pastMouth("lane", "s", 7), door: 3 };
    if (onRim("temple", "s", c, r)) return { zone: "stalag", ...pastMouth("stalag", "n", 11), door: 0 };
    if (groundAt("temple", c, r) === "T") return { zone: "maze", c: 19, r: 25, door: 0 };
  } else if (zone === "maze") {
    if (r === 27 && (c === 19 || c === 20)) return { zone: "temple", ...templeDoorStep(), door: 0 };
  } else if (r === 8 && c >= 4 && c <= 7 && (zone === "hall" || zone === "arena" || zone === "lab" || zone === "house")) {
    if (zone === "hall") {
      const mouth = southDoor(1, 1, 4, 4, scaleOf("town"));
      return { zone: "town", c: mouth.doorC, r: mouth.doorR + mouth.doorH, door: 0 };
    }
    if (zone === "arena") {
      const mouth = southDoor(16, 1, 7, 5, scaleOf("grounds"));
      return { zone: "grounds", c: mouth.doorC, r: mouth.doorR + mouth.doorH, door: 1 };
    }
    if (zone === "lab") {
      const mouth = southDoor(18, 1, 4, 4, scaleOf("town"));
      return { zone: "town", c: mouth.doorC, r: mouth.doorR + mouth.doorH, door: 2 };
    }
    const bodies: Array<[number, number, number, number]> = [[2, 1, 4, 4], [16, 3, 4, 4], [8, 10, 3, 4], [14, 10, 4, 4], [8, 1, 3, 3], [12, 1, 3, 3]];
    const body = bodies[door] ?? bodies[0];
    const mouth = southDoor(body[0], body[1], body[2], body[3], scaleOf("homes"));
    return { zone: "homes", c: mouth.doorC, r: mouth.doorR + mouth.doorH, door };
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
  if (zone !== "sanctuary") return false;
  const n = scaleOf(zone);
  const lc = Math.floor(c / n);
  const lr = Math.floor(r / n);
  return lr >= 7 && lr <= 8 && lc >= 11 && lc <= 12;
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
  const n = scaleOf(zone);
  const pos = centerOf(zone, c * n + n / 2 - 0.5, r * n + n / 2 - 0.5);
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
    const n = scaleOf("town");
    const ch = groundAt("town", c * n, r * n);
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
    const n = scaleOf("town");
    const ch = groundAt("town", c * n, r * n);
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

let arkOwed = false;
let arkWatch = "";

/** The One stole an Ark. The next pyramid that still has one is watched. */
export function noteArkTheft() {
  arkOwed = true;
  arkWatch = "";
}

export function arkWatchState() {
  return { owed: arkOwed, place: arkWatch };
}

export function restoreArkWatch(owed: boolean, place?: string) {
  arkOwed = !!owed;
  arkWatch = place || "";
}

export function resetArkWatch() {
  arkOwed = false;
  arkWatch = "";
}

/** Lock the debt onto the pyramid The One is looking at, if it still holds an Ark. */
export function armArkWatch(place: string) {
  if (!arkOwed || !place) return false;
  arkWatch = place;
  arkOwed = false;
  return true;
}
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
  return standBeforeArch(home, [deity, ...monks]);
}

function standBeforeArch(zone: Zone, spots: FolkSpot[]) {
  const arch = propsFor(zone, 0, 0).find((p) => p.kind === "arch");
  const god = spots.find((spot) => spot.role === "god");
  if (!arch || !god) return spots;
  const { cols, rows } = metrics(zone);
  const left = arch.c / cols;
  const right = (arch.c + arch.cw) / cols;
  const foot = (arch.r + arch.ch) / rows;
  if (god.x < left - 0.02 || god.x > right + 0.02 || god.y > foot + 0.004) return spots;
  const mid = (arch.c + arch.cw / 2) / cols;
  god.x = mid;
  god.y = (arch.r + arch.ch + 0.8) / rows;
  god.face = 0;
  const party = spots.filter((spot) => spot.id.startsWith("god-monk"));
  party.forEach((spot, i) => {
    const span = Math.min(arch.cw * 0.28, 1.7);
    const along = party.length === 1 ? 0 : ((i / (party.length - 1)) - 0.5) * 2;
    spot.x = mid + (along * span) / cols;
    spot.y = god.y + 0.35 / rows;
    spot.face = 0;
  });
  return spots;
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
    if (spot.id.startsWith("ark-monk")) {
      spot.era = era;
      spot.role = "monk";
      spot.cast = "blue";
      continue;
    }
    if (spot.role === "god" || spot.role === "master" || spot.vow || spot.id.startsWith("god-monk") || spot.id.startsWith("dojo-") || spot.id === "ark-thief" || spot.id === "ark-guard") continue;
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
    if (spot.role === "general" || spot.role === "greeter" || spot.role === "banker") {
      spot.cast = "";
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
    if (spot.beast || spot.role === "god" || spot.role === "master" || spot.role === "general" || spot.role === "greeter" || spot.role === "banker" || spot.hostile || spot.vow || spot.id.startsWith("god-monk") || spot.id.startsWith("ark-monk") || spot.id.startsWith("dojo-") || spot.id === "k-arena" || spot.id === "ark-thief" || spot.id === "ark-guard") continue;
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
      at("town", "sq2", 10, 11, 0, { gender: "f", wander: true, chat: ["North is the sanctuary, through the scenic road.", "South is the side-view road. It ends on the pyramid.", "Stay on the pale stones. They know the way out."] }),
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
      at("grounds", "v0", 4, 7, 2, { wander: true, chat: [...hey, "Town is west. The base is north. The old temple is south."] }),
      at("grounds", "v1", 15, 4, 1, { wander: true, chat: ["I walk out here when the town feels small.", "The students wait by the road. The master is inside."] }),
      at("grounds", "dojo-out-0", 8, 7, 0, { wander: false, chat: ["We train out here until the master calls us in.", "The arena door is on the south face of the dojo."] }),
      at("grounds", "dojo-out-1", 11, 7, 0, { wander: false, chat: ["Four of us. The mat inside is for the duel.", "Bow if you go in."] }),
      at("grounds", "dojo-out-2", 14, 7, 1, { wander: false, chat: ["I am still learning the first step.", "The path south is the abandoned temple."] }),
      at("grounds", "dojo-out-3", 18, 7, 1, { wander: false, chat: ["North is the base. The general does not like lateness.", "I will sit if a duel starts."] }),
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
      at("homes", "r5", 8, 7, 2, { wander: true, chat: ["The pond is only for looking.", "The farm is the road south. The bank is west, where the lane leaves the houses."] }),
      at("homes", "r6", 8, 13, 3, { chat: ["I sit by the water in the afternoon.", "If a horse looks at you, look back. It is polite.", ...hey] }),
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
    const greet = (id: string, c: number, r: number, line: string) => at("pad", id, c, r, 3, { role: "greeter", gender: "f", wander: false, pose: "stand", chat: [line, ...hey, "North is the side-view road, back to town. South is the high-tech road to the station. The door is cut into the base of the pyramid. The stairs are the only way down to it."] });
    return [
      greet("g0", 11, 8, "You landed. The basket is grain, not a gift I will drop."),
      greet("g1", 26, 8, "The stairs are short. The welcome is not."),
      greet("g2", 11, 10, "I brought water in the basket. The cloak looks thirsty."),
      greet("g3", 26, 10, "Five of us came. The rest are in the town square."),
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
    const general = at("base", "general", 7, 3, 0, {
      role: "general",
      wander: false,
      chat: [
        `I am the Major General of ${place || "this world"}.`,
        "This is the command barracks. The door faces the parade ground.",
        "The ranks stand at attention outside. They do not break until I say.",
      ],
    });
    const attention = (id: string, c: number, r: number, face = 0) => at("base", id, c, r, face, {
      wander: false,
      chat: ["At attention.", "The general is inside the command barracks. North-west hall, door on the south wall.", "We hold the line until dismissed."],
    });
    const ranks = [
      attention("r0", 13, 8), attention("r1", 14, 8), attention("r2", 15, 8),
      attention("r3", 13, 10), attention("r4", 14, 10), attention("r5", 15, 10),
      attention("r6", 21, 8), attention("r7", 22, 8), attention("r8", 23, 8),
      attention("r9", 21, 9), attention("r10", 22, 9), attention("r11", 23, 9),
      attention("r12", 14, 13), attention("r13", 15, 13),
      attention("r14", 22, 13), attention("r15", 23, 13),
      attention("s-door-w", 6, 7), attention("s-door-e", 11, 7),
    ];
    if (night) {
      return [
        general,
        attention("sentry-a", 6, 7),
        attention("sentry-b", 11, 7),
        attention("sentry-c", 14, 8),
        attention("sentry-d", 22, 8),
      ];
    }
    return [general, ...ranks];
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
      at("fields", "v0", 12, 3, 0, { wander: true, chat: [...hey, "Homes are north. The bank is west of the houses. The meadow is west of here."] }),
      ...farmersOf("fields"),
      ...pets,
    ];
  }
  if (zone === "meadow") {
    const pets = beastsOf("meadow");
    if (night) return pets;
    return [at("meadow", "v0", 12, 8, 1, { wander: true, chat: ["The upper pond is deep. The path between the ponds is the road.", "The farm is back east.", ...hey] }), ...pets];
  }
  if (zone === "beach") {
    const pets = beastsOf("beach");
    const fire = crowd("beach", kit, "fire");
    if (night) return [...fire, ...pets];
    return [
      at("beach", "v0", 14, 3, 0, { wander: true, chat: ["The water stops you. The sand does not.", "North is the station. A cave opens on the west edge.", ...hey] }),
      at("beach", "sand-a", 8, 5, 0, { pose: "sit", chat: ["We came to watch the water do nothing. It is very good at it.", "The station road is north, if sitting bores you."] }),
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
    return [at("temple", "v0", 16, 1, 1, { chat: ["The lit door is the way in.", "North returns to the dojo. South is the old stone road. The maze still hides the gold.", ...hey] })];
  }
  if (zone === "bank") {
    return [
      at("bank", "v0", 4, 9, 1, { wander: true, chat: ["The bank is the big building. The counter is inside.", "East along the road is the houses.", ...hey] }),
      at("bank", "v1", 18, 9, 3, { chat: ["I come when the purse gets heavy.", "The door faces the road."] }),
    ];
  }
  if (zone === "vault") {
    return [at("vault", "banker", 6, 3, 0, { role: "banker", wander: false, chat: [`I keep the vault of ${place || "this world"}.`, "The counter stays between us. The gold stays behind me.", "The door returns to the street. The houses are east."] })];
  }
  if (zone === "scenic") {
    return [
      at("scenic", "v0", 8, 8, 0, { wander: true, chat: ["The ponds are for looking. The stones are for walking.", "North is the sanctuary. South is the town.", ...hey] }),
      at("scenic", "v1", 12, 22, 1, { gender: "f", wander: true, chat: ["Someone left flowers by the statue. I water them.", "The arch is only a gate if you walk through it."] }),
      at("scenic", "pet", 4, 16, 2, { beast: "pet", wander: true, scale: 0.72, chat: [] }),
    ];
  }
  if (zone === "side") {
    return [
      at("side", "v0", 10, 28, 0, { wander: true, chat: ["Look up. That color is this world.", "North, where the sky starts, is town. South is the pyramid.", ...hey] }),
      at("side", "v1", 15, 30, 1, { pose: "sit", chat: ["I sit where I can see the horizon and still hear the road."] }),
      at("side", "pet", 6, 32, 2, { beast: "pet", wander: true, scale: 0.7, chat: [] }),
    ];
  }
  if (zone === "tech") {
    return [
      at("tech", "v0", 12, 10, 0, { role: "astronaut", wander: true, chat: ["The plates in this road are newer than the pyramid.", "North is the landing. South is the station.", ...hey] }),
      at("tech", "v1", 16, 18, 2, { role: "astronaut", wander: true, chat: ["Stay off the light strips if you can. They are only paint. I still avoid them."] }),
    ];
  }
  if (zone === "road") {
    const northish = door === 2 ? "The dojo is east. Town is west." : "Homes are west. Town is east.";
    return [
      at("road", "v0", 16, 6, 2, { wander: true, chat: [northish, "The ponds are not a shortcut.", ...hey] }),
      at("road", "pet", 10, 7, 1, { beast: "pet", wander: true, scale: 0.72, chat: [] }),
    ];
  }
  if (zone === "lane") {
    const where = door === 4 ? "North is the base. South is the dojo." : door === 3 ? "North is the dojo. South is the temple." : "North is the neighborhood. South is the farm.";
    return [
      at("lane", "v0", 7, 14, 0, { wander: true, chat: [where, "I walk this because the view is better than the town square.", ...hey] }),
      at("lane", "pet", 4, 20, 2, { beast: "pet", wander: true, scale: 0.7, chat: [] }),
    ];
  }
  if (zone === "vista") {
    return [
      at("vista", "v0", 8, 6, 0, { pose: "sit", chat: ["From here the water is a line and the sky is the rest.", "North returns to the station."] }),
      at("vista", "v1", 16, 8, 1, { pose: "sit", gender: "f", chat: ["I came for the horizon. It has not disappointed me."] }),
      at("vista", "pet", 18, 5, 2, { beast: "pet", wander: true, scale: 0.72, chat: [] }),
    ];
  }
  if (zone === "ark") {
    const spots: FolkSpot[] = [
      at("ark", "ark-thief", 12, 13, 3, { wander: false, role: "folk", gender: "m", chat: ["It shall be mine!"] }),
    ];
    const roll = mixHash((place || "world") + ":ark-god");
    if (arkWatch === (place || "") || roll % 100 < 20) {
      const resident = residentGod(place, false);
      let i = (roll >>> 8) % GODS.length;
      if (resident && GODS[i]?.id === resident.id) i = (i + 3) % GODS.length;
      const god = GODS[i] ?? GODS[0];
      const ark = propsFor("ark", 0, 0).find((p) => p.kind === "ark");
      const { cols, rows } = metrics("ark");
      const mid = ark ? (ark.c + ark.cw / 2) / cols : 11 / cols;
      const front = ark ? (ark.r + ark.ch + 0.85) / rows : 10.5 / rows;
      spots.push(at("ark", `god-${god.id}`, 10, 10, 0, {
        role: "god",
        god: god.id,
        art: god.art,
        title: god.title,
        gender: god.gender,
        wander: false,
        scale: 1.08,
        chat: [god.line, "The Ark stays. So do I."],
        x: mid,
        y: front,
      }));
      for (let n = 0; n < 2; n++) {
        const side = n === 0 ? -1.55 : 1.55;
        spots.push(at("ark", `ark-monk-${n}`, 8 + n * 4, 10, 0, {
          role: "monk",
          gender: n === 0 ? "m" : "f",
          wander: false,
          cast: "blue",
          chat: ["We keep the Ark.", "The god stands with this world."],
          x: mid + side / cols,
          y: front + 0.35 / rows,
        }));
      }
    } else {
      spots.push(at("ark", "ark-guard", 15, 7, 0, { wander: false, role: "monk", gender: "m", cast: "blue", chat: ["Hands off."] }));
    }
    return spots;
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
    grid.forEach((row, i) => {
      if (row.length !== cols) problems.push(`${zone} ragged r${i} ${row.length}/${cols}`);
    });
    if (grid.length !== rows) problems.push(`${zone} rows`);
  }
  const open = new Set<string>();
  const want = ["sanctuary", "bank", "vault", "fields", "grounds", "temple", "base", "side", "tech", "station", "vista", "beach", "cave", "ark", "yard", "bridge", "depot", "maze", "hall", "arena", "lab", "house", "meadow", "scenic", "road", "lane", "town", "pad", "crystal", "stalag"];
  const seenZ = new Set<string>();
  const q: { zone: Zone; door: number }[] = [{ zone: "pad", door: 0 }];
  while (q.length) {
    const cur = q.pop()!;
    const key = `${cur.zone}:${cur.door}`;
    if (seenZ.has(key)) continue;
    seenZ.add(key);
    for (const cell of portalCells(cur.zone, cur.door, 0)) {
      const g = portalAt(cur.zone, cell.c, cell.r, cur.door, 0);
      if (!g) continue;
      const dest = `${g.zone}:${g.door}`;
      if (!seenZ.has(dest)) q.push({ zone: g.zone, door: g.door });
      if (tileBlocked(g.zone, g.c, g.r, open, 0)) problems.push(`blocked arrival ${cur.zone}->${g.zone} ${g.c},${g.r}`);
      if (portalAt(g.zone, g.c, g.r, g.door, 0)) problems.push(`arrival is a door ${cur.zone}:${cur.door}->${g.zone} ${g.c},${g.r} door ${g.door}`);
    }
  }
  for (const w of want) if (![...seenZ].some((k) => k.startsWith(w + ":"))) problems.push(`unreachable zone ${w}`);
  const doorsOf = (zone: Zone) => zone === "road" ? [0, 2] : zone === "lane" ? [1, 3, 4] : zone === "house" ? [0] : [0];
  for (const zone of Object.keys(GRIDS) as Zone[]) {
    const kits = zone === "station" ? [0, 1, 2, 3] : [0];
    for (const kit of kits) {
      for (const door of doorsOf(zone)) {
        const { cols, rows } = metrics(zone);
        let start: { c: number; r: number } | null = null;
        for (let r = 0; r < rows && !start; r++) {
          for (let c = 0; c < cols; c++) {
            if (!tileBlocked(zone, c, r, open, kit) && !portalAt(zone, c, r, door, kit)) { start = { c, r }; break; }
          }
        }
        if (!start) { problems.push(`${zone} kit ${kit} door ${door} has no floor`); continue; }
        const seen = bfs(zone, start, open, kit);
        const cells = portalCells(zone, door, kit);
        if (!cells.length && zone !== "maze") {
          /* interiors and dead-ends still need a connected floor */
        }
        for (const cell of cells) if (!seen.has(`${cell.c},${cell.r}`)) problems.push(`${zone} kit ${kit} door ${door} cannot reach portal ${cell.c},${cell.r}`);
        let pockets = 0;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (tileBlocked(zone, c, r, open, kit) || seen.has(`${c},${r}`)) continue;
            pockets++;
            if (pockets <= 6) problems.push(`${zone} kit ${kit} pocket ${c},${r}`);
          }
        }
        if (pockets > 6) problems.push(`${zone} kit ${kit} pockets ${pockets}`);
      }
    }
  }
  const pad = metrics("pad");
  let tops = 0;
  for (let r = 0; r < pad.rows; r++) for (let c = 0; c < pad.cols; c++) if (pad.grid[r][c] === "T") tops++;
  if (!tops) problems.push("pyramid has no landing");
  if (tileBlocked("base", 7, 3, open)) problems.push("general blocked");
  if (!bfs("base", { c: 19, r: 20 }, open).has("7,3")) problems.push("general unreachable");
  return problems;
}
