/* content/connect.js — the CONNECT page.
   Add a link = add one line inside a group. Empty groups are hidden automatically.
   item: {icon, label, sub, link:'key'}   -> uses a URL from content/links.js
         {icon, label, sub, url:'https://...'}   -> a direct URL
         {icon, label, email:true}               -> the email (with a Copy button)
         {icon, label, sub, soon:true}           -> a greyed-out "Coming soon" card (no link)
   icons: video  mail  code  chat  globe  at  link  pen  music  camera  feed  paper */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.connect = {
  title: 'Let\'s <em>connect</em>.',
  intro: 'Find me on these channels, or get in touch directly.',
  groups: [
    { title: 'Contact', items: [
      { icon:'mail',  label:'Email', email:true }
    ]},
    { title: 'Channels', items: [
      { icon:'video', label:'Compiled by Ali',            sub:'YouTube · English', link:'youtubeEn' },
      { icon:'video', label:'Compiled by Ali | بالعربي',  sub:'YouTube · Arabic',  link:'youtubeAr' }
    ]},
    { title: 'Code and research', items: [
      { icon:'code', label:'GitHub',       sub:'AliAlmansoor4SpaceConnect', link:'github' },
      { icon:'chat',  label:'Hugging Face', sub:'AliAlmansoor4SpaceConnect', link:'huggingface' },
      { icon:'globe', label:'Zooniverse',   sub:'Citizen science', soon:true },   // later: replace soon:true with url:'https://www.zooniverse.org/users/<username>'
      { icon:'paper', label:'arXiv',        sub:'Preprints',       soon:true }    // later: replace soon:true with url:'<your arXiv author page>'
    ]},
    { title: 'Social', items: [
    ]}
  ]
};
