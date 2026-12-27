/* motion: GSAP + ScrollTrigger + Lenis ; without them the page simply scrolls */
(()=>{const h=document.getElementById('start'),sh=h&&h.querySelector('.shot'),inn=h&&h.querySelector('.container'),R=document.documentElement;
if(!sh||!window.gsap||!window.ScrollTrigger)return;window.__dlMotion=1;gsap.registerPlugin(ScrollTrigger);
const WIDE='(min-width: 60.0625rem) and (prefers-reduced-motion: no-preference)';
if(window.Lenis&&matchMedia('(hover: hover) and (pointer: fine)').matches){const lenis=new Lenis({autoRaf:false,anchors:true});window.__lenis=lenis;lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const mm=gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.timeline({defaults:{ease:'expo.out'}})
  .from('.hero .shot',{y:90,autoAlpha:0,duration:1.5,clearProps:'all'},.1)});
mm.add(WIDE,()=>{R.classList.add('pin','gs');const M={},h1=h.querySelector('h1'),fb=h.querySelector('.flapboard'),fbh=fb.querySelector('.fbh'),fbp=fb.querySelector('.fbp'),dep=document.getElementById('departures'),brd=dep&&dep.querySelector('.board');
  /* the headline flips over letter by letter into split-flap tiles, the tiles rattle into the first departure, then the little board docks into the real one */
  const N=15,pad=s=>(s+' '.repeat(N)).slice(0,N),SRC=['FLY THROUGH','YOUR TO-DO LIST'].map(pad),DST=['KS 381  PARIS','42 MIN BOARDING'].map(pad),CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const words=[...h1.querySelectorAll('.w > span')];words.forEach(s=>{s.dataset.t=s.innerHTML;s.innerHTML=[...s.textContent].map(c=>'<span class="ch">'+c+'</span>').join('')});const chars=h1.querySelectorAll('.ch');
  const tiles=[];fb.querySelectorAll('.fr').forEach((row,r)=>{for(let c=0;c<N;c++){const el=document.createElement('i');row.append(el);tiles.push({el,s:SRC[r][c],d:DST[r][c],o:c*.032+r*.09,k:r*N+c,cur:null})}});const tileEls=tiles.map(t=>t.el);
  const set=(t,ch)=>{if(ch===t.cur)return;t.cur=ch;t.el.textContent=ch===' '?'':ch;t.el.className=t.el.className==='fa'?'fb':'fa'};
  const paint=p=>{const u=(p-.52)/.32;for(const t of tiles){const l=(u-t.o)/.42;set(t,l<=0?t.s:l>=1?t.d:CH[(Math.imul(t.k+1,2654435761)+Math.floor(l*7)*97>>>0)%36])}};
  tiles.forEach(t=>{t.cur=t.s;t.el.textContent=t.s===' '?'':t.s});
  const off=el=>{let x=0,y=0;while(el){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return{x,y}};
  const m=()=>{const a=h1.getBoundingClientRect(),b=inn.getBoundingClientRect(),bw=fb.offsetWidth||1,bh=fb.offsetHeight||1;
    M.bx=(a.left+a.width/2)-(b.left+b.width/2);M.by=(a.top+a.height/2)-(b.top+b.height/2);M.bs=Math.min(1,a.width/bw);
    if(brd){const bo=off(brd),S=off(dep).y-innerHeight*.25,cx=b.left+b.width/2,cy=72+(innerHeight-72)/2;M.ds=brd.offsetWidth/bw;M.dx=(bo.x+brd.offsetWidth/2)-cx;M.dy=(bo.y-S+bh*M.ds/2)-cy}};
  m();ScrollTrigger.addEventListener('refreshInit',m);
  gsap.timeline({defaults:{ease:'power2.inOut'},onUpdate(){paint(this.progress())},scrollTrigger:{trigger:h,start:'top top+=72',end:()=>'+='+Math.round(innerHeight*1.5),scrub:1,invalidateOnRefresh:true}})
    .addLabel('clear',0).addLabel('set',.16).addLabel('move',.34).addLabel('flip',.52).addLabel('hold',.88)
    .fromTo(sh,{scale:1,y:0,autoAlpha:1},{scale:.96,y:120,autoAlpha:0,transformOrigin:'50% 0%',duration:.2,ease:'power2.in',immediateRender:false},'clear')
    .to('.hero .lead, .hero .acts',{y:-12,autoAlpha:0,duration:.14},'clear')
    .fromTo(fb,{autoAlpha:0,x:()=>M.bx,y:()=>M.by,scale:()=>M.bs},{autoAlpha:1,duration:.06,ease:'none'},'set')
    .to(chars,{rotationX:90,autoAlpha:0,transformOrigin:'50% 55%',duration:.05,stagger:.005,ease:'power1.in'},'set')
    .fromTo(tileEls,{rotationX:-90,autoAlpha:0},{rotationX:0,autoAlpha:1,transformOrigin:'50% 50%',duration:.05,stagger:.004,ease:'power1.out'},'set+=.03')
    .fromTo(fbp,{autoAlpha:0},{autoAlpha:1,duration:.1,ease:'none'},'move-=.04')
    .to(fb,{x:0,y:0,scale:1,duration:.2,ease:'expo.out'},'move')
    .fromTo(fbh,{autoAlpha:0,y:6},{autoAlpha:1,y:0,duration:.1,ease:'power2.out'},'flip-=.04')
    .to({},{duration:.12},'hold');
  if(brd&&dep.querySelectorAll('#rows .brow').length>1){
    /* the landing: the little board becomes the real one. Its panel stretches to the board, its 30 tiles fly into the 30 cells of the gold row
       (KS 381 to Flight, PARIS to Destination, 42 MIN to Focus, BOARDING to Status), the other flights flip in around it, then the real board takes over */
    const rows=[...dep.querySelectorAll('#rows .brow')],selR=rows[1],MAP=[];
    for(let c=0;c<6;c++)MAP.push([1,c]);MAP.push([2,8],[2,9]);for(let c=0;c<5;c++)MAP.push([2,c]);MAP.push([2,5],[2,6]);
    for(let c=0;c<6;c++)MAP.push([3,c]);MAP.push([2,7]);for(let c=0;c<8;c++)MAP.push([4,c]);
    const cellOf=k=>selR.children[MAP[k][0]].children[MAP[k][1]],selMain=MAP.map((_,k)=>cellOf(k)),selTime=[...selR.children[0].children];
    const others=rows.filter(r=>r!==selR).flatMap(r=>[...r.querySelectorAll('.fl i')]),labels=[...brd.querySelectorAll('.brow.head span'),brd.querySelector('.bh')];
    /* targets are measured right after ScrollTrigger has placed its start and end, with the same ruler: where each cell will be on screen at the end */
    const D={};let ST=null;const md=()=>{if(!ST)return;const S=ST.end,dr=dep.getBoundingClientRect(),sc=(dr.width/dep.offsetWidth)||1,dTop=dr.top+scrollY,dcx=dr.left+dr.width/2;
      const docY=el=>{let y=0;while(el){y+=el.offsetTop;el=el.offsetParent}return y};
      const pos=el=>{const r=el.getBoundingClientRect();return{x:dcx+(r.left+r.width/2-dcx)/sc,y:docY(el)+el.offsetHeight/2-S}};
      const b=inn.getBoundingClientRect(),fw=fb.offsetWidth,fh=fb.offsetHeight,fx=b.left+b.width/2-fw/2,fy=72+(innerHeight-72)/2-fh/2;
      const inFb=el=>{let x=0,y=0;while(el&&el!==fb){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return{x,y}};
      tiles.forEach((t,k)=>{const c=cellOf(k),p=pos(c),o=inFb(t.el);t.dx=p.x-(fx+o.x+t.el.offsetWidth/2);t.dy=p.y-(fy+o.y+t.el.offsetHeight/2);t.sx=c.offsetWidth/t.el.offsetWidth;t.sy=c.offsetHeight/t.el.offsetHeight});
      const p=pos(brd);D.px=p.x-(fx+fw/2);D.py=p.y-(fy+fh/2);D.sx=brd.offsetWidth/fw;D.sy=brd.offsetHeight/fh};
    const dt=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:dep,start:'top bottom',end:'top 25%',scrub:1,
        onRefresh:self=>{ST=self;md();self.animation.invalidate().progress(self.progress)},onLeave:()=>{selR.classList.remove('arrive');requestAnimationFrame(()=>selR.classList.add('arrive'))},onEnterBack:()=>selR.classList.remove('arrive')}})
      .set(brd,{autoAlpha:0},0)
      .fromTo(fbh,{rotationX:0},{rotationX:-90,transformOrigin:'50% 0%',duration:.14,immediateRender:false},.06)
      .fromTo(fbp,{x:0,y:0,scaleX:1,scaleY:1},{x:()=>D.px,y:()=>D.py,scaleX:()=>D.sx,scaleY:()=>D.sy,duration:.62,immediateRender:false},0)
      .fromTo(tileEls,{x:0,y:0,scaleX:1,scaleY:1},{x:i=>tiles[i].dx,y:i=>tiles[i].dy,scaleX:i=>tiles[i].sx,scaleY:i=>tiles[i].sy,duration:.52,stagger:.006,ease:'power3.inOut',immediateRender:false},.06)
      .set([...others,...labels,...selTime,...selMain],{autoAlpha:0},.66)
      .set(brd,{autoAlpha:1},.66).set(fbp,{display:'none'},.66)
      .fromTo(labels,{autoAlpha:0,y:4},{autoAlpha:1,y:0,duration:.1,immediateRender:false},.68)
      .fromTo([...selTime,...others],{rotationX:-90,autoAlpha:0},{rotationX:0,autoAlpha:1,duration:.06,stagger:.0016,ease:'power1.out',immediateRender:false},.7)
      .set(selMain,{autoAlpha:1},.97).set(tileEls,{autoAlpha:0},.97)
      .to({},{duration:.03},.97);
    ST=dt.scrollTrigger;md();dt.invalidate();
    /* the targets are where the cells sit when the scroll ends; while the page still travels, the board rides along with it (margin, since GSAP owns the transform) so the tiles land on moving cells */
    let lastDk=0;dt.eventCallback('onUpdate',()=>{const q=gsap.utils.clamp(0,1,(dt.progress()-.45)/.3),w=q*q*(3-2*q),dk=Math.round(((ST?ST.end:0)-scrollY)*w);if(dk!==lastDk){lastDk=dk;fb.style.marginTop=dk+'px'}});
    window.__dlDock=[brd,fbp,...others,...labels,...selTime,...selMain]}
  gsap.fromTo('#departures',{scale:.92},{scale:1,ease:'none',transformOrigin:'50% 0%',scrollTrigger:{trigger:'#departures',start:'top bottom',end:'top 55%',scrub:true}});
  return()=>{R.classList.remove('pin','gs');ScrollTrigger.removeEventListener('refreshInit',m);words.forEach(s=>{s.innerHTML=s.dataset.t});fb.querySelectorAll('.fr').forEach(r=>r.textContent='');fb.style.marginTop='';gsap.set([sh,h1,fb,fbh,fbp,...(window.__dlDock||[])],{clearProps:'all'})}})})();
