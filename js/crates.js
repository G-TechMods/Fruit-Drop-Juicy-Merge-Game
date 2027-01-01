/* ---------- CRATES: each one is a back wall and a frame, painted for any width w and floor h ---------- */
function kit(g,seed){
 let z=seed;const rn=()=>(z=(z*16807)%2147483647)/2147483647;
 const lin=(x0,y0,x1,y1,c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
 const box=(x,y,w,h,r,fill,ink,lw=2)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(ink){g.strokeStyle=ink;g.lineWidth=lw;g.stroke()}};
 const inside=(x,y,w,h,r,f)=>{g.save();g.beginPath();g.roundRect(x,y,w,h,r);g.clip();f();g.restore()};
 const dot=(x,y,r,c,ink,lw=1.5)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();if(ink){g.strokeStyle=ink;g.lineWidth=lw;g.stroke()}};
 const line=(d,c,lw)=>{g.strokeStyle=c;g.lineWidth=lw;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(d))};
 const shape=(d,c,ink,lw=2)=>{const p=new Path2D(d);g.fillStyle=c;g.fill(p);if(ink){g.strokeStyle=ink;g.lineWidth=lw;g.lineJoin='round';g.stroke(p)}};
 const at=(x,y,a,s,f)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);f();g.restore()};
 const leaf=(x,y,a,L,c0,c1,ink)=>at(x,y,a,1,()=>shape(`M0 0Q${L*.4} ${-L*.5} ${L} 0Q${L*.4} ${L*.5} 0 0Z`,lin(0,-6,0,6,[c0,c1]),ink,1.4));
 /* shade that gives the wall depth */
 const depth=(w,h,c)=>{const Y=h-532;for(const[a,b]of[[0,34],[w,w-34]]){g.fillStyle=lin(a,0,b,0,[c+'77',c+'00']);g.fillRect(0,68,w,h-64)}g.fillStyle=lin(0,h+4,0,h-76,[c+'66',c+'00']);g.fillRect(0,68,w,h-64);g.fillStyle=lin(0,68,0,100,[c+'44',c+'00']);g.fillRect(0,68,w,32)};
 const tray=(w,h,rim,c)=>{box(-1,h+4,w+2,31,15,rim);box(0,h+6,w,29,14,c)};
 const sides=f=>{for(const s of[-1,1])f(s)};
 return{g,rn,lin,box,inside,dot,line,shape,at,leaf,depth,tray,sides};
}
const flower=(k,x,y,r,c,mid,ink,n=8)=>{for(let i=0;i<n;i++){const a=i/n*6.283;k.at(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,a,1,()=>{k.g.beginPath();k.g.ellipse(0,0,r*.42,r*.27,0,0,7);k.g.fillStyle=c;k.g.fill();if(ink){k.g.strokeStyle=ink;k.g.lineWidth=.9;k.g.stroke()}})}k.dot(x,y,r*.34,mid,ink,.9)};
const CRATES=[
{id:'wood',name:'Orchard Wood',price:0,back(k,w,h){const{g,rn,lin,box,inside,depth}=k,n=Math.round(w/58),pw=w/n;
  for(let i=0;i<n;i++){box(i*pw,68,pw,h-64,3,lin(i*pw,0,i*pw+pw,0,i&1?['#f7e3bb','#fdf0d2','#f3dbac']:['#fbe9c6','#fff5de','#f6e0b6']),'#d9b37e',1.6);inside(i*pw,68,pw,h-64,3,()=>{for(let j=0;j<6;j++){const t=i*pw+rn()*pw;k.line(`M${t} 68C${t+rn()*8-4} ${h*.3} ${t+rn()*8-4} ${h*.7} ${t} ${h}`,j&1?'#7a431a17':'#fff8e033',1.1)}})}
  for(const y of[.327*h,.783*h])box(0,y,w,20,3,lin(0,y,0,y+20,['#f8e4bc','#f1d6a4']),'#dcb67e',1.6);depth(w,h,'#8a4a1a')},
 frame(k,w,h){const{g,rn,lin,box,inside,dot,leaf}=k,wd=['#e8a55c','#c67a35','#9a5522'];
  const board=(x,y,a,b,v)=>{box(x,y,a,b,5,v?lin(x,0,x+a,0,wd):lin(0,y,0,y+b,wd));inside(x,y,a,b,5,()=>{for(let i=0;i<6;i++){const t=(v?x:y)+rn()*(v?a:b),c=i&1?'#5e2f0e40':'#ffe0a840';k.line(v?`M${t} ${y}C${t+3} ${y+b*.3} ${t-3} ${y+b*.6} ${t} ${y+b}`:`M${x} ${t}C${x+a*.3} ${t+3} ${x+a*.7} ${t-3} ${x+a} ${t}`,c,1.2)}});g.beginPath();g.roundRect(x,y,a,b,5);g.strokeStyle='#5e2f0e';g.lineWidth=2.2;g.stroke();k.line(v?`M${x+2.6} ${y+6}V${y+b-6}`:`M${x+6} ${y+2.6}H${x+a-6}`,'#ffe2ae99',1.3)};
  board(-14,58,19,h-48,1);board(w-5,58,19,h-48,1);board(-15,h-4,w+30,47,0);k.tray(w,h,'#6b3712','#fff0cf');
  for(const[x,y]of[[-4.5,72],[w+4.5,72],[-4.5,h-20],[w+4.5,h-20],[-8,h+20],[w+8,h+20]]){dot(x,y+1,3.6,'#7a4a1a');dot(x,y,3,'#ffd87a');dot(x-1,y-1,1,'#fff8')}
  k.sides(s=>{g.save();g.translate(s<0?-4:w+4,60);g.scale(s,1);for(const[x,y,r,L]of[[0,2,-2.6,19],[2,0,-.6,17],[0,4,2.5,18],[-2,16,2.9,14],[3,22,.5,14],[-2,36,2.6,13],[3,44,.8,11],[0,0,-1.57,17]])leaf(x,y,r,L,'#a6e35a','#2f8a3c','#1a4d22');g.restore()})}},
{id:'bamboo',name:'Bamboo Grove',price:100,back(k,w,h){const{lin,box,rn}=k,n=Math.round(w/29),pw=w/n;
  for(let i=0;i<n;i++){box(i*pw,68,pw,h-64,4,lin(i*pw,0,i*pw+pw,0,['#dfe6a6','#f8f8d6','#eef0bd','#d3dc96']),'#b9c578',1.2);for(let y=96+(i*53%90);y<h;y+=104){k.line(`M${i*pw+1} ${y}H${i*pw+pw-1}`,'#a9b765',2.4);k.line(`M${i*pw+2} ${y+3}H${i*pw+pw-2}`,'#ffffffaa',1.4)}}k.depth(w,h,'#4f7a2a')},
 frame(k,w,h){const{g,lin,box,leaf,line}=k,gr=['#c8ec76','#7fc043','#3f8a2f'];
  const pole=(x,y,a,b,v)=>{box(x,y,a,b,9,v?lin(x,0,x+a,0,gr):lin(0,y,0,y+b,gr),'#25571f',2.2);for(let t=(v?y:x)+46;t<(v?y+b:x+a)-20;t+=74){box(v?x-1.5:t,v?t:y-1.5,v?a+3:6,v?6:b+3,3,v?lin(x,0,x+a,0,['#e2f7a0','#5fa53a']):lin(0,y,0,y+b,['#e2f7a0','#5fa53a']),'#25571f',1.6)}line(v?`M${x+4.5} ${y+9}V${y+b-9}`:`M${x+9} ${y+4}H${x+a-9}`,'#f2ffc888',2)};
  pole(-15,h-5,w+30,48,0);pole(-14,50,19,h-38,1);pole(w-5,50,19,h-38,1);k.tray(w,h,'#25571f','#fbfadb');
  k.sides(s=>{const x=s<0?-15:w-6;for(let i=0;i<4;i++)box(x-1,h-12+i*5,23,5.5,2.5,i&1?'#e9c787':'#d2a45c','#7a5220',1.2);g.save();g.translate(s<0?-4:w+4,52);g.scale(s,1);for(const[a,b,r,L]of[[0,4,-2.8,24],[0,2,-1.9,22],[0,4,-1.1,24],[0,8,-.3,22],[-2,20,2.7,20],[2,26,.6,20]])leaf(a,b,r,L,'#b8ee6a','#3a9a3a','#1a4d22');g.restore()})}},
{id:'candy',name:'Candy Shop',price:250,back(k,w,h){const{g,lin,inside,dot}=k;g.fillStyle=lin(0,68,0,h,['#fff3f8','#ffe0ec']);g.fillRect(0,68,w,h-64);
  inside(0,68,w,h-64,0,()=>{for(let x=-h;x<w+h;x+=46)k.line(`M${x} 60L${x+h} ${h+60}`,'#ffcfe066',15);for(let r=0;r*44<h;r++)for(let c=0;c*52<w+52;c++)dot(c*52+(r&1)*26,92+r*44,5.5,['#ffc2d8','#c9ecff','#fff0b0','#d6f5c8'][(r+c)%4])});k.depth(w,h,'#d0467a')},
 frame(k,w,h){const{g,lin,box,inside,dot,shape,at}=k;
  k.sides(s=>{const x=s<0?-14:w-5;box(x,56,19,h-44,9,'#fff');inside(x,56,19,h-44,9,()=>{for(let y=30;y<h+40;y+=26)shape(`M${x-2} ${y+18}L${x+22} ${y}V${y+13}L${x-2} ${y+31}Z`,'#ff4a6e');g.fillStyle=lin(x,0,x+19,0,['#ffffffaa','#ffffff00','#8a0a3a55']);g.fillRect(x,50,19,h)});box(x,56,19,h-44,9,'#0000','#a81a48',2.2)});
  box(-15,h-4,w+30,47,9,lin(0,h,0,h+43,['#a86238','#7a3f1e','#5a2a12']),'#3f1a0a',2.4);
  let d=`M-13 ${h-3}H${w+13}V${h+4}`;for(let x=w+13,i=0;x>-13;i++){const b=Math.min(20,x+13),q=[9,15,7,12][i%4];d+=`Q${x} ${h+4+q} ${x-b/2} ${h+4+q}Q${x-b} ${h+4+q} ${x-b} ${h+4}`;x-=b}shape(d+'Z','#ff8fbe','#a81a48',1.8);k.line(`M-8 ${h}H${w+8}`,'#ffffff99',2);
  k.tray(w,h,'#3f1a0a','#fff4e4');for(let i=0;i<w/9;i++)at(-8+i*9+k.rn()*5,h+(k.rn()<.5?1.5:39.5),k.rn()*3,1,()=>box(-3,-1.1,6,2.2,1.1,['#fff','#ffe14d','#6fd8ff','#a6f07a'][i%4]));
  k.sides(s=>at(s<0?-2:w+2,48,s*-.12,1,()=>{box(-2.2,0,4.4,40,2,'#fff','#a81a48',1.2);dot(0,-5,17,'#ffde59','#a81a48',2.4);for(let i=0;i<5;i++)k.line(`M0 -5Q${Math.cos(i*1.257)*10-Math.sin(i*1.257)*7} ${-5+Math.sin(i*1.257)*10+Math.cos(i*1.257)*7} ${Math.cos(i*1.257+.9)*15} ${-5+Math.sin(i*1.257+.9)*15}`,i&1?'#ff4a8a':'#ff8f3a',3.6);dot(-6,-12,3.4,'#fffc')}))}},
{id:'ice',name:'Frozen Peak',price:400,chime:1,back(k,w,h){const{g,lin,line,rn,at,shape,inside}=k;g.fillStyle=lin(0,68,w*.6,h,['#f2fcff','#cdeefb','#e4f7ff','#b5e0f6']);g.fillRect(0,68,w,h-64);
  inside(0,68,w,h-64,0,()=>{for(let i=0;i<9;i++){const x=rn()*w,y=80+rn()*(h-100),a=40+rn()*80;shape(`M${x} ${y}L${x+a} ${y+a*.3}L${x+a*.5} ${y+a}L${x-a*.3} ${y+a*.7}Z`,i&1?'#ffffff44':'#8fd0f022')}
   for(let i=0;i<6;i++){let x=rn()*w,y=90+rn()*(h-140),d=`M${x} ${y}`;for(let j=0;j<4;j++){x+=rn()*50-25;y+=rn()*40;d+=`L${x} ${y}`}line(d,'#ffffffcc',1.6)}
   for(let i=0;i<w*h/9000;i++)at(rn()*w,84+rn()*(h-110),rn(),.5+rn()*.7,()=>{for(let j=0;j<3;j++){const c=Math.cos(j*1.047)*9,s=Math.sin(j*1.047)*9;line(`M${-c} ${-s}L${c} ${s}`,'#ffffffdd',1.8)}})});k.depth(w,h,'#2f86c0')},
 frame(k,w,h){const{g,lin,box,inside,shape,dot,rn}=k,ic=['#f0fcff','#8fdcf8','#4aa8de'];
  const block=(x,y,a,b,v)=>{box(x,y,a,b,5,v?lin(x,0,x+a,0,ic):lin(0,y,0,y+b,ic));inside(x,y,a,b,5,()=>{for(let t=(v?y:x)-20;t<(v?y+b:x+a);t+=34+rn()*24)shape(v?`M${x} ${t}L${x+a} ${t+14}V${t+22}L${x} ${t+9}Z`:`M${t} ${y}L${t+16} ${y+b}H${t+26}L${t+9} ${y}Z`,'#ffffff66')});box(x,y,a,b,5,'#0000','#1f6aa0',2.2)};
  block(-14,58,19,h-48,1);block(w-5,58,19,h-48,1);block(-15,h-4,w+30,47,0);k.tray(w,h,'#1f6aa0','#f6fdff');
  let d=`M-16 ${h+3}`;for(let x=-16;x<w+16;){const a=Math.min(24+rn()*16,w+16-x);d+=`Q${x+a/2} ${h-15-rn()*6} ${x+a} ${h+2}`;x+=a}shape(d+`Q${w/2} ${h+7} -16 ${h+3}Z`,'#fff','#7ac0e6',1.8);
  k.sides(s=>{const c=s<0?-4.5:w+4.5;for(const[a,L]of[[-8,17],[-2,26],[4,14],[9,20]])shape(`M${c+a-3} 64H${c+a+3}L${c+a} ${64+L}Z`,lin(0,64,0,64+L,['#fff','#8fdcf8']),'#4aa8de',1.2);shape(`M${c-17} 66Q${c-20} 53 ${c-9} 51Q${c-5} 40 ${c+4} 44Q${c+15} 43 ${c+15} 54Q${c+21} 61 ${c+15} 66Q${c} 70 ${c-17} 66Z`,'#fff','#7ac0e6',2)})}},
{id:'truck',name:'Truck Art',price:600,back(k,w,h){const{g,lin,line,dot}=k;g.fillStyle=lin(0,68,0,h,['#fff7dc','#ffeebf']);g.fillRect(0,68,w,h-64);
  const X=w/2,Y=68+(h-68)*.52,R=Math.min(w*.4,h*.4);g.globalAlpha=.6;for(const[r,n,c]of[[1,20,'#ffd0b8'],[.74,16,'#b9e6dc'],[.5,12,'#ffe08a']])flower(k,X,Y,R*r,c,'#fff3cf','#e9b98a66',n);flower(k,X,Y,R*.24,'#ffb3a0','#ffe08a','#e9b98a66',8);g.globalAlpha=.8;
  k.sides(s=>{for(let y=130;y<h-20;y+=88){const x=s<0?24:w-24;line(`M${x} ${y-30}Q${x-s*16} ${y} ${x} ${y+30}`,'#9fd6b4',3);flower(k,x-s*4,y,12,'#ffc0ac','#ffe48a','#e9a07a88',7)}});g.globalAlpha=1;k.depth(w,h,'#c0501a')},
 frame(k,w,h){const{g,lin,box,inside,dot,shape,line}=k,C=['#ffd21f','#1fa34a','#18a0d8','#ff7a1f'];
  k.sides(s=>{const x=s<0?-14:w-5,m=x+9.5;box(x,58,19,h-48,4,lin(x,0,x+19,0,['#f2433a','#d3202c','#9a1020']));inside(x,58,19,h-48,4,()=>{for(let y=74,i=0;y<h+20;y+=26,i++){shape(`M${m} ${y-12}L${m+8} ${y}L${m} ${y+12}L${m-8} ${y}Z`,C[i%4],'#fff6d0',1.3);dot(m,y,2.6,'#fff');dot(m-7.5,y+13,1.8,'#ffe14d');dot(m+7.5,y+13,1.8,'#ffe14d')}});box(x,58,19,h-48,4,'#0000','#5a0a14',2.2)});
  box(-15,h-4,w+30,47,5,lin(0,h,0,h+43,['#1fb0a0','#0f8a86','#0a5f66']),'#063c44',2.4);line(`M-11 ${h-.5}H${w+11}`,'#ffd21f',2.4);line(`M-11 ${h+39.5}H${w+11}`,'#ffd21f',2.4);
  k.tray(w,h,'#ffd21f','#fff7dc');k.sides(s=>flower(k,s<0?-7:w+7,h+20,7.5,'#ff5a4a','#ffd21f','#5a0a14',7));
  k.sides(s=>{const x=s<0?-4.5:w+4.5;for(let i=-3;i<4;i++)k.at(x,64,i*.36,1,()=>{shape('M-4 0Q-7-18 0-31Q7-18 4 0Z',C[(i+4)%4],'#5a0a14',1.5);dot(0,-20,3,'#fff','#5a0a14',.9);dot(0,-20,1.4,'#d3202c')});flower(k,x,62,12,'#ff5a9a','#ffd21f','#5a0a14',8);})}},
{id:'aqua',name:'Aquarium',price:900,chime:1,back(k,w,h){const{g,lin,dot,line,rn,shape,inside}=k;g.fillStyle=lin(0,68,0,h,['#d8fbff','#9be6f0','#5cc4dc']);g.fillRect(0,68,w,h-64);
  inside(0,68,w,h-64,0,()=>{for(let i=0;i<4;i++){const x=w*(.1+i*.24);shape(`M${x} 60H${x+30}L${x-10+i*20} ${h}H${x-70+i*20}Z`,'#ffffff24')}
   for(let i=0;i<9;i++){const x=(i+.5)*w/9+rn()*14-7,H=h*(.12+rn()*.2);let d=`M${x} ${h}`;for(let y=0;y<H;y+=22)d+=`q${(y/22&1)?11:-11} -11 0 -22`;line(d,i%3?'#3fae9a88':'#e98ab088',i%3?7:5)}
   shape(`M0 ${h+4}V${h-20}Q${w*.25} ${h-38} ${w*.5} ${h-20}T${w} ${h-24}V${h+4}Z`,'#ffe6b0');for(let i=0;i<w/7;i++)dot(rn()*w,h-14+rn()*16,1+rn()*1.6,'#e0b878');
   for(let i=0;i<w*h/6500;i++){const x=rn()*w,y=80+rn()*(h-120),r=2+rn()*7;dot(x,y,r,'#ffffff33','#ffffffaa',1.3);dot(x-r*.35,y-r*.35,r*.22,'#fff')}});k.depth(w,h,'#0a5f8a')},
 frame(k,w,h){const{g,lin,box,shape,dot,line,at}=k;
  k.sides(s=>{const x=s<0?-14:w-5;box(x,58,19,h-48,9,lin(x,0,x+19,0,['#ffffffee','#a8ecf8cc','#e8fdff99','#4ab4d0dd']),'#1a7a9a',2.2);line(`M${x+5} 72V${h*.55}M${x+5} ${h*.6}V${h*.68}`,'#fff',3.4)});
  box(-15,h-4,w+30,47,8,lin(0,h,0,h+43,['#4a90d8','#2563b0','#173f80']),'#0c2650',2.4);line(`M-8 ${h}H${w+8}`,'#a8d4ffaa',2);k.tray(w,h,'#0c2650','#effcff');
  k.sides(s=>{at(s<0?-7:w+7,h+20,0,1,()=>{const p=[];for(let i=0;i<10;i++){const r=i&1?3.8:8.4,a=i*.628-1.57;p.push(Math.cos(a)*r+' '+Math.sin(a)*r)}shape('M'+p.join('L')+'Z','#ffb03a','#8a4a0a',1.5)});
   g.save();g.translate(s<0?-4.5:w+4.5,64);g.scale(s,1);for(const[c,lw]of[['#8a1a4a',9.5],['#ff6f9c',6]])line('M0 4V-14M0-4Q-11-8-11-20M0-6Q11-8 10-24M-11-14Q-16-18-16-24M10-16Q16-18 16-26M0-12Q-3-20 2-28',c,lw);line('M-1.500 0V-12M-12-14V-19M9-14V-22','#ffc6d8',1.6);g.restore()})}},
{id:'space',name:'Star Station',price:1200,back(k,w,h){const{g,lin,dot,rn,inside}=k;g.fillStyle=lin(0,68,w,h,['#6a62c4','#5a6fd0','#7a5fc0','#4f5cb8']);g.fillRect(0,68,w,h-64);
  inside(0,68,w,h-64,0,()=>{for(const[x,y,r,c]of[[.25,.3,.5,'#ff9ad8'],[.8,.55,.5,'#7ae8ff'],[.35,.85,.45,'#ffd08a']]){const q=g.createRadialGradient(x*w,y*h,0,x*w,y*h,r*w);q.addColorStop(0,c+'66');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,w,h+10)}
   for(let i=0;i<w*h/1500;i++)dot(rn()*w,72+rn()*(h-76),.5+rn()*1.3,'#ffffffcc');for(let i=0;i<w*h/20000;i++)k.at(rn()*w,90+rn()*(h-140),0,.5+rn()*.6,()=>k.shape('M0-11Q1.500-1.500 11 0Q1.500 1.500 0 11Q-1.500 1.500-11 0Q-1.500-1.500 0-11Z','#fff6c8'));
   k.at(w*.76,h*.32,-.35,Math.min(1,w/330),()=>{g.globalAlpha=.75;k.line('M-44 6Q0 24 44-6','#ffe0a8',5);dot(0,0,27,lin(-20,-20,20,20,['#ffd0a0','#f08a7a']));g.save();g.beginPath();g.arc(0,0,27,0,7);g.clip();k.line('M-30-8Q0 2 30-10M-30 8Q0 18 30 5','#fff5',5);g.restore();k.line('M-44 6Q-52-6-24-13M44-6Q50-16 22-15','#ffe0a8',5);g.globalAlpha=1})});k.depth(w,h,'#1a1450')},
 frame(k,w,h){const{g,lin,box,dot,line,shape}=k,m=['#e6ebfa','#a3adcf','#626c96'];
  const glow=(d,c)=>{line(d,c+'44',9);line(d,c,4);line(d,'#ffffffcc',1.4)};
  k.sides(s=>{const x=s<0?-14:w-5;box(x,58,19,h-48,6,lin(x,0,x+19,0,m),'#262c52',2.2);for(let y=150;y<h-30;y+=150)line(`M${x+1} ${y}H${x+18}`,'#262c5288',1.6);glow(`M${x+9.5} 78V${h-22}`,'#3fe4ff')});
  box(-15,h-4,w+30,47,9,lin(0,h,0,h+43,m),'#262c52',2.4);line(`M-8 ${h}H${w+8}`,'#ffffffaa',2);k.tray(w,h,'#ff5ad0','#f4f5ff');k.sides(s=>{dot(s<0?-8:w+8,h+14,3,'#7dff8a','#262c52');dot(s<0?-8:w+8,h+25,3,'#ffd24a','#262c52')});
  k.sides(s=>{const x=s<0?-4.5:w+4.5;line(`M${x} 58V38`,'#262c52',6);line(`M${x} 58V38`,'#c4cce8',2.6);dot(x,34,11,'#ff5ad033');dot(x,34,6.5,'#ff5ad0','#262c52',2);dot(x-2,32,2,'#fff');shape(`M${x-13} 64Q${x} 46 ${x+13} 64Z`,lin(x-13,0,x+13,0,m),'#262c52',2)})}},
{id:'royal',name:'Royal Gold',price:1500,chime:1,back(k,w,h){const{g,lin,inside,shape,at,dot}=k;g.fillStyle=lin(0,68,0,h,['#fffaf0','#f6e6ff']);g.fillRect(0,68,w,h-64);
  inside(0,68,w,h-64,0,()=>{for(let r=0;r*46<h;r++)for(let c=-1;c*58<w+58;c++)at(c*58+(r&1)*29,88+r*46,0,1,()=>{shape('M0-24C5-14 15-13 17-3C18 6 8 9 0 24C-8 9-18 6-17-3C-15-13-5-14 0-24Z','#d9b8ee77');shape('M0-13C3-7 8-6 9-1C9 4 4 5 0 13C-4 5-9 4-9-1C-8-6-3-7 0-13Z','#fff8ecaa');dot(0,0,2.4,'#e0b04a99')})});k.depth(w,h,'#7a3aa0')},
 frame(k,w,h){const{g,lin,box,dot,line,shape,at}=k,au=['#fff3a8','#f5c33a','#c98512','#f0c04a','#a86a0a'];
  const gem=(x,y,s,c,d)=>at(x,y,0,s,()=>{shape('M0-8L7-2L0 9L-7-2Z',c,'#6b3f06',1.6);shape('M0-8L7-2H-7Z','#ffffff77');shape('M0 9L7-2H2Z',d)});
  k.sides(s=>{const x=s<0?-14:w-5,m=x+9.5;box(x,58,19,h-48,5,lin(x,0,x+19,0,au),'#6b3f06',2.4);line(`M${x+4} 70V${h-4}M${x+15} 70V${h-4}`,'#8a5a0a66',1.4);for(let y=112,i=0;y<h-24;y+=62,i++){gem(m,y,.95,['#ff4a6a','#4ab8ff','#4ad88a'][i%3],['#b01038','#1a6ac0','#148a4a'][i%3]);dot(m,y+31,2.6,'#fff8d0','#8a5a0a',1)}});
  box(-15,h-4,w+30,47,7,lin(0,h,0,h+43,au),'#6b3f06',2.6);line(`M-8 ${h}H${w+8}`,'#fffbe0',2);k.tray(w,h,'#7a2a9a','#fffaf0');k.sides(s=>gem(s<0?-8:w+8,h+20,.85,'#ff4a6a','#b01038'));
  k.sides(s=>{const x=s<0?-3:w+3;shape(`M${x-15} 66L${x-18} 40L${x-8} 51L${x} 34L${x+8} 51L${x+18} 40L${x+15} 66Z`,lin(0,34,0,66,['#fff3a8','#f5c33a','#c98512']),'#6b3f06',2.2);for(const[a,b]of[[-18,39],[0,33],[18,39]])dot(x+a,b,3.2,'#ff4a6a','#6b3f06',1.4);dot(x,59,3,'#4ab8ff','#6b3f06',1.2)})}}];
const crateOf=id=>CRATES.find(c=>c.id==id)||CRATES[0];
/* a small crate with some fruit in it, for the shop */
function cratePic(c,sk){const n=c.width,g=c.getContext('2d'),w=210,h=236,s=n/(w+48);g.setTransform(s,0,0,s,24*s,-14*s);g.clearRect(-30,0,300,340);
 sk.back(kit(g,5),w,h);const r2=[[4,40,196,35],[1,92,212,20],[8,146,180,51],[0,84,176,16],[13,60,140,28]];for(const[id,x0,y0,r]of r2){const z=r*3;g.drawImage(sprite(id,z*s),x0-z/2,y0-z/2,z,z);g.save();g.translate(x0,y0);g.scale(r/100,r/100);face(g,id,'happy');g.restore()}
 sk.frame(kit(g,9),w,h);[0,1,2,3,4,5,6].forEach((id,i)=>{const z=36;g.drawImage(sprite(id,z*s),21+i*28-z/2,h+21-z/2,z,z)})}
