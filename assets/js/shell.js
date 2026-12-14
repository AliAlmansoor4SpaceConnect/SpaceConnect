/* ============================================================
   shell.js — the drop-down shell (open with the ` key).
   Core commands live here. Extra commands ("eggs") register themselves
   through SC.eggs in eggs.js and demo-stranger.js.
   ============================================================ */
(function(){
'use strict';
const SC=window.SC,{$,$$,esc}=SC,C=window.SC_CONTENT;
const sh=$('#shell'),so=$('#sout'),si=$('#scmd'),hist=[];let hi=0;
SC.shellOpen=v=>{const o=v===undefined?!sh.classList.contains('open'):v;sh.classList.toggle('open',o);sh.setAttribute('aria-hidden',!o);if(o)setTimeout(()=>si.focus(),300);else si.blur()};
$('#shellX').onclick=()=>SC.shellOpen(false);
const pr=(t,c='')=>{const d=document.createElement('div');if(c)d.className=c;d.innerHTML=t;so.appendChild(d);so.scrollTop=so.scrollHeight;return d};
const wait=(ms,f)=>setTimeout(f,ms);

/* helpers shared with egg files */
SC.shell={pr,wait,
  top:()=>scrollTo({top:0,behavior:'smooth'}),
  ramp(key,from,to,ms,done){const t0=performance.now();(function f(now){const k=Math.min(1,(now-t0)/ms);SC.FX[key]=from+(to-from)*k;if(k<1)requestAnimationFrame(f);else if(done)done()})(t0)},
  spores(ms){if(SC.reduce)return;const cv=document.createElement('canvas');cv.className='spores';document.body.appendChild(cv);
    const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.font='14px "Cascadia Mono",monospace';
    const P=Array.from({length:150},()=>({x:Math.random()*W,y:H+Math.random()*H*.6,vy:.25+Math.random()*.8,vx:(Math.random()-.5)*.35,ch:'·.*+'[(Math.random()*4)|0],s:Math.random()*6.28}));
    const t0=performance.now();(function f(now){const t=(now-t0)/ms;if(t>=1){cv.remove();return}g.clearRect(0,0,W,H);g.fillStyle=SC.COL.acc;
      for(const p of P){p.y-=p.vy;p.x+=p.vx+Math.sin(now/700+p.s)*.2;g.globalAlpha=Math.min(1,(1-t)*1.6)*(.35+.65*Math.abs(Math.sin(now/900+p.s)));g.fillText(p.ch,p.x,p.y)}requestAnimationFrame(f)})(t0)},
  reset(){SC.setMode('light');SC.FX.noise=0;SC.FX.speed=1;document.body.classList.remove('flicker','upside','dissolve');pr('theme reset','m')}};
SC.eggs={};          // command text -> function   (filled by eggs.js / demo-stranger.js)
SC.eggHints=[];      // nudges for the `hint` command

/* ---------------- core commands ---------------- */
const SECTIONS=['home','gallery','research','projects','writing','about','elsewhere'];
const LOGO='  .-""""-.\n /   .    \\==\n|   [▮]   o  \n \\   .    /==\n  `-....-\'';
const CMD={
  help:()=>pr('<span class="a">help</span>                 this list\n<span class="a">ls</span>  <span class="a">whoami</span>  <span class="a">date</span>  <span class="a">clear</span>\n<span class="a">goto</span> &lt;'+SECTIONS.join('|')+'&gt;\n<span class="a">show</span> &lt;piece id&gt;         open a gallery piece (if unlocked)\n<span class="a">morph</span> &lt;art name&gt;       morph the hero figure\n<span class="a">theme</span> light|dark|reset\n<span class="a">neofetch</span>  <span class="a">matrix</span> (replay intro)\n<span class="a">secrets</span>  <span class="a">hint</span>          hidden pieces: progress and nudges','m'),
  ls:()=>pr('content/  assets/  index.html'),whoami:()=>pr('explorer'),date:()=>pr(new Date().toUTCString()),clear:()=>{so.innerHTML=''},
  matrix:()=>{SC.shellOpen(false);SC.runIntro()},
  neofetch:()=>pr(`<span class="a">${LOGO}</span>\n<span class="a">${esc(C.site.name)}</span>@<span class="a">site</span>\nmode:    ${SC.mode()}\ngallery: ${SC.gallery.pieces.length} pieces (${SC.gallery.hiddenFound()}/${SC.gallery.hiddenTotal()} hidden found)\narticles:${C.writing.articles.length}  projects: ${C.projects.items.length}\nuptime:  ${Math.round(performance.now()/1000)}s`),
  secrets:()=>pr(`hidden pieces found: ${SC.gallery.hiddenFound()}/${SC.gallery.hiddenTotal()}   (<span class="a">hint</span> for a nudge, <span class="a">secrets reset</span> to forget)`,'m'),
  hint:()=>{const h=SC.eggHints;pr(h.length?'hint: '+h[(Math.random()*h.length)|0]:'no hints yet.','m')},
  sudo:()=>pr('permission denied. nice try.','r')};

function run(raw){
  const v=raw.trim().replace(/\s+/g,' ');if(!v)return;pr('<span class="a">$</span> '+esc(v));hist.push(v);hi=hist.length;
  const low=v.toLowerCase();
  if(SC.eggs[low]){SC.eggs[low]();return}
  const sec=SC.gallery.trySecret(low);if(sec){if(sec==='already')pr('already unlocked.','m');else{pr('unlocked: '+esc(sec.title),'a');SC.shell.ramp('noise',0,1,350,()=>SC.shell.ramp('noise',1,0,900))}return}
  const[c,...a]=low.split(' '),arg=a[0]||'';
  if(c==='goto'){SC.go(arg)?pr('→ '+arg,'m'):pr('unknown section: '+esc(arg),'r')}
  else if(c==='theme'){if(arg==='light'||arg==='dark'){SC.setMode(arg);pr('mode → '+arg,'m')}else if(arg==='reset')SC.shell.reset();else pr('usage: theme light|dark|reset','r')}
  else if(c==='morph'){if(!arg)pr('usage: morph galaxy|cell|dna|net|…','r');else if(!SC.art[arg])pr('unknown art: '+esc(arg),'r');else{SC.go('home');SC.morphTo(arg);pr('morphing → '+arg,'m')}}
  else if(c==='show'){const p=SC.gallery.pieces.find(x=>x.id===arg);if(!p)pr('no such piece: '+esc(arg),'r');else if(!SC.gallery.has(arg))pr('locked. '+esc(p.hint||''),'r');else{SC.shellOpen(false);SC.gallery.reveal(arg)}}
  else if(c==='secrets'&&arg==='reset'){SC.gallery.reset();pr('hidden pieces re-locked.','m')}
  else if(CMD[c])CMD[c]();else pr('command not found: '+esc(c)+'. try <span class="a">help</span>','r')}
si.addEventListener('keydown',e=>{e.stopPropagation();
  if(e.key==='Enter'){run(si.value);si.value=''}
  else if(e.key==='ArrowUp'&&hist.length){hi=Math.max(0,hi-1);si.value=hist[hi];e.preventDefault()}
  else if(e.key==='ArrowDown'){hi=Math.min(hist.length,hi+1);si.value=hist[hi]||''}
  else if(e.key==='Tab'){e.preventDefault();const m=[...Object.keys(CMD),'goto','theme','morph','show'].filter(k=>k.startsWith(si.value));if(m.length===1)si.value=m[0]}
  else if(e.key==='Escape')SC.shellOpen(false)});
pr('shell ready. type <span class="a">help</span>. shortcuts: <span class="a">`</span> shell · <span class="a">d</span> light/dark','m');
})();
