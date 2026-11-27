import test from "node:test";
import assert from "node:assert/strict";
import { packBento } from "../app/lib/bento.ts";

const PORTRAIT = { width: 2, height: 3 };
const LANDSCAPE = { width: 4, height: 3 };
const WIDE = { width: 16, height: 9 };

/** Paint every tile into a grid; fail on overlap or on going outside the columns. */
function paint(placements, cols) {
  const grid = [];
  placements.forEach((p, i) => {
    assert.ok(p.col >= 1 && p.col + p.w - 1 <= cols, `tile ${i} outside the columns`);
    for (let r = p.row; r < p.row + p.h; r++) {
      grid[r] ??= new Array(cols).fill(-1);
      for (let c = p.col; c < p.col + p.w; c++) {
        assert.equal(grid[r][c - 1], -1, `tiles overlap at row ${r}, col ${c}`);
        grid[r][c - 1] = i;
      }
    }
  });
  return grid.slice(1);
}

function assertSolid(photos, cols) {
  const rows = paint(packBento(photos, cols), cols);
  if (photos.length < cols) return; // too few photos to fill even one row
  rows.forEach((row, r) => assert.ok(row.every((cell) => cell !== -1), `hole in row ${r + 1} at ${cols} columns`));
}

test("an all-portrait album (the one in the screenshots) has no holes", () => {
  for (let n = 1; n <= 40; n++) {
    assertSolid(Array(n).fill(PORTRAIT), 2);
    assertSolid(Array(n).fill(PORTRAIT), 4);
  }
});

test("thousands of random albums have no holes and a straight bottom", () => {
  const shapes = [PORTRAIT, LANDSCAPE, WIDE];
  let seed = 7;
  const rand = () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31;
  for (let k = 0; k < 3000; k++) {
    const photos = Array.from({ length: 1 + Math.floor(rand() * 60) }, () => shapes[Math.floor(rand() * 3)]);
    assertSolid(photos, 2);
    assertSolid(photos, 4);
  }
});

test("portraits never get the 2×2 feature tile", () => {
  const placed = packBento(Array(15).fill(PORTRAIT), 4);
  assert.ok(placed.every((p) => p.w === 1));
});
