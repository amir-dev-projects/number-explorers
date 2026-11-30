import {useCallback,useRef,useState} from 'react'
import type {SkillRecord} from '../types/progress'

function readRecord<T>(key:string,fallback:T):T{
 try{
  const value=localStorage.getItem(key)
  return value===null?fallback:JSON.parse(value) as T
 }catch{
  return fallback
 }
}

export function useLearningProgress(){
 const [skillProgress,setSkillProgress]=useState<Record<string,SkillRecord>>(()=>readRecord('ne-skill-progress',{}))
 const [totalDone,setTotalDone]=useState(()=>Number(localStorage.getItem('ne-completed')||0))
 const [finishedNumberUnits,setFinishedNumberUnits]=useState<Record<string,boolean>>(()=>readRecord('ne-number-units',{}))
 const completedNumberKeys=useRef(new Set(Object.keys(finishedNumberUnits)))

 const recordSkillAttempt=useCallback((key:string,isCorrect:boolean)=>{
  setSkillProgress(previous=>{
   const old=previous[key]||{attempts:0,correct:0,lastPracticed:0,nextReview:0,status:'starting' as const}
   const attempts=old.attempts+1
   const correct=old.correct+(isCorrect?1:0)
   const accuracy=correct/attempts
   const status:SkillRecord['status']=attempts>=5&&accuracy>=0.8?'mastered':attempts>=2?'practising':'starting'
   const now=Date.now()
   const nextReview=now+(status==='mastered'?3:status==='practising'?1:0)*86400000
   const next={...previous,[key]:{attempts,correct,lastPracticed:now,nextReview,status}}
   localStorage.setItem('ne-skill-progress',JSON.stringify(next))
   return next
  })
 },[])

 const completeLesson=useCallback(()=>{
  setTotalDone(previous=>{
   const next=previous+1
   localStorage.setItem('ne-completed',String(next))
   return next
  })
 },[])

 const completeNumberUnit=useCallback((key:string)=>{
  if(completedNumberKeys.current.has(key))return
  completedNumberKeys.current.add(key)
  setFinishedNumberUnits(previous=>{
   const updated={...previous,[key]:true}
   localStorage.setItem('ne-number-units',JSON.stringify(updated))
   return updated
  })
  setTotalDone(count=>{
   const updated=count+1
   localStorage.setItem('ne-completed',String(updated))
   return updated
  })
 },[])

 return {skillProgress,totalDone,finishedNumberUnits,recordSkillAttempt,completeLesson,completeNumberUnit}
}
