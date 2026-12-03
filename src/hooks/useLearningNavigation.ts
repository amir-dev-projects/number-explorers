import {useEffect,useState} from 'react'
import type {Grade,Unit,AdditionUnit,SubUnit} from '../data/lessons'
import type {CoursePage,LearningPage,LearningNavigation} from '../types/navigation'

const grades:Grade[]=['Kindergarten','Grade 1','Grade 2']

function readGrade():Grade{
 try{
  const saved=window.localStorage.getItem('ne-grade')
  return grades.includes(saved as Grade)?saved as Grade:'Kindergarten'
 }catch{return 'Kindergarten'}
}

function saveGrade(grade:Grade):void{
 try{window.localStorage.setItem('ne-grade',grade)}catch{
  // Grade selection remains usable for this session without browser storage.
 }
}

export function useLearningNavigation():LearningNavigation{
 const [grade,setGrade]=useState<Grade>(readGrade)
 const [page,setPage]=useState<LearningPage>('home')
 const [initialAdditionUnit,setInitialAdditionUnit]=useState<AdditionUnit>('join')
 const [initialSubtractionUnit,setInitialSubtractionUnit]=useState<SubUnit>('takeAway')
 const [initialMultiplicationUnit,setInitialMultiplicationUnit]=useState<'equalGroups'|'repeatedAddition'|'arrays'|'skipCounting'>('equalGroups')
 const [initialDivisionUnit,setInitialDivisionUnit]=useState<'sharing'|'grouping'|'arrays'|'connections'>('sharing')
 const [initialPatternUnit,setInitialPatternUnit]=useState<'repeating'|'growing'|'number'|'rules'|'missing'>('repeating')
 const [initialMeasurementUnit,setInitialMeasurementUnit]=useState<'length'|'mass'|'capacity'|'time'|'temperature'|'speed'|'area'|'estimate'>('length')
 const [initialDataUnit,setInitialDataUnit]=useState<'sort'|'survey'|'tally'|'graphs'|'interpret'>('sort')
 const [initialEverydayMission,setInitialEverydayMission]=useState<'market'|'kitchen'|'playground'|'builder'|'nature'|'planner'>('market')
 const [initialGeometryUnit,setInitialGeometryUnit]=useState<'twoD'|'threeD'|'sort'|'compose'|'symmetry'|'maps'>('twoD')
 const [initialOddEvenUnit,setInitialOddEvenUnit]=useState<'pairs'|'patterns'|'operations'|'everyday'>('pairs')
 const [initialMoneyUnit,setInitialMoneyUnit]=useState<'meet'|'compare'|'count'|'combine'|'shop'>('meet')
 const [initialNumberUnit,setInitialNumberUnit]=useState<Unit>('count')

 useEffect(()=>{saveGrade(grade)},[grade])

 function changeGrade(nextGrade:Grade){
  if(!grades.includes(nextGrade))return
  setGrade(nextGrade)
  setInitialNumberUnit('count')
 }
 function goHome(){setPage('home')}
 function goParents(){setPage('parents')}
 function exploreNumbers(){setInitialNumberUnit('count');setPage('numbers')}
 function openCourse(target:CoursePage){
  setPage(target)
  if(target==='numbers')setInitialNumberUnit('count')
 }
 function openSkillReview(key:string){
  const parts=key.split('-')
  if(parts[0]==='addition'&&grades.includes(parts[1] as Grade)&&['join','bonds','countOn','placeValue'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialAdditionUnit(parts[2] as AdditionUnit)
   setPage('addition')
  }else if(parts[0]==='subtraction'&&grades.includes(parts[1] as Grade)&&['takeAway','missing','compare','bridge'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialSubtractionUnit(parts[2] as SubUnit)
   setPage('subtraction')
  }else if(parts[0]==='multiplication'&&grades.includes(parts[1] as Grade)&&['equalGroups','repeatedAddition','arrays','skipCounting'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialMultiplicationUnit(parts[2] as 'equalGroups'|'repeatedAddition'|'arrays'|'skipCounting')
   setPage('multiplication')
  }else if(parts[0]==='money'&&grades.includes(parts[1] as Grade)&&['meet','compare','count','combine','shop'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialMoneyUnit(parts[2] as 'meet'|'compare'|'count'|'combine'|'shop')
   setPage('money')
  }else if(parts[0]==='oddEven'&&grades.includes(parts[1] as Grade)&&['pairs','patterns','operations','everyday'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialOddEvenUnit(parts[2] as 'pairs'|'patterns'|'operations'|'everyday')
   setPage('oddEven')
  }else if(parts[0]==='shapes'&&grades.includes(parts[1] as Grade)&&['twoD','threeD','sort','compose','symmetry','maps'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialGeometryUnit(parts[2] as 'twoD'|'threeD'|'sort'|'compose'|'symmetry'|'maps')
   setPage('shapes')
  }else if(parts[0]==='everyday'&&grades.includes(parts[1] as Grade)&&['market','kitchen','playground','builder','nature','planner'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialEverydayMission(parts[2] as 'market'|'kitchen'|'playground'|'builder'|'nature'|'planner')
   setPage('everyday')
  }else if(parts[0]==='data'&&grades.includes(parts[1] as Grade)&&['sort','survey','tally','graphs','interpret'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialDataUnit(parts[2] as 'sort'|'survey'|'tally'|'graphs'|'interpret')
   setPage('data')
  }else if(parts[0]==='measurement'&&grades.includes(parts[1] as Grade)&&['length','mass','capacity','time','temperature','speed','area','estimate'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialMeasurementUnit(parts[2] as 'length'|'mass'|'capacity'|'time'|'temperature'|'speed'|'area'|'estimate')
   setPage('measurement')
  }else if(parts[0]==='patterns'&&grades.includes(parts[1] as Grade)&&['repeating','growing','number','rules','missing'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialPatternUnit(parts[2] as 'repeating'|'growing'|'number'|'rules'|'missing')
   setPage('patterns')
  }else if(parts[0]==='division'&&grades.includes(parts[1] as Grade)&&['sharing','grouping','arrays','connections'].includes(parts[2])){
   setGrade(parts[1] as Grade)
   setInitialDivisionUnit(parts[2] as 'sharing'|'grouping'|'arrays'|'connections')
   setPage('division')
  }else if(grades.includes(parts[0] as Grade)&&['count','represent','compare','compose'].includes(parts[2])){
   setGrade(parts[0] as Grade)
   setInitialNumberUnit(parts[2] as Unit)
   setPage('numbers')
  }
 }
 return {grade,page,initialAdditionUnit,initialSubtractionUnit,initialMultiplicationUnit,initialDivisionUnit,initialPatternUnit,initialMeasurementUnit,initialDataUnit,initialEverydayMission,initialGeometryUnit,initialOddEvenUnit,initialMoneyUnit,initialNumberUnit,changeGrade,goHome,goParents,exploreNumbers,openCourse,openSkillReview}
}
