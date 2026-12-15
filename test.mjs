// node test.mjs -> out/test.json and a table: each chosen generation on 10 sand layouts the trainer never saw
import load from '@mujoco/mujoco'; import fs from 'node:fs'; import os from 'node:os'; os.setPriority(0, os.constants.priority.PRIORITY_BELOW_NORMAL); import { trial, N } from './src/trial.js'; import { decode } from './src/sim.js'; import { modelXML, dustLayout } from './src/model.js'; import { Sim } from './src/sim.js';
const mj = await load(), b = JSON.parse(fs.readFileSync('brains/dhool.json')), h = b.hist, seeds = Array.from({ length: 10 }, (_, i) => 9e6 + i);
const want = (process.argv[2] || '0,1,2,5,10,20,30,40').split(',').map(Number).filter(g => g < h.length);
const before = seeds.map(s => { const sim = new Sim(mj, modelXML({ layout: dustLayout(s, N) })); const m = sim.measure(); sim.free(); return 100 * (1 - m.shade); });
const rows = []; for (const g of want) { const x = h[g].x, rs = seeds.map(s => trial(mj, x, s)), a = k => rs.reduce((t, r) => t + r[k], 0) / rs.length, d = decode(x);
  const row = { g, gone: +(100 * a('gone') / N).toFixed(1), left: +(100 * a('on') / N).toFixed(1), along: +(100 * a('along') / N).toFixed(1), outBefore: +(before.reduce((t, v) => t + v, 0) / before.length).toFixed(1), outAfter: +(100 * (1 - a('shade'))).toFixed(1), E: Math.round(a('E')), T: +a('T').toFixed(1), worstGone: +(100 * Math.min(...rs.map(r => r.gone)) / N).toFixed(1), genes: Object.fromEntries(Object.entries(d).map(([k, v]) => [k, +(+v).toFixed(3)])) };
  rows.push(row); console.log(JSON.stringify(row)); }
const old = fs.existsSync('out/test.json') ? JSON.parse(fs.readFileSync('out/test.json')).filter(r => !want.includes(r.g)) : []; fs.writeFileSync('out/test.json', JSON.stringify([...old, ...rows].sort((a, b) => a.g - b.g), null, 1));
