/* content/elsewhere.js — the "Elsewhere" page: everything that is not a top-level page */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.elsewhere = {
  kicker: 'Elsewhere',
  label:  'Everything else',
  title:  'The rest of the <em>orbit</em>.',
  intro:  'Quieter corners of the site: the pages that matter less often.',
  links: ['Library','Tech equipment','Workout','Sports','Documentaries','Hobbies','Food menu','Socials','GitHub','FAQ','Support','Settings'].map(l=>({label:l,href:''}))
};
