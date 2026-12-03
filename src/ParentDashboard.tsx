import {useRef,useState} from 'react'
import type {ChangeEvent} from 'react'
import type {Grade} from './data/lessons'
import type {SkillRecord} from './types/progress'
import {courseList} from './data/lessons'

type Props={
 grade:Grade
 totalDone:number
 skillProgress:Record<string,SkillRecord>
 finishedNumberUnits:Record<string,boolean>
 onBack:()=>void
 onOpenSkillReview:(key:string)=>void
 createProgressBackup:()=>string
 restoreProgressBackup:(raw:string)=>{ok:boolean;message:string}
}

export function ParentDashboard({grade,totalDone,skillProgress,finishedNumberUnits,onBack,onOpenSkillReview,createProgressBackup,restoreProgressBackup}:Props){
 const allRecords=Object.entries(skillProgress)
 const belongsToGrade=(key:string)=>{const parts=key.split('-');return parts[0]===grade||parts[1]===grade}
 const records=allRecords.filter(([key])=>belongsToGrade(key))
 const mastered=records.filter(([,item])=>item.status==='mastered').length
 const practising=records.filter(([,item])=>item.status==='practising').length
 const starting=records.filter(([,item])=>item.status==='starting').length
 const due=records.filter(([,item])=>item.status!=='starting'&&item.nextReview<=Date.now()).sort((a,b)=>a[1].nextReview-b[1].nextReview)
 const accuracy=records.reduce((sum,[,item])=>sum+item.correct,0)
 const attempts=records.reduce((sum,[,item])=>sum+item.attempts,0)
 const pct=attempts?Math.round(accuracy/attempts*100):0
 const prefixByCourse:Record<string,string>={'Number Sense & Counting':'number','Addition Island':'addition','Subtraction Valley':'subtraction','Multiplication Forest':'multiplication','Division Kingdom':'division','Patterns & Relationships':'patterns','Shapes & Space':'shapes','Odd & Even Numbers':'oddEven','Canadian Money':'money','Measurement & Units':'measurement','Data Detectives':'data','Everyday Math World':'everyday'}
 const courseProgress=courseList.map(course=>{
  const prefix=prefixByCourse[course[0]]
  const related=records.filter(([key])=>course[0]==='Number Sense & Counting'?key.startsWith(grade+'-number-'):key.startsWith(prefix+'-'+grade+'-'))
  const courseAttempts=related.reduce((sum,[,item])=>sum+item.attempts,0)
  const courseCorrect=related.reduce((sum,[,item])=>sum+item.correct,0)
  const courseMastered=related.filter(([,item])=>item.status==='mastered').length
  const totalSteps=course[4]
  return {name:course[0],attempts:courseAttempts,accuracy:courseAttempts?Math.round(courseCorrect/courseAttempts*100):0,practised:related.length,mastered:courseMastered,totalSteps,progress:Math.min(100,Math.round(courseMastered/totalSteps*100)),status:!related.length?'Not started':courseMastered>=totalSteps?'All skills mastered':'In progress'}
 })
 const startedCourses=courseProgress.filter(course=>course.practised>0).length
 const finishedNumberCount=Object.keys(finishedNumberUnits).filter(key=>key.startsWith(grade+'-')).length
 const label=(key:string)=>key.startsWith(grade+'-number-')?key.replace(grade+'-number-','').replace(/-/g,' '):key.replace(/^(addition|subtraction|multiplication|division|patterns|measurement|data|everyday|shapes|oddEven|money)-/,'').replace(/^(Kindergarten|Grade 1|Grade 2)-/,'').replace(/-/g,' ')
 const fileInput=useRef<HTMLInputElement>(null)
 const [backupText,setBackupText]=useState('')
 const [backupName,setBackupName]=useState('')
 const [backupMessage,setBackupMessage]=useState('')
 const [backupError,setBackupError]=useState(false)

 function downloadBackup(){
  try{
   const blob=new Blob([createProgressBackup()],{type:'application/json'})
   const url=URL.createObjectURL(blob)
   const anchor=document.createElement('a')
   anchor.href=url
   anchor.download='number-explorers-progress-'+new Date().toISOString().slice(0,10)+'.json'
   document.body.appendChild(anchor)
   anchor.click()
   anchor.remove()
   URL.revokeObjectURL(url)
   setBackupError(false)
   setBackupMessage('Backup downloaded. Keep the file somewhere safe so you can restore it later.')
  }catch{
   setBackupError(true)
   setBackupMessage('The backup could not be downloaded. Please try again.')
  }
 }

 async function selectBackup(event:ChangeEvent<HTMLInputElement>){
  const file=event.target.files?.[0]
  if(!file)return
  setBackupMessage('')
  setBackupText('')
  setBackupName('')
  if(file.size>2_000_000){
   setBackupError(true)
   setBackupMessage('This file is too large to be a Number Explorers progress backup.')
   event.target.value=''
   return
  }
  try{
   const raw=await file.text()
   setBackupText(raw)
   setBackupName(file.name)
   setBackupError(false)
   setBackupMessage('File selected. Restoring it will replace the progress currently saved in this browser.')
  }catch{
   setBackupError(true)
   setBackupMessage('The selected file could not be read.')
  }
  event.target.value=''
 }

 function restoreBackup(){
  if(!backupText)return
  if(!window.confirm('Restore this backup? It will replace the learning progress currently saved in this browser.'))return
  const result=restoreProgressBackup(backupText)
  setBackupError(!result.ok)
  setBackupMessage(result.message)
  if(result.ok){setBackupText('');setBackupName('')}
 }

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
   <div className="parent-card-heading"><div><span className="eyebrow">CURRENT LEARNING PATH</span><h2>{grade}</h2><p>{finishedNumberCount} Number Sense units completed</p></div><span className="parent-grade-mark">{grade==='Kindergarten'?'K':grade.slice(-1)}</span></div>
   <div className="parent-status-row"><span><i className="parent-dot mastered"/> {mastered} mastered</span><span><i className="parent-dot practising"/> {practising} practising</span><span><i className="parent-dot starting"/> {starting} getting started</span></div>
  </section>
  <section className="parent-overview-card parent-course-overview">
   <div className="parent-card-heading"><div><span className="eyebrow">LEARNING WORLD PROGRESS</span><h2>Progress by learning world</h2><p>{startedCourses} of {courseProgress.length} learning worlds explored in {grade}.</p></div><strong className="parent-due-count">{mastered} mastered</strong></div>
   <div className="parent-course-progress-list">{courseProgress.map(course=><article className="parent-course-progress" key={course.name}><div className="parent-course-progress-heading"><strong>{course.name}</strong><span className={course.status==='All skills mastered'?'complete':course.practised?'started':'not-started'}>{course.status}</span></div><div className="parent-course-progress-track"><i style={{width:course.progress+'%'}}/></div><div className="parent-course-progress-meta"><span>{course.mastered} of {course.totalSteps} skills mastered · {course.practised} practised</span><span>{course.attempts?course.accuracy+'% accuracy':'No attempts yet'}</span></div></article>)}</div>
  </section>
  <section className="parent-overview-card">
   <div className="parent-card-heading"><div><span className="eyebrow">GENTLE REMINDERS</span><h2>Skills ready for review</h2><p>{due.length? 'A short revisit can help learning stick.':'No reviews are due right now. Keep exploring!'}</p></div><strong className="parent-due-count">{due.length} due</strong></div>
   {due.length>0?<div className="parent-review-list">{due.slice(0,8).map(([key,item])=><div className="parent-review-item" key={key}><div><strong>{label(key)}</strong><small>{item.correct} of {item.attempts} correct · {item.status==='mastered'?'Mastered':'Practising'}</small></div><button type="button" onClick={()=>onOpenSkillReview(key)}>Review skill →</button></div>)}</div>:<div className="parent-empty-state">Your child’s next learning adventure is just one click away.</div>}
  </section>
  <section className="parent-overview-card backup-card">
   <div className="parent-card-heading"><div><span className="eyebrow">KEEP THEIR ACHIEVEMENTS SAFE</span><h2>Progress backup</h2><p>Save a copy of learning progress or restore it on another browser or device.</p></div><span className="backup-icon">↗</span></div>
   <div className="backup-actions"><button type="button" className="backup-download" onClick={downloadBackup}>↓ Download backup</button><button type="button" className="backup-select" onClick={()=>fileInput.current?.click()}>↑ Choose backup file</button><input ref={fileInput} className="backup-file-input" type="file" accept=".json,application/json" onChange={selectBackup} aria-label="Choose a Number Explorers backup file"/></div>
   {backupName&&<p className="backup-selected-file">Selected file: <strong>{backupName}</strong></p>}
   {backupText&&<button type="button" className="backup-restore" onClick={restoreBackup}>Restore this backup</button>}
   {backupMessage&&<p className={backupError?'backup-message error':'backup-message'} role="status">{backupMessage}</p>}
   <p className="backup-help">Restoring replaces the progress in this browser. Download a backup first if you want to keep a copy of the current progress. Backup files stay on your device unless you choose to move them.</p>
  </section>
  <p className="parent-privacy-note"><strong>About saved progress:</strong> Learning progress is stored in this browser on this device. It is not connected to a child account or automatically shared between devices. Clearing browser data may remove it.</p>
 </section>
}
