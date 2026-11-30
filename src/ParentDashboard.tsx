import type {Grade} from './data/lessons'
import type {SkillRecord} from './types/progress'

type Props={grade:Grade;totalDone:number;skillProgress:Record<string,SkillRecord>;finishedNumberUnits:Record<string,boolean>;onBack:()=>void;onOpenSkillReview:(key:string)=>void}

export function ParentDashboard({grade,totalDone,skillProgress,finishedNumberUnits,onBack,onOpenSkillReview}:Props){
 const records=Object.entries(skillProgress)
 const mastered=records.filter(([,item])=>item.status==='mastered').length
 const practising=records.filter(([,item])=>item.status==='practising').length
 const starting=records.filter(([,item])=>item.status==='starting').length
 const due=records.filter(([,item])=>item.status!=='starting'&&item.nextReview<=Date.now()).sort((a,b)=>a[1].nextReview-b[1].nextReview)
 const accuracy=records.reduce((sum,[,item])=>sum+item.correct,0)
 const attempts=records.reduce((sum,[,item])=>sum+item.attempts,0)
 const pct=attempts?Math.round(accuracy/attempts*100):0
 const label=(key:string)=>key.replace(/^(addition|subtraction)-/,'').replace(/^(Kindergarten|Grade 1|Grade 2)-/,'').replace(/-/g,' ')
 return <section className="parent-dashboard">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning</button>
  <div className="parent-heading"><span className="eyebrow">A LITTLE LOOK AT THE BIG PROGRESS</span><h1>Grown-ups’ learning overview</h1><p>See what your child has been exploring and which skills may benefit from another little practice.</p></div>
  <div className="parent-stat-grid">
   <article><span>Lessons completed</span><strong>{totalDone}</strong><small>Across learning worlds</small></article>
   <article><span>Skills mastered</span><strong>{mastered}</strong><small>Ready to revisit and keep fresh</small></article>
   <article><span>Skills in practice</span><strong>{practising}</strong><small>Growing with repeated practice</small></article>
   <article><span>Practice accuracy</span><strong>{pct}%</strong><small>{accuracy} correct answers from {attempts} attempts</small></article>
  </div>
  <section className="parent-overview-card">
   <div className="parent-card-heading"><div><span className="eyebrow">CURRENT LEARNING PATH</span><h2>{grade}</h2><p>{Object.keys(finishedNumberUnits).length} Number Sense units completed</p></div><span className="parent-grade-mark">{grade==='Kindergarten'?'K':grade.slice(-1)}</span></div>
   <div className="parent-status-row"><span><i className="parent-dot mastered"/> {mastered} mastered</span><span><i className="parent-dot practising"/> {practising} practising</span><span><i className="parent-dot starting"/> {starting} getting started</span></div>
  </section>
  <section className="parent-overview-card">
   <div className="parent-card-heading"><div><span className="eyebrow">GENTLE REMINDERS</span><h2>Skills ready for review</h2><p>{due.length? 'A short revisit can help learning stick.':'No reviews are due right now. Keep exploring!'}</p></div><strong className="parent-due-count">{due.length} due</strong></div>
   {due.length>0?<div className="parent-review-list">{due.slice(0,8).map(([key,item])=><div className="parent-review-item" key={key}><div><strong>{label(key)}</strong><small>{item.correct} of {item.attempts} correct · {item.status==='mastered'?'Mastered':item.status==='practising'?'Practising':'Getting started'}</small></div><button type="button" onClick={()=>onOpenSkillReview(key)}>Review skill →</button></div>)}</div>:<div className="parent-empty-state">Your child’s next learning adventure is just one click away.</div>}
  </section>
  <p className="parent-privacy-note"><strong>About saved progress:</strong> Learning progress is stored in this browser on this device. It is not connected to a child account or automatically shared between devices. Clearing browser data may remove it.</p>
 </section>
}
