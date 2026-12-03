import {useMemo,useState} from 'react'
import type {Grade} from './data/lessons'
import {copy,makeQuestion,unitOrder,units} from './data/measurement'
import type {MeasureUnit} from './data/measurement'
import {ReadAloudButton} from './components/ReadAloudButton'

const image=import.meta.env.BASE_URL+'images/adventure-map.webp'
type Props={grade:Grade;initialUnit?:MeasureUnit;onSkillAttempt:(key:string,correct:boolean)=>void;onComplete:()=>void;onBack:()=>void}
export function MeasurementWorld({grade,initialUnit='length',onSkillAttempt,onComplete,onBack}:Props){
 const [unit,setUnit]=useState<MeasureUnit>(initialUnit),[index,setIndex]=useState(0),[answer,setAnswer]=useState<string|null>(null),[hint,setHint]=useState(false),[sessionSize,setSessionSize]=useState(60),[completed,setCompleted]=useState(false)
 const lesson=copy[grade][unit]
 const bank=useMemo(()=>Array.from({length:60},(_,i)=>makeQuestion(grade,unit,i)),[grade,unit])
 const current=bank[index],correct=answer===current.answer,skillKey='measurement-'+grade+'-'+unit
 function reset(next:MeasureUnit){setUnit(next);setIndex(0);setAnswer(null);setHint(false);setCompleted(false)}
 function choose(option:string){if(answer!==null)return;setAnswer(option);onSkillAttempt(skillKey,option===current.answer)}
 function next(){if(index+1>=sessionSize){setCompleted(true);onComplete();return}setIndex(x=>x+1);setAnswer(null);setHint(false)}
 const maxValue=Math.max(1,...current.items.map(x=>x.value))
 return <section className="lesson-page measurement-module">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">MEASUREMENT & UNITS · {grade.toUpperCase()}</span><h1>Measure the world around you.</h1><p>Explore seven kinds of measurement with pictures, experiments and everyday challenges.</p></div>
  <div className="module-hero measurement-hero"><img src={image} alt="The Number Explorers companions explore and measure their world"/><div><strong>Let's investigate together.</strong><span>{lesson.story}</span></div></div>
  <div className="measurement-unit-tabs">{unitOrder.map((key,i)=><button type="button" key={key} className={unit===key?'active':''} aria-pressed={unit===key} onClick={()=>reset(key)}><span>{i+1}</span>{units[key].name}</button>)}</div>
  <section className="measurement-teaching"><div><span className="visual-label">WHAT YOU WILL DISCOVER</span><h2>{lesson.title}</h2><p>{units[unit].focus}</p><p>{lesson.explain}</p><ReadAloudButton text={[lesson.title,lesson.story,units[unit].focus,lesson.explain,lesson.example].join('. ')} label="Read lesson aloud"/></div><div className="measurement-example"><span className="visual-label">A WORKED EXAMPLE</span><p>{lesson.example}</p><strong>{grade==='Kindergarten'?'Use objects and compare':grade==='Grade 1'?'Use equal units and simple tools':'Choose a suitable unit and check'}</strong></div></section>
  <div className="number-session-picker measurement-session"><span>Choose a practice length</span><div>{[10,30,60].map(size=><button type="button" key={size} className={sessionSize===size?'active':''} onClick={()=>{setSessionSize(size);setIndex(0);setAnswer(null);setCompleted(false)}}>{size} challenges</button>)}</div></div>
  <div className="practice-round-track"><i style={{width:((index+(completed?1:0))/sessionSize*100)+'%'}}/></div>
  {completed?<section className="measurement-complete"><span className="visual-label">SESSION COMPLETE</span><h2>You measured carefully.</h2><p>You completed {sessionSize} challenges in {units[unit].name.toLowerCase()}. Try another measurement adventure or return later to practise again.</p><button type="button" className="primary-button" onClick={()=>reset(unit)}>Practise this step again</button></section>:<section className="practice-card measurement-practice">
   <div className="practice-card-top"><span>{current.kind}</span><strong>Challenge {index+1} of {sessionSize}</strong></div>
   <h2>{current.prompt}</h2><ReadAloudButton text={[current.prompt,...current.options].join('. ')} label="Read question and choices"/>
   {current.model==='thermometer'?<div className="measurement-special-visual thermometer-visual">{current.items.map(item=><div className="thermometer-card" key={item.label}><strong>{item.label}</strong><div className="thermometer-scale"><span>35°</span><span>25°</span><span>15°</span><span>5°</span><span>−5°</span><div className="thermometer-tube"><i style={{height:Math.max(8,Math.min(100,(item.value+5)/40*100))+'%'}}/></div></div><b>{item.display||item.value+'°C'}</b></div>)}</div>:current.model==='speed'?<div className="measurement-special-visual speed-visual">{current.items.map(item=><div className="speed-lane" key={item.label}><strong>{item.label}</strong><div className="speed-track"><i style={{width:Math.max(12,item.value/maxValue*100)+'%'}}/><span>{item.label==='Walker'?'WALK':item.label==='Cyclist'?'BIKE':item.label}</span></div><b>{item.display||item.value+' '+item.unit}</b></div>)}</div>:current.model==='area'?<div className="measurement-special-visual area-visual">{current.items.map(item=><div className="area-card" key={item.label}><strong>{item.label}</strong><div className="area-grid" style={{gridTemplateColumns:'repeat('+Math.max(1,item.columns||1)+',minmax(0,1fr))'}}>{Array.from({length:Math.min(36,item.value)},(_,i)=><i key={i}/>)}</div><b>{item.display||item.value+' '+item.unit}</b></div>)}</div>:<div className={'measurement-model '+current.model} aria-label="Measurement model">{current.items.map((item,i)=><div className="measurement-item" key={item.label}><strong>{item.label}</strong>{current.model==='bars'?<div className="measure-bar-track"><i style={{width:Math.max(12,item.value/maxValue*100)+'%'}}/></div>:current.model==='containers'?<div className="measure-container"><i style={{height:Math.max(12,item.value/maxValue*100)+'%'}}/></div>:current.model==='balance'?<div className="measure-weight"><i style={{transform:'translateY('+(i===0?5:0)+'px)'}}/></div>:<div className="measure-tool-value">{item.value}</div>}<span>{item.display||item.value+' '+item.unit}</span></div>)}</div>}
   <div className="measurement-options">{current.options.map(option=><button type="button" key={option} disabled={answer!==null} className={answer===option?(correct?'correct':'incorrect'):''} onClick={()=>choose(option)}>{option}</button>)}</div>
   <div className="practice-actions"><button type="button" className="hint-button" onClick={()=>setHint(x=>!x)}>{hint?'Hide hint':'Show a hint'}</button></div>
   {hint&&<p className="practice-hint" role="status">{current.hint}</p>}
   {answer!==null&&<div className={correct?'practice-feedback correct':'practice-feedback'} role="status"><strong>{correct?'That is right.':'Good try. Let’s check the measurement.'}</strong><p>{current.explain}</p><button type="button" className="primary-button" onClick={next}>{index+1>=sessionSize?'Finish session':'Next challenge'}</button></div>}
  </section>}
 </section>
}
