/* ============================================================
   fields-extra.js — more ASCII art pieces for the gallery.
   Each is  A.name = c => density 0..1  (see engine.js for what `c` holds).
   Read any one of them as a worked example before writing your own.
   ============================================================ */
(function(){
'use strict';
const SC=window.SC,{sstep,hash,clamp}=SC,A=SC.art,ex=x=>Math.exp(-1*x),TAU=Math.PI*2;

/* smooth value noise + fractal noise, used by several pieces */
const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y)=>{let s=0,a=.5;for(let k=0;k<4;k++){s+=a*vn(x,y);x=x*2.03+17.1;y=y*2.03+9.2;a*=.5}return s};
SC.noise={vn,fbm};

/* ---- astronomy ---- */
A.blackhole=c=>{const x=c.x,y=c.y,r=Math.hypot(x,y),t=c.t;if(r<.2)return 0;
  let d=ex(((r-.235)/.022)**2)*1.1;                                   // photon ring
  const a=Math.atan2(y,x),dy=y*3.4,rd=Math.hypot(x,dy);                // flattened accretion disk
  if(rd>.34&&rd<1.25){const sw=.5+.5*Math.sin(Math.atan2(dy,x)*3-rd*9+t*3.2),dop=clamp(1-.6*Math.cos(Math.atan2(dy,x)),0,1.6);
    d+=Math.pow(.34/rd,1.2)*(.45+.55*sw)*dop*.95*sstep(.34,.42,rd)*(1-sstep(1,1.25,rd))}
  const arc=ex(((Math.hypot(x*.9,y)-.43)/.05)**2)*(.45+.55*Math.sin(a*3-t*2))*(y<0?.75:.35);d=Math.max(d,arc);   // lensed far side of the disk
  if(hash(c.i,c.j)>.99)d=Math.max(d,.45);return d};

A.pulsar=c=>{const x=c.x,y=c.y,r=Math.hypot(x,y),th=c.t*1.4+.5,s=Math.sin(th),co=Math.cos(th),al=Math.abs(x*co+y*s),pe=Math.abs(-x*s+y*co);
  let d=ex(r*r/.004)*1.3;d=Math.max(d,ex((pe/(.025+.1*al))**2)*ex(al*.8)*(al>.08?.9:0));
  const k=(c.t*.5)%1.5;d=Math.max(d,ex(((r-k)/.03)**2)*.3*(1-k/1.5));if(hash(c.i,c.j)>.992)d=Math.max(d,.5);return d};

A.aurora=c=>{const x=c.x,y=c.y,t=c.t,hz=.7-.12*vn(x*1.4+3,0)-.1*vn(x*4,5);if(y>hz)return y<hz+.05?.55:0;
  const h=-.1+.28*Math.sin(x*1.8+t*.35)+.14*Math.sin(x*4.6-t*.5),ray=.45+.55*vn(x*11+Math.sin(t*.3)*3,t*.5);
  let d=ex(((y-h)/.38)**2)*ray*1.15*(.7+.3*Math.sin(x*3-t*.7));if(hash(c.i,c.j)>.985)d=Math.max(d,.4+.5*Math.sin(t*2+c.i));return d};

A.nebula=c=>{const t=c.t,x=c.x*.9,y=c.y*.9,w=fbm(x*1.2+t*.04,y*1.2-t*.03),n=fbm(x*1.6+w*1.6+3,y*1.6+w*1.6);
  let d=sstep(.35,.85,n)*(.5+.5*vn(x*4+t*.2,y*4))+ex((x*x+y*y)/.05)*.4*w;
  if(hash(c.i,c.j)>.975)d=Math.max(d,.35+.6*(.5+.5*Math.sin(t*2+c.i*3)));return d*1.1};

A.saturn=c=>{const x=c.x,y=c.y,t=c.t,R=.46,r=Math.hypot(x,y),ca=Math.cos(.32),sa=Math.sin(.32),xr=x*ca+y*sa,yr=(-x*sa+y*ca)*3.4,rr=Math.hypot(xr,yr);
  const ring=(rr>.66&&rr<1.2&&!(rr>.93&&rr<.99))?.5+.3*Math.sin(rr*46):0;let d=0;
  if(r<R){const z=Math.sqrt(R*R-r*r),lum=clamp((-x*.5-y*.4+z*.8)/R,0,1);d=clamp(.18+.8*lum+.12*Math.sin(y/R*10+Math.sin(x*3+t*.4)*.6),0,1)}
  if(ring>0){if(yr>0)d=ring;else if(r>=R)d=ring*.8}
  const th=t*.5,px=1.45*Math.cos(th),pu=1.45*Math.sin(th)/3.4,mx=px*ca-pu*sa,my=px*sa+pu*ca;
  if(Math.sin(th)>0||Math.hypot(mx,my)>R)d=Math.max(d,ex(((x-mx)**2+(y-my)**2)/.004));return d};

A.supernova=c=>{const t=c.t,p=(t/9)%1,x=c.x,y=c.y,r=Math.hypot(x,y),a=Math.atan2(y,x),Rs=1.25*Math.sqrt(p),th=.04+.1*p;
  let d=ex(((r-Rs)/th)**2)*(.5+.5*vn(a*3.5+5,r*5+t*.4))*(1-.55*p);
  d+=ex(r*r/(.01+.45*p))*Math.pow(1-p,2.2)*1.6+ex(r*r/.0025)*sstep(.18,.35,p)*.9;
  if(p>.1)d+=ex(((r-Rs*.62)/.05)**2)*.35*vn(a*6,r*7+t);return d};

A.spectrum=c=>{const u=c.u,t=c.t,sh=Math.sin(t*.5)*.05;let fl=ex(((u-.42)/.34)**2)*.75+.2,dip=0;
  [.12,.2,.27,.38,.43,.55,.63,.74,.86].forEach((l,k)=>{dip+=ex(((u-l-sh)/(.006+.003*(k%3)))**2)*(.25+.15*(k%2))});fl=Math.max(.02,fl-dip);
  if(c.v>.62)return c.v<.97?fl*1.25*(.8+.2*Math.sin(c.i*.7)):0;
  const s=Math.max(.012,.55/c.R);return ex(((c.v-(.54-fl*.5))/s)**2)*.95};

A.interference=c=>{const t=c.t,ys=.3*Math.sin(t*.4),r1=Math.hypot(c.x+.5,c.y-ys),r2=Math.hypot(c.x-.5,c.y+ys),v=Math.sin(18*r1-t*3)+Math.sin(18*r2-t*3);
  return Math.max(Math.pow((v+2)/4,2.2)*1.15,ex(r1*r1/.004),ex(r2*r2/.004))};

A.fractal=c=>{const z=Math.exp(-2.4*(.5-.5*Math.cos(c.t*.1))),sc=1.6*z*.62,cr=-.7436447+c.x*sc,ci=.1318252+c.y*sc,M=34;let zr=0,zi=0,n=0;
  while(n<M&&zr*zr+zi*zi<16){const t2=zr*zr-zi*zi+cr;zi=2*zr*zi+ci;zr=t2;n++}
  return n===M?0:.1+.9*Math.sqrt(n/M)*(.6+.4*Math.sin(n*.7-c.t))};

/* ---- biology ---- */
A.mitosis=c=>{const p=(c.t/11)%1,x=c.x,y=c.y,off=.7*sstep(.42,.95,p),rr=.5+.06*sstep(0,.4,p);
  const f=off<.02?rr*rr/(x*x+y*y+1e-4):rr*rr/((x-off)**2+y*y+1e-4)+rr*rr/((x+off)**2+y*y+1e-4);let d=ex(((f-1)/.13)**2)*.9;
  const w=sstep(.12,.36,p),a=sstep(.5,.86,p);
  for(let k=0;k<6;k++){const bx=(hash(k,1)-.5)*.34*(1-w),by=(k-2.5)*.115*w+(hash(k,2)-.5)*.34*(1-w);
    for(const s of[-1,1]){const px=bx*(1-a)+s*(.015+.55*a),py=by*(1-.3*a);d=Math.max(d,ex(((x-px)**2+(y-py)**2)/.0016)*.9)}}return d};

A.jelly=c=>{const t=c.t,x=c.x,y=c.y,by=-.15+.08*Math.sin(t*1.3),pu=1+.07*Math.sin(t*2.6),rx=.62*pu,ry=.4/pu;let d=0;
  if(y<=by+.04){const e=Math.hypot(x/rx,(y-by)/ry);d=ex(((e-1)/.07)**2)*.9;if(e<.95)d=Math.max(d,.18+.1*vn(x*8,y*8+t))}
  if(y>by)for(let k=-3;k<=3;k++){const xk=k*.16*pu,off=.05*Math.sin((y-by)*7-t*2.2+k*.8),h=(y-by)/(.55+.06*Math.abs(k));if(h<1)d=Math.max(d,ex(((x-xk-off)/.022)**2)*(1-h)*.9)}
  return d};

/* ---- secret / event pieces (unlocked by commands in the shell) ---- */
A.tunnel=c=>{const r=Math.hypot(c.x,c.y),a=Math.atan2(c.y,c.x),b=Math.floor((a+Math.PI)/TAU*72),h=hash(b,1),z=(c.t*(.35+.5*h)+h*9)%1,rr=.05+z*z*1.9;
  return hash(b,2)>.35?ex(((r-rr)/(.02+.22*z*z))**2)*z*1.2:0};

A.genesis=c=>{const p=(c.t/7)%1,r=Math.hypot(c.x,c.y),a=Math.atan2(c.y,c.x),b=Math.floor((a+Math.PI)/TAU*90),h=hash(b,3),rr=p*(.3+1.7*h);
  let d=hash(b,4)>.3?ex(((r-rr)/(.05+.04*p))**2)*Math.pow(1-p,.6):0;return d+ex(r*r/(.004+.6*p*p))*Math.pow(1-p,3)*1.6};

A.steam=c=>{const x=c.x,y=c.y,t=c.t,lw=Math.max(.035,c.dx*.9),top=.28,bot=.88,w=.36-.06*clamp((y-top)/(bot-top),0,1);let d=0;
  if(y>=top-.03&&y<=bot+.03){if(Math.abs(Math.abs(x)-w)<lw&&y<=bot)d=.9;if(y>bot-.02&&Math.abs(x)<w)d=.9;if(Math.abs(y-top)<c.dy*.6&&Math.abs(x)<w)d=.7}
  if(Math.abs(Math.hypot((x-(w+.12))*1.1,y-.55)-.13)<lw*1.1&&x>w-.01)d=.9;
  if(y>top&&y<top+.1&&Math.abs(x)<w-.02)d=Math.max(d,.25+.2*Math.sin(x*18+t*2));
  if(y<top){const h=top-y,xs=.07*Math.sin(h*7-t*2.4)+.05*Math.sin(h*13+t*1.7);
    for(const o of[-.14,0,.14])d=Math.max(d,ex(((x-o-xs*(1+o*3))/(.035+.03*h))**2)*Math.max(0,1-h/1.1)*(.5+.5*vn(h*5+o*9,t*.8)))}
  return d};

A.static=c=>{const f=Math.floor(c.t*24),h=hash(c.i*3+f,c.j*7+f*2),band=.5+.5*Math.sin(c.y*7-c.t*4),roll=ex(((c.y-((c.t*.4)%2-1))/.12)**2);
  return Math.pow(h,1.3)*(.55+.45*band)*(.8+.4*roll)*.95};

const G1=['  #  ',' ##  ','  #  ','  #  ','  #  ','  #  ',' ### '];
A.eleven=c=>{const sc=.17*(1+.04*Math.sin(c.t*2)),gx=c.x/sc+6,gy=c.y/sc+3.5,ix=Math.floor(gx),iy=Math.floor(gy);if(iy<0||iy>6)return 0;
  let on=false;if(ix>=0&&ix<5)on=G1[iy][ix]==='#';else if(ix>=7&&ix<12)on=G1[iy][ix-7]==='#';return on?.7+.3*Math.sin(c.t*3+gx):0};
})();
