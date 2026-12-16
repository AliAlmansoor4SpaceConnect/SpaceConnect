/* ============================================================
   content/site.js — site-wide settings + the HOME page.
   ============================================================ */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.site = {
  name:    'SPACECONNECT',                     // wordmark in the header
  title:   'SPACECONNECT',                     // browser tab title
  footer:  '© 2026 SPACECONNECT',
  version: 'v2.1',                              // small version tag in the footer (change on each release)
  nav: [['Gallery','#gallery'],['Research','#research'],['Projects','#projects'],['Writing','#writing'],['About','#about'],['Elsewhere','#elsewhere']]
};

/* The opening "falling glyphs" sequence. */
SC_CONTENT.intro = {
  words:   ['SPACE','CONNECT'],
  tagline: 'science is my art'
};

/* HOME */
SC_CONTENT.hero = {
  kicker: 'SPACECONNECT',
  title:  'A <em>computer science</em> student doing <em>research</em>.',
  lede:   'SPACECONNECT, online since 2025, is the hub for my research and everything I build. I also run the <b>Compiled by Ali</b> channel.',
  figures: [
    {art:'galaxy', label:'Galaxy',  caption:'Fig. 1 — A spiral galaxy, drawn in text.'},
    {art:'cell',   label:'Cell',    caption:'Fig. 2 — A cell mid-division.'},
    {art:'dna',    label:'DNA',     caption:'Fig. 3 — A DNA double helix, turning.'},
    {art:'net',    label:'Network', caption:'Fig. 4 — A neural network, signals flowing through it.'}
  ]
};
