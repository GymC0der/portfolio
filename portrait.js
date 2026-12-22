const $=id=>document.getElementById(id),make=()=>document.createElement('canvas'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),mix=(a,b,k)=>a+(b-a)*k;
const pic=new Image(),screenEl=$('screen'),c=screenEl.getContext('2d'),w=$('waves').getContext('2d'),tape=$('tape').getContext('2d');
const grid=make(),face=make(),head=make(),h=head.getContext('2d');
let W,H,s,ox,oy,x=0,y=0,dx=0,dy=0,start=performance.now(),source,frame,px,py,pw,ph;
let seed=514;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const outline=new Path2D('M12 1448 L14 1200 Q27 1100 130 1040 L351 923 L402 900 L391 850 Q352 816 346 748 Q319 761 314 700 Q286 649 295 596 Q204 496 227 395 Q249 278 362 219 Q438 157 520 229 Q609 148 742 247 Q844 288 855 431 Q871 523 795 614 Q785 742 750 754 L714 840 L729 867 Q768 871 781 910 Q927 959 1086 1063 L1086 1448Z');
const scaleMask=1536/1086;
function size(){
let d=Math.min(devicePixelRatio,1.75,1980/innerWidth);
W=Math.round(innerWidth*d);H=Math.round($('home').clientHeight*d);
for(let el of [screenEl,grid,w.canvas]){el.width=W;el.height=H}
tape.canvas.width=Math.min(1000,W);tape.canvas.height=Math.min(680,H);
let narrow=H>W*.9;
s=narrow?Math.min(W/1190,H/2430):Math.min(W/2650,H/1510);
ox=W/2-768*s;oy=narrow?H*.49-s*959:H*.49-s*979;
pw=1536*s;ph=2048*s;px=pw/8;py=ph/11;
let g=grid.getContext('2d');g.fillStyle='#080606';g.fillRect(0,0,W,H);
let step=Math.max(W/23,H/16);
function lines(ctx,st,color){
ctx.beginPath();
for(let i=-44;i<=44;i++)for(let j=-50;j<=50;j++){
let a=i*st,b=j*.01*H;
ctx[j===-50?'moveTo':'lineTo'](W/2+a*(1-.25*(b/H)**2),H/2+b)}
for(let i=-44;i<=44;i++)for(let j=-50;j<=50;j++){
let a=j*.01*W,b=i*st*1.68;
ctx[j===-50?'moveTo':'lineTo'](W/2+a,H/2+b*(1-.2*(a/W)**2))}
ctx.lineWidth=d;ctx.strokeStyle=color;ctx.stroke()
}
lines(g,step,'#79341c');
function mask(ctx,width){ctx.save();ctx.translate(ox,oy);ctx.scale(s*scaleMask,s*scaleMask);ctx.lineJoin='round';ctx.strokeStyle=ctx.fillStyle='#080606';ctx.lineWidth=width;ctx.stroke(outline);ctx.fill(outline);ctx.restore()}
mask(g,218);
let border=make();border.width=W;border.height=H;let bg=border.getContext('2d');
lines(bg,step*.27,'#be4b20');bg.globalCompositeOperation='destination-in';bg.save();bg.translate(ox,oy);bg.scale(s*scaleMask,s*scaleMask);bg.lineWidth=220;bg.lineJoin='round';bg.stroke(outline);bg.restore();g.drawImage(border,0,0);mask(g,38);
let grad=g.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,Math.hypot(W,H)*.52);grad.addColorStop(0,'#0000');grad.addColorStop(1,'#0008');g.fillStyle=grad;g.fillRect(0,0,W,H)
}
const N=264,M=352,depth=new Float32Array(N*M),nose=new Float32Array(N*M);
function prepare(){
face.width=head.width=N;face.height=head.height=M;
let f=face.getContext('2d');f.scale(N/1086,M/1448);f.clip(outline);f.drawImage(pic,0,0,1086,1448);
source=f.getImageData(0,0,N,M).data;frame=h.createImageData(N,M);
for(let j=0;j<M;j++)for(let i=0;i<N;i++){
let a=(i-132)/76,b=(j-140)/91,k=j*N+i;
nose[k]=Math.exp(-a*a*29-((b-.26)**2)*32);
depth[k]=Math.sqrt(Math.max(0,1-a*a-b*b))*(1-ease((j-194)/48))*55+nose[k]*13;
}
start=performance.now()
}
// Project each scanline over a curved depth surface, keeping the shoulders anchored.
function turn(angle,t,lit){
let p=frame.data;p.fill(0);let sn=Math.sin(angle),cs=Math.cos(angle);
for(let j=0;j<M;j++){
let prev=-1,tilt=1-.65*ease((j-160)/110);
for(let i=0;i<N;i++){
let k=j*N+i,q=k*4;if(!source[q+3])continue;
let u=Math.round(132+(i-132)*mix(1,cs,tilt)+(depth[k]-12*tilt)*sn);
if(u<0||u>=N||u<prev)continue;
let light=(source[q]*.5+source[q+1]*.39+source[q+2]*.11)/255;
let gain=clamp(lit*2.6-1.25+light*1.4+(Math.random()-.5)*.44);
let z=light*(1-.24*sn*(i-132)/76)+.055*(Math.random()-.5);
for(let col=prev<0?u:prev+1;col<=u;col++){
let l=(j*N+col)*4;p[l]=z*321+7;p[l+1]=z*z*198+z*54+3;p[l+2]=z*z*165+z*27+6;p[l+3]=255*gain
}
prev=u
}}
h.putImageData(frame,0,0);h.globalCompositeOperation='source-atop';
h.fillStyle='#1f060431';for(let j=0;j<M;j+=2)h.fillRect(0,j,N,1);
h.globalCompositeOperation='source-over'
}
// Adjacent edges use matching tabs and sockets.
const pieces=[];
function edge(path,x0,y0,a,b,dir){
const pts=(u,v)=>[x0+a*u-b*v*dir,y0+b*u+a*v*dir];
path.lineTo(...pts(.36,0));if(dir){
path.bezierCurveTo(...pts(.48,0),...pts(.26,.22),...pts(.5,.22));
path.bezierCurveTo(...pts(.74,.22),...pts(.52,0),...pts(.64,0))}
path.lineTo(...pts(1,0))
}
for(let j=0;j<11;j++)for(let i=0;i<8;i++){
let p=new Path2D(),sign=(i+j)%2?1:-1;
p.moveTo(i,j);edge(p,i,j,1,0,j?sign:0);edge(p,i+1,j,0,1,i<7?-sign:0);
edge(p,i+1,j+1,-1,0,j<10?sign:0);edge(p,i,j+1,0,-1,i?-sign:0);p.closePath();
pieces.push({i:i+.5,j:j+.5,p,rx:rand()-.5,ry:rand()-.5,spin:rand()-.5,delay:rand()*.2})
}
function draw(now,scroll){
let t=(now-start)/1000,lit=reduced?1:ease((t-.82)/.39);
c.drawImage(grid,0,0);if(!source||!lit)return;
// Chest, shoulders and head follow one slow lean around the waist.
let lean=reduced?0:.48*x+.28*Math.sin(t*1.12)+.25*Math.cos((t-1)*2.4)*clamp((3.5-t)/1.6);
let breath=reduced?0:Math.sin(t*1.9);
let angle=.18*lean;
turn(angle,t,lit);c.imageSmoothingEnabled=false;
c.save();
c.translate(ox+pw*(.5+.024*lean),oy+ph*(.92+.013*y-.004*breath));
c.rotate(lean*.047);
c.scale(1+.007*breath-.016*lean*lean,1+.006*breath);
c.drawImage(head,-pw*.5,-ph*.92,pw,ph);
c.restore();
let grad=c.createLinearGradient(0,H*.71,0,H);grad.addColorStop(0,'transparent');grad.addColorStop(1,H>W?'#080606':'#0806068c');c.fillStyle=grad;c.fillRect(0,H*.71,W,H*.29)
}
pic.onload=prepare;pic.src=profile.photo;size();
addEventListener('pointermove',e=>{dx=e.clientX/innerWidth*2-1;dy=e.clientY/innerHeight*2-1});

const real=new Image(),board=$('puzzle'),ctx=board.getContext('2d');
board.width=1440;board.height=1920;
real.src=profile.aboutPhoto;
let painted=-1;
function puzzle(scroll){
if(!real.naturalWidth||painted===scroll)return;
painted=scroll;
const pw=720,ph=960,px=pw/8,py=ph/11;
ctx.clearRect(0,0,1440,1920);ctx.save();ctx.translate(360,480);
if(scroll<.01||reduced)ctx.drawImage(real,0,0,pw,ph);
else for(const {i,j,p,rx,ry,spin,delay} of pieces){
let r=ease((scroll-delay)/.79),z=1+r*rx*.94;
if(r>=1)continue;
ctx.save();ctx.globalAlpha=1-ease((r-.61)/.39);
ctx.translate(px*(i+r*((i-4)*1.24+rx*4)),py*(j+r*((j-5)*1.3+ry*5)+r*r*3));
ctx.rotate(spin*r*5);ctx.scale(px*z*Math.cos(r*ry*6),py*z);ctx.translate(-i,-j);
ctx.clip(p);ctx.drawImage(real,0,0,8,11);ctx.restore()
}

ctx.restore()
}
