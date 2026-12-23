(function () {
  'use strict';

  var EASE = {
    outQuad: function (t) { return 1 - (1 - t) * (1 - t); },
    outCubic: function (t) { return 1 - Math.pow(1 - t, 3); },
    outQuart: function (t) { return 1 - Math.pow(1 - t, 4); },
    outQuint: function (t) { return 1 - Math.pow(1 - t, 5); },
    outExpo: function (t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
  };

  var DERIV = {
    outQuad: function (t) { return 2 * (1 - t); },
    outCubic: function (t) { return 3 * Math.pow(1 - t, 2); },
    outQuart: function (t) { return 4 * Math.pow(1 - t, 3); },
    outQuint: function (t) { return 5 * Math.pow(1 - t, 4); },
    outExpo: function (t) { return t === 1 ? 0 : 10 * Math.LN2 * Math.pow(2, -10 * t); }
  };

  function mount(el, options) {
    if (!el) return null;

    var opt = Object.assign({
      value: 0,
      from: 0,
      duration: 2600,
      delay: 380,
      separator: ',',
      locale: 'en-US',
      cell: 1.16,
      maxBlur: 5.5,
      blurStrength: 4.6,
      ease: 'outCubic',
      loops: 3,
      stagger: 0.15,
      showSeparator: true,
      startOnView: true,
      loop: false,
      loopDelay: 2600
    }, options || {});

    var easeFn = EASE[opt.ease] || EASE.outCubic;
    var derivFn = DERIV[opt.ease] || DERIV.outCubic;

    var to = Math.max(0, Math.round(opt.value));
    var from = Math.max(0, Math.round(opt.from));

    var finalStr = to.toLocaleString(opt.locale);

    el.textContent = '';
    var host = document.createElement('span');
    host.className = 'sp-num';
    host.setAttribute('role', 'img');
    host.setAttribute('aria-label', finalStr);
    el.appendChild(host);

    var probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;display:block;height:' + opt.cell + 'em;width:0';
    el.appendChild(probe);
    var cellPx = probe.getBoundingClientRect().height || 34;
    el.removeChild(probe);

    var reels = [];
    var seps = [];
    var digitSlots = 0;

    var chars = finalStr.split('');
    var totalDigits = chars.filter(function (c) { return c >= '0' && c <= '9'; }).length;
    var seen = 0;

    chars.forEach(function (ch) {
      if (ch >= '0' && ch <= '9') {
        var fromRight = totalDigits - 1 - seen;
        var d = document.createElement('span');
        d.className = 'sp-d';
        var r = document.createElement('span');
        r.className = 'sp-r';

        var loops = Math.max(1, Math.round(opt.loops));
        var cells = (loops + 2) * 10;
        var html = '';
        for (var v = 0; v < cells; v++) html += '<b>' + (v % 10) + '</b>';
        r.innerHTML = html;
        d.appendChild(r);
        host.appendChild(d);

        reels.push({
          el: r,
          cell: d,
          digit: +ch,
          fromRight: fromRight,
          order: seen,
          loops: loops,
          target: 0,
          pos: 0,
          blur: -1
        });
        seen++;
        digitSlots++;
      } else {
        var s = document.createElement('span');
        s.className = 'sp-sep';
        s.textContent = ch;
        s.setAttribute('aria-hidden', 'true');
        host.appendChild(s);
        seps.push({ el: s, afterOrder: seen - 1 });
      }
    });

    reels.forEach(function (r) {
      r.target = r.loops * 10 + r.digit;
      r.el.style.transform = 'translate3d(0,' + (-from * cellPx) + 'px,0)';
    });

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function settle() {
      reels.forEach(function (r) {
        r.el.style.transform = 'translate3d(0,' + (-r.digit * cellPx) + 'px,0)';
        r.el.style.filter = '';
        r.el.style.willChange = 'auto';
        r.el.style.opacity = '';
        r.cell.className = 'sp-d';
      });
      seps.forEach(function (s) { s.el.style.opacity = '1'; });
    }

    if (reduce) {
      settle();
      return { replay: function () {} };
    }

    var raf = 0;
    var timer = 0;
    var started = false;

    function run() {
      started = true;
      var t0 = 0;

      function tick(now) {
        if (!t0) t0 = now;

        for (var i = 0; i < reels.length; i++) {
          var r = reels[i];

          var norm = digitSlots > 1 ? r.order / (digitSlots - 1) : 1;
          var dur = opt.duration * (1 - opt.stagger + opt.stagger * norm);

          var t = Math.min(1, (now - t0) / dur);
          var pos = r.target * easeFn(t);

          var speed = derivFn(t) * (r.target / dur) * cellPx;

          r.pos = pos;
          r.el.style.transform = 'translate3d(0,' + (-pos * cellPx) + 'px,0)';

          var blur = Math.min(opt.maxBlur, speed * opt.blurStrength);
          if (blur < 0.12) blur = 0;
          var prev = blur < 0.5 ? 0 : blur;
          if (Math.abs(prev - r.blur) > 0.35) {
            r.el.style.filter = prev ? 'blur(' + prev.toFixed(2) + 'px)' : '';
            r.el.style.opacity = prev ? (1 - Math.min(0.22, prev / opt.maxBlur * 0.22)).toFixed(2) : '';
            r.blur = prev;
          }

          if (opt.showSeparator && i === 0 && reels.length > 1 && pos > 0.62) {
            for (var s2 = 0; s2 < seps.length; s2++) seps[s2].el.style.opacity = '1';
          }
        }

        var done = true;
        for (var j = 0; j < reels.length; j++) {
          var rj = reels[j];
          var nj = digitSlots > 1 ? rj.order / (digitSlots - 1) : 1;
          if ((now - t0) < opt.duration * (1 - opt.stagger + opt.stagger * nj)) { done = false; break; }
        }

        if (!done) {
          raf = requestAnimationFrame(tick);
        } else {
          raf = 0;
          settle();
          if (opt.loop) timer = setTimeout(function () { started = false; start(); }, opt.loopDelay);
        }
      }

      raf = requestAnimationFrame(tick);
    }

    function start() {
      if (started) return;

      reels.forEach(function (r) {
        r.el.style.transform = 'translate3d(0,' + (-from * cellPx) + 'px,0)';
        r.el.style.filter = '';
        r.el.style.willChange = 'transform, filter';
        r.blur = -1;
        r.cell.className = 'sp-d rolling';
      });
      seps.forEach(function (s) { s.el.style.opacity = opt.showSeparator ? '0' : '1'; });
      if (opt.showSeparator && reels[0] && reels[0].fromRight === 0) {
        seps.forEach(function (s) { s.el.style.opacity = '1'; });
      }
      timer = setTimeout(run, opt.delay);
    }

    if (opt.startOnView && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) { start(); io.disconnect(); break; }
        }
      }, { threshold: 0.25 });
      io.observe(el);
    } else {
      start();
    }

    return {
      replay: function () {
        cancelAnimationFrame(raf);
        clearTimeout(timer);
        started = false;
        start();
      }
    };
  }

  window.speedingNumber = mount;
})();
