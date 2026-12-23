import React, {useRef,useState,useEffect} from 'react';
import CardSwap, {Card, type CardSwapHandle} from './CardSwap';
import './SteamDeck.css';

const years = [
  [2026,716,140,10,4],
  [2025,388,91,11,4],
  [2024,350,79,13,4],
  [2023,173,50,16,4],
  [2022,390,67,21,5]
].map(([year,achievements,games,medianA,medianG])=>({
  year,achievements,games,medianA,medianG,
  src:'images/game/steam-'+year+(year===2026?'.png':'.jpg'),
  note:'Steam '+year+' 年度回顾 · '+achievements+' 项成就 / '+games+' 款游戏'
}));

function Counter({value}:{value:number}){
  const node=useRef<HTMLElement>(null);
  useEffect(()=>{
    const el=node.current!;
    if(!el.closest('.active') || matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    let frame=0;
    const start=performance.now();
    function tick(now:number){
      const t=Math.min(1,Math.max(0,(now-start)/850));
      el.textContent=String(Math.round(value*(1-(1-t)**3)));
      if(t<1)frame=requestAnimationFrame(tick);
    }
    tick(start);
    return ()=>cancelAnimationFrame(frame);
  },[value]);
  return <b ref={node} aria-hidden="true">{value}</b>;
}

function Metric({value,median,award=false}:{value:number;median:number;award?:boolean}){
  const label=award?'项成就':'款游戏';
  return <div className={award?'replay-row award':'replay-row games'}>
    <div>
      <span aria-label={value+label}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {award?<path d="M6 3h12v6a6 6 0 0 1-12 0z M6 5H2q0 7 5 7 M18 5h4q0 7-5 7 M12 15v6m-4 0h8"/>:<path d="M8 6h8q4 0 5 5l1 6q-1 4-4 1l-3-3H9l-3 3q-3 3-4-1l1-6q1-5 5-5z M6 11h4m-2-2v4m7-1h.1m2-2h.1"/>}
        </svg>
        <Counter value={value}/> {label}
      </span>
      <span>Steam 中位数 {median}</span>
    </div>
    <div className="replay-meter" aria-hidden="true"><i/><em style={{left:median/value*100+'%'}}/></div>
  </div>;
}

export default function SteamDeck(){
  const deck=useRef<CardSwapHandle>(null);
  const [index,setIndex]=useState(0);
  const current=years[index];
  function enlarge(){
    document.getElementById('steamDeck')!.dispatchEvent(new CustomEvent('steamZoom',{detail:current}));
  }
  const panel=useRef<HTMLDivElement>(null);
  const [visible,setVisible]=useState(false);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    observer.observe(panel.current!);
    return ()=>observer.disconnect();
  },[]);
  return <div className="replay">
    <div ref={panel} className={'replay-info'+(visible?' active':'')} onPointerMove={e=>{
      const el=e.currentTarget, rect=el.getBoundingClientRect();
      el.style.setProperty('--spotX',e.clientX-rect.left+'px');
      el.style.setProperty('--spotY',e.clientY-rect.top+'px');
    }}>
      <div key={current.year+'-'+visible} aria-live="polite" aria-atomic="true">
        <h3>{current.year} <small>STEAM REPLAY</small><span className="replay-char">{"爱就一个字"[index]}</span></h3>
        <Metric value={current.achievements} median={current.medianA} award/>
        <Metric value={current.games} median={current.medianG}/>
      </div>
      <div className="replay-nav">
        <button aria-label="上一张回顾" onClick={()=>deck.current?.prev()}>←</button>
        <span>0{index+1} / 05</span>
        <button aria-label="下一张回顾" onClick={()=>deck.current?.next()}>→</button>
        <button onClick={enlarge}>查看原图 ↗</button>
      </div>
    </div>
    <CardSwap ref={deck} width={580} height={288} cardDistance={36} verticalDistance={42} depth={50}
      skewAmount={2} visibleCards={3} autoplay={false} onChange={setIndex} onCardClick={i=>{if(i===index)enlarge()}}>
      {years.map(y=><Card key={y.year} customClass="replay-card">
        <div>STEAM <strong>{y.year}</strong><span>拖动切换 · 点击放大</span></div>
        <img src={y.src} alt={y.note} draggable={false}/>
      </Card>)}
    </CardSwap>
  </div>
}
