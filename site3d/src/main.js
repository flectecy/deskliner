import * as THREE from 'three';
import Lenis from 'lenis';
import { buildPlane } from './plane.js';
import { dayAt } from './sky.js';
import { VS, CLOUD, RESOLVE, COMBINE, DOWN, UP, FINAL } from './clouds.js';
import { CC, makeSky, makeGround, lightMat, points, runwayLights, makeCity, makeWindow, makeSpray, RB } from './world.js';

const $ = s => document.querySelector(s), root = document.documentElement, q = new URLSearchParams(location.search);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
/* smooth curve through [p, ...values] rows, no overshoot */
function track(rows) { const n = rows.length, m = rows[0].length - 1; const S = (i, k) => (rows[i + 1][k] - rows[i][k]) / (rows[i + 1][0] - rows[i][0]); const T = rows.map((_, i) => Array.from({ length: m }, (_, j) => { const k = j + 1; if (!i || i === n - 1) return 0; const a = S(i - 1, k), b = S(i, k); return a * b <= 0 ? 0 : 2 * a * b / (a + b); })); return p => { if (p <= rows[0][0]) return rows[0].slice(1); if (p >= rows[n - 1][0]) return rows[n - 1].slice(1); let i = 0; while (p > rows[i + 1][0]) i++; const h = rows[i + 1][0] - rows[i][0], t = (p - rows[i][0]) / h, t2 = t * t, t3 = t2 * t; return Array.from({ length: m }, (_, j) => (2 * t3 - 3 * t2 + 1) * rows[i][j + 1] + (t3 - 2 * t2 + t) * h * T[i][j] + (3 * t2 - 2 * t3) * rows[i + 1][j + 1] + (t3 - t2) * h * T[i + 1][j]); }; }

/* ---- the flight plan ---- */
const GEAR = 4.15;
const FLY = track([ // p, metres flown, height, pitch, roll
  [0, 0, GEAR, 0, 0], [.07, 6, GEAR, 0, 0], [.12, 170, GEAR, 0, 0], [.17, 820, GEAR, 0, 0], [.183, 1040, GEAR, 1.2, 0], [.197, 1290, GEAR + .15, 7, 0], [.205, 1440, GEAR + 3, 9.5, 0], [.222, 1790, 44, 12, 0], [.26, 2600, 205, 13, -3], [.30, 3500, 420, 11, -7], [.345, 4700, 800, 8, -3], [.39, 6000, 1000, 2, 0], [.66, 9600, 1040, 1, 0], [.74, 11000, 1030, .5, 5], [.80, 12100, 900, -2.5, 2], [.855, 13300, 520, -2.5, 0], [.90, 14500, 190, 1, 0], [.935, 15450, 38, 2.6, 0], [.952, 15960, GEAR + 1, 4.2, 0], [.965, 16330, GEAR, 0, 0], [.985, 16720, GEAR, 0, 0], [1, 16790, GEAR, 0, 0]]);
const CAM = track([ // p, x y z (from the aircraft), target x y z, lens, shift right, shift up
  [0, -15.5, -2.3, -36, 0, .4, -4, 33, .19, -.03], [.06, -19, -2.5, -31, 0, .4, -4, 33, .17, -.03], [.12, -31, -2.6, -14, 0, .8, -1, 36, .04, 0], [.165, -37, -2.7, 7, 0, 1.2, -3, 38, .03, -.13], [.21, -19, -4, 33, 0, 1.5, -4, 42, .06, .02], [.26, -14, -1, 44, 0, 3, -14, 44, .12, 0], [.31, -17, 4, 40, 0, 1.5, -8, 40, .14, 0], [.35, 6, 9, 46, 0, 1, -8, 40, .10, 0], [.40, 56, 20, 96, 0, 0, 0, 40, -.27, -.25], [.62, 88, 20, 80, 0, 0, 0, 38, -.29, -.25], [.68, -8, 6, 56, 0, .5, -6, 40, .12, -.06], [.74, -31, 3, 41, 0, .6, -2, 36, .16, -.09], [.80, -10, 15, 46, 0, -2, -14, 44, .16, .1], [.86, 7, 13, 50, 0, -6, -34, 48, .16, .10], [.905, 7, 6.5, 47, 0, -.5, -30, 46, .06, -.04], [.945, -15, -.6, 36, 0, 0, -8, 42, .06, -.03], [.97, -21, -2.2, 33, 0, 1.6, -10, 42, .14, -.08], [1, -15, -2.3, 42, 0, 8.2, -30, 46, .25, -.02]]);
const SLOTS = [[.385, .485], [.475, .575], [.565, .665]];

/* ---- can this machine do it? ---- */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
const canvas = $('#world'); let gl = null; try { gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false }); } catch {}
const okGL = gl && gl.getExtension('EXT_color_buffer_float') && !q.has('flat');
if (!okGL || still) { root.classList.add('flat'); } else start().catch(e => { console.error(e); root.classList.remove('gl'); root.classList.add('flat'); });

async function start() {
  root.classList.add('gl');
  const load = $('#load'), bar = $('#loadbar'); let done = 0; const step = () => { bar.style.transform = `scaleX(${++done / 9})`; };
  const TL = new THREE.TextureLoader(), tex = (u, srgb) => TL.loadAsync(u).then(t => { if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; step(); return t; });
  const fonts = Promise.race([Promise.all([document.fonts.load('500 40px "Bodoni Moda"'), document.fonts.load('400 40px "Bodoni Moda"')]), new Promise(r => setTimeout(r, 2500))]);
  const [noise, frost, cruise, dawn, day, gold, dusk, log] = await Promise.all([new Promise((r, j) => { const i = new Image(); i.onload = () => { step(); r(i); }; i.onerror = j; i.src = 'noise.webp'; }), tex('frost.webp'), tex('../cruise.webp', 1), tex('../hero-dawn.webp', 1), tex('../hero-day.webp', 1), tex('../hero-dusk.webp', 1), tex('../hero-night.webp', 1), tex('../log-panel.webp', 1), fonts]);
  frost.wrapS = frost.wrapT = THREE.RepeatWrapping;

  const R = new THREE.WebGLRenderer({ canvas, context: gl, antialias: false }); R.autoClear = false; R.info.autoReset = false; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.outputColorSpace = THREE.LinearSRGBColorSpace;
  // 3D noise from the flat sheet
  const N3 = (() => { const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(noise, 0, 0); const d = x.getImageData(0, 0, 2048, 1024).data, o = new Uint8Array(128 ** 3); let k = 0; for (let z = 0; z < 128; z++) for (let y = 0; y < 128; y++) { let s = (((z >> 4) * 128 + y) * 2048 + (z & 15) * 128) * 4; for (let i = 0; i < 128; i++, s += 4) o[k++] = d[s]; } const t = new THREE.Data3DTexture(o, 128, 128, 128); t.format = THREE.RedFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
    const f = new Uint8Array(256 * 256 * 4); for (let y = 0; y < 256; y++) for (let i = 0; i < 256; i++) { const a = o[(y >> 1) * 128 + (i >> 1)], j = (y * 256 + i) * 4; f[j] = f[j + 1] = f[j + 2] = clamp((a - 60) * 1.7, 0, 255); f[j + 3] = 255; } const t2 = new THREE.DataTexture(f, 256, 256); t2.wrapS = t2.wrapT = THREE.RepeatWrapping; t2.minFilter = THREE.LinearMipmapLinearFilter; t2.magFilter = THREE.LinearFilter; t2.generateMipmaps = true; t2.anisotropy = 8; t2.needsUpdate = true; return { t, t2 }; })();

  /* ---- shared numbers for every shader ---- */
  const V3 = () => new THREE.Vector3(), M4 = () => new THREE.Matrix4();
  const U = { uZen: { value: V3() }, uMid: { value: V3() }, uHor: { value: V3() }, uSunC: { value: V3() }, uSun: { value: V3() }, uStars: { value: 0 }, uSunI: { value: 1 }, uAmb: { value: 1 }, uCam: { value: V3() }, uInvP: { value: M4() }, uCamW: { value: M4() }, uNear: { value: .4 }, uFar: { value: 26000 }, uBelow: { value: V3() }, uTime: { value: 0 } };
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .4, 26000); scene.add(cam);
  const sky = makeSky({ ...U, uFull: { value: 1 } }); scene.add(sky); const envS = new THREE.Scene(), envSky = makeSky({ ...U, uFull: { value: 0 } }); envS.add(envSky);
  const GU = { ...U, uGo: { value: 0 }, uRB: { value: RB }, uReflA: { value: 1 }, uLand: { value: 0 }, uRefl: { value: null }, uNoise2: { value: N3.t2 }, uCityG: { value: 0 }, uRoll: { value: 0 }, uHigh: { value: 0 }, uCityZ: { value: 0 }, uCC: { value: CC.map(c => new THREE.Vector3(...c)) }, uReflM: { value: M4() } }; const ground = makeGround(GU); scene.add(ground);
  const P = buildPlane(), ship = new THREE.Group(); ship.add(P.G); scene.add(ship); step();
  const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 120 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .05; scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight(0x8fb0ff, 0); scene.add(rim, rim.target);

  // lights on the aircraft
  const LP = P.LT.map(l => [l[0], l[1], l[2], l[3], [.5, .7, .6, .62][l[4]], [14, 60, 34, 60][l[4]], l[4]]), shipL = points(LP, lightMat('', {}, `float k=info.y,t=fract(uTime*.82); if(k>.5&&k<1.5) G*=(step(t,.05)+step(abs(t-.16),.025)); else if(k>1.5&&k<2.5) G*=smoothstep(.12,.0,abs(fract(uTime*.82+.5)-.5)); else if(k>2.5) G*=uGain>0.?uBeam:0.;`)); shipL.material.uniforms.uBeam = { value: 1 }; shipL.material.vertexShader = shipL.material.vertexShader.replace('uniform float uH', 'uniform float uBeam; uniform float uH'); P.G.add(shipL);
  const rwy = points(runwayLights(), lightMat('uniform float uRoll;', { uRoll: { value: 0 } }, 'if(info.y>1.) P.z+=mod(uRoll,info.y);')); scene.add(rwy); const spray = makeSpray(touch ? 220 : 420); scene.add(spray); let roll = 0, pgo = 0, vel = 0;
  const CU = { uMorph: { value: 0 }, uMS: { value: 40 }, uMP: { value: V3() }, uPtr: { value: V3() } }, city = makeCity(touch ? 18000 : 34000, CU); scene.add(city);

  // windows ride with the camera
  let vid = null; const vtex = (() => { const v = document.createElement('video'); v.src = '../cruise.mp4'; v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; v.addEventListener('canplay', () => { vid = v; }, { once: true }); return t; })();
  const W = [makeWindow({ w: 5, h: 2.8125, r: .62, tex: cruise, frost }), makeWindow({ w: 5, h: 2.6, r: .62, tex: dawn, tex2: day, frost }), makeWindow({ w: 2.55, h: 3.9, r: .95, tex: log, frost, crop: [.0, .145, 1, .855] })]; const seq = [dawn, day, gold, dusk];
  W.forEach(w => { cam.add(w.G); w.G.visible = false; });

  /* ---- passes ---- */
  const HF = THREE.HalfFloatType, tri = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); tri.frustumCulled = false; qs.add(tri);
  const pass = (f, u, d = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, defines: d }); const run = (m, t) => { tri.material = m; R.setRenderTarget(t); R.render(qs, qc); };
  const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(2, w | 0), Math.max(2, h | 0), { type: HF, depthBuffer: false, ...o });
  const mC = pass(CLOUD, { ...U, uN: { value: N3.t }, uDepth: { value: null }, uB: { value: 330 }, uT: { value: 760 }, uCov: { value: .6 }, uSig: { value: .03 }, uFrame: { value: 0 }, uCity: { value: 0 }, uOff: { value: new THREE.Vector2() }, uPlane: { value: V3() }, uSteps: { value: 64 }, uRes: { value: new THREE.Vector2() } });
  const mR = pass(RESOLVE, { ...U, uCur: { value: null }, uDist: { value: null }, uHist: { value: null }, uPrevVP: { value: M4() }, uDOff: { value: new THREE.Vector2() }, uRes: { value: new THREE.Vector2() }, uKeep: { value: .9 } });
  const mM = pass(COMBINE, { ...U, uScene: { value: null }, uDepth: { value: null }, uCloud: { value: null }, uCRes: { value: new THREE.Vector2() }, uFog: { value: .0001 } });
  const mD = pass(DOWN, { uT0: { value: null }, uE: { value: new THREE.Vector2() }, uFirst: { value: 0 } }), mUp = pass(UP, { uT0: { value: null }, uT1: { value: null }, uE: { value: new THREE.Vector2() }, uMix: { value: .85 } }), mF = pass(FINAL, { uT0: { value: null }, uBloom: { value: null }, uExp: { value: 1 }, uTime: { value: 0 }, uRush: { value: 0 }, uIn: { value: 0 }, uShade: { value: V3() }, uRes: { value: new THREE.Vector2() } });

  const LV = [[1.75, .5, 72, 4], [1.35, .42, 64, 4], [1, .36, 54, 4], [.85, .3, 44, 2], [.7, .25, 34, 0]]; let lv = q.has('q') ? +q.get('q') : touch ? 2 : (navigator.hardwareConcurrency || 4) >= 8 ? 0 : 1, T = null, vw = 0, vh = 0, dpr = 1;
  function size() {
    const [md, cs, st, ms] = LV[lv]; vw = canvas.clientWidth; vh = canvas.clientHeight; dpr = Math.min(devicePixelRatio || 1, md) * (vw * vh > 2.6e6 && lv ? .85 : 1); const w = Math.round(vw * dpr), h = Math.round(vh * dpr); R.setPixelRatio(1); R.setSize(w, h, false);
    if (T) { for (const k of [T.s, T.c, T.h0, T.h1, T.m, T.rf, ...T.d, ...T.u]) k.dispose(); T.s.depthTexture?.dispose(); }
    const s = rt(w, h, { depthBuffer: true, samples: ms }); s.depthTexture = new THREE.DepthTexture(w, h, THREE.FloatType); s.depthTexture.minFilter = s.depthTexture.magFilter = THREE.NearestFilter;
    const cw = Math.round(w * cs), ch = Math.round(h * cs), rf = rt(w * .5, h * .5, { depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); T = { w, h, cw, ch, s, c: rt(cw, ch, { count: 2 }), h0: rt(cw, ch), h1: rt(cw, ch), m: rt(w, h), rf, d: [], u: [], fresh: true }; for (let i = 1; i <= 6; i++) { T.d.push(rt(w >> i, h >> i)); if (i < 6) T.u.push(rt(w >> i, h >> i)); }
    mC.uniforms.uSteps.value = st; mC.uniforms.uRes.value.set(cw, ch); mR.uniforms.uRes.value.set(cw, ch); mM.uniforms.uCRes.value.set(cw, ch); GU.uRefl.value = rf.texture; for (const m of [shipL, rwy, city, spray]) m.material.uniforms.uH.value = h; cam.aspect = w / h;
  } size(); let rz = 0, lw = innerWidth; addEventListener('resize', () => { if (touch && innerWidth === lw) return; lw = innerWidth; clearTimeout(rz); rz = setTimeout(size, 120); });

  const pm = new THREE.PMREMGenerator(R); let env = null, envP = -9; const vcam = new THREE.PerspectiveCamera();
  /* ---- scroll ---- */
  const lenis = new Lenis({ autoRaf: false, lerp: .085, wheelMultiplier: .9 }); lenis.stop(); const limit = () => Math.max(1, document.body.scrollHeight - innerHeight), prog = () => clamp(scrollY / limit());
  const goto = (p, d) => { lenis.start(); lenis.scrollTo(p * limit(), { duration: d ?? clamp(Math.abs(p - prog()) * 16, 1.6, 7), easing: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 }); };
  const parts = [...document.querySelectorAll('main > section')].map(el => { const [a, b] = el.dataset.at.split(',').map(Number); return { el, a, b, on: null }; });
  const stops = [...document.querySelectorAll('#plan button')]; stops.forEach(b => b.addEventListener('click', () => goto(+b.dataset.p))); $('#takeoff').addEventListener('click', () => goto(.44, 11));
  const alt = $('#alt'), trackEl = $('#planfill');

  /* ---- pointer ---- */
  const ptr = { x: 0, y: 0, sx: 0, sy: 0, on: 0, px: 0 }, ray = new THREE.Raycaster(); addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = 1 - e.clientY / innerHeight * 2; ptr.on = 1; }, { passive: true }); document.addEventListener('pointerleave', () => { ptr.on = 0; });

  let p = prog(), pv = 0, drift = 0, prevOff = new THREE.Vector2(), prevVP = M4(), frame = 0, intro = 0, now = 0, regrowT = 0, live = -1; const tmp = V3(), tmp2 = V3(), e = V3();
  function draw(dt, target) {
    now += dt; const op = p; p += (target - p) * (1 - Math.exp(-dt * 7)); if (Math.abs(target - p) < 1e-6) p = target; pv = mix(pv, (p - op) / Math.max(dt, .001), 1 - Math.exp(-dt * 6)); intro = Math.min(1, intro + dt / 1.6); U.uTime.value = now;
    const D = dayAt(p), F = FLY(p), C = CAM(p), tall = clamp((1.25 - cam.aspect) / .7);
    U.uZen.value.set(...D.z); U.uMid.value.set(...D.m); U.uHor.value.set(...D.h); U.uSunC.value.set(...D.s); U.uSunI.value = D.i; U.uStars.value = D.st; U.uAmb.value = D.am; const el = D.e * Math.PI / 180, az = D.a * Math.PI / 180; U.uSun.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).normalize();
    const go = F[0], air = ss(GEAR + 1, 60, F[1]), sway = air * (1 - ss(.9, .95, p)); ship.position.set(Math.sin(now * .5) * .35 * sway, F[1] + Math.sin(now * .73) * .3 * sway, 0); ship.rotation.set(F[2] * Math.PI / 180 + Math.sin(now * .6) * .004 * sway, 0, (F[3] + Math.sin(now * .41) * .9 * sway) * Math.PI / 180, 'YXZ');
    const gd = 1 - ss(.225, .25, p) + ss(.875, .9, p); P.gear.visible = gd > .02; P.legs.forEach((l, i) => { l.rotation.x = i === 2 ? (1 - gd) * -1.5 : 0; l.rotation.z = i === 0 ? (1 - gd) * -1.45 : i === 1 ? (1 - gd) * 1.45 : 0; }); P.fans.forEach((f, i) => { f.rotation.z += dt * (3 + 22 * ss(.08, .16, p) * (1 - ss(.965, 1, p) * .85)) * (i ? 1 : 1); });
    // rolling: the runway keeps running under the wheels while you pause
    const rv = 72 * ss(.1, .155, p) * (1 - ss(.2, .225, p)); roll += rv * dt; const hi = F[1] - GEAR; vel = mix(vel, clamp(rv + clamp((go - pgo) / Math.max(dt, .004), 0, 60), 0, 90), 1 - Math.exp(-dt * 7)); pgo = go; GU.uRoll.value = rwy.material.uniforms.uRoll.value = roll; GU.uHigh.value = Math.max(0, hi);
    P.legs.forEach(l => { l.userData.wheel.rotation.x -= Math.min(vel / l.userData.r, 47) * dt; }); const rum = vel / 72 * (1 - ss(0, .5, hi)); ship.position.y += (Math.sin(now * 43) * .012 + Math.sin(now * 27.3) * .010) * rum; ship.rotation.x += Math.sin(now * 33) * .0009 * rum; ship.rotation.z += Math.sin(now * 21.7) * .0012 * rum;
    { const u = spray.material.uniforms; u.uV.value = clamp(vel / 72) * (1 - ss(.05, 1.6, hi)); u.uTime.value = now; u.uCol.value.set(...D.h).multiplyScalar(.75).addScaledVector(tmp2.set(...D.m), .5).addScalar(.06); spray.visible = u.uV.value > .02; }
    // camera
    ptr.sx += (ptr.x * ptr.on - ptr.sx) * (1 - Math.exp(-dt * 3)); ptr.sy += (ptr.y * ptr.on - ptr.sy) * (1 - Math.exp(-dt * 3)); const far = 1 + tall * .75; const shake = ss(.13, .18, p) * (1 - ss(.2, .23, p)) + ss(.945, .953, p) * (1 - ss(.955, .975, p));
    e.set(C[0] * far, C[1], C[2] * far); e.applyAxisAngle(tmp.set(0, 1, 0), -ptr.sx * .07 + Math.sin(now * .13) * .012); e.y += ptr.sy * -1.1 * (e.y > 0 ? 1 : .25) ; const gy = Math.max(1.05, F[1] + e.y); cam.position.set(e.x + Math.sin(now * 31) * .035 * shake, gy + Math.sin(now * 37) * .05 * shake, e.z);
    tmp.set(C[3], F[1] + C[4] + tall * (C[4] > 5 ? -2 : 0), C[5]); cam.up.set(0, 1, 0); cam.lookAt(tmp); cam.fov = C[6] + tall * 8; const sh = mix(C[7], 0, tall), sv = mix(C[8], C[8] * .5 + .13, tall); cam.setViewOffset(T.w, T.h, -sh * T.w, sv * T.h, T.w, T.h); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    if (window.__cam) { const k = window.__cam; cam.clearViewOffset(); cam.fov = k[6] || 30; cam.position.set(k[0], F[1] + k[1], k[2]); cam.lookAt(k[3], F[1] + k[4], k[5]); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); }
    U.uCam.value.copy(cam.position); U.uInvP.value.copy(cam.projectionMatrixInverse); U.uCamW.value.copy(cam.matrixWorld); sky.position.copy(cam.position);
    // light
    const lit = ss(-.5, 3, D.e) * (D.st > .9 ? .5 : 1); sun.position.copy(ship.position).addScaledVector(U.uSun.value, 60); sun.target.position.copy(ship.position); sun.color.setRGB(...D.s); sun.intensity = D.i * 1.25 * lit; rim.position.copy(cam.position).add(tmp2.set(-10, 26, 0)); rim.target.position.copy(ship.position); { const g0 = 1 - ss(.18, .26, p); rim.color.set(g0 > .01 ? '#ffe6cc' : '#9db8ff'); rim.intensity = Math.max(g0 * 1.15, D.st * 1.7 * ss(.78, .86, p)); }
    const above = ss(500, 820, F[1]) * (1 - ss(.76, .84, p)); U.uBelow.value.set(...D.h).lerp(tmp2.set(...D.m), .3).multiplyScalar(mix(.12, .62, above));
    if (Math.abs(p - envP) > .008) { const o = env; env = pm.fromScene(envS, 0, .1, 100); scene.environment = env.texture; o?.dispose(); envP = p; } scene.environmentIntensity = D.am * 1.05;
    const night = Math.max(D.st, .25); P.M.body.emissiveIntensity = mix(.0, 1.7, ss(.02, .5, D.st)); shipL.material.uniforms.uGain.value = mix(.35, 1, night); shipL.material.uniforms.uBeam.value = 1 - ss(.27, .33, p) + ss(.85, .875, p); shipL.material.uniforms.uTime.value = city.material.uniforms.uTime.value = now;
    // world under the aircraft
    const low = F[1] < 760 || p > .78; ground.visible = low; ground.position.set(cam.position.x, 0, cam.position.z); GU.uGo.value = go; rwy.position.z = go; rwy.visible = low; rwy.material.uniforms.uGain.value = mix(.25, 1.1, ss(0, .6, D.st)); GU.uLand.value = (1 - ss(6, 26, F[1])) * mix(.2, 1, D.st);
    const dep = p < .5, cz = dep ? 11400 : 0, cg = dep ? .55 * (1 - ss(.3, .36, p)) : ss(.77, .84, p); GU.uCityG.value = cg; GU.uCityZ.value = cz; city.visible = cg > .01; const mo = ss(.963, .998, p); CU.uMorph.value = mo; const tl = mix(1, .62, tall); CU.uMS.value = 54 * tl; CU.uMP.value.set(mix(12, 0, tall), mix(47, 62, tall), -150 - go); city.position.z = go + cz; city.material.uniforms.uGain.value = cg * 5; const day0 = ss(.33, .40, p) * (1 - ss(.74, .80, p)); mF.uniforms.uShade.value.set((1 - tall) * Math.max(.34, day0 * .86), 0, tall * Math.max(.5, day0 * .9));
    if (mo > .5) { ray.setFromCamera(tmp2.set(ptr.x, ptr.y, .5), cam); const k = (-150 - ray.ray.origin.z) / ray.ray.direction.z; CU.uPtr.value.set(ray.ray.origin.x + ray.ray.direction.x * k, ray.ray.origin.y + ray.ray.direction.y * k, ptr.on * ss(.9, 1, mo)); } else CU.uPtr.value.z = 0;
    // clouds
    drift += dt * mix(4, 42, air); const cu = mC.uniforms; cu.uOff.value.set(900, -go - drift); const up = ss(.3, .4, p) * (1 - ss(.79, .87, p)); cu.uCov.value = mix(mix(.50, .41, ss(.8, .9, p)), .74, up) - ss(.95, 1, p) * .1; cu.uB.value = mix(330, 430, up); cu.uT.value = mix(760, 985, up); cu.uSig.value = mix(.022, .032, up); cu.uPlane.value.copy(ship.position); cu.uCity.value = ss(.78, .85, p) * .22; cu.uFrame.value = frame++ % 64; mM.uniforms.uFog.value = mix(.000075, .00006, ss(.8, .9, p));

    // windows
    let act = -1; const vfov = Math.tan(cam.fov * Math.PI / 360), hw = vfov * cam.aspect; W.forEach((w, i) => { const [a, b] = SLOTS[i], t = (p - a) / (b - a); const vis = t > 0 && t < 1; w.G.visible = vis; if (!vis) return; act = i;
      const inn = 1 - Math.pow(1 - clamp(t / .36), 3), out = Math.pow(clamp((t - .68) / .32), 2.6), hold = (t - .36) * .5; const portrait = i === 2, fit = tall > .5 ? (portrait ? 4.5 : 6.2) / (hw * 2 * .92) : Math.max((portrait ? 5.6 : 4.1) / (vfov * 2 * .8), (portrait ? 3.4 : 5.9) / (hw * 2 * .5)); const dist = fit; const z = -(dist + (1 - inn) * 150 - out * (dist + 2) - hold * .5);
      const X = tall > .5 ? 0 : hw * dist * (portrait ? .42 : .405), Y = tall > .5 ? vfov * dist * (portrait ? .30 : .34) : 0; w.G.position.set((X + out * 4.6 + (1 - inn) * 16) - sh * 2 * hw * -z, (Y - (1 - inn) * 9 + Math.sin(now * .8 + i) * .035) - sv * 2 * vfov * -z, z); w.G.rotation.set(-ptr.sy * .10 + Math.sin(now * .5 + i) * .012, (tall > .5 ? 0 : -.24) - (1 - inn) * .7 + ptr.sx * .16 + Math.sin(now * .43 + i * 2) * .016 - out * .5, (1 - inn) * .22);
      w.u.uClear.value = ss(.2, .5, t) * (touch ? 1.3 : [.98, .98, 1.12][i]); const n = cam.matrixWorldInverse; w.u.uSunV.value.copy(U.uSun.value).transformDirection(n); w.u.uSunCol.value.set(...D.s).multiplyScalar(D.i * .4); w.u.uSkyC.value.set(...D.m).multiplyScalar(.5).addScaledVector(tmp2.set(...D.h), .55).multiplyScalar(D.am); w.u.uGainW.value = 1.06 / D.x; if (i === 1) { const k = clamp((t - .30) / .42) * 2.999, j = Math.floor(k); w.u.uA.value = seq[j]; w.u.uA2.value = seq[j + 1]; w.u.uX.value = ss(.25, .75, k - j); } });
    if (act !== live) { live = act; const v = vtex.image; if (act === 0) v.play().catch(() => {}); else v.pause(); } if (act === 0 && vid && vid.readyState > 2 && !vid.paused) W[0].u.uA.value = vtex;
    if (act >= 0 && ptr.on && !touch) { ray.setFromCamera(tmp2.set(ptr.x, ptr.y, .5), cam); const h = ray.intersectObject(W[act].pane)[0]; if (h) W[act].wipeAt(h.uv); else W[act].lift(); } if ((regrowT += dt) > .12) { regrowT = 0; if (act >= 0) W[act].regrow(); }

    /* ---- pictures ---- */
    R.info.reset(); const wet = low ? 1 - ss(20, 90, F[1]) : 0; GU.uReflA.value = wet; if (wet > .01) { vcam.copy(cam, false); vcam.position.set(cam.position.x, -cam.position.y, cam.position.z); vcam.up.set(0, -1, 0); const d = cam.getWorldDirection(tmp2); tmp.copy(vcam.position).add(e.set(d.x, -d.y, d.z)); vcam.up.set(0, 1, 0); vcam.lookAt(tmp); vcam.updateMatrixWorld(true); vcam.projectionMatrix.copy(cam.projectionMatrix); vcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse); GU.uReflM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(vcam.projectionMatrix).multiply(vcam.matrixWorldInverse); ground.visible = false; sky.position.copy(vcam.position); R.setRenderTarget(T.rf); R.clear(); R.render(scene, vcam); ground.visible = true; sky.position.copy(cam.position); R.shadowMap.autoUpdate = false; }
    R.setRenderTarget(T.s); R.clear(); R.render(scene, cam); R.shadowMap.autoUpdate = true;
    cu.uDepth.value = T.s.depthTexture; run(mC, T.c); const ru = mR.uniforms; ru.uCur.value = T.c.textures[0]; ru.uDist.value = T.c.textures[1]; ru.uHist.value = T.h0.texture; ru.uDOff.value.set(cu.uOff.value.x - prevOff.x, cu.uOff.value.y - prevOff.y); ru.uPrevVP.value.copy(prevVP); ru.uKeep.value = T.fresh ? 0 : .9; T.fresh = false; run(mR, T.h1);[T.h0, T.h1] = [T.h1, T.h0]; prevOff.copy(cu.uOff.value); prevVP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    mM.uniforms.uScene.value = T.s.texture; mM.uniforms.uDepth.value = T.s.depthTexture; mM.uniforms.uCloud.value = T.h0.texture; run(mM, T.m);
    let src = T.m; T.d.forEach((t, i) => { mD.uniforms.uT0.value = src.texture; mD.uniforms.uE.value.set(1 / src.width, 1 / src.height); mD.uniforms.uFirst.value = i ? 0 : 1; run(mD, t); src = t; }); for (let i = 4; i >= 0; i--) { mUp.uniforms.uT0.value = src.texture; mUp.uniforms.uT1.value = T.d[i].texture; mUp.uniforms.uE.value.set(1 / src.width, 1 / src.height); run(mUp, T.u[i]); src = T.u[i]; }
    const f = mF.uniforms; f.uT0.value = T.m.texture; f.uBloom.value = src.texture; f.uExp.value = D.x; f.uTime.value = now; f.uRush.value = clamp(Math.abs(pv) * .35, 0, .05); f.uIn.value = ss(0, 1, intro); run(mF, null);
  }

  function ui() {
    for (const s of parts) { const on = p >= s.a && p <= s.b, m = .016; if (on !== s.on) { s.el.classList.toggle('on', on); s.on = on; } if (on) { const a = s.a <= 0 ? 1 : ss(s.a, s.a + m, p), b = s.b >= 1 ? 1 : 1 - ss(s.b - m, s.b, p); s.el.style.opacity = Math.min(a, b).toFixed(3); s.el.style.setProperty('--y', ((1 - a) * 46 - (1 - b) * 46).toFixed(1) + 'px'); } }
    const ft = Math.round(clamp((FLY(p)[1] - GEAR) / 1036, 0, 1) * 3400) * 10; alt.textContent = ft < 30 ? 'On the ground' : ft.toLocaleString('en-US') + ' ft'; trackEl.style.transform = `scaleX(${p.toFixed(4)})`; let k = 0; stops.forEach((b, i) => { if (p >= +b.dataset.p - .03) k = i; }); stops.forEach((b, i) => { if (i === k) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  }

  R.compile(scene, cam); step();
  if (q.has('test')) { window.__w = { async at(t, n = 3, sz) { p = t; intro = 1; T.fresh = true; for (let i = 0; i < n; i++) draw(i ? .016 : .001, t); ui(); gl.finish(); return R.info.render.triangles; }, set lv(v) { lv = v; size(); }, setT(v) { now = v; }, get p() { return p; }, W, ptr }; load.classList.add('gone'); lenis.start(); return; }

  /* ---- sound: wind and engines, only when asked ---- */
  let au = null; const sb = $('#sound'); sb.addEventListener('click', () => { if (!au) { const a = new AudioContext(), b = a.createBuffer(1, a.sampleRate * 4, a.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .97 + (Math.random() * 2 - 1) * .03; d[i] = l * 6; } const mk = (type, f, g) => { const s = a.createBufferSource(); s.buffer = b; s.loop = true; const F = a.createBiquadFilter(); F.type = type; F.frequency.value = f; const G = a.createGain(); G.gain.value = g; s.connect(F).connect(G); s.start(0, Math.random() * 3); return { F, G }; }; const out = a.createGain(); out.gain.value = 0; out.connect(a.destination); const eng = mk('lowpass', 160, .5), wind = mk('bandpass', 700, .1); eng.G.connect(out); wind.G.connect(out); au = { a, out, eng, wind, on: false }; } au.on = !au.on; au.a.resume(); au.out.gain.setTargetAtTime(au.on ? .5 : 0, au.a.currentTime, .4); sb.setAttribute('aria-pressed', au.on); sb.textContent = au.on ? 'Sound on' : 'Sound off'; });

  canvas.addEventListener('webglcontextlost', ev => { ev.preventDefault(); R.setAnimationLoop(null); root.classList.remove('gl'); root.classList.add('flat'); });
  /* ---- go ---- */
  draw(.016, p); ui(); await new Promise(r => setTimeout(r, 60)); load.classList.add('gone'); lenis.start(); let last = performance.now(), acc = 0, cnt = 0, warm = 0, was = 0, from = lv, locked = false; vtex.image.load();
  R.setAnimationLoop(t => { const raw = t - last; last = t; const dt = clamp(raw / 1000, .001, .05); lenis.raf(t); draw(dt, prog()); ui(); if (au?.on) { const x = au.a.currentTime, th = ss(.07, .16, p) * (1 - ss(.93, 1, p) * .7); au.eng.F.frequency.setTargetAtTime(110 + th * 260 + Math.abs(pv) * 700, x, .3); au.eng.G.gain.setTargetAtTime(.25 + th * .5, x, .3); au.wind.G.gain.setTargetAtTime(ss(.16, .3, p) * .22 + Math.min(.3, Math.abs(pv) * 2), x, .3); }
    // keep it smooth: step the detail down when frames take too long
    if (warm++ > 50 && raw < 250 && !document.hidden) { acc += raw; if (++cnt === 45) { const m = acc / 45; acc = cnt = 0; if (q.has('q') || locked) return; if (was && m > was * .88) { lv = from; size(); locked = true; } else if (m > 22 && lv < LV.length - 1) { if (!was) from = lv; was = m; lv++; size(); warm = 0; } else was = 0; root.dataset.level = lv + (locked ? ' kept' : ''); } } });
}
