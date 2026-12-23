(function () {
  'use strict';

  var CJK_RANGE = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/;

  var CJK_NOISE = '▓▒░█▚▞▙▟◆◇※';
  var LATIN = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  var DIGIT = '0123456789';

  function randOf(ch) {
    if (CJK_RANGE.test(ch)) return CJK_NOISE[Math.floor(Math.random() * CJK_NOISE.length)];
    if (/[0-9]/.test(ch)) return DIGIT[Math.floor(Math.random() * 10)];
    if (/[a-zA-Z]/.test(ch)) return LATIN[Math.floor(Math.random() * LATIN.length)];
    return ch;
  }

  function mount(el, options) {
    if (!el) return null;

    var opt = Object.assign({
      text: '',
      duration: 0.46,
      stagger: 0.055,
      spinSpeed: 24,
      bounce: 0.45,
      blur: 0.6,
      fade: 0.7,
      flash: 0.6,
      direction: 'left',
      accent: '#4EE1C1',
      align: 'center',
      onComplete: null
    }, options || {});

    var chars = Array.from(String(opt.text));
    var n = chars.length;
    if (!n) return { spin: function () {}, destroy: function () {} };

    el.textContent = '';
    el.style.textAlign = opt.align;
    el.style.whiteSpace = 'pre';

    var line = document.createElement('span');
    line.className = 'gl-line';
    line.style.display = 'inline-block';
    el.appendChild(line);

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var order = chars.map(function (_, i) { return i; });
    if (opt.direction === 'right') order.reverse();
    else if (opt.direction === 'random') {
      for (var r = order.length - 1; r > 0; r--) {
        var j = Math.floor(Math.random() * (r + 1));
        var t2 = order[r]; order[r] = order[j]; order[j] = t2;
      }
    } else if (opt.direction === 'edges') {
      order.sort(function (a, b) {
        return Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2);
      });
    } else if (opt.direction === 'center') {
      order.sort(function (a, b) {
        return Math.abs(a - (n - 1) / 2) - Math.abs(b - (n - 1) / 2);
      });
    }

    var stopAt = {};
    order.forEach(function (idx, k) {
      stopAt[idx] = opt.duration + k * opt.stagger;
    });

    var cells = [];
    chars.forEach(function (ch, i) {
      var wrap = document.createElement('span');
      wrap.className = 'gl-cell';
      wrap.style.display = 'inline-block';
      wrap.style.position = 'relative';
      wrap.style.overflow = 'hidden';
      wrap.style.verticalAlign = 'top';
      wrap.style.height = '1.15em';
      wrap.style.lineHeight = '1.15';
      wrap.style.width = /\s/.test(ch) ? '.3em' : (CJK_RANGE.test(ch) ? '1em' : '.6em');

      var inner = document.createElement('span');
      inner.className = 'gl-in';
      inner.style.display = 'block';
      inner.style.willChange = 'transform, filter';
      inner.textContent = /\s/.test(ch) ? ch : randOf(ch);
      wrap.appendChild(inner);
      line.appendChild(wrap);

      cells.push({
        wrap: wrap,
        inner: inner,
        ch: ch,
        i: i,
        stopAt: stopAt[i],
        locked: false,
        next: 0
      });
    });

    var t0 = 0;
    var raf = 0;
    var done = false;

    function tick(now) {
      var t = (now - t0) / 1000;
      var allLocked = true;

      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];

        if (c.locked) continue;
        allLocked = false;

        if (t >= c.stopAt) {
          lock(c);
          continue;
        }

        if (t >= c.next) {
          c.inner.textContent = randOf(c.ch);
          var jitter = (Math.random() - 0.5) * 0.16;
          c.inner.style.transform = 'translateY(' + jitter.toFixed(3) + 'em)';
          c.next = t + 1 / opt.spinSpeed;
        }
        var speedNow = Math.min(1, (c.stopAt - t) / 0.18);
        var b = opt.blur * (0.55 + 0.45 * speedNow);
        c.inner.style.filter = b > 0.02 ? 'blur(' + (b * 0.09).toFixed(3) + 'em)' : '';
        c.wrap.style.opacity = String(0.55 + 0.45 * (1 - speedNow));
      }

      if (allLocked) { finish(); return; }
      raf = requestAnimationFrame(tick);
    }

    function lock(c) {
      c.locked = true;
      c.inner.textContent = c.ch;
      c.inner.style.filter = '';
      c.inner.style.transform = '';
      c.wrap.style.opacity = '1';

      var bnc = Math.max(0, Math.min(1, opt.bounce));
      if (!reduced && bnc > 0) {
        c.inner.style.transform = 'translateY(-' + (0.22 * bnc).toFixed(3) + 'em)';
        requestAnimationFrame(function () {
          c.inner.style.transition = 'transform .32s cubic-bezier(.34,1.45,.64,1), color .5s ease';
          c.inner.style.transform = 'translateY(0)';
        });
      }
      if (opt.flash > 0) {
        c.inner.style.color = opt.accent;
        c.inner.style.textShadow = '0 0 ' + (16 * opt.flash).toFixed(0) + 'px ' + opt.accent;
        setTimeout(function () {
          c.inner.style.color = '';
          c.inner.style.textShadow = '';
        }, 320);
      }
    }

    function finish() {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      if (typeof opt.onComplete === 'function') opt.onComplete();
    }

    function spin() {
      cancelAnimationFrame(raf);
      done = false;
      t0 = performance.now();
      cells.forEach(function (c) {
        c.locked = false;
        c.next = 0;
        c.inner.textContent = randOf(c.ch);
        c.inner.style.filter = '';
        c.inner.style.transition = '';
        c.inner.style.transform = '';
        c.inner.style.color = '';
        c.inner.style.textShadow = '';
        c.wrap.style.opacity = '0.55';

        if (opt.fade > 0) {
          var f = Math.round(opt.fade * 26);
          var mask = 'linear-gradient(180deg,transparent 0,#000 ' + f + '%,#000 ' + (100 - f) + '%,transparent 100%)';
          c.wrap.style.webkitMaskImage = mask;
          c.wrap.style.maskImage = mask;
        }
      });
      raf = requestAnimationFrame(tick);
    }

    var origLock = lock;
    lock = function (c) {
      origLock(c);
      c.wrap.style.webkitMaskImage = '';
      c.wrap.style.maskImage = '';
    };

    if (reduced) {
      cells.forEach(function (c) {
        c.inner.textContent = c.ch;
        c.locked = true;
        c.wrap.style.opacity = '1';
      });
      done = true;
      if (typeof opt.onComplete === 'function') setTimeout(opt.onComplete, 0);
      return { spin: function () {}, destroy: function () {} };
    }

    return {
      spin: spin,
      replay: spin,
      destroy: function () {
        cancelAnimationFrame(raf);
        el.textContent = '';
      }
    };
  }

  window.glyphLottery = mount;
})();
