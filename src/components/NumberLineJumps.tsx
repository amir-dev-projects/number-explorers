type Props={start:number;jumps:number;direction?:'forward'|'backward'}
function splitIntoPlaceValueJumps(value:number):number[]{
 const parts:number[]=[]
 let remaining=Math.max(0,Math.floor(value))
 while(remaining>0){const part=remaining>=100?100:remaining>=10?10:1;parts.push(part);remaining-=part}
 return parts
}
export function NumberLineJumps({start,jumps,direction='forward'}:Props){
 const parts=splitIntoPlaceValueJumps(jumps),end=direction==='forward'?start+jumps:start-jumps,sign=direction==='forward'?'+':'−'
 return <div className="number-line-chips" role="img" aria-label={'Start at '+start+', '+(direction==='forward'?'add ':'subtract ')+jumps+', finish at '+end}>
  <b>{start}</b>{parts.map((part,i)=><span key={i}>{sign+part}</span>)}<strong>{end}</strong>
 </div>
}
