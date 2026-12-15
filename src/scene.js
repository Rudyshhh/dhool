// The Thar at dusk: sand, a solar park to the horizon, the panel DHOOL works on, and the loose sand.
// Physics space is z-up; everything hangs under a group P turned so that z is up on screen.
import * as T from 'three'; import { P as PP } from './model.js'; import { sand, glass, alu, steel, paint, dot, dustBlot } from './look.js';
const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
export const SUN = new T.Vector3(-0.985, -0.1, 0.12).normalize();   // low in the west, physics frame
export const PITCH = 3.4, PANEL_GAP = 0.02;

export function makeWorld({ shadows = 2048, far = true } = {}) {
  const scene = new T.Scene(), P = new T.Group(); P.rotation.x = -Math.PI / 2; scene.add(P);
  const sunV = new T.Vector3(SUN.x, SUN.z, -SUN.y);                    // in three.js space
  const fogC = new T.Color(0xb67a6c); scene.fog = new T.Fog(fogC, 14, 150);
  // sky: indigo above, a band of rose and orange at the horizon, the sun and its glow, thin lit clouds
  const skyMat = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { uSun: { value: sunV } },
    vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 v;uniform vec3 uSun;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(v);float y=d.y,s=max(0.,dot(d,uSun));
     vec3 hor=vec3(1.,.52,.26),mid=vec3(.78,.40,.46),hi=vec3(.34,.27,.52),top=vec3(.09,.10,.26);
     vec3 k=mix(hor,mid,smoothstep(.0,.10,y));k=mix(k,hi,smoothstep(.08,.35,y));k=mix(k,top,smoothstep(.3,.95,y));
     float side=clamp(dot(d.xz,normalize(uSun.xz))/max(length(d.xz),1e-3)*.5+.5,0.,1.);k=mix(k*vec3(.62,.6,.95),k,pow(side,1.5));
     k+=vec3(1.,.42,.14)*pow(s,7.)*.42+vec3(1.,.55,.25)*pow(s,140.)*.8;
     k=mix(k,vec3(1.,.82,.55)*3.4,smoothstep(.99935,.99960,s));
     vec2 c=d.xz/max(y+.12,.02)*1.6;float cl=n(c*vec2(.7,3.)+3.)*.6+n(c*vec2(1.7,7.))*.4;cl=smoothstep(.55,.85,cl)*smoothstep(.02,.12,y)*(1.-smoothstep(.35,.6,y));
     k=mix(k,mix(vec3(.42,.3,.48),vec3(1.,.55,.38),pow(side,3.)),cl*.5);
     if(y<0.)k=mix(hor*.9,vec3(.7,.5,.42),smoothstep(0.,-.2,y));
     gl_FragColor=vec4(k,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }` });
  const sky = new T.Mesh(new T.SphereGeometry(400, 48, 24), skyMat); sky.name = 'sky'; scene.add(sky);
  const P_GRAIN = PP.grain, r = rnd(7), M = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), S = new T.Vector3(), E = new T.Euler();
  // ground: flat where the park is, dunes beyond
  const dune = (x, y) => { const d = Math.max(0, Math.hypot(x * .6, y) - 55) / 60, a = Math.abs(Math.sin(x * .045 + y * .03 + Math.sin(y * .02) * 2)), b = Math.sin(x * .021 - y * .05);
    return Math.min(1, d) * (5 * (1 - a) ** 2 + 2.5 * b + 2) + .06 * Math.sin(x * .7 + y * .3) * Math.sin(y * .5); };
  const sandM = sand(); const g = new T.PlaneGeometry(700, 700, 260, 260), gp = g.attributes.position;
  for (let i = 0; i < gp.count; i++) gp.setZ(i, dune(gp.getX(i), gp.getY(i)) - .005); g.computeVertexNormals();
  const ground = new T.Mesh(g, sandM); ground.receiveShadow = true; P.add(ground);
  // the working panel and its row. The table frame: x along the row, y up the slope, z out of the glass.
  const table = new T.Group(); table.position.set(0, 0, PP.lowZ); table.rotation.x = PP.tilt; P.add(table);
  const L = PP.L, H = PP.H, clean = glass({ dust: 0 }), dusty = glass({ dust: .9, seed: 5 }), Al = alu(), St = steel();
  const add = (geo, mat, x, y, z, parent = table, sh = true) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = sh; m.receiveShadow = true; parent.add(m); return m; };
  const panelAt = (x0, mat) => { add(new T.PlaneGeometry(L, H), mat, x0 + L / 2, H / 2, 0.0004, table, false);
    add(new T.BoxGeometry(L + .04, H + .04, .035), paint(0x23262b, .7), x0 + L / 2, H / 2, -.02);
    add(new T.BoxGeometry(L + .04, .02, .006), Al, x0 + L / 2, H + .01, .001); for (const s of [0, 1]) add(new T.BoxGeometry(.02, H + .04, .006), Al, x0 + s * L + (s ? .01 : -.01), H / 2, .001); };
  const nRow = 5; for (let k = -nRow; k <= nRow; k++) panelAt(k * (L + PANEL_GAP), k === 0 ? clean : k < 0 ? clean : dusty);
  const rowL = (2 * nRow + 1) * (L + PANEL_GAP), rx0 = -nRow * (L + PANEL_GAP) - .02;
  // the raised rail at the low edge, which also catches sand
  add(new T.BoxGeometry(rowL + .04, PP.lipW, PP.lip + .01), Al, rx0 + rowL / 2, -PP.lipW / 2, PP.lip / 2 - .005);
  add(new T.BoxGeometry(rowL + .04, .006, .012), paint(0x7d8288, .4, .8), rx0 + rowL / 2, -PP.lipW - .002, PP.lip - .01);
  add(new T.BoxGeometry(rowL + .04, .03, .03), Al, rx0 + rowL / 2, H + .035, -.005);            // the top rail
  // the steel under it: purlins along the row, rafters and posts at every second panel
  for (const y of [.18, .82]) add(new T.BoxGeometry(rowL, .05, .04), St, rx0 + rowL / 2, y, -.06);
  for (let x = rx0 + .3; x < rx0 + rowL; x += 2 * (L + PANEL_GAP)) {
    add(new T.BoxGeometry(.05, H + .1, .06), St, x, H / 2, -.11);
    const post = (y, len) => { const m = new T.Mesh(new T.BoxGeometry(.07, .07, len), St); m.castShadow = m.receiveShadow = true; m.position.set(x, y, len / 2); P.add(m); };
    post(.05, PP.lowZ - .06); post(Math.cos(PP.tilt) * .85, PP.lowZ + Math.sin(PP.tilt) * .85 - .08);
    const foot = new T.Mesh(new T.CylinderGeometry(.09, .11, .1, 14).rotateX(Math.PI / 2), paint(0xa79d90, .9)); foot.position.set(x, .05, .03); P.add(foot); const f2 = foot.clone(); f2.position.y = Math.cos(PP.tilt) * .85; P.add(f2);
  }
  // the park: rows to the horizon, each panel one instance
  if (far) {
    const rows = [], gl = dusty.clone(); gl.clearcoatRoughness = .18;
    for (let k = -7; k <= 16; k++) { if (k === 0) continue; const y0 = k * PITCH; for (let x = -42; x < 42; x += L + PANEL_GAP) rows.push([x + (k % 2) * .6, y0]); }
    const mk = (geo, mat, n, sh) => { const im = new T.InstancedMesh(geo, mat, n); im.castShadow = sh; im.receiveShadow = true; im.frustumCulled = false; P.add(im); return im; };
    const iG = mk(new T.PlaneGeometry(L, H), gl, rows.length, false), iB = mk(new T.BoxGeometry(L + .04, H + .04, .04), paint(0x23262b, .7), rows.length, true), iP = mk(new T.BoxGeometry(.07, .07, 1), St, rows.length * 2, true);
    Q.setFromEuler(E.set(PP.tilt, 0, 0)); const ct = Math.cos(PP.tilt), st = Math.sin(PP.tilt);
    rows.forEach(([x, y], i) => { const c = V.set(x + L / 2, y + ct * H / 2, PP.lowZ + st * H / 2); M.compose(c, Q, S.set(1, 1, 1)); iG.setMatrixAt(i, M);
      M.compose(V.set(x + L / 2, y + ct * H / 2 + st * .022, PP.lowZ + st * H / 2 - ct * .022), Q, S.set(1, 1, 1)); iB.setMatrixAt(i, M);
      const Q0 = new T.Quaternion(); M.compose(V.set(x + .3, y + .05, (PP.lowZ - .06) / 2), Q0, S.set(1, 1, PP.lowZ - .06)); iP.setMatrixAt(2 * i, M);
      const hh = PP.lowZ + st * .85 - .08; M.compose(V.set(x + .3, y + ct * .85, hh / 2), Q0, S.set(1, 1, hh)); iP.setMatrixAt(2 * i + 1, M); });
    // khejri trees: thorny, with a flat crown, at the edges of the park
    const bark = paint(0x4a3a2c, .95), leaf = [];
    const tree = (x, y, h, seed) => { const q = rnd(seed); const br = (a, dir, len, rad, lv) => { const e = a.clone().addScaledVector(dir, len), m = new T.Mesh(new T.CylinderGeometry(rad * .7, rad, len, 7), bark); m.position.copy(a).addScaledVector(dir, len / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir); m.castShadow = true; P.add(m);
        if (lv <= 0) { for (let i = 0; i < 90; i++) { const u = q() * 6.283, R_ = 1.1 * Math.sqrt(q()); leaf.push([e.x + R_ * Math.cos(u), e.y + R_ * Math.sin(u), e.z + (q() - .3) * .35, q(), q()]); } return; }
        for (let i = 0; i < 3; i++) { const d = dir.clone().add(new T.Vector3((q() - .5) * 1.8, (q() - .5) * 1.8, .1 + q() * .3)).normalize(); br(e, d, len * (.6 + q() * .2), rad * .62, lv - 1); } };
      br(new T.Vector3(x, y, -.1), new T.Vector3((q() - .5) * .2, (q() - .5) * .2, 1).normalize(), h, .16, 3); };
    tree(-46, 8, 1.6, 11); tree(47, 30, 1.9, 23); tree(-30, 62, 1.7, 31); tree(16, -30, 1.5, 43); tree(58, -8, 1.8, 51); tree(-62, 40, 2.0, 61);
    const lg = new T.SphereGeometry(1, 6, 4).scale(.2, .2, .07), lm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: .9 }), il = new T.InstancedMesh(lg, lm, leaf.length), C = new T.Color();
    leaf.forEach(([x, y, z, a, b], i) => { M.compose(V.set(x, y, z), Q.setFromEuler(E.set(a, b, a * 3)), S.setScalar(.7 + b * .6)); il.setMatrixAt(i, M); il.setColorAt(i, C.setHSL(.2 + a * .05, .25, .2 + b * .1)); }); il.castShadow = true; P.add(il);
  }
  // dry grass tufts between the rows
  { const parts = [], q = rnd(41); for (let i = 0; i < 11; i++) { const c = new T.ConeGeometry(.012, .22 + q() * .18, 4).translate(0, .11, 0).rotateZ((q() - .5) * 1.1).rotateY(q() * 6.28); parts.push(c.toNonIndexed()); }
    const n = parts.reduce((a, g) => a + g.attributes.position.count, 0), pos = new Float32Array(n * 3); let o = 0; for (const g of parts) { pos.set(g.attributes.position.array, o); o += g.attributes.position.array.length; }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(pos, 3)); G.rotateX(Math.PI / 2); G.computeVertexNormals();
    const spots = []; for (let i = 0; i < 260; i++) { const x = (q() - .5) * 60, row = Math.floor(q() * 14) - 5, y = row * PITCH + 1.3 + q() * 1.6; if (Math.abs(x - .8) < 3 && Math.abs(y) < 2.2) continue; spots.push([x, y]); }
    for (const [x, y] of [[-1.2, -1.6], [3.4, -1.2], [2.6, -2.4], [-2.4, -2.1], [4.6, -2.0]]) spots.push([x, y]);
    const im = new T.InstancedMesh(G, new T.MeshStandardMaterial({ color: 0x8a8150, roughness: .9 }), spots.length), C = new T.Color();
    spots.forEach(([x, y], i) => { M.compose(V.set(x, y, 0), Q.setFromEuler(E.set(0, 0, q() * 6)), S.setScalar(.6 + q() * .9)); im.setMatrixAt(i, M); im.setColorAt(i, C.setHSL(.12 + q() * .05, .25 + q() * .15, .32 + q() * .12)); });
    im.castShadow = true; im.receiveShadow = true; P.add(im); }
  // the loose sand: each physics body drawn as a clump of grains, plus the fine dust it leaves on the glass
  // on the glass a body is drawn as a low mound of sand (it slides more than it rolls there)
  const cluster = (n, place, seed) => { const q = rnd(seed), pos = [], col = [], C = new T.Color(), base = new T.IcosahedronGeometry(1, 0).toNonIndexed(), bp = base.attributes.position;
    const pal = [0xeed6b0, 0xe0c091, 0xd2ab7a, 0xc19a6b, 0xf5e6c8, 0xa98260];
    for (let i = 0; i < n; i++) { const [x, y, z] = place(q), s = .0016 + q() * .0018;
      C.setHex(pal[Math.floor(q() * pal.length)]).multiplyScalar(.92 + .16 * q()); const sx = s * (.8 + .4 * q()), sy = s * (.8 + .4 * q()), sz = s * (.6 + .3 * q()), rot = q() * 6.28;
      for (let k = 0; k < bp.count; k++) { const u = bp.getX(k), v = bp.getY(k), w = bp.getZ(k), ur = u * Math.cos(rot) - v * Math.sin(rot), vr = u * Math.sin(rot) + v * Math.cos(rot); pos.push(x + ur * sx, y + vr * sy, z + w * sz); col.push(C.r, C.g, C.b); } }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setAttribute('color', new T.Float32BufferAttribute(col, 3)); G.computeVertexNormals(); return G; };
  const moundG = cluster(150, q => { const rr = .027 * Math.pow(q(), .6), a = q() * 6.283, top = .018 * Math.max(0, 1 - (rr / .028) ** 2); return [rr * Math.cos(a), rr * Math.sin(a), top * (.3 + .7 * Math.sqrt(q()))]; }, 23).translate(0, 0, -P_GRAIN + .001);
  const ballG = cluster(110, q => { const u = q() * 6.283, v = Math.acos(2 * q() - 1), rr = .02 * Math.cbrt(q()); return [rr * Math.sin(v) * Math.cos(u), rr * Math.sin(v) * Math.sin(u), rr * Math.cos(v)]; }, 29);
  const grainMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .95, flatShading: true });
  const grains = new T.InstancedMesh(ballG, grainMat, 400); grains.castShadow = grains.receiveShadow = true; grains.frustumCulled = false; P.add(grains); grains.count = 0;
  const mounds = new T.InstancedMesh(moundG, grainMat, 400); mounds.castShadow = mounds.receiveShadow = true; mounds.frustumCulled = false; table.add(mounds); mounds.count = 0;
  const film = new T.InstancedMesh(new T.CircleGeometry(1, 20), new T.MeshStandardMaterial({ map: dustBlot(), color: 0xd9b585, roughness: 1, transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 400); film.frustumCulled = false; film.renderOrder = 1; table.add(film); film.count = 0;
  // light: a low orange sun, a violet sky, warm light thrown back by the sand
  const sun = new T.DirectionalLight(0xffb070, 3.4); sun.position.copy(sunV).multiplyScalar(20); sun.castShadow = true; sun.shadow.mapSize.set(shadows, shadows);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 50 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .015; scene.add(sun, sun.target);
  sun.target.position.set(.8, .4, -.3);
  scene.add(new T.HemisphereLight(0x8c8ad0, 0xc08058, .9));
  // dust in the air, catching the sun
  const dn = 500, dp = new Float32Array(dn * 3); for (let i = 0; i < dn; i++) { dp[3 * i] = -3 + r() * 8; dp[3 * i + 1] = -3 + r() * 6; dp[3 * i + 2] = r() * 2.2; }
  const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3));
  const air = new T.Points(dg, new T.PointsMaterial({ size: .018, map: dot(), color: 0xffd9a8, transparent: true, opacity: .55, depthWrite: false })); P.add(air);
  return { scene, P, table, sun, sky, grains, mounds, film, air, ground,
    blow(t, wind = 0) { const p = dg.attributes.position.array; for (let i = 0; i < dn; i++) { p[3 * i] += .0012 + wind * .03 + .0008 * Math.sin(i + t * .4); p[3 * i + 2] += .0005 * Math.sin(i * 1.7 + t * .5); if (p[3 * i] > 5) p[3 * i] = -3; } dg.attributes.position.needsUpdate = true; } };
}
