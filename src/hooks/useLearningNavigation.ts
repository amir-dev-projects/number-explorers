import {useEffect,useState} from 'react'
import type {Grade,Unit,AdditionUnit,SubUnit} from '../data/lessons'
import type {CoursePage,LearningPage,LearningNavigation} from '../types/navigation'

export function useLearningNavigation():LearningNavigation{
 const [grade,setGrade]=useState<Grade>(()=>(localStorage.getItem('ne-grade') as Grade)||'Kindergarten')
 const [page,setPage]=useState<LearningPage>('home')
 const [initialAdditionUnit,setInitialAdditionUnit]=useState<AdditionUnit>('join')
 const [initialSubtractionUnit,setInitialSubtractionUnit]=useState<SubUnit>('takeAway')
 const [initialNumberUnit,setInitialNumberUnit]=useState<Unit>('count')

 useEffect(()=>{localStorage.setItem('ne-grade',grade)},[grade])

 function changeGrade(nextGrade:Grade){
  setGrade(nextGrade)
  setInitialNumberUnit('count')
 }
 function goHome(){setPage('home')}
 function exploreNumbers(){setInitialNumberUnit('count');setPage('numbers')}
 function openCourse(target:CoursePage){
  setPage(target)
  if(target==='numbers')setInitialNumberUnit('count')
 }
 function openSkillReview(key:string){
  const parts=key.split('-')
  if(parts[0]==='addition'){
   setGrade(parts[1] as Grade)
   setInitialAdditionUnit(parts[2] as AdditionUnit)
   setPage('addition')
  }else if(parts[0]==='subtraction'){
   setGrade(parts[1] as Grade)
   setInitialSubtractionUnit(parts[2] as SubUnit)
   setPage('subtraction')
  }else{
   setGrade(parts[0] as Grade)
   setInitialNumberUnit(parts[2] as Unit)
   setPage('numbers')
  }
 }
 return {grade,page,initialAdditionUnit,initialSubtractionUnit,initialNumberUnit,changeGrade,goHome,exploreNumbers,openCourse,openSkillReview}
}
