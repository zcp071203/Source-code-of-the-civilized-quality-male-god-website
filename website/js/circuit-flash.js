(function () {
  'use strict';

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function mount(canvas, options) {
    if (!canvas) return null;

    var opt = Object.assign({
      colors: ['#96E4CB', '#88E7EA'],
      backgroundColor: '#0A0A0A',
      cellSize: 9,
      cellAspect: 1.33,
      coverage: 0.66,
      scale: 1,
      brightness: 1,
      twinkle: 1,
      signals: 1,
      traceLength: 7,
      points: 24,
      labels: 6,
      rays: 1,
      focus: 1,
      regions: true,
      status: true,
      grid: 1,
      glow: 1,
      speed: 1,
      seed: 0,
      interactive: false,
      intro: true,
      paused: false
    }, options || {});

    var ctx = canvas.getContext('2d');
    var rand = mulberry32(opt.seed || 7);
    var W = 0, H = 0, dpr = 1;
    var cols = 0, rows = 0, cw = 0, ch = 0;

    var signals = [];
    var twinkles = [];
    var pts = [];
    var mask = null;
    var target = { x: 0.62, y: 0.44, tx: 0.62, ty: 0.44 };
    var bootT = 0;
    var raf = 0;
    var last = 0;
    var running = false;
    var el = canvas;

    function resize() {
      var r = el.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width));
      H = Math.max(1, Math.round(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      el.width = Math.round(W * dpr);
      el.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cw = opt.cellSize;
      ch = opt.cellSize * opt.cellAspect;
      cols = Math.ceil(W / cw) + 1;
      rows = Math.ceil(H / ch) + 1;

      build();
    }

    function build() {
      pts = [];

      var base = 1280 * 720;
      var n = Math.max(8, Math.round(opt.points * (W * H) / base));
      n = Math.min(n, 40);

      for (var i = 0; i < n; i++) {
        var cluster = i % 3 === 2 ? 2 : (i % 2);
        var cx = cluster === 0 ? 0.26 : (cluster === 1 ? 0.74 : rand());
        var cy = cluster === 0 ? 0.30 : (cluster === 1 ? 0.64 : rand());
        var ox = cx + (rand() - 0.5) * 0.26;
        var oy = cy + (rand() - 0.5) * 0.30;
        pts.push({
          ox: ox, oy: oy,
          px: ox, py: oy,
          phase: rand() * Math.PI * 2,
          spd: 0.25 + rand() * 0.5,
          hot: rand() < 0.28,
          showLabel: false
        });
      }

      var labelled = 0;
      for (var k = 0; k < pts.length && labelled < opt.labels; k += Math.max(1, Math.floor(pts.length / Math.max(1, opt.labels)))) {
        pts[k].showLabel = true;
        labelled++;
      }

      mask = new Uint8Array(cols * rows);
      var rnd = mulberry32(11);
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          var nx = x / cols, ny = y / rows;
          var d1 = Math.hypot((nx - 0.32) / 0.52, (ny - 0.36) / 0.46);
          var d2 = Math.hypot((nx - 0.74) / 0.42, (ny - 0.66) / 0.40);
          var inside = Math.min(d1, d2) < 1;
          mask[y * cols + x] = (inside || rnd() < 0.10) ? 1 : 0;
        }
      }

      signals = [];
      twinkles = [];
    }

    function cellGlow(px, py, w, h, color, alpha, spread) {
      if (alpha <= 0.01) return;
      if (spread > 0) {
        ctx.globalAlpha = alpha * 0.16 * opt.glow;
        ctx.fillStyle = color;
        ctx.fillRect(px - spread, py - spread, w + spread * 2, h + spread * 2);
      }
      ctx.globalAlpha = alpha;
      ctx.fillRect(px, py, w, h);
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);

      ctx.globalAlpha = 1;
      ctx.fillStyle = opt.backgroundColor;
      ctx.fillRect(0, 0, W, H);

      var c0 = opt.colors[0], c1 = opt.colors[1];

      if (opt.grid > 0) {
        ctx.globalAlpha = 0.05 * opt.grid;
        ctx.strokeStyle = c0;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (var gx = 0; gx <= W; gx += cw * 4) { ctx.moveTo(gx + 0.5, 0); ctx.lineTo(gx + 0.5, H); }
        for (var gy = 0; gy <= H; gy += ch * 4) { ctx.moveTo(0, gy + 0.5); ctx.lineTo(W, gy + 0.5); }
        ctx.stroke();
      }

      var baseA = 0.085 * opt.brightness;
      var bW = cw * 0.42, bH = ch * 0.42;
      ctx.globalAlpha = baseA;
      ctx.fillStyle = c0;

      for (var y = 0; y < rows; y++) {
        var rowBase = y * cols;
        for (var x = 0; x < cols; x++) {
          if (mask && !mask[rowBase + x]) continue;
          ctx.fillRect(x * cw + (cw - bW) / 2, y * ch + (ch - bH) / 2, bW, bH);
        }
      }

      ctx.fillStyle = c0;
      for (var i = 0; i < twinkles.length; i++) {
        var tw = twinkles[i];
        var life = 1 - tw.t / tw.dur;
        if (life <= 0) continue;
        var a = Math.sin(life * Math.PI) * 0.85;
        var bx = tw.x * cw + cw * 0.12, by = tw.y * ch + ch * 0.3;
        cellGlow(bx, by, cw * 0.76, ch * 0.4, c0, a, 2);
      }

      for (var s = 0; s < signals.length; s++) {
        var sg = signals[s];
        var len = sg.len;
        for (var k = 0; k < len; k++) {
          var cx2 = sg.x - k;
          if (cx2 < 0 || cx2 >= cols) continue;
          var fade = 1 - k / len;
          var a2 = fade * fade * 0.9 * sg.a;
          cellGlow(cx2 * cw + cw * 0.1, sg.y * ch + ch * 0.28,
            cw * 0.8, ch * 0.44, c0, a2, k === 0 ? 3 : 0);
        }
      }

      var tx = target.x * W, ty = target.y * H;
      if (opt.rays > 0) {
        ctx.lineWidth = 1;
        for (var p = 0; p < pts.length; p++) {
          var pt = pts[p];
          var px = pt.px * W, py = pt.py * H;
          var dist = Math.hypot(px - tx, py - ty);
          var near = Math.max(0, 1 - dist / (W * 0.55));
          var ra = 0.05 + near * 0.14;
          ctx.globalAlpha = ra * opt.rays * bootT;
          ctx.strokeStyle = pt.hot ? c1 : c0;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(tx, ty);
          ctx.stroke();
        }
      }

      for (var q = 0; q < pts.length; q++) {
        var pp = pts[q];
        var qx = pp.px * W, qy = pp.py * H;
        var breathe = 0.7 + Math.sin(t * 0.0016 * opt.speed + pp.phase) * 0.3;
        var appear = Math.min(1, Math.max(0, bootT * 1.6 - q / pts.length));

        if (appear <= 0) continue;

        var boxW = cw * (pp.hot ? 5.2 : 3.4);
        var boxH = ch * (pp.hot ? 4.4 : 3.0);
        var bx2 = qx - boxW / 2, by2 = qy - boxH / 2;

        ctx.globalAlpha = appear * (pp.hot ? 0.85 : 0.5) * breathe;
        ctx.strokeStyle = pp.hot ? c1 : c0;
        ctx.lineWidth = 1;
        ctx.strokeRect(Math.round(bx2) + 0.5, Math.round(by2) + 0.5, Math.round(boxW), Math.round(boxH));

        var cLen = Math.min(7, boxW * 0.3);
        ctx.globalAlpha = appear * 0.95 * breathe;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(bx2, by2 + cLen); ctx.lineTo(bx2, by2); ctx.lineTo(bx2 + cLen, by2);
        ctx.moveTo(bx2 + boxW - cLen, by2); ctx.lineTo(bx2 + boxW, by2); ctx.lineTo(bx2 + boxW, by2 + cLen);
        ctx.moveTo(bx2 + boxW, by2 + boxH - cLen); ctx.lineTo(bx2 + boxW, by2 + boxH); ctx.lineTo(bx2 + boxW - cLen, by2 + boxH);
        ctx.moveTo(bx2 + cLen, by2 + boxH); ctx.lineTo(bx2, by2 + boxH); ctx.lineTo(bx2, by2 + boxH - cLen);
        ctx.stroke();

        cellGlow(qx - cw * 0.16, qy - ch * 0.16, cw * 0.32, ch * 0.32,
          pp.hot ? c1 : c0, appear * breathe * 0.9, pp.hot ? 3 : 1);

        if (pp.showLabel && appear > 0.6) {
          ctx.globalAlpha = appear * 0.5;
          ctx.fillStyle = c0;
          ctx.font = '9px StudioMono,StudioCN,monospace';
          var lab = (pp.px * 100).toFixed(1) + ' / ' + (pp.py * 100).toFixed(1);
          ctx.fillText(lab, bx2 + boxW + 5, by2 + 9);
        }
      }

      var pulse = 0.6 + Math.sin(t * 0.004) * 0.4;
      ctx.globalAlpha = 0.85 * pulse * bootT;
      ctx.strokeStyle = c1;
      ctx.lineWidth = 1.4;
      var tBox = cw * 2.6;
      ctx.strokeRect(Math.round(tx - tBox / 2) + 0.5, Math.round(ty - tBox / 2) + 0.5, tBox, tBox);
      ctx.beginPath();
      ctx.moveTo(tx - tBox * 0.85, ty); ctx.lineTo(tx - tBox * 0.6, ty);
      ctx.moveTo(tx + tBox * 0.6, ty); ctx.lineTo(tx + tBox * 0.85, ty);
      ctx.moveTo(tx, ty - tBox * 0.85); ctx.lineTo(tx, ty - tBox * 0.6);
      ctx.moveTo(tx, ty + tBox * 0.6); ctx.lineTo(tx, ty + tBox * 0.85);
      ctx.stroke();

      if (opt.regions) {
        drawRegion(0.05, 0.10, 0.44, 0.52, 'SECTOR A', c0, t);
        drawRegion(0.55, 0.44, 0.42, 0.50, 'SECTOR B', c1, t);
      }

      if (opt.status) {
        ctx.globalAlpha = 0.55 * bootT;
        ctx.fillStyle = c0;
        ctx.font = '10px StudioMono,StudioCN,monospace';
        var locked = Math.round(pts.length * bootT);
        ctx.fillText('TRACKING ' + String(locked).padStart(2, '0') + ' / ' + pts.length, 18, 26);
        ctx.globalAlpha = 0.35 * bootT;
        ctx.fillText('TARGET ' + (target.x * 100).toFixed(1) + ' · ' + (target.y * 100).toFixed(1), 18, 42);
      }

      ctx.globalAlpha = 1;
    }

    function drawRegion(x, y, w, h, label, color, t) {
      var rx = x * W, ry = y * H, rw = w * W, rh = h * H;
      ctx.globalAlpha = 0.16 * bootT;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.strokeRect(Math.round(rx) + 0.5, Math.round(ry) + 0.5, Math.round(rw), Math.round(rh));
      ctx.setLineDash([]);
      ctx.globalAlpha = 0.42 * bootT;
      ctx.fillStyle = color;
      ctx.font = '9px StudioMono,StudioCN,monospace';
      ctx.fillText(label, rx + 2, ry - 6);
    }

    function step(dt, t) {
      bootT = Math.min(1, bootT + dt * 0.85);

      target.tx = 0.62 + Math.sin(t * 0.00042) * 0.16;
      target.ty = 0.44 + Math.cos(t * 0.00037) * 0.13;
      target.x += (target.tx - target.x) * Math.min(1, dt * 1.4);
      target.y += (target.ty - target.y) * Math.min(1, dt * 1.4);

      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.px = clamp01(p.ox + Math.sin(t * 0.0006 * p.spd + p.phase) * 0.008);
        p.py = clamp01(p.oy + Math.cos(t * 0.0005 * p.spd + p.phase) * 0.008);
      }

      if (Math.random() < dt * 26 * opt.twinkle) {
        twinkles.push({
          x: Math.floor(Math.random() * cols),
          y: Math.floor(Math.random() * rows),
          t: 0, dur: 0.22 + Math.random() * 0.3
        });
      }
      for (var k = twinkles.length - 1; k >= 0; k--) {
        twinkles[k].t += dt;
        if (twinkles[k].t > twinkles[k].dur) twinkles.splice(k, 1);
      }
      if (twinkles.length > 90) twinkles.splice(0, twinkles.length - 90);

      if (Math.random() < dt * 9 * opt.signals) {
        signals.push({
          x: Math.floor(Math.random() * cols),
          y: Math.floor(Math.random() * rows),
          len: Math.round(opt.traceLength * (0.6 + Math.random() * 0.9)),
          a: 0.5 + Math.random() * 0.5,
          v: 26 + Math.random() * 34
        });
      }
      for (var s = signals.length - 1; s >= 0; s--) {
        signals[s].x += signals[s].v * dt;
        if (signals[s].x - signals[s].len > cols) signals.splice(s, 1);
      }
    }

    function clamp01(v) { return v < 0.02 ? 0.02 : (v > 0.98 ? 0.98 : v); }

    function loop(now) {
      if (!running) return;
      if (!last) last = now;
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!opt.paused) step(dt, now);
      draw(now);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    }

    resize();
    bootT = opt.intro ? 0 : 1;

    return {
      start: start,
      replay: function () { bootT = 0; },
      resize: resize,
      destroy: function () {
        running = false;
        cancelAnimationFrame(raf);
        ctx.clearRect(0, 0, W, H);
      }
    };
  }

  window.circuitFlash = mount;
})();
