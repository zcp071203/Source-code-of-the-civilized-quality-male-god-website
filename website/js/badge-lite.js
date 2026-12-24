(() => {
const loadImage = (cache, url) => {
  if (!url) return Promise.resolve(null);
  const cached = cache.get(url);
  if (cached) return cached;
  const promise = new Promise(resolve => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = url;
  });
  cache.set(url, promise);
  return promise;
};

async function buildIdCard({avatar, qr, name, uid, stats}) {
  const cache = new Map();
  const [photo, share] = await Promise.all([avatar, qr].map(src => loadImage(cache, src)));
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 900;
  const g = c.getContext('2d');
  g.scale(.625,.625);
  const pink = '#ff90b7', mint = '#65efd6', white = '#f5faff', dim = '#b9cce2';
  function box(x,y,w,h,r,color) {
    g.fillStyle = color;
    g.beginPath();
    if (g.roundRect) g.roundRect(x,y,w,h,r); else g.rect(x,y,w,h);
    g.fill();
  }
  function label(str,x,y,size,color,weight=700) {
    g.textAlign = 'center';
    g.font = weight+' '+size+'px StudioLatin,StudioCN,sans-serif';
    g.fillStyle = color;
    g.fillText(str,x,y);
  }
  function base() {
    const sky = g.createLinearGradient(0,0,0,540);
    ['#101627','#354569','#ad779e','#ffb195'].forEach((v,i)=>sky.addColorStop(i/3,v));
    box(0,0,1024,1440,0,'#101c2d');
    box(0,0,1024,540,0,sky);
    for(let i=1;i<55;i++) box(i*197%1024,150+i*i*17%245,5,5,0,'#ffffff85');
    for(let i=0;i<32;i++){
      const y = 386 + Math.sin(i*.55)*52 + (i*23%51);
      box(i*32,y,32,550-y,0,'#534865');
      const h = 478 + Math.sin(i*.37)*42 + i*19%49;
      box(i*32,h,32,560-h,0,'#101c2d');
      if (i%3===1) box(i*32+10,h+22,10,14,0,'#eeb996');
    }
    box(0,540,1024,900,0,'#101c2d');
    g.strokeStyle = '#a7dcff66';
    g.lineWidth = 5;
    g.beginPath(); if (g.roundRect) g.roundRect(14,14,996,1412,67); else g.rect(14,14,996,1412); g.stroke();
    label('BILIBILI',183,112,54,white,900);
    label('LV6',877,112,54,pink,900);
  }
  base();
  box(299,231,426,426,213,'#101c2d');
  const ring = g.createLinearGradient(320,260,680,630);
  ring.addColorStop(0,pink); ring.addColorStop(1,mint);
  box(312,244,400,400,200,ring);
  g.save();
  g.beginPath(); g.arc(512,444,187,0,Math.PI*2); g.clip();
  g.drawImage(photo,325,257,374,374);
  g.restore();
  label(name,512,774,100,white);
  box(229,821,216,84,42,'#543049');
  label('大会员',337,882,52,pink);
  label('UID '+uid,635,881,50,dim,500);
  stats.forEach(([value,title],i)=>{
    const x = 208+i*304;
    label(value,x,1064,94,i===1?pink:white);
    label(title,x,1159,58,dim,500);
    if(i<2) box(x+150,1006,4,130,2,'#33445a');
  });
  box(94,1232,836,136,68,'#163b43');
  label('点击翻面  ·  扫码关注',512,1321,56,mint);
  const front = c.toDataURL();
  base();
  box(83,211,858,858,48,'white');

  g.drawImage(share,312,545,482,482,161,289,702,702);
  label('扫码关注我的 B 站',512,1190,76,white);
  label(name+'  ·  点击返回',512,1320,55,mint);
  return {front,back:c.toDataURL()};
}

(async function () {
  const host = document.getElementById('heroLanyard');
  if (!host || host.querySelector('button')) return;
  const avatar = 'images/lanyard/bili-avatar.aaf1aa4317.webp';
  const qr = 'images/lanyard/bili-share.01564e62e0.webp';
  const faces = await buildIdCard({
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
  if (host.querySelector('button')) return;
  mini.dataset.lite = '';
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

})();
})();
