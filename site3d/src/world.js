/* Ground, runways, lights, city, frosted windows. */
import * as THREE from 'three';
import { SKY } from './sky.js';
import { MARK } from './plane.js';
export const RB = -15600; // threshold of the arrival runway, in metres flown
const rnd = (() => { let s = 91; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

export function makeSky(U) {
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: `out vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position*100.,1.)).xyww; }`,
    fragmentShader: `in vec3 d; out vec4 o; uniform float uFull,uTime; uniform vec3 uBelow; uniform sampler2D uNz; ${SKY} void main(){ vec3 n=normalize(d); vec3 c=skyc(n,uFull);
      if(uFull>.5&&n.y>.015){ vec2 u=n.xz/(n.y+.09); float a=texture(uNz,u*vec2(.055,.016)+uTime*.00025).r, b=texture(uNz,u*vec2(.21,.045)-uTime*.0002).r, f=texture(uNz,u*vec2(.9,.13)).r; float ci=smoothstep(.44,.95,a*.62+b*.34+f*.12); float s=max(dot(n,uSun),0.); vec3 lit=mix(uBand,uHor,.55)*1.05+uSunC*min(uSunI,3.)*(.05+.42*pow(s,6.)); c=mix(c,lit,ci*.62*smoothstep(.015,.16,n.y)*(1.-.75*uStars)); }
      if(uFull<.5) c=mix(c,uBelow,smoothstep(.02,-.25,n.y)); o=vec4(c,1.); }` });
  const s = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 5), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}

export function makeGround(U) {
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U,
    vertexShader: `out vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
    fragmentShader: `precision highp float; in vec3 w; out vec4 o; uniform float uGo,uRB,uAmb,uReflA,uLand,uTime; uniform float uCityG,uCityZ; uniform vec3 uCC[15]; uniform sampler2D uRefl,uNoise2; uniform mat4 uReflM; uniform vec3 uCam; ${SKY}
    uniform float uRoll,uHigh; float n2(vec2 p){ return texture(uNoise2,p).r; }
    float box(float x,float a,float b,float e){ return smoothstep(a-e,a+e,x)*(1.-smoothstep(b-e,b+e,x)); }
    void main(){
      vec2 g0=vec2(w.x,w.z-uGo), g=g0-vec2(0.,uRoll); float dist=length(w-uCam), e=.02+dist*.0016; vec3 V=normalize(uCam-w);
      float f=n2(g*.0021)*.6+n2(g*.017)*.4, fine=n2(g*.11), field=n2(floor(g/vec2(420.,330.))*.137);
      vec3 grass=mix(vec3(.020,.032,.024),vec3(.052,.066,.040),f*.7+field*.4); grass*=.75+.5*fine;
      // runway space: z runs away from the threshold
      float rA=box(g0.y,-2900.,160.,1.), rB=box(g0.y,uRB-2900.,uRB+90.,1.), rw=max(rA,rB), th=rA>.5?-20.-(-g.y)*1.:0.;
      float s=rA>.5?(60.-g0.y):(uRB-g.y), sd=s+(rA>.5?uRoll:0.); // metres from the threshold
      float ax=abs(w.x), R=rw*(1.-smoothstep(30.-e,30.+e,ax));
      float tw=box(g.x,-420.,0.,1.)*max(box(mod(g.y,900.),430.,456.,e),0.)*step(.5,rw); R=max(R,tw);
      vec3 asph=vec3(.028,.030,.036)*(.62+.8*fine)*(.85+.3*n2(g*.6)); 
      asph*=1.-.45*exp(-pow(ax-3.8,2.)/7.)*smoothstep(.15,.7,n2(vec2(g.x*.12,g.y*.004)));
      float slab=1.-.35*max(1.-smoothstep(0.,.10+e,abs(mod(g.y,15.)-7.5)),1.-smoothstep(0.,.08+e,abs(mod(g.x+3.75,7.5)-3.75))); asph*=mix(slab,1.,clamp(dist/160.,0.,1.));
      float in30=1.-step(30.,ax), paint=0.;
      paint=max(paint,(1.-smoothstep(.45,.45+e,ax))*box(mod(sd,60.),14.,46.,e*2.)*step(80.,s));
      paint=max(paint,1.-smoothstep(.45,.45+e,abs(ax-28.4)));
      paint=max(paint,box(s,10.,42.,.3)*(1.-smoothstep(.9,.9+e,abs(mod(ax,3.6)-1.8)))*step(1.8,ax)*step(ax,25.));
      paint=max(paint,(1.-smoothstep(3.4,3.4+e,abs(ax-10.)))*box(s,300.,352.,.3));
      paint=max(paint,(1.-smoothstep(1.4,1.4+e,abs(ax-11.)))*(box(s,150.,172.,.3)+box(s,450.,472.,.3)+box(s,600.,622.,.3)));
      if(rA>.5) paint=s>100.?max((1.-smoothstep(.45,.45+e,ax))*box(mod(sd,60.),14.,46.,e*2.),1.-smoothstep(.45,.45+e,abs(ax-28.4))):paint;
      paint*=in30*rw*(.55+.45*smoothstep(.2,.55,n2(g*.23)));
      vec3 alb=mix(grass,asph,R); alb=mix(alb,vec3(.42,.43,.45),paint*.85);
      vec3 amb=(uMid*.7+uHor*.5+uZen*.3)*uAmb*.75, c=alb*(amb*1.25+vec3(.03,.045,.08)*uAmb+uSunC*uSunI*max(uSun.y,0.)*1.1);
      // the landing light, a pool ahead of the nose
      vec2 q=vec2(w.x,w.z+46.)/vec2(13.,34.); c+=alb*vec3(1.,.94,.8)*uLand*5.*exp(-dot(q,q)*1.6);
      if(uCityG>.01){ vec2 k=vec2(g0.x,g0.y-uCityZ); float gl=0.; for(int i=0;i<15;i++){ vec2 h=k-uCC[i].xy; gl+=exp(-dot(h,h)/(uCC[i].z*uCC[i].z*.34)); } vec2 st=abs(fract(mat2(.94,.34,-.34,.94)*k/165.)-.5); float ro=smoothstep(.055+dist*.00002,.0,min(st.x,st.y)); c+=vec3(1.,.52,.20)*min(gl,1.4)*uCityG*(.02+.10*f*f+.42*ro*(.3+f))*smoothstep(140.,330.,ax); }
      // wet tarmac: a mirrored picture, smeared towards the eye
      if(uReflA>.01){ vec4 pr=uReflM*vec4(w.x,0.,w.z,1.); vec2 u=pr.xy/pr.w; float pud=smoothstep(.38,.62,n2(g*.013+.2)*.6+n2(g*.05)*.4); float ro=mix(.030,.006,pud);
        u.x+=(n2(g*.9)-.5)*ro*.5; vec3 r=vec3(0.); float ws=0.; for(int i=0;i<9;i++){ float k=(float(i)+.5+(n2(g*3.1+float(i)*.37)-.5))/9.; float wt=exp(-k*2.4); r+=textureLod(uRefl,vec2(u.x,u.y-(k-.12)*ro*4.),mix(1.6,.3,pud)).rgb*wt; ws+=wt; }
        float F=.03+.97*pow(1.-max(V.y,0.),5.); c=mix(c,r/ws,clamp(F*mix(.34,.95,pud)*mix(.12,1.,R)*uReflA,0.,1.)); }
      // the aircraft sits on the ground: tyre contact and the shade below it
      float lowK=exp(-uHigh*.09), tk=exp(-uHigh*2.2), sh=0.; vec2 b=w.xz; sh+=.55*exp(-pow(b.x/2.7,2.)-pow(b.y/17.,4.)); float wx=abs(b.x); sh=max(sh,.42*(1.-smoothstep(13.,17.5,wx))*exp(-pow((b.y+1.6-wx*.42)/mix(4.4,1.5,min(wx/16.,1.)),2.)));
      float tc=0.; for(int i=0;i<3;i++){ vec2 q2=(b-(i==0?vec2(3.79,.9):i==1?vec2(-3.79,.9):vec2(0.,-12.1)))/(i==2?vec2(.62,.5):vec2(.95,.72)); tc=max(tc,exp(-dot(q2,q2)*1.1)); }
      c*=(1.-sh*lowK)*(1.-.9*tc*tk);
      o=vec4(c,1.); }` });
  const s = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), m); s.rotation.x = -Math.PI / 2; return s;
}

/* one shader for every light in the world */
export function lightMat(extra = '', uniforms = {}, body = '') {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uH: { value: 900 }, uGain: { value: 1 }, uTime: { value: 0 }, ...uniforms },
    vertexShader: `in vec3 color; in vec2 info; out vec3 c; uniform float uH,uGain,uTime; ${extra} void main(){ vec3 P=position; vec3 C=color; float S=info.x,G=uGain; ${body} vec4 m=viewMatrix*modelMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; float d=max(-m.z,.1); float s=S*uH*projectionMatrix[1][1]*.5/d*2.; float kk=clamp(s/2.2,.06,1.); gl_PointSize=clamp(max(s,2.2),0.,uH*.09); c=C*G*kk*exp(-d*.00011); }`,
    fragmentShader: `in vec3 c; out vec4 o; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=exp(-r*r*16.)+.05*exp(-r*r*2.6); a*=smoothstep(1.,.7,r); o=vec4(c*a,1.); }` });
}
export function points(list, mat) { const g = new THREE.BufferGeometry(), p = [], c = [], f = []; const C = new THREE.Color(); for (const q of list) { p.push(q[0], q[1], q[2]); C.set(q[3]); c.push(C.r * q[5], C.g * q[5], C.b * q[5]); f.push(q[4], q[6] || 0); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('info', new THREE.Float32BufferAttribute(f, 2)); const o = new THREE.Points(g, mat); o.frustumCulled = false; return o; }

export function runwayLights() {
  const L = [], W = '#ffe2b0', B = '#5a86ff';
  for (const z0 of [60, RB]) {
    for (let s = 0; s <= 2800; s += 40) { for (const x of [-31.5, 31.5]) L.push([x, .35, z0 - s, s > 2200 ? '#ffb347' : W, .42, 9, z0 > 0 && s > 100 ? 40 : 0]); if (s > 60 && s % 40 === 0) L.push([0, .08, z0 - s - 20, '#fff4e0', .2, 5, z0 > 0 ? 40 : 0]); }
    for (let x = -30; x <= 30; x += 3) { L.push([x, .3, z0 + 3, '#38ff8a', .36, 7]); L.push([x, .3, z0 - 2820, '#ff3a2c', .36, 7]); }
    for (let s = 30; s < 900; s += 20) for (const x of [9, 11, 13]) if (s % 20 === 10) { z0 < 0 && L.push([x, .1, z0 - s, W, .2, 5], [-x, .1, z0 - s, W, .2, 5]); }
    for (let s = 40; s <= 860; s += 30) { for (let x = -4; x <= 4; x += 2) L.push([x, .6, z0 + s + (z0 > 0 ? 130 : 0), '#fff1d6', .45, 10]); if (s === 310) for (let x = -26; x <= 26; x += 2.6) L.push([x, .6, z0 + s + (z0 > 0 ? 130 : 0), '#fff1d6', .45, 10]); }
    for (let i = 0; i < 4; i++) L.push([-46 - i * 5, .7, z0 - 330, i < 2 ? '#ffffff' : '#ff4030', .5, 14]);
    for (let s = 0; s < 2700; s += 50) for (const x of [-150, -178]) L.push([x, .3, z0 - s, B, .3, 5, z0 > 0 ? 50 : 0]);
  }
  return L;
}

export const CC = [[-2600, -13800, 1500], [2300, -15100, 1700], [-1500, -17600, 1300], [900, -19000, 1900], [4300, -13000, 1300], [-4300, -16200, 1500], [3600, -18200, 1500], [-900, -11900, 900], [1300, -11200, 800], [-760, -14250, 560], [820, -13700, 640], [-700, -12900, 620], [640, -12300, 600], [-900, -15080, 520], [980, -14900, 520]];
/* the city: 24 000 lights. About half of them can leave their street and become the mark */
export function makeCity(n, U) {
  const C = CC; /* [[-2600, -13800, 1500], [2300, -15100, 1700], [-1500, -17600, 1300], [900, -19000, 1900], [4300, -13000, 1300], [-4300, -16200, 1500], [3600, -18200, 1500], [-900, -11900, 900], [1300, -11200, 800]]; */
  const cv = document.createElement('canvas'); cv.width = cv.height = 480; const x = cv.getContext('2d', { willReadFrequently: true }); x.scale(20, 20); x.fill(new Path2D(MARK)); const D = x.getImageData(0, 0, 480, 480).data, T = []; for (let j = 0; j < 480; j += 2) for (let i = 0; i < 480; i += 2) if (D[(j * 480 + i) * 4 + 3] > 128) T.push([i / 480 - .5, .5 - j / 480]);
  const p = [], c = [], f = [], t = [], K = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const k = C[Math.min(C.length - 1, Math.floor(rnd() * C.length))], a = rnd() * 6.283, r = Math.pow(rnd(), .72) * k[2], th = .35 + k[0] * .0002; let u = Math.cos(a) * r, v = Math.sin(a) * r; const big = rnd() < .3;
    if (rnd() < .5) u = Math.round(u / (big ? 330 : 82)) * (big ? 330 : 82) + (rnd() - .5) * 7; else v = Math.round(v / (big ? 330 : 82)) * (big ? 330 : 82) + (rnd() - .5) * 7;
    let X = k[0] + u * Math.cos(th) - v * Math.sin(th), Z = k[1] + u * Math.sin(th) + v * Math.cos(th); const mg = Z > RB + 900 ? 120 : 250; if (Math.abs(X) < mg) X += Math.sign(X || 1) * (mg + 20);
    p.push(X, 3 + rnd() * rnd() * 34, Z); const w = rnd(); K.set(w < .62 ? '#ffab52' : w < .86 ? '#ffe3b8' : w < .95 ? '#cfe0ff' : w < .985 ? '#ff5038' : '#54e0b0'); const b = (big ? 2.1 : 1) * (.6 + rnd() * 1.6); c.push(K.r * b, K.g * b, K.b * b); f.push(1.1 + rnd() * 1.4, rnd());
    const q = T[Math.floor(rnd() * T.length)]; t.push(q[0] + (rnd() - .5) * .004, q[1] + (rnd() - .5) * .004, i % 2 ? rnd() : -1);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('info', new THREE.Float32BufferAttribute(f, 2)); g.setAttribute('goal', new THREE.Float32BufferAttribute(t, 3));
  const m = lightMat('in vec3 goal; uniform float uMorph,uMS; uniform vec3 uMP; uniform vec3 uPtr;', U, `
    if(goal.z>=0.&&uMorph>0.){ float k=clamp(uMorph*1.9-goal.z*.9,0.,1.); k=k*k*(3.-2.*k); vec3 T=uMP+vec3(goal.xy*uMS,(info.y-.5)*3.);
      T.xy+=vec2(sin(uTime*.7+info.y*40.),cos(uTime*.9+info.y*31.))*.16; vec2 a=T.xy-uPtr.xy; float l=length(a); T.xy+=a/max(l,.01)*uPtr.z*exp(-l*l*.012)*9.;
      vec3 A=P; vec3 M=mix(A,T,k); M.y+=sin(k*3.1416)*(120.+info.y*260.); M.x+=sin(k*3.1416)*sin(info.y*50.)*160.; P=M; S=mix(S,.42,k); C=mix(C,vec3(1.,.62,.2)*(1.1+info.y*1.5),k); G=mix(uGain,1.,k); }
    G*=.8+.2*sin(uTime*(1.+info.y*3.)+info.y*90.);`);
  const o = new THREE.Points(g, m); o.frustumCulled = false; return o;
}

/* a cabin window with the app behind frosted glass */
const rr = (w, h, r) => { const s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5); return s; };
export function makeWindow({ w, h, r, tex, tex2, frost, crop }) {
  const G = new THREE.Group(), ring = (o, i, d, z, mat, b) => { const s = rr(w + o * 2, h + o * 2, r + o); s.holes.push(new THREE.Path(rr(w + i * 2, h + i * 2, Math.max(.05, r + i)).getPoints(24))); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 6, curveSegments: 28 }); const m = new THREE.Mesh(g, mat); m.position.z = z; G.add(m); return m; };
  ring(.44, .1, .16, -.02, new THREE.MeshPhysicalMaterial({ color: '#eceff3', roughness: .5, clearcoat: .35, clearcoatRoughness: .35, envMapIntensity: .62, emissive: '#fff6ea', emissiveIntensity: .13 }), .075);
  ring(.07, .0, .06, .0, new THREE.MeshPhysicalMaterial({ color: '#141b2b', roughness: .5 }), .03);
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = Math.round(256 * h / w); const cx = cv.getContext('2d', { willReadFrequently: false }); cx.fillStyle = '#000'; cx.fillRect(0, 0, cv.width, cv.height); const wipe = new THREE.CanvasTexture(cv);
  const u = { uA: { value: tex }, uA2: { value: tex2 || tex }, uX: { value: 0 }, uFrost: { value: frost }, uWipe: { value: wipe }, uClear: { value: 0 }, uSz: { value: new THREE.Vector2(w, h) }, uRad: { value: r }, uSunV: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Vector3(1, 1, 1) }, uSkyC: { value: new THREE.Vector3(1, 1, 1) }, uCrop: { value: new THREE.Vector4(...(crop || [0, 0, 1, 1])) }, uGainW: { value: 1 } };
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: u, vertexShader: `out vec2 v; out vec3 n,e; void main(){ v=uv; vec4 m=modelViewMatrix*vec4(position,1.); e=-m.xyz; n=normalMatrix*vec3(0.,0.,1.); gl_Position=projectionMatrix*m; }`,
    fragmentShader: `in vec2 v; in vec3 n,e; out vec4 o; uniform sampler2D uA,uA2,uFrost,uWipe; uniform float uX,uClear,uRad,uGainW; uniform vec2 uSz; uniform vec3 uSunV,uSunCol,uSkyC; uniform vec4 uCrop;
      float F(vec2 p){ return texture(uFrost,p).r; }
      void main(){ vec2 q=abs((v-.5)*uSz)-uSz*.5+uRad; if(length(max(q,0.))+min(max(q.x,q.y),0.)>uRad) discard;
        float ed=-(length(max(q,0.))+min(max(q.x,q.y),0.)-uRad); vec3 N=normalize(n),E=normalize(e); vec2 fu=(v-.5)*uSz*.21+.5;
        float f=F(fu),f2=F(fu*2.3+.31); vec2 gr=vec2(F(fu+vec2(.003,0.))-F(fu-vec2(.003,0.)),F(fu+vec2(0.,.003))-F(fu-vec2(0.,.003)));
        vec2 c=(v-.5)*vec2(1.,1.)*2.; float mid=1.-smoothstep(uClear-.35,uClear+.12,length(c)*.82), w=max(texture(uWipe,v).r,mid);
        float ice=clamp(1.15-ed*.32,.55,1.15); ice=smoothstep(w*1.7-.25,w*1.7+.28,ice*.55+f*.62+f2*.14);
        vec2 par=E.xy*.03; vec2 u=uCrop.xy+(v-par*.4)*uCrop.zw; vec2 b=u+gr*.10*ice; float lod=ice*6.2;
        vec3 a=mix(textureLod(uA,b,lod).rgb,textureLod(uA2,b,lod).rgb,uX)*uGainW;
        vec3 fr=uSkyC*(.42+.75*f)+uSunCol*pow(max(dot(normalize(N+vec3(gr*7.,0.)),normalize(uSunV+E)),0.),26.)*1.6*f;
        vec3 col=mix(a,mix(a,fr,.36+.52*smoothstep(.12,.75,f*.8+f2*.35)),ice);
        float gl=pow(1.-max(dot(N,E),0.),4.); col+=uSkyC*gl*.6; col+=uSkyC*.07*smoothstep(.02,.0,abs(fract((v.x+v.y*.35)*.8+.12)-.5)-.09)*(1.-ice);
        col*=mix(.35,1.,smoothstep(0.,.14,ed)); o=vec4(col,1.); }` }));
  pane.position.z = -.02; G.add(pane);
  const back = new THREE.Mesh(new THREE.ShapeGeometry(rr(w + .5, h + .5, r + .25), 20), new THREE.MeshStandardMaterial({ color: '#0b101c', side: THREE.BackSide })); back.position.z = -.06; G.add(back);
  let last = null; const wipeAt = uv => { const X = uv.x * cv.width, Y = (1 - uv.y) * cv.height, R = 30; cx.globalCompositeOperation = 'lighter'; const a = last || [X, Y], n = Math.max(1, Math.ceil(Math.hypot(X - a[0], Y - a[1]) / 7)); for (let i = 1; i <= n; i++) { const x = a[0] + (X - a[0]) * i / n, y = a[1] + (Y - a[1]) * i / n, g = cx.createRadialGradient(x, y, 2, x, y, R); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = g; cx.fillRect(x - R, y - R, R * 2, R * 2); } last = [X, Y]; wipe.needsUpdate = true; };
  const regrow = () => { cx.globalCompositeOperation = 'source-over'; cx.fillStyle = 'rgba(0,0,0,.02)'; cx.fillRect(0, 0, cv.width, cv.height); wipe.needsUpdate = true; };
  return { G, pane, u, wipeAt, regrow, lift: () => { last = null; } };
}

/* water thrown up by the tyres */
export function makeSpray(n = 420) {
  const p = [], a = []; for (let i = 0; i < n; i++) { const k = i % 5; p.push(...(k === 4 ? [0, .15, -11.7] : [k % 2 ? 3.79 : -3.79, .15, 1.3])); a.push(rnd(), rnd() * 2 - 1, rnd(), k === 4 ? .5 : 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.Float32BufferAttribute(a, 4));
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uH: { value: 900 }, uV: { value: 0 }, uCol: { value: new THREE.Vector3() } },
    vertexShader: `in vec4 seed; uniform float uTime,uH,uV; out float a; void main(){ float t=fract(uTime*(1.1+seed.x*.5)+seed.x*7.); vec3 P=position; P.x+=seed.y*(.35+t*2.6)*seed.w; P.y+=(t*(1.-t*.75)*4.2*(.35+seed.z))*seed.w*uV; P.z+=t*24.*uV*(.6+seed.z*.5); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=min((.35+t*2.6)*seed.w*uH*projectionMatrix[1][1]*.5/max(-m.z,.5),uH*.3); a=smoothstep(0.,.06,t)*(1.-t)*(1.-t)*.30*uV; }`,
    fragmentShader: `in float a; out vec4 o; uniform vec3 uCol; void main(){ float r=length(gl_PointCoord-.5)*2.; o=vec4(uCol,a*smoothstep(1.,.1,r)); }` });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; return o;
}
