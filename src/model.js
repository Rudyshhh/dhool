// DHOOL: one tilted solar panel, the cleaning robot that rides along it, and loose sand, as one MuJoCo model.
// Shared by the trainer (Node) and the web page, so a controller that works here works there.
// Frames: world is z-up. The panel table is a body tilted about x; in its frame x runs along the row,
// y runs up the slope (low edge at y=0) and z is the glass normal (glass top at z=0).

export const P = {
  tilt: 27 * Math.PI / 180,  // about the latitude of the Thar; tilt near latitude is the usual rule for fixed panels
  L: 1.65, H: 1.0,           // one panel in landscape, metres (6 x 10 cells of 16.5 cm)
  lowZ: 0.62,                // height of the low edge above the sand
  grain: 0.02,               // radius of one loose sand body (it stands for a pinch of sand)
  patch: 0.03,               // radius of glass that one body shades, for the output meter
  brushR: 0.07, brushL: 0.98, gap: 0.006, coreR: 0.03, rows: 6, // the roller brush: radius, length, gap between bristle tips and glass
  dock: 0.65,                // the row goes on: this much of the next panel at each end is in the physics too
  lip: 0.045, lipW: 0.02,    // the aluminium frame stands up this far at the low edge, and traps sand
};

const f = v => (+v).toFixed(4);
export function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// table frame <-> world
const ct = Math.cos(P.tilt), st = Math.sin(P.tilt);
export const toWorld = (x, y, z) => [x, y * ct - z * st, P.lowZ + y * st + z * ct];
export const toLocal = (X, Y, Z) => { const z0 = Z - P.lowZ; return [X, Y * ct + z0 * st, -Y * st + z0 * ct]; };

// where the sand lies at the start: a jittered grid, thinned by smooth noise so it drifts
export function dustLayout(seed = 1, n = 300) {
  const r = rng(seed), out = [], sx = 0.066, nx = Math.floor((P.L - 0.04) / sx), ny = Math.floor((P.H - 0.04) / sx);
  const ph = [r() * 6, r() * 6, r() * 6, r() * 6];
  const cells = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const x = 0.02 + (i + 0.5) * (P.L - 0.04) / nx, y = 0.02 + (j + 0.5) * (P.H - 0.04) / ny;
    const w = 0.55 + 0.25 * Math.sin(x * 3.1 + ph[0]) * Math.cos(y * 4.3 + ph[1]) + 0.2 * Math.sin(x * 7.7 - y * 5.3 + ph[2]) - 0.25 * y;
    cells.push([w + 0.35 * r(), x, y]);
  }
  cells.sort((a, b) => b[0] - a[0]);
  for (const [, x, y] of cells.slice(0, n)) out.push([x + (r() - 0.5) * 0.02, y + (r() - 0.5) * 0.02]);
  return out;
}

export function sandXML(layout) {
  let g = '';
  layout.forEach(([x, y], i) => {
    const [X, Y, Z] = toWorld(x, y, P.grain + 0.0015);
    g += `<body name="g${i}" pos="${f(X)} ${f(Y)} ${f(Z)}"><freejoint/><geom class="sand"/></body>`;
  });
  return g;
}

// the brush: a core with rows of bristles. In the physics each row is one thin stiff blade.
export function flaps() { let g = ''; const n = P.rows, r0 = P.coreR, r1 = P.brushR;
  for (let k = 0; k < n; k++) { const a = 2 * Math.PI * k / n, c = Math.cos(a), s = Math.sin(a), rm = (r0 + r1) / 2;
    g += `<geom class="brush" type="box" pos="${f(c * rm)} 0 ${f(s * rm)}" size="${f((r1 - r0) / 2)} ${f(P.brushL / 2)} 0.004" euler="0 ${f(-a)} 0"/>`; }
  return g; }
function tableXML() {
  const { L, H, dock } = P;
  return `<body name="table" pos="0 0 ${P.lowZ}" euler="${f(P.tilt)} 0 0">
    <geom name="glass" class="glass" type="box" pos="${f(L / 2)} ${f(H / 2)} -0.005" size="${f(L / 2 + dock)} ${f(H / 2)} 0.005"/>
    <geom name="lip" class="glass" type="box" pos="${f(L / 2)} ${f(-P.lipW / 2)} ${f(P.lip / 2 - 0.005)}" size="${f(L / 2 + dock + 0.06)} ${f(P.lipW / 2)} ${f(P.lip / 2 + 0.005)}"/>
    <body name="cart" pos="0 ${f(H / 2)} 0">
      <joint name="drive" type="slide" axis="1 0 0" range="-0.02 ${f(L + 0.02)}" damping="24" armature="2"/>
      <geom name="cart" type="box" pos="0 0 0.24" size="0.06 ${f(H / 2 + 0.08)} 0.03" mass="9" contype="0" conaffinity="0"/>
      <body name="brush" pos="0 0 ${f(P.brushR + P.gap)}">
        <joint name="turn" type="hinge" axis="0 0 1" range="-0.75 0.75" damping="3" armature="0.05"/>
        <geom type="box" size="0.03 0.05 0.02" pos="0 0 0.12" mass="0.8" contype="0" conaffinity="0"/>
        <body name="roller">
          <joint name="spin" type="hinge" axis="0 1 0" damping="0.02" armature="0.002"/>
          <geom name="core" type="cylinder" fromto="0 ${f(-P.brushL / 2)} 0 0 ${f(P.brushL / 2)} 0" size="${P.coreR}" contype="0" conaffinity="0" mass="1.2"/>
          ${flaps()}
        </body>
      </body>
    </body>
  </body>`;
}

export function modelXML({ layout = dustLayout(), dt = 0.004, mu = 0.75, impratio = 10, iters = 8, sandCondim = 6, brushSoft = 0.04 } = {}) {
  return `<mujoco model="dhool"><compiler angle="radian" autolimits="true"/>
  <option timestep="${dt}" integrator="implicitfast" cone="elliptic" impratio="${impratio}" iterations="${iters}" ls_iterations="6"/>
  <size memory="64M"/>
  <default>
    <geom solref="0.01 1" condim="3"/>
    <default class="glass"><geom contype="1" conaffinity="0" priority="1" condim="6" friction="${mu} 0.01 0.03" solimp="0.95 0.995 0.001"/></default>
    <default class="sand"><geom type="sphere" size="${P.grain}" density="1500" contype="2" conaffinity="7" condim="${sandCondim}" friction="0.9 0.01 0.02"/></default>
    <default class="brush"><geom contype="4" conaffinity="0" priority="1" condim="3" mass="0.15" friction="0.8 0.01 0.002" solref="${brushSoft} 1" solimp="0.6 0.9 0.03"/></default>
  </default>
  <worldbody><geom name="ground" type="plane" size="20 20 .1" contype="1" conaffinity="0" priority="1" condim="6" friction="0.9 0.02 0.05"/>
  ${tableXML()}${sandXML(layout)}</worldbody>
  <actuator><velocity name="aDrive" joint="drive" kv="600" forcerange="-200 200"/>
  <position name="aTurn" joint="turn" kp="160" kv="14" forcerange="-40 40"/>
  <velocity name="aSpin" joint="spin" kv="0.6" forcerange="-6 6"/></actuator></mujoco>`;
}
