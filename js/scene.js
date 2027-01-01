/* ---------- ORCHARD SCENE: four times of day, one per level in turn ---------- */
const THEMES=[
 {name:'Morning',sky:['#59bdea','#a9e2f2','#fff0c4'],sun:['#fff8d8','#ffe48a',.76,.2,46],far:'#a9cbe0',snow:'#f4fbff',hill:['#a5d68f','#7cc46a','#55a94e'],tree:['#a8dc5c','#5fb245','#2f8240'],ground:['#8fd45a','#4f9f3c'],cloud:'#ffffff',fruit:'#ff5a4a'},
 {name:'Noon',sky:['#2f9fe8','#7fd0f5','#dff6ff'],sun:['#fffbe6','#fff0a0',.24,.13,40],far:'#8fb8dc',snow:'#ffffff',hill:['#8ecf6a','#62b84f','#3d9a43'],tree:['#9ad84c','#46a23c','#1f7038'],ground:['#7ccb48','#3f9436'],cloud:'#ffffff',fruit:'#ffb01f'},
 {name:'Sunset',sky:['#7a4fa8','#f2709c','#ffc87a'],sun:['#fff0b8','#ff9d4a',.5,.42,58],far:'#a0669f',snow:'#ffc2b0',hill:['#b8708a','#8d5a78','#6a4a66'],tree:['#e09a4a','#a3604a','#5f3a4e'],ground:['#b98a4a','#6e4a44'],cloud:'#ffb8a8',fruit:'#ffd84a'},
 {name:'Night',sky:['#141b4d','#33357f','#7a5aa8'],sun:['#fffdf0','#c8d4ff',.78,.17,30],far:'#3a4488',snow:'#8c9ad8',hill:['#2f5a7a','#23486a','#1a3658'],tree:['#3f8a78','#235c62','#143a4c'],ground:['#2f6a5a','#17404a'],cloud:'#6a70b8',fruit:'#ffcf6a',night:1}];
function drawScene(cv,k){
 const T=THEMES[k],dp=Math.min(2,devicePixelRatio||1),w=innerWidth,h=innerHeight,g=cv.getContext('2d');cv.width=w*dp;cv.height=h*dp;g.setTransform(dp,0,0,dp,0,0);
 let z=17;const rn=()=>(z=(z*16807)%2147483647)/2147483647,u=Math.min(1.5,Math.max(w,430)/430);
 const lg=(y0,y1,c)=>{const q=g.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
 const glow=(x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c.slice(0,7)+'00');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
 const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const H=h*.7;
 g.fillStyle=lg(0,H,T.sky);g.fillRect(0,0,w,h);
 if(T.night)for(let i=0;i<110;i++){g.globalAlpha=.3+rn()*.7;dot(rn()*w,rn()*H*.8,.5+rn()*1.3,'#fff')}g.globalAlpha=1;
 const[sc,sg,sx,sy,sr]=T.sun,X=w*sx,Y=h*sy;glow(X,Y,sr*5*u,sg+'99');glow(X,Y,sr*2.2*u,sg+'cc');dot(X,Y,sr*u*.8,sc);
 if(T.night){dot(X-8,Y-4,5,'#d9def5');dot(X+7,Y+8,3.5,'#d9def5');dot(X+4,Y-10,2.5,'#d9def5')}
 /* snowy peaks */
 const peaks=[];for(let x=-60;x<w+160;x+=90*u+rn()*50)peaks.push([x,H-(110+rn()*110)*u]);
 for(const[x,y]of peaks){const b=130*u;g.fillStyle=T.far;g.beginPath();g.moveTo(x-b,H+20);g.lineTo(x,y);g.lineTo(x+b,H+20);g.fill();
  const s=(H+20-y)*.3,q=b*.3;g.fillStyle=T.snow;g.beginPath();g.moveTo(x,y);g.lineTo(x+q,y+s);g.lineTo(x+q*.45,y+s*.72);g.lineTo(x+q*.1,y+s*1.05);g.lineTo(x-q*.35,y+s*.7);g.lineTo(x-q,y+s);g.fill()}
 g.fillStyle=lg(H-150*u,H,[T.sky[2]+'00',T.sky[2]+'cc']);g.fillRect(0,H-150*u,w,150*u+30);
 const hill=(y,a,f,p,c,c2)=>{g.fillStyle=lg(y-a,y+a*3,[c,c2]);g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+8;x+=8)g.lineTo(x,y+Math.sin(x*f+p)*a+Math.sin(x*f*2.3+p*2)*a*.3);g.lineTo(w,h);g.fill()};
 const tree=(x,y,s,fr)=>{g.fillStyle='#0002';g.beginPath();g.ellipse(x,y+2*s,30*s,6*s,0,0,7);g.fill();
  g.strokeStyle=T.night?'#3a2a3c':'#7a4a2a';g.lineWidth=9*s;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x,y-34*s);g.moveTo(x,y-22*s);g.lineTo(x+13*s,y-40*s);g.stroke();
  const L=[[0,-60,27],[-22,-46,20],[22,-46,20],[-13,-72,19],[15,-70,18],[0,-42,20]];
  for(const[c,dx,dy,m]of[[T.tree[2],0,0,1],[T.tree[1],-2,-4,.86],[T.tree[0],-6,-9,.5]])for(const[a,b,r]of L)dot(x+(a+dx)*s,y+(b+dy)*s,r*s*m,c);
  if(fr)for(const[a,b]of[[-20,-44],[8,-52],[22,-60],[-6,-74],[2,-36],[-26,-58],[18,-38]]){dot(x+a*s,y+b*s,4*s,T.fruit);dot(x+(a-1.2)*s,y+(b-1.4)*s,1.2*s,'#fffa')}};
 hill(H-26*u,14*u,.012/u,.6,T.hill[0],T.hill[1]);for(let x=12;x<w;x+=34*u)tree(x+rn()*8,H-20*u+Math.sin(x*.02)*8,.3*u);
 hill(H+8*u,12*u,.015/u,2.2,T.hill[1],T.hill[2]);for(let x=-6;x<w+20;x+=74*u)tree(x+rn()*10,H+18*u+Math.sin(x*.02)*6,.66*u,1);
 hill(H+46*u,9*u,.011/u,4,T.ground[0],T.ground[1]);
 /* fence */
 const fy=H+62*u,wood=T.night?['#7a6a92','#4a3f68']:k==2?['#d99a78','#8a5650']:['#fff3dc','#d9b98e'];
 g.lineWidth=2;g.strokeStyle='#0002';for(const y of[-26,-12]){g.fillStyle=wood[1];g.fillRect(0,fy+y*u,w,6*u)}
 for(let x=6;x<w;x+=23*u){g.fillStyle=lg(fy-38*u,fy+6*u,wood);g.beginPath();g.moveTo(x,fy+4*u);g.lineTo(x,fy-32*u);g.lineTo(x+6*u,fy-39*u);g.lineTo(x+12*u,fy-32*u);g.lineTo(x+12*u,fy+4*u);g.closePath();g.fill();g.stroke()}
 tree(w*-.02,fy+22*u,1.5*u,1);tree(w*1.02,fy+18*u,1.6*u,1);
 /* meadow */
 g.fillStyle=lg(fy,h,T.ground);g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+8;x+=8)g.lineTo(x,fy+6*u+Math.sin(x*.03)*4);g.lineTo(w,h);g.fill();
 for(let i=0;i<w*(h-fy)/420;i++){const x=rn()*w,y=fy+10+rn()*(h-fy),s=4+rn()*7;g.strokeStyle=rn()<.5?T.tree[0]+'99':T.tree[2]+'77';g.lineWidth=1.6;g.beginPath();g.moveTo(x-2,y);g.quadraticCurveTo(x-3,y-s*.6,x-5,y-s);g.moveTo(x,y);g.lineTo(x,y-s*1.2);g.moveTo(x+2,y);g.quadraticCurveTo(x+3,y-s*.6,x+5,y-s);g.stroke()}
 const fl=T.night?['#c8b8ff','#ffe9a8']:['#ffffff','#ffd84a','#ff8fb8'];
 for(let i=0;i<w*(h-fy)/2600;i++){const x=rn()*w,y=fy+16+rn()*(h-fy),r=1.8+rn()*1.8,c=fl[rn()*fl.length|0];for(let a=0;a<5;a++)dot(x+Math.cos(a*1.256)*r*1.3,y+Math.sin(a*1.256)*r*1.3,r,c);dot(x,y,r*.8,c=='#ffd84a'?'#d9801a':'#ffc02e')}
 /* boughs leaning in from the top corners */
 const bough=(x,y,d)=>{g.save();g.translate(x,y);g.scale(d*u,u);g.strokeStyle=T.night?'#33243a':'#6e4226';g.lineCap='round';g.lineWidth=11;g.beginPath();g.moveTo(-12,-6);g.quadraticCurveTo(40,20,92,8);g.stroke();
  for(let i=0;i<30;i++){const t=rn(),a=t*98-6,b=Math.sin(t*2.6)*14+rn()*34-22,r=rn()*2.4-.5,L=22+rn()*16;g.save();g.translate(a,b);g.rotate(r);g.fillStyle=T.tree[i<10?2:i<22?1:0];g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.4,-L*.42,L,0);g.quadraticCurveTo(L*.4,L*.42,0,0);g.fill();g.strokeStyle='#0002';g.lineWidth=1.2;g.beginPath();g.moveTo(2,0);g.lineTo(L*.85,0);g.stroke();g.restore()}g.restore()};
 bough(-6,4,1);bough(w+6,0,-1);
}
let sceneK=-1,front=0;
function setScene(k,force){if(k==sceneK&&!force)return;sceneK=k;const L=document.querySelectorAll('#sky canvas'),n=front^1;drawScene(L[n],k);L[n].style.opacity=1;L[front].style.opacity=0;front=n;document.body.dataset.sky=k}
function cloud(c,col){c.width=260;c.height=120;const g=c.getContext('2d');for(const[x,y,r]of[[60,78,34],[105,56,46],[158,62,42],[205,82,30],[130,86,36]]){const q=g.createRadialGradient(x-r*.2,y-r*.4,2,x,y,r);q.addColorStop(0,col);q.addColorStop(.8,col);q.addColorStop(1,col+'00');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
function ambience(){
 const a=$('#air');a.textContent='';
 for(let i=0;i<3;i++){const c=document.createElement('canvas');cloud(c,'#ffffff');c.className='cloud';c.style.cssText=`top:${3+i*11}%;width:${190-i*34}px;animation-duration:${70+i*26}s;animation-delay:-${20+i*41}s`;a.append(c)}
 for(let i=0;i<9;i++){const d=document.createElement('i');d.className='petal';d.style.cssText=`left:${(i*37+8)%100}%;animation-duration:${9+i%4*3}s;animation-delay:-${i*2.3}s`;a.append(d)}
 for(let i=0;i<14;i++){const d=document.createElement('i');d.className='fly';d.style.cssText=`left:${(i*29+5)%96}%;top:${48+(i*17)%46}%;animation-duration:${3+i%5}s;animation-delay:-${i*.7}s`;a.append(d)}
}
