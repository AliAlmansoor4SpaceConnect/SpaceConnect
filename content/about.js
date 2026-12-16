/* content/about.js — the ABOUT page */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.about = {
  kicker: 'About',
  label:  '',
  paragraphs: [
    'I\'m Ali, a computer science student who does research and builds things. <b>SPACECONNECT</b>, online since 2025, is where it all lives: my research, my projects, my writing and a few experiments.',
    'I also run the <b>Compiled by Ali</b> channel. This site is still growing, so stay tuned for more updates.'
  ],
  image: '',   // later: path to a profile picture, e.g. 'assets/img/me.jpg' (replaces the ASCII logo)
  timeline: [
    ['Pre 2020','Was part of my school\'s English morning broadcast.'],
    ['2024','Joined the Chemistry Olympiad (unsuccessfully), won two chemistry research competitions, and presented multiple scientific lectures.'],
    ['2025','SPACECONNECT goes online.'],
    ['Now','Reinventing and connecting all my past, isolated projects and work into one structure.']
  ],
  /* yearly rewind: a short PDF magazine of each year's milestones. Add one line per issue:
     {year:'2025', title:'Rewind 2025', href:'assets/rewind/2025.pdf'}  */
  rewind: {
    title: 'Yearly rewind',
    text:  'Every year I publish a short PDF magazine that looks back at the milestones of that year.',
    issues: []
  },
  facts: [['Role','Computer science student'],['Field','Computer science'],['Founder','Compiled by Ali (channel)'],['Site since','2025']],
  support: {
    show: true,
    text: 'Still working on it.'
  }
};
