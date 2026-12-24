import * as mod from '../js/lanyard.js';
import avatar from '../images/lanyard/bili-avatar.aaf1aa4317.webp';
import qr from '../images/lanyard/bili-share.01564e62e0.webp';
(async function () {
  const host = document.getElementById('heroLanyard');
  if (!host) return;
  const desktop = matchMedia('(min-width:1280px)');

  const button = document.querySelector('.nav-cta');
  function placement() {
    const box = host.getBoundingClientRect();
    const target = button.getBoundingClientRect();
    const width = Math.min(236, Math.max(156, innerWidth * .116));
    return {
      anchor: box.width ? (target.left + target.width / 2 - box.left) / box.width : .9,
      size: width / 918
    };
  }

  const faces = await mod.buildIdCard({
    avatar: avatar,
    qr: qr,
    name: '孤独的red尘', uid: '519223893',
    stats: [['457', '关注'], ['2218', '粉丝'], ['58', '动态']]
  });

  const mini=document.createElement('button');
  mini.type='button';
  mini.className='badge-mini';
  mini.setAttribute('aria-label','点击翻面查看 B 站二维码');
  mini.innerHTML='<img alt="孤独的red尘"><img alt="B 站二维码">';
  mini.children[0].src=faces.front;
  mini.children[1].src=faces.back;
  host.append(mini);
  let drag, moved=false;
  mini.onpointerdown=e=>{
    moved=false;
    drag=[e.clientX,e.clientY];
    mini.setPointerCapture(e.pointerId);
  };
  mini.onpointermove=e=>{
    if(!drag)return;
    const x=e.clientX-drag[0],y=e.clientY-drag[1];
    if(Math.hypot(x,y)>5)moved=true;
    if(!moved)return;
    mini.style.transition='none';
    mini.style.transform='translate('+x+'px,'+y+'px) rotate('+(-x*.1)+'deg)';
  };
  mini.onlostpointercapture=()=>{
    drag=null;
    mini.style.transition='';
    mini.style.transform='';
  };
  mini.onclick=e=>{if(!moved||!e.detail)mini.classList.toggle('flipped')};
  if (!desktop.matches) await new Promise(resolve => desktop.addEventListener('change', resolve, {once:true}));
  try {
  host.__lanyard = mod.createLanyard(host, {
    frontImage: faces.front,
    backImage: faces.back,
    cardColor: '#0d1523',
    cornerRadius: 0.32,
    ...placement(),
    strapLength: 0.46,
    strapWidth: 0.72,
    strapColor: '#0e1822',
    metal: 'silver',
    finish: 'matte',
    gravity: 1,
    damping: 0.56,
    elasticity: 0.58,
    breeze: 0.16,
    intro: false
  });
  } catch(error){ console.warn('3D 吊牌切换为轻量版',error); }
  if(!host.__lanyard) {host.querySelector('canvas')?.remove();return}
  host.classList.add('has-3d');
  const observer = new ResizeObserver(() => {
    if (host.clientWidth) host.__lanyard.update(placement());
  });
  observer.observe(host);
  observer.observe(button);
  observer.observe(document.documentElement);
})();
