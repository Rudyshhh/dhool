// Evolution (CMA-ES) on the CPU: node train.mjs [generations] [workers] [seed]  -> brains/dhool.json
// Every generation tries 12 controllers on 3 random dust layouts each. Runs below normal priority.
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import fs from 'node:fs'; import os from 'node:os';
import { NG, decode, encode, GUESS } from './src/sim.js'; import { trial } from './src/trial.js';
if (!isMainThread) {
  const mj = await (await import('@mujoco/mujoco')).default();
  parentPort.on('message', ({ i, x, seeds }) => {
    const r = seeds.map(s => trial(mj, x, s)), a = k => r.reduce((t, o) => t + +o[k], 0) / r.length;
    parentPort.postMessage({ i, f: a('f'), gone: a('gone'), along: a('along'), on: a('on'), shade: a('shade'), E: a('E'), T: a('T') });
  });
  parentPort.postMessage('ready');
} else {
  const G = +process.argv[2] || 40, W = +process.argv[3] || 8, seed = +process.argv[4] || 3;
  os.setPriority(0, os.constants.priority.PRIORITY_BELOW_NORMAL);
  const ws = []; for (let i = 0; i < W; i++) { const w = new Worker(new URL(import.meta.url)); await new Promise(r => w.once('message', r)); ws.push(w); }
  const evalAll = (xs, seeds) => new Promise(res => { const out = []; let n = 0, d = 0; const go = w => { if (n < xs.length) w.postMessage({ i: n, x: xs[n++], seeds }); };
    ws.forEach(w => { w.removeAllListeners('message'); w.on('message', m => { out[m.i] = m; if (++d === xs.length) res(out); else go(w); }); go(w); }); });
  const mul = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const R = mul(seed), gauss = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
  // generation 0 sits in the middle of every range: brush straight across and not turning, two passes at 0.25 m/s
  const n = NG, lam = 12, mu = 6; let m = new Array(n).fill(0), sig = .8;
  const wt = Array.from({ length: mu }, (_, i) => Math.log(mu + .5) - Math.log(i + 1)), sw = wt.reduce((a, b) => a + b); wt.forEach((_, i) => wt[i] /= sw);
  const me = 1 / wt.reduce((a, b) => a + b * b, 0), cc = (4 + me / n) / (n + 4 + 2 * me / n), cs = (me + 2) / (n + me + 5), c1 = 2 / ((n + 1.3) ** 2 + me), cm = Math.min(1 - c1, 2 * (me - 2 + 1 / me) / ((n + 2) ** 2 + me)), ds = 1 + 2 * Math.max(0, Math.sqrt((me - 1) / (n + 1)) - 1) + cs, chi = Math.sqrt(n) * (1 - 1 / (4 * n) + 1 / (21 * n * n));
  let C = m.map((_, i) => m.map((_, j) => +(i === j))), pc = m.map(() => 0), ps = m.map(() => 0);
  const chol = A => { const L = A.map(r => r.map(() => 0)); for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let s = A[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k]; L[i][j] = i === j ? Math.sqrt(Math.max(s, 1e-10)) : s / L[j][j]; } return L; };
  const hist = [], save = () => fs.writeFileSync('brains/dhool.json', JSON.stringify({ genes: n, best: m, star, hist }, null, 0));
  fs.mkdirSync('brains', { recursive: true }); const t0 = Date.now(); let star = { f: -1e9 };
  for (let g = 0; g <= G; g++) {
    const L = chol(C), seeds = [0, 1, 2].map(i => 1000 * g + i * 37 + seed), zs = [], xs = [];
    for (let k = 0; k < lam; k++) { const z = m.map(gauss), y = L.map(r => r.reduce((a, v, j) => a + v * z[j], 0)); zs.push(z); xs.push(m.map((v, i) => v + sig * y[i])); }
    const r = await evalAll([...xs, m], seeds), mean = r.pop(), ord = r.map((_, i) => i).sort((a, b) => r[b].f - r[a].f), old = m;
    const top = r[ord[0]]; if (top.f > star.f) star = { g, f: +top.f.toFixed(2), x: xs[ord[0]].map(v => +v.toFixed(4)) };
    hist.push({ g, x: old.map(v => +v.toFixed(4)), f: +mean.f.toFixed(2), gone: +mean.gone.toFixed(1), along: +mean.along.toFixed(1), shade: +mean.shade.toFixed(3), E: +mean.E.toFixed(0), T: +mean.T.toFixed(1), top: +top.f.toFixed(2), sig: +sig.toFixed(3) });
    m = m.map((_, i) => wt.reduce((a, w, k) => a + w * xs[ord[k]][i], 0));
    const zm = m.map((_, i) => wt.reduce((a, w, k) => a + w * zs[ord[k]][i], 0)), dy = m.map((v, i) => (v - old[i]) / sig);
    ps = ps.map((v, i) => (1 - cs) * v + Math.sqrt(cs * (2 - cs) * me) * zm[i]); const nps = Math.hypot(...ps);
    const hs = nps / Math.sqrt(1 - (1 - cs) ** (2 * (g + 1))) < (1.4 + 2 / (n + 1)) * chi ? 1 : 0;
    pc = pc.map((v, i) => (1 - cc) * v + hs * Math.sqrt(cc * (2 - cc) * me) * dy[i]);
    C = C.map((row, i) => row.map((v, j) => (1 - c1 - cm) * v + c1 * pc[i] * pc[j] + cm * wt.reduce((a, w, k) => a + w * ((xs[ord[k]][i] - old[i]) / sig) * ((xs[ord[k]][j] - old[j]) / sig), 0)));
    sig = Math.max(.08, Math.min(1.5, sig * Math.exp(cs / ds * (nps / chi - 1))));
    const d = decode(old); console.log(`gen ${g} mean f ${mean.f.toFixed(1)} gone ${mean.gone.toFixed(0)} along ${mean.along.toFixed(0)} left ${mean.on.toFixed(0)} E ${mean.E.toFixed(0)} T ${mean.T.toFixed(1)} | top ${top.f.toFixed(1)} sig ${sig.toFixed(2)} | v ${d.vOut.toFixed(2)}/${d.vBack.toFixed(2)} a ${d.aOut.toFixed(2)}/${d.aBack.toFixed(2)} w ${d.wOut.toFixed(0)}/${d.wBack.toFixed(0)} n ${d.n} | ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    save();
  }
  const [v] = await evalAll([m], Array.from({ length: 10 }, (_, i) => 9e6 + i)); console.log('final mean on 10 new layouts', JSON.stringify(v), JSON.stringify(decode(m))); save(); ws.forEach(w => w.terminate()); process.exit(0);
}
