/* ============================================================
   eggs.js — built-in hidden commands. Each plays a one-time animation
   and unlocks a hidden gallery piece (see content/gallery.js).
   To add a no-code secret instead, add  secret:'words'  to a gallery piece.
   This file is safe to keep on the real site.
   ============================================================ */
(function(){
'use strict';
const SC=window.SC,{pr,wait,ramp,top}=SC.shell,played=new Set();
SC.eggHints.push('try going faster than light.','what happens at the very beginning?','you are a good coder: make a hot drink.','never type the scariest command. (okay, type it.)','the number is between 10 and 12.','something drifts by near the bottom of the page: call it.');

/* register(command words, id of the piece it unlocks, animation) — the animation plays once per page load */
function egg(cmds,id,fn,again){
  const run=()=>{if(played.has(id)){pr(again||'you have done that already. check the gallery.','m');return}played.add(id);fn();};
  [].concat(cmds).forEach(c=>SC.eggs[c]=run)}
const done=(id,ms)=>wait(ms,()=>{SC.gallery.unlock(id);SC.gallery.reveal(id)});

egg('warp','tunnel',()=>{pr('engaging warp drive…','m');wait(500,()=>{SC.shellOpen(false);top();SC.FX.speed=16;wait(2400,()=>ramp('speed',16,1,1400));done('tunnel',3000)})});
egg('bigbang','genesis',()=>{pr('t = 0 …','m');wait(500,()=>{SC.shellOpen(false);top();ramp('noise',0,1,700,()=>wait(500,()=>ramp('noise',1,0,2600)));SC.FX.speed=8;wait(1800,()=>ramp('speed',8,1,2200));done('genesis',4200)})});
egg('make coffee','steam',()=>{const F=['    ( (\n     ) )','     ) )\n    ( (','    ( )\n     ) ('],cup='\n  .______.\n  |      |]\n  \\      /\n   `----\'',d=pr(F[0]+cup,'a');let n=0;
  const iv=setInterval(()=>{d.textContent=F[++n%3]+cup;if(n>12){clearInterval(iv);pr('ready. one coffee, black.','m');done('steam',500)}},320)});
egg('sudo rm -rf /','static',()=>{const L=['/universe','/galaxies','/stars/main-sequence','/planets','/moons','/coffee','/everything-else'];let n=0;
  const iv=setInterval(()=>{pr('removing '+L[n++],'r');if(n>=L.length){clearInterval(iv);SC.shellOpen(false);document.body.classList.add('dissolve');ramp('noise',0,1,900);
    wait(2600,()=>{document.body.classList.remove('dissolve');ramp('noise',1,0,1500);SC.shellOpen(true);pr('just kidding. nothing was deleted. back up your work.','m');done('static',1200)})}},200)},'nothing left to delete.');
egg('11','eleven',()=>{pr('eleven. two ones, side by side.','a');done('eleven',900)});
egg('creature','jelly',()=>{const f=SC.items.find(i=>i.cv.id==='footCv');SC.shellOpen(false);document.getElementById('footCv').scrollIntoView({behavior:'smooth',block:'end'});SC.creature.spawn(f);pr('a visitor approaches the footer…','m');done('jelly',4500)});

/* konami code → warp */
const K=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let ki=0;
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;ki=(e.key===K[ki]||e.key.toLowerCase()===K[ki])?ki+1:0;if(ki===K.length){ki=0;SC.eggs.warp();SC.toast('↑↑↓↓←→←→ b a')}});
})();
