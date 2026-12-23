(function () {
  'use strict';

  var LINKS = {
    github: 'https://github.com/zcp071203?tab=repositories',
    bili: 'https://space.bilibili.com/519223893',
    telegram: 'https://t.me/+O0xcKOoawmo3NDZl'
  };

  var ITEMS = [
    { key: 'github', src: 'images/contact/soc-github.webp', label: 'GitHub' },
    { key: 'bili', src: 'images/contact/soc-bili.svg', label: '哔哩哔哩' },
    { key: 'telegram', src: 'images/contact/soc-telegram.svg', label: 'Telegram' }
  ];

  if (document.querySelector('.soc-dock')) return;

  var CSS = ''
    + '.soc-dock{position:fixed;right:18px;bottom:18px;z-index:8700;'
    + 'display:flex;flex-direction:column;align-items:center;gap:8px;'
    + 'opacity:0;transform:translateY(8px);transition:opacity .5s ease,transform .5s cubic-bezier(.22,1,.36,1)}'
    + '.soc-dock.in{opacity:1;transform:none}'
    + '.soc-dock .soc-i{display:block;width:40px;height:40px;line-height:0;'
    + 'opacity:.84;transition:opacity .28s ease,transform .28s cubic-bezier(.22,1,.36,1),filter .28s ease}'
    + '.soc-dock a.soc-i{cursor:pointer}'
    + '.soc-dock .soc-i img{width:100%;height:100%;display:block;-webkit-user-drag:none}'
    + '.soc-dock .soc-i:hover,.soc-dock .soc-i:focus-visible{opacity:1;transform:translateY(-2px);'
    + 'filter:brightness(1.22) drop-shadow(0 0 10px rgba(78,225,193,.5));outline:none}'
    + '.soc-dock .soc-tag{font-family:StudioMono,StudioCN,monospace;'
    + 'font-size:9.5px;line-height:1;letter-spacing:.2em;text-indent:.2em;'
    + 'color:rgba(176,190,209,.66);transition:color .28s ease;writing-mode:horizontal-tb}'
    + '.soc-dock:hover .soc-tag{color:rgba(78,225,193,.72)}'
    + '@media (max-width:600px){'
    + '.soc-dock{right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));gap:6px}'
    + '.soc-dock .soc-i{width:30px;height:30px}'
    + '.soc-dock .soc-tag{font-size:9px}'
    + '}'
    + '@media (prefers-reduced-motion:reduce){'
    + '.soc-dock{transition:opacity .3s}'
    + '.soc-dock .soc-i{transition:opacity .2s}'
    + '}';

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  var dock = document.createElement('div');
  dock.className = 'soc-dock';
  dock.setAttribute('aria-label', '联系我');

  ITEMS.forEach(function (it) {
    var href = LINKS[it.key];
    var node;
    if (href && href !== '#') {
      node = document.createElement('a');
      node.href = href;
      node.target = '_blank';
      node.rel = 'noopener noreferrer';
    } else {
      node = document.createElement('span');
      node.setAttribute('role', 'img');
    }
    node.className = 'soc-i';
    node.setAttribute('aria-label', it.label);
    node.title = it.label;
    var img = document.createElement('img');
    img.src = it.src;
    img.alt = it.label;
    img.decoding = 'async';
    img.width = 40;
    img.height = 40;
    node.appendChild(img);
    dock.appendChild(node);
  });

  var tag = document.createElement('span');
  tag.className = 'soc-tag';
  tag.textContent = '联系';
  dock.appendChild(tag);

  var barEl = document.querySelector('.bar');
  var place = function () {
    var base = 18;
    if (barEl) {
      var cs = getComputedStyle(barEl);
      var h = barEl.getBoundingClientRect().height;
      if (cs.display !== 'none' && cs.position === 'fixed' && h > 0) base = Math.round(h + 14);
    }

    if (innerWidth <= 600 && base === 18) base = 10;
    dock.style.bottom = base + 'px';
  };

  var mount = function () {
    document.body.appendChild(dock);
    place();
    addEventListener('resize', place, { passive: true });
    requestAnimationFrame(function () { dock.classList.add('in'); });
  };

  if (document.body) mount();
  else addEventListener('DOMContentLoaded', mount);
})();
