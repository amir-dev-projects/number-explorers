import {useEffect,useState} from 'react'
import type {Grade,Unit,AdditionUnit,SubUnit} from './data/lessons'
import {ShapesSpace,OddEven,CanadianMoney} from './KindergartenModules'
import {AdditionIsland} from './AdditionIsland'
import {SubtractionValley} from './SubtractionValley'
import {NumberSense} from './NumberSense'
import type {SkillRecord} from './types/progress'


import {HomeDashboard} from './HomeDashboard'
function App(){
 const [grade,setGrade]=useState<Grade>(()=>(localStorage.getItem('ne-grade') as Grade)||'Kindergarten')
 const [page,setPage]=useState<'home'|'numbers'|'addition'|'subtraction'|'shapes'|'oddEven'|'money'>('home')
 const [initialAdditionUnit,setInitialAdditionUnit]=useState<AdditionUnit>('join'),[initialSubtractionUnit,setInitialSubtractionUnit]=useState<SubUnit>('takeAway')
 const [initialNumberUnit,setInitialNumberUnit]=useState<Unit>('count')
 const [finished,setFinished]=useState<Record<string,boolean>>(()=>JSON.parse(localStorage.getItem('ne-number-units')||'{}'))
 const [skillProgress,setSkillProgress]=useState<Record<string,SkillRecord>>(()=>JSON.parse(localStorage.getItem('ne-skill-progress')||'{}'))
 const [totalDone,setTotalDone]=useState(()=>Number(localStorage.getItem('ne-completed')||0))
 useEffect(()=>{localStorage.setItem('ne-grade',grade)},[grade])
 useEffect(()=>{localStorage.setItem('ne-number-units',JSON.stringify(finished))},[finished])
 function openSkillReview(key:string){const parts=key.split('-');if(parts[0]==='addition'){setGrade(parts[1] as Grade);setInitialAdditionUnit(parts[2] as AdditionUnit);setPage('addition')}else if(parts[0]==='subtraction'){setGrade(parts[1] as Grade);setInitialSubtractionUnit(parts[2] as SubUnit);setPage('subtraction')}else{setGrade(parts[0] as Grade);setInitialNumberUnit(parts[2] as Unit);setPage('numbers')}}
 function recordSkillAttempt(key:string,isCorrect:boolean){setSkillProgress(previous=>{const old=previous[key]||{attempts:0,correct:0,lastPracticed:0,nextReview:0,status:'starting' as const};const attempts=old.attempts+1,correct=old.correct+(isCorrect?1:0),accuracy=correct/attempts;const status:SkillRecord['status']=attempts>=5&&accuracy>=0.8?'mastered':attempts>=2?'practising':'starting';const now=Date.now();const nextReview=now+(status==='mastered'?3:status==='practising'?1:0)*86400000;const next={...previous,[key]:{attempts,correct,lastPracticed:now,nextReview,status}};localStorage.setItem('ne-skill-progress',JSON.stringify(next));return next})}
 return <div className="app-shell"><header className="topbar"><button className="brand" onClick={()=>setPage('home')}><span className="brand-mark">N</span><span><strong>Number Explorers</strong><small>Discover Numbers. Explore Math.</small></span></button><nav><button className={page==='home'?'nav-link active':'nav-link'} onClick={()=>setPage('home')}>My learning</button><button className="nav-link" onClick={()=>alert('The parent learning overview is planned for a later development phase.')}>For grown-ups</button></nav></header>
 <main>{page==='home'?<HomeDashboard grade={grade} onGradeChange={g=>{setGrade(g);setInitialNumberUnit('count')}} totalDone={totalDone} skillProgress={skillProgress} onOpenSkillReview={openSkillReview} onExploreNumbers={()=>{setInitialNumberUnit('count');setPage('numbers')}} onOpenCourse={target=>{setPage(target as typeof page);if(target==='numbers')setInitialNumberUnit('count')}}/>:page==='numbers'?<NumberSense key={grade+'-'+initialNumberUnit} grade={grade} initialUnit={initialNumberUnit} onSkillAttempt={recordSkillAttempt} onComplete={(key)=>{setFinished(p=>({...p,[key]:true}));setTotalDone(n=>{localStorage.setItem('ne-completed',String(n+1));return n+1})}} onBack={()=>setPage('home')}/>:page==='shapes'?<ShapesSpace onBack={()=>setPage('home')}/>:page==='oddEven'?<OddEven onBack={()=>setPage('home')}/>:page==='money'?<CanadianMoney onBack={()=>setPage('home')}/>:page==='addition'?<AdditionIsland grade={grade} initialUnit={initialAdditionUnit} skillProgress={skillProgress} onBack={()=>setPage('home')} onSkillAttempt={recordSkillAttempt} onComplete={()=>setTotalDone(n=>{localStorage.setItem('ne-completed',String(n+1));return n+1})}/>:<SubtractionValley grade={grade} initialUnit={initialSubtractionUnit} skillProgress={skillProgress} onBack={()=>setPage('home')} onSkillAttempt={recordSkillAttempt} onComplete={()=>setTotalDone(n=>{localStorage.setItem('ne-completed',String(n+1));return n+1})}/>}

 </main><footer className="site-footer"><strong>Number Explorers</strong><span>Learning grows one discovery at a time.</span><span>Made by Amir Fatemi</span></footer></div>
}
export default App
