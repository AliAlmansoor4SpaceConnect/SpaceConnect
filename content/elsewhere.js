/* content/elsewhere.js — the "Elsewhere" page: everything that is not a top-level page */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.elsewhere = {
  kicker: 'Elsewhere',
  label:  '',
  title:  'More to <em>explore</em>.',
  intro:  'Additional pages and resources.',
  links: ['Library','Setup & equipment','Fitness','Hobbies','Connect','FAQ','Support','Settings'].map(l=>({label:l,href:l==='Settings'?'#settings':l==='FAQ'?'#faq':l==='Connect'?'#connect':l==='Library'?'#library':l==='Setup & equipment'?'#setup':l==='Fitness'?'#fitness':l==='Hobbies'?'#hobbies':l==='Support'?'#support':''}))
};
