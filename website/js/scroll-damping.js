(() => {
  'use strict';
  if (!window.Lenis) return;
  const root = document.documentElement;
  const embeddedGame = window.frameElement?.classList.contains('gh-frame');
  if (embeddedGame && parent.gameRail) return;
  const locked = () => [root, document.body].some(el =>
    /^(hidden|clip)$/.test(getComputedStyle(el).overflowY));

  const scroll = new Lenis({
    autoRaf: true,
    lerp: 0.16,
    syncTouch: false,
    allowNestedScroll: true,
    respectReducedMotion: true,
    prevent: node => node.matches('textarea,select,dialog,.option-wheel,[contenteditable="true"]'),
    virtualScroll({ event, deltaX, deltaY }) {
      if (event.type !== 'wheel') return true;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
          Math.abs(deltaX) >= Math.abs(deltaY) || locked()) return false;

      if (scroll.isScrolling === 'smooth' && (scroll.targetScroll - scroll.animatedScroll) * deltaY < 0) {
        scroll.reset();
      }

      if (embeddedGame && scrollY <= 0 && deltaY < 0) return false;
      return true;
    }
  });

  if (window.pageTurns) window.pageTurns.smooth = scroll;
  function interrupt() {
    if (scroll.isScrolling === 'smooth') scroll.reset();
  }
  for (const type of ['pointerdown', 'keydown', 'touchstart', 'pagehide', 'hashchange']) {
    window.addEventListener(type, interrupt, { capture: true, passive: true });
  }
})();
