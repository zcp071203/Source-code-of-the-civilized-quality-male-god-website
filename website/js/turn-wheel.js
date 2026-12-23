function createPageTurns(bounds) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let animation = 0, direction = 0, destination = 0;
  let tour = 0, glide = null;
  function finishGlide(atEnd = false) {
    if (!glide) return;
    const current = glide;
    glide = null;
    const {contact,height} = bounds();
    const p = atEnd ? Number(direction > 0) : current.progress();
    current.clear();
    scrollTo({top:contact-height*(1-p),behavior:'instant'});
    api.paint?.();
    api.smooth?.reset();
  }
  function stopTour() {
    if (!tour) return;
    cancelAnimationFrame(tour);
    tour = 0;
    api.smooth?.reset();
  }

  function browseHome(done) {
    cancel();
    const from = scrollY;
    const duration = Math.min(4900, Math.max(1100, 780 + 365 * from / bounds().height));
    let began;
    function step(now) {
      began ??= now;
      const t = reduced.matches || !from ? 1 : Math.min(1,(now-began)/duration);
      const ramp = .18;
      const part = t < ramp ? t*t/(2*ramp) :
        t > 1-ramp ? 1-ramp-(1-t)**2/(2*ramp) : t-ramp/2;
      scrollTo({top:Math.max(0,from*(1-part/(1-ramp))),behavior:'instant'});
      api.paint?.();
      if (t < 1) tour = requestAnimationFrame(step);
      else {
        stopTour();
        done?.();
      }
    }
    tour = requestAnimationFrame(step);
  }
  function cancel() {
    finishGlide();
    stopTour();
    cancelAnimationFrame(animation);
    animation = 0;
    if (api.smooth?.isScrolling === 'smooth') api.smooth.reset();
  }
  function turn(to, sign) {
    cancel();
    const from = scrollY, began = performance.now();
    direction = sign;
    destination = to;
    function step(now) {
      const t = reduced.matches ? 1 : Math.min(1,Math.max(0,(now-began)/610));
      const ease = t*t*(3-2*t);
      scrollTo({top:from+(to-from)*ease,behavior:'instant'});
      api.paint?.();
      animation = t<1 ? requestAnimationFrame(step) : 0;
    }
    animation = requestAnimationFrame(step);
  }
  let lastSheetInput = -Infinity;
  function wheel(e) {
    stopTour();
    if (!e.cancelable || e.defaultPrevented || e.ctrlKey || e.shiftKey || e.metaKey ||
        Math.abs(e.deltaX)>=Math.abs(e.deltaY) ||
        e.target.closest?.('.option-wheel,.zoom,textarea,select,dialog,[contenteditable=true],[data-lenis-prevent]') ||
        e.target.ownerDocument?.querySelector('.zoom.open') ||
        [document.documentElement,document.body].some(el=>/^(hidden|clip)$/.test(getComputedStyle(el).overflowY))) return;
    e.preventDefault();
    const {game,contact,height} = bounds();
    const dy = e.deltaY * (e.deltaMode===1 ? 16 : e.deltaMode===2 ? height : 1);
    const sign = Math.sign(dy);
    const fold = Math.max(0,game-height);

    const now = performance.now();
    const crossing = (sign>0 && scrollY<=1 && game>0 && fold<=1) || (sign<0 && Math.abs(scrollY-game)<=1);
    if (api.busy?.() || (crossing && (now - lastSheetInput < 300 || now - api.sheetEnded < 450))) {
      lastSheetInput = now;
      return;
    }
    if (crossing) {
      if (api.sheet?.(sign>0)) {
        lastSheetInput = now;
        return;
      }
    }
    const bottom = contact-height;
    if (glide) {
      if (sign !== direction) {
        direction = sign;
        glide.reverse();
      }
      return;
    }

    if (!animation && !reduced.matches && api.glide && Number.isFinite(contact) &&
        ((sign > 0 && Math.abs(scrollY-bottom)<=1) ||
         (sign < 0 && Math.abs(scrollY-contact)<=1))) {
      cancel();
      direction = sign;
      glide = api.glide(sign, () => finishGlide(true));
      if (glide) return;
    }
    if (animation) {
      if (sign===direction) return;
      const first = destination===game || destination===0;
      return turn(first ? (sign>0 ? game : 0) : (sign>0 ? contact : bottom),sign);
    }
    const y = scrollY;
    if (y < game-1 && (sign>0 ? y>=fold-1 : y>fold+1)) return turn(sign>0 ? game : 0,sign);
    if (sign<0 && y<=game+1 && y>0) return turn(0,sign);
    if (sign>0 && y>=bottom-1 && y<contact-1) return turn(contact,sign);
    if (sign<0 && y<=contact+1 && y>bottom+1) return turn(bottom,sign);

    const smooth = api.smooth;
    if (smooth?.isScrolling==='smooth' && (smooth.targetScroll-y)*dy<0) smooth.reset();
    const base = smooth?.isScrolling==='smooth' ? smooth.targetScroll : y;
    const target = y>=contact-1 ? Math.max(contact,base+dy) :
      y<game-1 ? Math.max(0,Math.min(fold,base+dy)) : Math.max(game,Math.min(bottom,base+dy));
    if (!smooth || reduced.matches) scrollTo({top:target,behavior:'instant'});
    else smooth.scrollTo(target,{programmatic:false});
  }
  const api = window.pageTurns = {wheel,cancel,browseHome};
  addEventListener('wheel',wheel,{passive:false});
  for (const type of ['pointerdown','keydown','touchstart','pagehide','hashchange','resize'])
    addEventListener(type,cancel,{passive:true});
  reduced.addEventListener('change', () => finishGlide(true));
  return api;
}
