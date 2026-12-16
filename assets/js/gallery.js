/* ============================================================
   gallery.js — the gallery viewer + index + unlock system.
   Data comes from content/gallery.js. You normally never edit this.
   Public API (used by the shell and egg files):
     SC.gallery.unlock(id)   SC.gallery.reveal(id)   SC.gallery.add(piece)
     SC.gallery.trySecret(text)   SC.gallery.reset()
   ============================================================ */
(function(){
'use strict';
const SC=window.SC,{$,$$,clamp,sstep,hash}=SC,G=SC_CONTENT.gallery,P=G.pieces,KEY='sc.unlocked';
let un=new Set();try{JSON.parse(localStorage.getItem(KEY)||'[]').forEach(x=>un.add(x))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify([...un]))}catch(e){}};
const isOpen=p=>!p.locked||un.has(p.id);
const S={a:0,n:0,b:0,t0:0,dur:1400},list=$('#gList'),view=$('#gView'),artOf=i=>SC.art[P[i].art]||SC.art.plasma;
const pad=n=>String(n+1).padStart(2,'0');

function render(){
  const total=P.length,o=P.filter(isOpen).length;
  $('#gCount').textContent=(SC.lang==='ar'?`${o} من ${total} قطعة`+(total>o?` · ${total-o} مخفية`:''):`${o} of ${total} pieces`+(total>o?` · ${total-o} hidden`:''));
  list.innerHTML=P.map((p,i)=>{const open=isOpen(p);return `<button class="gi${i===S.n?' on':''}${open?'':' lock'}" data-i="${i}" data-id="${p.id}"><span class="no">${pad(i)}</span><span>${open?p.title:'░░░░░░░░░ '+SC.t('locked')}</span><span class="tg">${open?p.tag:'?'}</span></button>`}).join('');
  $$('.gi',list).forEach(b=>b.onclick=()=>select(+b.dataset.i));
}
function info(){const p=P[S.n];$('#gWin').textContent='gallery / '+p.id+'.asc';$('#gTitle').textContent=`${SC.t('Fig.')} ${pad(S.n)} — ${p.title}`;$('#gTag').textContent=p.tag;
  $('#gNote').innerHTML=p.note||''}
function select(i){const p=P[i];if(!p)return;
  if(!isOpen(p)){SC.toast(SC.t('locked · hint: ')+(p.hint||SC.t('keep exploring the shell')));const b=$(`.gi[data-i="${i}"]`,list);if(b){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}return}
  if(S.a!==S.n)S.a=S.n;if(i===S.n&&S.b===0&&S.started){return}S.started=true;
  S.n=i;S.b=0;S.t0=performance.now();info();$$('.gi',list).forEach((b,k)=>b.classList.toggle('on',k===i));
  const on=$('.gi.on',list);if(on&&list.scrollHeight>list.clientHeight){const t=on.offsetTop-list.clientHeight/2+on.offsetHeight/2;list.scrollTo({top:t,behavior:SC.reduce?'auto':'smooth'})}}
function step(dir){let i=S.n;for(let k=0;k<P.length;k++){i=(i+dir+P.length)%P.length;if(isOpen(P[i])){select(i);return}}}
function shuffle(){const o=P.map((p,i)=>i).filter(i=>isOpen(P[i])&&i!==S.n);if(o.length)select(o[(Math.random()*o.length)|0])}

const it=SC.mount($('#gCv'),c=>{const A=artOf(S.a);if(S.a===S.n)return A(c);
  const B=artOf(S.n),a=A(c),b=B(c),w=sstep(0,1,S.b*1.5-hash(c.i+5,c.j+3)*.5),sc=Math.sin(S.b*Math.PI)*(hash(c.i,c.j+((c.t*8)|0))>.82?.35:0);return a*(1-w)+b*w+sc},
  {fs:innerWidth<640?10:12,lens:true,frame(){const now=performance.now();if(S.a!==S.n){S.b=clamp((now-S.t0)/S.dur,0,1);if(S.b>=1){S.a=S.n;S.b=0}}}});
SC.galleryIt=it;

/* controls */
$('#gPrev').onclick=()=>step(-1);$('#gNext').onclick=()=>step(1);$('#gShuf').onclick=shuffle;
$('#gSpeed').oninput=e=>{it.speed=+e.target.value;$('#gSpeedV').textContent=(+e.target.value).toFixed(2).replace(/0$/,'')+'×'};
$('#gFull').onclick=()=>{try{if(document.fullscreenElement)document.exitFullscreen();else view.requestFullscreen()}catch(e){SC.toast(SC.t('fullscreen not available here'))}};
view.addEventListener('keydown',e=>{const rtl=SC.lang==='ar'?-1:1;if(e.key==='ArrowRight'){step(rtl);e.preventDefault();e.stopPropagation()}else if(e.key==='ArrowLeft'){step(-rtl);e.preventDefault();e.stopPropagation()}});

/* unlock system */
SC.gallery={pieces:P,
  add(p){P.push(p);render()},
  has:id=>{const p=P.find(x=>x.id===id);return !!p&&isOpen(p)},
  hiddenTotal:()=>P.filter(p=>p.locked).length,
  hiddenFound:()=>P.filter(p=>p.locked&&un.has(p.id)).length,
  unlock(id){const p=P.find(x=>x.id===id);if(!p||isOpen(p))return false;un.add(id);save();render();
    const b=$(`.gi[data-id="${id}"]`,list);if(b)b.classList.add('new');SC.toast(SC.t('unlocked: ')+p.title+SC.t(' · see the gallery'));return true},
  reveal(id){const i=P.findIndex(p=>p.id===id);if(i<0)return;SC.go('gallery');setTimeout(()=>select(i),500)},
  trySecret(text){const p=P.find(x=>x.secret&&x.secret.toLowerCase()===text);if(!p)return null;
    if(isOpen(p))return 'already';SC.gallery.unlock(p.id);setTimeout(()=>SC.gallery.reveal(p.id),600);return p},
  reset(){un=new Set();save();render()}};

render();info();
S.started=true;
/* fullscreen layout hook */
document.addEventListener('fullscreenchange',()=>{it.fs=it.fs0*(document.fullscreenElement===view?1.45:1);setTimeout(SC.resizeAll,60);setTimeout(SC.resizeAll,300)});
})();
