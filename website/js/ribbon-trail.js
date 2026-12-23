(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;
  if (reduced || coarse) return;

  const CFG = {
    colors: ['#C8FFF8', '#4E8CFF'],
    width: 34,
    trail: 1.15,
    bounce: 0.25,
    angle: 1,
    taper: 0.1,
    shade: 0.6,
    opacity: 1,
    follow: 0.04,
    idleDelay: 1.5
  };

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let W = 1, H = 1, dpr = 2;
  const resize = () => {
    W = innerWidth; H = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener('resize', resize, { passive: true });

  const N = 56;
  const MAX_AGE = CFG.trail + 0.6;
  const hist = [];
  const head = { x: W * 0.5, y: H * 0.42, tx: W * 0.5, ty: H * 0.42 };
  let seen = false, idle = 99, alpha = 0, last = performance.now();

  const move = e => {
    seen = true; idle = 0;
    head.tx = e.clientX; head.ty = e.clientY;

    const raw = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    const list = raw.length ? raw : [e];

    const nowS = performance.now() / 1000;
    const n = list.length;
    for (let i = 0; i < n; i++) {
      const ev = list[i];
      hist.push({ x: ev.clientX, y: ev.clientY, t: nowS - (n - 1 - i) * 0.004 });
    }
    while (hist.length > 2 && nowS - hist[0].t > MAX_AGE) hist.shift();
  };
  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerdown', move, { passive: true });
  document.addEventListener('mouseleave', () => { seen = false; });

  const lerp = (a, b, k) => a + (b - a) * k;
  const mix = (c1, c2, k) => {
    const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
    return [
      Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, k)),
      Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, k)),
      Math.round(lerp(a & 255, b & 255, k))
    ];
  };

  const sampleAt = t => {
    const h = hist;
    if (!h.length) return { x: head.x, y: head.y };
    if (t >= h[h.length - 1].t) return { x: h[h.length - 1].x, y: h[h.length - 1].y };
    if (t <= h[0].t) return { x: h[0].x, y: h[0].y };
    let lo = 0, hi = h.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (h[mid].t < t) lo = mid; else hi = mid;
    }
    const a = h[lo], b = h[hi];
    const k = (t - a.t) / Math.max(1e-4, b.t - a.t);
    return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) };
  };

  const frame = now => {

    const dt = Math.min(0.25, Math.max(0.001, (now - last) / 1000));
    last = now;
    idle += dt;

    const kh = 1 - Math.exp(-dt / Math.max(0.012, CFG.follow));
    head.x = lerp(head.x, head.tx, kh);
    head.y = lerp(head.y, head.ty, kh);

    const tNow = now / 1000;

    const want = seen && idle < 0.25 ? 1 : 0;
    alpha = lerp(alpha, want, 1 - Math.exp(-dt / (want ? 0.06 : 0.22)));

    ctx.clearRect(0, 0, W, H);
    if (alpha < 0.01) { requestAnimationFrame(frame); return; }

    const base = [];
    for (let i = 0; i < N; i++) {
      const s = i / (N - 1);
      const p = i === 0 ? { x: head.x, y: head.y } : sampleAt(tNow - s * CFG.trail);
      const wob = CFG.bounce * 8 * Math.sin(s * 7.2 + tNow * 2.4) * Math.pow(s, 0.8) * (1 - s) * Math.min(1, idle * 2);
      base.push({ x: p.x, y: p.y, s, wob });
    }

    const ang = (CFG.angle * Math.PI) / 180;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const left = [], right = [];
    for (let i = 0; i < N; i++) {
      const p = base[i];
      const q = base[Math.min(N - 1, i + 1)];
      const r = base[Math.max(0, i - 1)];
      let tx = q.x - r.x, ty = q.y - r.y;
      const len = Math.hypot(tx, ty) || 1;
      tx /= len; ty /= len;
      const nx0 = -ty, ny0 = tx;
      const nx = nx0 * ca - ny0 * sa;
      const ny = nx0 * sa + ny0 * ca;
      const s = p.s;
      const open = Math.pow(Math.min(1, s / 0.12), 1.35);
      const w = (CFG.width / 2) * open * (1 + (CFG.taper - 1) * s);
      const ox = nx * (w + p.wob), oy = ny * (w + p.wob);
      left.push([p.x + ox, p.y + oy]);
      right.push([p.x - ox, p.y - oy]);
    }

    const path = new Path2D();
    path.moveTo(left[0][0], left[0][1]);
    for (let i = 1; i < N; i++) path.lineTo(left[i][0], left[i][1]);
    for (let i = N - 1; i >= 0; i--) path.lineTo(right[i][0], right[i][1]);
    path.closePath();

    const grad = ctx.createLinearGradient(base[0].x, base[0].y, base[N - 1].x, base[N - 1].y);
    for (let k = 0; k <= 10; k++) {
      const s = k / 10;
      const roll = Math.cos(s * 4.2);
      const face = 0.5 - 0.5 * roll;
      const dim = 1 - CFG.shade * (1 - Math.abs(roll));
      const [r, g, b] = mix(CFG.colors[0], CFG.colors[1], face);
      const fadeTail = 1 - 0.45 * s;
      grad.addColorStop(s, `rgba(${r},${g},${b},${(0.55 + 0.45 * Math.abs(roll)) * dim * fadeTail * alpha * CFG.opacity})`);
    }

    ctx.save();
    ctx.shadowColor = `rgba(110,220,255,${0.42 * alpha})`;
    ctx.shadowBlur = 12;
    ctx.fillStyle = grad;
    ctx.fill(path);
    ctx.restore();
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = `rgba(160,255,240,${0.4 * alpha})`;
    ctx.stroke(path);

    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
})();
