// Shared by the homepage and the music page.
(() => {
  const btn = document.querySelector('.fr-t');
  if (!btn) return;
  const group = btn.closest('.friend');
  const nav = group.closest('nav');
  let pinned = false;
  function set(open, pin = false) {
    pinned = open && pin;
    btn.setAttribute('aria-expanded', String(open));
    group.classList.toggle('expanded', open);
  }
  group.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse' && !pinned) set(true);
  });
  group.addEventListener('pointerleave', () => {
    if (!pinned && !group.contains(document.activeElement)) set(false);
  });
  btn.addEventListener('click', () => set(!pinned, true));
  group.addEventListener('focusout', e => {
    if (!group.contains(e.relatedTarget)) set(false);
  });
  document.addEventListener('click', e => {
    if (!group.contains(e.target) || e.target.closest('a')) set(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !group.classList.contains('expanded')) return;
    e.stopImmediatePropagation();
    set(false);
    btn.focus();
  }, true);
  new MutationObserver(() => set(false)).observe(nav, {attributes:true, attributeFilter:['class']});
})();
