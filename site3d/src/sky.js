/* The day, as numbers. Every stop is a moment of the flight; everything that has a colour reads from here. */
import * as THREE from 'three';
const L = s => { const c = new THREE.Color(s); return [c.r, c.g, c.b]; };
/* p, zenith, middle, horizon, sun colour, sun strength, sun elevation, sun azimuth (0 = ahead of the nose, + = right), stars, ambient, exposure */
export const DAY = [ // p, zenith, middle, band, horizon, sun colour, sun strength, elevation, azimuth, stars, ambient, exposure
  [0, '#10203c', '#33486a', '#7d7f90', '#d9a27c', '#ffb98a', 1.0, 1.6, 200, .32, .62, 1.16],
  [.12, '#14294b', '#3d5679', '#8f8f9c', '#e2ae86', '#ffbd8e', 1.35, 2.6, 198, .16, .7, 1.1],
  [.24, '#1d4478', '#5578a4', '#b3b0b6', '#f0c49c', '#ffc79a', 2.2, 6, 190, .02, .86, 1.03],
  [.33, '#1d4f98', '#5b8cc4', '#cdc6c6', '#f8d8b0', '#ffd2a4', 3.4, 12, 38, 0, 1, 1],
  [.45, '#1459b8', '#4c96e0', '#a6d0f2', '#dfeef8', '#fff0d8', 4.2, 32, 30, 0, 1.15, .94],
  [.58, '#1c55aa', '#5a94d8', '#c6d0e8', '#f6dcba', '#ffe0b0', 3.9, 21, 44, 0, 1.05, .96],
  [.68, '#274896', '#7a7abe', '#e6909e', '#ffb67c', '#ffb066', 3.3, 8, 40, 0, .86, 1],
  [.75, '#1b2668', '#5a4490', '#d45c82', '#ff8c4e', '#ff8a45', 2.2, 2.6, 36, .2, .62, 1.12],
  [.777, '#121c50', '#3a357a', '#a04878', '#de6e50', '#ff8048', .8, 1.2, 35, .5, .6, 1.2],
  [.80, '#0a1336', '#1f275e', '#503468', '#824a62', '#ff7a40', .28, .4, 34, .7, .55, 1.3],
  [.86, '#060d28', '#0e1b48', '#1b2756', '#2c3764', '#9fb4e6', .34, 20, -14, 1, .34, 1.4],
  [1, '#050a1e', '#0c1740', '#18234e', '#28325c', '#9fb4e6', .3, 21, -11, 1, .33, 1.45],
].map(r => ({ p: r[0], z: L(r[1]), m: L(r[2]), b: L(r[3]), h: L(r[4]), s: L(r[5]), i: r[6], e: r[7], a: r[8], st: r[9], am: r[10], x: r[11] }));
const mix = (a, b, t) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t;
export function dayAt(p) { let i = 0; while (i < DAY.length - 2 && p > DAY[i + 1].p) i++; const a = DAY[i], b = DAY[i + 1]; let t = Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))); t = t * t * (3 - 2 * t); const o = {}; for (const k in a) o[k] = mix(a[k], b[k], t); return o; }
export const SKY = /* glsl */`
uniform vec3 uZen,uMid,uBand,uHor,uSunC,uSun; uniform float uStars,uSunI;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 skyc(vec3 d,float full){
  float h=d.y,s=max(dot(d,uSun),0.),az=dot(normalize(d.xz+1e-5),normalize(uSun.xz+1e-5))*.5+.5;
  // towards the sun the horizon glows; on the other side the shadow of the earth lifts a cool pink band
  vec3 hor=mix(mix(uBand,uMid,.45),uHor,smoothstep(.1,1.,az)), band=mix(mix(uMid,uBand,.72),uBand,smoothstep(0.,.9,az));
  vec3 c=mix(hor,band,smoothstep(-.005,.085,h)); c=mix(c,uMid,smoothstep(.05,.27,h)); c=mix(c,uZen,smoothstep(.16,.8,h));
  c=mix(c,hor*.55+uMid*.12,smoothstep(0.,-.25,h));
  float low=exp(-abs(h)*5.);
  c+=uSunC*min(uSunI,3.)*(pow(s,5.)*.10*low+pow(s,48.)*.16+pow(s,420.)*.5);
  if(full>.5){ c+=uSunC*uSunI*smoothstep(.99985,.99994,s)*14.*(1.-smoothstep(.5,.8,uStars));
    if(uStars>.01&&h>-.02){vec3 q=d*210.;vec3 f=floor(q);float r=h31(f);vec3 o=vec3(h31(f+7.),h31(f+13.),h31(f+29.))*.6+.2;float m=smoothstep(.22,0.,length(q-f-o));c+=vec3(.85,.92,1.)*m*step(.982,r)*(.35+2.6*pow(h31(f+3.),6.))*uStars*smoothstep(-.02,.25,h);}}
  return c; }`;
