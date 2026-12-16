/* content/collections.js — list pages that share one layout: Library now; Setup & equipment,
   Fitness and Hobbies can reuse it later by adding another block below.
   Open at #<key> (for example #library). The demo items show only at #<key>-demo (delete `demo` when done).
   item: {title, sub:'author / maker', category, year, note, url:'optional link',
          rating:4.5 (0 to 5, halves allowed), thoughts:'my opinion in a sentence or two'}
   Categories are created automatically from the items; list them in `categories` to choose their order. */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.collections = {
  library: {
    kicker: 'Library',
    title:  'Books I\'ve <em>read</em>.',
    intro:  'Only books I have actually read. Each one comes with my own thoughts, notes and a rating.',
    noun: 'book', nouns: 'books',
    search: 'Search books',
    categories: ['Computer science','Mathematics','Astronomy','Biology','Other'],
    items: [],
    demo: [
      {title:'Gödel, Escher, Bach', sub:'Douglas Hofstadter', category:'Computer science', year:'2025', rating:5, thoughts:'Dense and playful. The ideas stay with you long after the last page.', note:'Strange loops, recursion and minds.'},
      {title:'Structure and Interpretation of Computer Programs', sub:'Harold Abelson, Gerald Sussman', category:'Computer science', year:'2024', rating:4.5, thoughts:'Changed how I think about abstraction.'},
      {title:'Cosmos', sub:'Carl Sagan', category:'Astronomy', year:'2025', rating:5, thoughts:'The best invitation to science I have read.', note:'Why the universe is worth wondering about.'},
      {title:'The Selfish Gene', sub:'Richard Dawkins', category:'Biology', year:'2024', rating:4},
      {title:'A Brief History of Time', sub:'Stephen Hawking', category:'Astronomy', year:'2023', rating:3.5, thoughts:'Great ideas, a few chapters were a stretch.'},
      {title:'The Double Helix', sub:'James D. Watson', category:'Biology', year:'2024'},
      {title:'Deep Learning', sub:'Ian Goodfellow, Yoshua Bengio, Aaron Courville', category:'Computer science', year:'2025'}
    ]
  },

  setup: {
    kicker: 'Setup & equipment',
    title:  'What I <em>use</em>.',
    intro:  'My PC setup, the tech and science equipment I rely on, and the preferences I have settled on.',
    glyph:  'chip',
    noun: 'item', nouns: 'items',
    categories: ['PC setup','Peripherals','Software & tools','Science equipment','Preferences'],
    items: [],
    demo: [
      {title:'Desktop workstation', sub:'Main machine', category:'PC setup', note:'Where most of the coding and training happens.'},
      {title:'Second monitor', sub:'Vertical, for documentation', category:'PC setup'},
      {title:'Mechanical keyboard', sub:'Tactile switches', category:'Peripherals'},
      {title:'Code editor', sub:'Dark theme, monospace font', category:'Software & tools', note:'Preferences: dark everywhere.'},
      {title:'Terminal setup', sub:'Shell, aliases and dotfiles', category:'Software & tools'},
      {title:'Telescope', sub:'For observing', category:'Science equipment', note:'Used for astronomy nights.'},
      {title:'Dark mode everywhere', sub:'A preference', category:'Preferences'}
    ]
  },

  fitness: {
    kicker: 'Fitness',
    title:  'Workouts and <em>recipes</em>.',
    intro:  'My workout routines, and the healthy, nutrient-dense recipes I make.',
    glyph:  'fit',
    noun: 'item', nouns: 'items',
    categories: ['Workout routines','Recipes'],
    items: [],
    /* Sports are left out for now. To add them later, add 'Sports' to categories above and items with category:'Sports'. */
    demo: [
      {title:'Push / Pull / Legs', sub:'Six days a week', category:'Workout routines', year:'2026', note:'Each session in one line: the focus, the main lifts, the rest days.'},
      {title:'Full-body strength', sub:'Three days a week', category:'Workout routines', year:'2025'},
      {title:'Morning mobility', sub:'Ten minutes', category:'Workout routines'},
      {title:'Lentil and spinach bowl', sub:'High protein, high iron', category:'Recipes', year:'2026', note:'Ingredients and steps, or a link to the full recipe.'},
      {title:'Overnight oats', sub:'Fibre and slow carbs', category:'Recipes', year:'2025'},
      {title:'Grilled salmon with vegetables', sub:'Omega-3 and protein', category:'Recipes'}
    ]
  },

  hobbies: {
    kicker: 'Hobbies',
    title:  'Outside the <em>screen</em>.',
    intro:  'What I enjoy doing when I am not coding or studying.',
    glyph:  'sky',
    noun: 'hobby', nouns: 'hobbies',
    categories: ['Astronomy'],
    items: [
      {title:'Night sky gazing', sub:'Stars and planets, through a telescope', category:'Astronomy',
       badge:'Coming soon, in the far, far future',
       note:'The plan is simple: a telescope, a clear night and a lot of looking up. The budget says not yet.'},
      {title:'Astrophotography', sub:'Photographing the night sky', category:'Astronomy',
       badge:'Coming soon, in the far, far future',
       note:'Also on the list. The budget has other plans for now, and I do not own any gear yet.'}
    ],
    demo: []
  }
};
