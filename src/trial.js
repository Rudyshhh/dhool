// One cleaning run in the physics, scored. Used by the trainer and the tests.
import { modelXML, dustLayout } from './model.js'; import { Sim, Run, decode } from './sim.js';
export const N = 300, CAP = 70;
// the score: sand gone over an edge (per cent), less the motor work and the time it took
export const score = r => 100 * r.gone / N - 0.03 * r.E - 0.4 * r.T;
export function trial(mj, x, seed, { genes = null, settle = 1.5 } = {}) {
  const g = genes || decode(x), sim = new Sim(mj, modelXML({ layout: dustLayout(seed, N) })), run = new Run(sim, g);
  while ((run.phase !== 'done' || sim.t < run.doneAt + settle) && sim.t < CAP + settle) run.tick(0.016);
  const m = sim.measure(), r = { ...m, E: sim.energy, T: run.phase === 'done' ? run.doneAt : CAP, passes: g.n };
  r.f = score(r); sim.free(); return r;
}
