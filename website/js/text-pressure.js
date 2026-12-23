(function () {
  'use strict';

  var hosts = [].slice.call(document.querySelectorAll('[data-tp]'));
  if (!hosts.length) return;

  var fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced) return;

  var REST_W = 800;
  var PEAK_W = 900;
  var SQUASH = 0.055;
  var STROKE = 0.9;
  var LAG = 220;

  var items = hosts.map(function (host) {
    var text = host.getAttribute('data-tp') || host.textContent || '';
    host.textContent = '';
    host.classList.add('tp-on');
    var spans = Array.prototype.map.call(Array.from(text), function (ch) {
      var s = document.createElement('span');
      s.className = 'tp-c';
      s.textContent = ch === ' ' ? '\u00A0' : ch;
      host.appendChild(s);
      return s;
    });
    return { host: host, spans: spans };
  });

  var mouse = { x: -9999, y: -9999 };
  var view = { x: -9999, y: -9999 };
  var seen = false;
  var raf = 0;
  var last = 0;

  function wake() {
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function onMove(e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    seen = true;
    wake();
  }

  function onLeave() {
    seen = false;
    wake();
  }

  function tick(now) {
    raf = 0;
    var dt = last ? Math.min(now - last, 64) : 16;
    last = now;

    if (view.x < -9000) { view.x = mouse.x; view.y = mouse.y; }
    var follow = 1 - Math.exp(-dt / LAG);
    view.x += (mouse.x - view.x) * follow;
    view.y += (mouse.y - view.y) * follow;

    var moving = Math.abs(mouse.x - view.x) > 0.25 || Math.abs(mouse.y - view.y) > 0.25;

    items.forEach(function (it) {
      var box = it.host.getBoundingClientRect();

      var reach = Math.max(box.width * 0.55, 34);
      it.spans.forEach(function (sp) {
        var r = sp.getBoundingClientRect();
        var cx = r.x + r.width / 2;
        var cy = r.y + r.height / 2;
        var dx = view.x - cx;
        var dy = view.y - cy;
        var p = seen ? 1 - Math.sqrt(dx * dx + dy * dy) / reach : 0;
        p = p < 0 ? 0 : p > 1 ? 1 : p;

        sp.style.fontWeight = String(Math.round(REST_W + (PEAK_W - REST_W) * p));
        sp.style.transform = 'scaleY(' + (1 - SQUASH * p).toFixed(3) + ')';
        sp.style.webkitTextStrokeWidth = (STROKE * p).toFixed(2) + 'px';
        sp.style.textShadow = p > 0.03
          ? '0 0 ' + (12 * p).toFixed(1) + 'px rgba(78,225,193,' + (0.5 * p).toFixed(2) + ')'
          : 'none';
      });
    });

    if (moving) raf = requestAnimationFrame(tick);
    else last = 0;
  }

  window.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('touchstart', onLeave, { passive: true });
  document.documentElement.addEventListener('mouseleave', onLeave);
})();
