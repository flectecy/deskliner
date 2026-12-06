(function(){
const $=id=>document.getElementById(id);
/* OV: running as the transparent desktop overlay (Electron preload provides window.hostApp) */
const OV=!!window.hostApp,VW=window.innerWidth||1280,VH=window.innerHeight||720,TBPX=OV&&window.hostApp.info?Math.max(0,Math.min(window.hostApp.info.tb||0,Math.round((window.screenY||0)+VH-((screen.availTop||0)+(screen.availHeight||VH))))):0,BARPX=OV?78:0;
const W=1280,H=OV?Math.max(480,Math.round(1280*VH/VW)):720,TB=OV?Math.round((TBPX+BARPX)*1280/VW):48,S=0.9,GY=H-TB-28*S;
const mem=OV?Object.assign({},window.hostApp.store||{}):null;
const store={get(k){try{return OV?(k in mem?mem[k]:null):localStorage.getItem(k)}catch(_){return null}},
  set(k,v){try{v=String(v);if(OV){mem[k]=v;window.hostApp.set(k,v)}else localStorage.setItem(k,v)}catch(_){ }}};
const stage=$('stage'),desk=$('desk'),cv=$('cv');let ctx=cv.getContext('2d');
const MIN=OV&&store.get('deskliner-sky')==='0';
let deco=false,XMAS=store.get('deskliner-xmas')==='1',snX=0,snY=0,snT=0; /* snow drift is integrated frame by frame, so a change in airspeed never makes the flakes jump or reverse */
const DPR=Math.min(2,(window.devicePixelRatio||1)*(OV?VW/1280:1)); cv.width=W*DPR; cv.height=H*DPR;
let scale=1;
function fit(){scale=stage.clientWidth/W;desk.style.transform='scale('+scale+')'}
if(window.ResizeObserver)new ResizeObserver(fit).observe(stage); window.addEventListener('resize',fit);
if(OV){document.documentElement.classList.add('overlay');desk.style.height=H+'px';cv.style.height=H+'px';$('bg').style.height=H+'px'}
fit();

const LIV=[
 {name:'Kestrel Atlantic',cs:'Kestrel 214',tail:'#143a6b',tail2:'#2468b4',belly:'#143a6b',stripe:'#e0a52e'},
 {name:'Solvane',cs:'Solvane 58',tail:'#b23a1e',tail2:'#e8702c',belly:'#c5cbd3',stripe:'#b23a1e'},
 {name:'Nordhaven',cs:'Nordhaven 731',tail:'#0f4a45',tail2:'#1f8474',belly:'#0f4a45',stripe:'#bfe3d5'}];
let liv=0; const cs=()=>LIV[liv].cs;

/* windows */
const wins=[{el:$('w1'),x:40,y:40,w:430,h:300},{el:$('w2'),x:770,y:110,w:390,h:226}];
function place(w){w.el.style.left=w.x+'px';w.el.style.top=w.y+'px'}
wins.forEach(w=>{place(w);
  const bar=w.el.querySelector('.bar');let d=null;
  bar.addEventListener('pointerdown',e=>{d={px:e.clientX,py:e.clientY,x:w.x,y:w.y};try{bar.setPointerCapture(e.pointerId)}catch(_){ }});
  bar.addEventListener('pointermove',e=>{if(!d)return;
    w.x=Math.max(0,Math.min(W-w.w,d.x+(e.clientX-d.px)/scale));
    w.y=Math.max(0,Math.min(H-TB-w.h,d.y+(e.clientY-d.py)/scale));place(w)});
  const end=()=>{d=null};bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end);
});

/* pointer + level request */
let ptr=null;
function local(e){const r=stage.getBoundingClientRect();return{x:(e.clientX-r.left)/scale,y:(e.clientY-r.top)/scale}}
stage.addEventListener('pointermove',e=>{ptr=local(e)});
stage.addEventListener('pointerleave',()=>{ptr=null});
stage.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')ptr=null});
/* aircraft + world state */
const NAME={PARKED:'AT STAND',PUSH:'PUSHBACK',LINEUP:'LINE UP',TKOF:'TAKEOFF ROLL',ROT:'ROTATE',CLIMB:'CLIMB',CRUISE:'CRUISE',DESC:'DESCENT',APP:'FINAL',FLARE:'FLARE',ROLL:'ROLLOUT',TAXI:'TAXI IN',GA:'GO AROUND',TG:'TOUCH AND GO'};
const AIR=new Set(['CLIMB','CRUISE','DESC','APP','FLARE','GA']);
const TDL=-1600,SLOPE=.11,APH=230,CRH=481;
const a={ph:'PARKED',x:300,y:GY,ias:0,vy:0,sx:1,gear:1,flaps:0,pitch:0,t:0,flights:0,cl:0,cam:0,holdX:640,cy:170,cruiseFt:10000,cruiseT:0,tod:false,pr:false,c1:0,rc:0,pal:0,call:'',callT:-9,dest:'',arrSide:false,cf:{},oleo:0,flown:0,alt:0,vsd:0,off0:0,man:false,manIn:false,prac:false,dnm:0,land:null,gs:{mode:null,t:0},jet:0,paxN:168,fuelT:5};
let simT=0,smoke=[],tOff=0,cOff=0,apX=0,apOn=true;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function say(st,m){const sd=a.arrSide?'arr':'dep',ap=fp?fp[sd]:AP[0],w=fp&&fp.wx?fp.wx[sd]:null;
  m=m.replace(/runway 09/g,'runway '+ap.rw);
  if(w){const ws='wind '+String(w.dir).padStart(3,'0')+' degrees '+w.kt+' knots';m=m.replace('wind 090 degrees 6 knots',ws).replace('wind calm',ws).replace('QNH 1013','QNH '+w.q);
    $('atis').textContent=ap.atc+' information '+w.id+': runway '+ap.rw+', wind '+String(w.dir).padStart(3,'0')+'/'+w.kt+', visibility '+(w.vis>=10?'10 km or more':w.vis+' km')+', '+WXD[w.type]+', temperature '+w.t+', QNH '+w.q+'.'}
  $('atc-st').textContent=st==='Control'?'Control':ap.atc+' '+st;$('atc').textContent=m}
function call(t){a.call=t;a.callT=simT}
function altFt(h){return h<=0?0:h<APH?3000*Math.pow(h/APH,1.6):3000+(a.cruiseFt-3000)*(h-APH)/(CRH-APH)}
function fl(ft){return 'flight level '+String(Math.round(ft/1000)*10).padStart(3,'0')}
const CL=[['Before start','Boarding complete, doors closed, beacon on'],['Before takeoff','Flaps 1, takeoff configuration checked'],['After takeoff','Gear up, flaps up'],['Climb','Landing lights off above FL100'],
  ['Approach','Landing lights on, altimeters set'],['Landing','Gear down, flaps full'],['After landing','Spoilers disarmed, flaps up'],['Parking','Engines off, beacon off']];
function setCL(n){a.cl=n;const el=$('cl');el.textContent='';
  CL.forEach((c,i)=>{const r=document.createElement('div');r.className='clrow';const b=document.createElement('b');b.textContent=c[0];r.append(b);
    if(i<=n){const p=document.createElement('span');p.className='pill '+(i<n?'ok':'nx');p.textContent=i<n?'Complete':'Next';r.append(p)}
    const sm=document.createElement('small');sm.textContent=c[1];r.append(sm);el.append(r)})}
function goAround(why){if(a.man){a.man=false;manUI()}a.ph='GA';a.t=0;a.pr=true;setCL(4);call('GO AROUND, FLAPS');say('Tower',cs()+', going around, '+why+'. Climb 3,000 feet, expect vectors.')}
function startApproach(){apOn=true;apX=a.x-TDL+(GY-a.y)/SLOPE;a.ph='APP';a.t=0;a.pal=9e9;a.alt=altFt(GY-a.y);a.vsd=0;setCL(5);say('Tower',cs()+', wind calm, runway 09, cleared '+(lastLap()?'to land':'touch and go')+'.')}
function lastLap(){return !(fp.circuit&&sess&&fp.lap<fp.laps-1)}

const RA=[[1000,'ONE THOUSAND'],[500,'FIVE HUNDRED'],[300,'HUNDRED ABOVE'],[200,'MINIMUM'],[100,'100'],[50,'50'],[40,'40'],[30,'30'],[20,'RETARD']];
/* performance: real vertical speeds in fpm, run at a per-flight time scale */
function vsC(alt,ias){if(alt<1500)return 2600;if(alt<10000)return ias<240?1300:2300;if(alt<11000&&ias<285)return 1000;
  if(alt<28000)return 2300-(alt-10000)/18000*700;return Math.max(600,1600-(alt-28000)/12000*900)}
function vsD(alt,ias){if(alt>10000)return (ias>255&&alt<11500)?900:2400;return alt>4500?1800:1200}
function vsCn(alt){return alt<1500?2600:alt<3000?1300:alt<10000?2300:alt<11000?1000:vsC(alt,300)}
function vsDn(alt){return alt>11000?2400:alt>10000?900:vsD(alt,250)}
function climbSecs(ft){let t=0;for(let x=0;x<ft;x+=100)t+=100/(vsCn(x)/60);return t}
function descSecs(ft){let t=0;for(let x=3000;x<ft;x+=100)t+=100/(vsDn(x)/60);return t}
const capW=t=>Math.min(1200,Math.max(200,t*.2));
function dAdh(h){h=Math.max(4,h);return Math.max(.5,(altFt(h+4)-altFt(h-4))/8)}
const toPx=(fpm,tc,h)=>fpm/60*tc/dAdh(h);
function hOf(alt){return alt<=3000?APH*Math.pow(Math.max(0,alt)/3000,1/1.6):APH+(alt-3000)/Math.max(1,a.cruiseFt-3000)*(CRH-APH)}
/* ILS approach in real time: 3 degree path, vertical speed follows groundspeed */
function approach(dt){
  const ph=a.ph;
  if(!a.man&&(manWant||a.prac)&&ph==='APP'&&a.alt<=1000&&a.alt>250){a.man=true;a.manIn=false;a.dnm=Math.max(.6,(a.alt-a.off0)/318.4);a.off0=0;call('YOU HAVE CONTROL');chime(1);manUI()}
  if(a.man)return manual(dt);
  const alt0=a.alt,iasT=ph==='FLARE'?128:alt0>2200?180:alt0>1600?160:138;
  a.ias+=clamp(iasT-a.ias,-1.2*dt,1.2*dt);
  const vsT=ph==='FLARE'?120+alt0*14:tasOf(a.ias,alt0)*5.3;
  a.vsd+=(vsT-a.vsd)*Math.min(1,dt*(ph==='FLARE'?2.5:.8));
  a.alt=Math.max(0,alt0-a.vsd/60*dt);
  const hp=hOf(a.alt);a.y=GY-hp;a.vy=0;apX=a.x+hp/SLOPE-TDL;
  for(const r of RA)if(a.pal>r[0]&&a.alt<=r[0])call(r[1]);a.pal=a.alt;
  if(a.cl<6&&a.gear>.98&&a.flaps>.98)setCL(6);
  if(ph==='APP'&&a.alt<=35)a.ph='FLARE';
  const tp=ph==='FLARE'?.105:.05;a.pitch+=(tp-a.pitch)*Math.min(1,dt*(ph==='FLARE'?1.2:2));
  if(a.alt<=0)touchdown();
}
let keyU=false,keyD=false,manWant=false;
try{manWant=store.get('deskliner-manual')==='1'}catch(_){ }
function manUI(){$('b-man').setAttribute('aria-pressed',manWant);yokeUI()}
function ctlIn(){return !a.man&&(manWant||a.prac)&&a.ph==='APP'&&a.alt>1000&&a.alt<1500?Math.max(1,Math.ceil((a.alt-1000)/Math.max(300,a.vsd)*60)):null}
function yokeUI(){const n=ctlIn();$('yoke').hidden=!(a.man||n!==null);$('y-txt').textContent=a.man?'You have control':'Get ready, control in '+n+' s';$('y-up').disabled=$('y-dn').disabled=!a.man}
/* hand flying: the up and down keys change the vertical speed, autothrust holds the speed */
function manual(dt){
  const alt0=a.alt,inp=(keyD?1:0)-(keyU?1:0);if(inp)a.manIn=true;
  if(!a.manIn&&alt0<250&&Math.abs(alt0-a.dnm*318.4)<40){a.man=false;manUI();call('AUTOLAND');return}
  a.vsd=clamp(a.vsd+inp*560*dt,-900,1700);
  a.ias+=clamp((alt0>40?138:128)-a.ias,-1.2*dt,1.2*dt);
  a.alt=Math.max(0,alt0-a.vsd/60*dt);a.dnm-=tasOf(a.ias,alt0)/3600*dt;
  const hp=hOf(a.alt);a.y=GY-hp;a.vy=0;apX=a.x+Math.sign(a.dnm)*hOf(Math.min(3000,Math.abs(a.dnm)*318.4))/SLOPE-TDL;
  for(const r of RA)if(a.pal>r[0]&&a.alt<=r[0])call(r[1]);a.pal=a.alt;
  if(a.cl<6&&a.gear>.98&&a.flaps>.98)setCL(6);
  a.ph=a.alt<=35?'FLARE':'APP';
  const tp=clamp(.05+(700-a.vsd)/700*.075,-.03,.17);a.pitch+=(tp-a.pitch)*Math.min(1,dt*3);
  if(a.alt>1500)return goAround('climbing away from the approach');
  if(a.dnm<-.75)return goAround('landing too far down the runway');
  if(a.alt<=0){
    const v=Math.max(0,a.vsd),off=-a.dnm*6076;let g,sc;
    if(off<-1000){g='Short of the runway';sc=0}
    else{g=v<120?'Butter':v<250?'Smooth':v<400?'Firm':v<650?'Hard':'Very hard';
      sc=Math.max(0,Math.round(clamp(100-(v-60)*.13,0,100)-clamp((Math.abs(off)-500)/40,0,35)));if(off>2500)g+=', long'}
    a.land={vs:Math.round(v/10)*10,off:Math.round(off/10)*10,grade:g,score:sc,t:simT};
    if(sess)(sess.lands=sess.lands||[]).push(a.land);
    if(!bestMem||sc>bestMem.score){bestMem=a.land;try{store.set('deskliner-best',JSON.stringify(a.land))}catch(_){ }}
    renderBest();a.man=false;a.prac=false;manUI();touchdown();
    say('Tower',cs()+', '+a.land.vs+' feet per minute, '+g.toLowerCase()+'. '+(a.ph==='TG'?'Continue the circuit.':'Vacate right and contact Ground.'));
  }
}
function papiN(){if(!a.man||a.dnm<.03)return 2;const ang=Math.atan(a.alt/(a.dnm*6076))*57.3;return ang>3.5?4:ang>3.2?3:ang>2.8?2:ang>2.5?1:0}
let bestMem=null;try{bestMem=JSON.parse(store.get('deskliner-best')||'null')}catch(_){ }
function renderBest(){const bst=bestMem;
  $('l-best').textContent=bst?'Best landing: '+bst.vs+' fpm, '+bst.grade.toLowerCase()+', '+bst.score+' of 100':'No manual landing yet. Press Practice a landing to try one.'}
function practice(){
  if(sess)return;$('b-speed').value='1';demoReq=false;a.gs={mode:null,t:0};a.jet=0;pax=[];veh.fuel.x=W+160;veh.bus.x=-220;veh.stairs.x=-170;smoke=[];ban=null;
  planFlight();a.arrSide=true;a.ph='APP';a.t=0;a.alt=1180;a.pal=1180;a.vsd=520+Math.random()*420;a.off0=(Math.random()<.5?-1:1)*(90+Math.random()*190);a.ias=140;a.gear=1;a.flaps=1;a.pitch=.05;a.x=640;a.holdX=640;a.cam=1;a.vy=0;
  a.y=GY-hOf(a.alt);a.man=false;a.prac=true;a.land=null;apOn=true;setCL(5);say('Tower',cs()+', wind calm, runway 09, cleared to land.')}
function touchdown(){
  if(!lastLap()){
    a.y=GY;a.vy=0;a.ph='TG';a.t=0;fp.lap++;call('TOUCHDOWN');
    for(let i=0;i<7;i++)smoke.push({x:a.x-10*S+(Math.random()*14-7),y:H-TB-3,r:4+Math.random()*5,l:1,vx:-(10+Math.random()*30)});
    say('Tower',cs()+', touch and go, circuit '+(fp.lap+1)+' of '+fp.laps+'.');return}
  {
    a.y=GY;a.vy=0;a.ph='ROLL';a.t=0;a.rc=0;a.tdv=a.vsd;call('SPOILERS');
    for(let i=0;i<7;i++)smoke.push({x:a.x-10*S+(Math.random()*14-7),y:H-TB-3,r:4+Math.random()*5,l:1,vx:-(10+Math.random()*30)});
    say('Tower',cs()+', welcome. Vacate right and contact Ground.');
  }
}
/* ground handling at the stand */
const veh={fuel:{x:W+160},bus:{x:-220},stairs:{x:-170}};let pax=[];
const PC=['#2f5d8a','#b4432f','#3e7d4f','#c79a2e','#6a4c93','#2b2f36','#d16b8e','#4f8fb0','#7a5a3a','#e2e4e8'];
function mv(v,tx,sp,dt){v.x+=clamp(tx-v.x,-sp*dt,sp*dt);return Math.abs(tx-v.x)<.5}
function gPos(){const rear=a.x+px(-75);return{door:a.x+px(71.5),rear:rear,foot:rear-30,bus:rear-150,sill:a.y+py(3)}}
function groundOps(dt){
  const g=a.gs;if(g.mode)g.t+=dt;const T=g.t,P=gPos(),endT=g.end||1e9;
  let jT=a.jet,fT=W+160,sT=-170,bT=a.ph==='PARKED'||a.ph==='PUSH'?-220:veh.bus.x;
  if(g.mode==='dep'){jT=T<118?1:0;if(T>=5&&T<108)fT=a.x-36;if(T<122)sT=P.rear;if(T>=6&&T<76)bT=P.bus;else if(T>=76)bT=W+240}
  else if(g.mode==='arr'){if(T>4)jT=1;if(T>=6&&T<endT)sT=P.rear;if(T>=6&&T<endT+3)bT=P.bus;else if(T>=endT+3)bT=W+240}
  else if(a.ph!=='PARKED')jT=0;
  a.jet+=clamp(jT-a.jet,-dt/18,dt/18);
  mv(veh.fuel,fT,40,dt);const sOk=mv(veh.stairs,sT,30,dt),bOk=mv(veh.bus,bT,45,dt);
  if(bT===W+240&&veh.bus.x>=W+200)veh.bus.x=-220;
  if(sOk&&bOk&&sT===P.rear&&bT===P.bus){
    if(g.mode==='dep'&&g.spawn<22&&T>g.next){pax.push({x:P.bus+56,h:0,st:0,dir:1,c:PC[(g.spawn*7)%PC.length],ph:Math.random()*6});g.spawn++;g.next=T+1.8}
    if(g.mode==='arr'&&g.spawn<20&&T>g.next&&T>14){pax.push({x:P.foot,h:1,st:1,dir:-1,c:PC[(g.spawn*3)%PC.length],ph:Math.random()*6});g.spawn++;g.next=T+1.6}
  }
  for(const p of pax){p.ph+=dt*9;
    if(p.dir>0){if(!p.st){p.x+=22*dt;if(p.x>=P.foot){p.x=P.foot;p.st=1}}else{p.h+=dt/2.4;if(p.h>=1)p.done=1}}
    else{if(p.st){p.h-=dt/2.4;if(p.h<=0){p.h=0;p.st=0}}else{p.x-=22*dt;if(p.x<=P.bus+56)p.done=1}}}
  pax=pax.filter(p=>!p.done);
  if(g.mode==='arr'&&g.spawn>=20&&!pax.length&&!g.end)g.end=T+2;
  if(g.mode==='arr'&&g.end&&T>g.end+14)a.gs={mode:null,t:0};
}
function boarded(){const T=a.gs.t;return Math.min(a.paxN,Math.floor(a.paxN*clamp((T-18)/92,0,1)))}
function fuelNow(){const T=a.gs.t;return Math.min(a.fuelT,2.1+(a.fuelT-2.1)*clamp((T-22)/80,0,1))}
function fly(dt,v,f){
  const ph=a.ph,h=GY-a.y,alt=altFt(h);
  if(ph==='APP'||ph==='FLARE')return approach(dt);
  let iasT,des,vyT,rate=14;
  {
    if(ph==='CLIMB'){des=a.cy;const tgt=altFt(GY-a.cy),cf=a.cf;
      iasT=fp.circuit?(alt<1000?152:180):alt<1500?152:alt<10000?250:alt<28000?290:290-(alt-28000)/1000*3.5;rate=clamp(1.3*fp.tcC,2,150);
      if(a.t>2&&alt>25&&!a.pr){a.pr=true;call('POSITIVE CLIMB, GEAR UP')}
      if(!cf.thr&&alt>=1500&&!fp.circuit){cf.thr=1;call('THRUST CLIMB')}
      if(!cf.fu&&alt>=1500&&a.ias>=205){cf.fu=1;call('FLAPS UP')}
      if(!cf.ta&&alt>=3000){cf.ta=1;call('TRANSITION, STANDARD SET')}
      if(!cf.ten&&alt>=10000){cf.ten=1;call('TEN THOUSAND')}
      if(!cf.as&&tgt-alt<1000&&tgt>4000){cf.as=1;call('ALT STAR')}
      if(!fp.demo&&!sess&&!cf.div&&alt>3000){cf.div=1;a.cy=a.y}
      if(a.cl<3&&a.gear<.02&&a.flaps<.02)setCL(3);
      if(a.cl===3&&alt>=10000)setCL(4);
      if(Math.abs(alt-tgt)<60&&Math.abs(a.vy*dAdh(h)*60)<400){a.ph='CRUISE';a.cruiseT=0;if(a.cl<4)setCL(4);call('LEVEL '+(a.cruiseFt>=5000?'FL'+String(Math.round(altFt(GY-a.cy)/100)).padStart(3,'0'):Math.round(altFt(GY-a.cy)/100)*100));if(fp.circuit)say('Tower',cs()+', downwind, number one, cleared '+(lastLap()?'to land':'touch and go')+', runway 09.');else say('Control',cs()+', maintain '+fl(altFt(GY-a.cy))+', direct '+a.dest+'.')}}
    else if(ph==='CRUISE'){des=a.cy;iasT=fp.circuit?180:alt>=27000?iasM(alt):290;if(!(fp.circuit&&sess&&sess.hold))a.cruiseT+=dt;
      if(fp.circuit){if(a.cruiseT>=fp.Ld&&(!apOn||apX<-5600))return startApproach()}
      else if(a.tod||(fp.demo&&a.cruiseT>60)||(!fp.demo&&!sess)){a.ph='DESC';a.tod=false;a.arrSide=true;if(sess)chime(1);a.cf={top:alt};call('TOP OF DESCENT');if(alt>14000)say('Control',cs()+', descend flight level 120, expect arrival runway 09.');else say('Approach',cs()+', descend 3,000 feet, QNH 1013, expect ILS runway 09.')}}
    else if(ph==='DESC'){des=GY-APH;const cf=a.cf;iasT=alt>11000?290:alt>4500?250:210;rate=clamp(1.3*fp.tcD,2,150);
      if(!cf.ten&&cf.top>10500&&alt<=10000){cf.ten=1;call('TEN THOUSAND')}
      if(!cf.ho&&cf.top>14000&&alt<=13500){cf.ho=1;say('Approach',cs()+', identified, descend 3,000 feet, QNH 1013, speed 250 knots, expect ILS runway 09.')}
      if(!cf.sb&&cf.top>20000&&alt<=19000){cf.sb=1;call('SPEED CHECKED')}
      if(!cf.tl&&cf.top>5500&&alt<=5000){cf.tl=1;call('TRANSITION, QNH SET')}
      if(alt<3080&&a.ias<=222&&(!apOn||apX<-5600))return startApproach()}
    else{des=GY-APH;iasT=185;if(a.t>150&&(!apOn||apX<-5600))return startApproach()}
    let up=toPx(1000,1,h),dn=toPx(1500,1,h);
    if(ph==='CLIMB'){const q=clamp(a.t/6.5,0,1),lift=.04+.96*q*q*(3-2*q);up=toPx(vsC(alt,a.ias)*clamp((altFt(GY-a.cy)-alt)/capW(altFt(GY-a.cy)),.12,1)*lift,fp.tcC,h)}
    else if(ph==='DESC'){dn=toPx(vsD(alt,a.ias)*clamp((alt-3000)/1000,.15,1),fp.tcD,h)}
    else if(ph==='CRUISE'){up=toPx(Math.min(1500,vsC(alt,a.ias)),fp.tcC,h);dn=toPx(1500,fp.tcD,h)}
    else if(ph==='GA'){up=toPx(2500,1,h);dn=toPx(1000,1,h)}
    const k=ph==='GA'?1.3:1.6;vyT=clamp((des-a.y)*k,-Math.min(95,up),Math.min(80,dn));
  }
  a.vy+=(vyT-a.vy)*Math.min(1,dt*2.6);
  a.ias+=clamp(iasT-a.ias,-rate*dt,rate*dt);
  a.y+=a.vy*dt;
  if(a.y<40){a.y=40;if(a.vy<0)a.vy=0}
  if(ph==='APP'||ph==='FLARE'){const al=altFt(GY-a.y);for(const r of RA)if(a.pal>r[0]&&al<=r[0])call(r[1]);a.pal=al}
  if(ph==='FLARE'&&a.y>=GY){
    a.y=GY;a.vy=0;a.ph='ROLL';a.t=0;a.rc=0;call('SPOILERS');
    for(let i=0;i<7;i++)smoke.push({x:a.x-10*S+(Math.random()*14-7),y:H-TB-3,r:4+Math.random()*5,l:1,vx:-(10+Math.random()*30)});
    say('Tower',cs()+', welcome. Vacate right and contact Ground.');
  }else if((ph==='CRUISE'||ph==='DESC'||ph==='GA')&&a.y>GY-8)a.y=GY-8;
  const fpa=Math.atan2(-a.vy,Math.max(v*f,60));let tp=fpa*.85+.035;
  if(ph==='CLIMB'){tp=alt<1500?.25:(alt<3500&&a.ias<240)?.15:clamp(.04+vsC(alt,a.ias)/2600*.09,.05,.13)}
  if(ph==='CRUISE')tp=clamp(tp,-.03,.08);
  if(ph==='DESC')tp=clamp(.012+fpa*.25,-.03,.04);
  if(ph==='APP')tp=.05;if(ph==='FLARE')tp=.105;
  if(ph==='CLIMB'&&alt<1500)a.pitch+=clamp(tp-a.pitch,-.035*dt,.05*dt);
  else a.pitch+=(tp-a.pitch)*Math.min(1,dt*(ph==='FLARE'?2.2:ph==='CLIMB'?1.2:4));
}
function step(dt){
  simT+=dt;a.t+=dt;
  const ph=a.ph,v=a.ias*1.3,f=1-.7*clamp((GY-a.y)/CRH,0,1);
  let xdot=0,scroll=0;
  if(ph==='PARKED'){
    if(apX){let s=apX*Math.min(1,dt*1.5);if(Math.abs(apX)<.5)s=apX;apX-=s;a.x-=s;tOff+=s}
    if(a.cl===7&&a.t>2.2)setCL(8);
    const want=(sess&&!sess.flown)||demoReq;
    if(want&&a.gs.mode!=='dep'&&a.t>2.5){a.gs={mode:'dep',t:0,spawn:0,next:0,said:0};planFlight();a.arrSide=false;
      if(fp.circuit){a.gs.t=DEP_T-4;a.gs.said=1;say('Ground',cs()+', training flight, '+fp.laps+(fp.laps>1?' circuits':' circuit')+' approved, start-up approved.')}
      else{a.paxN=142+Math.floor(Math.random()*38);a.fuelT=fp.fuel;say('Ground',cs()+', stand 1, boarding approved. Fuel truck on its way.')}}
    if(a.gs.mode==='dep'&&a.gs.said<1&&a.gs.t>=112){a.gs.said=1;say('Ground',cs()+', boarding complete, '+a.paxN+' passengers, '+a.fuelT.toFixed(1)+' tonnes on board, doors closed.')}
    if(a.gs.mode==='dep'&&a.gs.t>=DEP_T){if(sess)sess.flown=true;demoReq=false;a.gs={mode:null,t:0};a.ph='PUSH';a.tod=false;setCL(1);say('Ground',cs()+', push and start approved, facing east.')}
  }else if(ph==='PUSH'){a.x-=5*dt;if(a.x<=132){a.ph='LINEUP';a.t=0;say('Tower',cs()+', line up and wait, runway 09.')}}
  else if(ph==='LINEUP'){if(a.t>12){a.ph='TKOF';a.t=0;a.cam=0;a.c1=0;a.pr=false;a.cf={};a.flown=0;setCL(2);say('Tower',cs()+', wind 090 degrees 6 knots, runway 09, cleared for takeoff.')}}
  else if(ph==='TKOF'){a.ias+=4.6*clamp(a.t/6,.12,1)*dt;
    if(a.x>330)a.cam=Math.min(1,a.cam+dt/2.2);
    xdot=v*(1-a.cam)+clamp((a.holdX-a.x)*.9,-120,v)*a.cam;scroll=v-xdot;
    if(a.c1<1&&a.t>6){a.c1=1;call('THRUST SET')}
    if(a.c1<2&&a.ias>=100){a.c1=2;call('100 KNOTS')}
    if(a.c1<3&&a.ias>=132){a.c1=3;call('V1')}
    if(a.ias>=140){a.ph='ROT';a.t=0;call('ROTATE')}}
  else if(ph==='TG'){a.pitch=Math.max(0,a.pitch-.075*dt);a.ias=Math.max(118,a.ias-1.5*dt);scroll=v;
    if(a.t>5){a.ph='TKOF';a.t=4.5;a.c1=3;a.pr=false;a.cf={};setCL(2);call('GO')}}
  else if(ph==='ROLL'||ph==='TAXI'){
    const R=apX+300-a.x;xdot=clamp((300-a.x)*.35,-60,0);
    if(ph==='ROLL'){const need=(a.ias*1.3)**2/(2*Math.max(R,40))/1.3;a.ias=Math.max(37.5,a.ias-clamp(a.t<1.5?2:need,2,9)*dt);
      if(a.pitch<0)a.pitch=0;
      if(a.t>.45&&a.pitch>0){a.pitch=Math.max(0,a.pitch-.075*dt);
        if(a.pitch===0)smoke.push({x:a.x+68*S,y:H-TB-3,r:3,l:.7,vx:-20},{x:a.x+62*S,y:H-TB-3,r:4,l:.6,vx:-35})}
      if(a.rc<1&&a.t>.5){a.rc=1;call('REVERSE GREEN')}
      if(a.rc<2&&a.t>1.2){a.rc=2;call('DECEL')}
      if(a.rc<3&&a.ias<70){a.rc=3;call('70 KNOTS')}
      if(a.ias<=37.5){a.ph='TAXI';setCL(7);say('Ground',cs()+', taxi to stand 1.')}}
    else{a.ias=clamp(R*.5,4,26)/1.3;a.pitch=0;
      if(R<=1.5){a.ph='PARKED';a.ias=0;a.t=0;a.flights++;a.gs=fp.circuit?{mode:null,t:0}:{mode:'arr',t:0,spawn:0,next:0};say('Ground',cs()+', on stand 1, shutdown approved.');if(sess&&sess.flown)endSession(true)}}
    scroll=a.ias*1.3-xdot;
  }else{
    if(ph==='ROT'){a.ias+=1.5*dt;a.pitch=Math.min(.2,a.pitch+Math.min(.052,.02+.09*a.t)*dt);
      if(a.pitch>=.14){const r=sess&&sess.r;a.ph='CLIMB';a.t=0;a.vy=-.5;a.holdX=640;
        a.cruiseFt=fp.circuit?3000:fp.ft;a.cy=GY-hOf(fp.ft);a.dest=fp.demo?'the field':fp.arr.i;
        if(fp.circuit)say('Tower',cs()+', climb 1,500 feet, right-hand circuit, report downwind.');else say('Departure',cs()+', identified, climb '+fl(a.cruiseFt)+'.')}}
    else fly(dt,v,f);
    if(AIR.has(a.ph)&&!(sess&&sess.hold))a.flown+=tasOf(a.ias,altFt(GY-a.y))/3600*dt;
    a.cam=Math.min(1,a.cam+dt/1.6);
    xdot=v*(1-a.cam)+clamp((a.holdX-a.x)*.9,-120,v)*a.cam;scroll=v-xdot;
  }
  a.x+=xdot*dt;tOff+=scroll*f*dt;cOff+=scroll*dt;
  if(apOn&&a.ph!=='APP'&&a.ph!=='FLARE'){apX-=scroll*f*dt;if(apX<-5600&&AIR.has(a.ph))apOn=false}
  /* systems */
  const p=a.ph,h=GY-a.y,dist=apX+TDL-a.x;
  const gT=(p==='CRUISE'||p==='DESC'||p==='GA')?0:p==='CLIMB'?(a.pr?0:1):p==='APP'?(a.alt<2100?1:0):1;
  const fT=(p==='LINEUP'||p==='TKOF'||p==='ROT'||p==='GA'||p==='TG'||(p==='CRUISE'&&fp.circuit))?.25:p==='CLIMB'?(a.cf.fu?0:.25):p==='APP'?(a.alt>2500?.25:a.alt>2000?.5:a.alt>1600?.75:1):(p==='FLARE'||p==='ROLL')?1:0;
  a.gear+=clamp(gT-a.gear,-.125*dt,.2*dt);a.flaps+=clamp(fT-a.flaps,-.4*dt,.4*dt);
  const oT=AIR.has(p)?1:p==='ROT'?clamp((a.pitch-.05)/.085,0,1):0;a.oleo+=clamp(oT-a.oleo,-3.2*dt,2.2*dt);
  for(const s of smoke){s.l-=dt*.9;s.r+=dt*16;s.x+=(s.vx-scroll)*dt;s.y-=dt*9}
  smoke=smoke.filter(s=>s.l>0);
  groundOps(dt);
}

/* world: light, sky, clouds, terrain, airport (drawn below the windows) */
const bg=$('bg'),b0=bg.getContext('2d');let BDPR=OV?Math.min(DPR,1.5):DPR;
const gcv=document.createElement('canvas');const gx=gcv.getContext('2d');function setB(v){BDPR=v;bg.width=gcv.width=Math.round(W*v);bg.height=gcv.height=Math.round(H*v)}setB(BDPR);
let b=b0;
const mix=(c,d,t)=>'rgb('+c.map((v,i)=>Math.round(v+(d[i]-v)*t)).join(',')+')';
const lerp3=(c,d,t)=>[c[0]+(d[0]-c[0])*t,c[1]+(d[1]-c[1])*t,c[2]+(d[2]-c[2])*t];
const rgba=(c,al)=>'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+al+')';
const hash=k=>{const t=Math.sin(k*127.1)*43758.5453;return t-Math.floor(t)};

/* light model: everything is coloured from the sun's elevation */
let todMode=0,HQ=true,SCN=store.get('deskliner-scn')!=='0';
const TOD=[['Auto',null],['Dawn',7.12],['Day',12.5],['Golden hour',17.45],['Dusk',18.2],['Night',23]];
const KEYS=[-12,-3,2,10,25];
const PZ=[[6,10,24],[22,30,66],[60,96,160],[84,136,204],[92,148,210]];
const PM=[[14,22,44],[70,62,104],[150,150,190],[166,196,226],[160,198,234]];
const PH=[[30,42,70],[226,132,92],[255,176,110],[250,222,186],[236,240,242]];
const PT=[[10,18,44,.6],[60,50,110,.42],[240,120,70,.2],[255,170,90,.1],[255,255,255,0]];
const PS=[[150,170,210],[255,120,70],[255,150,80],[255,206,140],[255,250,236]];
const PCL=[[120,136,170],[236,150,130],[255,196,150],[255,236,206],[255,255,255]];
const PCS=[[40,50,74],[70,66,104],[120,110,140],[150,164,190],[196,208,224]];
const L={el:40,I:1,dark:0,warm:0,zen:PZ[4],mid:PM[4],hor:PH[4],tint:PT[4],sc:PS[4],cl:PCL[4],cs:PCS[4],sx:800,sy:200};
const SPR={key:'',L:null,R:null};
function lighting(){
  const d=new Date(),h=TOD[todMode][1]===null?d.getHours()+d.getMinutes()/60:TOD[todMode][1],day=h>=7&&h<=18;
  const el=day?60*Math.sin(Math.PI*(h-7)/11):-30*Math.sin(Math.PI*(((h-18)+24)%24)/13);
  let i=0;while(i<KEYS.length-2&&el>KEYS[i+1])i++;const t=clamp((el-KEYS[i])/(KEYS[i+1]-KEYS[i]),0,1);
  const P=A=>A[i].map((v,k)=>v+(A[i+1][k]-v)*t);
  L.el=el;L.I=clamp((el+2)/10,0,1);L.dark=clamp((6-el)/12,0,1);L.warm=clamp(1-Math.abs(el-3)/13,0,1);
  L.zen=P(PZ);L.mid=P(PM);L.hor=P(PH);L.tint=P(PT);L.sc=P(PS);L.cl=P(PCL);L.cs=P(PCS);
  L.sx=day?W*(.1+.8*(h-7)/11):(h>18?W*.93:W*.07);L.sy=548-el*7.2;
  const nn=L.dark>.55;if(nn!==night){night=nn;desk.classList.toggle('night',nn)}
  const key=Math.round(el)+'|'+Math.round(L.dark*10);if(key!==SPR.key){SPR.key=key;SPR.L=sprite(-1);SPR.R=sprite(1)}
}
/* in Christmas mode every green or khaki land colour is pulled toward snow before the light tint is applied */
const SNOWC=[236,242,250],tintC=c=>lerp3(XMAS&&c[1]>=c[0]*.9&&c[1]>c[2]+18?lerp3(c,SNOWC,.8):c,L.tint,L.tint[3]);
/* cloud sprite: lobes lit from the sun side, shaded underneath */
function sprite(dir){const c=document.createElement('canvas');c.width=480;c.height=120;const g=c.getContext('2d');
  [[240,66,150],[150,74,95],[330,72,105],[90,84,60],[395,84,62],[205,82,120]].forEach(q=>{g.save();g.translate(q[0],q[1]);g.scale(1,.32);
    const r=q[2],rg=g.createRadialGradient(dir*r*.3,-r*.45,r*.05,0,0,r);
    rg.addColorStop(0,rgba(L.cl,.98));rg.addColorStop(.45,rgba(lerp3(L.cl,L.cs,.45),.8));rg.addColorStop(.8,rgba(L.cs,.4));rg.addColorStop(1,rgba(L.cs,0));
    g.fillStyle=rg;g.beginPath();g.arc(0,0,r,0,6.2832);g.fill();g.restore()});
  g.globalCompositeOperation='source-atop';
  const sh=g.createLinearGradient(0,48,0,104);sh.addColorStop(0,rgba(L.cs,0));sh.addColorStop(1,rgba(L.cs,.72));g.fillStyle=sh;g.fillRect(0,48,480,62);
  const rim=g.createLinearGradient(dir>0?480:0,0,240,0);rim.addColorStop(0,rgba(L.sc,.4*L.I));rim.addColorStop(1,rgba(L.sc,0));g.fillStyle=rim;g.fillRect(0,0,480,120);
  g.globalCompositeOperation='destination-out';const cut=g.createLinearGradient(0,88,0,120);cut.addColorStop(0,'rgba(0,0,0,0)');cut.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=cut;g.fillRect(0,88,480,32);
  return c}
const sprFor=xc=>xc<L.sx?SPR.R:SPR.L;
const FLY=300,CAM_A=1200,CAM_K=(GY-FLY)/CAM_A,LAYER_B=5500,LAYER_T=7000;
let RY=GY,GOF=0,ALT=0,FOGN=0;
function camera(){ALT=(a.ph==='APP'||a.ph==='FLARE')?a.alt:altFt(GY-a.y);RY=GY-Math.min(ALT,CAM_A)*CAM_K;GOF=ALT>CAM_A?Math.min(600,(ALT-CAM_A)*.09):0}
const CW=3200,clouds=[];for(let i=0;i<46;i++){const hi=i%5>2;clouds.push({x:Math.random()*CW,alt:hi?12000+Math.random()*28000:1800+Math.random()*10000,p:.2+Math.random()*.6,w:hi?320+Math.random()*380:240+Math.random()*320})}
const stars=[];for(let i=0;i<140;i++)stars.push({x:Math.random()*W,y:Math.random()*560,r:.5+Math.random()*1.1,a:.25+Math.random()*.75});
function landAt(u){return clamp((Math.sin(u/2600+1.1)+.5*Math.sin(u/900)+.55)*4,0,1)}
function vg(y0,y1,c0,c1){const g=b.createLinearGradient(0,y0,0,y1);g.addColorStop(0,c0);g.addColorStop(1,c1);return g}
function glowB(x,y,r,rgb,al){const g=b.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+al+')');g.addColorStop(.3,'rgba('+rgb+','+al*.45+')');g.addColorStop(1,'rgba('+rgb+',0)');b.fillStyle=g;b.fillRect(x-r,y-r,r*2,r*2)}
const sunRGB=()=>Math.round(L.sc[0])+','+Math.round(L.sc[1])+','+Math.round(L.sc[2]);
/* shade a building: bright on the side that faces the sun, dark on the other */
function shade(x,y,w,h){if(!HQ||L.I<.03)return;const left=L.sx<x+w/2,g=b.createLinearGradient(x,0,x+w,0);
  g.addColorStop(left?0:1,rgba(L.sc,.3*L.I));g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(left?1:0,'rgba(8,16,36,'+.26*L.I+')');
  b.globalCompositeOperation='source-atop';b.fillStyle=g;b.fillRect(x,y,w,h);b.globalCompositeOperation='source-over'}
/* reflect the sky in glass */
function glass(x,y,w,h){const g=b.createLinearGradient(0,y,0,y+h);g.addColorStop(0,rgba(lerp3(L.zen,L.mid,.5),1));g.addColorStop(1,rgba(lerp3(L.hor,[60,90,120],.35),1));b.fillStyle=g;b.fillRect(x,y,w,h);
  if(L.I>.05){const left=L.sx<x+w/2,sx=left?x+w*.18:x+w*.82;b.fillStyle=rgba(L.sc,.5*L.I);b.beginPath();b.moveTo(sx-14,y);b.lineTo(sx+10,y);b.lineTo(sx-6,y+h);b.lineTo(sx-30,y+h);b.closePath();b.fill()}}
function drawAirport(o,base,lights){
  const E=L.dark;
  if(!lights){
    /* grass verge and apron */
    b.fillStyle=vg(base-12,base,'#7d9c64','#5f7f4c');b.fillRect(o-2150,base-12,7150,12);
    b.fillStyle='#b9c0c7';b.fillRect(o+120,base-9,900,3);
    /* runway */
    b.fillStyle=vg(base-8,base-1,'#5a6068','#33383e');b.fillRect(o-1720,base-8,6520,7);
    b.fillStyle='rgba(255,255,255,.35)';b.fillRect(o-1720,base-8,6520,.8);
    b.fillStyle='rgba(255,255,255,.85)';
    for(let l=-1640;l<4760;l+=80)b.fillRect(o+l,base-5,38,1.2);
    for(let i=0;i<8;i++)b.fillRect(o-1700+i*7,base-6,4,3);
    for(let i=0;i<3;i++)b.fillRect(o+TDL-40+i*16,base-6.5,11,2.2);
    b.fillStyle='#e9edf1';for(let l=-1700;l<=4800;l+=60)b.fillRect(o+l,base-10,2,2);
    for(let k=0;k<7;k++){const x=o-1760-k*55,hh=6+k*2.4;b.strokeStyle='#7d8996';b.lineWidth=1;b.beginPath();b.moveTo(x,base);b.lineTo(x,base-hh);b.stroke();b.fillStyle='#f4f6f8';b.fillRect(x-3,base-hh-2,6,2)}
    /* windsock */
    b.strokeStyle='#7b8794';b.lineWidth=1.2;b.beginPath();b.moveTo(o+TDL+170,base-10);b.lineTo(o+TDL+170,base-30);b.stroke();
    b.fillStyle='#f0762b';b.beginPath();b.moveTo(o+TDL+170,base-31);b.lineTo(o+TDL+170,base-25);b.lineTo(o+TDL+152,base-26.6);b.lineTo(o+TDL+152,base-29.4);b.closePath();b.fill();
    b.fillStyle='#ffffff';b.fillRect(o+TDL+164,base-30.6,3,5.4);
    /* terminal: podium, glass hall that mirrors the sky, curved roof */
    b.fillStyle='#c5ccd4';b.fillRect(o+160,base-26,410,17);shade(o+160,base-26,410,17);
    glass(o+172,base-70,386,44);
    b.strokeStyle='rgba(255,255,255,.5)';b.lineWidth=1;b.beginPath();
    for(let x=o+172;x<=o+558;x+=16){b.moveTo(x,base-70);b.lineTo(x,base-26)}b.moveTo(o+172,base-48);b.lineTo(o+558,base-48);b.stroke();
    b.fillStyle='#e4e9ee';b.beginPath();b.moveTo(o+150,base-68);b.quadraticCurveTo(o+365,base-96,o+580,base-68);b.lineTo(o+580,base-71);b.quadraticCurveTo(o+365,base-99,o+150,base-71);b.closePath();b.fill();
    b.fillStyle='#9aa6b3';b.beginPath();b.moveTo(o+150,base-68);b.quadraticCurveTo(o+365,base-96,o+580,base-68);b.lineTo(o+580,base-66);b.quadraticCurveTo(o+365,base-93,o+150,base-66);b.closePath();b.fill();
    shade(o+150,base-99,430,34);
    b.fillStyle='#2c3a4a';b.font='600 9px "Barlow Condensed","Arial Narrow",Arial,sans-serif';b.fillText(((fp&&(a.arrSide?fp.arr:fp.dep))||AP[0]).atc.toUpperCase(),o+180,base-14);
    /* fixed jet bridge */
    b.fillStyle='#d9dfe6';b.fillRect(o+470,base-38,42,9);b.fillStyle='#8e9aa7';b.fillRect(o+500,base-29,4,20);b.fillRect(o+470,base-39.5,42,1.5);
    /* apron floodlight masts */
    [606,772].forEach(x=>{b.strokeStyle='#8d98a5';b.lineWidth=1.6;b.beginPath();b.moveTo(o+x,base-9);b.lineTo(o+x,base-78);b.stroke();b.fillStyle='#c9d0d8';b.fillRect(o+x-8,base-81,16,4)});
    /* tower */
    b.fillStyle=vg(base-120,base,'#d0d7df','#a9b4c0');b.beginPath();b.moveTo(o+672,base-9);b.lineTo(o+676,base-118);b.lineTo(o+686,base-118);b.lineTo(o+690,base-9);b.closePath();b.fill();
    b.fillStyle='#e2e7ec';b.beginPath();b.moveTo(o+668,base-118);b.lineTo(o+694,base-118);b.lineTo(o+700,base-124);b.lineTo(o+662,base-124);b.closePath();b.fill();
    shade(o+662,base-124,40,116);
    b.save();b.beginPath();b.moveTo(o+662,base-124);b.lineTo(o+700,base-124);b.lineTo(o+703,base-138);b.lineTo(o+659,base-138);b.closePath();b.clip();glass(o+659,base-138,44,14);b.restore();
    b.strokeStyle='rgba(220,228,236,.6)';b.lineWidth=.8;b.beginPath();for(let x=o+667;x<o+698;x+=7){b.moveTo(x,base-124);b.lineTo(x-1,base-138)}b.stroke();
    b.fillStyle='#c3ccd6';b.fillRect(o+656,base-142,50,4);
    b.strokeStyle='#7b8794';b.lineWidth=1.1;b.beginPath();b.moveTo(o+681,base-142);b.lineTo(o+681,base-160);b.moveTo(o+690,base-142);b.lineTo(o+690,base-152);b.stroke();
    /* hangar */
    b.fillStyle=vg(base-62,base,'#cbd3db','#a4afba');b.beginPath();b.moveTo(o+820,base-9);b.lineTo(o+820,base-42);b.quadraticCurveTo(o+910,base-70,o+1000,base-42);b.lineTo(o+1000,base-9);b.closePath();b.fill();
    b.strokeStyle='rgba(255,255,255,.4)';b.lineWidth=1;b.beginPath();for(let x=o+840;x<o+1000;x+=20){b.moveTo(x,base-42);b.lineTo(x,base-9)}b.stroke();
    b.fillStyle='#7f8b98';b.fillRect(o+846,base-38,128,29);
    b.strokeStyle='rgba(255,255,255,.25)';b.beginPath();for(let x=o+862;x<o+974;x+=16){b.moveTo(x,base-38);b.lineTo(x,base-9)}b.stroke();
    shade(o+820,base-70,180,61);
    return}
  /* lights: drawn after the colour grade, brighter as it gets dark */
  const pn=papiN();
  for(let i=0;i<4;i++){b.fillStyle=i<4-pn?'#ff4a3d':'#ffffff';b.fillRect(o+TDL+60+i*7,base-12,3.5,3.5)}
  if(simT%1.6<.8){b.fillStyle='#ff4034';b.fillRect(o+679.5,base-163,3,3)}
  if(E<.04)return;
  b.globalAlpha=E;
  for(let c=0;c<24;c++)for(let r=0;r<2;r++)if(hash(c*5+r*17)>.38){b.fillStyle='rgba(255,214,140,'+(.5+hash(c+r)*.4)+')';b.fillRect(o+174+c*16,base-66+r*20,14,17)}
  b.fillStyle='rgba(170,225,255,.85)';b.beginPath();b.moveTo(o+662,base-124);b.lineTo(o+700,base-124);b.lineTo(o+703,base-138);b.lineTo(o+659,base-138);b.closePath();b.fill();
  b.fillStyle='rgba(255,226,170,.5)';b.fillRect(o+846,base-38,128,29);
  b.fillStyle='#fff3cf';for(let l=-1700;l<=4800;l+=60)b.fillRect(o+l,base-10,2,2);
  b.globalCompositeOperation='lighter';
  for(let l=-1700;l<=4800;l+=60){const x=o+l;if(x>-20&&x<W+20)glowB(x+1,base-9,HQ?11:7,'255,236,190',.38)}
  for(let i=0;i<4;i++)glowB(o+TDL+62+i*7,base-10,HQ?13:9,i<4-pn?'255,80,60':'255,255,255',.45);
  for(let k=0;k<7;k++){const x=o-1760-k*55,hh=6+k*2.4;glowB(x,base-hh-1,HQ?14:10,'255,240,200',.45)}
  glowB(o+681,base-131,HQ?46:30,'150,215,255',.26);
  if(simT%1.6<.8)glowB(o+681,base-161,16,'255,60,50',.7);
  /* floodlights with cones of light on the apron */
  [606,772].forEach(x=>{glowB(o+x,base-80,HQ?34:20,'255,244,214',.6);
    if(HQ){const cg=b.createLinearGradient(0,base-78,0,base-6);cg.addColorStop(0,'rgba(255,240,205,.22)');cg.addColorStop(1,'rgba(255,240,205,0)');b.fillStyle=cg;
      b.beginPath();b.moveTo(o+x-6,base-78);b.lineTo(o+x+6,base-78);b.lineTo(o+x+84,base-6);b.lineTo(o+x-84,base-6);b.closePath();b.fill();
      const pg=b.createRadialGradient(o+x,base-8,0,o+x,base-8,90);pg.addColorStop(0,'rgba(255,240,205,.28)');pg.addColorStop(1,'rgba(255,240,205,0)');b.fillStyle=pg;b.fillRect(o+x-90,base-13,180,9)}});
  if(HQ){const tg=b.createLinearGradient(0,base-72,0,base-8);tg.addColorStop(0,'rgba(255,214,150,0)');tg.addColorStop(1,'rgba(255,214,150,.2)');b.fillStyle=tg;b.fillRect(o+140,base-30,450,22)}
  b.globalCompositeOperation='source-over';b.globalAlpha=1;
}
function person(x,y,c,ph){const sw=Math.sin(ph)*1.3;b.strokeStyle='#2b2f36';b.lineWidth=1;
  b.beginPath();b.moveTo(x,y-3);b.lineTo(x-sw,y);b.moveTo(x,y-3);b.lineTo(x+sw,y);b.stroke();
  b.fillStyle=c;b.fillRect(x-1.3,y-7.6,2.6,4.8);b.fillStyle='#d9ad8a';b.beginPath();b.arc(x,y-9,1.35,0,6.2832);b.fill()}
function drawStand(base,lights){
  const P=gPos(),rot=apX+440,E=L.dark,jb=rot>-60&&rot<W+60,yT=a.y+py(-9),full=Math.max(30,rot-P.door+4),len=30+(full-30)*a.jet,x0=rot-len;
  const fx=veh.fuel.x,sx=veh.stairs.x,ux=veh.bus.x;
  if(lights){if(E<.04)return;b.globalAlpha=E;
    if(jb){b.fillStyle='rgba(255,214,140,.8)';for(let x=x0+8;x<rot-6;x+=7)b.fillRect(x,yT+3,4,3)}
    if(ux>-200&&ux<W+200){b.fillStyle='rgba(255,214,140,.75)';for(let i=0;i<6;i++)if(i!==4)b.fillRect(ux+3+i*9,base-17,7,5)}
    b.globalCompositeOperation='lighter';
    if(fx<W+120)glowB(fx+51,base-8,HQ?22:14,'255,240,200',.5);
    if(ux>-200&&ux<W+200)glowB(ux+60,base-8,HQ?22:14,'255,240,200',.5);
    b.globalCompositeOperation='source-over';b.globalAlpha=1;return}
  /* jet bridge */
  if(jb){
    b.fillStyle='#c3ccd6';b.fillRect(rot-6,yT-3,12,base-yT+3);
    b.fillStyle=vg(yT,yT+11,'#eef1f4','#b7c1cc');b.fillRect(x0,yT,len,11);
    b.fillStyle='#5d6b7b';b.fillRect(x0+6,yT+3,len-10,3);
    if(a.jet>.98&&((a.gs.mode==='dep'&&a.gs.t>18&&a.gs.t<110)||(a.gs.mode==='arr'&&a.gs.t>8&&a.gs.t<70))){b.fillStyle='#3d4652';
      const dir=a.gs.mode==='dep'?-1:1;for(let i=0;i<4;i++){const q=((simT*14*dir+i*len/4)%len+len)%len;b.fillRect(x0+4+q*(len-12)/len,yT+3,1.6,3)}}
    b.fillStyle='#d5dce4';b.fillRect(x0-3,yT-2,12,15);
    const lx=x0+len*.4;b.strokeStyle='#7d8996';b.lineWidth=2;b.beginPath();b.moveTo(lx,yT+11);b.lineTo(lx,base-4);b.stroke();wheel(lx-3,base-2.5,2.5);wheel(lx+3,base-2.5,2.5)}
  /* fuel truck */
  if(fx<W+120){b.fillStyle='#e9ecef';b.beginPath();b.roundRect?b.roundRect(fx,base-17,40,11,4):b.rect(fx,base-17,40,11);b.fill();
    b.fillStyle='rgba(255,255,255,.7)';b.fillRect(fx+4,base-16,32,1.5);
    b.fillStyle='#c23b22';b.fillRect(fx,base-11,40,2);b.fillStyle='#4f5a66';b.fillRect(fx+41,base-16,10,10);
    b.fillStyle='#9fc0dc';b.fillRect(fx+45,base-15,5,4);b.fillStyle='#59616c';b.fillRect(fx-1,base-7,53,3);
    wheel(fx+7,base-2.6,3);wheel(fx+30,base-2.6,3);wheel(fx+44,base-2.6,3);
    if(a.gs.mode==='dep'&&a.gs.t>20&&a.gs.t<104&&Math.abs(fx-(a.x-36))<1){b.strokeStyle='#1e2228';b.lineWidth=1.4;b.beginPath();b.moveTo(fx+36,base-15);
      b.quadraticCurveTo(fx+44,base-30,a.x+px(-10),a.y+py(8));b.stroke()}}
  /* stairs truck */
  if(sx>-150){const ty=P.sill,bx=sx-30;b.fillStyle='#4f5a66';b.fillRect(bx-14,base-9,40,5);wheel(bx-8,base-2.6,2.8);wheel(bx+18,base-2.6,2.8);
    b.fillStyle='#e3b324';b.fillRect(bx-14,base-15,9,7);
    b.strokeStyle='#d0d6dd';b.lineWidth=1.6;b.beginPath();b.moveTo(bx,base-9);b.lineTo(sx-1,ty);b.stroke();
    b.lineWidth=1;b.beginPath();b.moveTo(bx,base-15);b.lineTo(sx-1,ty-6);b.moveTo(sx-1,ty);b.lineTo(sx-1,ty-6);
    for(let i=1;i<8;i++){const k=i/8,x=bx+(sx-1-bx)*k,y=base-9+(ty-(base-9))*k;b.moveTo(x,y);b.lineTo(x,y-6)}b.stroke()}
  /* bus */
  if(ux>-200&&ux<W+200){b.fillStyle='#f2f4f6';b.beginPath();b.roundRect?b.roundRect(ux,base-19,60,15,3):b.rect(ux,base-19,60,15);b.fill();
    b.fillStyle=LIV[liv].tail;b.fillRect(ux,base-9,60,2);
    b.fillStyle='#40566e';for(let i=0;i<6;i++)if(i!==4)b.fillRect(ux+3+i*9,base-17,7,5);
    b.fillStyle='#2c3a4a';b.fillRect(ux+39,base-17,6,11);
    wheel(ux+10,base-3,3);wheel(ux+50,base-3,3)}
  /* passengers */
  for(const p of pax){let x=p.x,y=base-1;if(p.st){x=P.foot+(P.rear-1-P.foot)*p.h;y=base-9+(P.sill-(base-9))*p.h}person(x,y,p.c,p.ph)}
}
function wheel(x,y,r){b.fillStyle='#161a1f';b.beginPath();b.arc(x,y,r,0,6.2832);b.fill()}
/* a ridge: filled with haze toward the horizon colour, crest lit by the sun */
function ridge(off,sc,h0,amp,c0,c1,haze,trees,tc){
  const base=H-TB,pts=[];
  const u0=tOff*off,fx=((u0%8)+8)%8;for(let x=-8-fx;x<=W+16;x+=8){const u=x+u0;pts.push(x,base-(h0+amp*(.55*Math.sin(u/sc)+.3*Math.sin(u/(sc*.37)+1.7)+.15*Math.sin(u/(sc*.13)+4.1))))}
  const k0=lerp3(tintC(c0),L.hor,haze),k1=lerp3(tintC(c1),L.hor,haze+.12);
  b.fillStyle=vg(base-(h0+amp),base,rgba(k0,1),rgba(k1,1));b.beginPath();b.moveTo(pts[0],base);for(let i=0;i<pts.length;i+=2)b.lineTo(pts[i],pts[i+1]);b.lineTo(pts[pts.length-2],base);b.closePath();b.fill();
  if(trees){/* each tree is a small clump of three crowns on a trunk, lit from the sun side */const tcol=lerp3(tintC(tc),L.hor,haze),T=[];b.fillStyle=rgba(tcol,1);b.beginPath();for(let i=0;i<pts.length;i+=2){const k=Math.round((pts[i]+tOff*off)/8);if(hash(k*1.3)>.5&&hash(Math.floor(k/5)+.2)>.3){const r=2+hash(k)*2.2,x=pts[i],y=pts[i+1]-r*.5;T.push(x,y,r);b.moveTo(x+r,y);b.arc(x,y,r,0,6.2832);b.moveTo(x+r*1.56,y+r*.34);b.arc(x+r*.84,y+r*.34,r*.72,0,6.2832);b.moveTo(x-r*.14,y+r*.38);b.arc(x-r*.8,y+r*.38,r*.66,0,6.2832);b.rect(x-.45,y+r*.6,.9,r*.8)}}b.fill();if(HQ&&L.I>.05){const sg=L.sx<W/2?-1:1;b.fillStyle=rgba(lerp3(tcol,L.sc,.5),.34*L.I);b.beginPath();for(let j=0;j<T.length;j+=3){const r=T[j+2],x=T[j]+sg*r*.3,y=T[j+1]-r*.3;b.moveTo(x+r*.55,y);b.arc(x,y,r*.55,0,6.2832)}b.fill()}}
  if(HQ&&L.I>.03){b.lineWidth=1.6;for(let i=2;i<pts.length;i+=2){const face=(pts[i+1]-pts[i-1])*(L.sx<pts[i]?1:-1);if(face<=0)continue;
      b.strokeStyle=rgba(L.sc,Math.min(.6,face*.13)*L.I*(1-haze));b.beginPath();b.moveTo(pts[i-2],pts[i-1]);b.lineTo(pts[i],pts[i+1]);b.stroke()}}
}
function drawWorld(){
  b=b0;b.setTransform(BDPR,0,0,BDPR,0,0);
  const af=clamp(ALT/38000,0,1),base=H-TB;
  const wx=fp.wx[a.arrSide?'arr':'dep'],solid=wx.type==='overcast'||wx.type==='rain',low=clamp(1-(ALT-4600)/900,0,1),g=solid?low:0;
  const cov=wx.type==='clear'?.5:wx.type==='few'?.78:1,grey=tintC([168,176,186]);
  /* sky: darker with altitude, grey under an overcast */
  const zen=lerp3(lerp3(L.zen,[L.zen[0]*.3,L.zen[1]*.45,L.zen[2]*.72],af),grey,g*.7),
        mid=lerp3(lerp3(L.mid,[L.mid[0]*.55,L.mid[1]*.72,L.mid[2]*.9],af),grey,g*.7),
        hor=lerp3(lerp3(L.hor,lerp3(L.hor,L.mid,.35),af),lerp3(grey,[255,255,255],.2),g*.7);
  const sk=b.createLinearGradient(0,0,0,base);sk.addColorStop(0,rgba(zen,1));sk.addColorStop(.6,rgba(mid,1));sk.addColorStop(1,rgba(hor,1));if(MIN)b.clearRect(0,0,W,H);else{b.fillStyle=sk;b.fillRect(0,0,W,H)}
  const vis=MIN?0:1-g;
  if(L.dark>.05&&vis>0){for(const s of stars){const tw=.7+.3*Math.sin(simT*2+s.x);b.fillStyle='rgba(255,255,255,'+s.a*tw*L.dark*L.dark*(.55+.45*af)*vis+')';b.fillRect(s.x,s.y,s.r,s.r)}
    const ma=clamp((L.dark-.4)/.5,0,1)*vis;if(ma>0){b.globalCompositeOperation='lighter';glowB(980,104,150,'170,190,230',.2*ma);b.globalCompositeOperation='source-over';
      b.fillStyle='rgba(232,237,246,'+ma+')';b.beginPath();b.arc(980,104,14,0,6.2832);b.fill();
      b.fillStyle='rgba(150,160,180,'+.28*ma+')';b.beginPath();b.arc(975,100,3,0,6.2832);b.arc(985,109,2.2,0,6.2832);b.arc(982,97,1.4,0,6.2832);b.fill()}}
  /* sun: glow, bloom and the warm band along the horizon */
  if(L.el>-8&&vis>0){b.globalCompositeOperation='lighter';
    if(L.warm>0){const hg=b.createRadialGradient(L.sx,base-70,0,L.sx,base-70,620);hg.addColorStop(0,rgba(L.sc,.34*L.warm*vis));hg.addColorStop(1,rgba(L.sc,0));b.fillStyle=hg;b.save();b.translate(0,(base-70)*.55);b.scale(1,.45);b.fillRect(0,0,W,(base+200)/.45);b.restore()}
    glowB(L.sx,L.sy,HQ?340:240,sunRGB(),(.18+.12*L.warm)*L.I*vis);
    b.globalCompositeOperation='source-over';
    if(L.I>0){glowB(L.sx,L.sy,58,'255,250,236',.95*L.I*vis);{/* sun disk: bright core, slightly warmer limb */const sd=b.createRadialGradient(L.sx,L.sy,0,L.sx,L.sy,18);sd.addColorStop(0,rgba([255,255,250],L.I*vis));sd.addColorStop(.7,rgba(lerp3(L.sc,[255,255,246],.7),L.I*vis));sd.addColorStop(1,rgba(lerp3(L.sc,[255,236,200],.5),.85*L.I*vis));b.fillStyle=sd;b.beginPath();b.arc(L.sx,L.sy,18,0,6.2832);b.fill()}if(HQ&&L.I>.3&&L.el>2){/* faint lens ghosts along the line through the screen centre */b.globalCompositeOperation='lighter';const cx=W/2,cy=H*.45;[[.55,6,.03],[.8,14,.018],[1.25,4,.035],[1.5,20,.012]].forEach(([f,r,al])=>{const gx=L.sx+(cx-L.sx)*f*2,gy=L.sy+(cy-L.sy)*f*2;b.fillStyle=rgba(lerp3(L.sc,[190,220,255],.5),al*L.I*vis);b.beginPath();b.arc(gx,gy,r,0,6.2832);b.fill()});b.globalCompositeOperation='source-over'}}}
  /* scattered clouds, each at its own altitude */
  if(SCN)for(const c of clouds){
    const hi=c.alt>12000,hh=c.w*(hi?.13:.25),x=(((c.x-cOff*c.p)%CW)+CW)%CW-600,y=FLY+(ALT-c.alt)*(.03+.06*c.p)-hh/2;if(y<-160||y>base||x>W+20)continue;
    if(solid&&c.alt<LAYER_T+600)continue;
    b.globalAlpha=(hi?.3+.3*c.p:.45+.45*c.p)*(1-.35*g)*(MIN?.45:1);b.drawImage(sprFor(x+c.w/2),x,y,c.w,hh);
  }
  b.globalAlpha=1;
  /* light shafts when the sun is low */
  if(HQ&&L.I>.05&&L.el<28&&vis>.3){b.globalCompositeOperation='lighter';const al=(.02+.04*L.warm)*L.I*vis;
    for(let i=0;i<7;i++){const an=Math.PI*(.2+i*.1)+Math.sin(simT*.07+i*1.7)*.025,wd=.022+.012*hash(i),len=1100;
      const rg=b.createRadialGradient(L.sx,L.sy,30,L.sx,L.sy,len);rg.addColorStop(0,rgba(L.sc,al));rg.addColorStop(1,rgba(L.sc,0));b.fillStyle=rg;
      b.beginPath();b.moveTo(L.sx,L.sy);b.lineTo(L.sx+Math.cos(an-wd)*len,L.sy+Math.sin(an-wd)*len);b.lineTo(L.sx+Math.cos(an+wd)*len,L.sy+Math.sin(an+wd)*len);b.closePath();b.fill()}
    b.globalCompositeOperation='source-over'}
  deco=false;
  if(!MIN&&vis>0){const rt=performance.now()/1000,clr=wx.type==='clear'||wx.type==='few';
    /* high cirrus: long thin wisps that drift slowly, so a clear sky never looks empty */
    if(clr&&L.dark<.85){b.save();if(HQ)b.filter='blur(1.4px)';b.lineCap='round';b.strokeStyle=rgba(lerp3([255,255,255],L.sc,.3),1);
      for(let i=0;i<6;i++){const ww=W+700,y=base*(.1+hash(i+.31)*.32)*(1-af*.5),len=200+hash(i+.93)*280,x=(((hash(i+.57)*ww-tOff*.04-rt*2.2)%ww)+ww)%ww-350;
        b.globalAlpha=(.1+.08*hash(i+.2))*vis*(1-L.dark*.75);for(let j=0;j<4;j++){b.lineWidth=1+hash(i*7+j)*2.4;b.beginPath();b.moveTo(x+j*16,y+j*4);b.quadraticCurveTo(x+len*.5,y-9+j*3,x+len-j*22,y+5+j*3);b.stroke()}}
      b.restore()}
    /* a distant airliner crosses high up every two and a half minutes, laying a contrail */
    if(ALT<22000&&L.dark<.9){const t=((rt+35)%150)/42;if(t<1){deco=true;const x=-80+t*(W+160),y=base*.16+Math.sin(t*2)*6,len=Math.min(420,x+80);
      const cg=b.createLinearGradient(x-len,0,x,0);cg.addColorStop(0,rgba([255,255,255],0));cg.addColorStop(1,rgba([255,255,255],.55*vis*(1-L.dark*.6)));
      b.strokeStyle=cg;b.lineWidth=2;b.beginPath();b.moveTo(x-len,y+2);b.lineTo(x-6,y);b.stroke();
      b.fillStyle=rgba(lerp3([70,80,96],L.hor,.35),.9*vis);b.fillRect(x-5,y-1,8,1.8);b.fillRect(x-3,y-2.6,2,4.6)}}
    /* a small flock of birds crosses low over the fields in daylight */
    if(L.dark<.55&&GOF<200){const t=((rt+80)%110)/26;if(t<1){deco=true;b.strokeStyle=rgba(lerp3([38,46,58],L.hor,.3),.6*vis);b.lineWidth=1.3;b.lineCap='round';b.beginPath();
      for(let i=0;i<5;i++){const bx=W+60-t*(W+140)+(i%2?i*13:-i*9)+Math.sin(rt*.7+i)*6,by=base-150+GOF+[0,-9,8,-16,14][i]+Math.sin(rt*1.3+i*2)*3,w=2+Math.sin(rt*9+i*1.7)*2.4;
        b.moveTo(bx-5,by-w);b.quadraticCurveTo(bx-2,by-w*.2,bx,by);b.quadraticCurveTo(bx+2,by-w*.2,bx+5,by-w)}b.stroke()}}}
  /* the ground sinks away below the aircraft as it climbs */
  if(GOF<430&&SCN){b.save();b.translate(0,GOF);
    if(!MIN&&SCN){/* far mountains: sharp peaks, deep in the haze, with snow caps catching the light */
      const u0=tOff*.09,fx=((u0%6)+6)%6,P=[];for(let x=-6-fx;x<=W+12;x+=6){const u=x+u0,r=Math.pow(1-Math.abs(Math.sin(u/330)),1.8)*.6+Math.pow(1-Math.abs(Math.sin(u/137+1.3)),1.5)*.3+(1-Math.abs(Math.sin(u/53+.4)))*.1;P.push(x,base-(72+150*r))}
      const mc=lerp3(lerp3(lerp3(tintC([126,146,176]),hor,.6),[44,50,66],L.dark*.45),lerp3(grey,hor,.5),g*.8);b.save();b.beginPath();b.moveTo(P[0],base);for(let i=0;i<P.length;i+=2)b.lineTo(P[i],P[i+1]);b.lineTo(P[P.length-2],base);b.closePath();
      b.fillStyle=vg(base-222,base-40,rgba(mc,1),rgba(lerp3(mc,hor,.55),1));b.fill();b.clip();
      const sn=vg(base-222,base-168,rgba(lerp3(XMAS?[250,252,255]:[236,242,250],L.hor,.38),.85*(1-L.dark*.55)*(1-g*.7)),rgba(lerp3([236,242,250],hor,.5),0));b.fillStyle=sn;b.fillRect(0,base-222,W,60);b.restore()}
    if(!MIN)ridge(.18,560,60,34,[150,176,206],[206,220,234],.42,false);
    if(!MIN)ridge(.34,330,40,22,[118,148,160],[176,196,202],.22,true,[112,142,150]);
    ridge(.55,210,24,13,[110,144,108],[157,180,148],.06,true,[85,120,79]);
    const hz=b.createLinearGradient(0,base-90,0,base);hz.addColorStop(0,rgba(L.hor,0));hz.addColorStop(1,rgba(L.hor,.28+.3*af));b.fillStyle=hz;if(!MIN)b.fillRect(0,base-90,W,90);
    /* sea mirrors the sky; the sun or moon leaves a glitter path */
    b.fillStyle=vg(base-5,base,rgba(lerp3(L.hor,L.mid,.45),1),rgba(lerp3(tintC([70,120,170]),L.mid,.3),1));b.fillRect(0,base-5,W,5);
    b.fillStyle='rgba(255,255,255,'+(.4*(1-L.dark)+.12)+')';for(let k=Math.floor(tOff/37),e=Math.floor((tOff+W)/37);k<=e;k++)if(hash(k)>.6)b.fillRect(k*37-tOff,base-3.5+hash(k+.3)*2,8+hash(k+.1)*8,.8);
    if(HQ&&vis>0){b.globalCompositeOperation='lighter';const gl=L.I>.05,px=gl?L.sx:980,ga=(gl?.75*L.I:.3*L.dark)*vis,rg=b.createRadialGradient(px,base-2.5,0,px,base-2.5,170);
      rg.addColorStop(0,gl?rgba(L.sc,ga):'rgba(190,206,236,'+ga+')');rg.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=rg;b.fillRect(px-170,base-5,340,5);b.globalCompositeOperation='source-over'}
    b.restore();
    /* near ground on its own layer: day colours, then the colour grade, then lights */
    b=gx;b.setTransform(BDPR,0,0,BDPR,0,0);b.clearRect(0,0,W,H);
    const inAp=x=>apOn&&x-apX>-2150&&x-apX<5000;
    const lh=x=>{const u=x+tOff;return inAp(x)?0:landAt(u)*(13+9*Math.sin(u/140)+5*Math.sin(u/53+2))};
    const FC=XMAS?[['#eef3f9','#d6dfea'],['#f4f7fb','#dde5ee'],['#e6edf5','#cfd9e5'],['#f0f4f9','#d9e2ec'],['#e9eef5','#d2dbe6']]:[['#86a862','#6a8c50'],['#9cb36a','#7f9a56'],['#b3b870','#959b5c'],['#78a05c','#5f844a'],['#a9a46a','#8b8755']];
    for(let k=Math.floor(tOff/110),e=Math.floor((tOff+W)/110);k<=e;k++){const x0=k*110-tOff,x1=x0+110.6,fc=FC[Math.floor(hash(k)*FC.length)];
      b.fillStyle=vg(base-27,base,fc[0],fc[1]);b.beginPath();b.moveTo(x0,base);for(let x=x0;x<x1;x+=10)b.lineTo(x,base-lh(x));b.lineTo(x1,base-lh(x1));b.lineTo(x1,base);b.closePath();b.fill();
      const hx=x0+110,hh=lh(hx);if(hh>4&&hash(k+.4)>.35){b.fillStyle=XMAS?'#b9c9d4':'#4b6c42';b.beginPath();for(let j=0;j<3;j++){const r=2.4+hash(k+j)*1.8;b.moveTo(hx-4+j*4+r,base-hh);b.arc(hx-4+j*4,base-hh+.5,r,0,6.2832)}b.fill()}}
    if(apOn){b.fillStyle=XMAS?'#e3eaf2':'#7d9c64';b.fillRect(apX-2150,base-5,7150,5)}
    const turb=[],town=[];
    for(let k=Math.floor((tOff-40)/520),e=Math.floor((tOff+W+40)/520);k<=e;k++){
      if(hash(k+.7)<.55)continue;const u0=k*520+hash(k+.9)*300,x=u0-tOff;if(landAt(u0)<.9||inAp(x))continue;
      const y0=base-lh(x);b.strokeStyle='#f2f4f7';b.lineWidth=1.3;b.beginPath();b.moveTo(x,y0);b.lineTo(x,y0-30);b.stroke();
      b.lineWidth=1;for(let j=0;j<3;j++){const an=simT*1.4+hash(k)*6+j*2.094;b.beginPath();b.moveTo(x,y0-30);b.lineTo(x+Math.cos(an)*13,y0-30+Math.sin(an)*13);b.stroke()}
      turb.push(x,y0-31)}
    for(let k=Math.floor((tOff-140)/760),e=Math.floor((tOff+W+140)/760);k<=e;k++){
      if(hash(k)<.42)continue;const u0=k*760+hash(k+.5)*400,x0=u0-tOff;if(landAt(u0)<.9||inAp(x0)||inAp(x0+110))continue;
      const n=5+Math.floor(hash(k+.2)*5);
      for(let i=0;i<n;i++){const bx=x0+i*13,bw=8+hash(k*3+i)*6,bh=7+hash(k*5+i)*22,by=base-lh(bx)-bh+2;
        b.fillStyle=mix([226,229,233],[222,206,186],hash(k*11+i));b.fillRect(bx,by,bw,bh);shade(bx,by,bw,bh);
        if(hash(k*13+i)>.6){b.fillStyle=mix([164,92,70],[96,104,116],hash(k*7+i));b.beginPath();b.moveTo(bx-1,by);b.lineTo(bx+bw/2,by-5);b.lineTo(bx+bw+1,by);b.closePath();b.fill()}
        town.push(bx,by,bh,k*9+i)}}
    if(apOn){drawAirport(apX,base,false);
      if(a.ph==='PUSH'){const x0=a.x+68*S+6;b.strokeStyle='#59616c';b.lineWidth=1.5;b.beginPath();b.moveTo(a.x+68*S,base-4);b.lineTo(x0,base-5);b.stroke();
        b.fillStyle='#e3b324';b.fillRect(x0,base-11,26,8);b.fillRect(x0+15,base-16,9,6);wheel(x0+5,base-3,3);wheel(x0+21,base-3,3)}
      drawStand(base,false)}
    /* colour grade for the time of day */
    if(L.tint[3]>.005){b.globalCompositeOperation='source-atop';b.fillStyle=rgba(L.tint,L.tint[3]);b.fillRect(0,0,W,H);b.globalCompositeOperation='source-over'}
    /* lights */
    if(L.dark>.04){b.globalAlpha=L.dark;b.fillStyle='rgba(255,217,138,.9)';
      for(let i=0;i<town.length;i+=4)for(let j=0;j<town[i+2]-5;j+=5)if(hash(town[i+3]+j)>.4)b.fillRect(town[i]+2,town[i+1]+2+j,2,2);
      if(simT%2<1){b.fillStyle='#ff4034';for(let i=0;i<turb.length;i+=2)b.fillRect(turb[i]-1,turb[i+1]-1,2,2)}
      if(HQ){b.globalCompositeOperation='lighter';for(let i=0;i<town.length;i+=8)glowB(town[i]+4,town[i+1]+town[i+2]*.5,26,'255,200,120',.16);b.globalCompositeOperation='source-over'}
      b.globalAlpha=1}
    if(apOn){drawAirport(apX,base,true);drawStand(base,true)}
    b=b0;b.drawImage(gcv,0,GOF,W,H);
  }
  /* cloud layer: a ceiling from below, fog inside, a deck that sinks away above */
  const lay=tintC([176,184,194]),fogC=tintC([214,220,227]);
  if(!MIN&&solid&&ALT<LAYER_B+300){const cy=FLY-70-(LAYER_B-ALT)*.035,cg=b.createLinearGradient(0,cy-60,0,cy+30);
    cg.addColorStop(0,rgba(lay,.95));cg.addColorStop(1,rgba(lay,0));
    b.fillStyle=rgba(lay,.95);b.fillRect(0,0,W,Math.max(0,cy-60));b.fillStyle=cg;b.fillRect(0,cy-60,W,90)}
  const fog=MIN?0:solid?clamp((ALT-LAYER_B+200)/500,0,1)*clamp((LAYER_T+150-ALT)/450,0,1):0;FOGN=MIN?0:Math.max(fog,wx.type==='rain'?low*.6:0);
  if(fog>0){b.fillStyle=rgba(fogC,.94*fog);b.fillRect(0,0,W,H)}
  const da=solid?clamp((ALT-LAYER_T+250)/450,0,1):clamp((ALT-LAYER_B)/1800,0,1);
  if(da>0&&SCN){
    const top=MIN?base-56:Math.min(base-26,FLY+64+Math.max(0,ALT-LAYER_T)*.016),amp=clamp(1-(ALT-LAYER_T)/30000,.35,1),hi=clamp((ALT-11000)/9000,0,1);
    b.globalAlpha=MIN?0:da*hi;
    const zg=b.createLinearGradient(0,0,0,top);zg.addColorStop(0,L.dark>.5?'rgba(0,2,10,.5)':'rgba(8,36,104,.36)');zg.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=zg;b.fillRect(0,0,W,top);
    b.globalAlpha=MIN?0:da;
    const band=lerp3(L.hor,L.cl,.5),hb=b.createLinearGradient(0,top-80,0,top+6);hb.addColorStop(0,rgba(band,0));hb.addColorStop(1,rgba(band,.85));b.fillStyle=hb;b.fillRect(0,top-80,W,86);
    const ys=[];for(let x=-6;x<=W+6;x+=6){const u=x+tOff*.6;ys.push(top+amp*(9*Math.sin(u/88)+5*Math.sin(u/31+1)+3*Math.sin(u/13+4)+6*Math.sin(u/233+2)))}
    b.globalAlpha=da*(.6+.4*cov)*(MIN?.7:1);
    b.fillStyle=vg(top-14,Math.max(top+40,top+(base-top)*.8),rgba(L.cl,1),rgba(lerp3(L.cs,L.cl,.5),1));b.beginPath();b.moveTo(-6,base);
    for(let i=0;i<ys.length;i++)b.lineTo(-6+i*6,ys[i]);b.lineTo(W+6,base);b.closePath();b.fill();
    b.save();b.clip();
    b.fillStyle=rgba(L.cs,.16);
    for(let k=Math.floor(tOff*.6/140),e=Math.floor((tOff*.6+W)/140);k<=e;k++){const x=k*140-tOff*.6+hash(k)*60;b.beginPath();b.ellipse(x,top+46+hash(k+.3)*90,110+hash(k+.6)*90,3+hash(k+.9)*4,0,0,6.2832);b.fill()}
    /* the low sun rakes across the tops; the aircraft throws a shadow with a faint halo */
    if(HQ&&L.I>.05){b.globalCompositeOperation='lighter';const rg=b.createRadialGradient(L.sx,top,0,L.sx,top,520);rg.addColorStop(0,rgba(L.sc,(.2+.35*L.warm)*L.I));rg.addColorStop(1,rgba(L.sc,0));
      b.fillStyle=rg;b.save();b.translate(0,top*.7);b.scale(1,.3);b.fillRect(0,0,W,H/.3);b.restore();b.globalCompositeOperation='source-over'}
    if(L.I>.1&&ALT>LAYER_T+300){const gap=ALT-LAYER_T,w=clamp(64-gap/520,7,64),sxp=a.x-(L.sx-a.x)*.12,syp=Math.max(top+16,Math.min(base-8,top+20+gap*.002));
      b.save();b.translate(sxp,syp);b.scale(1,.16);const sg=b.createRadialGradient(0,0,0,0,0,w);sg.addColorStop(0,'rgba(20,30,60,'+.26*L.I+')');sg.addColorStop(.6,'rgba(20,30,60,'+.1*L.I+')');sg.addColorStop(1,'rgba(20,30,60,0)');
      b.fillStyle=sg;b.fillRect(-w,-w,w*2,w*2);
      if(HQ){const hg=b.createRadialGradient(0,0,w*1.1,0,0,w*1.9);hg.addColorStop(0,'rgba(255,255,255,0)');hg.addColorStop(.5,'rgba(255,255,255,'+.16*L.I+')');hg.addColorStop(1,'rgba(255,255,255,0)');b.fillStyle=hg;b.fillRect(-w*2,-w*2,w*4,w*4)}
      b.restore()}
    b.restore();
    for(let row=0;row<2;row++){const par=row?.6:.42,sp=row?74:58,sc2=row?1:.6;
      for(let k=Math.floor(tOff*par/sp)-3,e=Math.floor((tOff*par+W)/sp)+3;k<=e;k++){const hk=hash(k*1.7+row*31);if(hk<.3)continue;
        const x=k*sp-tOff*par+hash(k+row*7)*sp,i=clamp(Math.round((x+6)/6),0,ys.length-1),w=(110+hash(k*3.1+row)*260)*amp*sc2,yo=(hash(k*5.3+row)-.5)*16*amp-(row?0:10*amp);
        b.globalAlpha=da*(row?.5+.4*hk:.35+.3*hk);b.drawImage(sprFor(x),x-w/2,ys[i]-w*.14+yo,w,w*(.2+.1*hash(k*2.3)))}}
    b.globalAlpha=1;
  }
  if(!MIN&&!XMAS&&wx.type==='rain'&&low>0&&fog<.5){b.strokeStyle=rgba(lerp3([222,232,242],L.hor,.3),(.24-.09*L.dark)*low);b.lineWidth=.8;const sl=7+a.ias*.11;b.beginPath();
    for(let i=0;i<(HQ?260:120);i++){const x=(((hash(i+.13)*(W+120)-simT*(140+a.ias*2.2))%(W+120))+W+120)%(W+120),y=(hash(i+.57)*base+simT*(720+hash(i+.31)*260))%base;b.moveTo(x,y);b.lineTo(x-sl,y+26)}
    b.stroke()}
  if(XMAS){const fa=clamp(1-ALT/9000,0,1);if(fa>0){
    /* a sleigh crosses the sky every minute and a half */
    const nowS=performance.now()/1000,dS=Math.min(.1,Math.max(0,nowS-snT));snT=nowS;snX+=dS*(14+a.ias*1.2);snY+=dS;
    const st=(snY%90)/28;if(st<1){const sx=W+70-st*(W+260),sy=H*.17+Math.sin(st*9)*7;b.fillStyle=rgba(lerp3([26,30,44],L.hor,.25),.8*fa);
      b.fillRect(sx,sy-4,14,5);b.fillRect(sx-1.5,sy+1.6,18,1);b.beginPath();b.arc(sx+6,sy-7,3,0,6.2832);b.fill();
      for(let i=0;i<3;i++){const rx=sx-17-i*13,ry=sy+Math.sin(snY*5+i)*1.2;b.fillRect(rx,ry-5,8,3.2);b.fillRect(rx-2.6,ry-8.4,2.8,3.8);b.fillRect(rx+.6,ry-2,1,4.2);b.fillRect(rx+6.4,ry-2,1,4.2)}
      b.fillRect(sx-43,sy-3.4,43,.6)}
    /* snowfall in three depths; it thins out as the aircraft climbs */
    b.fillStyle='rgba(255,255,255,'+(.85*fa).toFixed(3)+')';b.beginPath();const n=HQ?240:120,ww=W+80;
    for(let i=0;i<n;i++){const z=.4+hash(i+.7)*.6,x=(((hash(i+.11)*ww-snX*z+Math.sin(snY*.8+i)*6)%ww)+ww)%ww-40,y=(hash(i+.43)*H+snY*(24+z*34))%H,r=.7+z*1.5;b.moveTo(x+r,y);b.arc(x,y,r,0,6.2832)}
    b.fill()}}
  /* apron: tarmac with a taxi line fills the strip behind the flight bar and the taskbar, so the picture runs to the screen edge */
  if(OV&&!MIN){const y0=H-TB+GOF-1;if(y0<H){b.fillStyle=vg(y0,H,rgba(tintC([70,76,84]),1),rgba(tintC([38,43,50]),1));b.fillRect(0,y0,W,H-y0);b.fillStyle=rgba(tintC([228,190,72]),.6);b.fillRect(0,y0+(H-y0)*.8,W,1.3)}}
  /* lens: a soft darkening toward the corners */
  if(HQ&&!MIN){const vg2=b.createRadialGradient(W/2,H*.46,W*.34,W/2,H*.46,W*.74);vg2.addColorStop(0,'rgba(0,4,16,0)');vg2.addColorStop(1,'rgba(0,4,16,'+(.2+.14*L.dark)+')');b.fillStyle=vg2;b.fillRect(0,0,W,H)}
}

/* drawing */
let night=false;
const line=(x1,y1,x2,y2)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
const circ=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,6.2832);ctx.fill()};
const poly=p=>{ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.closePath()};
/* aircraft types share one side-view frame; k scales it about the wheels, the rest picks engines, wing height and tail */
const ACS=[{id:'jet',name:'Narrowbody jet',sub:'Short and medium haul',k:1,eng:'wing',es:1,tail:'low',wing:0,wl:1,win:[4.1,1.7,2.3],nav:[-57.5,-9.6]},
  {id:'rj',name:'Regional jet',sub:'Rear engines and a T-tail',k:.8,eng:'rear',es:.78,tail:'T',wing:0,wl:1,win:[4.6,1.8,2.4],nav:[-57.5,-9.6]},
  {id:'wide',name:'Widebody jet',sub:'Long haul, big engines',k:1.3,eng:'wing',es:1.3,tail:'low',wing:0,wl:0,win:[3.1,1.25,1.8],nav:[-50,3]},
  {id:'prop',name:'Turboprop',sub:'High wing and propellers',k:.74,eng:'prop',es:.72,tail:'T',wing:-15.5,wl:0,win:[4.8,1.9,2.5],nav:[-50,-12.3]}];
let ac=0;try{ac=clamp(+(store.get('deskliner-ac')||0)|0,0,ACS.length-1)}catch(e){}
const px=lx=>lx*S*ACS[ac].k,py=ly=>(28.4*(1-ACS[ac].k)+ly*ACS[ac].k)*S;
function vgrad(y0,y1,stops){const g=ctx.createLinearGradient(0,y0,0,y1);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g}
function fus(){ctx.beginPath();ctx.moveTo(100,3);ctx.bezierCurveTo(98,-4,90,-10.5,78,-11);ctx.lineTo(-96,-9.5);ctx.quadraticCurveTo(-104,-8.5,-103,-6);
  ctx.bezierCurveTo(-82,1,-62,11,-42,11);ctx.lineTo(76,11);ctx.bezierCurveTo(90,11,98,8,100,3);ctx.closePath()}
function bob(){return clamp(ALT/1500,0,1)*(Math.sin(simT*.9)*1.5+Math.sin(simT*2.3)*.5)}
function xf(){const g=clamp(1-(GY-a.y)/30,0,1),sq=a.ph==='ROLL'?2.2*Math.exp(-3.5*a.t)*Math.sin(8*a.t):0;
  const e=a.oleo*3.4;ctx.translate(a.x,RY+sq+bob()-e*S);ctx.translate(0,28.4*S);ctx.scale(ACS[ac].k,ACS[ac].k);ctx.translate(0,-28.4*S);ctx.scale(S,S);ctx.translate(-10*g,(28+e)*g);ctx.rotate(-a.pitch);ctx.translate(10*g,-(28+e)*g)}
function drawPlane(){
  const L=LIV[liv],T=ACS[ac],edge='rgba(38,48,62,.4)';
  ctx.save();xf();ctx.lineJoin='round';
  if(a.gear>.03){const g=a.gear,e=a.oleo*3.4,th=(1-g)*1.75,nl=16.5+e,nx=68+Math.sin(th)*nl,ny=8+Math.cos(th)*nl,fold=Math.cos((1-g)*1.48),my=9+(15.2+e)*fold,ws=.55+.45*fold;
    ctx.strokeStyle='#8b939e';ctx.lineCap='round';
    /* main gear folds inward, so from the side the leg shortens; a belly door hangs open in transit */
    ctx.lineWidth=1.9;line(-10,9,-10,my-1.5);ctx.lineWidth=1;line(-10,9+6*fold,-15.5,9);
    if(g<.97){ctx.strokeStyle='#aab1bb';ctx.lineWidth=1.2;line(-17,11,-17+3*(1-g),11+6*Math.sin(Math.min(1,(1-g)*2.2)*3.1416))}
    ctx.fillStyle='#1c2026';circ(-10,my,4.2*ws);ctx.fillStyle='#9aa2ad';circ(-10,my,1.5*ws);
    /* nose gear swings forward into its bay */
    ctx.strokeStyle='#8b939e';ctx.lineWidth=1.6;line(68,8,nx,ny-1);ctx.lineWidth=.9;line(68+Math.sin(th)*6,8+Math.cos(th)*6,72,8);
    ctx.fillStyle='#1c2026';circ(nx,ny,3.5);ctx.fillStyle='#9aa2ad';circ(nx,ny,1.2)}
  /* fin with emblem */
  const tg=ctx.createLinearGradient(-100,-43,-64,-10);tg.addColorStop(0,L.tail2);tg.addColorStop(1,L.tail);
  ctx.fillStyle=tg;poly([-58,-10.5,-87,-43,-100,-43,-95,-10]);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=.6;line(-93,-41,-88.5,-10.5);
  ctx.strokeStyle=L.stripe;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(-84,-25,5.2,0,6.2832);ctx.stroke();line(-88,-22.5,-84,-28);line(-84,-28,-80,-22.5);
  if(XMAS&&T.tail!=='T'){/* santa hat on the fin, tip blown back by the airflow */
    ctx.fillStyle='#d8343a';poly([-85.5,-43.5,-93,-51.5,-110,-50.5,-101.5,-43.5]);ctx.fill();
    ctx.fillStyle='#fff';ctx.fillRect(-102.5,-44.8,18,2.9);ctx.beginPath();ctx.arc(-110.6,-50.6,2.2,0,6.2832);ctx.fill()}
  /* antennas */
  ctx.fillStyle='#aab1bb';poly([32,-11,29.5,-14.2,27.5,-11]);ctx.fill();poly([-22,-10.4,-24.5,-13.4,-26.5,-10.3]);ctx.fill();poly([22,11,19.5,13.8,17.5,11]);ctx.fill();
  /* fuselage */
  fus();ctx.fillStyle=vgrad(-11,11,['#ffffff','#f3f5f8','#e2e6eb','#b4bbc5']);ctx.fill();
  ctx.save();fus();ctx.clip();
  ctx.fillStyle=L.belly;ctx.beginPath();ctx.moveTo(104,6);ctx.bezierCurveTo(40,7,-30,6,-110,-16);ctx.lineTo(-110,14);ctx.lineTo(104,14);ctx.closePath();ctx.fill();
  ctx.strokeStyle=L.stripe;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(104,3.9);ctx.bezierCurveTo(40,4.9,-30,3.9,-110,-18.3);ctx.stroke();
  ctx.fillStyle=vgrad(3,11,['rgba(0,0,0,0)','rgba(0,0,0,.3)']);ctx.fillRect(-110,3,220,9);
  ctx.fillStyle=vgrad(-11,-7.5,['rgba(255,255,255,.9)','rgba(255,255,255,0)']);ctx.fillRect(-100,-11,190,3.5);
  ctx.fillStyle='rgba(20,28,40,.13)';poly([26,6,-20,8.4,-26,12,30,12]);ctx.fill();
  ctx.strokeStyle='rgba(38,48,62,.3)';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(90,-9.4);ctx.quadraticCurveTo(92.5,0,90,9.6);ctx.stroke();
  ctx.restore();
  fus();ctx.strokeStyle=edge;ctx.lineWidth=.5;ctx.stroke();
  ctx.fillStyle=L.tail;ctx.font='600 5.4px "Barlow Condensed","Arial Narrow",Arial,sans-serif';ctx.fillText(L.name.toUpperCase(),22,-6.3);
  if(window.DL_REG){ctx.fillStyle='rgba(255,255,255,.9)';ctx.font='600 4.6px "Barlow Condensed","Arial Narrow",Arial,sans-serif';ctx.fillText(window.DL_REG,-91,-12.4)}
  ctx.fillStyle='#27303d';for(let x=-64;x<=64;x+=T.win[0])ctx.fillRect(x,-5.2,T.win[1],T.win[2]);
  ctx.fillStyle='#1b242f';poly([79,-9,87.5,-7,92,-4.3,84.5,-4.3,79,-5.2]);ctx.fill();
  ctx.strokeStyle='rgba(235,240,246,.7)';ctx.lineWidth=.5;line(84.2,-7.8,85.6,-4.3);
  ctx.strokeStyle=edge;ctx.strokeRect(69.5,-7.5,4,11);ctx.strokeRect(-77,-7.5,4,11);ctx.strokeRect(1.5,-6.6,2.7,5);ctx.strokeRect(-3.4,-6.6,2.7,5);ctx.strokeRect(40,3.6,9,6);
  ctx.fillStyle='#3a424d';circ(-102.6,-6.7,1.1);
  /* stabiliser: on the fuselage, or on top of the fin for a T-tail */
  ctx.save();if(T.tail==='T')ctx.translate(2,-36.5);ctx.fillStyle=vgrad(-8,-2,['#d3d8df','#959ea9']);poly([-74,-3.5,-98,-8,-106,-8,-93,-2.2]);ctx.fill();ctx.strokeStyle=edge;ctx.stroke();ctx.restore();
  /* engine */
  const thr=a.ph==='TKOF'?clamp(a.t/1.4,0,1):(a.ph==='ROT'||(a.ph==='CLIMB'&&GY-a.y<120))?1:0;
  const engAt=(ax,ay,tx,ty,sc)=>{ctx.save();ctx.translate(tx,ty);ctx.scale(sc,sc);ctx.translate(-ax,-ay);
  if(thr>0&&T.eng!=='prop'){const eg=ctx.createLinearGradient(-14,0,-100,0);eg.addColorStop(0,'rgba(214,219,226,'+.24*thr+')');eg.addColorStop(1,'rgba(214,219,226,0)');
    ctx.fillStyle=eg;poly([-14,13.6,-100,9.5,-100,23,-14,18]);ctx.fill()}
  if(T.eng==='wing'){ctx.fillStyle='#a6adb8';poly([16,8,-6,8.5,-2,10.6,13,10.6]);ctx.fill()}
  ctx.fillStyle='#59616c';poly([-9,14,-14.5,15,-14.5,16.4,-9,17.4]);ctx.fill();
  ctx.beginPath();ctx.moveTo(25,9.6);ctx.bezierCurveTo(27.5,12,27.5,19,25,21.4);ctx.lineTo(2,21.2);ctx.quadraticCurveTo(-7,20,-9,17.6);
  ctx.lineTo(-9,13.6);ctx.quadraticCurveTo(-7,11,2,9.8);ctx.closePath();
  ctx.fillStyle=vgrad(9.5,21.5,['#f2f4f7','#cfd4db','#8a929d']);ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=.5;ctx.stroke();
  ctx.fillStyle='#252b33';ctx.beginPath();ctx.ellipse(25.2,15.5,1.5,5.3,0,0,6.2832);ctx.fill();ctx.fillStyle='#c9cfd7';circ(25.6,15.5,.9);
  ctx.strokeStyle='#e9edf2';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(23.4,10.2);ctx.bezierCurveTo(25.6,12.4,25.6,18.6,23.4,20.8);ctx.stroke();
  ctx.fillStyle=L.tail;ctx.fillRect(8,13.2,7,1.6);
  if(a.ph==='ROLL'&&a.ias>70){ctx.fillStyle='#262c34';ctx.fillRect(3,10.3,3.4,10.6);
    ctx.fillStyle='rgba(214,219,226,.16)';poly([6,10,44,1,50,8,8,14]);ctx.fill();poly([6,21,44,27,48,22,8,17]);ctx.fill()}
  if(T.eng==='prop'){const run=a.ph!=='PARKED'||(a.gs.mode==='dep'&&a.gs.t>=DEP_T-10);
    ctx.fillStyle='#dfe3e8';poly([25,12.6,31.5,15.5,25,18.4]);ctx.fill();
    if(run){ctx.fillStyle='rgba(34,40,50,.13)';ctx.beginPath();ctx.ellipse(28.5,15.5,1.9,17.5,0,0,6.2832);ctx.fill();
      ctx.strokeStyle='rgba(245,247,250,.5)';ctx.lineWidth=.5;ctx.beginPath();ctx.ellipse(28.5,15.5,1.9,17.5,0,0,6.2832);ctx.stroke();
      ctx.strokeStyle='rgba(240,190,60,.55)';ctx.lineWidth=.9;line(28.5,-1.6,28.5,-.2);line(28.5,31.2,28.5,32.6)}
    else{ctx.strokeStyle='#2a3038';ctx.lineWidth=1.7;ctx.lineCap='round';line(28.5,15.5,28.5,-1);line(28.5,15.5,27.4,31);line(28.5,15.5,29.6,26)}}
  ctx.restore()};
  if(T.eng==='rear')engAt(8,15.5,-60,-2.5,T.es);else if(T.eng==='prop')engAt(8,15.5,12,-3.2,T.es);else engAt(8,9,8,9,T.es);
  /* slat, flap, spoilers, wing, sharklet (the turboprop carries its wing on top of the fuselage) */
  ctx.save();ctx.translate(0,T.wing);
  if(a.flaps>.03){const f=a.flaps;ctx.fillStyle='#9aa2ad';poly([24,5.5,-45,2,-44,2.6+1.3*f,26,6.6+1.3*f]);ctx.fill();
    ctx.fillStyle='#868e99';poly([-17,7.6,-36,5,-38-1.5*f,5+7*f,-19-1.5*f,7.6+8*f]);ctx.fill()}
  if(a.ph==='ROLL'){ctx.fillStyle='#6f7884';poly([-4,6.6,-30,5,-33,0,-7,2.5]);ctx.fill()}
  const wg=ctx.createLinearGradient(20,4,-46,6);wg.addColorStop(0,'#c9cfd7');wg.addColorStop(1,'#808994');
  ctx.fillStyle=wg;poly([24,5.5,-18,7.8,-50,3.2,-45,2]);ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=.5;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=.5;line(23,5.6,-44.5,2.1);
  if(T.wl){ctx.fillStyle=L.tail;poly([-45,2,-50,3.2,-59,-9.5,-56,-10]);ctx.fill()}
  ctx.restore();
  ctx.restore();
}
function glow(x,y,r,rgb,al){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+al+')');g.addColorStop(.25,'rgba('+rgb+','+al*.55+')');g.addColorStop(1,'rgba('+rgb+',0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,6.2832);ctx.fill()}
function drawLights(){
  const p=a.ph;ctx.save();xf();
  const E=L.dark,wa=clamp((E-.2)/.4,0,1),T=ACS[ac],nx=T.nav[0],ny=T.nav[1];
  if(wa>0){ctx.globalAlpha=wa;ctx.fillStyle='#ffd98a';let i=0;for(let x=-64;x<=64;x+=T.win[0],i++)if(i*7%5)ctx.fillRect(x,-5.2,T.win[1],T.win[2]);ctx.fillStyle='rgba(255,236,190,.5)';poly([79,-9,87.5,-7,92,-4.3,84.5,-4.3,79,-5.2]);ctx.fill();ctx.globalAlpha=1}
  ctx.globalCompositeOperation='lighter';
  const ll=p==='TKOF'||p==='ROT'||p==='ROLL'||(AIR.has(p)&&altFt(GY-a.y)<10000);
  if(ll){const A=.1+.3*E+.35*FOGN,len=215+90*FOGN,g=ctx.createLinearGradient(22,8,len,10);g.addColorStop(0,'rgba(255,244,214,'+A+')');g.addColorStop(1,'rgba(255,244,214,0)');
    ctx.fillStyle=g;poly([22,7,len,-24-10*FOGN,len,48+10*FOGN,22,10]);ctx.fill();glow(23,8.5,HQ?10+10*E:6,'255,246,222',.95)}
  else if(p==='PUSH'||p==='LINEUP'||p==='TAXI')glow(68,12,night?7:4,'255,246,222',.8);
  const k=night?1:.75;
  glow(nx,ny,night?7:4.5,'40,230,110',.95*k);
  glow(-104,-6.5,night?5:3.5,'255,255,255',.8*k);
  if(night&&p!=='PARKED')glow(-84,-25,16,'255,250,235',.22);
  const bOn=!(p==='PARKED'&&!(a.gs.mode==='dep'&&a.gs.t>=DEP_T-10))&&(simT%1.1)<.13;
  if(bOn){glow(-6,-11.5,night?13:8,'255,40,30',1);glow(10,11.8,night?11:7,'255,40,30',.9)}
  const st=simT%1.4,sOn=p!=='PARKED'&&p!=='PUSH'&&p!=='TAXI'&&(st<.06||(st>.16&&st<.22));
  if(sOn)glow(nx,ny,(night?22:14)+(HQ?10*E+30*FOGN:0),'255,255,255',1);
  ctx.restore();
  /* pool of light on the runway ahead of the nose */
  if(ll&&ALT<260&&E>.05){const pa=.34*E*(1-ALT/260),px=a.x+175*S,w=150;ctx.save();ctx.translate(px,H-TB-3+GOF);ctx.scale(1,.07);
    const pg=ctx.createRadialGradient(0,0,0,0,0,w);pg.addColorStop(0,'rgba(255,244,214,'+pa+')');pg.addColorStop(1,'rgba(255,244,214,0)');ctx.fillStyle=pg;ctx.fillRect(-w,-w,w*2,w*2);ctx.restore()}
  ctx.globalCompositeOperation='source-over';
}
function drawTape(){
  if(ALT<25)return;const x=W-18,kt=.12,A=clamp(ALT/250,0,1),base=H-TB,ink=night?'230,235,241':'23,32,43';
  if(MIN){ctx.fillStyle=night?'rgba(20,26,36,'+.62*A+')':'rgba(255,255,255,'+.72*A+')';rrect(x-76,RY-152,92,304,8);ctx.fill()}
  ctx.strokeStyle='rgba('+ink+','+.5*A+')';ctx.fillStyle='rgba('+ink+','+.75*A+')';ctx.lineWidth=1;ctx.font='500 12px "JetBrains Mono",ui-monospace,monospace';ctx.textAlign='right';ctx.textBaseline='middle';
  for(let t=Math.max(0,Math.ceil((ALT-2700)/500)*500);t<=ALT+2700;t+=500){const y=RY+(ALT-t)*kt;if(y<16||y>base-8||(MIN&&Math.abs(y-RY)>140))continue;const maj=t%1000===0;
    line(x-(maj?14:7),y,x,y);if(maj)ctx.fillText(t>=5000?'FL'+String(t/100).padStart(3,'0'):t.toLocaleString('en-US'),x-19,y)}
  ctx.fillStyle='rgba('+ink+','+.9*A+')';poly([x+3,RY,x+12,RY-5,x+12,RY+5]);ctx.fill();ctx.textAlign='left';ctx.textBaseline='alphabetic'}
function rrect(x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h)}
function drawHud(){
  const ink=night?'#e6ebf1':'#17202b',bg=night?'rgba(20,26,36,.82)':'rgba(255,255,255,.86)',ac=night?'#f2a93b':'#a85f00';
  if(a.man){const x=40,y=368,dev=a.alt-a.dnm*318.4,st=a.dnm<.03?'OVER THE RUNWAY':Math.abs(dev)<40?'ON THE PATH':dev>0?'TOO HIGH':'TOO LOW';
    ctx.fillStyle=bg;rrect(x,y-8,240,132,8);ctx.fill();
    ctx.fillStyle=ink;ctx.font='600 15px "Barlow Condensed","Arial Narrow",Arial,sans-serif';ctx.fillText('YOU HAVE CONTROL',x+14,y+24);
    ctx.font='500 14px "JetBrains Mono",ui-monospace,monospace';ctx.fillText('V/S '+(a.vsd>0?'-':'+')+Math.abs(Math.round(a.vsd/10)*10)+' fpm',x+14,y+48);
    ctx.fillText(Math.round(a.alt)+' ft',x+14,y+68);ctx.fillStyle=st==='ON THE PATH'||st==='OVER THE RUNWAY'?ink:ac;ctx.fillText(st,x+14,y+88);
    ctx.fillStyle=ink;ctx.font='500 11px "JetBrains Mono",ui-monospace,monospace';ctx.fillText('Hold Pull up or Push down',x+14,y+106);
    const gx=x+216,gy=y+50;ctx.strokeStyle=ink;ctx.lineWidth=1;line(gx,gy-38,gx,gy+38);for(let i=-2;i<=2;i++)line(gx-(i?4:8),gy+i*19,gx+(i?4:8),gy+i*19);
    const dy=-clamp(dev/160,-1,1)*38;ctx.fillStyle=ac;poly([gx,gy+dy-7,gx+7,gy+dy,gx,gy+dy+7,gx-7,gy+dy]);ctx.fill();
    ctx.fillStyle=ink;ctx.font='500 9px "JetBrains Mono",ui-monospace,monospace';ctx.textAlign='center';ctx.fillText('HIGH',gx,gy-43);ctx.fillText('LOW',gx,gy+50);ctx.textAlign='left'}
  else if(ctlIn()!==null){const x=40,y=360,n=ctlIn();
    ctx.fillStyle=bg;rrect(x,y,240,96,8);ctx.fill();
    ctx.fillStyle=ac;ctx.font='600 15px "Barlow Condensed","Arial Narrow",Arial,sans-serif';ctx.fillText('GET READY',x+14,y+24);
    ctx.fillStyle=ink;ctx.font='600 30px "Barlow Condensed","Arial Narrow",Arial,sans-serif';ctx.fillText(n+' s',x+14,y+58);const tw=ctx.measureText(n+' s').width;
    ctx.font='500 12px "JetBrains Mono",ui-monospace,monospace';ctx.fillText('until control',x+24+tw,y+55);
    ctx.font='500 11px "JetBrains Mono",ui-monospace,monospace';ctx.fillText('Hold Pull up or Push down',x+14,y+82)}
  if(a.land&&simT-a.land.t<12){const L=a.land,w=520,x=(W-w)/2,y=356;
    ctx.fillStyle=bg;rrect(x,y,w,84,10);ctx.fill();ctx.textAlign='center';
    ctx.fillStyle=ac;ctx.font='600 26px "Barlow Condensed","Arial Narrow",Arial,sans-serif';ctx.fillText(L.grade.toUpperCase()+'  '+L.score+' / 100',W/2,y+34);
    ctx.fillStyle=ink;ctx.font='500 14px "JetBrains Mono",ui-monospace,monospace';
    ctx.fillText(L.vs+' fpm at touchdown, '+Math.abs(L.off).toLocaleString('en-US')+' ft '+(L.off>=0?'past':'before')+' the aiming point',W/2,y+62);ctx.textAlign='left'}
}
function draw(){
  lighting();camera();drawWorld();
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
  const al=ALT;
  if(al<1500){const sa=.42*(1-al/1500)*(.4+.6*Math.max(L.I,.35*L.dark)),w=78*S*ACS[ac].k*(1+al/2200),dx=(L.sx>a.x?-1:1)*al*.07*(1-clamp(L.el,0,60)/75);
    ctx.save();ctx.translate(a.x+dx,H-TB+GOF);ctx.scale(1,.06);const rg=ctx.createRadialGradient(0,0,w*.2,0,0,w);rg.addColorStop(0,'rgba(0,6,18,'+sa+')');rg.addColorStop(1,'rgba(0,6,18,0)');
    ctx.fillStyle=rg;ctx.fillRect(-w,-w,w*2,w*2);ctx.restore()}
  if(al>=28000){const A=clamp((al-28000)/3000,0,1)*(.8-.35*L.dark),cc=Math.round(L.cl[0])+','+Math.round(L.cl[1])+','+Math.round(L.cl[2]),x0=a.x+px(-12),y=RY+py(15)+bob(),g=ctx.createLinearGradient(x0-30,0,x0-760,0);
    g.addColorStop(0,'rgba('+cc+',0)');g.addColorStop(.1,'rgba('+cc+','+A+')');g.addColorStop(1,'rgba('+cc+',0)');
    ctx.fillStyle=g;poly([x0-30,y-1.5,x0-760,y-10,x0-760,y+10,x0-30,y+1.5]);ctx.fill()}
  drawPlane();
  ctx.globalCompositeOperation='source-atop';
  if(L.tint[3]>.01){ctx.fillStyle=rgba(L.tint,L.tint[3]*.72);ctx.fillRect(0,0,W,H)}
  if(FOGN>.02){ctx.fillStyle=rgba(tintC([214,220,227]),.45*FOGN);ctx.fillRect(0,0,W,H)}
  if(HQ&&L.I>.02){const left=L.sx<a.x,x0=a.x+px(-112),x1=a.x+px(112),kg=ctx.createLinearGradient(x0,0,x1,0);
    kg.addColorStop(left?0:1,rgba(L.sc,.3*L.I*(.35+.65*L.warm)));kg.addColorStop(.55,'rgba(0,0,0,0)');kg.addColorStop(left?1:0,'rgba(6,14,36,'+.22*L.I+')');ctx.fillStyle=kg;ctx.fillRect(x0,RY-90,px(224),170);
    const tg=ctx.createLinearGradient(0,RY+py(-14),0,RY+py(26));tg.addColorStop(0,rgba(L.sc,.2*L.I));tg.addColorStop(.45,'rgba(0,0,0,0)');tg.addColorStop(1,'rgba(6,14,36,'+.24*L.I+')');ctx.fillStyle=tg;ctx.fillRect(x0,RY-90,px(224),170)}
  ctx.globalCompositeOperation='source-over';
  if(HQ&&L.I>.15&&FOGN<.5){ctx.globalCompositeOperation='lighter';const sr=Math.round(L.sc[0])+','+Math.round(L.sc[1])+','+Math.round(L.sc[2]);
    glow(a.x+px(L.sx<a.x?-50:60),RY+py(-10)+bob(),20,sr,.5*L.I);glow(a.x+px(18),RY+py(11)+bob(),8,sr,.4*L.I);ctx.globalCompositeOperation='source-over'}
  drawLights();
  for(const s of smoke){ctx.fillStyle='rgba(205,210,216,'+(s.l*.5)+')';circ(s.x,s.y,s.r)}
  drawBanner();drawTape();drawHud();
}

/* flight plan, focus sessions, breaks, logbook, reminders */
const AP=[{i:'EHAM',n:'Amsterdam',atc:'Schiphol',la:52.3086,lo:4.7639,rw:'09'},{i:'EBBR',n:'Brussels',atc:'Brussels',la:50.9014,lo:4.4844,rw:'25R'},
  {i:'EDDL',n:'Dusseldorf',atc:'Dusseldorf',la:51.2895,lo:6.7668,rw:'23L'},{i:'EHBK',n:'Maastricht',atc:'Beek',la:50.9117,lo:5.7701,rw:'03'},
  {i:'EGLL',n:'London',atc:'Heathrow',la:51.4706,lo:-.4619,rw:'09R'},{i:'EDDF',n:'Frankfurt',atc:'Frankfurt',la:50.0379,lo:8.5622,rw:'07R'},
  {i:'LFPG',n:'Paris',atc:'De Gaulle',la:49.0097,lo:2.5479,rw:'09L'},{i:'EDDH',n:'Hamburg',atc:'Hamburg',la:53.6304,lo:9.9882,rw:'23'},
  {i:'EGCC',n:'Manchester',atc:'Manchester',la:53.3537,lo:-2.275,rw:'23R'},{i:'EKCH',n:'Copenhagen',atc:'Kastrup',la:55.618,lo:12.656,rw:'22L'},
  {i:'LSZH',n:'Zurich',atc:'Zurich',la:47.4647,lo:8.5492,rw:'14'},{i:'EGPH',n:'Edinburgh',atc:'Edinburgh',la:55.95,lo:-3.3725,rw:'24'},
  {i:'LOWW',n:'Vienna',atc:'Wien',la:48.1103,lo:16.5697,rw:'29'},{i:'LEBL',n:'Barcelona',atc:'Barcelona',la:41.2971,lo:2.0785,rw:'06L'},
  {i:'LIRF',n:'Rome',atc:'Roma',la:41.8003,lo:12.2389,rw:'16L'},{i:'LEMD',n:'Madrid',atc:'Madrid',la:40.4719,lo:-3.5626,rw:'18R'},
  {i:'LPPR',n:'Porto',atc:'Porto',la:41.2481,lo:-8.6814,rw:'17'},{i:'LPPT',n:'Lisbon',atc:'Lisboa',la:38.7742,lo:-9.1342,rw:'02'},
  {i:'KJFK',n:'New York',atc:'Kennedy',la:40.6398,lo:-73.7789,rw:'04L'},{i:'EHEH',n:'Eindhoven',atc:'Eindhoven',la:51.4501,lo:5.3745,rw:'21'},
  {i:'EBAW',n:'Antwerp',atc:'Antwerp',la:51.1894,lo:4.4603,rw:'29'},{i:'EHGG',n:'Groningen',atc:'Eelde',la:53.1197,lo:6.5794,rw:'23'}];
const UNLOCK=[0,1,3];
function geo(A,B){const r=Math.PI/180,p1=A.la*r,p2=B.la*r,dl=(B.lo-A.lo)*r,
  hv=Math.sin((p2-p1)/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2,
  t=Math.atan2(Math.sin(dl)*Math.cos(p2),Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl))/r;
  return{nm:Math.round(2*3440.065*Math.asin(Math.sqrt(hv))),trk:Math.round((t+360)%360)}}
function levelFor(g){const e=g.trk<180;return g.nm<150?(e?170:160):g.nm<300?(e?250:240):g.nm<800?(e?350:340):g.nm<1600?(e?370:360):(e?390:380)}
let log=[];try{log=JSON.parse(store.get('deskliner-log')||'[]')}catch(_){ }
if(!Array.isArray(log))log=[];
function saveLog(){try{store.set('deskliner-log',JSON.stringify(log.slice(-300)))}catch(_){ }}
let sess=null,brk=null,ban=null,banQ=[],rems=[],demoReq=false,fp=null,actx=null,sound=true;
const fmt=s=>{s=Math.max(0,Math.ceil(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const hm=sec=>Math.floor(sec/3600)+' h '+String(Math.floor(sec%3600/60)).padStart(2,'0')+' min';
const clk=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
AP.map((p,i)=>i).sort((x,y)=>AP[x].n.localeCompare(AP[y].n)).forEach(i=>{const o=document.createElement('option');o.value=i;o.textContent=AP[i].i+' '+AP[i].n;$('s-from').append(o)});
$('s-from').value=0;
try{const tv=store.get('deskliner-time');if(tv)$('s-time').value=tv}catch(_){ }
const WXD={clear:'sky clear',few:'few clouds',overcast:'overcast',rain:'light rain'},wxBy={};
function wxFor(ap){if(wxBy[ap.i])return wxBy[ap.i];const r=Math.random(),type=r<.3?'clear':r<.6?'few':r<.8?'overcast':'rain';
  return wxBy[ap.i]={type:type,dir:10*(1+Math.floor(Math.random()*36)),kt:3+Math.floor(Math.random()*16),q:998+Math.floor(Math.random()*31),t:4+Math.floor(Math.random()*14),
    vis:type==='rain'?5+Math.floor(Math.random()*4):10,id:String.fromCharCode(65+Math.floor(Math.random()*26))}}
/* flight planner: simulates the same A320 profile the aircraft flies */
const DEP_T=150,GO=88+DEP_T,GI=45,CB0=101,CBL=175;
function tasOf(ias,alt){return ias*(1+.02*alt/1000)}
function sndKt(alt){return 661.5*Math.sqrt(Math.max(216.65,288.15-1.98*alt/1000)/288.15)}
function iasM(alt){return .78*sndKt(alt)/(1+.02*alt/1000)}
function simClimb(ft){let alt=0,ias=152,t=0,d=0;const dt=2;
  while(ft-alt>=60&&t<7200){const iT=alt<1500?152:alt<10000?250:alt<28000?290:290-(alt-28000)/1000*3.5;ias+=clamp(iT-ias,-2*dt,2*dt);
    alt=Math.min(ft,alt+vsC(alt,ias)*clamp((ft-alt)/capW(ft),.12,1)/60*dt);d+=tasOf(ias,alt)/3600*dt;t+=dt}
  return{t,d}}
function simDesc(ft){let alt=ft,ias=ft>=27000?iasM(ft):290,t=0,d=0;const dt=2;
  while(alt>=3080&&t<7200){const iT=alt>11000?290:alt>4500?250:210;ias+=clamp(iT-ias,-2*dt,2*dt);
    alt=Math.max(3000,alt-vsD(alt,ias)*clamp((alt-3000)/1000,.15,1)/60*dt);d+=tasOf(ias,alt)/3600*dt;t+=dt}
  while(ias>222){ias-=2*dt;t+=dt;d+=tasOf(ias,3000)/3600*dt}return{t,d}}
function simApp(){let alt=3000,ias=222,vs=0,t=0,d=0;const dt=.5;
  while(alt>0&&t<900){const iT=alt>2200?180:alt>1600?160:138;ias+=clamp(iT-ias,-1.2*dt,1.2*dt);
    const vT=alt<=35?120+alt*14:tasOf(ias,alt)*5.3;vs+=(vT-vs)*Math.min(1,dt*(alt<=35?2.5:.8));alt-=vs/60*dt;d+=tasOf(ias,alt)/3600*dt;t+=dt}
  return{t,d}}
const APPROACH=simApp();
const planC={};function planRoute(f,to){const k=f+'-'+to;return planC[k]||(planC[k]=planCalc(f,to))}
function planCalc(f,to){const g=geo(AP[f],AP[to]);let fl=levelFor(g),best=null;
  for(;fl>=50;fl-=20){const ft=fl*100,c=simClimb(ft),ds=simDesc(ft),tas=tasOf(ft>=27000?iasM(ft):290,ft),cr=g.nm-c.d-ds.d-APPROACH.d;
    best={ft,c,ds,tas,cr};if(cr>=tas/30)break}
  const ct=Math.max(0,best.cr)/best.tas*3600;
  return{nm:g.nm,trk:g.trk,ft:best.ft,tc:best.c.t,td:best.ds.t,ta:APPROACH.t,ct:ct,dd:best.ds.d,appD:APPROACH.d,block:GO+best.c.t+ct+best.ds.t+APPROACH.t+GI}}
const dur=d=>{const m=Math.round(d/60);return m<60?m+' min':Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min'};
let routeNote='';
function labelRoutes(prefer){const f=+$('s-from').value,to=$('s-to'),cur=prefer===undefined?+to.value:prefer,lim=(+$('s-time').value||0)*60;
  if(lim&&lim<=900){const n=lim/300;to.textContent='';const o=document.createElement('option');o.value='c';o.textContent=n+(n>1?' circuits':' circuit')+' at '+AP[f].i+' ('+dur(lim)+')';to.append(o);to.value='c';routeNote='';return}
  const all=AP.map((p,j)=>j).filter(j=>j!==f).map(j=>({j:j,b:planRoute(f,j).block})),fit=lim?all.filter(x=>x.b<=lim):all,none=!fit.length;
  const list=(none?all:fit).sort((x,y)=>lim&&!none?y.b-x.b:x.b-y.b);
  to.textContent='';list.forEach(x=>{const o=document.createElement('option');o.value=x.j;o.textContent=AP[x.j].i+' '+AP[x.j].n+' ('+dur(x.b)+')';to.append(o)});
  to.value=(prefer!==undefined||!lim)&&list.some(x=>x.j===cur)?cur:list[0].j;
  routeNote=none?'No route from '+AP[f].n+' fits in '+dur(lim)+', so the shortest is selected. ':lim?fit.length+(fit.length===1?' route fits':' routes fit')+' in '+dur(lim)+', longest first. ':'';
}
function planFlight(){
  if(sess&&sess.circuit){const d=AP[sess.from],n=sess.circuit;fp={dep:d,arr:d,nm:0,trk:0,ft:1500,demo:false,circuit:true,laps:n,lap:0,block:sess.dur,Ld:Math.max(8,(sess.dur-CB0-n*CBL)/n)}}
  else if(sess){const d=AP[sess.from],r=AP[sess.to];fp=Object.assign(planRoute(sess.from,sess.to),{dep:d,arr:r,demo:false})}
  else{const d=AP[+$('s-from').value]||AP[0];fp={dep:d,arr:d,nm:0,trk:0,ft:25000,demo:true}}
  fp.wx={dep:wxFor(fp.dep),arr:wxFor(fp.arr)};fp.tcC=1;fp.tcD=1;
  fp.fuel=Math.round(((fp.demo?1:fp.block/3600)*2.6+2.6)*10)/10;
}
planFlight();labelRoutes(1);
function chime(n){if(!sound)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t0=actx.currentTime;
  for(let i=0;i<n;i++)[[880,0],[660,.18]].forEach(q=>{const o=actx.createOscillator(),g=actx.createGain(),t=t0+i*.6+q[1];o.type='sine';o.frequency.value=q[0];
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+1)})}catch(_){ }}
function preview(){const f=+$('s-from').value,t=+$('s-to').value;
  if($('s-to').value==='c'){const n=(+$('s-time').value||5)/5;$('s-eta').textContent='Training flight at '+AP[f].n+': '+n+(n>1?' circuits with touch and go':' circuit')+' at 1,500 ft, no passengers, '+dur(n*300)+'.';return}
  if(f===t){$('s-eta').textContent='Choose two different airports.';return}
  const pl=planRoute(f,t);$('s-eta').textContent=routeNote+'Flight time '+dur(pl.block)+', '+pl.nm.toLocaleString('en-US')+' nm, track '+String(pl.trk).padStart(3,'0')+', cruise FL'+String(pl.ft/100).padStart(3,'0')}
function renderLog(){
  const okL=log.filter(e=>e.ok),ok=okL.length,sec=log.reduce((t,e)=>t+e.sec,0),nm=log.reduce((t,e)=>t+e.nm,0);
  const key=ts=>new Date(ts).toDateString(),today=key(Date.now()),tl=log.filter(e=>key(e.ts)===today);
  const days=new Set(okL.map(e=>key(e.ts)));let streak=0,d=new Date();if(!days.has(key(d)))d.setDate(d.getDate()-1);
  while(days.has(key(d))){streak++;d.setDate(d.getDate()-1)}
  const tn=tl.filter(e=>e.ok).length;
  $('l-today').textContent=Math.round(tl.reduce((t,e)=>t+e.sec,0)/60)+' min';
  $('l-streak').textContent=streak+(streak===1?' day':' days');
  const goal=+$('l-goal').value||60,tmin=tl.reduce((t,e)=>t+e.sec,0)/60,pct=Math.min(100,Math.round(tmin/goal*100));
  $('l-gbar').style.width=pct+'%';$('l-gtxt').textContent=Math.round(tmin)+' of '+goal+' min today';$('l-gpct').textContent=pct+'%';
  const wk=$('l-week');wk.textContent='';const dd=[];for(let i=6;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);dd.push(x)}
  const mins=dd.map(x=>log.filter(e=>key(e.ts)===key(x.getTime())).reduce((t,e)=>t+e.sec,0)/60),mx=Math.max(goal,...mins);wk.hidden=!mins.some(m=>m>0);
  dd.forEach((x,i)=>{const c=document.createElement('div');c.className='wd';const v=document.createElement('b');v.textContent=Math.round(mins[i]);
    const bar=document.createElement('i');bar.style.height=Math.round(mins[i]/mx*62)+'px';const l=document.createElement('span');l.textContent=x.toLocaleDateString('en-GB',{weekday:'short'});c.append(v,bar,l);wk.append(c)});
  $('l-count').textContent=ok;$('l-time').textContent=hm(sec);$('l-nm').textContent=Math.round(nm).toLocaleString('en-US')+' nm';
  const el=$('log');el.textContent='';
  if(!log.length){const p=document.createElement('p');p.className='sub';p.textContent='No flights logged yet. Start a session to log your first flight.';el.append(p)}
  log.slice(-8).reverse().forEach(e=>{const row=document.createElement('div');row.className='logrow';
    const dt=new Date(e.ts);[[dt.toLocaleDateString('en-GB',{day:'2-digit',month:'short'})+' '+clk(dt),''],[e.r,''],[fmt(e.sec),''],[(e.task||'No task noted')+(e.land?', landing '+e.land.vs+' fpm ('+e.land.grade.toLowerCase()+')':''),'task']]
      .forEach(c=>{const sp=document.createElement('span');sp.textContent=c[0];if(c[1])sp.className=c[1];row.append(sp)});
    const pill=document.createElement('span');pill.className='pill '+(e.ok?'ok':'dv');pill.textContent=e.ok?'Completed':'Diverted';row.append(pill);el.append(row)});
  LIV.forEach((L,i)=>{const bt=$('liv-'+i);if(!bt)return;const lock=ok<UNLOCK[i];bt.disabled=lock;
    bt.lastChild.textContent=L.name+(lock?' (after '+UNLOCK[i]+(UNLOCK[i]>1?' flights)':' flight)'):'')});
}
function sessUI(msg){const on=!!sess,same=+$('s-from').value===+$('s-to').value;
  $('s-start').disabled=on||same;$('s-divert').disabled=!on;['s-time','s-from','s-to','s-task','b-speed'].forEach(id=>{$(id).disabled=on});
  if(!on){if(!brk){$('s-bar').style.width='0';$('s-left').textContent='--:--'}$('s-status').textContent=msg||'No session running';preview()}}
function resetToStand(){a.gs={mode:null,t:0};a.jet=0;pax=[];veh.fuel.x=W+160;veh.bus.x=-220;veh.stairs.x=-170;a.ph='PARKED';a.x=300;a.y=GY;a.ias=0;a.vy=0;a.vsd=0;a.pitch=0;a.gear=1;a.flaps=0;a.cam=0;a.t=99;a.tod=false;
  apOn=true;apX=0;smoke=[];ban=null;demoReq=false;setCL(0)}
function startSession(){
  const from=+$('s-from').value,circ=$('s-to').value==='c'?Math.max(1,Math.round((+$('s-time').value||5)/5)):0,to=circ?from:+$('s-to').value;if((!circ&&from===to)||sess)return;
  const pl=circ?{block:circ*300}:planRoute(from,to);
  sess={from:from,to:to,dur:pl.block,el:0,task:($('s-task').value||'').trim(),flown:false,circuit:circ};brk=null;
  if(a.ph!=='PARKED')resetToStand();else if(a.gs.mode==='dep'){a.gs={mode:null,t:0};a.t=99}
  demoReq=false;a.arrSide=false;a.tod=false;planFlight();$('b-speed').value='1';
  let sq=String(1+Math.floor(Math.random()*6));for(let i=0;i<3;i++)sq+=Math.floor(Math.random()*8);
  if(circ)say('Delivery',cs()+', cleared for '+circ+(circ>1?' circuits':' circuit')+', runway '+AP[from].rw+', 1,500 feet, squawk '+sq+'.');
  else say('Delivery',cs()+', cleared to '+AP[to].n+' as filed, flight level '+String(fp.ft/100).padStart(3,'0')+', runway '+AP[from].rw+', squawk '+sq+'.');sessUI();profPlan()}
function endSession(ok){
  const d=AP[sess.from],r=AP[sess.to],g=geo(d,r),f=Math.min(1,sess.el/sess.dur),dur=sess.dur,from=sess.from,to=sess.to,circ=sess.circuit;
  log.push({ts:Date.now(),r:circ?d.i+' circuits x'+circ:d.i+' to '+r.i,sec:Math.round(sess.el),nm:Math.round(circ?a.flown:ok?g.nm:Math.min(g.nm,a.flown)),ok:ok,task:sess.task,land:(sess.lands||[]).slice().sort((x,y)=>y.score-x.score)[0]||null});saveLog();
  sess=null;
  if(!ok){
    if(a.ph==='PARKED'){a.gs={mode:null,t:0};say('Ground',cs()+', flight cancelled, passengers are leaving the aircraft.')}
    else if(a.ph!=='ROLL'&&a.ph!=='TAXI'){const back=a.flown<fp.nm/2;if(back){fp.arr=fp.dep;fp.wx.arr=fp.wx.dep}
      if(a.ph==='CRUISE')a.tod=true;say('Control',cs()+', diversion approved, '+(back?'return to ':'continue to ')+fp.arr.n+', expect descent shortly.')}}
  if(ok){chime(2);brk={left:dur<=900?120:dur<=1800?300:600};brk.total=brk.left;if(!circ){$('s-from').value=to;labelRoutes(from)}}
  $('s-hold').setAttribute('aria-pressed',false);sessUI(ok?'Flight completed':'Flight diverted');renderLog();profPlan();
}
const PX=f=>40+clamp(f,0,1)*920;
function profPlan(){const el=$('prof');$('prof-box').hidden=!sess;
  if(!sess){el.innerHTML='<line class="pf-gnd" x1="40" y1="100" x2="960" y2="100"/><text class="pf-t" x="500" y="62" text-anchor="middle">No flight plan filed. Start a session to see its vertical profile.</text>';return}
  if(sess.circuit){const n=sess.circuit,d=sess.dur,g0=90/d,lapF=(1-115/d)/n;let pts=PX(0)+',100 '+PX(g0)+',100';
    for(let i=0;i<n;i++){const x=g0+i*lapF;pts+=' '+PX(x+lapF*.17)+',65 '+PX(x+lapF*.45)+',65 '+PX(x+lapF)+',100'}pts+=' '+PX(1)+',100';
    el.innerHTML='<polygon class="pf-area" points="'+pts+'"/><line class="pf-gnd" x1="40" y1="100" x2="960" y2="100"/><polyline class="pf-line" points="'+pts+'"/>'+
      '<text class="pf-b" x="500" y="40" text-anchor="middle">1,500 ft</text><text class="pf-b" x="40" y="124">'+AP[sess.from].i+'</text><text class="pf-b" x="960" y="124" text-anchor="end">'+AP[sess.from].i+'</text>'+
      '<text class="pf-t" x="500" y="124" text-anchor="middle">'+n+(n>1?' circuits, touch and go':' circuit')+'</text><circle id="pf-mk" class="pf-mk" r="8" cx="40" cy="100"/>';return}
  const d=sess.dur,g=geo(AP[sess.from],AP[sess.to]),g0=GO/d,toc=(GO+fp.tc)/d,tod=Math.max(toc,1-(fp.td+fp.ta+GI)/d),ld=1-GI/d,
    pts=PX(0)+',100 '+PX(g0)+',100 '+PX(toc)+',30 '+PX(tod)+',30 '+PX(ld)+',100 '+PX(1)+',100';
  el.innerHTML='<polygon class="pf-area" points="'+pts+'"/><line class="pf-gnd" x1="40" y1="100" x2="960" y2="100"/><polyline class="pf-line" points="'+pts+'"/>'+
    '<text class="pf-t" x="'+PX(toc)+'" y="20" text-anchor="middle">TOC</text><text class="pf-t" x="'+PX(tod)+'" y="20" text-anchor="middle">TOD</text>'+
    '<text class="pf-b" x="'+(PX(toc)+PX(tod))/2+'" y="58" text-anchor="middle">FL'+String(fp.ft/100).padStart(3,'0')+'</text>'+
    '<text class="pf-b" x="40" y="124">'+AP[sess.from].i+'</text><text class="pf-b" x="960" y="124" text-anchor="end">'+AP[sess.to].i+'</text>'+
    '<text class="pf-t" x="500" y="124" text-anchor="middle">'+g.nm.toLocaleString('en-US')+' nm, track '+String(g.trk).padStart(3,'0')+'</text>'+
    '<circle id="pf-mk" class="pf-mk" r="8" cx="40" cy="100"/>'}
$('s-hold').onclick=e=>{if(!sess)return;sess.hold=!sess.hold;e.currentTarget.setAttribute('aria-pressed',sess.hold);
  say('Control',cs()+(sess.hold?', hold as published, expect further clearance.':', cancel hold, resume own navigation direct '+AP[sess.to].i+'.'))};
$('l-goal').onchange=()=>{try{store.set('deskliner-goal',$('l-goal').value)}catch(_){ }renderLog()};
try{const gv=store.get('deskliner-goal');if(gv)$('l-goal').value=gv}catch(_){ }
$('s-start').onclick=startSession;
$('s-divert').onclick=()=>{if(sess)endSession(false)};
$('s-demo').onclick=()=>{if(!sess&&a.ph==='PARKED')demoReq=true};
$('s-from').onchange=()=>{labelRoutes();sessUI($('s-status').textContent)};
$('s-time').onchange=()=>{try{store.set('deskliner-time',$('s-time').value)}catch(_){ }labelRoutes();sessUI($('s-status').textContent)};$('s-to').onchange=()=>sessUI($('s-status').textContent);
const pg=document.querySelector('.page');
function setSim(v){pg.classList.toggle('simmer',v);$('b-sim').setAttribute('aria-pressed',v);try{store.set('deskliner-sim',v?'1':'0')}catch(_){ }}
$('b-sim').onclick=()=>setSim(!pg.classList.contains('simmer'));
try{if(store.get('deskliner-sim')==='1')setSim(true)}catch(_){ }
$('b-sound').onclick=e=>{sound=!sound;e.currentTarget.setAttribute('aria-pressed',sound);if(sound)chime(1)};
$('l-copy').onclick=()=>{
  const csv=['date,time,route,minutes,distance_nm,result,task'].concat(log.map(e=>{const dt=new Date(e.ts);
    return [dt.toISOString().slice(0,10),clk(dt),e.r,(e.sec/60).toFixed(1),e.nm,e.ok?'completed':'diverted','"'+(e.task||'').replace(/"/g,'""')+'"'].join(',')})).join('\n');
  const show=()=>{const ta=$('l-csv');ta.hidden=false;ta.value=csv;ta.select();$('l-info').textContent='Copy is blocked here. Select the text below and copy it.'};
  try{navigator.clipboard.writeText(csv).then(()=>{$('l-info').textContent='Copied '+log.length+(log.length===1?' flight.':' flights.')},show)}catch(_){show()}};
$('r-add').onclick=()=>{
  const t=$('r-text').value.trim().toUpperCase(),m=+$('r-when').value;
  if(!t){$('r-info').textContent='Enter a message first.';return}
  if(m){rems.push({text:t,left:m*60});$('r-info').textContent='Scheduled in '+m+' min. Shown on the next flight if the aircraft is on the ground.'}
  else{banQ.push(t);$('r-info').textContent='Banner queued. It shows while the aircraft is airborne.'}};
function tick(dt){
  if(sess&&!sess.hold){sess.el+=dt;
    if(sess.flown&&a.ph==='CRUISE'&&!fp.circuit){const an=altFt(GY-a.y);if(!a.ddC||Math.abs(a.ddC.alt-an)>300)a.ddC={alt:an,d:simDesc(an).d};
      if(fp.nm-a.flown<=a.ddC.d+fp.appD)a.tod=true}}
  else if(sess){}
  else if(brk){brk.left-=dt;
    if(brk.left<=0){brk=null;chime(3);if($('s-auto').checked&&+$('s-from').value!==+$('s-to').value)startSession();else sessUI('Break over, ready for the next leg')}}
  for(const r of rems){r.left-=dt;if(r.left<=0)banQ.push(r.text)}
  rems=rems.filter(r=>r.left>0);
  const p=a.ph,up=p==='CLIMB'||p==='CRUISE'||p==='GA'||p==='DESC';
  if(!ban&&banQ.length&&up)ban={text:banQ.shift(),t:22};
  if(ban&&up){ban.t-=dt;if(ban.t<=0)ban=null}
}
function sessTick(){
  $('s-demo').disabled=!!sess||a.ph!=='PARKED'||demoReq;$('b-prac').disabled=!!sess||a.man;yokeUI();
  $('s-hold').disabled=!sess||(a.ph!=='CRUISE'&&!sess.hold);
  if(sess){const mk=$('pf-mk');if(mk){mk.setAttribute('cx',PX(sess.el/sess.dur));mk.setAttribute('cy',100-70*clamp(altFt(GY-a.y)/a.cruiseFt,0,1))}}
  if(sess){const f=sess.el/sess.dur,g=geo(AP[sess.from],AP[sess.to]);
    $('s-bar').style.width=(f*100)+'%';$('s-left').textContent=fmt(sess.dur-sess.el);
    $('s-status').textContent=AP[sess.from].i+' to '+AP[sess.to].i+', '+Math.max(0,Math.round(fp.nm-a.flown)).toLocaleString('en-US')+' nm to go';
    $('s-eta').textContent='At the gate around '+clk(new Date(Date.now()+Math.max(0,sess.dur-sess.el)*1000))+', cruise FL'+String(fp.ft/100).padStart(3,'0')+(sess.task?', working on: '+sess.task:'')}
  else if(brk){$('s-bar').style.width=((1-brk.left/brk.total)*100)+'%';$('s-left').textContent=fmt(brk.left);$('s-status').textContent='Turnaround break'}
  if(sess&&sess.circuit){$('s-status').textContent='Circuit '+Math.min(sess.circuit,(fp.lap||0)+1)+' of '+sess.circuit+' at '+AP[sess.from].i;
    $('s-eta').textContent='At the gate around '+clk(new Date(Date.now()+Math.max(0,sess.dur-sess.el)*1000))+', circuit altitude 1,500 ft'+(sess.task?', working on: '+sess.task:'')}
  if(sess&&sess.hold)$('s-status').textContent='Paused, the aircraft is holding';
  if(sess&&a.gs.mode==='dep')$('s-status').textContent=(a.gs.t<112?'Boarding '+boarded()+' of '+a.paxN+', fuel '+fuelNow().toFixed(1)+' of '+a.fuelT.toFixed(1)+' t':'Doors closed, pushback soon');
}
function drawBanner(){
  const p=a.ph;if(!ban||!(p==='CLIMB'||p==='CRUISE'||p==='GA'||p==='DESC'))return;
  const d=-1,tx=a.x+d*100*S,ty=RY-5+bob(),by=ty+8+Math.sin(simT*3)*2.5;
  ctx.font='600 18px "Barlow Condensed","Arial Narrow",Arial,sans-serif';
  const bw=ctx.measureText(ban.text).width+30,bh=30,bx=tx+d*44,x0=bx-bw;
  ctx.strokeStyle=night?'rgba(220,226,234,.7)':'rgba(40,50,64,.7)';ctx.lineWidth=1;line(tx,ty,bx,by-bh/2);line(tx,ty,bx,by+bh/2);
  ctx.fillStyle=night?'#d9dee5':'#ffffff';ctx.fillRect(x0,by-bh/2,bw,bh);
  ctx.strokeStyle=LIV[liv].tail;ctx.lineWidth=2;ctx.strokeRect(x0,by-bh/2,bw,bh);
  ctx.fillStyle='#17202b';ctx.textBaseline='middle';ctx.fillText(ban.text,x0+15,by+1);ctx.textBaseline='alphabetic';
}

/* telemetry + controls */
function telemetry(){
  $('t-phase').textContent=sess&&sess.hold&&a.ph==='CRUISE'?'HOLDING':fp.circuit&&a.ph==='CRUISE'?'DOWNWIND':NAME[a.ph];
  const al=altFt(GY-a.y),lvl=al>=5000&&(a.ph==='CLIMB'||a.ph==='CRUISE'||a.ph==='DESC');
  $('t-alt').textContent=lvl?'FL'+String(Math.round(al/100)).padStart(3,'0'):(Math.round(al/10)*10).toLocaleString('en-US')+' ft';
  $('t-spd').textContent=al>=28000?'M '+(a.ph==='CRUISE'?.78:Math.min(.78,.74+(al-28000)/10000*.04)).toFixed(2):Math.round(a.ph==='PUSH'?3:a.ias)+' kt';
  const hh=GY-a.y;let vs=0;
  if(a.ph==='APP'||a.ph==='FLARE')vs=-a.vsd;
  else if(AIR.has(a.ph))vs=-a.vy*dAdh(hh)*60/(a.vy<0||a.ph==='GA'?fp.tcC:fp.tcD);
  vs=Math.abs(vs)<60?0:Math.round(vs/50)*50;$('t-vs').textContent=(vs>0?'+':'')+vs.toLocaleString('en-US')+' fpm';
  $('t-call').textContent=simT-a.callT<2.6?a.call:'--';
  $('t-gear').textContent=a.gear>.98?'DOWN':a.gear<.02?'UP':'IN TRANSIT';
  $('t-flaps').textContent=a.flaps<.03?'UP':a.flaps<=.3?'1':a.flaps<=.6?'2':a.flaps<=.85?'3':'FULL';
  $('t-count').textContent=a.flights;
  $('b-ga').disabled=!(a.ph==='APP'||a.ph==='FLARE');
  sessTick();
  const d=new Date();$('clock').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
}
let paused=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,rate=1,last=0,n=0;
const bp=$('b-pause');bp.textContent=paused?'Start':'Pause';
bp.onclick=()=>{paused=!paused;bp.textContent=paused?'Resume':'Pause'};
$('b-ga').onclick=()=>{if(a.ph==='APP'||a.ph==='FLARE')goAround('on request')};
$('b-man').onclick=()=>{manWant=!manWant;try{store.set('deskliner-manual',manWant?'1':'0')}catch(_){ }manUI()};
$('b-prac').onclick=practice;
window.addEventListener('keydown',e=>{const u=e.key==='ArrowUp'||e.key==='s'||e.key==='S',d=e.key==='ArrowDown'||e.key==='w'||e.key==='W';
  if(true||!(u||d)||!a.man||(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'')))return;e.preventDefault();if(u)keyU=true;else keyD=true});
window.addEventListener('keyup',e=>{if(e.key==='ArrowUp'||e.key==='s'||e.key==='S')keyU=false;if(e.key==='ArrowDown'||e.key==='w'||e.key==='W')keyD=false});
[['y-up',v=>{keyU=v}],['y-dn',v=>{keyD=v}]].forEach(q=>{const el=$(q[0]);el.addEventListener('pointerdown',e=>{e.preventDefault();q[1](true)});
  ['pointerup','pointercancel','pointerleave'].forEach(n=>el.addEventListener(n,()=>q[1](false)))});
manUI();renderBest();
function todUI(){$('b-night').textContent='Time: '+TOD[todMode][0];$('b-hq').setAttribute('aria-pressed',HQ)}
try{todMode=clamp(+(store.get('deskliner-tod')||0)|0,0,TOD.length-1);HQ=store.get('deskliner-hq')!=='0'}catch(_){ }
$('b-night').onclick=()=>{todMode=(todMode+1)%TOD.length;try{store.set('deskliner-tod',todMode)}catch(_){ }todUI()};
$('b-hq').onclick=()=>{HQ=!HQ;SPR.key='';try{store.set('deskliner-hq',HQ?'1':'0')}catch(_){ }todUI()};
todUI();

const th=document.documentElement.getAttribute('data-theme');
LIV.forEach((L,i)=>{const b=document.createElement('button');b.type='button';b.id='liv-'+i;
  const sw=document.createElement('em');sw.style.background=L.tail;const tx=document.createElement('span');tx.textContent=L.name;b.append(sw,tx);b.setAttribute('aria-pressed',i===liv);
  b.onclick=()=>{liv=i;document.querySelectorAll('#liveries button').forEach((x,j)=>x.setAttribute('aria-pressed',j===i));say('Ground',cs()+', radio check, read you five.')};
  $('liveries').append(b)});
ACS.forEach((t,i)=>{const b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('span');b.type='button';n.textContent=t.name;s.textContent=t.sub;b.append(n,s);b.setAttribute('aria-pressed',i===ac);
  b.onclick=()=>{ac=i;store.set('deskliner-ac',String(i));document.querySelectorAll('#acs button').forEach((x,j)=>x.setAttribute('aria-pressed',j===i))};$('acs').append(b)});
renderLog();sessUI();profPlan();demoReq=true;
setCL(0);say('Ground',cs()+', stand 1, start-up approved, QNH 1013.');
/* settings, first-run intro and the desktop overlay */
$('b-scn').setAttribute('aria-pressed',SCN);
$('b-scn').onclick=()=>{SCN=!SCN;store.set('deskliner-scn',SCN?'1':'0');$('b-scn').setAttribute('aria-pressed',SCN)};
if(!store.get('deskliner-intro'))$('intro').hidden=false;
$('i-ok').onclick=()=>{$('intro').hidden=true;store.set('deskliner-intro','1');if(OV&&window.hostApp.panel)window.hostApp.panel(!$('panel').hidden)};
let lastDraw=0,lastTel=0,cost=0,slow=false,lastF=0,fmin=50,fema=0,lagN=0;
/* ===== desktop edition UI: on-screen flight display, flight bar, tabbed menu ===== */
let ovTick=()=>{};
if(OV)(function(){
  const root=document.documentElement,HA=window.hostApp,info=HA.info||{};
  root.style.setProperty('--tbpx',TBPX+'px');root.style.setProperty('--barpx',BARPX+'px');
  if(MIN)root.classList.add('clear');
  {const k=VW/1280;root.style.setProperty('--gpx',Math.round(40*k)+'px');root.style.setProperty('--gpy',Math.round(360*k)+'px');root.style.setProperty('--gpw',Math.round(240*k)+'px')}
  $('b-speed').value='1';demoReq=false;
  const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
  const pad=n=>String(n).padStart(2,'0'),hm=d=>pad(d.getHours())+':'+pad(d.getMinutes());
  const tx=(id,s)=>{const e=typeof id==='string'?$(id):id;if(e.textContent!==s)e.textContent=s};
  const optText=id=>{const o=$(id).selectedOptions&&$(id).selectedOptions[0];return o?o.textContent.replace(/\s*\(.*\)\s*$/,'').trim():''};

  /* ---- menu shell: header, tabs, scrolling body ---- */
  const panel=$('panel'),body=el('div','p-body');
  [...panel.children].forEach(c=>{if(!c.classList.contains('phead'))body.append(c)});panel.append(body);
  const tabs=el('div','tabs'),ind=el('i','t-ind');tabs.setAttribute('role','tablist');tabs.append(ind);
  [['flight','Flight'],['log','Logbook'],['settings','Settings'],['cockpit','Cockpit'],['help','Help']].forEach(([k,n])=>{
    const b=el('button',k==='cockpit'?'sim':'',n);b.type='button';b.dataset.k=k;b.setAttribute('role','tab');b.onclick=()=>view(k);tabs.append(b)});
  panel.insertBefore(tabs,body);
  const tag=(sel,k)=>document.querySelectorAll(sel).forEach(e=>{e.dataset.tab=k});
  let cur='flight';
  function view(k,still){
    if(k==='cockpit'&&!pg.classList.contains('simmer'))k='flight';
    const changed=k!==cur;cur=k;panel.dataset.view=k;store.set('deskliner-view',k);
    tabs.querySelectorAll('button').forEach(b=>{const on=b.dataset.k===k;b.setAttribute('aria-selected',on);
      if(on&&b.offsetWidth){ind.style.width=b.offsetWidth+'px';ind.style.transform='translateX('+b.offsetLeft+'px)'}});
    if(changed&&!still){body.scrollTop=0;body.classList.remove('swap');void body.offsetWidth;body.classList.add('swap')}
    if(k==='settings'&&window.DL_thumbs)requestAnimationFrame(window.DL_thumbs);
  }

  /* ---- flight tab: duration chips, training card ---- */
  function chipify(sel,short){
    const box=el('div','chips wrap');box.setAttribute('role','group');
    [...sel.options].forEach(o=>{const b=el('button','chip',short(o.textContent));b.type='button';b.dataset.v=o.value;
      b.onclick=e=>{e.preventDefault();if(sel.disabled)return;sel.value=o.value;sel.dispatchEvent(new Event('change'))};box.append(b)});
    sel.classList.add('chipped');sel.after(box);
    return ()=>box.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===sel.value;if(b.getAttribute('aria-pressed')!==String(on))b.setAttribute('aria-pressed',on);if(b.disabled!==sel.disabled)b.disabled=sel.disabled});
  }
  const timeUI=chipify($('s-time'),t=>t.replace(' min','').replace('1.5 hours','90').replace('1 hour','60').replace('2 hours','2 h').replace('3 hours','3 h'));
  const secs=document.querySelectorAll('.panels > section');secs[0].dataset.tab='flight';secs[1].dataset.tab='log';if(secs[2])secs[2].dataset.tab='cockpit';
  tag('#prof-box,.atc,#atis,.p-body > dl','cockpit');
  $('s-auto').classList.add('swi');
  const tile=(btn,title,desc)=>{btn.textContent='';btn.className='tile';btn.append(el('b','',title),el('span','',desc));return btn};
  const train=el('section','panel');train.dataset.tab='flight';train.append(el('h2','','Training'));
  const tiles=el('div','tiles');tiles.append(tile($('b-prac'),'Practice a landing','Take the controls on final approach.'),tile($('s-demo'),'Demo circuit','Watch one lap around the airport.'));
  train.append(tiles);document.querySelector('.panels').after(train);
  document.querySelectorAll('.controls').forEach(c=>c.remove());

  /* ---- settings tab: grouped rows with switches ---- */
  const set=$('settings');set.dataset.tab='settings';set.open=true;
  const row=(title,desc,ctl,cls)=>{const r=el('div','row'+(cls?' '+cls:'')),t=el('div','r-txt');t.append(el('b','',title),el('span','',desc));r.append(t);if(ctl)r.append(ctl);return r};
  const sw=(id,title)=>{const b=$(id);b.className='sw';b.setAttribute('aria-label',title);b.textContent='';return b};
  const grp=(name,rows)=>{const g=el('section','sgroup');g.append(el('h3','',name));const c=el('div','scard');rows.forEach(r=>r&&c.append(r));g.append(c);return g};
  const seg=el('div','seg');
  TOD.forEach((t,i)=>{const b=el('button','',t[0]==='Golden hour'?'Golden':t[0]);b.type='button';b.onclick=()=>{todMode=i;store.set('deskliner-tod',todMode);todUI();segUI()};seg.append(b)});
  const segUI=()=>seg.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===todMode));segUI();
  const liv0=$('liveries');liv0.querySelectorAll(':scope > span').forEach(s=>s.remove());liv0.className='livs';
  /* thumbnails: the real aircraft drawing, rendered once into small canvases (type x livery, with the registration) */
  const scratch=document.createElement('canvas');scratch.width=760;scratch.height=300;
  function planeThumb(c,ai,li){
    const sc=scratch.getContext('2d'),sv={ctx,ac,liv,x:a.x,y:a.y,p:a.pitch,g:a.gear,o:a.oleo,ph:a.ph};
    sc.setTransform(1,0,0,1,0,0);sc.clearRect(0,0,scratch.width,scratch.height);
    try{ctx=sc;ac=ai;liv=li;a.x=0;a.y=GY;a.pitch=0;a.gear=1;a.oleo=0;if(a.ph==='ROLL')a.ph='TAXI';
      const z=600/(230*S*ACS[ai].k);sc.setTransform(z,0,0,z,scratch.width/2,scratch.height*.62-z*RY);drawPlane()}
    catch(e){console.warn('thumb',e&&e.message)}
    finally{ctx=sv.ctx;ac=sv.ac;liv=sv.liv;a.x=sv.x;a.y=sv.y;a.pitch=sv.p;a.gear=sv.g;a.oleo=sv.o;a.ph=sv.ph;sc.setTransform(1,0,0,1,0,0)}
    const d=sc.getImageData(0,0,scratch.width,scratch.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;
    for(let y=0;y<scratch.height;y+=2)for(let x=0;x<scratch.width;x+=2)if(d[(y*scratch.width+x)*4+3]>24){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    const o=c.getContext('2d');o.clearRect(0,0,c.width,c.height);if(x1<0)return;
    const bw=x1-x0+2,bh=y1-y0+2,f=Math.min(c.width*.9/bw,c.height*.86/bh);
    o.imageSmoothingQuality='high';o.drawImage(scratch,x0,y0,bw,bh,(c.width-bw*f)/2,(c.height-bh*f)/2,bw*f,bh*f)}
  const mkThumb=(btn,w,h)=>{let c=btn.querySelector('canvas.thumb');if(!c){c=document.createElement('canvas');c.className='thumb';c.setAttribute('aria-hidden','true');btn.prepend(c)}
    const r=Math.min(2,window.devicePixelRatio||1);c.width=Math.round(w*r);c.height=Math.round(h*r);c.style.width=w+'px';c.style.height=h+'px';return c};
  function thumbsUI(){
    try{document.querySelectorAll('#acs button').forEach((b,i)=>planeThumb(mkThumb(b,150,46),i,liv));
      document.querySelectorAll('#liveries button').forEach((b,i)=>planeThumb(mkThumb(b,100,30),ac,i))}catch(_){ }}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#acs button,#liveries button'))requestAnimationFrame(thumbsUI)});
  window.DL_thumbs=thumbsUI;
  const acs0=$('acs');acs0.querySelectorAll(':scope > span').forEach(s=>s.remove());acs0.className='acs';
  const sky=$('b-sky');sky.setAttribute('aria-pressed',String(!MIN));
  sky.onclick=()=>{if(sess)return;store.set('deskliner-sky',MIN?'1':'0');sky.setAttribute('aria-pressed',String(MIN));setTimeout(()=>{HA.reload?HA.reload():location.reload()},320)};
  const skyRow=row('Full sky','Paints the whole desktop. Turn off to keep your own wallpaper and icons.',sw('b-sky','Full sky'));
  const hsw=(key,title)=>{const b=el('button','sw');b.type='button';b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',!!(info.host&&info.host[key]));
    b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);HA.host(key,v);if(key==='autoPause')autoPause=v};return b};
  const onTopSw=hsw('onTop','Fly over my windows'),fsSw=hsw('hideFs','Hide for fullscreen apps'),fsRow=row('Hide for fullscreen apps','Only matters when flying over your windows: steps aside for games and videos.',fsSw);
  const fsUI=()=>{const on=onTopSw.getAttribute('aria-pressed')==='true';fsSw.disabled=!on;fsRow.classList.toggle('off',!on)};onTopSw.addEventListener('click',()=>setTimeout(fsUI,0));fsUI();
  const keep=el('div','keep');keep.hidden=true;keep.append($('b-night'),document.querySelector('label.speed'));
  const cock=el('div','group sim');cock.dataset.tab='cockpit';cock.append($('b-pause'),$('b-ga'));
  /* anonymous error reports: the main process removes names and paths before anything is sent */
  if(HA.reportError){
    addEventListener('error',e=>{try{HA.reportError({where:'app',msg:e.message||'Unknown error',stack:(e.error&&e.error.stack)||((e.filename||'').split('/').pop()+':'+e.lineno+':'+e.colno)})}catch(_){}});
    addEventListener('unhandledrejection',e=>{try{const r=e.reason;HA.reportError({where:'app',msg:(r&&r.message)||String(r),stack:(r&&r.stack)||''})}catch(_){}});
  }
  /* license: trial status, key entry, and a gate on starting flights once the trial has ended */
  let lic=info.lic||{ok:true};
  /* personal registration and boarding pass: both are derived from the license key, so every buyer gets their own */
  const hashS=t=>{let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
  const regFor=key=>{const id=String(key||'').replace(/^DESK-/,'');if(!id)return'';if(id==='OWNER1')return'PH-DLN';
    const P=[['PH',3],['D',4],['G',4],['F',4],['EI',3],['OO',3],['OE',3],['HB',3],['SE',3],['OY',3],['LN',3],['EC',3],['CS',3],['I',4],['OH',3],['SP',3]],AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let h=hashS(id);const q=P[h%P.length];let r='';for(let i=0;i<q[1];i++){h=Math.imul(h^(h>>>15),2246822507)>>>0;r+=AZ[h%26]}return q[0]+'-'+r};
  const passFor=key=>{const h=hashS('pass'+key),d=new Date(),p2=n=>String(n).padStart(2,'0');
    return{reg:regFor(key),flt:'DL '+(100+(h>>>4)%9000),gate:'ABCDE'[(h>>>9)%5]+(1+(h>>>12)%24),seat:(1+(h>>>16)%3)+'ACDF'[(h>>>19)%4],
      time:p2(d.getHours())+':'+p2(d.getMinutes()),date:d.toLocaleDateString('en-GB',{day:'2-digit',month:'short'}).toUpperCase(),h}};
  const SVGNS='http://www.w3.org/2000/svg';
  function barcode(seed){const s=document.createElementNS(SVGNS,'svg');s.setAttribute('viewBox','0 0 240 40');s.setAttribute('preserveAspectRatio','none');s.setAttribute('aria-hidden','true');
    let h=seed>>>0||1,x=0;while(x<236){h=Math.imul(h^(h>>>13),1274126177)>>>0;const w=1+(h%3),g=1+((h>>>4)%3);const r=document.createElementNS(SVGNS,'rect');
      r.setAttribute('x',x);r.setAttribute('y',0);r.setAttribute('width',w);r.setAttribute('height',40);s.append(r);x+=w+g}return s}
  const BP=el('div','ov');BP.id='bpass';BP.hidden=true;BP.setAttribute('role','dialog');BP.setAttribute('aria-label','Boarding pass');
  BP.innerHTML='<div class="bp-card"><div class="bp-main"><div class="bp-top"><b>DESKLINER</b><span>Boarding pass</span></div>'+
    '<div class="bp-route"><div><b>DSK</b><span>Your desk</span></div><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z"/></svg><div class="r"><b>FCS</b><span>Deep focus</span></div></div>'+
    '<div class="bp-grid"><div><span>Flight</span><b data-k="flt"></b></div><div><span>Date</span><b data-k="date"></b></div><div><span>Boarding</span><b data-k="time"></b></div>'+
    '<div><span>Gate</span><b data-k="gate"></b></div><div><span>Seat</span><b data-k="seat"></b></div><div><span>Class</span><b data-k="cls"></b></div></div><div class="bp-code"></div></div>'+
    '<div class="bp-stub"><span class="bp-k">Your aircraft</span><b class="bp-reg" data-k="reg"></b><span class="bp-s">Painted on your tail from today</span>'+
    '<div class="bp-stamp">Cleared<br>for takeoff</div><button type="button" class="hit primary bp-go">Board</button></div></div>';
  document.body.append(BP);
  let bpT=null;
  const closePass=()=>{clearTimeout(bpT);if(BP.hidden)return;BP.classList.remove('in');BP.classList.add('out');bpT=setTimeout(()=>{BP.hidden=true;BP.classList.remove('out')},230)};
  function showPass(key){const d=passFor(key);d.cls=lic.pilot?'Early pilot':'Lifetime';BP.querySelectorAll('[data-k]').forEach(n=>{n.textContent=d[n.dataset.k]});
    const c=BP.querySelector('.bp-code');c.replaceChildren(barcode(d.h));
    clearTimeout(bpT);BP.hidden=false;BP.classList.remove('in','out');void BP.offsetWidth;BP.classList.add('in');
    try{chime(1)}catch(_){ }bpT=setTimeout(closePass,20000)}
  BP.querySelector('.bp-go').onclick=closePass;BP.addEventListener('click',e=>{if(e.target===BP)closePass()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!BP.hidden)closePass()});
  const licIn=el('input');licIn.type='text';licIn.id='lic-key';licIn.placeholder='Paste your key here';licIn.setAttribute('aria-label','License key');licIn.spellcheck=false;
  const licBtn=el('button','primary','Activate');licBtn.type='button';
  const licBox=el('div','licbox');licBox.append(licIn,licBtn);
  const passBtn=el('button','quiet','Show boarding pass');passBtn.type='button';passBtn.onclick=()=>showPass(lic.key);
  const licWrap=el('div','licwrap');licWrap.append(licBox,passBtn);
  const licRow=row('','',licWrap,'col'),licB=licRow.querySelector('.r-txt b'),licS=licRow.querySelector('.r-txt span');
  const licUI=()=>{
    licB.textContent=lic.pilot?'Early pilot':lic.free?'Free':lic.ok?'Licensed':lic.days>0?'Free trial':'Trial ended';
    licS.textContent=lic.pilot?'Deskliner is free forever on this PC, because you joined early. Your aircraft flies as '+regFor(lic.key)+'.'
      :lic.free?'Deskliner is free right now. Go online once to claim your Early pilot license, which keeps it free on this PC forever.'
      :lic.ok?'Your aircraft flies as '+regFor(lic.key)+'. Thank you for buying Deskliner.'
      :lic.days>0?lic.days+(lic.days===1?' day':' days')+' left. Enter your license key to keep flying after the trial.':'Enter your license key to start new flights.';
    licBox.hidden=!!lic.ok;passBtn.hidden=!(lic.ok&&lic.key);window.DL_REG=lic.ok&&lic.key?regFor(lic.key):'';licRow.classList.toggle('pilot',!!lic.pilot)};
  /* the main process tells us when the license changes: a new Early pilot license, or sales being turned on */
  if(HA.onLicense)HA.onLicense(l=>{if(!l)return;const was=lic;lic=l;licUI();
    if(l.claimed&&l.pilot&&!was.pilot){const go=()=>{if($('intro').hidden)showPass(lic.key);else setTimeout(go,4000)};setTimeout(go,1500)}});
  const LIC_ERR={used:'This key is already activated on another computer. Changed computers? Contact the seller to move your license.',
    offline:'Could not reach the activation server. Check your internet connection and try again.',
    server:'Activation did not finish. Please try again in a minute.',
    invalid:'That key is not valid. Copy the whole key from your download page and paste it here.'};
  let licBusy=false;
  const licGo=async()=>{const v=licIn.value.trim();if(!v||licBusy)return;licBusy=true;licBtn.disabled=true;licBtn.textContent='Activating\u2026';licS.textContent='Checking your key\u2026';
    let r=null;try{r=await HA.license(v)}catch(_){r={err:'offline'}}
    licBusy=false;licBtn.disabled=false;licBtn.textContent='Activate';
    if(r&&r.ok){lic=r;licIn.value='';licUI();showPass(lic.key)}
    else{licUI();licIn.classList.remove('bad');void licIn.offsetWidth;licIn.classList.add('bad');licS.textContent=LIC_ERR[(r&&r.err)||'invalid']||LIC_ERR.invalid}};
  licBtn.onclick=licGo;licIn.addEventListener('keydown',e=>{if(e.key==='Enter')licGo()});licUI();
  document.addEventListener('click',e=>{if(!HA.license||lic.ok||lic.days>0||sess)return;const t=e.target.closest&&e.target.closest('#s-start,#bar-go,#b-prac,#s-demo,#bar-chips');if(!t)return;
    e.stopImmediatePropagation();e.preventDefault();setPanel(true);view('settings');setTimeout(()=>{licRow.scrollIntoView({block:'center'});licIn.focus()},380)},true);
  const xsw=el('button','sw');xsw.type='button';xsw.setAttribute('aria-label','Christmas mode');xsw.setAttribute('aria-pressed',XMAS);root.classList.toggle('xmas',XMAS);
  xsw.onclick=()=>{XMAS=!XMAS;store.set('deskliner-xmas',XMAS?'1':'0');xsw.setAttribute('aria-pressed',XMAS);root.classList.toggle('xmas',XMAS)};
  /* screen picker: only shown when more than one screen is connected; moving reloads the page, so not during a flight */
  const disp=(info.host&&info.host.displays)||[],scrBox=el('div','scr');
  const moveTo=id=>{if(sess||brk){scrNote.textContent='Finish or end your flight first, then switch screens.';return}const d=disp.find(x=>x.id===id);if(!d||d.on)return;scrNote.textContent='Moving to '+d.name+' ...';setTimeout(()=>HA.host('display',id),200)};
  disp.forEach(d=>{const b=el('button');b.type='button';b.setAttribute('aria-pressed',!!d.on);b.append(el('b','',d.name+(d.main?' (main)':'')),el('span','',d.size));b.onclick=()=>moveTo(d.id);scrBox.append(b)});
  const scrRow=disp.length>1?row('Screen','Choose which screen Deskliner lives on.',scrBox,'col'):null,scrNote=scrRow?scrRow.querySelector('.r-txt span'):el('span');
  const tourBtn=el('button','','Show tour');tourBtn.type='button';tourBtn.onclick=()=>showTour();
  /* =================== five additions: cabin sound, captain announcements, pilot rank, passport, flight photo =================== */
  const fGet=(k,d)=>{const v=store.get(k);return v===null||v===undefined?d:v};
  /* ---- 1. cabin sound: soft engine and air noise, made on the fly, only during a focus session ---- */
  let cabOn=fGet('deskliner-cabin','0')==='1',cabVol=+fGet('deskliner-cabvol','45')/100,cab=null,cabDuck=1;
  function cabinStart(){if(cab)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const n=actx.sampleRate*4,buf=actx.createBuffer(2,n,actx.sampleRate);
      for(let c=0;c<2;c++){const d=buf.getChannelData(c);let last=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2}}
      const src=actx.createBufferSource();src.buffer=buf;src.loop=true;
      const lp=actx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;lp.Q.value=.4;
      const hum=actx.createOscillator();hum.type='sine';hum.frequency.value=96;const hg=actx.createGain();hg.gain.value=.018;
      const g=actx.createGain();g.gain.value=0;src.connect(lp);lp.connect(g);hum.connect(hg);hg.connect(g);g.connect(actx.destination);src.start();hum.start();
      cab={src,hum,g,lp}}catch(_){cab=null}}
  function cabinStop(){if(!cab)return;const c=cab;cab=null;try{const t=actx.currentTime;c.g.gain.cancelScheduledValues(t);c.g.gain.setTargetAtTime(0,t,.5);setTimeout(()=>{try{c.src.stop();c.hum.stop();c.g.disconnect()}catch(_){ }},2500)}catch(_){ }}
  function cabinTick(){const want=cabOn&&sess&&!paused&&!(sess.hold);if(!want){cabinStop();return}cabinStart();if(!cab)return;
    const air=!/PARKED|PUSH|TAXI/.test(a.ph),lvl=(air?1:.45)*cabVol*.55*cabDuck,t=actx.currentTime;
    cab.g.gain.setTargetAtTime(lvl,t,1.2);cab.lp.frequency.setTargetAtTime(air?(a.ph==='CLIMB'||a.ph==='TKOF'?700:520):380,t,2)}
  const cabSw=el('button','sw');cabSw.type='button';cabSw.setAttribute('aria-label','Cabin sound');cabSw.setAttribute('aria-pressed',cabOn);
  cabSw.onclick=()=>{cabOn=!cabOn;store.set('deskliner-cabin',cabOn?'1':'0');cabSw.setAttribute('aria-pressed',cabOn);cabinTick()};
  const cabRange=el('input','range');cabRange.type='range';cabRange.min='5';cabRange.max='100';cabRange.value=String(Math.round(cabVol*100));cabRange.setAttribute('aria-label','Cabin sound volume');
  cabRange.oninput=()=>{cabVol=+cabRange.value/100;store.set('deskliner-cabvol',cabRange.value);cabinTick()};
  const cabCtl=el('div','cabctl');cabCtl.append(cabRange,cabSw);

  /* ---- 2. captain's announcements: a chime, then the captain, at boarding, cruise, descent and arrival ---- */
  let paOn=fGet('deskliner-pa','1')==='1',lastPh='',paCruise=false,paDesc=false;
  function voice(){try{const vs=speechSynthesis.getVoices();return vs.find(v=>/en-GB/i.test(v.lang)&&/George|Ryan|male/i.test(v.name))||vs.find(v=>/en-GB/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null}catch(_){return null}}
  function announce(text){if(!paOn||!sound||!('speechSynthesis' in window))return;try{chime(1);cabDuck=.45;
      setTimeout(()=>{const u=new SpeechSynthesisUtterance(text),v=voice();if(v)u.voice=v;u.rate=.94;u.pitch=.9;u.volume=.9;u.onend=u.onerror=()=>{cabDuck=1};speechSynthesis.cancel();speechSynthesis.speak(u)},1300)}catch(_){ }}
  const spokenFL=()=>{const ft=fp&&fp.ft;if(!ft)return 'our cruising altitude';const fl=String(Math.round(ft/100)).padStart(3,'0');return 'flight level '+fl.split('').map(d=>d==='0'?'zero':d).join(' ')};
  const minsLeft=()=>{const p=String($('s-left').textContent).split(':').map(x=>+x||0);return Math.max(1,Math.round(p.length===3?p[0]*60+p[1]+p[2]/60:p[0]+(p[1]||0)/60))};
  function paTick(){const ph=a.ph;if(ph===lastPh)return;const prev=lastPh;lastPh=ph;if(!sess||sess.circuit)return;
    const to=AP[sess.to]||{},city=to.n||'our destination',left=minsLeft();
    if(ph==='PUSH'&&prev==='PARKED'){paCruise=false;paDesc=false;announce('Ladies and gentlemen, welcome aboard '+(typeof cs==='function'?cs():'this flight')+' to '+city+'. Our flight time today is about '+left+' minutes. Sit back, settle in, and focus on your work.')}
    else if(ph==='CRUISE'&&!paCruise){paCruise=true;announce('This is your captain speaking. We have reached '+spokenFL()+'. Enjoy the quiet part of the flight.')}
    else if(ph==='DESC'&&!paDesc){paDesc=true;announce('We have started our descent into '+city+'. We will be on the ground in about '+left+' minutes.')}}
  const paSw=el('button','sw');paSw.type='button';paSw.setAttribute('aria-label',"Captain's announcements");paSw.setAttribute('aria-pressed',paOn);
  paSw.onclick=()=>{paOn=!paOn;store.set('deskliner-pa',paOn?'1':'0');paSw.setAttribute('aria-pressed',paOn);if(paOn)announce('This is your captain speaking. Announcements are on.')};

  /* ---- 3. pilot rank from logged focus hours ---- */
  const RANKS=[{n:'Cadet',h:0,s:1},{n:'Second Officer',h:2,s:2},{n:'First Officer',h:8,s:3},{n:'Senior First Officer',h:20,s:3,star:1},{n:'Captain',h:40,s:4},{n:'Senior Captain',h:80,s:4,star:1}];
  const hoursOf=L=>L.filter(e=>e.ok).reduce((t,e)=>t+e.sec,0)/3600;
  const rankOf=h=>{let r=0;RANKS.forEach((x,i)=>{if(h>=x.h)r=i});return r};
  const epaulette=r=>{const e=el('i','epau');for(let i=0;i<RANKS[r].s;i++)e.append(el('b'));if(RANKS[r].star)e.classList.add('star');e.setAttribute('aria-hidden','true');return e};
  const fmtH=h=>h<10?h.toFixed(1)+' h':Math.round(h)+' h';

  /* ---- 4. passport: a stamp for every airport you touched on a completed flight ---- */
  const INK=['#2f5fa7','#a23b3b','#2f7d5a','#6b4ba0','#9a6a1f'];
  const hashF=t=>{let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
  function visited(){const m=new Map();log.filter(e=>e.ok).forEach(e=>{(String(e.r).match(/\b[A-Z]{4}\b/g)||[]).forEach(c=>{if(!m.has(c))m.set(c,e.ts)})});return m}

  /* the career card and passport live in the logbook */
  const cardC=el('section','fcard career'),cardP=el('section','fcard passport');
  function featLog(){
    const h=hoursOf(log),r=rankOf(h),nx=RANKS[r+1];
    cardC.replaceChildren();const top=el('div','c-top');top.append(epaulette(r));const ct=el('div','c-txt');ct.append(el('span','','Your rank'),el('b','',RANKS[r].n));top.append(ct,el('em','',fmtH(h)+' logged'));cardC.append(top);
    const pb=el('div','pbar'),pi=el('i');pb.append(pi);pi.style.width=(nx?Math.min(100,(h-RANKS[r].h)/(nx.h-RANKS[r].h)*100):100)+'%';cardC.append(pb);
    cardC.append(el('p','c-next',nx?fmtH(Math.max(0,nx.h-h))+' more to '+nx.n+'.':'You reached the top rank. Thank you for flying with Deskliner.'));
    const v=visited();cardP.replaceChildren();const ph=el('div','p-head');ph.append(el('b','','Passport'),el('span','',v.size+' of '+AP.length+' airports'));cardP.append(ph);
    const grid=el('div','stamps');
    if(!v.size)grid.append(el('p','p-empty','Land a flight to get your first stamp.'));
    [...v.entries()].sort((x,y)=>y[1]-x[1]).forEach(([c,ts])=>{const ap=AP.find(x=>x.i===c)||{n:''},hh=hashF(c),s=el('div','stamp');
      s.style.setProperty('--ink',INK[hh%INK.length]);s.style.setProperty('--rot',((hh>>>4)%15-7)+'deg');if((hh>>>9)%2)s.classList.add('round');
      s.append(el('b','',c),el('span','',ap.n||''),el('em','',new Date(ts).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'2-digit'})));if(window.DL_stampTip)window.DL_stampTip(s,ap.i?ap:{i:c,n:ap.n},ts);grid.append(s)});
    cardP.append(grid)}
  {const anchor=$('l-count').closest('.panel');if(anchor&&anchor.parentElement){const t=anchor.getAttribute('data-tab')||'log';cardC.setAttribute('data-tab',t);cardP.setAttribute('data-tab',t);anchor.parentElement.insertBefore(cardC,anchor);anchor.after(cardP)}}

  /* ---- 5. flight photo: a shareable picture of the flight, saved from the arrival card ---- */
  const photoBtn=el('button','hit','Save flight photo');photoBtn.type='button';$('arrive').append(photoBtn);
  let lastFlight=null;
  function flightPhoto(e){
    const W=1600,H=900,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
    const sw=cv.width,sh=Math.round(cv.height*.88),f=Math.max(W/sw,H/sh);[$('bg'),cv].forEach(src=>{if(src)g.drawImage(src,0,0,sw,sh,(W-sw*f)/2,(H-sh*f)/2,sw*f,sh*f)});
    const sh2=g.createLinearGradient(0,H*.5,0,H);sh2.addColorStop(0,'rgba(6,10,18,0)');sh2.addColorStop(1,'rgba(6,10,18,.82)');g.fillStyle=sh2;g.fillRect(0,0,W,H);
    const m=/([A-Z]{4}) to ([A-Z]{4})/.exec(e.r)||[],A1=AP.find(x=>x.i===m[1])||{},A2=AP.find(x=>x.i===m[2])||{};
    const F='Bahnschrift,"Segoe UI",sans-serif';g.fillStyle='#fff';g.textBaseline='alphabetic';
    g.font='600 96px '+F;g.fillText(m[1]||'',64,H-200);const w1=g.measureText(m[1]||'').width;
    g.fillStyle='#f4ab3c';g.font='400 64px '+F;g.fillText('→',64+w1+28,H-208);g.fillStyle='#fff';g.font='600 96px '+F;g.fillText(m[2]||'',64+w1+120,H-200);
    g.font='400 30px '+F;g.fillStyle='rgba(255,255,255,.85)';g.fillText((A1.n||'')+'  to  '+(A2.n||''),66,H-150);
    const mins=Math.max(1,Math.round(e.sec/60)),stats=[[mins+' min','Focus'],[e.nm+' nm','Distance'],[e.land?e.land.grade:'Autoland','Landing']];
    stats.forEach((s,i)=>{const x=66+i*250;g.fillStyle='#fff';g.font='600 40px '+F;g.fillText(s[0],x,H-70);g.fillStyle='rgba(255,255,255,.65)';g.font='400 22px '+F;g.fillText(s[1],x,H-40)});
    g.textAlign='right';g.fillStyle='#fff';g.font='600 34px '+F;g.fillText('Deskliner',W-64,H-70);g.fillStyle='rgba(255,255,255,.65)';g.font='400 22px '+F;
    g.fillText((typeof cs==='function'?cs():'')+(window.DL_REG?', '+window.DL_REG:'')+', '+new Date(e.ts||Date.now()).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),W-64,H-40);
    return c}
  photoBtn.onclick=()=>{if(!lastFlight)return;try{const c=flightPhoto(lastFlight),m=/([A-Z]{4}) to ([A-Z]{4})/.exec(lastFlight.r)||['','flight',''];
      c.toBlob(b=>{if(!b)return;const u=URL.createObjectURL(b),ln=document.createElement('a');ln.href=u;ln.download='Deskliner '+m[1]+'-'+m[2]+' '+new Date().toISOString().slice(0,10)+'.png';document.body.append(ln);ln.click();ln.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
        photoBtn.textContent='Saved';setTimeout(()=>{photoBtn.textContent='Save flight photo'},2200)},'image/png')}catch(err){console.warn('photo',err&&err.message)}};

  /* =================== ten more: checklist, route map, badges, focus calendar, own airline, quick start, break coach, goal fireworks, weather, clean desktop =================== */
  const jGet=(k,d)=>{try{const v=store.get(k);return v?JSON.parse(v):d}catch(_){return d}};
  const svgIcon=(d,vb)=>{const s=document.createElementNS(SVGNS,'svg');s.setAttribute('viewBox',vb||'0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=d;return s};
  const PLANE_D='<path fill="currentColor" d="M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z"/>';

  /* ---- 1. checklist: tasks for this flight, ticked off on the desktop or in the menu ---- */
  let todo=jGet('deskliner-todo',[]);if(!Array.isArray(todo))todo=[];
  const saveTodo=()=>store.set('deskliner-todo',JSON.stringify(todo.slice(0,30)));
  const tdBox=el('section','panel checklist');tdBox.setAttribute('data-tab','flight');
  const tdIn=el('input');tdIn.type='text';tdIn.maxLength=80;tdIn.placeholder='Add a task and press Enter';tdIn.setAttribute('aria-label','New task');
  const tdList=el('ul','tdlist');tdBox.append(el('h2','','Checklist'),el('p','sub','Tasks you tick off during a flight are logged with it.'),tdIn,tdList);
  const heroTd=el('ul','h-todo');$('hero').append(heroTd);
  function todoUI(){
    tdList.replaceChildren();heroTd.replaceChildren();
    todo.forEach((t,i)=>{const li=el('li',t.d?'done':''),ck=el('button','ck');ck.type='button';ck.setAttribute('aria-pressed',!!t.d);ck.setAttribute('aria-label',(t.d?'Mark not done: ':'Mark done: ')+t.t);
      ck.onclick=()=>toggleTd(i);const x=el('button','x','×');x.type='button';x.setAttribute('aria-label','Remove '+t.t);x.onclick=()=>{todo.splice(i,1);saveTodo();todoUI()};
      li.append(ck,el('span','',t.t),x);tdList.append(li)});
    todo.slice(0,5).forEach((t,i)=>{const li=el('li','hit'+(t.d?' done':''));li.append(el('i'),el('span','',t.t));li.onclick=()=>toggleTd(i);heroTd.append(li)});
    if(todo.length>5)heroTd.append(el('li','more','+ '+(todo.length-5)+' more'));
    heroTd.hidden=!todo.length}
  function toggleTd(i){const t=todo[i];if(!t)return;t.d=!t.d;t.at=t.d?Date.now():0;saveTodo();todoUI();if(t.d)try{chime(1)}catch(_){ }}
  tdIn.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const v=tdIn.value.trim();if(!v)return;todo.push({t:v,d:false});tdIn.value='';saveTodo();todoUI()});

  /* ---- 2. route map, like the one in an inflight magazine ---- */
  const mapBox=el('section','panel routemap');mapBox.setAttribute('data-tab','flight');const mapCv=el('canvas','rmap');mapCv.setAttribute('role','img');mapCv.setAttribute('aria-label','Route map');
  mapBox.append(el('h2','','Route map'),mapCv);
  const prj=ap=>({x:ap.lo*Math.cos(50*Math.PI/180),y:-ap.la});
  function drawMap(){
    const w=mapCv.clientWidth||330,h=Math.round(w*.56),r=Math.min(2,window.devicePixelRatio||1);if(mapCv.width!==Math.round(w*r)){mapCv.width=Math.round(w*r);mapCv.height=Math.round(h*r);mapCv.style.height=h+'px'}
    const g=mapCv.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);
    const circ0=sess?sess.circuit:$('s-to').value==='c',dI0=sess?sess.from:+$('s-from').value,aI0=sess?sess.to:circ0?dI0:+$('s-to').value,D0=AP[dI0]||AP[0],A0=AP[aI0]||D0;
    /* frame the route, at least a region about 900 km wide, so neighbouring airports show for context */
    const q0=prj(D0),q1=prj(A0),cx=(q0.x+q1.x)/2,cy=(q0.y+q1.y)/2,spanX=Math.max(Math.abs(q1.x-q0.x)*1.5,9),spanY=Math.max(Math.abs(q1.y-q0.y)*1.5,spanX*h/w*.9);
    const P=AP.map(prj),x0=cx-spanX/2,x1=cx+spanX/2,y0=cy-spanY/2,y1=cy+spanY/2,pad=18;
    const k=Math.min((w-2*pad)/(x1-x0||1),(h-2*pad)/(y1-y0||1)),ox=(w-(x1-x0)*k)/2,oy=(h-(y1-y0)*k)/2,T=p=>({x:ox+(p.x-x0)*k,y:oy+(p.y-y0)*k});
    g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=1;g.setLineDash([2,4]);
    for(let lo=-80;lo<=40;lo+=10){const a1=T(prj({lo,la:70})),b1=T(prj({lo,la:20}));g.beginPath();g.moveTo(a1.x,a1.y);g.lineTo(b1.x,b1.y);g.stroke()}
    for(let la=20;la<=70;la+=5){const a1=T(prj({lo:-80,la})),b1=T(prj({lo:40,la}));g.beginPath();g.moveTo(a1.x,a1.y);g.lineTo(b1.x,b1.y);g.stroke()}
    g.setLineDash([]);
    g.font='500 9.5px Bahnschrift,"Segoe UI",sans-serif';g.textAlign='left';
    P.forEach((p,i)=>{const q=T(p);if(q.x<-10||q.x>w+10||q.y<-10||q.y>h+10)return;g.fillStyle='rgba(207,215,226,.4)';g.beginPath();g.arc(q.x,q.y,1.8,0,7);g.fill();if(AP[i]!==D0&&AP[i]!==A0){g.fillStyle='rgba(207,215,226,.32)';g.fillText(AP[i].n,q.x+5,q.y+3)}});
    const circ=sess?sess.circuit:$('s-to').value==='c',dI=sess?sess.from:+$('s-from').value,aI=sess?sess.to:circ?dI:+$('s-to').value,D=AP[dI],A=AP[aI];if(!D||!A)return;
    const p0=T(prj(D)),p1=T(prj(A)),mx=(p0.x+p1.x)/2,my=(p0.y+p1.y)/2,dx=p1.x-p0.x,dy=p1.y-p0.y,len=Math.hypot(dx,dy)||1,c={x:mx+dy/len*len*.18,y:my-Math.abs(dx/len)*len*.18};
    const at=t=>({x:(1-t)*(1-t)*p0.x+2*(1-t)*t*c.x+t*t*p1.x,y:(1-t)*(1-t)*p0.y+2*(1-t)*t*c.y+t*t*p1.y});
    let f=0;if(sess&&fp&&fp.nm)f=clamp((a.flown||0)/fp.nm,0,1);if(sess&&/APP|FLARE|ROLL|TAXI|TG/.test(a.ph))f=Math.max(f,.97);if(!sess&&brk)f=1;
    if(len<4){g.strokeStyle='#f4ab3c';g.lineWidth=1.5;g.beginPath();g.arc(p0.x,p0.y,10,0,7);g.stroke()}
    else{g.lineWidth=2;g.lineCap='round';g.strokeStyle='rgba(244,171,60,.45)';g.setLineDash([3,5]);g.beginPath();g.moveTo(p0.x,p0.y);g.quadraticCurveTo(c.x,c.y,p1.x,p1.y);g.stroke();g.setLineDash([]);
      if(f>0){g.strokeStyle='#f4ab3c';g.beginPath();g.moveTo(p0.x,p0.y);for(let t=0;t<=f;t+=.02){const q=at(t);g.lineTo(q.x,q.y)}const q=at(f);g.lineTo(q.x,q.y);g.stroke()}}
    [[p0,D],[p1,A]].forEach(([q,ap])=>{g.fillStyle='#fff';g.beginPath();g.arc(q.x,q.y,3.2,0,7);g.fill();g.font='600 11px Bahnschrift,"Segoe UI",sans-serif';g.fillStyle='#e6ebf1';
      const right=q.x<w-60;g.textAlign=right?'left':'right';g.fillText(ap.i,q.x+(right?7:-7),q.y-6)});
    if(len>=4){const q=at(f),q2=at(Math.min(1,f+.01)),ang=Math.atan2(q2.y-q.y,q2.x-q.x);g.save();g.translate(q.x,q.y);g.rotate(ang);g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=4;
      g.beginPath();g.moveTo(8,0);g.lineTo(-5,-6);g.lineTo(-2,0);g.lineTo(-5,6);g.closePath();g.fill();g.restore()}}

  /* ---- 3. badges ---- */
  const dayKey=ts=>new Date(ts).toDateString();
  const BADGES=[
    {k:'first',n:'First flight',d:'Complete your first flight.',i:PLANE_D,t:L=>L.length>=1},
    {k:'ten',n:'Frequent flyer',d:'Complete 10 flights.',i:'<path fill="none" stroke="currentColor" stroke-width="2" d="M4 7h16M4 12h16M4 17h10"/>',t:L=>L.length>=10},
    {k:'early',n:'Early bird',d:'Land a flight before 08:00.',i:'<circle cx="12" cy="13" r="4" fill="currentColor"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 3v3M4.9 6.9l2 2M19.1 6.9l-2 2M3 13h3M18 13h3M4 19h16"/>',t:L=>L.some(e=>new Date(e.ts).getHours()<8)},
    {k:'night',n:'Night owl',d:'Land a flight after 22:00.',i:'<path fill="currentColor" d="M15.5 3.5A8.5 8.5 0 1 0 20.5 15 7 7 0 0 1 15.5 3.5z"/>',t:L=>L.some(e=>new Date(e.ts).getHours()>=22)},
    {k:'long',n:'Long haul',d:'Fly a single flight of 2 hours or more.',i:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 7v5l3.5 2"/>',t:L=>L.some(e=>e.sec>=7200)},
    {k:'day',n:'Big day',d:'Focus for 4 hours in one day.',i:'<path fill="currentColor" d="M13 2 5 13h6l-1 9 8-11h-6z"/>',t:L=>{const m={};L.forEach(e=>{const k=dayKey(e.ts);m[k]=(m[k]||0)+e.sec});return Object.values(m).some(v=>v>=14400)}},
    {k:'butter',n:'Butter landing',d:'Touch down softer than 100 fpm.',i:'<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M3 17c4 0 5-6 9-6s5 6 9 6"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M3 21h18"/>',t:L=>L.some(e=>e.land&&Math.abs(e.land.vs)<100)},
    {k:'s3',n:'Three in a row',d:'Fly on 3 days in a row.',i:'<rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M3.5 10h17M8 3v4M16 3v4"/>',t:L=>streakMax(L)>=3},
    {k:'s7',n:'Full week',d:'Fly on 7 days in a row.',i:'<path fill="currentColor" d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z"/>',t:L=>streakMax(L)>=7},
    {k:'globe',n:'Globetrotter',d:'Visit 10 different airports.',i:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',t:L=>{const s=new Set();L.forEach(e=>(String(e.r).match(/\b[A-Z]{4}\b/g)||[]).forEach(c=>s.add(c)));return s.size>=10}},
    {k:'round',n:'Round trip',d:'Fly out and straight back again.',i:'<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M5 9h12l-3-3M19 15H7l3 3"/>',t:L=>L.some((e,i)=>{const p=L[i-1];if(!p)return false;const a1=/([A-Z]{4}) to ([A-Z]{4})/.exec(p.r),b1=/([A-Z]{4}) to ([A-Z]{4})/.exec(e.r);return a1&&b1&&a1[1]===b1[2]&&a1[2]===b1[1]})},
    {k:'tasks',n:'Checklist pro',d:'Tick off 10 tasks during flights.',i:'<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/>',t:L=>L.reduce((t,e)=>t+((e.done&&e.done.length)||0),0)>=10}];
  function streakMax(L){const days=[...new Set(L.map(e=>dayKey(e.ts)))].map(k=>new Date(k).getTime()).sort((x,y)=>x-y);let best=0,run=0,prev=null;days.forEach(d=>{run=prev!==null&&Math.round((d-prev)/864e5)===1?run+1:1;best=Math.max(best,run);prev=d});return best}
  const cardB=el('section','fcard badges'),cardH=el('section','fcard heat');
  function badgesUI(){const L=log.filter(e=>e.ok),got=BADGES.filter(b=>b.t(L)).length;cardB.replaceChildren();const hd=el('div','p-head');hd.append(el('b','','Badges'),el('span','',got+' of '+BADGES.length));cardB.append(hd);
    const g=el('div','bgrid');BADGES.forEach(b=>{const on=b.t(L),c=el('div','badge'+(on?' on':''));c.title=b.n+': '+b.d;c.append(svgIcon(b.i),el('b','',b.n),el('span','',on?'Earned':b.d));g.append(c)});cardB.append(g);return got}

  /* ---- 4. focus calendar: the last 18 weeks ---- */
  function heatUI(){cardH.replaceChildren();const hd=el('div','p-head');hd.append(el('b','','Focus calendar'));cardH.append(hd);
    const W=18,m={};log.forEach(e=>{const k=dayKey(e.ts);m[k]=(m[k]||0)+e.sec/60});
    const today=new Date();today.setHours(0,0,0,0);const start=new Date(today);start.setDate(start.getDate()-((today.getDay()+6)%7)-(W-1)*7);
    const goal=+$('l-goal').value||60,grid=el('div','hgrid'),months=el('div','hmonths');let lastM=-1,total=0;
    for(let w=0;w<W;w++){const col=el('div','hcol');for(let d=0;d<7;d++){const day=new Date(start);day.setDate(start.getDate()+w*7+d);const v=m[day.toDateString()]||0;total+=v;
        const c=el('i');if(day>today)c.className='fut';else{const lvl=v<=0?0:v<goal*.34?1:v<goal*.67?2:v<goal?3:4;c.className='l'+lvl}
        c.title=day.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+': '+Math.round(v)+' min';col.append(c)}
      const mo=new Date(start);mo.setDate(start.getDate()+w*7);const lab=el('span','',mo.getMonth()!==lastM&&mo.getDate()<=7||w===0?mo.toLocaleDateString('en-GB',{month:'short'}):'');lastM=mo.getMonth();months.append(lab);grid.append(col)}
    const leg=el('div','hleg');leg.append(el('span','',Math.round(total/60)+' h in 18 weeks'));const sc=el('div','hscale');sc.append(el('span','','Less'));for(let i=0;i<5;i++)sc.append(el('i','l'+i));sc.append(el('span','','Goal'));leg.append(sc);
    cardH.append(months,grid,leg)}

  /* ---- 5. your own airline ---- */
  const own=jGet('deskliner-own',null)||{name:'My Airline',num:'101',tail:'#5b3fa8',belly:'#2a2350',stripe:'#f2b43a'};
  const lighten=(hex,f)=>{const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=c=>Math.round(c+(255-c)*f).toString(16).padStart(2,'0');return '#'+m(r)+m(g)+m(b)};
  const ownLiv=()=>({name:own.name||'My Airline',cs:(String(own.name||'My').split(' ')[0])+' '+(own.num||'101'),tail:own.tail,tail2:lighten(own.tail,.28),belly:own.belly,stripe:own.stripe,own:1});
  const OWN_I=LIV.length;LIV.push(ownLiv());try{UNLOCK.push(0)}catch(_){ }
  const ownBtn=document.createElement('button');ownBtn.type='button';ownBtn.id='liv-'+OWN_I;{const sw0=document.createElement('em');sw0.style.background=own.tail;const t0=document.createElement('span');t0.textContent=own.name;ownBtn.append(sw0,t0)}
  ownBtn.setAttribute('aria-pressed',liv===OWN_I);
  ownBtn.onclick=()=>{liv=OWN_I;store.set('deskliner-liv',String(liv));document.querySelectorAll('#liveries button').forEach((x,j)=>x.setAttribute('aria-pressed',j===OWN_I))};
  liv0.append(ownBtn);
  liv0.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#liveries button');if(!b)return;const i=[...liv0.querySelectorAll('button')].indexOf(b);if(i>=0)store.set('deskliner-liv',String(i))},true);
  {const sv=+store.get('deskliner-liv');if(sv>0&&sv<LIV.length&&!(document.getElementById('liv-'+sv)||{}).disabled)liv=sv}
  const ownEd=el('details','owned');const ownSum=el('summary','','Create your own airline');ownEd.append(ownSum);
  const oField=(lab,inp)=>{const l=el('label','of');l.append(el('span','',lab),inp);return l};
  const oName=el('input');oName.type='text';oName.maxLength=20;oName.value=own.name;const oNum=el('input');oNum.type='text';oNum.maxLength=4;oNum.inputMode='numeric';oNum.value=own.num;
  const colIn=(v)=>{const c=el('input');c.type='color';c.value=v;return c};const oT=colIn(own.tail),oB=colIn(own.belly),oS=colIn(own.stripe);
  const oGo=el('button','primary','Save airline');oGo.type='button';
  const ogrid=el('div','ogrid');ogrid.append(oField('Name',oName),oField('Flight number',oNum),oField('Tail',oT),oField('Belly',oB),oField('Stripe',oS));ownEd.append(ogrid,oGo);
  oGo.onclick=()=>{own.name=(oName.value.trim()||'My Airline').slice(0,20);own.num=(oNum.value.replace(/\D/g,'')||'101').slice(0,4);own.tail=oT.value;own.belly=oB.value;own.stripe=oS.value;
    store.set('deskliner-own',JSON.stringify(own));Object.assign(LIV[OWN_I],ownLiv());ownBtn.querySelector('em').style.background=own.tail;ownBtn.querySelector('span').textContent=own.name;ownBtn.click();
    if(window.DL_thumbs)requestAnimationFrame(window.DL_thumbs);oGo.textContent='Saved';setTimeout(()=>{oGo.textContent='Save airline'},1600)};

  /* ---- 6. start from anywhere: Ctrl+Alt+S and the tray; the tray tooltip shows the time left ---- */
  function quickStart(min){if(sess||brk)return;const t=$('s-time');if(t){const opts=[...t.options].map(o=>+o.value);let best=opts[0];opts.forEach(v=>{if(Math.abs(v-min)<Math.abs(best-min))best=v});t.value=String(best);t.dispatchEvent(new Event('change',{bubbles:true}))}
    $('s-start').click()}
  if(HA.onCmd)HA.onCmd(c=>{const m=/^quick(?::(\d+))?$/.exec(String(c));if(m)quickStart(+m[1]||25)});
  let tipLast='';function tipTick(){if(!HA.host)return;const t=sess?'Deskliner: '+$('s-left').textContent+' left, '+(AP[sess.from]||{}).i+' to '+(AP[sess.to]||{}).i:brk?'Deskliner: on a break':'Deskliner: ready for departure';if(t!==tipLast){tipLast=t;HA.host('tip',t)}}

  /* ---- 7. break coach ---- */
  const TIPS=['Look at something far away for 20 seconds. Your eyes will thank you.','Stand up and stretch your arms above your head.','Drink a glass of water.','Roll your shoulders back five times.','Walk to a window and get some daylight.','Close your eyes and take three slow breaths.','Tidy one thing on your desk.','Check your posture: feet flat, shoulders relaxed.','Write down what you will do on the next flight.','Step away from the screen. The aircraft will wait.'];
  let tipI=Math.floor(Math.random()*TIPS.length),tipT=0;
  function coachTick(){if(!brk||sess)return;const n=Date.now();if(n-tipT>40000){tipT=n;tipI=(tipI+1)%TIPS.length}tx('h-sub',TIPS[tipI])}

  /* ---- 8. daily goal: fireworks over the airport ---- */
  function fireworks(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const c=el('canvas','fw');document.body.append(c);const r=Math.min(2,window.devicePixelRatio||1),W=innerWidth,H=innerHeight;c.width=W*r;c.height=H*r;const g=c.getContext('2d');g.scale(r,r);
    const P=[],COL=['#f9bd5c','#ffffff','#ff8a65','#8fd3ff','#ffd27a'];let t0=performance.now(),last=t0,n=0;
    const burst=()=>{const x=W*(.25+Math.random()*.5),y=H*(.12+Math.random()*.28),col=COL[n++%COL.length];for(let i=0;i<70;i++){const a1=Math.random()*Math.PI*2,s=60+Math.random()*170;P.push({x,y,vx:Math.cos(a1)*s,vy:Math.sin(a1)*s,l:1,c:col})}};
    burst();const iv=setInterval(burst,650);setTimeout(()=>clearInterval(iv),3600);
    const step=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
      for(let i=P.length-1;i>=0;i--){const p=P[i];p.vy+=90*dt;p.vx*=.985;p.vy*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt*.55;if(p.l<=0){P.splice(i,1);continue}
        g.globalAlpha=Math.max(0,p.l);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,1.8,0,7);g.fill()}
      if(now-t0<6500)requestAnimationFrame(step);else c.remove()};
    requestAnimationFrame(step)}

  /* ---- 9. weather: auto, clear, cloudy or rain ---- */
  let wxMode=store.get('deskliner-wx')||'auto';
  const wx0=wxFor;wxFor=function(ap){const w=wx0(ap);if(wxMode==='auto')return w;const ty=wxMode==='cloudy'?'overcast':wxMode;return Object.assign({},w,{type:ty,vis:ty==='rain'?6:10})};
  const wxSeg=el('div','seg');[['auto','Auto'],['clear','Clear'],['cloudy','Cloudy'],['rain','Rain']].forEach(([k,n])=>{const b=el('button','',n);b.type='button';b.setAttribute('aria-pressed',wxMode===k);
    b.onclick=()=>{wxMode=k;store.set('deskliner-wx',k);wxSeg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(fp)fp.wx={dep:wxFor(fp.dep),arr:wxFor(fp.arr)}};wxSeg.append(b)});
  if(fp&&wxMode!=='auto')fp.wx={dep:wxFor(fp.dep),arr:wxFor(fp.arr)};

  /* ---- 10. clean desktop: hide the big clock, keep the bar ---- */
  let showClock=store.get('deskliner-clock')!=='0';root.classList.toggle('noclock',!showClock);
  const clkSw=el('button','sw');clkSw.type='button';clkSw.setAttribute('aria-label','Big clock');clkSw.setAttribute('aria-pressed',showClock);
  clkSw.onclick=()=>{showClock=!showClock;store.set('deskliner-clock',showClock?'1':'0');clkSw.setAttribute('aria-pressed',showClock);root.classList.toggle('noclock',!showClock)};
  /* =================== Ultra graphics: a GPU pass over the finished picture =================== */
  /* bloom on everything bright, sun rays, wet-runway reflections in rain, filmic colour, lens vignette and grain */
  const ULTRA=(()=>{
    let on=store.get('deskliner-ultra')==='1',gl=null,fx=null,P={},T={},F={},ok=true,lost=false,t0=performance.now(),bdpr0=null;
    const VS='attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    const HEAD='precision mediump float;varying vec2 uv;uniform sampler2D tBg,tCv;vec3 scene(vec2 u){vec3 b=texture2D(tBg,u).rgb;vec4 c=texture2D(tCv,u);return mix(b,c.rgb,c.a);}float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}';
    const FS={
      bright:HEAD+'uniform vec2 px;uniform float th;void main(){vec3 c=(scene(uv+px*vec2(-1.,-1.))+scene(uv+px*vec2(1.,-1.))+scene(uv+px*vec2(-1.,1.))+scene(uv+px*vec2(1.,1.)))*.25;float k=smoothstep(th,th+.28,lum(c));gl_FragColor=vec4(c*k,1.);}',
      blur:'precision mediump float;varying vec2 uv;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,uv).rgb*.227;c+=(texture2D(t,uv+d*1.385).rgb+texture2D(t,uv-d*1.385).rgb)*.316;c+=(texture2D(t,uv+d*3.231).rgb+texture2D(t,uv-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}',
      rays:'precision mediump float;varying vec2 uv;uniform sampler2D t;uniform vec2 sun;void main(){vec2 d=(uv-sun)*(1./40.)*.97;vec2 c=uv;float w=1.;vec3 a=vec3(0.);for(int i=0;i<40;i++){c-=d;a+=texture2D(t,clamp(c,0.,1.)).rgb*w;w*=.962;}gl_FragColor=vec4(a*.06,1.);}',
      final:HEAD+'uniform sampler2D tB1,tB2,tR;uniform float time,rain,rainY,sunK,dark,aspect;'+
        'void main(){vec2 u=uv;vec2 cc=u-.5;float r2=dot(cc*vec2(aspect,1.),cc*vec2(aspect,1.))/(aspect*aspect*.25+.25);vec2 ca=cc*smoothstep(.55,1.2,r2)*.0022;'+
        'vec3 col=vec3(scene(u+ca).r,scene(u).g,scene(u-ca).b);'+
        'if(rain>0.&&u.y<rainY){float dy=rainY-u.y;vec2 ru=vec2(u.x+sin(u.y*700.+time*2.6)*.0016+sin(u.x*120.+time*1.3)*.0011,min(.999,rainY+dy*1.04));vec3 rc=scene(ru);float f=rain*.38*(1.-smoothstep(0.,.11,dy));col=mix(col,max(col,rc*1.05),f);}'+
        'col+=texture2D(tB1,u).rgb*(.22+.62*dark)+texture2D(tB2,u).rgb*(.14+.5*dark);col+=texture2D(tR,u).rgb*vec3(1.,.86,.66)*sunK*1.35;'+
        'vec3 x=col;vec3 ac=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);col=mix(x,ac,.3);col=mix(col,col*col*(3.-2.*col),.32);'+
        'float l=lum(col);col=mix(col,col*vec3(.92,1.,1.1),(1.-l)*.3);col=mix(col,col*vec3(1.06,1.,.92),l*.18);col=mix(vec3(lum(col)),col,1.2+.12*rain);col=mix(col,col*col*(3.-2.*col),.18*rain);'+
        'col*=1.-.26*smoothstep(.25,1.05,r2);'+
        'float n=fract(sin(dot(gl_FragCoord.xy+fract(time)*97.,vec2(12.9898,78.233)))*43758.5453);col+=(n-.5)*.016;'+
        'gl_FragColor=vec4(clamp(col,0.,1.),1.);}'};
    function sh(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
    function prog(fs){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
      const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a1=gl.getActiveUniform(p,i);u[a1.name]=gl.getUniformLocation(p,a1.name)}return{p,u}}
    function tex(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);return t}
    function fbo(w,h){const t=tex(w,h),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}}
    let size='';
    function setup(){
      fx=document.createElement('canvas');fx.id='fx';fx.setAttribute('aria-hidden','true');cv.after(fx);
      gl=fx.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});
      if(!gl)throw new Error('no webgl');
      fx.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;disable(true)});
      for(const k in FS)P[k]=prog(FS[k]);
      const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      T.bg=tex();T.cv=tex();gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)}
    function resize(){const w=cv.width,h=cv.height,cs=getComputedStyle(cv),k=w+'x'+h+cs.width+cs.height+cs.left+cs.top;if(k===size)return;size=k;fx.width=w;fx.height=h;
      fx.style.position=cs.position;fx.style.left=cs.left;fx.style.top=cs.top;fx.style.width=cs.width;fx.style.height=cs.height;fx.style.transform=cs.transform==='none'?'':cs.transform;fx.style.transformOrigin=cs.transformOrigin;
      const q=(n)=>[Math.max(2,Math.round(w/n)),Math.max(2,Math.round(h/n))];
      F.a=fbo(...q(4));F.b=fbo(...q(4));F.c=fbo(...q(8));F.d=fbo(...q(8));F.r=fbo(...q(4))}
    function pass(pr,target,bind){gl.useProgram(pr.p);if(target){gl.bindFramebuffer(gl.FRAMEBUFFER,target.f);gl.viewport(0,0,target.w,target.h)}else{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,fx.width,fx.height)}
      let unit=0;for(const k in bind){const v=bind[k],loc=pr.u[k];if(loc===undefined||loc===null)continue;if(v&&v.tex){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,v.tex);gl.uniform1i(loc,unit++)}
        else if(Array.isArray(v))gl.uniform2f(loc,v[0],v[1]);else gl.uniform1f(loc,v)}
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
    function render(){
      if(!on||!gl||lost)return;resize();
      gl.bindTexture(gl.TEXTURE_2D,T.bg);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bg);
      gl.bindTexture(gl.TEXTURE_2D,T.cv);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);
      const S0={tBg:{tex:T.bg},tCv:{tex:T.cv}},dark=L.dark||0;
      pass(P.bright,F.a,Object.assign({px:[1/fx.width,1/fx.height],th:.9-.45*dark},S0));
      pass(P.blur,F.b,{t:{tex:F.a.t},d:[1/F.a.w,0]});pass(P.blur,F.a,{t:{tex:F.b.t},d:[0,1/F.a.h]});
      pass(P.blur,F.c,{t:{tex:F.a.t},d:[2/F.c.w,0]});pass(P.blur,F.d,{t:{tex:F.c.t},d:[0,2/F.c.h]});
      const sunU=[(L.sx||0)/W,1-(L.sy||0)/H],sunK=clamp((L.el+3)/8,0,1)*(.45+.75*(L.warm||0));
      if(sunK>0)pass(P.rays,F.r,{t:{tex:F.a.t},sun:sunU});
      const wx=fp&&fp.wx?fp.wx[a.arrSide?'arr':'dep']:null,rain=wx&&wx.type==='rain'&&!XMAS?1:0;
      pass(P.final,null,Object.assign({tB1:{tex:F.a.t},tB2:{tex:F.d.t},tR:{tex:F.r.t},time:(performance.now()-t0)/1000,rain:rain,rainY:1-RY/H,sunK:sunK>0?sunK:0,dark:dark,aspect:fx.width/fx.height},S0))}
    function enable(){if(MIN)return false;try{if(!gl)setup();bdpr0=BDPR;setB(Math.min(2,Math.max(1,DPR)));root.classList.add('ultra');on=true;size='';return true}catch(e){console.warn('ultra',e&&e.message);ok=false;on=false;root.classList.remove('ultra');return false}}
    function disable(keep){on=false;root.classList.remove('ultra');if(bdpr0!==null){setB(bdpr0);bdpr0=null}if(!keep)store.set('deskliner-ultra','0')}
    const draw0=draw;draw=function(){draw0();if(on)try{render()}catch(e){console.warn('ultra',e&&e.message);disable(true)}};
    /* better aircraft models in Ultra: a rounded fuselage, a sun glint, panel seams, glowing cabin windows at night */
    const plane0=drawPlane;
    drawPlane=function(){plane0();if(!on)return;try{
      const day=L.I||0,dk=L.dark||0,T1=ACS[ac];ctx.save();xf();fus();ctx.clip();
      const g=ctx.createLinearGradient(0,-11,0,11);
      g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.05,'rgba(255,255,255,'+(.38*day+.06).toFixed(3)+')');g.addColorStop(.15,'rgba(255,255,255,'+(.14*day).toFixed(3)+')');
      g.addColorStop(.42,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(12,22,38,.1)');g.addColorStop(.9,'rgba(12,22,38,.28)');g.addColorStop(1,'rgba(12,22,38,.42)');
      ctx.fillStyle=g;ctx.fillRect(-110,-12,215,24);
      /* glint on the side that faces the sun */
      if(day>.05){const side=(L.sx||0)>a.x?1:-1,gx=side>0?52:-40;ctx.save();ctx.translate(gx,-10.1);ctx.scale(1,.11);
        const r=ctx.createRadialGradient(0,0,0,0,0,46);const k=(.34*day*(.55+.45*(L.warm||0))).toFixed(3);
        r.addColorStop(0,'rgba(255,250,235,'+k+')');r.addColorStop(.45,'rgba(255,244,220,'+(k*.35).toFixed(3)+')');r.addColorStop(1,'rgba(255,244,220,0)');ctx.fillStyle=r;ctx.fillRect(-50,-60,100,120);ctx.restore()}
      /* panel seams and a lap joint along the side */
      ctx.strokeStyle='rgba(30,42,58,'+(.07+.05*day).toFixed(3)+')';ctx.lineWidth=.32;ctx.beginPath();
      for(let x=-86;x<=92;x+=15.5){ctx.moveTo(x,-12);ctx.lineTo(x,12)}ctx.moveTo(-100,1.6);ctx.lineTo(98,1.6);ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,'+(.1*day).toFixed(3)+')';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(-60,10.2);ctx.lineTo(76,10.2);ctx.stroke();
      /* cabin windows glow warm after dark */
      if(dk>.3){ctx.shadowColor='rgba(255,196,120,.9)';ctx.shadowBlur=3;ctx.fillStyle='rgba(255,214,150,'+Math.min(.92,(dk-.3)*1.6).toFixed(3)+')';
        for(let x=-64;x<=64;x+=T1.win[0])ctx.fillRect(x+.2,-5,T1.win[1]-.4,T1.win[2]-.4);ctx.shadowBlur=0}
      ctx.restore()}catch(e){try{ctx.restore()}catch(_){ }}};

    if(on&&!enable())on=false;
    return{get on(){return on},get ok(){return ok&&!MIN},set(v){if(v){if(enable())store.set('deskliner-ultra','1')}else disable()}};
  })();
  const ultraSw=el('button','sw');ultraSw.type='button';ultraSw.setAttribute('aria-label','Ultra graphics');ultraSw.setAttribute('aria-pressed',ULTRA.on);
  ultraSw.onclick=()=>{ULTRA.set(!ULTRA.on);ultraSw.setAttribute('aria-pressed',ULTRA.on);if(!ULTRA.ok){ultraSw.disabled=true;ultraRowNote()}};
  let ultraRowNote=()=>{};
  /* ---- news: update notices and messages from the developer (signed by the license server, checked in main) ---- */
  const newsBox=el('section','panel newsbox');newsBox.setAttribute('data-tab','flight');newsBox.hidden=true;
  let NEWS=null;
  const nSeen=()=>{const v=jGet('deskliner-news-seen',[]);return Array.isArray(v)?v:[]};
  const nBtn=(txt,cls,fn)=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b};
  function newsItems(){if(!NEWS)return{upd:false,msgs:[]};const s=nSeen();
    return{upd:!!NEWS.update&&store.get('deskliner-upd-later')!==NEWS.latest,msgs:NEWS.messages.filter(m=>!s.includes(m.id))}}
  function newsUI(){
    const {upd,msgs}=newsItems();newsBox.replaceChildren();
    if(upd){const c=el('div','ncard upd');const t=el('div','n-txt');
      t.append(el('span','n-from','Update available'),el('b','','Deskliner '+NEWS.latest+' is ready'),el('p','',NEWS.notes||'A new version with fixes and improvements.'),el('span','n-ver','You have '+NEWS.current+'. Your logbook and settings stay as they are.'));
      const bt=el('div','n-btns');
      if(NEWS.setup&&HA.update){const go=nBtn('Update now','primary',()=>runUpdate(c,t,bt));go.classList.add('upd-go');bt.append(go)}
      else if(NEWS.download)bt.append(nBtn('Download','primary',()=>HA.open&&HA.open(NEWS.download)));
      bt.append(nBtn('Later','',()=>{store.set('deskliner-upd-later',NEWS.latest);newsUI()}));c.append(t,bt);newsBox.append(c);updGate()}
    msgs.forEach(m=>{const c=el('div','ncard msg');const t=el('div','n-txt');t.append(el('span','n-from','From the developer'));
      if(m.title)t.append(el('b','',m.title));if(m.body)t.append(el('p','',m.body));
      const bt=el('div','n-btns');if(m.link)bt.append(nBtn('Open link','primary',()=>HA.open&&HA.open(m.link)));
      bt.append(nBtn('Dismiss','',()=>{store.set('deskliner-news-seen',JSON.stringify(nSeen().concat(m.id).slice(-50)));newsUI()}));c.append(t,bt);newsBox.append(c)});
    newsBox.hidden=!newsBox.children.length;
    const h=$('handle');if(h){h.classList.toggle('has-news',!!newsBox.children.length);h.setAttribute('aria-label',newsBox.children.length?'Menu, news waiting':'Menu')}
  }
  /* in-app update: wait until the flight is over, then download, check and install; Deskliner restarts by itself */
  const flying=()=>!!(sess||brk);
  function updGate(){const b=newsBox.querySelector('.upd-go');if(!b||b.dataset.busy)return;const f=flying();b.disabled=f;
    let w=newsBox.querySelector('.upd-wait');if(f&&!w){w=el('span','n-ver upd-wait','You can update when this flight has landed.');b.parentNode.after(w)}else if(!f&&w)w.remove()}
  function runUpdate(c,t,bt){if(flying())return;
    const bar=el('div','upd-bar'),fill=el('i'),txt=el('span','n-ver','Downloading Deskliner '+NEWS.latest+'…  0%');bar.append(fill);
    bt.replaceChildren(bar);t.append(txt);
    HA.onUpdateProgress&&HA.onUpdateProgress(p=>{fill.style.transform='scaleX('+(p/100)+')';txt.textContent=p>=100?'Checking the download…':'Downloading Deskliner '+NEWS.latest+'…  '+p+'%'});
    HA.update().then(r=>{
      if(r&&r.st==='ok'){fill.style.transform='scaleX(1)';txt.textContent='Installing. Deskliner closes and opens again in a few seconds. Your logbook and settings stay.';return}
      const msg=r&&r.st==='bad'?'The download did not pass the safety check, so nothing was installed. Try again later.':r&&r.st==='busy'?'An update is already running.':'Could not download the update. Check your internet connection and try again.';
      txt.textContent=msg;txt.classList.add('err');bt.replaceChildren(nBtn('Try again','primary',()=>{txt.remove();runUpdate(c,t,bt)}));
      if(NEWS.download)bt.append(nBtn('Download page','',()=>HA.open&&HA.open(NEWS.download)))})}
  function gotNews(n){if(!n||!Array.isArray(n.messages))return;NEWS=n;newsUI();
    /* one Windows notification per new version, never more */
    if(n.update&&store.get('deskliner-upd-told')!==n.latest){store.set('deskliner-upd-told',n.latest);if(HA.notify)HA.notify('Deskliner '+n.latest+' is available','Open the menu to download it.')}}
  if(HA.onNews)HA.onNews(gotNews);
  if(HA.news)HA.news(false).then(r=>{if(r&&r.news)gotNews(r.news)}).catch(()=>{});
  const updBtn=el('button','','Check now');updBtn.type='button';
  const updRow=HA.news?row('Updates','You have Deskliner '+(info.ver||'')+'. It checks for new versions a few times a day.',updBtn):null;
  updBtn.onclick=()=>{const d=updRow.querySelector('.r-txt span');updBtn.disabled=true;d.textContent='Checking…';
    HA.news(true).then(r=>{updBtn.disabled=false;
      if(r.st==='offline')d.textContent='Could not reach the update server. Check your internet connection and try again.';
      else if(r.st!=='ok'||!r.news)d.textContent='The update server sent an answer Deskliner could not trust. Try again later.';
      else{store.set('deskliner-upd-later','');gotNews(r.news);d.textContent=r.news.update?'Deskliner '+r.news.latest+' is available. The download is on the Flight tab.':'You have the latest version, '+(info.ver||r.news.current)+'.'}
    }).catch(()=>{updBtn.disabled=false;d.textContent='Could not check for updates. Try again later.'})};
  /* ---- feedback: a message or review straight to the developer ---- */
  const fbBtn=el('button','','Write a message');fbBtn.type='button';
  const fbRow=HA.feedback?row('Send feedback','Tell the developer what you like, what is missing or what went wrong.',fbBtn):null;
  const fbForm=el('div','fbform');fbForm.hidden=true;let fbRate=0;
  const fbStars=el('div','fbstars');fbStars.setAttribute('role','radiogroup');fbStars.setAttribute('aria-label','Your rating');
  for(let i=1;i<=5;i++){const b=el('button','','★');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-label',i+' of 5 stars');
    b.onclick=()=>{fbRate=fbRate===i?0:i;paintStars()};b.onmouseenter=()=>paintStars(i);fbStars.append(b)}
  fbStars.onmouseleave=()=>paintStars();
  function paintStars(h){[...fbStars.children].forEach((b,j)=>{b.classList.toggle('on',j<(h||fbRate));b.setAttribute('aria-checked',j+1===fbRate)})}
  const fbText=el('textarea','fbtext');fbText.rows=4;fbText.maxLength=1500;fbText.placeholder='What do you like, what is missing, what went wrong?';
  const fbMail=el('input','fbmail');fbMail.type='email';fbMail.maxLength=120;fbMail.placeholder='Your email, only if you want a reply';
  const fbNote=el('p','fbnote','Sent to the developer with your Deskliner version. Nothing else from your PC is sent.');
  const fbSend=el('button','primary','Send');fbSend.type='button';const fbCancel=el('button','','Cancel');fbCancel.type='button';
  const fbBtns=el('div','n-btns');fbBtns.append(fbSend,fbCancel);
  const fbLbl=t=>{const l=el('span','fblbl',t);return l};
  fbForm.append(fbLbl('Your rating (optional)'),fbStars,fbLbl('Message'),fbText,fbLbl('Email (optional)'),fbMail,fbNote,fbBtns);
  const fbDesc=()=>fbRow.querySelector('.r-txt span');
  function fbOpen(v){fbForm.hidden=!v;fbBtn.hidden=!!v;if(v){fbDesc().textContent='Tell the developer what you like, what is missing or what went wrong.';fbForm.classList.remove('swap');void fbForm.offsetWidth;fbForm.classList.add('swap');setTimeout(()=>fbText.focus(),60)}}
  const fbClear=()=>{if(fbNote.classList.contains('err')){fbNote.classList.remove('err');fbNote.textContent='Sent to the developer with your Deskliner version. Nothing else from your PC is sent.'}};fbText.oninput=fbClear;fbStars.addEventListener('click',fbClear);
  fbBtn.onclick=()=>fbOpen(true);fbCancel.onclick=()=>fbOpen(false);
  fbSend.onclick=()=>{const text=fbText.value.trim();
    if(!text&&!fbRate){fbNote.textContent='Write a message or pick a rating first.';fbNote.classList.add('err');return}
    fbSend.disabled=true;fbSend.textContent='Sending…';fbNote.classList.remove('err');
    HA.feedback({rating:fbRate,text,contact:fbMail.value}).then(r=>{fbSend.disabled=false;fbSend.textContent='Send';
      if(r&&r.st==='ok'){fbText.value='';fbMail.value='';fbRate=0;paintStars();fbOpen(false);fbDesc().textContent='Thank you. Your message was sent to the developer.';fbNote.textContent='Sent to the developer with your Deskliner version. Nothing else from your PC is sent.';return}
      fbNote.classList.add('err');
      fbNote.textContent=r&&r.st==='offline'?'Could not send. Check your internet connection and try again. Your text is kept.':r&&r.st==='limit'?'You have sent five messages today. Try again tomorrow. Your text is kept.':'The server could not take the message right now. Try again later. Your text is kept.'})
    .catch(()=>{fbSend.disabled=false;fbSend.textContent='Send';fbNote.classList.add('err');fbNote.textContent='Could not send. Try again later. Your text is kept.'})};
  const groups=[
    grp('Look',[row('Time of day','Auto follows the clock on your PC.',seg,'col'),row('Weather','Auto picks real-looking weather for every airport.',wxSeg,'col'),skyRow,
      row('Big clock','Show the clock and flight info on your desktop. Off keeps only the bar.',clkSw),
      row('Christmas mode','Snow, a white landscape, festive lights and a visitor in the sky.',xsw)]),
    grp('Aircraft',[row('Aircraft','Pick the type you fly. All types follow the same flight plan for now.',acs0,'col'),
      row('Livery','New airlines unlock as you log flights. Or make your own.',liv0,'col'),ownEd]),
    grp('Graphics',[row('Scenery','Airport buildings, hills and trees.',sw('b-scn','Scenery')),
      row('High quality','Soft light, glow and reflections. Turn off on a slower PC.',sw('b-hq','High quality')),
      row('Ultra graphics',MIN?'Needs Full sky on.':'Detailed aircraft, bloom, sun rays, wet runways in rain and film colour, drawn on your graphics card. Uses more power.',ultraSw)]),
    grp('Sound',[row('Sound','Chimes and cockpit callouts.',sw('b-sound','Sound')),
      row("Captain's announcements",'The captain speaks at boarding, cruise and descent. Needs Sound on.',paSw),
      row('Cabin sound','Soft engine and cabin noise while you focus.',cabCtl)]),
    grp('Flying',[row('Land it yourself','Fly every landing by hand from 1,000 ft.',sw('b-man','Land it yourself')),
      row('Simmer mode','Adds a Cockpit tab with procedures, ATC and flight data.',sw('b-sim','Simmer mode'))]),
    HA.host?grp('Desktop',[row('Fly over my windows','Off: Deskliner is your desktop background and open windows cover it. On: the aircraft stays visible on top of everything you open.',onTopSw),
      fsRow,
      HA.notify?row('Notifications','A Windows notification when a flight lands or a break ends.',hsw('notify','Notifications')):null,
      HA.notify?row('Pause when I lock my PC','Holds the flight while you are away and resumes when you sign back in.',hsw('autoPause','Pause when I lock my PC')):null,
      scrRow,
      row('Start with Windows','Opens Deskliner when you sign in.',hsw('login','Start with Windows'))]):null,
    HA.license?grp('License',[licRow]):null].filter(Boolean);
  /* jump bar: one chip per group, so the long settings list never needs a long scroll */
  const jump=el('nav','sjump');jump.setAttribute('aria-label','Settings sections');
  groups.forEach(g=>{const n=g.querySelector('h3').textContent,c=el('button','',n);c.type='button';g.dataset.sec=n;
    c.onclick=()=>{g.style.scrollMarginTop=(jump.offsetHeight+4)+'px';g.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});g.classList.remove('flash');void g.offsetWidth;g.classList.add('flash')};jump.append(c)});
  /* Help has its own tab, so feedback, updates and the tour are one click away */
  const kb=(k,d)=>{const r=el('div','row kbrow'),t=el('div','r-txt');t.append(el('b','',d));r.append(t);const c=el('span','kbd');k.split('+').forEach((x,i)=>{if(i)c.append(el('i','','+'));c.append(el('kbd','',x))});r.append(c);return r};
  /* 1.6.5: Quit sits at the bottom of the menu, on every tab; a running flight asks first */
  const quitBtn=el('button','qbtn','Quit Deskliner');quitBtn.type='button';let quitArm=0;
  const quitTxt=el('span','q-txt','Deskliner '+(info.ver||''));
  const quitBar=HA.host?el('div','p-quit'):null;if(quitBar)quitBar.append(quitTxt,quitBtn);
  const doQuit=()=>{document.documentElement.classList.add('bye');setTimeout(()=>HA.host('quit',true),460)};
  const quitReset=()=>{quitArm=0;quitBtn.textContent='Quit Deskliner';quitBtn.classList.remove('armed');quitTxt.textContent='Deskliner '+(info.ver||'');quitTxt.classList.remove('warn')};
  quitBtn.onclick=()=>{
    if((sess||brk)&&!quitArm){quitArm=setTimeout(quitReset,5000);quitBtn.textContent='End flight and quit';quitBtn.classList.add('armed');
      quitTxt.textContent='Your flight is not saved.';quitTxt.classList.add('warn');return}
    clearTimeout(quitArm);doQuit()};
  const helpv=el('section','helpv');helpv.dataset.tab='help';
  helpv.append(grp('Get help',[row('Tour','A one minute walk through everything Deskliner can do.',tourBtn),fbRow,fbRow?fbForm:null,updRow]),
    grp('Shortcuts',[kb('Ctrl+Alt+D','Open or close the menu'),kb('Ctrl+Alt+S','Start a 25 minute flight from anywhere'),kb('Esc','Close the menu'),
      row('More options','Right-click the Deskliner icon next to the clock for quick flights and your screen choice.',null)]));
  if(quitBar){const pb=document.querySelector('#panel .p-body');(pb||helpv).after(quitBar)}
  body.append(helpv);
  set.replaceChildren(set.querySelector('summary'),keep,jump,...groups,el('p','s-foot','Deskliner '+(info.ver||'')+'. Press Ctrl+Alt+D to open this menu. All airlines are fictional.'));
  body.append(cock);
  $('b-sim').addEventListener('click',()=>setTimeout(()=>view(cur,true),0));

  /* ---- open and close ---- */
  let open=false,closeT=null;
  /* instant: opened or closed from the keyboard or tray, which should never animate */
  function setPanel(v,instant){
    open=!!v;clearTimeout(closeT);panel.classList.toggle('instant',!!instant);
    if(open){panel.hidden=false;void panel.offsetWidth;panel.classList.add('in');view(cur,true)}
    else{panel.classList.remove('in');if(instant)panel.hidden=true;else closeT=setTimeout(()=>{panel.hidden=true},180)}
    $('handle').setAttribute('aria-expanded',open);store.set('deskliner-panel',open?'1':'0');
    if(HA.panel)HA.panel(open||!$('intro').hidden);
  }
  $('handle').onclick=()=>setPanel(!open);$('p-close').onclick=()=>setPanel(false);
  {const q=document.querySelector('#intro .sub');if(q)q.textContent='Deskliner lives behind your windows. Open the menu with the Menu button on the bar or with Ctrl+Alt+D.'}
  /* first-run tour: a few short cards that cover every feature; it can be replayed from Settings */
  const TOUR=[
    ['Welcome to Deskliner','A living desktop background that flies your focus sessions. This short tour shows you what it can do. It takes about a minute.'],
    ['Start a focus flight','Pick your minutes on the bar at the bottom and press Start. The aircraft takes off when you begin and lands when your time is up. In a hurry? Press Ctrl+Alt+S anywhere for a 25 minute flight, or right-click the Deskliner icon next to the clock.'],
    ['Plan what you will do','Write your tasks in the checklist on the Flight tab before you depart and tick them off as you go. Finished tasks are saved with the flight in your logbook.'],
    ['Read the display','Top left shows the focus time you have left. The bar at the bottom shows your airline, route and progress, with Pause and End while you fly. The route map on the Flight tab shows where you are.'],
    ['Breaks that help','After each landing you get a short break before the next departure, with a small tip to rest your eyes or stretch.'],
    ['Build your career','Every flight counts. The Logbook tab shows your rank, badges, passport stamps, streak and a calendar of the hours you flew. Reach your daily goal for a small celebration.'],
    ['Make it yours','Under Settings you pick the aircraft, a livery or your own airline, the time of day and the weather. Turn on Ultra graphics for the most detailed look, and the captain\'s announcements and cabin sound for the full trip.'],
    ['Fly it yourself','Try Practice a landing on the Flight tab. Hold Pull up or Push down and follow the glide path to the runway. Simmer mode adds a Cockpit tab with procedures and ATC.'],
    ['Good to know','Deskliner sits behind your windows. Press Ctrl+Alt+D or the Menu button to open the menu, and Esc to close it. To quit, use Quit Deskliner at the bottom of the menu. You can replay this tour under Help.']];
  const intro=$('intro'),tN=el('span','t-n'),tSkip=el('button','quiet','Skip'),tH=el('h2'),tP=el('p','t-txt'),tDots=el('div','t-dots'),tBack=el('button','','Back'),tNext=el('button','primary','Next');
  [tSkip,tBack,tNext].forEach(b=>{b.type='button'});
  const tTop=el('div','t-top'),tBot=el('div','t-bot'),tBtns=el('div','t-btns');tTop.append(tN,tSkip);tBtns.append(tBack,tNext);tBot.append(tDots,tBtns);
  TOUR.forEach(()=>tDots.append(el('i')));intro.replaceChildren(tTop,tH,tP,tBot);
  let ti=0;
  function tour(i){ti=i;tx(tN,'Tour  '+(i+1)+' of '+TOUR.length);tH.textContent=TOUR[i][0];tP.textContent=TOUR[i][1];tBack.hidden=i===0;tNext.textContent=i===TOUR.length-1?'Start flying':'Next';
    [...tDots.children].forEach((d,j)=>d.classList.toggle('on',j===i));[tH,tP].forEach(e=>{e.classList.remove('swap');void e.offsetWidth;e.classList.add('swap')})}
  function endTour(){intro.hidden=true;store.set('deskliner-intro','1');if(HA.panel)HA.panel(open)}
  function showTour(){intro.hidden=false;tour(0);if(HA.panel)HA.panel(true)}
  tSkip.onclick=endTour;tBack.onclick=()=>tour(Math.max(0,ti-1));tNext.onclick=()=>{if(ti>=TOUR.length-1)endTour();else tour(ti+1)};tour(0);
  HA.onCmd(c=>{
    /* PC locked or asleep: freeze the whole flight and the focus timer; resume where it left off */
    if(c==='lock'){if(autoPause&&(sess||brk)&&!paused){$('b-pause').click();autoHeld=paused}return}
    if(c==='unlock'){if(autoHeld&&paused)$('b-pause').click();autoHeld=false;return}
    if(String(c).startsWith('screen:')){setPanel(true);view('settings');moveTo(String(c).slice(7));return}if(c==='panel')setPanel(!open,true);else if(c==='panel-on')setPanel(true,true)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open)setPanel(false,true)});
  /* clicks pass through to the desktop except over the menu and the bar controls */
  let hit=false;
  document.addEventListener('mousemove',e=>{const h=!!(e.target&&e.target.closest&&e.target.closest('.hit'));if(h!==hit){hit=h;HA.hit(h)}});
  cur=store.get('deskliner-view')||'flight';panel.dataset.view=cur;
  setPanel(store.get('deskliner-panel')!=='0');

  /* ---- flight bar ---- */
  const chips=$('bar-chips');
  [15,25,45,60].forEach(m=>{const b=el('button','chip',String(m));b.type='button';b.dataset.v=m;b.title=m+' minute session';
    b.onclick=()=>{const s=$('s-time');if(s.disabled)return;s.value=s.value===String(m)?'0':String(m);s.dispatchEvent(new Event('change'))};chips.append(b)});
  $('bar-go').onclick=()=>{(sess?$('s-hold'):$('s-start')).click()};
  $('bar-end').onclick=()=>$('s-divert').click();
  /* Desktop: fade the scenery out so the wallpaper and desktop icons show through and can be clicked */
  $('bar-desk').onclick=()=>{const v=!root.classList.contains('peek');root.classList.toggle('peek',v);$('bar-desk').setAttribute('aria-pressed',v);if(HA.host)HA.host('peek',v)};

  /* ---- big display: digits only animate when a minute or hour digit changes ---- */
  const ht=$('h-time');let htS='';
  function digits(s){
    if(s===htS)return;const fresh=!htS||htS.length!==s.length;
    if(fresh){ht.replaceChildren(...[...s].map(ch=>el('span',ch===':'?'c':'',ch)))}
    else [...s].forEach((ch,i)=>{if(ch!==htS[i]){const sp=ht.children[i];sp.textContent=ch;if(i<s.length-2||state==='idle'||state==='free'){sp.classList.remove('tick');void sp.offsetWidth;sp.classList.add('tick')}}});
    htS=s;
  }
  const hero=$('hero');let state='';
  function setState(st){if(st===state)return;state=st;hero.dataset.state=st;$('bar').dataset.state=st;hero.classList.remove('swap');void hero.offsetWidth;hero.classList.add('swap');htS=''}

  /* ---- arrival card ---- */
  let logN=log.length,arrT=null,manS=false,prevBrk=!!brk,autoHeld=false,autoPause=!!(info.host&&info.host.autoPause!==false);
  const say=(t,m)=>{if(HA.notify)HA.notify(t,m)};
  function arrive(e){
    const A=$('arrive');tx('a-route',e.r.replace(' to ',' → ').replace(/ x(\d+)$/,' × $1'));
    tx('a-min',Math.max(1,Math.round(e.sec/60))+' min');tx('a-nm',e.nm+' nm');
    tx('a-land',e.land?e.land.grade+', '+Math.round(e.land.vs)+' fpm':'Autoland');
    tx('a-goal',$('l-gtxt').textContent);tx('a-streak','Streak '+$('l-streak').textContent);
    say('Flight completed','Landed: '+e.r.replace(' to ',' \u2192 ').replace(/ x(\d+)$/,' \u00d7 $1')+', '+Math.max(1,Math.round(e.sec/60))+' min of focus. Time for a short break.');
    A.hidden=false;A.classList.remove('in','out');void A.offsetWidth;A.classList.add('in');$('a-bar').style.width='0';
    setTimeout(()=>{$('a-bar').style.width=$('l-gbar').style.width||'0%'},500);
    clearTimeout(arrT);arrT=setTimeout(()=>{A.classList.add('out');arrT=setTimeout(()=>{A.hidden=true},260)},14000);
  }

  /* ---- refresh, about six times a second ---- */
  ovTick=function(){
    const now=new Date(),L=LIV[liv]||{},circ=$('s-to').value==='c'||(sess&&sess.circuit),hold=!!(sess&&(sess.hold||paused));
    const dep=sess?AP[sess.from]:AP[+$('s-from').value]||{},arr=circ?dep:sess?AP[sess.to]:AP[+$('s-to').value]||{};
    const m=/(\d+)\s*min/.exec($('s-eta').textContent),left=$('s-left').textContent,air=!/PARKED|PUSH|LINEUP|TKOF|ROLL|TAXI/.test(a.ph);
    const free=!sess&&!brk&&a.ph!=='PARKED';
    setState(sess?(hold?'hold':'run'):brk?'brk':free?'free':'idle');
    /* display */
    const date=now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
    if(sess||brk){tx('h-lbl',sess?(paused?'Paused':hold?'Paused, holding':'Focus time left'):paused?'Break, paused':'Break');tx('h-clock',hm(now));tx('h-date',date);digits(left)}
    else{tx('h-lbl',date);digits(hm(now))}
    $('h-side').hidden=!(sess||brk);
    const ph=$('t-phase').textContent;
    const sc=t=>String(t||'').charAt(0).toUpperCase()+String(t||'').slice(1).toLowerCase(),fly=()=>sc(ph)+' at '+$('t-alt').textContent.replace(/^FL\s*/i,'FL')+', '+$('t-spd').textContent.replace(/KT/i,'knots');
    tx('h-line',sess?(air?fly():sc(ph)):brk?'Flight completed':free?(air?fly():sc(ph)):'Ready for departure');
    tx('h-sub',free?(a.prac?(a.man?'Practice landing. You have the controls':'Practice landing. Get ready'):'Demo circuit, not logged'):sess?(sess.task?'Working on '+sess.task:optTextSafe(dep,arr,circ)):brk?'Stretch your legs. Next departure from '+(dep.n||dep.i||'the gate')+'.':optTextSafe(dep,arr,circ)+(m?', a '+m[1]+' minute flight':''));
    if(HA.license&&!lic.ok&&!(lic.days>0)&&!sess)tx('h-sub','Your trial has ended. Add your license key in Menu, Settings.');
    {const mn=!!(a.man||ctlIn()!==null);if(mn!==manS){manS=mn;if(HA.manual)HA.manual(mn)}}
    /* bar */
    tx('bar-flt',(typeof cs==='function'?cs():'')||L.name||'Deskliner');tx('bar-cs',(L.name?L.name+', ':'')+ACS[ac].name.toLowerCase()+(window.DL_REG?', '+window.DL_REG:''));
    $('bar-fin').style.background='linear-gradient(135deg,'+(L.tail2||'#2468b4')+','+(L.tail||'#143a6b')+')';
    tx('bar-dep',dep.i||'----');tx('bar-arr',circ?'Circuits':arr.i||'----');
    if(sess){const t0=new Date(now-sess.el*1000),t1=new Date(+now+Math.max(0,sess.dur-sess.el)*1000);tx('bar-dt','Off '+hm(t0));tx('bar-at',hold?'Holding':'On '+hm(t1))}
    else{tx('bar-dt',brk?'Departed':'Gate');tx('bar-at',brk?'Arrived':m?m[1]+' min':'')}
    const p=sess?clamp(sess.el/Math.max(1,sess.dur),0,1):brk?1:0;$('bar-prog').style.width=(p*100).toFixed(2)+'%';$('bar-pl').style.left=(p*100).toFixed(2)+'%';
    const go=$('bar-go');go.hidden=!!brk;tx(go,sess?(hold?'Resume':'Pause'):'Start');go.classList.toggle('primary',!sess);go.disabled=sess?$('s-hold').disabled:($('s-start').disabled||free);
    $('bar-end').hidden=!sess;chips.hidden=!!(sess||brk);
    chips.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===$('s-time').value;if(b.getAttribute('aria-pressed')!==String(on))b.setAttribute('aria-pressed',on)});
    timeUI();sky.disabled=!!sess;
    if(prevBrk&&!brk)say('Break is over',sess?'Your next flight is departing now.':'Ready for your next focus flight.');prevBrk=!!brk;
    if(log.length>logN){const e=log[log.length-1];if(e&&e.ok)arrive(e)}logN=log.length;
  };
  function optTextSafe(dep,arr,circ){return circ?(dep.n||dep.i||'')+', training circuits':(optText('s-from')||dep.i||'')+'  →  '+(optText('s-to')||arr.i||'')}
  /* hook into arrival and the refresh loop */
  const arrive0=arrive;
  arrive=function(e){lastFlight=e;const before=rankOf(hoursOf(log)-e.sec/3600),after=rankOf(hoursOf(log));arrive0(e);
    const A=$('arrive');let pr=A.querySelector('.a-promo');if(pr)pr.remove();
    if(after>before){pr=el('div','a-promo');pr.append(epaulette(after),el('span','','Promoted to '+RANKS[after].n));A.insertBefore(pr,A.querySelector('.a-goal'));announce('Congratulations, you have been promoted to '+RANKS[after].n+'.')}
    else{const to=(/to ([A-Z]{4})/.exec(e.r)||[])[1],ap=AP.find(x=>x.i===to);if(ap&&!e.r.includes('circuits'))announce('Welcome to '+ap.n+'. Time for a well deserved break.')}
    featLog()};
  const ovTick0=ovTick;let fN=-1;
  ovTick=function(){ovTick0();cabinTick();paTick();updGate();if(log.length!==fN){fN=log.length;featLog()}};
  featLog();
  /* ---- hooks for the ten additions ---- */
  {const fl=document.querySelector('#panel .panel[data-tab="flight"]');if(fl){fl.before(newsBox);fl.after(tdBox);tdBox.after(mapBox)}}
  {const lp=cardP;lp.after(cardB);cardB.after(cardH);cardB.setAttribute('data-tab',cardP.getAttribute('data-tab')||'log');cardH.setAttribute('data-tab',cardP.getAttribute('data-tab')||'log')}
  /* ---- 1.6.3: logbook backup, so flights, rank, badges and passport can move to a new PC ---- */
  if(HA.backup){
    const bk=el('section','fcard backup');const hd=el('div','p-head');hd.append(el('b','','Backup'),el('span','','Flights, rank, badges, passport'));
    const tx=el('p','bk-txt','Save your logbook to a file. On a new PC, or after reinstalling Windows, restore it and carry on where you left off.');
    const st=el('p','bk-st');const bt=el('div','bk-btns');
    const mk=(t,c,f)=>{const b=el('button',c,t);b.type='button';b.onclick=f;return b};
    const say=(t,bad)=>{st.textContent=t;st.classList.toggle('err',!!bad);st.classList.remove('warn');st.classList.remove('pop');void st.offsetWidth;st.classList.add('pop')};
    const normal=()=>bt.replaceChildren(mk('Save a backup','primary',save),mk('Restore a backup','',askLoad));
    async function save(){const r=await HA.backup('save').catch(()=>({st:'error'}));
      if(r.st==='ok')say('Saved as '+r.file+' in your Documents folder, unless you picked another place.');else if(r.st!=='cancel')say('Could not save the backup. Try another folder.',true)}
    function askLoad(){say('Restoring replaces the logbook on this PC with the one in the backup file.');st.classList.add('warn');
      bt.replaceChildren(mk('Choose backup file','primary',load),mk('Cancel','',()=>{say('');normal()}))}
    async function load(){const r=await HA.backup('load').catch(()=>({st:'error'}));
      if(r.st==='ok'){bt.replaceChildren();say('Logbook restored'+(r.saved?' from '+r.saved:'')+'. Deskliner reloads in a moment.')}
      else if(r.st==='cancel'){say('');normal()}
      else{say(r.st==='bad'?'That file is not a Deskliner backup. Choose a file that ends in .deskliner.':'Could not restore the backup. Try again.',true);normal()}}
    normal();bk.append(hd,tx,bt,st);bk.setAttribute('data-tab','log');
    const logs=document.querySelectorAll('#panel [data-tab="log"]');(logs[logs.length-1]||cardH).after(bk);
  }
  const arrive1=arrive;
  arrive=function(e){
    const done=todo.filter(t=>t.d);if(done.length){e.done=done.map(t=>t.t);todo=todo.filter(t=>!t.d);saveTodo();todoUI();try{saveLog()}catch(_){ }}
    const goal=+$('l-goal').value||60,tm=log.filter(x=>dayKey(x.ts)===dayKey(Date.now())).reduce((t,x)=>t+x.sec,0)/60,before=tm-e.sec/60;
    const badgesBefore=BADGES.filter(b=>b.t(log.filter(x=>x.ok&&x!==e))).length;
    arrive1(e);const A=$('arrive');A.querySelectorAll('.a-extra').forEach(x=>x.remove());
    const extra=[];if(e.done&&e.done.length)extra.push(e.done.length===1?'1 task done: '+e.done[0]:e.done.length+' tasks done');
    if(before<goal&&tm>=goal){extra.push('Daily goal reached');fireworks();setTimeout(()=>announce('Congratulations, you reached your daily focus goal.'),5200)}
    const newB=BADGES.filter(b=>b.t(log.filter(x=>x.ok))).length-badgesBefore;if(newB>0)extra.push(newB===1?'New badge earned':newB+' new badges earned');
    extra.forEach(t=>{const p=el('div','a-extra',t);A.insertBefore(p,A.querySelector('.a-goal'))});
    badgesUI();heatUI()};
  const ovTick1=ovTick;let mapT=0,heatN=-1;
  ovTick=function(){ovTick1();coachTick();tipTick();if(window.DL_barTips)window.DL_barTips();const n=Date.now();if(n-mapT>900&&open&&cur==='flight'){mapT=n;drawMap()}if(log.length!==heatN){heatN=log.length;badgesUI();heatUI()}};
  ['s-from','s-to'].forEach(id=>$(id).addEventListener('change',()=>{mapT=0}));
  todoUI();badgesUI();heatUI();
  /* =================== premium pointer details: light that follows the cursor, tilt, magnet, tooltips =================== */
  {
    const fine=!!(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches);
    const calm=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
    const GLOW='button:not(.sw):not(.ck):not(.x):not(#p-close),.badge,.stamp';
    const CARD='.scard,.fcard,#panel .panel,#bar';
    const TILT='.badge.on,.stamp,#bpass .bp-card';
    let raf=0,lastE=null,tiltEl=null,magEl=null;
    const tip=el('div','tipx');tip.setAttribute('role','tooltip');tip.hidden=true;document.body.append(tip);
    let tipEl=null,tipT=0,tipLast=0;
    function placeTip(t){const r=t.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;let x=r.left+r.width/2-tw/2,y=r.top-th-8;
      if(y<6)y=r.bottom+8;x=Math.max(6,Math.min(innerWidth-tw-6,x));tip.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)'}
    function showTip(t){tipEl=t;tip.textContent=t.dataset.tip;tip.hidden=false;placeTip(t);const quick=performance.now()-tipLast<600;tip.classList.toggle('quick',quick);tip.classList.remove('in');void tip.offsetWidth;tip.classList.add('in')}
    function hideTip(){clearTimeout(tipT);if(tipEl)tipLast=performance.now();tipEl=null;tip.hidden=true;tip.classList.remove('in')}
    document.addEventListener('pointerover',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');if(!t||t===tipEl)return;clearTimeout(tipT);
      if(performance.now()-tipLast<600||tipEl)showTip(t);else tipT=setTimeout(()=>showTip(t),320)});
    document.addEventListener('pointerout',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');if(t&&!(e.relatedTarget&&t.contains(e.relatedTarget)))hideTip()});
    function frame(){raf=0;const e=lastE;if(!e)return;const t=e.target;
      const g=t.closest&&t.closest(GLOW);if(g){const r=g.getBoundingClientRect();g.style.setProperty('--mx',(e.clientX-r.left)+'px');g.style.setProperty('--my',(e.clientY-r.top)+'px')}
      const c=t.closest&&t.closest(CARD);if(c){const r=c.getBoundingClientRect();c.style.setProperty('--cx',(e.clientX-r.left)+'px');c.style.setProperty('--cy',(e.clientY-r.top)+'px')}
      const k=calm()?null:t.closest&&t.closest(TILT);
      if(tiltEl&&tiltEl!==k){tiltEl.style.removeProperty('--rx');tiltEl.style.removeProperty('--ry');tiltEl=null}
      if(k){const r=k.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5,big=k.classList.contains('bp-card');
        k.style.setProperty('--rx',(-ny*(big?5:12)).toFixed(2)+'deg');k.style.setProperty('--ry',(nx*(big?7:14)).toFixed(2)+'deg');
        k.style.setProperty('--mx',((nx+.5)*100).toFixed(1)+'%');k.style.setProperty('--my',((ny+.5)*100).toFixed(1)+'%');tiltEl=k}
      const m=calm()?null:t.closest&&t.closest('#bar-go:not(:disabled)');
      if(magEl&&magEl!==m){magEl.style.removeProperty('--tx');magEl.style.removeProperty('--ty');magEl=null}
      if(m){const r=m.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),cl=v=>Math.max(-3,Math.min(3,v*.14));
        m.style.setProperty('--tx',cl(dx).toFixed(2)+'px');m.style.setProperty('--ty',cl(dy).toFixed(2)+'px');magEl=m}}
    if(fine){document.addEventListener('pointermove',e=>{lastE=e;if(!raf)raf=requestAnimationFrame(frame)},{passive:true});
      document.addEventListener('pointerleave',()=>{lastE=null;if(tiltEl){tiltEl.style.removeProperty('--rx');tiltEl.style.removeProperty('--ry');tiltEl=null}if(magEl){magEl.style.removeProperty('--tx');magEl.style.removeProperty('--ty');magEl=null}})}
    /* tooltips instead of the browser's own title bubbles */
    const toTip=root=>root.querySelectorAll('[title]').forEach(n=>{if(n.closest('#panel,.fcard,#bar')){n.dataset.tip=n.getAttribute('title');n.removeAttribute('title')}});
    new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.hasAttribute&&n.hasAttribute('title')&&n.closest('#panel,.fcard,#bar')){n.dataset.tip=n.getAttribute('title');n.removeAttribute('title')}toTip(n)}}))).observe(document.body,{childList:true,subtree:true});
    toTip(document);
    /* stamps say where and when */
    window.DL_stampTip=(s,ap,ts)=>{s.dataset.tip=(ap.n||ap.i)+', first landing '+new Date(ts).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})};
    /* airport codes in the bar show the city */
    let barLast='';window.DL_barTips=()=>{const d=sess?AP[sess.from]:AP[+$('s-from').value],circ=$('s-to').value==='c',r=sess?AP[sess.to]:circ?d:AP[+$('s-to').value];
      const key=(d&&d.i)+(r&&r.i);if(key===barLast)return;barLast=key;const dep=$('bar-dep'),arr=$('bar-arr');const nm=x=>x.n+(x.atc&&x.atc!==x.n?', '+x.atc:'');if(dep&&d)dep.dataset.tip=nm(d);if(arr&&r)arr.dataset.tip=nm(r)};
  }
  /* switches: a soft ring when switched on; the volume slider fills up to its value */
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button.sw');if(!b)return;requestAnimationFrame(()=>{if(b.getAttribute('aria-pressed')==='true'){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}})});
  document.addEventListener('animationend',e=>{if(e.animationName==='sw-pop')e.target.classList.remove('pop')});
  {const fill=r=>r.style.setProperty('--v',((+r.value-+r.min)/((+r.max-+r.min)||1)*100).toFixed(1)+'%');document.querySelectorAll('input.range').forEach(r=>{fill(r);r.addEventListener('input',()=>fill(r))})}
  if(HA.debug)window.__dl={get cost(){return cost},get slow(){return slow},get q(){return [BDPR,slow,fmin,fema]},setB,get paused(){return paused},step,draw,telemetry,barUI:()=>ovTick(),arrive,view,setPanel,showPass,regFor,get a(){return a},get ALT(){return ALT}};
})();

/* advance the flight by the real time that passed, in small steps, so it stays on schedule when frames are dropped */
function advance(ts){
  let rd=(ts-last)/1000||0;last=ts;if(rd<0||rd>120)rd=0;
  if(paused||!rd)return;
  const sp=sess?1:(+$('b-speed').value||1);
  if(rd<=.05){for(let i=0;i<sp;i++)step(rd)}
  else{const n=Math.min(7200,Math.ceil(rd*sp*30)),h=rd*sp/n;for(let i=0;i<n;i++)step(h)}
  tick(rd);
}
function frame(ts){
  advance(ts);
  const idle=a.ph==='PARKED'&&!a.gs.mode&&!pax.length,gap=OV?(idle&&!XMAS&&!deco&&!(fp&&fp.wx&&fp.wx[a.arrSide?'arr':'dep'].type==='rain')?250:(slow?33:14)):0;
  /* watch the real frame pacing: when frames keep arriving late, first render the scenery at a lower resolution, then halve the frame rate */
  if(OV){const d=ts-lastF;lastF=ts;if(d>0&&d<250){if(d<fmin)fmin=Math.max(4,d);if(!idle){fema+=(d-fema)*.05;if(fema>fmin*1.7+3){if(++lagN>90){lagN=0;fema=fmin;if(BDPR>1.01)setB(1);else slow=true}}else lagN=Math.max(0,lagN-1)}}}
  if(ts-lastDraw>=gap-4){lastDraw=ts;const t0=performance.now();draw();cost+=(performance.now()-t0-cost)*.08}
  if(ts-lastTel>=160){lastTel=ts;telemetry();if(OV)ovTick()}
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
/* a hidden browser tab gets no animation frames: keep the flight running once a second */
const bgTimer=setInterval(()=>{const t=performance.now();if(document.hidden||t-last>1500)advance(t)},1000);if(bgTimer&&bgTimer.unref)bgTimer.unref();
})();
