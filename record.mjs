// Takes for the film: node record.mjs '{"g0":{"gen":0,"seed":11},"best":{"gen":"best","seed":11,"gust":30}}'
// Writes takes/<name>.bin (poses at 62.5 a second) and .json (events, and the meter every 4th frame).
import load from '@mujoco/mujoco'; import fs from 'node:fs'; import { modelXML, dustLayout } from './src/model.js'; import { Sim, Run, decode } from './src/sim.js'; import { poseOf } from './src/view.js'; import { dropDust } from './src/dust.js';
const mj = await load(), br = JSON.parse(fs.readFileSync('web/data/brains.json')), N = 300; fs.mkdirSync('takes', { recursive: true });
const rng = s => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
function take(name, { gen = 'best', seed = 11, wait = 2, T = 0, gust = 0, again = 0, tail = 3, gustAfter = 0, againAfter = 0 }) {
  const e = gen === 'best' ? br.gens[br.gens.length - 1] : br.gens.find(o => o.g === gen) || br.gens[gen], g = decode(e.x);
  const sim = new Sim(mj, modelXML({ layout: dustLayout(seed, N) })), rows = [], meter = [], ev = [[0, 'start', e.g]], r = rng(seed * 7 + 1);
  // schedule (seconds): first run at wait; optional gust at gust; optional second run at again; stop at T, or tail seconds after the last run
  let run = null, t = 0, runs = 0, gusted = false, end = 0; const starts = [wait, ...(again ? [again] : [])];
  const m0 = sim.measure(); ev.push([0, 'dust', m0.on, +(100 * (1 - m0.shade)).toFixed(1)]);
  for (let f = 0; ; f++) {
    t = f * .016;
    if (runs < starts.length && t >= starts[runs] && (!run || run.phase === 'done')) { run = new Run(sim, g); runs++; ev.push([+t.toFixed(3), 'run', runs]); }
    if (gust && !gusted && t >= gust) { gusted = true; const k = dropDust(sim, 80, true, r); ev.push([+t.toFixed(3), 'gust', k]); }
    if (run) { const ph = run.phase; run.tick(.016); if (run.phase !== ph) ev.push([+t.toFixed(3), run.phase, run.pass]); if (run.phase === 'done' && gustAfter && !gust) { gust = t + gustAfter; starts.push(gust + againAfter); } if (run.phase === 'done' && runs === starts.length && !end) end = t + tail; }
    else { sim.cmd.v = sim.cmd.w = sim.cmd.a = 0; sim.step(); }
    rows.push(poseOf(sim));
    if (f % 4 === 0) { const m = sim.measure(); meter.push([+t.toFixed(3), +(100 * (1 - m.shade)).toFixed(1), m.on, m.gone, m.along, run ? Math.round(sim.energy - run.e0) : 0, run ? +((run.phase === 'done' ? run.doneAt : sim.t) - run.t0).toFixed(1) : 0, +sim.cmd.w.toFixed(1), +sim.cmd.v.toFixed(2)]); }
    if (T ? t >= T : end && t >= end) break; if (t > 140) break;
  }
  const w = rows[0].length, o = new Float32Array(rows.length * w); rows.forEach((x, i) => o.set(x, i * w));
  fs.writeFileSync(`takes/${name}.bin`, Buffer.from(o.buffer));
  const last = meter[meter.length - 1]; fs.writeFileSync(`takes/${name}.json`, JSON.stringify({ width: w, fps: 62.5, frames: rows.length, gen: e.g, genes: g, events: ev, meter }));
  console.log(name, 'gen', e.g, rows.length, 'frames', (rows.length * .016).toFixed(1), 's | end: output', last[1], '% on', last[2], 'gone', last[3], 'along', last[4], 'E', last[5], 'J T', last[6], 's |', JSON.stringify(ev.map(x => x.slice(0, 2).join(':'))));
  sim.free();
}
const c = JSON.parse(process.argv[2]); for (const [n, o] of Object.entries(c)) take(n, o);
