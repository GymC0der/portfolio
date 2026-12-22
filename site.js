const model=document.querySelector('#model'),scene=model.parentNode;
function box(x,y,z,w,h,d,front='',side='',top='',color='#e7e1d3',angle=0){
const obj=document.createElement('div');obj.className='box';obj.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) rotateX('+angle+'deg)';
function face(a,b,t,c,html=''){obj.insertAdjacentHTML('beforeend','<div class="face" style="width:'+a+'px;height:'+b+'px;left:'+(-a/2)+'px;top:'+(-b/2)+'px;transform:'+t+';background:'+c+'">'+html+'</div>')}
const shade=(n)=>'linear-gradient('+n+','+n+'),'+color;
face(w,h,'translateZ('+d/2+'px)', 'linear-gradient(120deg,#fff4,#73531517),'+color,front);
for(let i of [-1,1]){
face(d,h,'rotateY('+i*90+'deg) translateZ('+w/2+'px)',shade('#49371c44'),side)
face(w,d,'rotateX('+i*90+'deg) translateZ('+h/2+'px)',shade(i>0?'#fff6':'#271e1077'),i>0?top:'')}
face(w,h,'rotateY(180deg) translateZ('+d/2+'px)',color,side)
obj.dataset.base=obj.style.transform;model.append(obj)}
const vent='<div class="vent"></div>',pixels=['00110001100','00110001100','00110001100','00000000000','11000000011','01100000110','00111111100'].join('').split('').map(x=>'<b class="'+(+x?'lit':'')+'"></b>').join('');
box(-20,-31,-55,306,319,211,'',vent,vent);
box(-20,-31,52,312,325,8,'','','','#837969');
box(-20,-31,84,318,330,63,'<div class="crt"><div class="glass"><div class="smile">'+pixels+'</div></div></div><div class="badge">&gt;_</div><div class="slot"></div>', '<div class="vent" style="height:28px"></div>');
box(-20,142,-21,287,17,229,'','','','#736a5c')
box(-20,161,-21,304,24,246)
let keys='',letters=['1234567890-=','QWERTYUIOP[]','ASDFGHJKL;','ZXCVBNM,./',''];
for(let r=0;r<5;r++)for(let k=0;k<14;k++){
if(r===4&&k>2&&k<10)continue;
keys+='<div class="key" style="left:'+(9+k*24)+'px;top:'+(6+r*23)+'px;width:'+(r===4&&k===2?189:21)+'px;height:18px;'+(r===0&&!k||r===2&&k===13?'background:#f65a23':'')+'">'+(letters[r][k-1]||'')+'</div>'}
box(-38,151,211,351,23,127,'','',keys,'#cdc6b7',-7)
box(194,157,166,54,28,85,'','','<div style="height:34%;border-bottom:2px solid #8e8778;background:linear-gradient(90deg,transparent 49%,#958e7f 49% 51%,transparent 51%)"></div>','#eee9dc',-4)
const motion=matchMedia('(prefers-reduced-motion: reduce)'),links=[...document.querySelectorAll('nav a')],nav=document.querySelector('nav'),menu=document.getElementById('menu')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const chapters=[...document.querySelectorAll('.chapter')],glass=document.querySelector('.glass'),original=glass.innerHTML,ground=document.querySelector('.ground'),grid=document.querySelector('.grid'),progress=document.querySelector('#progress')
const graphics=['ABOUT','SKILLS','PROJECTS','CANTEEN','PAYROLL','EXPERIENCE','CONTACT']
chapters.slice(0,-1).forEach((el,i)=>el.insertAdjacentHTML('beforeend','<div aria-hidden="true" class="interlude"><b style="--size:'+Math.min(24,137/graphics[i].length)+'vw">'+graphics[i]+'</b></div>'))
let tracks=''
for(let n=0;n<12;n++)tracks+='<path d="M'+(98+n*7)+' 102 v-'+(24+n)+' l'+(15+n)+' -'+(15+n)+' V40"/><circle fill="#e88640" cx="'+(113+n*8)+'" cy="40" r="2"/>'
let pcb='<div class="board"><svg viewBox="0 0 274 280">'+[0,90,180,270].map(a=>'<g transform="rotate('+a+' 137 140)">'+tracks+'</g>').join('')+'</svg><div class="ram"></div><div class="ram" style="top:232px;left:63px"></div><div class="chip">&gt;_</div></div>'
box(-20,-31,50,274,280,5,pcb,'','','#2d3936')
const parts=[...model.children]
const icon=d=>'<svg viewBox="0 0 32 32"><path d="'+d+'"/></svg>'
const screens=[original,'<div class="prompt">&gt; whoami<br>Roshan Sinha<br>&gt; CSE · 2027_</div>',icon('M10 7 1 16l9 9m12-18 9 9-9 9M19 4l-6 24')+'My toolkit','<div class="wave">'+Array.from({length:40},(_,i)=>'<i style="height:'+(8+70*Math.abs(Math.cos(i*1.35)*Math.sin(i*.28)))+'px"></i>').join('')+'</div>Voice analysis',icon('M6 12h18v7a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8zM24 13h2a4 4 0 0 1 0 8h-2M3 30h25M10 9Q7 7 11 3M16 9q-3-3 1-7M21 9q-3-3 1-6')+'Order ready!',icon('M16 1 5 17l11 6 11-6zM5 20l11 11 11-11-11 6zM16 1v22M5 17l11-5 11 5')+'Payroll.sol','<div class="prompt">&gt; git log<br>2026 · App dev<br>2024 · Web dev</div>',icon('M2 6h28v21H2zM2 7l14 11L30 7M2 27l10-12m18 12-10-12')+'Say hello_']
const poses=[[-29,-14,0,1,0],[30,-10,4,1.01,0],[-64,-17,-6,.78,1],[18,-4,0,1.02,0],[-19,-21,-4,.96,0],[26,-8,6,1.04,0],[-26,-18,-2,.96,0],[12,-7,0,1.02,0]]
let anchors=[],mobile,land,stageW,stageH,base,center,maxScroll,scrollRange,queued=false,dx=0,dy=0,screen=-1
const clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t,ease=x=>x*x*(3-2*x)
function measure(){
mobile=matchMedia('(max-width:850px)').matches;land=mobile&&matchMedia('(max-height:520px) and (orientation:landscape)').matches
stageW=scene.clientWidth;stageH=scene.clientHeight
let bar=document.querySelector('header').offsetHeight,top=mobile&&!land?stageH+bar-20:bar
scrollRange=innerHeight-top;maxScroll=document.documentElement.scrollHeight-innerHeight
base=Math.min(1.42,(mobile?stageW*.91:Math.min(stageW*.46,690))/560,(stageH-(mobile?48:105))/545)
center=Math.min(stageW*.235,345)
anchors=chapters.map((el,i)=>{let start=el.getBoundingClientRect().top+scrollY-top;return {start:i===7?Math.min(start,maxScroll):start,end:start+Math.max(0,el.offsetHeight-scrollRange)}})
tick()
}
function render(){
queued=false
const y=Math.max(0,scrollY)
let i=0
while(i<7&&y>=anchors[i+1].start)i++
const j=Math.min(i+1,7),r=i===j?0:clamp((y-anchors[i].end)/Math.max(1,anchors[j].start-anchors[i].end))
const t=motion.matches?+(r>.5):ease(clamp((r-.09)/.82)),swing=Math.sin(Math.PI*t),active=t<.5?i:j
let [yaw,pitch,roll,size,open]=poses[i].map((a,k)=>mix(a,poses[j][k],t))
const side=n=>chapters[n].classList.contains('right')?-1:1
if(i===1)yaw-=swing*35
if(i===2)yaw-=swing*18
if(i===3)yaw+=swing*40
if(i===4)pitch-=swing*36
if(i===5)yaw+=swing*30
if(i===6)roll+=swing*12
const zoom=base*size*(1+swing*(mobile?-.12:.09))
let x=(mobile?0:center*mix(side(i),side(j),t))+zoom*(20-open*44-Math.sin(yaw*Math.PI/180)*55)
let shift=zoom*(-16+open*22-swing*14)
model.style.transform='translate3d('+x+'px,'+shift+'px,0) perspective(1700px) scale3d('+[zoom,zoom,zoom]+') rotateZ('+roll+'deg) rotateX('+(pitch+dy)+'deg) rotateY('+(yaw+dx)+'deg)'
let spread=open*170,drop=swing*42
const move=(k,a,b,c,extra='')=>parts[k].style.transform='translate3d('+a+'px,'+b+'px,'+c+'px) '+parts[k].dataset.base+extra
move(0,0,0,-spread*.79)
move(1,0,0,-spread*.79)
move(2,0,0,spread*.81)
move(3,0,open*15,0)
move(4,0,open*15,0)
move(5,-open*16,drop+open*48,-open*95,' rotateX('+(-swing*18)+'deg)')
move(6,open*16,drop+open*45,-open*25)
move(7,0,0,-open*51,' rotateY('+(open*51)+'deg)')
parts[7].style.visibility=open>.04?'visible':'hidden'
if(screen!==active){
screen=active;glass.innerHTML='<div class="display">'+screens[active]+'</div>'
links.forEach(a=>a.classList.toggle('active',a.hash==='#'+(chapters[active].matches('article')?'projects':chapters[active].id)))
}
if(screen===3)glass.style.setProperty('--signal',.8+.2*Math.cos(y/33))
ground.style.transform='translate('+x+'px,'+(shift+zoom*(201+open*40))+'px) scale('+zoom+','+zoom*.8+')'
ground.style.opacity=1-swing*.65
grid.style.transform='translateX(calc(-50% + '+x+'px))'
 const foot=document.querySelector(".foot");foot.style.opacity=mobile?1:clamp(1-y/140);foot.style.visibility=!mobile&&y>=140?"hidden":"visible"
progress.style.transform='scaleX('+clamp(y/maxScroll)+')'
}
function tick(){if(!queued){queued=true;requestAnimationFrame(render)}}
scene.style.perspective='none'
addEventListener('scroll',tick,{passive:true})
addEventListener('resize',measure)
addEventListener('pointermove',e=>{if(!mobile&&!motion.matches&&e.pointerType==='mouse'){dx=(e.clientX/innerWidth-.5)*11;dy=(.5-e.clientY/innerHeight)*6;tick()}})
motion.addEventListener?.('change',()=>{dx=dy=0;measure()})
if('ResizeObserver' in window){const watcher=new ResizeObserver(measure);chapters.forEach(el=>watcher.observe(el))}
document.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',measure))
measure()
