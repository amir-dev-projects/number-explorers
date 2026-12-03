import {useMemo,useState} from 'react'
import {ReadAloudButton} from './components/ReadAloudButton'
import type {Grade} from './data/lessons'

type Mission='market'|'kitchen'|'playground'|'builder'|'nature'|'planner'
type MissionItem={label:string;value:number;unit:string}
type MissionQuestion={kind:string;prompt:string;answer:string;options:string[];hint:string;explain:string;items:MissionItem[];model:'groups'|'equation'|'tool'|'timeline'}
const missionOrder:Mission[]=['market','kitchen','playground','builder','nature','planner']
const missions:Record<Mission,{name:string;focus:string;tool:string;toolWrong:string[];setting:string;objects:[string,string];story:string}>={
 market:{name:'Market Street',focus:'Count items, compare prices and solve simple shopping problems.',tool:'Price list',toolWrong:['Ruler','Clock','Balance scale'],setting:'market stall',objects:['apples','oranges'],story:'The explorers visit a market stall. They count the fruit, check the price labels and work out what they need.'},
 kitchen:{name:'Kitchen Lab',focus:'Count ingredients, combine amounts and follow a recipe.',tool:'Measuring cup',toolWrong:['Calendar','Ruler','Stopwatch'],setting:'kitchen',objects:['cups of flour','spoons of oats'],story:'The explorers are making a snack. They read a recipe, count ingredients and measure carefully.'},
 playground:{name:'Playground Challenge',focus:'Keep score, compare results and measure time and movement.',tool:'Scoreboard',toolWrong:['Measuring jug','Calendar','Balance scale'],setting:'playground',objects:['points','jumps'],story:'The explorers play a friendly game. They keep track of points, compare scores and take turns.'},
 builder:{name:'Builder’s Workshop',focus:'Count building pieces, compare lengths and plan a sturdy design.',tool:'Ruler or measuring tape',toolWrong:['Measuring cup','Clock','Tally chart'],setting:'workshop',objects:['blocks','wooden pieces'],story:'The explorers build a bridge. They count blocks, compare lengths and check that each part fits.'},
 nature:{name:'Nature Trail',focus:'Count animals and plants, group collections and record what you find.',tool:'Tally chart',toolWrong:['Measuring cup','Clock','Ruler'],setting:'nature trail',objects:['birds','flowers'],story:'The explorers visit a nature trail. They count what they see, group similar things and record their discoveries.'},
 planner:{name:'Adventure Planner',focus:'Organize events, count supplies and solve simple planning problems.',tool:'Calendar and clock',toolWrong:['Balance scale','Measuring cup','Shape sorter'],setting:'adventure camp',objects:['supplies','activity cards'],story:'The explorers plan a day trip. They organize the schedule, count supplies and make sure everything is ready.'}
}
const image=import.meta.env.BASE_URL+'images/adventure-map.webp'
function choices(answer:string,wrong:string[]):string[]{
 const result=[answer,...wrong.filter(x=>x!==answer)]
 for(let i=1;result.length<4;i++){const candidate=Number.isFinite(Number(answer))?String(Number(answer)+i):'Another possible answer '+i;if(!result.includes(candidate))result.push(candidate)}
 return result.slice(0,4)
}
function makeQuestion(grade:Grade,mission:Mission,index:number):MissionQuestion{
 const round=Math.floor(index/6),style=index%6,level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 const info=missions[mission]
 const a=level===0?4+round*2:level===1?10+round*4:20+round*5
 const b=level===0?1+round%4:level===1?3+round%7:5+round%9
 const total=a+b
 const right=a+(round%2===0?b:-b)
 const left=a
 const noun=info.objects[0]
 let answer='',prompt='',kind='',hint='',explain='',model:MissionQuestion['model']='groups',items:MissionItem[]=[]
 if(style===0){
  answer=String(total)
  prompt='The explorers have '+a+' '+noun+' and collect '+b+' more. How many '+noun+' do they have altogether?'
  kind='Put amounts together'
  hint='Join the two groups. Count the first amount, then add the extra amount.'
  explain=a+' + '+b+' = '+total+'. Put the groups together to find the total.'
  items=[{label:'First group',value:a,unit:noun},{label:'More collected',value:b,unit:noun}]
 }
 if(style===1){
  answer=String(a)
  prompt='There are '+total+' '+noun+'. The explorers use '+b+'. How many '+noun+' are left?'
  kind='Find what remains'
  hint='Start with the whole amount. Take away the amount that was used.'
  explain=total+' − '+b+' = '+a+'. There are '+a+' '+noun+' left.'
  items=[{label:'At the start',value:total,unit:noun},{label:'Used',value:b,unit:noun},{label:'Left',value:a,unit:noun}]
  model='equation'
 }
 if(style===2){
  answer=left>right?'First group':'Second group'
  prompt='Which group has more '+noun+': the first group with '+left+', or the second group with '+right+'?'
  kind='Compare two groups'
  hint='Look at both amounts. The greater number tells you which group has more.'
  explain=left+' compared with '+right+': '+answer.toLowerCase()+' has more.'
  items=[{label:'First group',value:left,unit:noun},{label:'Second group',value:right,unit:noun}]
 }
 if(style===3){
  answer=String(b)
  prompt='The explorers need '+total+' '+noun+' for the '+info.setting+'. They already have '+a+'. How many more do they need?'
  kind='Find the missing amount'
  hint='Think about how much must be added to '+a+' to make '+total+'.'
  explain=a+' + '+b+' = '+total+'. They need '+b+' more.'
  items=[{label:'Already have',value:a,unit:noun},{label:'Need altogether',value:total,unit:noun},{label:'Still needed',value:b,unit:noun}]
  model='equation'
 }
 if(style===4){
  answer=info.tool
  prompt='Which tool would help the explorers '+(mission==='market'?'check the cost of each item?':mission==='kitchen'?'measure an amount of liquid?':mission==='playground'?'keep track of the team’s points?':mission==='builder'?'measure the length of a wooden piece?':mission==='nature'?'record how many birds they see?':'keep track of the day and event times?')
  kind='Choose a useful tool'
  hint='Think about the information the explorers need. Choose a tool made for that job.'
  explain='Using the '+info.tool.toLowerCase()+' helps the explorers with this task.'
  items=[{label:'The task',value:1,unit:mission==='planner'?'schedule':'measurement or count'},{label:'Choose a tool',value:1,unit:'that fits the task'}]
  model='tool'
 }
 if(style===5){
  answer=String(total)
  prompt='A friend says '+a+' '+noun+' and '+b+' more make '+(total+1)+'. What is the correct total?'
  kind='Check the answer'
  hint='Add the two groups carefully. Check the total by counting on or using a drawing.'
  explain='The correct calculation is '+a+' + '+b+' = '+total+'. The suggested answer is one too many.'
  items=[{label:'First amount',value:a,unit:noun},{label:'Second amount',value:b,unit:noun},{label:'Correct total',value:total,unit:noun}]
  model='equation'
 }
 if(mission==='planner'&&style===4){items=[{label:'Calendar',value:7,unit:'days in a week'},{label:'Clock',value:60,unit:'minutes in an hour'}];model='timeline'}
 return {kind,prompt,answer,options:choices(answer,style===4?info.toolWrong:style===2?['First group','Second group','Both groups are equal'].filter(x=>x!==answer):style===5?[String(total+1),String(Math.max(0,total-1)),String(total+2)]:style===1?[String(a+1),String(Math.max(0,a-1)),String(total)]:style===3?[String(b+1),String(Math.max(0,b-1)),String(a)]:[String(total+1),String(Math.max(0,total-1)),String(total+2)]),hint,explain,items,model}
}
const copy:Record<Grade,Record<Mission,{title:string;story:string;explain:string;example:string}>>={
 Kindergarten:{
  market:{title:'Count what goes in the basket.',story:'The explorers choose fruit for a picnic. They count each piece and compare which basket has more.',explain:'At a market, numbers help us count items and compare amounts. Match one number word to each item so none are missed or counted twice. You can also compare two groups to see which has more or fewer.',example:'There are 4 apples and 3 oranges. Count both groups, then join them to find 7 pieces of fruit.'},
  kitchen:{title:'Follow a recipe one step at a time.',story:'The explorers prepare a simple snack. They count scoops and add ingredients to a bowl.',explain:'A recipe tells us what ingredients we need and how much to use. Count each scoop carefully. If we add more ingredients, the total changes. Use the same scoop each time when comparing amounts.',example:'Add 3 scoops of oats and 2 scoops of cereal. There are 5 scoops altogether.'},
  playground:{title:'Count turns, jumps and points.',story:'The explorers play a game. They count each jump and compare how many points each friend earns.',explain:'Numbers help us keep track of a game. Count each turn once, compare scores and find how many more points one player has. Playing fairly means everyone gets a turn.',example:'One explorer earns 5 points and another earns 3. The first has 2 more points.'},
  builder:{title:'Build with blocks and compare lengths.',story:'The explorers make a small bridge. They count blocks and line up two towers to see which is taller.',explain:'Builders count pieces and compare how long or tall something is. Line objects up at the same starting point. Count blocks of the same size so the comparison is fair.',example:'A tower with 6 blocks is taller than a tower with 4 blocks.'},
  nature:{title:'Count what you discover outdoors.',story:'The explorers look for birds, flowers and leaves. They group the things they find and count each group.',explain:'Scientists observe carefully. Count each object once and sort similar things together. You can compare the groups and explain which has more or fewer.',example:'Find 4 birds and 3 butterflies. There are 7 animals altogether.'},
  planner:{title:'Get ready for an adventure.',story:'The explorers plan a day outside. They count the supplies and put the activities in a sensible order.',explain:'Planning means thinking about what we need and what happens first, next and last. A calendar shows days. A clock helps us talk about the time of day.',example:'Pack 3 bottles of water and 2 snacks. That is 5 items to pack.'}
 },
 'Grade 1':{
  market:{title:'Read prices and solve shopping problems.',story:'The explorers visit a market with a short shopping list. They compare prices and add the cost of two items.',explain:'A shopping list helps us remember what we need. Price labels show how much an item costs. Add prices to find a total, or subtract to work out how much remains from an amount you have.',example:'A bag costs 12 dollars and fruit costs 8 dollars. Together they cost 20 dollars.'},
  kitchen:{title:'Measure ingredients and combine amounts.',story:'The explorers prepare a recipe for their friends. They count scoops, compare amounts and make sure the ingredients are measured consistently.',explain:'A recipe uses quantities so the result is consistent. Use the same measuring tool and unit each time. Add ingredient amounts to find a total, or compare two quantities to see which is greater.',example:'A recipe needs 15 mL of juice and 10 mL of water. That is 25 mL altogether.'},
  playground:{title:'Keep score and compare results.',story:'The explorers organize a friendly sports day. They record points, count rounds and compare team scores.',explain:'A scoreboard records points so everyone can see the result. Add points from different rounds to find a total. Subtract to find the difference between two scores.',example:'A team scores 24 points in one round and 16 in another. Their total is 40 points.'},
  builder:{title:'Plan a design with measurements.',story:'The explorers build a small shelter. They measure pieces, count blocks and check that the parts fit together.',explain:'Builders need to know how long each piece is and how many pieces are needed. Use a ruler or tape measure, start at zero and record the unit. Count the pieces and compare their lengths.',example:'A piece is 18 cm long and another is 12 cm long. Together their lengths are 30 cm.'},
  nature:{title:'Record and compare nature discoveries.',story:'The explorers count different animals on a trail and record the totals in a simple table.',explain:'Careful observation helps us collect useful information. Group similar things, record each one once and compare the totals. A table can help organize the results.',example:'The team sees 14 birds and 9 butterflies. They see 5 more birds than butterflies.'},
  planner:{title:'Plan a schedule and count supplies.',story:'The explorers plan a day trip. They use a simple schedule, count supplies and check that each activity has a place.',explain:'A schedule shows when activities happen. A calendar helps us find the day, and a clock shows the time. Count supplies and check the list before leaving.',example:'The trip starts at 9 o’clock and the first activity lasts one hour. It finishes at 10 o’clock.'}
 },
 'Grade 2':{
  market:{title:'Compare prices and plan a sensible shop.',story:'The explorers plan a picnic shop. They compare several prices, calculate totals and check whether their list makes sense.',explain:'Use addition to find the total cost of items and subtraction to compare amounts. Keep dollars and cents clear, and make sure you compare like units. Estimate first to check whether the total is reasonable.',example:'A basket costs 28 dollars and a picnic blanket costs 17 dollars. Together they cost 45 dollars.'},
  kitchen:{title:'Work with recipe quantities.',story:'The explorers prepare food for a group. They combine quantities, compare measures and check that they have enough ingredients.',explain:'Recipes use measurements so each batch is consistent. Read the unit, use the same measuring tool and add quantities carefully. A measurement always needs a number and a unit.',example:'A recipe uses 250 mL of milk and 150 mL of water. The total is 400 mL.'},
  playground:{title:'Compare scores and measure progress.',story:'The explorers run a mini tournament. They add scores from several rounds and find the difference between teams.',explain:'A score records how a team is doing. Add scores to find a total and subtract to compare results. A fair comparison uses the same number of rounds and the same scoring rules.',example:'A team scores 36 points, then 28 more. Their total is 64 points.'},
  builder:{title:'Measure, plan and check a structure.',story:'The explorers design a bridge. They choose a suitable unit, measure each piece and calculate how much material they need.',explain:'Choose centimetres for smaller pieces and metres for longer distances. Measure from zero, record the unit and check that all pieces fit the plan. Add lengths when pieces are joined end to end.',example:'Two pieces measure 35 cm and 28 cm. Together they are 63 cm long.'},
  nature:{title:'Use observations to solve a nature mission.',story:'The explorers record animals and plants along a trail. They group their findings, compare totals and use the information to answer questions.',explain:'A nature survey is a small data collection. Count each observation once, organize the results and compare categories. Use the evidence to support your answer rather than guessing.',example:'The team records 42 birds and 27 squirrels. They see 15 more birds than squirrels.'},
  planner:{title:'Organize a trip with time and supplies.',story:'The explorers plan a full day trip. They use a calendar and schedule, count supplies and work out how long activities will take.',explain:'A good plan uses dates, start times, durations and a supply list. Add or subtract quantities to check what is needed. Compare the start and finish times to work out a duration.',example:'A hike starts at 9:30 and lasts 45 minutes. It finishes at 10:15.'}
 }
}
type Props={grade:Grade;initialMission?:Mission;onSkillAttempt:(key:string,correct:boolean)=>void;onComplete:()=>void;onBack:()=>void}
export function EverydayMathWorld({grade,initialMission='market',onSkillAttempt,onComplete,onBack}:Props){
 const [mission,setMission]=useState<Mission>(initialMission),[index,setIndex]=useState(0),[answer,setAnswer]=useState<string|null>(null),[hint,setHint]=useState(false),[sessionSize,setSessionSize]=useState(60),[completed,setCompleted]=useState(false)
 const lesson=copy[grade][mission]
 const bank=useMemo(()=>Array.from({length:60},(_,i)=>makeQuestion(grade,mission,i)),[grade,mission])
 const current=bank[index],correct=answer===current.answer,skillKey='everyday-'+grade+'-'+mission
 function reset(next:Mission){setMission(next);setIndex(0);setAnswer(null);setHint(false);setCompleted(false)}
 function choose(option:string){if(answer!==null)return;setAnswer(option);onSkillAttempt(skillKey,option===current.answer)}
 function next(){if(index+1>=sessionSize){setCompleted(true);onComplete();return}setIndex(x=>x+1);setAnswer(null);setHint(false)}
 const max=Math.max(1,...current.items.map(x=>x.value))
 return <section className="lesson-page everyday-module">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">EVERYDAY MATH WORLD · {grade.toUpperCase()}</span><h1>Use maths in the world around you.</h1><p>Visit familiar places, solve real-life problems and explain how you know.</p></div>
  <div className="module-hero everyday-hero"><img src={image} alt="The Number Explorers companions plan an adventure together"/><div><strong>Everyday problems are maths adventures.</strong><span>{lesson.story}</span></div></div>
  <div className="everyday-mission-tabs">{missionOrder.map((key,i)=><button type="button" key={key} className={mission===key?'active':''} aria-pressed={mission===key} onClick={()=>reset(key)}><span>{i+1}</span>{missions[key].name}</button>)}</div>
  <section className="everyday-teaching"><div><span className="visual-label">MISSION BRIEFING</span><h2>{lesson.title}</h2><p>{missions[mission].focus}</p><p>{lesson.explain}</p><ReadAloudButton text={[lesson.title,missions[mission].focus,lesson.explain,lesson.example].join('. ')} label="Read lesson aloud"/></div><div className="everyday-example"><span className="visual-label">WORKED EXAMPLE</span><p>{lesson.example}</p><strong>{grade==='Kindergarten'?'Count, show and compare':grade==='Grade 1'?'Choose a strategy and check':'Estimate, calculate and explain'}</strong></div></section>
  <div className="number-session-picker everyday-session"><span>Choose a practice length</span><div>{[10,30,60].map(size=><button type="button" key={size} className={sessionSize===size?'active':''} onClick={()=>{setSessionSize(size);setIndex(0);setAnswer(null);setCompleted(false)}}>{size} challenges</button>)}</div></div>
  <div className="practice-round-track"><i style={{width:((index+(completed?1:0))/sessionSize*100)+'%'}}/></div>
  {completed?<section className="everyday-complete"><span className="visual-label">MISSION COMPLETE</span><h2>You solved the real-world challenge.</h2><p>You completed {sessionSize} challenges in {missions[mission].name}. Try another mission or come back later to practise again.</p><button type="button" className="primary-button" onClick={()=>reset(mission)}>Practise this mission again</button></section>:<section className="practice-card everyday-practice">
   <div className="practice-card-top"><span>{current.kind}</span><strong>Challenge {index+1} of {sessionSize}</strong></div>
   <h2>{current.prompt}</h2><ReadAloudButton text={[current.prompt,...current.options].join('. ')} label="Read question and choices"/>
   <div className={'everyday-model '+current.model}>{current.items.map(item=><div className="everyday-model-item" key={item.label}><strong>{item.label}</strong>{current.model==='groups'?<div className="everyday-dots">{item.value<=20?Array.from({length:item.value},(_,i)=><i key={i}/>):<span className="everyday-bundles">{Math.floor(item.value/10)} groups of ten and {item.value%10} ones</span>}</div>:<div className="everyday-value-track"><i style={{width:Math.max(10,item.value/max*100)+'%'}}/></div>}<span>{item.value} {item.unit}</span></div>)}</div>
   <div className="everyday-options">{current.options.map(option=><button type="button" key={option} disabled={answer!==null} className={answer===option?(correct?'correct':'incorrect'):''} onClick={()=>choose(option)}>{option}</button>)}</div>
   <div className="practice-actions"><button type="button" className="hint-button" onClick={()=>setHint(x=>!x)}>{hint?'Hide hint':'Show a hint'}</button></div>
   {hint&&<p className="practice-hint" role="status">{current.hint}</p>}
   {answer!==null&&<div className={correct?'practice-feedback correct':'practice-feedback'} role="status"><strong>{correct?'That is right.':'Good try. Let’s work through the mission.'}</strong><p>{current.explain}</p><button type="button" className="primary-button" onClick={next}>{index+1>=sessionSize?'Finish mission':'Next challenge'}</button></div>}
  </section>}
 </section>
}
