// Shot lists. cam(r, e, k): r.x = the robot's smoothed place along the row, e = eased 0..1 through the shot. Physics frame, z up.
// Every number in a caption is read from the take it is shown over (see the meter rows that record.mjs writes).
const L = (a, b, k) => a + (b - a) * k, V = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const last = tk => tk.meter[tk.meter.length - 1], first = tk => tk.meter[0], pc = v => Math.round(v / 3) + '%';
const follow = (dx, dy, dz, tx, ty, tz, fov, dx2 = dx, dy2 = dy, dz2 = dz) => (r, e) => ({ p: [r.x + L(dx, dx2, e), L(dy, dy2, e), L(dz, dz2, e)], t: [r.x + tx, ty, tz], fov });
const fixed = (p0, p1, t0, t1, fov, fov1 = fov) => (r, e) => ({ p: V(p0, p1, e), t: V(t0, t1, e), fov: L(fov, fov1, e) });
const hero = fixed([4.3, -2.7, 1.55], [3.5, -2.2, 1.3], [.2, .6, .95], [.35, .55, .9], 44);
const genName = (t, tk) => `Generation ${tk.gen}`;
export const cuts = {
  main: { name: 'main', w: 1920, h: 1080, shots: [
    { take: 'g0', from: .3, speed: .05, dur: 6, cam: hero, big: 'DHOOL', sub: 'A robot that sweeps sand off solar panels', bigY: .42 },
    { take: 'g0', from: .6, speed: .05, dur: 6, cam: fixed([9, -9, 4.6], [6.5, -7.5, 3.6], [-6, 12, 0], [-8, 12, .4], 52), say: 'The Thar desert in Rajasthan has some of the largest solar parks in the world.', dip: 1 },
    { take: 'g0', from: 1, speed: .05, dur: 5.5, cam: fixed([1.35, -.5, 1.12], [1.15, -.38, 1.04], [.72, .5, .8], [.7, .52, .8], 40), say: 'Sand settles on the glass and blocks the sunlight.', meter: 1, dip: 1 },
    { take: 'g0', from: 1.5, speed: .05, dur: 5.5, cam: fixed([-3.4, -2.2, 1.35], [-3.0, -2.0, 1.25], [1.2, .5, .75], [1.3, .5, .78], 40), say: 'Panels are often washed with water. In the desert, water is scarce.', dip: 1 },
    { take: 'best', from: 'run+0.2', dur: 6, cam: follow(.75, -.8, 1.08, -.02, .42, .74, 44, .55, -.7, 1.0), say: 'DHOOL cleans dry. It rides two rails along the row and turns a brush over the glass.', dip: 1 },
    { take: 'best', from: 'drive+2.5', dur: 5, cam: fixed([2.9, -1.9, 1.35], [2.7, -2.0, 1.4], [.6, .5, .75], [.7, .5, .75], 40), say: 'This is a simulation. Each of the 300 loose bodies on the glass is a pinch of sand.' },
    { take: 'g0', from: 'drive+0.5', dur: 8, cam: fixed([2.6, -1.6, 1.4], [2.5, -1.75, 1.45], [.65, .45, .74], [.75, .45, .74], 40), tag: 'Generation 0', tag2: 'The starting guess: brush straight, not turning', say: 'It shoves the sand around. Some falls off. Most is left in streaks, and in a line along the low edge.', meter: 1, dip: 1 },
    { take: 'g0', from: 'done+0.5', dur: 4.5, cam: fixed([.9, -.55, .95], [.8, -.5, .92], [.75, .2, .66], [.7, .2, .66], 42), tag: 'Generation 0', say: (t, tk) => `In the end, ${pc(last(tk)[3])} of the sand went over the edge. ${pc(last(tk)[4])} landed on the next panel.`, meter: 1 },
    { take: 'gm', from: 'drive+0.3', dur: 6, cam: follow(1.1, -1.25, 1.3, .1, .45, .72, 44), tag: genName, tag2: 'Evolution: twelve tries per generation, keep the best, repeat', say: 'One generation later it spins the brush and angles it. Most of the sand now flies over the low edge.', meter: 1, dip: 1 },
    { take: 'best', from: 'drive+0.2', dur: 8, cam: fixed([2.7, -1.75, 1.42], [2.55, -1.85, 1.45], [.6, .45, .74], [.75, .45, .74], 40), tag: genName, tag2: 'The last generation', say: 'After that the score barely moves. On new sand the last generation finishes in 13.4 seconds instead of 15.6, but spends more on the brush.', meter: 1, dip: 1 },
    { take: 'best', from: 'drive#2+0.4', speed: .3, dur: 6, smooth: 1.2, cam: follow(-.62, -.34, .86, .05, .32, .7, 48, -.5, -.3, .84), say: 'Six rows of bristles throw the sand off. (Slowed down.)', dip: 1 },
    { take: 'best', from: 'drive#2+0.5', dur: 7, cam: fixed([2.4, -2.3, 1.6], [2.6, -2.2, 1.5], [.7, .5, .75], [.7, .5, .75], 40), say: (t, tk) => `Estimated output, in this simple model: ${Math.round(first(tk)[1])}% before, ${Math.round(last(tk)[1])}% after.`, meter: 1, dip: 1 },
    { take: 'gust', from: 'gust-1.2', dur: 8, wind: k => Math.max(0, 1 - Math.abs(k - .25) * 3), cam: fixed([3.1, -2.4, 1.6], [2.9, -2.3, 1.55], [.7, .6, .8], [.7, .55, .78], 42), say: 'The wind brings sand back. So it sweeps again.', meter: 1, dip: 1 },
    { take: 'best', from: 'done+1', speed: .15, dur: 6, cam: fixed([4.0, -2.4, 1.45], [3.6, -2.3, 1.35], [.1, .6, .9], [.2, .6, .9], 44), say: (t, tk) => `One clean takes ${last(tk)[6]} seconds and ${last(tk)[5]} joules of motor work. Seven numbers run it, and nobody picked them.`, dip: 1 },
    { take: 'best', from: 'done+2', speed: .03, dur: 6.5, cam: fixed([3.9, -2.5, 1.5], [3.4, -2.2, 1.3], [.2, .6, .95], [.3, .55, .9], 44), big: 'DHOOL', sub: 'Live physics. Try it in your browser.', sub2: 'A simulation, not a built robot. By Rudraksh Mehta. Made with Claude, MuJoCo and three.js.', bigY: .42, hold: 1, dip: 1 },
  ] },
  short: { name: 'short', w: 1080, h: 1920, shots: [
    { take: 'best', from: 'drive+3', dur: 4.5, cam: follow(.9, -1.3, 1.5, .0, .45, .72, 62), say: 'This simulated robot learned to sweep sand off solar panels, without water.', meter: 1 },
    { take: 'g0', from: 1, speed: .05, dur: 5, cam: fixed([1.25, -.7, 1.25], [1.1, -.6, 1.15], [.75, .5, .8], [.72, .5, .8], 58), say: 'In the Thar desert, sand covers solar panels. Washing them takes scarce water.', dip: 1 },
    { take: 'best', from: 'run+0.2', dur: 5, cam: follow(.9, -1.1, 1.3, -.02, .42, .74, 62), say: 'DHOOL sweeps it off dry. It is a simulation: every pinch of sand is a loose body.', dip: 1 },
    { take: 'g0', from: 'drive+1', dur: 7, cam: follow(1.05, -1.75, 1.6, -.1, .45, .72, 58, .95, -1.8, 1.65), tag: 'Generation 0', say: 'The starting guess shoves the sand around and leaves most of it behind.', meter: 1, dip: 1 },
    { take: 'best', from: 'drive+0.2', dur: 8, cam: follow(1.05, -1.75, 1.6, -.1, .45, .72, 58, .95, -1.8, 1.65), tag: genName, say: 'After evolution it angles the brush and spins it fast. The sand flies off.', meter: 1, dip: 1 },
    { take: 'best', from: 'drive#2+0.4', speed: .3, dur: 5, smooth: 1.2, cam: follow(-.7, -.5, .95, .05, .32, .7, 64), say: 'Six rows of bristles. (Slowed down.)', dip: 1 },
    { take: 'best', from: 'drive#2+0.5', dur: 6, cam: fixed([2.6, -2.9, 1.9], [2.6, -2.8, 1.85], [.8, .5, .75], [.8, .5, .75], 60), say: (t, tk) => `Estimated output: ${Math.round(first(tk)[1])}% before, ${Math.round(last(tk)[1])}% after.`, meter: 1, dip: 1 },
    { take: 'best', from: 'done+2', speed: .03, dur: 6, cam: fixed([4.6, -3.4, 1.8], [4.2, -3.1, 1.6], [.4, .6, .95], [.45, .55, .9], 58), big: 'DHOOL', sub: 'Live physics. Try it in your browser.', sub2: 'A simulation by Rudraksh Mehta.', bigY: .4, hold: 1, dip: 1 },
  ] },
  cover: { name: 'cover', w: 1920, h: 1080, shots: [
    { take: 'best', from: 'drive+3', speed: .01, dur: 4, smooth: .05, cam: r => ({ p: [r.x + 1.3, -1.45, 1.2], t: [r.x - 1.4, -.05, .86], fov: 54 }), big: 'DHOOL', sub: 'A robot that sweeps sand off solar panels, without water', bigY: .2, bigLeft: 1 },
    { take: 'best', from: 'drive+3', speed: .01, dur: 4, smooth: .05, cam: r => ({ p: [r.x + 1.6, -1.7, 1.3], t: [r.x - 1.2, 0, .84], fov: 52 }), big: 'DHOOL', sub: 'A robot that sweeps sand off solar panels, without water', bigY: .2, bigLeft: 1 },
  ] },
};
