export function mountPhone(home: () => void) {
  const phone=document.querySelector<SVGGElement>('.call-phone')!;
  const cord=document.querySelector<SVGPathElement>('.call-cord')!;
  const stage=phone.ownerSVGElement!;
  const hint=document.querySelector<HTMLElement>('.call-hint')!;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const idle='下拉听筒，返回首页';
  const clamp=(n:number,max:number)=>Math.max(-max,Math.min(n,max));
  let x=0,y=144,vx=0,vy=0,angle=0,spin=0;
  let id=-1,dx=0,dy=0,last=0,frame=0,moved=0,returning=false;
  function draw(){
    const u=x+52*Math.sin(angle), v=y-52*Math.cos(angle);
    const len=Math.hypot(u,v)||1;
    let d='M300 202';
    for(let j=1;j<30;j++){
      const k=j/30, a=(j%2?1:-1)*Math.min(4,len/10);
      d+=' L'+(300+u*k+v/len*a)+' '+(202+v*k-u/len*a);
    }
    cord.setAttribute('d',d+' L'+(300+u)+' '+(202+v));
    phone.setAttribute('transform',`translate(${x} ${y-144}) rotate(${angle*180/Math.PI} 300 346)`);
  }
  function reset(){
    x=angle=vx=vy=spin=0;y=144;returning=false;hint.textContent=idle;draw();
  }
  function tick(t:number){
    frame=0;
    let remaining=Math.min(.05,Math.max(0,(t-last)/1000));last=t;
    while(remaining>0){
      const dt=Math.min(remaining,1/120);remaining-=dt;
      if(id===-1){
        const r=Math.max(1,Math.hypot(x,y));
        const force=245*Math.max(0,r-114)/r;
        vx+=(-x*force-4.9*vx)*dt;
        vy+=(7350-y*force-7*vy)*dt;
        x+=vx*dt;y+=vy*dt;
        if(y<28){y=28;vy=Math.abs(vy)*.45}
      }
      const tilt=clamp(-Math.atan2(x,y-52)-clamp(vx/2100,.42),1.68);
      spin+=((tilt-angle)*380-spin*(id===-1?7:21))*dt;
      angle+=spin*dt;
    }
    draw();
    if(id!==-1 || Math.abs(x)+Math.abs(y-144)+Math.abs(vx)+Math.abs(vy)+Math.abs(angle)*100+Math.abs(spin)>.2)
      frame=requestAnimationFrame(tick);
    else reset();
  }
  function start(){
    cancelAnimationFrame(frame);last=performance.now();frame=requestAnimationFrame(tick);
  }
  function release(go:boolean){
    id=-1;cancelAnimationFrame(frame);frame=0;
    hint.textContent=idle;
    if(reduced.matches){reset();if(go)home();return}
    if(!go){
      if(performance.now()-moved>90)vx=vy=0;
      start();return;
    }
    returning=true;hint.textContent='返回首页';
    const sx=x,sy=y,sa=angle,begin=performance.now();
    function snap(t:number){
      const p=Math.min(1,Math.max(0,(t-begin)/155));
      x=sx*(1-p);y=53+(sy-53)*(1-p*p);angle=sa*(1-p)+.36*Math.sin(p*Math.PI);
      draw();
      if(p<1)frame=requestAnimationFrame(snap);
      else {frame=0;home();setTimeout(reset,500)}
    }
    frame=requestAnimationFrame(snap);
  }
  function local(e:PointerEvent){
    return new DOMPoint(e.clientX,e.clientY).matrixTransform(stage.getScreenCTM()!.inverse());
  }
  phone.addEventListener('pointerdown',e=>{
    if(id!==-1 || e.button!==0 || returning)return;
    e.preventDefault();id=e.pointerId;phone.setPointerCapture(id);
    const p=local(e);dx=p.x-x;dy=p.y-y;moved=e.timeStamp;
    vx=vy=0;if(!reduced.matches)start();
  });
  phone.addEventListener('pointermove',e=>{
    if(e.pointerId!==id)return;
    const p=local(e),dt=Math.max(.008,(e.timeStamp-moved)/1000);
    const nx=clamp(p.x-dx,235),ny=Math.max(12,Math.min(340,p.y-dy));
    vx=clamp(.4*vx+.6*(nx-x)/dt,1200);vy=clamp(.4*vy+.6*(ny-y)/dt,1150);
    x=nx;y=ny;moved=e.timeStamp;
    if(reduced.matches)angle=-Math.atan2(x,Math.max(1,y-52));
    hint.textContent=y>=220?'松手返回首页':'继续下拉';
    draw();
  });
  phone.addEventListener('pointerup',e=>{if(e.pointerId===id)release(y>=220)});
  phone.addEventListener('lostpointercapture',e=>{if(e.pointerId===id)release(false)});
  phone.addEventListener('keydown',e=>{
    if((e.key==='Enter'||e.key===' ')&&!returning&&id===-1){e.preventDefault();release(true)}
  });
  new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting||id!==-1||frame||returning||reduced.matches)return;
    x=-66;y=122;angle=.68;vx=360;start();
  }).observe(stage);
  draw();
}