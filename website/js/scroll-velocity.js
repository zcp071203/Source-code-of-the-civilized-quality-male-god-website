(() => {
  const hint = document.querySelector('#scrollHint');
  const box = hint.querySelector('.sh-txt');
  const text = box.textContent;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const track = document.createElement('span');
  track.className = 'sh-track';
  track.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 6; i++) {
    const copy = document.createElement('span');
    copy.textContent = text;
    track.append(copy);
  }
  let width = 0, x = 0, last = 0, y = 0, speed = 0, spring = 0, direction = -1;
  let visible = false, raf = 0, pace = 1;
  function frame(now) {
    const dt = Math.min((now-last)/1000, .064);
    last = now;
    const dy = scrollY - y;
    y = scrollY;
    if (dt > 0 && width) {
      const target = Math.max(-3500, Math.min(3500, dy/dt));

      const steps = Math.ceil(dt/.008), h = dt/steps;
      for (let i=0; i<steps; i++) {
        spring += (400*(target-speed) - 50*spring)*h;
        speed += spring*h;
      }
      if (Math.abs(speed)>1) direction = Math.sign(speed);
      const paused = hint.matches(':hover,:focus-visible');
      pace += ((paused ? 0 : 1)-pace)*(1-Math.exp(-dt/.15));
      const factor = Math.abs(speed)/200;
      x += direction*36*(1+factor)*dt*pace;
      x = (x%width + width)%width - width;
      const skew = -direction*7*Math.tanh(speed/1600*direction)*pace;
      track.style.transform = 'translate3d('+x+'px,0,0) skewX('+skew+'deg)';
    }
    raf = requestAnimationFrame(frame);
  }
  function sync() {
    cancelAnimationFrame(raf);
    if (reduced.matches) {
      box.classList.remove('running');
      box.textContent = text;
      return;
    }
    if (!track.isConnected) {
      box.replaceChildren(track);
      box.classList.add('running');
    }
    if (!visible || document.hidden || hint.inert) return;
    y = scrollY;
    last = performance.now();
    speed = spring = 0;
    raf = requestAnimationFrame(frame);
  }
  new ResizeObserver(() => { width = track.scrollWidth / 6; }).observe(track);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(hint);
  new MutationObserver(sync).observe(hint, {attributes:true,attributeFilter:['inert']});
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  sync();
})();
