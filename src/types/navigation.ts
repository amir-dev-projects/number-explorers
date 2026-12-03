import type {Grade,Unit,AdditionUnit,SubUnit} from '../data/lessons'

export type LearningPage='home'|'parents'|'numbers'|'addition'|'subtraction'|'multiplication'|'division'|'patterns'|'measurement'|'data'|'everyday'|'shapes'|'oddEven'|'money'
export type CoursePage=Exclude<LearningPage,'home'|'parents'>
export type LearningNavigation={
 grade:Grade
 page:LearningPage
 initialAdditionUnit:AdditionUnit
 initialSubtractionUnit:SubUnit
 initialMultiplicationUnit:'equalGroups'|'repeatedAddition'|'arrays'|'skipCounting'
 initialDivisionUnit:'sharing'|'grouping'|'arrays'|'connections'
 initialPatternUnit:'repeating'|'growing'|'number'|'rules'|'missing'
 initialMeasurementUnit:'length'|'mass'|'capacity'|'time'|'temperature'|'speed'|'area'|'estimate'
 initialDataUnit:'sort'|'survey'|'tally'|'graphs'|'interpret'
 initialEverydayMission:'market'|'kitchen'|'playground'|'builder'|'nature'|'planner'
 initialGeometryUnit:'twoD'|'threeD'|'sort'|'compose'|'symmetry'|'maps'
 initialOddEvenUnit:'pairs'|'patterns'|'operations'|'everyday'
 initialMoneyUnit:'meet'|'compare'|'count'|'combine'|'shop'
 initialNumberUnit:Unit
 changeGrade:(grade:Grade)=>void
 goHome:()=>void
 goParents:()=>void
 exploreNumbers:()=>void
 openCourse:(target:CoursePage)=>void
 openSkillReview:(key:string)=>void
}
