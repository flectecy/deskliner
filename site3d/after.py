import re
R='/home/claude/flectecy/deskliner/docs/'
ix=open(R+'classic.html').read()
def sec(id):
    i=ix.index('<section id="%s"'%id); j=ix.index('</section>',i)+10; return ix[i:j]
foot=ix[ix.index('<footer'):ix.index('</footer>')+9]
after='\n'.join(sec(x) for x in ['departures','land','logbook','boarding','questions'])+'\n'+foot
after=re.sub(r'(src|srcset|href)="(?!https?:|#|\.\./|data:)([^"]+)"',r'\1="../\2"',after)
p=open(R+'3d/index.html').read()
# trust + photo button at the landing
a=p.index('<section data-at=".978,1"'); b=p.index('</section>',a)+10
p=p[:a]+'''<section data-cabin data-at=".36,.78" class="cabin"><div><h2>Try it from your seat.</h2><p class="lead">This is the real app. Type a task and take off.</p><form id="startform"><label class="visually-hidden" for="task">Your task</label><input id="task" type="text" maxlength="34" placeholder="Finish chapter 4" autocomplete="off" enterkeyhint="go"><button class="btn" type="submit">Start</button></form><p class="small" id="startnote" role="status">Sped up here. In the app a flight takes exactly your focus time.</p></div></section>
  <section data-at=".978,1" class="end"><div><h2>You&rsquo;ve landed.</h2><p class="lead">That is one task done. Free for everyone who installs it now.</p><p class="row"><a class="btn dl" href="https://github.com/flectecy/deskliner/releases/latest">Download for Windows</a><button type="button" class="quiet photo-open">Take a photo</button></p><ul class="trust"><li id="dlmeta">For Windows 10 and 11</li><li>No tracking and no ads</li><li>Windows may show a warning, because the maker is small. Click More info, then Run anyway.</li></ul></div></section>'''+p[b:]
p=p.replace('</main>','</main>\n<div id="laptop"></div>\n<div class="after" id="after">\n'+after+'\n</div>')
p=p.replace('<div class="tools">','<div class="tools"><button type="button" class="photo-open">Photo mode</button>')
p=p.replace('<li><button type="button" data-p=".735">','<li><button type="button" data-s=".61">Cabin</button></li><li><button type="button" data-p=".735">')
p=p.replace('<script type="module"','''<div id="photo" role="dialog" aria-label="Photo mode" hidden><div id="photopad" aria-hidden="true"></div><button type="button" class="quiet" id="photoX">Close</button>
<div class="pbar3"><div class="places" role="group" aria-label="Place"><button type="button" data-place="runway">Runway</button><button type="button" data-place="climb">Climb</button><button type="button" data-place="clouds">Above the clouds</button><button type="button" data-place="city">Over the city</button></div>
<label for="sky3">Sky<input type="range" id="sky3" min="0" max="100" step=".5" value="73.5"></label>
<div class="shots"><button type="button" class="btn" id="shotwide">Save wallpaper</button><button type="button" class="quiet" id="shottall">Save for phone</button></div><p id="photonote" role="status">Drag to look around, scroll to come closer.</p></div></div>
<script>window.DSKROOT='../'</script><script src="../site.js?v=22" defer></script>
<script type="module"''',1)
i=p.index("<script>fetch('https://api.github.com"); j=p.index('</script>',i)+9; p=p[:i]+p[j:]
p=p.replace('<link rel="stylesheet" href="flight.css?v=1">','<link rel="stylesheet" href="after.css?v=1"><link rel="stylesheet" href="flight.css?v=5">').replace('app.js?v=4','app.js?v=5')
open(R+'3d/index.html','w').write(p)
js=open(R+'site.js').read(); js=js.replace("fr.src='live/","fr.src=(window.DSKROOT||'')+'live/"); open(R+'site.js','w').write(js)
# style.css, only inside .after
css=re.sub(r'/\*.*?\*/','',open(R+'style.css').read(),flags=re.S)
def blocks(t):
    i=0;out=[]
    while i<len(t):
        m=re.compile(r'\s*([^{};]+?)\s*([{;])').match(t,i)
        if not m: break
        i=m.end()
        if m[2]==';': out.append((m[1],None)); continue
        d=1;k=i
        while d: d+={'{':1,'}':-1}.get(t[k],0); k+=1
        out.append((m[1],t[i:k-1])); i=k
    return out
def scope(t):
    o=''
    for sel,body in blocks(t):
        if body is None: continue
        if sel.startswith(('@media','@supports','@container')): o+=sel+'{'+scope(body)+'}\n'
        elif sel.startswith('@'): o+=sel+'{'+body+'}\n'
        else:
            q=[x.strip() for x in re.split(r',(?![^()]*\))',sel)]; n=[]
            for x in q:
                if re.match(r'(\.pin|\.gs|\.top|\.skip|html|:root|\.film|\.hero|\.shot|\.brand)\b',x) or x.startswith('.scrub'): continue
                n.append(('.after' if x=='body' else x if x.startswith(('.toast','canvas.fly')) else '.after '+x))
            if n: o+=','.join(n)+'{'+body.strip()+'}\n'
    return o
open(R+'3d/after.css','w').write('/* made from ../style.css by site3d/after.py */\n'+re.sub(r'url\((["\']?)(?!data:|https?:|\.\./|#)',r'url(\1../',scope(css)))
c=open(R+'3d/flight.css').read()
c=c.replace('.gl main { height: 1500vh; }','.gl main { height: 1900vh; }')
for a in ['.btn {','.lead {','.row {','.quiet {']: pass
c+='''
/* the page after the landing floats over the same world */
.after { position: relative; z-index: 10; background: linear-gradient(rgb(5 9 18 / 0), rgb(5 9 18 / .84) 34vh, rgb(5 9 18 / .9)); padding-top: 30vh; } .after h2 { font-variation-settings: "opsz" 40; }
.gl .after { z-index: 30; } header { transition: background .3s; } .gl header { z-index: 35; } header.solid { background: rgb(5 9 18 / .82); }
.tools button { min-height: 44px; background: none; border: 0; padding: 0; color: var(--color-ink); cursor: pointer; font-size: var(--text-sm); } .tools button:hover { text-decoration: underline; text-underline-offset: .3em; text-decoration-thickness: 1px; }
.trust { list-style: none; margin: 26px 0 0; padding: 0; display: grid; gap: 6px; max-width: 46ch; font-size: var(--text-sm); color: var(--color-ink); }
#startform { display: flex; gap: 10px; margin-top: 26px; max-width: 400px; } #startform input { flex: 1; min-width: 0; min-height: 48px; padding: 0 20px; border: 1px solid rgb(235 240 250 / .5); border-radius: 99px; background: rgb(8 14 30 / .6); color: var(--color-ink); } #startform input::placeholder { color: var(--color-ink-2); } .gl section.on input { pointer-events: auto; }
main .cabin h2 { max-width: 7ch; font-size: clamp(2.25rem, 3.9vw, 4.25rem); } .cabin .lead { max-width: 23ch; } .cabin .small { max-width: 32ch; } .cabin #startform { max-width: 22vw; min-width: 250px; } .flat .cabin { display: none; }
#laptop { display: none; } .gl #laptop { display: block; position: fixed; left: 0; top: 0; width: 1280px; height: 800px; z-index: 6; transform-origin: 0 0; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .35s, visibility 0s .35s; } #laptop.on { opacity: 1 !important; visibility: visible !important; transition: opacity .35s !important; } #laptop iframe { width: 1280px; height: 800px; border: 0; border-radius: 10px; display: block; } @media (pointer: fine) { #laptop.on { pointer-events: auto !important; } }
#photo { position: fixed; inset: 0; z-index: 60; } #photopad { position: absolute; inset: 0; cursor: grab; touch-action: none; } #photopad:active { cursor: grabbing; } #photoX { position: absolute; top: 24px; right: 40px; text-shadow: 0 1px 12px rgb(5 9 18 / .7); }
.photo header, .photo #plan, .photo .after { visibility: hidden; } .photo body { overflow: hidden; }
.pbar3 { position: absolute; inset: auto 0 0; padding: 90px 40px 30px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 14px 34px; background: linear-gradient(transparent, rgb(5 9 18 / .74)); pointer-events: none; } .pbar3 > * { pointer-events: auto; } .places { display: flex; flex-wrap: wrap; gap: 4px 20px; } .places button { min-height: 44px; padding: 0; border: 0; background: none; color: var(--color-ink-2); cursor: pointer; font-size: var(--text-sm); } .places button[aria-pressed=true] { color: var(--color-ink); font-weight: 600; text-decoration: underline; text-decoration-color: var(--color-accent); text-decoration-thickness: 2px; text-underline-offset: .5em; } .places button:hover { color: var(--color-ink); }
.pbar3 label { display: flex; align-items: center; gap: 14px; font-size: var(--text-sm); } #sky3 { width: 220px; height: 44px; accent-color: var(--color-accent); } .shots { display: flex; align-items: center; gap: 22px; } .pbar3 .quiet { font-size: var(--text-sm); } #photonote { width: 100%; text-align: center; font-size: var(--text-sm); color: var(--color-ink-2); min-height: 1.5em; }
.flat .photo-open { display: none; } .flat .after { padding-top: 0; }
@media (max-width: 52rem), (max-aspect-ratio: 1/1) { .tools .photo-open { display: none; } #photoX { top: 14px; right: 18px; } .pbar3 { padding: 70px 18px 18px; gap: 8px 20px; } .cabin #startform { max-width: none; } .cabin .lead, .cabin .small { max-width: none; } main .cabin h2 { max-width: none; } .trust { margin-top: 16px; } #plan ol li { left: auto !important; } }
'''
open(R+'3d/flight.css','w').write(c)
