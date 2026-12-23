import {mountPatternWaves} from './pattern-waves.js';

const host = document.querySelector('.pw-bg');
const wall = document.querySelector('.lib-wall');
if (wall) new IntersectionObserver(([entry]) => {
  wall.classList.toggle('offscreen', !entry.isIntersecting);
}, {rootMargin:'120px'}).observe(wall);

if (host) {
  const coarse = matchMedia('(pointer:coarse)').matches;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let waves, visible=false, scrollUntil=0;
  function sync(){
    const active=visible;
    if (document.documentElement.classList.contains('rewinding')) {
      waves?.suspend(true);
      return;
    }
    if (active && main && document.querySelector('#gameHub.in-flight')) {
      window.addEventListener('sheet-settled', sync, {once:true});
      return;
    }
    if (!waves && active) {
      waves=mountPatternWaves(host,{
        preset:host.dataset.pw, color:host.dataset.color,
        opacity:Number(host.dataset.opacity)*(coarse || innerWidth < 761 ? .55 : .76),
        backgroundColor:'transparent', viewport:true,
        interactive:!coarse && !motion.matches, intro:false,
        paused:motion.matches, isScrolling:now=>now<scrollUntil
      });
    }
    waves?.suspend(!active);
  }

  const main=document.querySelector('#gameHub') ? document.querySelector('main') : null;
  if (!main) {
    addEventListener('receiver-return', () => waves?.suspend(true));
    addEventListener('rewind-end', sync);
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    sync();
  },{threshold:0,rootMargin:main ? '-76px 0px 0px' : '0px'}).observe(main || host);
  function onScroll(){
    scrollUntil=performance.now()+140;
  }
  addEventListener('scroll',onScroll,{passive:true});
  if (window !== parent) {
    try { parent.addEventListener('scroll',onScroll,{passive:true});
      addEventListener('pagehide',()=>parent.removeEventListener('scroll',onScroll),{once:true});
    } catch {}
  }
  motion.addEventListener('change',()=>{
    waves?.destroy(); waves=null;sync();
  });
}
