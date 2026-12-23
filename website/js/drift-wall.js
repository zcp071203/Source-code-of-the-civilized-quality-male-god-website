(function () {
  'use strict';

  var host = document.getElementById('vnWall');
  if (!host) return;

  var COUNT = 55;
  var IMAGES = [];
  for (var i = 1; i <= COUNT; i++) {
    IMAGES.push('images/photowall/pw' + (i < 10 ? '0' + i : i) + '.webp');
  }

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var P = {
    tileW: 196,
    tileH: 272,
    gapX: 24,
    gapY: 16,
    radius: 10,
    tilt: 8,
    turn: -3,
    roll: 0,
    perspective: 1200,
    depth: 120,
    zoom: 1.3,
    speed: 34,
    variance: 0.45,
    parallax: 0.6,
    lift: 54,
    fade: 0.12,
    dim: 0.55
  };

  function columnsFor(w) {
    if (w < 640) return 3;
    if (w < 1024) return 4;
    return 5;
  }

  function shuffled(list, seed) {
    var a = list.slice();
    var s = seed % 2147483647;
    for (var i = a.length - 1; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      var j = s % (i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var columns = 0;
  var plane = null;
  var tracks = [];
  var meta = [];
  var offsets = [];
  var velocities = [];
  var baseVel = [];
  var hoveredCol = -1;
  var activeId = null;

  var pointer = { x: 0, y: 0 };
  var damped = { x: 0, y: 0 };
  var last = null;
  var raf = 0;
  var running = false;

  var DEMO = {
    on: false,
    done: false,
    t0: 0,
    dur: 6000,
    bends: 3,
    amp: 0.22,
    beam: null,
    tile: null
  };

  function demoPoint(u) {
    return {
      x: -0.05 + u * 1.10,
      y: 0.5 + DEMO.amp * Math.sin(u * Math.PI * DEMO.bends)
    };
  }

  function tileAt(clientX, clientY) {
    var el = document.elementFromPoint(clientX, clientY);
    if (!el || !el.closest) return null;
    var t = el.closest('[data-tile-id]');
    return t && host.contains(t) ? t : null;
  }

  var NEAR = [[0, 0], [0, -14], [0, 14], [-16, 0], [16, 0], [-16, -14], [16, 14], [-16, 14], [16, -14]];
  function tileNear(clientX, clientY) {
    for (var i = 0; i < NEAR.length; i++) {
      var t = tileAt(clientX + NEAR[i][0], clientY + NEAR[i][1]);
      if (t) return t;
    }
    return null;
  }
  function startDemo() {
    if (DEMO.done || reduced || !plane) return;
    DEMO.on = true;
    DEMO.done = true;
    DEMO.t0 = performance.now();
    DEMO.tile = null;
    demoRect = null;
    demoScrollY = -1;
    demoTick = 0;
    if (DEMO.beam) DEMO.beam.style.opacity = '0';
  }

  function stopDemo() {
    if (!DEMO.on) return;
    DEMO.on = false;
    DEMO.tile = null;
    if (DEMO.beam) DEMO.beam.style.opacity = '0';
    clearActive();
    hoveredCol = -1;
  }

  var demoRect = null;
  var demoScrollY = -1;
  var demoTick = 0;

  function demoStep(ts) {
    if (!DEMO.on) return;
    var u = (ts - DEMO.t0) / DEMO.dur;
    if (u >= 1) { stopDemo(); return; }

    var p = demoPoint(u);
    if (!demoRect || window.scrollY !== demoScrollY) {
      demoRect = host.getBoundingClientRect();
      demoScrollY = window.scrollY;
    }
    var w = demoRect.width || 1;
    var h = demoRect.height || 1;

    if (DEMO.beam) {
      DEMO.beam.style.transform =
        'translate(-50%,-50%) translate3d(' + (p.x * w).toFixed(1) + 'px,' + (p.y * h).toFixed(1) + 'px,0)';

      var fade = Math.min(1, Math.min(u, 1 - u) / 0.09);
      DEMO.beam.style.opacity = fade.toFixed(3);
    }

    if (demoTick++ & 1) return;

    var cx = demoRect.left + p.x * w;
    var cy = demoRect.top + p.y * h;
    var t = tileNear(cx, cy);
    if (t !== DEMO.tile) {
      DEMO.tile = t;

      if (t) setActive(t); else clearActive();
    }
  }

  function applyPlane(px, py) {
    if (!plane) return;
    plane.style.transform =
      'translate(-50%, -50%) scale(' + P.zoom + ') ' +
      'rotateX(' + (P.tilt + py) + 'deg) ' +
      'rotateY(' + (P.turn + px) + 'deg) ' +
      'rotateZ(' + P.roll + 'deg) ' +
      'translateZ(' + (-P.depth) + 'px)';
  }

  function tick(ts) {
    if (last === null) last = ts;
    var dt = Math.min(0.05, Math.max(0, ts - last) / 1000);
    last = ts;

    var maxTilt = P.parallax * 8;
    var tx = pointer.x * maxTilt;
    var ty = -pointer.y * maxTilt;
    var damp = 1 - Math.exp(-dt / 0.12);
    damped.x += (tx - damped.x) * damp;
    damped.y += (ty - damped.y) * damp;
    applyPlane(damped.x, damped.y);

    for (var ci = 0; ci < tracks.length; ci++) {
      var m = meta[ci];
      if (!m) continue;
      var target = hoveredCol === ci ? 0 : baseVel[ci];
      var ease = 1 - Math.exp(-dt / (target === 0 ? 0.16 : 0.28));
      velocities[ci] += (target - velocities[ci]) * ease;
      var next = offsets[ci] + velocities[ci] * dt;
      next = ((next % m.copyHeight) + m.copyHeight) % m.copyHeight;
      offsets[ci] = next;
      if (tracks[ci]) tracks[ci].style.transform = 'translate3d(0,' + (-next) + 'px,0)';
    }

    demoStep(ts);

    raf = requestAnimationFrame(tick);
  }

  window.addEventListener('receiver-return', stop);
  window.addEventListener('rewind-end', () => { if (visible) start(); });
  function start() {
    if (document.documentElement.matches('.rewinding,.contact-glide')) return;
    if (running || reduced || !plane) return;
    running = true;
    last = null;
    raf = requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    last = null;
  }

  function setActive(tile) {
    if (!tile) return;
    var id = tile.getAttribute('data-tile-id');
    if (id === activeId) return;
    if (activeId) {
      var old = host.querySelector('[data-tile-id="' + activeId + '"]');
      if (old) old.classList.remove('is-active');
    }
    activeId = id;
    hoveredCol = Number(tile.getAttribute('data-col'));
    tile.classList.add('is-active');
  }

  function clearActive() {
    if (activeId) {
      var old = host.querySelector('[data-tile-id="' + activeId + '"]');
      if (old) old.classList.remove('is-active');
    }
    activeId = null;
    hoveredCol = -1;
  }

  function build() {
    stop();
    host.innerHTML = '';
    columns = columnsFor(window.innerWidth);
    tracks = [];
    activeId = null;
    hoveredCol = -1;
    damped.x = 0;
    damped.y = 0;

    var vw = window.innerWidth;
    var hostW = host.clientWidth || vw;
    var gapX = vw < 640 ? 14 : P.gapX;
    var tileW = P.tileW;
    var tileH = P.tileH;

    var perColW = (hostW + (vw < 640 ? 56 : 40)) / columns / P.zoom;
    if (vw < 1024) {
      tileW = Math.max(108, Math.round(perColW) - gapX);
    } else {
      tileW = Math.max(140, Math.min(280, Math.round(perColW) - gapX));
    }
    tileH = Math.round(tileW / (P.tileW / P.tileH));

    host.style.setProperty('--dw-tile-w', tileW + 'px');
    host.style.setProperty('--dw-tile-h', tileH + 'px');
    host.style.setProperty('--dw-gapx', gapX + 'px');
    host.style.setProperty('--dw-gapy', P.gapY + 'px');
    host.style.setProperty('--dw-radius', P.radius + 'px');
    host.style.setProperty('--dw-perspective', P.perspective + 'px');
    host.style.setProperty('--dw-lift', P.lift + 'px');
    host.style.setProperty('--dw-dim', P.dim);
    host.style.setProperty('--dw-edge', Math.max(0, (1 - P.fade) * 100) + '%');

    var pool = shuffled(IMAGES, 20261128);
    var base = Math.floor(pool.length / columns);
    var extra = pool.length % columns;
    var columnItems = [];
    var cursor = 0;
    for (var c = 0; c < columns; c++) {
      var take = base + (c < extra ? 1 : 0);
      columnItems.push(pool.slice(cursor, cursor + take));
      cursor += take;
    }

    var unit = tileH + P.gapY;
    var containerH = Math.max(host.clientHeight || 0, 420);

    meta = columnItems.map(function (col) {
      var copyHeight = Math.max(unit, col.length * unit);
      var copies = Math.max(3, Math.ceil((containerH * 1.6) / copyHeight) + 2);
      return { copyHeight: copyHeight, copies: copies };
    });

    plane = document.createElement('div');
    plane.className = 'dw-plane';

    columnItems.forEach(function (col, ci) {
      var colEl = document.createElement('div');
      colEl.className = 'dw-col';
      var track = document.createElement('div');
      track.className = 'dw-track';

      for (var cp = 0; cp < meta[ci].copies; cp++) {
        col.forEach(function (src, ii) {
          var tile = document.createElement('div');
          tile.className = 'dw-tile';
          tile.setAttribute('data-tile-id', ci + '-' + cp + '-' + ii);
          tile.setAttribute('data-col', String(ci));
          tile.setAttribute('role', 'button');
          tile.setAttribute('tabindex', '0');
          tile.innerHTML =
            '<span class="dw-inner">' +
              '<img src="' + src + '" alt="视觉小说封面" decoding="async" draggable="false">' +
              '<span class="dw-ovl"></span>' +
            '</span>';
          track.appendChild(tile);
        });
      }

      colEl.appendChild(track);
      plane.appendChild(colEl);
      tracks.push(track);
    });

    host.appendChild(plane);

    DEMO.beam = document.createElement('div');
    DEMO.beam.className = 'dw-beam';
    DEMO.beam.setAttribute('aria-hidden', 'true');
    host.appendChild(DEMO.beam);

    offsets = meta.map(function (m, ci) { return m.copyHeight * ((ci * 0.37) % 1); });
    velocities = columnItems.map(function () { return 0; });
    baseVel = columnItems.map(function (_, ci) {
      var pseudo = ((ci * 0.6180339887 + 0.35) % 1) * 2 - 1;
      return P.speed * (1 + P.variance * pseudo) * (ci % 2 === 0 ? 1 : -1);
    });

    applyPlane(0, 0);
    offsets.forEach(function (v, ci) {
      if (tracks[ci]) tracks[ci].style.transform = 'translate3d(0,' + (-v) + 'px,0)';
    });

    if (reduced) host.classList.add('is-reduced');
    last = null;
    if (visible) start();

    var usedW = hostW;
    requestAnimationFrame(function () {
      var realW = host.clientWidth;
      if (realW && Math.abs(realW - usedW) > 8 && !reflowing) {
        reflowing = true;
        build();
        setTimeout(function () { reflowing = false; }, 350);
      }
    });
  }

  host.addEventListener('pointermove', function (e) {
    if (DEMO.on) stopDemo();
    var rect = host.getBoundingClientRect();
    if (!rect) return;
    pointer.x = (e.clientX - rect.left) / rect.width - 0.5;
    pointer.y = (e.clientY - rect.top) / rect.height - 0.5;
    var tile = e.target && e.target.closest ? e.target.closest('[data-tile-id]') : null;
    if (tile) setActive(tile);
  }, { passive: true });

  host.addEventListener('pointerleave', function () {
    pointer.x = 0;
    pointer.y = 0;
    clearActive();
  });

  host.addEventListener('click', function (e) {
    var tile = e.target && e.target.closest ? e.target.closest('[data-tile-id]') : null;
    if (!tile) { clearActive(); return; }
    if (tile === host.querySelector('.is-active')) clearActive();
    else setActive(tile);
  });

  var visible = false;
  var reflowing = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (list) {
      list.forEach(function (en) {
        visible = en.isIntersecting;
        if (visible) {
          start();

          if (!DEMO.done) setTimeout(startDemo, 900);
        } else {
          stop();
          stopDemo();
        }
      });
    }, { rootMargin: '200px 0px' }).observe(host);
  } else {
    visible = true;
  }

  build();

  var resizeTimer = 0;
  var builtForWidth = window.innerWidth;
  var builtForWide = window.innerWidth >= 1500;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      var nowWide = window.innerWidth >= 1500;
      if (Math.abs(window.innerWidth - builtForWidth) > 30 || nowWide !== builtForWide) {
        builtForWidth = window.innerWidth;
        builtForWide = nowWide;
        build();
      }
    }, 320);
  });
})();
