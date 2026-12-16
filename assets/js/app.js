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
document.title=C.site.title;$('#wmName').textContent=C.site.name;$('#fCopy').innerHTML=C.site.footer+(C.site.version?' <span class="ver">· '+C.site.version+'</span>':'');
$('#nav').innerHTML=C.site.nav.map(([l,h])=>`<a href="${h}">${l}</a>`).join('');
if(!C.about.support.show)$('#supportBlock').remove();else $('#supText').textContent=C.about.support.text;

/* ---------- mode (light / dark / red) ---------- */
SC.mode=()=>document.documentElement.dataset.mode;
SC.savedMode=()=>{try{const m=localStorage.getItem('sc.mode');return m==='light'?'light':'dark'}catch(e){return 'dark'}};
let mtT;SC.setMode=m=>{const r=document.documentElement;r.classList.add('mt');clearTimeout(mtT);mtT=setTimeout(()=>r.classList.remove('mt'),700);r.dataset.mode=m;SC.readCol();if(m==='light'||m==='dark'){try{localStorage.setItem('sc.mode',m)}catch(e){}}};
SC.toggleMode=()=>{SC.setMode(SC.mode()==='light'?'dark':'light');SC.toast(SC.t('mode: '+SC.mode()))};
$('#modeBtn').onclick=SC.toggleMode;$('#fMode').onclick=e=>{e.preventDefault();SC.toggleMode()};

/* ---------- hero: morphing figure ---------- */
const figs=C.hero.figures,H={a:0,n:0,b:0,t0:0,dur:2000,last:performance.now()};
$('#figTabs').innerHTML=figs.map((f,i)=>`<button data-i="${i}" class="${i?'':'on'}">${i+1} ${f.label}</button>`).join('');
function figUI(){$$('#figTabs button').forEach((b,i)=>b.classList.toggle('on',i===H.n));$('#figcap').textContent=figs[H.n].caption;$('#figWin').textContent='fig-0'+(H.n+1)+' / '+figs[H.n].art+'.asc'}
SC.goFig=(k,manual)=>{if(H.a!==H.n)H.a=H.n;if(k===H.n||k<0||k>=figs.length)return;H.n=k;H.b=0;H.t0=performance.now();H.last=H.t0+(manual?16000:0);figUI()};
SC.morphTo=name=>{let k=figs.findIndex(f=>f.art===name||f.label.toLowerCase()===name);if(k<0){figs.push({art:name,label:name,caption:'Fig. — '+name});$('#figTabs').insertAdjacentHTML('beforeend',`<button data-i="${figs.length-1}">${figs.length} ${name}</button>`);bindTabs();k=figs.length-1}SC.goFig(k,true)};
function bindTabs(){$$('#figTabs button').forEach(b=>b.onclick=()=>SC.goFig(+b.dataset.i,true))}
bindTabs();figUI();
SC.heroIt=SC.mount($('#heroCv'),c=>{const A=art(figs[H.a].art);if(H.a===H.n)return A(c);
  const B=art(figs[H.n].art),a=A(c),b=B(c),w=sstep(0,1,H.b*1.5-hash(c.i+3,c.j+7)*.5),sc=Math.sin(H.b*Math.PI)*(hash(c.i,c.j+((c.t*8)|0))>.82?.35:0);return a*(1-w)+b*w+sc},
  {fs:innerWidth<640?9:11,lens:true,frame(){const now=performance.now();if(H.a!==H.n){H.b=clamp((now-H.t0)/H.dur,0,1);if(H.b>=1){H.a=H.n;H.b=0;H.last=now}}else if(!SC.reduce&&figs.length>1&&now-H.last>7500)SC.goFig((H.n+1)%figs.length)}});

/* ---------- research ---------- */
const EMPTY={research:'<path d="M14 5a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM21 21l7 7"/>',projects:'<path d="M16 3l11 6v14l-11 6L5 23V9zM5 9l11 6 11-6M16 15v14"/>',writing:'<path d="M8 4h12l6 6v18H8zM20 4v6h6M12 16h10M12 21h10"/>'};
const emptyCard=k=>`<div class="empty"><svg viewBox="0 0 32 32" aria-hidden="true">${EMPTY[k]}</svg><b>${SC.t('Nothing posted yet')}</b><span>${SC.t('New entries will appear here.')}</span></div>`;
const areas=C.research.areas,cap=a=>a.note?`<p class="rcap">↑ ${a.note}</p>`:'';
$('#rgrid').innerHTML=areas.map((a,i)=>{const wide=i===areas.length-1&&areas.length%2===1;
  const list=`<ul>${a.items.map((t,k)=>`<li><span>${a.id}${k+1}</span>${t}</li>`).join('')}</ul>`;
  return wide?`<div class="rcol wide"><div><span class="sl">${a.id} · ${a.label}</span><h3>${a.title}</h3>${list}</div><div><canvas data-art="${a.art}"></canvas>${cap(a)}</div></div>`
             :`<div class="rcol"><span class="sl">${a.id} · ${a.label}</span><h3>${a.title}</h3><canvas data-art="${a.art}"></canvas>${cap(a)}${list}</div>`}).join('');
$$('#rgrid canvas').forEach(cv=>SC.mount(cv,cv.dataset.art,{fs:11}));
if(!areas.length){$('#rgrid').outerHTML=emptyCard('research')}
SC.mount($('#footCv'),SC.art.footer,{fs:12,speed:.8,frame(t,it){SC.creature.tick(it)}});
$('#footCv').addEventListener('click',()=>{if(!SC.creature.active){SC.creature.spawn(SC.items.find(i=>i.cv.id==='footCv'))}});

/* ---------- projects ---------- */
$('#plist').innerHTML=C.projects.items.map((p,i)=>`<${p.href?'a href="'+p.href+'"':'div'} class="prow"><span class="n">0${i+1}</span><div><span class="st">${p.status}</span><h3>${p.title}</h3></div><p>${p.desc}</p><canvas></canvas></${p.href?'a':'div'}>`).join('');
if(!C.projects.items.length)$('#plist').outerHTML=emptyCard('projects');
$$('.prow').forEach((row,i)=>{const it=SC.mount($('canvas',row),C.projects.items[i].art,{fs:10,speed:.9});row.onmouseenter=()=>{it.tint=true;it.speed=1.8};row.onmouseleave=()=>{it.tint=false;it.speed=.9}});

/* ---------- writing ---------- */
const arts=C.writing.articles,tags=['All',...new Set(arts.map(a=>a.tag))];
$('#wfil').innerHTML=tags.map((t,i)=>`<button class="${i?'':'on'}" data-t="${t}">${t}</button>`).join('');
$('#wl').innerHTML=arts.map(a=>`<a class="wr" href="#a-${a.slug}" data-t="${a.tag}"><time>${a.date}</time><div><h4>${a.title}</h4><small>${a.summary}</small></div><span class="tg">${a.tag}</span></a>`).join('');
const cnt=n=>$('#wcount').textContent=n?n+(n===1?' entry':' entries'):'';cnt(arts.length);
if(!arts.length){$('#wfil').remove();$('#wl').outerHTML=emptyCard('writing')}
$$('#wfil button').forEach(b=>b.onclick=()=>{$$('#wfil button').forEach(x=>x.classList.toggle('on',x===b));let n=0;$$('.wr').forEach(r=>{const s=b.dataset.t==='All'||r.dataset.t===b.dataset.t;r.classList.toggle('hide',!s);if(s)n++});cnt(n)});

/* ---------- about / elsewhere ---------- */
$('#aboutLead').innerHTML=C.about.paragraphs[0];
SC.mount($('#aTeaseCv'),SC.art.emblem,{fs:9});
const RW=C.about.rewind||{issues:[]};$('#rwTitle').textContent=RW.title;$('#rwText').textContent=RW.text;$('#rwsTitle').textContent=RW.title;$('#rwsText').textContent=RW.text;
$('#rwList').innerHTML=RW.issues.length?RW.issues.map(i=>`<a class="rwrow" href="${i.href}" target="_blank" rel="noopener"><time>${i.year}</time><span>${i.title}</span><i>${SC.t('PDF ↗')}</i></a>`).join(''):`<div class="empty"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 5h16a3 3 0 0 1 3 3v19H9a3 3 0 0 1-3-3zM6 24a3 3 0 0 1 3-3h16M11 11h9M11 15h9"/></svg><b>${SC.t('No issue published yet')}</b><span>${SC.t('Each yearly rewind will be listed here.')}</span></div>`;
$('#colo').innerHTML=(C.about.facts||[]).map(([k,v])=>`<div><span class="k">${k}</span><span>${v}</span></div>`).join('');
const TL=C.about.timeline||[];
$('#tl').innerHTML=TL.map(([y,t],i)=>`<div class="tr"><time>${y}</time><div><pre class="tgl" aria-hidden="true" data-i="${i}"></pre><span>${t}</span></div></div>`).join('');
const tgs=[...document.querySelectorAll('.tgl')];let tgT=0;
function tgDraw(){tgT++;tgs.forEach((el,i)=>{const W=30,last=i===tgs.length-1,cyc=W+14,p=(tgT+i*9)%cyc;let s='';
  for(let k=0;k<W;k++){s+=k===0?'●':k===p?'◆':(k<p&&k>p-4)?'═':k<p?'─':'┄'}
  s+=last?(tgT%10<5?' ▸_':' ▸ '):' ▸';el.textContent=s})}
tgDraw();SC.tlTick=()=>{if(aboutp.classList.contains('open')&&!SC.reduce&&!document.hidden)tgDraw()};setInterval(()=>SC.tlTick(),120);
$('#aboutText').innerHTML=C.about.paragraphs.map(p=>`<p>${p}</p>`).join('');
(function qr(){const cv=$('#qr');if(!cv)return;const s=C.about.support||{};if(s.image){const im=new Image();im.src=s.image;im.style.cssText='width:104px;height:104px;border:1px solid var(--rule);padding:6px';cv.replaceWith(im);return}
  const g=cv.getContext('2d'),N=25;g.fillStyle='#f5f2ea';g.fillRect(0,0,N,N);g.fillStyle='#2a2822';
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const f=(x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16);if(!f&&hash(x+9,y+4)>.52)g.fillRect(x,y,1,1)}
  [[0,0],[18,0],[0,18]].forEach(([a,b])=>{g.fillStyle='#2a2822';g.fillRect(a,b,7,7);g.fillStyle='#f5f2ea';g.fillRect(a+1,b+1,5,5);g.fillStyle='#2a2822';g.fillRect(a+2,b+2,3,3)})})();
$('#els').innerHTML=C.elsewhere.links.map((l,i)=>`<a href="${l.href||'#'}" data-stub="${l.href?'':l.label}">${l.label}<span>${String(i+1).padStart(2,'0')}</span></a>`).join('');
$$('#els a[data-stub]').forEach(a=>{if(a.dataset.stub)a.onclick=e=>{e.preventDefault();SC.toast(a.dataset.stub+': '+SC.t('coming soon'))}});

/* ---------- folio + nav spy ---------- */
const links=$$('#nav a'),spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$('#folio').textContent=e.target.dataset.folio;const id=e.target.id;links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+id))}}),{rootMargin:'-45% 0px -50% 0px'});
$$('[data-folio]').forEach(s=>spy.observe(s));

/* ---------- link tokens ({{yt-en}} {{yt-ar}} {{email}}) ---------- */
SC.fill=t=>{const L=C.links||{};const A=(u,l)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${l}</a>`;
  return t.replace(/\{\{yt-en\}\}/g,L.youtubeEn?A(L.youtubeEn.url,SC.t('English channel')):'').replace(/\{\{yt-ar\}\}/g,L.youtubeAr?A(L.youtubeAr.url,SC.t('Arabic channel')):'')
   .replace(/\{\{email\}\}/g,L.email?(()=>{const m=L.email.user+'@'+L.email.host;return `<a href="mailto:${m}">${m}</a> <button type="button" class="cpy" data-copy="${m}">${SC.t('Copy')}</button>`})():'')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;const v=b.dataset.copy;
  const done=()=>{SC.toast(SC.t('Copied: ')+v);b.textContent=SC.t('Copied');setTimeout(()=>b.textContent=SC.t('Copy'),1600)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(done,()=>{});else{const t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}});

/* ---------- Support ---------- */
(function(){const S=C.support;if(!S)return;
  const CUPS=[[' ) ) ',' .---. ',' |   |]',' \'---\' '],[' ) ) ) ',' .-----. ',' |     |]',' |     | ',' \'-----\' '],[' ) ) ) ) ','.-------.','|       |]','|       | ','|       | ',"'-------'"]];
  $('#spKick').textContent=S.kicker;$('#spTitle').innerHTML=S.title;$('#spIntro').textContent=S.intro;$('#spSecure').textContent=S.secure;$('#spThanks').textContent=S.thanks;
  const open=S.tiers.some(t=>t.url);
  $('#spBanner').innerHTML=open?'':`<div class="sp-soon"><i></i>${S.soon}</div>`;
  $('#spTiers').innerHTML=S.tiers.map((t,i)=>{const live=!!t.url;
    return `<div class="tier${live?'':' off'}"><pre class="cup" aria-hidden="true">${CUPS[Math.min(i,2)].join('\n')}</pre><div class="tamt">${S.currency}${t.amount}</div><b>${t.label}</b><span>${t.desc}</span>${live?`<a class="pill tbtn" href="${t.url}" target="_blank" rel="noopener noreferrer">${SC.t('Support with')} ${S.currency}${t.amount}</a>`:`<button class="pill tbtn" type="button" disabled>${SC.t('Coming soon')}</button>`}</div>`}).join('')})();

/* ---------- Collections (Library etc.) ---------- */
(function(){
  const COLS=C.collections||{};
  const PAT=['####','::::','====','////','||||','%%%%','....','++++','oooo'];
  const hs=s=>{let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h};
  const chip=t=>{const h=hs(t),p=k=>PAT[(h>>>(k*3))%PAT.length].slice(0,2);return [' |||| ','-['+p(0)+']-','-['+p(1)+']-','-['+p(2)+']-',' |||| '].join('\n')};
  const fit=(t,cat)=>{const h=hs(t),p=k=>PAT[(h>>>(k*3))%PAT.length];
    if(/recipe|food|meal/i.test(cat||''))return ['  ~ ~ ~  ',' .-----. ',' |'+p(0).slice(0,2)+p(1).slice(0,3)+'| ','  \\'+p(2).slice(0,3)+'/  ','   ---   '].join('\n');
    return ['         ',' ._.   ._.',' |'+p(0).slice(0,1)+'|===|'+p(1).slice(0,1)+'|',' |'+p(0).slice(0,1)+'|===|'+p(1).slice(0,1)+'|',' \'-\'   \'-\''].join('\n')};
  const sky=t=>{let h=hs(t);const R=()=>{h=(h*1103515245+12345)>>>0;return h/4294967296};const rows=[];for(let r=0;r<5;r++){let s='';for(let c=0;c<9;c++){const v=R();s+=v>.9?'*':v>.8?'+':v>.62?'.':' '}rows.push(s)}rows[2]=rows[2].slice(0,3)+'(*)'+rows[2].slice(6);return rows.join('\n')};
  const spine=t=>{const h=hs(t),p=k=>PAT[(h>>>(k*3))%PAT.length];return ['.----.','|'+p(0)+'|','|'+p(1)+'|','|'+p(2)+'|',"'----'"].join('\n')};
  const ART=['  .-.  .--. .-.  .---. .-. .--.','  | |  |::| | |  |===| | | |##|','  | |  |::| | |  |===| | | |##|','  |_|  |__| |_|  |___| |_| |__|','=================================='].join('\n');
  const ART2=['   .----------.     .-.  ','   | >_ ::::: |    | |  ','   | ######## |   (___) ','   \'----------\'    |_|  ','     _[____]_    ======='].join('\n');
  const CHIPSVG='<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="9" y="9" width="14" height="14" rx="2"/><path d="M13 9V5M19 9V5M13 27v-4M19 27v-4M9 13H5M9 19H5M27 13h-4M27 19h-4M14 14h4v4h-4z"/></svg>';
  const ART3=['    ._.   ._.      ~ ~ ~   ','    |#|===|#|     .-----.  ','    |#|===|#|     |:::::|  ','    \'-\'   \'-\'      \\___/   ','  ====================== '].join('\n');
  const FITSVG='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 13v6M8 10v12M24 10v12M28 13v6M8 16h16"/></svg>';
  const ART4=['    *     .        *      ','  .     *      .-----.  .  ','     .        /_____/ *   ','  *       .   /|   |\\    . ','  ==============/ \\======='].join('\n');
  const SKYSVG='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M22 6a10 10 0 1 0 4 16 8 8 0 0 1-4-16zM8 6v4M6 8h4M26 8v2M25 9h2"/></svg>';
  const BOOKSVG='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 5h16a3 3 0 0 1 3 3v19H9a3 3 0 0 1-3-3zM6 24a3 3 0 0 1 3-3h16M11 11h9M11 15h9"/></svg>';
  const rate=r=>{const n=Math.max(0,Math.min(5,Math.round(r*2)/2)),f=Math.floor(n),h=n%1?1:0;return '['+'#'.repeat(f)+(h?'+':'')+'-'.repeat(5-f-h)+'] '+n+'/5'};
  const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  let st=null;
  SC.openCollection=(key,demo)=>{
    const K=COLS[key];if(!K)return;const items=(demo&&K.demo&&K.demo.length?K.demo:K.items||[]).slice();
    st={key,K,items,cat:'',sort:'az',q:'',noun:K.noun||'item',nouns:K.nouns||'items'};
    $('#colPath').textContent='/'+key;$('#colKick').textContent=K.kicker;$('#colTitle').innerHTML=K.title;$('#colIntro').textContent=K.intro||'';const G=K.glyph;$('#colArt').textContent=G==='chip'?ART2:G==='fit'?ART3:G==='sky'?ART4:ART;st.svg=G==='chip'?CHIPSVG:G==='fit'?FITSVG:G==='sky'?SKYSVG:BOOKSVG;st.sp=G==='chip'?chip:G==='fit'?fit:G==='sky'?sky:spine;st.cn=K.categoryNames||{};
    draw()};
  function cats(){const set=[...(st.K.categories||[])];st.items.forEach(i=>{if(i.category&&!set.includes(i.category))set.push(i.category)});return set}
  function draw(){
    const all=st.items,bar=$('#colBar'),body=$('#colBody'),empty=!all.length,dis=empty?' disabled':'';
    const cs=empty?(st.K.categories||[]):cats().filter(c=>all.some(i=>i.category===c)),hasY=all.some(i=>i.year),hasR=all.some(i=>i.rating);
    bar.innerHTML=`<div class="cbar${empty?' off':''}"><div class="chips" role="group">${['',...cs].map(c=>`<button type="button"${dis} class="chip${st.cat===c?' on':''}" data-cat="${esc(c)}">${c?esc(st.cn[c]||c):SC.t('All')}<i>${c?all.filter(i=>i.category===c).length:all.length}</i></button>`).join('')}</div>
      <div class="ctl"><input type="search" id="colQ"${dis} placeholder="${SC.t('Search')} ${esc(st.nouns)}" value="${esc(st.q)}" aria-label="${SC.t('Search')}"><div class="seg" role="group">${[['az','A–Z'],['za','Z–A'],...(hasR?[['top',SC.t('Top rated')]]:[]),...(hasY?[['new',SC.t('Newest')]]:[])].map(([v,l])=>`<button type="button"${dis} class="${st.sort===v?'on':''}" data-sort="${v}">${l}</button>`).join('')}</div></div></div><div id="colIdx" class="azidx${empty?' off':''}"></div><div class="ccount" id="colCount"></div>`;
    if(empty){$('#colIdx').innerHTML='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(k=>`<span>${k}</span>`).join('');$('#colCount').textContent='0 '+st.nouns;
      body.innerHTML=`<div class="empty">${st.svg}<b>${SC.t('Nothing posted yet')}</b><span>${SC.t('New entries will appear here.')}</span></div>`;return}
    list()}
  function list(){
    const q=st.q.trim().toLowerCase();let it=st.items.filter(i=>(!st.cat||i.category===st.cat)&&(!q||(i.title+' '+(i.sub||'')+' '+(i.category||'')+' '+(i.thoughts||'')+' '+(i.note||'')).toLowerCase().includes(q)));
    const cmp=(a,b)=>a.title.localeCompare(b.title,SC.lang==='ar'?'ar':'en',{sensitivity:'base',numeric:true});
    it.sort(st.sort==='za'?(a,b)=>cmp(b,a):st.sort==='top'?(a,b)=>(+b.rating||0)-(+a.rating||0)||cmp(a,b):st.sort==='new'?(a,b)=>(+b.year||0)-(+a.year||0)||cmp(a,b):cmp);
    $('#colCount').textContent=it.length+' '+(it.length===1?st.noun:st.nouns).replace(/^/,'');
    const card=i=>`<${i.url?'a href="'+esc(i.url)+'" target="_blank" rel="noopener noreferrer"':'div'} class="bk"><pre class="spine" aria-hidden="true">${st.sp(i.title,i.category)}</pre><div class="bkt"><b>${esc(i.title)}</b>${i.sub?`<span class="bka">${esc(i.sub)}</span>`:''}<div class="bkm">${i.category?`<em class="bkc">${esc(st.cn[i.category]||i.category)}</em>`:''}${i.year?`<time>${esc(i.year)}</time>`:''}</div>${i.badge?`<em class="bkb">${esc(i.badge)}</em>`:''}${i.rating?`<div class="rt" title="${i.rating}/5" aria-label="${i.rating} / 5">${rate(i.rating)}</div>`:''}${i.thoughts?`<p class="bkth">${esc(i.thoughts)}</p>`:''}${i.note?`<p class="bkn">${esc(i.note)}</p>`:''}</div></${i.url?'a':'div'}>`;
    const body=$('#colBody'),idx=$('#colIdx');
    if(!it.length){idx.innerHTML='';body.innerHTML=`<div class="empty">${st.svg}<b>${SC.t('No matches')}</b><span>${SC.t('Try another search or category.')}</span></div>`;return}
    if(st.sort==='new'||st.sort==='top'){idx.innerHTML='';body.innerHTML=`<div class="bkgrid">${it.map(card).join('')}</div>`;return}
    const L=i=>{const c=(i.title.trim()[0]||'#').toUpperCase();return /[A-Z]/.test(c)?c:/[\u0600-\u06FF]/.test(c)?c:'#'};
    const groups=new Map();it.forEach(i=>{const k=L(i);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i)});
    body.innerHTML=[...groups].map(([k,a])=>`<section class="bkgrp" id="g-${k.charCodeAt(0)}"><h3 class="bkl">${k}</h3><div class="bkgrid">${a.map(card).join('')}</div></section>`).join('');
    const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),have=new Set(groups.keys());
    const extra=[...have].filter(k=>!A.includes(k));
    idx.innerHTML=[...A,...extra].map(k=>have.has(k)?`<a href="#" data-l="${k.charCodeAt(0)}">${k}</a>`:`<span>${k}</span>`).join('')}
  $('#colBar').addEventListener('click',e=>{if(!st||!st.items.length)return;const c=e.target.closest('[data-cat]'),s=e.target.closest('[data-sort]');
    if(c){st.cat=c.dataset.cat;draw();return}if(s){st.sort=s.dataset.sort;draw()}});
  $('#colBar').addEventListener('input',e=>{if(e.target.id==='colQ'){st.q=e.target.value;list()}});
  $('#colBar').addEventListener('click',e=>{const a=e.target.closest('[data-l]');if(!a)return;e.preventDefault();const t=document.getElementById('g-'+a.dataset.l);if(t)t.scrollIntoView({behavior:SC.reduce?'auto':'smooth',block:'start'})});
})();

/* ---------- Connect ---------- */
(function(){const K=C.connect;if(!K)return;$('#cnTitle').innerHTML=K.title;$('#cnIntro').textContent=K.intro;const L=C.links||{},I=SC.icons||{};
  const card=it=>{const ic=`<pre class="lkic" aria-hidden="true">${I[it.icon]||I.link}</pre>`;
    if(it.email&&L.email){const m=L.email.user+'@'+L.email.host;return `<div class="lk">${ic}<div class="lkt"><b>${it.label||SC.t('Email')}</b><span>${m}</span></div><a class="lka" href="mailto:${m}" aria-label="Email ${m}"></a><button type="button" class="cpy lkc" data-copy="${m}">${SC.t('Copy')}</button></div>`}
    if(it.soon)return `<div class="lk soon">${ic}<div class="lkt"><b>${it.label}</b><span>${it.sub||''}</span></div><em class="lkb">${SC.t('Coming soon')}</em></div>`;
    const u=it.url||(it.link&&L[it.link]&&L[it.link].url);if(!u)return '';
    return `<div class="lk">${ic}<div class="lkt"><b>${it.label}</b><span>${it.sub||''}</span></div><i class="lkar" aria-hidden="true">${SC.t('↗')}</i><a class="lka" href="${u}" target="_blank" rel="noopener noreferrer" aria-label="${it.label}${it.sub?' ('+it.sub+')':''}"></a></div>`};
  $('#cnBody').innerHTML=K.groups.map(g=>{const cs=g.items.map(card).filter(Boolean);return cs.length?`<div class="sh"><span class="sl">${g.title}</span></div><div class="lkgrid">${cs.join('')}</div>`:''}).join('')})();

/* ---------- FAQ ---------- */
(function(){const F=C.faq;if(!F)return;$('#fqTitle').innerHTML=F.title;$('#fqIntro').textContent=F.intro;
  let n=0;$('#fqBody').innerHTML=F.groups.map(g=>`<div class="sh"><span class="sl">${g.title}</span></div><div class="acard faq">${g.items.map(([q,a])=>{n++;return `<div class="fq"><button type="button" class="fqq" aria-expanded="false" aria-controls="fa${n}" id="fq${n}"><span>${q}</span><i aria-hidden="true"></i></button><div class="fqa" id="fa${n}" role="region" aria-labelledby="fq${n}"><div><p>${SC.fill(a)}</p></div></div></div>`}).join('')}</div>`).join('');
  $('#fqBody').addEventListener('click',e=>{const b=e.target.closest('.fqq');if(!b)return;const it=b.parentNode,open=!it.classList.contains('open');
    $$('.fq.open',$('#fqBody')).forEach(o=>{o.classList.remove('open');$('.fqq',o).setAttribute('aria-expanded','false')});
    if(open){it.classList.add('open');b.setAttribute('aria-expanded','true')}})})();

/* ---------- overlays + hash routes ---------- */
const reader=$('#reader'),aboutp=$('#aboutpage'),setp=$('#settingspage'),faqp=$('#faqpage'),cnp=$('#connectpage'),colp=$('#collectionpage'),spp=$('#supportpage');let readerIt=null,aboutIt=null;
function lock(on){document.body.classList.toggle('locked',on)}
function closeOv(){[reader,aboutp,setp,faqp,cnp,colp,spp].forEach(o=>{o.classList.remove('open');o.setAttribute('aria-hidden','true')});lock(false)}
function openArticle(slug){const a=arts.find(x=>x.slug===slug);if(!a){closeOv();return}
  $('#rKick').innerHTML=`<b>${a.tag}</b> · ${a.date}`;$('#rTitle').innerHTML=a.title;$('#rBody').innerHTML=a.body.map(p=>`<p>${p}</p>`).join('');$('#rMeta').textContent='/'+a.slug;
  reader.classList.add('open');reader.setAttribute('aria-hidden','false');reader.scrollTop=0;lock(true);
  if(!readerIt)readerIt=SC.mount($('#rCv'),a.art,{fs:11});readerIt.fn=a.art;setTimeout(()=>{SC.resizeAll();readerIt.vis=true},60)}
function openAbout(){reader.classList.remove('open');aboutp.classList.add('open');aboutp.setAttribute('aria-hidden','false');aboutp.scrollTop=0;lock(true);
  if(C.about.image){const im=new Image();im.src=C.about.image;im.alt='';im.id='aCv';im.className='aimg';$('#aCv').replaceWith(im)}else if(!aboutIt)aboutIt=SC.mount($('#aCv'),SC.art.emblem,{fs:11});setTimeout(()=>{SC.resizeAll();if(aboutIt)aboutIt.vis=true},60)}
function openSettings(){spp.classList.remove('open');reader.classList.remove('open');aboutp.classList.remove('open');faqp.classList.remove('open');cnp.classList.remove('open');colp.classList.remove('open');setp.classList.add('open');setp.setAttribute('aria-hidden','false');setp.scrollTop=0;lock(true);if(SC.settingsSync)SC.settingsSync()}
function openConnect(){spp.classList.remove('open');colp.classList.remove('open');reader.classList.remove('open');aboutp.classList.remove('open');setp.classList.remove('open');faqp.classList.remove('open');cnp.classList.add('open');cnp.setAttribute('aria-hidden','false');cnp.scrollTop=0;lock(true)}
function openFaq(){spp.classList.remove('open');colp.classList.remove('open');cnp.classList.remove('open');reader.classList.remove('open');aboutp.classList.remove('open');setp.classList.remove('open');faqp.classList.add('open');faqp.setAttribute('aria-hidden','false');faqp.scrollTop=0;lock(true)}
function route(){const h=location.hash.slice(1);if(h==='settings'){openSettings();return}if(h==='faq'){openFaq();return}if(h==='connect'){openConnect();return}if(h==='support'){[reader,aboutp,setp,faqp,cnp,colp].forEach(o=>o.classList.remove('open'));spp.classList.add('open');spp.setAttribute('aria-hidden','false');spp.scrollTop=0;lock(true);return}{const ck=h.replace(/-demo$/,'');if(C.collections&&C.collections[ck]){[reader,aboutp,setp,faqp,cnp,spp].forEach(o=>o.classList.remove('open'));SC.openCollection(ck,h!==ck);colp.classList.add('open');colp.setAttribute('aria-hidden','false');colp.scrollTop=0;lock(true);return}}if(h.startsWith('a-')){spp.classList.remove('open');setp.classList.remove('open');faqp.classList.remove('open');cnp.classList.remove('open');colp.classList.remove('open');aboutp.classList.remove('open');openArticle(h.slice(2))}else if(h==='about'||h==='about-rewind'){spp.classList.remove('open');setp.classList.remove('open');faqp.classList.remove('open');cnp.classList.remove('open');colp.classList.remove('open');openAbout();if(h==='about-rewind')setTimeout(()=>$('#rewind').scrollIntoView({behavior:SC.reduce?'auto':'smooth',block:'start'}),350)}else if(reader.classList.contains('open')||aboutp.classList.contains('open'))closeOv()}
addEventListener('hashchange',route);
SC.closeOverlays=()=>{if(reader.classList.contains('open')||aboutp.classList.contains('open')||setp.classList.contains('open')||faqp.classList.contains('open')||cnp.classList.contains('open')||colp.classList.contains('open')||spp.classList.contains('open')){location.hash='';closeOv()}};
$('#spBack').onclick=e=>{e.preventDefault();SC.closeOverlays()};
$('#colBack').onclick=e=>{e.preventDefault();SC.closeOverlays()};
$('#cnBack').onclick=e=>{e.preventDefault();SC.closeOverlays()};
$('#fqBack').onclick=e=>{e.preventDefault();SC.closeOverlays()};
$('#sBack').onclick=e=>{e.preventDefault();SC.closeOverlays()};
$('#aBack').onclick=e=>{e.preventDefault();SC.closeOverlays()};
$('#rBack').onclick=e=>{e.preventDefault();SC.closeOverlays();$('#writing').scrollIntoView()};

/* ---------- footer links ---------- */
$('#fShell').onclick=e=>{e.preventDefault();SC.shellOpen&&SC.shellOpen()};
$('#fIntro').onclick=e=>{e.preventDefault();scrollTo(0,0);SC.runIntro()};
$('#shellBtn').onclick=()=>SC.shellOpen&&SC.shellOpen();
SC.go=id=>{if(id==='about'||id==='settings'||id==='faq'||id==='connect'||id==='support'||(C.collections&&C.collections[id.replace(/-demo$/,'')])){location.hash=id;return true}
  const el=document.getElementById(id==='home'?'top':id);if(!el)return false;SC.closeOverlays();el.scrollIntoView({behavior:SC.reduce?'auto':'smooth'});return true};

/* ---------- keyboard ---------- */
document.addEventListener('keydown',e=>{
  if(document.body.classList.contains('locked')&&!reader.classList.contains('open')&&!aboutp.classList.contains('open')&&!setp.classList.contains('open')&&!faqp.classList.contains('open')&&!cnp.classList.contains('open')&&!colp.classList.contains('open')&&!spp.classList.contains('open'))return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const typing=/INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if(e.key==='Escape'){SC.closeOverlays();SC.shellOpen&&SC.shellOpen(false);return}
  if(typing)return;
  if(e.key==='d'){SC.toggleMode()}
  else if(e.key==='`'){e.preventDefault();SC.shellOpen&&SC.shellOpen()}
});

/* ---------- scroll reveals ---------- */
(function(){if(SC.reduce)return;const sel='.sec .sh,.sec h2,.sec .intro-p,.gal,.rgrid,.rcol,.prow,.wr,.empty,.atease,.rwstrip,.els a,.plist,.wfil,.note';
  const els=$$(sel).filter(el=>!el.closest('.hero'));
  els.forEach(el=>{el.classList.add('rv');const sib=[...el.parentNode.children].indexOf(el);el.style.setProperty('--d',Math.min(sib,6)*.06+'s')});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.06});
  els.forEach(el=>io.observe(el))})();

route();

/* ---------- wordmark scramble (on load, and when the logo is hovered) ---------- */
const wm=$('#wmName'),GL='ABCDEFGHIJKLMNOPQRSTUVWXYZ01<>/_';let wmT=0;
function scramble(){if(SC.reduce)return;const target=C.site.name,t0=performance.now();cancelAnimationFrame(wmT);
  (function f(now){const k=Math.min(1,(now-t0)/650);wm.textContent=[...target].map((ch,i)=>i/target.length<k?ch:GL[(Math.random()*GL.length)|0]).join('');if(k<1)wmT=requestAnimationFrame(f);else wm.textContent=target})(t0)}
$('.logo').addEventListener('mouseenter',scramble);

(SC.fontsReady||Promise.resolve()).then(()=>{
  const seen=document.documentElement.classList.contains('noint');
  if(seen){$('#intro').classList.add('gone');document.body.classList.remove('locked');setTimeout(()=>document.body.classList.add('ready'),60)}
  else SC.runIntro();
  setTimeout(scramble,SC.reduce?0:(seen?500:200))});
setTimeout(()=>document.body.classList.add('ready'),9000);
})();
