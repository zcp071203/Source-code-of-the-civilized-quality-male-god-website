(function () {
  const DEFAULTS = {
    items: [],
    defaultSelected: 0,
    onChange: null,
    textColor: '#8a93a6',
    activeColor: '#ffffff',
    side: 'left',
    fontSize: 1.05,
    spacing: 1.9,
    curve: 1,
    tilt: 7,
    blur: 2.2,
    fade: 0.26,
    minOpacity: 0.06,
    smoothing: 200,
    inset: 26,
    loop: true,
    draggable: true
  };

  function createOptionWheel(root, options) {
    if (!root) return null;
    const cfg = Object.assign({}, DEFAULTS, options || {});
    const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const rowH = Math.max(cfg.fontSize * cfg.spacing * remPx, 1);

    root.classList.add('option-wheel');
    root.setAttribute('role', 'listbox');
    root.tabIndex = 0;
    root.style.setProperty('--ow-text-color', cfg.textColor);
    root.style.setProperty('--ow-active-color', cfg.activeColor);
    root.style.setProperty('--ow-font-size', cfg.fontSize + 'rem');
    root.style.setProperty('--ow-inset', cfg.inset + 'px');
    if (cfg.side === 'right') root.classList.add('option-wheel--right');

    root.innerHTML = '';
    const els = cfg.items.map((label, i) => {
      const el = document.createElement('div');
      el.className = 'option-wheel__item';
      el.setAttribute('role', 'option');
      el.textContent = label;
      el.addEventListener('click', () => {
        if (dragMoved) return;
        const cur = target;
        const n = cfg.items.length;
        let d = i - (((cur % n) + n) % n);
        if (cfg.loop && n > 1) {
          if (d > n / 2) d -= n;
          else if (d < -n / 2) d += n;
        }
        applyTarget(cur + d, true);
      });
      root.appendChild(el);
      return el;
    });

    let pos = cfg.defaultSelected;
    let target = cfg.defaultSelected;
    let selected = cfg.defaultSelected;
    let raf = null;
    let last = 0;
    let drag = null;
    let dragMoved = false;
    let wheelTimer = null;

    const mirror = cfg.side === 'right' ? -1 : 1;
    const tiltRad = (cfg.tilt * Math.PI) / 180;
    const R = tiltRad > 0.0005 ? rowH / tiltRad : 0;

    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const tau = Math.max(cfg.smoothing, 1) / 1000;
      const k = 1 - Math.exp(-dt / tau);
      let next = pos + (target - pos) * k;
      const settled = Math.abs(target - next) < 0.001;
      if (settled) next = target;
      pos = next;

      const n = cfg.items.length;
      for (let i = 0; i < n; i++) {
        const el = els[i];
        if (!el) continue;
        let d = i - pos;
        if (cfg.loop && n > 1) {
          d = ((d % n) + n) % n;
          if (d > n / 2) d -= n;
        }
        const dist = Math.abs(d);
        let x = 0;
        let y = d * rowH;
        let rot = 0;
        if (R > 0) {
          const ang = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, d * tiltRad));
          y = R * Math.sin(ang);
          x = -mirror * R * (1 - Math.cos(ang)) * cfg.curve;
          rot = (mirror * ang * 180) / Math.PI;
        }
        el.style.transform = `translate(${x.toFixed(2)}px, calc(${y.toFixed(2)}px - 50%)) rotate(${rot.toFixed(3)}deg)`;
        el.style.opacity = String(Math.max(cfg.minOpacity, 1 - dist * cfg.fade));
        el.style.filter = cfg.blur > 0 ? `blur(${(dist * cfg.blur).toFixed(2)}px)` : 'none';
        el.style.setProperty('--ow-p', Math.max(0, 1 - Math.min(dist, 1)).toFixed(4));
      }
      raf = settled ? null : requestAnimationFrame(frame);
    }

    function start() {
      if (raf != null) cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function applyTarget(value, snap) {
      const n = cfg.items.length;
      let v = value;
      if (!cfg.loop) v = Math.min(Math.max(v, 0), Math.max(n - 1, 0));
      if (snap) v = Math.round(v);
      target = v;
      const idx = ((Math.round(v) % n) + n) % n;
      if (idx !== selected) {
        selected = idx;
        els.forEach((el, i) => el.classList.toggle('option-wheel__item--selected', i === idx));
        if (cfg.onChange) cfg.onChange(idx, cfg.items[idx]);
      }
      start();
    }

    root.addEventListener('wheel', e => {
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 24 : e.deltaY;
      const step = Math.max(-1, Math.min(1, delta / rowH));
      applyTarget(target + step, false);
      if (wheelTimer) clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => applyTarget(target, true), 140);
    }, { passive: false });

    root.addEventListener('pointerdown', e => {
      if (!cfg.draggable) return;
      drag = { y: e.clientY, start: target, id: e.pointerId };
      dragMoved = false;
      root.classList.add('option-wheel--dragging');
    });

    root.addEventListener('pointermove', e => {
      if (!drag) return;
      const dy = e.clientY - drag.y;
      if (!dragMoved && Math.abs(dy) > 4) {
        dragMoved = true;
        try { root.setPointerCapture(drag.id); } catch (_) {}
      }
      if (dragMoved) applyTarget(drag.start - dy / rowH, false);
    });

    const end = () => {
      if (!drag) return;
      drag = null;
      root.classList.remove('option-wheel--dragging');
      if (dragMoved) applyTarget(target, true);
    };
    root.addEventListener('pointerup', end);
    root.addEventListener('pointercancel', end);

    root.addEventListener('keydown', e => {
      let delta = null;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') delta = -1;
      else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') delta = 1;
      if (delta == null) return;
      e.preventDefault();
      applyTarget(Math.round(target) + delta, true);
    });

    els.forEach((el, i) => el.classList.toggle('option-wheel__item--selected', i === selected));
    if (cfg.onChange) cfg.onChange(selected, cfg.items[selected]);
    start();

    return {
      go(index) { applyTarget(index, true); },
      current() { return selected; },
      destroy() { if (raf) cancelAnimationFrame(raf); root.innerHTML = ''; }
    };
  }

  window.createOptionWheel = createOptionWheel;
})();
