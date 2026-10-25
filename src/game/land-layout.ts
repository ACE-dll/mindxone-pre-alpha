// Painted-plate gathering spots. Lamps sit on dry verges; blankets and fires sit off the water.
export type Gather = {
  lamps?: [number, number][];
  picnic?: [number, number];
  fire?: [number, number];
  picnicFolk?: [number, number, number, "sit" | "stand"][];
  fireFolk?: [number, number, number, "sit" | "stand"][];
}

export const LAND_LAYOUT: Record<number, Record<string, Gather>> = {
  0: {
    town: {"picnic": [14, 13], "picnicFolk": [[14, 13, 2, "sit"], [15, 13, 1, "sit"], [13, 13, 2, "stand"]], "lamps": [[4, 5], [14, 2], [21, 7], [7, 11], [13, 10]]},
    grounds: {"fire": [4, 4], "fireFolk": [[3, 4, 2, "sit"], [5, 4, 1, "sit"], [4, 3, 0, "stand"]], "lamps": [[14, 3], [5, 8], [19, 8]]},
    homes: {"picnic": [10, 3], "picnicFolk": [[10, 3, 2, "sit"], [11, 3, 1, "sit"], [9, 3, 2, "stand"]], "lamps": [[14, 2], [2, 10], [18, 13]]},
    pad: {"lamps": [[7, 5], [13, 6], [2, 8]]},
    sanctuary: {"lamps": [[2, 2], [21, 4], [8, 12]]},
    beach: {"fire": [2, 8], "fireFolk": [[1, 8, 2, "sit"], [3, 8, 1, "sit"], [2, 7, 0, "stand"]], "lamps": [[8, 6], [13, 5]]},
    meadow: {"lamps": [[3, 6], [17, 6], [10, 11]]},
    fields: {"lamps": [[2, 4], [21, 5], [5, 9]]},
  },
  1: {
    town: {"picnic": [3, 11], "picnicFolk": [[4, 11, 1, "sit"], [2, 11, 2, "stand"]], "lamps": [[5, 8], [15, 3], [21, 8], [13, 12], [16, 11]]},
    grounds: {"fire": [6, 5], "fireFolk": [[5, 5, 2, "sit"], [7, 5, 1, "sit"], [6, 4, 0, "stand"]], "lamps": [[10, 4], [14, 5], [3, 8], [17, 8]]},
    homes: {"picnic": [6, 5], "picnicFolk": [[5, 5, 2, "stand"]], "lamps": [[19, 2], [20, 11], [3, 6], [13, 5]]},
    pad: {"lamps": [[5, 6], [20, 4], [9, 11]]},
    sanctuary: {"lamps": [[2, 5], [18, 3], [13, 11]]},
    beach: {"fire": [2, 8], "fireFolk": [[1, 8, 2, "sit"], [3, 8, 1, "sit"], [2, 7, 0, "stand"]], "lamps": [[8, 6], [13, 5]]},
    meadow: {"lamps": [[3, 6], [17, 6], [10, 11]]},
    fields: {"lamps": [[2, 4], [21, 5], [5, 9]]},
  },
  2: {
    town: {"lamps": [[5, 2], [17, 2], [2, 13], [21, 13], [5, 6]]},
    grounds: {"fire": [8, 3], "fireFolk": [[7, 3, 2, "sit"], [9, 3, 1, "sit"], [8, 2, 0, "stand"]], "lamps": [[2, 2], [12, 4], [7, 8]]},
    homes: {"lamps": [[9, 5], [15, 3], [4, 11], [19, 8]]},
    pad: {"lamps": [[2, 2], [21, 2], [2, 11]]},
    sanctuary: {"lamps": [[5, 7], [17, 4], [7, 11]]},
    beach: {"fire": [2, 8], "fireFolk": [[1, 8, 2, "sit"], [3, 8, 1, "sit"], [2, 7, 0, "stand"]], "lamps": [[8, 6], [13, 5]]},
    meadow: {"lamps": [[3, 6], [17, 6], [10, 11]]},
    fields: {"lamps": [[8, 5], [21, 5], [5, 8]]},
  },
  3: {
    town: {"picnic": [5, 8], "picnicFolk": [[5, 8, 2, "sit"], [6, 8, 1, "sit"], [4, 8, 2, "stand"]], "lamps": [[4, 7], [14, 8], [19, 7], [3, 15], [13, 11]]},
    grounds: {"fire": [7, 4], "fireFolk": [[6, 4, 2, "sit"], [8, 4, 1, "sit"], [7, 3, 0, "stand"]], "lamps": [[7, 5], [12, 5], [4, 8], [18, 8]]},
    homes: {"picnic": [4, 10], "picnicFolk": [[4, 10, 2, "sit"], [5, 10, 1, "sit"], [3, 10, 2, "stand"]], "lamps": [[9, 5], [20, 7], [4, 9], [14, 9]]},
    pad: {"lamps": [[7, 4], [18, 6], [8, 9]]},
    sanctuary: {"lamps": [[6, 4], [13, 4], [8, 12]]},
    beach: {"fire": [2, 8], "fireFolk": [[1, 8, 2, "sit"], [3, 8, 1, "sit"], [2, 7, 0, "stand"]], "lamps": [[8, 6], [13, 5]]},
    meadow: {"lamps": [[3, 6], [17, 6], [10, 11]]},
    fields: {"lamps": [[8, 5], [21, 5], [5, 8]]},
  },
  4: {
    town: {"picnic": [16, 3], "picnicFolk": [[16, 3, 2, "sit"], [17, 3, 1, "sit"], [15, 3, 2, "stand"]], "lamps": [[7, 3], [5, 11], [15, 14], [20, 15]]},
    grounds: {"fire": [2, 5], "fireFolk": [[1, 5, 2, "sit"], [3, 5, 1, "sit"], [2, 4, 0, "stand"]], "lamps": [[2, 2], [2, 10], [21, 10], [8, 2]]},
    homes: {"picnic": [18, 2], "picnicFolk": [[18, 2, 2, "sit"], [19, 2, 1, "sit"], [17, 2, 2, "stand"]], "lamps": [[8, 5], [13, 6], [6, 9], [14, 9]]},
    pad: {"lamps": [[8, 2], [14, 3], [9, 10]]},
    sanctuary: {"lamps": [[3, 4], [21, 5], [5, 8]]},
    beach: {"fire": [2, 8], "fireFolk": [[1, 8, 2, "sit"], [3, 8, 1, "sit"], [2, 7, 0, "stand"]], "lamps": [[8, 6], [13, 5]]},
    meadow: {"lamps": [[3, 6], [17, 6], [10, 11]]},
    fields: {"lamps": [[8, 5], [21, 5], [5, 8]]},
  },
  5: {
    town: {"picnic": [6, 11], "picnicFolk": [[6, 11, 2, "sit"], [7, 11, 1, "sit"], [8, 11, 1, "stand"]], "lamps": [[6, 2], [5, 7], [21, 5], [6, 10], [13, 11]]},
    grounds: {"fire": [4, 8], "fireFolk": [[3, 8, 2, "sit"], [4, 9, 3, "sit"], [6, 8, 1, "stand"]], "lamps": [[9, 2], [12, 4], [16, 10]]},
    homes: {"picnic": [10, 4], "picnicFolk": [[10, 4, 2, "sit"], [11, 4, 1, "sit"], [12, 4, 1, "stand"]], "lamps": [[7, 2], [6, 10], [19, 12]]},
    pad: {"lamps": [[4, 4], [19, 5], [10, 11]]},
    sanctuary: {"lamps": [[4, 5], [21, 3], [2, 9]]},
    beach: {"fire": [2, 8], "fireFolk": [[1, 8, 2, "sit"], [3, 8, 1, "sit"], [2, 7, 0, "stand"]], "lamps": [[8, 6], [13, 5]]},
    meadow: {"lamps": [[3, 6], [17, 6], [10, 11]]},
    fields: {"lamps": [[8, 5], [21, 5], [5, 8]]},
  },
  6: {
    town: {"picnic": [5, 3], "picnicFolk": [[5, 3, 2, "sit"], [6, 3, 1, "sit"], [7, 3, 1, "stand"]], "lamps": [[6, 8], [15, 3], [21, 8], [3, 10], [8, 10]]},
    grounds: {"fire": [6, 8], "fireFolk": [[5, 8, 2, "sit"], [7, 8, 1, "sit"], [6, 7, 0, "stand"]], "lamps": [[4, 8], [18, 8], [8, 8], [16, 6]]},
    homes: {"picnic": [7, 7], "picnicFolk": [[7, 7, 2, "sit"], [8, 7, 1, "sit"], [6, 7, 2, "stand"]], "lamps": [[20, 7], [5, 9], [14, 9]]},
    pad: {"lamps": [[8, 2], [13, 6], [11, 10]]},
    sanctuary: {"lamps": [[10, 6], [13, 7], [8, 12]]},
    beach: {"fire": [2, 8], "fireFolk": [[1, 8, 2, "sit"], [3, 8, 1, "sit"], [2, 7, 0, "stand"]], "lamps": [[8, 6], [13, 5]]},
    meadow: {"lamps": [[3, 6], [17, 6], [10, 11]]},
    fields: {"lamps": [[8, 5], [21, 5], [5, 8]]},
  },
  7: {
    town: {"picnic": [15, 2], "picnicFolk": [[15, 2, 2, "sit"], [16, 2, 1, "sit"], [14, 2, 2, "stand"]], "lamps": [[5, 2], [9, 5], [17, 2], [2, 15], [14, 15]]},
    grounds: {"fire": [2, 5], "fireFolk": [[3, 5, 1, "sit"], [2, 4, 0, "stand"]], "lamps": [[2, 3], [12, 3], [21, 8], [8, 3]]},
    homes: {"picnic": [2, 10], "picnicFolk": [[3, 10, 1, "sit"], [1, 10, 2, "stand"]], "lamps": [[8, 3], [13, 4], [9, 9], [19, 10]]},
    pad: {"lamps": [[2, 6], [16, 4], [19, 7]]},
    sanctuary: {"lamps": [[2, 2], [19, 5], [5, 12]]},
    beach: {"fire": [2, 8], "fireFolk": [[1, 8, 2, "sit"], [3, 8, 1, "sit"], [2, 7, 0, "stand"]], "lamps": [[8, 6], [13, 5]]},
    meadow: {"lamps": [[3, 6], [17, 6], [10, 11]]},
    fields: {"lamps": [[8, 5], [21, 5], [5, 8]]},
  },
  8: {
    town: {"picnic": [14, 3], "picnicFolk": [[14, 3, 2, "sit"], [15, 3, 1, "sit"], [13, 3, 2, "stand"]], "lamps": [[6, 8], [8, 6], [17, 3], [4, 10], [8, 11]]},
    grounds: {"fire": [4, 5], "fireFolk": [[3, 5, 2, "sit"], [5, 5, 1, "sit"], [4, 4, 0, "stand"]], "lamps": [[13, 5], [6, 8], [20, 8]]},
    homes: {"picnic": [11, 7], "picnicFolk": [[11, 7, 2, "sit"], [12, 7, 1, "sit"], [10, 7, 2, "stand"]], "lamps": [[7, 7], [16, 7], [3, 9], [21, 9]]},
    pad: {"lamps": [[8, 2], [13, 2], [9, 10]]},
    sanctuary: {"lamps": [[13, 7], [8, 13], [13, 12]]},
    beach: {"fire": [2, 8], "fireFolk": [[1, 8, 2, "sit"], [3, 8, 1, "sit"], [2, 7, 0, "stand"]], "lamps": [[8, 6], [13, 5]]},
    meadow: {"lamps": [[3, 6], [17, 6], [10, 11]]},
    fields: {"lamps": [[8, 5], [21, 5], [5, 8]]},
  },
};

export function gatherAt(kit: number, zone: string): Gather {
  const row = LAND_LAYOUT[Math.max(0, Math.min(8, kit|0))] || LAND_LAYOUT[0];
  return row[zone] || {};
}
