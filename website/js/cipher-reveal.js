(function () {
  'use strict';

  var CJK_RANGE = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/;

  var SETS = {
    cjk: '▓▒░█▚▞▙▟◆◇▲△■□●○※',
    latin: 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz',
    digit: '0123456789',
    punct: '#$%&@*+=/<>{}[]'
  };

  function pick(set) {
    return set[Math.floor(Math.random() * set.length)];
  }

  function charSet(ch) {
    if (CJK_RANGE.test(ch)) return SETS.cjk;
    if (/[0-9]/.test(ch)) return SETS.digit;
    if (/[a-zA-Z]/.test(ch)) return SETS.latin;
    if (/\s/.test(ch)) return ' ';
    return SETS.punct;
  }

  function mount(el, options) {
    if (!el) return null;

    var opt = Object.assign({
      text: '',
      duration: 1.15,
      scramble: 0.5,
      rate: 16,
      order: 'left',
      from: 'blank',
      scrambleOpacity: 0.42,
      charset: 'auto',
      align: 'center',
      onComplete: null
    }, options || {});

    var text = String(opt.text);
    var chars = Array.from(text);
    var n = chars.length;
    if (!n) return { replay: function () {}, destroy: function () {} };

    el.textContent = '';
    el.style.display = el.style.display || 'block';
    el.style.textAlign = opt.align;
    if (!el.style.lineHeight) el.style.lineHeight = '1.15';

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function rankOf(i) {
      if (opt.order === 'right') return n - 1 - i;
      if (opt.order === 'center') return Math.abs(i - (n - 1) / 2);
      if (opt.order === 'random') return randRank[i];
      return i;
    }
    var randRank = chars.map(function (_, i) { return i; });
    for (var r = randRank.length - 1; r > 0; r--) {
      var j = Math.floor(Math.random() * (r + 1));
      var tmp = randRank[r]; randRank[r] = randRank[j]; randRank[j] = tmp;
    }

    var nodes = [];
    var line = document.createElement('span');
    line.className = 'cr-line';
    el.appendChild(line);

    chars.forEach(function (ch, i) {
      if (ch === '\n') {
        line.appendChild(document.createElement('br'));
        return;
      }
      var s = document.createElement('span');
      s.className = 'cr-ch';

      s.style.display = 'inline-block';
      s.style.width = /\s/.test(ch) ? '.3em' : (CJK_RANGE.test(ch) ? '1em' : '.58em');
      s.style.textAlign = 'center';
      s.textContent = ch;
      s.style.opacity = '0';
      line.appendChild(s);
      nodes.push({
        el: s,
        ch: ch,
        set: opt.charset === 'auto' ? charSet(ch) : opt.charset,
        lockAt: 0,
        nextChange: 0,
        locked: false,
        isSpace: /\s/.test(ch)
      });
    });

    var maxRank = 0;
    nodes.forEach(function (_, i) { maxRank = Math.max(maxRank, rankOf(i)); });
    nodes.forEach(function (nd, i) {
      var rk = rankOf(i);
      nd.lockAt = (maxRank ? rk / maxRank : 0) * Math.max(0, opt.duration - opt.scramble) + opt.scramble;

      nd.showAt = Math.max(0, nd.lockAt - opt.scramble);
    });

    var t0 = 0;
    var raf = 0;
    var running = false;
    var done = false;

    function apply(now) {
      var t = (now - t0) / 1000;

      for (var i = 0; i < nodes.length; i++) {
        var nd = nodes[i];
        if (nd.locked || nd.isSpace) continue;

        if (t < nd.showAt) { nd.el.style.opacity = '0'; continue; }

        if (t >= nd.lockAt) {
          nd.locked = true;
          nd.el.textContent = nd.ch;
          nd.el.style.opacity = '1';
          nd.el.style.color = '';
          nd.el.classList.add('locked');
          continue;
        }

        if (t >= nd.nextChange) {
          nd.el.textContent = pick(nd.set);
          nd.nextChange = t + 1 / opt.rate;
          var prog = (t - nd.showAt) / Math.max(0.001, nd.lockAt - nd.showAt);
          nd.el.style.opacity = String(opt.scrambleOpacity + (1 - opt.scrambleOpacity) * prog * 0.5);
        }
      }

      if (t >= opt.duration) {
        finish();
        return;
      }
      raf = requestAnimationFrame(apply);
    }

    function finish() {
      if (done) return;
      done = true;
      running = false;
      cancelAnimationFrame(raf);
      nodes.forEach(function (nd) {
        nd.locked = true;
        nd.el.textContent = nd.ch;
        nd.el.style.opacity = nd.isSpace ? '0' : '1';
        nd.el.classList.add('locked');
      });
      if (typeof opt.onComplete === 'function') opt.onComplete();
    }

    function start() {
      cancelAnimationFrame(raf);
      nodes.forEach(function (nd) {
        nd.locked = false;
        nd.nextChange = 0;
        nd.el.classList.remove('locked');
        nd.el.style.opacity = '0';
        nd.el.textContent = nd.isSpace ? nd.ch : pick(nd.set);
      });
      done = false;
      running = true;
      t0 = performance.now();
      raf = requestAnimationFrame(apply);
    }

    if (reduced) {
      nodes.forEach(function (nd) {
        nd.el.textContent = nd.ch;
        nd.el.style.opacity = nd.isSpace ? '0' : '1';
      });
      done = true;
      if (typeof opt.onComplete === 'function') setTimeout(opt.onComplete, 0);
      return { replay: function () {}, destroy: function () {} };
    }

    return {
      start: start,
      replay: start,
      destroy: function () {
        cancelAnimationFrame(raf);
        el.textContent = '';
      }
    };
  }

  window.cipherReveal = mount;
})();
