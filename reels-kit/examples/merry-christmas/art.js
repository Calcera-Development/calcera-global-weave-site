/* Christmas art, all a pure function of t. Drawn on one canvas behind the words. */
(function(){
const {p,spring,lerp,clamp,rng,beat}=E;
const C={blue:'#1560BD',deep:'#0B2F68',night:'#08244F',mid:'#114A95',tint:'#EEF4FC',amber:'#FFB648',cream:'#FFE3B0',white:'#fff'};
const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const x=h(a),y=h(b);return `rgb(${x.map((v,i)=>Math.round(lerp(v,y[i],k))).join(',')})`};
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function circ(c,x,y,r,f){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill()}
function glow(c,x,y,r,a,col='255,182,72'){if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}

/* The brand dot grid. At t=0 it is the usual grid; then the dots let go and become the snow. */
const dots=[];{const r=rng(7);for(let y=-17;y<1940;y+=34)for(let x=-17;x<1100;x+=34){const a=r(),b=r(),d=r(),e=r();dots.push({x,y,flake:a<.15,d:.3+b*1.0,v:120+d*170,r:3+e*5,ph:b*6.28,am:8+d*16})}}
function snow(c,t){for(const k of dots){const u=t-k.d;let {x,y}=k,r=1.7,a=.17;
  if(u>0){const g=1-Math.exp(-u*2.2);y+=k.v*(u-g/2.2);x+=Math.sin(u*1.1+k.ph)*k.am*g-Math.sin(k.ph)*0;
    if(k.flake){r=lerp(1.7,k.r,p(u,0,.7,'out3'));a=lerp(.17,.85,p(u,0,.7,'out3'))}else{a=.17*(1-p(u,0,.8,'linear'))}
    y=((y+20)%1960+1960)%1960-20}
  if(u>0){const dx=Math.max(100-x,0,x-900),dy=Math.max(280-y,0,y-770);a*=lerp(.16,1,clamp(Math.hypot(dx,dy)/110))}
  if(a>.01){c.globalAlpha=a;circ(c,x,y,r,'#fff')}}c.globalAlpha=1}

function hill(c,y0,amp,ph,f){c.beginPath();c.moveTo(0,1920);for(let x=0;x<=1080;x+=12)c.lineTo(x,y0+Math.sin(x/260+ph)*amp+Math.sin(x/110+ph*2)*amp*.25);c.lineTo(1080,1920);c.closePath();c.fillStyle=f;c.fill()}

/* Village */
const H=[{x:-40,w:230,h:300,y:1500,roof:120,win:[[45,110],[135,110],[45,205],[135,205]]},
 {x:215,w:210,h:215,y:1520,roof:135,win:[[40,95],[122,95]],chim:1},
 {x:455,w:240,h:370,y:1530,roof:150,win:[[45,80],[145,80],[45,175],[145,175],[95,-32]],door:1},
 {x:725,w:200,h:235,y:1525,roof:125,win:[[35,100],[117,100]],chim:1},
 {x:950,w:210,h:320,y:1505,roof:125,win:[[40,90],[40,185]]}];
const order=[];H.forEach((h,i)=>h.win.forEach((w,j)=>order.push([i,j])));{const r=rng(3);for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}
function village(c,t,night,T0,step){
  hill(c,1440,34,1.2,mix('#3F83D6','#123C7C',night));
  H.forEach((h,i)=>{const top=h.y-h.h,body=i%2?mix('#0F4A97','#0C3575',night):mix(C.deep,'#0A2B61',night);
    if(h.chim){rr(c,h.x+h.w*.68,top-h.roof*.95,34,90,4,body);rr(c,h.x+h.w*.68-6,top-h.roof*.95-12,46,20,10,'#fff')}
    c.fillStyle=body;c.fillRect(h.x,top,h.w,h.h+60);
    c.beginPath();c.moveTo(h.x-6,top+2);c.lineTo(h.x+h.w/2,top-h.roof);c.lineTo(h.x+h.w+6,top+2);c.closePath();c.fill();
    c.strokeStyle=mix('#FFFFFF','#DCE8F8',night);c.lineWidth=26;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(h.x-16,top+8);c.lineTo(h.x+h.w/2,top-h.roof);c.lineTo(h.x+h.w+16,top+8);c.stroke();
    if(h.door){const dx=h.x+h.w/2-29;rr(c,dx,h.y-96,58,130,[29,29,0,0],mix('#1C63BE','#1C5FB4',night));c.strokeStyle=C.amber;c.lineWidth=6;c.beginPath();c.arc(dx+29,h.y-58,13,0,7);c.stroke()}
    h.win.forEach((w,j)=>{const n=order.findIndex(o=>o[0]===i&&o[1]===j),k=p(t,T0+n*step,.16,'out3');
      const wx=h.x+w[0],wy=top+w[1],W=50,HH=62;glow(c,wx+W/2,wy+HH/2,120,.42*k);
      rr(c,wx,wy,W,HH,8,mix(night>.5?'#071D42':'#0A2857',C.amber,k));
      if(k>0){c.globalAlpha=k;rr(c,wx+6,wy+6,W-12,HH-12,4,C.cream);c.globalAlpha=1}
      c.fillStyle=mix('#0D3677','#B9701A',k);c.fillRect(wx+W/2-2.5,wy+3,5,HH-6);c.fillRect(wx+3,wy+HH/2-2.5,W-6,5)})});
  hill(c,1528,22,.2,mix('#FFFFFF','#C9DAF2',night));hill(c,1660,30,2.4,mix('#E3EDFA','#AFC7E8',night))}

/* Table */
function table(c,t,T0,b){
  c.fillStyle='#0D3A7D';c.fillRect(0,0,1080,1920);glow(c,540,1050,760,.20);
  // window, snow outside
  rr(c,330,790,420,270,24,'#F4F8FE');rr(c,346,806,388,238,14,'#0A2A5E');c.save();c.beginPath();c.roundRect(346,806,388,238,14);c.clip();snow(c,t);c.restore();c.fillStyle='#F4F8FE';c.fillRect(534,806,12,238);c.fillRect(346,919,388,12);
  rr(c,310,1046,460,26,13,'#fff');
  // string lights
  const L=[];for(let i=0;i<=16;i++){const x=i*1080/16,s=(x%360)/360;L.push([x,745+Math.sin(s*Math.PI)*46])}
  c.strokeStyle='#082657';c.lineWidth=5;c.beginPath();for(let x=0;x<=1080;x+=8){const y=745+Math.sin((x%360)/360*Math.PI)*46;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  L.forEach(([x,y],i)=>{glow(c,x,y+16,46,.5);c.beginPath();c.ellipse(x,y+16,10,14,0,0,7);c.fillStyle=i%2?'#fff':C.amber;c.fill()});
  const TY=1400;
  const drop=(i,f)=>{const s=T0-.1+i*b/2,k=spring(t-s,.72,17);if(t<s)return;c.save();c.globalAlpha=clamp((t-s)/.07);c.translate(0,lerp(-130,0,k));f();c.restore()};
  // table cloth first so dishes sit on it
  rr(c,40,TY-14,1000,560,[26,26,0,0],'#FFFFFF');c.fillStyle='#E3EDFA';c.fillRect(40,TY+48,1000,520);for(let x=40;x<1040;x+=100){c.beginPath();c.arc(x+50,TY+46,50,0,Math.PI);c.fillStyle='#fff';c.fill()}
  const base=TY-6;
  const plate=(x,w)=>{rr(c,x-w/2,base-14,w,18,9,'#BFD3EE')};
  drop(0,()=>{ // roast
    plate(540,330);c.fillStyle='#C97A2B';c.beginPath();c.ellipse(540,base-72,118,72,0,0,7);c.fill();c.beginPath();c.ellipse(622,base-46,58,34,-.5,0,7);c.fill();c.strokeStyle='#C97A2B';c.lineWidth=20;c.lineCap='round';c.beginPath();c.moveTo(660,base-64);c.lineTo(692,base-86);c.stroke();circ(c,694,base-94,14,'#fff');circ(c,704,base-82,14,'#fff');
    c.strokeStyle='#F0B565';c.lineWidth=11;c.beginPath();c.arc(520,base-60,78,3.6,4.7);c.stroke();[[410,16],[440,13],[668,14]].forEach(([x,r],i)=>circ(c,x,base-14-r,r,i==1?C.amber:'#2E7BD6'))});
  drop(1,()=>{ // pudding
    plate(225,190);c.fillStyle='#7A4524';c.beginPath();c.arc(225,base-16,78,Math.PI,0);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(166,base-68);c.quadraticCurveTo(225,base-128,284,base-68);c.quadraticCurveTo(272,base-38,254,base-58);c.quadraticCurveTo(238,base-24,220,base-58);c.quadraticCurveTo(198,base-34,190,base-58);c.quadraticCurveTo(174,base-48,166,base-68);c.fill();circ(c,216,base-106,12,C.amber);circ(c,236,base-104,12,C.amber)});
  drop(2,()=>{ // cake
    rr(c,846,base-26,16,24,4,'#BFD3EE');rr(c,764,base-38,180,16,8,'#BFD3EE');rr(c,782,base-128,144,92,[14,14,4,4],'#fff');c.fillStyle='#1560BD';c.fillRect(782,base-86,144,14);for(let i=0;i<4;i++)circ(c,802+i*35,base-134,13,C.amber)});
  // candles, lit on the beat
  [[95,150],[365,205],[985,170],[735,185]].forEach(([x,h],i)=>{const k=p(t,T0+b+i*b/2,.18,'out3');rr(c,x-28,base-12,56,16,8,'#8FB2E0');rr(c,x-12,base-h,24,h-8,5,'#F4F8FE');glow(c,x,base-h-30,170,.55*k);
    if(k>0){c.save();c.translate(x,base-h-4);c.scale(k,k);c.fillStyle=C.amber;c.beginPath();c.moveTo(0,-54);c.quadraticCurveTo(24,-18,0,0);c.quadraticCurveTo(-24,-18,0,-54);c.fill();c.fillStyle='#FFF3DA';c.beginPath();c.ellipse(0,-14,6,12,0,0,7);c.fill();c.restore()}})}

/* Laptop */
function laptop(c,t,T0,b){
  const on=p(t,T0+b*.75,.18,'out3'),shut=p(t,T0+b*2,.34,'in3'),dark=p(t,T0+b*2+.26,.2,'out3');
  c.fillStyle=mix('#0D3A7D',C.night,dark);c.fillRect(0,0,1080,1920);snow(c,t);
  c.fillStyle=mix('#15509F','#0D3270',dark);c.fillRect(0,1392,1080,528);c.fillStyle=mix('#2C70C6','#174687',dark);c.fillRect(0,1392,1080,10);
  const cx=500,by=1384,W=690,Hh=452*(1-shut),sk=30*shut;
  glow(c,cx,1160,620,.30*(1-dark),'160,200,255');
  if(Hh>6){c.save();c.beginPath();c.moveTo(cx-W/2-sk,by-Hh);c.lineTo(cx+W/2+sk,by-Hh);c.lineTo(cx+W/2,by);c.lineTo(cx-W/2,by);c.closePath();c.fillStyle='#061C40';c.fill();c.restore();
    c.save();c.translate(cx,by);c.scale(1+sk/W,1-shut);c.translate(-cx,-by);
    rr(c,cx-W/2,by-452,W,452,[26,26,0,0],'#061C40');rr(c,cx-W/2+20,by-432,W-40,412,12,'#EEF4FC');
    c.fillStyle='#1A2640';c.font='800 58px Bricolage';c.textBaseline='middle';c.fillText('Out of office',cx-W/2+62,by-300);
    // toggle
    const tx=cx+W/2-196,ty=by-336;rr(c,tx,ty,128,72,36,mix('#C3CEDF',C.amber,on));circ(c,tx+36+56*spring(t-(T0+b*.75),.8,20),ty+36,28,'#fff');
    rr(c,cx-W/2+62,by-206,W-124,3,1,'#D3DFF1');
    [[.62,by-168],[.44,by-122]].forEach(([w,y])=>rr(c,cx-W/2+62,y,(W-124)*w,20,10,'#C9D7EC'));c.restore()}
  rr(c,cx-W/2-50,by-6,W+100,30,[6,6,18,18],'#BFD3EE');rr(c,cx-70,by-6,140,10,[0,0,8,8],'#8FB2E0');
  if(shut>.9)rr(c,cx-W/2-8,by-20,W+16,16,8,'#8FA9CC');
  // mug
  const mx=930;c.strokeStyle='#fff';c.lineWidth=15;c.beginPath();c.arc(mx+52,by-46,27,-1.5,1.5);c.stroke();rr(c,mx-56,by-104,112,128,[8,8,30,30],'#fff');rr(c,mx-56,by-68,112,26,0,C.amber);
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=8;c.lineCap='round';[-22,18].forEach((dx,i)=>{c.beginPath();for(let s=0;s<=1;s+=.05){const y=by-126-s*96,x=mx+dx+Math.sin(s*6+t*2.4+i)*11*s;s?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()});
  return dark}

/* Tree */
const CX=540,tiers=[[905,1130,175],[1025,1290,255],[1165,1455,335],[1320,1620,415]];
const bulbs=[];tiers.forEach(([a,b2,w],i)=>{const n=5+i*2;for(let j=0;j<n;j++){const u=j/(n-1)*2-1,yy=lerp(a,b2,.70),half=w*.70*.86;bulbs.push([CX+u*half,yy+(1-u*u)*42-6,i,j])}});
bulbs.sort((a,b)=>b[2]-a[2]||(b[2]%2?a[3]-b[3]:b[3]-a[3]));
function star(c,x,y,R,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();for(let i=0;i<10;i++){const r=i%2?R*.46:R,a=-Math.PI/2+i*Math.PI/5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fillStyle=C.amber;c.strokeStyle=C.amber;c.lineJoin='round';c.lineWidth=R*.2;c.fill();c.stroke();c.restore()}
function tree(c,t,T0,TS,b,o={}){
  const step=(TS-T0-.1)/bulbs.length,full=p(t,TS,.5,'out3');
  if(!o.bare){c.fillStyle=mix(C.night,C.deep,p(t,T0,1.8,'out2'));c.fillRect(0,0,1080,1920)}
  if(!o.bare)glow(c,CX,1290,720,.04+.12*p(t,T0,TS-T0,'linear')+.06*full);
  if(!o.bare){snow(c,t);hill(c,1560,26,2.0,'#8FB2E0')}
  rr(c,CX-38,1590,76,120,8,'#5B3A22');
  for(let i=3;i>=0;i--){const [a,y,w]=tiers[i];const path=()=>{c.beginPath();c.moveTo(CX,a-10);c.quadraticCurveTo(CX+w*.42,lerp(a,y,.62),CX+w,y-14);c.quadraticCurveTo(CX+w*.98,y+22,CX+w*.86,y+16);const n=5;for(let j=0;j<n;j++){const x0=CX+w*.86-(w*1.72/n)*j,x1=x0-w*1.72/n;c.quadraticCurveTo((x0+x1)/2,y+58,x1,y+16)}c.quadraticCurveTo(CX-w*.98,y+22,CX-w,y-14);c.quadraticCurveTo(CX-w*.42,lerp(a,y,.62),CX,a-10);c.closePath()};
    c.save();c.shadowColor='rgba(4,20,50,.45)';c.shadowBlur=26;c.shadowOffsetY=14;path();c.fillStyle=['#2F7FDD','#2470CC','#1B63BC','#1556A6'][i];c.fill();c.restore()}
  // garland + bulbs
  tiers.forEach(([a,y,w],i)=>{const yy=lerp(a,y,.70),half=w*.70*.86;c.strokeStyle='rgba(6,28,64,.55)';c.lineWidth=5;c.beginPath();for(let u=-1;u<=1.001;u+=.05){const X=CX+u*half,Y=yy+(1-u*u)*42-10;u>-1?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()});
  bulbs.forEach(([x,y,i,j],n)=>{const k=p(t,T0+n*step,.14,'out3');glow(c,x,y+6,64,.62*k,j%2?'255,255,255':'255,182,72');circ(c,x,y+6,lerp(10,15,k),mix('#0D3677',j%2?'#FFFFFF':C.amber,k))});
  if(!o.bare){hill(c,1668,20,.6,'#E3EDFA');hill(c,1770,22,2.6,'#C9DAF2')}
  // gifts
  [[250,150,130,'#fff',C.amber],[700,190,150,C.amber,'#fff'],[590,110,96,'#2F7FDD','#fff']].forEach(([x,w,h,f,r],i)=>{const s=TS+b*(i+1),k=spring(t-s,.7,15);if(t<s)return;const gy=1716;c.save();c.translate(x+w/2,gy);c.scale(k,k);c.translate(-w/2,0);rr(c,0,-h,w,h,10,f);c.fillStyle=r;c.fillRect(w/2-11,-h,22,h);c.strokeStyle=r;c.lineWidth=11;c.beginPath();c.ellipse(w/2-24,-h-14,24,14,.4,0,7);c.stroke();c.beginPath();c.ellipse(w/2+24,-h-14,24,14,-.4,0,7);c.stroke();c.restore()});
  // star
  const ks=spring(t-TS+.08,.62,13);if(t>TS-.08){if(!o.bare)glow(c,CX,890,260,.5*full);const q=p(t,TS,.6,'out3');if(q<1)for(let i=0;i<12;i++){const a=i*Math.PI/6+.26,r0=70+150*q,r1=r0+60*(1-q);c.strokeStyle=`rgba(255,227,176,${1-q})`;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(CX+Math.cos(a)*r0,890+Math.sin(a)*r0);c.lineTo(CX+Math.cos(a)*r1,890+Math.sin(a)*r1);c.stroke()}star(c,CX,890,54*ks,(1-ks)*-1.2)}}
window.ART={C,mix,snow,village,table,laptop,tree,H,winXY:(i,j)=>{const h=H[i];return [h.x+h.win[j][0]+25,h.y-h.h+h.win[j][1]+31]}};
})();
