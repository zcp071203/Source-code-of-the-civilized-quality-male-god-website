(() => {
  if (window !== top || window.__bgmBooted) return;
  window.__bgmBooted = 1;
  if (document.getElementById('plA')) return;

  const SRC = 'audio/juicy.mp3';
  const KEY = 'bgm';

  const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (_) { return null; } };
  const save = (t, playing) => {
    try { sessionStorage.setItem(KEY, JSON.stringify({ t: +t.toFixed(2), at: Date.now(), p: playing ? 1 : 0 })); } catch (_) {}
  };

  const st0 = load();

  if (!st0 || (!st0.p && st0.t < 1)) return;

  const CSS = `
  #bgmPill{position:fixed;right:18px;bottom:18px;z-index:8800;display:flex;align-items:center;gap:9px;
    padding:8px 9px 8px 10px;border-radius:999px;color:#E8EDF5;
    background:rgba(13,18,30,.84);border:1px solid rgba(78,225,193,.22);
    box-shadow:0 10px 30px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.06);
    -webkit-backdrop-filter:blur(14px) saturate(1.25);backdrop-filter:blur(14px) saturate(1.25);
    font:500 12px/1.2 var(--sans);
    opacity:0;transform:translateY(10px);transition:opacity .35s ease,transform .35s cubic-bezier(.2,.8,.2,1),border-color .3s}
  #bgmPill.in{opacity:1;transform:translateY(0)}
  #bgmPill:hover{border-color:rgba(78,225,193,.4)}
  #bgmPill .bgm-disc{position:relative;flex:0 0 26px;width:26px;height:26px;border-radius:50%;
    background:
      repeating-radial-gradient(circle at 50% 50%,rgba(255,255,255,.22) 0 .5px,transparent .5px 2.5px),
      radial-gradient(circle at 50% 50%,#5B4363 0 20%,#1B1424 21%,#0E0B14 100%);
    box-shadow:0 0 0 1px rgba(255,255,255,.16),0 0 10px rgba(192,140,255,.18);
    animation:bgmSpin 3.6s linear infinite}
  #bgmPill .bgm-disc::after{content:"";position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;
    border-radius:50%;background:#4EE1C1;box-shadow:0 0 8px rgba(78,225,193,.8)}
  #bgmPill.is-paused .bgm-disc{animation-play-state:paused;filter:brightness(.86)}
  @keyframes bgmSpin{to{transform:rotate(360deg)}}
  #bgmPill .bgm-tx{display:flex;flex-direction:column;gap:1px;min-width:0}
  #bgmPill .bgm-tx b{font-size:12px;font-weight:800;letter-spacing:.01em;white-space:nowrap}
  #bgmPill .bgm-tx em{font-style:normal;font-size:9.5px;color:rgba(232,237,245,.5);letter-spacing:.04em;white-space:nowrap}
  #bgmPill .bgm-btn{flex:0 0 auto;width:26px;height:26px;border-radius:50%;cursor:pointer;
    border:1px solid rgba(78,225,193,.35);background:rgba(78,225,193,.12);color:#4EE1C1;
    font:700 10px/1 var(--sans);display:grid;place-items:center;padding:0;
    transition:background .25s,border-color .25s,transform .2s}
  #bgmPill .bgm-btn:hover{background:rgba(78,225,193,.24);border-color:rgba(78,225,193,.6)}
  #bgmPill .bgm-btn:active{transform:scale(.9)}
  #bgmPill.need-tap{border-color:rgba(255,201,60,.5);animation:bgmPulse 2.2s ease-in-out infinite}
  #bgmPill.need-tap .bgm-tx em{color:rgba(255,201,60,.9)}
  #bgmPill.need-tap .bgm-btn{border-color:rgba(255,201,60,.6);background:rgba(255,201,60,.14);color:#FFC93C}
  @keyframes bgmPulse{0%,100%{box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 0 0 rgba(255,201,60,.28)}
    50%{box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 0 7px rgba(255,201,60,0)}}
  @media (max-width:640px){
    #bgmPill{right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));gap:8px;padding:7px 8px 7px 9px}
    #bgmPill .bgm-disc{flex-basis:22px;width:22px;height:22px}
    #bgmPill .bgm-tx b{font-size:11px}
    #bgmPill .bgm-tx em{font-size:9px}
    #bgmPill .bgm-btn{width:24px;height:24px}
  }
  @media (prefers-reduced-motion:reduce){
    #bgmPill .bgm-disc{animation:none}
    #bgmPill.need-tap{animation:none}
  }`;
  const stEl = document.createElement('style');
  stEl.textContent = CSS;
  document.head.appendChild(stEl);

  const pill = document.createElement('div');
  pill.id = 'bgmPill';
  pill.setAttribute('role', 'region');
  pill.setAttribute('aria-label', '背景音乐');
  pill.innerHTML = '<i class="bgm-disc" aria-hidden="true"></i>' +
    '<a class="bgm-tx" href="music.html" style="color:inherit;text-decoration:none"><b>Juicy</b><em>BGM 播放中</em></a>' +
    '<button type="button" class="bgm-btn" aria-label="暂停背景音乐">❚❚</button>';
  const btn = pill.querySelector('.bgm-btn');
  const note = pill.querySelector('.bgm-tx em');

  const a = new Audio();
  a.preload = 'auto';
  a.volume = 0.7;
  a.src = SRC;

  let live = false;
  let leaving = false;

  const syncUI = () => {
    const paused = a.paused;
    pill.classList.toggle('is-paused', paused);
    btn.textContent = paused ? '▶' : '❚❚';
    btn.setAttribute('aria-label', paused ? '播放背景音乐' : '暂停背景音乐');
    if (!paused) { pill.classList.remove('need-tap'); note.textContent = 'BGM 播放中'; }
    else if (!pill.classList.contains('need-tap')) note.textContent = '已暂停';
  };
  const needTap = () => {
    pill.classList.add('need-tap', 'is-paused');
    btn.textContent = '▶';
    btn.setAttribute('aria-label','继续播放');
    note.textContent = '点一下继续放';
  };

  const seekRecorded = () => {
    const s = load();
    if (!s || !(s.t > 1)) return;
    const gap = Math.min(Math.max(0, (Date.now() - (s.at || Date.now())) / 1000), 5);
    let tg = s.t + (s.p ? gap : 0);
    if (isFinite(a.duration) && a.duration > 0) tg = Math.min(tg, a.duration - 1);
    try { a.currentTime = tg; } catch (_) {}
  };

  btn.addEventListener('click', () => {
    if (a.paused) {
      seekRecorded();
      live = true;
      a.play().then(() => save(a.currentTime, true)).catch(needTap);
    } else a.pause();
  });

  a.addEventListener('play', () => { live = true; save(a.currentTime, true); syncUI(); });
  a.addEventListener('pause', () => { if (!leaving) save(a.currentTime, false); syncUI(); });

  const tick = () => { if (live && !a.paused) save(a.currentTime, true); };
  setInterval(tick, 500);
  addEventListener('pagehide', () => { leaving = true; if (!a.paused) save(a.currentTime, true); });
  addEventListener('beforeunload', () => { leaving = true; if (!a.paused) save(a.currentTime, true); });

  const resume = () => {
    const s = st0;

    const gap = Math.min(Math.max(0, (Date.now() - (s.at || Date.now())) / 1000), 5);
    let target = (s.t || 0) + (s.p ? gap : 0);
    if (isFinite(a.duration) && a.duration > 0) target = Math.min(target, a.duration - 1);

    const start = () => {
      live = true;
      if (s.p) a.play().catch(needTap);
      else syncUI();
    };

    if (target > 1) {
      try { a.currentTime = target; } catch (_) {}
      if (Math.abs(a.currentTime - target) < 1) { start(); return; }

      let done = false;
      const go = () => { if (done) return; done = true; start(); };
      a.addEventListener('seeked', go, { once: true });
      setTimeout(go, 800);
    } else start();
  };

  if (a.readyState >= 3) resume();
  else {
    a.addEventListener('canplay', resume, { once: true });
    setTimeout(() => { if (!live) resume(); }, 3000);
  }

  const mount = () => {
    document.body.appendChild(pill);

    const barEl = document.querySelector('.bar');
    const place = () => {
      pill.style.bottom = '';
      let base = 18;
      if (barEl) {
        const cs = getComputedStyle(barEl);
        const h = barEl.getBoundingClientRect().height;
        if (cs.display !== 'none' && cs.position === 'fixed' && h > 0) base = Math.round(h + 14);
      }

      const dock = document.querySelector('.soc-dock');
      if (dock) {
        const dh = dock.getBoundingClientRect().height;
        if (dh > 0) base += Math.round(dh + 12);
      }
      pill.style.bottom = base + 'px';
    };
    place();
    addEventListener('resize', place, { passive: true });
    requestAnimationFrame(() => pill.classList.add('in'));
    syncUI();
  };
  if (document.body) mount();
  else addEventListener('DOMContentLoaded', mount);
})();
