/* The Deskliner airliner. Everything is lofted in code: no model file to download.
   Metres. Nose at -z, right wing at +x. */
import * as THREE from 'three';

export const MARK = 'M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z';
const NAVY = '#143a6b', NAVY2 = '#2468b4', GOLD = '#f3a93a', WHITE = '#eef1f5';

/* stations along the fuselage: z, half width, half height, centre height */
const ST = [[-18.9, 0.001, 0.001, -0.56], [-18.86, 0.21, 0.195, -0.555], [-18.74, 0.42, 0.375, -0.545], [-18.45, 0.72, 0.625, -0.535], [-17.95, 1.05, 0.885, -0.515], [-17.45, 1.3, 1.08, -0.48], [-17.15, 1.42, 1.215, -0.425], [-16.7, 1.56, 1.42, -0.32], [-16.2, 1.69, 1.615, -0.215], [-15.6, 1.8, 1.79, -0.12], [-14.8, 1.89, 1.945, -0.045], [-13.8, 1.955, 2.04, -0.01], [-12.5, 1.975, 2.07, 0.0], [-10, 1.975, 2.07, 0], [7, 1.975, 2.07, 0], [9, 1.94, 1.98, .08], [11.5, 1.72, 1.7, .33], [14, 1.35, 1.32, .67], [16.2, .92, .92, 1.0], [17.8, .55, .57, 1.24], [18.6, .3, .32, 1.36], [18.9, .08, .1, 1.4]];
const lerp = (a, b, t) => a + (b - a) * t;
function curve(z, k) { // monotone-ish cubic through the stations
  let i = 0; while (i < ST.length - 2 && z > ST[i + 1][0]) i++;
  const a = ST[Math.max(0, i - 1)], b = ST[i], c = ST[i + 1], d = ST[Math.min(ST.length - 1, i + 2)], h = c[0] - b[0], t = Math.min(1, Math.max(0, (z - b[0]) / h));
  const s = (p, q) => q[0] === p[0] ? 0 : (q[k] - p[k]) / (q[0] - p[0]);
  const m = (l, r) => l * r <= 0 ? 0 : 2 * l * r / (l + r);
  const m1 = i ? m(s(a, b), s(b, c)) : s(b, c) * 1.6, m2 = i < ST.length - 2 ? m(s(b, c), s(c, d)) : s(b, c);
  const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * h * m1 + (-2 * t3 + 3 * t2) * c[k] + (t3 - t2) * h * m2;
}
const Z0 = -18.9, LEN = 37.8;

function grid(nu, nv, f) { // f(u,v) -> [x,y,z]
  const p = [], uv = [], ix = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { p.push(...f(i / nu, j / nv)); uv.push(i / nu, j / nv); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); g.userData = { nu, nv }; return g;
}
/* close the seam of a tube: the first and last column share their normals */
function seam(g, nu, nv) { const n = g.attributes.normal; for (let i = 0; i <= nu; i++) { const a = i * (nv + 1), b = a + nv, v = [0, 1, 2].map(k => n.array[a * 3 + k] + n.array[b * 3 + k]), l = Math.hypot(...v) || 1; for (const q of [a, b]) for (let k = 0; k < 3; k++) n.array[q * 3 + k] = v[k] / l; } return g; }

function fuselage() {
  const nu = 170, nv = 72;
  // more rings at the nose
  const z = u => u < .3 ? Z0 + 9 * Math.pow(u / .3, 1.9) : Z0 + 9 + (LEN - 9) * (u - .3) / .7;
  const g = grid(nu, nv, (u, v) => { const zz = z(u), a = v * Math.PI * 2, x = Math.sin(a), y = -Math.cos(a); return [x * curve(zz, 1), y * curve(zz, 2) + curve(zz, 3), zz]; });
  const uv = g.attributes.uv; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) uv.setX(i * (nv + 1) + j, (z(i / nu) - Z0) / LEN);
  // the rings run nose to tail, so turn the faces to look outwards
  const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals();
  return seam(g, nu, nv);
}

/* a lifting surface through sections: {p:[x,y,z leading edge], c:chord, t:thickness, a:cant (0 flat, 90 upright), w:twist} */
function wing(sec, ns = 14) {
  const prof = []; const N = 18; const th = x => 5 * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4), cam = x => .03 * Math.sin(Math.PI * Math.pow(x, .8));
  for (let i = 0; i <= N; i++) { const x = (1 + Math.cos(Math.PI * i / N)) / 2; prof.push([x, 1, th(x), cam(x)]); } for (let i = 1; i <= N; i++) { const x = (1 - Math.cos(Math.PI * i / N)) / 2; prof.push([x, -1, th(x), cam(x)]); }
  const S = sec.length - 1, nu = S * ns, nv = prof.length - 1;
  const at = u => { const f = u * S, i = Math.min(S - 1, Math.floor(f)), t = f - i, a = sec[i], b = sec[i + 1]; return { p: a.p.map((v, k) => lerp(v, b.p[k], t)), c: lerp(a.c, b.c, t), t: lerp(a.t, b.t, t), a: lerp(a.a || 0, b.a || 0, t), w: lerp(a.w || 0, b.w || 0, t) }; };
  const g = grid(nu, nv, (u, v) => { const s = at(u), q = prof[Math.round(v * nv)], n = (q[1] * q[2] * s.t + q[3] * (s.a > 45 ? 0 : 1)) * s.c - (q[0] - .3) * s.c * Math.sin((s.w || 0) * Math.PI / 180), A = s.a * Math.PI / 180; return [s.p[0] - Math.sin(A) * n, s.p[1] + Math.cos(A) * n, s.p[2] + q[0] * s.c]; });
  return seam(g, nu, nv);
}
const mirrorX = g => { const m = g.clone(); m.scale(-1, 1, 1); const ix = m.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } m.computeVertexNormals(); return m; };

/* ---- the livery, painted on a canvas: colour and the lit cabin windows ---- */
function livery() {
  const W = 4096, H = 2048, c = document.createElement('canvas'), e = document.createElement('canvas'); c.width = W; c.height = H; e.width = W / 2; e.height = H / 2; const rc = document.createElement('canvas'); rc.width = W / 2; rc.height = H / 2; const ro = rc.getContext('2d'); ro.fillStyle = '#585858'; ro.fillRect(0, 0, W / 2, H / 2); const x = c.getContext('2d'), l = e.getContext('2d');
  const U = z => (z - Z0) / LEN * W, V = a => (1 - a) * H; // a: 0 bottom, .25 right, .5 top, .75 left
  x.fillStyle = WHITE; x.fillRect(0, 0, W, H); l.fillStyle = '#000'; l.fillRect(0, 0, W, H);
  // belly and the rising tail sweep, both sides
  for (const s of [1, -1]) {
    const A = a => V(s > 0 ? a : 1 - a);
    const sweep = (o, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(U(-18.2), A(0)); x.bezierCurveTo(U(-17.6), A(.09 + o), U(-16.2), A(.125 + o), U(-13), A(.13 + o)); x.bezierCurveTo(U(-9), A(.134 + o), U(-2), A(.13 + o), U(5), A(.155 + o)); x.bezierCurveTo(U(9), A(.185 + o), U(11.5), A(.3 + o), U(14.2), A(.5)); x.lineTo(U(19), A(.5)); x.lineTo(U(19), A(0)); x.closePath(); x.fill(); };
    sweep(.022, GOLD); sweep(.006, NAVY);
    // panel lines, faint
    x.strokeStyle = 'rgba(20,30,50,.10)'; x.lineWidth = 2; for (let z = -15; z < 17; z += 2.9) { x.beginPath(); x.moveTo(U(z), A(0)); x.lineTo(U(z), A(.5)); x.stroke(); }
    // doors
    x.strokeStyle = 'rgba(20,30,50,.55)'; x.lineWidth = 3; for (const z of [-13.4, 12.6]) { x.beginPath(); x.roundRect(U(z), Math.min(A(.19), A(.355)), 88, Math.abs(A(.355) - A(.19)), 18); x.stroke(); }
    for (const z of [-1.9, -.7]) { x.beginPath(); x.roundRect(U(z), Math.min(A(.235), A(.33)), 56, Math.abs(A(.33) - A(.235)), 14); x.stroke(); }
    // cabin windows
    let k = 0; for (let z = -11.7; z < 10.3; z += .533, k++) { const wx = U(z), wy = A(.293), w = 23, h = 56; x.fillStyle = '#c9ced8'; x.beginPath(); x.roundRect(wx - w / 2 - 4, wy - h / 2 - 5, w + 8, h + 10, 15); x.fill(); x.fillStyle = '#0a101c'; x.beginPath(); x.roundRect(wx - w / 2, wy - h / 2, w, h, 11); x.fill();
      const on = Math.sin(k * 12.9898 + s * 4.1) * 43758.5453 % 1; const b = Math.abs(on); if (b > .16) { l.fillStyle = `rgba(255,${196 + b * 30 | 0},${120 + b * 50 | 0},${.45 + b * .55})`; l.beginPath(); l.roundRect((wx - w / 2) / 2, (wy - h / 2) / 2, w / 2, h / 2, 5); l.fill(); } }
    // cockpit glass
    x.fillStyle = '#070b14'; const zAt = (a, y) => { for (let z = -18.6; z < -13; z += .02) if (-Math.cos(a * Math.PI * 2) * curve(z, 2) + curve(z, 3) >= y) return z; return -13; };
    // two windshields, a sliding window and a small rear one with its corner cut, as on a real airliner
    const onSide = (z, y) => [U(z), A(.5 - Math.acos(Math.min(1, (y - curve(z, 3)) / curve(z, 2))) / (Math.PI * 2))];
    const panes = [[], [], []], N = 16; for (let k = 0; k <= N; k++) { const a = lerp(.4945, .372, k / N); panes[0].push([U(zAt(a, lerp(.66, .60, k / N))), A(a)]); } for (let k = N; k >= 0; k--) { const a = lerp(.4945, .417, k / N); panes[0].push([U(zAt(a, lerp(1.27, 1.17, k / N))), A(a)]); }
    const poly = (o, c) => c.forEach((q, i) => { const n = c[(i + 1) % c.length]; for (let k = 0; k < 10; k++) o.push(onSide(lerp(q[0], n[0], k / 10), lerp(q[1], n[1], k / 10))); });
    poly(panes[1], [[-16.72, .59], [-15.92, .54], [-15.63, 1.09], [-16.03, 1.16]]); poly(panes[2], [[-15.79, .53], [-15.22, .51], [-15.04, .68], [-15.20, .99], [-15.50, 1.08]]);
    for (const q of panes) { const line = (c, f) => { c.beginPath(); q.forEach(v => c.lineTo(v[0] * f, v[1] * f)); c.closePath(); }; x.lineJoin = 'round'; line(x, 1); x.strokeStyle = '#a9b0bc'; x.lineWidth = 22; x.stroke(); x.strokeStyle = '#4a5160'; x.lineWidth = 14; x.stroke(); x.strokeStyle = x.fillStyle = '#070b14'; x.lineWidth = 9; x.stroke(); x.fill(); line(ro, .5); ro.fillStyle = ro.strokeStyle = '#0a0a0a'; ro.lineWidth = 3; ro.stroke(); ro.fill(); line(l, .5); l.fillStyle = 'rgba(255,190,120,.10)'; l.fill(); }
    // the radome: its joint, lightning strips and a slightly warmer paint
    const zr = -17.62, rx = U(zr); x.fillStyle = 'rgba(214,208,196,.20)'; x.fillRect(0, 0, rx, H); x.strokeStyle = 'rgba(30,38,54,.34)'; x.lineWidth = 2; x.beginPath(); x.moveTo(rx, 0); x.lineTo(rx, H); x.stroke(); x.strokeStyle = 'rgba(60,66,80,.28)'; x.lineWidth = 2; for (const a of [.12, .22, .33, .43]) { x.beginPath(); x.moveTo(U(-18.55), A(a)); x.lineTo(rx, A(a)); x.stroke(); }
    // service panels and markings around the nose
    x.strokeStyle = 'rgba(25,34,52,.30)'; x.lineWidth = 2; for (const [z, a, w, h] of [[-16.9, .17, 74, 60], [-15.9, .15, 96, 66], [-15.2, .235, 60, 44], [-14.4, .15, 70, 60], [-16.35, .27, 40, 40]]) { x.beginPath(); x.roundRect(U(z), A(a) - h / 2, w, h, 9); x.stroke(); }
    x.fillStyle = 'rgba(190,60,48,.85)'; x.fillRect(U(-16.62), A(.238) - 2, 26, 4);
    // the door: window, handle and a grey sill
    x.fillStyle = '#0a101c'; x.beginPath(); x.roundRect(U(-13.4) + 34, A(.31) - 24, 20, 48, 9); x.fill(); x.fillStyle = 'rgba(40,48,64,.6)'; x.fillRect(U(-13.4) + 12, A(.262) - 5, 26, 10); x.fillStyle = 'rgba(150,158,172,.9)'; x.fillRect(U(-13.4) - 4, A(.19) - 5, 96, 10);
    // years of weather: faint streaks along the airflow
    for (let k = 0; k < 46; k++) { const r1 = Math.sin(k * 91.7 + s) * .5 + .5, r2 = Math.sin(k * 37.3 + s * 2) * .5 + .5; x.fillStyle = `rgba(70,66,58,${.012 + r2 * .022})`; x.fillRect(U(-16 + r1 * 30), A(.17 + r2 * .2), 160 + r2 * 420, 3 + r1 * 7); }
    // the name goes on last, see write()
  }
  const map = new THREE.CanvasTexture(c), em = new THREE.CanvasTexture(e); map.colorSpace = em.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 16; em.anisotropy = 8; const rm = new THREE.CanvasTexture(rc); rm.anisotropy = 8;
  // the name on both sides. The clean paint below it is kept, so it can be written again
  const u1 = W / LEN, bx = U(-12.2) | 0, bw = Math.ceil(10.4 * u1), rows = [1, -1].map(s => V(s > 0 ? .352 : 1 - .352) - 118 | 0), bare = rows.map(y => { const k = document.createElement('canvas'); k.width = bw; k.height = 236; k.getContext('2d').drawImage(c, bx, y, bw, 236, 0, 0, bw, 236); return k; });
  const write = t => { [1, -1].forEach((s, i) => { x.drawImage(bare[i], bx, rows[i]); x.save(); let f = 138; const font = () => { x.font = `500 ${f}px "Bodoni Moda", "Segoe UI", serif`; return x.measureText(t).width; }; let w = font(); if (w > 9.2 * u1) { f *= 9.2 * u1 / w; w = font(); }
    // the letters always start at the nose side of the first door on the left, and end there on the right
    x.translate(s > 0 ? U(-11.4) + w : U(-11.4), rows[i] + 118); x.scale(-s, s * 1.45); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = NAVY; x.fillText(t, 0, 0); x.restore(); }); map.needsUpdate = true; };
  write('Deskliner'); return { map, em, rm, write };
}
function finTexture() { const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'); x.fillStyle = NAVY; x.fillRect(0, 0, 1024, 1024); /* the lighter sweep of the app's own aircraft: along the trailing edge, wider towards the tip. x runs up the fin, y goes round it, the trailing edge is at both ends */ for (const k of [0, 1]) { x.save(); if (k) { x.translate(0, 1024); x.scale(1, -1); } const g = x.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, NAVY2); g.addColorStop(.75, NAVY2); g.addColorStop(1, '#1b4f8e'); x.fillStyle = g; x.beginPath(); x.moveTo(330, 0); x.bezierCurveTo(560, 90, 800, 190, 1024, 330); x.lineTo(1024, 0); x.closePath(); x.fill(); x.restore(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

/* cut a surface into loose panels: every panel knows its own middle and which way is out */
function panels(g, pu, pv) {
  const { nv } = g.userData, P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, src = g.index.array, map = new Map(), out = { p: [], n: [], t: [], id: [] }, ix = [], sum = [];
  for (let t = 0; t < src.length; t += 3) { const c = Math.floor(t / 6), i = Math.floor(c / nv), j = c % nv, pi = Math.floor(i / pu), pj = Math.floor((j + (pi % 2 ? pv >> 1 : 0)) / pv), k = pi * 1000 + pj; sum[k] ??= [0, 0, 0, 0, 0, 0, 0]; for (let q = 0; q < 3; q++) { const v = src[t + q], key = k * 1e6 + v; let w = map.get(key); if (w === undefined) { w = out.id.length; map.set(key, w); out.id.push(k); const S = sum[k]; for (let a = 0; a < 3; a++) { const x = P.array[v * 3 + a], y = N.array[v * 3 + a]; out.p.push(x); out.n.push(y); S[a] += x; S[a + 3] += y; } S[6]++; out.t.push(T.array[v * 2], T.array[v * 2 + 1]); } ix.push(w); } }
  const c4 = [], n3 = []; for (const k of out.id) { const S = sum[k], l = Math.hypot(S[3], S[4], S[5]) || 1; c4.push(S[0] / S[6], S[1] / S[6], S[2] / S[6], 2); n3.push(S[3] / l, S[4] / l, S[5] / l); }
  const o = new THREE.BufferGeometry(), F = (a, n) => new THREE.Float32BufferAttribute(a, n); o.setAttribute('position', F(out.p, 3)); o.setAttribute('normal', F(out.n, 3)); o.setAttribute('uv', F(out.t, 2)); o.setAttribute('aC', F(c4, 4)); o.setAttribute('aN', F(n3, 3)); o.setIndex(ix); return o;
}

export function buildPlane() {
  const G = new THREE.Group(), { map, em, rm, write } = livery();
  const paint = o => new THREE.MeshPhysicalMaterial({ roughness: .34, metalness: 0, clearcoat: .7, clearcoatRoughness: .12, ...o });
  const M = { body: paint({ map, roughness: 1, roughnessMap: rm, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0 }), white: paint({ color: '#dfe4ea' }), wing: paint({ color: '#aeb7c4', roughness: .42, clearcoat: .3 }), navy: paint({ color: NAVY }), gold: paint({ color: GOLD, roughness: .3 }),
    lip: new THREE.MeshStandardMaterial({ color: '#d5dbe4', metalness: 1, roughness: .16 }), dark: new THREE.MeshStandardMaterial({ color: '#10141c', metalness: .5, roughness: .5 }), fan: new THREE.MeshStandardMaterial({ color: '#59616e', metalness: .9, roughness: .32, side: THREE.DoubleSide }), tyre: new THREE.MeshStandardMaterial({ color: '#0c0d10', roughness: .9 }) };
  const add = (g, m, p = G) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  // skin: the outside in panels, the frame that shows when they lift, and a plain copy to feel for the pointer
  const touchable = [], frames = []; const frameM = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { uHits: { value: null }, uGlow: { value: 1 } },
    vertexShader: `out vec3 q; void main(){ q=position-normal*.10; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }`,
    fragmentShader: `in vec3 q; out vec4 o; uniform vec4 uHits[8]; uniform float uGlow; float ln(float x,float w){ float f=abs(fract(x)-.5), e=fwidth(x)*1.2; return smoothstep(.5-w-e,.5-w+e,f); } void main(){ float a=0.; for(int i=0;i<8;i++) a=max(a,uHits[i].w*smoothstep(4.6,.2,distance(q,uHits[i].xyz))); float an=atan(q.x,q.y); float r=length(q.xy)<2.4&&abs(q.x)<2.3?max(ln(q.z*1.9,.10),ln(an*4.8,.05)):max(ln(q.x*1.25,.09),ln(q.z*1.1-q.x*.4,.05)); r=max(r,ln(q.z*.475,.05)*.0); vec3 c=vec3(.012,.016,.03)+vec3(1.,.60,.18)*(r*2.6+.10)*a*a*uGlow; o=vec4(c,1.); }` });
  const skin = (g, m, pu, pv) => { const o = add(panels(g, pu, pv), m); o.frustumCulled = false; const f = new THREE.Mesh(g, frameM); f.visible = false; G.add(f); frames.push(f); const low = new THREE.BufferGeometry(), { nu, nv } = g.userData, li = []; low.setAttribute('position', g.attributes.position); for (let i = 0; i < nu; i += 6) for (let j = 0; j < nv; j += 4) { const i2 = Math.min(nu, i + 6), j2 = Math.min(nv, j + 4), A = i * (nv + 1) + j, B = i2 * (nv + 1) + j, C = i2 * (nv + 1) + j2, D = i * (nv + 1) + j2; li.push(A, B, D, B, C, D); } low.setIndex(li); /* 24 times lighter, only to feel for the pointer */ const t = new THREE.Mesh(low, frameM); t.visible = false; G.add(t); touchable.push(t); return o; };
  skin(fuselage(), M.body, 5, 6);

  // probes, vanes, wipers and antennas: small, but without them a nose looks like a toy
  const onHull = (z, a, off = 0) => { const A = a * Math.PI * 2; return new THREE.Vector3(Math.sin(A) * (curve(z, 1) + off), -Math.cos(A) * (curve(z, 2) + off) + curve(z, 3), z); };
  const rod = (p, q, r, m) => { const d = q.clone().sub(p), g = new THREE.CylinderGeometry(r, r, d.length(), 10); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); g.translate(...p.clone().add(q).multiplyScalar(.5).toArray()); return add(g, m); };
  for (const s of [1, -1]) { const S = a => s > 0 ? a : 1 - a;
    for (const [z, a] of [[-16.75, .235], [-16.45, .205]]) { const f = onHull(z, S(a)), t = onHull(z, S(a), .13); rod(f, t, .022, M.lip); rod(t, t.clone().add(new THREE.Vector3(0, 0, -.26)), .018, M.lip); }
    const v = onHull(-15.7, S(.225), .02); rod(v, onHull(-15.62, S(.225), .16), .02, M.dark);
    { const zy = (A, y) => { for (let z = -18.6; z < -13; z += .02) if (-Math.cos(A * Math.PI * 2) * curve(z, 2) + curve(z, 3) >= y) return z; return -13; }, W = (A, y, o) => onHull(zy(A, y), S(A), o); rod(W(.486, .60, .02), W(.462, .735, .03), .014, M.dark); rod(W(.484, .715, .028), W(.405, .69, .028), .012, M.dark); }
  }
  for (const [z, up, h, l] of [[-9.5, 1, .34, .5], [3.2, 1, .3, .45], [-11.2, -1, .3, .42]]) { const g = new THREE.CylinderGeometry(.02, .05, h, 4); g.scale(.55, 1, l / .1); g.translate(0, up * (curve(z, 2) + h / 2 - .03) + curve(z, 3), z); if (up < 0) g.rotateZ(0); add(g, M.white); }
  { const g = new THREE.SphereGeometry(1, 24, 12); g.scale(.5, .3, 1.5); g.translate(0, 2.0, 5.2); add(g, M.white); }
  // wings with a raked, curved sharklet
  const D = Math.tan(5.1 * Math.PI / 180), sec = [{ p: [0, -1.15, -5.6], c: 8.2, t: .15, w: 3 }, { p: [1.9, -1.1, -4.7], c: 7.3, t: .145, w: 3 }, { p: [6.4, -1.1 + 4.5 * D, -2.35], c: 4.15, t: .12, w: 1.5 }, { p: [16.2, -1.1 + 14.3 * D, 2.9], c: 1.75, t: .11, w: -.5 }, { p: [16.75, .3, 3.25], c: 1.55, t: .1, a: 35 }, { p: [17.05, .85, 3.6], c: 1.3, t: .09, a: 68 }, { p: [17.3, 2.5, 4.75], c: .55, t: .09, a: 80 }];
  const w = wing(sec), wl = mirrorX(w); skin(w, M.wing, 7, 6); skin(wl, M.wing, 7, 6);
  // gold tips on the sharklets
  const tip = wing(sec.slice(4).map(s => ({ ...s, t: s.t * 1.08 }))); add(tip, M.navy); add(mirrorX(tip), M.navy);
  // wing box fairing
  const fair = new THREE.SphereGeometry(1, 40, 24); fair.scale(1.95, .95, 6.1); fair.translate(0, -1.55, -.9); add(fair, M.navy);
  // flap track fairings
  for (const s of [1, -1]) for (const [x, y, z, l] of [[4.4, -1.18, 1.6, 1.7], [8, -.86, 2.1, 1.35], [11.3, -.56, 3.1, 1.05]]) { const g = new THREE.SphereGeometry(1, 14, 10); g.scale(.15, .2, l); g.translate(x * s, y, z); add(g, M.wing); }
  // tailplane
  const st = wing([{ p: [.3, 1.35, 13.4], c: 3.5, t: .1 }, { p: [6.2, 1.95, 17.0], c: 1.35, t: .09 }]); skin(st, M.wing, 5, 6); skin(mirrorX(st), M.wing, 5, 6);
  // fin
  const fin = [{ p: [0, 1.5, 9.4], c: 7.6, t: .085, a: 90 }, { p: [0, 2.3, 11.2], c: 6, t: .09, a: 90 }, { p: [0, 8.1, 15.75], c: 2.25, t: .085, a: 90 }]; M.fin = paint({ map: finTexture() }); skin(wing(fin), M.fin, 6, 6);
  // the mark on the fin
  const marks = [];
  const mk = document.createElement('canvas'); mk.width = mk.height = 512; const mx = mk.getContext('2d'); mx.scale(512 / 24, 512 / 24); mx.fillStyle = '#ffffff'; mx.fill(new Path2D(MARK)); const mt = new THREE.CanvasTexture(mk); mt.colorSpace = THREE.SRGBColorSpace; mt.anisotropy = 8;
  for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 3.3), new THREE.MeshPhysicalMaterial({ color: GOLD, map: mt, transparent: true, depthWrite: false, envMapIntensity: .6, roughness: .3, clearcoat: .7, polygonOffset: true, polygonOffsetFactor: -2, emissive: GOLD, emissiveMap: mt, emissiveIntensity: .06 })); if (s < 0) { const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); } m.position.set(.235 * s, 4.75, 15.35); m.rotation.y = s * Math.PI / 2; m.rotation.order = 'YXZ'; if (s < 0) m.scale.x = 1; m.rotation.x = 0; m.rotation.z = 0; if (s < 0) m.scale.x = 1; G.add(m); m.userData.mark = s; marks.push(m.material); }

  // engines
  const fans = [], engines = []; for (const s of [1, -1]) {
    const E = new THREE.Group(); E.position.set(5.75 * s, -2.28, -5.1); G.add(E);
    const L = (pts, m, n = 56, a = 0, b = Math.PI * 2) => { const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[1], p[0])), n, a, b); g.rotateX(Math.PI / 2); const d = m.clone(); d.side = THREE.DoubleSide; return add(g, d, E); };
    const lip = L([[-.02, 1.0], [-.1, 1.06], [-.07, 1.13], [.1, 1.19], [.3, 1.235]], M.lip);
    // the cowling is two doors with their hinge at the top, as on the real thing
    const doors = [0, 1].map(k => { const D = new THREE.Group(); D.position.y = 1.2; E.add(D); for (const [pts, m] of [[[[.3, 1.235], [.8, 1.29], [1.6, 1.3], [2.5, 1.2], [3.2, 1.04], [3.3, .98]], M.navy], [[[3.3, .98], [3.2, .95], [2.4, 1.12], [1.5, 1.2], [.6, 1.18], [.3, 1.2]], M.dark]]) { const o = L(pts, m, 34, k * Math.PI, Math.PI); E.remove(o); o.position.y = -1.2; D.add(o); } D.userData.s = k ? -1 : 1; return D; });
    const inlet = L([[.95, .99], [.5, .985], [.15, .97], [-.02, 1.0]].reverse(), M.dark); inlet.material.side = THREE.DoubleSide;
    const cowl = L([[2.4, .84], [3.2, .72], [3.9, .56], [4.15, .5]], M.lip), cone = L([[3.6, .34], [4.3, .26], [4.9, .02]], M.dark);
    const back = new THREE.CircleGeometry(.99, 40); back.translate(0, 0, 0); const bm = add(back, M.dark, E); bm.position.z = .98; bm.rotation.y = Math.PI; bm.material = M.dark.clone(); bm.material.side = THREE.DoubleSide;
    const F = new THREE.Group(); F.position.z = .72; E.add(F); fans.push(F);
    for (let i = 0; i < 22; i++) { const b = grid(6, 2, (u, v) => { const r = .26 + u * .7, a = (v - .5) * lerp(.2, .3, u) + u * .28, tw = lerp(.1, .34, u); return [Math.cos(a) * r, Math.sin(a) * r, (v - .5) * -tw]; }); b.rotateZ(i / 22 * Math.PI * 2); add(b, M.fan, F).castShadow = false; }
    const sp = new THREE.ConeGeometry(.29, .52, 32); sp.rotateX(-Math.PI / 2); sp.translate(0, 0, -.2); add(sp, M.dark, F); const sw = new THREE.TorusGeometry(.15, .02, 6, 20, 2.4); sw.translate(0, 0, -.22); add(sw, M.white, F);
    // what is inside, only there while the doors are open: compressor stages, the burner, the turbine
    const core = new THREE.Group(); core.visible = false; E.add(core); const steel = new THREE.MeshStandardMaterial({ color: '#aeb8c8', metalness: .95, roughness: .28 }), brass = new THREE.MeshStandardMaterial({ color: '#e0a24a', metalness: 1, roughness: .3 }), hot = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 1.35, .32) }); const stages = [];
    const disc = (z, r, blades, m, len, to, spin) => { const g = new THREE.Group(); g.position.z = z; g.userData = { z, to, spin }; core.add(g); const hub = new THREE.CylinderGeometry(r * .52, r * .52, len, 36); hub.rotateX(Math.PI / 2); g.add(new THREE.Mesh(hub, steel)); const rim = new THREE.TorusGeometry(r, .022, 8, 60); g.add(new THREE.Mesh(rim, brass)); const im = new THREE.InstancedMesh(new THREE.BoxGeometry(r * .5, .022, len * .9), m, blades), X = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(); for (let i = 0; i < blades; i++) { const a = i / blades * Math.PI * 2; Q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a); Q2.setFromAxisAngle(new THREE.Vector3(1, 0, 0), .55); X.compose(new THREE.Vector3(Math.cos(a) * r * .75, Math.sin(a) * r * .75, 0), Q.multiply(Q2), new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, X); } im.frustumCulled = false; g.add(im); stages.push(g); return g; };
    disc(1.15, .84, 34, steel, .13, -.55, 1); disc(1.38, .78, 38, steel, .12, -.32, -1); disc(1.58, .72, 42, brass, .11, -.12, 1); disc(1.76, .66, 44, steel, .10, .06, -1); disc(1.92, .60, 46, brass, .09, .22, 1);
    { const b = new THREE.Group(); b.position.z = 2.25; b.userData = { z: 2.25, to: .52, spin: 0 }; core.add(b); stages.push(b); const c = new THREE.CylinderGeometry(.44, .44, .5, 40, 1, true); c.rotateX(Math.PI / 2); b.add(new THREE.Mesh(c, hot)); for (const z of [-.26, .26]) { const t = new THREE.TorusGeometry(.6, .045, 10, 60); t.translate(0, 0, z); b.add(new THREE.Mesh(t, brass)); } for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, t = new THREE.CapsuleGeometry(.062, .36, 4, 10); t.rotateX(Math.PI / 2); t.translate(Math.cos(a) * .57, Math.sin(a) * .57, 0); b.add(new THREE.Mesh(t, i % 2 ? steel : brass)); } }
    disc(2.62, .62, 40, brass, .11, 1.0, 1); disc(2.82, .66, 36, steel, .11, 1.24, -1); disc(3.02, .70, 32, brass, .11, 1.48, 1); { const sh = new THREE.CylinderGeometry(.13, .13, 5.4, 20); sh.rotateX(Math.PI / 2); sh.translate(0, 0, 2.3); core.add(new THREE.Mesh(sh, steel)); }
    const feelM = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.35, 5.2, 18).rotateX(Math.PI / 2).translate(0, 0, 2.2), new THREE.MeshBasicMaterial()); feelM.visible = false; feelM.userData.engine = engines.length; E.add(feelM);
    engines.push({ E, s, lip, inlet, doors, cowl, cone, bm, F, core, stages, hot, feel: feelM });
    // pylon
    const py = wing([{ p: [5.75 * s, -1.35, -4.4], c: 4.6, t: .07, a: 90 }, { p: [5.75 * s, -.72, -2.6], c: 3.6, t: .07, a: 90 }], 4); add(py, M.navy);
  }

  // landing gear
  const gear = new THREE.Group(); G.add(gear); const leg = (x, z, r, tw, top) => { const g = new THREE.Group(); g.position.set(x, top, z); const c = new THREE.CylinderGeometry(.11, .11, top + 4.15 - r, 14); c.translate(0, -(top + 4.15 - r) / 2, 0); add(c, M.lip, g); const wh = new THREE.Group(); wh.position.y = -(top + 4.15 - r); g.add(wh); g.userData.wheel = wh; g.userData.base = wh.position.y; g.userData.at = [x, z]; { const pi = new THREE.CylinderGeometry(.078, .078, 1.1, 14); pi.translate(0, .55, 0); const pm = add(pi, M.lip, g); pm.position.y = wh.position.y; g.userData.pis = pm; } g.userData.r = r; for (const s of [1, -1]) { const t = new THREE.CylinderGeometry(r, r, tw, 30); t.rotateZ(Math.PI / 2); t.translate(s * (.2 + tw / 2), 0, 0); add(t, M.tyre, wh); const h = new THREE.CylinderGeometry(r * .5, r * .5, tw + .03, 20); h.rotateZ(Math.PI / 2); h.translate(s * (.2 + tw / 2), 0, 0); add(h, M.lip, wh); for (let k = 0; k < 5; k++) { const b = new THREE.CylinderGeometry(r * .1, r * .1, tw + .06, 8); b.rotateZ(Math.PI / 2); b.translate(s * (.2 + tw / 2), Math.cos(k * 1.2566) * r * .31, Math.sin(k * 1.2566) * r * .31); add(b, M.dark, wh); } } gear.add(g); return g; };
  const legs = [leg(3.79, .9, .58, .42, -1.2), leg(-3.79, .9, .58, .42, -1.2), leg(0, -12.1, .38, .24, -1.9)];

  // things that move: flaps, spoilers and the gear doors
  const te = x => x < 6.4 ? 2.6 - (x - 1.9) * .178 : 1.8 + (x - 6.4) * .29, wy = x => -1.1 + (x - 1.9) * D, flaps = [], spoilers = [], doors = [];
  for (const s of [1, -1]) {
    for (const [a, b, ca, cb] of [[2.35, 6.2, 1.55, 1.2], [6.75, 12.3, 1.15, .82]]) { const m = (a + b) / 2, z = te(m) - .85, g = wing([{ p: [a, wy(a) - .03, te(a) - ca * .72], c: ca, t: .13 }, { p: [b, wy(b) - .03, te(b) - cb * .72], c: cb, t: .13 }], 6), q = s > 0 ? g : mirrorX(g); q.translate(-m * s, -wy(m), -z); const o = new THREE.Group(); o.position.set(m * s, wy(m), z); add(q, M.wing, o); o.userData = { x: m, y: wy(m), z }; G.add(o); flaps.push(o); }
    for (const x of [5.1, 7.6, 9.4, 11.2]) { const o = new THREE.Group(), g = new THREE.BoxGeometry(1.6, .035, .82); g.translate(0, .0, .41); const y = wy(x) + .20 - (x - 5) * .012, z = te(x) - 1.85 + (x - 5) * .06; o.position.set(x * s, y, z); add(g, M.white, o); o.userData = { x, y }; o.visible = false; G.add(o); spoilers.push(o); } }
  for (const s of [1, -1]) { const n = new THREE.Group(), g = new THREE.BoxGeometry(.4, .035, 2.1); g.translate(-s * .2, 0, 0); n.position.set(s * .42, -1.93, -12.3); add(g, M.white, n); G.add(n); doors.push({ g: n, s, k: 2 }); const m = new THREE.Group(), h = new THREE.BoxGeometry(1.5, .05, 1.7); h.translate(s * .75, 0, 0); m.position.set(s * .3, -2.32, .9); add(h, M.navy, m); G.add(m); doors.push({ g: m, s, k: s > 0 ? 0 : 1 }); }

  // lights: position (x,y,z), colour, kind
  const LT = [[17.1, .6, 3.5, 0x36ff7a, 0], [-17.1, .6, 3.5, 0xff3b30, 0], [17.35, 2.5, 5.2, 0xffffff, 1], [-17.35, 2.5, 5.2, 0xffffff, 1], [0, 1.45, 18.95, 0xffffff, 0], [0, 2.15, -1, 0xff3322, 2], [0, -2.5, -.5, 0xff3322, 2], [2.2, -1.25, -5.2, 0xfff2d8, 3], [-2.2, -1.25, -5.2, 0xfff2d8, 3], [0, -2.35, -12.3, 0xfff2d8, 3]];
  return { G, M, write, fans, gear, legs, LT, touchable, frames, frameM, engines, marks, flaps, spoilers, doors };
}
