/* ============================================================
   content/gallery.js  —  the GALLERY (the heart of the site)
   A big animated ASCII viewer plus an index of pieces.
   One object per piece. Copy a block to add one, delete a block to remove one.
   Fields:
     id      unique lowercase id
     title   name shown in the list and caption
     art     which animation to run (a name from the art library, or your own
             registered in assets/js/custom-art.js)
     tag     small category label
     note    one or two sentences shown under the viewer
   HIDDEN pieces (easter eggs) add:
     locked:true
     hint:'a nudge shown when someone clicks the locked row'
     secret:'some words'   <- typing exactly this in the shell unlocks the piece.
                              No code needed: this is how you add your own secrets.
   (Pieces unlocked by the built-in animated commands use  locked:true  + a hint only.)
   ============================================================ */
window.SC_CONTENT = window.SC_CONTENT || {};

SC_CONTENT.gallery = {
  kicker: 'Gallery',
  title:  'ASCII <em>gallery</em>.',
  intro:  'Every piece here is drawn live from text characters. Browse the collection, change the speed, or go fullscreen. A few pieces are hidden, and the shell can help you find them.',
  pieces: [
    /* astronomy */
    {id:'galaxy',      title:'Spiral galaxy',   art:'galaxy',       tag:'astronomy', note:'Logarithmic spiral arms around a bright bulge. Classifying galaxy shapes from survey images is a classic ML task.'},
    {id:'blackhole',   title:'Black hole',      art:'blackhole',    tag:'astronomy', note:'A photon ring, a Doppler-brightened accretion disk, and the far side of the disk bent over the top by gravity.'},
    {id:'pulsar',      title:'Pulsar',          art:'pulsar',       tag:'astronomy', note:'A spinning neutron star sweeps two beams past us like a lighthouse. Real ones turn hundreds of times a second; this one is slowed down.'},
    {id:'nebula',      title:'Nebula',          art:'nebula',       tag:'astronomy', note:'Domain-warped fractal noise: gas and dust drifting in a star-forming region.'},
    {id:'supernova',   title:'Supernova',       art:'supernova',    tag:'astronomy', note:'A flash, an expanding shell of filaments, and a compact remnant left behind.'},
    {id:'saturn',      title:'Ringed planet',   art:'saturn',       tag:'astronomy', note:'A shaded sphere, a tilted ring system with a gap, and a moon that passes in front of and behind the planet.'},
    {id:'spectrum',    title:'Stellar spectrum',art:'spectrum',     tag:'astronomy', note:'Dark absorption lines reveal what a star is made of. Shift them and you measure its motion: redshift.'},
    {id:'lightcurve',  title:'Transit light curve', art:'lightcurve', tag:'astronomy', note:'A planet crossing its star dims the light by a small fraction. Finding that dip in noisy data is transit detection.'},
    {id:'orbits',      title:'Orrery',          art:'orbits',       tag:'astronomy', note:'Four planets on elliptical tracks at different speeds.'},
    /* biology and medicine */
    {id:'cell',        title:'Cell',            art:'cell',         tag:'biology',   note:'A membrane, a nucleus with a nucleolus, and orbiting organelles. Segmenting cells in microscopy is a standard imaging task.'},
    {id:'mitosis',     title:'Cell division',   art:'mitosis',      tag:'biology',   note:'Chromosomes condense, line up, pull apart, and the membrane pinches in two.'},
    {id:'dna',         title:'DNA helix',       art:'dna',          tag:'biology',   note:'Two strands wound round each other, with base-pair rungs. Predicting what a variant does from sequence is a growing ML field.'},
    {id:'ecg',         title:'Heartbeat',       art:'ecg',          tag:'medicine',  note:'An ECG trace: the small P wave, the sharp QRS spike, the broad T wave.'},
    /* methods and everything else */
    {id:'net',         title:'Neural network',  art:'net',          tag:'methods',   note:'Layers of nodes joined by weights. The pulses are activations travelling forward through the network.'},
    {id:'plasma',      title:'Plasma',          art:'plasma',       tag:'generative',note:'Four sine waves added together. Very little code, very hypnotic.'},
    {id:'aurora',      title:'Aurora',          art:'aurora',       tag:'physics',   note:'Curtains of light riding the magnetic field, over a dark horizon.'},
    {id:'interference',title:'Interference',    art:'interference', tag:'physics',   note:'Two wave sources overlapping: bright where crests meet, dark where they cancel.'},
    {id:'fractal',     title:'Fractal zoom',    art:'fractal',      tag:'maths',     note:'A slow dive into the edge of the Mandelbrot set, computed per character.'},
    {id:'swirl',       title:'Night sky',       art:'swirl',        tag:'art',       note:'Flowing bands, a crescent moon, haloed stars, a cypress and a sleeping village, drawn in text.'},
    {id:'code',        title:'Pair coding',     art:'code',         tag:'code',      note:'Lines of code being typed, keyword first, caret blinking.'},

    /* ---- hidden pieces: unlocked by commands in the shell ---- */
    {id:'tunnel',  title:'Warp tunnel',     art:'tunnel',  tag:'secret', locked:true, hint:'some things only happen above the speed of light.', note:'Streaks of light peeling away from a vanishing point.'},
    {id:'genesis', title:'Genesis',         art:'genesis', tag:'secret', locked:true, hint:'what happens at the very beginning?',                note:'A point, a flash, and everything flying outward.'},
    {id:'steam',   title:'Coffee break',    art:'steam',   tag:'secret', locked:true, hint:'a programmer\'s fuel.',                              note:'Steam rising from a cup. Take five.'},
    {id:'static',  title:'Static',          art:'static',  tag:'secret', locked:true, hint:'be dramatic: delete everything.',                    note:'A television between channels.'},
    {id:'eleven',  title:'Eleven',          art:'eleven',  tag:'secret', locked:true, hint:'a number between 10 and 12.',                        note:'Two ones, side by side.'},
    {id:'jelly',   title:'Moon jelly',      art:'jelly',   tag:'secret', locked:true, hint:'something drifts by in the footer. Call it.',        note:'The footer visitor, up close.'}
    /* example of a secret YOU define with no code:
    {id:'orion', title:'Orion', art:'nebula', tag:'secret', locked:true, secret:'orion', hint:'name a famous constellation.', note:'…'},
    */
  ]
};
