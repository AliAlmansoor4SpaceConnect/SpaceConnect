/* intro.js — falling glyphs that resolve into a wordmark, then "enter" the site.
   Words and tagline come from content/site.js → intro. */
(function(){
'use strict';
const SC=window.SC,{$}=SC,INTRO=SC_CONTENT.intro;let introT=null;
SC.runIntro=function(){
  const box=$('#intro'),cv=$('#rain'),g=cv.getContext('2d'),tag=$('#introTag');clearTimeout(introT);box.classList.remove('out');document.body.classList.add('locked');tag.textContent='';
  const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);
  const fs=W<640?13:16,cw=fs*.62,chh=fs*1.2,cols=Math.ceil(W/cw),rows=Math.ceil(H/chh),GL='ATGC0123456789∑∂∇λπΔΩ+=<>/{}[]*·'.split('');
  const mc=document.createElement('canvas');mc.width=cols;mc.height=rows;const m=mc.getContext('2d'),sq=cw/chh;m.scale(1,sq);
  const lines=INTRO.words,font='900 100px "Arial Black",Impact,sans-serif';m.font=font;
  const tw=Math.max(...lines.map(w=>m.measureText(w).width)),f2=Math.min(100*cols*(W<640?.9:.62)/tw,rows/sq*.36);
  m.font=`900 ${f2}px "Arial Black",Impact,sans-serif`;m.textAlign='center';m.textBaseline='middle';m.fillStyle='#fff';m.strokeStyle='#fff';m.lineWidth=f2*.07;m.lineJoin='round';
  lines.forEach((w,k)=>{const y=rows/2/sq+(k-(lines.length-1)/2)*f2*.98;m.strokeText(w,cols/2,y);m.fillText(w,cols/2,y)});
  const md=m.getImageData(0,0,cols,rows).data,lit=new Float32Array(cols*rows);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if(md[(r*cols+c)*4+3]>120)lit[r*cols+c]=1.5+Math.random()*1.5;
  const head=Array.from({length:cols},()=>-Math.random()*rows*1.2),spd=Array.from({length:cols},()=>.35+Math.random()*.7);
  g.fillStyle='#0c0d0a';g.fillRect(0,0,W,H);g.font=`${fs}px "Cascadia Mono",monospace`;g.textBaseline='top';
  const t0=performance.now();let done=false,typed=false;
  const end=()=>{if(done)return;done=true;box.classList.add('out');document.body.classList.remove('locked');removeEventListener('keydown',end);box.removeEventListener('click',end);setTimeout(SC.resizeAll,400)};
  addEventListener('keydown',end,{once:true});box.addEventListener('click',end,{once:true});
  if(SC.reduce){end();return}
  const skipLit=(r,c,t)=>lit[r*cols+c]&&t>lit[r*cols+c];
  (function frame(now){if(done)return;const t=(now-t0)/1000;g.fillStyle=`rgba(12,13,10,${t>3?.22:.13})`;g.fillRect(0,0,W,H);const boost=t>3.9?2.6:1;
    for(let c=0;c<cols;c++){head[c]+=spd[c]*boost;const r=Math.floor(head[c]);
      if(r>=0&&r<rows&&!skipLit(r,c,t)){g.fillStyle='#e4e1d6';g.fillText(GL[(Math.random()*GL.length)|0],c*cw,r*chh)}
      if(head[c]-rows>Math.random()*20)head[c]=-Math.random()*rows*.4;
      const r2=Math.floor(head[c])-1;if(r2>=0&&r2<rows&&!skipLit(r2,c,t)){g.fillStyle='#d29a62';g.globalAlpha=.85;g.fillText(GL[(Math.random()*GL.length)|0],c*cw,r2*chh);g.globalAlpha=1}}
    if(t>1.2&&t<4.4){for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const L=lit[r*cols+c];if(L&&t>L-.2){g.fillStyle=Math.random()<.04?'#d29a62':'#e4e1d6';g.globalAlpha=.9;g.fillText(Math.random()<.06?GL[(Math.random()*GL.length)|0]:GL[(c*31+r*17)%GL.length],c*cw,r*chh);g.globalAlpha=1}}}
    if(t>2.6&&!typed){typed=true;const s=INTRO.tagline;let n=0;(function ty(){tag.textContent=s.slice(0,++n);if(n<s.length&&!done)introT=setTimeout(ty,22)})()}
    if(t>4.6){end();return}requestAnimationFrame(frame)})(t0);
};
})();
