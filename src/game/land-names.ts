const FEMALE = [
  "Mara", "Elena", "Ruth", "Ada", "Nora", "Clara", "Iris", "June", "Leah", "Hannah",
  "Sofia", "Maya", "Priya", "Amina", "Fatima", "Chloe", "Grace", "Helen", "Ivy", "Jade",
  "Keisha", "Lila", "Mina", "Naomi", "Olive", "Pearl", "Quinn", "Rosa", "Sara", "Tessa",
  "Uma", "Vera", "Willa", "Xena", "Yara", "Zora", "Aisha", "Bianca", "Carmen", "Dahlia",
  "Esther", "Freya", "Gia", "Hana", "Ines", "Joan", "Kira", "Luz", "Maren", "Nadia",
  "Opal", "Pilar", "Renee", "Selene", "Thea", "Ursula", "Violet", "Wendy", "Yvette", "Zelda",
  "Anika", "Bea", "Cora", "Delia", "Esme", "Farah", "Greta", "Hattie", "Imani", "Juno",
  "Kora", "Lena", "Mabel", "Nia", "Orla", "Pia", "Rhea", "Sable", "Talia", "Una",
  "Veda", "Winona", "Xia", "Yasmin", "Zara", "Adele", "Bridget", "Celeste", "Dina", "Elowen",
  "Faye", "Golda", "Hester", "Isolde", "Juniper", "Katya", "Lark", "Miriam", "Nerissa", "Odette",
];

const MALE = [
  "Adam", "Ben", "Caleb", "David", "Eli", "Felix", "Gabe", "Hugo", "Ian", "James",
  "Kai", "Leo", "Miles", "Noah", "Omar", "Paul", "Quentin", "Rafael", "Sam", "Theo",
  "Umar", "Victor", "Walter", "Xavier", "Yusuf", "Zach", "Aaron", "Bruno", "Cyrus", "Dante",
  "Edgar", "Finn", "Gideon", "Hassan", "Ivan", "Jonah", "Kenji", "Luis", "Malik", "Nico",
  "Oscar", "Peter", "Rashid", "Silas", "Tomas", "Uriel", "Vince", "Wesley", "Yosef", "Andre",
  "Bodhi", "Cassian", "Diego", "Emile", "Farid", "Graham", "Hiro", "Idris", "Jasper", "Kian",
  "Luca", "Mateo", "Nolan", "Otis", "Pavel", "Rohan", "Soren", "Tariq", "Ulric", "Vidal",
  "Ward", "Xavi", "Yann", "Zeke", "Alden", "Barrett", "Callum", "Darius", "Ellis", "Forrest",
  "Gareth", "Harun", "Ivo", "Jules", "Kaspar", "Leander", "Magnus", "Niels", "Orion", "Quill",
];

const LAST = [
  "Adler", "Brooks", "Chen", "Diaz", "Ellis", "Farouk", "Garcia", "Hassan", "Ibarra", "Jones",
  "Khan", "Lopez", "Moreau", "Nguyen", "Okada", "Patel", "Quincy", "Rossi", "Singh", "Tanaka",
  "Ueda", "Vargas", "Walsh", "Xu", "Young", "Zimmer", "Abebe", "Berg", "Costa", "Duval",
  "Esposito", "Fischer", "Gupta", "Haddad", "Ito", "Jensen", "Kowalski", "Laurent", "Mensah", "Novak",
  "Okafor", "Petrova", "Rahman", "Sato", "Tremblay", "Usman", "Vega", "Wright", "Yamamoto", "Almeida",
  "Bauer", "Carter", "Diallo", "Engel", "Ferrer", "Green", "Holm", "Ibrahim", "Johansson", "Klein",
  "Larsen", "Mbeki", "Nasser", "Olsen", "Park", "Reyes", "Silva", "Torres", "Underwood", "Vogel",
  "Weber", "Yilmaz", "Zhou", "Aoki", "Bennett", "Cho", "Dunn", "Eze", "Foster", "Ghosh",
];

const PETS = [
  "Bramble", "Cinder", "Maple", "Pebble", "Scout", "Nim", "Hearth", "Piper", "Moss", "Juno",
  "Rust", "Clover", "Badger", "Moth", "Pepper", "Sable", "Wren", "Fig", "Oak", "Plum",
  "Honey", "Ash", "Brook", "Dune", "Fern", "Gale", "Ivy", "Jet", "Lark", "Marrow",
  "Nell", "Otter", "Quill", "Ridge", "Sparrow", "Thistle", "Umber", "Vesper", "Willow", "Yarrow",
];

const BANKS = [
  ["ka", "vel", "tho", "xir", "ul", "nae", "qor", "ysh", "bel", "dra", "sen", "mir", "auk", "phe", "jor", "ith"],
  ["zu", "rae", "kesh", "omn", "vyr", "tal", "shu", "nex", "ori", "bex", "lun", "qai", "drel", "sar", "uth", "wynn"],
  ["ahk", "sori", "veth", "nuun", "krel", "yis", "torr", "mael", "qeth", "brin", "solu", "vark", "enna", "dox", "hyr", "pai"],
  ["ix", "mora", "sul", "kae", "vron", "thel", "oru", "nyx", "qil", "sae", "darn", "vesh", "ulm", "kry", "aen", "tor"],
  ["sha", "vek", "lumi", "qor", "enna", "drith", "yul", "cax", "omi", "bren", "soth", "vai", "kel", "nur", "pha", "zir"],
  ["tu", "vash", "kori", "elun", "syr", "drek", "auri", "mox", "qen", "hil", "svar", "yth", "bari", "nox", "cire", "pel"],
  ["ra", "skarn", "veli", "oth", "qira", "neth", "xao", "duli", "vem", "sari", "keth", "orn", "pyre", "alu", "wesh", "ion"],
  ["ae", "vor", "senn", "khar", "uli", "myst", "qor", "dath", "yra", "beln", "sova", "xel", "thum", "ire", "coth", "nal"],
];

function mix(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return h >>> 0;
}

function cap(word: string) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function folkName(kit: number, place: string, id: string, gender: string, beast: string) {
  const h = mix(`${place}|${id}|${kit}`);
  if (beast) {
    if (kit <= 0) return PETS[h % PETS.length] ?? "Scout";
    const bank = BANKS[Math.abs(kit) % BANKS.length] ?? BANKS[0];
    const a = bank[h % bank.length] ?? "vek";
    const b = bank[(h >>> 5) % bank.length] ?? "orin";
    return cap(a) + cap(b);
  }
  if (kit <= 0) {
    const firsts = gender === "f" ? FEMALE : MALE;
    const first = firsts[h % firsts.length] ?? "Sam";
    const last = LAST[(h >>> 8) % LAST.length] ?? "Ross";
    return `${first} ${last}`;
  }
  const bank = BANKS[Math.abs(kit) % BANKS.length] ?? BANKS[0];
  const count = 2 + (h % 2);
  const parts: string[] = [];
  let n = h;
  for (let i = 0; i < count; i++) {
    parts.push(cap(bank[n % bank.length] ?? "vel"));
    n = Math.imul(n ^ (i + 9), 16777619) >>> 0;
  }
  return h % 3 === 0 ? parts.join("'") : parts.join("");
}

const VANT_F = ["Sera", "Nyx", "Vessa", "Kaelith", "Mira", "Orla", "Thren", "Ysolde", "Bryn", "Cassia", "Ione", "Vesper"];
const VANT_M = ["Rook", "Dren", "Corv", "Maleth", "Varr", "Joren", "Soren", "Kael", "Torv", "Helix", "Quen", "Bram"];

export function vantName(place: string, id: string, gender: string) {
  const h = mix(`${place}|${id}|vant`);
  const list = gender === "f" ? VANT_F : VANT_M;
  return `${list[h % list.length] ?? "Rook"} Vant`;
}
