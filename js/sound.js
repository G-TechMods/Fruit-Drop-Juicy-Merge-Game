/* ---------- SOUND: recorded effects and music files; one place decides when the game is silent ---------- */
let on=LS('fd-sfx')!='0',music=LS('fd-mus')!='0',buzz=LS('fd-buzz')!='0',ac=null,master,busM,busS,key=0,lastLand=0;
const BUF={},SONG={menu:{len:43.63636363636363,vol:.55},game:{len:67.36842105263158,vol:.5},tense:{len:13.150684931506849,vol:.6}};
let playing='',src=null;
function loadMusic(){for(const n in SONG)fetch('audio/music-'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():null).then(b=>{if(b){BOOT.raw['music-'+n]=b;decode('music-'+n)}},()=>{})}
function decode(n){if(!ac||BUF[n]||!BOOT.raw[n])return;const b=BOOT.raw[n];delete BOOT.raw[n];BUF[n]='wait';ac.decodeAudioData(b,a=>{BUF[n]=a},()=>{delete BUF[n]})}
/* browsers allow sound only after the first touch, click or key */
function audio(){
 if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
  const c=ac.createDynamicsCompressor();c.threshold.value=-10;c.ratio.value=4;c.connect(ac.destination);master=ac.createGain();master.connect(c);busM=ac.createGain();busS=ac.createGain();busS.gain.value=.9;busM.connect(master);busS.connect(master);
  Object.keys(BOOT.raw).forEach(decode)}
 quiet();return ac}
function quiet(){if(!ac)return;const q=PG.silent();master.gain.value=q?0:1;if(q){if(ac.state=='running')ac.suspend()}else if(ac.state!='running')ac.resume()}
PG.watch((k,v)=>{quiet();if(k=='hidden'&&v)commit();if(typeof last!='undefined')last=performance.now()});
/* music follows the screen: menu, game, or the tense tune when the crate is nearly full */
function tune(){
 if(!ac||PG.silent())return;const want=!music||dead?'':!$('#intro').hidden?'menu':mood?'tense':'game';
 if(want==playing)return;if(want&&!(BUF['music-'+want]instanceof AudioBuffer))return;
 const now=ac.currentTime;if(src){const{s,g}=src;g.gain.setTargetAtTime(0,now,.12);s.stop(now+.7);src=null}playing=want;if(!want)return;
 const s=ac.createBufferSource(),g=ac.createGain(),S=SONG[want];s.buffer=BUF['music-'+want];s.loop=true;s.loopStart=.2;s.loopEnd=.2+S.len;g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(S.vol,now+.35);s.connect(g).connect(busM);s.start(now,.25);src={s,g};
}
setInterval(()=>tune(),150);
function duck(v,d){if(!ac)return;const g=busM.gain,n=ac.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(v,n+.05);g.linearRampToValueAtTime(1,n+d)}
function hit1(n,v=1,rate=1,wait=0){const b=BUF[n];if(!on||!ac||PG.silent()||!(b instanceof AudioBuffer))return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g).connect(busS);s.start(ac.currentTime+wait)}
const any=(...a)=>a[Math.random()*a.length|0],near=()=>.94+Math.random()*.12;
const mar=(m,v,w)=>{const b=m<67?60:m<79?72:84;hit1('mar'+b,v,Math.pow(2,(m-b)/12),w)},glo=(m,v,w)=>hit1('glo84',v,Math.pow(2,(m-84)/12),w);
const SCALE=[0,2,4,7,9,12,14,16,19,21,24,26,28];
const sfx={
 tap:()=>hit1('tap',.55,near()),
 drop:l=>{hit1('drop',.5,1.25-Math.min(.5,l*.04));hit1('leaf',.12,1.2)},
 land:(v,r,chime)=>{const n=ac?ac.currentTime:0;if(n-lastLand<.05)return;lastLand=n;const g=Math.min(.7,v*.16),rate=Math.max(.6,1.5-r*.011);hit1(any('land1','land2'),g,rate);hit1(chime?any('glass1','glass2'):any('wood1','wood2'),g*(chime?.28:.4),rate*near())},
 merge:(l,combo)=>{const b=(l>12?60:72),n=SCALE[Math.min(12,combo-1+l%4)],r=Math.max(.6,1.35-l*.035);hit1(any('pop1','pop2','pop3'),.75,r*near());hit1(any('squish1','squish2','squish3'),.5,r*near());mar(b+n,.6,.02);mar(b+n+(combo>1?7:4),.36,.09);if(combo>1)glo(b+n+12,.3,.14);if(l>8){hit1('thump',.8,.75);for(let i=0;i<4;i++)glo(84+SCALE[i],.16,.1+i*.05)}},
 level:()=>{duck(.25,1.8);hit1('level')},big:()=>{duck(.1,3);hit1('big')},bomb:()=>{duck(.35,1);hit1('bomb',.9)},up:()=>hit1('up',.9),shake:()=>hit1('shake'),sweep:()=>hit1('sweep'),
 pop:(i=0)=>hit1(any('pop1','pop3'),.6,.8+Math.min(1,i*.05)),heart:()=>hit1('heart',.8),over:()=>{duck(.05,2.5);hit1('over')},best:()=>{duck(.3,1.6);hit1('best',.9)},giggle:()=>hit1('giggle',.7,near()),no:()=>hit1('no',.7),coin:()=>hit1('coin',.7)};
function buzzer(p){if(buzz&&!PG.stopped())try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
