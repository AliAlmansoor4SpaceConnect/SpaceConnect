/* icons.js — small static ASCII icons for the Connect page (generic symbols, not brand logos).
   ASCII only inside the frame so every font lines up. */
(function(){
const F=(a,b,c)=>['.---------.','|'+a+'|','|'+b+'|','|'+c+'|',"'---------'"].join('\n');
window.SC.icons={
 video: F('   |\\    ','   | >   ','   |/    '),
 mail:  F('\\       /',' \\_   _/ ','  /\\_/\\  '),
 code:  F('      /  ','  <  /  >','  /      '),
 chat:  F(' .-----. ',' | ... | ',' \'-. .-\' '),
 globe: F('  .---.  ','-(  +  )-','  \'---\'  '),
 at:    F('  .---.  ','  ( @ )  ','  \'---\'  '),
 link:  F('  ,-. ,-.','  (_)=(_)','  `-\' `-\''),
 pen:   F('     /#/ ','   /#/   ','  <_/___ '),
 music: F('   |\\___ ','   |  |  ','  (_)(_) '),
 camera:F('  _[ ]_  ',' | (o) | ',' |_____| '),
 feed:  F(' ======= ',' =====   ',' ======  '),
 paper: F(' ======= ',' = === = ',' ======  ')
};
})();
