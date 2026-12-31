/* a drawn object for each project page: boxes on one canvas, opened by the scroll, in the manner of the PC on the home page */
(()=>{const cv=document.querySelector('.scene canvas');if(!cv)return;
const root=document.documentElement,sc=cv.closest('.scene'),say=sc.querySelector('.say'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;root.classList.add('dr');if(!still)root.classList.add('mv');
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ph=(s,a,b)=>cl((s-a)/(b-a)),io=t=>t*t*(3-2*t),out=t=>1-(1-t)**3;
const TONES={'light':['#ffffff','#f4f7fa','#dce3e9','#f1f4f7','#e6ebf0','#cfd8df','#ffffff','#fdfefe','#dfe7ed','rgba(17,21,26,.5)','#20272e','#0b7896','#0a5468','#8b98a3','#0b7896','#ffffff','#7d8a95','#11151a','#9aa7b1','#17667f','#11151a','#47525c','#c9d2da','#ffffff','#e3e9ee','#d5dde4','#3f93ab','#7cc8dc','#4aa6bf','#2f8aa5','#4aa6bf','#2f8aa5','#c6e6f0','#a3d2e0','#7fbbcc','#28515f','rgba(255,255,255,.97)','#b4c0ca','#ffffff','#c3cdd5','#ffffff'],'dark':['#272a2e','#191c21','#0d1015','#191c20','#101317','#05070a','#edf4f9','#dbe5ed','#b9c8d4','rgba(237,244,249,.36)','#c3d1dc','#6fe0ff','#b9f1ff','#5d6a75','#e2faff','#373a3e','#76848f','#11151a','#8b99a4','#17667f','#11151a','#a3b3c0','#04070b','#2a2d32','#3f4247','#0c0f14','#1f6f8a','#3b9dbb','#17667f','#104c60','#175064','#0e3644','#cfdfe9','#aec3d1','#8299a9','#33454f','rgba(18,21,25,.97)','#474a4f','#32353a','#000207','#05070a']};let Q,F,D,P,LN,TX,HOT,HL;const tone=()=>{Q=TONES[root.dataset.mode=='dark'?'dark':'light'];F=[Q[0],Q[1],Q[2]];D=[Q[3],Q[4],Q[5]];P=[Q[6],Q[7],Q[8]];LN=Q[9];TX=Q[10];HOT=Q[11];HL=Q[12]};tone();
let g,W,H,small,cam,rev=still?1:0,cur=0,tar=0,mx=0,mt=0,run=0;
const cx=(a,b,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],t))).join()})`},hot=t=>t>0?cx(Q[13],HOT,t):LN;
const pt=(x,y,z)=>[cam.x0+(x*cam.cy-y*cam.sy)*cam.S,cam.y0-(z*cam.cp+(x*cam.sy+y*cam.cy)*cam.sp)*cam.S];
const quad=(a,f,st,al=1)=>{g.beginPath();a.forEach((p,i)=>i?g.lineTo(...pt(...p)):g.moveTo(...pt(...p)));g.closePath();g.globalAlpha=al*rev;if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=cam.w;g.stroke()}};
/* the turn is always to the left, so a box shows its front, its right side and its top */
const box=(x,y,z,w,d,h,c=F,st=LN,al=1)=>{const X=x+w,Y=y+d,Z=z+h;quad([[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]],c[2],st,al);quad([[x,y,z],[X,y,z],[X,y,Z],[x,y,Z]],c[1],st,al);quad([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],c[0],st,al)};
const on=(o,u,v,fn)=>{const[p,q]=pt(...o),c=cam,k=a=>[(a[0]*c.cy-a[1]*c.sy)*c.S,-(a[2]*c.cp+(a[0]*c.sy+a[1]*c.cy)*c.sp)*c.S];g.save();g.transform(...k(u),...k(v),p,q);fn();g.restore()};
const face=(x,y,z,fn)=>on([x,y,z],[1,0,0],[0,0,-1],fn),flat=(x,y,z,fn)=>on([x,y,z],[1,0,0],[0,-1,0],fn);
const word=(t,x,y,s,c=TX,a=1,al='left',w=460)=>{g.globalAlpha=a*rev;g.fillStyle=c;g.textAlign=al;g.font=`${w} ${s}px Ysa,Yf,sans-serif`;g.fillText(t,x,y)};
const rule=(a,c=LN,w=1,al=1)=>{g.globalAlpha=al*rev;g.strokeStyle=c;g.lineWidth=w*cam.w/cam.S;g.beginPath();a.forEach(([x,y,X,Y])=>{g.moveTo(x,y);g.lineTo(X,Y)});g.stroke()};
const beam=(p,a=1)=>{if(p.length<2)return;[[7,.16],[2.6,1]].forEach(([w,k])=>{g.globalAlpha=a*k*rev;g.strokeStyle=k<1?HOT:Q[14];g.lineWidth=w*Math.max(1,cam.S);g.beginPath();p.forEach((v,i)=>i?g.lineTo(...pt(...v)):g.moveTo(...pt(...v)));g.stroke()})};
const ring=(x,y,z,r,f,st,al=1)=>{const[p,q]=pt(x,y,z);g.beginPath();g.ellipse(p,q,r*cam.S,r*cam.S*cam.sp,0,0,7);g.globalAlpha=al*rev;if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=cam.w;g.stroke()}};
const cyl=(x,y,z,r,h,c=F,st=LN,al=1)=>{const[p,q]=pt(x,y,z),t=pt(x,y,z+h)[1],R=r*cam.S,e=R*cam.sp;g.beginPath();g.ellipse(p,q,R,e,0,0,Math.PI);g.lineTo(p-R,t);g.ellipse(p,t,R,e,0,Math.PI,0,true);g.closePath();g.globalAlpha=al*rev;g.fillStyle=c[1];g.fill();g.strokeStyle=st;g.lineWidth=cam.w;g.stroke();ring(x,y,z+h,r,c[0],st,al)};
const dome=(x,y,z,r,st,al=1)=>{const[p,q]=pt(x,y,z),R=r*cam.S;g.beginPath();g.ellipse(p,q,R,R*cam.sp,0,0,Math.PI);g.arc(p,q,R,Math.PI,0);g.closePath();g.globalAlpha=al*rev;const k=g.createLinearGradient(p-R,0,p+R,0);k.addColorStop(0,Q[4]);k.addColorStop(.34,Q[15]);k.addColorStop(1,Q[2]);g.fillStyle=k;g.fill();g.strokeStyle=st;g.lineWidth=cam.w;g.stroke();cyl(x,y,z+r*.985,7,12,F,HOT,al)};

/* each scene: middle, turn, tilt and size [wide, tall] at the start and once open, then how it is drawn */
const S={
/* the layers a question goes through, and back */
pylon:{a:[[210,150,165],-.6,.42,[560,500]],b:[[210,150,300],-.5,.34,[580,790]],draw(o,s){
  const N=[['SAP Business One',104],['Lookups, read-only',48],['AI model',48],['Sign-in',48],['Chat',48]],u=ph(s,.55,1.2)*2;let z=0;const top=[];
  N.forEach(([t,h],i)=>{const gap=i?mix(4,72,o):0,heat=u>0?cl(1-Math.abs((u<1?4-u*4.4:(u-1)*4.4)-i)*1.1)+(u>1.9&&i==4?1:0):0;z+=gap;
    if(i&&o>.05&&u>0){const L=k=>[318,62,k],p=top[i-1],dn=u<1?cl(u*4.4-(4-i)):1,up=u>1?cl((u-1)*4.4-(i-1)):0,a=L(z),b=L(mix(z,p,dn));if(dn>0&&up<1)beam([a,b],u<1?1:.35);if(up>0)beam([L(p),L(mix(p,z,up))])}
    box(0,0,z,420,300,h,F,hot(cl(heat)));face(0,0,z+h,()=>{if(i==0){word(t,22,44,31);rule([[22,64,398,64],[22,76,398,76],[22,88,398,88]])}else word(t,22,h/2+9,28,heat>.3?HL:TX)});
    flat(0,0,z+h,()=>{if(i==2)[120,300].forEach((x,j)=>{g.save();g.translate(x,-150);g.rotate(s*6*(j?-1:1));g.globalAlpha=rev;g.strokeStyle=hot(cl(heat));g.lineWidth=1.1*cam.w/cam.S;g.beginPath();g.arc(0,0,74,0,7);g.moveTo(18,0);g.arc(0,0,18,0,7);for(let k=0;k<9;k++){const q=k*.698;g.moveTo(Math.cos(q)*18,Math.sin(q)*18);g.quadraticCurveTo(Math.cos(q+.4)*48,Math.sin(q+.4)*48,Math.cos(q+.34)*70,Math.sin(q+.34)*70)}g.stroke();g.restore()});
      if(i==1){const r=[];for(let a=0;a<9;a++)for(let b=0;b<6;b++){const x=24+a*42,y=-24-b*44;r.push([x,y,x+28,y],[x+28,y,x+28,y-24],[x+28,y-24,x,y-24],[x,y-24,x,y])}rule(r,LN,.8);}
      if(i==3){g.globalAlpha=rev;g.strokeStyle=hot(cl(heat));g.lineWidth=1.2*cam.w/cam.S;g.beginPath();g.arc(210,-150,52,0,7);g.moveTo(186,-152);g.lineTo(204,-134);g.lineTo(238,-172);g.stroke()}
      if(i==4){word('Who owes us the most',30,-186,29);word('overdue money?',30,-146,29);const n=ph(u,1.86,2);if(n>0||still)word('$10,633,448.06',30,-70,44,HL,still?1:n);else rule([[30,-70,150+90*Math.sin(s*9)**2,-70]],HOT,1.6)}});
    z+=h;top[i]=z})}},
/* one run writes a quotation for every client, and the mailer sends them */
mailer:{a:[[225,150,150],-.55,.36,[600,500]],b:[[330,110,235],-.5,.3,[860,620]],draw(o,s){
  const n=17,q=ph(s,.55,1.2),sheet=(x,y,z,al,i)=>{quad([[x,y,z],[x+200,y,z],[x+200,y,z+270],[x,y,z+270]],P[1],Q[16],al);face(x,y,z+270,()=>{g.globalAlpha=al*rev;g.fillStyle=Q[17];g.fillRect(16,18,58,9);rule([[16,58,130,58],[16,72,104,72],[16,104,184,104],[16,122,184,122],[16,140,184,140],[16,158,184,158],[16,176,184,176],[120,226,184,226]],Q[18],1,al);g.fillStyle=Q[19];g.globalAlpha=al*rev;g.fillRect(132,196,52,8);if(i==0||i>90)word('Quotation',16,48,17,Q[20],al)})};
  quad([[0,300,0],[450,300,0],[450,300,110],[0,300,110]],Q[5],LN);quad([[0,0,0],[0,300,0],[0,300,110],[0,0,110]],Q[4],LN);
  const fly=[];for(let i=n-1;i>=0;i--){const r=out(cl(o*1.7-(n-1-i)*.04)),k=n-1-i,f=io(cl(q*2.1-k*.17)),y=22+i*16,z=6+r*(38+i*7.5),x=125;f>0?fly.push([k,f,y,z,x]):sheet(x,y,z,1,i)}
  quad([[450,0,0],[450,300,0],[450,300,110],[450,0,110]],Q[2],LN);quad([[0,0,0],[450,0,0],[450,0,110],[0,0,110]],Q[1],LN);face(0,0,110,()=>{word('Quotation app',22,46,27);word('Word and Excel',22,76,19,Q[21]);rule([[330,40,428,40],[330,54,428,54],[330,68,390,68]],HOT)});
  fly.reverse().forEach(([k,f,y,z,x])=>sheet(x+f*(330+k*56),y,z+Math.sin(f*2.2)*150+f*70-k*9*f,1-ph(f,.985,1)*0,99))}},
/* a drawer for each role */
crm:{a:[[150,120,225],-.62,.3,[620,560]],b:[[170,-40,225],-.62,.42,[680,680]],draw(o,s){
  const R=[['Staff accounts','Admin'],['Tickets','Support'],['Customers','Staff']];
  quad([[300,0,0],[300,360,0],[300,360,450],[300,0,450]],F[2],LN);quad([[0,0,0],[300,0,0],[300,0,450],[0,0,450]],Q[22],LN);quad([[0,0,450],[300,0,450],[300,360,450],[0,360,450]],F[0],LN);
  R.forEach(([t,r],i)=>{const e=io(cl(o*1.9-(2-i)*.42)),y=-e*250,z=14+i*146,h=130,lit=ph(s,.62+(2-i)*.14,.76+(2-i)*.14),st=hot(lit);
    if(e>0){quad([[14,y,z],[14,0,z],[14,0,z+h-26],[14,y,z+h-26]],Q[22],LN);quad([[14,0,z+4],[286,0,z+4],[286,y,z+4],[14,y,z+4]],Q[22],null);
      const m=Math.floor(e*13);for(let c=0;c<m;c++){const Y=-10-c*18;if(Y<y+10)break;const u=(c*7+i*3)%5,ht=z+h-10-(c%3)*5;quad([[30,Y,z+8],[270,Y,z+8],[270,Y,ht],[30,Y,ht]],Q[23],LN);quad([[36+u*46,Y,ht],[80+u*46,Y,ht],[80+u*46,Y,ht+13],[36+u*46,Y,ht+13]],i==1&&c%4==0?Q[11]:Q[24],LN)}
      quad([[286,y,z],[286,0,z],[286,0,z+h-26],[286,y,z+h-26]],F[2],LN)}
    quad([[10,y,z],[290,y,z],[290,y,z+h],[10,y,z+h]],F[1],st);face(10,y,z+h,()=>{word(t,20,48,30,lit>.4?HL:TX);word(r,20,82,21,Q[21]);g.globalAlpha=rev;g.strokeStyle=st;g.lineWidth=1.4*cam.w/cam.S;g.beginPath();g.roundRect(196,62,64,16,8);g.stroke()})})}},
/* parts come together into a PC */
build:{a:[[120,-190,225],-.6,.3,[1040,790]],b:[[215,60,225],-.5,.26,[620,600]],draw(o,s){
  const e=1-io(ph(s,.12,.85)),q=ph(s,.62,.8),fan=(x,y,z,r,st)=>face(x,y,z,()=>{g.globalAlpha=rev;g.strokeStyle=st;g.lineWidth=1.1*cam.w/cam.S;g.beginPath();g.arc(0,0,r,0,7);g.moveTo(r*.26,0);g.arc(0,0,r*.26,0,7);for(let k=0;k<9;k++){const a=k*.698+s*5;g.moveTo(Math.cos(a)*r*.26,Math.sin(a)*r*.26);g.quadraticCurveTo(Math.cos(a+.4)*r*.66,Math.sin(a+.4)*r*.66,Math.cos(a+.34)*r*.94,Math.sin(a+.34)*r*.94)}g.stroke()}),tag=(t,x,y,z,n=20)=>face(x,y,z,()=>word(t,0,0,n,TX));
  quad([[0,200,0],[450,200,0],[450,200,450],[0,200,450]],Q[4],LN);quad([[0,0,0],[0,200,0],[0,200,450],[0,0,450]],Q[25],LN);quad([[0,0,0],[450,0,0],[450,200,0],[0,200,0]],Q[25],LN);
  const M=(x,y,z)=>[x*e,y*e,z*e];
  const L=[[-150*e+186,()=>{const[X,y,Z]=M(-20,-150,30).map((v,i)=>v+[0,186,0][i]);box(14+X,y,130+Z,250,8,300,D,LN);face(14+X,y,430+Z,()=>{const r=[];for(let i=0;i<8;i++)r.push([18,196+i*7,90+i*4,196+i*7],[90+i*4,196+i*7,112+i*4,218+i*7]);for(let i=0;i<7;i++)r.push([150+i*6,130,150+i*6,186]);for(let i=0;i<6;i++)r.push([20,30+i*9,64,30+i*9]);rule(r,Q[26],.9,.9);g.strokeStyle=hot(ph(s,.1,.5));g.lineWidth=1.5*cam.w/cam.S;g.globalAlpha=rev;g.strokeRect(82,58,70,70);word('Motherboard',14,288,22)})}],
    [-560*e+174,()=>{const[X,y,Z]=M(30,-560,170).map((v,i)=>v+[0,174,0][i]);box(99+X,y,305+Z,64,12,64,F,hot(ph(s,.1,.5)));face(99+X,y,305+Z,()=>word('Processor',32,24,22,TX,ph(e,.05,.3),'center'))}],
    [-420*e+146,()=>{const[X,y,Z]=M(210,-420,120).map((v,i)=>v+[0,146,0][i]);[196,214].forEach(x=>box(x+X,y,290+Z,8,40,124,F));face(196+X,y,290+Z,()=>word('Memory',14,26,22,TX,ph(e,.05,.3),'center'))}],
    [-420*e+150,()=>{const[X,y,Z]=M(200,-420,-30).map((v,i)=>v+[0,150,0][i]);box(300+X,y,150+Z,110,40,26,D);face(300+X,y,150+Z,()=>word('Storage',0,26,22,TX,ph(e,.05,.3)))}],
    [-520*e+40,()=>{const[X,y,Z]=M(40,-520,-70).map((v,i)=>v+[0,40,0][i]);box(14+X,y,14+Z,170,150,86,D);face(14+X,y,100+Z,()=>word('Power supply',14,50,24))}],
    [-560*e+46,()=>{const[X,y,Z]=M(-190,-560,-10).map((v,i)=>v+[0,46,0][i]);box(12+X,y,212+Z,300,136,54,F,hot(q));face(12+X,y,266+Z,()=>word('Graphics card',18,36,26,q>.5?HL:TX))}]].sort((a,b)=>b[0]-a[0]);L.forEach(p=>p[0]>=0&&p[1]());
  const a=ph(e,1,0);quad([[450,0,0],[450,200,0],[450,200,450],[450,0,450]],Q[2],LN,.94);face(450,0,450,()=>{});on([450,0,450],[0,1,0],[0,0,-1],()=>{for(let i=0;i<3;i++){g.save();g.translate(100,86+i*136);g.globalAlpha=rev;g.strokeStyle=hot(a);g.lineWidth=1.2*cam.w/cam.S;g.beginPath();g.arc(0,0,58,0,7);g.moveTo(15,0);g.arc(0,0,15,0,7);for(let k=0;k<9;k++){const q=k*.698+s*5;g.moveTo(Math.cos(q)*15,Math.sin(q)*15);g.quadraticCurveTo(Math.cos(q+.4)*38,Math.sin(q+.4)*38,Math.cos(q+.34)*54,Math.sin(q+.34)*54)}g.stroke();g.restore()}});
  quad([[0,0,450],[450,0,450],[450,200,450],[0,200,450]],F[0],LN,.96);g.globalAlpha=rev;quad([[0,0,0],[450,0,0],[450,0,450],[0,0,450]],null,LN);L.forEach(p=>p[0]<0&&p[1]())}},
/* four sections of the menu */
table:{a:[[350,115,-20],-.5,.42,[790,470]],b:[[350,115,10],-.34,.4,[760,470]],draw(o,s){
  [[30,30],[640,30],[640,190]].forEach(([x,y])=>box(x,y,-200,16,16,150,D));box(0,0,-52,700,230,72);
  ['Starters','Main courses','Desserts','Drinks'].forEach((t,i)=>{const x=92+i*172,y=122,l=out(cl(o*1.8-i*.24)),lit=ph(s,.6+i*.1,.72+i*.1),st=hot(lit);
    ring(x,y,21,76,Q[4],st);ring(x,y,22,58,null,LN,.7);
    if(l>.02){if(i==0)[[-24,8],[22,14],[0,-20]].forEach(([a,b])=>{cyl(x+a,y-b,22,17,15,F,LN)});
      if(i==1){cyl(x,y,22,42,14,F,LN);cyl(x-6,y+4,36,24,13,[Q[27],Q[28],Q[29]],LN)}
      if(i==2){cyl(x,y,22,38,26,P,Q[16]);cyl(x,y,48,25,22,P,Q[16]);cyl(x,y,70,3,16,[Q[11],Q[11],Q[11]],HOT)}
      if(i==3){cyl(x-18,y+8,22,16,58,[Q[27],Q[30],Q[31]],LN);cyl(x+22,y-14,22,16,44,F,LN)}}
    if(l<1)dome(x,y,24+l*190,66,LN,1-ph(l,.72,1));
    face(x,0,20,()=>{word(t,0,45,27,lit>.4?HL:TX,1,'center');if(i<3)rule([[86,14,86,58]],LN)})})}},
/* one order on its way through the shop */
order:{a:[[480,110,70],-.5,.4,[990,560]],b:[[480,110,80],-.42,.34,[950,520]],draw(o,s){
  const u=io(ph(s,.1,1.12)),X=[170,390,610,830],px=mix(16,862,u),st=i=>hot(ph(px,X[i]-60,X[i]+10)*(i<3?1-.55*ph(px,X[i]+90,X[i]+190):1));
  box(0,0,0,990,220,34);face(0,0,34,()=>{const r=[];for(let i=0;i<49;i++)r.push([10+i*20,6,10+i*20,12]);rule(r,LN,.8)});
  const back=i=>box(X[i],196,34,14,14,186,F,st(i)),front=i=>{box(X[i],10,206+14,14,200,14,F,st(i));box(X[i],10,34,14,14,186,F,st(i));face(X[i]-10,10,226,()=>word(['Cart','Checkout','Processing','Delivered'][i],0,0,23,ph(px,X[i]-60,X[i])>.5?HL:TX,1,'right'))};
  X.forEach((_,i)=>back(i));const par=()=>{const x=px,y=62,z=35,w=110,d=100,h=74,c=ph(px,X[1]-30,X[1]+60),K=[Q[32],Q[33],Q[34]],E=Q[35];
    const op=c<1;if(op){quad([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],K[2],E);quad([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],K[2],E);const k=ph(px,40,X[0]+50);if(k>0)box(x+14,y+38,z+mix(210,16,io(k)),82,26,44,F,HOT)}
    quad([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],K[2],E);quad([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],K[1],E);
    if(c>0){const f=d*.5*io(c);quad([[x,y,z+h],[x+w,y,z+h],[x+w,y+f,z+h],[x,y+f,z+h]],K[0],E);quad([[x,y+d,z+h],[x+w,y+d,z+h],[x+w,y+d-f,z+h],[x,y+d-f,z+h]],K[0],E)}
    const l=ph(px,X[2]-20,X[2]+50);if(l>0)face(x,y,z+h,()=>{g.globalAlpha=l*rev;g.fillStyle=Q[6];g.fillRect(54,14,44,34);rule([[60,24,92,24],[60,32,84,32]],Q[35],1,l)});
    const q=ph(px,X[3]-10,X[3]+30);if(q>0)flat(x,y,z+h,()=>{g.globalAlpha=q*rev;g.strokeStyle=Q[17];g.lineWidth=5;g.beginPath();g.moveTo(34,-50);g.lineTo(50,-34);g.lineTo(80,-68);g.stroke()})};
  X.forEach((x,i)=>{if(x<px-6)front(i)});par();X.forEach((x,i)=>{if(x>=px-6)front(i)})}},
/* a table filling up while the form adds the total */
quote:{a:[[260,230,60],-.35,.5,[640,560]],b:[[260,230,90],-.35,.42,[600,560]],draw(o,s){
  const n=Math.round(mix(5,50,io(ph(s,.15,1.05)))/5)*5,on1=i=>i<n/5,P0=i=>{const a=-1.571+i*.6283+.314;return[260+Math.cos(a)*186,230-Math.sin(a)*-186]};
  cyl(260,230,-190,26,170,D);cyl(260,230,-196,96,10,D);cyl(260,230,-16,240,16,F);
  const plate=i=>{const[x,y]=P0(i);if(on1(i)){ring(x,y,1,42,Q[6],Q[16]);ring(x,y,2,28,null,Q[18])}else ring(x,y,1,42,null,LN,.6)};
  const idx=[...Array(10).keys()].sort((a,b)=>P0(b)[1]-P0(a)[1]);
  idx.filter(i=>P0(i)[1]>230).forEach(plate);
  const x=136,y=230,h=280;quad([[x,y,2],[x+248,y,2],[x+248,y,h],[x,y,h]],Q[4],HOT);face(x,y,h,()=>{word('Request a free quote',18,38,23);rule([[18,54,230,54]]);word('Guests',18,96,22,Q[21]);word(n,230,96,27,TX,1,'right');word('Per person',18,136,22,Q[21]);word('RM 25',230,136,27,TX,1,'right');rule([[18,158,230,158]]);word('Total',18,192,22,Q[21]);word('RM '+(n*25).toLocaleString('en'),230,238,44,HL,1,'right')});
  idx.filter(i=>P0(i)[1]<=230).forEach(plate)}},
/* what comes out of SAP when someone asks */
answers:{a:[[150,120,185],-.62,.34,[560,500]],b:[[150,-352,190],-.68,.22,[1010,620]],draw(o,s){
  box(0,0,0,300,260,370);face(0,0,370,()=>{word('SAP Business One',26,54,31);word('Read-only',26,88,21,Q[21]);rule([0,1,2,3,4,5].map(i=>[26,130+i*38,274,130+i*38]));g.fillStyle=HOT;for(let i=0;i<5;i++){g.globalAlpha=rev;g.beginPath();g.arc(34,150+i*38,3,0,7);g.fill()}});
  const pane=(k,t,fn)=>{const l=out(cl(o*1.8-k*.28)),y=-4-l*(300+k*300);if(l<.01)return;const al=ph(l,0,.2),st=hot(ph(s,.66+k*.14,.8+k*.14));quad([[20,y,30],[280,y,30],[280,y,350],[20,y,350]],Q[36],st,al);face(20,y,350,()=>{word(t,22,46,28,TX,al);fn(al)})};
  pane(0,'Table',al=>{[['Maxi-Teq','1,670,701.79'],['River Inc','1,416,827.50'],['Parameter Tech.','1,342,959.19'],['Star Company','1,320,992.25'],['Earthshaker','1,164,167.90']].forEach(([a,b],i)=>{word(a,22,98+i*44,16.5,Q[21],al);word(b,238,98+i*44,16.5,TX,al,'right');rule([[22,110+i*44,238,110+i*44]],LN,1,al)})});
  pane(1,'Chart',al=>{const q=ph(s,.35,.95);[.42,.55,.5,.68,.6,.82,.95].forEach((v,i)=>{g.globalAlpha=al*rev;g.fillStyle=i==6?HOT:Q[37];const h=v*190*out(cl(q*1.7-i*.1));g.fillRect(24+i*31,284-h,20,h)});rule([[22,285,238,285]],LN,1,al)});
  pane(2,'Morning briefing',al=>{word('07:00',22,96,40,HL,al);['What changed','What is at risk','What to decide today'].forEach((t,i)=>{word(t,22,160+i*46,20,TX,al);rule([[22,174+i*46,238,174+i*46]],LN,1,al)})})}},
/* a month as 30 blocks: how much of the salary is left on each day */
month:{a:[[222,185,30],-.55,.5,[560,480]],b:[[222,185,90],-.5,.44,[640,560]],draw(o,s){
  const L=[1051,1030,965,945,890,805,785,760,735,650,630,600,560,540,420,400,380,355,335,285,265,245,215,195,180,160,140,120,100,80];
  box(-14,-34,-24,472,418,24,D);
  for(let i=0;i<30;i++){const c=i%6,r=i/6|0,x=c*75,y=300-r*75,l=out(cl(o*2-i*.034)),h=8+l*L[i]/1051*215,q=ph(s,.55+i*.017,.6+i*.017),e=i==29?q:q*(1-ph(s,.62+i*.017,.72+i*.017)),st=hot(cl(e));
    box(x,y,0,62,62,h,F,st);flat(x,y,h,()=>word(i+1,31,-22,27,e>.4?HL:TX,1,'center'))}
  face(-14,-34,0,()=>{word('RM1,500 on day 1',14,18,17);word('Payday',444,18,17,ph(s,1.02,1.08)>.4?HL:TX,1,'right')})}},
/* what the phone app asks for, step by step */
phone:{a:[[115,0,235],-.62,.2,[430,560]],b:[[115,-318,235],-.72,.2,[720,640]],draw(o,s){
  box(0,0,0,230,20,470,[Q[38],Q[39],Q[2]]);face(0,0,470,()=>{g.globalAlpha=rev;g.fillStyle=Q[4];g.beginPath();g.roundRect(10,10,210,450,16);g.fill();word('Zen Birthday',115,190,29,TX,1,'center');word('Book the hall',115,226,20,Q[21],1,'center');g.strokeStyle=HOT;g.lineWidth=1.4*cam.w/cam.S;g.globalAlpha=rev;g.beginPath();g.roundRect(55,290,120,40,20);g.stroke();word('Start',115,317,20,HL,1,'center')});
  const pane=(k,fn)=>{const l=out(cl(o*1.8-k*.28)),y=-4-l*(212+k*212),z=0;if(l<.01)return;const al=ph(l,0,.2),st=hot(ph(s,.66+k*.14,.8+k*.14));quad([[8,y,z+10],[222,y,z+10],[222,y,z+460],[8,y,z+460]],Q[36],st,al);face(8,y,z+460,()=>fn(al))};
  pane(0,al=>{word('Date',22,52,28,TX,al);for(let r=0;r<5;r++)for(let c=0;c<7;c++){const d=r*7+c-1;if(d<1||d>31)continue;const on1=d==18,x=32+c*25,y=112+r*48;if(on1){g.globalAlpha=al*rev;g.fillStyle=HOT;g.beginPath();g.arc(x,y-5,14,0,7);g.fill()}word(d,x,y,16,on1?Q[40]:Q[21],al,'center',on1?600:460)}});
  pane(1,al=>{word('Hall',22,52,28,TX,al);['Banquet hall','Party room','Conference hall','Garden'].forEach((t,i)=>{const y=80+i*88,h=i==3;g.globalAlpha=al*rev;g.strokeStyle=h?HOT:LN;g.lineWidth=(h?1.6:1)*cam.w/cam.S;g.beginPath();g.roundRect(20,y,174,72,8);g.stroke();word(t,34,y+42,20,h?HL:Q[21],al)})});
  pane(2,al=>{word('Total',22,52,28,TX,al);word('Garden',22,130,20,Q[21],al);word('50 guests',22,162,20,Q[21],al);rule([[22,196,192,196]],LN,1,al);word('RM 500',192,234,22,TX,al,'right');word('Less 10%',22,234,20,Q[21],al);rule([[22,262,192,262]],LN,1,al);word('RM 450',22,328,46,HL,al)})}}
}[cv.dataset.k];
const K=t=>{const l=(a,b)=>a.map((v,i)=>mix(v,b[i],t));return{c:l(S.a[0],S.b[0]),th:mix(S.a[1],S.b[1],t),fi:mix(S.a[2],S.b[2],t),e:l(S.a[3],S.b[3])}};
function draw(){const s=cur,t=io(ph(s,.14,.74)),k=K(t),th=Math.min(-.08,k.th+mx*.14*(1-t*.5)),cy=Math.cos(th),sy=Math.sin(th),cp=Math.cos(k.fi),sp=Math.sin(k.fi);
  const bw=small?W*.9:mix(W*.43,W*.6,t),bh=small?H*mix(.52,.66,t):H*mix(.8,.74,t),Sz=Math.min(bw/k.e[0],bh/k.e[1]),px=small?.5:mix(.755,.655,t),py=small?mix(.3,.6,t):mix(.53,.53,t),[x,y,z]=k.c;
  cam={S:Sz,cy,sy,cp,sp,w:Math.max(1,Math.min(1.5,W/1000)),x0:px*W-(x*cy-y*sy)*Sz,y0:py*H+(z*cp+(x*sy+y*cy)*sp)*Sz};
  g.globalAlpha=1;g.clearRect(0,0,W,H);g.lineJoin='round';g.lineCap='round';S.draw(io(ph(s,.12,.85)),s);g.globalAlpha=1;
  const n=ph(s,.7,.88);say.style.opacity=out(n);say.style.transform=`translateY(${(1-out(n))*34}px)`}
const at=()=>still?0:cl((small?.42:0)-sc.getBoundingClientRect().top/innerHeight,0,1.3);
function tick(){cur+=(tar-cur)*.17;mx+=(mt-mx)*.08;if(Math.abs(tar-cur)<.0006&&Math.abs(mt-mx)<.002){cur=tar;run=0}draw();if(run)requestAnimationFrame(tick)}
const go=()=>{tar=at();if(!run&&!still){run=1;requestAnimationFrame(tick)}};
function fit(){W=cv.clientWidth;H=cv.clientHeight;small=innerWidth<900;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);cur=tar=at();draw()}
fit();addEventListener('scroll',go,{passive:true});addEventListener('recolour',()=>{tone();draw()});addEventListener('retype',fit);let rw=innerWidth,rh=innerHeight;addEventListener('resize',()=>{if(innerWidth!=rw||Math.abs(innerHeight-rh)>120){rw=innerWidth;rh=innerHeight;fit()}});
if(!still){if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mt=e.clientX/innerWidth-.5;go()},{passive:true});const t0=performance.now(),f=t=>{rev=out(cl((t-t0)/900));draw();if(rev<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
document.fonts?.load('400 20px Ysa').then(draw).catch(()=>{});
})();
