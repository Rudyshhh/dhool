import * as T from 'three'; import { makeWorld } from './scene.js'; import { View } from './view.js';
export function makeStage(w, h, { shadows = 2048, keep = false, ratio = 1, far = true } = {}) {
  const rd = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: keep, powerPreference: 'high-performance' }); rd.setPixelRatio(ratio); rd.setSize(w, h);
  rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFShadowMap; rd.toneMapping = T.ACESFilmicToneMapping; rd.toneMappingExposure = 1.05;
  const world = makeWorld({ shadows, far }), view = new View(world);
  // the glass reflects the same dusk sky, rendered once into an environment map
  const env = new T.Scene(), sk = new T.Mesh(new T.SphereGeometry(40, 48, 24), world.sky.material); env.add(sk);
  const gnd = new T.Mesh(new T.CircleGeometry(39, 32).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x9a6a4a })); gnd.position.y = -1.5; env.add(gnd);
  const pm = new T.PMREMGenerator(rd); world.scene.environment = pm.fromScene(env, 0.02).texture; world.scene.environmentIntensity = .8;
  const cam = new T.PerspectiveCamera(40, w / h, .02, 900);
  return { rd, world, view, cam, look(p, t) { cam.position.set(p[0], p[2], -p[1]); cam.lookAt(t[0], t[2], -t[1]); }, draw() { rd.render(world.scene, cam); } };
}
