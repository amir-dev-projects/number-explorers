import type {Grade,Unit,AdditionUnit,SubUnit} from '../data/lessons'

export type LearningPage='home'|'parents'|'numbers'|'addition'|'subtraction'|'shapes'|'oddEven'|'money'
export type CoursePage=Exclude<LearningPage,'home'|'parents'>
export type LearningNavigation={
 grade:Grade
 page:LearningPage
 initialAdditionUnit:AdditionUnit
 initialSubtractionUnit:SubUnit
 initialNumberUnit:Unit
 changeGrade:(grade:Grade)=>void
 goHome:()=>void
 goParents:()=>void
 exploreNumbers:()=>void
 openCourse:(target:CoursePage)=>void
 openSkillReview:(key:string)=>void
}
