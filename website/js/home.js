// Navigation and game frame interactivity.
(function () {
    var t = document.getElementById('navToggle');
    var m = document.getElementById('navMenu');
    if (!t || !m) return;
    function set(open) {
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      t.setAttribute('aria-label', open ? '收起菜单' : '打开菜单');
      m.classList.toggle('open', open);
    }
    t.addEventListener('click', function () {
      set(t.getAttribute('aria-expanded') !== 'true');
    });
    m.addEventListener('click', function (e) {
      if (e.target.closest('a')) set(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') set(false);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav')) set(false);
    });
  })();

(function () {
  var hint = document.getElementById('scrollHint');
  var sec = document.getElementById('gameHub');
  var frame = document.getElementById('ghFrame');
  if (!sec) return;

  var nav = document.querySelector('.nav');
  var navH = nav ? nav.offsetHeight : 60;
  var vh = window.innerHeight;
  var aligned = null, hintHidden = null, queued = false;

  function measure() {
    queued = false;
    var r = sec.getBoundingClientRect();

    var a = r.top <= navH + 60 && r.bottom >= vh - 60;
    if (a !== aligned) {
      aligned = a;
      if (frame) frame.style.pointerEvents = a ? 'auto' : 'none';
    }

    if (hint) {
      var h = r.top < vh * 0.45;
      if (h !== hintHidden) { hintHidden = h; hint.inert = h; hint.classList.toggle('hide', h); }
    }
  }
  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(measure);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    vh = window.innerHeight;
    navH = nav ? nav.offsetHeight : 60;
    onScroll();
  });
  measure();

  if ('IntersectionObserver' in window) {

    new IntersectionObserver(function (list) {
      if (list[0].isIntersecting) sec.classList.add('entered');
    }, { threshold: 0.01 }).observe(sec);

    new IntersectionObserver(function (list) {
      if (!frame) return;
      frame.style.visibility = list[0].isIntersecting ? '' : 'hidden';
    }, { rootMargin: '100% 0px 100% 0px', threshold: 0 }).observe(sec);
  } else {
    sec.classList.add('entered');
  }

  if (hint) {
    hint.inert = hint.classList.contains('hide');
    hint.addEventListener('click', function () {
      sec.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    });
  }
})();
