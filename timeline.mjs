// node timeline.mjs main -> out/main.tl.json : shots, and what the robot and the sand do at every moment of the film (for the sound)
import fs from 'node:fs'; import { cuts } from './src/cuts.js'; const c = cuts[process.argv[2] || 'main']; let acc = 0; const o = { name: c.name, shots: [], rows: [], marks: [] };
for (const s of c.shots) { const m = JSON.parse(fs.readFileSync(`takes/${s.take}.json`)), at = v => { if (typeof v === 'number') return v; const [, n, k, d] = v.match(/^([a-zA-Z]+)(?:#(\d))?([+-][\d.]+)?$/), e = m.events.filter(x => x[1] === n)[+(k || 1) - 1]; if (!e) throw Error(s.take + ' has no ' + v); return e[0] + +(d || 0); }, a = at(s.from), sp = s.speed || 1;
  o.shots.push({ start: acc, dur: s.dur, take: s.take, a, sp, big: s.big || '', tag: typeof s.tag === 'string' ? s.tag : s.tag ? 'gen' : '', wind: !!s.wind, slow: sp < .9 });
  for (const r of m.meter) if (r[0] >= a && r[0] <= a + s.dur * sp) o.rows.push([+(acc + (r[0] - a) / sp).toFixed(3), Math.abs(r[7]), Math.abs(r[8]), r[3], sp]);
  for (const e of m.events) if (e[0] > a && e[0] < a + s.dur * sp) o.marks.push([+(acc + (e[0] - a) / sp).toFixed(3), e[1]]); acc += s.dur; }
o.total = acc; fs.mkdirSync('out', { recursive: true }); fs.writeFileSync(`out/${c.name}.tl.json`, JSON.stringify(o)); console.log(c.name, acc.toFixed(1), 's', o.rows.length, 'rows', JSON.stringify(o.marks));
