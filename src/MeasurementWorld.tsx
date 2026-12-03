import {useMemo,useState} from 'react'
import type {Grade} from './data/lessons'

type MeasureUnit='length'|'mass'|'capacity'|'time'|'temperature'|'speed'|'area'|'estimate'
type VisualItem={label:string;value:number;unit:string;display?:string;rows?:number;columns?:number}
type MeasureQuestion={kind:string;prompt:string;answer:string;options:string[];hint:string;explain:string;items:VisualItem[];model:'bars'|'balance'|'containers'|'timeline'|'tools'|'thermometer'|'speed'|'area'}
const unitOrder:MeasureUnit[]=['length','mass','capacity','time','temperature','speed','area','estimate']
const units:Record<MeasureUnit,{name:string;focus:string}>={
 length:{name:'Length & height',focus:'Compare how long or tall objects are and measure them with equal units.'},
 mass:{name:'Mass & weight',focus:'Compare how heavy objects are and use a balance or scale to measure.'},
 capacity:{name:'Capacity & volume',focus:'Compare how much containers can hold and measure the amount of liquid.'},
 time:{name:'Time',focus:'Read clocks, understand seconds, minutes and hours, and explore days and durations.'},
 temperature:{name:'Temperature',focus:'Read a thermometer and compare how warm or cold something is using degrees Celsius.'},
 speed:{name:'Speed',focus:'Compare slow and fast movement, and discover how far something travels in a certain time.'},
 area:{name:'Area',focus:'Cover surfaces with equal squares and discover how much flat space a shape takes up.'},
 estimate:{name:'Estimate & measure',focus:'Choose a useful tool and unit, make a sensible estimate and check it.'}
}
const image='https://raw.githubusercontent.com/amir-dev-projects/clock-learning/main/public/images/adventure-map.webp'
const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
function makeChoices(answer:string,wrong:string[]):string[]{
 const result=[answer,...wrong.filter(x=>x!==answer)]
 for(let i=1;result.length<4;i++){
  const candidate=Number.isFinite(Number(answer))?String(Number(answer)+i):'Another possible answer '+i
  if(!result.includes(candidate))result.push(candidate)
 }
 return result.slice(0,4)
}
function makeQuestion(grade:Grade,unit:MeasureUnit,index:number):MeasureQuestion{
 const round=Math.floor(index/6),style=index%6,level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 const items:VisualItem[]=[]
 let answer='',prompt='',kind='',hint='',explain='',model:MeasureQuestion['model']='bars',wrong:string[]=[]
 if(unit==='length'){
  const u=level===0?'blocks':'cm'
  const a=level===0?3+round%5:level===1?8+round*2:12+round*5
  const b=a+2+(round%3)
  items.push({label:'Ribbon',value:a,unit:u},{label:'String',value:b,unit:u})
  model='bars'
  if(style===0){answer=a+' '+u;prompt='The ribbon is measured with equal units. How long is it?';kind='Read a measurement';wrong=[(a+1)+' '+u,(a+2)+' '+u,(a-1)+' '+u];hint='Count each equal block or unit once. Do not leave gaps or overlap the units.';explain='The ribbon measures '+a+' '+u+'. Each unit is the same size.'}
  if(style===1){answer='String';prompt='Which object is longer?';kind='Compare lengths';wrong=['Ribbon','They are the same length','There is not enough information'];hint='Compare the two measurements. The larger number means a longer object when the units match.';explain='The string is '+b+' '+u+' and the ribbon is '+a+' '+u+'. The string is longer.'}
  if(style===2){answer=String(b-a)+' '+u;prompt='How much longer is the string than the ribbon?';kind='Find the difference';wrong=[String(b-a+1)+' '+u,String(a)+' '+u,String(b)+' '+u];hint='Match the same length on both objects. Count the extra units that remain.';explain=b+' − '+a+' = '+(b-a)+'. The string is '+(b-a)+' '+u+' longer.'}
  if(style===3){answer='Ruler';prompt='Which tool is best for measuring the length of a pencil?';kind='Choose a measuring tool';wrong=['Clock','Measuring cup','Balance scale'];hint='Choose a tool with marks along a straight edge.';explain='A ruler has equal marks that help us measure length.';model='tools';items.splice(0,items.length,{label:'Ruler',value:1,unit:'length tool'},{label:'Pencil',value:1,unit:'object'})}
  if(style===4){answer=a+' '+u;prompt='Which measurement matches the ribbon shown?';kind='Match the measurement';wrong=[(a+3)+' '+u,(a-2)+' '+u,(b)+' '+u];hint='Look at the end of the ribbon and count the equal units from the start.';explain='The ribbon covers '+a+' equal units, so its length is '+a+' '+u+'.'}
  if(style===5){answer='String';prompt='The explorers need the longer piece for a banner. Which should they choose?';kind='Measurement story';wrong=['Ribbon','Either one; they match','The shorter piece'];hint='Use the measurements to compare the two pieces.';explain='The string is longer because '+b+' is greater than '+a+'.'}
 }
 if(unit==='mass'){
  const u=level===0?'cubes':level===1?'blocks':'g'
  const a=level===0?2+round%5:level===1?4+round*2:100+round*50
  const b=a+2+(round%4)*2
  items.push({label:'Bag of seeds',value:a,unit:u},{label:'Toy truck',value:b,unit:u})
  model='balance'
  if(style===0){answer='Toy truck';prompt='Which object is heavier?';kind='Compare mass';wrong=['Bag of seeds','They have the same mass','Neither object'];hint='On a balance, the heavier side goes down. Compare the two amounts shown.';explain='The toy truck has '+b+' '+u+' and the seed bag has '+a+' '+u+'. The truck is heavier.'}
  if(style===1){answer=a+' '+u;prompt='The seed bag has this mass. What measurement is shown?';kind='Read the scale';wrong=[(a+1)+' '+u,(a+2)+' '+u,(b)+' '+u];hint='Read the number at the marker. Keep the unit with the number.';explain='The seed bag measures '+a+' '+u+'. A measurement needs both a number and a unit.'}
  if(style===2){answer=String(b-a)+' '+u;prompt='How much heavier is the toy truck?';kind='Find the difference';wrong=[String(b+a)+' '+u,String(a)+' '+u,String(b)+' '+u];hint='Compare the two measurements and find how many units are between them.';explain=b+' − '+a+' = '+(b-a)+'. The truck is '+(b-a)+' '+u+' heavier.'}
  if(style===3){answer='Balance scale';prompt='Which tool helps compare the mass of two objects?';kind='Choose a tool';wrong=['Ruler','Clock','Measuring jug'];hint='Think of a tool with two sides that tip when one side is heavier.';explain='A balance scale compares mass by showing which side is heavier.';model='tools';items.splice(0,items.length,{label:'Balance scale',value:2,unit:'sides'},{label:'Two objects',value:2,unit:'items'})}
  if(style===4){answer=level===2?'grams (g)':'same-sized blocks';prompt='Which unit should we use to compare the mass of these objects?';kind='Choose a unit';wrong=['Centimetres (cm)','Litres (L)','Minutes'];hint='Mass tells us how heavy something is. Choose a unit for mass, not length or time.';explain=level===2?'Grams measure mass. Larger objects may be measured in kilograms.':'At this stage, use equal blocks or cubes so the comparison is fair.'}
  if(style===5){answer='Bag of seeds';prompt='The explorers want the lighter object for their small basket. Which should they pick?';kind='Everyday measurement';wrong=['Toy truck','Both are equally heavy','The heavier one'];hint='The lighter object has the smaller measurement.';explain='The seed bag is lighter because '+a+' is less than '+b+'.'}
 }
 if(unit==='capacity'){
  const u=level===0?'cups':level===1?'cups':'mL'
  const a=level===0?2+round%5:level===1?3+round*2:250+round*100
  const b=a+2+(round%3)*2
  items.push({label:'Blue jug',value:a,unit:u},{label:'Green jug',value:b,unit:u})
  model='containers'
  if(style===0){answer=a+' '+u;prompt='How much liquid does the blue jug hold when full?';kind='Read capacity';wrong=[(a+1)+' '+u,(a+2)+' '+u,(b)+' '+u];hint='Read the marked amount beside the fill line. Capacity tells how much a container can hold.';explain='The blue jug holds '+a+' '+u+' when full.'}
  if(style===1){answer='Green jug';prompt='Which jug can hold more liquid?';kind='Compare capacity';wrong=['Blue jug','They hold the same amount','Neither jug'];hint='Compare the amounts. The larger capacity means it can hold more.';explain='The green jug holds '+b+' '+u+', while the blue jug holds '+a+' '+u+'. The green jug has greater capacity.'}
  if(style===2){answer=String(b-a)+' '+u;prompt='How much more can the green jug hold?';kind='Find the difference';wrong=[String(a)+' '+u,String(b)+' '+u,String(a+b)+' '+u];hint='Find the difference between the two capacities.';explain=b+' − '+a+' = '+(b-a)+'. The green jug holds '+(b-a)+' '+u+' more.'}
  if(style===3){answer='Measuring cup';prompt='Which tool is useful for measuring liquid in a kitchen?';kind='Choose a measuring tool';wrong=['Ruler','Balance scale','Calendar'];hint='Choose a container with volume markings.';explain='A measuring cup or jug has markings that show how much liquid it holds.';model='tools';items.splice(0,items.length,{label:'Measuring cup',value:1,unit:'tool'},{label:'Liquid',value:a,unit:u})}
  if(style===4){answer=level===2?'millilitres (mL)':'cups';prompt='Which unit is useful for measuring how much juice a small jug holds?';kind='Choose a capacity unit';wrong=['Centimetres (cm)','Kilograms (kg)','Hours'];hint='Capacity is about how much a container can hold.';explain=level===2?'Millilitres measure smaller amounts of liquid. Litres are useful for larger amounts.':'Cups are useful equal units for comparing small amounts.'}
  if(style===5){answer='Green jug';prompt='The explorers need the container that holds the most water. Which one should they use?';kind='Capacity story';wrong=['Blue jug','Both hold the same','The smaller container'];hint='Look for the larger capacity measurement.';explain='The green jug holds more because '+b+' is greater than '+a+'.'}
 }
 if(unit==='time'){
  model='timeline'
  const day=round%7,next=weekdays[(day+1)%7],after=weekdays[(day+2)%7]
  if(style===0){answer=next;prompt='Today is '+weekdays[day]+'. What day comes tomorrow?';kind='Days of the week';wrong=[weekdays[(day+2)%7],weekdays[(day+6)%7],weekdays[(day+3)%7]];hint='Say the days in order. Tomorrow is the day immediately after today.';explain='After '+weekdays[day]+' comes '+next+'.';items.push({label:'Today',value:day+1,unit:weekdays[day]},{label:'Tomorrow',value:(day+1)%7+1,unit:next})}
  if(style===1){answer=after;prompt='Today is '+weekdays[day]+'. What day will it be in two days?';kind='Look ahead on the calendar';wrong=[next,weekdays[(day+3)%7],weekdays[(day+5)%7]];hint='Move forward one day at a time: tomorrow, then the next day.';explain='One day after '+weekdays[day]+' is '+next+'. Two days after is '+after+'.';items.push({label:'Today',value:day+1,unit:weekdays[day]},{label:'Tomorrow',value:(day+1)%7+1,unit:next},{label:'In two days',value:(day+2)%7+1,unit:after})}
  if(style===2){const start=level===0?1+round%3:level===1?2+round%5:3+round%8;const duration=level===0?1:level===1?1+round%2:15+round*5;const endMinutes=start*60+(level===2?duration:duration*60);const endLabel=String(Math.floor(endMinutes/60)).padStart(2,'0')+':'+String(endMinutes%60).padStart(2,'0');answer=level===2?duration+' minutes':duration+' '+(duration===1?'hour':'hours');prompt='An activity starts at '+String(start).padStart(2,'0')+':00 and ends at '+endLabel+'. How long does it last?';kind='Compare durations';items.push({label:'Start',value:start,unit:'hour',display:String(start).padStart(2,'0')+':00'},{label:'Finish',value:endMinutes/60,unit:'hour',display:endLabel});wrong=level===2?[(duration+5)+' minutes',(duration-5)+' minutes',(duration+10)+' minutes']:[(duration+1)+' hours',(duration+2)+' hours','30 minutes'];hint='Count the time from the start to the finish. Duration tells how long something lasts.';explain='The activity lasts '+answer+'.'}
  if(style===3){answer='Calendar';prompt='Which tool helps us find the date and see the days in a month?';kind='Choose a time tool';wrong=['Ruler','Balance scale','Measuring jug'];hint='Choose the tool that shows days, weeks and months.';explain='A calendar organizes days into weeks and months.';model='tools';items.splice(0,items.length,{label:'Calendar',value:7,unit:'days in a week'},{label:'Clock',value:60,unit:'minutes in an hour'})}
  if(style===4){answer='Clock';prompt='Which tool helps us read the time of day?';kind='Choose a time tool';wrong=['Calendar','Ruler','Measuring cup'];hint='Choose the tool with a face or display that shows hours and minutes.';explain='A clock tells the time of day. A calendar shows dates.';model='tools';items.splice(0,items.length,{label:'Clock',value:60,unit:'minutes in an hour'},{label:'Calendar',value:7,unit:'days in a week'})}
  if(style===5){const events=['Wake up','Have lunch','Go to bed'];answer='Wake up, have lunch, go to bed';prompt='Which order makes sense for a usual day?';kind='Sequence daily events';wrong=['Go to bed, wake up, have lunch','Have lunch, go to bed, wake up','Have lunch, wake up, go to bed'];hint='Think about what usually happens in the morning, around the middle of the day and at night.';explain='A usual day begins with waking up, then lunch comes later, and bedtime is at night.';items.splice(0,items.length,...events.map((label,i)=>({label,value:i+1,unit:'part of day'})))}
 }
 if(unit==='estimate'){
  model='tools'
  if(style===0){answer='Ruler';prompt='You want to find how long your desk is. Which tool should you choose?';kind='Choose a tool';wrong=['Clock','Measuring cup','Balance scale'];hint='Choose a tool made to measure length.';explain='A ruler or tape measure is used to measure length.';items.push({label:'Desk',value:1,unit:'object'})}
  if(style===1){answer='Balance scale';prompt='You want to compare which school bag is heavier. Which tool will help?';kind='Choose a tool';wrong=['Ruler','Calendar','Measuring jug'];hint='Choose a tool that compares how heavy two objects are.';explain='A balance scale helps compare mass.';items.push({label:'School bags',value:2,unit:'objects'})}
  if(style===2){answer='Measuring jug';prompt='You need to measure water for a recipe. Which tool is best?';kind='Choose a tool';wrong=['Ruler','Clock','Balance scale'];hint='Choose a tool with volume markings.';explain='A measuring jug shows how much liquid it contains.';items.push({label:'Water',value:1,unit:'liquid'})}
  if(style===3){const u=level===0?'blocks':level===1?'cm':'m';const a=level===0?5+round%4:level===1?12+round*3:15+round*2;answer=a+' '+u;prompt='A small book is about how long? Choose a sensible estimate.';kind='Make a sensible estimate';wrong=[(a*10)+' '+u,(Math.max(1,a-1))+' '+u,(a+20)+' '+u];hint='Think about the size of a book. A sensible estimate should be close to its real size.';explain='A small book could be about '+a+' '+u+' long in this example. An estimate is a sensible close guess.';items.push({label:'Small book',value:a,unit:u})}
  if(style===4){answer=level===0?'blocks':level===1?'centimetres (cm)':'metres (m)';prompt='Which unit is useful for measuring the length of a classroom?';kind='Choose a suitable unit';wrong=['Litres (L)','Kilograms (kg)','Minutes'];hint='A classroom is much longer than a small object. Choose a length unit that suits the size.';explain=level===0?'Use repeated blocks or steps to compare length.':'Metres are useful for measuring longer distances such as a classroom.';items.push({label:'Classroom',value:1,unit:'long space'})}
  if(style===5){answer='Estimate, measure, then compare';prompt='What is a good way to check an estimate?';kind='Check your estimate';wrong=['Guess again without measuring','Choose the biggest number','Use a different unit each time'];hint='An estimate is a first idea. A measurement gives you evidence to check it.';explain='First make a sensible estimate. Then measure with a suitable tool and compare the result.';items.push({label:'Estimate',value:1,unit:'first'},{label:'Measure',value:2,unit:'check'})}
 }
 return {kind,prompt,answer,options:makeChoices(answer,wrong),hint,explain,items,model}
}
const copy:Record<Grade,Record<MeasureUnit,{title:string;story:string;explain:string;example:string}>>={
 Kindergarten:{
  length:{title:'Longer, shorter, taller and smaller.',story:'The explorers are building a bridge. They compare sticks by lining up one end and looking at which one reaches farther.',explain:'Length tells us how long something is. Height tells us how tall something is. To compare fairly, line up the objects at the same starting point. You can measure with blocks or steps, as long as every unit is the same size.',example:'If a ribbon covers 6 equal blocks and another covers 4, the first ribbon is longer.'},
  mass:{title:'Some things are heavier than others.',story:'The explorers place two bags on a balance. The heavier bag makes its side move down.',explain:'Mass tells us how much matter an object has. We often use the word weight when talking about how heavy something feels. A balance helps compare two objects. Use the same kind of unit when measuring each one.',example:'If a bag balances with 5 equal cubes and another with 3, the first bag is heavier.'},
  capacity:{title:'How much can a container hold?',story:'The explorers fill two jars with water using the same little cup. They count how many cups each jar holds.',explain:'Capacity tells us how much a container can hold. A full container has liquid up to its fill level. An empty container has none. Compare containers using the same cup each time.',example:'A jar that holds 5 small cups has more capacity than one that holds 3 small cups.'},
  time:{title:'Our day has events in an order.',story:'The explorers plan their day. They wake up, have breakfast, play, eat lunch and get ready for bed.',explain:'Time helps us describe when something happens and how long it lasts. A day has a morning, afternoon and night. The days of the week always follow the same order.',example:'Monday comes before Tuesday. Tuesday comes before Wednesday.'},
  estimate:{title:'Make a thoughtful guess, then check.',story:'The team looks at a branch and guesses how many blocks long it might be. Then they line up blocks to check.',explain:'An estimate is a sensible close guess. You do not need to know the exact answer yet. Think about the size of the object, choose a useful unit, then measure to see how close your guess was.',example:'You might guess a book is 5 blocks long, then measure it to check.'}
 },
 'Grade 1':{
  length:{title:'Measure length with equal units.',story:'The explorers measure a trail with equal blocks, then use a ruler to compare the length in centimetres.',explain:'A measurement needs a number and a unit. When using repeated units, place them end to end with no gaps and no overlaps. A ruler has equal marks. Start at zero and read the mark at the other end.',example:'If a pencil ends at the 12 cm mark, its length is 12 centimetres.'},
  mass:{title:'Compare and measure mass.',story:'The explorers compare two supply bags on a balance, then record the measurement using the same unit.',explain:'A balance shows which object is heavier. A scale can give a measurement. Always compare using the same unit. Do not decide an object is heavier just because it is bigger; different materials can have different masses.',example:'A small metal tool can have more mass than a larger empty box.'},
  capacity:{title:'Measure how much a container holds.',story:'The explorers fill a jug with equal cups and compare it with another container.',explain:'Capacity is the amount a container can hold. Use the same-sized cup each time. Read a marked jug at the level of the liquid. Keep the container on a flat surface so the reading is fair.',example:'If one jug holds 6 cups and another holds 4 cups, the first has greater capacity.'},
  time:{title:'Use days, calendars and schedules.',story:'The explorers use a weekly calendar to plan when to visit the garden and when to meet their friends.',explain:'A week has seven days in a fixed order. A calendar helps us find dates and organize events. A clock helps us read the time of day. A duration tells how long an event lasts.',example:'If practice starts at 2 o’clock and finishes at 3 o’clock, it lasts one hour.'},
  estimate:{title:'Estimate first and check with a tool.',story:'Before measuring a table, the explorers estimate its length. They choose a ruler or tape measure and compare the result with their estimate.',explain:'Choose a tool and unit that suit the object. Estimate before measuring, then check whether the result is reasonable. Use the same unit when comparing two measurements.',example:'A pencil might be about 15 cm long, while a classroom is several metres long.'}
 },
 'Grade 2':{
  length:{title:'Choose a unit and measure carefully.',story:'The explorers measure a garden path. They estimate first, choose metres for the longer distance, and record the result.',explain:'Choose a unit that matches the size of what you are measuring. Centimetres are useful for smaller objects; metres are useful for longer lengths. Start at zero, keep the ruler straight and record the unit with the number.',example:'A book might be 25 cm long. A classroom might be about 8 m long.'},
  mass:{title:'Use a suitable unit for mass.',story:'The explorers weigh fruit for a picnic. They use grams for smaller amounts and kilograms for heavier objects.',explain:'A scale measures mass. Grams are useful for lighter objects or small amounts. Kilograms are useful for heavier objects. Compare measurements only when they use the same unit, or convert them carefully.',example:'A bag of apples might have a mass of 2 kg. A single apple might be about 150 g.'},
  capacity:{title:'Measure capacity in millilitres and litres.',story:'The explorers prepare drinks. They use millilitres for a small cup and litres for a large bottle.',explain:'Millilitres (mL) measure smaller amounts of liquid. Litres (L) measure larger amounts. One litre is 1,000 millilitres. Read a measuring jug at the liquid level and keep it on a flat surface.',example:'A small juice box might hold 200 mL. A large bottle might hold 2 L.'},
  time:{title:'Read schedules and compare durations.',story:'The explorers plan a trip using a calendar and a schedule. They check when events begin and how long each one lasts.',explain:'A schedule shows when events happen. A clock shows hours and minutes. To find a duration, count from the start time to the finish time. A calendar helps organize days, weeks and months.',example:'From 10:15 to 10:45 is 30 minutes. From 1:00 to 2:00 is one hour.'},
  estimate:{title:'Choose sensible estimates and verify them.',story:'The explorers estimate the amount of water in a jug, then read the scale to check their estimate.',explain:'Think about the size of the object and choose a suitable unit before estimating. Measure with an appropriate tool, record the unit and compare the result. If the answer seems unreasonable, check the tool and the starting point.',example:'A small cup might hold 250 mL, while a large bottle could hold 1.5 L.'}
 }
}
type Props={grade:Grade;initialUnit?:MeasureUnit;onSkillAttempt:(key:string,correct:boolean)=>void;onComplete:()=>void;onBack:()=>void}
export function MeasurementWorld({grade,initialUnit='length',onSkillAttempt,onComplete,onBack}:Props){
 const [unit,setUnit]=useState<MeasureUnit>(initialUnit),[index,setIndex]=useState(0),[answer,setAnswer]=useState<string|null>(null),[hint,setHint]=useState(false),[sessionSize,setSessionSize]=useState(60),[completed,setCompleted]=useState(false)
 const lesson=copy[grade][unit]
 const bank=useMemo(()=>Array.from({length:60},(_,i)=>makeQuestion(grade,unit,i)),[grade,unit])
 const current=bank[index],correct=answer===current.answer,skillKey='measurement-'+grade+'-'+unit
 function reset(next:MeasureUnit){setUnit(next);setIndex(0);setAnswer(null);setHint(false);setCompleted(false)}
 function choose(option:string){if(answer!==null)return;setAnswer(option);onSkillAttempt(skillKey,option===current.answer)}
 function next(){if(index+1>=sessionSize){setCompleted(true);onComplete();return}setIndex(x=>x+1);setAnswer(null);setHint(false)}
 const maxValue=Math.max(1,...current.items.map(x=>x.value))
 return <section className="lesson-page measurement-module">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">MEASUREMENT · {grade.toUpperCase()}</span><h1>Measure the world around you.</h1><p>Compare, estimate, choose a tool and find out how much, how long or how heavy.</p></div>
  <div className="module-hero measurement-hero"><img src={image} alt="The Number Explorers companions explore and measure their world"/><div><strong>Let's investigate together.</strong><span>{lesson.story}</span></div></div>
  <div className="measurement-unit-tabs">{unitOrder.map((key,i)=><button type="button" key={key} className={unit===key?'active':''} aria-pressed={unit===key} onClick={()=>reset(key)}><span>{i+1}</span>{units[key].name}</button>)}</div>
  <section className="measurement-teaching"><div><span className="visual-label">WHAT YOU WILL DISCOVER</span><h2>{lesson.title}</h2><p>{units[unit].focus}</p><p>{lesson.explain}</p></div><div className="measurement-example"><span className="visual-label">A WORKED EXAMPLE</span><p>{lesson.example}</p><strong>{grade==='Kindergarten'?'Use objects and compare':grade==='Grade 1'?'Use equal units and simple tools':'Choose a suitable unit and check'}</strong></div></section>
  <div className="number-session-picker measurement-session"><span>Choose a practice length</span><div>{[10,30,60].map(size=><button type="button" key={size} className={sessionSize===size?'active':''} onClick={()=>{setSessionSize(size);setIndex(0);setAnswer(null);setCompleted(false)}}>{size} challenges</button>)}</div></div>
  <div className="practice-round-track"><i style={{width:((index+(completed?1:0))/sessionSize*100)+'%'}}/></div>
  {completed?<section className="measurement-complete"><span className="visual-label">SESSION COMPLETE</span><h2>You measured carefully.</h2><p>You completed {sessionSize} challenges in {units[unit].name.toLowerCase()}. Try another learning step or return later to practise again.</p><button type="button" className="primary-button" onClick={()=>reset(unit)}>Practise this step again</button></section>:<section className="practice-card measurement-practice">
   <div className="practice-card-top"><span>{current.kind}</span><strong>Challenge {index+1} of {sessionSize}</strong></div>
   <h2>{current.prompt}</h2>
   <div className={'measurement-model '+current.model} aria-label="Measurement model">{current.items.map((item,i)=><div className="measurement-item" key={item.label}><strong>{item.label}</strong>{current.model==='bars'?<div className="measure-bar-track"><i style={{width:Math.max(12,item.value/maxValue*100)+'%'}}/></div>:current.model==='containers'?<div className="measure-container"><i style={{height:Math.max(12,item.value/maxValue*100)+'%'}}/></div>:current.model==='balance'?<div className="measure-weight"><i style={{transform:'translateY('+(i===0?5:0)+'px)'}}/></div>:<div className="measure-tool-value">{item.value}</div>}<span>{item.display||item.value+' '+item.unit}</span></div>)}</div>
   <div className="measurement-options">{current.options.map(option=><button type="button" key={option} disabled={answer!==null} className={answer===option?(correct?'correct':'incorrect'):''} onClick={()=>choose(option)}>{option}</button>)}</div>
   <div className="practice-actions"><button type="button" className="hint-button" onClick={()=>setHint(x=>!x)}>{hint?'Hide hint':'Show a hint'}</button></div>
   {hint&&<p className="practice-hint" role="status">{current.hint}</p>}
   {answer!==null&&<div className={correct?'practice-feedback correct':'practice-feedback'} role="status"><strong>{correct?'That is right.':'Good try. Let’s check the measurement.'}</strong><p>{current.explain}</p><button type="button" className="primary-button" onClick={next}>{index+1>=sessionSize?'Finish session':'Next challenge'}</button></div>}
  </section>}
 </section>
}
