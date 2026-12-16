/* ============================================================
   demo-stranger.js — DEMO ONLY.
   The "stranger things" easter egg: red theme, flicker, flip, spores, and four
   hidden gallery pieces. Kept in its own file so you can delete it for the real
   site: remove this file and its <script> tag in index.html. Nothing else needs to change.
   (Everything here is generic art: no show logos, characters or artwork.)
   ============================================================ */
(function(){
'use strict';
const SC=window.SC,{hash,sstep,clamp}=SC,A=SC.art,ex=x=>Math.exp(-1*x),{vn,fbm}=SC.noise,{pr,wait,ramp,top,spores}=SC.shell;

/* ---- four hidden pieces ---- */
/* a tear in the sky that slowly opens, with floating spores */
A.rift=c=>{const x=c.x,y=c.y,t=c.t,o=.55+.45*Math.sin(t*.45),xc=.12*Math.sin(y*3.1+t*.3)+.1*(vn(y*4,t*.2)-.5),w=(.05+.2*ex((y*y)/.35))*o,e=Math.abs(x-xc);
  let d=0;if(e<w){d=.55+.45*fbm(x*6+t*.5,y*6-t*.4)}d=Math.max(d,ex(((e-w)/.03)**2)*.8);
  d+=ex(e*e/(.05+.2*o))*.15*(1+.5*Math.sin(t*3));
  const h=hash(c.i,c.j),up=Math.floor(t*3+h*20);if(h>.975&&hash(up,c.i)>.4)d=Math.max(d,.5);return d};
/* a mirrored town: skyline above the horizon, a distorted hanging copy beneath it, spores everywhere */
A.flipside=c=>{const x=c.x,y=c.y,t=c.t,hz=0,blk=Math.floor((x+4)*4.2),ht=.12+.5*hash(blk,7);let d=0;
  if(y<hz&&-y<ht){d=hash(c.i,c.j)>.8?.75:.28}                                   // town above
  const wx=x+.07*Math.sin(y*9+t),blk2=Math.floor((wx+4)*4.2),ht2=.12+.5*hash(blk2,7)+.05*Math.sin(t+blk2);
  if(y>hz&&y<ht2){d=.18+.4*vn(wx*7,y*7+t*.4)}                                    // warped reflection hanging down
  if(Math.abs(y-hz)<c.dy*.6)d=1;
  const h=hash(c.i,c.j),sy=((c.j+Math.floor(t*4*(.3+h)))%c.R)/c.R;if(h>.96&&sy>.2)d=Math.max(d,.6);return d};
/* a wire of bulbs that flicker in changing patterns */
A.flicker=c=>{const x=c.x,y=c.y,t=c.t,ar=c.ar;let d=0;
  for(const [y0,n] of [[-.35,9],[.2,10]]){const wire=y0+.35*(x/ar)*(x/ar)-.15;if(Math.abs(y-wire)<c.dy*.55)d=Math.max(d,.3);
    for(let k=0;k<n;k++){const bx=(k/(n-1)*2-1)*ar*.9,by=y0+.35*(bx/ar)*(bx/ar)-.15+.1,on=hash(k+(y0>0?30:0),Math.floor(t*5))>.45?1:.15,q=(x-bx)**2+((y-by)*1.3)**2;
      d=Math.max(d,ex(q/.003)*on*1.2,ex(q/.04)*on*.35)}}
  return d};
/* a storm front with lightning */
A.storm=c=>{const x=c.x,y=c.y,t=c.t,cl=fbm(x*1.3+t*.08,y*1.6-.5),cloud=sstep(.3,.8,cl)*sstep(.25,-.5,y);let d=cloud*.9;
  const fi=Math.floor(t*.75),ph=(t*.75)%1,on=hash(fi,5)>.3&&ph<.3,x0=(hash(fi,2)-.5)*1.6;
  if(on&&y>-.5){const bx=x0+.12*Math.sin(y*11)+.25*(vn(y*5,fi)-.5);const e=Math.abs(x-bx);d=Math.max(d,ex((e/.025)**2)*(1-ph*2.5)*1.2);d+=cloud*.5*(1-ph*3)}
  const f=Math.floor(t*18);if(hash(c.i,(c.j+f)%c.R)>.95&&y>-.4)d=Math.max(d,.3);return d};

SC.gallery.add({id:'rift',      title:'The Rift',     art:'rift',     tag:'secret', locked:true, hint:'some signals only travel in one direction: upside down.', note:'A tear in the sky that slowly opens, and the spores drifting out of it.'});
SC.gallery.add({id:'flipside',  title:'Flip Side',    art:'flipside', tag:'secret', locked:true, hint:'some signals only travel in one direction: upside down.', note:'A town above the horizon, and a distorted copy hanging beneath it.'});
SC.gallery.add({id:'flicker',   title:'Flicker Line', art:'flicker',  tag:'secret', locked:true, hint:'some signals only travel in one direction: upside down.', note:'Bulbs on a wire, flickering in changing patterns.'});
SC.gallery.add({id:'storm',     title:'Storm Front',  art:'storm',    tag:'secret', locked:true, hint:'some signals only travel in one direction: upside down.', note:'A dark front rolling in, and the lightning inside it.'});
SC.eggHints.push('some signals only travel in one direction: upside down.');

/* ---- the other side: a corrupted, upside-down version of the site ---- */
const FLIP={},LOW='abcdefghijklmnopqrstuvwxyz',LOWF='ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz',UP='ABCDEFGHIJKLMNOPQRSTUVWXYZ',UPF='ꓯꓭↃꓷƎℲ⅁HIſꓘ⅂WNOԀꝹꓤSꓕՈΛMX⅄Z';
[...LOW].forEach((ch,i)=>FLIP[ch]=LOWF[i]);[...UP].forEach((ch,i)=>FLIP[ch]=UPF[i]);Object.assign(FLIP,{'.':'˙',',':"'",'?':'¿','!':'¡','&':'⅋','_':'‾','(':')',')':'(','<':'>','>':'<'});
const NOISE='▓▒░#@%/\\<>01';
const upsideDown=s=>[...s].reverse().map(ch=>FLIP[ch]||ch).join('');
const scramble=(s,p)=>[...s].map(ch=>ch===' '?ch:(Math.random()<p?(Math.random()<.5?NOISE[(Math.random()*NOISE.length)|0]:(FLIP[ch]||ch)):ch)).join('');
const MSGS=['IT IS LISTENING','LOOK BEHIND YOU','NOT THIS WAY','TURN IT BACK','STILL HERE'];
const textNodes=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.trim()?1:2}),a=[];while(w.nextNode())a.push(w.currentNode);return a};
const orig=new Map(),busy=new Set(),timers=new Set();
const later=(ms,f)=>{const id=setTimeout(()=>{timers.delete(id);f()},ms);timers.add(id);return id};
const TARGETS='h1,h2,.hero .lede,.kicker,nav.main a,.sh .sl,.atease p,.empty b,.gcap .gt,.wbar .wtitle,.fbar a';
function corruptEl(el){if(busy.has(el))return;const ns=textNodes(el);if(!ns.length)return;busy.add(el);ns.forEach(n=>{if(!orig.has(n))orig.set(n,n.nodeValue)});
  const msg=(el.matches('h1,h2')&&Math.random()<.3)?MSGS[(Math.random()*MSGS.length)|0]:null,hold=msg?1100:850;
  const set=f=>ns.forEach((n,i)=>{n.nodeValue=f(orig.get(n),i)});let k=0;
  (function step(){k++;
    if(k<=5)set(o=>scramble(o,.18+k*.11));
    else if(k===6)set((o,i)=>msg&&i===0?msg:upsideDown(o));
    else if(k>6&&k<=6+Math.round(hold/70)){if(!msg&&Math.random()<.25)set(o=>scramble(upsideDown(o),.12));}
    else if(k<=6+Math.round(hold/70)+4)set(o=>scramble(o,Math.max(0,.5-(k-6-Math.round(hold/70))*.13)));
    else{ns.forEach(n=>{n.nodeValue=orig.get(n)});busy.delete(el);return}
    later(70,step)})()}
function burst(S){if(!S.on)return;
  const vis=[...document.querySelectorAll(TARGETS)].filter(el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0&&!el.closest('.ov:not(.open)')});
  for(let n=0;n<2+(Math.random()<.4);n++)if(vis.length)corruptEl(vis.splice((Math.random()*vis.length)|0,1)[0]);
  later(2200+Math.random()*3200,()=>burst(S))}
function micro(S){if(!S.on)return;const b=document.body;b.classList.add('micro');later(110,()=>{b.classList.remove('micro');later(90,()=>{b.classList.add('micro');later(70,()=>b.classList.remove('micro'))})});
  later(7000+Math.random()*6000,()=>micro(S))}

let run=0;
const S=SC.stranger={on:false,
  start(){S.on=true;document.body.classList.add('strange');
    const ov=document.createElement('div');ov.id='sglitch';document.body.appendChild(ov);
    SC.FX.inv=true;SC.FX.tear=1;SC.FX.noise=.05;SC.FX.speed=.75;
    const it=SC.items.find(i=>i.cv.id==='footCv');SC.creature.mut=true;SC.creature.next=performance.now()+400;if(it&&SC.creature.active)SC.creature.active=false;
    S.sp=spores();later(1800,()=>burst(S));later(6500,()=>micro(S))},
  stop(){run++;S.on=false;timers.forEach(clearTimeout);timers.clear();
    orig.forEach((v,n)=>{n.nodeValue=v});orig.clear();busy.clear();
    document.body.classList.remove('strange','glitch','upside','unflip','micro','flicker');const ov=document.getElementById('sglitch');if(ov)ov.remove();
    SC.FX.inv=false;SC.FX.tear=0;SC.FX.noise=0;SC.FX.speed=1;SC.creature.mut=false;SC.creature.active=false;SC.creature.next=performance.now()+8000;
    if(SC.sporeCtl)SC.sporeCtl.stop()}};

/* ---- the command ---- */
let played=false;
function strange(){const tok=run,wait=(ms,f)=>SC.shell.wait(ms,()=>{if(tok===run)f()});
  if(played){pr(SC.mode()==='red'?'the gate is already open. type <span class="a">theme reset</span> to close it.':'the gate has closed. it only opens once per visit.','r');return}
  played=true;pr('initiating handshake…','m');top();
  wait(700,()=>pr('signal lost.','r'));
  wait(1100,()=>{SC.shellOpen(false);document.body.classList.add('flicker')});
  wait(1900,()=>{document.body.classList.add('glitch');SC.setMode('red')});
  wait(2700,()=>{document.body.classList.remove('flicker');document.body.classList.add('upside')});       /* the whole page tumbles upside down */
  wait(3000,()=>S.start());
  wait(4700,()=>document.body.classList.remove('glitch'));
  wait(7300,()=>{document.body.classList.remove('upside');document.body.classList.add('unflip');wait(1800,()=>document.body.classList.remove('unflip'))});  /* and back, but not quite */
  wait(8200,()=>{['rift','flipside','flicker','storm'].forEach(id=>SC.gallery.unlock(id));SC.gallery.reveal('rift')});
  wait(9500,()=>{SC.shellOpen(true);pr('the gate is open. four new pieces in the gallery. <span class="a">theme reset</span> to close it.','r')})}
SC.eggs['stranger things']=strange;SC.eggs['strangerthings']=strange;
})();
