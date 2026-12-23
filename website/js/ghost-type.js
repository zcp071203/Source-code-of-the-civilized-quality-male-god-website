(function () {
  'use strict';

  function mount(el, options) {
    if (!el) return null;

    var opt = Object.assign({
      text: '',
      completions: [],
      typeSpeed: 42,
      streamSpeed: 60,
      thinkDelay: 500,
      acceptDelay: 1100,
      holdDelay: 1500,
      ghostOpacity: 0.38,
      caret: true,
      loop: false,

      multiStep: false,
      onAccept: null,
      onDone: null
    }, options || {});

    el.textContent = '';
    el.classList.add('gt');

    var textEl = document.createElement('span');
    textEl.className = 'gt-text';

    var ghostEl = document.createElement('span');
    ghostEl.className = 'gt-ghost';
    ghostEl.style.opacity = String(opt.ghostOpacity);

    var caretEl = document.createElement('span');
    caretEl.className = 'gt-caret';

    el.appendChild(textEl);
    el.appendChild(ghostEl);
    if (opt.caret) el.appendChild(caretEl);

    var text = String(opt.text);
    var comp = opt.completions[0] || '';
    var streamGap = Math.max(10, opt.streamSpeed / 3);

    var raf = 0;
    var state = 'idle';
    var acc = 0;
    var last = 0;
    var typed = 0;
    var streamed = 0;
    var nextGap = opt.typeSpeed;

    function renderText() { textEl.textContent = text.slice(0, typed); }
    function renderGhost() { ghostEl.textContent = comp.slice(0, streamed); }

    function tick(now) {
      if (!last) last = now;

      var dt = Math.min(250, now - last);
      last = now;
      acc += dt;

      if (state === 'typing') {
        if (acc >= nextGap) {
          if (opt.multiStep) {
            while (acc >= nextGap && typed < text.length) {
              acc -= nextGap;
              typed++;
              nextGap = opt.typeSpeed * (0.72 + Math.random() * 0.56);
            }
          } else {
            acc = 0;
            typed++;
            nextGap = opt.typeSpeed * (0.72 + Math.random() * 0.56);
          }
          renderText();
          if (typed >= text.length) { state = 'think'; acc = 0; }
        }
      } else if (state === 'think') {
        if (acc >= opt.thinkDelay) { state = 'stream'; acc = 0; streamed = 0; }
      } else if (state === 'stream') {
        if (acc >= streamGap) {
          if (opt.multiStep) {
            while (acc >= streamGap && streamed < comp.length) {
              acc -= streamGap;
              streamed++;
            }
          } else {
            acc = 0;
            streamed++;
          }
          renderGhost();
          if (streamed >= comp.length) { state = 'settle'; acc = 0; }
        }
      } else if (state === 'settle') {
        if (acc >= opt.acceptDelay) { state = 'accepted'; accept(); return; }
      }

      if (state !== 'accepted') raf = requestAnimationFrame(tick);
    }

    function accept() {
      ghostEl.classList.add('accepted');
      ghostEl.style.opacity = '1';
      if (typeof opt.onAccept === 'function') opt.onAccept(comp, 0);

      if (!opt.loop) {
        if (typeof opt.onDone === 'function') opt.onDone();
        return;
      }

      raf = requestAnimationFrame(function loopWait(now) {
        if (!last) last = now;
        acc += Math.min(250, now - last);
        last = now;
        if (acc < opt.holdDelay) { raf = requestAnimationFrame(loopWait); return; }
        acc = 0;
        ghostEl.classList.remove('accepted');
        ghostEl.style.opacity = String(opt.ghostOpacity);
        ghostEl.textContent = '';
        streamed = 0;
        state = 'stream';
        raf = requestAnimationFrame(tick);
      });
    }

    function reset() {
      cancelAnimationFrame(raf);
      state = 'typing';
      acc = 0;
      last = 0;
      typed = 0;
      streamed = 0;
      nextGap = opt.typeSpeed;
      textEl.textContent = '';
      ghostEl.textContent = '';
      ghostEl.style.opacity = String(opt.ghostOpacity);
      ghostEl.classList.remove('accepted');
    }

    return {
      start: function () {
        reset();
        raf = requestAnimationFrame(tick);
      },
      stop: function () {
        cancelAnimationFrame(raf);
        state = 'idle';
      },
      destroy: function () {
        cancelAnimationFrame(raf);
        state = 'idle';
        el.textContent = '';
      }
    };
  }

  window.ghostType = mount;
})();
