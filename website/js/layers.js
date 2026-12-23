(() => {
  const root = document.documentElement;
  const content = document.querySelector('#gameContent');
  const contact = document.querySelector('#cta');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let rail;
  try { if (frameElement?.id === 'ghFrame') rail = parent.gameRail; } catch {}
  root.classList.add('layers');
  if (rail) root.classList.add('driven');
  let end = 0, previous = -1;
  function measure() {
    previous = -1;
    end = contact.offsetTop;
    content.style.transformOrigin = '50% '+(end-content.offsetTop-innerHeight/2)+'px';
    if (rail) rail.measure();
    else draw(scrollY);
  }
  let prepared = false;
  function prepareReturn() {
    if (previous !== 1 || root.classList.contains('rewinding')) return;
    root.classList.add('return-ready');
    if (prepared) return;
    prepared = true;
    const pending = [...content.querySelectorAll('img[loading="lazy"]')];
    async function decodeNext() {
      const image = pending.pop();
      if (!image) return;
      image.loading = 'eager';
      try { await image.decode(); } catch {   }
      if (pending.length) setTimeout(decodeNext, 32);
    }
    decodeNext();
  }
  function draw(y) {
    if (rail && scrollY !== y) scrollTo({top:y,behavior:'instant'});
    const p = reduced.matches ? 0 : Math.max(0,Math.min(1,1+(y-end)/innerHeight));
    if (p===previous) return;
    previous=p;
    if (rail && p === 1) {
      if (window.requestIdleCallback) requestIdleCallback(prepareReturn, {timeout:450});
      else setTimeout(prepareReturn, 80);
    } else root.classList.remove('return-ready');
    const moving = p>0 && p<1;
    content.style.transform = moving ? 'translateY('+p*innerHeight+'px) scale('+(1-.085*p)+')' : '';
    content.style.opacity = p===1 ? 0 : 1-.58*p;
    contact.style.transform = moving ? 'perspective(1600px) rotateX('+(-10*(1-p))+'deg)' : '';
  }
  function glide(sign, done) {
    if (!contact.animate || reduced.matches) return null;
    const h = innerHeight, shift = scrollY - end + h;
    const down = sign > 0;
    const timing = {duration: 540, easing:'cubic-bezier(.35,0,.25,1)', fill:'both'};
    const move = y => 'translate3d(0,' + y + 'px,0)';
    const front = [
      {transform:move(shift)+' perspective(1600px) rotateX(-10deg)'},
      {transform:move(shift-h)+' perspective(1600px) rotateX(0deg)'}
    ];
    const back = [
      {transform:move(shift)+' scale(1)',opacity:1},
      {transform:move(shift)+' scale(.915)',opacity:.42}
    ];
    root.classList.add('contact-glide');
    window.dispatchEvent(new Event('receiver-return'));
    const slide = contact.animate(down ? front : front.reverse(), timing);
    const base = content.animate(down ? back : back.reverse(), timing);
    slide.onfinish = done;
    return {
      reverse() { slide.reverse(); base.reverse(); },
      progress() {
        const t = slide.effect.getComputedTiming().progress ?? 0;
        return down ? t : 1-t;
      },
      clear() {
        slide.onfinish = null;
        slide.cancel(); base.cancel();
        root.classList.remove('contact-glide');
        window.dispatchEvent(new Event('rewind-end'));
      }
    };
  }
  if (rail) {
    rail.connect({range:()=>Math.max(0,root.scrollHeight-innerHeight),contact:()=>end,draw,glide});
    addEventListener('wheel',rail.wheel,{passive:false});
    for(const type of ['touchstart','pointerdown','keydown']) addEventListener(type,rail.cancel,{passive:true});
    addEventListener('keydown', e=>{
      if(e.defaultPrevented || e.target.closest('button,input,select,textarea,[contenteditable],.zoom'))return;
      const dy = {PageDown:innerHeight,PageUp:-innerHeight,ArrowUp:-60,ArrowDown:60,
        Home:-1e7,End:1e7,' ':innerHeight*(e.shiftKey?-1:1)}[e.key];
      if(typeof dy==='number'){e.preventDefault();parent.scrollBy({top:dy,behavior:'instant'});}
    });
  } else {
    createPageTurns(()=>({game:-Infinity,contact:end,height:innerHeight})).glide = glide;
    addEventListener('scroll',()=>draw(scrollY),{passive:true});
  }
  const observer = new ResizeObserver(measure);
  [content,contact,document.body].forEach(el=>observer.observe(el));
  addEventListener('resize',measure);
  reduced.addEventListener('change',measure);
  measure();
})();
