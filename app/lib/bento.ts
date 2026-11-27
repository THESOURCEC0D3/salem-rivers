/**
 * Bento layout for the gallery, computed here instead of left to CSS.
 *
 * Why not CSS `grid-auto-flow: dense`: it only back-fills a hole with a later
 * tile that fits it exactly. Event albums are mostly portraits (1 col × 2 rows),
 * so a 1-row hole had nothing to fill it and stayed visible as a gap.
 *
 * "Skyline" packing instead: track how tall each column is, and always place
 * the next photo at the lowest, leftmost spot. A tile only ever lands on a flat
 * run of columns at that lowest height, so nothing can sit above an empty cell:
 * holes are impossible by construction. At the end, the tile on top of each
 * short column is stretched down so the bottom edge is straight.
 *
 * Positions are 1-based, ready for CSS `grid-column` / `grid-row`.
 */
export type Placement = { col: number; row: number; w: number; h: number };

type Size = { width: number; height: number };

/** The shape a photo would like: portraits tall, every 7th a 2×2 feature, some wide shots wide. */
function preferredShape(photo: Size, i: number): { w: number; h: number } {
  const ratio = photo.width / photo.height;
  // Portraits never get the 2×2: that box is landscape (~1.3:1) and cut their heads off.
  if (ratio < 0.85) return { w: 1, h: 2 };
  if (i % 7 === 0) return { w: 2, h: 2 };
  if (ratio > 1.4 && i % 3 === 1) return { w: 2, h: 1 };
  return { w: 1, h: 1 };
}

export function packBento(photos: Size[], cols: number): Placement[] {
  // A wide tile that ends up on top of one column, but with a later photo
  // stacked on its other column, can't be stretched without overlapping that
  // photo. When that happens, make that tile narrow and pack again. Each retry
  // narrows one more tile, and an all-narrow layout always straightens, so
  // this always finishes (in practice in 0–2 retries).
  const narrow = new Set<number>();
  for (;;) {
    const result = packOnce(photos, cols, narrow);
    if (typeof result === "number") narrow.add(result);
    else return result;
  }
}

/** One packing attempt. Returns the layout, or the index of a wide tile that blocked straightening. */
function packOnce(photos: Size[], cols: number, narrow: Set<number>): Placement[] | number {
  const heights: number[] = new Array(cols).fill(0);

  const placed = photos.map((photo, i): Placement => {
    const preferred = preferredShape(photo, i);
    const want = narrow.has(i) ? { w: 1, h: preferred.w > 1 ? 1 : preferred.h } : preferred;
    const low = Math.min(...heights);
    const col = heights.indexOf(low);
    // How many columns, starting here, are at that same lowest height.
    let run = 1;
    while (col + run < cols && heights[col + run] === low) run++;
    // No room to go wide → fall back to a standard 1×1 (portraits are already 1 wide).
    const w = Math.min(want.w, run);
    const h = w < want.w ? 1 : want.h;
    for (let c = col; c < col + w; c++) heights[c] = low + h;
    return { col: col + 1, row: low + 1, w, h };
  });

  // Straighten the bottom edge. The last tile placed in a column is the one on
  // top of it; stretch it down to the tallest column. Skyline keeps columns
  // within 2 rows of each other, so the stretch is small.
  const max = Math.max(...heights);
  for (let c = 0; c < cols; c++) {
    if (heights[c] === max) continue;
    const topIndex = placed.findLastIndex((p) => p.col - 1 <= c && c < p.col - 1 + p.w);
    if (topIndex < 0) continue; // fewer photos than columns: nothing to stretch
    const top = placed[topIndex];
    const bottom = top.row - 1 + top.h;
    for (let k = top.col - 1; k < top.col - 1 + top.w; k++) {
      if (heights[k] !== bottom) return topIndex; // something sits on its other column
    }
    top.h += max - heights[c];
    for (let k = top.col - 1; k < top.col - 1 + top.w; k++) heights[k] = max;
  }

  return placed;
}
