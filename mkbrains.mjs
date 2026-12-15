// node mkbrains.mjs -> web/data/brains.json : the generations the page offers, with their measured results (from out/test.json)
import fs from 'node:fs';
const b = JSON.parse(fs.readFileSync('brains/dhool.json')), t = JSON.parse(fs.readFileSync('out/test.json')), last = t[t.length - 1].g;
const note = r => r.g === 0 ? 'the starting guess, brush straight and not turning' : r.g === last ? 'the last one' : '';
const gens = t.map(r => ({ g: r.g, x: b.hist[r.g].x, name: `Generation ${r.g}`, note: (note(r) ? note(r) + ': ' : '') + `${Math.round(r.gone)}% of the sand over the edge on new sand`, gone: r.gone }));
const table = t.map(r => ({ name: `Generation ${r.g}`, gone: r.gone, left: r.left, along: r.along, E: r.E, T: r.T }));
fs.writeFileSync('web/data/brains.json', JSON.stringify({ gens, table, tests: 10 })); console.log(gens.map(g => g.name + ' ' + g.gone).join(', '));
