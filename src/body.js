// DHOOL's body, hung on the physics: a bridge that rides the two rails of the row, and a roller brush under it.
// Everything is in the table frame: x along the row, y up the slope, z out of the glass.
import * as T from 'three'; import { RoundedBoxGeometry as RB } from 'three/addons/geometries/RoundedBoxGeometry.js'; import { P } from './model.js'; import { paint, alu, steel, label, glass } from './look.js';
const mesh = (g, m, x = 0, y = 0, z = 0, parent) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent && parent.add(o); return o; };
export function makeRobot() {
  const B = {}, H = P.H, White = paint(0xeeeae2, .42, .05), Mari = paint(0xf0a02a, .45, .1), Ink = paint(0x1d2333, .5, .2), Rub = paint(0x1a1a1a, .9), Al = alu(), St = steel();
  const cart = B.cart = new T.Group();
  // the bridge: a beam over the glass, at the top of two legs
  const bz = .24, beamL = H + .16;
  mesh(new RB(.075, beamL, .05, 3, .012), White, 0, 0, bz, cart); mesh(new T.BoxGeometry(.077, beamL * .96, .012), Mari, 0, 0, bz - .019, cart);
  mesh(new T.BoxGeometry(.06, beamL * .9, .006), Ink, 0, 0, bz + .028, cart);
  // trucks: the low one rides on the raised rail at the low edge, the high one on the top rail
  B.wheels = [];
  const truck = (y, zr, low) => { const g = new T.Group(); g.position.set(0, y, 0); cart.add(g);
    const shell = mesh(new RB(.24, .07, .12, 4, .018), White, 0, low ? -.02 : .015, zr + .085, g); shell.geometry.translate(0, 0, 0);
    mesh(new T.BoxGeometry(.245, .072, .02), Mari, 0, low ? -.02 : .015, zr + .04, g);
    for (const s of [-1, 1]) { const w = mesh(new T.CylinderGeometry(.028, .028, .026, 24), Rub, s * .075, 0, zr + .028, g); const hub = mesh(new T.CylinderGeometry(.012, .012, .03, 12), Al, 0, 0, 0, w); hub.castShadow = false; B.wheels.push(w);
      mesh(new T.CylinderGeometry(.02, .02, .05, 12).rotateX(Math.PI / 2), Ink, s * .075, low ? -.04 : .04, zr + .028, g); }
    const leg = mesh(new RB(.05, .045, bz - zr - .1, 3, .01), White, 0, low ? .02 : -.02, (bz + zr + .12) / 2, g);
    if (low) { const tag = new T.Mesh(new T.PlaneGeometry(.2, .05), new T.MeshStandardMaterial({ map: label('DHOOL', { fg: '#1d2333' }), transparent: true, roughness: .5 })); tag.position.set(0, -.0565, zr + .095); tag.rotation.x = Math.PI / 2; tag.rotation.y = 0; g.add(tag); }
    return g; };
  truck(-H / 2 - P.lipW / 2, P.lip, true); truck(H / 2 + .035, .01, false);
  // on top: its own small solar panel, the battery, a status light
  const sp = mesh(new T.BoxGeometry(.2, .34, .012), glass({ cols: 2, rows: 4, px: 96 }), 0, -.05, bz + .04, cart); sp.material.clearcoatRoughness = .05;
  mesh(new T.BoxGeometry(.21, .35, .008), Al, 0, -.05, bz + .032, cart);
  mesh(new RB(.09, .16, .05, 3, .01), Ink, 0, .28, bz + .05, cart);
  B.led = mesh(new T.SphereGeometry(.012, 16, 10), new T.MeshStandardMaterial({ color: 0x0b3b3a, emissive: 0x2fffe0, emissiveIntensity: 2.2 }), 0, .38, bz + .036, cart); B.led.castShadow = false;
  // the brush: a turntable under the beam, a fork down to the roller, and the roller with six rows of bristles
  const brush = B.brush = new T.Group(); brush.position.set(0, 0, P.brushR + P.gap); cart.add(brush);
  mesh(new T.CylinderGeometry(.055, .055, .02, 32).rotateX(Math.PI / 2), Ink, 0, 0, bz - .036 - brush.position.z, brush);
  mesh(new RB(.05, .05, .1, 3, .01), White, 0, 0, bz - .09 - brush.position.z, brush);
  const arm = mesh(new RB(.03, P.brushL + .06, .022, 3, .008), Mari, 0, 0, .095, brush);
  for (const s of [-1, 1]) { mesh(new T.BoxGeometry(.03, .022, .1), Mari, 0, s * (P.brushL / 2 + .02), .05, brush); mesh(new T.CylinderGeometry(.018, .018, .03, 16), St, 0, s * (P.brushL / 2 + .012), 0, brush); }
  const roller = B.roller = new T.Group(); brush.add(roller);
  mesh(new T.CylinderGeometry(P.coreR, P.coreR, P.brushL, 24), paint(0x2b2f36, .6, .3), 0, 0, 0, roller);
  for (let k = 0; k < 9; k++) mesh(new T.CylinderGeometry(P.coreR + .003, P.coreR + .003, .01, 24), Mari, 0, -P.brushL / 2 + .02 + k * (P.brushL - .04) / 8, 0, roller).castShadow = false;
  const per = 46, rows = P.rows, tuft = new T.CylinderGeometry(.0028, .0042, P.brushR - P.coreR + .004, 5).rotateZ(Math.PI / 2).translate((P.brushR + P.coreR) / 2, 0, 0);
  const bristle = new T.InstancedMesh(tuft, paint(0x26304a, .75), rows * per * 2), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3(1, 1, 1); let n = 0;
  for (let k = 0; k < rows; k++) for (let i = 0; i < per * 2; i++) { const a = 2 * Math.PI * k / rows + (i % 2 ? .07 : -.07) + Math.sin(i * 7.3) * .03, y = -P.brushL / 2 + (Math.floor(i / 2) + .5 + (i % 2) * .4) * P.brushL / per;
    M.compose(V.set(0, y, 0), Q.setFromEuler(E.set(0, -a, Math.sin(i * 3.1) * .05)), S); bristle.setMatrixAt(n++, M); }
  bristle.castShadow = true; roller.add(bristle);
  return B;
}
