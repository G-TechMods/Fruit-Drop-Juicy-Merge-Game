/* ---------- PLATFORM: pause, mute and language for the plain web version (no ads, no services) ---------- */
const $=s=>document.querySelector(s);
const PG=(()=>{
 let hidden=document.hidden,onChange=()=>{};
 document.addEventListener('visibilitychange',()=>{hidden=document.hidden;onChange('hidden',hidden)});
 return{
  ready:false,
  lang:String(navigator.language||'en').slice(0,2).toLowerCase(),
  desktop:!matchMedia('(pointer:coarse)').matches,
  rewarded:false, /* no ads here, so power-ups refill at every new level */
  watch(f){onChange=f},
  silent:()=>hidden,
  stopped:()=>hidden,
  /* hooks that a game portal's SDK could fill */
  msg(){},track(){},safe(){},onSize(){},pauseAd(place,next){next()},rewardAd(place,reward,after){after&&after(false)}
 };
})();
/* three small saved values, each with a version; read once by boot.js */
const KEYS={progress:{best:'faljodo',level:'fd-lv',crate:'fd-game',learned:'fd-seen',found:'fd-found'},economy:{coins:'fd-coins',crates:'fd-own',using:'fd-skin'},settings:{music:'fd-mus',sound:'fd-sfx',vibration:'fd-buzz',language:'fd-lang'}};
const MEM={},DIRTY=new Set(),GROUP={};
Object.entries(KEYS).forEach(([g,m],i)=>{let v=BOOT.saved&&BOOT.saved[i];if(typeof v=='string')try{v=JSON.parse(v)}catch(e){v=null}for(const[n,k]of Object.entries(m)){GROUP[k]=g;if(v&&typeof v=='object'&&v[n]!==undefined&&v[n]!==null)MEM[k]=String(v[n])}});
const LS=(k,v)=>{if(v===undefined)return k in MEM?MEM[k]:null;const s=v===null?null:String(v);if((MEM[k]??null)===s)return;if(s===null)delete MEM[k];else MEM[k]=s;DIRTY.add(GROUP[k])};
let writing=false;
/* one write with everything that changed: at level ends, purchases, settings, ads, when hidden, and at most twice a minute */
function commit(){
 if(typeof save=='function')save();if(!DIRTY.size||writing)return;
 const g=[...DIRTY];DIRTY.clear();writing=true;
 const v=g.map(k=>{const o={version:1};for(const[n,id]of Object.entries(KEYS[k]))if(id in MEM)o[n]=MEM[id];return JSON.stringify(o)});
 try{g.forEach((k,i)=>localStorage.setItem('fruit-drop-'+k,v[i]))}catch(e){}writing=false;
}
setInterval(()=>{if(!PG.stopped())commit()},30000);
let hintT;function hint(s){const h=$('#hint');h.textContent=s;h.hidden=false;clearTimeout(hintT);hintT=setTimeout(()=>h.hidden=true,2600)}
