// The live page: MuJoCo in the browser, DHOOL on its panel, and a few things to try.
import load from '@mujoco/mujoco'; import * as T from 'three'; import { modelXML, dustLayout, P } from './model.js'; import { Sim, Run, decode } from './sim.js'; import { poseOf } from './view.js'; import { makeStage } from './stage.js'; import { dropDust as dropSand } from './dust.js';
const $ = s => document.querySelector(s), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const st = makeStage(innerWidth, innerHeight, { ratio: Math.min(devicePixelRatio, 1.5) }); $('#view').append(st.rd.domElement);
addEventListener('resize', () => { st.rd.setSize(innerWidth, innerHeight); st.cam.aspect = innerWidth / innerHeight; st.cam.updateProjectionMatrix(); });
const [mj, br] = await Promise.all([load({ locateFile: f => f.endsWith('.wasm') ? 'mujoco.wasm' : f }), fetch('data/brains.json').then(r => r.json())]);
const gens = br.gens, seed0 = 1 + Math.floor(Math.random() * 1e6); let gi = gens.length - 1, sim = new Sim(mj, modelXML({ layout: dustLayout(seed0, 300) })), run = null, speed = 1, cam = 'wide', time = 0, wind = 0, auto = 2.2, lastGone = 0;
const genes = () => decode(gens[gi].x);
const say = { ready: 'Setting the brush angle and spin', drive: 'Sweeping', done: 'Parked. Start another pass, or add dust.' };
function start() { if (run && run.phase !== 'done') return; run = new Run(sim, genes()); auto = 0; lastGone = sim.measure().gone; }
$('#go').onclick = start;
// dust comes back: spare bodies are dropped onto the glass, or carried in over the top edge by the wind
const dropDust = (n, gust) => dropSand(sim, n, gust);
$('#dust').onclick = () => { const k = dropDust(90, false); $('#sub').textContent = k ? `${k} pinches of sand dropped on the glass` : 'Every pinch of sand is already on the panel'; };
$('#gust').onclick = () => { wind = 1; const k = dropDust(70, true); whoosh(); $('#sub').textContent = k ? `The wind brings ${k} pinches of sand back` : 'The wind finds no loose sand to bring'; };
$('#speed').onclick = () => { speed = speed === 1 ? 2 : speed === 2 ? .5 : 1; $('#speed').textContent = (speed === .5 ? '½' : speed) + '× speed'; };
for (const b of document.querySelectorAll('[data-cam]')) b.onclick = () => { cam = b.dataset.cam; document.querySelectorAll('[data-cam]').forEach(o => o.setAttribute('aria-pressed', o === b)); orbit = null; };
$('#about').onclick = () => $('#info').showModal(); $('#info').onclick = e => { if (e.target.id === 'info' || e.target.dataset.x !== undefined) $('#info').close(); };
// generations: a bar for each, as tall as the share of sand it sent over the edge (measured, see README)
function showGen() { const e = gens[gi]; $('#gnum').textContent = e.name; $('#gnote').textContent = e.note || ''; $('#gen').value = gi; $('#chart').querySelectorAll('i').forEach((b, i) => b.classList.toggle('on', i === gi)); }
$('#gen').max = gens.length - 1; $('#chart').innerHTML = gens.map((e, i) => `<i style="height:${6 + 94 * e.gone / 100}%" title="${e.name}: ${e.gone}% of the sand over the edge" data-i="${i}"></i>`).join('');
// picking a generation puts the same sand back, so generations can be compared fairly
const pick = i => { gi = i; showGen(); const old = sim; sim = new Sim(mj, modelXML({ layout: dustLayout(seed0, 300) })); old.free(); run = null; auto = 1.2; lastGone = 0; $('#sub').textContent = `Same sand as before. ${gens[i].name} takes over.`; }; $('#chart').onclick = e => e.target.dataset.i && pick(+e.target.dataset.i); $('#gen').oninput = e => pick(+e.target.value); showGen();
if (br.table) $('#table').innerHTML = `<table><tr><th>Generation</th><th>Sand over the edge</th><th>Left on the panel</th><th>Motor work</th><th>Time</th></tr>${br.table.map(r => `<tr><td>${r.name}</td><td>${r.gone}%</td><td>${r.left}%</td><td>${r.E} J</td><td>${r.T} s</td></tr>`).join('')}</table><p style="font-size:13px">Averages over ${br.tests} sand layouts the trainer never saw.</p>`;
// sound: the brush hisses, the drive hums, sand patters as it falls
let ac = null, hiss, hum, humO; const audio = () => { if (ac) return ac.resume(); ac = new AudioContext(); const n = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource(); src.buffer = n; src.loop = true; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = .7; hiss = ac.createGain(); hiss.gain.value = 0; src.connect(bp).connect(hiss).connect(ac.destination); src.start();
  humO = ac.createOscillator(); humO.type = 'sawtooth'; humO.frequency.value = 70; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300; hum = ac.createGain(); hum.gain.value = 0; humO.connect(lp).connect(hum).connect(ac.destination); humO.start(); };
addEventListener('pointerdown', audio, { once: true });
let muted = false; $('#mute').onclick = () => { muted = !muted; $('#mute').setAttribute('aria-pressed', muted); $('#mute').textContent = muted ? 'Sound off' : 'Sound on'; };
function patter(k) { if (!ac || muted) return; for (let j = 0; j < Math.min(k, 6); j++) { const t = ac.currentTime + j * .03 + Math.random() * .05, o = ac.createOscillator(), a = ac.createGain(); o.type = 'triangle'; o.frequency.value = 500 + Math.random() * 500; a.gain.setValueAtTime(.025, t); a.gain.exponentialRampToValueAtTime(.0001, t + .05); o.connect(a).connect(ac.destination); o.start(t); o.stop(t + .06); } }
function whoosh() { if (!ac || muted) return; const t = ac.currentTime, n = ac.createBuffer(1, ac.sampleRate * 2.5, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / d.length) ** 2; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(); s.buffer = n; f.type = 'lowpass'; f.frequency.setValueAtTime(400, t); f.frequency.linearRampToValueAtTime(1400, t + 1); f.frequency.linearRampToValueAtTime(300, t + 2.5); a.gain.value = .25; s.connect(f).connect(a).connect(ac.destination); s.start(t); }
// camera: three framings, and drag to look around
let orbit = null, drag = null; const el = st.rd.domElement, pos = [3, -2, 1.3], tgt = [.8, .5, .7];
el.onpointerdown = e => { drag = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); if (!orbit) { orbit = [Math.atan2(pos[1] - tgt[1], pos[0] - tgt[0]), Math.asin(clamp((pos[2] - tgt[2]) / Math.hypot(pos[0] - tgt[0], pos[1] - tgt[1], pos[2] - tgt[2]), -1, 1)), Math.hypot(pos[0] - tgt[0], pos[1] - tgt[1], pos[2] - tgt[2]), [...tgt]]; } };
el.onpointermove = e => { if (!drag) return; orbit[0] -= (e.clientX - drag[0]) * .006; orbit[1] = clamp(orbit[1] + (e.clientY - drag[1]) * .005, -.15, 1.4); drag = [e.clientX, e.clientY]; };
el.onpointerup = () => { drag = null; }; el.addEventListener('wheel', e => { e.preventDefault(); if (!orbit) el.onpointerdown({ clientX: 0, clientY: 0, pointerId: -1 }), drag = null; orbit[2] = clamp(orbit[2] * (1 + e.deltaY * .001), .4, 14); }, { passive: false });
function camera(dt) { const x = sim.x, narrow = innerWidth < innerHeight; let p, t, k = 2.2, fov = 42;
  if (orbit) { const [a, b, d, c] = orbit; t = c; p = [c[0] + Math.cos(a) * Math.cos(b) * d, c[1] + Math.sin(a) * Math.cos(b) * d, c[2] + Math.sin(b) * d]; k = 9; }
  else if (cam === 'follow') { p = [x + 1.0, -1.15, 1.25]; t = [x + .05, .45, .72]; fov = narrow ? 62 : 44; }
  else if (cam === 'brush') { p = [x + .5, -.32, .78]; t = [x - .05, .28, .74]; fov = narrow ? 64 : 46; k = 3; }
  else { p = narrow ? [2.2, -3.4, 2.1] : [2.75, -2.2, 1.45]; t = narrow ? [.85, .45, .72] : [.55, .55, .72]; fov = narrow ? 60 : 40; }
  const m = 1 - Math.exp(-k * dt); for (let i = 0; i < 3; i++) { pos[i] = lerp(pos[i], p[i], m); tgt[i] = lerp(tgt[i], t[i], m); } st.cam.fov = lerp(st.cam.fov, fov, m); st.cam.updateProjectionMatrix(); st.look(pos, tgt); }
// physics: 16 ms of simulated time per tick
let shown = null; function phys() { const dt = .016; time += dt; if (run) run.tick(dt); else { sim.cmd.v = 0; sim.cmd.w = 0; sim.cmd.a = 0; sim.step(); } if (!run || run.phase === 'done') { auto += dt; } }
function ui() { const m = sim.measure(), N = sim.nG, out = Math.round(100 * (1 - m.shade)); $('#out').innerHTML = `${out}<small>%</small>`; $('#outbar').style.width = out + '%';
  $('#left').textContent = Math.round(100 * m.on / N) + '%'; $('#gone').textContent = Math.round(100 * m.gone / N) + '%'; $('#along').textContent = Math.round(100 * m.along / N) + '%';
  if (run) { $('#work').textContent = Math.round(sim.energy - run.e0) + ' J'; $('#time').textContent = ((run.phase === 'done' ? run.doneAt : sim.t) - run.t0).toFixed(1) + ' s'; }
  $('#state').textContent = !run ? 'A dusty panel at dusk' : say[run.phase] + (run.phase === 'drive' && run.g.n > 1 ? `, pass ${run.pass + 1} of ${run.g.n}` : '');
  if (m.gone > lastGone) { patter(m.gone - lastGone); lastGone = m.gone; } else lastGone = m.gone;
  $('#go').disabled = !!run && run.phase !== 'done'; }
let last = performance.now(), acc = 0, slow = 0, fr = 0; document.body.classList.add('ready');
{ const q = new URLSearchParams(location.search), w = +q.get('warp') || 0; if (q.get('gen')) pick(+q.get('gen')); if (q.get('cam')) document.querySelector(`[data-cam=${q.get('cam')}]`).click(); if (w) { start(); while (time < w) phys(); for (let i = 0; i < 200; i++) camera(.05); ui(); } }
function loop(now) { requestAnimationFrame(loop); const real = Math.min(.1, (now - last) / 1000); last = now; acc += real * speed; let n = 0; while (acc > .016 && n < 6) { phys(); acc -= .016; n++; } if (n === 6) acc = 0;
  if (!run && auto > 2.2) start();
  wind = Math.max(0, wind - real * .4); st.view.show(poseOf(sim), time); st.world.blow(time, wind); camera(real); st.draw(); if (++fr % 6 === 0) ui();
  if (ac && hiss) { const on = run && run.phase !== 'done' && !muted; hiss.gain.setTargetAtTime(on ? Math.min(.06, Math.abs(sim.cmd.w) / 40 * .06) : 0, ac.currentTime, .1); hum.gain.setTargetAtTime(on ? Math.min(.05, Math.abs(sim.cmd.v) * .14) : 0, ac.currentTime, .1); humO.frequency.setTargetAtTime(55 + Math.abs(sim.cmd.v) * 220, ac.currentTime, .1); }
  if (real > .04) { if (++slow === 60) { st.rd.setPixelRatio(Math.max(.6, st.rd.getPixelRatio() * .8)); slow = 0; } } else slow = Math.max(0, slow - 1); }
requestAnimationFrame(loop); window.__d = { get sim() { return sim; }, get run() { return run; }, start, dropDust, pick };
