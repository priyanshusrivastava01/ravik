export interface MosaicFragment {
  id: number;
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  cx: number;
  cy: number;
  w: number;
  h: number;
  // Deterministic animation parameters
  dirX: number;
  dirY: number;
  dirZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  delay: number;
  speed: number;
}

// Seeded PRNG for deterministic, organic irregular subdivision
function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

interface Rect {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
}

/**
 * Subdivides [0, 1] x [0, 1] into irregular, non-uniform rectangles using
 * recursive Binary Space Partitioning (BSP). All rectangles tile seamlessly
 * with zero gaps at rest.
 */
export function generateIrregularMosaic(
  targetCount = 42,
  seed = 1337
): MosaicFragment[] {
  const rng = createRng(seed);
  const rects: Rect[] = [{ u0: 0, v0: 0, u1: 1, v1: 1 }];

  // Iteratively split the largest rectangle along its longer axis (with jitter)
  while (rects.length < targetCount) {
    // Pick the rectangle with the largest area
    let bestIdx = 0;
    let bestArea = -1;
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      const area = (r.u1 - r.u0) * (r.v1 - r.v0);
      if (area > bestArea) {
        bestArea = area;
        bestIdx = i;
      }
    }

    const r = rects[bestIdx];
    const w = r.u1 - r.u0;
    const h = r.v1 - r.v0;

    // Stop if rectangles are getting too small
    if (w < 0.08 && h < 0.08) break;

    // Bias split direction toward the longer dimension, with slight randomness
    const splitVertical =
      w > h * 1.15 ? true : h > w * 1.15 ? false : rng() > 0.5;

    // Split ratio between 0.32 and 0.68 for uneven, artistic proportions
    const t = 0.32 + rng() * 0.36;

    rects.splice(bestIdx, 1);

    if (splitVertical && w >= 0.08) {
      const splitU = r.u0 + w * t;
      rects.push({ u0: r.u0, v0: r.v0, u1: splitU, v1: r.v1 });
      rects.push({ u0: splitU, v0: r.v0, u1: r.u1, v1: r.v1 });
    } else if (h >= 0.08) {
      const splitV = r.v0 + h * t;
      rects.push({ u0: r.u0, v0: r.v0, u1: r.u1, v1: splitV });
      rects.push({ u0: r.u0, v0: splitV, u1: r.u1, v1: r.v1 });
    } else {
      rects.push(r);
      break;
    }
  }

  return rects.map((r, id) => {
    const w = r.u1 - r.u0;
    const h = r.v1 - r.v0;
    const cx = (r.u0 + r.u1) * 0.5 - 0.5;
    const cy = (r.v0 + r.v1) * 0.5 - 0.5;

    // Alternate upwards and downwards, with controlled diagonal drift
    const alternateSign = id % 2 === 0 ? 1 : -1;
    const sideSign = cx >= 0 ? 1 : -1;
    // Foreground fragments move toward camera (+Z), background fragments move away (-Z)
    const depthSign = id % 3 === 0 ? 1 : -1;

    return {
      id,
      u0: r.u0,
      v0: r.v0,
      u1: r.u1,
      v1: r.v1,
      cx,
      cy,
      w,
      h,
      dirX: sideSign * (0.45 + rng() * 0.9) + (rng() - 0.5) * 0.35,
      dirY: alternateSign * (0.6 + rng() * 1.1),
      dirZ: depthSign * (0.9 + rng() * 1.6),
      rotX: (rng() - 0.5) * 1.1,
      rotY: (rng() - 0.5) * 1.25,
      rotZ: (rng() - 0.5) * 0.7,
      delay: rng() * 0.22,
      speed: 0.8 + rng() * 0.45,
    };
  });
}
