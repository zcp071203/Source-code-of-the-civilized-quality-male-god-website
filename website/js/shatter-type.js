(function () {
  'use strict';

  var FONT_STACK = 'StudioLatin,StudioCN,sans-serif';

  function mountShatterType(host, options) {
    if (!host) return null;
    var opt = Object.assign({
      text: '文明素质男神之家',
      weight: 900,
      minSize: 19,
      maxSize: 30,
      sizeVW: 0.023,
      colorTop: '#A8FFF2',
      colorBottom: '#2EC49F',
      shardScale: 0.42,
      jitter: 0.44,
      pushRadius: 62,
      pushForce: 2200,
      stiffness: 210,
      damping: 21,
      clickBurst: true,
      intro: true
    }, options || {});

    host.innerHTML = '';
    host.classList.add('shatter-host');

    var cv = document.createElement('canvas');
    cv.className = 'shatter-cv';
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', opt.text);
    host.appendChild(cv);
    var ctx = cv.getContext('2d');

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, fontSize = 0;
    var pad = 8;
    var shards = [];
    var tile = null;
    var hitMap = null, hitW = 0, hitH = 0, hitScale = 4;
    var raf = 0;
    var last = 0;
    var pointer = { x: -9999, y: -9999, inside: false, movedAt: 0 };
    var burstGuard = 0;
    var alive = true;

    function fontSizeNow() {
      var vw = document.documentElement.clientWidth || window.innerWidth;
      return Math.max(opt.minSize, Math.min(opt.maxSize, vw * opt.sizeVW));
    }

    function makeTile() {
      tile = document.createElement('canvas');
      tile.width = Math.round(W * dpr);
      tile.height = Math.round(H * dpr);
      var t = tile.getContext('2d');
      t.setTransform(dpr, 0, 0, dpr, 0, 0);
      t.font = opt.weight + ' ' + fontSize + 'px ' + FONT_STACK;
      t.textBaseline = 'middle';
      t.textAlign = 'center';
      var g = t.createLinearGradient(0, pad, 0, H - pad);
      g.addColorStop(0, opt.colorTop);
      g.addColorStop(0.62, opt.colorTop);
      g.addColorStop(1, opt.colorBottom);
      t.fillStyle = g;
      t.fillText(opt.text, W / 2, H / 2 + fontSize * 0.02);
    }

    function build(preserve) {
      fontSize = fontSizeNow();
      ctx.font = opt.weight + ' ' + fontSize + 'px ' + FONT_STACK;
      var textW = ctx.measureText(opt.text).width;
      W = Math.ceil(textW + pad * 2);
      H = Math.ceil(fontSize * 1.34 + pad * 2);

      cv.style.width = W + 'px';
      cv.style.height = H + 'px';
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      host.style.width = W + 'px';
      host.style.height = H + 'px';

      makeTile();
      buildHitMap();
      buildShards();
      if (preserve) {
        shards.forEach(function (s) { s.ox = s.oy = s.rot = 0; s.vx = s.vy = s.vr = 0; });
        render();
        return;
      }
      if (opt.intro) {
        shards.forEach(function (s) {
          var a = Math.random() * Math.PI * 2;
          var r = 40 + Math.random() * 90;
          s.ox = Math.cos(a) * r;
          s.oy = Math.sin(a) * r * 0.45 - 6;
          s.rot = (Math.random() - 0.5) * 0.5;
          s.vx = s.vy = s.vr = 0;
        });
      }
      wake();
    }

    function buildHitMap() {
      hitScale = Math.max(2, Math.round(W / 72));
      hitW = Math.max(1, Math.ceil(W / hitScale));
      hitH = Math.max(1, Math.ceil(H / hitScale));
      var c = document.createElement('canvas');
      c.width = hitW;
      c.height = hitH;
      var x = c.getContext('2d');
      x.drawImage(tile, 0, 0, hitW, hitH);
      var d = x.getImageData(0, 0, hitW, hitH).data;
      hitMap = new Uint8Array(hitW * hitH);
      for (var i = 0; i < hitMap.length; i++) hitMap[i] = d[i * 4 + 3];
    }

    function hitAt(px, py) {
      if (!hitMap) return 0;
      var hx = Math.floor(px / hitScale);
      var hy = Math.floor(py / hitScale);
      if (hx < 0 || hy < 0 || hx >= hitW || hy >= hitH) return 0;
      return hitMap[hy * hitW + hx];
    }

    function nearInk(px, py) {
      var r = 8;
      return hitAt(px, py) > 20 ||
        hitAt(px - r, py) > 20 || hitAt(px + r, py) > 20 ||
        hitAt(px, py - r) > 20 || hitAt(px, py + r) > 20;
    }

    function buildShards() {
      var cell = Math.max(5, fontSize * opt.shardScale);
      var cols = Math.max(4, Math.ceil(W / cell));
      var rows = Math.max(2, Math.ceil(H / cell));
      var cw = W / cols;
      var ch = H / rows;
      var jx = cw * opt.jitter;
      var jy = ch * opt.jitter;

      var pts = [];
      for (var j = 0; j <= rows; j++) {
        for (var i = 0; i <= cols; i++) {
          var edge = i === 0 || i === cols || j === 0 || j === rows;
          pts.push({
            x: i * cw + (edge ? 0 : (Math.random() * 2 - 1) * jx),
            y: j * ch + (edge ? 0 : (Math.random() * 2 - 1) * jy)
          });
        }
      }
      var at = function (i, j) { return pts[j * (cols + 1) + i]; };

      var probe = tile.getContext('2d');

      shards = [];
      for (var jj = 0; jj < rows; jj++) {
        for (var ii = 0; ii < cols; ii++) {
          var p00 = at(ii, jj), p10 = at(ii + 1, jj), p01 = at(ii, jj + 1), p11 = at(ii + 1, jj + 1);
          var flip = Math.random() < 0.5;
          var tris = flip
            ? [[p00, p10, p11], [p00, p11, p01]]
            : [[p00, p10, p01], [p10, p11, p01]];
          for (var k = 0; k < 2; k++) {
            var t3 = tris[k];
            var cx = (t3[0].x + t3[1].x + t3[2].x) / 3;
            var cy = (t3[0].y + t3[1].y + t3[2].y) / 3;
            var px = Math.round(cx * dpr), py = Math.round(cy * dpr);
            var alpha = 0;
            if (px >= 0 && py >= 0 && px < tile.width && py < tile.height) {
              alpha = probe.getImageData(px, py, 1, 1).data[3];
            }
            if (alpha < 10) continue;
            shards.push({
              p: t3,
              cx: cx, cy: cy,
              ox: 0, oy: 0, rot: 0,
              vx: 0, vy: 0, vr: 0,
              tint: 0.008 + Math.random() * 0.03,
              edge: 0.05 + Math.random() * 0.06
            });
          }
        }
      }
    }

    function burst() {
      if (!opt.clickBurst || !shards.length) return;
      for (var i = 0; i < shards.length; i++) {
        var s = shards[i];
        var a = Math.random() * Math.PI * 2;
        var f = 240 + Math.random() * 460;
        s.vx += Math.cos(a) * f;
        s.vy += Math.sin(a) * f - 160;
        s.vr += (Math.random() - 0.5) * 6;
      }
      burstGuard = performance.now() + 800;
      wake();
    }

    function step(now) {
      raf = 0;
      if (!alive) return;
      var dt = last ? Math.min(1 / 30, (now - last) / 1000) : 1 / 60;
      last = now;

      var k = opt.stiffness;
      var c = opt.damping;
      var R = opt.pushRadius;
      var F = opt.pushForce;
      var moving = false;

      for (var i = 0; i < shards.length; i++) {
        var s = shards[i];

        var pushed = false;
        var forceX = 0, forceY = 0, forceR = 0;
        if (pointer.inside && now > burstGuard) {
          var dx = (s.cx + s.ox) - pointer.x;
          var dy = (s.cy + s.oy) - pointer.y;
          var d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            var d = Math.sqrt(d2) || 0.001;
            var f = (1 - d / R);
            var live = now - pointer.movedAt < 200 ? 1 : 0.6;
            f = f * f * F * live;
            forceX = (dx / d) * f;
            forceY = (dy / d) * f;
            forceR = (dx / d) * f * 0.0016;
            pushed = true;
          }
        }

        var sub = 2;
        var h = dt / sub;
        for (var ss = 0; ss < sub; ss++) {
          s.vx += forceX * h;
          s.vy += forceY * h;
          s.vr += forceR * h;
          var damp = Math.exp(-c * h);
          s.vx = (s.vx - s.ox * k * h) * damp;
          s.vy = (s.vy - s.oy * k * h) * damp;
          s.vr = (s.vr - s.rot * k * 0.9 * h) * Math.exp(-c * 1.8 * h);
          s.ox += s.vx * h;
          s.oy += s.vy * h;
          s.rot += s.vr * h;
        }

        if (!pushed && Math.abs(s.ox) < 0.9 && Math.abs(s.vx) < 24) { s.ox *= 0.5; s.vx *= 0.4; }
        if (!pushed && Math.abs(s.oy) < 0.9 && Math.abs(s.vy) < 24) { s.oy *= 0.5; s.vy *= 0.4; }
        if (Math.abs(s.rot) < 0.02 && Math.abs(s.vr) < 0.6) { s.rot *= 0.35; s.vr *= 0.3; }
        if (Math.abs(s.ox) < 0.04 && Math.abs(s.vx) < 1.2) { s.ox = 0; s.vx = 0; }
        if (Math.abs(s.oy) < 0.04 && Math.abs(s.vy) < 1.2) { s.oy = 0; s.vy = 0; }
        if (Math.abs(s.rot) < 0.004 && Math.abs(s.vr) < 0.15) { s.rot = 0; s.vr = 0; }

        if (s.ox || s.oy || s.rot || Math.abs(s.vx) > 0.5 || Math.abs(s.vy) > 0.5) moving = true;
      }

      render();
      if (moving) raf = requestAnimationFrame(step);
      else last = 0;
    }

    function render() {
      ctx.clearRect(0, 0, W, H);

      var moved = false;
      for (var m = 0; m < shards.length; m++) {
        if (shards[m].ox || shards[m].oy || shards[m].rot) { moved = true; break; }
      }
      if (!moved) { ctx.drawImage(tile, 0, 0, W, H); return; }

      for (var i = 0; i < shards.length; i++) {
        var s = shards[i];
        if (!s.ox && !s.oy && !s.rot) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(s.p[0].x, s.p[0].y);
          ctx.lineTo(s.p[1].x, s.p[1].y);
          ctx.lineTo(s.p[2].x, s.p[2].y);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(tile, 0, 0, W, H);
          ctx.fillStyle = 'rgba(255,255,255,' + s.tint + ')';
          ctx.fill();
          ctx.strokeStyle = 'rgba(214,255,246,' + s.edge + ')';
          ctx.lineWidth = 0.6;
          ctx.stroke();
          ctx.restore();
          continue;
        }
        ctx.save();
        ctx.translate(s.cx + s.ox, s.cy + s.oy);
        ctx.rotate(s.rot);
        ctx.translate(-s.cx, -s.cy);
        ctx.beginPath();
        ctx.moveTo(s.p[0].x, s.p[0].y);
        ctx.lineTo(s.p[1].x, s.p[1].y);
        ctx.lineTo(s.p[2].x, s.p[2].y);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(tile, 0, 0, W, H);
        ctx.fillStyle = 'rgba(255,255,255,' + s.tint + ')';
        ctx.fill();
        ctx.strokeStyle = 'rgba(214,255,246,' + s.edge + ')';
        ctx.lineWidth = 0.6;
        ctx.stroke();
        ctx.restore();
      }
    }

    function wake() {
      if (raf || !alive) return;
      last = 0;
      raf = requestAnimationFrame(step);
    }

    function locate(e) {
      var r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
    }

    function onMove(e) {
      var p = locate(e);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.inside = nearInk(p.x, p.y);
      pointer.movedAt = performance.now();
      if (pointer.inside) wake();
    }
    function onLeave() { pointer.inside = false; }
    function onDown(e) {
      var p = locate(e);
      if (!nearInk(p.x, p.y)) return;
      burst();
    }

    var resizeTimer = 0;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        var size = fontSizeNow();
        if (Math.abs(size - fontSize) > 0.5) build();
      }, 160);
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    document.documentElement.addEventListener('pointerleave', onLeave);
    cv.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', onResize, { passive: true });

    build();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { if (alive) build(true); });
    }

    return {
      burst: burst,
      stats: function () {
        var mx = 0, my = 0, mr = 0, mv = 0;
        for (var i = 0; i < shards.length; i++) {
          var q = shards[i];
          mx = Math.max(mx, Math.abs(q.ox));
          my = Math.max(my, Math.abs(q.oy));
          mr = Math.max(mr, Math.abs(q.rot));
          mv = Math.max(mv, Math.hypot(q.vx, q.vy));
        }
        return { n: shards.length, maxOx: +mx.toFixed(3), maxOy: +my.toFixed(3), maxRot: +mr.toFixed(4),
                 maxV: +mv.toFixed(2), raf: !!raf, inside: pointer.inside, W: W, H: H };
      },
      destroy: function () {
        alive = false;
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerleave', onLeave);
        document.documentElement.removeEventListener('pointerleave', onLeave);
        cv.removeEventListener('pointerdown', onDown);
        window.removeEventListener('resize', onResize);
        host.innerHTML = '';
      }
    };
  }

  window.mountShatterType = mountShatterType;
})();
