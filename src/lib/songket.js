// Stylised songket motifs, written as small functions on a grid.
// Each returns true where the gold weft thread sits on top of the cloth.

const mod = (n, m) => ((n % m) + m) % m;

// Eight-petalled flower
function pecahLapan(dx, dy) {
  const u = Math.max(Math.abs(dx), Math.abs(dy));
  const v = Math.min(Math.abs(dx), Math.abs(dy));
  return v >= 1 && v <= 4 && u > v && u <= v + 4;
}

// Four-petalled flower, petals on the diagonals
function pecahEmpat(dx, dy) {
  if (dx === 0 && dy === 0) return true;
  if (dx === 0 || dy === 0) return false;
  return Math.hypot(dx, dy) <= 9.5 * Math.abs(Math.sin(2 * Math.atan2(dy, dx)));
}

// Mangosteen calyx: a lobed ring around a small cross
function tampukManggis(dx, dy) {
  const r = Math.hypot(dx, dy);
  const edge = 6.4 + 1.7 * Math.cos(4 * Math.atan2(dy, dx));
  if (r <= edge && r > edge - 2) return true;
  return Math.abs(dx) + Math.abs(dy) <= 2;
}

// Bamboo shoot: a tall triangle holding smaller ones. `y` runs from tip to base.
function pucukRebung(dx, y, height) {
  const half = (y / height) * (height * 0.42);
  const a = Math.abs(dx);
  if (y < 0 || y > height || a > half) return false;
  if (a > half - 1.6 || y > height - 2) return true;
  return mod(y + a, 6) < 2;
}

const diamond = (dx, dy, r) => Math.abs(dx) + Math.abs(dy) <= r;

export const MOTIFS = [
  {
    id: 'pecah-lapan',
    name: 'Bunga pecah lapan',
    meaning: 'eight-petalled flower',
    size: 21,
    single: (x, y) => pecahLapan(x - 10, y - 10),
    dense(x, y) {
      const cx = mod(x, 24) - 12;
      const cy = mod(y, 24) - 12;
      const ox = mod(x + 12, 24) - 12;
      const oy = mod(y + 12, 24) - 12;
      return pecahLapan(cx, cy) || (diamond(ox, oy, 3) && !diamond(ox, oy, 1));
    },
  },
  {
    id: 'pucuk-rebung',
    name: 'Pucuk rebung',
    meaning: 'bamboo shoot',
    size: 21,
    single: (x, y) => pucukRebung(x - 10, y, 20),
    dense(x, y) {
      const row = Math.floor(y / 26);
      const cx = mod(x + (row % 2) * 11, 22) - 11;
      const cy = mod(y, 26);
      return pucukRebung(cx, cy - 1, 23);
    },
  },
  {
    id: 'tampuk-manggis',
    name: 'Tampuk manggis',
    meaning: 'mangosteen calyx',
    size: 21,
    single: (x, y) => tampukManggis(x - 10, y - 10),
    dense(x, y) {
      const row = Math.floor(y / 20);
      const cx = mod(x + (row % 2) * 11, 22) - 11;
      const cy = mod(y, 20) - 10;
      return tampukManggis(cx, cy);
    },
  },
  {
    id: 'pecah-empat',
    name: 'Bunga pecah empat',
    meaning: 'four-petalled flower',
    size: 21,
    single: (x, y) => pecahEmpat(x - 10, y - 10),
    dense(x, y) {
      const cx = mod(x, 22) - 11;
      const cy = mod(y, 22) - 11;
      const ox = mod(x + 11, 22) - 11;
      const oy = mod(y + 11, 22) - 11;
      return pecahEmpat(cx, cy) || (diamond(ox, oy, 3) && !diamond(ox, oy, 1));
    },
  },
];

export const getMotif = (id) => MOTIFS.find((m) => m.id === id) ?? MOTIFS[0];

// Small flowers scattered on the plain part of the cloth.
export function scattered(x, y) {
  const row = Math.floor(y / 18);
  const cx = mod(x + (row % 2) * 15, 30) - 15;
  const cy = mod(y, 18) - 9;
  return (diamond(cx, cy, 3) && !diamond(cx, cy, 1)) || (cx === 0 && cy === 0);
}

// The bamboo-shoot border along the bottom edge of the cloth.
export function border(x, y, height) {
  const cx = mod(x, 16) - 8;
  return pucukRebung(cx, y, height);
}

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
