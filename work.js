const gallery=$('gallery'),home=$('home'),contact=$('contact'),work=$('work'),count=projects.length,skillsAt=count+1,experienceAt=count+2,end=count+3;
const stops={home:-1,about:0,work:1,skills:skillsAt,experience:experienceAt,contact:end};
const one=q=>document.querySelector(q),all=q=>document.querySelectorAll(q);
all('h1,header a:first-child').forEach(e=>e.textContent=profile.name);
one('.bio').textContent=profile.bio;one('.invite p').textContent=profile.contact;
all('a[href="resume.pdf"]').forEach(e=>e.href=profile.resume);
['linkedin','email','github'].forEach((k,i)=>all('.invite a')[i].href=(k==='email'?'mailto:':'')+profile[k]);
function art(p,v,cover=false){
  const frame=document.createElement('span');
  frame.className='capture';
  frame.style.backgroundColor=p.paper;
  const mobileSet=cover&&p.mobileScreens;
  if(mobileSet)frame.classList.add('triptych');
  for(const j of mobileSet?[0,1,2]:[v]){
    const img=new Image();
    img.src=p.slides[j];img.alt=p.views[j]||p.title;img.draggable=false;
    frame.append(img);
  }
  return frame;
}
function button(host,label,action,canvas){
let el=document.createElement('button');el.setAttribute('aria-label',label);el.onclick=action;
if(canvas)el.append(canvas);else el.textContent=label;
$(host).append(el);return el
}
let pos=-1,current=0,view=0,slides=[],thumbs=[],panels=[],titles=[],unit=1,small=false;
function go(n){window.scrollTo({top:Math.round((n+1)*unit),behavior:reduced?'instant':'smooth'})}
projects.forEach((p,i)=>{
titles.push(button('titles','['+String(i+1).padStart(2,'0')+'] '+p.title,()=>Math.abs(pos-i-1)<.13?openProject(i):go(i+1)));
let el=button('deck','View '+p.title,()=>Math.abs(pos-i-1)<.18?openProject(i):go(i+1),art(p,0,true));el.className='panel';panels.push(el)
});
let selected;
const zoom=$('zoom');
function inspect(){
  clearInterval(timer);
  $('full').src=selected.slides[view];
  $('full').alt=selected.views[view];
  if(!zoom.open)zoom.showModal();
}
zoom.onclose=()=>{if(gallery.open)play()};
$('back').onclick=()=>zoom.close();
$('full').onclick=()=>zoom.close();
function change(n){
let len=slides.length;view=(n+len)%len;
$('caption').textContent=(view+1)+' / '+len+'   '+selected.views[view];
if(zoom.open)inspect();
slides.forEach((el,i)=>{
let d=(i-view+Math.floor(len/2)+len)%len-Math.floor(len/2);
el.style.transform='translate(-50%,-50%) translateX('+d*109+'%) rotateY('+(-d*21)+'deg)';
el.style.opacity=Math.abs(d)>1?0:1;el.inert=Math.abs(d)>1;
thumbs[i].classList.toggle('active',!d)
})
}
function openProject(i){
let p=projects[i];selected=p;
const live=$('liveProject');
live.hidden=!p.url;
if(p.url){
  live.href=p.url;
  live.textContent=(p.action||'Visit site')+' ↗';
}else{
  live.removeAttribute('href');
  live.textContent='';
}
gallery.classList.toggle('phones',!!p.mobileScreens);gallery.classList.toggle('single',p.slides.length===1);$('name').textContent=p.title;$('info').textContent=p.info;$('tools').textContent=p.tools;
$('thumbs').replaceChildren();$('rail').replaceChildren();slides=[];thumbs=[];
(p.slides||p.views).forEach((title,j)=>{
let label=p.views[j]||p.title+' '+(j+1);
slides.push(button('rail',label,()=>j===view?inspect():change(j),art(p,j)));
thumbs.push(button('thumbs',label,()=>{change(j);play()},art(p,j)))
});change(0);gallery.showModal();document.documentElement.style.overflow='hidden';play()
}
let timer;
function play(){clearInterval(timer);if(!reduced&&!zoom.open&&slides.length>1)timer=setInterval(()=>{if(!document.hidden)change(view+1)},3800)}
gallery.onclose=()=>{clearInterval(timer);document.documentElement.style.overflow=''};
$('close').onclick=()=>gallery.close();$('open').onclick=()=>openProject(current);
function menu(on){$('nav').hidden=!on;$('menu').setAttribute('aria-expanded',on);$('menu').firstChild.textContent=on?'Close ':'Menu ';document.documentElement.style.overflow=on?'hidden':''}
$('menu').onclick=()=>menu($('nav').hidden);
all('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();menu(false);go(stops[a.hash.slice(1)])});
let stamp=0;
addEventListener('wheel',e=>{
if(!gallery.open||zoom.open||e.ctrlKey)return;e.preventDefault();
let delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
if(Date.now()-stamp>550&&Math.abs(delta)>5){change(view+Math.sign(delta));stamp=Date.now();play()}
},{passive:false});
addEventListener('keydown',e=>{
if(e.key==='Escape'&&!$('nav').hidden)menu(false);
if(!$('nav').hidden)return;
let d=({ArrowRight:1,ArrowDown:1,PageDown:1,ArrowLeft:-1,ArrowUp:-1,PageUp:-1})[e.key];
if(d){e.preventDefault();if(gallery.open){change(view+d);play()}else go(Math.round(pos)+d)}
});
let tx,ty;
addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;dx=tx/innerWidth*2-1},{passive:true});
addEventListener('touchend',e=>{let diff=tx-e.changedTouches[0].clientX;if(Math.abs(diff)>45&&Math.abs(diff)>Math.abs(ty-e.changedTouches[0].clientY)){
if(gallery.open){change(view+Math.sign(diff));play()}else if($('nav').hidden)go(Math.round(pos)+Math.sign(diff))}});
function layout(){
unit=Math.round(innerHeight*.86);small=innerWidth<=innerHeight*1.1;
$('track').style.height=((end+1)*unit+innerHeight)+'px';size()
}
layout();addEventListener('resize',layout);
function followHash(){
  const stop=stops[location.hash.slice(1)];
  if(Number.isInteger(stop))go(stop);
}
followHash();addEventListener('hashchange',followHash);
let settle,direction=1,prior=0;
addEventListener('scroll',()=>{direction=Math.sign(scrollY-prior)||direction;prior=scrollY;clearTimeout(settle);settle=setTimeout(()=>{
let k=scrollY/unit;
if(!gallery.open&&Math.abs(k-Math.round(k))>.007)go((direction>0?Math.ceil(k):Math.floor(k))-1)
},420)},{passive:true});
function place(el,d,k=1){
let a=Math.min(1,Math.abs(d)),rot=4;
if(!small){
  // Keep the gap relative to card height, even on short widescreen displays.
  el.style.transform='translate(-50%,-50%) translateY(calc('+d*100+'% + '+d*4+'dvh)) perspective(155vw) rotateX('+(-d*24)+'deg) rotateZ('+(-a*6)+'deg) scale('+(1-a*.14)+')';
  el.style.opacity=1-ease((Math.abs(d)-1.05)/.3);
  return;
}
el.style.transform='translate(-50%,-50%) translateY('+(d*(small?61:60))+'dvh) translateZ('+(-a*9)+'vw) rotateX('+(-d*31)+'deg) rotateZ('+(-a*rot)+'deg) scale('+k+')';
el.style.opacity=small&&d<0?1-ease((a-.32)/.34):1-ease((a-.84)/.16)*.14
}
const about=$('about');
for(const text of profile.about){const line=document.createElement('p');line.textContent=text;$('story').append(line)}
function careerSlide(el,distance){
  const offset=ease(Math.abs(distance));
  el.inert=Math.abs(distance)>=.5;
  el.style.visibility=offset===1?'hidden':'visible';
  if(offset===1)return;
  const shift=Math.sign(distance)*offset;
  el.style.transform='translate(-50%,-50%) translateY('+(shift*108)+'dvh) rotateZ('+(reduced?0:shift*4)+'deg) scale('+(1-offset*.1)+')';
  el.style.borderRadius=(offset*8)+'%';
}
function motion(now){
let p=pos,g=ease((p-.22)/.78),exit=ease(p-count),showWork=ease((p-.73)/.25)*(1-ease((p-count)/.36));
if(reduced)g=ease(p);
const pull=ease(p+1);
home.style.visibility=p>=0?'hidden':'visible';
home.style.transform='translate(-50%,-50%) translateY('+(-pull*90)+'dvh) rotateX('+(pull*31)+'deg) rotateZ('+(-pull*14)+'deg) scale('+mix(1,.52,pull)+')';
home.style.borderRadius=(pull*9)+'% / '+(pull*5)+'%';
home.style.opacity=1-ease((p+.28)/.28);
home.inert=p>-.55;
about.style.visibility=p<=-1||p>=1?'hidden':'visible';
about.inert=p<-.45||p>.3;
about.style.transform='translate(-50%,-50%) translateY('+((1-pull)*94-g*49)+'dvh) rotateX('+((pull-1)*23)+'deg) rotateZ('+((pull-1)*9)+'deg) scale('+mix(.68,1,pull)+')';
about.style.opacity=ease((p+.89)/.6)*(1-ease((p-.51)/.35));
one('.intro').style.opacity=1-ease(p/.35);
if(p>-1&&p<1)puzzle(clamp(p*1.12));
work.style.opacity=showWork;work.inert=showWork<.4;current=Math.max(0,Math.min(count-1,Math.round(p)-1));
panels.forEach((el,i)=>{
let d=i+1-p;
if(p<1)d=i+1.54*(1-g);
if(exit)d=i+1-count-exit*1.64;
el.style.visibility=Math.abs(d)>1.35||small&&d<-.8?'hidden':'visible';
el.inert=Math.abs(d)>.76;place(el,d);titles[i].classList.toggle('active',current===i)
});
careerSlide($('skills'),skillsAt-p);
careerSlide($('experience'),experienceAt-p);
const arrival=ease(p-experienceAt);
contact.inert=arrival<.45;contact.style.visibility=arrival?'visible':'hidden';
contact.style.transform='translate(-50%,-50%) translateY('+((1-arrival)*84)+'dvh) rotateZ('+((arrival-1)*14)+'deg) scale('+mix(.54,1,arrival)+')';
contact.style.borderRadius=(1-arrival)*12+'%';
one('.invite').style.opacity=ease((arrival-.6)/.4);
one('.invite').style.transform='scale('+mix(.71,1,arrival)+')';
}
const hall=new Image();hall.src='hall.webp';
let entered=0;
function room(now){
if(!entered)entered=now;
let t=reduced?3:(now-entered)/1000;
let z=Math.max(W/1400,H/678)*(1.03+.14*ease(t/2)+.022*Math.sin(t));
if(hall.naturalWidth)w.drawImage(hall,(W-z*1400)*.5+x*W*.013,(H-z*678)*.5+y*H*.012,z*1400,z*678);
let rise=ease((t-.3)/1.45);
w.save();w.translate(W*.5,H*(1.64-rise*1.01));w.rotate(t*.27);
let R=Math.min(W,H)*.56;
for(let i=0;i<185;i++){
let a=i*.034,r=R*(.86+.19*Math.sin(3*a+t)),rx=r*Math.cos(a),ry=r*Math.sin(a)*.78;
w.beginPath();w.ellipse(rx,ry,R*(.2+.11*Math.sin(a*2+t)),R*.24,a+t,0,Math.PI*2);
w.fillStyle='#0a0505';w.fill();w.strokeStyle='rgba(255,80,16,'+(.21+.19*Math.cos(a*5+t))+')';w.lineWidth=2;w.stroke()
}
w.restore();w.fillStyle='#07020044';w.fillRect(0,0,W,H)
}
function noise(now,speed){
let a=tape.canvas.width,b=tape.canvas.height;tape.clearRect(0,0,a,b);
if(reduced)return;
let j=(now*.00048)%1;
let band=Math.max(speed*8,j<.16?.24:0);
for(let i=0;i<32+band*330;i++){
tape.fillStyle='rgba(255,226,203,'+Math.random()*.34+')';
tape.fillRect(Math.random()*a,i<32?Math.random()*b:b*((j*5)%1)+Math.random()*36,Math.random()*22,.65)
}
}
let last=0;
function tick(t){
requestAnimationFrame(tick);
if(t-last<(Math.abs(scrollY/unit-1-pos)<.001?32:15))return;
let dt=Math.min(45,t-last);last=t;
let target=Math.min(end,Math.max(-1,scrollY/unit-1)),speed=Math.abs(target-pos);
pos=speed<.001||reduced?target:mix(pos,target,1-Math.exp(-dt/(pos<.85?190:106)));
const damping=1-Math.exp(-dt/240);x+=(dx-x)*damping;y+=(dy-y)*damping;
if(gallery.open){$('rail').style.translate=(x*-2)+'vw '+(y*-.8)+'vh';return}
motion(t);
if(pos<0)draw(t,0);
if(pos>experienceAt)room(t);else entered=0;
noise(t,Math.min(speed,.2));
}
requestAnimationFrame(tick)
$('enlarge').onclick=inspect;
