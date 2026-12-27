// The eight Terengganu songket motifs from the Songket-AI project, simplified
// onto a 21 x 21 grid. Each `shape` gets the distance from the centre and
// returns true where the gold thread sits on top of the cloth.

export const SIZE = 21;
const MID = 10;

const mod = (n, m) => ((n % m) + m) % m;

// Right half of the bamboo shoot, from tip to base. The left half mirrors it.
const PUCUK_REBUNG = [
  '#',
  '#',
  '##',
  '#',
  '##',
  '###',
  '#.#',
  '#.##',
  '#..#',
  '##.##',
  '###.#',
  '###.##',
  '##..##',
  '#..##.#',
  '#.##..##',
  '#.#..##.#',
  '#.##.#..#',
  '#..###..##',
  '##....###',
  '###.##..##',
  '###########',
];

const pucukRebung = (a, y) => PUCUK_REBUNG[y]?.[a] === '#';

// a and b are the distances from the centre across and down; u and v are the
// larger and smaller of the two, for shapes with eight-way symmetry.
const symmetric = (shape) => (x, y) => {
  const a = Math.abs(x - MID);
  const b = Math.abs(y - MID);
  if (a > MID || b > MID) return false;
  return shape(a, b, Math.max(a, b), Math.min(a, b));
};

const PECAH_EMPAT_PETAL = [-1, 0, 1, 2, 3, 3, 3, 3, 2, 1, 0];

const plus = (a, b, x, y) => Math.abs(a - x) + Math.abs(b - y) <= 1;

const MOTIF_SHAPES = [
  {
    id: 'bunga-cermai',
    name: 'Bunga Cermai',
    meaning: 'star gooseberry flower',
    tile: [24, 18],
    single: symmetric((a, b) => {
      if (a <= 1 && b <= 1) return false;
      return b <= 1 || (b <= 4 && a <= 5) || (b <= 7 && a <= 2);
    }),
  },
  {
    id: 'biji-peria',
    name: 'Biji Peria',
    meaning: 'bitter gourd seed',
    tile: [22, 14],
    single: symmetric((a, b) => (b <= 2 && a <= 9) || (b <= 5 && a <= 5)),
  },
  {
    id: 'tampuk-manggis',
    name: 'Tampuk Manggis',
    meaning: 'mangosteen calyx',
    tile: [24, 24],
    single: symmetric((a, b, u, v) => {
      if (v <= 1) return u <= 3;
      return v <= 6 && u >= v + 2 && u >= 4 && u + v / 2 <= 12;
    }),
  },
  {
    id: 'bunga-pecah-empat',
    name: 'Bunga Pecah Empat',
    meaning: 'four-petalled flower',
    tile: [24, 24],
    single: symmetric((a, b, u, v) => v <= PECAH_EMPAT_PETAL[u]),
  },
  {
    id: 'bunga-pecah-lapan',
    name: 'Bunga Pecah Lapan',
    meaning: 'eight-petalled flower',
    tile: [24, 24],
    single: symmetric((a, b, u, v) => {
      if (plus(u, v, 0, 0) || plus(u, v, 9, 0) || plus(u, v, 9, 9)) return true;
      return v >= 1 && v <= 4 && u > v && u <= v + 4;
    }),
  },
  {
    id: 'pucuk-rebung',
    name: 'Pucuk Rebung',
    meaning: 'bamboo shoot',
    tile: [24, 24],
    single: (x, y) => pucukRebung(Math.abs(x - MID), y),
  },
  {
    id: 'bunga-tanjung',
    name: 'Bunga Tanjung',
    meaning: 'Spanish cherry flower',
    tile: [24, 24],
    single: symmetric((a, b, u, v) => u <= 1 || (v >= 2 && u <= 9 && v <= 5)),
  },
  {
    id: 'bunga-cendawan',
    name: 'Bunga Cendawan',
    meaning: 'mushroom flower',
    tile: [24, 24],
    single: symmetric((a, b, u, v) => {
      if (u === 0) return false;
      if (u <= 1 || v === 0) return true;
      if (Math.abs(u - 7) + v <= 3) return true; // four caps
      if (u === v && u <= 4) return true; // thin diagonal stems
      return u >= 5 && u <= 7 && v >= 5 && !(u === 6 && v === 6); // small squares
    }),
  },
];

// `dense` repeats a motif across the cloth, with every other row shifted.
export const MOTIFS = MOTIF_SHAPES.map((motif) => ({
  ...motif,
  dense(x, y) {
    const [w, h] = motif.tile;
    const row = Math.floor(y / h);
    return motif.single(mod(x + (row % 2) * (w / 2), w) - 1, mod(y, h) - h / 2 + MID);
  },
}));

export const getMotif = (id) => MOTIFS.find((m) => m.id === id) ?? MOTIFS[0];

// Small flowers scattered on the plain part of the cloth.
export function scattered(x, y) {
  const row = Math.floor(y / 18);
  const a = Math.abs(mod(x + (row % 2) * 15, 30) - 15);
  const b = Math.abs(mod(y, 18) - 9);
  return a + b === 0 || (a + b >= 2 && a + b <= 3);
}

// The row of bamboo shoots along the bottom edge of the cloth.
export const BORDER_ROWS = PUCUK_REBUNG.length;
export const border = (x, y) => pucukRebung(Math.abs(mod(x, 22) - 11), y);

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
