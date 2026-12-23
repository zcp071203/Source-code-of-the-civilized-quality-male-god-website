(function () {
  'use strict';

  var side = document.querySelector('.side');
  if (!side) return;

  var hero = document.querySelector('.hero-body') || document.querySelector('.entries');
  if (!hero) return;

  var hidden = false;
  var ticking = false;

  function update() {
    ticking = false;

    var left = hero.getBoundingClientRect().bottom;
    var cut = window.innerHeight * 0.35;
    var next = left < cut;
    if (next !== hidden) {
      hidden = next;
      side.classList.toggle('side-off', hidden);
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
})();
