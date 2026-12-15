// Steps the model, runs DHOOL's controller, and measures the sand.
import { P, toLocal, toWorld } from './model.js';

// The genes: a handful of numbers that say how one cleaning run goes.
export const GENES = [            // name, low, high
  ['vOut', 0.05, 0.45],           // drive speed on odd passes, m/s
  ['vBack', 0.05, 0.45],          // drive speed on even passes
  ['aOut', -0.7, 0.7],            // brush angle on odd passes, rad (0 = straight across the panel)
  ['aBack', -0.7, 0.7],
  ['wOut', -40, 40],              // brush spin, rad/s (negative: bristles at the glass move the way the robot goes)
  ['wBack', -40, 40],
  ['passes', 0.6, 3.4],           // how many times it crosses the panel (rounded)
];
export const NG = GENES.length;
export const decode = v => { const o = {}; GENES.forEach(([n, a, b], i) => { o[n] = a + (b - a) / (1 + Math.exp(-v[i])); }); o.n = Math.max(1, Math.min(3, Math.round(o.passes))); return o; };
export const encode = o => GENES.map(([n, a, b]) => { const u = Math.min(.98, Math.max(.02, (o[n] - a) / (b - a))); return Math.log(u / (1 - u)); });
// Generation 0: a plain guess. Brush straight across, turning slowly, the way you would push a broom.
export const GUESS = { vOut: 0.15, vBack: 0.15, aOut: 0, aBack: 0, wOut: -8, wBack: 8, passes: 2 };

export class Sim {
  constructor(mj, xml) {
    this.mj = mj; const m = this.model = mj.MjModel.from_xml_string(xml); this.data = new mj.MjData(m);
    const id = (t, n) => mj.mj_name2id(m, mj.mjtObj[t].value ?? mj.mjtObj[t], n), J = n => id('mjOBJ_JOINT', n);
    this.qD = m.jnt_qposadr[J('drive')]; this.vD = m.jnt_dofadr[J('drive')];
    this.qT = m.jnt_qposadr[J('turn')]; this.vT = m.jnt_dofadr[J('turn')];
    this.qS = m.jnt_qposadr[J('spin')]; this.vS = m.jnt_dofadr[J('spin')];
    this.g0 = id('mjOBJ_BODY', 'g0'); this.nG = m.nbody - this.g0;
    this.q0 = m.jnt_qposadr[J('drive')] + 3; // sand freejoints start after drive, turn, spin
    this.t = 0; this.energy = 0; this.cmd = { v: 0, a: 0, w: 0 };
    mj.mj_forward(m, this.data);
    this.cells = new Uint8Array(Math.ceil(P.L / 0.01) * Math.ceil(P.H / 0.01));
  }
  get x() { return this.data.qpos[this.qD]; }
  step(sub = 4) {
    const d = this.data, m = this.model, c = d.ctrl, dt = m.opt.timestep;
    c[0] = this.cmd.v; c[1] = this.cmd.a; c[2] = this.cmd.w;
    for (let k = 0; k < sub; k++) {
      this.mj.mj_step(m, d);
      const f = d.actuator_force, v = d.qvel;
      this.energy += (Math.abs(f[0] * v[this.vD]) + Math.abs(f[1] * v[this.vT]) + Math.abs(f[2] * v[this.vS])) * dt;
    }
    this.t += dt * sub;
  }
  // put sand body i at a place in the table frame, with a velocity in the table frame
  place(i, [x, y, z], [vx, vy, vz] = [0, 0, 0]) {
    const q = this.data.qpos, v = this.data.qvel, o = this.q0 + 7 * i, d = 3 + 6 * i, w = toWorld(x, y, z), c = Math.cos(P.tilt), s = Math.sin(P.tilt);
    q[o] = w[0]; q[o + 1] = w[1]; q[o + 2] = w[2]; q[o + 3] = 1; q[o + 4] = q[o + 5] = q[o + 6] = 0;
    v[d] = vx; v[d + 1] = vy * c - vz * s; v[d + 2] = vy * s + vz * c; v[d + 3] = v[d + 4] = v[d + 5] = 0;
  }
  // which bodies are not on this panel (gone, or pushed along): these can come back as new dust
  spare() { const out = []; for (let i = 0; i < this.nG; i++) { const [x, y, z] = toLocal(...this.grain(i)); if (!(z > -0.03 && z < 0.25 && y > -0.005 && y < P.H + 0.005 && x > -0.005 && x < P.L + 0.005)) out.push(i); } return out; }
  grain(i) { const q = this.data.qpos, o = this.q0 + 7 * i; return [q[o], q[o + 1], q[o + 2]]; }
  // where the sand is: on this panel, pushed along onto the next panels, or gone over an edge; and how much glass it shades
  measure() {
    const q = this.data.qpos, cells = this.cells, nx = Math.ceil(P.L / 0.01), ny = Math.ceil(P.H / 0.01), R = P.patch / 0.01;
    cells.fill(0); let on = 0, along = 0;
    for (let i = 0; i < this.nG; i++) {
      const o = this.q0 + 7 * i, [x, y, z] = toLocal(q[o], q[o + 1], q[o + 2]);
      const onGlass = z > -0.03 && z < 0.25 && y > -0.005 && y < P.H + 0.005;
      if (!onGlass) { if (x < -P.dock || x > P.L + P.dock) along++; continue; }   // over an edge (gone), or off the far end of the next panel
      if (x < -0.005 || x > P.L + 0.005) { along++; continue; }       // pushed along the row onto the next panel
      on++;
      const cx = x / 0.01, cy = y / 0.01;
      for (let a = Math.max(0, Math.floor(cx - R)); a <= Math.min(nx - 1, Math.ceil(cx + R)); a++)
        for (let b = Math.max(0, Math.floor(cy - R)); b <= Math.min(ny - 1, Math.ceil(cy + R)); b++)
          if ((a + .5 - cx) ** 2 + (b + .5 - cy) ** 2 <= R * R) cells[a * ny + b] = 1;
    }
    let s = 0; for (let i = 0; i < cells.length; i++) s += cells[i];
    return { on, along, gone: this.nG - on - along, shade: +(s / cells.length).toFixed(4) };
  }
  free() { this.data.delete(); this.model.delete(); }
}

// One cleaning run as a small state machine: for each pass, set the brush angle and spin, then drive across.
export class Run {
  // starts from whichever end the robot is parked at; from the far end the whole run is the mirror image
  constructor(sim, g) { this.sim = sim; this.g = g; this.pass = 0; this.phase = 'ready'; this.tp = 0; this.doneAt = 0; this.events = []; this.flip = sim.x > P.L / 2 ? 1 : 0; this.t0 = sim.t; this.e0 = sim.energy; }
  get dir() { return (this.pass + this.flip) % 2 ? -1 : 1; }
  tick(dt) {
    const s = this.sim, g = this.g, odd = this.pass % 2 === 0, c = s.cmd, m = this.flip ? -1 : 1;
    this.tp += dt;
    if (this.phase === 'ready') { c.v = 0; c.a = m * (odd ? g.aOut : g.aBack); c.w = m * (odd ? g.wOut : g.wBack); if (this.tp > 0.7) this.go('drive'); }
    else if (this.phase === 'drive') {
      const target = this.dir > 0 ? P.L : 0, left = (target - s.x) * this.dir, v = odd ? g.vOut : g.vBack;
      c.v = this.dir * Math.min(v, Math.max(0.02, left * 2.5));
      if (left < 0.004) { this.pass++; c.v = 0; if (this.pass >= g.n) { this.go('done'); this.doneAt = s.t; } else this.go('ready'); }
    } else { c.v = 0; c.w = 0; c.a = 0; }
    s.step();
  }
  go(p) { this.phase = p; this.tp = 0; this.events.push([+(this.sim.t - this.t0).toFixed(2), p, this.pass]); }
}
