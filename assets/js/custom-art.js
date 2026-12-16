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
  SC.art.emblem = c => {
    const S=1.18, X=c.x/S*16+16, Y=c.y/S*16+16;      // logo space: 32 x 32
    const dx=X-16, dy=Y-16, r=Math.hypot(dx,dy);
    const ang=Math.abs(Math.atan2(dy,dx));            // 0 = pointing right
    let d=0;
    // the C ring, open on the right
    if(ang>.55){ const e=Math.abs(r-10.5); if(e<1.1) d=1; else if(e<1.9) d=.28; }
    // serifs at the ends of the C
    for(const sy of [10.5,21.5]){ if(X>24.4&&X<29.6&&Math.abs(Y-sy)<1.1) d=1; }
    // the blinking cursor in the middle (accent)
    if(X>13.5&&X<18.5&&Y>12.5&&Y<20.5){ if(Math.floor(c.t*1.4)%2===0){c.acc=true;return 1} }
    // the satellite, orbiting on the ring, with a short fading tail
    for(let k=0;k<3;k++){
      const a=c.t*.8-k*.28, ox=16+Math.cos(a)*10.5, oy=16+Math.sin(a)*10.5, q=Math.hypot(X-ox,Y-oy);
      if(q<2.6-k*.5){c.acc=true;return 1-k*.3}
    }
    return d;
  };
})();
