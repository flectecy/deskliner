/* Ray traced reflections for the paint and the polished metal. For every pixel one ray leaves the skin:
   it can hit the aircraft itself (hull, engines, wings), the clouds (marched), the wet runway or the sky. */
import { SKY } from './sky.js';
import { DENS } from './clouds.js';
const HEAD = /* glsl */`
precision highp sampler3D;
uniform mat4 uShipI; uniform vec3 uLA[3],uLB[3],uLO[3]; uniform float uLF,uLG,uCab,uGA,uGB; uniform float uRT,uB,uT,uCov,uSig,uLowG,uFrame,uAmbT; uniform vec2 uOff; uniform sampler3D uN;
${SKY}${DENS}
float capZ(vec3 ro,vec3 rd,vec3 c,float a,float b,float r){ ro-=c; float A=dot(rd.xy,rd.xy),B=dot(ro.xy,rd.xy),C=dot(ro.xy,ro.xy)-r*r,h=B*B-A*C; if(h<0.||A<1e-5) return -1.; float t=(-B-sqrt(h))/A,z=ro.z+rd.z*t; return (t>.02&&z>a&&z<b)?t:-1.; }
vec3 traceW(vec3 P,vec3 R,vec3 Ng){
  vec3 ro=(uShipI*vec4(P,1.)).xyz+mat3(uShipI)*Ng*.03, rd=mat3(uShipI)*R; float t=1e9; vec3 n=vec3(0.),al=vec3(0.);
  float h=capZ(ro,rd,vec3(0.),-15.2,10.,2.02); if(h>0.){ t=h; vec3 q=ro+rd*h; n=vec3(q.xy/2.02,0.); al=q.y<-1.1?uLB[0]:vec3(.80,.82,.85); if(abs(q.y-.62)<.17&&fract(q.z/.533)<.42) al=vec3(.03); }
  for(int i=0;i<2;i++){ float s=i==0?1.:-1.; float e=capZ(ro,rd,vec3(5.75*s,-2.28,-5.1),.0,3.2,1.28); if(e>0.&&e<t){ t=e; vec3 q=ro+rd*e-vec3(5.75*s,-2.28,0.); n=vec3(q.xy/1.28,0.); al=uLB[0]; }
    vec3 pn=vec3(-.089*s,1.,0.); float dn=dot(pn,rd); if(abs(dn)>1e-4){ float w=(-1.1-dot(pn,ro))/dn; vec3 q=ro+rd*w; float x=q.x*s; if(w>.35&&w<t&&x>1.9&&x<16.3){ float le=x<6.4?-4.7+(x-1.9)*.522:-2.35+(x-6.4)*.536, te=x<6.4?2.6-(x-1.9)*.18:1.8+(x-6.4)*.29; if(q.z>le&&q.z<te){ t=w; n=dn>0.?-pn:pn; al=vec3(.42,.47,.54); } } } }
  if(t<1e8){ al=mix(al,vec3(.95,.54,.15)*max(.25,step(.1,al.r+al.b)),uGB); vec3 nw=normalize(transpose(mat3(uShipI))*n); vec3 amb=mix(uHor*.35+uMid*.1,uMid*.7+uZen*.5,nw.y*.5+.5)*uAmbT; return al*(amb+uSunC*uSunI*max(dot(nw,uSun),0.)*.42); }
  vec3 c; float wet=0.; vec3 d=R,o=P;
  if(R.y<-.004&&uLowG>.5){ float g=-P.y/R.y; o=P+R*g; d=vec3(R.x,-R.y,R.z); wet=1.; }
  c=skyc(normalize(d),0.);
  float a=(uB-o.y)/d.y,b=(uT-o.y)/d.y,t0=max(min(a,b),0.),t1=min(max(a,b),6000.);
  if(t1>t0&&t0<6000.){ float T=1.,st=(t1-t0)/18.; st=min(st,150.); vec3 L=vec3(0.); float x=t0+st*.5; for(int i=0;i<18;i++){ vec3 p=o+d*x; float k=dens(p,false); if(k>.01){ float sh=dens(p+uSun*60.,false); vec3 s=uSunC*uSunI*exp(-sh*2.6)*.62+mix(mix(uHor,uMid,.45)*.6,mix(uZen,uMid,.6)*1.1,smoothstep(uB,uT,p.y))*uAmbT; float e=exp(-k*uSig*st); L+=T*(1.-e)*s; T*=e; } x+=st; if(T<.05) break; } float fg=exp(-t0/5200.); c=mix(c,c*T+L,fg); }
  if(wet>.5){ float F=.05+.6*pow(1.-max(-R.y,0.),4.); c=c*F+vec3(.012,.013,.016)*uAmbT; }
  return c; }
`;
export function traced(m, U, f0) {
  m.envMapIntensity = f0 > .5 ? .0 : (m.envMapIntensity ?? 1); if ('clearcoat' in m && f0 < .5) m.clearcoat = 0;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <color_fragment>', `#include <color_fragment>
    vec3 lvP=(uShipI*vec4(cameraPosition-transpose(mat3(viewMatrix))*vViewPosition,1.)).xyz; float lvE=0.,lvG=0.; vec3 lvC=vec3(1.);
    { vec3 d0=diffuseColor.rgb; float m0=1.-smoothstep(.022,.085,distance(d0,uLO[0])), m1=1.-smoothstep(.10,.22,distance(d0,uLO[1])), m2=1.-smoothstep(.14,.40,distance(d0,uLO[2])); m0*=smoothstep(.055,.10,d0.b); m1*=1.-m0; float zf=uLF+sin(lvP.y*2.6+lvP.x*1.7)*.35+sin(lvP.y*7.1)*.12, k=smoothstep(zf-.10,zf+.10,lvP.z); vec3 a=d0+(uLA[0]-uLO[0])*m0+(uLA[1]-uLO[1])*m1+(uLA[2]-uLO[2])*m2, b=d0+(uLB[0]-uLO[0])*m0+(uLB[1]-uLO[1])*m1+(uLB[2]-uLO[2])*m2; diffuseColor.rgb=max(mix(a,b,k),0.); float mk=max(max(m0,m1),m2); lvG=mix(uGA,uGB,k)*max(mk,smoothstep(.05,.22,dot(d0,vec3(.33)))); lvC=mix(vec3(1.,.575,.17),vec3(1.,.76,.40),m2); lvC=mix(lvC,vec3(.95,.45,.09),m1); float tx=m0*step(-.2,lvP.y)*step(lvP.z,9.)*step(abs(lvP.x),2.3); lvC=mix(lvC,vec3(.74,.34,.055),m0); lvC=mix(lvC,vec3(.035,.018,.008),tx); diffuseColor.rgb=mix(diffuseColor.rgb,lvC*.58,lvG); float e=lvP.z-zf; lvE=(exp(-e*e*14.)*2.6+exp(-max(e,0.)*1.1)*step(0.,e)*.35)*uLG; }`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
    totalEmissiveRadiance*=smoothstep(uCab+.3,uCab-.3,lvP.z)*(1.+5.*exp(-pow((lvP.z-uCab+1.)*.55,2.))); totalEmissiveRadiance+=mix(uLB[2],vec3(1.,.9,.75),.35)*lvE;`).replace('#include <opaque_fragment>', `
    if(uRT>.5||lvG>.01){ mat3 Vt=transpose(mat3(viewMatrix)); vec3 Nw=normalize(Vt*normal),Pw=cameraPosition-Vt*vViewPosition,Vw=normalize(cameraPosition-Pw); float nv=max(dot(Nw,Vw),0.); vec3 Rw=reflect(-Vw,Nw); float f0v=${f0 > .5 ? f0.toFixed(3) : `mix(.13,${f0.toFixed(3)},smoothstep(.06,.2,roughnessFactor))`}; float F=f0v+(1.-f0v)*pow(1.-nv,5.)*.92; F=mix(F,.60+.40*pow(1.-nv,4.),lvG); if(uRT<.5) F*=lvG; vec3 tr; if(uRT>.5) tr=traceW(Pw,Rw,Nw); else { vec3 q=Rw; float up=smoothstep(-.06,.05,q.y); q.y=abs(q.y); float cl=texture(uN,vec3(q.xz/(q.y+.35)*.16+uOff*.00002,.3)).r; tr=skyc(normalize(q),0.)*mix(.32,1.,up)*(.72+.62*smoothstep(.35,.7,cl)); } tr=mix(tr,mix(tr,vec3(dot(tr,vec3(.35,.45,.2))),.72)*lvC*2.0+lvC*.055,lvG); float sp=max(dot(Rw,uSun),0.); tr+=uSunC*min(uSunI,3.)*(pow(sp,900.)*5.+pow(sp,90.)*.25); outgoingLight=mix(outgoingLight,tr${f0 > .5 ? '*vec3(.93,.95,1.)' : ''},F); }
    #include <opaque_fragment>`); };
  const obc = m.onBeforeCompile; m.onBeforeCompile = s => { obc(s); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
uniform float uFlex; uniform vec4 uHits[8]; attribute vec4 aC; attribute vec3 aN; float gA=0.,gR=0.; vec3 gX=vec3(0.,1.,0.);
vec3 turn(vec3 v){ float a=gA*(gR-.5)*1.5, c=cos(a), s=sin(a); return v*c+cross(gX,v)*s+gX*dot(gX,v)*(1.-c); }`).replace('#include <beginnormal_vertex>', `if(aC.w>1.5){ for(int i=0;i<8;i++) gA=max(gA,uHits[i].w*smoothstep(3.3,.25,distance(aC.xyz,uHits[i].xyz))); gR=fract(sin(dot(aC.xyz,vec3(12.9,78.2,37.7)))*4375.85); gX=normalize(cross(aN,vec3(.31,.27,.91))+1e-4); }
#include <beginnormal_vertex>
objectNormal=turn(objectNormal);`).replace('#include <begin_vertex>', '#include <begin_vertex>\nif(gA>0.){ transformed=aC.xyz+turn(position-aC.xyz)*(1.-.14*gA)+aN*gA*(.35+gR*.95); }\n{ float fx=max(abs(position.x)-2.,0.)/15.; if(position.z<9.) transformed.y+=uFlex*fx*fx; }'); };
  m.customProgramCacheKey = () => 'traced' + f0; return m;
}
