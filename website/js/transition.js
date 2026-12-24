(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (window !== top || reduced.matches) return;
  const key = 'site:curtain';
  const reset = () => root.classList.remove('veil-in','veil-out','veil-hold');
  let timer, navigating = false;
  function reveal() {
    clearTimeout(timer);
    navigating = false;
    reset();
    if (reduced.matches) return;
    root.classList.add('veil-out');
    timer = setTimeout(reset,530);
  }
  let arriving = false;
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
    arriving = saved && saved.path === location.pathname && Date.now()-saved.time<8000;
  } catch {}
  if (arriving || (performance.getEntriesByType('navigation')[0]?.type==='back_forward' && !location.search.includes('tour=1'))) {
    root.classList.add('veil-hold');
    document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(reveal),{once:true});
    timer=setTimeout(reveal,2400);
  }
  addEventListener('pageshow',e=>{if(e.persisted)reveal()});
  addEventListener('pagehide',()=>{clearTimeout(timer);reset();navigating=false});
  addEventListener('click',e=>{
    if(e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced.matches)return;
    const a=e.target.closest?.('a[href]');
    if(!a || a.hasAttribute('download') || a.hasAttribute('data-flip') ||
       (a.target && !['_top','_self'].includes(a.target)))return;
    const next=new URL(a.href,location.href);
    if(next.origin!==location.origin || next.pathname===location.pathname ||
       !/\/(?:(?:index|campus|feedback|online|game|music|join)(?:\.html)?)?$/.test(next.pathname))return;
    e.preventDefault();
    if(navigating)return;
    navigating=true;
    clearTimeout(timer);
    reset();
    root.classList.add('veil-in');
    timer=setTimeout(()=>{
      try { sessionStorage.setItem(key,JSON.stringify({path:next.pathname,time:Date.now()})); } catch {}
      location.assign(next.href);
      timer=setTimeout(reveal,4500);
    },390);
  });
})();

(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.IntersectionObserver || !Element.prototype.animate) return;
  const active = new Map();
  const selectors = [
    '.entries > .entry', '.tags > h2', '.page .service-row', '.page .term', '#scrollHint', '.page .foot-info',
    '.hero-in > :is(.badge,h1,.sub)', '.hero-in .stat', '.genre-dock',
    'body:has(#cta) .foot', '#gameWelcome', '#gameContact', '#call-title h2 > a',
    '.call-art :is(.float-mail,.float-chat,.float-plane)', '.call-hint',
    '.call-codes button', '#cta .socials',
    'header.hero:not(:has(.hero-in)) > :is(.hero-top,.badge,h1,p,.cta-row,.trust,.flow-stat,.haggle)',
    '.sec-head > h2', '.sec-head > em', '.sec-head > .sec-note',
    '#steamDeck', '.lib-col', '.dw-stage', '.who-line', '.ids > .id', '.svc > .sv', '.more.rv', '.cards > .card', '.modes > .mode', '.steps > .step',
    '.menu > .grp', '.order > :is(h2,p,.qr-row,.wxid,.alt)',
    '.talk > :is(.kicker,h1,.talk-line)', '.ct-grid > .ct', '.partnership .row'
  ].join(',');
  let observer;
  function start() {
    observer?.disconnect();
    for (const animation of active.values()) animation.cancel();
    active.clear();
    document.documentElement.classList.toggle('sequence', !motion.matches);
    if (motion.matches) return;
    const seen = new WeakSet();
    observer = new IntersectionObserver((batch, source) => {
      if (motion.matches || source !== observer) return;

      const ranks = new Map();
      const rewinding = document.documentElement.classList.contains('rewinding') ||
        document.querySelector('#gameHub.receiver-return');
      const compact = innerWidth < 700;
      for (const {target: el, isIntersecting, boundingClientRect: rect} of batch) {
        if (!isIntersecting) {
          if (!active.has(el) || rect.bottom < -40 || rect.top > innerHeight + 40) seen.delete(el);
          continue;
        }
        if (seen.has(el) || !rect.height || el.matches(':focus-within')) continue;
        seen.add(el);
        if (document.getElementById('ghFrame') || window.frameElement?.id === 'ghFrame') source.unobserve(el);

        if (rewinding) continue;
        const row = el.parentElement;
        let i = ranks.get(row) || 0;
        ranks.set(row, i + 1);
        const card = el.matches('.entry,.card,.mode,.step,.id,.sv,.lib-col,.ct,.call-codes button,#steamDeck,.dw-stage');
        if (card || el.matches('.service-row,.stat,.talk-line')) {
          const peers = Array.from(row.children).filter(node => node.classList.contains(el.classList[0]));
          if (peers.length > 1) i = peers.indexOf(el) % 4;
        }
        const title = el.matches('h1,h2,.kicker,.hero-in .badge,#gameWelcome');
        const art = el.closest('.call-art');
        let delay = Math.min(i, 4) * 80;
        if (card) delay = (el.matches('.entry') ? 35 : 175) + Math.min(i, 3) * 105;
        else if (title) delay = el.matches('h1') && i ? 75 : 0;
        else if (el.matches('.sub,.sec-note,.sec-head > em,.who-line,#gameContact')) delay = 140;
        else if (el.matches('.service-row,.stat,.talk-line')) delay = 165 + Math.min(i,3)*85;
        else if (el.matches('#call-title a')) delay = 110;
        else if (art) delay = 215 + Math.min(i,2)*95;
        if (compact) delay *= .72;
        if (document.documentElement.matches('.veil-hold,.veil-out')) delay += 140;
        const dy = compact ? 16 : title ? 34 : 24;
        const from = { opacity:0, translate:'0 ' + dy + 'px' };
        const to = { opacity:1, translate:'0 0' };

        if (card && rect.height > 64 && rect.height < innerHeight * 1.25) {
          from.clipPath = 'inset(49% 0% 49% 0%)';
          to.clipPath = 'inset(-5% -5% -5% -5%)';
        }
        active.get(el)?.cancel();
        const anim = el.animate([from,to], {
          duration: (compact ? .85 : 1) * (card ? 540 : title ? 475 : 430),
          delay, easing:'cubic-bezier(.22,.74,.23,1)', fill:'backwards'
        });
        active.set(el, anim);
        anim.onfinish = anim.oncancel = () => {
          if (active.get(el) === anim) active.delete(el);
        };
      }
    }, {threshold:0});
    document.querySelectorAll(selectors).forEach(el => observer.observe(el));
  }
  document.addEventListener('DOMContentLoaded', () => {
    if (document.documentElement.classList.contains('intro-pending')) {
      document.addEventListener('intro:done', start, {once:true});
      setTimeout(() => { if (!observer) start(); }, 6200);
    } else start();
    motion.addEventListener('change', start);
    addEventListener('pageshow', e => { if (e.persisted) start(); });
    document.addEventListener('focusin', e => {
      for (const [el, anim] of active) if (el.contains(e.target)) anim.finish();
    });
  }, {once:true});
})();

(() => {
  if (!Element.prototype.animate) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const controls = [
    'a[href]', 'button', 'summary', 'label[for]', 'input:not([type=text])',
    '[role=button]', '[role=tab]', '[role=link]', '[data-zoom]', '[data-panel]',
    '.item.office', '.item.pack', '.join-card', '[onclick]'
  ].join(',');
  const pulses = new WeakMap();
  document.addEventListener('click', event => {
    if (reduced.matches || event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    let el = event.target.closest?.(controls);
    if (!el && event.target instanceof Element && getComputedStyle(event.target).cursor === 'pointer') {
      el = event.target;
      while (el.parentElement && getComputedStyle(el.parentElement).cursor === 'pointer') el = el.parentElement;
    }
    if (!el || el.closest('[data-zoom],.zoom') || el.matches(':disabled,[aria-disabled=true],body,html,iframe') || el.closest('[inert]')) return;
    pulses.get(el)?.cancel();
    const opacity = Number(getComputedStyle(el).opacity);
    const pulse = el.animate([
      {scale: '.985', opacity: opacity * .91}, {scale: '1', opacity}
    ], {id:'site-click', duration:145, easing:'ease-out'});
    pulses.set(el,pulse);
  }, true);
})();

window.photoViewer = function (layer, afterClose) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let source, photo, closing = false, generation = 0, running = [];
  function stop() {
    for (const a of running) { a.onfinish = null; a.cancel(); }
    running = [];
  }
  function finish() {
    stop();
    layer.classList.remove('open');
    layer.style.opacity = '';
    document.body.style.overflow = '';
    closing = false;
    afterClose?.();
  }
  function move(out) {
    const a = source?.getBoundingClientRect(), b = photo.getBoundingClientRect();
    const duration = out ? 285 : 420;
    const easing = out ? 'cubic-bezier(.42,0,.35,1)' : 'cubic-bezier(.32,.14,.22,1)';
    const play = (el,frames) => {
      const animation = el.animate(out ? frames.reverse() : frames, {duration,easing,fill:'both'});
      running.push(animation);
      return animation;
    };
    const shade = play(layer,[{opacity:0},{opacity:1}]);
    if (a?.width && a.height && a.top < innerHeight && a.bottom > 0 &&
        b.width && b.height && b.bottom > 0 && layer.scrollTop < 12) {
      const scale = Math.max(a.width/b.width, a.height/b.height);
      const dx = a.left + a.width/2 - b.left - b.width/2;
      const dy = a.top + a.height/2 - b.top - b.height/2;
      const cropX = Math.max(0,(b.width-a.width/scale)/2);
      const cropY = Math.max(0,(b.height-a.height/scale)/2);
      play(photo,[
        {transform:'translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')',
         clipPath:'inset('+cropY+'px '+cropX+'px round '+12/scale+'px)'},
        {transform:'translate3d(0,0,0) scale(1)',clipPath:'inset(0px 0px round 10px)'}
      ]);
    } else {
      play(photo,[{transform:'translateY(18px) scale(.94)'},{transform:'none'}]);
    }
    for (const el of layer.querySelectorAll('.zoom-bar,.zt,.zoom-fig figcaption,.zoom-body img:not(:first-child),.zoom-fig ~ .zoom-fig')) {
      if (el !== photo && !el.contains(photo)) play(el,[{opacity:0,translate:'0 -8px'},{opacity:1,translate:'0 0'}]);
    }
    shade.onfinish = out ? finish : stop;
  }
  function open(origin) {
    const id = ++generation;
    stop();
    closing = false;
    source = origin;
    photo = layer.querySelector('img');
    layer.classList.add('open');
    layer.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    layer.style.opacity = '';
    if (!photo || reduce.matches || !layer.animate) return;
    layer.style.opacity = '0';
    function start() {
      if (id !== generation) return;
      layer.style.opacity = '';
      move(false);
    }
    if (photo.complete && photo.naturalWidth) start();
    else Promise.race([photo.decode().catch(()=>{}),new Promise(r=>setTimeout(r,160))]).then(start);
  }
  function close() {
    if (closing || !layer.classList.contains('open')) return;
    closing = true;
    ++generation;
    if (!photo || reduce.matches || !layer.animate || layer.style.opacity === '0') return finish();
    if (running.length) {
      running[0].onfinish = finish;
      for (const a of running) { a.playbackRate = -1.4; a.play(); }
    } else move(true);
  }
  return {open,close};
};
