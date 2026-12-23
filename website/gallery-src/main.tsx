import {useRef,useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import CircularCarousel from './CircularCarousel'
import shots from './images.json'
import './wall.css'

const categories=['全部','客户反馈','合作反馈']
const order=[11,16,17,14,2,13,18,12,15,19,0,1,3,4,5,6,7,8,9,10,20]
const groups=categories.map((name,i)=>order.map(k=>({...shots[k],title:shots[k].category})).filter(s=>!i||s.category===name))
function Gallery(){
 const [group,select]=useState(0)
 const [index,setIndex]=useState(0)
 const [zoom,setZoom]=useState(false)
 const control=useRef<{step:(d:number)=>void,focus:(i:number)=>void}>(null)
 const [playing]=useState(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [opened,setOpened]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 const view=useRef<HTMLDivElement>(null)
 const start=useRef(0)
 const items=groups[group], shot=items[index]
 function step(d:number){setZoom(false);setIndex((index+d+items.length)%items.length)}
 useEffect(()=>{view.current?.scrollTo(0,0)},[zoom,index])
 return <>
  <header className="wall-head">
    <div><div className="eyebrow">FEEDBACK</div><h1>客户反馈</h1></div>
    <div className="filters">{categories.map((c,i)=><button key={c} aria-pressed={group===i} onClick={()=>{if(group!==i){setIndex(0);select(i)}}}>{c} <small>{groups[i].length}</small></button>)}</div>
  </header>
  <section className="wall">
    <CircularCarousel key={group} items={items} controls={control} preset={items.length===4?'orbit':'cylinder'} intro="rise"
     cardWidth={380} aspectRatio={.83} gap={24} curve={0} tilt={-3} perspective={1100} parallax={.08} stretch={.08}
     autoplay={playing&&!opened?'step':'off'} interval={4.5} cornerRadius={22} fadeColor="#09111d" depthFade={.95}
     onItemClick={(_,i)=>{setIndex(i);setZoom(false);setOpened(true);dialog.current?.showModal()}}/>
  </section>
  <dialog onClose={()=>{setOpened(false);control.current?.focus(index)}} ref={dialog} aria-label="反馈原图" onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}}>
    <div className="tools"><strong>{shot.category} #{String(index+1).padStart(2,'0')}</strong><button onClick={()=>setZoom(!zoom)}>{zoom?'适应屏幕':'放大'}</button><button aria-label="关闭" onClick={()=>dialog.current?.close()}>×</button></div>
    <div ref={view} className={zoom?'view large':'view'} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}
     onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current;if(!zoom&&Math.abs(dx)>60)step(dx>0?-1:1)}}>
      <img key={shot.src} src={shot.src} alt={shot.alt} draggable={false} onClick={()=>setZoom(!zoom)}/>
    </div>
    <div className="pages"><button aria-label="上一张" onClick={()=>step(-1)}>←</button><span>{index+1} / {items.length}</span><button aria-label="下一张" onClick={()=>step(1)}>→</button></div>
  </dialog>
 </>
}
createRoot(document.getElementById('gallery')!).render(<Gallery/>)

