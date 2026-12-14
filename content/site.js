/* ============================================================
   content/site.js — site-wide settings + the HOME page.
   ░ marks a placeholder that will be filled in later.
   ============================================================ */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.site = {
  name:    'SPACECONNECT',                     // wordmark in the header
  title:   'SPACECONNECT',                     // browser tab title
  footer:  '© 2026 SPACECONNECT',
  nav: [['Gallery','#gallery'],['Research','#research'],['Projects','#projects'],['Writing','#writing'],['About','#about'],['Elsewhere','#elsewhere']]
};

/* The opening "falling glyphs" sequence. */
SC_CONTENT.intro = {
  words:   ['SPACE','CONNECT'],
  tagline: 'research · computer science · compiled by ali'
};

/* HOME */
SC_CONTENT.hero = {
  kicker: 'SPACECONNECT · <b>Research</b>',
  title:  'A <em>computer science</em> student doing <em>research</em>.',
  lede:   'SPACECONNECT, online since 2025, is the hub for my research and everything I build. I also run the <b>Compiled by Ali</b> channel.',
  meta:   [['focus','Research'],['role','Computer science student'],['index','gallery · research · projects · writing']],
  figures: [
    {art:'galaxy', label:'Galaxy',  caption:'Fig. 1 — A spiral galaxy, drawn in text.'},
    {art:'cell',   label:'Cell',    caption:'Fig. 2 — A cell mid-division.'},
    {art:'dna',    label:'DNA',     caption:'Fig. 3 — A DNA double helix, turning.'},
    {art:'net',    label:'Network', caption:'Fig. 4 — A neural network, signals flowing through it.'}
  ]
};
