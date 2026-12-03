import {useMemo,useState} from 'react'
import {ReadAloudButton} from './components/ReadAloudButton'
import type {Grade} from './data/lessons'

type DataUnit='sort'|'survey'|'tally'|'graphs'|'interpret'
type DataCategory={name:string;count:number}
type DataQuestion={kind:string;prompt:string;answer:string;options:string[];hint:string;explain:string;categories:DataCategory[];scale:number;model:'sorting'|'survey'|'tally'|'graph'|'chance';items:string[]}
const unitOrder:DataUnit[]=['sort','survey','tally','graphs','interpret']
const units:Record<DataUnit,{name:string;focus:string}>={
 sort:{name:'Sort & classify',focus:'Organize objects into groups and explain the rule used.'},
 survey:{name:'Ask & collect',focus:'Ask a clear question, collect answers and keep information organized.'},
 tally:{name:'Tally marks & tables',focus:'Record information carefully and read counts in a table.'},
 graphs:{name:'Picture graphs',focus:'Build and read picture graphs to compare categories.'},
 interpret:{name:'Read & reason',focus:'Use evidence to describe what data shows and explore everyday chance.'}
}
const image=import.meta.env.BASE_URL+'images/adventure-map.webp'
const sets=[
 {names:['Apples','Bananas','Grapes'],topic:'fruit choices'},
 {names:['Cats','Dogs','Rabbits'],topic:'favourite pets'},
 {names:['Red','Blue','Green'],topic:'favourite colours'},
 {names:['Books','Puzzles','Blocks'],topic:'play choices'},
 {names:['Walk','Bike','Bus'],topic:'ways to travel'},
 {names:['Spring','Summer','Winter'],topic:'favourite seasons'},
 {names:['Soccer','Swimming','Dance'],topic:'after-school activities'},
 {names:['Carrots','Peas','Corn'],topic:'vegetable choices'},
 {names:['Stars','Moons','Planets'],topic:'space pictures'},
 {names:['Pencils','Crayons','Markers'],topic:'classroom tools'}
]
function choices(answer:string,wrong:string[]):string[]{
 const result=[answer,...wrong.filter(x=>x!==answer)]
 for(let i=1;result.length<4;i++){const candidate=Number.isFinite(Number(answer))?String(Number(answer)+i):'Another possible answer '+i;if(!result.includes(candidate))result.push(candidate)}
 return result.slice(0,4)
}
function makeQuestion(grade:Grade,unit:DataUnit,index:number):DataQuestion{
 const round=Math.floor(index/6),style=index%6,level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 const set=sets[round%sets.length]
 const scale=unit==='graphs'&&level===2?(round%2===0?2:5):1
 const base=level===0?1:level===1?2:3
 const categories=set.names.map((name,i)=>({name,count:(base+((round*(i+2)+i*3)%6))*scale}))
 const sorted=[...categories].sort((a,b)=>b.count-a.count),targetCategory=categories[round%3],high=sorted[0],low=sorted[2]
 let answer='',prompt='',kind='',hint='',explain='',model:DataQuestion['model']='graph',items:string[]=[]
 if(unit==='sort'){
  model='sorting'
  const objectSets=[
   {items:['red button','blue button','red block','green button','blue block'],rule:'colour',correct:'Group objects by colour',wrong:['Group objects by size','Group objects by shape','Group objects by material']},
   {items:['small shell','large shell','small stone','large stone','small leaf'],rule:'size',correct:'Group objects by size',wrong:['Group objects by colour','Group objects by first letter','Group objects by weight']},
   {items:['circle','square','circle','triangle','square'],rule:'shape',correct:'Group objects by shape',wrong:['Group objects by colour','Group objects by size','Group objects by name length']}
  ]
  const data=objectSets[round%objectSets.length]
  items=data.items
  if(style===0){answer=data.correct;prompt='What is a clear rule for sorting these objects?';kind='Find the sorting rule';hint='Look at one feature that some objects share, such as colour, shape or size.';explain='A useful sorting rule groups objects by one shared feature: '+data.rule+'.'}
  if(style===1){answer=data.rule;prompt='Which feature can you use to sort this collection?';kind='Name the attribute';hint='Look closely at what is different or the same about the objects.';explain='The objects can be sorted by '+data.rule+'.'}
  if(style===2){answer='Objects with the same '+data.rule;prompt='Which objects belong together in one group?';kind='Make a group';hint='Use the same sorting rule for every object.';explain='Objects belong together when they share the chosen feature: '+data.rule+'.'}
  if(style===3){answer='Explain the rule';prompt='After sorting, what should you be able to tell someone?';kind='Explain your thinking';hint='A good sort has a rule that another person can understand.';explain='Explain the feature you used, then show why each object belongs in its group.';items.splice(0,items.length,'Group 1','Group 2','Check each item')}
  if(style===4){answer='Every object has a place';prompt='How can you check that your sort is complete?';kind='Check the groups';hint='Check that no object has been missed and each one follows the rule.';explain='A complete sort includes every object once, with no object left out or counted twice.'}
  if(style===5){answer='Use one clear rule';prompt='What makes a sorting activity fair and easy to understand?';kind='Choose a fair rule';hint='The same rule should be used for every object.';explain='Use one clear rule and apply it consistently to the whole collection.'}
  const wrong=style===0?data.wrong:style===1?['colour','shape','size','material'].filter(x=>x!==data.rule):style===2?['Objects with different '+data.rule,'Objects chosen at random','Objects with no shared feature']:style===3?['Keep the rule secret','Sort without looking','Put objects anywhere']:style===4?['Leave some objects out','Count some objects twice','Change the rule halfway']:['Use a different rule each time','Choose objects randomly','Ignore the object features']
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,categories:[],scale:1,model,items}
 }
 if(unit==='survey'){
  model='survey'
  const questions=['Which fruit do you like best?','Which pet would you choose?','Which colour do you like best?','Which activity do you enjoy most?','How do you usually travel to school?','Which season do you like best?','Which after-school activity do you enjoy?','Which vegetable do you like best?','Which space object interests you most?','Which classroom tool do you use most?']
  const q=questions[round%questions.length]
  const relevant=set.names.join(', ')
  if(style===0){answer=q;prompt='We want to learn about '+set.topic+'. Which question should we ask?';kind='Ask a clear question';hint='The question should be about the topic we want to learn about.';explain='“'+q+'” is clear because each person can choose an answer about '+set.topic+'.'}
  if(style===1){answer='Ask several people in the group';prompt='How can we collect enough answers for a class survey?';kind='Collect information';hint='One answer only tells us about one person. Ask more than one person.';explain='Ask the same question to several people, then record each answer carefully.'}
  if(style===2){answer=set.names.join(', ');prompt='Which answer choices fit this survey about '+set.topic+'?';kind='Choose useful categories';hint='The choices should match the question and be easy to sort.';explain='These categories fit the topic, and each answer can be recorded in one group.'}
  if(style===3){answer='Record each answer once';prompt='What should you do when someone gives an answer?';kind='Record a response';hint='Every response should be counted, but never count the same response twice.';explain='Record each response once in the matching category so the totals are accurate.'}
  if(style===4){answer='Ask the same question in a neutral way';prompt='How can we make sure a survey question is fair?';kind='Make a fair survey';hint='Do not suggest that one answer is better than another.';explain='A neutral question lets people choose their own answer without being pushed.'}
  if(style===5){answer='Keep answers private and relevant';prompt='What is a respectful way to collect information from classmates?';kind='Be a careful data detective';hint='Only ask for information needed for the activity. Do not collect private details.';explain='Ask simple questions about the activity and keep the information respectful and private.'}
  const wrong=style===0?['What is your favourite colour?','How tall is your house?','What time did you wake up?']:style===1?['Ask only one person','Guess what everyone thinks','Ask a different question each time']:style===2?['Names and home addresses','Unrelated numbers','Answers that do not match the question']:style===3?['Skip answers you do not like','Count one answer more than once','Change the answer to fit a guess']:style===4?['Tell people which answer to choose','Ask only people who agree','Change the question for each person']:['Ask for passwords','Share personal details publicly','Collect information unrelated to the survey']
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,categories:[],scale:1,model,items:[relevant,'Question: '+q]}
 }
 if(unit==='tally'||unit==='graphs'||unit==='interpret'){
  model=unit==='tally'?'tally':unit==='graphs'?'graph':'chance'
  if(unit==='tally'){
   const target=categories[round%3]
   if(style===0){answer=String(target.count);prompt='How many answers were recorded for '+target.name+'?';kind='Read a tally table';hint='Find the row for '+target.name+' and count the tally marks.';explain=target.name+' has '+target.count+' recorded answers.'}
   if(style===1){answer=sorted[0].name;prompt='Which category has the most answers?';kind='Find the greatest count';hint='Compare the totals in each row. The greatest number is the most.';explain=sorted[0].name+' has the most answers with '+sorted[0].count+'.'}
   if(style===2){answer=sorted[2].name;prompt='Which category has the fewest answers?';kind='Find the smallest count';hint='Look for the smallest total in the table.';explain=sorted[2].name+' has the fewest answers with '+sorted[2].count+'.'}
   if(style===3){answer=String(categories.reduce((sum,x)=>sum+x.count,0));prompt='How many answers were recorded altogether?';kind='Find the total';hint='Add the counts from all three categories.';explain='Add '+categories.map(x=>x.count).join(' + ')+' to get '+answer+' answers.'}
   if(style===4){answer=String(sorted[0].count-sorted[2].count);prompt='How many more answers did '+sorted[0].name+' receive than '+sorted[2].name+'?';kind='Compare two totals';hint='Find the difference between the greatest and smallest counts.';explain=sorted[0].count+' − '+sorted[2].count+' = '+answer+'.'}
   if(style===5){answer='One mark for each answer';prompt='What does one tally mark represent?';kind='Understand tally marks';hint='A tally mark is used to record one response or one item.';explain='Each tally mark stands for one response. A group of five is often shown with the fifth mark crossing the first four.'}
  }
  if(unit==='graphs'){
   const target=categories[round%3]
   if(style===0){answer=String(target.count);prompt='How many '+target.name.toLowerCase()+' does the picture graph show?';kind='Read a picture graph';hint='Check the graph key first. One picture may stand for more than one answer.';explain='The graph shows '+target.count+' '+target.name.toLowerCase()+'. The key tells how many each picture represents.'}
   if(style===1){answer=sorted[0].name;prompt='Which category has the tallest bar or most pictures?';kind='Compare categories';hint='Compare the height of each bar or count the pictures in each row.';explain=sorted[0].name+' has the greatest total: '+sorted[0].count+'.'}
   if(style===2){answer=sorted[2].name;prompt='Which category has the smallest total?';kind='Find the least';hint='Find the shortest bar or the row with the fewest pictures.';explain=sorted[2].name+' has the smallest total: '+sorted[2].count+'.'}
   if(style===3){answer=String(categories.reduce((sum,x)=>sum+x.count,0));prompt='How many answers are shown in the whole graph?';kind='Find the graph total';hint='Add the values for all categories. Use the key to read each value.';explain='The total is '+categories.map(x=>x.count).join(' + ')+' = '+answer+'.'}
   if(style===4){answer=String(sorted[0].count-sorted[2].count);prompt='How many more answers are in '+sorted[0].name+' than '+sorted[2].name+'?';kind='Find the difference';hint='Subtract the smaller category from the larger category.';explain=sorted[0].count+' − '+sorted[2].count+' = '+answer+'.'}
   if(style===5){answer=String(target.count/scale);prompt='The key says one picture stands for '+scale+' answers. How many pictures represent '+target.name+'?';kind='Use the graph key';hint='Divide the total by the number each picture represents.';explain=target.count+' answers divided into groups of '+scale+' means '+answer+' pictures.'}
  }
  if(unit==='interpret'){
   if(style===0){answer=high.name;prompt='Which category is most popular in this survey?';kind='Make a data statement';hint='Use the category with the greatest count.';explain=high.name+' is most popular in this group because it has '+high.count+' answers.'}
   if(style===1){answer=low.name;prompt='Which category is least popular in this survey?';kind='Compare evidence';hint='Look for the smallest count.';explain=low.name+' has the smallest count, '+low.count+'.'}
   if(style===2){answer='The most popular choice in this group';prompt='What can the survey tell us about '+high.name+'?';kind='Describe what data shows';hint='A survey describes the people who answered. It does not automatically describe everyone.';explain='We can say '+high.name+' was the most popular choice in this group, but we cannot assume everyone would choose it.'}
   if(style===3){answer='Not enough information';prompt='Can this survey tell us what every child in the country likes?';kind='Know the limits of data';hint='Think about who answered the survey. Was it everyone?' ;explain='No. The survey only tells us about the people who answered. A small group may not represent everyone.'}
   if(style===4){const chance=high.count>low.count?'More likely':'About equally likely';answer=chance;prompt='If one answer is picked at random from this group, which category is more likely to be selected?';kind='Talk about chance';hint='A category with more recorded answers has a greater chance of being selected from this group.';explain=high.name+' has more answers than '+low.name+', so it is more likely to be selected.'}
   if(style===5){answer='A prediction, not a promise';prompt='If '+high.name+' was most popular last time, will it definitely be most popular next time?';kind='Make a careful prediction';hint='Past data can help us make a prediction, but a new survey may have different results.';explain='Data can help us make a prediction, but it cannot promise what will happen next time.'}
  }
  const wrong=unit==='tally'?style===0?[String(targetCategory.count+1),String(targetCategory.count+2),String(Math.max(0,targetCategory.count-1))]:style===1||style===2?categories.filter(x=>x.name!==(style===1?sorted[0].name:sorted[2].name)).map(x=>x.name).concat(['All categories']):style===3?[String(categories[0].count),String(categories[1].count),String(categories[2].count)]:style===4?[String(sorted[0].count),String(sorted[2].count),String(sorted[0].count+sorted[2].count)]:['Five marks mean five groups','One mark means five answers','A tally mark is only decoration']:unit==='graphs'?style===0?[String(targetCategory.count+scale),String(Math.max(0,targetCategory.count-scale)),String(targetCategory.count+2*scale)]:style===1||style===2?categories.filter(x=>x.name!==(style===1?sorted[0].name:sorted[2].name)).map(x=>x.name).concat(['All categories']):style===3?[String(categories[0].count),String(categories[1].count),String(categories[2].count)]:style===4?[String(sorted[0].count),String(sorted[2].count),String(sorted[0].count+sorted[2].count)]:[String(targetCategory.count),String(targetCategory.count/scale+1),String(targetCategory.count/scale-1)]:style===0||style===1?categories.filter(x=>x.name!==(style===0?high.name:low.name)).map(x=>x.name).concat(['All categories']):style===2?['Everyone in the country','People who did not answer','Only the youngest children']:style===3?['Yes, it tells us everything','Yes, because one group answered','The graph predicts the future']:style===4?['The least popular category','Every category is equally likely','The answer with no votes']:['A guaranteed result','A fact that cannot change','A result that is already certain']
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,categories,scale,model,items:[]}
 }
 return {kind,prompt,answer,options:[],hint,explain,categories,scale,model,items}
}
const copy:Record<Grade,Record<DataUnit,{title:string;story:string;explain:string;example:string}>>={
 Kindergarten:{
  sort:{title:'Objects can be sorted into groups.',story:'The explorers have a basket of buttons, blocks and shells. They look for one feature that can help them make groups.',explain:'Sorting means putting things into groups using a rule. You might sort by colour, shape, size or type. Use the same rule for every object, and check that each object has a place.',example:'Put all the red buttons together. Put the blue buttons in another group. The rule is colour.'},
  survey:{title:'Ask a question and collect answers.',story:'The team wants to know which fruit the class likes best. They ask the same simple question and record each answer.',explain:'A survey is a way to ask people a question and collect their answers. Ask a clear question that matches what you want to learn. Record each answer once.',example:'Ask “Which fruit do you like best?” and record apples, bananas or grapes.'},
  tally:{title:'Every mark helps us keep count.',story:'The explorers record each answer with a mark. They count the marks to find out how many people chose each item.',explain:'A tally mark records one answer or object. Count the marks carefully. When there are five, the fifth mark crosses the first four to make a group that is easier to count.',example:'Three tally marks mean three answers. Five tally marks mean five answers.'},
  graphs:{title:'A picture graph shows information.',story:'The explorers make a picture graph about favourite fruit. Each picture stands for one answer.',explain:'A picture graph uses pictures or symbols to show information. Read the title and check what each picture means. Count the pictures in each category and compare the groups.',example:'If apples have 4 pictures and bananas have 2, apples received 2 more votes.'},
  interpret:{title:'Use the graph to explain what you notice.',story:'The explorers look at the picture graph and tell what they found. They use the information shown, not a guess.',explain:'Data is information we collect. We can say which group has more, fewer or the same. We should only make statements that the information supports.',example:'If 5 children chose apples and 2 chose pears, more children in this group chose apples.'}
 },
 'Grade 1':{
  sort:{title:'Choose a sorting rule and explain it.',story:'The explorers organize a collection of classroom objects. They sort by one attribute, then check that every object belongs in the right group.',explain:'An attribute is a feature such as colour, shape, size or type. A collection can sometimes be sorted in more than one useful way. State the rule so another person can understand your groups.',example:'Sort shapes by the number of corners, then try sorting the same shapes by colour.'},
  survey:{title:'Plan a fair class survey.',story:'The team wants to find out how classmates travel to school. They ask the same question and use clear answer categories.',explain:'A useful survey question is clear and neutral. Ask the same question to each person and make answer choices that fit the topic. Record each response once, then check that the total matches the number of people asked.',example:'Ask “How do you usually travel to school?” and record walk, bike or bus.'},
  tally:{title:'Use tally marks and tables.',story:'The explorers organize survey answers in a table. They use groups of five tally marks to keep larger totals easy to count.',explain:'A tally table lists categories and records each response with a mark. The fifth mark crosses the first four. Count groups of five, then add any extra marks.',example:'One group of five tally marks and two extra marks represents seven answers.'},
  graphs:{title:'Build and read a picture graph.',story:'The explorers turn their tally table into a picture graph. They give the graph a title and make sure the key explains each picture.',explain:'A picture graph uses symbols to show counts. The key tells how many each symbol represents. Read the key before counting. Compare categories using their actual values, not only the number of symbols.',example:'If one picture stands for two votes, three pictures represent six votes.'},
  interpret:{title:'Explain what the information shows.',story:'The explorers use their graph to answer questions and explain what they can and cannot conclude from the results.',explain:'Use the data as evidence. You can compare categories, find a total or describe the most common answer. A survey only tells us about the people who answered it.',example:'If more classmates chose biking than walking, biking was more common in this class survey.'}
 },
 'Grade 2':{
  sort:{title:'Sort information in more than one way.',story:'The explorers organize a collection by category, then try a second rule. They explain why both ways can be useful.',explain:'Data can be classified by attributes. A clear category system should make sense for the question and avoid counting an item twice. Explain the rule and check every item.',example:'Sort sports by whether they are played indoors or outdoors, then by whether they use a ball.'},
  survey:{title:'Collect useful data with a fair question.',story:'The team plans a survey, chooses who to ask and records the answers in a consistent way.',explain:'A good survey question is clear, neutral and relevant. Think about who is being asked and whether the group is large enough for the question. Protect private information and record each response once.',example:'Ask a group of classmates which after-school activity they prefer, then tally the choices.'},
  tally:{title:'Organize counts in a table.',story:'The explorers use tally marks and totals to organize a larger set of responses. They check the row totals against the number of answers collected.',explain:'Tally marks make counts easy to update. Groups of five help avoid losing track. A frequency table shows each category and its total. Check that all category totals add to the overall number of responses.',example:'Two groups of five and three extra tally marks represent thirteen responses.'},
  graphs:{title:'Read picture graphs with a scale.',story:'The explorers build a graph where each symbol can represent more than one answer. They use the key to compare the real totals.',explain:'A graph key explains the value of each symbol. If one symbol stands for five answers, count by fives. Check the scale before comparing categories or finding the total.',example:'Four symbols with a key of five per symbol represent twenty answers.'},
  interpret:{title:'Use evidence and make careful predictions.',story:'The explorers compare categories, describe what the survey shows and discuss what might happen in a new survey.',explain:'Data can support a statement about the group that was surveyed. It cannot prove what every person thinks. Chance language such as more likely, less likely and equally likely can help describe possible outcomes, but a prediction is not a promise.',example:'If a bag has more red counters than blue counters, picking red is more likely, but blue is still possible.'}
 }
}
type Props={grade:Grade;initialUnit?:DataUnit;onSkillAttempt:(key:string,correct:boolean)=>void;onComplete:()=>void;onBack:()=>void}
export function DataDetectives({grade,initialUnit='sort',onSkillAttempt,onComplete,onBack}:Props){
 const [unit,setUnit]=useState<DataUnit>(initialUnit),[index,setIndex]=useState(0),[answer,setAnswer]=useState<string|null>(null),[hint,setHint]=useState(false),[sessionSize,setSessionSize]=useState(60),[completed,setCompleted]=useState(false)
 const lesson=copy[grade][unit]
 const bank=useMemo(()=>Array.from({length:60},(_,i)=>makeQuestion(grade,unit,i)),[grade,unit])
 const current=bank[index],correct=answer===current.answer,skillKey='data-'+grade+'-'+unit
 function reset(next:DataUnit){setUnit(next);setIndex(0);setAnswer(null);setHint(false);setCompleted(false)}
 function choose(option:string){if(answer!==null)return;setAnswer(option);onSkillAttempt(skillKey,option===current.answer)}
 function next(){if(index+1>=sessionSize){setCompleted(true);onComplete();return}setIndex(x=>x+1);setAnswer(null);setHint(false)}
 const max=Math.max(1,...current.categories.map(x=>x.count))
 return <section className="lesson-page data-module">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">DATA DETECTIVES · {grade.toUpperCase()}</span><h1>Find the story inside the data.</h1><p>Sort, ask questions, record answers and use evidence to explain what you notice.</p></div>
  <div className="module-hero data-hero"><img src={image} alt="The Number Explorers companions explore a map and collect clues"/><div><strong>Let's investigate the clues.</strong><span>{lesson.story}</span></div></div>
  <div className="data-unit-tabs">{unitOrder.map((key,i)=><button type="button" key={key} className={unit===key?'active':''} aria-pressed={unit===key} onClick={()=>reset(key)}><span>{i+1}</span>{units[key].name}</button>)}</div>
  <section className="data-teaching"><div><span className="visual-label">WHAT YOU WILL DISCOVER</span><h2>{lesson.title}</h2><p>{units[unit].focus}</p><p>{lesson.explain}</p><ReadAloudButton text={[lesson.title,units[unit].focus,lesson.explain,lesson.example].join('. ')} label="Read lesson aloud"/></div><div className="data-example"><span className="visual-label">A DATA DETECTIVE'S TIP</span><p>{lesson.example}</p><strong>{grade==='Kindergarten'?'Look, sort and count':grade==='Grade 1'?'Record each answer once':'Check the key and use evidence'}</strong></div></section>
  <div className="number-session-picker data-session"><span>Choose a practice length</span><div>{[10,30,60].map(size=><button type="button" key={size} className={sessionSize===size?'active':''} onClick={()=>{setSessionSize(size);setIndex(0);setAnswer(null);setCompleted(false)}}>{size} challenges</button>)}</div></div>
  <div className="practice-round-track"><i style={{width:((index+(completed?1:0))/sessionSize*100)+'%'}}/></div>
  {completed?<section className="data-complete"><span className="visual-label">SESSION COMPLETE</span><h2>You followed the evidence.</h2><p>You completed {sessionSize} challenges in {units[unit].name.toLowerCase()}. Try another learning step or return later to practise again.</p><button type="button" className="primary-button" onClick={()=>reset(unit)}>Practise this step again</button></section>:<section className="practice-card data-practice">
   <div className="practice-card-top"><span>{current.kind}</span><strong>Challenge {index+1} of {sessionSize}</strong></div>
   <h2>{current.prompt}</h2><ReadAloudButton text={[current.prompt,...current.options].join('. ')} label="Read question and choices"/>
   {current.model==='sorting'&&<div className="data-object-set">{current.items.map((item,i)=><span key={i}>{item}</span>)}</div>}
   {current.model==='survey'&&<div className="data-survey-card">{current.items.map((item,i)=><p key={i}>{item}</p>)}</div>}
   {(current.model==='tally'||current.model==='graph'||current.model==='chance')&&current.categories.length>0&&<div className={'data-chart '+current.model}>{current.model==='graph'&&<div className="data-chart-key">Key: one picture = {current.scale} {current.scale===1?'answer':'answers'}</div>}{current.categories.map(item=><div className="data-chart-row" key={item.name}><strong>{item.name}</strong><div className="data-chart-track">{current.model==='tally'?<span className="data-tallies">{Array.from({length:Math.floor(item.count/5)},(_,group)=><span className="data-tally-five" key={group}>||||/</span>)}{item.count%5>0&&<span>{'|'.repeat(item.count%5)}</span>}</span>:<i style={{width:(item.count/max*100)+'%'}}/>}</div><b>{item.count}</b></div>)}</div>}
   <div className="data-options">{current.options.map(option=><button type="button" key={option} disabled={answer!==null} className={answer===option?(correct?'correct':'incorrect'):''} onClick={()=>choose(option)}>{option}</button>)}</div>
   <div className="practice-actions"><button type="button" className="hint-button" onClick={()=>setHint(x=>!x)}>{hint?'Hide hint':'Show a hint'}</button></div>
   {hint&&<p className="practice-hint" role="status">{current.hint}</p>}
   {answer!==null&&<div className={correct?'practice-feedback correct':'practice-feedback'} role="status"><strong>{correct?'That is right.':'Good try. Let’s check the information.'}</strong><p>{current.explain}</p><button type="button" className="primary-button" onClick={next}>{index+1>=sessionSize?'Finish session':'Next challenge'}</button></div>}
  </section>}
 </section>
}
