# python score.py main  -> out/main.wav. All synthesised: warm pads, a bowed lead, khartal clicks, a frame drum,
# and the sounds of the robot itself (brush hiss, drive hum, sand pattering off the edge, the wind), placed from the takes.
import json, sys, numpy as np, wave
SR = 48000; name = sys.argv[1]; tl = json.load(open(f'out/{name}.tl.json')); TOT = tl['total']; N = int((TOT + .05) * SR)
L = np.zeros(N + SR * 6); R = np.zeros_like(L); rng = np.random.default_rng(7)
def put(x, t, g=1., pan=0.):
    i = int(t * SR)
    if i < 0 or i >= N: return
    n = min(len(x), len(L) - i); L[i:i+n] += x[:n] * g * np.sqrt(.5 * (1 - pan)); R[i:i+n] += x[:n] * g * np.sqrt(.5 * (1 + pan))
def lp(x, a):              # one-pole low-pass
    y = np.empty_like(x); s = 0.
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def lpf(x, fc):            # zero-phase low-pass in the frequency domain (fast)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / (1 + (f / fc) ** 4), len(x))
def env(n, a, r):
    e = np.ones(n); ka = int(a * SR); kr = int(r * SR); e[:ka] = np.linspace(0, 1, ka) if ka else 1; e[-kr:] *= np.linspace(1, 0, kr) if kr else 1; return e
def saw(f, d, det=0.):
    t = np.arange(int(SR * d)) / SR; ph = (f * (1 + det) * t) % 1; return 2 * ph - 1
def pad(fs, d):            # three slightly detuned saws per note, softened
    n = int(SR * d); x = np.zeros(n)
    for f in fs:
        for dt in (-.004, 0, .005): x += saw(f, d, dt)[:n]
    return lpf(x / (3 * len(fs)), 900) * env(n, 1.6, 1.8)
def bow(f, d):             # a bowed string, roughly: saw with slow vibrato, band-limited
    t = np.arange(int(SR * d)) / SR; vib = 1 + .006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / .4)
    ph = np.cumsum(f * vib / SR) % 1; x = (2 * ph - 1) + .3 * np.sin(2 * np.pi * ph * 2)
    return lpf(x, 2000) * env(len(t), .18, .35) * .5
def click(s=1.):           # khartal: two wooden clacks
    t = np.arange(int(SR * .06)) / SR; x = rng.normal(size=len(t)) * np.exp(-t * 160); return s * (np.diff(x, prepend=0) * .7 + np.sin(2 * np.pi * 2300 * t) * np.exp(-t * 120) * .3)
def drum(f=62, d=.6, s=1.):
    t = np.arange(int(SR * d)) / SR; return s * (np.sin(2 * np.pi * (f * t + f * .5 * (1 - np.exp(-t * 20)) / 20 * 3)) * np.exp(-t * 6) + .12 * rng.normal(size=len(t)) * np.exp(-t * 90))
def bell(f=880, d=3.):
    t = np.arange(int(SR * d)) / SR; return sum(np.sin(2 * np.pi * f * m * t) * np.exp(-t * (1.4 + i * 1.2)) / (i + 1) for i, m in enumerate([1, 2.01, 2.76, 4.07]))
A = 110.; bpm = 84; beat = 60 / bpm; bar = beat * 4
# chord loop in A dorian: Am7, G, Fmaj7/A-ish, Em7
chords = [[A, A * 1.5, A * 2 * 1.189, A * 2 * 1.498], [A * .891, A * 1.336, A * 1.782, A * 2.245], [A * .794 * 2 / 2, A * 1.19, A * 1.498, A * 2.0], [A * 1.335 / 2, A * 1.0, A * 1.335, A * 1.782]]
shots = tl['shots']; gens = [s for s in shots if s['tag']]; g0 = gens[0]['start'] if gens else TOT * .35; g1 = gens[-1]['start'] + gens[-1]['dur'] if gens else TOT * .7
endc = [s for s in shots if s['big']]; endt = endc[-1]['start'] if len(endc) > 1 else TOT - 6
t = 0.; k = 0
while t < TOT - 1:
    d = min(bar * 2, TOT - t + 2.5); put(pad(chords[k % 4], d + 1.2), t, .26, .15 * np.sin(k)); t += bar * 2; k += 1
# lead, from the generations on: a slow tune in A dorian, louder once the robot gets good
sc = [0, 2, 3, 5, 7, 9, 10]; note = lambda d: 220 * 2 ** ((sc[d % 7] + 12 * (d // 7)) / 12)
tune = [4, None, 3, 2, 0, None, 2, 3, 4, 6, 5, None, 4, 3, 2, None, 0, 2, 3, None, 4, 3, 1, 0]
t = g0 + .2; i = 0
while t < endt - 1:
    d = tune[i % len(tune)]
    if d is not None: put(bow(note(d), beat * 1.9), t, .11 if t < g1 else .15, -.2)
    t += beat * 2; i += 1
# rhythm: khartal from the robot's first appearance, frame drum from the generations
first = next((s['start'] for s in shots if s['take'] != shots[0]['take']), TOT * .25)
nb = int(TOT / (beat / 2))
for j in range(nb):
    tt = j * beat / 2 + rng.normal() * .003
    if tt < first or tt > endt + 1: continue
    if j % 2 == 0 or j % 8 in (3, 7): put(click(), tt, .05 if j % 4 else .08, .35)
    if tt > g0 and j % 8 == 0: put(drum(), tt, .32)
    if tt > g1 and j % 8 == 5: put(drum(80, .35), tt, .16)
# the robot: brush hiss follows the spin, drive hum follows the speed, sand patters as it goes over the edge
rows = tl['rows']; noise = rng.normal(size=N + SR); hiss = lpf(noise - lpf(noise, 1800), 6000); hum = np.zeros(N + SR)
lev = np.zeros(N + SR); spd = np.zeros(N + SR)
for a, b in zip(rows, rows[1:]):
    i0, i1 = int(a[0] * SR), int(b[0] * SR)
    if i1 <= i0 or b[0] - a[0] > .5: continue
    lev[i0:i1] = np.linspace(min(1, a[1] / 30), min(1, b[1] / 30), i1 - i0); spd[i0:i1] = np.linspace(a[2], b[2], i1 - i0)
    if b[3] > a[3]:
        for q in range(min(8, b[3] - a[3])): put(click(.5) * np.hanning(len(click())), a[0] + rng.uniform(0, .07) + .02, .05, rng.uniform(-.5, .5))
lev = lpf(lev, 8); spd = lpf(spd, 6); ph = np.cumsum((45 + spd * 260) / SR); hum = (np.sin(2 * np.pi * ph) + .4 * np.sin(4 * np.pi * ph)) * np.minimum(1, spd * 6)
L[:N] += (hiss[:N] * lev[:N] * .05 + hum[:N] * .03); R[:N] += (hiss[:N] * lev[:N] * .05 + hum[:N] * .03)
for tt, e in tl['marks']:
    if e == 'gust': n = int(SR * 3.4); x = lpf(rng.normal(size=n), 700) * np.sin(np.pi * np.arange(n) / n) ** 2; put(x, tt - .9, .9, -.4)
for s in shots:
    if s['big']: put(bell(880, 3.5), s['start'] + .5, .06); put(bell(1318.5, 3.), s['start'] + .9, .035, .3)
def verb(x, seed):
    r = np.random.default_rng(seed); n = int(SR * 2.4); ir = r.normal(size=n) * np.exp(-np.arange(n) / SR * 2.6); m = len(x) + n; f = np.fft.rfft(x, m) * np.fft.rfft(ir, m); return np.fft.irfft(f, m)[:len(x)] * .02
A_, B_ = L + verb(L, 1), R + verb(R, 2); rms = np.sqrt(np.mean(np.concatenate([A_[:N], B_[:N]]) ** 2)); A_, B_ = np.tanh(A_ / rms * .14) * .95, np.tanh(B_ / rms * .14) * .95
y = np.stack([A_, B_], 1)[:N]; n = int(SR * 1.2); y[-n:] *= np.linspace(1, 0, n)[:, None]; n = int(SR * .6); y[:n] *= np.linspace(0, 1, n)[:, None]
w = wave.open(f'out/{name}.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes()); w.close(); print('wrote', name, round(len(y) / SR, 1), 's')
