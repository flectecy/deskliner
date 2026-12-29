/* Your seat: the wall with windows, a tray table and a laptop. Built ten times life size, so the camera can come close. */
import * as THREE from 'three';
const rr = (w, h, r, P = THREE.Shape, x0 = 0, y0 = 0) => { const s = new P(), x = w / 2, y = h / 2; s.moveTo(x0 - x + r, y0 - y); s.lineTo(x0 + x - r, y0 - y); s.absarc(x0 + x - r, y0 - y + r, r, -Math.PI / 2, 0); s.lineTo(x0 + x, y0 + y - r); s.absarc(x0 + x - r, y0 + y - r, r, 0, Math.PI / 2); s.lineTo(x0 - x + r, y0 + y); s.absarc(x0 - x + r, y0 + y - r, r, Math.PI / 2, Math.PI); s.lineTo(x0 - x, y0 - y + r); s.absarc(x0 - x + r, y0 - y + r, r, Math.PI, Math.PI * 1.5); return s; };
const box = (w, h, d, r, m) => { const g = new THREE.ExtrudeGeometry(rr(w - r, h - r, r), { depth: Math.max(.01, d - r), bevelEnabled: true, bevelSize: r / 2, bevelThickness: r / 2, bevelSegments: 5, curveSegments: 14 }); g.translate(0, 0, -Math.max(.01, d - r) / 2); return new THREE.Mesh(g, m); };
export const LAP = { c: new THREE.Vector3(4.1, -1.75, -.6), yaw: -.34, tilt: -.12, w: 5.6, h: 3.5 };
export function makeCabin(tex) {
  const G = new THREE.Group(), M = o => new THREE.MeshStandardMaterial({ roughness: .8, envMapIntensity: .55, ...o });
  const wallM = M({ color: '#d9dce2' }), rim = M({ color: '#f1f3f6', roughness: .5 }), low = M({ color: '#9aa3b2' }), navy = M({ color: '#16233f', roughness: .92 }), gold = M({ color: '#d89a3c', roughness: .6 }), tray = M({ color: '#c3c8d1', roughness: .45 }), alu = new THREE.MeshStandardMaterial({ color: '#8f97a6', metalness: .85, roughness: .34 }), black = M({ color: '#07090d', roughness: .35 });
  const Z = -6, ww = 3, wh = 4.3, wr = 1.32, xs = [-10.6, -5.3, 0, 5.3, 10.6, 15.9];
  // the wall, with a hole for every window
  const s = new THREE.Shape(); s.moveTo(-16, -3.4); s.lineTo(22, -3.4); s.lineTo(22, 5.2); s.lineTo(-16, 5.2); s.closePath(); for (const x of xs) s.holes.push(rr(ww, wh, wr, THREE.Path, x, 0));
  const wg = new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false, curveSegments: 24 }); const w = new THREE.Mesh(wg, wallM); w.position.z = Z - .3; G.add(w);
  for (const x of xs) { const a = rr(ww + .55, wh + .55, wr + .25); a.holes.push(rr(ww - .1, wh - .1, wr - .05, THREE.Path)); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(a, { depth: .12, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 6, curveSegments: 28 }), rim); m.position.set(x, 0, Z + .04); G.add(m);
    const sh = box(ww - .25, x === 5.3 ? .5 : x === 10.6 ? 1.5 : .3, .06, .1, rim); sh.position.set(x, wh / 2 - (x === 10.6 ? .85 : .25), Z - .16); G.add(sh); }
  const lo = new THREE.Mesh(new THREE.PlaneGeometry(38, 8), low); lo.position.set(3, -7.4, Z); G.add(lo); const rail = box(38, .34, .5, .16, rim); rail.position.set(3, -3.45, Z + .15); G.add(rail);
  // the wall curves into the ceiling
  const cv = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 38, 24, 1, true, Math.PI / 2, Math.PI / 2), wallM.clone()); cv.material.side = THREE.DoubleSide; cv.rotation.z = Math.PI / 2; cv.rotation.x = 0; cv.position.set(3, 5.2, Z + 6); G.add(cv);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(38, .3), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.05, .62) })); glow.position.set(3, 5.3, Z + .1); G.add(glow);
  // the seat in front, with its tray
  const seat = new THREE.Group(); seat.position.set(10.6, -2.6, -.2); seat.rotation.y = -Math.PI / 2 + .12; const back = box(5.6, 9.6, 1.1, .9, navy); back.rotation.x = -.13; seat.add(back); const head = box(4.6, 2, 1.3, .8, navy); head.position.set(0, 4.7, -.35); seat.add(head); const st = box(5.0, .07, 1.2, .05, gold); st.position.set(0, 3.2, .1); seat.add(st); const pk = box(4.6, 2.4, .3, .3, M({ color: '#1d2c4c' })); pk.position.set(0, -2.9, .9); seat.add(pk); G.add(seat);
  const T = box(9.4, 5.4, .26, .5, tray); T.rotation.x = -Math.PI / 2; T.rotation.z = -.05; T.position.set(5.0, -4.2, -.2); G.add(T);
  // the laptop
  const L = new THREE.Group(); L.position.copy(LAP.c); L.rotation.set(0, LAP.yaw, 0, 'YXZ'); G.add(L); const lid = new THREE.Group(); lid.rotation.x = LAP.tilt; L.add(lid);
  const shell = box(LAP.w + .36, LAP.h + .4, .12, .22, alu); shell.position.z = -.1; lid.add(shell); const bz = box(LAP.w + .22, LAP.h + .24, .04, .16, black); bz.position.z = -.02; lid.add(bz);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(LAP.w, LAP.h), new THREE.MeshBasicMaterial({ map: tex })); scr.position.z = .075; lid.add(scr);
  const base = box(LAP.w + .36, 3.7, .16, .2, alu); base.rotation.x = -Math.PI / 2; base.position.set(0, -2.06, 2.0); L.add(base); const keys = new THREE.Group(); base.add(keys); for (let r = 0; r < 5; r++) for (let k = 0; k < 14; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.3, .26, .03), black); b.position.set(-2.4 + k * .37, 1.35 - r * .33, .115); keys.add(b); } const pad = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.05), M({ color: '#7d8595', roughness: .5 })); pad.position.set(0, -.95, .115); keys.add(pad);
  // coffee
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(.44, .34, 1, 28), rim); cup.position.set(8.4, -3.4, .9); G.add(cup); const cof = new THREE.Mesh(new THREE.CircleGeometry(.40, 24), M({ color: '#2a160c', roughness: .2 })); cof.rotation.x = -Math.PI / 2; cof.position.set(8.4, -2.93, .9); G.add(cof); const band = new THREE.Mesh(new THREE.CylinderGeometry(.425, .39, .36, 28, 1, true), navy); band.position.set(8.4, -3.32, .9); band.scale.setScalar(1.01); G.add(band);
  const lamp = new THREE.PointLight('#ffd9a8', 60, 40, 1.7); lamp.position.set(2, 6.5, 5); const scrL = new THREE.PointLight('#a8c8ff', 3, 9, 1.8); scrL.position.set(3.6, -1.2, 1.6); const win = new THREE.PointLight('#dfe9ff', 26, 16, 1.6); win.position.set(1, .5, -4.2);
  // the lamps live outside the group and are dimmed, never removed: a changing number of lights would rebuild every material mid-flight
  const lamps = new THREE.Group(); lamps.add(lamp, scrL, win); const full = lamps.children.map(l => l.intensity); const light = on => lamps.children.forEach((l, i) => { l.intensity = on ? full[i] : 0; }); light(false);
  G.visible = false; return { G, scr, win, lamps, light };
}
/* where you sit: straight in front of the screen */
export function seatView(fov, asp) { const t = Math.tan(fov * Math.PI / 360), tall = asp < 1; const D = Math.max(LAP.h / (2 * t) / .56, LAP.w / (2 * t * asp) / (tall ? .9 : .50)); const n = new THREE.Vector3(0, 0, 1).applyEuler(new THREE.Euler(LAP.tilt, LAP.yaw, 0, 'YXZ')); const pos = LAP.c.clone().addScaledVector(n, D); const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(LAP.tilt, LAP.yaw, 0, 'YXZ')); return { pos, q }; }
