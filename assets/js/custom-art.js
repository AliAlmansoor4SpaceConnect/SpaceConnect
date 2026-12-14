/* ============================================================
   assets/js/custom-art.js  —  YOUR OWN ASCII ART
   Register a function that returns a density 0..1 for each character cell,
   then use its name in any content file:  art: 'ripple'
   Cell info:  c.x, c.y  (centred, y from -1 to 1)  ·  c.u, c.v (0..1)
               c.i, c.j  (column,row) · c.t (seconds) · c.C, c.R (grid size)
   Special:    c.acc = true  → draw in accent colour
               c.chr = 'X'   → draw exactly this character (accent colour)
   ============================================================ */
(function(){
  const SC = window.SC;

  // Example (uncomment to try):  art: 'ripple'
  // SC.art.ripple = c => {
  //   const r = Math.hypot(c.x, c.y);
  //   return 0.5 + 0.5 * Math.sin(r * 14 - c.t * 2);
  // };
})();
