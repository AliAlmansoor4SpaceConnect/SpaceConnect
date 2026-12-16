/* content/faq.js — the FAQ page. Edit questions/answers here.
   Each group: {title, items:[[question, answer], ...]}  (answers may contain simple HTML like <b>, <a>) */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.faq = {
  title: 'Frequently asked <em>questions</em>.',
  intro: 'Quick answers about me and about this site.',
  groups: [
    { title: 'About me', items: [
      ['What is SPACECONNECT?',
       'SPACECONNECT is the hub for everything I do: my research, projects, writing and experiments. It has been online since 2025. <a href="#about">Read more on the About page.</a>'],
      ['What is Compiled by Ali?',
       'Compiled by Ali is the channel I run, in two versions: {{yt-en}} and {{yt-ar}}. It is part of the same body of work that lives on this site.'],
      ['What are you researching?',
       'I focus on computer science, mainly its theoretical side, together with applied AI and machine learning for science, particularly in biology and astronomy.']
    ]},
    { title: 'The site', items: [
      ['How is the site made?',
       'It is built with plain HTML, CSS and JavaScript, with no frameworks. All of the art is drawn live from text characters.'],
      ['What is the ASCII gallery?',
       'A collection of pieces drawn live from text characters. You can change the speed or view any piece in fullscreen.'],
      ['Are there hidden things on the site?',
       'A few. The shell can help you find them.'],
      ['What is the shell?',
       'A drop-down terminal. Open it with the <kbd>`</kbd> key and type <b>help</b> to see what it can do.'],
      ['Can I change how the site looks?',
       'Yes. Choose dark or light, an accent colour and the animation speed on the <a href="#settings">Settings page</a>. You can also press <kbd>D</kbd> to switch theme.'],
      ['How often is the site updated?',
       'The site gets a small update roughly every three to four months, and one large update each year.'],
      ['What is the yearly rewind?',
       'A short PDF magazine that looks back at the milestones of each year. <a href="#about-rewind">See it on the About page.</a>']
    ]},
    { title: 'Contact and support', items: [
      ['How can I contact you?',
       'The easiest way is a comment on either YouTube channel ({{yt-en}} or {{yt-ar}}). You can also email me at {{email}}.'],
      ['Can I support your work?',
       'Yes, and thank you. It is completely optional. You can find the options on the <a href="#support">Support page</a>.']
    ]}
  ]
};
