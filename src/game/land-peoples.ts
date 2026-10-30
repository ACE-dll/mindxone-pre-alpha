/** One people per named world. Earth is 0, Nibiru is 1, and the rest never share. */
export type People = {
  id: number;
  names: string[];
  species: string;
  hue: number;
  /** Zones that have their own painting. Anything else is hue-shifted from an older plate. */
  art: string[];
};

export const PEOPLES: People[] = [
  { id: 0, names: ["Earth"], species: "human", hue: 110, art: ["pad", "town", "homes", "sanctuary", "grounds", "hall", "arena", "lab", "house"] },
  { id: 1, names: ["Nibiru"], species: "blue-gold", hue: 205, art: ["pad", "town", "homes", "sanctuary", "grounds", "hall", "arena", "lab", "house"] },
  { id: 2, names: ["Mercury"], species: "jackal", hue: 24, art: ["pad", "town", "sanctuary"] },
  { id: 3, names: ["Venus"], species: "moth", hue: 52, art: ["pad", "town", "sanctuary"] },
  { id: 4, names: ["Mars"], species: "fox", hue: 12, art: ["pad", "town", "sanctuary"] },
  { id: 5, names: ["Jupiter"], species: "storm-ray", hue: 36, art: ["pad", "town", "sanctuary"] },
  { id: 6, names: ["Saturn"], species: "crane", hue: 46, art: ["pad", "town", "sanctuary"] },
  { id: 7, names: ["Uranus"], species: "owl", hue: 168, art: ["pad", "town", "sanctuary"] },
  { id: 8, names: ["Neptune"], species: "squid", hue: 222, art: ["pad", "town", "sanctuary"] },
  { id: 9, names: ["Pluto"], species: "ice-moth", hue: 200, art: ["pad", "town", "sanctuary"] },
  { id: 10, names: ["Kepler-186f"], species: "dusk-deer", hue: 350, art: ["pad"] },
  { id: 11, names: ["Kepler-452b"], species: "antler", hue: 128, art: [] },
  { id: 12, names: ["Kepler-22b"], species: "lily-frog", hue: 160, art: ["pad"] },
  { id: 13, names: ["Kepler-10b"], species: "lava-beetle", hue: 16, art: [] },
  { id: 14, names: ["Kepler-16b"], species: "eclipse-cat", hue: 28, art: [] },
  { id: 15, names: ["55 Cancri e"], species: "diamond-crab", hue: 190, art: [] },
  { id: 16, names: ["CoRoT-7b"], species: "magma-newt", hue: 8, art: [] },
  { id: 17, names: ["HD 189733b"], species: "cobalt-glass", hue: 215, art: ["pad"] },
  { id: 18, names: ["WASP-12b"], species: "ember-moth", hue: 4, art: [] },
  { id: 19, names: ["WASP-76b"], species: "iron-horn", hue: 32, art: [] },
  { id: 20, names: ["51 Pegasi b"], species: "pearl-shepherd", hue: 42, art: [] },
  { id: 21, names: ["Proxima b"], species: "flare-hare", hue: 6, art: ["pad"] },
  { id: 22, names: ["TRAPPIST-1e"], species: "mushroom-bat", hue: 18, art: ["pad"] },
  { id: 23, names: ["TRAPPIST-1f"], species: "ice-seal", hue: 188, art: [] },
  { id: 24, names: ["TRAPPIST-1d"], species: "lichen-gnome", hue: 80, art: [] },
  { id: 25, names: ["GJ 1214b"], species: "steam-frog", hue: 176, art: [] },
  { id: 26, names: ["K2-18b"], species: "sea-turtle", hue: 164, art: ["pad"] },
  { id: 27, names: ["TOI-700 d"], species: "silver-hare", hue: 130, art: [] },
  { id: 28, names: ["TOI-1452b"], species: "sea-bird", hue: 198, art: [] },
  { id: 29, names: ["LHS 1140b"], species: "stone-bison", hue: 210, art: [] },
  { id: 30, names: ["HR 8799b"], species: "violet-butterfly", hue: 280, art: [] },
  { id: 31, names: ["Beta Pictoris b"], species: "dust-lynx", hue: 40, art: [] },
  { id: 32, names: ["PDS 70b"], species: "ember-cub", hue: 22, art: [] },
  { id: 33, names: ["HAT-P-7b"], species: "dark-swan", hue: 260, art: [] },
  { id: 34, names: ["Osiris"], species: "scarab", hue: 48, art: [] },
  { id: 35, names: ["Gliese 581d"], species: "twilight-wolf", hue: 90, art: [] },
  { id: 36, names: ["VHS 1256b"], species: "ash-bat", hue: 20, art: [] },
  { id: 37, names: ["PSR J1719-1438 b"], species: "crystal-insect", hue: 185, art: [] },
  { id: 38, names: ["TrES-2b"], species: "void", hue: 250, art: [] },
  { id: 39, names: ["Kepler-1520b"], species: "dust-wraith", hue: 14, art: [] },
  { id: 40, names: ["Gliese 436b"], species: "hot-ice-fox", hue: 196, art: [] },
  { id: 41, names: ["Kepler-51b"], species: "puff", hue: 320, art: [] },
  { id: 42, names: ["J1407b"], species: "ring-moth", hue: 44, art: [] },
  { id: 43, names: ["TOI-849b"], species: "metal-golem", hue: 208, art: [] },
  { id: 44, names: ["WASP-103b"], species: "tide", hue: 10, art: [] },
  { id: 45, names: ["Io"], species: "salamander", hue: 38, art: ["pad"] },
  { id: 46, names: ["Enceladus"], species: "geyser-swan", hue: 186, art: ["pad"] },
  { id: 47, names: ["Kepler-51d"], species: "cotton", hue: 310, art: [] },
  { id: 48, names: ["HD 209458b"], species: "comet-tail", hue: 205, art: [] },
  { id: 49, names: ["GJ 504b"], species: "flamingo", hue: 330, art: [] },
  { id: 50, names: ["Kepler-10c"], species: "rhino", hue: 26, art: [] },
  { id: 51, names: ["WASP-39b"], species: "shrimp", hue: 300, art: [] },
  { id: 52, names: ["TOI-178f"], species: "prism", hue: 268, art: [] },
  { id: 53, names: ["Upsilon And b"], species: "falcon", hue: 30, art: [] },
  { id: 54, names: ["Kite"], species: "glider", hue: 150, art: [] },
  { id: 55, names: ["Mote"], species: "dust-mite", hue: 60, art: [] },
  { id: 56, names: ["Cinder"], species: "ash-crow", hue: 15, art: [] },
  { id: 57, names: ["Pebble"], species: "pebble", hue: 70, art: [] },
  { id: 58, names: ["Drift"], species: "sail", hue: 175, art: [] },
  { id: 59, names: ["Halo"], species: "ring-shepherd", hue: 50, art: [] },
  { id: 60, names: ["Ember"], species: "coal-imp", hue: 18, art: [] },
  { id: 61, names: ["Wisp"], species: "lantern", hue: 95, art: [] },
  { id: 62, names: ["Lumen"], species: "light-moth", hue: 55, art: [] },
  { id: 63, names: ["Shard"], species: "crystal", hue: 230, art: [] },
];

/** About one world in ten is a crystal world. The land, pyramids, and buildings are cut from gemstone. */
const CRYSTAL_IDS = new Set([9, 15, 17, 37, 40, 52, 63]);

export function crystalWorld(kit: number) {
  const n = ((kit % 64) + 64) % 64;
  return CRYSTAL_IDS.has(n);
}

const BY_NAME = new Map<string, People>();
for (const people of PEOPLES) {
  for (const name of people.names) BY_NAME.set(name.trim().toLowerCase(), people);
}

export function peopleFor(name: string): People {
  const key = name.trim().toLowerCase();
  const hit = BY_NAME.get(key);
  if (hit) return hit;
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  const span = PEOPLES.length - 2;
  return PEOPLES[2 + ((h >>> 0) % span)] ?? PEOPLES[2];
}

export function peopleById(id: number): People {
  return PEOPLES[id] ?? PEOPLES[0];
}

export function hasArt(id: number, zone: string) {
  const people = PEOPLES[id];
  if (!people) return false;
  if (zone === "base") return true;
  return people.art.indexOf(zone) >= 0;
}
