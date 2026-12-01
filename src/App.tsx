import {useLearningProgress} from './hooks/useLearningProgress'
import {useLearningNavigation} from './hooks/useLearningNavigation'
import {CanadianMoneyWorld} from './CanadianMoneyWorld'
import {OddEvenWorld} from './OddEvenWorld'
import {GeometryWorld} from './GeometryWorld'
import {AdditionIsland} from './AdditionIsland'
import {SubtractionValley} from './SubtractionValley'
import {MultiplicationForest} from './MultiplicationForest'
import {DivisionKingdom} from './DivisionKingdom'
import {PatternsRelationships} from './PatternsRelationships'
import {MeasurementWorld} from './MeasurementWorld'
import {DataDetectives} from './DataDetectives'
import {EverydayMathWorld} from './EverydayMathWorld'
import {NumberSense} from './NumberSense'


import {HomeDashboard} from './HomeDashboard'
import {ParentDashboard} from './ParentDashboard'
function App(){
 const {grade,page,initialAdditionUnit,initialSubtractionUnit,initialMultiplicationUnit,initialDivisionUnit,initialPatternUnit,initialMeasurementUnit,initialDataUnit,initialEverydayMission,initialGeometryUnit,initialOddEvenUnit,initialMoneyUnit,initialNumberUnit,changeGrade,goHome,goParents,exploreNumbers,openCourse,openSkillReview}=useLearningNavigation()
 const {skillProgress,totalDone,finishedNumberUnits,recordSkillAttempt,completeLesson,completeNumberUnit,createProgressBackup,restoreProgressBackup}=useLearningProgress()

 return <div className="app-shell"><header className="topbar"><button className="brand" onClick={goHome}><span className="brand-mark">N</span><span><strong>Number Explorers</strong><small>Discover Numbers. Explore Math.</small></span></button><nav><button className={page==='home'?'nav-link active':'nav-link'} onClick={goHome}>My learning</button><button className="nav-link" onClick={goParents}>For grown-ups</button></nav></header>
 <main>{page==='parents'?<ParentDashboard grade={grade} totalDone={totalDone} skillProgress={skillProgress} finishedNumberUnits={finishedNumberUnits} onBack={goHome} onOpenSkillReview={openSkillReview} createProgressBackup={createProgressBackup} restoreProgressBackup={restoreProgressBackup}/>:page==='home'?<HomeDashboard grade={grade} onGradeChange={changeGrade} totalDone={totalDone} skillProgress={skillProgress} onOpenSkillReview={openSkillReview} onExploreNumbers={exploreNumbers} onOpenCourse={openCourse}/>:page==='numbers'?<NumberSense key={grade+'-'+initialNumberUnit} grade={grade} initialUnit={initialNumberUnit} onSkillAttempt={recordSkillAttempt} finishedUnits={finishedNumberUnits} onComplete={completeNumberUnit} onBack={goHome}/>:page==='shapes'?<GeometryWorld key={grade+'-'+initialGeometryUnit} grade={grade} initialUnit={initialGeometryUnit} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:page==='oddEven'?<OddEvenWorld key={grade+'-'+initialOddEvenUnit} grade={grade} initialUnit={initialOddEvenUnit} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:page==='money'?<CanadianMoneyWorld key={grade+'-'+initialMoneyUnit} grade={grade} initialUnit={initialMoneyUnit} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:page==='everyday'?<EverydayMathWorld key={grade+'-'+initialEverydayMission} grade={grade} initialMission={initialEverydayMission} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:page==='data'?<DataDetectives key={grade+'-'+initialDataUnit} grade={grade} initialUnit={initialDataUnit} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:page==='measurement'?<MeasurementWorld key={grade+'-'+initialMeasurementUnit} grade={grade} initialUnit={initialMeasurementUnit} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:page==='patterns'?<PatternsRelationships key={grade+'-'+initialPatternUnit} grade={grade} initialUnit={initialPatternUnit} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:page==='division'?<DivisionKingdom key={grade+'-'+initialDivisionUnit} grade={grade} initialUnit={initialDivisionUnit} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:page==='multiplication'?<MultiplicationForest key={grade+'-'+initialMultiplicationUnit} grade={grade} initialUnit={initialMultiplicationUnit} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:page==='addition'?<AdditionIsland grade={grade} initialUnit={initialAdditionUnit} skillProgress={skillProgress} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>:<SubtractionValley grade={grade} initialUnit={initialSubtractionUnit} skillProgress={skillProgress} onBack={goHome} onSkillAttempt={recordSkillAttempt} onComplete={completeLesson}/>}

 </main><footer className="site-footer"><strong>Number Explorers</strong><span>Learning grows one discovery at a time.</span><span>Made by Amir Fatemi</span></footer></div>
}
export default App
