// node bench.mjs [n] : speed of the physics with n sand bodies, and what the plain guess does
import load from '@mujoco/mujoco'; import { modelXML, dustLayout } from './src/model.js'; import { Sim, Run, GUESS } from './src/sim.js';
const mj = await load(), n = +process.argv[2] || 300, g = { ...GUESS, n: 2, ...(process.argv[3] ? JSON.parse(process.argv[3]) : {}) };
const sim = new Sim(mj, modelXML({ layout: dustLayout(1, n) })), run = new Run(sim, g); console.log('bodies', sim.nG, 'start', JSON.stringify(sim.measure()));
const t0 = performance.now(); let k = 0; while (run.phase !== 'done' || sim.t < run.doneAt + 1.5) { run.tick(0.016); k++; if (k % 125 === 0) console.log(sim.t.toFixed(1), run.phase, sim.x.toFixed(2), JSON.stringify(sim.measure()), 'ncon', sim.data.ncon, 'E', sim.energy.toFixed(0)); if (sim.t > 60) break; }
const ms = performance.now() - t0; console.log('sim', sim.t.toFixed(1), 's in', (ms / 1000).toFixed(1), 's wall; ms per 16 ms frame', (ms / k).toFixed(2), JSON.stringify(sim.measure()), 'E', sim.energy.toFixed(0));

