import {useMemo,useState} from 'react'
import {ReadAloudButton} from './components/ReadAloudButton'
import type {Grade} from './data/lessons'

type OddEvenUnit='pairs'|'patterns'|'operations'|'everyday'
type OddEvenQuestion={kind:string;prompt:string;answer:string;options:string[];hint:string;explain:string;model:'pairs'|'sequence'|'equation'|'story';number:number;sequence:number[];items:string[]}
const unitOrder:OddEvenUnit[]=['pairs','patterns','operations','everyday']
const units:Record<OddEvenUnit,{name:string;focus:string}>={
 pairs:{name:'Pair it up',focus:'Make pairs, find leftovers and understand what makes a number odd or even.'},
 patterns:{name:'Odd & even patterns',focus:'Count by twos and notice how odd and even numbers follow a pattern.'},
 operations:{name:'Add & subtract',focus:'Explore what happens to odd and even numbers when we add or subtract.'},
 everyday:{name:'Everyday groups',focus:'Use pairs and groups to solve real-life problems.'}
}
const image=import.meta.env.BASE_URL+'images/adventure-map.webp'
function choices(answer:string,wrong:string[]):string[]{
 const result=[answer,...wrong.filter(x=>x!==answer)]
 for(let i=1;result.length<4;i++){const candidate=Number.isFinite(Number(answer))?String(Number(answer)+i):'Another possible answer '+i;if(!result.includes(candidate))result.push(candidate)}
 return result.slice(0,4)
}
function makeQuestion(grade:Grade,unit:OddEvenUnit,index:number):OddEvenQuestion{
 const round=Math.floor(index/6),style=index%6,level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 const n=level===0?(round*3+style*2)%21:level===1?(round*13+style*7)%101:(round*97+style*41)%1001
 let answer='',prompt='',kind='',hint='',explain='',model:OddEvenQuestion['model']='pairs',sequence:number[]=[]
 if(unit==='pairs'){
  model='pairs'
  if(style===0){answer=n%2===0?'Even':'Odd';prompt='Is '+n+' an odd number or an even number?';kind='Name the number';hint='Try making pairs. If every object has a partner, the number is even. If one is left, it is odd.';explain=n===0?'Zero is even. It makes zero pairs and has no leftover.':n%2===0?n+' makes '+(n/2)+' pairs with no leftover, so it is even.':n+' makes '+Math.floor(n/2)+' pairs with one leftover, so it is odd.'}
  if(style===1){answer=String(Math.floor(n/2));prompt='How many pairs can you make with '+n+' objects?';kind='Count the pairs';hint='Put two objects together in each pair. Count how many pairs you make.';explain=n+' objects make '+Math.floor(n/2)+' complete pairs.'}
  if(style===2){answer=n%2===0?'No leftover':'One leftover';prompt='After making pairs with '+n+' objects, what is left?';kind='Find the leftover';hint='An odd number has one object left after making pairs. An even number has none.';explain=n%2===0?'Every object has a partner. There is no leftover.':'One object has no partner, so there is one leftover.'}
  if(style===3){answer=String(n%2===0?0:1);prompt='How many more objects do you need to make '+n+' into an even number?';kind='Make an even group';hint='If one object is left over, add one more to make another pair.';explain=n%2===0?n+' is already even, so add zero.':'Add one to make '+(n+1)+', which is even.'}
  if(style===4){answer=String(n%10);prompt='What is the ones digit in '+n+'?';kind='Look at the ones digit';hint='The ones digit is the digit at the far right of the number.';explain='The ones digit in '+n+' is '+(n%10)+'. If it is 0, 2, 4, 6 or 8, the number is even.'}
  if(style===5){answer=n%2===0?'Yes':'No';prompt='Can every object in a group of '+n+' be matched with one partner?';kind='Check the pairs';hint='Imagine placing the objects into pairs of two.';explain=n%2===0?'Yes. '+n+' is even, so there is no object left without a partner.':'No. '+n+' is odd, so one object will be left without a partner.'}
  const wrong=style===0?['Even','Odd','Both','Neither'].filter(x=>x!==answer):style===1?[String(Math.floor(n/2)+1),String(Math.max(0,Math.floor(n/2)-1)),String(n)]:style===2?['No leftover','One leftover','Two leftovers','Three leftovers'].filter(x=>x!==answer):style===3?['0','1','2'].filter(x=>x!==answer):style===4?['0','2','5','8'].filter(x=>x!==answer):['Yes','No','Only if the number is large'].filter(x=>x!==answer)
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,model,number:n,sequence:[],items:[String(Math.floor(n/2))+' complete pairs',n%2===1?'1 leftover':'No leftover']}
 }
 if(unit==='patterns'){
  model='sequence'
  const base=level===0?(round%5)*2:level===1?round*8:round*80
  const start=base+(round%2===0?0:1),values=Array.from({length:5},(_,i)=>start+i*2),next=start+10
  sequence=[...values]
  if(style===0){answer=String(next);prompt='What number comes next? '+values.join(', ')+', ...';kind='Continue the pattern';hint='The number gets 2 bigger each time. Count forward by twos.';explain='Add 2 each time. '+values[4]+' + 2 = '+next+'.'}
  if(style===1){answer=String(values[2]);sequence[2]=-1;prompt='Which number is missing? '+values.map((x,i)=>i===2?'?':x).join(', ');kind='Find the missing number';hint='Look at the number before and after the space. The pattern counts by twos.';explain='The missing number is '+values[2]+'. The pattern increases by 2 each time.'}
  if(style===2){answer='Add 2 each time';prompt='What rule describes this number pattern? '+values.join(', ');kind='Find the rule';hint='Compare two numbers beside each other. How much does the number change?';explain='The pattern adds 2 each time. This keeps the numbers all odd or all even.'}
  if(style===3){const target=values[3];answer=target%2===0?'Even':'Odd';prompt='Is '+target+' odd or even?';kind='Classify a pattern number';hint='Check the ones digit or try pairing the objects.';explain=target%2===0?target+' is even because it can be split into pairs.':target+' is odd because one is left over.'}
  if(style===4){answer='2';prompt='How much does the pattern increase each time?';kind='Find the step';hint='Subtract one number from the next.';explain='Each number is 2 greater than the number before it.'}
  if(style===5){answer=next+', '+(next+2);prompt='Which two numbers continue the pattern?';kind='Predict two numbers';hint='Keep adding 2, then add 2 again.';explain='The next numbers are '+next+' and '+(next+2)+'.'}
  const wrong=style===0?[String(next+1),String(next-1),String(next+2)]:style===1?[String(values[1]),String(values[3]),String(values[2]+1)]:style===2?['Add 1 each time','Add 5 each time','Subtract 2 each time']:style===3?['Even','Odd','Both'].filter(x=>x!==answer):style===4?['1','3','5']: [next+', '+(next+1),next+', '+(next+3),(next+2)+', '+(next+4)]
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,model,number:start,sequence,items:[]}
 }
 if(unit==='operations'){
  model='equation'
  const parityPairs:[[number,number],[number,number],[number,number],[number,number],[number,number],[number,number]]=[[0,0],[1,1],[0,1],[0,0],[1,1],[0,1]]
  const [pa,pb]=parityPairs[style]
  const rawA=level===0?8+round*2:level===1?30+round*5:300+round*30
  const rawB=level===0?2+round%4:level===1?10+round%7:100+round*15
  const a=rawA+(rawA%2===pa?0:1),b=rawB+(rawB%2===pb?0:1)
  const subtract=style>=3,result=subtract?a-b:a+b
  answer=result%2===0?'Even':'Odd'
  prompt='Is the '+(subtract?'difference':'total')+' of '+a+(subtract?' − ':' + ')+b+' even or odd?'
  kind=subtract?'Subtract odd and even numbers':'Add odd and even numbers'
  hint='An even number can be paired with no leftover. An odd number has one leftover. Think about what happens to the leftovers.'
  explain=a+(subtract?' − ':' + ')+b+' = '+result+'. The result is '+answer.toLowerCase()+'. '+(pa===0&&pb===0?'Even and even make an even result.':pa===1&&pb===1?'Odd and odd make an even result.':'Odd and even make an odd result.')
  const wrong=['Even','Odd','Both','Neither'].filter(x=>x!==answer)
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,model,number:result,sequence:[],items:[String(a),subtract?'−':'+',String(b),'=',String(result)]}
 }
 if(unit==='everyday'){
  model='story'
  const things=['chairs at a party','socks in a drawer','apples for lunch','children in a game','wheels for toy cars','gloves for a class']
  const thing=things[round%things.length]
  if(style===0){answer=n%2===0?'Yes':'No';prompt='There are '+n+' '+thing+'. Can everyone or everything be put into pairs?';kind='Make equal pairs';hint='Try grouping the objects two at a time. Check whether one is left.';explain=n%2===0?'Yes. Every item can be matched in a pair.':'No. One item will be left without a partner.'}
  if(style===1){answer=String(Math.floor(n/2));prompt='There are '+n+' '+thing+'. How many pairs can you make?';kind='Count the pairs';hint='Each pair needs two. Divide the number into groups of two.';explain='You can make '+Math.floor(n/2)+' pairs from '+n+' items.'}
  if(style===2){answer=String(n%2);prompt='How many items are left after making pairs with '+n+' '+thing+'?';kind='Count what is left';hint='An even number leaves zero. An odd number leaves one.';explain=n%2===0?'No items are left over.':'One item is left over.'}
  if(style===3){answer=String(n%2);prompt='How many more items are needed so that '+n+' '+thing+' can all be paired?';kind='Make every pair complete';hint='If one item is waiting for a partner, add one more.';explain=n%2===0?'The group is already even. No more items are needed.':'Add one more item to make an even group.'}
  if(style===4){answer=n%2===0?'Even':'Odd';prompt='The group has '+n+' items. Which word describes the number of items?';kind='Describe the group';hint='Think about whether the items can all be matched in pairs.';explain=n%2===0?'The group is even because every item has a partner.':'The group is odd because one item is left without a partner.'}
  if(style===5){answer=n%2===0?'Add an even number':'Add an odd number';prompt='What kind of number could you add to '+n+' to make the total even?';kind='Plan the next group';hint='Even plus even is even. Odd plus odd is even.';explain=n%2===0?'Add an even number to an even number to keep the total even.':'Add an odd number to an odd number to make an even total.'}
  const wrong=style===0?['Yes','No','Only if there are ten','Sometimes'].filter(x=>x!==answer):style===1?[String(Math.floor(n/2)+1),String(Math.max(0,Math.floor(n/2)-1)),String(n)]:style===2?['0','1','2'].filter(x=>x!==answer):style===3?['0','1','2'].filter(x=>x!==answer):style===4?['Even','Odd','Both'].filter(x=>x!==answer):answer==='Add an even number'?['Add an odd number','Add zero','Add a number of any type']:['Add an even number','Add zero','Subtract one']
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,model,number:n,sequence:[],items:[thing,String(n)]}
 }
 return {kind,prompt,answer,options:choices(answer,[]),hint,explain,model,number:n,sequence:[],items:[]}
}
const copy:Record<Grade,Record<OddEvenUnit,{title:string;story:string;explain:string;example:string}>>={
 Kindergarten:{
  pairs:{title:'Even numbers make complete pairs.',story:'The explorers collect stones and put them into pairs. Some groups have one stone left over. They want to find out why.',explain:'An even number can be split into pairs with none left over. An odd number has one left over. Zero is even because there are no objects left without a partner.',example:'4 stones make 2 pairs. 5 stones make 2 pairs and 1 leftover.'},
  patterns:{title:'Count by twos to find a pattern.',story:'The explorers hop along a number path. Each hop moves forward two spaces, landing on even numbers or odd numbers.',explain:'When you count by twos, you stay on the same kind of number. Starting at 0 gives even numbers. Starting at 1 gives odd numbers.',example:'0, 2, 4, 6, 8 are even. 1, 3, 5, 7, 9 are odd.'},
  operations:{title:'Put odd and even groups together.',story:'The explorers join two groups of stones and check whether every stone can still find a partner.',explain:'Pairing helps us see what happens when we add or take away objects. Two even groups make an even group. An odd group and an even group make an odd group.',example:'2 + 4 makes 6. Every object can still be paired.'},
  everyday:{title:'Find pairs in everyday life.',story:'The explorers look for pairs of shoes, gloves and seats. They count the items and check whether one is left out.',explain:'Odd and even numbers help us share objects fairly into pairs. If one item is left without a partner, the total is odd. If there is no leftover, the total is even.',example:'6 socks make 3 pairs. 7 socks make 3 pairs and 1 leftover.'}
 },
 'Grade 1':{
  pairs:{title:'Use pairing to classify numbers to 100.',story:'The explorers organize collections up to 100. They use pairs and groups of ten to decide whether a number is odd or even.',explain:'Every even number can be grouped into pairs with none left over. Every odd number has one leftover. The ones digit tells us whether a number is odd or even.',example:'34 is even because its ones digit is 4. 57 is odd because its ones digit is 7.'},
  patterns:{title:'Recognize odd and even number patterns.',story:'The explorers use a hundred chart to follow even and odd patterns. They notice that counting by twos skips every other number.',explain:'Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9. Counting by twos helps us list the numbers in each group.',example:'Even: 20, 22, 24, 26. Odd: 21, 23, 25, 27.'},
  operations:{title:'Explore odd and even addition rules.',story:'The explorers join and separate groups of counters. They look for a pattern in the result when they add or subtract odd and even numbers.',explain:'Even plus even makes even. Odd plus odd makes even. Odd plus even makes odd. The same parity patterns work for subtraction when the answer is a whole number.',example:'12 + 8 = 20 (even). 13 + 7 = 20 (even). 13 + 8 = 21 (odd).'},
  everyday:{title:'Use odd and even numbers to solve problems.',story:'The explorers arrange seats, socks and game teams. They use odd and even thinking to see whether everyone can be paired.',explain:'Odd and even numbers help with grouping and sharing. If the total is odd, one item remains after making pairs. If it is even, every item has a partner.',example:'A class of 24 can make 12 pairs. A class of 25 has one person left after making 12 pairs.'}
 },
 'Grade 2':{
  pairs:{title:'Use place value to classify numbers to 1,000.',story:'The explorers build large numbers with hundreds, tens and ones. They look closely at the ones digit to decide whether the number is odd or even.',explain:'A number is even when its ones digit is 0, 2, 4, 6 or 8. It is odd when its ones digit is 1, 3, 5, 7 or 9. The hundreds and tens do not change the odd-or-even rule.',example:'624 is even because it ends in 4. 731 is odd because it ends in 1.'},
  patterns:{title:'Extend odd and even patterns to 1,000.',story:'The explorers follow number patterns across a large number chart. They skip count by twos and predict numbers farther along the path.',explain:'Adding 2 keeps a number odd or even. The pattern continues in the same way even when the numbers get larger. Check the ones digit to confirm.',example:'Even: 198, 200, 202, 204. Odd: 199, 201, 203, 205.'},
  operations:{title:'Explain parity when adding and subtracting.',story:'The explorers solve number puzzles with hundreds. They predict whether the answer will be odd or even before calculating.',explain:'The parity rules stay the same for larger numbers. Even and even make even. Odd and odd make even. Odd and even make odd. Subtraction follows the same pairing logic.',example:'324 + 118 = 442 (even). 325 + 118 = 443 (odd).'},
  everyday:{title:'Apply odd and even thinking in real situations.',story:'The explorers plan teams, arrange supplies and organize large groups. They use the ones digit and pairing to check whether a group can be divided into pairs.',explain:'Odd and even numbers are useful when sharing objects into pairs or organizing equal groups. For large numbers, the ones digit gives a quick check.',example:'A group of 248 can be split into pairs. A group of 249 has one left over.'}
 }
}
type Props={grade:Grade;initialUnit?:OddEvenUnit;onSkillAttempt:(key:string,correct:boolean)=>void;onComplete:()=>void;onBack:()=>void}
export function OddEvenWorld({grade,initialUnit='pairs',onSkillAttempt,onComplete,onBack}:Props){
 const [unit,setUnit]=useState<OddEvenUnit>(initialUnit),[index,setIndex]=useState(0),[answer,setAnswer]=useState<string|null>(null),[hint,setHint]=useState(false),[sessionSize,setSessionSize]=useState(60),[completed,setCompleted]=useState(false)
 const level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 const lesson=copy[grade][unit]
 const bank=useMemo(()=>Array.from({length:60},(_,i)=>makeQuestion(grade,unit,i)),[grade,unit])
 const current=bank[index],correct=answer===current.answer,skillKey='oddEven-'+grade+'-'+unit
 const pairCount=Math.floor(current.number/2),leftover=current.number%2
 function reset(next:OddEvenUnit){setUnit(next);setIndex(0);setAnswer(null);setHint(false);setCompleted(false)}
 function choose(option:string){if(answer!==null)return;setAnswer(option);onSkillAttempt(skillKey,option===current.answer)}
 function next(){if(index+1>=sessionSize){setCompleted(true);onComplete();return}setIndex(x=>x+1);setAnswer(null);setHint(false)}
 const placeValues=level>=1?{hundreds:Math.floor(current.number/100),tens:Math.floor(current.number%100/10),ones:current.number%10}:null
 return <section className="lesson-page odd-even-module">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">ODD & EVEN NUMBERS · {grade.toUpperCase()}</span><h1>Can every number make pairs?</h1><p>Pair objects, follow number patterns and discover the odd-and-even rules.</p></div>
  <div className="module-hero odd-even-hero"><img src={image} alt="The Number Explorers companions investigate a number puzzle"/><div><strong>Let's find the leftover together.</strong><span>{lesson.story}</span></div></div>
  <div className="odd-even-unit-tabs">{unitOrder.map((key,i)=><button type="button" key={key} className={unit===key?'active':''} aria-pressed={unit===key} onClick={()=>reset(key)}><span>{i+1}</span>{units[key].name}</button>)}</div>
  <section className="odd-even-teaching"><div><span className="visual-label">WHAT YOU WILL DISCOVER</span><h2>{lesson.title}</h2><p>{units[unit].focus}</p><p>{lesson.explain}</p><ReadAloudButton text={[lesson.title,units[unit].focus,lesson.explain,lesson.example].join('. ')} label="Read lesson aloud"/></div><div className="odd-even-example"><span className="visual-label">TRY THIS EXAMPLE</span><p>{lesson.example}</p><strong>{grade==='Kindergarten'?'Make pairs with objects':grade==='Grade 1'?'Check the ones digit':'Use place value and number rules'}</strong></div></section>
  <div className="number-session-picker odd-even-session"><span>Choose a practice length</span><div>{[10,30,60].map(size=><button type="button" key={size} className={sessionSize===size?'active':''} onClick={()=>{setSessionSize(size);setIndex(0);setAnswer(null);setCompleted(false)}}>{size} challenges</button>)}</div></div>
  <div className="practice-round-track"><i style={{width:((index+(completed?1:0))/sessionSize*100)+'%'}}/></div>
  {completed?<section className="odd-even-complete"><span className="visual-label">LEARNING STEP COMPLETE</span><h2>You found the pattern.</h2><p>You completed {sessionSize} challenges in {units[unit].name.toLowerCase()}. Choose another learning step or come back later to practise again.</p><button type="button" className="primary-button" onClick={()=>reset(unit)}>Practise this step again</button></section>:<section className="practice-card odd-even-practice">
   <div className="practice-card-top"><span>{current.kind}</span><strong>Challenge {index+1} of {sessionSize}</strong></div>
   <h2>{current.prompt}</h2><ReadAloudButton text={[current.prompt,...current.options].join('. ')} label="Read question and choices"/>
   {current.model==='pairs'&&<div className="odd-even-visual"><div className="odd-even-number">{current.number}</div>{level>=1&&placeValues?<div className="odd-even-place-values"><span><strong>{placeValues.hundreds}</strong> hundreds</span><span><strong>{placeValues.tens}</strong> tens</span><span className={placeValues.ones%2?'odd':'even'}><strong>{placeValues.ones}</strong> ones</span></div>:null}<div className="odd-even-pair-board">{current.number<=20?Array.from({length:pairCount},(_,i)=><div className="odd-even-pair" key={i}><i/><i/></div>):<div className="odd-even-large-pairs"><strong>{pairCount} complete pairs</strong><span>Ones digit: {current.number%10}</span></div>}{current.number<=20&&leftover===1&&<div className="odd-even-leftover"><i/><small>left over</small></div>}{current.number===0&&<span className="odd-even-empty">No objects to pair</span>}</div><div className="odd-even-visual-caption">{pairCount} complete pairs · {leftover===1?'1 leftover':'no leftover'}</div></div>}
   {current.model==='sequence'&&<div className="odd-even-sequence">{current.sequence.map((value,i)=><span key={i} className={value===-1?'missing':value%2===0?'even':'odd'}>{value===-1?'?':value}</span>)}</div>}
   {current.model==='equation'&&<div className="odd-even-equation">{current.items.map((item,i)=><span key={i} className={item==='+'||item==='−'||item==='='?'operator':''}>{item}</span>)}</div>}
   {current.model==='story'&&<div className="odd-even-story-model"><strong>{current.number}</strong><span>items in the group</span><div><b>{pairCount}</b> pairs</div><small>{leftover===1?'One item needs a partner':'Every item has a partner'}</small></div>}
   <div className="odd-even-options">{current.options.map(option=><button type="button" key={option} disabled={answer!==null} className={answer===option?(correct?'correct':'incorrect'):''} onClick={()=>choose(option)}>{option}</button>)}</div>
   <div className="practice-actions"><button type="button" className="hint-button" onClick={()=>setHint(x=>!x)}>{hint?'Hide hint':'Show a hint'}</button></div>
   {hint&&<p className="practice-hint" role="status">{current.hint}</p>}
   {answer!==null&&<div className={correct?'practice-feedback correct':'practice-feedback'} role="status"><strong>{correct?'That is right.':'Good try. Let’s make pairs and check.'}</strong><p>{current.explain}</p><button type="button" className="primary-button" onClick={next}>{index+1>=sessionSize?'Finish learning step':'Next challenge'}</button></div>}
  </section>}
 </section>
}
