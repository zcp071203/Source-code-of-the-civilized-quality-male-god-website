(() => {
  const $=id=>document.getElementById(id);
  const wrap=document.querySelector('.wrap'), exit=$('exit'), zoom=$('zoom');
  let panel='', previous, opener;
  function show(id){
    if(!panel) previous=document.activeElement;
    panel=id;
    $('talk').hidden=!!id;
    wrap.hidden=!id;
    for(const name of ['contact','cooperate']) $(name).hidden=name!==id;
    exit.textContent=id?'← BACK':'CLOSE ×';
    exit.setAttribute('aria-label',id?'返回联系页':'关闭联系页');
    scrollTo(0,0);
    if(id) exit.focus({preventScroll:true});
    else previous?.focus({preventScroll:true});
  }
  const viewer = photoViewer(zoom, () => {
    talk.inert=wrap.inert=exit.inert=false;
    opener?.focus({preventScroll:true});
  });
  function close(){
    if(zoom.classList.contains('open')){
      viewer.close();
    }else if(panel) show('');
    else if(parent!==window) window.dispatchEvent(new Event('talk-close'));
    else location.href='index.html?back=1';
  }
  exit.onclick=close;
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();close()}
  });
  $('platforms').append(...Array.from(document.querySelectorAll('.ct'),card=>{
    const button=document.createElement('button');
    button.textContent=card.querySelector('.ct-n').firstChild.textContent;
    function open(event){
      opener=document.activeElement;
      $('zoomImg').src=card.dataset.zoom;
      $('zoomImg').alt=card.querySelector('img').alt;
      viewer.open(event.currentTarget); talk.inert=wrap.inert=exit.inert=true;
      $('zoomClose').focus();
    }
    card.onclick=button.onclick=open;
    return button;
  }));
  const all=document.createElement('button');
  all.textContent='全部 ↗';
  all.onclick=()=>show('contact');
  $('platforms').append(all);
  zoom.onclick=close;
  document.querySelector('[data-panel]').onclick=()=>show('cooperate');
  document.querySelector('.join-card').onclick=e=>{e.preventDefault();show('contact')};
  let timer;
  $('copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText($('mail').textContent);
      $('copy').textContent='已复制';
    }catch{
      const range=document.createRange();
      range.selectNodeContents($('mail'));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      $('copy').textContent='请复制';
    }
    clearTimeout(timer);
    timer=setTimeout(()=>$('copy').textContent='COPY',1800);
  };
  if(['#cooperate','#contact'].includes(location.hash))show(location.hash.slice(1));
})();
