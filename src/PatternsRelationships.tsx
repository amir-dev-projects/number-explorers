import {useMemo,useState} from 'react'
import {ReadAloudButton} from './components/ReadAloudButton'
import type {Grade} from './data/lessons'

type PatternUnit='repeating'|'growing'|'number'|'rules'|'missing'
type PatternQuestion={kind:string;prompt:string;answer:string;options:string[];hint:string;explain:string;sequence:string[];rule:string}
const unitOrder:PatternUnit[]=['repeating','growing','number','rules','missing']
const units:Record<PatternUnit,{name:string;focus:string}>={
 repeating:{name:'Repeating patterns',focus:'Notice a part that repeats and use it to continue the pattern.'},
 growing:{name:'Growing patterns',focus:'Notice how a pattern changes each time and predict what comes next.'},
 number:{name:'Number patterns',focus:'Explore skip counting and number sequences.'},
 rules:{name:'Pattern rules',focus:'Describe a rule and use it to work out a new value.'},
 missing:{name:'Missing numbers',focus:'Find a missing value by looking at the numbers around it.'}
}
const companionImage=import.meta.env.BASE_URL+'images/adventure-map.webp'
const shapeSets=[['Circle','Square'],['Triangle','Circle','Square'],['Circle','Square','Triangle','Rectangle']]
function makeChoices(answer:string,wrong:string[]):string[]{
 const result=[answer,...wrong.filter(x=>x!==answer)]
 for(let n=1;result.length<4;n++){const candidate=Number.isFinite(Number(answer))?String(Number(answer)+n):'Another possible rule '+n;if(!result.includes(candidate))result.push(candidate)}
 return result.slice(0,4)
}
function makeQuestion(grade:Grade,unit:PatternUnit,index:number):PatternQuestion{
 const round=Math.floor(index/6),style=index%6
 const level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 if(unit==='repeating'){
  const pattern=shapeSets[level]
  const visible=Array.from({length:pattern.length*2+1},(_,i)=>pattern[i%pattern.length])
  const answer=pattern[(visible.length-1)%pattern.length]
  const sequence=[...visible.slice(0,-1),'?']
  const options=makeChoices(answer,[...pattern.filter(x=>x!==answer),'Star','Heart'])
  const prompts=[
   'Which shape comes next?',
   'One shape is hidden. What belongs in the empty space?',
   'Which set of shapes repeats in this pattern?',
   'A friend puts a different shape where the next one should go. Which shape should they use?',
   'The pattern keeps going. Which shape will appear after the next one?',
   'Help the explorers finish decorating the path. What comes next?'
  ]
  const correct=style===2?'The same shapes repeat in the same order':answer
  const choices=style===2?['The same shapes repeat in the same order','The shapes get bigger each time','The shapes change randomly','Every shape appears only once']:options
  return {kind:['Continue the pattern','Find the missing shape','Describe the rule','Check a pattern','Predict ahead','Pattern story'][style],prompt:prompts[style],answer:correct,options:choices,hint:'Look at the first few shapes. Find the smallest group that repeats, then follow the same order.',explain:'The pattern repeats '+pattern.join(', then ')+'. The order stays the same each time.',sequence,rule:'Repeat: '+pattern.join(' → ')}
 }
 const start=unit==='rules'&&level===2?2+round*2:level===0?2+round%5:level===1?12+round*3:105+round*17
 const step=unit==='number'?(level===0?[2,5,10][round%3]:level===1?[2,5,10,25][round%4]:[5,10,25,100][round%4]):unit==='growing'?(level===0?1+round%3:level===1?2+round%5:5+round%8):(level===0?2:level===1?5:10)+round%3
 const multiplier=unit==='rules'&&level===2&&round%2===1?2:1
 const valueAt=(n:number)=>multiplier===2?start*Math.pow(2,n):start+step*n
 const values=Array.from({length:5},(_,i)=>valueAt(i))
 const answerValue=valueAt(5)
 const sequence=values.map(String)
 let answer=String(answerValue),prompt='What number comes next?',kind='Continue the sequence',hint='Compare two numbers beside each other. Work out how much the pattern changes each time.',explain=''
 let wrong=[String(answerValue+step),String(Math.max(0,answerValue-step)),String(answerValue+2*step)]
 if(style===1){const missingIndex=2;answer=String(values[missingIndex]);sequence[missingIndex]='?';prompt='Which number is missing from the pattern?';kind='Find the missing number';wrong=[String(answerValue),String(values[1]),String(values[3])]}
 if(style===2){answer=multiplier===2?'Multiply by 2':'Add '+step+' each time';prompt='Which rule describes this pattern?';kind='Describe the rule';wrong=['Add '+(step+1)+' each time','Subtract '+step+' each time','Multiply by 2'].filter(x=>x!==answer);wrong.push('Add 1 each time');explain=multiplier===2?'Each number is twice the number before it.':'Each number increases by '+step+'.'}
 if(style===3){const error=values[3]+(multiplier===2?3:step+1);sequence[3]=String(error);answer=String(values[3]);prompt='A friend made a mistake in the pattern. What should this number be?';kind='Spot the pattern mistake';wrong=[String(error),String(values[2]),String(values[4])]}
 if(style===4){answer=String(answerValue)+', '+String(valueAt(6));prompt='Which two numbers continue the pattern?';kind='Predict two steps';wrong=[String(answerValue)+', '+String(answerValue+step),String(answerValue-step)+', '+String(answerValue),String(answerValue+2*step)+', '+String(answerValue+3*step)]}
 if(style===5){prompt='The explorers are counting their collected tokens. The pattern continues in the same way. What number will they say next?';kind='Real-life pattern';}
 if(unit==='rules'){
  if(style===0){prompt='The rule is '+(multiplier===2?'double the number':'add '+step)+'. What comes after '+values[4]+'?';kind='Use the rule'}
  if(style===1){prompt='The rule machine changes '+start+' into '+values[1]+'. What is the missing rule?';kind='Rule machine';answer=multiplier===2?'Multiply by 2':'Add '+step;wrong=['Add '+(step+1),'Subtract '+step,'Multiply by 2'].filter(x=>x!==answer)}
 }
 if(unit==='missing'&&style===0){sequence[2]='?';answer=String(values[2]);prompt='Find the missing number so the sequence follows its rule.';kind='Complete the sequence';wrong=[String(values[1]),String(values[3]),String(answerValue)]}
 if(unit==='number'){hint='Count the jump from one number to the next. Keep making the same jump.';explain='The sequence increases by '+step+' each time. The next number is '+answerValue+'.'}
 if(unit==='growing'){hint='Look at how much is added each time. The amount of the increase stays the same.';explain='This growing pattern adds '+step+' each time, so the next number is '+answerValue+'.'}
 if(unit==='rules'){hint='Compare the input and output. Did the number increase by the same amount, or was it multiplied?';explain=explain||('Use the same rule for every number in the pattern.')}
 if(unit==='missing'){hint='Look at the number before and after the empty space. Find the change between them.';explain='The missing number is '+answer+'. It keeps the same rule going.'}
 const choices=makeChoices(answer,wrong)
 return {kind,prompt,answer,options:choices,hint,explain:explain||('The same change happens each time. The next number is '+answer+'.'),sequence,rule:multiplier===2?'Rule: double each time':'Rule: add '+step}
}
const lessonCopy:Record<Grade,Record<PatternUnit,{title:string;story:string;explain:string;example:string}>>={
 Kindergarten:{
  repeating:{title:'Patterns have a part that repeats.',story:'The explorers are making a path with coloured tiles. They place a circle, then a square, then a circle. What should come next?',explain:'A repeating pattern has a part that happens again and again in the same order. Look for the smallest part that repeats. Say the shapes aloud or point to each one.',example:'Circle, square, circle, square. The same two-shape part repeats.'},
  growing:{title:'Some patterns grow a little at a time.',story:'The team builds a tower. First it has one block, then two, then three. Each new tower has one more block.',explain:'A growing pattern changes each time. Look carefully at what is added. We can use objects or pictures to see how the pattern grows.',example:'1, 2, 3, 4. One is added each time.'},
  number:{title:'Numbers can follow a counting pattern.',story:'The explorers collect pairs of shells. They count 2, 4, 6, and keep going.',explain:'A number pattern follows a rule. Skip counting means counting by the same amount each time. Start with small jumps and use objects to check.',example:'2, 4, 6, 8. We add two each time.'},
  rules:{title:'A rule tells us what to do next.',story:'A friendly number machine adds two to every number that goes inside. Put in 3 and out comes 5.',explain:'A pattern rule tells how the pattern changes. Say the rule in simple words, then use it again to find the next part.',example:'Start at 3. Add 2. The answer is 5.'},
  missing:{title:'A missing part can be found.',story:'A tile is missing from the explorers’ path. Look at the tiles on both sides to work out what belongs there.',explain:'Use the parts you can see to find what is missing. Check that the whole pattern still follows the same rule.',example:'Circle, square, ?, square. The missing shape is circle.'}
 },
 'Grade 1':{
  repeating:{title:'Find the repeating unit.',story:'The explorers decorate a banner with a three-shape pattern. They need to repeat the same group without changing its order.',explain:'The repeating unit is the shortest group that repeats. It can contain two, three, or more items. Find the unit before continuing the whole pattern.',example:'Triangle, circle, square, triangle, circle, square. The repeating unit has three shapes.'},
  growing:{title:'Describe how a pattern grows.',story:'A bridge is built with 4 blocks in the first section, 7 in the next, and 10 in the next. Each section adds three blocks.',explain:'A growing pattern changes by a consistent amount. Compare neighbouring terms and describe the change. Use the same change to predict a later term.',example:'4, 7, 10, 13. Add 3 each time.'},
  number:{title:'Skip-count to find number relationships.',story:'The team counts points in groups of five. Each new count is five more than the last.',explain:'Skip counting follows equal jumps. Counting by 2s, 5s, 10s and other useful amounts helps us notice number relationships and prepare for multiplication.',example:'15, 20, 25, 30. Add 5 each time.'},
  rules:{title:'Describe and use a pattern rule.',story:'A number machine adds five to every number. If 12 goes in, 17 comes out. The same rule works for every input.',explain:'A rule describes the relationship between the numbers. Test it with more than one example. Then use it to predict an output or find a missing input.',example:'Input 12, add 5, output 17.'},
  missing:{title:'Use the rule to find a missing number.',story:'A number path has one blank space. The numbers before and after it help the explorers work out the missing value.',explain:'Find the change between the known numbers. Use that same change to fill the gap, then check the sequence from beginning to end.',example:'18, 23, ?, 33. Add 5 each time, so the missing number is 28.'}
 },
 'Grade 2':{
  repeating:{title:'Describe patterns with more than one attribute.',story:'The explorers arrange a repeating display using shape and size. They look for the full group that repeats, not just one feature.',explain:'A repeating unit may contain several items and attributes. Describe the order carefully, then predict what will appear in a later position.',example:'Large circle, small square, small circle, then repeat the same three-part unit.'},
  growing:{title:'Predict farther along a growing pattern.',story:'A garden has 6 stones in the first row, 14 in the second, and 22 in the third. Each row has eight more stones.',explain:'Compare consecutive terms to find the growth rule. Apply the same increase more than once to predict a later term. Explain why the rule still works.',example:'6, 14, 22, 30, 38. Add 8 each time.'},
  number:{title:'Explore larger number sequences.',story:'The explorers count supplies in groups of ten, twenty-five and one hundred. They use the size of each jump to predict later values.',explain:'Number patterns can use different step sizes. Look at the relationship between consecutive terms, then use the same jump to continue the sequence.',example:'250, 350, 450, 550. Add 100 each time.'},
  rules:{title:'Use a rule to connect inputs and outputs.',story:'A number machine doubles every number that enters. The explorers test several inputs to check that the rule always works.',explain:'A rule machine describes a relationship. Some rules add or subtract a fixed amount; others multiply. Test the rule with more than one input before using it.',example:'Input 6, double it, output 12.'},
  missing:{title:'Find missing values and check the pattern.',story:'A supply chart has missing entries. Use the pattern rule to work backwards or forwards and check every step.',explain:'A missing value can be between known terms or at the end. Work out the rule, calculate the missing value, and check that both neighbouring steps follow it.',example:'120, 220, ?, 420. Add 100 each time, so the missing number is 320.'}
 }
}
type Props={grade:Grade;initialUnit?:PatternUnit;onSkillAttempt:(key:string,correct:boolean)=>void;onComplete:()=>void;onBack:()=>void}
export function PatternsRelationships({grade,initialUnit='repeating',onSkillAttempt,onComplete,onBack}:Props){
 const [unit,setUnit]=useState<PatternUnit>(initialUnit),[index,setIndex]=useState(0),[answer,setAnswer]=useState<string|null>(null),[hint,setHint]=useState(false),[sessionSize,setSessionSize]=useState(60),[completed,setCompleted]=useState(false)
 const lesson=lessonCopy[grade][unit]
 const bank=useMemo(()=>Array.from({length:60},(_,i)=>makeQuestion(grade,unit,i)),[grade,unit])
 const current=bank[index]
 const correct=answer===current.answer
 const skillKey='patterns-'+grade+'-'+unit
 function reset(next:PatternUnit){setUnit(next);setIndex(0);setAnswer(null);setHint(false);setCompleted(false)}
 function choose(option:string){if(answer!==null)return;setAnswer(option);onSkillAttempt(skillKey,option===current.answer)}
 function next(){if(index+1>=sessionSize){setCompleted(true);onComplete();return}setIndex(x=>x+1);setAnswer(null);setHint(false)}
 return <section className="lesson-page patterns-module">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">PATTERNS & RELATIONSHIPS · {grade.toUpperCase()}</span><h1>Discover the rule. Predict what comes next.</h1><p>Look for what repeats, what changes and how numbers are connected.</p></div>
  <div className="module-hero patterns-hero"><img src={companionImage} alt="The Number Explorers companions study a pattern map"/><div><strong>Let's look for clues together.</strong><span>{lesson.story}</span></div></div>
  <div className="patterns-unit-tabs">{unitOrder.map((key,i)=><button type="button" key={key} className={unit===key?'active':''} aria-pressed={unit===key} onClick={()=>reset(key)}><span>{i+1}</span>{units[key].name}</button>)}</div>
  <section className="patterns-teaching"><div><span className="visual-label">WHAT YOU WILL DISCOVER</span><h2>{lesson.title}</h2><p>{units[unit].focus}</p><p>{lesson.explain}</p><ReadAloudButton text={[lesson.title,units[unit].focus,lesson.explain,lesson.example].join('. ')} label="Read lesson aloud"/></div><div className="patterns-example"><span className="visual-label">LET'S TRY ONE TOGETHER</span><div>{lesson.example}</div><strong>{unit==='repeating'?'Find the part that repeats':unit==='growing'?'Compare two steps':unit==='rules'?'Apply the same rule':'Look for the change'}</strong></div></section>
  <div className="patterns-worked"><span className="visual-label">PATTERN MODEL</span><div className="pattern-sequence" aria-label="Example pattern">{current.sequence.map((value,i)=><span key={i} className={value==='?'?'missing':''}>{value}</span>)}</div><p><strong>{current.rule}</strong> · {current.kind}</p></div>
  <div className="number-session-picker patterns-session"><span>Choose a practice length</span><div>{[10,30,60].map(size=><button type="button" key={size} className={sessionSize===size?'active':''} onClick={()=>{setSessionSize(size);setIndex(0);setAnswer(null);setCompleted(false)}}>{size} challenges</button>)}</div></div>
  <div className="practice-round-track"><i style={{width:((index+(completed?1:0))/sessionSize*100)+'%'}}/></div>
  {completed?<section className="patterns-complete"><span className="visual-label">SESSION COMPLETE</span><h2>You found the pattern rule.</h2><p>You worked through {sessionSize} challenges in {units[unit].name.toLowerCase()}. Try another learning step or come back later to practise again.</p><button type="button" className="primary-button" onClick={()=>reset(unit)}>Practise this step again</button></section>:<section className="practice-card patterns-practice">
   <div className="practice-card-top"><span>{current.kind}</span><strong>Challenge {index+1} of {sessionSize}</strong></div>
   <h2>{current.prompt}</h2><ReadAloudButton text={[current.prompt,...current.options].join('. ')} label="Read question and choices"/>
   <div className="pattern-sequence question-sequence">{current.sequence.map((value,i)=><span key={i} className={value==='?'?'missing':''}>{value}</span>)}</div>
   <div className="patterns-options">{current.options.map(option=><button type="button" key={option} disabled={answer!==null} className={answer===option?(correct?'correct':'incorrect'):''} onClick={()=>choose(option)}>{option}</button>)}</div>
   <div className="practice-actions"><button type="button" className="hint-button" onClick={()=>setHint(x=>!x)}>{hint?'Hide hint':'Show a hint'}</button></div>
   {hint&&<p className="practice-hint" role="status">{current.hint}</p>}
   {answer!==null&&<div className={correct?'practice-feedback correct':'practice-feedback'} role="status"><strong>{correct?'That is right.':'Good try. Let’s look at the rule.'}</strong><p>{current.explain}</p><button type="button" className="primary-button" onClick={next}>{index+1>=sessionSize?'Finish session':'Next challenge'}</button></div>}
  </section>}
 </section>
}
