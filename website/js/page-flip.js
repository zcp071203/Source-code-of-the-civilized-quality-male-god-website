(function () {
  'use strict';

  var cards = [].slice.call(document.querySelectorAll('a[data-flip]'));
  if (!cards.length) return;
  var sec = document.getElementById(cards[0].getAttribute('data-flip'));
  if (!sec) return;

  var frame = sec.querySelector('.gh-frame');
  var loaded = false;

  const main = document.querySelector('main');
  const nav = document.querySelector('.nav');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let start = 0, height = 0, distance = 0, inner;
  let flight = null, lastProgress = -1;
  function paint() {
    if (flight) return;
    const offset = scrollY - start;
    const progress = Math.min(1, Math.max(0, 1 + offset / height));
    const p = reduced.matches ? 0 : progress;
    if (lastProgress !== progress) {
      lastProgress = progress;
      const moving = p > 0 && p < 1;
      frame.style.transform = moving ? 'perspective(1600px) rotateX('+(-8*(1-p))+'deg)' : '';
      main.style.transform = moving
        ? 'translate3d(0,' + p*height + 'px,0) scale(' + (1 - .065*p) + ')' : '';
      main.style.opacity = p ? 1 - .45*p : '';
      sec.style.setProperty('--edge', progress===1 ? '0px' : '20px');
    }
    inner?.draw(Math.max(0, Math.min(distance, offset)));
  }
  function measure() {
    const previousEnd = start + distance;
    const atContact = distance > 0 && Math.abs(scrollY - previousEnd) <= 1;
    const top = nav.offsetHeight;
    height = innerHeight - top;
    main.style.setProperty('--nav-height', top+'px');
    sec.style.setProperty('--header', top+'px');
    start = Math.round(sec.getBoundingClientRect().top + scrollY - top);
    main.style.transformOrigin = '50% ' + (main.offsetHeight - height/2) + 'px';
    distance = inner?.range() || 0;
    sec.style.height = height + distance + 'px';
    lastProgress = -1;
    if (!flight && atContact && previousEnd !== start + distance) {
      scrollTo({top:start+distance,behavior:'instant'});
    }
    paint();
  }
  const turns = createPageTurns(() => ({
    game: start, contact: inner ? start + inner.contact() : Infinity, height
  }));

  function finishFlight(event) {
    if (!flight) return;
    const {toGame, animations, rewind} = flight;
    const resume = rewind && event ? rewind.position() : null;
    rewind?.cleanup();
    flight = null;
    turns.sheetEnded = performance.now();
    animations.forEach(a=>a.cancel());
    sec.classList.remove('in-flight','receiver-return');
    main.style.removeProperty('transform-origin');
    measure();
    scrollTo({top:resume ?? (toGame ? start : 0), behavior:'instant'});
    paint();
    turns.smooth?.resize(); turns.smooth?.reset();

    window.dispatchEvent(new Event('sheet-settled'));
  }
  function fly(toGame, fromContact = false) {
    if (toGame) ensure();
    if (flight) {
      if (flight.rewind) return true;
      if (flight.toGame !== toGame) {
        flight.toGame = toGame;
        flight.animations.forEach(a=>a.reverse());
      }
      return true;
    }
    if (!fromContact && (toGame ? scrollY>1 : Math.abs(scrollY-start)>1)) return false;
    turns.cancel();
    if (reduced.matches || !sec.animate) {
      scrollTo({top:toGame ? start : 0,behavior:'instant'});
      paint();
      return true;
    }
    flight = {toGame,animations:[]};
    sec.classList.add('in-flight');
    if (fromContact) {
      sec.classList.add('receiver-return');
      frame.contentWindow.dispatchEvent(new Event('receiver-return'));
      main.style.opacity = '';
      main.style.transform = '';
    }
    scrollTo({top:0,behavior:'instant'});
    main.style.transformOrigin = '50% '+height/2+'px';
    const timing = {duration:560,easing:'cubic-bezier(.32,0,.18,1)',fill:'both'};
    const sheet = [{transform:'translate3d(0,100%,0) perspective(1600px) rotateX(-7deg)'},
                   {transform:'translate3d(0,0,0) perspective(1600px) rotateX(0deg)'}];
    const hero = [{transform:'scale(1)',opacity:1},{transform:'scale(.94)',opacity:.52}];
    if (fromContact) {
      rewindGame();
      return true;
    }
    const slide = sec.animate(toGame ? sheet : sheet.reverse(),timing);
    flight.animations = [slide,main.animate(toGame ? hero : hero.reverse(),timing)];
    slide.onfinish = finishFlight;
    return true;
  }

  function rewindGame() {
    const doc = frame.contentDocument;
    const content = doc.getElementById('gameContent');
    const contact = doc.getElementById('cta');
    const y = frame.contentWindow.scrollY;
    const duration = Math.min(2650, Math.max(1450, 560 + 235*y/height));
    const seam = y/(y + 1.55*height);
    const timing = {duration, fill:'both'};
    const translate = px => 'translate3d(0,' + px + 'px,0)';
    doc.documentElement.classList.add('rewinding');
    const scrollFrames = [
      {transform:translate(0), easing:'cubic-bezier(.18,0,.66,.64)'},
      {transform:translate(y), offset:seam},
      {transform:translate(y)}
    ];
    const game = content.animate(scrollFrames, timing);
    const footer = contact.animate(scrollFrames, timing);
    const slide = sec.animate([
      {transform:translate(0)},
      {transform:translate(0), offset:seam, easing:'cubic-bezier(.32,.525,.58,1)'},
      {transform:translate(height)}
    ], timing);
    flight.animations = [game,footer,slide];
    flight.rewind = {
      position() {
        const dy = new DOMMatrix(getComputedStyle(content).transform).m42;
        const shift = new DOMMatrix(getComputedStyle(sec).transform).m42;
        return Math.max(0, start + y - dy - shift*start/height);
      },
      cleanup() {
        doc.documentElement.classList.remove('rewinding');
        frame.contentWindow.dispatchEvent(new Event('rewind-end'));
      }
    };
    slide.onfinish = () => finishFlight();
  }
  function interruptRewind(event) {
    if (flight?.rewind) finishFlight(event);
  }
  addEventListener('wheel', interruptRewind, {capture:true,passive:true});
  addEventListener('touchmove', interruptRewind, {capture:true,passive:true});
  turns.sheet = fly;
  turns.busy = () => !!flight;
  turns.paint = paint;
  for (const type of ['resize','pointerdown','touchstart','keydown','pagehide','hashchange'])
    addEventListener(type,finishFlight,{capture:true,passive:true});
  window.gameRail = {
    wheel: turns.wheel,
    cancel: turns.cancel,
    connect(controller) {
      turns.glide = controller.glide;
      inner = controller;
      ready();
      document.documentElement.classList.add('rail');
      measure();
    },
    measure,
    jump(y) { turns.cancel(); scrollTo({top:start+y, behavior:'instant'}); paint(); }
  };
  addEventListener('scroll', paint, {passive:true});
  addEventListener('resize', measure);
  reduced.addEventListener('change', paint);
  const sizes = new ResizeObserver(measure);
  sizes.observe(main);
  sizes.observe(nav);
  measure();

  var GH_VER = 'rewind2';
  function ensure() {
    if (loaded || !frame) return;
    loaded = true;
    sec.classList.add('loading');
    sec.setAttribute('aria-busy', 'true');
    frame.src = 'game?v=' + GH_VER;
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      ensure();
      if (!fly(true)) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  function ready() {
    sec.classList.remove('loading');
    sec.classList.add('ready');
    sec.removeAttribute('aria-busy');
  }

  // No background download on an untouched homepage. Prime on intent or approach.
  if (frame) {
    frame.addEventListener('load', () => {
      if (loaded && frame.contentWindow.location.href !== 'about:blank') ready();
    });
    const near = () => {
      if (scrollY > 0 && start - scrollY < innerHeight * 1.6) ensure();
    };
    const intent = e => {
      if (e.type === 'wheel' && (e.ctrlKey || e.deltaY <= 0)) return;
      if (start - scrollY <= innerHeight * 1.6) ensure();
    };
    for (const el of [...cards, document.getElementById('scrollHint')]) {
      if (!el) continue;
      for (const type of ['pointerdown','focus','click'])
        el.addEventListener(type, ensure, {once:true, passive:true});
    }
    const stopListening = () => {
      if (!loaded) return;
      removeEventListener('scroll', near);
      removeEventListener('wheel', intent);
      removeEventListener('touchmove', intent);
      frame.removeEventListener('load', stopListening);
    };
    frame.addEventListener('load', stopListening);
    addEventListener('scroll',near,{passive:true});
    addEventListener('wheel',intent,{passive:true});
    addEventListener('touchmove',intent,{passive:true});
    addEventListener('hashchange', () => {if (location.hash === '#gameHub') ensure()});
    if (location.hash === '#gameHub') ensure();
    near();
  }

  function home() {
    finishFlight();

    if (inner && scrollY >= start + inner.contact() - 2) fly(false, true);
    else turns.browseHome();
  }

  window.addEventListener('message', function (e) {
    if (frame && e.source === frame.contentWindow && e.data && e.data.type === 'gh-home') home();
  });
  function showContact(){
    if(location.hash !== '#contact' || !frame)return;
    function position(){
      var doc = frame.contentDocument;
      var contact = doc && doc.getElementById('cta');
      if (!contact) return;
      frame.removeEventListener('load',position);
      history.replaceState(null,'',location.pathname+location.search);
      sec.scrollIntoView({behavior:'instant'});
      if (inner) return window.gameRail.jump(contact.offsetTop);
      frame.contentWindow.scrollTo({top:contact.getBoundingClientRect().top + frame.contentWindow.scrollY,behavior:'instant'});
    }
    sec.scrollIntoView({behavior:'instant'});
    frame.addEventListener('load',position);
    ensure();
    if(frame.contentDocument?.readyState==='complete')position();
  }
  window.addEventListener('hashchange',showContact);
  showContact();
})();
