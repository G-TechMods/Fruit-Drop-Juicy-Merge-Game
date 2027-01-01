/* Loads sounds, fonts and scripts behind the loading bar. */
(async()=>{
 'use strict';
 const bar=document.querySelector('#boot i'),report=p=>{bar.style.width=p+'%'};
 const SOUNDS='tap drop leaf land1 land2 wood1 wood2 glass1 glass2 pop1 pop2 pop3 squish1 squish2 squish3 thump no coin mar60 mar72 mar84 glo84 level best big over up sweep shake bomb heart giggle'.split(' ');
 const SCRIPTS=['platform.js','text.js','art.js','scene.js','crates.js','sound.js','game.js'];
 let done=0;const total=SOUNDS.length+SCRIPTS.length+1,tick=()=>report(5+93*(++done/total));
 window.BOOT={raw:{},saved:[]};
 /* the player's own progress, kept only in this browser */
 for(const k of['progress','economy','settings']){let v=null;try{v=localStorage.getItem('fruit-drop-'+k)}catch(e){}BOOT.saved.push(v)}
 const sounds=Promise.all(SOUNDS.map(n=>fetch('audio/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():null).then(b=>{if(b)BOOT.raw[n]=b},()=>{}).then(tick)));
 await Promise.all([document.fonts.load("20px 'Lilita One'"),document.fonts.load("800 16px 'Baloo 2'")]).catch(()=>{});tick();
 for(const f of SCRIPTS){await new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/'+f;s.onload=ok;s.onerror=no;document.body.append(s)});tick()}
 await sounds;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{report(100);PG.ready=true;const b=document.querySelector('#boot');b.style.opacity=0;b.style.pointerEvents='none';setTimeout(()=>b.remove(),320);loadMusic()}));
})();
