/* The day, as numbers. Every stop is a moment of the flight; everything that has a colour reads from here. */
import * as THREE from 'three';
const L = s => { const c = new THREE.Color(s); return [c.r, c.g, c.b]; };
/* p, zenith, middle, horizon, sun colour, sun strength, sun elevation, sun azimuth (0 = ahead of the nose, + = right), stars, ambient, exposure */
export const DAY = [
  [0, '#0a1530', '#16264c', '#5a4a58', '#ff9a4a', 1.1, 1.2, 200, .55, .55, 1.2],
  [.12, '#0c1a3a', '#20345f', '#80605c', '#ff9a4a', 1.5, 2.2, 198, .35, .6, 1.12],
  [.24, '#163059', '#3b5688', '#b98768', '#ffa35c', 2.2, 5, 190, .05, .8, 1.05],
  [.33, '#1c4583', '#5580b8', '#eebf92', '#ffc58a', 3.4, 11, 38, 0, 1, 1],
  [.45, '#1f58a6', '#5d95d0', '#cfe0ee', '#fff0d8', 4.2, 32, 30, 0, 1.15, .94],
  [.58, '#1f4f98', '#5f8cc4', '#e8d3b8', '#ffe0b0', 3.9, 21, 44, 0, 1.05, .96],
  [.68, '#23407e', '#6d74a4', '#f3a873', '#ffb066', 3.3, 8, 40, 0, .85, 1],
  [.75, '#141f4a', '#46406f', '#e2784f', '#ff8a45', 2.2, 2.6, 36, .22, .6, 1.12],
  [.777, '#0d1738', '#30305e', '#a65c4c', '#ff8048', .75, 1.2, 35, .5, .6, 1.2],
  [.80, '#070d24', '#18214a', '#6a4052', '#ff7a40', .28, .4, 34, .7, .55, 1.3],
  [.86, '#050a1e', '#0c1638', '#222a4e', '#9fb4e6', .34, 34, -40, 1, .34, 1.4],
  [1, '#040815', '#0a122c', '#1d2444', '#9fb4e6', .3, 36, -44, 1, .32, 1.45],
].map(r => ({ p: r[0], z: L(r[1]), m: L(r[2]), h: L(r[3]), s: L(r[4]), i: r[5], e: r[6], a: r[7], st: r[8], am: r[9], x: r[10] }));
const mix = (a, b, t) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t;
export function dayAt(p) { let i = 0; while (i < DAY.length - 2 && p > DAY[i + 1].p) i++; const a = DAY[i], b = DAY[i + 1]; let t = Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))); t = t * t * (3 - 2 * t); const o = {}; for (const k in a) o[k] = mix(a[k], b[k], t); return o; }
export const SKY = /* glsl */`
uniform vec3 uZen,uMid,uHor,uSunC,uSun; uniform float uStars,uSunI;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 skyc(vec3 d,float full){
  float h=d.y,s=max(dot(d,uSun),0.),az=dot(normalize(d.xz+1e-5),normalize(uSun.xz+1e-5))*.5+.5;
  vec3 hor=mix(mix(uHor,uMid,.55),uHor,smoothstep(.15,1.,az));
  vec3 c=mix(hor,uMid,smoothstep(-.01,.2,h)); c=mix(c,uZen,smoothstep(.1,.72,h));
  c=mix(c,hor*.55+uMid*.12,smoothstep(0.,-.25,h));
  float low=exp(-abs(h)*5.);
  c+=uSunC*min(uSunI,3.)*(pow(s,5.)*.10*low+pow(s,48.)*.16+pow(s,420.)*.5);
  if(full>.5){ c+=uSunC*uSunI*smoothstep(.99985,.99994,s)*14.;
    if(uStars>.01&&h>-.02){vec3 q=d*210.;vec3 f=floor(q);float r=h31(f);vec3 o=vec3(h31(f+7.),h31(f+13.),h31(f+29.))*.6+.2;float m=smoothstep(.22,0.,length(q-f-o));c+=vec3(.85,.92,1.)*m*step(.982,r)*(.35+2.6*pow(h31(f+3.),6.))*uStars*smoothstep(-.02,.25,h);}}
  return c; }`;
