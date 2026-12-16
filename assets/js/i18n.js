/* ============================================================
   i18n.js — language support (English default, Arabic option).
   Arabic text lives in content/ar.js. Loaded after content/*.js, before the engine.
   - SC_AR.content : same shape as SC_CONTENT, only the translated fields (merged over the English).
   - SC_AR.ui      : "English text" -> "Arabic text" for buttons/labels. SC.t('English') looks it up.
   The language is saved in localStorage 'sc.lang' ('ar' or absent = English).
   ============================================================ */
(function(){
'use strict';
const SC=window.SC=window.SC||{};
let lang='en';try{if(localStorage.getItem('sc.lang')==='ar'&&window.SC_AR)lang='ar'}catch(e){}
SC.lang=lang;
const UI=(window.SC_AR&&SC_AR.ui)||{};
SC.t=s=>lang==='ar'&&UI[s]!=null?UI[s]:s;
SC.setLang=l=>{try{l==='ar'?localStorage.setItem('sc.lang','ar'):localStorage.removeItem('sc.lang')}catch(e){}location.reload()};
if(lang!=='ar')return;

const root=document.documentElement;root.lang='ar';root.dir='rtl';

/* merge Arabic content over English: objects merge by key, arrays by index */
const isO=v=>v&&typeof v==='object'&&!Array.isArray(v);
function merge(b,a){
  if(Array.isArray(b)&&Array.isArray(a)){a.forEach((x,i)=>{if(x==null)return;b[i]=(isO(b[i])&&isO(x))?merge(b[i],x):x});return b}
  if(isO(b)&&isO(a)){for(const k in a){b[k]=(isO(b[k])||Array.isArray(b[k]))&&(isO(a[k])||Array.isArray(a[k]))?merge(b[k],a[k]):a[k]}return b}
  return a}
merge(window.SC_CONTENT,SC_AR.content||{});
document.title=(SC_CONTENT.site&&SC_CONTENT.site.title)||document.title;

/* translate the static page text (before the app renders) */
function walk(){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{const raw=n.nodeValue,k=raw.trim();if(k&&UI[k]!=null)n.nodeValue=raw.replace(k,UI[k])});
  document.querySelectorAll('[aria-label],[title],[data-folio],[placeholder]').forEach(el=>['aria-label','title','data-folio','placeholder'].forEach(a=>{const v=el.getAttribute(a);if(v&&UI[v]!=null)el.setAttribute(a,UI[v])}));
  document.querySelectorAll('[data-th]').forEach(el=>{const k=el.innerHTML.trim();if(UI[k]!=null)el.innerHTML=UI[k]})}
walk();
})();
