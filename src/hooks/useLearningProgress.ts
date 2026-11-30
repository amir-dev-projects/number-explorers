import {useCallback,useRef,useState} from 'react'
import type {SkillRecord} from '../types/progress'

const STORAGE_KEYS={
 skillProgress:'ne-skill-progress',
 completed:'ne-completed',
 numberUnits:'ne-number-units',
} as const

function readStored(key:string):string|null{
 try{return window.localStorage.getItem(key)}catch{return null}
}

function writeStored(key:string,value:string):void{
 try{window.localStorage.setItem(key,value)}catch{
  // Learning should continue even when browser storage is unavailable.
 }
}

function isObject(value:unknown):value is Record<string,unknown>{
 return typeof value==='object'&&value!==null&&!Array.isArray(value)
}

function isNonNegativeInteger(value:unknown):value is number{
 return typeof value==='number'&&Number.isSafeInteger(value)&&value>=0
}

function isTimestamp(value:unknown):value is number{
 return typeof value==='number'&&Number.isFinite(value)&&value>=0
}

function isSkillRecord(value:unknown):value is SkillRecord{
 if(!isObject(value))return false
 return isNonNegativeInteger(value.attempts)&&
  isNonNegativeInteger(value.correct)&&value.correct<=value.attempts&&
  isTimestamp(value.lastPracticed)&&isTimestamp(value.nextReview)&&
  (value.status==='starting'||value.status==='practising'||value.status==='mastered')
}

function readSkillProgress():Record<string,SkillRecord>{
 const raw=readStored(STORAGE_KEYS.skillProgress)
 if(!raw)return {}
 try{
  const parsed:unknown=JSON.parse(raw)
  if(!isObject(parsed))return {}
  const valid:Record<string,SkillRecord>={}
  for(const [key,value] of Object.entries(parsed)){
   if(key.trim()&&isSkillRecord(value))valid[key]=value
  }
  return valid
 }catch{return {}}
}

function readNumberUnits():Record<string,boolean>{
 const raw=readStored(STORAGE_KEYS.numberUnits)
 if(!raw)return {}
 try{
  const parsed:unknown=JSON.parse(raw)
  if(!isObject(parsed))return {}
  const valid:Record<string,boolean>={}
  for(const [key,value] of Object.entries(parsed)){
   if(key.trim()&&value===true)valid[key]=true
  }
  return valid
 }catch{return {}}
}

function readCompleted():number{
 const raw=readStored(STORAGE_KEYS.completed)
 if(raw===null||raw.trim()==='')return 0
 const value=Number(raw)
 return isNonNegativeInteger(value)?value:0
}

export function useLearningProgress(){
 const [skillProgress,setSkillProgress]=useState<Record<string,SkillRecord>>(readSkillProgress)
 const [totalDone,setTotalDone]=useState(readCompleted)
 const [finishedNumberUnits,setFinishedNumberUnits]=useState<Record<string,boolean>>(readNumberUnits)
 const completedNumberKeys=useRef(new Set(Object.keys(finishedNumberUnits)))

 const recordSkillAttempt=useCallback((key:string,isCorrect:boolean)=>{
  if(!key.trim())return
  setSkillProgress(previous=>{
   const old=previous[key]||{attempts:0,correct:0,lastPracticed:0,nextReview:0,status:'starting' as const}
   const attempts=old.attempts+1
   const correct=old.correct+(isCorrect?1:0)
   const accuracy=correct/attempts
   const status:SkillRecord['status']=attempts>=5&&accuracy>=0.8?'mastered':attempts>=2?'practising':'starting'
   const now=Date.now()
   const nextReview=now+(status==='mastered'?3:status==='practising'?1:0)*86400000
   const next={...previous,[key]:{attempts,correct,lastPracticed:now,nextReview,status}}
   writeStored(STORAGE_KEYS.skillProgress,JSON.stringify(next))
   return next
  })
 },[])

 const completeLesson=useCallback(()=>{
  setTotalDone(previous=>{
   const next=previous+1
   writeStored(STORAGE_KEYS.completed,String(next))
   return next
  })
 },[])

 const completeNumberUnit=useCallback((key:string)=>{
  if(!key.trim()||completedNumberKeys.current.has(key))return
  completedNumberKeys.current.add(key)
  setFinishedNumberUnits(previous=>{
   const updated={...previous,[key]:true}
   writeStored(STORAGE_KEYS.numberUnits,JSON.stringify(updated))
   return updated
  })
  setTotalDone(count=>{
   const updated=count+1
   writeStored(STORAGE_KEYS.completed,String(updated))
   return updated
  })
 },[])

 return {skillProgress,totalDone,finishedNumberUnits,recordSkillAttempt,completeLesson,completeNumberUnit}
}
