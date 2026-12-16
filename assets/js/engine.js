/* ============================================================
   engine.js — the ASCII renderer. You normally never edit this.
   An "art" is a function  fn(c) -> density 0..1  evaluated per character cell.
   c = { x,y  (aspect-corrected, y in -1..1),  u,v (0..1),  i,j (cell col,row),
         C,R (grid size),  t (seconds),  dx,dy (cell size in x/y units),
         ar (half-width of the canvas in x units; x runs -ar..ar) }
   Inside fn you may also set  c.acc = true  (draw this cell in the accent colour)
   or  c.chr = 'X'  (draw this exact character, in the accent colour).
   ============================================================ */
(function(){
'use strict';
const SC=window.SC=window.SC||{};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const hash=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};
Object.assign(SC,{$,$$,clamp,sstep,hash,art:{},FX:{noise:0,speed:1},
  reduce:matchMedia('(prefers-reduced-motion:reduce)').matches||(function(){try{return localStorage.getItem('sc.rm')==='1'}catch(e){return false}})(),
  esc:s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))});

SC.COL={};
SC.readCol=()=>{const s=getComputedStyle(document.documentElement),v=n=>s.getPropertyValue(n).trim();SC.COL={bg:v('--bg'),ink:v('--ink'),acc:v('--acc')}};
SC.readCol();

let tt;SC.toast=m=>{const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2200)};

const items=SC.items=[],RAMP=' .:-=+*#%@',AL=[.28,.45,.65,.85,1];

function size(it){const r=it.cv.getBoundingClientRect();if(!r.width||!r.height)return;
  let d=Math.min(1.75,devicePixelRatio||1);const px=r.width*r.height;if(px*d*d>2.4e6)d=Math.max(1,Math.sqrt(2.4e6/px));it.cv.width=Math.round(r.width*d);it.cv.height=Math.round(r.height*d);
  const g=it.g;g.setTransform(d,0,0,d,0,0);g.font=`${it.fs}px "Cascadia Mono","Cascadia Code",ui-monospace,monospace`;g.textBaseline='alphabetic';
  it.cw=g.measureText('M').width||it.fs*.6;it.ch=it.fs*1.22;it.C=Math.floor(r.width/it.cw);it.R=Math.floor(r.height/it.ch);
  it.W=r.width;it.H=r.height;it.ready=it.C>2&&it.R>2}

/* mount(canvas, art, options) — art is a function or the name of one in SC.art */
SC.mount=function(cv,fn,o){
  const it=Object.assign({cv,g:cv.getContext('2d'),fn,fs:12,speed:1,vis:false,lens:false,tint:false,frame:null,mx:-1,my:-1,onHover:null,c:{},tc:3},o||{});
  SC.fsScale=innerWidth<700?1:1.12*(parseFloat(getComputedStyle(document.documentElement).fontSize)||16)/16;it.fs=Math.round(it.fs*SC.fsScale*10)/10;it.fs0=it.fs;
  items.push(it);
  new ResizeObserver(()=>size(it)).observe(cv);
  new IntersectionObserver(es=>{it.vis=es[0].isIntersecting}).observe(cv);
  if(it.lens||it.onHover){
    cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();it.mx=e.clientX-r.left;it.my=e.clientY-r.top;if(it.onHover&&it.ready)it.onHover(it.mx/it.W,it.my/it.H)});
    cv.addEventListener('pointerleave',()=>{it.mx=it.my=-1;if(it.onHover)it.onHover(null,null)});
  }
  size(it);return it};
SC.resizeAll=()=>items.forEach(size);

function draw(it){
  if(!it.ready)return;
  const{g,C,R,cw,ch,c}=it,FX=SC.FX;g.clearRect(0,0,it.W,it.H);
  if(it.frame)it.frame(it.tc,it);
  const fn=typeof it.fn==='function'?it.fn:(SC.art[it.fn]||SC.art.plasma);
  c.C=C;c.R=R;c.t=it.tc;c.dy=2/R;
  const half=R/2,xs=cw/(half*ch);c.dx=xs;c.ar=C/2*xs;
  const lmi=it.mx>=0?it.mx/cw:-99,lmj=it.my>=0?it.my/ch:-99;
  const lv=[0,1,2,3,4].map(()=>new Array(C)),ink=it.tint?SC.COL.acc:SC.COL.ink,acc=[],spr=[];
  for(let j=0;j<R;j++){
    const used=[0,0,0,0,0];for(let k=0;k<5;k++)lv[k].fill(' ');
    c.j=j;c.y=(j+.5-half)/half;c.v=(j+.5)/R;if(FX.inv){c.y=-c.y;c.v=1-c.v}
    for(let i=0;i<C;i++){
      c.i=i;c.x=(i+.5-C/2)*xs;c.u=(i+.5)/C;c.acc=false;c.chr=null;
      let d=fn(c);
      if(c.chr){spr.push(i,j,c.chr);continue}
      if(FX.noise>0){const h=hash(i+((it.tc*14)|0)*3,j*2+1);d=d*(1-FX.noise)+(h>.55?h:0)*FX.noise}
      if(it.lens){const dx=i-lmi,dy=(j-lmj)*1.9,q=dx*dx+dy*dy;if(q<70){const l=Math.exp(-q/26);d=Math.max(d,l*(.35+.65*hash(i,j+((it.tc*9)|0))));if(l>.3)c.acc=true}}
      if(d<.06&&!c.acc)continue;if(d>1)d=1;
      const k=Math.min(4,(d*5)|0),chr=RAMP[Math.max(1,Math.min(9,(d*10)|0))];
      if(c.acc)acc.push(i,j,chr);else{lv[k][i]=chr;used[k]=1}
    }
    const y=j*ch+it.fs;g.fillStyle=ink;
    const ox=FX.tear&&hash(j+7,(it.tc*9)|0)>1-.05*FX.tear?(hash(j,(it.tc*9)|0)-.5)*cw*12:0;
    for(let k=0;k<5;k++)if(used[k]){g.globalAlpha=AL[k];g.fillText(lv[k].join(''),ox,y)}
  }
  g.globalAlpha=1;g.fillStyle=SC.COL.acc;
  for(let n=0;n<acc.length;n+=3)g.fillText(acc[n+2],acc[n]*cw,acc[n+1]*ch+it.fs);
  for(let n=0;n<spr.length;n+=3)g.fillText(spr[n+2],spr[n]*cw,spr[n+1]*ch+it.fs);
}

let last=performance.now();
function loop(now){
  const dt=SC.reduce?0:Math.min(.1,(now-last)/1000);last=now;
  for(const it of items)if(it.vis){it.tc+=dt*it.speed*SC.FX.speed;draw(it)}
  requestAnimationFrame(loop)}
requestAnimationFrame(loop);
/* the canvas font is not used by any DOM text, so ask the browser to load it explicitly */
SC.fontsReady=Promise.race([Promise.all([document.fonts.load('12px "Cascadia Mono"'),document.fonts.load('16px "Cascadia Code"'),document.fonts.load('600 16px "Cascadia Code"')]),new Promise(r=>setTimeout(r,2500))]).then(()=>items.forEach(size));
})();
