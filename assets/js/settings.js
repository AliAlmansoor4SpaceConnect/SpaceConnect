/* ============================================================
   settings.js — the Settings page (same options as the shell, as a simple UI).
   Everything is saved in this browser (localStorage, keys 'sc.*').
   ============================================================ */
(function(){
'use strict';
const SC=window.SC,{$,$$}=SC,root=document.documentElement;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};

/* accent colours: [id, label, dark-mode colour, light-mode colour] */
const ACC=[['amber','Amber',null,null],['green','Green','#7fc08a','#2f7d4b'],['blue','Blue','#7aa7e0','#2f5fa8'],['violet','Violet','#b392e0','#6b46b0'],['rose','Rose','#e08aa0','#b0405f']];
const SPEED=[['.5','Slow'],['1','Normal'],['1.8','Fast']];

SC.savedSpeed=()=>{const v=parseFloat(get('sc.speed'));return v>0?v:1};
function applyAcc(){
  const id=get('sc.acc')||'amber',a=ACC.find(x=>x[0]===id)||ACC[0],m=SC.mode();
  const col=m==='light'?a[3]:a[2];
  if(!col||m==='red'){root.style.removeProperty('--acc');root.style.removeProperty('--tint')}
  else{root.style.setProperty('--acc',col);root.style.setProperty('--tint','color-mix(in srgb,'+col+' '+(m==='light'?7:8)+'%,transparent)')}
  SC.readCol()}
const baseSetMode=SC.setMode;SC.setMode=m=>{baseSetMode(m);applyAcc()};
SC.FX.speed=SC.savedSpeed();applyAcc();

const T=SC.t;
const rows=[
 {t:'Language',d:'Choose the language of the whole site. The page reloads when you switch.',
  c:()=>seg('lang',[['en','English'],['ar','العربية']],SC.lang==='ar'?'ar':'en',v=>{if(v!==(SC.lang==='ar'?'ar':'en'))SC.setLang(v)},true)},
 {t:'Theme',d:'Dark is the default. Light is easier in bright rooms. Shortcut: press D.',
  c:()=>seg('mode',[['dark','Dark'],['light','Light']],SC.mode()==='light'?'light':'dark',v=>{SC.setMode(v)})},
 {t:'Accent colour',d:'The highlight colour used across the site and the ASCII art.',
  c:()=>`<div class="swatches" role="group" aria-label="${T('Accent colour')}">${ACC.map(a=>{const cur=(get('sc.acc')||'amber')===a[0];const col=a[2]?(SC.mode()==='light'?a[3]:a[2]):(SC.mode()==='light'?'#b0583a':'#d29a62');return `<button type="button" class="sw${cur?' on':''}" data-acc="${a[0]}" aria-pressed="${cur}" aria-label="${T(a[1])}" title="${T(a[1])}" style="--c:${col}"></button>`}).join('')}</div>`},
 {t:'ASCII animation speed',d:'How fast the ASCII art moves on the home page and in the gallery.',
  c:()=>seg('speed',SPEED,String(SC.savedSpeed()),v=>{set('sc.speed',v);SC.FX.speed=parseFloat(v)})},
 {t:'Reduce motion',d:'Turns off animations and transitions. Good for motion sensitivity or older devices.',
  c:()=>seg('rm',[['0','Off'],['1','On']],get('sc.rm')==='1'?'1':'0',v=>{set('sc.rm',v==='1'?'1':null);root.classList.toggle('rm',v==='1');SC.reduce=v==='1'||matchMedia('(prefers-reduced-motion:reduce)').matches})},
 {t:'Intro',d:'The intro plays once per browser. Watch it again any time.',
  c:()=>`<button type="button" class="pill" data-do="intro">${T('Play intro')}</button>`},
 {t:'Shell',d:'The drop-down terminal. Open it with the ` key.',
  c:()=>`<button type="button" class="pill" data-do="shell">${T('Open shell')}</button>`}
];
function seg(key,opts,cur,fn,raw){SC._sf=SC._sf||{};SC._sf[key]=fn;return `<div class="seg" role="group" data-seg="${key}"${raw?' dir="ltr"':''}>${opts.map(o=>`<button type="button" class="${o[0]===cur?'on':''}" aria-pressed="${o[0]===cur}" data-v="${o[0]}">${raw?o[1]:T(o[1])}</button>`).join('')}</div>`}

function render(){
  $('#srows').innerHTML=rows.map(r=>`<div class="srow"><div class="st"><b>${T(r.t)}</b><span>${T(r.d)}</span></div><div class="sc">${r.c()}</div></div>`).join('')}
SC.settingsSync=render;render();

$('#srows').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.acc){set('sc.acc',b.dataset.acc==='amber'?null:b.dataset.acc);applyAcc();render();return}
  if(b.dataset.do==='intro'){SC.closeOverlays();scrollTo(0,0);setTimeout(()=>SC.runIntro(),350);return}
  if(b.dataset.do==='shell'){SC.closeOverlays();setTimeout(()=>SC.shellOpen(true),350);return}
  const g=b.closest('[data-seg]');if(g&&b.dataset.v!=null){SC._sf[g.dataset.seg](b.dataset.v);render()}});

$('#sReset').onclick=()=>{['sc.acc','sc.speed','sc.rm','sc.mode'].forEach(k=>set(k,null));root.classList.remove('rm');SC.reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;SC.FX.speed=1;SC.setMode('dark');applyAcc();render();SC.toast(T('Settings reset'))};
})();
