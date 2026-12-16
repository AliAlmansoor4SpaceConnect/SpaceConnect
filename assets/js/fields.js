/* ============================================================
   fields.js — the built-in ASCII art library.
   Reference any of these by name in content files:  art: 'galaxy'
   Core set lives here; more pieces are in fields-extra.js. Names are listed in
   content/gallery.js. Add your own in assets/js/custom-art.js.
   ============================================================ */
(function(){
'use strict';
const SC=window.SC,{sstep,hash,clamp}=SC,A=SC.art;
const ex=x=>Math.exp(-1*x);

A.galaxy=c=>{const t=c.t,ca=Math.cos(.5),sa=Math.sin(.5),rx=(c.x*ca+c.y*sa)*.62,ry=(-c.x*sa+c.y*ca)*1.2,r=Math.hypot(rx,ry)/.95,a=Math.atan2(ry,rx);
  const bulge=ex(r*r*18),th=a-2.4*Math.log(r+.08)-t*.3,arm=Math.pow(.5+.5*Math.cos(2*th),2.5),disk=ex(r*1.9)*sstep(0,.12,r);
  let d=bulge*1.1+arm*disk*.95;const h=hash(c.i,c.j);if(h>.93)d+=.5*ex(r*1.5)*(.5+.5*Math.sin(t*3+h*50));
  return Math.pow(clamp(d,0,1),.75)*1.1};

A.cell=c=>{const t=c.t,x=c.x,y=c.y,a=Math.atan2(y,x),r=Math.hypot(x,y),r0=.8+.035*Math.sin(a*5+t*1.5)+.02*Math.sin(a*3-t);
  let d=ex(((r-r0)/.05)**2);const nx=x-.08,ny=y+.02,rn=Math.hypot(nx,ny),nr=.27+.02*Math.sin(Math.atan2(ny,nx)*4+t);
  d+=.9*ex(((rn-nr)/.035)**2)+.5*ex((rn/.09)**2);
  for(let k=0;k<6;k++){const ang=t*.25*(1+.2*k)+k*1.05,rr=.52+.08*Math.sin(k+t*.5),ox=rr*Math.cos(ang),oy=rr*Math.sin(ang)*.9;d+=.8*ex((x-ox)**2/.012+(y-oy)**2/.004)}
  if(r<r0-.05&&hash(c.i,c.j)>.92)d+=.2;return d};

A.dna=c=>{const p=c.x*4.2+c.t*1.3,Am=.42*(.9+.1*Math.sin(c.t*.5)),y1=Am*Math.sin(p),y2=-y1,z=Math.cos(p);
  let d=ex(((c.y-y1)/.07)**2)*(.65+.35*z)+ex(((c.y-y2)/.07)**2)*(.65-.35*z);const cs=Math.cos(p*2.2);
  if(cs>.9&&Math.abs(c.y)<Math.abs(y1))d=Math.max(d,.5*sstep(.9,.99,cs));return d*sstep(1.55,1.2,Math.abs(c.x))};

const NET=(()=>{const L=[-1.25,-.42,.42,1.25],N=[3,5,5,3],nodes=[],edges=[];
  L.forEach((x,l)=>{for(let k=0;k<N[l];k++)nodes.push({x,y:(k-(N[l]-1)/2)*.36,l})});
  nodes.forEach((a,ia)=>nodes.forEach((b,ib)=>{if(b.l===a.l+1)edges.push([a,b,hash(ia,ib)])}));return{nodes,edges}})();
A.net=c=>{let d=0;const t=c.t;
  for(const n of NET.nodes){const q=(c.x-n.x)**2+(c.y-n.y)**2;if(q<.06)d=Math.max(d,ex(q/.0055)*(.75+.25*Math.sin(t*2+n.x*3+n.y*5)))}
  for(const[a,b,s]of NET.edges){const dx=b.x-a.x,dy=b.y-a.y,u=((c.x-a.x)*dx+(c.y-a.y)*dy)/(dx*dx+dy*dy);if(u<0||u>1)continue;
    const px=a.x+u*dx-c.x,py=a.y+u*dy-c.y,q=px*px+py*py;if(q>.0012)continue;
    const pulse=ex((((u-((t*.45+s)%1))*6))**2);d=Math.max(d,ex(q/.0003)*(.24+.7*pulse))}return d};

A.lightcurve=c=>{const ph=((c.x*.32+c.t*.12)%1+1)%1,dip=sstep(.40,.47,ph)*(1-sstep(.53,.60,ph)),yc=-.3+.6*dip,s=Math.max(.1,c.dy*.6);
  const ypt=yc+(hash(c.i,4)-.5)*.55;return Math.max(ex(((c.y-yc)/s)**2)*.95,ex(((c.y-ypt)/(s*.6))**2)*.45)};

A.ecg=c=>{const p=((c.x*.3-c.t*.45)%1+1)%1,G=(m,w)=>ex(((p-m)/w)**2);
  const yc=-(.14*G(.2,.03)-.2*G(.355,.009)+.8*G(.4,.008)-.28*G(.445,.011)+.22*G(.7,.045)),s=Math.max(.1,c.dy*.65);
  return ex(((c.y-yc*.9)/s)**2)*(.3+.7*p)};

A.plasma=c=>{const t=c.t,v=Math.sin(c.x*3+t)+Math.sin(c.y*4-t*1.3)+Math.sin((c.x+c.y)*2.5+t*.7)+Math.sin(Math.hypot(c.x,c.y)*5-t*1.6);return Math.pow((v+4)/8,1.6)*1.3};

/* stylised night sky: flowing bands, a crescent moon, haloed stars, a dark cypress, a sleeping village */
A.swirl=c=>{const t=c.t,ar=c.ar,x=c.x,y=c.y;
  const ph=x*3+2*Math.sin(y*2.5+t*.3)+1.5*Math.sin(x*1.7-t*.2);let d=.28+.3*Math.sin(ph*3);
  const vx=x-.05*ar,vy=y+.2,vr=Math.hypot(vx,vy),va=Math.atan2(vy,vx);d+=ex(vr*1.6)*.5*Math.sin(vr*16-va*2-t*1.4);
  const mx=x-.68*ar,my=y+.42,m1=Math.hypot(mx,my),m2=Math.hypot(mx+.1,my+.04);if(m1<.26&&m2>.23)return 1;
  for(const[sx,sy]of[[-.35,-.62],[.2,-.7],[.3,-.2],[-.1,-.35]]){const q=Math.hypot(x-sx*ar,y-sy);d+=ex(((q-.11-.015*Math.sin(t*2+sx*9))/.035)**2)*.8+ex(q*q/.003)}
  const cx=-.74*ar,w=.07+.06*(y+.1);if(y>-.15&&Math.abs(x-cx)<w*(1.1+.5*Math.sin(y*14+t*.6))){return .85*(.55+.45*hash(c.i,c.j))}
  if(y>.58){return (y>.58&&hash(Math.floor(c.i/4),9)>.45&&y<.92)?.5+.3*hash(c.i,c.j):(y>.9?.35:0)}
  return clamp(d,0,1)*.8};
/* an orrery: ellipses fitted to the canvas width, planets at different speeds */
A.orbits=c=>{const ar=c.ar;let d=ex((c.x*c.x/(ar*ar*.012)+c.y*c.y/.012))*1.2;
  [[.30,.22,1.0],[.52,.4,.62],[.74,.62,.4],[.94,.82,.27]].forEach(([fx,fy,sp],k)=>{const rx=fx*ar,ry=fy,e=Math.hypot(c.x/rx,c.y/ry)-1,th=c.t*sp+k*1.9,px=rx*Math.cos(th),py=ry*Math.sin(th);
    d+=ex((e/.045)**2)*.22;d+=ex(((c.x-px)**2/(.012*ar)+(c.y-py)**2/.012))*1.2});return d};
/* code being typed: separate lines, a keyword in accent, a blinking caret */
A.code=c=>{if(c.j%2)return 0;const row=c.j>>1,L=.3+.6*hash(row,3),pr=(c.t*.1+hash(row,9))%1,f=c.i/c.C,ind=(hash(row,5)>.55?.12:0)+(hash(row,6)>.8?.12:0),end=ind+L*Math.min(1,pr*1.5),k=c.i-Math.floor(ind*c.C);
  if(f>=ind&&f<end){const w=Math.floor(k/6),wl=2+((hash(w,row)*4)|0);if(k%6<wl){if(w===0)c.acc=true;return .6+.4*hash(c.i,row)}return 0}
  if(Math.abs(f-end)<.7/c.C&&pr<.66&&((c.t*2)|0)%2===0){c.chr='█';return 1}return 0};
A.wave=c=>{let d=0;for(let k=0;k<4;k++){const y0=.1+k*.2,yy=y0+.12*Math.sin(c.x*(2+k*.7)+c.t*(.5+k*.2)+k);d=Math.max(d,ex(((c.y-yy)/(.08+.02*k))**2)*(1-k*.18))}return d};

/* ---------- footer creature: a drifting moon-jelly ---------- */
const BODY=[' .-"""-. ','/  o o  \\','\\_.---._/'],TENT=[' /|/|\\|\\ ',' \\|\\|/|/ ','  ) | (  '];
/* the mutated form (stranger theme): taller, more eyes, long thrashing tendrils */
const MB=['  ,\\|//,  ',' / O O O \\ ','(  \\VvV/  )'],MT=[[' /|\\/|\\/|\\ ','/ | \\|/ | \\','  )  |  (  '],[' \\|/\\|/\\|/ ','\\ | /|\\ | /','  (  |  )  '],['  /|\\|/|\\  ',' / |/ \\| \\ ',' (  |   |  )']];
const cr=SC.creature={active:false,mut:false,x:0,row:2,dir:1,speed:5,frame:0,last:0,next:0,
  sprite(){return cr.mut?[...MB,...MT[cr.frame]]:[...BODY,TENT[cr.frame]]},
  spawn(it){const now=performance.now();cr.active=true;cr.dir=Math.random()<.5?1:-1;cr.x=cr.dir>0?-12:(it?it.C:90)+1;cr.last=now;cr.speed=cr.mut?2.6+Math.random()*2:4+Math.random()*3},
  tick(it){const now=performance.now();
    if(!cr.active){if(!cr.next)cr.next=now+5000;if(now>cr.next)cr.spawn(it);return}
    const dt=Math.min(.2,(now-cr.last)/1000);cr.last=now;cr.x+=cr.dir*cr.speed*dt;
    cr.row=clamp(Math.round(it.R*.28+(cr.mut?2.2:1.3)*Math.sin(now/(cr.mut?420:800))),0,Math.max(0,it.R-(cr.mut?7:5)));cr.frame=Math.floor(now/(cr.mut?200:340))%3;
    if((cr.dir>0&&cr.x>it.C+2)||(cr.dir<0&&cr.x<-13)){cr.active=false;cr.next=now+(cr.mut?3500+Math.random()*3500:22000+Math.random()*20000)}}};
A.footer=c=>{const d=A.wave(c)*.72;
  if(cr.active){const sp=cr.sprite(),w=Math.max(...sp.map(r=>r.length)),rx=c.i-Math.floor(cr.x),ry=c.j-cr.row;
    if(rx>=0&&rx<w&&ry>=0&&ry<sp.length){const ch=sp[ry][rx];
      if(ch&&ch!==' '){c.chr=ch;return 1}if(ry<3&&rx>0&&rx<w-1)return 0}}
  return d};
})();
