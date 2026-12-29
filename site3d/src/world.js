/* Ground, runways, lights, city, frosted windows. */
import * as THREE from 'three';
import { SKY } from './sky.js';
import { MARK } from './plane.js';
export const RB = -15600; // threshold of the arrival runway, in metres flown
const rnd = (() => { let s = 91; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

export function makeSky(U) {
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: `out vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position*100.,1.)).xyww; }`,
    fragmentShader: `in vec3 d; out vec4 o; uniform float uFull,uTime,uHill,uAur,uAst; uniform vec3 uBelow; uniform sampler2D uNz; ${SKY} void main(){ vec3 n=normalize(d); vec3 c=skyc(n,uFull);
      if(uFull>.5&&n.y>.015){ vec2 u=n.xz/(n.y+.09); float a=texture(uNz,u*vec2(.055,.016)+uTime*.00025).r, b=texture(uNz,u*vec2(.21,.045)-uTime*.0002).r, f=texture(uNz,u*vec2(.9,.13)).r; float ci=smoothstep(.44,.95,a*.62+b*.34+f*.12); float s=max(dot(n,uSun),0.); vec3 lit=mix(uBand,uHor,.55)*1.05+uSunC*min(uSunI,3.)*(.05+.42*pow(s,6.)); c=mix(c,lit,ci*.62*smoothstep(.015,.16,n.y)*(1.-.75*uStars)); }
      if(uFull>.5&&uAur>.01&&n.y>.02){ // northern lights: curtains, green at the foot and thin red-less teal above
        vec3 sum=vec3(0.); float jt=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); for(int i=0;i<20;i++){ if(float(i)>=uAst) break; float h=(float(i)+jt)/uAst; vec2 q=n.xz/(n.y+.10)*(.78+h*.62); vec2 wq=q*.055+vec2(uTime*.0011,-uTime*.0006); wq+=(texture(uNz,q*.021+uTime*.0007).r-.5)*.34; float r=texture(uNz,wq).r, rid=pow(smoothstep(.085,.0,abs(r-.5)),1.6); float ray=.45+.9*texture(uNz,vec2(q.x*.42+q.y*.13,uTime*.004)).r; float v=exp(-h*3.1)*smoothstep(0.,.07,h); sum+=mix(vec3(.10,1.,.42),vec3(.08,.52,.62),smoothstep(.15,.8,h))*rid*ray*v; }
        float side=smoothstep(.35,.62,texture(uNz,n.xz/(n.y+.6)*.12+uTime*.0004).r); c+=sum*(5.4/uAst)*uAur*(.35+.65*side)*smoothstep(.02,.16,n.y)*smoothstep(1.,.45,n.y); }
      if(uFull>.5&&n.y<.09&&uHill>.01){ float az=atan(n.x,-n.z), hy=n.y/max(length(n.xz),.01); vec3 hz=mix(uHor,uBand,.35)*.62+uMid*.10;
        for(int i=0;i<3;i++){ float f=float(i); vec2 q=vec2(az*(1.27+f*.32)+f*.37,.13+f*.21); float r=texture(uNz,q).r*.62+texture(uNz,q*3.7).r*.24+texture(uNz,q*13.).r*.09+texture(uNz,q*41.).r*.03; float top=(.052-f*.0135)*smoothstep(.16,.86,r)*uHill*(1.+.25*sin(az*2.+1.3+f))-.0006; float e=.0011; float in1=smoothstep(top+e,top-e,hy); float sn=max(dot(n,uSun),0.); vec3 cc=mix(hz,mix(uZen,vec3(.006,.009,.018),.58),.34+f*.27)+uSunC*min(uSunI,3.)*pow(sn,14.)*.07*(1.-f*.3); c=mix(c,cc,in1*smoothstep(.02,.35,uHill)); } }
      if(uFull>.5&&uStars>.5){ float md=dot(n,uSun), ang=acos(clamp(md,-1.,1.)); float R=.021; vec3 rr=normalize(cross(uSun,vec3(0.,1.,0.))), uu=cross(rr,uSun); vec2 mp=vec2(dot(n,rr),dot(n,uu))/R; float cr=texture(uNz,mp*.16+.3).r*.6+texture(uNz,mp*.5+.1).r*.4; float disc=smoothstep(1.02,.97,length(mp))*step(0.,md); vec3 mc=vec3(1.,.96,.88)*(.62+.75*smoothstep(.25,.75,cr))*(.55+.45*sqrt(max(1.-dot(mp,mp),0.)))*1.5; float k=smoothstep(.55,.95,uStars); c+=vec3(.55,.62,.85)*(exp(-ang*22.)*.34+exp(-ang*5.)*.07)*k; c=mix(c,mc,disc*k); }
      if(uFull<.5) c=mix(c,uBelow,smoothstep(.02,-.25,n.y)); o=vec4(c,1.); }` });
  const s = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 5), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}

export function makeGround(U) {
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U,
    vertexShader: `out vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
    fragmentShader: `precision highp float; in vec3 w; out vec4 o; uniform float uGo,uRB,uAmb,uReflA,uLand,uTime; uniform float uCityG,uCityZ; uniform vec3 uCC[15]; uniform sampler2D uRefl,uNoise2; uniform mat4 uReflM; uniform vec3 uCam; ${SKY}
    uniform float uRoll,uHigh,uTime2; uniform vec3 uRip[6]; uniform vec4 uWv; uniform float uRain,uSnow; float n2(vec2 p){ return texture(uNoise2,p).r; }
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
        u.x+=(n2(g*.9)-.5)*ro*.5; float rg=0.; for(int i=0;i<6;i++){ float ag=uTime2-uRip[i].z; if(ag<0.||ag>3.2) continue; vec2 dv=w.xz-uRip[i].xy; float d=length(dv), f=d-ag*4.6, wv=sin(f*4.2)*exp(-abs(f)*.95)*exp(-ag*1.25)*smoothstep(0.,.25,ag+.12)/(1.+d*.05); vec2 k=dv/max(d,.05)*wv; u+=vec2(k.x*.030,-k.y*.044+wv*.017); rg+=max(wv,0.); } if(uRain>.01&&dist<90.){ for(int j=0;j<2;j++){ vec2 cg=g*(j==0?.85:1.5)+float(j)*7.3, id=floor(cg); vec3 h=fract(sin(vec3(dot(id,vec2(127.1,311.7)),dot(id,vec2(269.5,183.3)),dot(id,vec2(419.2,371.9))))*43758.5453); float tt=fract(uTime2*1.25+h.z); vec2 dv=fract(cg)-(.3+.4*h.xy); float d=length(dv), f=d-tt*.42, wv=sin(f*46.)*exp(-abs(f)*17.)*(1.-tt)*(1.-tt)*uRain*exp(-dist*.035); u+=vec2(dv.x/max(d,.02)*.022,-dv.y/max(d,.02)*.030)*wv; rg+=max(wv,0.)*.35; } } vec3 r=vec3(0.); float ws=0.; for(int i=0;i<9;i++){ float k=(float(i)+.5+(n2(g*3.1+float(i)*.37)-.5))/9.; float wt=exp(-k*2.4); r+=textureLod(uRefl,vec2(u.x,u.y-(k-.12)*ro*4.),mix(1.6,.3,pud)).rgb*wt; ws+=wt; }
        float F=.03+.97*pow(1.-max(V.y,0.),5.); c=mix(c,r/ws,clamp((F+rg*.35)*mix(.34,.95,max(pud,min(rg*1.5,1.)))*mix(.12,1.,R)*uReflA,0.,1.)); }
      if(uSnow>.01){ float sp=n2(g*.021)*.5+n2(g*.13)*.32+fine*.18, track=mix(1.,.62+.38*smoothstep(9.,24.,ax),R), sn=smoothstep(1.02-uSnow*track,1.22-uSnow*track,sp+.32); c=mix(c,vec3(.80,.86,.95)*(amb*1.15+vec3(.045,.06,.095)+uSunC*uSunI*max(uSun.y,0.)*.9)*(.82+.3*fine),sn*.92); }
      // the aircraft sits on the ground: tyre contact and the shade below it
      float lowK=exp(-uHigh*.09), tk=exp(-uHigh*2.2), sh=0.; vec2 b=w.xz; sh+=.55*exp(-pow(b.x/2.7,2.)-pow(b.y/17.,4.)); float wx=abs(b.x); sh=max(sh,.42*(1.-smoothstep(13.,17.5,wx))*exp(-pow((b.y+1.6-wx*.42)/mix(4.4,1.5,min(wx/16.,1.)),2.)));
      float tc=0.; for(int i=0;i<3;i++){ vec2 q2=(b-(i==0?vec2(3.79,.9):i==1?vec2(-3.79,.9):vec2(0.,-12.1)))/(i==2?vec2(.62,.5):vec2(.95,.72)); tc=max(tc,exp(-dot(q2,q2)*1.1)); }
      c*=(1.-sh*lowK)*(1.-.9*tc*tk);
      if(uWv.w>.001){ float d=length(w.xz-uWv.xy), f=d-uWv.z, wob=(textureLod(uNoise2,w.xz*.09,0.).r-.5)*2.2; f+=wob; float wd=.7+uWv.z*.035, b1=exp(-f*f/(wd*wd))+.5*exp(-pow((f+wd*4.)/wd,2.))+.25*exp(-pow((f+wd*8.)/wd,2.)), tr=smoothstep(-8.-uWv.z*.7,0.,f)*smoothstep(1.5,-1.,f); c+=vec3(1.,.62,.22)*uWv.w*(b1*2.6+tr*.22)*(.35+.65*textureLod(uNoise2,w.xz*vec2(.35,.07)+.3,0.).r); }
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

export const LIT = 'uniform float uFront; uniform vec4 uWv; uniform float uWz;', LITB = '{ float wf=length(P.xz+vec2(0.,uWz)-uWv.xy)-uWv.z; G*=1.+16.*uWv.w*smoothstep(-95.,0.,wf)*smoothstep(10.,0.,wf); S*=1.+.9*uWv.w*smoothstep(-60.,0.,wf)*smoothstep(10.,0.,wf); } G*=step(uFront,P.z)*(1.+5.*exp(-max(P.z-uFront,0.)*.012)); ';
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
  const m = lightMat('in vec3 goal; uniform float uMorph,uMS,uBurst;  uniform vec3 uMP; uniform vec3 uPtr;', U, `
    if(goal.z>=0.&&uMorph>0.){ float k=clamp(uMorph*1.9-goal.z*.9,0.,1.); k=k*k*(3.-2.*k); vec3 T=uMP+vec3(goal.xy*uMS,(info.y-.5)*3.);
      T.xy+=vec2(sin(uTime*.7+info.y*40.),cos(uTime*.9+info.y*31.))*.16; vec2 a=T.xy-uPtr.xy; float l=length(a); T.xy+=a/max(l,.01)*uPtr.z*exp(-l*l*.012)*9.;
      if(uBurst>0.){ vec2 bd=normalize(goal.xy+vec2(sin(info.y*77.),cos(info.y*53.))*.22+1e-4); float sl=floor(info.y*3.), sp=(.34+sl*.30+fract(info.y*3.)*.11)*uMS; T.xy+=bd*uBurst*sp; T.y-=uBurst*uBurst*uMS*.26; T.z+=sin(info.y*91.)*uBurst*26.; } vec3 A=P; vec3 M=mix(A,T,k); M.y+=sin(k*3.1416)*(120.+info.y*260.); M.x+=sin(k*3.1416)*sin(info.y*50.)*160.; P=M; S=mix(S,.42,k); C=mix(C,vec3(1.,.62,.2)*(1.1+info.y*1.5),k); G=mix(uGain,1.,k); if(uBurst>0.){ float sl=floor(info.y*3.); vec3 hue=sl<.5?vec3(1.,.93,.80):sl<1.5?vec3(1.,.52,.10):vec3(.24,.52,1.); C=mix(C,hue*3.0,min(1.,uBurst*1.6)*k); G*=1.+uBurst*(1.6+sin(uTime*30.+info.y*200.)); S*=1.+uBurst*.5; } }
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

/* an airport beside each runway: terminal with lit glass, piers, a tower, hangars, light masts and parked aircraft */
export function makeAirport() {
  const G = new THREE.Group(), M = o => new THREE.MeshStandardMaterial({ roughness: .8, ...o }); const glassT = (nx, ny, seed) => { const c = document.createElement('canvas'); c.width = nx * 16; c.height = ny * 16; const x = c.getContext('2d'); x.fillStyle = '#04060c'; x.fillRect(0, 0, c.width, c.height); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const v = r(); if (v < .12) continue; const b = .35 + v * .65; x.fillStyle = `rgb(${255 * b | 0},${(206 + r() * 22) * b | 0},${(138 + r() * 50) * b | 0})`; x.fillRect(i * 16 + 1, j * 16 + 2, 14, 12); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping; return t; };
  const wall = M({ color: '#6f7788' }), roof = M({ color: '#aab1bd', roughness: .5, metalness: .3 }), dark = M({ color: '#252c3a' }), lit = []; const glow = (t, k) => { const m = new THREE.MeshStandardMaterial({ color: '#0a0f1a', roughness: .2, metalness: .1, emissive: '#ffffff', emissiveMap: t }); m.userData.k = k; lit.push(m); return m; };
  const box = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); G.add(o); return o; };
  const gA = glow(glassT(96, 5, 77), .85), gB = glow(glassT(40, 3, 1234), .85);
  for (const s of [1, -1]) {
    const X = s * 340;
    // main hall: long, with a wide curved roof
    box(46, 17, 360, gA, X, 8.5, 0); const r = new THREE.Mesh(new THREE.CylinderGeometry(62, 62, 384, 40, 1, false, -.52, 1.04), roof); r.rotation.x = Math.PI / 2; r.rotation.y = 0; r.scale.set(1, 1, .42); r.position.set(X, -4.4, 0); r.rotation.set(-Math.PI / 2, 0, 0); G.add(r); box(47, 1.2, 362, dark, X, 5.7, 0); box(47, 1, 362, dark, X, 11.4, 0);
    for (const z of [-250, 250]) { box(17, 9, 190, gB, X - s * 40, 6.5, z); box(19, 1, 194, roof, X - s * 40, 11.4, z); }
    // hangars
    for (const [z, w] of [[430, 70], [520, 70], [-430, 82]]) { box(60, 20, w, wall, X + s * 10, 10, z); const h = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 60, 28, 1, false, Math.PI / 2, Math.PI), roof); h.rotation.z = Math.PI / 2; h.rotation.y = 0; h.scale.set(.42, 1, 1); h.position.set(X + s * 10, 20, z); G.add(h); }
  }
  // the tower
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 5.2, 52, 24), wall); tw.position.set(-252, 26, 150); G.add(tw); const cabM = glow(glassT(28, 1, 9), 1.9), cab = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 6.6, 6, 24, 1, true), cabM); cab.position.set(-252, 55, 150); G.add(cab); const cap = new THREE.Mesh(new THREE.CylinderGeometry(7, 9.2, 1.6, 24), dark); cap.position.set(-252, 58.8, 150); G.add(cap); const low = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 3.6, 3.4, 24), dark); low.position.set(-252, 50.4, 150); G.add(low); const mast = new THREE.Mesh(new THREE.CylinderGeometry(.2, .3, 11, 8), dark); mast.position.set(-252, 65, 150); G.add(mast);
  // parked aircraft: simple, far away, in their own quiet colours
  const pw = M({ color: '#d6dbe3', roughness: .4 }), tails = ['#16233f', '#7d2b2b', '#2c5a52', '#c98a2f'].map(c => M({ color: c, roughness: .5 })); let k = 0; for (const s of [1, -1]) for (const z of [-290, -236, -60, 0, 60, 236, 290]) { const a = new THREE.Group(), f = new THREE.Mesh(new THREE.CapsuleGeometry(2, 29, 6, 18), pw); f.rotation.x = Math.PI / 2; a.add(f); const w = new THREE.Mesh(new THREE.BoxGeometry(33, .4, 4), pw); w.position.set(0, -.8, 1); a.add(w); for (const e of [1, -1]) { const n = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1, 3.6, 14), tails[k % 4]); n.rotation.x = Math.PI / 2; n.position.set(e * 5.6, -2, -.9); a.add(n); } const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(5.4, 0); sh.lineTo(6.6, 6.2); sh.lineTo(4.4, 6.2); sh.closePath(); const t = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .35, bevelEnabled: false }), tails[k++ % 4]); t.rotation.y = -Math.PI / 2; t.position.set(.17, 1.4, 9.6); a.add(t); const hs = new THREE.Mesh(new THREE.BoxGeometry(12, .25, 2.2), pw); hs.position.set(0, 1.1, 14.6); a.add(hs); a.position.set(s * (Math.abs(z) > 100 ? 246 : 252), 4, z); a.rotation.y = s * -Math.PI / 2; G.add(a); }
  const L = []; for (const s of [1, -1]) for (let z = -330; z <= 330; z += 55) { for (const e of [-1.6, 0, 1.6]) L.push([s * 262, 25, z + e, '#ffe9c4', 1.5, 15]); box(.35, 25, .35, dark, s * 262, 12.5, z); } for (const s of [1, -1]) for (let z = -340; z <= 340; z += 20) L.push([s * 225, .5, z, '#4f7dff', .3, 5]); L.push([-252, 71, 150, '#ff3322', 1, 16]);
  const P = points(L, lightMat()); G.add(P); G.traverse(o => { o.castShadow = false; o.receiveShadow = false; }); return { G, lit, P };
}

/* tall buildings in the middle of every district, drawn in one go */
export function makeSkyline(U) {
  const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0, .5, 0); const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...U, uK: { value: 1 } },
    vertexShader: `out vec3 q; out vec3 n; flat out float id; flat out vec3 sz; void main(){ sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); q=position*sz; n=normal; id=float(gl_InstanceID); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,
    fragmentShader: `precision highp float; in vec3 q; in vec3 n; flat in float id; flat in vec3 sz; out vec4 o; uniform float uK,uAmb,uTime; uniform vec3 uHor,uMid,uZen,uSunC; uniform float uSunI; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      void main(){ vec3 base=mix(vec3(.035,.042,.06),vec3(.08,.075,.075),h(vec2(id,3.))); vec3 c=base*(uMid+uHor)*uAmb*.8*(.6+.4*n.y); if(n.y<.5){ float u=abs(n.x)>.5?q.z:q.x; vec2 g=vec2(u/3.4,q.y/3.6), f=fract(g), i=floor(g); float w=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.3,f.y)*smoothstep(.86,.76,f.y); float r=h(i+id*17.3+n.xz*5.), fl=h(vec2(i.y,id)); float on=step(mix(.50,.72,h(vec2(id,21.))),r*.75+fl*.35); vec2 fw=fwidth(g); float far=clamp(max(fw.x,fw.y)*1.4,0.,1.); vec3 wc=mix(vec3(1.,.70,.36),vec3(.82,.90,1.),step(.78,h(vec2(id,9.)))); float bb=mix(.25,1.,h(vec2(id,5.)))*(abs(n.x)>.5?1.:.55); float hgt=q.y/sz.y; c+=wc*uK*bb*mix(w*on*(.35+r*.9),.075*(.5+.9*smoothstep(.35,.7,h(vec2(floor(q.y/11.),id)))),far); c+=wc*uK*.05*exp(-q.y*.09); c+=vec3(1.,.8,.55)*uK*.5*smoothstep(.975,.99,hgt)*step(.72,h(vec2(id,33.))); } else c+=vec3(1.,.12,.06)*uK*.0; o=vec4(c,1.); }` });
  const N = 330, o = new THREE.InstancedMesh(g, m, N), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), tips = []; let k = 0; while (k < N) { const c = CC[Math.floor(rnd() * CC.length)], r = Math.pow(rnd(), 1.4) * c[2] * .55, a = rnd() * 6.283, x = c[0] + Math.cos(a) * r, z = c[1] + Math.sin(a) * r; if (Math.abs(x) < 470) { if (rnd() < .02) k++; continue; } const near = 1 - r / (c[2] * .55), H = 22 + rnd() * 46 + Math.pow(near, 2.2) * rnd() * 170, w = 18 + rnd() * 26; Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), .35 + c[0] * .0002); M.compose(new THREE.Vector3(x, 0, z), Q, new THREE.Vector3(w, H, 16 + rnd() * 24)); o.setMatrixAt(k++, M); if (H > 95) tips.push([x, H + 3, z, '#ff3a28', 2.4, 9]); }
  o.frustumCulled = false; return { o, tips };
}
/* condensation trails: soft ribbons that always face you */
export function makeTrails() {
  const G = new THREE.Group(), m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, uniforms: { uTime: { value: 0 }, uK: { value: 0 }, uCol: { value: new THREE.Vector3() }, uNz: { value: null }, uDepth: { value: null } },
    vertexShader: `out vec2 v; out float dd; uniform float uTime; void main(){ v=uv; float L=uv.x*uv.x*620.; vec4 a=modelMatrix*vec4(0.,0.,L,1.), b=modelMatrix*vec4(0.,0.,L+1.,1.); vec3 dir=normalize(b.xyz-a.xyz), e=normalize(cameraPosition-a.xyz); vec3 s=normalize(cross(dir,e)); float w=.35+pow(uv.x,.9)*8.5; a.xyz+=s*(uv.y-.5)*2.*w; a.y-=uv.x*uv.x*10.; dd=length(cameraPosition-a.xyz); gl_Position=projectionMatrix*viewMatrix*a; }`,
    fragmentShader: `in vec2 v; in float dd; out vec4 o; uniform float uTime,uK; uniform vec3 uCol; uniform sampler2D uNz,uDepth; uniform vec2 uR; void main(){ if(gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float x=v.x*v.x*620., y=abs(v.y-.5)*2.; float n=texture(uNz,vec2(x*.004-uTime*.02,v.y*.35)).r*.7+texture(uNz,vec2(x*.021-uTime*.09,v.y*.9)).r*.45; float a=smoothstep(1.,.05,y+(n-.5)*.75)*smoothstep(.02,.14,v.x)*pow(1.-v.x,1.3)*.36; a*=smoothstep(8.,46.,dd)*uK; o=vec4(uCol,a); }` });
  for (const s of [1, -1]) { const g = new THREE.PlaneGeometry(1, 1, 90, 1); g.translate(.5, .5, 0); const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 6; o.position.set(5.75 * s, -2.28, 3); G.add(o); } return { G, m };
}

/* the big moment of an engine: sparks drawn in, the jet, and the pressure wave. Drawn after the clouds */
export function makeBlast() {
  const G = new THREE.Group(), U = { uTime: { value: 0 }, uDepth: { value: null }, uSuck: { value: 0 }, uJet: { value: 0 }, uWave: { value: 0 }, uH: { value: 900 } }, head = 'uniform sampler2D uDepth; bool hid(){ return gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r; }';
  const add = { glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: U };
  const n = 900, p = [], a = []; for (let i = 0; i < n; i++) { p.push(0, 0, 0); a.push(rnd(), rnd(), rnd(), rnd()); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.Float32BufferAttribute(a, 4));
  const sparks = new THREE.Points(g, new THREE.ShaderMaterial({ ...add, vertexShader: `in vec4 seed; uniform float uTime,uSuck,uH; out float k; void main(){ float t=fract(uTime*(.55+seed.x*.5)+seed.y*9.); float e=t*t; float r=mix(1.6+seed.z*5.2,.25+seed.z*.6,pow(e,.55)); float an=seed.w*6.283+e*7.+uTime*.6; vec3 P=vec3(cos(an)*r,sin(an)*r,mix(-7.5-seed.x*4.,.5,e)); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp((.035+seed.x*.05)*uH*projectionMatrix[1][1]/max(-m.z,.5),1.5,26.); k=smoothstep(0.,.25,t)*smoothstep(1.,.9,t)*uSuck*(.4+seed.z); }`, fragmentShader: `in float k; out vec4 o; ${head} void main(){ if(hid()) discard; float r=length(gl_PointCoord-.5)*2.; o=vec4(vec3(1.,.62,.2)*k*3.2*exp(-r*r*5.)*smoothstep(1.,.7,r),1.); }` }));
  const jg = new THREE.CylinderGeometry(1, 1, 1, 40, 60, true); jg.rotateX(Math.PI / 2); jg.translate(0, 0, .5); const jet = (r0, r1, L, c, pw) => new THREE.Mesh(jg, new THREE.ShaderMaterial({ ...add, side: THREE.DoubleSide, vertexShader: `out vec3 q,n,e; uniform float uJet,uTime; void main(){ float t=position.z; float w=mix(${r0.toFixed(2)},${r1.toFixed(2)},pow(t,.8))*(1.+.05*sin(t*40.-uTime*50.)*t); vec3 P=vec3(position.xy*w,3.4+t*${L.toFixed(1)}*uJet); q=vec3(position.xy,t); vec4 m=modelViewMatrix*vec4(P,1.); e=-m.xyz; n=normalMatrix*vec3(position.xy,0.); gl_Position=projectionMatrix*m; }`, fragmentShader: `in vec3 q,n,e; out vec4 o; uniform float uJet,uTime; ${head} void main(){ if(hid()) discard; float f=pow(abs(dot(normalize(n),normalize(e))),${pw.toFixed(1)}); float d=.62+.55*pow(.5+.5*cos(q.z*44.-uTime*3.),4.)*exp(-q.z*3.); float fl=.85+.15*sin(uTime*71.+q.z*30.); o=vec4(${c}*f*d*fl*pow(1.-q.z,1.6)*uJet*1.75,1.); }` }));
  const j1 = jet(.74, 2.1, 19, 'mix(vec3(1.6,.80,.26),vec3(1.4,.34,.06),q.z)', 1.6), j2 = jet(.40, .75, 11, 'mix(vec3(1.5,1.9,3.2),vec3(.7,.75,1.6),q.z)', 1.2);
  // the pressure wave: two rings that race outwards, one round the engine and one over the ground
  const ring = (rx, y, size, tint) => { const g = new THREE.PlaneGeometry(2, 2); g.rotateX(rx); const o = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...add, side: THREE.DoubleSide, vertexShader: `out vec2 v; uniform float uWave; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*${size.toFixed(1)},1.); }`, fragmentShader: `in vec2 v; out vec4 o; uniform float uWave,uTime; ${head} void main(){ if(uWave<=0.||hid()) discard; float r=length(v), a=atan(v.y,v.x), R=uWave*.97, d=r-R; float w=mix(.012,.05,uWave), e=exp(-d*d/(w*w)); float tail=smoothstep(R-.34,R,r)*step(r,R)*.05; o=vec4(${tint}*(e*2.1+tail)*pow(1.-uWave,1.25)*smoothstep(1.,.9,r),1.); }` })); o.position.y = y; return o; };
  const wave = ring(0, 0, 30, 'vec3(1.,.72,.38)'), wave2 = ring(-Math.PI / 2, -1.75, 60, 'vec3(.62,.74,1.)*.7');
  for (const o of [sparks, j1, j2, wave, wave2]) { o.frustumCulled = false; G.add(o); } return { G, U, wave2 };
}

/* reverse thrust: the engines blow the water on the runway forwards */
export function makeReverse(n = 420) {
  const p = [], a = []; for (let i = 0; i < n; i++) { p.push(i % 2 ? 5.75 : -5.75, .35 + rnd() * 1.2, -5.6); a.push(rnd(), rnd() * 2 - 1, rnd(), i % 2 ? 1 : -1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.Float32BufferAttribute(a, 4));
  const o = new THREE.Points(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uH: { value: 900 }, uV: { value: 0 }, uCol: { value: new THREE.Vector3() } },
    vertexShader: `in vec4 seed; uniform float uTime,uH,uV; out float a; void main(){ float t=fract(uTime*(.8+seed.x*.5)+seed.x*7.); vec3 P=position; P.x+=seed.w*t*(2.+seed.z*9.)+seed.y*t*2.; P.y+=t*(1.-t*.6)*(1.5+seed.z*4.6); P.z-=(1.-(1.-t)*(1.-t))*(9.+seed.z*13.); vec4 m=modelViewMatrix*vec4(P,1.); gl_Position=projectionMatrix*m; gl_PointSize=min((.5+t*4.2)*uH*projectionMatrix[1][1]*.5/max(-m.z,.5),uH*.34); a=smoothstep(0.,.08,t)*(1.-t)*(1.-t)*.24*uV; }`,
    fragmentShader: `in float a; out vec4 o; uniform vec3 uCol; void main(){ float r=length(gl_PointCoord-.5)*2.; o=vec4(uCol,a*smoothstep(1.,.1,r)); }` })); o.frustumCulled = false; o.renderOrder = 5; o.visible = false; return o;
}
/* one bolt of lightning, new every time: a jagged ribbon with side branches */
export function makeBolt() {
  const g = new THREE.BufferGeometry(), N = 900; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('k', new THREE.BufferAttribute(new Float32Array(N), 1).setUsage(THREE.DynamicDrawUsage));
  const U = { uDepth: { value: null }, uI: { value: 0 }, uP: { value: 1 } }, o = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: U, vertexShader: `in float k; out float q; void main(){ q=k; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, fragmentShader: `in float q; out vec4 o; uniform sampler2D uDepth; uniform float uI,uP; void main(){ if(gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float b=fract(q)*1.02, y=floor(q)/100.; if(y>uP) discard; o=vec4(vec3(.72,.84,1.3)*uI*b*17.,1.); }` })); o.frustumCulled = false; o.visible = false;
  const strike = (a, b, cam) => { const P = [], K = [], up = new THREE.Vector3(), d = new THREE.Vector3(), s = new THREE.Vector3(), e = new THREE.Vector3(); const path = (A, B, n, jit, w, br, y0, y1) => { const pts = []; for (let i = 0; i <= n; i++) { const t = i / n, v = A.clone().lerp(B, t), f = Math.sin(t * Math.PI) * .7 + .3; if (i && i < n) { v.x += (Math.random() - .5) * jit * f; v.z += (Math.random() - .5) * jit * f; v.y += (Math.random() - .5) * jit * .3; } pts.push(v); } for (let i = 0; i < n; i++) { const p = pts[i], q = pts[i + 1]; d.subVectors(q, p); e.subVectors(cam, p); s.crossVectors(d, e).normalize().multiplyScalar(w * (1 - i / n * .45)); const k = Math.round(mixn(y0, y1, i / n) * 100) + br; for (const v of [p.clone().add(s), p.clone().sub(s), q.clone().add(s), p.clone().sub(s), q.clone().sub(s), q.clone().add(s)]) { P.push(v.x, v.y, v.z); K.push(k); } if (br > .9 && Math.random() < .3) { const L = A.distanceTo(B) * (.12 + Math.random() * .22), z = q.clone().add(new THREE.Vector3((Math.random() - .5) * L * 1.5, -L * (.5 + Math.random() * .5), (Math.random() - .5) * L)); path(q, z, 5, jit * .5, w * .45, .38, mixn(y0, y1, i / n), Math.min(1, mixn(y0, y1, i / n) + .25)); } } }; const mixn = (x, y, t) => x + (y - x) * t; const dist = a.distanceTo(cam); path(a, b, 16, a.distanceTo(b) * .17, dist * .0016, .98, 0, 1); const n = Math.min(N, K.length); g.attributes.position.array.set(P.slice(0, n * 3)); g.attributes.k.array.set(K.slice(0, n)); g.attributes.position.needsUpdate = g.attributes.k.needsUpdate = true; g.setDrawRange(0, n - n % 3); };
  return { o, U, strike };
}

/* the aircraft rolls: two ribbons of vapour leave the wingtips and stay behind as a double helix */
export const ROLL = 2.7, rollAt = t => { t = Math.min(1, Math.max(0, t)); return 6.28318530718 * t * t * t * (t * (6 * t - 15) + 10) - .16 * Math.sin(3.14159265 * Math.min(1, t * 4)); };
export function makeRibbon() {
  const G = new THREE.Group(), U = { uT: { value: 9 }, uDir: { value: 1 }, uCol: { value: new THREE.Vector3(1, 1, 1) }, uDepth: { value: null } };
  const g = new THREE.PlaneGeometry(1, 1, 300, 1); g.translate(.5, .5, 0);
  for (const s of [1, -1]) {
    const o = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, uniforms: { ...U, uS: { value: s } },
      vertexShader: `out vec2 v; out float al; uniform float uT,uDir,uS; float A(float t){ t=clamp(t,0.,1.); return 6.28318530718*t*t*t*(t*(6.*t-15.)+10.)-.16*sin(3.14159265*min(1.,t*4.)); }
        vec3 at(float L){ float a=A((uT-L/62.)/${ROLL.toFixed(1)})*uDir, c=cos(a), s=sin(a); vec2 q=vec2(17.2*uS,1.6); return vec3(q.x*c-q.y*s,q.x*s+q.y*c-L*.012,4.8+L); }
        void main(){ v=uv; float L=uv.x*230.; vec4 a=modelMatrix*vec4(at(L),1.), b=modelMatrix*vec4(at(L+.6),1.); vec3 d=normalize(b.xyz-a.xyz), e=normalize(cameraPosition-a.xyz), n=normalize(cross(d,e)); a.xyz+=n*(uv.y-.5)*(.22+uv.x*2.6); float born=uT-L/62.; al=smoothstep(.05,.35,born)*smoothstep(${ROLL.toFixed(1)}+.15,${ROLL.toFixed(1)}-.5,born)*smoothstep(1.,.35,uv.x)*smoothstep(4.6,2.6,uT)*smoothstep(3.,14.,length(cameraPosition-a.xyz)); gl_Position=projectionMatrix*viewMatrix*a; }`,
      fragmentShader: `in vec2 v; in float al; out vec4 o; uniform vec3 uCol; uniform sampler2D uDepth; void main(){ if(gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float y=abs(v.y-.5)*2.; float a=exp(-y*y*3.2)*smoothstep(1.,.75,y); o=vec4(uCol*(1.+.5*exp(-y*y*14.)),a*al*.8); }` }));
    o.frustumCulled = false; o.renderOrder = 7; G.add(o);
  } return { G, U };
}

/* rain and snow: quads in a box that travels with the camera, drawn after the clouds. The landing lights catch them */
export function makeWeather(n) {
  const U = { uOff: { value: new THREE.Vector3() }, uVel: { value: new THREE.Vector3(0, -9, 0) }, uCam: { value: new THREE.Vector3() }, uLp: { value: new THREE.Vector3() }, uCol: { value: new THREE.Vector3() }, uBeam: { value: 0 }, uA: { value: 0 }, uKind: { value: 0 }, uTime: { value: 0 }, uDepth: { value: null } };
  const p = [], sd = [], ix = []; for (let i = 0; i < n; i++) { const a = [rnd(), rnd(), rnd(), rnd()]; for (const k of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(k[0], k[1], 0); sd.push(...a); } const o = i * 4; ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.Float32BufferAttribute(sd, 4)); g.setIndex(ix);
  const o = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, uniforms: U,
    vertexShader: `in vec4 seed; uniform vec3 uOff,uVel,uCam,uLp; uniform float uBeam,uA,uKind,uTime; out vec2 v; out float al,gl; void main(){ float k=seed.w<.42?1.:2.5; vec3 B=vec3(22.,15.,22.)*k; vec3 off=uOff*(.9+.2*fract(seed.w*17.)); vec3 P=mod(seed.xyz*B+off-uCam,B)-B*.5; v=position.xy; float d=length(P), sn=step(.5,uKind);
      if(sn>.5) P.xz+=vec2(sin(uTime*1.3+seed.x*40.),cos(uTime*1.1+seed.y*40.))*.35;
      vec3 ax=normalize(uVel), sd=normalize(cross(ax,normalize(P)+vec3(1e-4)));
      float len=sn>.5?0.:(.35+length(uVel)*.021), wd=sn>.5?(.013+.017*seed.x+d*.0011):(.0032+d*.00052);
      vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
      vec3 Q=sn>.5?P+rt*position.x*wd+(up*(position.y*2.-1.)+ax*min(length(uVel)*.004,.3)*(position.y-.5))*wd:P-ax*position.y*len+sd*position.x*wd;
      vec3 W=Q+uCam, q=W-uLp; float z=max(-q.z,0.), r=length(q.xy)/(.9+z*.16); gl=q.z<0.?exp(-r*r*1.4)*exp(-z*.045)*uBeam:0.;
      al=uA*smoothstep(.8,3.2,d)*(1.-smoothstep(.34*B.x,.5*B.x,d))*step(.03,W.y); gl_Position=projectionMatrix*viewMatrix*vec4(W,1.); }`,
    fragmentShader: `in vec2 v; in float al,gl; out vec4 o; uniform vec3 uCol; uniform float uKind; uniform sampler2D uDepth; void main(){ if(al<.004||gl_FragCoord.z>texelFetch(uDepth,ivec2(gl_FragCoord.xy),0).r) discard; float a=uKind>.5?smoothstep(1.,.25,length(vec2(v.x,v.y*2.-1.))):(1.-v.x*v.x)*smoothstep(0.,.3,v.y)*smoothstep(1.,.6,v.y); float base=uKind>.5?.85:.42; o=vec4(uCol*(uKind>.5?1.35:1.)+vec3(1.,.93,.78)*gl*3.,min(1.,a*al*(base+gl*.9))); }` }));
  o.frustumCulled = false; o.renderOrder = 8; o.visible = false; return { o, U };
}
