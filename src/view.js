// Puts one physics pose on screen. A pose is a flat list: cart x, brush turn, brush spin, then 7 numbers per sand body.
import * as T from 'three'; import { P, toLocal } from './model.js'; import { makeRobot } from './body.js';
export const NJ = 3;
export class View {
  constructor(world) { this.w = world; const B = this.B = makeRobot(); world.table.add(B.cart); B.cart.position.set(0, P.H / 2, 0);
    this.M = new T.Matrix4(); this.q = new T.Quaternion(); this.p = new T.Vector3(); this.s = new T.Vector3(1, 1, 1); this.n = new T.Quaternion(); this.e = new T.Euler(); }
  show(a, t = 0) {
    const B = this.B; B.cart.position.x = a[0]; B.brush.rotation.z = a[1]; B.roller.rotation.y = a[2];
    for (const w of B.wheels) w.rotation.y = a[0] / .028;
    B.led.material.emissiveIntensity = 1.6 + .8 * Math.sin(t * 3);
    const n = (a.length - NJ) / 7, g = this.w.grains, md = this.w.mounds, f = this.w.film; let k = 0, c = 0, m = 0;
    for (let i = 0; i < n; i++) { const o = NJ + 7 * i, [x, y, z] = toLocal(a[o], a[o + 1], a[o + 2]), sc = 1 + .16 * Math.sin(i * 12.9);
      const onGlass = z > 0 && z < .032 && y > -.01 && y < P.H + .01 && x > -P.dock && x < P.L + P.dock;
      if (onGlass) { this.p.set(x, y, z); this.n.setFromEuler(this.e.set(0, 0, i * 2.4)); md.setMatrixAt(m++, this.M.compose(this.p, this.n, this.s.set(sc, sc, sc)));
        const r = P.patch * 1.75 * (.9 + .25 * Math.sin(i * 5.1)); this.p.set(x, y, .0012 + i * 1e-6); f.setMatrixAt(k++, this.M.compose(this.p, this.n, this.s.set(r, r, 1))); }
      else { this.p.set(a[o], a[o + 1], a[o + 2]); this.q.set(a[o + 4], a[o + 5], a[o + 6], a[o + 3]); g.setMatrixAt(c++, this.M.compose(this.p, this.q, this.s.set(sc, sc, sc))); }
    }
    g.count = c; md.count = m; f.count = k; g.instanceMatrix.needsUpdate = md.instanceMatrix.needsUpdate = f.instanceMatrix.needsUpdate = true;
  }
}
export const poseOf = sim => { const q = sim.data.qpos, o = new Float32Array(q.length); for (let i = 0; i < q.length; i++) o[i] = q[i]; return o; };
