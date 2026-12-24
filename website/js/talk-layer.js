(() => {
  document.addEventListener('click', e => {
    const link=e.target.closest('a[href="join"],a[href="join.html"]');
    if(!link || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if(location.protocol==='file:') return;
    const host=window.top, doc=host.document;
    if(!host.HTMLDialogElement) return;
    e.preventDefault();
    if(doc.getElementById('talk-layer')) return;
    const box=link.getBoundingClientRect();
    let x=box.left+box.width/2, y=box.top+box.height/2;
    if(window.frameElement){
      const frame=window.frameElement.getBoundingClientRect();
      x+=frame.left; y+=frame.top;
    }
    const layer=doc.createElement('dialog'), frame=doc.createElement('iframe');
    layer.id='talk-layer';
    layer.setAttribute('aria-label','联系我吧');
    layer.style.cssText='position:fixed;inset:0;margin:0;padding:0;border:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:#150a0a;overflow:hidden;clip-path:circle(0px at 50% 50%)';
    const style=doc.createElement('style');
    style.textContent='#talk-layer::backdrop{background:transparent}html:has(#talk-layer[open]){overflow:hidden}';
    frame.title='联系我吧';
    frame.style.cssText='display:block;width:100%;height:100%;border:0';
    frame.src=link.href;
    const reduced=host.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const mask=r=>'circle('+r+'px at '+x+'px '+y+'px)';
    const full=()=>mask(Math.hypot(Math.max(x,host.innerWidth-x),Math.max(y,host.innerHeight-y))+2);
    let closing=false;
    async function close(){
      if(closing)return;
      closing=true;
      if(!reduced) await layer.animate([{clipPath:full()},{clipPath:mask(0)}],{duration:335,easing:'cubic-bezier(.2,.75,.3,1)',fill:'forwards'}).finished;
      layer.close();
      layer.remove();
      link.focus({preventScroll:true});
    }
    layer.addEventListener('cancel',ev=>{ev.preventDefault();close()});
    frame.addEventListener('load',()=>{
      if(closing)return;
      frame.contentWindow.addEventListener('talk-close',close);
      layer.style.clipPath='none';
      if(!reduced) layer.animate([{clipPath:mask(0)},{clipPath:full()}],{duration:405,easing:'cubic-bezier(.55,.01,.85,.5)'});
      frame.contentWindow.focus();
    },{once:true});
    layer.append(style,frame);
    doc.body.append(layer);
    layer.showModal();
  });
})();
