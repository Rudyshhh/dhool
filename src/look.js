// Materials and textures, all made by formula or drawn on a canvas: sand, glass cells, dusty glass, paint.
import * as T from 'three';
const NOISE = `
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*n3(p)+.25*n3(p*2.03+7.)+.125*n3(p*4.1+3.)+.0625*n3(p*8.3+1.);}`;
const worldPos = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>', `#include <project_vertex>
  vec4 wp_=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  wp_=instanceMatrix*wp_;
  #endif
  vWp=(modelMatrix*wp_).xyz;`); };

// Sand: two colours mixed by noise, wind ripples in the normal, sparkle of quartz. World space here is three.js (y up).
export function sand({ color = 0xdcaa6c, dark = 0xa66f3e, ripple = 1, scale = 1, rough = .95 } = {}) {
  const m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: rough });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uA: { value: new T.Color(color) }, uB: { value: new T.Color(dark) }, uR: { value: ripple }, uS: { value: scale } });
    worldPos(s);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;uniform vec3 uA,uB;uniform float uR,uS;' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 q=vWp*uS; float n=fbm(q*.35), m=fbm(q*2.7+4.), fine=n3(q*60.);
        vec3 c=mix(uB,uA,clamp(n*1.25-.1+m*.25,0.,1.)); c*=.86+.24*fine*fine;
        diffuseColor.rgb*=c;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {float far_=1./(1.+length(vViewPosition)*.25); vec2 p=vWp.xz*uS; float w=fbm(vec3(p*.6,1.))*6.;
         float hh=uR*(.004*sin(p.x*9.+p.y*3.+w)*far_+.002*fbm(vec3(p*14.,2.))*far_)+.03*fbm(vec3(p*.4,3.));
         vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1);
         vec3 g=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2); normal=normalize(abs(dt)*normal-g);}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance+=vec3(1.,.85,.6)*pow(n3(vWp*uS*90.),40.)*.6/(1.+length(vViewPosition)*.8);`);
  };
  return m;
}

const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const tex = (c, srgb = true) => { const t = new T.CanvasTexture(c); t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; };

// One panel: 10 x 6 monocrystalline cells with silver busbars, on a white backsheet. dust: 0..1 film of sand on top.
export function cellMaps({ cols = 10, rows = 6, px = 168, dust = 0, seed = 3 } = {}) {
  const W = cols * px, H = rows * px, [c, g] = cv(W, H), [cr, r] = cv(W, H), R = rnd(seed), gap = px * .03, cut = px * .12;
  g.fillStyle = '#d9dde1'; g.fillRect(0, 0, W, H); r.fillStyle = '#6a6a6a'; r.fillRect(0, 0, W, H);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const x = i * px + gap, y = j * px + gap, s = px - 2 * gap;
    const path = G => { G.beginPath(); G.moveTo(x + cut, y); G.lineTo(x + s - cut, y); G.lineTo(x + s, y + cut); G.lineTo(x + s, y + s - cut); G.lineTo(x + s - cut, y + s); G.lineTo(x + cut, y + s); G.lineTo(x, y + s - cut); G.lineTo(x, y + cut); G.closePath(); };
    const k = g.createLinearGradient(x, y, x + s, y + s), t = R() * .06; k.addColorStop(0, `rgb(${18 + t * 90},${26 + t * 80},${52 + t * 90})`); k.addColorStop(1, `rgb(${10 + t * 60},${16 + t * 60},${36 + t * 70})`);
    path(g); g.fillStyle = k; g.fill(); path(r); r.fillStyle = '#262626'; r.fill();
    g.strokeStyle = 'rgba(70,90,130,.35)'; g.lineWidth = 1; for (let f = 1; f < 34; f++) { const yy = y + f * s / 34; g.beginPath(); g.moveTo(x + 2, yy); g.lineTo(x + s - 2, yy); g.stroke(); }
    for (let b = 1; b <= 4; b++) { const xx = x + b * s / 5; g.fillStyle = '#c5cad0'; g.fillRect(xx - px * .006, y, px * .012, s); r.fillStyle = '#505050'; r.fillRect(xx - px * .006, y, px * .012, s); }
  }
  for (let i = 0; i < cols - 1; i++) { g.fillStyle = 'rgba(190,196,204,.9)'; for (const yy of [.2, .5, .8]) g.fillRect((i + 1) * px - gap, yy * H, gap * 2, px * .03); }
  if (dust > 0) { // fine sand: soft blotches, heavier towards the low edge (the bottom of the texture)
    for (let n = 0; n < 2600 * dust; n++) { const x = R() * W, y = Math.pow(R(), .6) * H, a = (.05 + .1 * R()) * dust, rr = 4 + R() * 26;
      const k = g.createRadialGradient(x, y, 0, x, y, rr); k.addColorStop(0, `rgba(200,160,110,${a})`); k.addColorStop(1, 'rgba(200,160,110,0)'); g.fillStyle = k; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      r.fillStyle = `rgba(230,230,230,${a * .8})`; r.fillRect(x - rr * .7, y - rr * .7, rr * 1.4, rr * 1.4); }
    const k = g.createLinearGradient(0, H * .82, 0, H); k.addColorStop(0, 'rgba(196,150,96,0)'); k.addColorStop(1, `rgba(196,150,96,${.7 * dust})`); g.fillStyle = k; g.fillRect(0, H * .82, W, H * .18);
  }
  return { map: tex(c), roughnessMap: tex(cr, false) };
}
export function glass(o = {}) {
  const m = cellMaps(o);
  return new T.MeshPhysicalMaterial({ ...m, roughness: 1, metalness: 0, clearcoat: 1, clearcoatRoughness: o.dust ? .22 : .04, envMapIntensity: 1.1, specularIntensity: .6 });
}
export const paint = (color, rough = .5, metal = 0, o = {}) => new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...o });
export const alu = () => new T.MeshStandardMaterial({ color: 0xb9bec4, roughness: .32, metalness: .9 });
export const steel = () => new T.MeshStandardMaterial({ color: 0x8e9398, roughness: .55, metalness: .75 });

// a soft round sprite for dust in the air and the glow of lights
export function dot() { const [c, g] = cv(64, 64), k = g.createRadialGradient(32, 32, 0, 32, 32, 32); k.addColorStop(0, 'rgba(255,255,255,1)'); k.addColorStop(.4, 'rgba(255,255,255,.5)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, 64, 64); return tex(c); }

// a soft blot of fine dust: falls off from the middle, broken up by specks
export function dustBlot() { const S = 128, [c, g] = cv(S, S), R = rnd(17), im = g.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const dx = (x - S / 2) / (S / 2), dy = (y - S / 2) / (S / 2), r = Math.hypot(dx, dy), a = Math.max(0, 1 - r) ** 1.4 * (.45 + .55 * R()) * (1 + .25 * Math.sin(Math.atan2(dy, dx) * 5 + r * 9)), k = (y * S + x) * 4;
    im.data[k] = 255; im.data[k + 1] = 255; im.data[k + 2] = 255; im.data[k + 3] = Math.min(255, a * 300); }
  g.putImageData(im, 0, 0); return tex(c); }
// lettering for the robot's side
export function label(text, { w = 512, h = 128, fg = '#1d2333', bg = null, font = '700 92px Head, Arial, sans-serif' } = {}) {
  const [c, g] = cv(w, h); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } g.fillStyle = fg; g.font = font; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(text, w / 2, h / 2 + 4); return tex(c);
}
