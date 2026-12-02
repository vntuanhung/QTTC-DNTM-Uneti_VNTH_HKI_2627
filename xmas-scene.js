/* xmas-scene.js – Cảnh Giáng sinh vẽ bằng canvas (ánh sáng, đổ bóng mềm kiểu 3D): trời sao, cực quang, trăng,
   rừng thông nhiều lớp, cây thông lớn trang trí, hộp quà, người tuyết, tuyết rơi và xe tuần lộc ông già Noel
   bay ngang theo thời điểm, hướng, độ cao, kích cỡ ngẫu nhiên. Hình vẽ lấy từ trang "Đếm ngược giờ kiểm tra" của thầy.
   API: window.XmasScene = { start(), stop() } */
(function () {
'use strict';
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv=document.createElement('canvas');cv.className='xm-scene';cv.setAttribute('aria-hidden','true');document.body.insertBefore(cv,document.body.firstChild);
const cx=cv.getContext('2d'),layer=document.createElement('canvas'),lc=layer.getContext('2d');
let W=0,H=0,dpr=1,S={},t=0,raf=0,running=false;
const SMSIDE=Math.random()<.5?-1:1;
const TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
function glow(c,x,y,r,col,a){if(r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
const vgrad=(c,y0,y1,stops)=>{const g=c.createLinearGradient(0,y0,0,y1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g};
const rgrad=(c,x,y,r,a,b,ox=-.35,oy=-.4)=>{const g=c.createRadialGradient(x+r*ox,y+r*oy,r*.1,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function ell(c,x,y,rx,ry,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fill()}
function softStar(c,x,y,r1,r2,col){c.fillStyle=col;c.strokeStyle=col;c.lineJoin='round';c.lineWidth=r1*.28;c.beginPath();for(let i=0;i<10;i++){const r=i%2?r2:r1,a=-Math.PI/2+i*Math.PI/5;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.closePath();c.fill();c.stroke()}
const flake=document.createElement('canvas');flake.width=flake.height=32;{const f=flake.getContext('2d'),g=f.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');f.fillStyle=g;f.fillRect(0,0,32,32)}
/* =================== NHÂN VẬT GIÁNG SINH (nét mềm) =================== */
function deer(c,x,y,s,ph,red){
  c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.lineJoin='round';
  const leg=(hx,hy,a,col)=>{c.strokeStyle=col;c.lineWidth=3.6;const kx=hx+Math.sin(a)*6,ky=hy+7,fx=kx+Math.sin(a-.9)*5,fy=ky+6;
    c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo(hx+Math.sin(a)*3,hy+4,kx,ky);c.lineTo(fx,fy);c.stroke();c.fillStyle='#4a2c1a';ell(c,fx+.6,fy+.8,2.3,1.6)};
  const a=Math.sin(ph)*.9;
  leg(-8,2,-a,'#6e4128');leg(8,2,a,'#6e4128');
  c.fillStyle='#f4e3cc';circ(c,-15,-4,3.6);
  c.fillStyle=rgrad(c,0,-1,17,'#d9a06a','#8b5531');c.beginPath();c.moveTo(-14,-3);c.bezierCurveTo(-15,-12,6,-12,12,-6);c.bezierCurveTo(16,-2,12,6,4,6);c.bezierCurveTo(-6,7,-14,5,-14,-3);c.fill();
  c.fillStyle='rgba(255,236,210,.7)';ell(c,0,3,8,2.6);
  leg(-11,3,a,'#8b5531');leg(5,3,-a,'#8b5531');
  c.fillStyle=rgrad(c,14,-12,9,'#d9a06a','#8b5531');c.beginPath();c.moveTo(7,-6);c.bezierCurveTo(9,-14,14,-18,18,-17);c.bezierCurveTo(21,-14,17,-8,14,-2);c.closePath();c.fill();
  c.strokeStyle='#e9d3b0';c.lineWidth=2.2;
  c.beginPath();c.moveTo(18,-21);c.bezierCurveTo(16,-27,12,-29,9,-30);c.moveTo(15.6,-26);c.quadraticCurveTo(17,-30,19,-31);c.moveTo(12,-28.6);c.quadraticCurveTo(11,-32,12.5,-34);c.stroke();
  c.strokeStyle='#d2b48c';c.lineWidth=1.8;c.beginPath();c.moveTo(21,-21);c.bezierCurveTo(22,-27,25,-29,27,-30);c.moveTo(23,-26.5);c.quadraticCurveTo(21.5,-30,22,-32);c.stroke();
  c.fillStyle='#b87a4b';ell(c,15.5,-21,3.6,1.8,-.7);c.fillStyle='#f3c4a6';ell(c,15.6,-21,2,.8,-.7);
  c.fillStyle=rgrad(c,20,-17,7,'#e2ac77','#9a6038');ell(c,20,-17,6.3,5.4,-.15);
  c.fillStyle='#e8c19a';ell(c,25,-14.6,4.4,3.4,.25);
  c.fillStyle='#2a1a12';ell(c,20.6,-18.6,1.25,1.6);c.fillStyle='#fff';circ(c,21,-19.2,.45);
  c.fillStyle='rgba(255,140,140,.35)';ell(c,22.6,-15.2,1.8,1.1);
  c.strokeStyle='#d62839';c.lineWidth=2.4;c.beginPath();c.moveTo(9,-9);c.quadraticCurveTo(12,-6,15,-8);c.stroke();c.fillStyle='#ffd27a';circ(c,12.4,-5.4,1.7);
  if(red){glow(c,29,-14,12,'#ff4040',.85);c.fillStyle=rgrad(c,29,-14,2.8,'#ffb0a0','#e01e2e');circ(c,29,-14,2.8)}
  else{c.fillStyle='#3a2216';ell(c,29,-14.4,2,1.6)}
  c.restore();
}
function sleigh(c,x,y,s,tt){
  c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.lineJoin='round';
  c.fillStyle=rgrad(c,-17,-17,16,'#d9a66d','#8a5a2e');c.beginPath();c.moveTo(-31,-8);c.bezierCurveTo(-36,-26,-22,-34,-12,-28);c.bezierCurveTo(-4,-24,-4,-12,-6,-8);c.closePath();c.fill();
  c.strokeStyle='#6d4522';c.lineWidth=1.6;c.beginPath();c.moveTo(-16,-29);c.quadraticCurveTo(-14,-33,-10,-32);c.stroke();
  [['#7ef0c2','#fff',-25,-32,8,7],['#ff6b81','#ffd27a',-17,-36,7,8]].forEach(([col,rb,gx,gy,w,h])=>{c.fillStyle=col;rr(c,gx,gy,w,h,2);c.fill();c.fillStyle=rb;c.fillRect(gx+w/2-1,gy,2,h)});
  c.fillStyle=rgrad(c,5,-17,15,'#ff6b78','#b3122e');ell(c,5,-15,11,12.5);
  c.fillStyle='#fff7ee';rr(c,-5,-8,20,4,2);c.fill();
  c.save();c.translate(13,-21);c.rotate(-.9+Math.sin(tt*4)*.35);c.strokeStyle='#d62839';c.lineWidth=5.4;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(4,-4,9,-6);c.stroke();
  c.fillStyle='#fff7ee';ell(c,9,-6,2.6,3.2,.4);c.fillStyle='#1f6e4a';circ(c,11.6,-7.4,3.2);c.restore();
  c.fillStyle=rgrad(c,6,-31,7,'#ffe3cc','#f0b08a');circ(c,6,-31,6.6);
  c.fillStyle='#fff';[[0,-27,4.2],[6,-24.5,5.2],[12,-27,4.2],[3,-22,3.6],[9,-22,3.6],[6,-20,3.4]].forEach(([bx,by,r])=>circ(c,bx,by,r));
  c.fillStyle='#f4f0ea';ell(c,3.4,-28.2,3,1.7,.25);ell(c,8.6,-28.2,3,1.7,-.25);
  c.fillStyle='#ff9a8a';circ(c,6,-29.4,1.6);c.fillStyle='rgba(255,120,130,.45)';circ(c,1.8,-30,1.6);circ(c,10.2,-30,1.6);
  c.strokeStyle='#3a2216';c.lineWidth=1.1;c.beginPath();c.arc(3.8,-32,1.2,Math.PI*1.1,Math.PI*1.9);c.moveTo(9.4,-32.4);c.arc(8.2,-32,1.2,Math.PI*1.1,Math.PI*1.9);c.stroke();
  c.fillStyle=rgrad(c,4,-40,10,'#ff6b78','#b3122e');c.beginPath();c.moveTo(-1,-35);c.bezierCurveTo(-1,-44,6,-47,11,-45);c.bezierCurveTo(14,-44,9,-41,6,-41.5);c.bezierCurveTo(9,-39,13,-37,13,-35);c.closePath();c.fill();
  c.beginPath();c.moveTo(10,-45);c.quadraticCurveTo(16,-46,16,-40);c.lineTo(13,-41);c.closePath();c.fill();
  c.fillStyle='#fff7ee';rr(c,-2.5,-37.5,17,5,2.5);c.fill();circ(c,16,-39.5,3);
  c.fillStyle=vgrad(c,-22,8,['#ff5a6a','#c8162f','#8f0c22']);c.beginPath();c.moveTo(-34,-10);c.bezierCurveTo(-37,4,-24,9,-6,9);c.lineTo(17,9);c.bezierCurveTo(31,9,35,-3,32,-15);c.bezierCurveTo(31,-22,23,-23,23,-16);c.bezierCurveTo(23,-10,19,-8,14,-8);c.lineTo(-30,-10);c.bezierCurveTo(-32,-10,-33.5,-10.4,-34,-10);c.closePath();c.fill();
  c.strokeStyle='#ffd27a';c.lineWidth=2;c.beginPath();c.moveTo(-32,-8);c.lineTo(14,-6);c.bezierCurveTo(21,-6,25,-10,25,-15);c.stroke();
  c.beginPath();c.arc(-20,0,3.4,0,TAU);c.moveTo(-3,1);c.arc(-6,1,3,0,TAU);c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.6;c.beginPath();c.moveTo(-31,-6);c.bezierCurveTo(-33,2,-24,5,-12,5);c.stroke();
  c.strokeStyle='#f2c46a';c.lineWidth=2.6;c.beginPath();c.moveTo(-36,14);c.lineTo(20,14);c.bezierCurveTo(34,14,39,5,33,1);c.bezierCurveTo(30,-1,28,3,31,4);c.moveTo(-22,9);c.lineTo(-22,14);c.moveTo(10,9);c.lineTo(10,14);c.stroke();
  c.restore();
}
function pine(c,x,b,h,dark,light,snow){
  const w=h*.58;
  for(let k=0;k<3;k++){const top=b-h+k*h*.24,bot=top+h*.42,hw=w/2*(.55+k*.24);
    const g=c.createLinearGradient(x-hw,0,x+hw,0);g.addColorStop(0,light);g.addColorStop(1,dark);c.fillStyle=g;
    c.beginPath();c.moveTo(x,top);c.bezierCurveTo(x+hw*.25,top+(bot-top)*.35,x+hw*.7,bot-(bot-top)*.25,x+hw,bot);
    const n=4;for(let i=0;i<n;i++){const x0=x+hw-(i*2*hw/n),x1=x0-2*hw/n;c.quadraticCurveTo((x0+x1)/2,bot+h*.05,x1,bot)}
    c.bezierCurveTo(x-hw*.7,bot-(bot-top)*.25,x-hw*.25,top+(bot-top)*.35,x,top);c.fill();
    if(snow){c.fillStyle='rgba(242,250,255,.85)';c.beginPath();c.moveTo(x,top+1);c.quadraticCurveTo(x+hw*.28,top+(bot-top)*.32,x+hw*.2,top+(bot-top)*.4);c.quadraticCurveTo(x,top+(bot-top)*.3,x-hw*.22,top+(bot-top)*.42);c.quadraticCurveTo(x-hw*.28,top+(bot-top)*.3,x,top+1);c.fill()}}
  c.fillStyle='#3a2414';rr(c,x-w*.06,b-h*.06,w*.12,h*.08,2);c.fill();
}
function snowman(c,x,b,s){
  c.save();c.translate(x,b);c.scale(s,s);c.lineCap='round';c.lineJoin='round';
  c.fillStyle='rgba(20,40,60,.25)';ell(c,0,0,52,9);
  c.strokeStyle='#7a4a26';c.lineWidth=3.4;c.beginPath();c.moveTo(-24,-98);c.bezierCurveTo(-38,-106,-48,-116,-58,-132);c.moveTo(-46,-118);c.quadraticCurveTo(-56,-118,-62,-112);c.moveTo(-52,-126);c.quadraticCurveTo(-50,-136,-54,-142);
  c.moveTo(24,-98);c.bezierCurveTo(38,-104,48,-112,58,-124);c.moveTo(48,-113);c.quadraticCurveTo(58,-112,64,-118);c.stroke();
  [[0,-40,42],[0,-100,31],[0,-146,23]].forEach(([dx,dy,r])=>{c.fillStyle=rgrad(c,dx,dy,r,'#ffffff','#b7cde2',-.3,-.35);circ(c,dx,dy,r)});
  c.fillStyle='rgba(150,180,210,.35)';ell(c,0,-60,30,4);ell(c,0,-124,20,3);
  c.fillStyle=rgrad(c,0,-122,26,'#ff6b78','#b3122e');rr(c,-25,-128,50,12,6);c.fill();
  c.save();c.translate(10,-120);c.fillStyle='#c8162f';c.beginPath();c.moveTo(-4,0);c.bezierCurveTo(-2,12,4,18,2,30);c.lineTo(12,30);c.bezierCurveTo(14,18,8,10,8,0);c.closePath();c.fill();
  c.fillStyle='#fff';c.fillRect(-1,20,12,3);c.fillStyle='#ffd27a';[1,4,7,10].forEach(i=>{c.fillRect(i,30,1.6,5)});c.restore();
  c.fillStyle='#2a2a33';[[-8,-153],[8,-153]].forEach(([ex,ey])=>{ell(c,ex,ey,3,3.6)});c.fillStyle='#fff';circ(c,-7,-154.4,1);circ(c,9,-154.4,1);
  c.fillStyle='rgba(255,120,130,.5)';ell(c,-14,-143,4.4,2.6);ell(c,14,-143,4.4,2.6);
  c.fillStyle=rgrad(c,4,-146,14,'#ffb04a','#e06a10',-.5,-.4);c.beginPath();c.moveTo(-1,-150);c.bezierCurveTo(10,-149,22,-146,25,-144);c.bezierCurveTo(22,-142,10,-141,-1,-142);c.quadraticCurveTo(-4,-146,-1,-150);c.fill();
  c.fillStyle='#2a2a33';[-9,-4.5,0,4.5,9].forEach((dx,i)=>circ(c,dx,-134+Math.abs(dx)*-.25+ (i===2?2:0)*.5,1.6));
  [[-88],[-70],[-52]].forEach(([dy])=>{c.fillStyle=rgrad(c,0,dy,4,'#4a4a58','#1a1a22');circ(c,0,dy,4)});
  c.fillStyle=vgrad(c,-196,-166,['#3a3a48','#15151c']);rr(c,-15,-196,30,30,6);c.fill();rr(c,-24,-170,48,7,3.5);c.fill();
  c.fillStyle='#c8162f';c.fillRect(-15,-176,30,6);
  c.fillStyle='#2e8b57';ell(c,9,-178,5,2.6,-.5);ell(c,15,-178,5,2.6,.5);c.fillStyle='#e01e2e';circ(c,12,-176,2.4);
  c.restore();
}
function gift(c,x,b,w,h,col,col2,rib){
  c.fillStyle='rgba(10,30,30,.25)';ell(c,x+w/2,b,w*.6,4);
  c.fillStyle=vgrad(c,b-h,b,[col,col2]);rr(c,x,b-h,w,h,Math.min(6,w*.12));c.fill();
  c.fillStyle='rgba(255,255,255,.18)';rr(c,x+3,b-h+3,w*.3,h-6,4);c.fill();
  c.fillStyle=rib;c.fillRect(x+w/2-w*.07,b-h,w*.14,h);c.fillRect(x,b-h*.62,w,h*.1);
  c.save();c.translate(x+w/2,b-h);c.fillStyle=rib;
  [-1,1].forEach(d=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(d*w*.28,-w*.26,d*w*.4,-w*.04,0,0);c.fill()});circ(c,0,-1,w*.06);c.restore();
}
/* =================== CẢNH GIÁNG SINH =================== */
const scene={
  sky:['#030c0a','#061a14','#0b3326','#1d5c44'],
  setup(){
    S.stars=Array.from({length:110},()=>({x:R(0,W),y:R(0,H*.55),r:R(.3,1.4),p:R(0,TAU)}));
    S.moonR=Math.max(22,Math.min(W,H)*.05);S.trail=[];S.fly={on:false,next:t+R(2,5)};
    S.fl=Array.from({length:Math.round(Math.min(240,W*H/6500))},()=>({x:R(0,W),y:R(0,H),z:R(0,1),p:R(0,TAU)}));
    const th=Math.min(H*.55,460),tx=SMSIDE<0?(W<700?W*.84:W*.92):(W<700?W*.16:W*.08),w=th*.66,b=H*.95,top=b-th*.95;S.tree={x:tx,b,h:th,w,top};
    S.tri=[0,1,2,3].map(k=>({t:top+k*th*.19,b:top+k*th*.19+th*.32,hw:w/2*(.42+.19*k)}));
    S.orn=Array.from({length:50},()=>{const tr=pick(S.tri),f=R(.4,.9),hw=tr.hw*f*.8;return{x:tx+R(-hw,hw),y:tr.t+f*(tr.b-tr.t),c:pick(['#ff6b81','#ffd27a','#8fd3ff','#ffa8d9','#ffffff','#9ff2c9']),p:R(0,TAU),r:R(2.6,4.4)}});
    S.sm={x:SMSIDE<0?(W<700?W*.14:W*.08):(W<700?W*.86:W*.92),b:H*.965,s:Math.max(.5,Math.min(1.15,H/800))};
  },
  back(){
    const ag=cx.createLinearGradient(0,0,W,0);ag.addColorStop(0,'rgba(126,240,194,0)');ag.addColorStop(.5,`rgba(126,240,194,${.1+.05*Math.sin(t*.4)})`);ag.addColorStop(1,'rgba(232,56,79,.06)');
    cx.fillStyle=ag;cx.beginPath();cx.moveTo(0,H*.18);for(let x=0;x<=W;x+=40)cx.lineTo(x,H*.16+Math.sin(x*.004+t*.5)*40+Math.sin(x*.011+t*.3)*18);for(let x=W;x>=0;x-=40)cx.lineTo(x,H*.42+Math.sin(x*.003+t*.35)*50);cx.fill();
    cx.fillStyle='#fff';for(const s of S.stars){cx.globalAlpha=.35+.65*Math.abs(Math.sin(s.p+t*1.3));circ(cx,s.x,s.y,s.r)}cx.globalAlpha=1;
    const mx=W*.8,my=H*.17,mr=S.moonR;glow(cx,mx,my,mr*5,'#fff4d6',.28);cx.fillStyle=rgrad(cx,mx,my,mr,'#fffaf0','#f1e3c0');circ(cx,mx,my,mr);
    cx.fillStyle='rgba(200,180,140,.18)';circ(cx,mx-mr*.3,my-mr*.2,mr*.22);circ(cx,mx+mr*.28,my+mr*.3,mr*.15);
    const F=S.fly;if(!F||!F.on){if(!reduce&&F&&t>F.next)startFly();return}
    const s=F.s,x=-320*s+(t-F.t0)*F.v,y=F.y+Math.sin(t*.9)*16-(x/W)*H*F.k;
    if(x>W+600*s){F.on=false;F.next=t+R(8,25);}
    cx.save();if(F.dir<0){cx.translate(W,0);cx.scale(-1,1)}
    if(!reduce){S.trail.push({x:x-34*s,y:y+12*s,a:1,r:R(1,2.8)});if(S.trail.length>150)S.trail.shift()}
    drawTrail();
    const deers=[0,1,2].map(i=>[x+(64+i*44)*s,y-8*s+Math.sin(t*6+i*1.3)*3*s]);
    cx.strokeStyle='rgba(255,215,120,.75)';cx.lineWidth=1.2;cx.beginPath();for(const [dx,dy] of deers){cx.moveTo(x+30*s,y-12*s);cx.quadraticCurveTo((x+dx)/2,dy+6*s,dx+11*s,dy-6*s)}cx.stroke();
    deers.forEach(([dx,dy],i)=>deer(cx,dx,dy,s,t*8+i*1.3,false));
    sleigh(cx,x,y,s,t);cx.restore();
  },
  build(c){
    [[.80,'#0d3527','#185a40',.9],[.87,'#09271d','#124631',1.15],[.94,'#05160f','#0c3022',1.5]].forEach(([base,dark,light,sc],L)=>{let x=-40;while(x<W+60){const h=(60+Math.random()*80)*sc;pine(c,x,H*base+R(0,10),h,dark,light,L<2);x+=h*.42+R(0,30)}});
    c.fillStyle=vgrad(c,H*.9,H,['rgba(228,242,255,.55)','rgba(210,230,250,.95)']);c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=10)c.lineTo(x,H*.925+Math.sin(x*.008)*9+Math.sin(x*.021)*4);c.lineTo(W,H);c.fill();
    c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;c.beginPath();for(let x=0;x<=W;x+=10)c.lineTo(x,H*.925+Math.sin(x*.008)*9+Math.sin(x*.021)*4+1.5);c.stroke();
    const T=S.tree;glow(c,T.x,T.b-T.h*.45,T.h*.75,'#ffd27a',.12);
    c.fillStyle='#4a2a16';rr(c,T.x-T.w*.07,T.b-T.h*.12,T.w*.14,T.h*.14,4);c.fill();
    S.tri.forEach(tr=>{const g=c.createLinearGradient(T.x-tr.hw,tr.t,T.x+tr.hw,tr.b);g.addColorStop(0,'#1d8a5a');g.addColorStop(.55,'#0f6542');g.addColorStop(1,'#0a4a30');c.fillStyle=g;
      c.beginPath();c.moveTo(T.x,tr.t);c.bezierCurveTo(T.x+tr.hw*.3,tr.t+(tr.b-tr.t)*.4,T.x+tr.hw*.75,tr.b-(tr.b-tr.t)*.2,T.x+tr.hw,tr.b);
      const n=5;for(let i=0;i<n;i++){const x0=T.x+tr.hw-i*2*tr.hw/n,x1=x0-2*tr.hw/n;c.quadraticCurveTo((x0+x1)/2,tr.b+T.h*.035,x1,tr.b)}
      c.bezierCurveTo(T.x-tr.hw*.75,tr.b-(tr.b-tr.t)*.2,T.x-tr.hw*.3,tr.t+(tr.b-tr.t)*.4,T.x,tr.t);c.fill();
      c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.moveTo(T.x,tr.t);c.bezierCurveTo(T.x-tr.hw*.3,tr.t+(tr.b-tr.t)*.4,T.x-tr.hw*.7,tr.b-(tr.b-tr.t)*.2,T.x-tr.hw*.9,tr.b);c.lineTo(T.x-tr.hw*.3,tr.b);c.closePath();c.fill()});
    c.strokeStyle='rgba(255,215,120,.8)';c.lineWidth=2.4;c.lineCap='round';S.tri.forEach(tr=>{c.beginPath();c.moveTo(T.x-tr.hw*.78,tr.b-(tr.b-tr.t)*.32);c.bezierCurveTo(T.x-tr.hw*.3,tr.b-(tr.b-tr.t)*.02,T.x+tr.hw*.3,tr.b-(tr.b-tr.t)*.12,T.x+tr.hw*.82,tr.b-(tr.b-tr.t)*.5);c.stroke()});
    const gs=T.w/170;[[-.58,40,30,'#ff6b81','#c8162f','#ffd27a'],[-.3,32,46,'#6aa8ff','#2f5fc0','#fff'],[.08,48,28,'#b48cf0','#6a3fb8','#ffd27a'],[.36,32,36,'#ffe08a','#e0a83a','#d62839'],[.6,26,22,'#5fd6a0','#1f8a5e','#fff']]
      .forEach(([f,w,h,a,b2,rib])=>gift(c,T.x+f*T.w*.95,T.b+2,w*gs*1.4,h*gs*1.4,a,b2,rib));
    snowman(c,S.sm.x,S.sm.b,S.sm.s);
  },
  front(){
    for(const o of S.orn){const a=.55+.45*Math.sin(t*2.6+o.p);glow(cx,o.x,o.y,o.r*3.4,o.c,.45*a);cx.fillStyle=rgrad(cx,o.x,o.y,o.r,'#ffffff',o.c,-.4,-.45);cx.globalAlpha=.75+.25*a;circ(cx,o.x,o.y,o.r)}cx.globalAlpha=1;
    const T=S.tree,sy=T.top-6;glow(cx,T.x,sy,52+8*Math.sin(t*2),'#ffd27a',.55);softStar(cx,T.x,sy,17,8,'#ffe08a');cx.fillStyle='rgba(255,255,255,.6)';circ(cx,T.x-3,sy-4,3);
    {const wind=Math.sin(t*.2)*.6;
      for(const f of S.fl){if(!reduce){f.y+=.3+f.z*1.2;f.x+=(wind+Math.sin(t+f.p)*.35)*(.4+f.z)}
        if(f.y>H+8){f.y=-8;f.x=R(0,W)}if(f.x>W+8)f.x=-8;if(f.x<-8)f.x=W+8;
        const r=2+f.z*5;cx.globalAlpha=.45+f.z*.55;cx.drawImage(flake,f.x-r,f.y-r,r*2,r*2)}cx.globalAlpha=1}
  }
};
function startFly(){const F=S.fly;F.on=true;F.t0=t;F.dir=Math.random()<.5?1:-1;F.s=Math.max(.7,Math.min(1.7,W/900))*R(.75,1.15);F.v=R(70,130);F.y=H*R(.14,.4);F.k=R(-.08,.16);S.trail=[]}
function drawTrail(){for(const p of S.trail){p.a-=.0075;p.y+=.15;if(p.a>0){cx.globalAlpha=p.a;cx.drawImage(flake,p.x-p.r*2,p.y-p.r*2,p.r*4,p.r*4);cx.fillStyle='#ffe7a8';circ(cx,p.x,p.y,p.r*.5)}}cx.globalAlpha=1}
function seed(){
  dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;
  cv.width=layer.width=Math.round(W*dpr);cv.height=layer.height=Math.round(H*dpr);
  cx.setTransform(dpr,0,0,dpr,0,0);lc.setTransform(dpr,0,0,dpr,0,0);
  S={};S.skyG=vgrad(cx,0,H,scene.sky);scene.setup();lc.clearRect(0,0,W,H);scene.build(lc);
}
function draw(){cx.fillStyle=S.skyG;cx.fillRect(0,0,W,H);scene.back();cx.drawImage(layer,0,0,W,H);scene.front()}
function frame(){t+=1/60;draw();raf=requestAnimationFrame(frame)}
let rt=0,lastW=0,lastH=0;
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!running&&!cv.isConnected)return;if(innerWidth===lastW&&Math.abs(innerHeight-lastH)<80)return;lastW=innerWidth;lastH=innerHeight;seed();if(!running)draw()},150)});
document.addEventListener('visibilitychange',()=>{if(!window.XmasScene.on)return;if(document.hidden){cancelAnimationFrame(raf);running=false}else api.start()});
const api={on:false,
  start(){api.on=true;cv.style.display='block';if(!W){lastW=innerWidth;lastH=innerHeight;seed()}if(reduce){draw();return}if(running)return;running=true;raf=requestAnimationFrame(frame)},
  stop(){api.on=false;running=false;cancelAnimationFrame(raf);cv.style.display='none'}};
window.XmasScene=api;
})();
