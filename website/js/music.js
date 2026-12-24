(() => {
 const $=id=>document.getElementById(id);
 const a=$('plA'),btn=$('plBtn'),bar=$('plBar'),deck=$('pl'),label=document.querySelector('.label');
 const seek=bar.parentElement;
 let drag=null, pending=null;
 const duration=()=>Number.isFinite(a.duration)&&a.duration>0?a.duration:303;
 const position=()=>drag?.time ?? pending ?? a.currentTime;
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 let offset=0,cur=-2,leaving=false,seed;
 try{offset=Number(localStorage.getItem('pl-sync'))||0;seed=JSON.parse(sessionStorage.getItem('bgm'))}catch{}
 function save(){
   if(leaving)return;
   try{sessionStorage.setItem('bgm',JSON.stringify({t:a.ended?0:a.currentTime,p:+!a.paused,at:Date.now()}))}catch{}
 }
 a.volume=.7;
 function captions(){
   const time=position()-offset;
   if (cur >= -1 && (cur < 0 || time >= musicLyrics[cur][0]) &&
       (cur + 1 === musicLyrics.length || time < musicLyrics[cur + 1][0])) return;
   let lo = 0, hi = musicLyrics.length;
   while (lo < hi) {
     const mid = (lo + hi) >>> 1;
     if (musicLyrics[mid][0] <= time) lo = mid + 1;
     else hi = mid;
   }
   const i = lo - 1;
   if(i===cur)return;
   cur=i;
   $('plCn').textContent=i<0?'一首 BIG 的歌送给你，不管你喜不喜欢 OVO':musicLyrics[i][1];
   $('plEn').textContent=i<0?'Juicy · Ready to Die':musicLyrics[i][2];
   if(!reduced.matches)$('plLyr').animate([{opacity:.4,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:185});
 }
 function sync(delta){
   offset=Math.round((offset+delta)*10)/10;
   $('plSyncVal').textContent='字幕同步 '+offset.toFixed(1)+'s';
   try{localStorage.setItem('pl-sync',offset)}catch{}
   captions();
 }
 $('plSyncE').onclick=()=>sync(-.1);
 $('plSyncL').onclick=()=>sync(.1);
 sync(0);
 const canvas=$('wave'),ctx=canvas.getContext('2d');
 let ac,analyser,bins;

 function analyse(){
   if(!window.AudioContext)return;
   try{
     if(!ac){
       ac=new AudioContext();
       analyser=ac.createAnalyser();analyser.fftSize=512;
       analyser.smoothingTimeConstant=.7;
       bins=new Uint8Array(analyser.frequencyBinCount);
       analyser.connect(ac.destination);
       ac.createMediaElementSource(a).connect(analyser);
     }
     ac.resume().catch(()=>{});
   }catch{}
 }
 let frame=0,last=0,rotation=-24,speed=0,energy=0;
 const levels=new Float32Array(62);
 function wave(){
   const w=canvas.width,h=canvas.height;
   ctx.clearRect(0,0,w,h);
   const t=position(),progress=t/duration();
   const dx=w/levels.length;
   if(analyser && energy>.005)analyser.getByteFrequencyData(bins);
   for(let i=0;i<levels.length;i++){
     const x=i/levels.length;
     const phase=x*10.4-t*2.8;
     const signal=bins?bins[2+Math.floor(x*x*145)]/255:.62;
     const shape=Math.abs(Math.sin(phase)*.72+Math.sin(phase*1.82+1)*.26);
     const want=.055+.095*shape+energy*(.23+.64*signal)*shape;
     levels[i]=levels[i]===0?want:levels[i]+(want-levels[i])*.32;
     const size=levels[i]*h;
     ctx.fillStyle=x<progress?'#ab3517':'#171416';
     ctx.fillRect((i+.18)*dx,(h-size)/2,.55*dx,size);
   }
 }
 new ResizeObserver(()=>{
   const r=Math.min(2,devicePixelRatio);
   canvas.width=canvas.clientWidth*r;canvas.height=canvas.clientHeight*r;wave();
 }).observe(canvas);
 const nowLabel = $('plNow');
 function update(){
   const t=position();
   bar.value=t;
   seek.style.setProperty('--position', Math.min(100,100*t/duration())+'%');
   const stamp = fmt(t);
   if (nowLabel.textContent !== stamp) nowLabel.textContent = stamp;
   if (bar.getAttribute('aria-valuetext') !== stamp) bar.setAttribute('aria-valuetext',stamp);
   captions();
   if(!frame)wave();
 }
 function tick(now){
   const dt=Math.min(.06,(now-last)/1000);last=now;
   const active=!a.paused && !a.ended && a.readyState>=3;
   speed+=((active?1:0)-speed)*(1-Math.exp(-dt*(active?7:4.5)));
   energy+=((active?1:0)-energy)*(1-Math.exp(-dt*8));
   rotation=(rotation+dt*74*speed)%360;
   label.style.transform='rotate('+rotation+'deg)';
   wave();captions();
   frame=!reduced.matches && (!a.paused||speed>.003)?requestAnimationFrame(tick):0;
 }
 function state(){
   const on=!a.paused;
   if(on)$('resumeHint').hidden=true;
   deck.classList.toggle('playing',on);
   btn.setAttribute('aria-label',on?'暂停':'播放');
   btn.setAttribute('aria-pressed',String(on));
   if(!frame&&!reduced.matches)frame=requestAnimationFrame(tick);
   save();
 }
 function play(){a.play().catch(()=>{state()})}
 function toggle(){
   if(a.paused){analyse();play()}else a.pause();
   if(!reduced.matches)for(const delay of [0,140,280]){
     const ring=document.createElement('i');
     ring.className='ring';ring.style.animationDelay=delay+'ms';
     btn.appendChild(ring);setTimeout(()=>ring.remove(),1400);
   }
 }
 btn.onclick=toggle;
 const magnet=btn.parentElement;
 magnet.onpointermove=e=>{
   if(reduced.matches||e.pointerType==='touch')return;
   const r=magnet.getBoundingClientRect();
   btn.style.translate=(e.clientX-r.left-r.width/2)*.32+'px '+(e.clientY-r.top-r.height/2)*.32+'px';
 };
 magnet.onpointerleave=()=>btn.style.translate='';
 for(const type of ['play','pause','ended'])a.addEventListener(type,state);
 a.ontimeupdate=update;
 a.onseeked=()=>{update();save()};
 a.onerror=()=>{$('plCn').textContent='音频加载失败，请刷新后重试'};
 // Preview the waveform while dragging. Seek once on release so timeupdate
 // and slow network responses cannot drag the thumb back mid-gesture.
 function commit(time){
   const t=Math.max(0,Math.min(duration(),time));
   if(a.readyState<1){
     pending=t;
     if(a.networkState===0)a.load();
   } else {
     pending=null;
     a.currentTime=t;
     save();
   }
   update();
 }
 function preview(e){
   if(!drag || drag.id!==e.pointerId)return;
   const r=bar.getBoundingClientRect();
   drag.time=duration()*Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));
   update();
 }
 function finish(e){
   if(!drag || e.pointerId!==drag.id)return;
   const accepted=e.type==='pointerup';
   if(accepted)preview(e);
   const t=drag.time;
   drag=null;
   seek.classList.remove('scrubbing');
   if(bar.hasPointerCapture(e.pointerId))bar.releasePointerCapture(e.pointerId);
   if(accepted)commit(t);else update();
 }
 if(window.PointerEvent && bar.setPointerCapture){
   bar.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0||drag)return;
     e.preventDefault();
     bar.focus({preventScroll:true});
     bar.setPointerCapture(e.pointerId);
     drag={id:e.pointerId,time:position()};
     seek.classList.add('scrubbing');
     preview(e);
   };
   bar.onpointermove=preview;
   bar.onpointerup=bar.onpointercancel=bar.onlostpointercapture=finish;
 }
 bar.oninput=()=>{if(!drag)commit(+bar.value)};
 bar.onkeydown=e=>{
   if(drag)return;
   const keys={ArrowLeft:position()-5,ArrowRight:position()+5,Home:0,End:duration()};
   if(Object.prototype.hasOwnProperty.call(keys,e.key)){e.preventDefault();commit(keys[e.key])}
 };
 const metadata=()=>{if(isFinite(a.duration)){bar.max=a.duration;$('plDur').textContent=fmt(a.duration)}};
 a.onloadedmetadata=metadata;a.ondurationchange=metadata;metadata();
 function restore(s){
   if(pending!==null){commit(pending);return}
   if(!s||a.error)return;
   const gap=s.p?Math.min(5,Math.max(0,(Date.now()-s.at)/1000)):0;
   a.currentTime=Math.min(a.duration||303,(s.t||0)+gap);
   if(s.p)a.play().catch(()=>{
     state();
     btn.setAttribute('aria-label','继续播放');
     $('resumeHint').hidden=false;
   });else a.pause();
   update();
 }
 if(a.readyState>=1)restore(seed);else a.addEventListener('loadedmetadata',()=>restore(seed),{once:true});
 addEventListener('pagehide',()=>{save();leaving=true;a.pause()});
 addEventListener('pageshow',e=>{if(e.persisted){leaving=false;try{restore(JSON.parse(sessionStorage.getItem('bgm')))}catch{}}});
 try{
   navigator.mediaSession.metadata=new MediaMetadata({title:'Juicy',artist:'The Notorious B.I.G.',album:'Ready to Die (2005 Remaster)',artwork:[{src:'images/game/juicy-cd.594788fc17.webp'}]});
   navigator.mediaSession.setActionHandler('play',play);
   navigator.mediaSession.setActionHandler('pause',()=>a.pause());
 }catch{}
 function menu(open){
   $('navToggle').setAttribute('aria-expanded',String(open));$('navMenu').classList.toggle('open',open);
 }
 $('navToggle').onclick=()=>menu(!$('navMenu').classList.contains('open'));
 document.addEventListener('click',e=>{if(!e.target.closest('.nav'))menu(false)});
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape')menu(false);
   if(e.code==='Space'&&e.target===document.body){e.preventDefault();if(!e.repeat)toggle()}
 });
 $('genres').onclick=()=>{$('styles').showModal();$('gwBody').focus()};
 const notes=['《Juicy》正在这儿。听听鼓点之间，说唱是怎么踩着节奏进来的。','听人声怎么在拍子前后游走，尾音里常常还藏着一小段旋律。','留一点底噪和不太规整的鼓点，像从旧磁带里翻出来的声音。','同一段旋律，每次即兴接下去都可能不一样。','先跟着贝斯点头，再听吉他在节拍的空隙里打响。','一个字能唱出好几层情绪，试着跟一遍主唱的转音。','每一拍都有底鼓，四拍一圈，很容易就跟着跳起来。','把注意力从节拍挪开，听声音怎样一点点铺满空间。','复古合成器和电子鼓，像夜里开车经过一排霓虹灯。','明亮的和弦、流动的贝斯，很适合傍晚坐在靠窗的位置听。'];
 createOptionWheel($('gwBody'),{items:['Hip-Hop','R&B','Lo-Fi','Jazz','Funk','Soul','House','Ambient','Synthwave','City Pop'],textColor:'#6d5640',activeColor:'#191314',spacing:2.2,loop:true,onChange:i=>$('genreInfo').textContent=notes[i]});
})();
