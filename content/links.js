/* content/links.js — ONE place for your contact + social links.
   The FAQ uses these now; the Connect page will use the same list later.
   In text, write {{yt-en}}, {{yt-ar}} or {{email}} and the site fills in the link. */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.links = {
  youtubeEn: { label: 'YouTube (English)', url: 'https://www.youtube.com/@CompiledbyAli' },
  youtubeAr: { label: 'YouTube (Arabic)',  url: 'https://www.youtube.com/@CompiledByAli-e9o' },
  github:      { label: 'GitHub',       url: 'https://github.com/AliAlmansoor4SpaceConnect' },
  huggingface: { label: 'Hugging Face', url: 'https://huggingface.co/AliAlmansoor4SpaceConnect' },
  /* the email is stored in two pieces so spam bots can't scrape it from the page source */
  email:     { label: 'Email', user: 'ali.almansoor.cs', host: 'gmail.com' }
};
