/* intro.js — falling glyphs resolve into the wordmark, the tagline fades in, then the site opens.
   Plays once per browser (see app.js); the shell command `play intro` or the footer link replays it.
   While the "stranger" theme is on, the intro switches to a red, upside-down-rain variant.
   Performance: the wordmark is painted once per cell into an offscreen layer. */
(function(){
'use strict';
const SC=window.SC,{$}=SC,INTRO=SC_CONTENT.intro;let introT=null;
const ALT={words:['THE','OTHER SIDE'],tagline:SC.t('something is listening')};
SC.runIntro=function(){
  const S=!!(SC.stranger&&SC.stranger.on),cfg=S?ALT:INTRO;
  const box=$('#intro'),cv=$('#rain'),g=cv.getContext('2d'),tag=$('#introTag');clearTimeout(introT);document.body.classList.remove('ready');
  box.classList.remove('out','gone');box.classList.toggle('alt',S);document.documentElement.classList.remove('noint');
  tag.classList.remove('show');tag.textContent=cfg.tagline;document.body.classList.add('locked');
  const dpr=Math.min(1.5,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);
  const fs=W<640?10:W>1700?14:13,cw=fs*.62,chh=fs*1.2,cols=Math.ceil(W/cw),rows=Math.ceil(H/chh),GL='ATGC0123456789∑∂∇λπΔΩ+=<>/{}[]*·'.split('');
  const BG=S?'18,4,5':'12,13,10',INK=S?'#ffd9d2':'#e4e1d6',ACC=S?'#ff4b3a':'#d29a62';
  /* wordmark mask: every letter is drawn on its own, with a gap, so the letters never touch */
  const mc=document.createElement('canvas');mc.width=cols;mc.height=rows;const m=mc.getContext('2d'),sq=cw/chh;m.scale(1,sq);
  const FONT=z=>`900 ${z}px "Arial Black",Impact,sans-serif`,GAP=.2,lines=cfg.words;
  const lineW=(w,z)=>{m.font=FONT(z);return [...w].reduce((s,ch)=>s+m.measureText(ch).width,0)+(w.length-1)*z*GAP};
  const tw=Math.max(...lines.map(w=>lineW(w,100))),f2=Math.min(100*cols*(W<640?.92:.66)/tw,rows/sq*.36);
  m.font=FONT(f2);m.textAlign='left';m.textBaseline='middle';m.fillStyle='#fff';m.strokeStyle='#fff';m.lineWidth=f2*.035;m.lineJoin='round';
  lines.forEach((w,k)=>{const y=rows/2/sq+(k-(lines.length-1)/2)*f2*1.05-rows*.03;let x=cols/2-lineW(w,f2)/2;
    for(const ch of w){m.strokeText(ch,x,y);m.fillText(ch,x,y);x+=m.measureText(ch).width+f2*GAP}});
  const md=m.getImageData(0,0,cols,rows).data,lit=new Float32Array(cols*rows),cells=[];
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if(md[(r*cols+c)*4+3]>110){const T=1.1+Math.random()*1.5;lit[r*cols+c]=T;cells.push([T,r,c])}
  cells.sort((a,b)=>a[0]-b[0]);
  const lc=document.createElement('canvas');lc.width=W*dpr;lc.height=H*dpr;const lg=lc.getContext('2d');lg.setTransform(dpr,0,0,dpr,0,0);
  const font=`${fs}px "Cascadia Mono",monospace`;lg.font=font;lg.textBaseline='top';
  let next=0;
  const head=Array.from({length:cols},()=>-Math.random()*rows*1.2),spd=Array.from({length:cols},()=>.3+Math.random()*.6);
  g.fillStyle=`rgb(${BG})`;g.fillRect(0,0,W,H);g.font=font;g.textBaseline='top';
  const t0=performance.now();let done=false,shown=false,last=t0;
  const end=()=>{if(done)return;done=true;try{localStorage.setItem('sc.intro','1')}catch(e){}box.classList.add('out');document.body.classList.remove('locked');setTimeout(()=>document.body.classList.add('ready'),120);removeEventListener('keydown',end);box.removeEventListener('click',end);setTimeout(SC.resizeAll,500)};
  addEventListener('keydown',end,{once:true});box.addEventListener('click',end,{once:true});
  if(SC.reduce){end();return}
  (function frame(now){if(done)return;const t=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;
    while(next<cells.length&&cells[next][0]<=t){const[,r,c]=cells[next++];
      lg.fillStyle=((c*7+r*13)%23===0)?ACC:INK;lg.fillText(GL[(c*31+r*17)%GL.length],c*cw,r*chh)}
    g.fillStyle=`rgba(${BG},${t>2.8?.2:.12})`;g.fillRect(0,0,W,H);
    const k=dt*60,fade=t>3.4?Math.max(0,1-(t-3.4)/1.2):1;
    g.globalAlpha=fade;
    for(let c=0;c<cols;c++){head[c]+=spd[c]*k*(t>3.2?1.8:1);const r=Math.floor(head[c]),rr=S?rows-1-r:r;      /* alt: the rain falls upward */
      if(r>=0&&r<rows&&!(lit[rr*cols+c]&&t>lit[rr*cols+c])){g.fillStyle=INK;g.fillText(GL[(Math.random()*GL.length)|0],c*cw,rr*chh)}
      if(head[c]-rows>Math.random()*20)head[c]=-Math.random()*rows*.4;
      const r2=Math.floor(head[c])-1,rr2=S?rows-1-r2:r2;if(r2>=0&&r2<rows&&!(lit[rr2*cols+c]&&t>lit[rr2*cols+c])){g.fillStyle=ACC;g.globalAlpha=.8*fade;g.fillText(GL[(Math.random()*GL.length)|0],c*cw,rr2*chh);g.globalAlpha=fade}}
    g.globalAlpha=1;
    if(S){const f=Math.random()<.07;if(f)g.globalAlpha=.35;const sx=Math.random()<.05?(Math.random()-.5)*26:0;g.drawImage(lc,sx,0,W,H);g.globalAlpha=1}
    else g.drawImage(lc,0,0,W,H);
    if(t>2.9&&!shown){shown=true;tag.classList.add('show')}
    if(t>5){end();return}requestAnimationFrame(frame)})(t0);
};
})();
