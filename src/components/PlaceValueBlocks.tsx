type Props={value:number;compact?:boolean}
export function PlaceValueBlocks({value,compact=false}:Props){
 const safe=Math.max(0,Math.floor(value)),hundreds=Math.floor(safe/100),tens=Math.floor(safe%100/10),ones=safe%10
 const description=[hundreds+' hundreds',tens+' tens',ones+' ones'].join(', ')
 return <div className={compact?'place-value-blocks compact':'place-value-blocks'} aria-label={safe+' represented as '+description}>
  <div className="place-value-part hundreds"><span>HUNDREDS</span><div>{Array.from({length:hundreds},(_,i)=><i className="pv-hundred-block" key={i}/>)}</div><strong>{hundreds}</strong></div>
  <div className="place-value-part tens"><span>TENS</span><div>{Array.from({length:tens},(_,i)=><i className="pv-ten-rod" key={i}/>)}</div><strong>{tens}</strong></div>
  <div className="place-value-part ones"><span>ONES</span><div>{Array.from({length:ones},(_,i)=><i className="pv-one-cube" key={i}/>)}</div><strong>{ones}</strong></div>
 </div>
}
