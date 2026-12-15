// still.html?name=x&t=6&g={json genes}&cam=px,py,pz,tx,ty,tz,fov&w=1280&h=720 : run the physics t seconds, post one frame to out/x.jpg
import load from '@mujoco/mujoco'; import { makeStage } from './stage.js'; import { modelXML, dustLayout } from './model.js'; import { Sim, Run, GUESS, decode } from './sim.js'; import { poseOf } from './view.js';
const q = new URLSearchParams(location.search), w = +q.get('w') || 1280, h = +q.get('h') || 720;
const st = makeStage(w, h, { shadows: 2048, keep: true }); document.body.append(st.rd.domElement);
await document.fonts.load('40px Head');
const mj = await load({ locateFile: f => f.endsWith('.wasm') ? 'mujoco.wasm' : f });
const sim = new Sim(mj, modelXML({ layout: dustLayout(+q.get('seed') || 1, 300) })), g = { ...GUESS, n: 2, ...JSON.parse(q.get('g') || '{}') }, run = new Run(sim, g);
const T = +q.get('t') || 0; if (q.get('bench')) { const t0 = performance.now(); let n = 0; while (sim.t < 12) { run.tick(.016); n++; } console.log('bench', ((performance.now() - t0) / n).toFixed(2), 'ms of physics per 16 ms frame over', n, 'frames'); } while (sim.t < T) run.tick(.016);
const c = (q.get('cam') || '2.6,-2.4,1.6,0.8,0.5,0.6,40').split(',').map(Number);
st.view.show(poseOf(sim), sim.t); st.world.blow(0); st.cam.fov = c[6]; st.cam.updateProjectionMatrix(); st.look(c.slice(0, 3), c.slice(3, 6)); st.draw();
console.log('measure', JSON.stringify(sim.measure()));
await fetch('/' + (q.get('name') || 'still') + '.jpg', { method: 'POST', body: await new Promise(r => st.rd.domElement.toBlob(r, 'image/jpeg', .92)) }); document.title = 'done';
