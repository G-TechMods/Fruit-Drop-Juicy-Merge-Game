/* ---------- GAME DATA ---------- */
const cv=$('#c'),x=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* true-to-life sizes by sprite id: a cherry is small, a banana is not */
const SIZE=[15,19,23,28,35,38,45,58,53,67,86,96,49,30,33,71,13,25.5,75,40.5,21.5,27,16.5,42.5,24,20,80,17.5,62,31.5];
const N=['Cherry','Strawberry','Grapes','Lemon','Orange','Apple','Guava','Banana','Mango','Pomegranate','Dragon fruit','Pineapple','Watermelon'];
const K=[0,1,2,3,4,5,6,12,8,7,9,10,11],R=K.map(k=>SIZE[k]);
const BK=[...K],BN=[...N],BR=[...R];
/* one new fruit per level: goes in before this fruit, sprite id, name */
const NEW=[['Orange',13,'Kiwi'],['Orange',14,'Peach'],['Pineapple',15,'Coconut'],['Cherry',16,'Blueberry'],['Lemon',17,'Plum'],['Pineapple',18,'Papaya'],['Guava',19,'Pear'],['Grapes',20,'Lychee'],['Lemon',21,'Apricot'],['Strawberry',22,'Raspberry'],['Guava',23,'Avocado'],['Plum',24,'Fig'],['Lychee',25,'Dates'],['Pineapple',26,'Melon'],['Strawberry',27,'Mulberry'],['Dragon fruit',28,'Grapefruit'],['Peach',29,'Passion fruit']];
const W=404,H=600,TOP=135,G=1150,VX=-22,VY=18,VW=W+44,VH=627;
let lv=1,goal=500,from=0,F=[],P=[],SP=[],Q=[],used={},score=0,shown=0,cur=0,nxt=0,aim=W/2,sx=W/2,sway=0,recoil=0,ready=0,dead=false,mode=null,danger=0,mood=0,shake=0,rock=0,slow=0,flash=0;
let combo=0,comboT=0,bestCombo=0,saved1=false,top1=0,last1=null,idle=0,now=0,best=0,bestLv=1,startBest=0,dropped=false,beat=0,deadT=0,cardShown=false;
best=+LS('faljodo')||0;bestLv=+LS('fd-lv')||1;dropped=!!LS('fd-seen');
/* any fruit up to an orange can come next, small ones a little more often */
const EASE=2,rnd=()=>Math.pow(Math.random(),EASE)*R.filter(r=>r<36).length|0,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fmt=n=>Math.round(n).toLocaleString(LANG),brief=n=>n<1e5?fmt(n):(n/1e3).toFixed(n<1e6?1:0)+'K',soft=n=>fruitName(n).replace('Pomegr','Pome\u00adgr').replace('Waterm','Water\u00adm');

/* ---------- LEVELS ---------- */
/* a new fruit is inserted into the chain, so fruits already in the crate stay as they are */
function addFruit([before,id,name]){
 const i=N.indexOf(before);R.splice(i,0,SIZE[id]);K.splice(i,0,id);N.splice(i,0,name);
 for(const f of F)if(f.l>=i)f.l++;
 if(cur>=i)cur++;if(nxt>=i)nxt++;if(top1>=i)top1++;
 return i;
}
const step2=n=>n<7?400+n*200:1000;
function chainFor(n){R.splice(0,R.length,...BR);K.splice(0,K.length,...BK);N.splice(0,N.length,...BN);F=[];lv=1;goal=500;from=0;while(lv<n){lv++;from=goal;goal+=step2(lv);if(NEW[lv-2])addFruit(NEW[lv-2])}theme()}
function theme(){const k=(lv-1)%4;setScene(k);key=[0,2,5,-3][k];$('#lv').textContent=lv;$('#goal').textContent=brief(goal);shown=Math.max(0,shown-.7)}
function levelUp(){
 lv++;earn(10);from=goal;goal+=step2(lv);const got=NEW[lv-2];
 if(got){const i=addFruit(got);if(R[i]<37)nxt=i;showNext()}
 if(lv>bestLv)LS('fd-lv',bestLv=lv);
 theme();if(!PG.rewarded)used={};mode=null;tools();sfx.level();buzzer([30,40,60]);PG.msg('level_completed',{level:String(lv-1)});PG.track('level_reached',{level:lv,score});commit();
 if(got)unlock(got[1],t('unlockedAt',{n:lv}),.1);
 else{const c=$('#up');$('#upn').textContent=t('levelN',{n:lv});portrait($('#upc'),11,'joy');$('#upr').hidden=PG.rewarded;c.hidden=true;void c.offsetWidth;c.hidden=false;clearTimeout(levelUp.t);levelUp.t=setTimeout(()=>c.hidden=true,2100)}
 confetti(46);for(const f of F)f.joy=1.4;
}

/* ---------- NEW FRUIT CARD: the game waits until Continue ---------- */
let found=new Set([0,1,2,3,4]),U=[];try{JSON.parse(LS('fd-found')||'[]').forEach(i=>found.add(i))}catch(e){}
function unlock(id,why,wait){if(why&&!found.has(id)||!found.has(id)){found.add(id);LS('fd-found',JSON.stringify([...found]))}else if(!why)return;Q.push({t:wait,f(){U.push([id,why]);nextCard()}})}
function nextCard(){
 if(!U.length||!$('#unlock').hidden)return;const[id,why]=U.shift(),i=K.indexOf(id);if(i<0)return nextCard();
 mileCard=false;$('#unlock h2').textContent=t('newfruit');$('#ukm').hidden=false;
 $('#ukw').textContent=why||t('made');$('#ukn').textContent=soft(N[i]);portrait($('#ukc'),id,'joy');
 const pair=(a,b)=>`<canvas width="150" height="150" data-i="${a}"></canvas><i>+</i><canvas width="150" height="150" data-i="${a}"></canvas><i>=</i><canvas width="150" height="150" data-i="${b}"></canvas>`;
 const last=i==K.length-1;$('#ukm').innerHTML=last?pair(i-1,i):pair(i,i+1);document.querySelectorAll('#ukm canvas').forEach(c=>portrait(c,K[c.dataset.i]));
 down=false;$('#unlock').hidden=false;sfx.best();buzzer([20,40,40]);nextCard.at=performance.now();setTimeout(()=>$('#ukgo').focus({preventScroll:true}),950);
}
/* every 1,000 points the game stops for a card, once the chain is over and nothing is at risk;
   its Continue is the break where an ad may come. A fruit card at the same moment takes its place. */
let mile=0,mileCard=false;const mileDue=()=>PG.rewarded&&score>=(mile+1)*1000;
function milestone(){
 if(!mileDue()||comboT>0||danger||down||mode||rock>0||dead||Q.length||U.length||F.some(f=>f.t<.5))return;
 mile=Math.floor(score/1000);mileCard=true;$('#unlock h2').textContent=t('wellDone');$('#ukn').textContent=t('points',{n:fmt(mile*1000)});$('#ukw').textContent=t('nextStop',{n:fmt(mile*1000+1000)});$('#ukm').hidden=true;
 portrait($('#ukc'),K[Math.min(top1,K.length-1)],'joy');$('#unlock').hidden=false;sfx.best();confetti(40);nextCard.at=performance.now();setTimeout(()=>$('#ukgo').focus({preventScroll:true}),950);
}
const waiting=()=>!$('#unlock').hidden||!$('#ask').hidden;

/* ---------- COINS AND CRATE SHOP: coins come only from playing, crates change only the look ---------- */
let coins=100,own=['wood'],skin='wood',runCoins=0;
{const c=LS('fd-coins');if(c!==null&&c!==''&&isFinite(c))coins=Math.max(0,+c);try{const o=JSON.parse(LS('fd-own')||'[]');if(Array.isArray(o))own=[...new Set(['wood',...o.filter(i=>CRATES.some(c=>c.id==i))])]}catch(e){}const k=LS('fd-skin');if(own.includes(k))skin=k}
function purse(){document.querySelectorAll('.purse b').forEach(b=>b.textContent=fmt(coins))}
function earn(n){coins+=n;runCoins+=n;LS('fd-coins',coins);purse()}
let shopFrom=null;
function shop(open){
 $('#shop').hidden=!open;sfx.tap();
 if(open){$('#need').textContent=t('earn');PG.track('shop_opened');shelves();shopFrom=document.activeElement;$('#racks').scrollTop=0}else{last=performance.now();shopFrom&&shopFrom.focus&&shopFrom.focus({preventScroll:true})}
}
function shelves(){
 purse();$('#shopad').hidden=!PG.rewarded;$('#shopad span').textContent=t('adCoins',{n:60});const L=$('#racks');
 if(!L.children.length)CRATES.forEach(c=>{const d=document.createElement('div'),p=document.createElement('canvas'),n=document.createElement('strong'),b=document.createElement('button');p.width=300;p.height=330;cratePic(p,c);n.textContent=CN[c.name];b.className='btn';b.onclick=()=>pick(c,d);d.dataset.id=c.id;d.append(p,n,b);L.append(d)});
 for(const d of L.children){const c=crateOf(d.dataset.id),b=d.lastChild,has=own.includes(c.id),now=skin==c.id;d.classList.toggle('now',now);b.disabled=now;b.className='btn'+(has?now?' used':' go':coins>=c.price?' buy':' far');b.innerHTML=has?now?t('inuse'):t('use'):'<i class="coin"></i>'+fmt(c.price);b.setAttribute('aria-label',has?(now?t('inuse'):t('use'))+': '+CN[c.name]:CN[c.name]+': '+c.price)}
}
function pick(c,d){
 const fresh=!own.includes(c.id);
 if(fresh&&coins<c.price){sfx.no();const n=$('#need');n.textContent=t('need',{n:fmt(c.price-coins)});n.classList.remove('nudge');void n.offsetWidth;n.classList.add('nudge');return}
 if(fresh){coins-=c.price;own.push(c.id);LS('fd-coins',coins);LS('fd-own',JSON.stringify(own));sfx.best();buzzer([20,40,40]);$('#need').textContent=t('yours',{c:CN[c.name]});PG.track('item_bought',{item_id:c.id,price:c.price,currency:'coins'})}else{sfx.up();$('#need').textContent=t('set',{c:CN[c.name]})}
 skin=c.id;LS('fd-skin',skin);commit();size();shelves();d.classList.remove('hop');void d.offsetWidth;d.classList.add('hop');
}

/* ---------- PHYSICS ---------- */
function make(px,py,l,r=R[l]){return{x:px,y:py,px,py,l,r,a:0,w:0,sq:0,sv:0,t:0,ph:Math.random()*9,joy:0,ouch:0}}
function hit(f,v){if(v>1){f.sv+=Math.min(v,4)*.4;if(v>1.5){sfx.land(v,f.r,crateOf(skin).chime);if(v>3.2)f.ouch=.32}}}
function step(dt){
 for(const f of F){
  const vx=(f.x-f.px)*.999,vy=Math.max(-3,(f.y-f.py)*.999);f.px=f.x;f.py=f.y;f.x+=vx;f.y+=vy+G*dt*dt;f.vy=vy;
  f.a+=f.w*dt;f.w*=.97;f.a=Math.atan2(Math.sin(f.a),Math.cos(f.a))*.99;if(Math.hypot(vx,vy)<.08){f.px+=vx*.5;f.py+=vy*.2}f.t+=dt;f.r+=Math.min(R[f.l]-f.r,60*dt);
  f.sv+=(-500*f.sq-14*f.sv)*dt;f.sq=clamp(f.sq+f.sv*dt,-.16,.16);f.joy-=dt;f.ouch-=dt;
 }
 for(let k=0;k<3;k++){
  for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){
   const a=F[i],b=F[j];if(a.gone||b.gone)continue;
   const dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r;if(dx>m||dx<-m||dy>m||dy<-m)continue;
   const d=Math.hypot(dx,dy)||.01;if(d>m)continue;
   if(a.l==b.l){merge(a,b);continue}
   const nx=dx/d,ny=dy/d,wa=a.r*a.r,wb=b.r*b.r,sa=wb/(wa+wb),sb=1-sa;
   const rx=(b.x-b.px)-(a.x-a.px),ry=(b.y-b.py)-(a.y-a.py),vn=rx*nx+ry*ny,vt=ry*nx-rx*ny,o=(m-d)*.7;
   a.x-=nx*o*sa;a.y-=ny*o*sa;b.x+=nx*o*sb;b.y+=ny*o*sb;
   if(!k){
    const j2=vn<-.5?vn*.35:0,fr=vt*.02,ix=nx*j2-ny*fr,iy=ny*j2+nx*fr;
    a.px-=ix*sa;a.py-=iy*sa;b.px+=ix*sb;b.py+=iy*sb;
    a.w+=(vt/dt/a.r-a.w)*.03;b.w+=(vt/dt/b.r-b.w)*.03;hit(a,-vn);hit(b,-vn);
   }
  }
  for(const f of F){
   const r=f.r;
   if(f.x<r+5||f.x>W-r-5){const v=f.x-f.px;f.x=f.x<r+5?r+5:W-r-5;f.px=f.x+v*.35}
   if(f.y>H-r-5){const vx=f.x-f.px,vy=f.y-f.py;f.y=H-r-5;f.py=f.y+(vy>.6?vy*.3:0);f.px=f.x-vx*.995;f.w=vx/dt/r;if(!k){hit(f,vy);if(vy>2)dust(f.x,H-6,f.r)}}
  }
 }
 F=F.filter(f=>!f.gone);
}

/* ---------- EFFECTS ---------- */
const hue=(l,i)=>C0[K[l]][i];
function dust(px,py,r){if(calm)return;for(let i=0;i<5;i++)P.push({k:'puff',x:px+(Math.random()-.5)*r*1.6,y:py,vx:(Math.random()-.5)*60,vy:-8-Math.random()*16,s:4+Math.random()*5,t:.4,m:.4})}
function juice(px,py,l,n=16,pw=1){
 const big=R[l]/40;if(calm)n=6;
 for(let i=0;i<n;i++){const a=Math.random()*TAU,v=(70+Math.random()*210)*pw;P.push({k:'drop',x:px+Math.cos(a)*R[l]*.5,y:py+Math.sin(a)*R[l]*.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,c:hue(l,i%3?1:0),s:(2+Math.random()*4)*(.7+big*.5),t:.75,m:.75})}
 const L=[];for(let i=0;i<9;i++){const a=Math.random()*TAU,d=R[l]*(.3+Math.random()*1.1);L.push([Math.cos(a)*d,Math.sin(a)*d,R[l]*(.1+Math.random()*.22)])}
 SP.push({x:px,y:Math.min(py,H-20),c:hue(l,1),L,t:3.2,r:R[l]*.62});if(SP.length>14)SP.shift();
}
function confetti(n){if(calm)n=10;const C=['#ff5a4a','#ffcf33','#59c25a','#4ab4f0','#ff7ab8','#ffffff'];for(let i=0;i<n;i++)P.push({k:'conf',x:Math.random()*W,y:VY-10-Math.random()*60,vx:(Math.random()-.5)*90,vy:70+Math.random()*150,c:C[i%6],a:Math.random()*6,w:(Math.random()-.5)*14,s:4+Math.random()*4,t:2.2,m:2.2})}
function say(txt,px,py,size,c='#fff',o='#7a2a12',t=.95){P.push({k:'txt',x:px,y:py,vx:0,vy:-34,txt,size,c,o,t,m:t})}
function merge(a,b){
 a.gone=b.gone=true;const l=a.l,px=(a.x+b.x)/2,py=(a.y+b.y)/2,last=l>=K.length-1;
 if(lesson==2){lesson=3;teach();LS('fd-seen','1');dropped=true;PG.track('tutorial_completed');Q.push({t:2.6,f(){$('#hand').hidden=true;lesson=0}})}
 combo=comboT>0?combo+1:1;comboT=1.2;bestCombo=Math.max(bestCombo,combo);idle=0;
 const pts=(l+1)*(l+2)/2*combo+(last?200:0);add(pts);earn(1+(l>>2)+(last?25:0));
 for(const f of[a,b])P.push({k:'ghost',x:f.x,y:f.y,x1:px,y1:py,l,a:f.a,r:f.r,t:.1,m:.1});
 juice(px,py,l,12+l*2);P.push({k:'ring',x:px,y:py,r:R[l],c:hue(l,0),t:.45,m:.45});
 for(let i=0;i<5+l/2;i++)P.push({k:'star',x:px+(Math.random()-.5)*R[l]*2.2,y:py+(Math.random()-.5)*R[l]*2.2,vx:0,vy:-30,s:5+Math.random()*6,a:Math.random(),t:.3+Math.random()*.4,m:.7});
 if(!calm){shake=Math.min(10,l*1.1);if(l>5)slow=.1}
 say('+'+fmt(pts),px,py-R[l]*.5,15+Math.min(13,l*1.2));
 if(combo>1)say(t('comboN',{n:combo}),W/2,205,Math.min(40,22+combo*3),['#ffe14d','#ffb02e','#ff7a3d','#ff4f7a'][Math.min(3,combo-2)],'#6b1c10',1.1);
 buzzer(Math.min(40,8+l*3));
 if(last){sfx.big();confetti(90);flash=.8;say(t('juicy'),W/2,280,54,'#ffe14d','#a01a2c',1.8);return}
 sfx.merge(l,combo);
 const f=make(px,py,l+1,R[l]);f.sv=2.2;f.joy=.9;f.px=px-((a.x-a.px)+(b.x-b.px))*.25;F.push(f);
 if(l+1>top1){top1=l+1;unlock(K[l+1],'',.55);if(l+1>5){say(plain(N[l+1])+'!',px,py-R[l]-20,24,'#fff',hue(l+1,3),1.2);sfx.giggle()}}
}
function showNext(){portrait($('#nx'),K[nxt]);const c=$('#nx').parentNode;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}
function add(n){score+=n;if(score>best){best=score;LS('faljodo',best)}$('#best').textContent=brief(best);const s=$('#score');s.classList.toggle('long',score>=1e5);if(n){s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump')}}

/* ---------- SAVE: a half-played crate is still there next time ---------- */
function pack(){return{v:2,lv,score,cur:K[cur],nxt:K[nxt],used,top1:K[top1],runCoins,saved1,bestCombo,startBest,F:F.map(f=>[+f.x.toFixed(1),+f.y.toFixed(1),K[f.l],+f.a.toFixed(2)])}}
function save(){if(typeof F!='undefined'&&!dead&&F.length)LS('fd-game',JSON.stringify(pack()))}
/* crates saved by the first version used places in an older chain, in a narrower crate */
function convert(d){const k=[0,1,2,12,8,3,4,5,6,7,9,10,11],B=[4,5,6,0,12,10,5,2,8,2,6,3,12,11,12,7,4];for(let n=2;n<=d.lv&&NEW[n-2];n++)k.splice(k.indexOf(B[n-2]),0,NEW[n-2][1]);const id=l=>k[l]===undefined?0:k[l];return{...d,v:2,cur:id(d.cur),nxt:id(d.nxt),top1:id(d.top1),F:d.F.map(a=>[+a[0]+(W-360)/2,a[1],id(a[2]),a[3]])}}
function unpack(d){if(!d||!Array.isArray(d.F)||d.v!=1&&d.v!=2)return false;if(d.v==1)d=convert(d);chainFor(d.lv|0||1);const at=k=>Math.max(0,K.indexOf(k));score=shown=+d.score||0;cur=at(d.cur);nxt=at(d.nxt);if(R[cur]>40)cur=rnd();if(R[nxt]>40)nxt=rnd();used={};for(const p in d.used||{})if(d.used[p]&&d.used[p]!='again')used[p]=1;top1=at(d.top1);bestCombo=d.bestCombo|0;runCoins=d.runCoins|0;saved1=!!d.saved1;startBest=d.startBest|0;F=d.F.filter(a=>K.includes(a[2])).map(a=>{const f=make(+a[0],+a[1],at(a[2]));f.a=+a[3]||0;return f});fresh();return true}
function fresh(){mile=Math.floor(score/1000);P=[];SP=[];Q=[];ready=.3;danger=0;dead=cardShown=false;deadT=0;funeral.n=funeral.k=0;$('#score').textContent=fmt(score);shown=score-.7;mode=null;combo=0;idle=0;$('#over').hidden=$('#up').hidden=$('#unlock').hidden=true;U=[];add(0);showNext();tools()}
function reset(){LS('fd-game',null);chainFor(1);score=shown=top1=bestCombo=runCoins=0;saved1=false;startBest=best;used={};cur=dropped?3:0;nxt=dropped?4:0;fresh()}

/* ---------- DRAWING ---------- */
let PX=2,backC,frontC,vig;
function size(){
 const w=$('#wrap').getBoundingClientRect(),s=Math.max(.3,Math.min(w.width/VW,w.height/VH)),dp=Math.min(2,devicePixelRatio||1);
 cv.style.width=VW*s+'px';cv.style.height=VH*s+'px';PX=Math.min(2.8,s*dp);cv.width=VW*PX;cv.height=VH*PX;
 const sk=crateOf(skin);[backC,frontC]=[sk.back,sk.frame].map((f,i)=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');g.setTransform(PX,0,0,PX,-VX*PX,-VY*PX);f(kit(g,i?9:5),W,H);return c});
 if(sceneK>=0)setScene(sceneK,true);
}
const stamp=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,8,32,32,32);q.addColorStop(0,'#5a2a0a66');q.addColorStop(1,'#5a2a0a00');g.fillStyle=q;g.fillRect(0,0,64,64);return c})();
function look(f){let tx=sx,ty=82;if(last1&&last1.t<1.2&&last1!=f){tx=last1.x;ty=last1.y}const dx=tx-f.x,dy=ty-f.y,d=Math.hypot(dx,dy)||1,a=-(f.a||0),c=Math.cos(a),s=Math.sin(a),m=Math.min(1,d/60);return[(dx*c-dy*s)/d*m,(dx*s+dy*c)/d*m]}
function mind(f){
 if(dead)return'dead';if(f.joy>0)return'joy';if(f.ouch>0)return'hit';if(f.t<3&&f.vy>2.2)return'fall';
 if(f.t>1&&f.y-f.r<TOP+30)return'worry';if(mood)return'angry';if(idle>22&&f.t>4)return'sleep';return'happy'}
function fruit(g,px,py,l,o={}){
 const r=o.r||R[l],s=r*3,sq=o.sq||0;g.save();g.translate(px,py);g.scale(1+sq,1-sq);if(o.a)g.rotate(o.a);
 g.drawImage(sprite(K[l],s*(o.px||PX)),-s/2,-s/2,s,s);
 if(o.face){g.scale(r/100,r/100);face(g,K[l],o.face,o.lx||0,o.ly||0,o.blink,r<20?1.22:r<30?1.1:1,now)}g.restore()}
const winks=ph=>((now+ph)%3.9)<.13;
function branch(px,py,a){
 x.save();x.translate(px,py);x.rotate(a);x.lineCap='round';
 const L=(c,w,d)=>{x.strokeStyle=c;x.lineWidth=w;x.stroke(path2(d))};
 for(const d of['M-50 3Q-10-5 48-4','M-24-1Q-30-10-40-15','M26-3Q34-12 44-15']){L('#4a240e',d[1]=='-'&&d[2]=='5'?14:8,d)}
 L('#a8672f',9,'M-50 3Q-10-5 48-4');L('#a8672f',4,'M-24-1Q-30-10-40-15');L('#a8672f',4,'M26-3Q34-12 44-15');L('#e3a865',2.2,'M-46 0Q-10-8 42-7');
 x.fillStyle='#e8bd84';x.strokeStyle='#4a240e';x.lineWidth=2.4;x.beginPath();x.ellipse(50,-4,4,6.5,0,0,TAU);x.fill();x.stroke();
 const fl=Math.sin(now*3)*.06+recoil*.05;
 for(const[u,v,r,n,c]of[[-40,-15,-2.7,20,1],[-38,-14,-1.5,18,0],[-14,-4,-2.1,24,0],[-8,-5,-1.15,25,1],[10,-6,-1.9,20,1],[20,-5,-.7,24,0],[43,-15,-1.2,19,1],[44,-14,-.1,18,0]]){
  x.save();x.translate(u,v);x.rotate(r+fl*(c?1:-1));const q=x.createLinearGradient(0,-8,0,8);q.addColorStop(0,c?'#b4ea62':'#8ad24c');q.addColorStop(1,c?'#4aa83a':'#2c8238');x.fillStyle=q;x.strokeStyle='#1a4d22';x.lineWidth=2;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(n*.4,-n*.52,n,0);x.quadraticCurveTo(n*.4,n*.52,0,0);x.fill();x.stroke();x.lineWidth=1;x.beginPath();x.moveTo(2,0);x.lineTo(n*.8,0);x.stroke();x.restore()}
 x.restore();
}
function landing(r){let y=H-r-5;for(const f of F){const dx=f.x-aim,m=r+f.r;if(Math.abs(dx)<m){const v=f.y-Math.sqrt(m*m-dx*dx);if(v<y&&v>82)y=v}}return y}
function draw(dt){
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);
 comboT-=dt;shake*=Math.pow(.86,dt*60);if(shake<.2)shake=0;flash=Math.max(0,flash-dt*1.6);rock=Math.max(0,rock-dt);
 const home=()=>{x.setTransform(PX,0,0,PX,-VX*PX,-VY*PX);x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);if(rock>0&&!calm){const a=Math.sin(rock*34)*.022*Math.min(1,rock*2.4);x.translate(W/2,600);x.rotate(a);x.translate(-W/2,-600)}};
 home();x.drawImage(backC,VX,VY,VW,VH);
 const was=mood,full=F.filter(f=>f.t>1);mood=+(!!danger||full.length>(was?28:33)||full.some(f=>f.y-f.r<(was?300:265)));
 /* juice stains soak into the boards */
 SP=SP.filter(s=>(s.t-=dt)>0);for(const s of SP){x.globalAlpha=Math.min(.3,s.t*.16);x.fillStyle=s.c;x.beginPath();x.arc(s.x,s.y,s.r,0,TAU);for(const[a,b,r]of s.L){x.moveTo(s.x+a+r,s.y+b);x.arc(s.x+a,s.y+b,r,0,TAU)}x.fill()}x.globalAlpha=1;
 /* limit rope */
 const hot=Math.min(1,danger/1.5);if(hot>0){const q=x.createLinearGradient(0,68,0,TOP+70);q.addColorStop(0,`rgba(255,40,40,${.18+hot*.4})`);q.addColorStop(1,'rgba(255,40,40,0)');x.fillStyle=q;x.fillRect(4,68,W-8,TOP+4)}
 x.lineCap='round';for(const[c,w]of[[hot?'#a01020':'#8a5a2b',5],[hot?'#ff4a4a':'#f3d59a',2.6]]){x.strokeStyle=c;x.lineWidth=w+(hot?Math.sin(now*18)*.8:0);x.setLineDash([10,9]);x.beginPath();x.moveTo(12,TOP);x.lineTo(W-10,TOP);x.stroke()}x.setLineDash([]);
 for(const f of F){const s=f.r*2.7;x.drawImage(stamp,f.x-s/2+3,f.y-s/2+f.r*.16,s,s)}
 sx+=(aim-sx)*Math.min(1,dt*24);sway+=((aim-sx)*.006-sway)*Math.min(1,dt*10);recoil*=Math.pow(.86,dt*60);idle+=dt;
 const play=!dead&&!mode;
 if(play&&ready<=0){const r=R[cur],ly=landing(r);x.fillStyle='#fff';x.strokeStyle='#b9793c';x.lineWidth=1.2;for(let y=82+r+9+(now*22%15);y<ly-r*.6;y+=15){x.globalAlpha=clamp((ly-y)/60,.25,.95);x.beginPath();x.arc(aim,y,2.5,0,TAU);x.fill();x.stroke()}
  x.globalAlpha=.55;x.setLineDash([5,5]);x.lineWidth=2.2;x.strokeStyle=hue(cur,1);x.beginPath();x.arc(aim,ly,r-1,0,TAU);x.stroke();x.setLineDash([]);x.globalAlpha=1}
 for(const f of F){const[lx,ly]=look(f),m=mind(f);fruit(x,f.x,f.y,f.l,{r:f.r*(1+(m=='sleep'?Math.sin(now*2+f.ph)*.014:0)),a:f.a,sq:f.sq+(mode?Math.sin(now*12+f.ph)*.02:0),face:m,lx,ly,blink:winks(f.ph)});
  if(mode&&!(mode=='up'&&f.l==K.length-1)){x.strokeStyle=mode=='bomb'?'#ff3d3d':'#2fbf57';x.globalAlpha=.55+Math.sin(now*7)*.35;x.lineWidth=3;x.beginPath();x.arc(f.x,f.y,f.r+1,0,TAU);x.stroke();x.globalAlpha=1}}
 x.drawImage(frontC,VX,VY,VW,VH);
 if(!dead){const bx=clamp(sx,42,W-42),by=78-R[cur]-recoil*3;
  if(ready<=0||ready<.24){const g=ready>0?1-ready/.24:1,e=g<1?1+2.7*Math.pow(g-1,3)+1.7*Math.pow(g-1,2):1;if(!mode)fruit(x,sx,82,cur,{r:Math.max(1,R[cur]*e),a:sway*2.2+Math.sin(now*2)*.04,face:'happy',ly:.8,blink:winks(1)})}
  branch(bx,by,sway*.7+Math.sin(now*1.7)*.012)}
 /* chain on the tray */
 const n=R.length,st=clamp(Math.max(top1,...F.map(f=>f.l),0)-9,0,n-13);
 (n>13?[...R.keys()].slice(st,st+12).concat(n-1):[...R.keys()]).forEach((l,i)=>{const X0=20+i*(W-40)/12,o=l<=top1||l<=4;x.globalAlpha=o?1:.38;fruit(x,X0,621+(l==cur&&play?Math.sin(now*5)*1.5:0),l,{r:o?12:10.5,face:o?'happy':0});x.globalAlpha=1});
 /* particles */
 P=P.filter(p=>(p.t-=dt)>0);
 for(const p of P){const q=p.t/p.m;
  if(p.vx!==undefined){p.x+=p.vx*dt;p.y+=p.vy*dt}
  if(p.k=='ghost'){const e=1-q;fruit(x,p.x+(p.x1-p.x)*e,p.y+(p.y1-p.y)*e,p.l,{a:p.a,r:p.r*(1-e*.25),face:'joy'})}
  else if(p.k=='ring'){x.globalAlpha=q;x.strokeStyle='#fff';x.lineWidth=11*q;x.beginPath();x.arc(p.x,p.y,p.r+(1-q)*(p.g||46),0,TAU);x.stroke();x.strokeStyle=p.c;x.lineWidth=5*q;x.stroke()}
  else if(p.k=='star'){const s=p.s*Math.sin(q*3.14);x.globalAlpha=1;x.save();x.translate(p.x,p.y);x.rotate(p.a+now*2);x.fillStyle='#fffbe0';x.strokeStyle='#ffb02e';x.lineWidth=1.4;x.beginPath();for(let i=0;i<8;i++){const r=i&1?s*.32:s;x[i?'lineTo':'moveTo'](Math.cos(i*.785)*r,Math.sin(i*.785)*r)}x.closePath();x.fill();x.stroke();x.restore()}
  else if(p.k=='drop'){p.vy+=640*dt;if(p.y>H-6&&p.vy>0){p.y=H-6;p.vy*=-.25;p.vx*=.5}x.globalAlpha=Math.min(1,q*2);const v=Math.hypot(p.vx,p.vy),k=Math.min(1.9,1+v/320);x.save();x.translate(p.x,p.y);x.rotate(Math.atan2(p.vy,p.vx));x.fillStyle=p.c;x.beginPath();x.ellipse(0,0,p.s*k,p.s/Math.sqrt(k),0,0,TAU);x.fill();x.fillStyle='#fffa';x.beginPath();x.arc(p.s*.2,-p.s*.3,p.s*.25,0,TAU);x.fill();x.restore()}
  else if(p.k=='puff'){x.globalAlpha=q*.5;x.fillStyle='#fff3d6';x.beginPath();x.arc(p.x,p.y,p.s*(1.6-q*.6),0,TAU);x.fill()}
  else if(p.k=='conf'){p.a+=p.w*dt;p.vx+=Math.sin(now*4+p.a)*4;x.globalAlpha=Math.min(1,q*3);x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(1,Math.cos(p.a*1.7));x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s*.35,p.s,p.s*.7);x.restore()}
  else if(p.k=='leaf'){p.vx+=Math.sin(now*5+p.a)*6;p.a+=dt*3;x.globalAlpha=Math.min(1,q*2);x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle='#62c23f';x.strokeStyle='#1a4d22';x.lineWidth=1.4;x.beginPath();x.moveTo(-8,0);x.quadraticCurveTo(0,-7,8,0);x.quadraticCurveTo(0,7,-8,0);x.fill();x.stroke();x.restore()}
  else if(p.k=='boom'){const e=1-q;x.globalAlpha=q;for(const[c,m]of[['#ff5a1f',1],['#ffb02e',.74],['#fff6c8',.45]]){x.fillStyle=c;x.beginPath();for(let i=0;i<18;i++){const r=(i&1?.72:1)*m*p.r*(.4+e*1.5);x[i?'lineTo':'moveTo'](p.x+Math.cos(i*.349+p.a)*r,p.y+Math.sin(i*.349+p.a)*r)}x.closePath();x.fill()}}
  else if(p.k=='txt'){const g=1-q,e=g<.18?g/.18:1,s=(e<1?1.25*e:1+Math.max(0,.25-(g-.18)*2));x.globalAlpha=Math.min(1,q*3);x.save();x.font=`${p.size}px 'Lilita One','Baloo 2',sans-serif`;x.textAlign='center';x.textBaseline='middle';const w=x.measureText(p.txt).width/2+8;x.translate(clamp(p.x,Math.min(w,W/2),Math.max(W-w,W/2)),Math.max(52,p.y));x.scale(s,s);x.lineJoin='round';x.lineWidth=p.size*.28;x.strokeStyle=p.o;x.strokeText(p.txt,0,0);x.fillStyle=p.c;x.fillText(p.txt,0,0);x.restore()}
  x.globalAlpha=1}
 if(flash>0){x.setTransform(1,0,0,1,0,0);x.globalAlpha=flash*.7;x.fillStyle='#fffbe0';x.fillRect(0,0,cv.width,cv.height);x.globalAlpha=1}
 /* dashboard numbers roll up */
 if(shown!=score){shown+=(score-shown)*Math.min(1,dt*12);if(Math.abs(score-shown)<.6)shown=score;$('#score').textContent=fmt(shown);$('#bar').style.width=clamp((shown-from)/(goal-from)*100,0,100)+'%'}
}

/* ---------- MAIN LOOP ---------- */
const paused=()=>!$('#set').hidden||!$('#intro').hidden||!$('#shop').hidden||!$('#lang').hidden;
let last=0,acc=0,saveT=0;
function loop(t){
 const dt=clamp((t-last)/1000,0,.05);last=t;if(PG.stopped()){requestAnimationFrame(loop);return}now+=dt;
 if(!$('#intro').hidden)hero(dt);
 else{
  if(!paused()){
   slow-=dt;if(!waiting())acc+=dt*(slow>0?.25:1);
   while(acc>=1/180){acc-=1/180;if(dead||waiting())continue;
    step(1/180);ready-=1/180;if(score>=goal)levelUp();
    for(const q of Q)q.t-=1/180;const due=Q.filter(q=>q.t<=0);if(due.length){Q=Q.filter(q=>q.t>0);due.forEach(q=>q.f())}
    danger=F.some(f=>f.t>1.2&&f.y-f.r<TOP-8&&Math.hypot(f.x-f.px,f.y-f.py)<.8)?danger+1/180:0;
    if(danger>1.5){if(PG.rewarded&&!saved1)rescue();else finish()}
    if(!waiting())milestone();
   }
   if(danger>.1&&!dead&&!waiting()&&(beat-=dt)<0){beat=.42;sfx.heart();buzzer(15)}
   if(dead)funeral(dt);
   draw(dt);
  }
 }
 requestAnimationFrame(loop);
}
/* one offer per game: an ad clears the fruit near the rope */
function rescue(){
 saved1=true;danger=0;down=false;sfx.no();
 ask(t('saveT'),t('saveD'),t('adSave'),t('end'),()=>PG.rewardAd('save_crate',()=>{
  const top=F.filter(f=>f.y-f.r<TOP+130);F=F.filter(f=>!top.includes(f));F.forEach(f=>{f.px=f.x;f.py=f.y});top.forEach(f=>{juice(f.x,f.y,f.l,8);P.push({k:'ring',x:f.x,y:f.y,r:f.r,c:hue(f.l,0),t:.35,m:.35})});danger=0;ready=.5;sfx.sweep()},won=>{if(!won)finish()}),finish);
}
/* a question with a clear yes and a clear no */
function ask(title,text,yes,no,onYes,onNo){
 $('#askt').textContent=title;$('#askd').textContent=text;$('#askyes span').textContent=yes;$('#askno').textContent=no;const c=$('#ask'),shut=f=>()=>{c.hidden=true;last=performance.now();sfx.tap();f&&f()};$('#askyes').onclick=shut(onYes);$('#askno').onclick=shut(onNo);c.hidden=false}
function finish(){dead=true;deadT=0;mode=null;tools();LS('fd-game',null);PG.msg('level_failed',{level:String(lv)});PG.track('game_over',{level:lv,score,biggest:N[top1],best_combo:bestCombo});commit();sfx.over();buzzer([60,60,120]);shake=calm?0:9}
/* the full crate bursts one fruit at a time, then the result card comes */
function funeral(dt){
 deadT+=dt;const n=funeral.n||(funeral.n=Math.max(1,F.length));
 if(deadT>.9&&F.length){funeral.k=(funeral.k||0)+dt;const gap=Math.min(.09,1.7/n);while(funeral.k>gap&&F.length){funeral.k-=gap;F.sort((a,b)=>b.y-a.y);const f=F.pop();juice(f.x,f.y,f.l,8);P.push({k:'ring',x:f.x,y:f.y,r:f.r,c:hue(f.l,0),t:.35,m:.35});sfx.pop(n-F.length)}}
 if(!F.length&&deadT>1.4&&!cardShown){cardShown=true;funeral.n=0;setTimeout(()=>{if(!dead)return;const nb=score>startBest&&score>0;
  $('#fin').textContent=fmt(score);$('#nb').hidden=!nb;$('#s1').textContent=lv;$('#got').textContent=fmt(runCoins);$('#s2').textContent='x'+Math.max(1,bestCombo);$('#s3').textContent=soft(N[top1]);portrait($('#bigf'),K[top1],nb?'joy':'happy');$('#double').hidden=!PG.rewarded||!runCoins;$('#double span').textContent=t('adCoins',{n:fmt(runCoins)});$('#over').hidden=false;if(nb){sfx.best();confetti(70)}},350)}
}

/* ---------- INPUT ---------- */
function pos(e){const b=cv.getBoundingClientRect();return{x:VX+(e.clientX-b.left)*VW/b.width,y:VY+(e.clientY-b.top)*VH/b.height}}
function setAim(v){const r=R[cur]+6;aim=clamp(v,r,W-r)}
function letGo(){
 if(ready>0||dead||mode||paused()||waiting())return;setAim(aim);
 const f=make(aim+Math.random()-.5,82,cur);f.w=Math.random()-.5;F.push(f);last1=f;idle=0;recoil=2.4;sfx.drop(cur);buzzer(6);
 for(let i=0;i<2&&!calm;i++)P.push({k:'leaf',x:aim+(i?26:-22),y:60,vx:(Math.random()-.5)*50,vy:44+Math.random()*30,a:Math.random()*6,t:1.3,m:1.3});
 cur=nxt;nxt=lesson==2||lesson==1?0:rnd();showNext();ready=.45;if(lesson==1){lesson=2;teach()}
}
let down=false;
cv.onpointerdown=e=>{down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}if(!mode)setAim(pos(e).x);idle=0};
cv.onpointermove=e=>{if(!mode)setAim(pos(e).x)};
cv.onpointercancel=()=>down=false;
cv.onpointerup=e=>{
 if(!down||dead||paused()||waiting())return;down=false;
 if(mode){
  const p=pos(e);let f=null,d=1e9;for(const q of F){const k=Math.hypot(q.x-p.x,q.y-p.y)-q.r;if(k<12&&k<d){d=k;f=q}}
  if(!f||(mode=='up'&&f.l==K.length-1))return;
  if(mode=='bomb')bomb(f);else upgrade(f);use(mode);return;
 }
 setAim(pos(e).x);letGo();
};
/* keys by position on the keyboard, never Esc: the browser needs it to leave full screen */
addEventListener('keydown',e=>{
 if(PG.stopped()||e.ctrlKey||e.metaKey||e.altKey)return;const c=e.code,ok=c=='Enter'||c=='Space';
 if(!$('#unlock').hidden){if(ok&&!e.repeat){e.preventDefault();if(performance.now()-nextCard.at>600)$('#ukgo').click()}return}
 if(!$('#lang').hidden||!$('#shop').hidden||!$('#ask').hidden||!$('#over').hidden)return;
 if(!$('#intro').hidden){if(ok&&!e.repeat&&!(e.target.closest&&e.target.closest('button'))){e.preventDefault();$('#play').click()}return}
 if(c=='KeyP'&&!dead&&!e.repeat){if(mode){mode=null;tools()}else panel($('#set').hidden);return}
 if(paused())return;const s=e.shiftKey?4:14;
 if(c=='ArrowLeft'||c=='KeyA')setAim(aim-s);else if(c=='ArrowRight'||c=='KeyD')setAim(aim+s);else if(c=='Space'||c=='ArrowDown'||c=='KeyS'){if(!e.repeat)letGo()}else return;e.preventDefault()});
addEventListener('wheel',e=>{if(!e.target.closest||!e.target.closest('#racks,#list,.card'))e.preventDefault()},{passive:false});

/* ---------- POWER-UPS ---------- */
function bomb(t){
 F=F.filter(f=>f!=t);juice(t.x,t.y,t.l,26,1.6);P.push({k:'boom',x:t.x,y:t.y,r:Math.max(34,t.r),a:Math.random(),t:.32,m:.32},{k:'ring',x:t.x,y:t.y,r:t.r,g:130,c:'#ffb02e',t:.5,m:.5});
 for(const f of F){const dx=f.x-t.x,dy=f.y-t.y,d=Math.hypot(dx,dy)||1,p=clamp(1-(d-t.r-f.r)/90,0,1)*3;f.px-=dx/d*p;f.py-=dy/d*p*.8;if(p>.6)f.ouch=.5}
 sfx.bomb();shake=calm?0:15;buzzer([40,30,60])}
function upgrade(f){f.l++;f.sv=2.4;f.joy=1.2;if(f.l>top1){top1=f.l;unlock(K[f.l],'',.6)}sfx.up();juice(f.x,f.y,f.l-1,10);P.push({k:'ring',x:f.x,y:f.y,r:f.r,c:'#8af06a',t:.5,m:.5});for(let i=0;i<14;i++)P.push({k:'star',x:f.x+(Math.random()-.5)*f.r*2.4,y:f.y+(Math.random()-.2)*f.r*2,vx:0,vy:-90,s:6+Math.random()*6,a:0,t:.4+Math.random()*.4,m:.8});say(plain(N[f.l])+'!',f.x,f.y-f.r-10,24,'#fff','#1a6b2c',1.2)}
/* each power-up is free once in a game; after that every use costs one ad.
   Where ads do not exist, all four come back at each new level instead. */
function use(p){used[p]=1;mode=null;tools()}
function tools(){
 document.querySelectorAll('nav button').forEach(b=>{const p=b.dataset.p;const spent=!!used[p]&&PG.rewarded;b.disabled=!!used[p]&&!spent;b.classList.toggle('refill',spent);b.classList.toggle('on',mode==p)});
 const bar=$('#toast');bar.hidden=!mode;if(mode)$('#tt').textContent=t(mode=='bomb'?'tapbomb':'tapup');
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
 if(dead||paused()||waiting())return;const p=b.dataset.p;sfx.tap();idle=0;
 if(!F.length){say(t('nofruit'),W/2,250,22);return}
 if(p=='clean'&&!F.some(f=>f.l<2)){mode=null;tools();say(t('nosmall'),W/2,250,22);return}
 if(used[p]){const n=t(p);mode=null;tools();ask(t('refillT',{p:n}),t('refillD',{p:n}),t('adRefill',{p:n}),t('no'),()=>PG.rewardAd('refill_power',()=>{delete used[p];tools()},won=>{/* the power-up starts by itself after the ad */if(won&&!dead&&!paused())b.click()}));return}
 if(!F.length){say(t('nofruit'),W/2,250,22);return}
 if(p=='bomb'||p=='up'){mode=mode==p?null:p;tools();return}
 mode=null;
 if(p=='shake'){rock=calm?0:.75;sfx.shake();buzzer([30,30,30,30,30]);[0,.17,.34].forEach((t,i)=>Q.push({t:t+.001,f(){for(const f of F){f.px+=(Math.random()-.5+(i&1?.25:-.25))*4.5;f.py+=Math.random()*3;f.ouch=.3}}}))}
 else{const S=F.filter(f=>f.l<2);if(!S.length){say(t('nosmall'),W/2,250,22);tools();return}
  sfx.sweep();S.sort((a,b)=>a.x-b.x).forEach((f,i)=>Q.push({t:.08+i*.055,f(){if(!F.includes(f))return;f.gone=true;F=F.filter(q=>q!=f);juice(f.x,f.y,f.l,9);sfx.pop(i);add(f.l+1)}}))}
 use(p);
});
$('#toast button').onclick=()=>{mode=null;tools();sfx.tap()};

/* ---------- MENUS ---------- */
/* every language is listed by its own name, behind a globe, so anyone can find it */
function langs(open){$('#lang').hidden=!open;sfx.tap();if(!open)return;const L=$('#langs');L.textContent='';
 for(const[id,name]of LANGS){const b=document.createElement('button');b.className='btn'+(id==LANG?' go':'');b.lang=id;b.textContent=name;b.onclick=()=>{langs(false);if(id!=LANG)setLang(id)};L.append(b)}}
function setLang(id){LANG=id;LS('fd-lang',id);commit();speak();
 $('#racks').textContent='';view($('#book').hidden?'menu':'book');if(!$('#book').hidden)book();tools();if(lesson)teach();add(0);$('#score').textContent=fmt(score);$('#goal').textContent=brief(goal);showNext();
 const going=F.length>0&&!dead;$('#play b').textContent=t(going?'cont':'play');$('#ib b').textContent=fmt(best);PG.track('settings_changed',{setting:'language',value:id})}
document.querySelectorAll('.tolang').forEach(b=>b.onclick=()=>langs(true));$('#langx').onclick=()=>langs(false);
function panel(open){if(open==!$('#set').hidden)return;$('#set').hidden=!open;PG.msg(open?'level_paused':'level_resumed',{level:String(lv)});view('menu');if(!open)last=performance.now();sfx.tap()}
function view(v){$('#menu').hidden=v!='menu';$('#book').hidden=v!='book';const r=$('#restart');r.dataset.sure='';r.lastChild.textContent=t('restart')}
function labels(){for(const[id,v,k]of[['mus',music,'fd-mus'],['sfx',on,'fd-sfx'],['vib',buzz,'fd-buzz']]){$('#'+id).setAttribute('aria-checked',v);LS(k,+v)}$('#mute').classList.toggle('no',!music&&!on)}
function book(){
 const ids=[...BK],names=[...BN],at={};NEW.forEach(([before,id,name],n)=>{const i=names.indexOf(before);ids.splice(i,0,id);names.splice(i,0,name);at[id]=n+2});
 const top=Math.max(lv,bestLv);let have=0;const L=$('#list');L.textContent='';
 ids.forEach((id,i)=>{const lock=at[id]>top,d=document.createElement('div'),c=document.createElement('canvas'),b=document.createElement('b');if(!lock)have++;c.width=c.height=150;portrait(c,id,'happy',lock);b.textContent=soft(names[i]);d.append(c,b);d.className=lock?'lock':'';if(lock){const s=document.createElement('small');s.textContent=t('levelN',{n:at[id]});d.append(s)}else d.onclick=()=>{portrait(c,id,'joy');sfx.giggle();d.classList.remove('hop');void d.offsetWidth;d.classList.add('hop');setTimeout(()=>portrait(c,id),700)};L.append(d)});
 $('#have').textContent=t('have',{a:have,b:ids.length});
}
$('#gear').onclick=()=>{if(!dead)panel(true)};$('#close').onclick=()=>panel(false);
document.querySelectorAll('.toshop').forEach(b=>b.onclick=()=>shop(true));$('#shopx').onclick=()=>shop(false);
$('#fl').onclick=()=>{sfx.tap();book();view('book')};$('#back').onclick=()=>{sfx.tap();view('menu')};
$('#mus').onclick=()=>{music=!music;audio();labels();commit();sfx.tap()};
$('#mute').onclick=()=>{const v=!(music||on);music=on=v;audio();labels();commit();sfx.tap()};
$('#home').onclick=()=>{sfx.tap();commit();$('#set').hidden=true;PG.msg('level_paused',{level:String(lv)});PG.pauseAd('to_menu',menuScreen)};
$('#shopad').onclick=()=>PG.rewardAd('shop_coins',()=>{earn(60);sfx.coin();shelves()});
$('#sfx').onclick=()=>{on=!on;audio();labels();commit();sfx.tap()};
$('#vib').onclick=()=>{buzz=!buzz;labels();commit();buzzer(30);sfx.tap()};
$('#restart').onclick=e=>{const b=e.currentTarget;sfx.tap();if(!b.dataset.sure){b.dataset.sure=1;b.lastChild.textContent=t('sure');return}panel(false);reset()};
$('#ukgo').onclick=()=>{$('#unlock').hidden=true;sfx.tap();const points=mileCard,due=!U.length&&(points||mileDue()),go=()=>{last=performance.now();ready=Math.max(ready,.25);if(!points)PG.msg('level_started',{level:String(lv)});nextCard()};if(!due)return go();mile=Math.floor(score/1000);PG.pauseAd('score_milestone',go)};
$('#double').onclick=()=>{$('#double').hidden=true;const n=runCoins;PG.rewardAd('double_coins',()=>{earn(n);$('#got').textContent=fmt(runCoins);sfx.coin()},won=>{if(!won)$('#double').hidden=false})};
$('#again').onclick=()=>{sfx.tap();$('#over').hidden=true;PG.pauseAd('play_again',()=>{reset();PG.msg('level_started',{level:'1'})})};
addEventListener('pointerdown',audio);
addEventListener('contextmenu',e=>e.preventDefault());addEventListener('keydown',audio);

/* ---------- INTRO: a basket of fruit that watches your finger ---------- */
const hc=$('#hero'),hg=hc.getContext('2d');let HS=1,HX=0,HD=1,hp={x:195,y:0},ht=0;
const HF=[[10,86,128,46],[5,300,122,46],[18,48,176,40],[14,344,178,40],[11,196,142,78],[8,122,206,46],[4,276,208,44],[2,196,226,40],[1,78,232,30],[16,318,234,28],[0,238,238,26],[12,154,246,30]].map(([id,x,y,r],i)=>({id,x,y,r,d:.15+i*.09,joy:0,hop:0,ph:i*1.7}));
function heroSize(){const b=hc.getBoundingClientRect(),dp=Math.min(2,devicePixelRatio||1);if(!b.width)return;hc.width=b.width*dp;hc.height=b.height*dp;HS=Math.min(hc.width/390,hc.height/378);HX=(hc.width/HS-390)/2;HD=dp/HS}
function basket(g){
 const q=g.createLinearGradient(0,226,0,350);q.addColorStop(0,'#e0a05a');q.addColorStop(1,'#9a5a24');const p=new Path2D('M22 232L368 232L336 338Q332 350 318 350L72 350Q58 350 54 338Z');g.fillStyle=q;g.fill(p);g.save();g.clip(p);
 for(let r=0;r<7;r++)for(let c=-1;c<16;c++){const x0=14+c*26+(r&1)*13,y0=234+r*18;const s=g.createLinearGradient(0,y0,0,y0+17);s.addColorStop(0,'#f3c07a');s.addColorStop(.5,'#d08c42');s.addColorStop(1,'#8f5020');g.fillStyle=s;g.strokeStyle='#6e3a14';g.lineWidth=1.6;g.beginPath();g.roundRect(x0,y0,25,16,7);g.fill();g.stroke()}g.restore();g.strokeStyle='#5a2c0e';g.lineWidth=4;g.stroke(p);
 for(let i=0;i<22;i++){const X=13+i*16.5,s=g.createLinearGradient(X,222,X+10,246);s.addColorStop(0,'#ffd490');s.addColorStop(1,'#a8662c');g.fillStyle=s;g.strokeStyle='#5a2c0e';g.lineWidth=2;g.beginPath();g.ellipse(X+7,234,12,9,.7,0,TAU);g.fill();g.stroke()}
}
let bask;
function hero(dt){
 ht+=dt;const g=hg;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,hc.width,hc.height);g.scale(HS,HS);const top=hc.height/HS-360;g.translate(HX,top);
 g.fillStyle='#0003';g.beginPath();g.ellipse(195,350,170,14,0,0,TAU);g.fill();
 for(const f of HF){let k=clamp((ht-f.d)/.75,0,1);if(calm)k=1;const n=7.56,d=2.75;let e=k;e=k<1/d?n*k*k:k<2/d?n*(k-=1.5/d)*k+.75:k<2.5/d?n*(k-=2.25/d)*k+.9375:n*(k-=2.625/d)*k+.984;
  if(!f.fell&&ht>f.d+.27){f.fell=1;f.sq=.12;sfx.land(3,f.r*.6)}f.joy-=dt;f.hop=Math.max(0,f.hop-dt*2.4);f.sq=(f.sq||0)*Math.pow(.9,dt*60);
  const y=f.y-(1-e)*(top+420)-Math.sin(f.hop*3.14)*22+(calm?0:Math.sin(ht*2+f.ph)*1.6),dx=hp.x-f.x,dy=hp.y-top-y,D=Math.hypot(dx,dy)||1;
  g.save();g.translate(f.x,y);g.rotate(Math.sin(ht*1.3+f.ph)*.04);g.scale(1+f.sq,1-f.sq);const s=f.r*3;g.drawImage(sprite(f.id,s*HS),-s/2,-s/2,s,s);g.scale(f.r/100,f.r/100);face(g,f.id,f.joy>0?'joy':'happy',dx/D,dy/D,((ht+f.ph)%3.9)<.13,1,ht);g.restore();f.yy=y+top}
 if(!bask||bask.width!=Math.round(390*HS)){bask=document.createElement('canvas');bask.width=Math.round(390*HS);bask.height=360*HS;const b=bask.getContext('2d');b.scale(HS,HS);basket(b)}
 g.drawImage(bask,0,0,390,360);
}
const hpos=e=>{const b=hc.getBoundingClientRect();hp={x:(e.clientX-b.left)*HD-HX,y:(e.clientY-b.top)*HD}};
$('#intro').onpointermove=hpos;
$('#intro').onpointerdown=e=>{hpos(e);if(e.target!=hc)return;for(let i=HF.length;i--;){const f=HF[i];if(Math.hypot(hp.x-f.x,hp.y-f.yy)<f.r){f.joy=1.1;f.hop=1;setTimeout(sfx.giggle,30);break}}};
function begin(){$('#intro').hidden=true;last=performance.now();audio();sfx.up();PG.msg('level_started',{level:String(lv)});if(!dropped){lesson=F.length?2:1;teach()}}
$('#play').onclick=begin;$('#new').onclick=()=>{reset();begin()};
/* the first game teaches by doing: aim and drop, merge a pair, then the goal */
let lesson=0;
function teach(){const h=$('#hand');h.classList.toggle('still',lesson!=1);$('#lesson').textContent=t(lesson==1?PG.desktop?'aimD':'aimT':lesson==2?'twin':'grow');h.hidden=false}
function menuScreen(){
 const going=F.length>0&&!dead;$('#play b').textContent=t(going?'cont':'play');$('#new').hidden=!going;$('#ib').hidden=!best;$('#ib b').textContent=fmt(best);
 $('#hand').hidden=true;mode=null;tools();heroSizeSoon();$('#intro').hidden=false;last=performance.now();
}
const heroSizeSoon=()=>requestAnimationFrame(()=>{heroSize()});

/* ---------- START ---------- */
function word(el,t,cols){[...t].forEach((c,i)=>{const s=document.createElement('span');s.textContent=s.dataset.c=c;s.style.setProperty('--c',cols[i%cols.length]);s.style.animationDelay=(.1+(i+(el.dataset.o|0))*.06)+'s';el.append(s)})}
word($('#w1'),'Fruit',['#ff4a3d','#ff8a1c','#ffc81f','#5cc23a','#ff4f8f']);word($('#w2'),'Drop',['#8a55e0','#ff5a3d','#ffb01f','#3fb54a']);
labels();ambience();purse();
let saved=null;try{saved=JSON.parse(LS('fd-game')||'null')}catch(e){}
if(!(saved&&unpack(saved))){saved=null;reset()}
menuScreen();$('#keys').hidden=!PG.desktop;
function fit(){PG.safe();heroSize();size()}
let ft;const refit=()=>{clearTimeout(ft);ft=setTimeout(fit,120)};addEventListener('resize',refit);PG.onSize(refit);new ResizeObserver(refit).observe($('#game'));
fit();
requestAnimationFrame(t=>{last=t;loop(t)});
