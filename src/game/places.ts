export type Marvel = { name: string; src: string; x: number; y: number };

const NAMED = [
  ["Orion Nebula", "orion.jpg"],
  ["Pillars of Creation", "pillars.jpg"],
  ["Horsehead Nebula", "horsehead.jpg"],
  ["Carina Nebula", "carina.jpg"],
  ["Lagoon Nebula", "lagoon.jpg"],
  ["Trifid Nebula", "trifid.jpg"],
  ["Ring Nebula", "ring.jpg"],
  ["Helix Nebula", "helix.jpg"],
  ["Crab Nebula", "crab.jpg"],
  ["Veil Nebula", "veil.jpg"],
  ["Cat's Eye", "catseye.jpg"],
  ["Tarantula Nebula", "tarantula.jpg"],
  ["Andromeda", "andromeda.jpg"],
  ["Whirlpool Galaxy", "whirlpool.jpg"],
  ["Sombrero Galaxy", "sombrero.jpg"],
  ["Pleiades", "pleiades.jpg"],
  ["Omega Centauri", "omega.jpg"],
  ["Jewel Box", "jewel.jpg"],
  ["Coalsack", "coalsack.jpg"],
  ["Magellanic Cloud", "magellanic.jpg"],
  ["Antennae Galaxies", "antennae.jpg"],
  ["Butterfly Nebula", "butterfly.jpg"],
  ["Rosette Nebula", "rosette.jpg"],
  ["Pelican Nebula", "pelican.jpg"],
  ["California Nebula", "california.jpg"],
  ["Witch Head", "witchhead.jpg"],
  ["Rho Ophiuchi", "rho.jpg"],
  ["Sagittarius Cloud", "sagittarius.jpg"],
  ["Deep Field", "deepfield.jpg"],
  ["Cassiopeia A", "cassiopeia.jpg"],
  ["Flame Nebula", "flame.jpg"],
  ["Soul Nebula", "soul.jpg"],
  ["Heart Nebula", "heart.jpg"],
  ["Thor's Helmet", "thors.jpg"],
  ["Cartwheel Galaxy", "cartwheel.jpg"],
  ["Centaurus A", "centaurus.jpg"],
  ["Pinwheel Galaxy", "pinwheel.jpg"],
  ["Cat's Paw", "catspaw.jpg"],
  ["Cone Nebula", "cone.jpg"],
  ["Stephan's Quintet", "stephan.jpg"],
  ["Dumbbell Nebula", "dumbbell.jpg"],
  ["Triangulum", "triangulum.jpg"],
  ["Cosmic Cliffs", "cliffs.jpg"],
  ["Seagull Nebula", "seagull.jpg"],
  ["Black Eye Galaxy", "blackeye.jpg"],
  ["Eagle Nebula", "eagle.jpg"],
  ["Owl Nebula", "owl.jpg"],
  ["Eskimo Nebula", "eskimo.jpg"],
  ["Medusa Nebula", "medusa.jpg"],
  ["Cigar Galaxy", "cigar.jpg"],
  ["Sunflower Galaxy", "sunflower.jpg"],
  ["Mice Galaxies", "mice.jpg"],
  ["Sculptor Galaxy", "sculptor.jpg"],
  ["Barnard's Loop", "barnard.jpg"],
  ["Pacman Nebula", "pacman.jpg"],
  ["North America Nebula", "america.jpg"],
  ["Running Chicken", "chicken.jpg"],
  ["WR 124", "wr124.jpg"],
  ["Southern Ring", "southern.jpg"],
  ["Keyhole Nebula", "keyhole.jpg"],
  ["Messier 78", "m78.jpg"],
  ["Snake Nebula", "snake.jpg"],
  ["Pipe Nebula", "pipe.jpg"],
  ["Corona Australis", "corona.jpg"],
  ["Tidal Tails", "tides.jpg"],
  ["Bubble Nebula", "bubble.jpg"],
  ["Crescent Nebula", "crescent.jpg"],
  ["Boomerang Nebula", "boomerang.jpg"],
  ["Homunculus", "homunculus.jpg"],
  ["Prawn Nebula", "prawn.jpg"],
  ["Liberty Nebula", "liberty.jpg"],
  ["War and Peace", "warpeace.jpg"],
  ["Spaghetti Nebula", "spaghetti.jpg"],
  ["Cygnus Loop", "cygnus.jpg"],
  ["Chamaeleon", "chamaeleon.jpg"],
  ["Perseus Cloud", "perseus.jpg"],
  ["NGC 1333", "ngc1333.jpg"],
  ["Mystic Mountain", "mystic.jpg"],
  ["Bode's Galaxy", "bode.jpg"],
  ["Hoag's Object", "hoag.jpg"],
  ["Tadpole Galaxy", "tadpole.jpg"],
  ["NGC 604", "ngc604.jpg"],
  ["Ghost of Jupiter", "ghost.jpg"],
  ["Red Spider", "spider.jpg"],
  ["Bug Nebula", "bug.jpg"],
  ["Red Rectangle", "rectangle.jpg"],
  ["Little Ghost", "littleghost.jpg"],
  ["Mayall's Object", "mayall.jpg"],
  ["Dark Doodad", "doodad.jpg"],
  ["Circinus Galaxy", "circinus.jpg"],
] as const;

const STEP = 16800;
const YSCALE = 0.86;

export type SkyShift = { salt: number; ox: number; oy: number };

const ZERO_SKY: SkyShift = { salt: 0, ox: 0, oy: 0 };

export function freshSky(): SkyShift {
  return {
    salt: (Math.random() * 0x7fffffff) | 0,
    ox: Math.random() * STEP,
    oy: Math.random() * STEP * YSCALE,
  };
}

export function skyShift(sim: { skySalt?: number; skyOx?: number; skyOy?: number }): SkyShift {
  return {
    salt: typeof sim.skySalt === "number" ? sim.skySalt : 0,
    ox: typeof sim.skyOx === "number" ? sim.skyOx : 0,
    oy: typeof sim.skyOy === "number" ? sim.skyOy : 0,
  };
}

function cellIndex(x: number, y: number, shift: SkyShift) {
  const sx = x - shift.ox;
  const sy = y - shift.oy;
  return {
    ix: Math.round(sx / STEP - 0.5),
    iy: Math.round(sy / (STEP * YSCALE) - 0.5),
  };
}

function cellMarvel(ix: number, iy: number, shift: SkyShift): Marvel {
  const h = ((ix * 73856093) ^ (iy * 19349663) ^ (shift.salt | 0)) | 0;
  const idx = ((h % NAMED.length) + NAMED.length) % NAMED.length;
  const [name, file] = NAMED[idx]!;
  const jxN = (ix * 17 + iy * 31 + (shift.salt | 0)) | 0;
  const jyN = (ix * 13 + iy * 7 + ((shift.salt | 0) >> 3)) | 0;
  const jx = ((((jxN % 9) + 9) % 9) - 4) / 10;
  const jy = ((((jyN % 9) + 9) % 9) - 4) / 10;
  return {
    name,
    src: `/sky/places/${file}`,
    x: (ix + 0.5 + jx) * STEP + shift.ox,
    y: (iy + 0.5 + jy) * STEP * YSCALE + shift.oy,
  };
}

export function nearestMarvel(x: number, y: number, reach = 2400, shift: SkyShift = ZERO_SKY) {
  const { ix, iy } = cellIndex(x, y, shift);
  let best: Marvel | null = null;
  let dist = reach;
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      const place = cellMarvel(ix + dx, iy + dy, shift);
      const dd = Math.hypot(place.x - x, place.y - y);
      if (dd < dist) {
        dist = dd;
        best = place;
      }
    }
  }
  return best;
}

export function marvelsNear(x: number, y: number, pad: number, shift: SkyShift = ZERO_SKY) {
  const { ix, iy } = cellIndex(x, y, shift);
  const rx = Math.max(2, Math.ceil(pad / STEP) + 1);
  const ry = Math.max(2, Math.ceil(pad / (STEP * YSCALE)) + 1);
  const out: Marvel[] = [];
  for (let dy = -ry; dy <= ry; dy++) {
    for (let dx = -rx; dx <= rx; dx++) {
      const place = cellMarvel(ix + dx, iy + dy, shift);
      if (Math.hypot(place.x - x, place.y - y) <= pad + STEP) out.push(place);
    }
  }
  return out;
}

export function marvelFar(x: number, y: number, shift: SkyShift = ZERO_SKY) {
  const { ix, iy } = cellIndex(x, y, shift);
  const ang = Math.random() * Math.PI * 2;
  const hops = 5 + Math.floor(Math.random() * 4);
  let tx = ix + Math.round(Math.cos(ang) * hops);
  let ty = iy + Math.round(Math.sin(ang) * hops);
  if (tx === ix && ty === iy) tx += 5;
  return cellMarvel(tx, ty, shift);
}