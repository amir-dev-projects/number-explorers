type Props={total:number;removed?:number;maxFrames?:number}
export function TenFrame({total,removed=0,maxFrames=10}:Props){
 const count=Math.max(0,Math.floor(total)),visible=Math.min(count,maxFrames*10),crossed=Math.max(0,Math.min(visible,Math.floor(removed)))
 const frames=Math.max(1,Math.ceil(visible/10))
 return <div className="ten-frame-stack" role="img" aria-label={visible+' counters shown in groups of ten'+(crossed?', with '+crossed+' crossed out':'')}>
  {Array.from({length:frames},(_,frame)=><div className="ten-frame" key={frame}>{Array.from({length:10},(_,cell)=>{const position=frame*10+cell;return <i key={cell} className={position<crossed?'crossed':position<visible?'filled':''}/>})}</div>)}
 </div>
}
