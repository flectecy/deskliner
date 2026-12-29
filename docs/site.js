/* point every Download link straight at the newest setup file */
fetch('https://api.github.com/repos/flectecy/deskliner/releases/latest').then(r=>r.ok?r.json():null).then(r=>{
  if(!r)return;const a=(r.assets||[]).find(x=>/^Deskliner-Setup-.*\.exe$/i.test(x.name));if(!a)return;
  document.querySelectorAll('a.dl').forEach(l=>l.href=a.browser_download_url);
  const m=document.getElementById('dlmeta');if(m)m.textContent='Version '+String(r.tag_name).replace(/^v/,'')+' for Windows, '+Math.round(a.size/1048576)+'\u00a0MB';const dv=document.getElementById('dlver');if(dv)dv.textContent=String(r.tag_name).replace(/^v/,'')+', '+Math.round(a.size/1048576)+'\u00a0MB';
  const d=new Date(r.published_at);
}).catch(()=>{});
/* the film: loads only when asked for, plays with sound in a dialog */
(function(){const o=document.getElementById('filmOpen'),d=document.getElementById('film'),v=document.getElementById('filmVid');if(!o||!d||!v||!d.showModal)return;
  o.onclick=()=>{d.showModal();window.__lenis&&window.__lenis.stop();try{v.currentTime=0}catch(_){ }v.play().catch(()=>{})};
  const shut=()=>{if(d.open)d.close()};document.getElementById('filmX').onclick=shut;
  d.addEventListener('click',e=>{if(e.target===d)shut()});
  d.addEventListener('close',()=>{v.pause();window.__lenis&&window.__lenis.start();o.focus({preventScroll:true})});
  v.addEventListener('ended',shut)})();
/* the hero is alive: a real minute of cruise from the app, looped. Only on a screen that wants motion and a connection that can take it */
(function(){const v=document.getElementById('heroVid');if(!v||matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData))return;
  const go=()=>{v.src='cruise.mp4?v=1';v.addEventListener('playing',()=>v.classList.add('on'),{once:true});
    new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?v.play().catch(()=>{}):v.pause())).observe(v)};
  document.readyState==='complete'?go():addEventListener('load',go)})();

/* land it yourself: start the live app only while it is on screen, and stop it when it scrolls away */
(function(){const box=document.getElementById('gameBox');if(!box)return;let q='tod=4',fr=null,vis=false;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function load(){if(calm||!vis)return;if(fr)fr.remove();fr=document.createElement('iframe');fr.title='Land Deskliner yourself, a small game';fr.loading='lazy';
    fr.src=(window.DSKROOT||'')+'live/land.html?v=2&'+q;fr.onload=()=>setTimeout(()=>fr&&fr.classList.add('on'),250);box.append(fr)}
  function stop(){if(fr){fr.remove();fr=null}}
  new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;vis?(!fr&&load()):stop()}),{threshold:.15}).observe(box);
  document.querySelectorAll('.skies button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.skies button').forEach(x=>x.setAttribute('aria-pressed',x===b));q=b.dataset.q;load()});
  if(calm){box.querySelector('.tag').textContent='Animation is off because your device asks for less motion.'}
})();

/* ---- the page is a flight ---- */
(function(){const t=document.querySelector('.top .trk');if(!t)return;let q=0;
  const up=()=>{q=0;const h=document.documentElement,p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);t.style.setProperty('--p',(Math.min(1,Math.max(0,p))*100).toFixed(2)+'%')};
  addEventListener('scroll',()=>{if(!q){q=1;requestAnimationFrame(up)}},{passive:true});up()})();
/* ---- departures board with split-flap letters; the routes are the app's own ---- */
(function(){const rows=document.getElementById('rows');if(!rows)return;
  const F=[['KS 214','BRUSSELS','24 MIN'],['KS 381','PARIS','42 MIN'],['KS 507','COPENHAGEN','59 MIN'],['KS 662','VIENNA','1H 22'],['KS 845','MADRID','1H 58']];
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 :';
  const W=[5,6,10,6,8];
  function cells(n){const d=document.createElement('span');d.className='fl';for(let i=0;i<n;i++)d.append(document.createElement('i'));return d}
  const R=F.map(()=>{const r=document.createElement('div');r.className='brow';W.forEach(n=>r.append(cells(n)));rows.append(r);return r});
  function setText(fl,txt,delay){const cs=[...fl.children],t=txt.toUpperCase().padEnd(cs.length).slice(0,cs.length);
    cs.forEach((c,i)=>{if(c.textContent===t[i])return;if(calm){c.textContent=t[i];return}
      let n=3+Math.floor(Math.random()*5);const step=()=>{c.classList.remove('flip');void c.offsetWidth;c.classList.add('flip');
        c.textContent=n>0?CH[Math.floor(Math.random()*CH.length)]:t[i];window.Cabin&&Cabin.click();if(n-->0)setTimeout(step,70)};setTimeout(step,delay+i*28)})}
  const hm=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  function show(sel){const now=Date.now();
    F.forEach((f,j)=>{const r=R[j],dep=new Date(now+(2+(j-sel)*7)*60000);r.classList.toggle('sel',j===sel);
      const st=j===sel?'BOARDING':(j<sel?'DEPARTED':'ON TIME');
      [hm(dep),f[0],f[1],f[2],st].forEach((v,k)=>setText(r.children[k],v,j*120))});document.dispatchEvent(new CustomEvent('dsk:sel',{detail:sel}))}
  const bs=[...document.querySelectorAll('.focuspick button')];
  bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));show(+b.dataset.i)});
  let started=false;new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting&&!started){started=true;show(1);o.disconnect()}}),{threshold:.3}).observe(rows);
})();

/* ---- shared: the five routes of the board ---- */
const DSK=[
  {fl:'KS 214',city:'Brussels',code:'BRU',lat:50.901,lon:4.484,focus:'24 MIN',words:'24 minute'},
  {fl:'KS 381',city:'Paris',code:'CDG',lat:49.0097,lon:2.5479,focus:'42 MIN',words:'42 minute'},
  {fl:'KS 507',city:'Copenhagen',code:'CPH',lat:55.618,lon:12.656,focus:'59 MIN',words:'59 minute'},
  {fl:'KS 662',city:'Vienna',code:'VIE',lat:48.110,lon:16.570,focus:'1H 22',words:'1 hour 22 minute'},
  {fl:'KS 845',city:'Madrid',code:'MAD',lat:40.472,lon:-3.561,focus:'1H 58',words:'1 hour 58 minute'}];
const CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PLANE_D='M1.6 12 6.4 10.7h4.3L7.9 3.4h2.3l5.5 7.3h4.1c1.6 0 2.7.6 2.7 1.3s-1.1 1.3-2.7 1.3h-4.1l-5.5 7.3H7.9l2.8-7.3H6.6l-2 2.5H3.2l.9-3.8z';
function toast(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.append(t)}
  t.textContent=msg;t.classList.add('on');clearTimeout(toast.k);toast.k=setTimeout(()=>t.classList.remove('on'),arguments[1]||4200)}

/* ---- navigation display: the compass turns to your route ---- */
(function(){const svg=document.getElementById('ndsvg');if(!svg)return;
  const NS='http://www.w3.org/2000/svg',el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
  const A=[52.3086,4.7639],rad=Math.PI/180,R=150,RANGES=[160,320,640,1280];
  const flat=(la,lo)=>({x:(lo-A[1])*Math.cos(A[0]*rad)*60,y:(la-A[0])*60});
  function gc(la,lo){const p1=A[0]*rad,p2=la*rad,dl=(lo-A[1])*rad;
    const d=2*Math.asin(Math.sqrt(Math.sin((p2-p1)/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2))*3440.065;
    const b=(Math.atan2(Math.sin(dl)*Math.cos(p2),Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl))/rad+360)%360;return{d,b}}
  const W='#eef2f7',G='#3ee06b',C='#29d3f0',Y='#ffd23c';
  el('circle',{r:R,fill:'none',stroke:W,'stroke-width':1.6,opacity:.9},svg);
  el('circle',{r:R/2,fill:'none',stroke:W,'stroke-width':1,opacity:.35,'stroke-dasharray':'3 5'},svg);
  const rot=el('g',{class:'rot'},svg);
  for(let a=0;a<360;a+=5){const big=a%10===0,s=Math.sin(a*rad),c=-Math.cos(a*rad),r2=R-(big?11:6);
    el('line',{x1:s*R,y1:c*R,x2:s*r2,y2:c*r2,stroke:W,'stroke-width':big?1.6:1},rot);
    if(a%30===0){const t=el('text',{transform:'rotate('+a+') translate(0 -'+(R-25)+')','text-anchor':'middle','dominant-baseline':'middle',fill:W,'font-size':a%90===0?17:14,'font-weight':600},rot);t.textContent=a/10}}
  const rte=el('line',{class:'rte',x1:0,y1:0,x2:0,y2:0,stroke:G,'stroke-width':2.6,'stroke-linecap':'round',pathLength:1},rot);
  const aps=DSK.map(d=>{const g=el('g',{class:'ap'},rot);
    el('path',{d:'M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6Z',fill:'none',stroke:C,'stroke-width':1.4},g);
    const lab=el('g',{class:'lab'},g);const t=el('text',{x:9,y:-7,fill:C,'font-size':13,'font-weight':600},lab);t.textContent=d.code;return{g,lab,t,v:flat(d.lat,d.lon),gc:gc(d.lat,d.lon)}});
  el('path',{d:'M0 -15V17M-15 0H15M-6 12H6',stroke:Y,'stroke-width':3.4,'stroke-linecap':'round',fill:'none'},svg);
  el('line',{x1:0,y1:-R+1,x2:0,y2:-R-16,stroke:Y,'stroke-width':3.2,'stroke-linecap':'round'},svg);
  const txt=(x,y,s,f,a)=>{const t=el('text',Object.assign({x,y,fill:f,'font-size':s,'font-weight':600},a||{}),svg);return t};
  const trk=txt(-174,-158,15,G),gs=txt(-174,-140,13,W);gs.textContent='GS 448  TAS 462';
  const dcode=txt(174,-158,16,W,{'text-anchor':'end'}),ddist=txt(174,-140,14,W,{'text-anchor':'end'});
  txt(-174,170,14,W).textContent='FROM EHAM';
  const rlab=txt(-R/2*.72,R/2*.72+4,12,C,{'text-anchor':'middle'});
  const rangeTxt=txt(174,170,13,C,{'text-anchor':'end'});
  let cur=null,first=true;
  function show(i){const ap=aps[i],d=DSK[i];
    let hd=(Math.atan2(ap.v.x,ap.v.y)/rad+360)%360;cur=cur===null?hd:cur+(((hd-cur)%360+540)%360-180);
    const range=RANGES.find(r=>ap.gc.d*1.18<=r)||1280,k=R/range;
    rot.style.transform='rotate('+(-cur)+'deg)';
    aps.forEach(a=>{a.g.style.transform='translate('+(a.v.x*k).toFixed(1)+'px,'+(-a.v.y*k).toFixed(1)+'px)';a.g.style.opacity=a.gc.d<=range*1.02&&(a===ap||a.gc.d>range*.12)?1:0;
      a.lab.style.transform='rotate('+cur+'deg)';a.t.setAttribute('fill',a===ap?W:C)});
    rte.classList.remove('draw');rte.setAttribute('x2',(ap.v.x*k).toFixed(1));rte.setAttribute('y2',(-ap.v.y*k).toFixed(1));
    if(first&&CALM){rte.style.strokeDashoffset=0}
    requestAnimationFrame(()=>requestAnimationFrame(()=>rte.classList.add('draw')));first=false;
    const tr=Math.round(ap.gc.b),dn=Math.round(ap.gc.d);
    trk.textContent='TRK '+String(tr).padStart(3,'0')+'°';dcode.textContent=d.code;ddist.textContent=dn+' NM';rlab.textContent=range/2;rangeTxt.textContent='RANGE '+range;
    const h=document.getElementById('rtitle'),p=document.getElementById('rtext');
    if(h)h.textContent=d.fl+' to '+d.city;
    if(p)p.textContent='A '+d.words+' focus flight. You work, the aircraft flies it, and it touches down in '+d.city+' when your time is up.';
    const ft={fnm:dn,ftrk:String(tr).padStart(3,'0'),ffoc:d.focus.toLowerCase()};for(const k in ft){const e=document.getElementById(k);if(e)e.textContent=ft[k]}}
  document.addEventListener('dsk:sel',e=>show(e.detail));show(1)})();

/* ---- boarding pass maker ---- */
(function(){const cv=document.getElementById('bp');if(!cv||!cv.getContext)return;const x=cv.getContext('2d');
  const nameI=document.getElementById('bpname'),taskI=document.getElementById('bptask'),sel=document.getElementById('bpfocus');
  const W=1200,H=520,X=870,D='"Bodoni Moda",Georgia,serif',B='Geist,"Segoe UI",sans-serif',INK='#1b2333',MUT='#6b7383',GOLD='#e7962a',P=new Path2D(PLANE_D);
  const hash=s=>[...s].reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,2166136261);
  const sp=v=>{if('letterSpacing' in x)x.letterSpacing=v};
  function rr(px,py,w,h,r){x.beginPath();x.roundRect?x.roundRect(px,py,w,h,r):x.rect(px,py,w,h)}
  function plane(px,py,s,col){x.save();x.translate(px,py);x.scale(s/24,s/24);x.translate(-12,-12);x.fillStyle=col;x.fill(P);x.restore()}
  function t(s,px,py,font,col,al,ls,mw){x.font=font;x.fillStyle=col;x.textAlign=al||'left';sp(ls||'0px');mw?x.fillText(s,px,py,mw):x.fillText(s,px,py);sp('0px')}
  function draw(){const j=+sel.value,f=DSK[j];
    const name=(nameI.value.trim()||'Pilot').toUpperCase(),task=taskI.value.trim()||'Deep work';
    const h=hash(name+'|'+task+'|'+j),seat=(1+h%28)+'ABCDEF'[(h>>>5)%6],gate='DEF'[(h>>>9)%3]+(1+(h>>>11)%9);
    const bt=new Date(Date.now()+5*60000),btime=String(bt.getHours()).padStart(2,'0')+':'+String(bt.getMinutes()).padStart(2,'0');
    x.clearRect(0,0,W,H);
    rr(0,0,W,H,34);x.fillStyle='#f6f1e7';x.fill();
    x.save();rr(0,0,W,H,34);x.clip();x.fillStyle='#ece4d3';x.fillRect(0,0,X,104);
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#131c30');g.addColorStop(1,'#0b1220');x.fillStyle=g;x.fillRect(X,0,W-X,H);x.restore();
    x.save();x.globalCompositeOperation='destination-out';[0,H].forEach(y=>{x.beginPath();x.arc(X,y,20,0,7);x.fill()});x.restore();
    x.save();x.setLineDash([10,9]);x.strokeStyle='rgba(247,191,98,.5)';x.lineWidth=3;x.beginPath();x.moveTo(X,30);x.lineTo(X,H-30);x.stroke();x.restore();
    plane(70,52,38,GOLD);t('DESKLINER',100,64,'400 32px '+D,INK,'left','4px');t('BOARDING PASS',X-48,62,'500 17px '+B,MUT,'right','4px');
    t('AMS',56,252,'400 132px '+D,INK);t('AMSTERDAM',60,288,'500 18px '+B,MUT,'left','3px');
    t(f.code,X-56,252,'400 132px '+D,INK,'right');t(f.city.toUpperCase(),X-60,288,'500 18px '+B,MUT,'right','3px');
    x.font='400 132px '+D;const l1=56+x.measureText('AMS').width+24,l2=X-56-x.measureText(f.code).width-24;x.save();x.setLineDash([3,9]);x.lineCap='round';x.strokeStyle='rgba(27,35,51,.35)';x.lineWidth=3;x.beginPath();x.moveTo(l1,205);x.lineTo(l2,205);x.stroke();x.restore();
    x.fillStyle='#f6f1e7';x.fillRect(X/2-34,180,68,50);plane(X/2,205,58,GOLD);
    [['PASSENGER',60,name,330],['FLIGHT',420,f.fl],['BOARDING',570,btime],['SEAT',730,seat]].forEach(([l,px,v,mw])=>{t(l,px,344,'500 15px '+B,MUT,'left','2.5px');t(v,px,382,'500 29px '+B,INK,'left','0px',mw)});
    t('TODAY I WILL',60,432,'500 15px '+B,MUT,'left','2.5px');t(task,60,478,'400 40px '+D,INK,'left','0px',X-120);
    const sx=X+42,dk='#f7bf62',dm='rgba(238,242,248,.72)';
    t('FOCUS FLIGHT',sx,78,'500 15px '+B,dm,'left','3px');t(f.focus,sx,160,'400 74px '+D,dk,'left','0px',W-sx-36);
    x.font='400 32px '+D;const aw=x.measureText('AMS').width;t('AMS',sx,222,'400 32px '+D,dk);plane(sx+aw+22,211,26,dk);t(f.code,sx+aw+44,222,'400 32px '+D,dk);
    t('GATE '+gate+'    SEAT '+seat,sx,264,'500 19px '+B,dk,'left','1.5px');
    let r=h||1;x.fillStyle=dk;for(let bx=sx;bx<W-42;){r=(Math.imul(r,1103515245)+12345)>>>0;const w=2*(1+(r>>>16)%3);if((r>>>9)&1)x.fillRect(bx,298,Math.min(w,W-42-bx),120);bx+=w+3}
    t('flectecy.github.io/deskliner',sx,468,'500 17px '+B,dm);
    cv.setAttribute('aria-label','Boarding pass for '+name+', flight '+f.fl+' from Amsterdam to '+f.city+', '+f.focus.toLowerCase()+' of focus, mission: '+task);
    if(!CALM){cv.classList.add('pop');clearTimeout(draw.k);draw.k=setTimeout(()=>cv.classList.remove('pop'),180)}}
  const save=document.getElementById('bpsave'),share=document.getElementById('bpshare');
  const blob=()=>new Promise(res=>cv.toBlob(res,'image/png'));
  save.onclick=async()=>{const b=await blob();const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='deskliner-boarding-pass.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('Saved. Your boarding pass is in your downloads.')};
  try{if(navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]})){share.hidden=false;
    share.onclick=async()=>{const b=await blob();try{await navigator.share({files:[new File([b],'deskliner-boarding-pass.png',{type:'image/png'})],title:'My Deskliner boarding pass',text:'Cleared for focus. https://flectecy.github.io/deskliner/'})}catch(e){}}}}catch(e){}
  [nameI,taskI].forEach(i=>i.addEventListener('input',draw));sel.addEventListener('change',draw);
  document.addEventListener('dsk:sel',e=>{sel.value=e.detail;draw()});
  draw();(document.fonts?Promise.all([document.fonts.load('400 40px "Bodoni Moda"'),document.fonts.load('500 18px Geist')]):Promise.resolve()).then(draw,draw)})();

/* ---- the flight: scrolling flies the film from gate to gate; on small screens and with less motion it is a normal clip or a still ---- */
(function(){const box=document.getElementById('flight');if(!box)return;const v=box.querySelector('video'),li=[...box.querySelectorAll('.legs li')],doc=box.querySelector('.docwin');
  const wide=matchMedia('(min-width: 60.0625rem) and (min-height: 34rem) and (prefers-reduced-motion: no-preference)');
  const MAP=[[0,0],[.16,2],[.42,7.2],[.72,11],[1,15.8]],LEG=[0,.16,.42,.72,1];let want=0,cur=0,raf=0,near=false,got=false,seen=false;
  const at=p=>{for(let i=1;i<MAP.length;i++)if(p<=MAP[i][0]){const a=MAP[i-1],b=MAP[i];return a[1]+(b[1]-a[1])*(p-a[0])/(b[0]-a[0])}return MAP[MAP.length-1][1]};
  const clamp=x=>Math.min(1,Math.max(0,x));
  /* the whole clip is fetched first: seeking a file that is still coming in stutters */
  async function get(){if(got)return;got=true;try{const r=await fetch('flight.mp4?v=1');if(!r.ok)throw 0;v.src=URL.createObjectURL(await r.blob())}catch(_){v.src='flight.mp4?v=1'}v.load();v.addEventListener('loadeddata',()=>{if(wide.matches){cur=at(want);v.currentTime=cur}else play()},{once:true})}
  function play(){if(!CALM&&!wide.matches&&seen&&v.src){v.loop=true;v.playbackRate=.8;v.play().catch(()=>{})}}
  function tick(){raf=0;const t=at(want);cur+=(t-cur)*.22;if(Math.abs(t-cur)<.012)cur=t;
    if(v.readyState>=2&&!v.seeking&&Math.abs(v.currentTime-cur)>.02)v.currentTime=cur;
    if(cur!==t||Math.abs(v.currentTime-cur)>.03)raf=requestAnimationFrame(tick)}
  function up(){if(!wide.matches||!near)return;const r=box.getBoundingClientRect(),p=clamp((72-r.top)/(r.height-(innerHeight-72)));want=p;
    let k=0;LEG.forEach((x,i)=>{if(i<4&&p>=x)k=i});
    li.forEach((l,i)=>{l.classList.toggle('on',i===k);l.style.setProperty('--w',clamp((p-LEG[i])/(LEG[i+1]-LEG[i])).toFixed(3))});
    const open=clamp((p-.44)/.05)*(1-clamp((p-.69)/.04)),write=clamp((p-.48)/.2);doc.style.setProperty('--o',open.toFixed(3));doc.style.setProperty('--write',write.toFixed(3));
    if(!raf)raf=requestAnimationFrame(tick)}
  function mode(){box.classList.toggle('scrub',wide.matches);if(wide.matches){v.pause();v.loop=false;up()}else{li.forEach(l=>{l.classList.remove('on');l.style.removeProperty('--w')});play()}window.ScrollTrigger&&ScrollTrigger.refresh()}
  new IntersectionObserver(es=>es.forEach(e=>{near=e.isIntersecting;if(near&&!CALM)get();up()}),{rootMargin:'120% 0px'}).observe(box);
  new IntersectionObserver(es=>es.forEach(e=>{seen=e.isIntersecting;if(wide.matches)return;seen?play():v.pause()}),{threshold:.2}).observe(v);
  addEventListener('scroll',up,{passive:true});addEventListener('resize',up);wide.addEventListener('change',mode);mode()})();

/* ---- one day of sky: five pictures of the same takeoff, blended by the hour ---- */
(function(){const sec=document.getElementById('sky'),r=document.getElementById('hour');if(!sec||!r)return;
  const im={};sec.querySelectorAll('.daysky img').forEach(i=>im[i.dataset.k]=i);
  const K=[[0,'night'],[4.4,'night'],[5.4,'dawn'],[6.6,'dawn'],[7.8,'day'],[15.2,'day'],[16.4,'gold'],[17.6,'gold'],[18.5,'dusk'],[19.6,'dusk'],[21,'night'],[24,'night']];
  const clock=document.getElementById('dayclock'),name=document.getElementById('dayname');let raf=0,touched=false;
  const word=h=>h<5?'Night, runway lights on':h<7?'Dawn, first departure':h<16?'Broad daylight':h<18?'Golden hour':h<20.4?'Dusk, landing lights on':'Night, runway lights on';
  function set(h){let i=1;while(i<K.length-1&&h>K[i][0])i++;const a=K[i-1],b=K[i],f=Math.min(1,Math.max(0,(h-a[0])/(b[0]-a[0])));
    for(const k in im){const on=k===a[1]||k===b[1];im[k].style.zIndex=k===b[1]?2:1;im[k].style.opacity=!on?0:k===b[1]&&a[1]!==b[1]?f.toFixed(3):1}
    const m=Math.round(h*60)%1440,t=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');clock.textContent=t;const w=word(h);if(name.textContent!==w)name.textContent=w;
    r.setAttribute('aria-valuetext',t+', '+w);r.style.setProperty('--v',(h/24*100).toFixed(2)+'%')}
  const d=new Date(),now=d.getHours()+d.getMinutes()/60;
  r.value=now;set(now);r.addEventListener('input',()=>{touched=true;cancelAnimationFrame(raf);set(+r.value)});
  /* the first time you see it, half a day passes and the sky stops at your own time */
  if(!CALM)new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();if(touched)return;const from=now-12,t0=performance.now();
    const step=t=>{if(touched)return;const u=Math.min(1,(t-t0)/2600),q=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,h=((from+12*q)%24+24)%24;r.value=u<1?h:now;set(u<1?h:now);if(u<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}),{threshold:.45}).observe(sec)})();

/* ---- the ranks, with the same hours as the app ---- */
(function(){const r=document.getElementById('perday'),ol=document.getElementById('ranks');if(!r||!ol)return;const out=document.getElementById('perdayout'),big=document.getElementById('capdate');
  const li=[...ol.children],fmt=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);const o={day:'numeric',month:'long'};if(d.getFullYear()!==new Date().getFullYear())o.year='numeric';return d.toLocaleDateString('en-GB',o)};
  function up(){const m=+r.value;out.textContent=m<60?m+' minutes':m===60?'1 hour':Math.floor(m/60)+' hour'+(m>=120?'s':'')+(m%60?' '+m%60+' minutes':'');r.setAttribute('aria-valuetext',out.textContent+' a day');r.style.setProperty('--v',((m-+r.min)/(+r.max-+r.min)*100).toFixed(1)+'%');
    li.forEach(l=>{const h=+l.dataset.h,d=Math.ceil(h*60/m);l.querySelector('time').textContent=h?fmt(d):'On day one';if(h===40)big.textContent=fmt(d)})}
  r.addEventListener('input',up);up()})();

/* ---- the passport: eleven stamps come down when you arrive, the other pages are yours to stamp ---- */
(function(){const ul=document.getElementById('passport');if(!ul)return;const bs=[...ul.querySelectorAll('.stamp')],note=document.getElementById('stampnote');
  const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'2-digit'})};
  const set=()=>bs.filter(b=>b.classList.contains('in')).length;
  function hit(b,n,own){b.querySelector('time').textContent=day(n);b.style.setProperty('--r',((Math.random()*16)-8).toFixed(1)+'deg');b.classList.remove('in');void b.offsetWidth;b.classList.add('in');b.setAttribute('aria-pressed','true');if(own&&window.Cabin)Cabin.thump()}
  const first=[0,1,4,5,6,9,12,13,14,8,17];
  const all=()=>first.forEach((k,i)=>CALM?hit(bs[k],3+i*4):setTimeout(()=>{if(!bs[k].classList.contains('in'))hit(bs[k],3+(first.length-i)*4)},250+i*140));
  if(CALM)all();else new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();all()}}),{threshold:.3}).observe(ul);
  bs.forEach(b=>b.onclick=()=>{hit(b,0,true);const n=set();note.textContent=n===22?'All 22. That is a full passport, Captain.':n+' of 22 stamped.'})})();

/* ---- the cabin windows: one sky and one wing behind the whole row; every shade can be dragged or tapped ---- */
(function(){const row=document.getElementById('windows');if(!row)return;const N=row.children.length;
  const hr=new Date().getHours();row.classList.add('t-'+(hr>=5&&hr<7?'dawn':hr>=7&&hr<16?'day':hr>=16&&hr<18?'gold':hr>=18&&hr<20?'dusk':'night'));
  /* the same clouds, at the same moment, in every window: that makes it one sky */
  const cl=Array.from({length:7},(_,i)=>{const big=i%3===0,w=big?34+Math.random()*14:14+Math.random()*12,dur=big?16+Math.random()*6:26+Math.random()*14;return'<i class="cloud" style="width:'+w+'%;top:'+(6+Math.random()*58)+'%;animation-duration:'+dur+'s;animation-delay:-'+(Math.random()*dur)+'s;opacity:'+(big?.95:.7)+'"></i>'}).join('');
  const MIN=.05,MAX=.97,all=[];
  [...row.children].forEach((win,i)=>{const pane=win.firstElementChild;pane.style.setProperty('--i',i);pane.querySelector('.clouds').innerHTML=CALM?'':cl;
    let s=CALM?MIN:MAX,raf=0,y0=null,s0=0,moved=false;
    const set=v=>{s=Math.min(MAX,Math.max(MIN,v));pane.style.setProperty('--s',s.toFixed(4));pane.setAttribute('aria-valuenow',Math.round(s*100));pane.setAttribute('aria-valuetext',s<=MIN+.01?'Shade open':s>=MAX-.01?'Shade closed':Math.round(s*100)+' percent closed')};
    const stop=()=>{cancelAnimationFrame(raf);raf=0};
    function glide(to,ms){stop();if(CALM){set(to);return}const from=s,t0=performance.now();const step=t=>{const u=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-u,3);set(from+(to-from)*e);raf=u<1?requestAnimationFrame(step):0};raf=requestAnimationFrame(step)}
    pane.addEventListener('pointerdown',e=>{if(e.button>0)return;stop();y0=e.clientY;s0=s;moved=false;try{pane.setPointerCapture(e.pointerId)}catch(_){}});
    pane.addEventListener('pointermove',e=>{if(y0===null)return;const dy=e.clientY-y0;if(Math.abs(dy)>3)moved=true;if(moved)set(s0+dy/pane.clientHeight)});
    const end=e=>{if(y0===null)return;y0=null;if(!moved&&e.type==='pointerup')glide(s>.5?MIN:MAX,520)};pane.addEventListener('pointerup',end);pane.addEventListener('pointercancel',end);
    pane.addEventListener('keydown',e=>{const m={ArrowUp:-.1,ArrowDown:.1,PageUp:-.3,PageDown:.3}[e.key];if(m!==undefined){e.preventDefault();stop();set(s+m)}else if(e.key==='Home'){e.preventDefault();glide(MIN,400)}else if(e.key==='End'){e.preventDefault();glide(MAX,400)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();glide(s>.5?MIN:MAX,520)}});
    set(s);all.push(()=>glide(MIN,900))});
  if(!CALM)new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();all.forEach((f,i)=>setTimeout(f,150+i*130))}}),{threshold:.35}).observe(row);
  const sign=document.getElementById('sign');sign.onclick=()=>{const on=sign.getAttribute('aria-pressed')!=='true';sign.setAttribute('aria-pressed',on);window.Cabin&&Cabin.ding();
    if(on){all.forEach((f,i)=>setTimeout(f,i*90));toast('Cabin crew, prepare for departure. Window shades up, please.')}else toast('Seat belt sign off. You are free to move about the cabin.')}})();

/* ---- Ctrl+Alt+S, the app's takeoff shortcut, works on this page too ---- */
(function(){const P=new Path2D(PLANE_D);let busy=false;
  function takeoff(){window.Cabin&&Cabin.whoosh();toast('Cleared for takeoff. In the app, Ctrl+Alt+S starts a focus flight from any window.');if(busy||CALM)return;busy=true;
    const c=document.createElement('canvas');c.className='fly';c.setAttribute('aria-hidden','true');document.body.append(c);
    const Wd=innerWidth,Hd=innerHeight,d=Math.min(2,devicePixelRatio||1);c.width=Wd*d;c.height=Hd*d;const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);
    const P0=[-80,Hd*.9],P1=[Wd*.55,Hd*.88],P2=[Wd+120,Hd*.04],T=3200,LIFE=1700,t0=performance.now(),tr=[],S=Math.max(3,Math.min(5,Wd/360));
    const bz=(t,i)=>(1-t)*(1-t)*P0[i]+2*(1-t)*t*P1[i]+t*t*P2[i],dz=(t,i)=>2*(1-t)*(P1[i]-P0[i])+2*t*(P2[i]-P1[i]);
    function f(now){const u=Math.min(1,(now-t0)/T),t=u*(.3+.7*u);x.clearRect(0,0,Wd,Hd);
      if(u<1){const px=bz(t,0),py=bz(t,1),an=Math.atan2(dz(t,1),dz(t,0)),ca=Math.cos(an),sa=Math.sin(an);
        if(t>.12)for(const k of[-1,1])tr.push({x:px-ca*10*S-sa*3.2*S*k,y:py-sa*10*S+ca*3.2*S*k,k,t:now});
        x.save();x.translate(px,py);x.rotate(an);x.scale(S,S);x.translate(-12,-12);x.shadowColor='rgba(244,171,60,.7)';x.shadowBlur=14;x.fillStyle='#ffd08a';x.fill(P);x.restore()}
      x.lineCap='round';for(const k of[-1,1]){const L=tr.filter(p=>p.k===k&&now-p.t<LIFE);for(let i=1;i<L.length;i++){const age=(now-L[i].t)/LIFE;
        x.strokeStyle='rgba(255,255,255,'+(.7*(1-age)).toFixed(3)+')';x.lineWidth=2+age*10;x.beginPath();x.moveTo(L[i-1].x,L[i-1].y);x.lineTo(L[i].x,L[i].y);x.stroke()}}
      if(u<1||tr.some(p=>now-p.t<LIFE))requestAnimationFrame(f);else{c.remove();busy=false}}
    requestAnimationFrame(f)}
  addEventListener('keydown',e=>{if(e.ctrlKey&&e.altKey&&(e.code==='KeyS'||String(e.key).toLowerCase()==='s')){e.preventDefault();takeoff()}});
  const b=document.getElementById('tryKeys');if(b)b.onclick=takeoff})();


/* ---- cabin sound: off until the visitor turns it on ---- */
window.Cabin=(function(){let ac=null,on=false,bus=null,hum=null,last=0,clickBuf=null;
  function ctx(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
    if(!ac){ac=new AC();bus=ac.createGain();bus.connect(ac.destination);
      clickBuf=ac.createBuffer(1,Math.floor(ac.sampleRate*.014),ac.sampleRate);const d=clickBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)}
    if(ac.state==='suspended')ac.resume();return ac}
  function noise(sec){const b=ac.createBuffer(1,Math.floor(ac.sampleRate*sec),ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
  function filt(type,f,q){const n=ac.createBiquadFilter();n.type=type;n.frequency.value=f;if(q)n.Q.value=q;return n}
  function start(){const src=ac.createBufferSource();src.buffer=noise(4);src.loop=true;const g=ac.createGain();g.gain.value=0;
    const low=filt('lowpass',330,.6),low2=filt('lowpass',330,.6),lg=ac.createGain();lg.gain.value=1;
    const air=filt('bandpass',2600,.7),ag=ac.createGain();ag.gain.value=.018;
    src.connect(low).connect(low2).connect(lg).connect(g);src.connect(air).connect(ag).connect(g);g.connect(bus);src.start();
    g.gain.linearRampToValueAtTime(.42,ac.currentTime+2);hum={src,g}}
  function stop(){if(!hum)return;const h=hum;hum=null;h.g.gain.cancelScheduledValues(ac.currentTime);h.g.gain.setValueAtTime(h.g.gain.value,ac.currentTime);h.g.gain.linearRampToValueAtTime(0,ac.currentTime+.7);setTimeout(()=>h.src.stop(),800)}
  return{get on(){return on},
    toggle(){if(!ctx())return false;on=!on;on?start():stop();return on},
    click(){if(!on||!ac)return;const t=ac.currentTime;if(t-last<.022)return;last=t;const s=ac.createBufferSource();s.buffer=clickBuf;s.playbackRate.value=.8+Math.random()*.5;
      const g=ac.createGain();g.gain.value=.09;s.connect(filt('highpass',1400)).connect(g).connect(bus);s.start()},
    ding(){if(!ctx())return;const t=ac.currentTime;[[1318.5,.2],[2637,.035],[3956,.012]].forEach(([f,v])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+2.4);o.connect(g).connect(bus);o.start(t);o.stop(t+2.5)})},
    thump(){if(!on||!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(bus);o.start(t);o.stop(t+.22)},
    whoosh(){if(!on||!ac)return;const t=ac.currentTime,s=ac.createBufferSource();s.buffer=noise(3.4);const bp=filt('bandpass',180,1.1);
      bp.frequency.setValueAtTime(180,t);bp.frequency.exponentialRampToValueAtTime(1500,t+3.2);const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.55,t+1.1);g.gain.linearRampToValueAtTime(0,t+3.3);
      s.connect(bp).connect(g).connect(bus);s.start(t)}}})();
(function(){const b=document.getElementById('snd');if(!b)return;b.onclick=()=>{const on=Cabin.toggle();b.setAttribute('aria-pressed',on);
  toast(on?'Cabin sound on. The departures board clicks, and Ctrl+Alt+S sounds like a takeoff.':'Cabin sound off.')}})();

/* ---- downloads say what happens next; Board this flight goes to the download ---- */
(function(){let cur=1;document.addEventListener('dsk:sel',e=>cur=e.detail);
  const bb=document.getElementById('boardBtn');if(bb)bb.addEventListener('click',()=>{const d=DSK[cur];setTimeout(()=>toast('Last call for '+d.fl+' to '+d.city+'. Download Deskliner to fly it.'),500)});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a.dl'))toast('Your download has started. If Windows warns you, click More info, then Run anyway.',8000)})})();


/* ---- logo: takes off once when the page opens, and again on every hover ---- */
(function(){const b=document.getElementById('brand');if(!b||CALM)return;let busy=false;
  const go=()=>{if(busy)return;busy=true;b.classList.remove('go');void b.offsetWidth;b.classList.add('go');setTimeout(()=>{b.classList.remove('go');busy=false},1300)};
  b.addEventListener('pointerenter',go);b.addEventListener('focus',go)})();

/* ---- on a phone: Deskliner is for Windows, so send the link to the PC instead ---- */
(function(){const ua=navigator.userAgent;
  const phone=/Android|iPhone|iPad|iPod|Mobile/i.test(ua)||(navigator.maxTouchPoints>1&&/Macintosh/.test(ua));if(!phone)return;
  document.documentElement.classList.add('phone');
  const url=location.origin+location.pathname;
  const hb=document.querySelector('.hero a.dl');if(hb)hb.textContent='Send to my PC';
  const db=document.querySelector('.depact a.dl');if(db&&db.lastChild&&db.lastChild.nodeType===3)db.lastChild.textContent='Send the link to my PC';
  const nb=document.querySelector('header nav a.dl');if(nb)nb.textContent='Get it';
  document.querySelectorAll('a.dl').forEach(a=>a.setAttribute('aria-label','Deskliner is for Windows. Send the download link to your PC'));
  document.addEventListener('click',async e=>{const a=e.target.closest&&e.target.closest('a.dl');if(!a)return;
    e.preventDefault();e.stopPropagation();
    if(navigator.share){try{await navigator.share({title:'Deskliner',text:'Deskliner turns your Windows desktop into a living sky for focus sessions. Open this on your PC to download it.',url});return}catch(err){if(err&&err.name==='AbortError')return}}
    try{await navigator.clipboard.writeText(url);toast('Deskliner runs on Windows. The link is copied, so open it on your PC to download.',7000)}
    catch(_){toast('Deskliner runs on Windows. Open '+url.replace(/^https?:\/\//,'')+' on your PC to download.',8000)}},true);
})();

/* how many pilots fly Deskliner, shown only once it is a real crowd */
fetch('https://deskliner-license.rubenmartinsfijen.workers.dev/stats').then(r=>r.ok?r.json():null).then(j=>{
  const n=j&&+j.pilots,el=document.getElementById('onboard');if(!el||!(n>=50))return;
  el.textContent=' '+n.toLocaleString('en-US')+' pilots on board so far.';el.hidden=false}).catch(()=>{});

