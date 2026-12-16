/* content/support.js — the SUPPORT page.
   Payments are handled by an outside payment provider (hosted payment links), so this site never sees card details.
   To open a tier: paste its payment link into `url`. Tiers with an empty `url` show "Coming soon". */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.support = {
  kicker: 'Support',
  title:  'Support my <em>work</em>.',
  intro:  'SPACECONNECT is free to read and use. If you enjoy it and want to help, you can chip in with a one-time contribution. It is completely optional.',
  currency: '$',
  tiers: [
    { amount: 5,  label: 'A small thank-you',           desc: 'A simple way to say thanks.',                 url: '' },
    { amount: 10, label: 'Helps keep things running',   desc: 'Goes toward hosting, tools and equipment.',   url: '' },
    { amount: 15, label: 'Helps fund new work',         desc: 'Goes toward new projects and research.',      url: '' }
  ],
  soon:   'Payments are not open yet.',
  secure: 'Payments are paid by Visa card and processed by a secure payment provider on its own page. This site never sees or stores your card details.',
  thanks: 'Thank you, whatever you choose. Reading, sharing and leaving a comment help just as much.'
};
