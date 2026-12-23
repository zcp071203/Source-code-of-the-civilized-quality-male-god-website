(function () {
  'use strict';

  var entries = [].slice.call(document.querySelectorAll('.entries .entry'));
  if (!entries.length) return;

  var root = document.documentElement;

  if (root.classList.contains('intro-skip')) return;

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.remove('morph-pending');
    return;
  }

  var started = false;

  function reveal(el, i) {
    if (el.classList.contains('revealed')) return;

    el.style.setProperty('--md', (i >= 0 && i < 4 ? i * 90 : 0) + 'ms');
    el.classList.add('revealed');
  }

  function start() {
    if (started) return;
    started = true;

    if (!('IntersectionObserver' in window)) {
      entries.forEach(function (el, i) { reveal(el, i); });
      return;
    }

    var io = new IntersectionObserver(function (list) {
      for (var k = 0; k < list.length; k++) {
        if (!list[k].isIntersecting) continue;
        var el = list[k].target;
        reveal(el, entries.indexOf(el));
        io.unobserve(el);
      }
    }, { threshold: 0, rootMargin: '0px 0px 120px 0px' });

    entries.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener('intro:done', function () { setTimeout(start, 200); });

  setTimeout(start, 4200);
})();
