// 100% offline ISO/IEC 18004 QR-generator (Version 1–6, ECC Level L, Mask 0)
const CAPACITIES_L = [
  null,
  { total: 26, data: 19, blocks: 1, align: [] },
  { total: 44, data: 34, blocks: 1, align: [6, 18] },
  { total: 70, data: 55, blocks: 1, align: [6, 22] },
  { total: 100, data: 80, blocks: 1, align: [6, 26] },
  { total: 134, data: 108, blocks: 1, align: [6, 30] },
  { total: 172, data: 136, blocks: 2, align: [6, 34] }
];

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
let x = 1;
for (let i = 0; i < 255; i++) {
  EXP[i] = x;
  LOG[x] = i;
  x = (x << 1) ^ ((x & 0x80) ? 0x11d : 0);
}
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

function gfMul(a, b) {
  return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
}

function rsGenerator(deg) {
  let poly = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data, eccLen) {
  const gen = rsGenerator(eccLen);
  const msg = [...data, ...new Array(eccLen).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) msg[i + j] ^= gfMul(gen[j], coef);
    }
  }
  return msg.slice(data.length);
}

export function renderQrSvg(text, pixelSize = 184) {
  const bytes = Array.from(new TextEncoder().encode(text));
  let ver = 1;
  while (ver <= 6 && bytes.length + 2 > CAPACITIES_L[ver].data) ver++;
  if (ver > 6) ver = 6;
  const spec = CAPACITIES_L[ver];

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);
  for (let i = 0; i < 4 && bits.length < spec.data * 8; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataWords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let w = 0;
    for (let j = 0; j < 8; j++) w = (w << 1) | bits[i + j];
    dataWords.push(w);
  }
  let padToggle = true;
  while (dataWords.length < spec.data) {
    dataWords.push(padToggle ? 0xec : 0x11);
    padToggle = !padToggle;
  }

  let finalWords = [];
  const eccPerBlock = (spec.total - spec.data) / spec.blocks;
  const dataPerBlock = spec.data / spec.blocks;
  const dBlocks = [];
  const eBlocks = [];
  for (let b = 0; b < spec.blocks; b++) {
    const slice = dataWords.slice(b * dataPerBlock, (b + 1) * dataPerBlock);
    dBlocks.push(slice);
    eBlocks.push(rsRemainder(slice, eccPerBlock));
  }
  for (let i = 0; i < dataPerBlock; i++) {
    for (let b = 0; b < spec.blocks; b++) finalWords.push(dBlocks[b][i]);
  }
  for (let i = 0; i < eccPerBlock; i++) {
    for (let b = 0; b < spec.blocks; b++) finalWords.push(eBlocks[b][i]);
  }

  const size = ver * 4 + 17;
  const grid = Array.from({ length: size }, () => new Array(size).fill(null));
  const reserved = Array.from({ length: size }, () => new Array(size).fill(false));

  const setFixed = (r, c, dark) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      grid[r][c] = dark ? 1 : 0;
      reserved[r][c] = true;
    }
  };

  const placeFinder = (tr, tc) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const onRing = r === 0 || r === 6 || c === 0 || c === 6;
        const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setFixed(tr + r, tc + c, inOuter && (onRing || inCore));
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  for (const r of spec.align) {
    for (const c of spec.align) {
      if (reserved[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setFixed(r + dr, c + dc, dark);
        }
      }
    }
  }

  for (let i = 8; i < size - 8; i++) {
    if (!reserved[6][i]) setFixed(6, i, i % 2 === 0);
    if (!reserved[i][6]) setFixed(i, 6, i % 2 === 0);
  }
  setFixed(size - 8, 8, true);

  for (let i = 0; i < 9; i++) {
    reserved[8][i] = true;
    reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }

  const allBits = [];
  for (const w of finalWords) {
    for (let i = 7; i >= 0; i--) allBits.push((w >>> i) & 1);
  }

  let bitIdx = 0;
  let upward = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const row = upward ? (size - 1 - step) : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (!reserved[row][c]) {
          const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          const masked = ((row + c) % 2 === 0) ? (bit ^ 1) : bit;
          grid[row][c] = masked;
        }
      }
    }
    upward = !upward;
  }

  // Format bits for ECC Level L (01) + Mask 0 (000) = 0x77c4
  const fmt = 0x77c4;
  const fBit = (i) => (fmt >>> i) & 1;
  const hCols = [0, 1, 2, 3, 4, 5, 7, 8];
  for (let idx = 0; idx < 8; idx++) grid[8][hCols[idx]] = fBit(14 - idx);
  const vRows = [7, 5, 4, 3, 2, 1, 0];
  for (let idx = 0; idx < 7; idx++) grid[vRows[idx]][8] = fBit(6 - idx);
  for (let idx = 0; idx < 7; idx++) grid[size - 1 - idx][8] = fBit(14 - idx);
  for (let idx = 0; idx < 8; idx++) grid[8][size - 8 + idx] = fBit(7 - idx);

  const margin = 2;
  const full = size + margin * 2;
  let rects = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c]) rects += `<rect x="${c + margin}" y="${r + margin}" width="1" height="1"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" width="${pixelSize}" height="${pixelSize}" shape-rendering="crispEdges"><rect width="${full}" height="${full}" fill="#ffffff"/><g fill="#181a16">${rects}</g></svg>`;
}
