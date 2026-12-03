import {useState} from 'react'
import {ReadAloudButton} from './components/ReadAloudButton'
import type {Grade} from './data/lessons'

type MultiplicationUnit='equalGroups'|'repeatedAddition'|'arrays'|'skipCounting'
const units:Record<MultiplicationUnit,{name:string;focus:string}>={equalGroups:{name:'Equal groups',focus:'Make groups that have the same number of objects.'},repeatedAddition:{name:'Add equal groups',focus:'Count equal groups by adding the same amount again.'},arrays:{name:'Rows and arrays',focus:'Organize equal groups into rows and columns.'},skipCounting:{name:'Count in groups',focus:'Use number patterns to count equal groups.'}}
const unitOrder:MultiplicationUnit[]=['equalGroups','repeatedAddition','arrays','skipCounting']
const gradeContent:Record<Grade,Record<MultiplicationUnit,{title:string;story:string;explain:string;groups:number;each:number}>>={
 Kindergarten:{
  equalGroups:{title:'Groups can be the same size.',story:'The explorers are sorting forest seeds into little baskets. Can every basket have the same number?',explain:'Equal groups have the same number of objects in each group. Unequal groups have different amounts. At this stage, we are learning to notice and build groups, not memorize multiplication facts.',groups:3,each:2},
  repeatedAddition:{title:'Count each group carefully.',story:'Three little nests each have two eggs. Let’s count all the eggs.',explain:'We can count the first nest, then the next, then the last. The groups stay separate, but we count every object to find how many there are altogether.',groups:3,each:2},
  arrays:{title:'Objects can make rows.',story:'The explorers plant seeds in two rows. How many seeds are there?',explain:'An array is an organized arrangement in rows and columns. Look across each row and count the objects. Rows help us see equal groups.',groups:2,each:3},
  skipCounting:{title:'Count the same amount again.',story:'There are little groups of two leaves. Let’s count: two, four, six.',explain:'When every group has two objects, we can count two at a time. We are noticing a pattern in the count words. We do not need to write multiplication facts yet.',groups:3,each:2}
 },
 'Grade 1':{
  equalGroups:{title:'Equal groups have the same amount.',story:'The explorers are filling four baskets with three pinecones in each basket.',explain:'There are four groups. Each group has three. Equal groups make it easier to organize and count a collection. If one basket has a different amount, the groups are not equal.',groups:4,each:3},
  repeatedAddition:{title:'Add the same group again.',story:'There are three groups of four forest badges. We can add 4 + 4 + 4.',explain:'Repeated addition means adding the same amount more than once. Four in the first group, four in the second, and four in the third make twelve altogether.',groups:3,each:4},
  arrays:{title:'Rows help us see equal groups.',story:'Plant three rows with four seeds in every row. How many seeds are there?',explain:'An array has rows going across and columns going down. Three rows of four can be counted as 4 + 4 + 4. The array makes the groups easy to see.',groups:3,each:4},
  skipCounting:{title:'Count by the size of each group.',story:'Five branches each have two birds. Count by twos to find the total.',explain:'When every group has two, count 2, 4, 6, 8, 10. The last number tells the total. Skip counting is a helpful way to count equal groups.',groups:5,each:2}
 },
 'Grade 2':{
  equalGroups:{title:'Describe the factors in a group.',story:'The explorers arrange five trays with four crystals on each tray.',explain:'Five tells how many equal groups there are. Four tells how many objects are in each group. The total is twenty. The numbers that describe the groups are called factors.',groups:5,each:4},
  repeatedAddition:{title:'Connect addition to multiplication.',story:'Four groups have five stars each. We can write 5 + 5 + 5 + 5 = 20, or 4 × 5 = 20.',explain:'Multiplication is a shorter way to describe equal groups. The first factor tells the number of groups. The second factor tells how many are in each group. Both expressions describe the same total.',groups:4,each:5},
  arrays:{title:'Rows and columns show the same total.',story:'Build an array with three rows and four columns. Turn it around. What changes and what stays the same?',explain:'Three rows of four make twelve. If we turn the array, we see four rows of three. The arrangement changes, but the total stays twelve. This shows why 3 × 4 and 4 × 3 have the same product.',groups:3,each:4},
  skipCounting:{title:'Use patterns to find multiplication facts.',story:'Count five groups of ten. The pattern is 10, 20, 30, 40, 50.',explain:'Skip counting follows equal jumps. Counting by twos, fives, or tens helps us work out related multiplication facts. Use the groups to explain why the pattern works.',groups:5,each:10}
 }
}
type Question={prompt:string;equation:string;answer:number;hint:string;kind:string;groups:number;each:number;story:string}
function makeQuestions(grade:Grade,unit:MultiplicationUnit,baseGroups:number,baseEach:number):Question[]{
 const questions:Question[]=[]
 const objects=['acorns','apples','stars','pinecones','shells','marbles','flowers','buttons','seeds','toy cars']
 for(let round=0;round<10;round++){
  const groups=grade==='Kindergarten'?2+((round+baseGroups)%4):grade==='Grade 1'?2+((round+baseGroups)%6):2+((round+baseGroups)%8)
  const each=grade==='Kindergarten'?1+((round+baseEach)%4):grade==='Grade 1'?2+((round+baseEach)%5):2+((round+baseEach)%9)
  const g=Math.max(2,Math.min(grade==='Kindergarten'?5:grade==='Grade 1'?8:10,groups+(unit==='arrays'&&round%2===0?1:0)))
  const e=Math.max(1,Math.min(grade==='Kindergarten'?4:grade==='Grade 1'?7:10,each+(unit==='skipCounting'&&round%3===0?1:0)))
  const total=g*e
  const noun=objects[(round+unitOrder.indexOf(unit)*2)%objects.length]
  const repeated=Array(g).fill(e).join(' + ')
  const showMultiply=grade==='Grade 2'
  const items:Question[]=[
   {prompt:'There are '+g+' equal groups with '+e+' '+noun+' in each group. How many '+noun+' are there altogether?',equation:showMultiply?g+' × '+e+' = ?':repeated+' = ?',answer:total,hint:'Count '+e+' objects in each group. Keep the groups equal as you count.',kind:'Count the groups',groups:g,each:e,story:'Look at every group. Each one has the same number.'},
   {prompt:'The forest team fills '+g+' baskets. Each basket gets '+e+' '+noun+'. How many '+noun+' do they need?',equation:showMultiply?g+' groups of '+e:repeated+' = ?',answer:total,hint:'Imagine filling one basket at a time. Add the same amount for every basket.',kind:'Forest story',groups:g,each:e,story:'A real-life story can be shown with equal groups.'},
   {prompt:'An array has '+g+' rows and '+e+' '+noun+' in every row. How many '+noun+' are in the array?',equation:showMultiply?g+' rows × '+e+' = ?':g+' rows of '+e,answer:total,hint:'Count one row, then count the same amount for each row.',kind:'Array explorer',groups:g,each:e,story:'Rows help us organize objects so we do not lose count.'},
   {prompt:'There are '+total+' '+noun+' shared equally into groups of '+e+'. How many groups can we make?',equation:'? groups of '+e+' = '+total,answer:g,hint:'Keep making groups of '+e+'. How many groups use all the objects?',kind:'How many groups?',groups:g,each:e,story:'Think about how many equal sets fit into the whole collection.'},
   {prompt:'The explorers have '+total+' '+noun+' for '+g+' equal groups. How many go in each group?',equation:g+' equal groups · '+total+' '+noun,answer:e,hint:'Share the objects one at a time between the groups until they are equal.',kind:'Fair sharing',groups:g,each:e,story:'Fair sharing means every group gets the same amount.'},
   {prompt:'A young explorer counted '+g+' groups of '+e+' '+noun+' and got '+(total+e)+' altogether. What is the correct total?',equation:g+' groups × '+e+' each',answer:total,hint:'Check the count group by group. Do not add an extra group.',kind:'Spot the counting mistake',groups:g,each:e,story:'Check the number of groups and the number in each group.'}
  ]
  if(grade==='Kindergarten'){
   items[0].equation=g+' groups of '+e
   items[1].equation=g+' baskets · '+e+' in each'
   items[2].equation=g+' rows · '+e+' in each'
   items[3].equation='Make groups of '+e
   items[4].equation='Share '+total+' into '+g+' groups'
   items[5].equation='Count '+g+' groups again'
   items[3].prompt='You have '+total+' '+noun+'. Put '+e+' in every group. How many groups can you make?'
   items[4].prompt='Share '+total+' '+noun+' fairly between '+g+' friends. How many does each friend get?'
   items[5].prompt='A friend says there are '+(total+e)+' '+noun+' in '+g+' groups of '+e+'. How many are there really?'
  }
  if(grade==='Grade 1'){
   items[3].equation='? groups of '+e+' = '+total
   items[4].equation=total+' objects shared equally into '+g+' groups'
  }
  if(grade==='Grade 2'){
   items[3].equation='? × '+e+' = '+total
   items[4].equation=g+' × ? = '+total
   items[5].equation=g+' × '+e+' = ?'
  }
  if(unit==='repeatedAddition')items[0].kind='Repeated addition'
  if(unit==='arrays')items[1].kind='Rows in the forest'
  if(unit==='skipCounting')items[2].kind='Skip-counting pattern'
  questions.push(...items)
 }
 return questions
}
function answerChoices(answer:number,limit:number,seed:number):number[]{
 const candidates=[answer,answer-2,answer+2,answer+1,answer-1,answer+3].map(v=>Math.max(0,Math.min(limit,v)))
 const unique=[...new Set(candidates)]
 for(let offset=1;unique.length<4&&offset<=limit;offset++){
  for(const value of [answer-offset,answer+offset].map(v=>Math.max(0,Math.min(limit,v)))){
   if(!unique.includes(value))unique.push(value)
   if(unique.length===4)break
  }
 }
 const sorted=unique.slice(0,4).sort((a,b)=>a-b)
 const shift=(seed+1)%sorted.length
 return [...sorted.slice(shift),...sorted.slice(0,shift)]
}
export function MultiplicationForest({grade,onBack,onComplete,onSkillAttempt,initialUnit='equalGroups'}:{grade:Grade;onBack:()=>void;onComplete:()=>void;onSkillAttempt:(key:string,correct:boolean)=>void;initialUnit?:MultiplicationUnit}){
 const [unit,setUnit]=useState<MultiplicationUnit>(initialUnit),[step,setStep]=useState(0),[questionIndex,setQuestionIndex]=useState(0),[answer,setAnswer]=useState<number|null>(null),[hint,setHint]=useState(false),[finished,setFinished]=useState<Record<string,boolean>>(()=>{try{return JSON.parse(localStorage.getItem('ne-multiplication-units')||'{}')}catch{return {}}}),[done,setDone]=useState(false),[sessionSize,setSessionSize]=useState(60)
 const lesson=gradeContent[grade][unit],questions=makeQuestions(grade,unit,lesson.groups,lesson.each),session=questions.slice(0,sessionSize),current=session[questionIndex],key=grade+'-'+unit
 const objects=Array.from({length:lesson.groups},(_,g)=>Array.from({length:lesson.each},(_,e)=><i className="forest-counter" key={g+'-'+e}/>))
 function choose(next:MultiplicationUnit){setUnit(next);setStep(0);setQuestionIndex(0);setAnswer(null);setHint(false);setDone(false);setSessionSize(60)}
 function beginPractice(){setStep(2);setQuestionIndex(0);setAnswer(null);setHint(false);setDone(false)}
 function check(){if(answer===null||done)return;const correct=answer===current.answer;onSkillAttempt('multiplication-'+grade+'-'+unit,correct);if(correct){if(questionIndex===session.length-1){if(sessionSize===60&&!finished[key]){const next={...finished,[key]:true};setFinished(next);try{localStorage.setItem('ne-multiplication-units',JSON.stringify(next))}catch{}onComplete()}setDone(true)}else{setQuestionIndex(i=>i+1);setAnswer(null);setHint(false)}}else setHint(true)}
 const answerLimit=current.kind==='How many groups?'?(grade==='Kindergarten'?5:grade==='Grade 1'?8:10):current.kind==='Fair sharing'?(grade==='Kindergarten'?4:grade==='Grade 1'?7:10):(grade==='Kindergarten'?20:grade==='Grade 1'?56:100)
 const choices=answerChoices(current.answer,answerLimit,questionIndex)
  const questionNarration=current.story+'. '+current.prompt+'. '+choices.join('. ')
 return <section className="lesson-page multiplication-forest">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">MULTIPLICATION FOREST · {grade.toUpperCase()}</span><h1>Discover the power of equal groups.</h1><p>Build groups, arrange rows, and find totals by counting equal amounts.</p></div>
  <div className="addition-unit-tabs">{unitOrder.map((u,i)=><button type="button" key={u} className={unit===u?'addition-unit-tab active':'addition-unit-tab'} aria-pressed={unit===u} onClick={()=>choose(u)}><span>{i+1}</span><strong>{units[u].name}</strong>{finished[grade+'-'+u]&&<b>✓</b>}</button>)}</div>
  <div className="addition-focus"><span>THIS IS WHAT WE'RE LEARNING</span><strong>{units[unit].focus}</strong></div>
  <div className="lesson-layout"><div className="lesson-main"><div className="lesson-progress"><span>{units[unit].name} · Step {step+1} of 3</span><div><i style={{width:((step+1)/3*100)+'%'}}/></div></div>
   {step===0&&<div className="lesson-card"><span className="step-label">1 · EXPLORE THE IDEA</span><h2>{lesson.title}</h2><p>{lesson.story}</p><ReadAloudButton text={[lesson.title,lesson.story,lesson.explain].join('. ')} label="Read lesson aloud"/><div className="forest-groups">{objects.map((group,i)=><div className="forest-group" key={i}><span>GROUP {i+1}</span><div>{group}</div><b>{lesson.each}</b></div>)}</div><div className="forest-total"><span>{lesson.groups} equal groups</span><strong>{lesson.groups*lesson.each} objects altogether</strong></div><div className="teaching-note"><strong>Think about it</strong><p>{lesson.explain}</p></div><button type="button" className="primary-button" onClick={()=>setStep(1)}>See how it works →</button></div>}
   {step===1&&<div className="lesson-card"><span className="step-label">2 · SEE HOW IT WORKS</span><h2>Let’s count the groups.</h2><p>{lesson.explain}</p><div className="forest-worked"><div className="forest-groups compact">{objects.map((group,i)=><div className="forest-group" key={i}><span>GROUP {i+1}</span><div>{group}</div></div>)}</div><strong>{Array(lesson.groups).fill(lesson.each).join(' + ')} = {lesson.groups*lesson.each}</strong>{grade==='Grade 2'&&<small>{lesson.groups} groups × {lesson.each} in each group = {lesson.groups*lesson.each}</small>}</div><div className="worked-example-stack"><h3>Try another example</h3><div className="worked-example"><span>EXAMPLE 1</span><strong>2 groups of 3 = 6</strong><p>Three in one group and three in another. The total is six.</p></div><div className="worked-example"><span>EXAMPLE 2</span><strong>3 groups of 2 = 6</strong><p>The groups look different, but the total is still six.</p></div></div><div className="teaching-note"><strong>Explorer tip</strong><p>Try counting all the objects, adding equal groups, or skip-counting. Choose the strategy that makes sense to you.</p></div><button type="button" className="primary-button" onClick={beginPractice}>Start the challenges →</button></div>}
   {step===2&&<div className="lesson-card"><span className="step-label">3 · PRACTISE & APPLY</span><div className="practice-round-heading"><span>CHALLENGE {questionIndex+1} OF {session.length}</span><strong>{current.kind}</strong></div><div className="multiplication-session-picker"><span>Choose your practice set</span><div>{[10,30,60].map(n=><button type="button" key={n} className={sessionSize===n?'active':''} aria-pressed={sessionSize===n} onClick={()=>{setSessionSize(n);setQuestionIndex(0);setAnswer(null);setHint(false);setDone(false)}}>{n} challenges</button>)}</div></div><div className="practice-round-track"><i style={{width:((questionIndex+(done?1:0))/session.length*100)+'%'}}/></div><div className="multiplication-question-story"><span>{current.story}</span></div><h2>{current.prompt}</h2><ReadAloudButton text={questionNarration} label="Read question and choices"/><div className="addition-equation"><strong>{current.equation}</strong></div><div className="forest-groups challenge-groups">{current.kind==='How many groups?'?<div className="forest-unassigned-objects">{Array.from({length:Math.min(current.groups*current.each,60)},(_,i)=><i className="forest-counter" key={i}/>)}</div>:current.kind==='Fair sharing'?Array.from({length:Math.min(current.groups,10)},(_,g)=><div className="forest-group empty-group" key={g}><span>GROUP {g+1}</span><div className="empty-group-space">?</div></div>):Array.from({length:Math.min(current.groups,10)},(_,g)=><div className="forest-group" key={g}><span>GROUP {g+1}</span><div>{Array.from({length:Math.min(current.each,10)},(_,i)=><i className="forest-counter" key={i}/>)}</div></div>)}</div><div className="answer-options">{choices.map(v=><button type="button" key={v} className={answer===v?'answer-choice selected-answer':'answer-choice'} aria-pressed={answer===v} onClick={()=>setAnswer(v)}>{v}</button>)}</div>{answer!==null&&<div className={answer===current.answer?'feedback success':'feedback'}>{answer===current.answer?'That’s right. You found the total!':'Not quite. Look at the groups and try again.'}</div>}{hint&&<div className="hint-box"><strong>A helpful hint</strong><p>{current.hint}</p></div>}<div className="practice-actions"><button type="button" className="secondary-button" onClick={()=>setHint(v=>!v)}>{hint?'Hide hint':'Show me a hint'}</button><button type="button" className="primary-button" disabled={answer===null||done} onClick={check}>{answer===current.answer?(questionIndex===session.length-1?'Finish practice':'Next challenge →'):'Check my answer'}</button></div>{done&&<div className="feedback success">Fantastic work! You completed all {session.length} challenges in this set. Choose another set or explore a different learning step.</div>}</div>}
  </div><aside className="coach-card"><img src={import.meta.env.BASE_URL+'images/clock-tower/16-clock-master.webp'} alt="The Number Explorers learning companions"/><span className="coach-label">A NOTE FROM YOUR EXPLORERS</span><h3>{step===2?'You are a group thinker!':'Let’s think together.'}</h3><p>{step===0?'Look closely. Does every group have the same number of objects?':step===1?'Count the same amount in each group. Add the groups to find the total.':'Take your time. You can draw groups, count them, or add equal amounts.'}</p><div className="coach-tip"><strong>Remember</strong><span>Multiplication begins with equal groups. Pictures and objects help us understand what the numbers mean.</span></div></aside></div>
 </section>
}
