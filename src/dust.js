// Sand coming back: spare bodies (gone over an edge, or pushed along) are dropped on the glass, or blown in over the top edge.
import { P } from './model.js';
export function dropDust(sim, n, gust, rand = Math.random) {
  const sp = sim.spare(), occupied = []; let k = 0;
  for (const i of sp) { if (k >= n) break; let ok = false, x, y, z;
    for (let t = 0; t < 30 && !ok; t++) { x = .04 + rand() * (P.L - .08); y = gust ? P.H + .1 + rand() * .5 : .06 + rand() * (P.H - .1); z = gust ? .15 + rand() * .35 : .05 + rand() * .25;
      ok = occupied.every(([a, b, c]) => (a - x) ** 2 + (b - y) ** 2 + (c - z) ** 2 > .0025); }
    if (!ok) continue; occupied.push([x, y, z]); sim.place(i, [x, y, z], gust ? [(rand() - .5) * .4, -(.7 + rand() * 1.1), 0] : [0, 0, 0]); k++; }
  return k;
}
