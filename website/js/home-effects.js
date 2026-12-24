(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width:1280px)');
  const cursor = matchMedia('(pointer:fine)');
  const limited = navigator.connection?.saveData || navigator.deviceMemory <= 2;
  document.documentElement.classList.toggle('light-effects', !!limited);
  const requested = new Set();
  function load(file) {
    if (requested.has(file)) return;
    requested.add(file);
    const script = document.createElement('script');
    script.src = 'js/' + file + '.js';
    script.fetchPriority = 'low';
    script.onerror = () => {
      requested.delete(file);
      if (file === 'badge.bundle') load('badge-lite');
    };
    document.body.append(script);
  }
  const host = document.getElementById('heroLanyard');
  const watch = new MutationObserver(() => {
    if (host.querySelector('.badge-mini:not([data-lite])')) {
      host.querySelector('[data-lite]')?.remove();
      watch.disconnect();
    }
  });
  watch.observe(host,{childList:true});
  function badge() {
    if (document.hidden || host.getBoundingClientRect().bottom <= 0) return;
    if (desktop.matches && !motion.matches && !limited) load('badge.bundle');
    else if (!requested.has('badge.bundle')) load('badge-lite');
  }
  function enhance() {
    if (document.hidden || motion.matches || limited) return;
    load('waves.bundle');
    if (cursor.matches) setTimeout(() => load('glow-cursor'), 180);
  }
  function begin() {
    badge();
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) badge();
    }).observe(host);
    desktop.addEventListener('change', badge);
    function update() {badge();enhance();}
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    cursor.addEventListener('change', enhance);
    if ('requestIdleCallback' in window) requestIdleCallback(enhance,{timeout:900});
    else setTimeout(enhance,220);
  }
  if (document.documentElement.classList.contains('intro-pending'))
    document.addEventListener('intro:done', begin, {once:true});
  else begin();

  // Pause only decorative loops. Entrance and page-turn animations must finish.
  const loops = new IntersectionObserver(entries => {
    for (const entry of entries)
      entry.target.classList.toggle('motion-paused', !entry.isIntersecting);
  }, {rootMargin:'60px'});
  document.querySelectorAll('.hl,.entry,.gift,.cat,.caret').forEach(el => loops.observe(el));
})();
