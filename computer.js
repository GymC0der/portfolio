(()=>{const model=document.querySelector('#model'),scene=model.parentNode;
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
})();