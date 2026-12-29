/* The Deskliner airliner. Everything is lofted in code: no model file to download.
   Metres. Nose at -z, right wing at +x. */
import * as THREE from 'three';

export const MARK = 'M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z';
const NAVY = '#0e1a33', GOLD = '#f3a93a', WHITE = '#eef1f5';

/* stations along the fuselage: z, half width, half height, centre height */
const ST = [[-18.9, .02, .02, -.62], [-18.72, .3, .27, -.6], [-18.35, .58, .53, -.55], [-17.8, .88, .83, -.47], [-17, 1.2, 1.17, -.35], [-16, 1.5, 1.52, -.22], [-15, 1.71, 1.79, -.11], [-13.8, 1.88, 1.98, -.03], [-12.4, 1.96, 2.06, 0], [-10, 1.975, 2.07, 0], [7, 1.975, 2.07, 0], [9, 1.94, 1.98, .08], [11.5, 1.72, 1.7, .33], [14, 1.35, 1.32, .67], [16.2, .92, .92, 1.0], [17.8, .55, .57, 1.24], [18.6, .3, .32, 1.36], [18.9, .08, .1, 1.4]];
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
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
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
  const W = 4096, H = 2048, c = document.createElement('canvas'), e = document.createElement('canvas'); c.width = W; c.height = H; e.width = W / 2; e.height = H / 2; const x = c.getContext('2d'), l = e.getContext('2d');
  const U = z => (z - Z0) / LEN * W, V = a => (1 - a) * H; // a: 0 bottom, .25 right, .5 top, .75 left
  x.fillStyle = WHITE; x.fillRect(0, 0, W, H); l.fillStyle = '#000'; l.fillRect(0, 0, W, H);
  // belly and the rising tail sweep, both sides
  for (const s of [1, -1]) {
    const A = a => V(s > 0 ? a : 1 - a);
    const sweep = (o, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(U(-19), A(0)); x.lineTo(U(-19), A(.135 + o)); x.bezierCurveTo(U(-12), A(.128 + o), U(-2), A(.13 + o), U(5), A(.155 + o)); x.bezierCurveTo(U(9), A(.185 + o), U(11.5), A(.3 + o), U(14.2), A(.5)); x.lineTo(U(19), A(.5)); x.lineTo(U(19), A(0)); x.closePath(); x.fill(); };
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
    for (const [a0, a1, b0, b1, t0, t1] of [[.4955, .425, .60, .58, 1.10, 1.07], [.417, .362, .575, .555, 1.06, .98], [.355, .328, .55, .56, .96, .80]]) { x.beginPath(); const N = 14, at = (k, y0, y1) => { const a = lerp(a0, a1, k / N); return [U(zAt(a, lerp(y0, y1, k / N))), A(a)]; }; for (let k = 0; k <= N; k++) x.lineTo(...at(k, b0, b1)); for (let k = N; k >= 0; k--) x.lineTo(...at(k, t0, t1)); x.closePath(); x.fill(); }
    l.fillStyle = 'rgba(120,150,190,.10)'; l.fillRect(U(-17.2) / 2, Math.min(A(.32), A(.39)) / 2, (U(-15.5) - U(-17.2)) / 2, Math.abs(A(.39) - A(.32)) / 2);
    // the name. On the right side the nose is at the reader's right, so the letters run from tail to nose
    x.save(); x.translate(U(s > 0 ? -3.4 : -11.4), A(.352)); x.textAlign = 'left'; x.scale(-s, s);
    x.fillStyle = NAVY; x.font = '500 138px "Bodoni Moda", serif'; x.textBaseline = 'middle'; x.scale(1, .82 * W / LEN / (H / 12.7) * 0 + 1.45); x.fillText('Deskliner', 0, 0); x.restore();
  }
  const map = new THREE.CanvasTexture(c), em = new THREE.CanvasTexture(e); map.colorSpace = em.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 16; em.anisotropy = 8; return { map, em };
}
function finTexture() { const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'); x.fillStyle = NAVY; x.fillRect(0, 0, 1024, 1024); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

export function buildPlane() {
  const G = new THREE.Group(), { map, em } = livery();
  const paint = o => new THREE.MeshPhysicalMaterial({ roughness: .34, metalness: 0, clearcoat: .7, clearcoatRoughness: .12, ...o });
  const M = { body: paint({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0 }), white: paint({ color: '#dfe4ea' }), wing: paint({ color: '#aeb7c4', roughness: .42, clearcoat: .3 }), navy: paint({ color: NAVY }), gold: paint({ color: GOLD, roughness: .3 }),
    lip: new THREE.MeshStandardMaterial({ color: '#d5dbe4', metalness: 1, roughness: .16 }), dark: new THREE.MeshStandardMaterial({ color: '#10141c', metalness: .5, roughness: .5 }), fan: new THREE.MeshStandardMaterial({ color: '#59616e', metalness: .9, roughness: .32, side: THREE.DoubleSide }), tyre: new THREE.MeshStandardMaterial({ color: '#0c0d10', roughness: .9 }) };
  const add = (g, m, p = G) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  add(fuselage(), M.body);

  // wings with a raked, curved sharklet
  const D = Math.tan(5.1 * Math.PI / 180), sec = [{ p: [0, -1.15, -5.6], c: 8.2, t: .15, w: 3 }, { p: [1.9, -1.1, -4.7], c: 7.3, t: .145, w: 3 }, { p: [6.4, -1.1 + 4.5 * D, -2.35], c: 4.15, t: .12, w: 1.5 }, { p: [16.2, -1.1 + 14.3 * D, 2.9], c: 1.75, t: .11, w: -.5 }, { p: [16.75, .3, 3.25], c: 1.55, t: .1, a: 35 }, { p: [17.05, .85, 3.6], c: 1.3, t: .09, a: 68 }, { p: [17.3, 2.5, 4.75], c: .55, t: .09, a: 80 }];
  const w = wing(sec), wl = mirrorX(w); add(w, M.wing); add(wl, M.wing);
  // gold tips on the sharklets
  const tip = wing(sec.slice(4).map(s => ({ ...s, t: s.t * 1.08 }))); add(tip, M.navy); add(mirrorX(tip), M.navy);
  // wing box fairing
  const fair = new THREE.SphereGeometry(1, 40, 24); fair.scale(1.95, .95, 6.1); fair.translate(0, -1.55, -.9); add(fair, M.navy);
  // flap track fairings
  for (const s of [1, -1]) for (const [x, y, z, l] of [[4.4, -1.18, 1.6, 1.7], [8, -.86, 2.1, 1.35], [11.3, -.56, 3.1, 1.05]]) { const g = new THREE.SphereGeometry(1, 14, 10); g.scale(.15, .2, l); g.translate(x * s, y, z); add(g, M.wing); }
  // tailplane
  const st = wing([{ p: [.3, 1.35, 13.4], c: 3.5, t: .1 }, { p: [6.2, 1.95, 17.0], c: 1.35, t: .09 }]); add(st, M.wing); add(mirrorX(st), M.wing);
  // fin
  const fin = [{ p: [0, 1.5, 9.4], c: 7.6, t: .085, a: 90 }, { p: [0, 2.3, 11.2], c: 6, t: .09, a: 90 }, { p: [0, 8.1, 15.75], c: 2.25, t: .085, a: 90 }]; add(wing(fin), M.navy);
  // the mark on the fin
  const mk = document.createElement('canvas'); mk.width = mk.height = 512; const mx = mk.getContext('2d'); mx.scale(512 / 24, 512 / 24); mx.fillStyle = GOLD; mx.fill(new Path2D(MARK)); const mt = new THREE.CanvasTexture(mk); mt.colorSpace = THREE.SRGBColorSpace; mt.anisotropy = 8;
  for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 3.3), new THREE.MeshPhysicalMaterial({ map: mt, transparent: true, depthWrite: false, envMapIntensity: .6, roughness: .3, clearcoat: .7, polygonOffset: true, polygonOffsetFactor: -2, emissive: GOLD, emissiveMap: mt, emissiveIntensity: .06 })); if (s < 0) { const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); } m.position.set(.235 * s, 4.75, 15.35); m.rotation.y = s * Math.PI / 2; m.rotation.order = 'YXZ'; if (s < 0) m.scale.x = 1; m.rotation.x = 0; m.rotation.z = 0; if (s < 0) m.scale.x = 1; G.add(m); m.userData.mark = s; }

  // engines
  const fans = []; for (const s of [1, -1]) {
    const E = new THREE.Group(); E.position.set(5.75 * s, -2.28, -5.1); G.add(E);
    const L = (pts, m, n = 56) => { const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[1], p[0])), n); g.rotateX(Math.PI / 2); const d = m.clone(); d.side = THREE.DoubleSide; return add(g, d, E); };
    L([[-.02, 1.0], [-.1, 1.06], [-.07, 1.13], [.1, 1.19], [.3, 1.235]], M.lip);
    L([[.3, 1.235], [.8, 1.29], [1.6, 1.3], [2.5, 1.2], [3.2, 1.04], [3.3, .98]], M.navy);
    L([[3.3, .98], [3.2, .93], [2.6, .9]], M.dark); L([[.95, .99], [.5, .985], [.15, .97], [-.02, 1.0]].reverse(), M.dark).material.side = THREE.DoubleSide;
    L([[2.4, .84], [3.2, .72], [3.9, .56], [4.15, .5]], M.lip); L([[3.6, .34], [4.3, .26], [4.9, .02]], M.dark);
    const back = new THREE.CircleGeometry(.99, 40); back.translate(0, 0, 0); const bm = add(back, M.dark, E); bm.position.z = .98; bm.rotation.y = Math.PI; bm.material = M.dark.clone(); bm.material.side = THREE.DoubleSide;
    const F = new THREE.Group(); F.position.z = .72; E.add(F); fans.push(F);
    for (let i = 0; i < 22; i++) { const b = grid(6, 2, (u, v) => { const r = .26 + u * .7, a = (v - .5) * lerp(.2, .3, u) + u * .28, tw = lerp(.1, .34, u); return [Math.cos(a) * r, Math.sin(a) * r, (v - .5) * -tw]; }); b.rotateZ(i / 22 * Math.PI * 2); add(b, M.fan, F).castShadow = false; }
    const sp = new THREE.ConeGeometry(.29, .52, 32); sp.rotateX(-Math.PI / 2); sp.translate(0, 0, -.2); add(sp, M.dark, F); const sw = new THREE.TorusGeometry(.15, .02, 6, 20, 2.4); sw.translate(0, 0, -.22); add(sw, M.white, F);
    // pylon
    const py = wing([{ p: [5.75 * s, -1.35, -4.4], c: 4.6, t: .07, a: 90 }, { p: [5.75 * s, -.72, -2.6], c: 3.6, t: .07, a: 90 }], 4); add(py, M.navy);
  }

  // landing gear
  const gear = new THREE.Group(); G.add(gear); const leg = (x, z, r, tw, top) => { const g = new THREE.Group(); g.position.set(x, top, z); const c = new THREE.CylinderGeometry(.11, .11, top + 4.15 - r, 14); c.translate(0, -(top + 4.15 - r) / 2, 0); add(c, M.lip, g); const wh = new THREE.Group(); wh.position.y = -(top + 4.15 - r); g.add(wh); g.userData.wheel = wh; g.userData.r = r; for (const s of [1, -1]) { const t = new THREE.CylinderGeometry(r, r, tw, 30); t.rotateZ(Math.PI / 2); t.translate(s * (.2 + tw / 2), 0, 0); add(t, M.tyre, wh); const h = new THREE.CylinderGeometry(r * .5, r * .5, tw + .03, 20); h.rotateZ(Math.PI / 2); h.translate(s * (.2 + tw / 2), 0, 0); add(h, M.lip, wh); for (let k = 0; k < 5; k++) { const b = new THREE.CylinderGeometry(r * .1, r * .1, tw + .06, 8); b.rotateZ(Math.PI / 2); b.translate(s * (.2 + tw / 2), Math.cos(k * 1.2566) * r * .31, Math.sin(k * 1.2566) * r * .31); add(b, M.dark, wh); } } gear.add(g); return g; };
  const legs = [leg(3.79, .9, .58, .42, -1.2), leg(-3.79, .9, .58, .42, -1.2), leg(0, -12.1, .38, .24, -1.9)];

  // lights: position (x,y,z), colour, kind
  const LT = [[17.1, .6, 3.5, 0x36ff7a, 0], [-17.1, .6, 3.5, 0xff3b30, 0], [17.35, 2.5, 5.2, 0xffffff, 1], [-17.35, 2.5, 5.2, 0xffffff, 1], [0, 1.45, 18.95, 0xffffff, 0], [0, 2.15, -1, 0xff3322, 2], [0, -2.5, -.5, 0xff3322, 2], [2.2, -1.25, -5.2, 0xfff2d8, 3], [-2.2, -1.25, -5.2, 0xfff2d8, 3], [0, -2.35, -12.3, 0xfff2d8, 3]];
  return { G, M, fans, gear, legs, LT };
}
