/* ---------- FRUIT ART: every fruit is painted in code, 100 units = its radius ---------- */
const TAU=Math.PI*2;
/* colours by sprite id: light, middle, dark, outline */
const C0=[['#ff8a94','#e3193c','#8f0626','#5c0518'],['#ff8a70','#f0283a','#a80d28','#6b0a1c'],['#cfa8ff','#8a4bd6','#4a2290','#2f1263'],['#fff68f','#ffdc2e','#e3a400','#8a5a00'],['#ffc863','#ff9220','#dd5d00','#8a3300'],['#ff9078','#e5262b','#93081c','#5e0614'],['#e2f48c','#a8d24b','#619726','#365c14'],['#ff8f88','#d52a45','#86102f','#570a20'],['#ffe26b','#ffab2e','#f0601e','#8a3206'],['#ff9ed0','#f23a92','#aa1065','#6b0740'],['#ffe978','#f8b824','#cb7d08','#7a4300'],['#d0f58a','#86d45a','#3f9a42','#0f3f20'],['#fff7a0','#ffde38','#e9aa0e','#855400'],['#c99e66','#926733','#5e3e19','#3b240c'],['#ffe6b8','#ffa880','#ee626f','#93303f'],['#ab794c','#774a2b','#492914','#2c170a'],['#abc1ff','#5873dc','#2c3c99','#1a2363'],['#e6a0ea','#983ca3','#541566','#360a44'],['#ffd763','#f79d2c','#db721b','#7d3a08'],['#f3f79f','#c3d942','#87a620','#4c6210'],['#ff9d9a','#e4485c','#a2203d','#66102a'],['#ffe2a0','#ffb34d','#f17a30','#94430f'],['#ffa4c5','#ee4381','#aa1451','#6c0a35'],['#95c670','#528e3f','#28572b','#163518'],['#c690c6','#784382','#411d4e','#280f33'],['#ffbe6e','#bd6a24','#6e3108','#3f1a04'],['#ffecb8','#efc67e','#c6954c','#76511e'],['#b081c8','#5f2d7e','#2d0f45','#1c062e'],['#ffd48f','#ff9d5d','#f06d4a','#93361e'],['#bd8ed5','#70368c','#3b1352','#260a38']];
/* where the face sits: x, y, size */
const FACE={0:[0,14,1.02],2:[0,8,.95],3:[0,6,1],7:[-6,18,1],8:[4,8,1],9:[0,12,.95],10:[0,22,.95],12:[-2,30,.84],15:[0,2,.95],18:[0,-22,.86],19:[0,24,.95],20:[0,-10,.92],22:[0,8,.95],23:[0,-20,.82],24:[0,26,.92],25:[-26,14,.78],27:[0,8,.88],28:[0,2,.9],29:[0,2,.88],13:[0,2,.9],6:[0,4,.9]};

function paint(g,id){
 const[c1,c2,c3,ink]=C0[id];g.lineJoin=g.lineCap='round';
 const P=d=>new Path2D(d),el=(x,y,rx,ry=rx,rot=0)=>{const p=new Path2D();p.ellipse(x,y,rx,ry,rot,0,TAU);return p};
 const rad=(x,y,r,stops,x0=x,y0=y,r0=0)=>{const q=g.createRadialGradient(x0,y0,r0,x,y,r);stops.forEach(([o,c])=>q.addColorStop(o,c));return q};
 const fill=(p,c)=>{g.fillStyle=c;g.fill(p)},line=(p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(p)};
 const all=c=>{g.fillStyle=c;g.fillRect(-150,-150,300,300)};
 const clip=(p,f)=>{g.save();g.clip(p);f();g.restore()};
 const spin=(n,f)=>{for(let i=0;i<n;i++)f(i,i*2.39996)};
 /* one lit, glossy volume */
 const solid=(p,cols=[c1,c2,c3],tex,o={})=>{
  fill(p,rad(-8,-10,138,[[0,cols[0]],[.45,cols[1]],[1,cols[2]]],-38,-46,2));
  clip(p,()=>{
   tex&&tex();
   all(rad(-20,-26,136,[[0,'#0000'],[.62,'#0000'],[1,(o.shade||cols[2])+'dd']]));
   all(rad(-14,-20,126,[[0,'#fff0'],[.8,'#fff0'],[.92,'#fff4d655'],[1,'#fff0']]));
   all(rad(-40,-48,64,[[0,'#ffffff88'],[1,'#fff0']]));
  });
  line(p,o.ink||ink,6);
  if(o.gloss!==0)gloss(...(o.gloss||[]));
 };
 const gloss=(x=-52,y=-50,rot=-.75,s=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
  fill(P('M-22 6C-20-10 14-16 25-3C28 3 22 8 14 4C2-2-8 2-13 9C-17 14-23 13-22 6Z'),'#fffffff0');fill(el(-25,22,5,5),'#ffffffcc');g.restore()};
 const leaf=(x,y,rot,L=52,w=.42,cols=['#a6e35a','#4fae3c','#217a36'],o='#1a4d22')=>{g.save();g.translate(x,y);g.rotate(rot);
  const p=P(`M0 0C${L*.2} ${-L*w*1.1} ${L*.66} ${-L*w} ${L} 0C${L*.62} ${L*w*.9} ${L*.22} ${L*w*.8} 0 0Z`);
  const q=g.createLinearGradient(0,-L*w,0,L*w);q.addColorStop(0,cols[0]);q.addColorStop(.5,cols[1]);q.addColorStop(1,cols[2]);
  fill(p,q);clip(p,()=>{line(P(`M0 0Q${L*.5} ${-L*.05} ${L} 0`),cols[2],2.5);for(const k of[.3,.5,.7])line(P(`M${L*k} 0L${L*(k+.14)} ${-L*.2}M${L*k} 0L${L*(k+.14)} ${L*.2}`),cols[2]+'aa',1.6)});
  line(p,o,4.5);g.restore()};
 const stem=(d,w=8,c='#8a5a2b',o='#3f240c')=>{const p=P(d);line(p,o,w+7);line(p,c,w);g.save();g.translate(-1.5,-1);line(p,'#ffffff44',w*.3);g.restore()};
 const ball=(x,y,r,cols=[c1,c2,c3],o=ink,w=4)=>{const p=el(x,y,r);fill(p,rad(x,y,r*1.15,[[0,cols[0]],[.5,cols[1]],[1,cols[2]]],x-r*.35,y-r*.4,1));line(p,o,w);fill(el(x-r*.36,y-r*.42,r*.24,r*.15,-.6),'#ffffffcc')};
 const pores=(n,k,c,r=2)=>spin(n,(i,a)=>fill(el(Math.cos(a)*Math.sqrt(i/n)*k,Math.sin(a)*Math.sqrt(i/n)*k,r),c));
 /* sliced fruit: skin, pale rim, flesh */
 const cut=(p,inner,rim,flesh)=>{fill(inner,rim);line(inner,ink+'66',2.5);g.save();g.scale(.91,.91);fill(inner,rad(0,0,96,flesh));g.restore()};

 /* slim fruits are widened a little so they fill their round hit area */
 const wide={18:1.12,23:1.1,27:1.2}[id];if(wide)g.scale(wide,1);
 switch(id){
 case 0:{solid(P('M0-60C24-98 101-92 99-4C97 62 50 99 0 99C-50 99-97 62-99-4C-101-92-24-98 0-60Z'),undefined,()=>{all(rad(48,54,60,[[0,'#ff5a6a66'],[1,'#ff5a6a00']]))});
  clip(el(0,0,97),()=>fill(el(0,-70,36,16),ink+'77'));stem('M0-66Q-2-108 30-138',7,'#8fc04a','#2f4d14');leaf(28,-136,.5,68,.44);break}

 case 1:{const p=P('M0 101C-52 86-104 14-93-38C-82-86-34-84 0-72C34-84 82-86 93-38C104 14 52 86 0 101Z');
  solid(p,0||undefined,()=>{for(let r=0;r<6;r++)for(let k=-3;k<4;k++){const x=k*32+(r&1)*16,y=-50+r*29;if(Math.abs(x)<50&&y>-22&&y<40)continue;fill(el(x,y-1.5,6,8),ink+'66');fill(el(x,y,3.6,5.6),'#ffe27a')}},{gloss:[-62,-36,-.9,.85]});
  for(const a of[-3,-2.45,-.7,-.14])leaf(0,-76,a+3.14*0,60,.3);for(const a of[2.5,.64,1.57])leaf(0,-78,a,44,.36);stem('M0-80Q0-104 12-118',7,'#6fbf3f','#1a4d22');break}
 case 2:for(const s of[-1,1]){g.save();g.scale(s,1);leaf(4,-88,-.35,72,.55);g.restore()}
  stem('M0-86Q-2-116 14-134',8);
  for(const[x,y]of[[-56,-52],[56,-52],[0,-66],[-70,-2],[70,-2],[-48,46],[48,46],[-28,-38],[30,-38],[0,72]])ball(x,y,33);ball(0,10,50);break;
 case 3:solid(P('M-112 2C-94-6-90-26-80-42C-44-98 44-98 80-42C90-26 94-6 112 2C94 12 90 28 80 44C44 98-44 98-80 44C-90 28-94 12-112 2Z'),undefined,()=>{pores(60,100,'#d99a0055',2.6);pores(40,96,'#ffffff66',1.6)});
  leaf(8,-84,-.5,56);stem('M2-82L6-98',6,'#8fae3c','#4c6210');break;
 case 4:solid(el(0,0,97),undefined,()=>{pores(110,98,'#b8480055',2.4);g.translate(-1,-1.5);pores(110,98,'#ffe0a055',1.4)});
  fill(el(0,-80,26,9),ink+'44');leaf(4,-88,-.45,64);for(let i=0;i<5;i++)leaf(0,-84,i*1.256+.3,17,.5);ball(0,-85,6,['#b98a4a','#8a5a2b','#5a3512'],'#3f240c',3);break;
 case 5:solid(P('M0-70C26-101 101-90 99-4C97 60 54 104 18 95Q0 89-18 95C-54 104-97 60-99-4C-101-90-26-101 0-70Z'),undefined,()=>{for(let i=-8;i<9;i++)line(P(`M0-74Q${i*13} -50 ${i*15} ${28+(i*i*7%40)}`),'#ffc26a40',4);pores(34,96,'#ffe9b077',1.8);fill(el(0,-74,44,20),ink+'88')});
  stem('M0-68Q-2-98 12-122',8);leaf(8,-100,-.35,60);break;
 case 6:leaf(20,-88,-.4,58);stem('M0-88L2-112',9);
  solid(P('M0-97C54-97 98-52 98 4C98 60 54 98 0 98C-54 98-98 60-98 4C-98-52-54-97 0-97Z'),undefined,0,{gloss:0});
  cut(0,el(0,3,84,83),'#f6fbd8',[[0,'#ffb0a8'],[.55,'#ff8a92'],[.88,'#ffa79f'],[1,'#ffe3cf']]);
  for(let i=0;i<22;i++){const a=i/22*TAU,r=i&1?56:66;g.save();g.translate(Math.cos(a)*r,3+Math.sin(a)*r);g.rotate(a);fill(el(0,0,5.5,3.8),'#c9545c66');fill(el(-1,-1,5,3.4),'#fff0b8');g.restore()}
  gloss(-60,-54,-.8,.8);break;
 case 7:{const q=g.createLinearGradient(0,-140,0,-76);q.addColorStop(0,'#ffb887');q.addColorStop(1,'#c4263f');
  const cr=P('M-28-76C-32-98-42-112-54-126C-40-126-28-120-20-110Q-12-128 0-140Q12-128 20-110C28-120 40-126 54-126C42-112 32-98 28-76Z');fill(cr,q);line(cr,ink,5);line(P('M-10-84Q-12-100-18-108M10-84Q12-100 18-108M0-84L0-122'),ink+'66',4);
  solid(P('M0-86C24-94 62-88 82-56C104-24 104 26 84 56C64 88 34 99 0 99C-34 99-64 88-84 56C-104 26-104-24-82-56C-62-88-24-94 0-86Z'),undefined,()=>{all(rad(-60,46,70,[[0,'#ffb05a66'],[1,'#ffb05a00']]));pores(40,96,'#6b0a2833',2.2)});
  /* a split that shows the ruby seeds */
  const w=P('M36-70C60-68 84-46 90-20C76-22 60-24 50-32C40-42 36-56 36-70Z');fill(w,'#fff0d0');clip(w,()=>{for(const[x,y]of[[46,-60],[58,-55],[48,-46],[62,-42],[73,-46],[58,-30],[73,-31],[85,-32],[82,-20],[68,-20]])ball(x,y,8,['#ff9aa8','#e01840','#8a0a2a'],'#7a0a24',1.6)});line(w,ink,5);break}

 case 8:{const p=P('M6-88C56-100 100-62 100-4C100 56 58 99 4 99C-24 99-42 94-60 100C-76 105-92 96-88 78C-85 64-99 44-99 12C-99-40-52-74 6-88Z');
  solid(p,undefined,()=>{all(rad(80,-46,112,[[0,'#ec2a30ee'],[.5,'#f5452f88'],[1,'#f5452f00']]));all(rad(-74,-56,84,[[0,'#86cf3fcc'],[1,'#86cf3f00']]));all(rad(-50,74,74,[[0,'#ffe54abb'],[1,'#ffe54a00']]));pores(50,94,'#fff2b066',1.9)});
  fill(el(8,-84,22,8,-.15),ink+'55');stem('M8-86Q4-106 14-122',9);leaf(10,-104,-.12,78,.32);leaf(6,-102,3.45,56,.34);break}

 case 9:{const scale=(x,y,a,L,w)=>{g.save();g.translate(x,y);g.rotate(a);const p=P(`M-${w} 6Q-${w*.9} -${L*.5} ${w*.3} -${L}Q${w*.9} -${L*.45} ${w} 6Z`),q=g.createLinearGradient(0,0,0,-L);q.addColorStop(0,c2);q.addColorStop(.45,'#ff7fb4');q.addColorStop(.75,'#b8e05a');q.addColorStop(1,'#4fa83a');fill(p,q);line(p,ink,4.5);g.restore()};
  for(const[a,k]of[[-.75,48],[.75,48],[-.38,54],[.38,54],[0,60]])scale(Math.sin(a)*66,-Math.cos(a)*62,a*.9,k,17);
  for(const s of[-1,1])for(const[x,y,a]of[[78,-20,1.0],[84,26,1.25],[62,66,1.9]])scale(s*x,y,s*a,38,15);
  solid(P('M0-88C50-88 90-46 90 10C90 64 50 97 0 97C-50 97-90 64-90 10C-90-46-50-88 0-88Z'),undefined,0,{gloss:[-46,-46,-.75,.85]});
  for(const[x,y,a,L]of[[-52,-44,-.55,34],[52,-44,.55,34],[0,-62,0,34],[-66,48,-.8,30],[66,48,.8,30],[-30,80,-.3,26],[30,80,.3,26]])scale(x,y,a,L,14);break}
 case 10:{for(const[a,L]of[[-1.15,66],[1.15,66],[-.8,80],[.8,80],[-.45,88],[.45,88],[0,94],[-.95,48],[.95,48],[-.32,60],[.32,60]])leaf(a*22,-56,a-1.57,L*.9,.2,['#a5e05a','#43a03c','#1d6b34']);
  const p=P('M0-72C56-72 88-36 88 14C88 66 54 98 0 98C-54 98-88 66-88 14C-88-36-56-72 0-72Z');
  solid(p,undefined,()=>{for(let r=-4;r<6;r++)for(let k=-4;k<5;k++){const x=k*36+(r&1)*18,y=12+r*22,q=P(`M${x} ${y-21}L${x+17} ${y}L${x} ${y+21}L${x-17} ${y}Z`);fill(q,rad(x,y,24,[[0,'#ffd34d'],[1,'#e08a10']],x-5,y-7,1));line(q,'#9c5a06',3.4);fill(P(`M${x} ${y-17}L${x-13} ${y}L${x} ${y-4}Z`),'#fff2a088');fill(el(x,y+2,2.6),'#8a4a04')}},{gloss:[-48,-34,-.8,.85]});break}
 case 11:{const p=el(0,0,98);let z=7;const rn=()=>(z=(z*16807)%2147483647)/2147483647;
  solid(p,undefined,()=>{for(const k of[-.9,-.55,-.18,.18,.55,.9]){const L=[],Rr=[];for(let i=0;i<=16;i++){const t=-1.5+i/16*3,c=Math.cos(t),y=98*Math.sin(t),w=(4+rn()*6)*c+1.2;L.push([k*100*c-w,y]);Rr.push([k*100*c+w*(.7+rn()*.5),y+rn()*5])}
   const q=new Path2D();q.moveTo(...L[0]);for(let i=1;i<L.length;i++)q.quadraticCurveTo(L[i-1][0]-4,(L[i-1][1]+L[i][1])/2,...L[i]);for(const pt of Rr.reverse())q.lineTo(...pt);q.closePath();fill(q,'#14602f');line(q,'#1e7a3a88',3)}
   for(const k of[-.73,-.36,0,.36,.73]){const q=new Path2D();for(let i=0;i<=20;i++){const t=-1.4+i/20*2.8;q[i?'lineTo':'moveTo'](k*100*Math.cos(t)+(i&1?2.5:-2.5),98*Math.sin(t))}line(q,'#4aa64a99',3)}},{shade:'#1c6a33'});
  stem('M0-94Q-4-118 14-124Q28-128 30-114',7,'#7d9a3a','#2f4712');break}
 case 12:{/* three bananas fanned out from one crown */
  const d='M-101-46C-80-22-40-24 4-28C42-32 60-48 67-76L91-74C114-20 97 58 28 85C-44 106-108 48-113-34Q-111-52-101-46Z',p=P(d);
  const one=(rot,k,cols,gl)=>{g.save();g.translate(80,-78);g.rotate(rot);g.scale(k,k);g.translate(-80,78);
   solid(p,cols,()=>{line(P('M-107-30C-70 46 34 64 82-60'),'#c88a0077',5);line(P('M-109-22C-74 72 48 90 95-50'),'#fff8b088',4);fill(el(-110,-40,15,16),'#6b4412')},{gloss:0});gl&&gloss(-70,6,.45,.8);g.restore()};
  one(.56,.8,['#ffe460','#eab81c','#b87606']);one(.29,.91,['#ffee7c','#f5c926','#cc8a08']);
  one(0,1,undefined,1);for(const[x,y,r]of[[-62,48,4],[-48,60,2.6],[64,42,4],[76,18,3],[46,60,2.4]])fill(el(x,y,r,r*.7),'#8a550a88');
  const t=P('M58-70C60-86 66-98 68-112Q80-120 93-111C93-98 95-88 95-72Q78-58 58-70Z');fill(t,'#a8ad3a');line(t,ink,5);fill(P('M67-106L68-113Q80-121 93-112L93-105Q80-100 67-106Z'),'#5e3c12');break}
 case 13:solid(el(0,0,97),undefined,()=>spin(150,(i,a)=>line(P(`M${Math.cos(a)*(80+i%18)} ${Math.sin(a)*(80+i%18)}l${Math.cos(a+.5)*9} ${Math.sin(a+.5)*9}`),i&1?'#e0b87a88':'#4a2c0c77',2)),{gloss:0});
  cut(0,el(0,0,84),'#e6f7a8',[[0,'#fbffd8'],[.3,'#f1fbb0'],[.42,'#b6e04a'],[.8,'#7cc02c'],[1,'#9ad63f']]);
  for(let i=0;i<30;i++){const a=i/30*TAU;line(P(`M${Math.cos(a)*36} ${Math.sin(a)*36}L${Math.cos(a)*74} ${Math.sin(a)*74}`),'#e4f79a77',2.4)}
  for(let i=0;i<26;i++){const a=i/26*TAU+.1,r=i&1?55:64;g.save();g.translate(Math.cos(a)*r,Math.sin(a)*r);g.rotate(a);fill(el(0,0,6,3.4),'#221a0c');fill(el(-1.5,-1,1.8,1),'#fff9');g.restore()}gloss(-60,-56,-.8,.7);break;
 case 14:leaf(6,-88,-.3,66,.36);leaf(-6,-88,3.45,56,.36);
  solid(P('M4-80C40-106 101-76 99 0C97 62 52 99 0 99C-52 99-97 62-99 0C-101-76-34-106 4-80Z'),undefined,()=>{all(rad(70,20,110,[[0,'#f0405add'],[1,'#f0405a00']]));all(rad(-60,-30,70,[[0,'#fff0c088'],[1,'#fff0c000']]));line(P('M4-82Q46-46 30 4'),'#b8304a99',5);line(P('M8-80Q54-44 38 4'),'#fff4',5)});stem('M4-82L6-104',9);break;
 case 15:solid(el(0,0,98),undefined,()=>spin(220,(i,a)=>{const r=78+i%22;line(P(`M${Math.cos(a)*r} ${Math.sin(a)*r}l${Math.cos(a+1.1)*14} ${Math.sin(a+1.1)*14}`),i%3?'#3a1e0a88':'#d9a56a88',2.4)}),{gloss:0});
  fill(el(0,2,82),'#5a3216');fill(el(0,2,79),rad(0,0,84,[[0,'#fffefa'],[.8,'#fffaf0'],[1,'#f1dfc2']]));fill(el(0,6,62),rad(-6,20,74,[[0,'#ffffff'],[.6,'#f3f3ee'],[1,'#d3d8d8']]));line(el(0,6,62),'#c4c6bf',2.5);gloss(-62,-52,-.8,.65);break;
 case 16:{solid(el(0,2,96),undefined,()=>{all(rad(34,-20,80,[[0,'#d4e0ff66'],[1,'#d4e0ff00']]));all(rad(-50,60,60,[[0,'#d4e0ff44'],[1,'#d4e0ff00']]))},{gloss:[-64,-34,-.95,.8]});
  g.save();g.translate(4,-70);g.scale(1,.62);let d='';for(let i=0;i<12;i++){const a=i/12*TAU-1.57,r=i&1?26:46;d+=(i?'L':'M')+Math.cos(a)*r+' '+Math.sin(a)*r}const s=P(d+'Z');fill(s,'#8ea6f2');line(s,ink,6);fill(el(0,0,21),'#1c2668');fill(el(0,5,12,9),'#3c4fb4');g.restore();break}
 case 17:leaf(2,-96,-.3,62);solid(P('M4-84C38-104 96-72 94 6C92 64 50 100 0 100C-50 100-92 64-94 6C-96-72-32-104 4-84Z'),undefined,()=>{all(rad(-34,20,90,[[0,'#ffb0f044'],[1,'#ffb0f000']]));line(P('M4-86Q-44-46-30 6'),'#33063f99',6);line(P('M0-86Q-52-46-38 6'),'#fff3',4)},{gloss:[56,-42,.9,.7]});stem('M4-86Q4-106 14-122',7);break;
 case 18:{stem('M0-94L0-112',12,'#8fae3c','#3f5a14');const p=P('M0-101C40-101 58-64 74-26C94 24 74 100 0 101C-74 100-94 24-74-26C-58-64-40-101 0-101Z');
  solid(p,['#e8e05a','#e8a22c','#8fb03a'],0,{gloss:0});g.save();g.scale(.87,.88);cut(0,p,'#ffd98a',[[0,'#ffac5a'],[.6,'#ff8534'],[1,'#ff9f45']]);g.restore();
  const h=P('M0 24C24 24 42 34 40 52C37 74 18 86 0 86C-18 86-37 74-40 52C-42 34-24 24 0 24Z');fill(h,'#d9541c');line(h,'#ffc27a',4);
  spin(17,(i,a)=>{const r=Math.sqrt(i/17)*31,x=Math.cos(a)*r,y=54+Math.sin(a)*r*.74;ball(x,y,7.5,['#6a6f74','#2b2d33','#0d0e12'],'#08080a',1.5)});gloss(-38,-66,-1,.7);break}
 case 19:leaf(4,-104,-.1,54);solid(P('M0-98C34-98 38-62 54-28C70-2 97 20 95 50C92 86 50 101 0 101C-50 101-92 86-95 50C-97 20-70-2-54-28C-38-62-34-98 0-98Z'),undefined,()=>{all(rad(76,40,80,[[0,'#ff8a4a88'],[1,'#ff8a4a00']]));pores(70,108,'#7a8a1a66',2);all(rad(-40,20,60,[[0,'#fffde088'],[1,'#fffde000']]))},{gloss:[-34,-52,-1.1,.85]});stem('M0-96Q-2-118 12-134',8);break;
 case 20:{const p=el(0,0,96);leaf(10,-86,-.4,56);stem('M2-86L6-110',8);
  solid(p,['#ffffff','#fdf3f1','#e9c9cf'],0,{shade:'#d79aa8',gloss:[-54,-48,-.75,.9]});
  const sh=P('M-120 26L-92 40L-74 24L-56 46L-36 32L-16 50L4 34L24 50L42 32L60 46L78 24L94 40L120 26L120 120L-120 120Z');
  clip(p,()=>{fill(sh,rad(-10,40,110,[[0,'#ff8a88'],[.5,'#e4485c'],[1,'#93163a']]));clip(sh,()=>{for(let r=0;r<6;r++)for(let k=-6;k<7;k++)ball(k*17+(r&1)*8.5,38+r*13,8,['#ff9a94','#de4058','#a01c3c'],'#8a1636',2)});line(sh,ink,4.5)});
  const cap=P('M-34-90Q-28-70-16-76Q-6-60 4-74Q14-62 22-76Q34-70 36-90Q0-106-34-90Z');fill(cap,'#dc4058');line(cap,ink,5);line(p,ink,6);break}
 case 21:leaf(6,-90,-.35,62,.46);leaf(-4,-90,3.5,46,.44);solid(P('M2-82C36-106 99-78 97 0C95 60 52 98 0 98C-52 98-95 60-97 0C-99-78-32-106 2-82Z'),undefined,()=>{all(rad(-64,46,86,[[0,'#ff4a34bb'],[1,'#ff4a3400']]));spin(22,(i,a)=>fill(el(-52+Math.cos(a)*i*1.7,44+Math.sin(a)*i*1.7,2.4),'#b8341899'));line(P('M2-84Q-50-40-34 40'),'#b84a1499',6);line(P('M-4-84Q-58-40-42 40'),'#fff6',4)},{gloss:[54,-46,.85,.8]});stem('M2-84L2-104',9);break;

 case 22:case 27:{const m=id==27,L=[];for(let r=0;r<(m?8:7);r++){const w=m?[2,3,4,4,4,4,3,2][r]:[3,4,5,5,4,3,2][r];for(let k=0;k<w;k++)L.push([(k-(w-1)/2)*(m?35:35),(m?-82:-66)+r*(m?24:26.5)])}
  if(m)stem('M0-88Q0-116 18-134',7,'#8fc04a','#2f4d14');for(const[x,y]of L)ball(x,y,m?21:21.5,undefined,ink,3.6);
  fill(el(0,m?14:14,46/(wide||1),30),rad(0,14,46,[[0,c2],[.7,c2+'dd'],[1,c2+'00']]));
  if(m){for(const a of[-2.6,-.5])leaf(0,-94,a,38,.4)}else{for(const a of[-3,-2.4,-.74,-.14])leaf(0,-76,a,58,.3);for(const a of[2.3,.84])leaf(0,-78,a,34,.36);stem('M0-80L6-112',7,'#6fbf3f','#1a4d22')}break}
 case 23:{const p=P('M0-101C40-101 48-54 68-20C100 32 78 100 0 101C-78 100-100 32-68-20C-48-54-40-101 0-101Z');solid(p,['#6b9a4a','#3a6a30','#1d4222'],()=>pores(90,110,'#12301555',3),{gloss:0});
  g.save();g.scale(.9,.91);fill(p,'#a9d158');g.restore();g.save();g.scale(.8,.83);fill(p,rad(0,10,100,[[0,'#fffbd0'],[.6,'#f4f3a4'],[1,'#d5e67c']]));g.restore();
  fill(el(3,53,36,34),'#a8b04a88');ball(0,49,33,['#e0a467','#a4622c','#5e300f'],'#4a240a',4);gloss(-36,-62,-1.05,.65);break}
 case 24:stem('M0-104L4-124',9,'#9fbf5a','#3f5a1c');solid(P('M0-108C12-84 24-62 52-44C92-18 104 26 88 58C72 92 40 101 0 101C-40 101-72 92-88 58C-104 26-92-18-52-44C-24-62-12-84 0-108Z'),undefined,()=>{for(const k of[-90,-56,-22,22,56,90])line(P(`M0-104Q${k*1.15} -20 ${k*.5} 100`),k%4?'#e3b0e055':'#1f082a55',4);all(rad(0,-104,66,[[0,'#b5cc6add'],[1,'#b5cc6a00']]))},{gloss:[-50,-16,-.9,.85]});break;
 case 25:{/* two glossy dates on one stalk */
  stem('M-2-92Q8-118 26-130',7,'#c99a4a','#5e3408');
  const d=(x,y,r,sx,sy)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(sx,sy);solid(P('M0-94C42-94 64-52 64 6C64 62 38 100 0 100C-38 100-64 62-64 6C-64-52-42-94 0-94Z'),undefined,()=>{for(const[k,a,b]of[[-50,-60,70],[-26,-78,-10],[-30,34,88],[28,-76,-16],[34,40,86],[50,-58,66]]){line(P(`M${k*.8} ${a}Q${k*1.2} ${(a+b)/2} ${k*.8} ${b}`),'#4a1f0499',5);line(P(`M${k*.8-4} ${a}Q${k*1.2-5} ${(a+b)/2} ${k*.8-4} ${b}`),'#ffdca055',3)}},{gloss:[-34,-50,-1,.95]});
   const c=P('M-20-88Q-18-106 0-107Q18-106 20-88Q10-80 0-85Q-10-80-20-88Z');fill(c,'#f2cd7a');line(c,ink,5);g.restore()};
  d(42,2,-.3,.84,.9);d(-26,6,.16,1.04,.94);break}

 case 26:{let z=11;const rn=()=>(z=(z*16807)%2147483647)/2147483647;
  solid(el(0,0,97),undefined,()=>{for(const k of[-150,-62,0,62,150])line(P(`M0-99Q${k} 0 0 99`),'#6f9a4488',8);
   /* raised netting, bent around the ball */
   const B=(u,v)=>{const d=Math.hypot(u,v)||1,q=Math.sin(Math.min(1.5,d/82))*97/d;return[u*q,v*q]},pt={};
   for(let r=-7;r<8;r++)for(let c=-7;c<8;c++)pt[r+'_'+c]=B(c*21+(r&1?10:0)+rn()*9-4,r*18+rn()*9-4);
   const n=new Path2D();for(let r=-7;r<7;r++)for(let c=-6;c<7;c++){const a=pt[r+'_'+c];for(const k of[r+'_'+(c+1),(r+1)+'_'+c,(r+1)+'_'+(r&1?c+1:c-1)])if(pt[k]&&rn()<.72){n.moveTo(...a);n.lineTo(...pt[k])}}line(n,'#a9772f77',5);line(n,'#fff8e0',2.8)});
  stem('M0-92L0-116M-16-118L18-112',8,'#a8b86a','#4c5a1c');break}

 case 28:leaf(16,-88,-.4,54);solid(el(0,0,97),undefined,()=>pores(90,98,'#c8502a66',2.4),{gloss:0});fill(el(0,0,85),'#fff6e6');
  for(let i=0;i<10;i++){g.save();g.rotate(i*TAU/10);const s=P('M0-9C-6-26-19-50-20-64C-20-78-8-79 0-79C8-79 20-78 20-64C19-50 6-26 0-9Z');fill(s,rad(0,-50,46,[[0,'#ff9a90'],[.6,'#ff6a6e'],[1,'#e84a5a']]));line(P('M-9-70Q-7-50-3-34M8-66Q7-52 4-40'),'#ffd0c899',2.6);g.restore()}
  all(rad(0,2,58,[[0,'#ffb0a8aa'],[.6,'#ff9a9455'],[1,'#ff9a9400']]));gloss(-60,-56,-.8,.7);break;
 case 29:solid(el(0,0,97),undefined,()=>pores(70,98,'#e0b8f055',2.2),{gloss:0});fill(el(0,2,82),'#fff0ee');line(el(0,2,82),'#c98ab8',3);
  fill(el(0,3,71),rad(0,0,76,[[0,'#ffe36a'],[.6,'#ffc02e'],[1,'#ee8f12']]));
  for(let i=0;i<20;i++){const a=i/20*TAU,r=i&1?50:60;g.save();g.translate(Math.cos(a)*r,3+Math.sin(a)*r);g.rotate(a);fill(el(0,0,11,8),'#ffd95a');line(el(0,0,11,8),'#e08a1077',1.6);fill(el(0,0,6.4,4.2),'#2a1a14');fill(el(-2,-1.4,2,1.2),'#fffb');g.restore()}gloss(-60,-54,-.8,.7);break;
 }
}

/* ---------- FACES: drawn live, so eyes can follow, blink and react ---------- */
const PC={},path2=d=>PC[d]||(PC[d]=new Path2D(d));
function face(g,id,mode,lx=0,ly=0,blink=0,small=1,time=0){
 const[fx,fy,fs]=FACE[id]||[0,6,1];g.save();g.translate(fx,fy);g.scale(fs*small,fs*small);g.lineCap=g.lineJoin='round';
 const E=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()},S=(d,w=6,c='#2a0f14')=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(path2(d))},ink='#2a0f14';
 for(const s of[-1,1])E(s*50,24,14,8.5,mode=='angry'?'#ff2a2a77':'#ff4d7a66');
 const open=!(mode=='joy'||mode=='hit'||mode=='sleep'||mode=='dead')&&!blink;
 for(const s of[-1,1]){const x=s*29,big=mode=='fall'||mode=='worry'?1.12:1;
  if(open){E(x,0,18.5*big,20.5*big,ink);E(x,0,15.5*big,17.5*big,'#fff');const px=x+lx*5,py=ly*5+1,r=mode=='fall'||mode=='worry'?8.5:12;E(px,py,r,r*1.14,'#30151a');E(px-r*.34,py-r*.45,r*.4,r*.4,'#fff');E(px+r*.36,py+r*.42,r*.18,r*.18,'#fffc')}
  else if(mode=='joy')S(`M${x-14} 5Q${x} -17 ${x+14} 5`,7);
  else if(mode=='hit')S(`M${x-s*-11} -11L${x-s*9} 0L${x+s*11} 11`,6.5);
  else if(mode=='dead')S(`M${x-10} -10L${x+10} 10M${x+10} -10L${x-10} 10`,6.5);
  else S(`M${x-14} 1Q${x} 13 ${x+14} 1`,6.5);
  if(mode=='angry')S(`M${x+s*16} -29L${x-s*13} -17`,7.5);
  if(mode=='worry')S(`M${x+s*15} -21L${x-s*10} -31`,6);
 }
 const mouth=(d,t)=>{const p=path2(d);g.fillStyle='#7a1424';g.fill(p);g.save();g.clip(p);E(0,t,11,8,'#ff7f8c');g.restore();g.strokeStyle=ink;g.lineWidth=4.5;g.stroke(p)};
 if(mode=='joy')mouth('M-19 18Q0 13 19 18Q17 45 0 46Q-17 45-19 18Z',44);
 else if(mode=='fall')mouth('M0 20C9 20 11 28 11 34C11 43 6 47 0 47C-6 47-11 43-11 34C-11 28-9 20 0 20Z',47);
 else if(mode=='angry')S('M-15 38Q0 22 15 38',6);
 else if(mode=='worry')S('M-17 33Q-10 24-4 32T10 32T18 30',5.5);
 else if(mode=='hit')S('M-13 30Q0 22 13 30',6);
 else if(mode=='dead')mouth('M-11 37Q0 20 11 37Q0 42-11 37Z',46);
 else if(mode=='sleep')E(0,29,6,5+Math.sin(time*2)*2,'#7a1424');
 else mouth('M-14 21Q0 25 14 21Q12 38 0 38Q-12 38-14 21Z',38);
 g.restore();
}
/* sprites are baked per size, so they stay sharp on every screen */
const baked={};
function sprite(id,px){const b=px<=110?110:px<=220?220:px<=440?440:880,k=id+'_'+b;if(baked[k])return baked[k];
 const c=document.createElement('canvas');c.width=c.height=b;const g=c.getContext('2d');g.translate(b/2,b/2);g.scale(b/300,b/300);paint(g,id);return baked[k]=c}
/* a still picture of one fruit, for menus */
function portrait(c,id,mode='happy',locked=false){const n=c.width,g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,n,n);g.drawImage(sprite(id,n),0,0,n,n);
 if(locked){g.globalCompositeOperation='source-in';g.fillStyle='#d9b98a';g.fillRect(0,0,n,n);g.globalCompositeOperation='source-over'}
 else{g.translate(n/2,n/2);g.scale(n/300,n/300);face(g,id,mode)}return c}
