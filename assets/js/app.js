/* ============================================================
   app.js — renders content/*.js into the page, plus modes, routing, shortcuts.
   ============================================================ */
(function(){
'use strict';
const SC=window.SC,{$,$$,clamp,sstep,hash,esc}=SC,C=window.SC_CONTENT;
const get=p=>p.split('.').reduce((o,k)=>o&&o[k],C);
const art=n=>SC.art[n]||SC.art.plasma;

/* ---------- bind simple text ---------- */
$$('[data-bind]').forEach(el=>{const v=get(el.dataset.bind);el.innerHTML=v==null?'':v});
document.title=C.site.title;$('#wmName').textContent=C.site.name;$('#fCopy').textContent=C.site.footer;
$('#nav').innerHTML=C.site.nav.map(([l,h])=>`<a href="${h}">${l}</a>`).join('');
$('#hMeta').innerHTML=C.hero.meta.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('');
if(!C.about.support.show)$('#support').remove();else $('#supText').textContent=C.about.support.text;

/* ---------- mode (light / dark / red) ---------- */
SC.mode=()=>document.documentElement.dataset.mode;
SC.setMode=m=>{document.documentElement.dataset.mode=m;SC.readCol()};
SC.toggleMode=()=>{SC.setMode(SC.mode()==='light'?'dark':'light');SC.toast('mode: '+SC.mode())};
$('#modeBtn').onclick=SC.toggleMode;$('#fMode').onclick=e=>{e.preventDefault();SC.toggleMode()};

/* ---------- hero: morphing figure ---------- */
const figs=C.hero.figures,H={a:0,n:0,b:0,t0:0,dur:2000,last:performance.now()};
$('#figTabs').innerHTML=figs.map((f,i)=>`<button data-i="${i}" class="${i?'':'on'}">${i+1} ${f.label}</button>`).join('');
function figUI(){$$('#figTabs button').forEach((b,i)=>b.classList.toggle('on',i===H.n));$('#figcap').textContent=figs[H.n].caption}
SC.goFig=(k,manual)=>{if(H.a!==H.n)H.a=H.n;if(k===H.n||k<0||k>=figs.length)return;H.n=k;H.b=0;H.t0=performance.now();H.last=H.t0+(manual?16000:0);figUI()};
SC.morphTo=name=>{let k=figs.findIndex(f=>f.art===name||f.label.toLowerCase()===name);if(k<0){figs.push({art:name,label:name,caption:'Fig. — '+name});$('#figTabs').insertAdjacentHTML('beforeend',`<button data-i="${figs.length-1}">${figs.length} ${name}</button>`);bindTabs();k=figs.length-1}SC.goFig(k,true)};
function bindTabs(){$$('#figTabs button').forEach(b=>b.onclick=()=>SC.goFig(+b.dataset.i,true))}
bindTabs();figUI();
SC.heroIt=SC.mount($('#heroCv'),c=>{const A=art(figs[H.a].art);if(H.a===H.n)return A(c);
  const B=art(figs[H.n].art),a=A(c),b=B(c),w=sstep(0,1,H.b*1.5-hash(c.i+3,c.j+7)*.5),sc=Math.sin(H.b*Math.PI)*(hash(c.i,c.j+((c.t*8)|0))>.82?.35:0);return a*(1-w)+b*w+sc},
  {fs:innerWidth<640?9:11,lens:true,frame(){const now=performance.now();if(H.a!==H.n){H.b=clamp((now-H.t0)/H.dur,0,1);if(H.b>=1){H.a=H.n;H.b=0;H.last=now}}else if(!SC.reduce&&figs.length>1&&now-H.last>7500)SC.goFig((H.n+1)%figs.length)}});

/* ---------- research ---------- */
const areas=C.research.areas,cap=a=>a.note?`<p class="rcap">↑ ${a.note}</p>`:'';
$('#rgrid').innerHTML=areas.map((a,i)=>{const wide=i===areas.length-1&&areas.length%2===1;
  const list=`<ul>${a.items.map((t,k)=>`<li><span>${a.id}${k+1}</span>${t}</li>`).join('')}</ul>`;
  return wide?`<div class="rcol wide"><div><span class="sl">${a.id} · ${a.label}</span><h3>${a.title}</h3>${list}</div><div><canvas data-art="${a.art}"></canvas>${cap(a)}</div></div>`
             :`<div class="rcol"><span class="sl">${a.id} · ${a.label}</span><h3>${a.title}</h3><canvas data-art="${a.art}"></canvas>${cap(a)}${list}</div>`}).join('');
$$('#rgrid canvas').forEach(cv=>SC.mount(cv,cv.dataset.art,{fs:11}));
SC.mount($('#footCv'),SC.art.footer,{fs:12,speed:.8,frame(t,it){SC.creature.tick(it)}});
$('#footCv').addEventListener('click',()=>{if(!SC.creature.active){SC.creature.spawn(SC.items.find(i=>i.cv.id==='footCv'))}});

/* ---------- projects ---------- */
$('#plist').innerHTML=C.projects.items.map((p,i)=>`<${p.href?'a href="'+p.href+'"':'div'} class="prow"><span class="n">0${i+1}</span><div><span class="st">${p.status}</span><h3>${p.title}</h3></div><p>${p.desc}</p><canvas></canvas></${p.href?'a':'div'}>`).join('');
$$('.prow').forEach((row,i)=>{const it=SC.mount($('canvas',row),C.projects.items[i].art,{fs:10,speed:.9});row.onmouseenter=()=>{it.tint=true;it.speed=1.8};row.onmouseleave=()=>{it.tint=false;it.speed=.9}});

/* ---------- writing ---------- */
const arts=C.writing.articles,tags=['All',...new Set(arts.map(a=>a.tag))];
$('#wfil').innerHTML=tags.map((t,i)=>`<button class="${i?'':'on'}" data-t="${t}">${t}</button>`).join('');
$('#wl').innerHTML=arts.map(a=>`<a class="wr" href="#a-${a.slug}" data-t="${a.tag}"><time>${a.date}</time><div><h4>${a.title}</h4><small>${a.summary}</small></div><span class="tg">${a.tag}</span></a>`).join('');
const cnt=n=>$('#wcount').textContent=n+(n===1?' entry':' entries');cnt(arts.length);
$$('#wfil button').forEach(b=>b.onclick=()=>{$$('#wfil button').forEach(x=>x.classList.toggle('on',x===b));let n=0;$$('.wr').forEach(r=>{const s=b.dataset.t==='All'||r.dataset.t===b.dataset.t;r.classList.toggle('hide',!s);if(s)n++});cnt(n)});

/* ---------- about / elsewhere ---------- */
$('#aboutText').innerHTML=C.about.paragraphs.map(p=>`<p>${p}</p>`).join('');
$('#colo').innerHTML=C.about.facts.map(([k,v])=>`<div><span class="k">${k}</span><span>${v}</span></div>`).join('');
(function qr(){const cv=$('#qr');if(!cv)return;const s=C.about.support||{};if(s.image){const im=new Image();im.src=s.image;im.style.cssText='width:104px;height:104px;border:1px solid var(--rule);padding:6px';cv.replaceWith(im);return}
  const g=cv.getContext('2d'),N=25;g.fillStyle='#f5f2ea';g.fillRect(0,0,N,N);g.fillStyle='#2a2822';
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const f=(x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16);if(!f&&hash(x+9,y+4)>.52)g.fillRect(x,y,1,1)}
  [[0,0],[18,0],[0,18]].forEach(([a,b])=>{g.fillStyle='#2a2822';g.fillRect(a,b,7,7);g.fillStyle='#f5f2ea';g.fillRect(a+1,b+1,5,5);g.fillStyle='#2a2822';g.fillRect(a+2,b+2,3,3)})})();
$('#els').innerHTML=C.elsewhere.links.map((l,i)=>`<a href="${l.href||'#'}" data-stub="${l.href?'':l.label}">${l.label}<span>${String(i+1).padStart(2,'0')}</span></a>`).join('');
$$('#els a[data-stub]').forEach(a=>{if(a.dataset.stub)a.onclick=e=>{e.preventDefault();SC.toast(a.dataset.stub+': coming soon')}});

/* ---------- folio + nav spy ---------- */
const links=$$('#nav a'),spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$('#folio').textContent=e.target.dataset.folio;const id=e.target.id;links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+id))}}),{rootMargin:'-45% 0px -50% 0px'});
$$('[data-folio]').forEach(s=>spy.observe(s));

/* ---------- overlays + hash routes ---------- */
const reader=$('#reader');let readerIt=null;
function lock(on){document.body.classList.toggle('locked',on)}
function closeOv(){[reader].forEach(o=>{o.classList.remove('open');o.setAttribute('aria-hidden','true')});lock(false)}
function openArticle(slug){const a=arts.find(x=>x.slug===slug);if(!a){closeOv();return}
  $('#rKick').innerHTML=`<b>${a.tag}</b> · ${a.date}`;$('#rTitle').innerHTML=a.title;$('#rBody').innerHTML=a.body.map(p=>`<p>${p}</p>`).join('');$('#rMeta').textContent='/'+a.slug;
  reader.classList.add('open');reader.setAttribute('aria-hidden','false');reader.scrollTop=0;lock(true);
  if(!readerIt)readerIt=SC.mount($('#rCv'),a.art,{fs:11});readerIt.fn=a.art;setTimeout(()=>{SC.resizeAll();readerIt.vis=true},60)}
function route(){const h=location.hash.slice(1);if(h.startsWith('a-'))openArticle(h.slice(2));else if(reader.classList.contains('open'))closeOv()}
addEventListener('hashchange',route);
SC.closeOverlays=()=>{if(reader.classList.contains('open')){location.hash='';closeOv()}};
$('#rBack').onclick=e=>{e.preventDefault();SC.closeOverlays();$('#writing').scrollIntoView()};

/* ---------- footer links ---------- */
$('#fShell').onclick=e=>{e.preventDefault();SC.shellOpen&&SC.shellOpen()};
$('#fIntro').onclick=e=>{e.preventDefault();scrollTo(0,0);SC.runIntro()};
$('#shellBtn').onclick=()=>SC.shellOpen&&SC.shellOpen();
SC.go=id=>{const el=document.getElementById(id==='home'?'top':id);if(!el)return false;SC.closeOverlays();el.scrollIntoView({behavior:SC.reduce?'auto':'smooth'});return true};

/* ---------- keyboard ---------- */
document.addEventListener('keydown',e=>{
  if(document.body.classList.contains('locked')&&!reader.classList.contains('open'))return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const typing=/INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if(e.key==='Escape'){SC.closeOverlays();SC.shellOpen&&SC.shellOpen(false);return}
  if(typing)return;
  if(e.key==='d'){SC.toggleMode()}
  else if(e.key==='`'){e.preventDefault();SC.shellOpen&&SC.shellOpen()}
});

route();

/* ---------- wordmark scramble (on load, and when the logo is hovered) ---------- */
const wm=$('#wmName'),GL='ABCDEFGHIJKLMNOPQRSTUVWXYZ01<>/_';let wmT=0;
function scramble(){if(SC.reduce)return;const target=C.site.name,t0=performance.now();cancelAnimationFrame(wmT);
  (function f(now){const k=Math.min(1,(now-t0)/650);wm.textContent=[...target].map((ch,i)=>i/target.length<k?ch:GL[(Math.random()*GL.length)|0]).join('');if(k<1)wmT=requestAnimationFrame(f);else wm.textContent=target})(t0)}
$('.logo').addEventListener('mouseenter',scramble);

(SC.fontsReady||Promise.resolve()).then(()=>{SC.runIntro();setTimeout(scramble,SC.reduce?0:200)});
})();
