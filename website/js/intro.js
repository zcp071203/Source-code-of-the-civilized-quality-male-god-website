(function () {
  'use strict';

  var root = document.getElementById('intro');
  if (!root) return;

  var html = document.documentElement;
  if (html.classList.contains('intro-skip') ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    root.remove();
    return;
  }

  document.addEventListener('intro:timeout', close, {once:true});
  var fast = html.classList.contains('intro-fast');
  var canvas = document.getElementById('introField');
  var titleEl = document.getElementById('introTitle');
  var subEl = document.getElementById('introSub');
  var skipEl = document.getElementById('introSkip');
  var kickerEl = document.getElementById('introKicker');

  var started = window.introStartedAt ?? performance.now();
  var kicker = (kickerEl && window.ghostType) ? window.ghostType(kickerEl, {
    text: '// SYSTEM',
    completions: [' BOOT · STIEI'],
    typeSpeed: 17,
    thinkDelay: 45,
    streamSpeed: 18,
    acceptDelay: 70,
    multiStep: false,
    ghostOpacity: 0.35,
    caret: true,
    loop: false
  }) : null;

  var T = fast
    ? { cipher: 55, glyph: 340, out: 1020 }
    : { cipher: 100, glyph: 490, out: 1320 };

  var field = window.circuitFlash ? window.circuitFlash(canvas, {
    colors: ['#4EE1C1', '#A3E635'],
    backgroundColor: '#0A0A0A',
    cellSize: window.innerWidth < 700 ? 7 : 9,
    cellAspect: 1.33,
    points: 26,
    labels: 5,
    rays: 1,
    regions: true,
    status: true,
    grid: 1,
    glow: 1,
    speed: 1.1,
    seed: 3,
    interactive: false,
    intro: true
  }) : null;

  var title = window.cipherReveal ? window.cipherReveal(titleEl, {
    text: titleEl.textContent,
    duration: fast ? 0.42 : 0.55,
    scramble: 0.21,
    rate: 17,
    order: 'left',
    scrambleOpacity: 0.4,
    align: 'center'
  }) : null;

  var sub = window.glyphLottery ? window.glyphLottery(subEl, {
    text: 'CAMPUS TECH HUB',
    duration: fast ? 0.15 : 0.18,
    stagger: fast ? 0.012 : 0.016,
    spinSpeed: 24,
    bounce: 0.45,
    blur: 0.6,
    fade: 0.7,
    flash: 0.55,
    direction: 'left',
    accent: '#4EE1C1',
    align: 'center'
  }) : null;

  var prevOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  root.classList.add('on');

  var timers = [];
  var closed = false;

  function after(ms, fn) { timers.push(setTimeout(fn, Math.max(0, started + ms - performance.now()))); }

  function close() {
    if (closed) return;
    closed = true;
    timers.forEach(clearTimeout);

    document.removeEventListener('keydown', onKeyDown);
    skipEl?.removeEventListener('click', close);

    clearTimeout(window.introTimeout);
    document.removeEventListener('intro:timeout', close);
    if (document.activeElement === skipEl) document.querySelector('.brand-logo')?.focus({preventScroll:true});
    html.classList.add('intro-reveal');
    requestAnimationFrame(function () { html.classList.remove('intro-pending'); });

    root.classList.add('out');
    html.style.overflow = prevOverflow;

    try { document.dispatchEvent(new CustomEvent('intro:done')); } catch (e) {}

    setTimeout(function () {
      if (field) field.destroy();
      if (kicker) kicker.destroy();
      if (title) title.destroy();
      if (sub) sub.destroy();
      if (root.parentNode) root.parentNode.removeChild(root);
      html.classList.remove('intro-reveal');
    }, Math.max(0, Math.min(370, started + 1850 - performance.now())));
  }

  if (field) field.start();
  if (kicker) kicker.start();

  after(T.cipher, function () { if (title) title.start(); });
  after(T.glyph, function () { if (sub) sub.spin(); });
  after(T.out, close);

  if (skipEl) {
    skipEl.addEventListener('click', close);
    skipEl.style.pointerEvents = 'auto';
  }
  function onKeyDown(e) {
    if (e.key === 'Escape') close();
  }
  document.addEventListener('keydown', onKeyDown);
})();
