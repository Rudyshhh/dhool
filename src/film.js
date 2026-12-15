// film.html?cut=main&job=0&of=3[&lo=..&hi=..][&only=12.5,40]  renders the shot list frame by frame and posts JPEGs to serve.mjs
import { makeStage } from './stage.js'; import { cuts } from './cuts.js'; import { P } from './model.js'; import * as THREE from 'three';
const q = new URLSearchParams(location.search), cut = cuts[q.get('cut') || 'main'], w = +q.get('w') || cut.w, h = +q.get('h') || cut.h, FPS = 30;
const st = makeStage(w, h, { shadows: 4096, keep: true }), out = document.createElement('canvas'); out.width = w; out.height = h; const g = out.getContext('2d'); document.body.append(out);
await document.fonts.load('700 40px Head'); await document.fonts.load('40px Head'); await document.fonts.load('40px Mono');
const T = {}; for (const n of new Set(cut.shots.map(s => s.take))) { const meta = await (await fetch(`takes/${n}.json`)).json(); T[n] = { ...meta, buf: new Float32Array(await (await fetch(`takes/${n}.bin`)).arrayBuffer()) }; }
const pose = (tk, t) => { const f = Math.max(0, Math.min(tk.frames - 1.001, t * tk.fps)), i = Math.floor(f), k = f - i, a = tk.buf.subarray(i * tk.width, (i + 1) * tk.width), b = tk.buf.subarray((i + 1) * tk.width, (i + 2) * tk.width), o = new Float32Array(tk.width);
  for (let j = 0; j < o.length; j++) o[j] = a[j] + (b[j] - a[j]) * k;
  for (let j = 3; j + 7 <= o.length; j += 7) { const jump = Math.hypot(b[j] - a[j], b[j + 1] - a[j + 1], b[j + 2] - a[j + 2]); if (jump > .3) for (let c = 0; c < 7; c++) o[j + c] = k < .5 ? a[j + c] : b[j + c]; }   // bodies that were teleported by the wind
  return o; };
const meterAt = (tk, t) => { const m = tk.meter; let i = 0; while (i < m.length - 1 && m[i + 1][0] <= t) i++; return m[i]; };
const smoothX = (tk, t, r = .5) => { let s = 0, n = 0; for (let d = -r; d <= r + 1e-9; d += r / 6) { s += pose(tk, Math.max(0, t + d))[0]; n++; } return s / n; };
const at = (tk, v) => { if (typeof v === 'number') return v; const [, n, k, d] = v.match(/^([a-zA-Z]+)(?:#(\d))?([+-][\d.]+)?$/); const e = tk.events.filter(x => x[1] === n)[+(k || 1) - 1]; if (!e) throw Error('no event ' + v); return e[0] + +(d || 0); };
let acc = 0; for (const s of cut.shots) { s.tk = T[s.take]; s.a = at(s.tk, s.from); s.start = acc; acc += s.dur; } const total = acc; const ease = k => k * k * (3 - 2 * k), cl = v => Math.max(0, Math.min(1, v));
const wrap = (t, mx) => { const L = []; let l = ''; for (const x of t.split(' ')) { if (l && g.measureText(l + ' ' + x).width > mx) { L.push(l); l = x; } else l = l ? l + ' ' + x : x; } L.push(l); return L; };
const W = st.world, sky = W.sky;
export function draw(t) {
  const s = cut.shots.find((s, i) => t < s.start + s.dur || i === cut.shots.length - 1), u = t - s.start, k = cl(u / s.dur), tt = s.a + u * (s.speed || 1), x = smoothX(s.tk, tt, s.smooth ?? .5);
  st.view.show(pose(s.tk, tt), t); const wd = s.wind ? s.wind(k) : 0; W.blow(t, wd);
  const c = s.cam({ x, L: P.L, H: P.H }, ease(k), k); st.cam.fov = c.fov || 36; st.cam.aspect = w / h; st.cam.updateProjectionMatrix(); st.look(c.p, c.t); st.draw();
  g.drawImage(st.rd.domElement, 0, 0, w, h);
  const U = Math.min(w, h) / 1080, vert = h > w, mx = (vert ? 70 : 96) * U;
  if (s.grade) { g.fillStyle = s.grade; g.fillRect(0, 0, w, h); }
  // shade under the words
  const say = typeof s.say === 'function' ? s.say(tt, s.tk) : s.say;
  if (say || s.big) { const gr = g.createLinearGradient(0, h * (vert ? .52 : .6), 0, h); gr.addColorStop(0, 'rgba(22,16,38,0)'); gr.addColorStop(1, `rgba(22,16,38,${s.big ? .55 : .74})`); g.fillStyle = gr; g.fillRect(0, h * (vert ? .52 : .6), w, h); }
  const fade = cl(u / .35) * cl((s.dur - u) / .3); g.textBaseline = 'alphabetic'; g.shadowColor = 'rgba(20,10,30,.65)'; g.shadowBlur = 14 * U;
  if (say) { g.fillStyle = `rgba(255,246,232,${fade})`; g.font = `600 ${(vert ? 58 : 48) * U}px Head`; const L = wrap(say, w - mx * (vert ? 2 : 2.4)); L.forEach((l, i) => g.fillText(l, mx, vert ? h * .70 + i * 72 * U : h - 84 * U - (L.length - 1 - i) * 60 * U)); }
  if (s.tag) { const tg = g.createLinearGradient(0, 0, 0, h * (vert ? .22 : .26)); tg.addColorStop(0, `rgba(22,16,38,${.6 * fade})`); tg.addColorStop(1, 'rgba(22,16,38,0)'); g.save(); g.shadowBlur = 0; g.fillStyle = tg; g.fillRect(0, 0, w, h * (vert ? .22 : .26)); g.restore(); const tag = typeof s.tag === 'function' ? s.tag(tt, s.tk) : s.tag; g.font = `700 ${(vert ? 50 : 44) * U}px Head`; g.fillStyle = `rgba(255,196,110,${fade})`; g.fillText(tag, mx, (vert ? 250 : 104) * U); if (s.tag2) { g.font = `500 ${(vert ? 34 : 30) * U}px Head`; g.fillStyle = `rgba(255,236,214,${fade})`; g.fillText(s.tag2, mx, (vert ? 300 : 148) * U); } }
  if (s.meter) meter(meterAt(s.tk, tt), fade, U, vert);
  if (s.big) { const X = s.bigLeft ? mx + 8 * U : w / 2; g.textAlign = s.bigLeft ? 'left' : 'center'; const a = cl(u / .8) * (s.hold ? 1 : cl((s.dur - u) / .5)); g.fillStyle = `rgba(255,246,232,${a})`; g.font = `800 ${(vert ? 200 : 210) * U}px Head`; g.letterSpacing = `${18 * U}px`; g.fillText(s.big, X + (s.bigLeft ? 0 : 9 * U), h * (s.bigY || .5)); g.letterSpacing = '0px';
    if (s.sub) { g.font = `500 ${(vert ? 48 : 44) * U}px Head`; wrap(s.sub, s.bigLeft ? w * .5 : w * .84).forEach((l, i) => g.fillText(l, X, h * (s.bigY || .5) + (84 + i * 60) * U)); }
    if (s.sub2) { g.font = `400 ${(vert ? 34 : 30) * U}px Head`; g.fillStyle = `rgba(255,214,160,${a})`; wrap(s.sub2, s.bigLeft ? w * .5 : w * .84).forEach((l, i) => g.fillText(l, X, h * (s.bigY || .5) + (160 + i * 44) * U)); } g.textAlign = 'left'; }
  g.shadowBlur = 0; if (!s.big) { g.font = `500 ${22 * U}px Head`; g.fillStyle = 'rgba(255,236,214,.55)'; g.textAlign = 'right'; g.fillText('Simulation (MuJoCo). Not a real robot.', w - 30 * U, h - 26 * U); g.textAlign = 'left'; }
  const n = cl(1 - t / .8) + cl((t - total + .9) / .9); if (n > 0) { g.fillStyle = `rgba(16,12,28,${cl(n)})`; g.fillRect(0, 0, w, h); } if (s.dip && u < .3) { g.fillStyle = `rgba(16,12,28,${1 - u / .3})`; g.fillRect(0, 0, w, h); }
}
// the output meter, drawn like the one on the web page
function meter(m, a, U, vert) { if (!m) return; const [, out, on, gone, along] = m, N = 300, bw = (vert ? 520 : 430) * U, bh = (vert ? 250 : 210) * U, x0 = vert ? (w - bw) / 2 : w - bw - 40 * U, y0 = vert ? 340 * U : 40 * U;
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(24,20,44,.66)'; g.strokeStyle = 'rgba(240,170,80,.45)'; g.lineWidth = 2 * U; g.beginPath(); g.roundRect(x0, y0, bw, bh, 10 * U); g.fill(); g.stroke();
  const p = 22 * U; g.fillStyle = '#f3c58a'; g.font = `600 ${20 * U}px Head`; g.letterSpacing = `${2 * U}px`; g.fillText('PANEL OUTPUT, ESTIMATED', x0 + p, y0 + p + 14 * U); g.letterSpacing = '0px';
  g.fillStyle = '#fff3e0'; g.font = `${76 * U}px Mono`; g.fillText(Math.round(out) + '', x0 + p, y0 + p + 92 * U); const tw = g.measureText(Math.round(out) + '').width; g.font = `${34 * U}px Mono`; g.fillStyle = '#f3c58a'; g.fillText('%', x0 + p + tw + 6 * U, y0 + p + 92 * U);
  g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(x0 + p, y0 + p + 110 * U, bw - 2 * p, 10 * U); const gr = g.createLinearGradient(x0 + p, 0, x0 + bw - p, 0); gr.addColorStop(0, '#f0a02a'); gr.addColorStop(1, '#ffd27a'); g.fillStyle = gr; g.fillRect(x0 + p, y0 + p + 110 * U, (bw - 2 * p) * out / 100, 10 * U);
  g.font = `500 ${21 * U}px Head`; g.fillStyle = '#ecd5b6'; const pc = v => Math.round(100 * v / N) + '%';
  g.fillText(`Over the edge ${pc(gone)}   Left ${pc(on)}   Next panel ${pc(along)}`, x0 + p, y0 + p + 152 * U); g.restore(); }
const post = async n => fetch('/' + n, { method: 'POST', body: await new Promise(r => out.toBlob(r, 'image/jpeg', .93)) });
const only = q.get('only'), job = +q.get('job') || 0, of = +q.get('of') || 1, N = Math.round(total * FPS); console.log('total', total.toFixed(2), 's', N, 'frames');
if (only) { let i = 0; for (const t of only.split(',')) { draw(+t); await post(`o${i++}.jpg`); } } else for (let i = (+q.get('lo') || 0) + job; i < Math.min(N, +q.get('hi') || N); i += of) { draw((i + .5) / FPS); await post(`${cut.name}_${String(i).padStart(5, '0')}.jpg`); }
await fetch('/done-' + (q.get('id') || 'x'), { method: 'POST', body: 'ok' }); document.title = 'done';
