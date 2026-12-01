import {useState} from 'react'

const guideImage='https://raw.githubusercontent.com/amir-dev-projects/clock-learning/main/public/images/clock-tower/16-clock-master.webp'

type Shape={name:string;kind:'2D'|'3D';description:string;example:string;symbol:string;className:string}
const shapes:Shape[]=[
 {name:'Circle',kind:'2D',description:'A flat, round shape with no straight sides or corners.',example:'Clock face · wheel · plate',symbol:'',className:'shape-circle'},
 {name:'Triangle',kind:'2D',description:'A flat shape with 3 straight sides and 3 corners.',example:'Pizza slice · yield road sign · roof',symbol:'',className:'shape-triangle'},
 {name:'Square',kind:'2D',description:'A flat shape with 4 equal sides and 4 corners.',example:'Floor tile · chessboard square · sticky note',symbol:'',className:'shape-square'},
 {name:'Rectangle',kind:'2D',description:'A flat shape with 4 sides. Opposite sides are equal.',example:'Book · door · phone screen',symbol:'',className:'shape-rectangle'},
 {name:'Oval',kind:'2D',description:'A flat, stretched circle shape.',example:'Egg · oval mirror · running track',symbol:'',className:'shape-oval'},
 {name:'Pentagon',kind:'2D',description:'A flat shape with 5 straight sides and 5 corners.',example:'Some badges · the shape on a soccer ball',symbol:'',className:'shape-pentagon'},
 {name:'Hexagon',kind:'2D',description:'A flat shape with 6 straight sides and 6 corners.',example:'Honeycomb cell · some floor tiles',symbol:'',className:'shape-hexagon'},
 {name:'Heptagon',kind:'2D',description:'A flat shape with 7 straight sides and 7 corners.',example:'A seven-sided shape you might spot on a special coin or design',symbol:'',className:'shape-heptagon'},
 {name:'Octagon',kind:'2D',description:'A flat shape with 8 straight sides and 8 corners.',example:'STOP sign · octagonal tile',symbol:'',className:'shape-octagon'},
 {name:'Rhombus',kind:'2D',description:'A flat shape with 4 equal sides. It can look like a diamond.',example:'Diamond-shaped kite · pattern on a quilt',symbol:'',className:'shape-rhombus'},
 {name:'Trapezoid',kind:'2D',description:'A flat 4-sided shape with one pair of parallel sides.',example:'Some tabletops · side of a lampshade',symbol:'',className:'shape-trapezoid'},
 {name:'Cube',kind:'3D',description:'A solid shape with 6 square faces.',example:'Toy block · dice · gift box',symbol:'',className:'solid-cube'},
 {name:'Sphere',kind:'3D',description:'A round solid shape. It has no flat faces or corners.',example:'Ball · orange · globe',symbol:'',className:'solid-sphere'},
 {name:'Cylinder',kind:'3D',description:'A solid shape with 2 flat circular faces and one curved surface.',example:'Soup can · candle · paper towel roll',symbol:'',className:'solid-cylinder'},
 {name:'Cone',kind:'3D',description:'A solid shape with one flat circular face and a point.',example:'Ice-cream cone · party hat · traffic cone',symbol:'',className:'solid-cone'},
 {name:'Rectangular prism',kind:'3D',description:'A solid shape with 6 rectangular faces.',example:'Cereal box · brick · book',symbol:'',className:'solid-prism'},
 {name:'Triangular prism',kind:'3D',description:'A solid shape with 2 triangular faces and 3 rectangular faces.',example:'Tent · Toblerone-style box',symbol:'',className:'solid-tri-prism'},
 {name:'Square pyramid',kind:'3D',description:'A solid shape with a square base and 4 triangle faces that meet at a point.',example:'Pyramid · pyramid-shaped paperweight',symbol:'',className:'solid-pyramid'},
 {name:'Triangular pyramid',kind:'3D',description:'A solid shape made from 4 triangle faces.',example:'A tetrahedron-shaped toy or building block',symbol:'',className:'solid-tri-pyramid'},
 {name:'Hemisphere',kind:'3D',description:'Half of a sphere, with one flat circular face.',example:'Upside-down bowl · half a ball',symbol:'',className:'solid-hemisphere'}
]
const coins=[
 {name:'Nickel',value:5,display:'5¢',tone:'silver',detail:'5 cents · Beaver',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_5-cents.png?hash=637728482830000000&quality=80&width=400'},
 {name:'Dime',value:10,display:'10¢',tone:'silver',detail:'10 cents · Bluenose schooner',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_10-cents.png?hash=637728482830000000&quality=80&width=400'},
 {name:'Quarter',value:25,display:'25¢',tone:'silver',detail:'25 cents · Caribou',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_25-cents.png?hash=637728482830000000&quality=80&width=400'},
 {name:'Loonie',value:100,display:'$1',tone:'gold',detail:'100 cents · Common loon',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_1-dollar.png?hash=637728482830000000&quality=80&width=400'},
 {name:'Toonie',value:200,display:'$2',tone:'two-tone',detail:'200 cents · Polar bear',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_2-dollars.png?hash=637728482830000000&quality=80&width=400'}
]
const notes=[
 {value:5,color:'blue',label:'$5',person:'Sir Wilfrid Laurier',feature:'Blue · space and Canadarm2',image:'https://live.staticflickr.com/65535/53474548539_5f4a41dcb5.jpg'},
 {value:10,color:'purple',label:'$10',person:'Viola Desmond',feature:'Purple · vertical note',image:'https://live.staticflickr.com/4788/39983096014_d3ec789536.jpg'},
 {value:20,color:'green',label:'$20',person:'Queen Elizabeth II',feature:'Green · Vimy Memorial',image:'https://live.staticflickr.com/65535/53480799578_6b03c8006e.jpg'},
 {value:50,color:'red',label:'$50',person:'William Lyon Mackenzie King',feature:'Red · Arctic icebreaker',image:'https://live.staticflickr.com/65535/53480843708_162117e9b0.jpg'},
 {value:100,color:'gold',label:'$100',person:'Sir Robert Borden',feature:'Brown · medical innovation',image:'https://live.staticflickr.com/65535/53480921173_d041a0a09d.jpg'}
]

export function ShapesSpace({onBack}:{onBack:()=>void}){
 const [kind,setKind]=useState<'2D'|'3D'>('2D')
 const [selected,setSelected]=useState('Circle')
 const [quiz,setQuiz]=useState(0)
 const [quizAnswer,setQuizAnswer]=useState<string|null>(null),[quizHint,setQuizHint]=useState(false)
 const visible=shapes.filter(s=>s.kind===kind),active=shapes.find(s=>s.name===selected)||visible[0]
 const questions=Array.from({length:60},(_,i)=>{const target=shapes[i%shapes.length];const options=[target,shapes[(i+5)%shapes.length],shapes[(i+11)%shapes.length]].map(shape=>shape.name);const q=i%3===0?'Which shape matches this description? '+target.description:i%3===1?'Which shape could you find here? '+target.example:'Which shape has this clue? '+target.description;return {q,a:target.name,options,hint:target.description}})
 const current=questions[quiz%questions.length]
 const quizCorrect=quizAnswer===current.a
 return <section className="lesson-page kid-module shapes-module"><button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button><div className="lesson-heading"><span className="eyebrow">SHAPES & SPACE · KINDERGARTEN</span><h1>Shape explorers!</h1><p>Look closely, turn shapes around and find them in the world.</p></div><div className="module-hero"><img src={guideImage} alt="Number Explorers friends"/><div><strong>Let's discover shapes together!</strong><span>Flat shapes are 2D. Solid shapes are 3D.</span></div></div><div className="shape-switch"><button type="button" className={kind==='2D'?'active':''} aria-pressed={kind==='2D'} onClick={()=>{setKind('2D');setSelected('Circle')}}>2D · Flat shapes</button><button type="button" className={kind==='3D'?'active':''} aria-pressed={kind==='3D'} onClick={()=>{setKind('3D');setSelected('Cube')}}>3D · Solid shapes</button></div><div className="shape-gallery">{visible.map(shape=><button type="button" key={shape.name} className={'shape-tile '+(selected===shape.name?'selected':'')} aria-pressed={selected===shape.name} onClick={()=>setSelected(shape.name)}><span className={'shape-art '+shape.className}/><strong>{shape.name}</strong></button>)}</div><div className="shape-detail"><div className="shape-detail-art"><span className={'shape-art '+active.className}/></div><div><span className="visual-label">LET'S LOOK CLOSER</span><h2>{active.name}</h2><p>{active.description}</p><div className="everyday-example"><strong>Find one around you</strong><span>{active.example}</span></div></div></div><div className="mini-quiz"><span className="visual-label">SHAPE SPOTTER CHALLENGE · {quiz%questions.length+1} OF {questions.length}</span><div className="practice-round-track">{questions.map((_,i)=><i key={i} className={i<quiz?'passed':i===quiz?'current':''}/>)}</div><h2>{current.q}</h2><div className="answer-options">{current.options.map(option=><button type="button" key={option} className={'answer-choice'+(quizAnswer===option?' selected-answer':'')} aria-pressed={quizAnswer===option} disabled={quizCorrect} onClick={()=>setQuizAnswer(option)}>{option}</button>)}</div>{quizAnswer!==null&&<div className={quizCorrect?'feedback success':'feedback'}>{quizCorrect?'That’s right! Great shape spotting.':'Not quite. Look at the shape clues and try again.'}</div>}{quizHint&&<div className="hint-box"><strong>A shape clue</strong><p>{current.hint}</p></div>}<div className="practice-actions"><button type="button" className="secondary-button" onClick={()=>setQuizHint(x=>!x)}>{quizHint?'Hide hint':'Show me a hint'}</button>{quizCorrect&&<button type="button" className="primary-button" onClick={()=>{setQuiz(x=>x===questions.length-1?0:x+1);setQuizAnswer(null);setQuizHint(false)}}>{quiz===questions.length-1?'Start again':'Next shape question →'}</button>}</div></div></section>
}

export function OddEven({onBack}:{onBack:()=>void}){
 const [number,setNumber]=useState(6),[practiceIndex,setPracticeIndex]=useState(0),[practiceAnswer,setPracticeAnswer]=useState<string|null>(null),[practiceHint,setPracticeHint]=useState(false)
 const pairs=Math.floor(number/2),odd=number%2===1
 const challenges=Array.from({length:60},(_,i)=>{const value=1+(i%20),pairCount=Math.floor(value/2),left=value%2;const type=i%3;return type===0?{q:'Is '+value+' odd or even?',options:['Odd','Even'],correct:value%2?'Odd':'Even',hint:'Try making partners. Does one object stay without a partner?',feedback:value+' is '+(value%2?'odd':'even')+'.'}:type===1?{q:'How many pairs can you make with '+value+' objects?',options:[String(pairCount),String(pairCount+1),String(Math.max(0,pairCount-1))],correct:String(pairCount),hint:'Put two objects in each pair. Count the pairs, not the objects.',feedback:value+' objects make '+pairCount+' pair'+(pairCount===1?'':'s')+(left?' and 1 left over.':'.')}: {q:'How many objects are left without a partner when you pair '+value+'?',options:['0','1'],correct:String(left),hint:'Look at the last object after making all possible pairs.',feedback:left?'One object is left without a partner.':'Every object has a partner.'}})
 const challenge=challenges[practiceIndex]
 return <section className="lesson-page kid-module odd-even-module"><button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button><div className="lesson-heading"><span className="eyebrow">NUMBER SENSE · KINDERGARTEN</span><h1>Can everything find a partner?</h1><p>Let's make pairs and see what happens to the last one.</p></div><div className="module-hero"><img src={guideImage} alt="Number Explorers friends"/><div><strong>Pair them up!</strong><span>Choose a number. The explorers will put the objects into pairs.</span></div></div><div className="odd-even-board"><div className="odd-even-title"><span>HOW MANY OBJECTS?</span><strong>{number}</strong></div><div className="number-picker">{Array.from({length:10},(_,i)=><button type="button" key={i+1} className={number===i+1?'active':''} aria-pressed={number===i+1} onClick={()=>setNumber(i+1)}>{i+1}</button>)}</div><div className="pair-stage">{Array.from({length:pairs},(_,i)=><div className="object-pair" key={i}><i className="pair-apple"/><i className="pair-apple"/></div>)}{odd&&<div className="leftover-object"><i className="pair-apple"/><small>LEFT OVER</small></div>}</div><div className={'odd-even-result '+(odd?'odd':'even')}><strong>{number} is {odd?'ODD':'EVEN'}!</strong><span>{odd?'One object has no partner.':'Every object has a partner.'}</span><small>{pairs} pair{pairs===1?'':'s'}{odd?' and 1 left over':''}</small></div></div><div className="concept-compare"><div><strong>EVEN</strong><span>2 · 4 · 6 · 8 · 10</span><p>All objects make pairs.</p></div><div><strong>ODD</strong><span>1 · 3 · 5 · 7 · 9</span><p>One object is left over.</p></div></div><div className="mini-quiz"><span className="visual-label">PAIRING CHALLENGE · {practiceIndex+1} OF 60</span><div className="practice-round-track">{challenges.map((_,i)=><i key={i} className={i<practiceIndex?'passed':i===practiceIndex?'current':''}/>)}</div><h2>{challenge.q}</h2><div className="answer-options">{challenge.options.map(option=><button type="button" key={option} className={practiceAnswer===option?'answer-choice selected-answer':'answer-choice'} aria-pressed={practiceAnswer===option} onClick={()=>setPracticeAnswer(option)}>{option}</button>)}</div>{practiceAnswer!==null&&<div className={practiceAnswer===challenge.correct?'feedback success':'feedback'}>{practiceAnswer===challenge.correct?challenge.feedback:'Not quite. Look at the pairs and try again.'}</div>}{practiceHint&&<div className="hint-box"><strong>A helpful hint</strong><p>{challenge.hint}</p></div>}<div className="practice-actions"><button type="button" className="secondary-button" onClick={()=>setPracticeHint(x=>!x)}>{practiceHint?'Hide hint':'Show me a hint'}</button>{practiceAnswer===challenge.correct&&<button type="button" className="primary-button" onClick={()=>{setPracticeIndex(x=>x===59?0:x+1);setPracticeAnswer(null);setPracticeHint(false)}}>{practiceIndex===59?'Start again':'Next challenge →'}</button>}</div></div></section>
}

export function CanadianMoney({onBack}:{onBack:()=>void}){
 const [tab,setTab]=useState<'coins'|'notes'|'compare'|'shop'>('coins')
 const [chosen,setChosen]=useState(5)
 const [shopIndex,setShopIndex]=useState(0)
 const [selectedCoins,setSelectedCoins]=useState<number[]>([])
 const [checked,setChecked]=useState(false)
 const shop=Array.from({length:60},(_,i)=>({item:['Apple','Cupcake','Ball','Book','Toy car','Pencil','Cookie','Storybook','Puzzle','Juice','Sticker pack','Small kite'][i%12]+' '+(i+1),price:(i+1)*5,hint:'Choose coins that add up to the exact price. You can use more than one coin.'}))
 const current=shop[shopIndex%shop.length]
 const total=selectedCoins.reduce((sum,value)=>sum+value,0)
 const exact=total===current.price
 const moneyLabel=(value:number)=>value<100?value+'¢':'$'+(value/100).toFixed(2)
 const addCoin=(value:number)=>{if(!checked)setSelectedCoins(previous=>[...previous,value])}
 const resetShop=()=>{setSelectedCoins([]);setChecked(false)}
 const nextShopItem=()=>{setShopIndex(index=>index+1);resetShop()}
 return <section className="lesson-page kid-module money-module">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">CANADIAN MONEY · KINDERGARTEN</span><h1>Money explorers!</h1><p>Meet Canadian coins and notes. Learn what each one is worth and play shop.</p></div>
  <div className="module-hero"><img src={guideImage} alt="Number Explorers friends"/><div><strong>Welcome to the explorer shop!</strong><span>Money has a name, a value and a special design.</span></div></div>
  <div className="money-tabs">{(['coins','notes','compare','shop'] as const).map(t=><button type="button" key={t} className={tab===t?'active':''} aria-pressed={tab===t} onClick={()=>{setTab(t);resetShop()}}>{t==='coins'?'Coins':t==='notes'?'Banknotes':t==='compare'?'Compare values':"Let's shop"}</button>)}</div>
  {tab==='coins'&&<>
   <h2 className="module-section-title">Meet the Canadian coins</h2>
   <div className="coin-gallery">{coins.map(c=><button type="button" key={c.name} className={'coin-card '+(chosen===c.value?'selected':'')} aria-pressed={chosen===c.value} onClick={()=>setChosen(c.value)}><img className="real-coin-image" src={c.image} alt={c.name+' Canadian coin showing its real reverse design'}/><strong>{c.name}</strong><small>{c.detail}</small></button>)}</div>
   <div className="money-explain"><strong>{coins.find(c=>c.value===chosen)?.name} is worth {chosen<100?chosen+' cents':'$'+(chosen/100).toFixed(2)}.</strong><span>Choose another coin to compare its value.</span></div>
  </>}
  {tab==='notes'&&<>
   <h2 className="module-section-title">Meet the Canadian banknotes</h2>
   <div className="note-gallery">{notes.map(n=><div className="banknote-card" key={n.value}><div className={'banknote '+n.color}><img src={n.image} alt={'Canadian '+n.label+' banknote'}/><span className="banknote-value">{n.label}</span></div><strong>{n.person}</strong><small>{n.feature}</small></div>)}</div>
   <p className="money-note">These are real Canadian banknote designs. Source: Bank of Canada. Images are shown for learning and recognition and are reproduced without alteration.</p>
  </>}
  {tab==='compare'&&<>
   <h2 className="module-section-title">Compare real Canadian money</h2>
   <p className="money-compare-intro">Look at the pictures and values. A bigger coin does not always mean more money — check the number!</p>
   <div className="money-compare-grid">{[
    {left:'Dime',right:'Nickel',text:'A dime is worth 10¢. A nickel is worth 5¢. One dime is worth the same as two nickels.',leftValue:'10¢',rightValue:'5¢',relation:'>'},
    {left:'Quarter',right:'Dime',text:'A quarter is worth 25¢. That is more than a dime (10¢).',leftValue:'25¢',rightValue:'10¢',relation:'>'},
    {left:'Loonie',right:'Quarter',text:'A loonie is worth 100¢. Four quarters also make $1.',leftValue:'$1',rightValue:'25¢',relation:'>'},
    {left:'Toonie',right:'Loonie',text:'A toonie is worth $2 — the same as two loonies.',leftValue:'$2',rightValue:'$1',relation:'>'}
   ].map(pair=>{const left=coins.find(c=>c.name===pair.left)!;const right=coins.find(c=>c.name===pair.right)!;return <div className="money-compare-card" key={pair.left}><div className="money-compare-pair"><div><img src={left.image} alt={left.name}/><strong>{left.name}</strong><b>{pair.leftValue}</b></div><span>{pair.relation}</span><div><img src={right.image} alt={right.name}/><strong>{right.name}</strong><b>{pair.rightValue}</b></div></div><p>{pair.text}</p></div>})}</div>
   <h3 className="module-section-title">Can different coins make the same amount?</h3>
   <div className="coin-combination-list">{[
    {label:'2 nickels',value:'10¢',target:'1 dime',coins:['Nickel','Nickel'],result:'Dime'},
    {label:'5 nickels',value:'25¢',target:'1 quarter',coins:['Nickel','Nickel','Nickel','Nickel','Nickel'],result:'Quarter'},
    {label:'4 quarters',value:'$1',target:'1 loonie',coins:['Quarter','Quarter','Quarter','Quarter'],result:'Loonie'},
    {label:'2 loonies',value:'$2',target:'1 toonie',coins:['Loonie','Loonie'],result:'Toonie'}
   ].map(item=><div className="coin-combination" key={item.label}><div className="combination-coins">{item.coins.map((name,i)=>{const coin=coins.find(c=>c.name===name)!;return <img key={i} src={coin.image} alt={name}/>})}</div><strong>{item.label} = {item.value}</strong><span>Same value as {item.target}</span><b className="combination-equals">=</b><img className="combination-result" src={coins.find(c=>c.name===item.result)!.image} alt={item.result}/></div>)}</div>
   <h3 className="module-section-title">Compare banknotes</h3>
   <div className="note-compare-list">{notes.map((n,i)=>i<notes.length-1?<div key={n.value} className="note-compare-item"><img src={n.image} alt={n.label+' Canadian banknote'}/><span>{n.label}</span><b>&lt;</b><span>{notes[i+1].label}</span><img src={notes[i+1].image} alt={notes[i+1].label+' Canadian banknote'}/></div>:null)}</div>
   <p className="money-explain">A $10 note is worth more than a $5 note. A $20 note is worth more than a $10 note. The same idea continues up to $100.</p>
  </>}
  {tab==='shop'&&<>
   <h2 className="module-section-title">A little explorer shop</h2><p className="small-note">SHOP CHALLENGE {shopIndex+1} OF {shop.length}</p>
   <div className="shop-challenge">
    <div className="shop-item"><span className="shop-item-icon">{current.item.startsWith('Apple')?'A':current.item.startsWith('Cupcake')?'C':current.item.startsWith('Ball')?'B':'}</span><strong>{current.item}</strong><b>{moneyLabel(current.price)}</b></div>
    <p>Choose coins to make the exact price. You can use more than one coin!</p>
    <div className="shop-options">{coins.map(coin=><button type="button" key={coin.value} onClick={()=>addCoin(coin.value)} disabled={checked} className="shop-coin-choice"><img src={coin.image} alt=""/><span>{coin.name}</span><strong>{coin.display}</strong></button>)}</div>
    <div className="shop-total">
     <div><span>Your coins</span><strong>{selectedCoins.length?selectedCoins.map((value,index)=><button type="button" key={index} className="selected-shop-coin" title="Remove this coin" aria-label={'Remove '+moneyLabel(value)+' coin'} onClick={()=>{if(!checked)setSelectedCoins(previous=>previous.filter((_,i)=>i!==index))}}>{moneyLabel(value)} ×</button>):'Choose some coins above'}</strong></div>
     <div><span>Your total</span><strong>{moneyLabel(total)}</strong></div><div><span>Price</span><strong>{moneyLabel(current.price)}</strong></div>
    </div>
    <div className="shop-actions"><button type="button" className="secondary-button" onClick={resetShop}>Start again</button><button type="button" className="primary-button" onClick={()=>setChecked(true)} disabled={!selectedCoins.length||checked}>Check my coins</button></div>
    {checked&&<div className={exact?'feedback success':'feedback'}>{exact?'Perfect! You made the exact amount. Well done!':total<current.price?'You need '+moneyLabel(current.price-total)+' more. Add another coin.':'That is '+moneyLabel(total-current.price)+' too much. Remove a coin and try again.'}</div>}
    {checked&&exact&&<button type="button" className="primary-button" onClick={nextShopItem}>Next shop item →</button>}
    <p className="small-note">Explorer hint: {current.hint}</p>
   </div>
  </>}
 </section>
}
}</span><strong>{current.item}</strong><b>{moneyLabel(current.price)}</b></div>
    <p>Choose coins to make the exact price. You can use more than one coin!</p>
    <div className="shop-options">{coins.map(coin=><button type="button" key={coin.value} onClick={()=>addCoin(coin.value)} disabled={checked} className="shop-coin-choice"><img src={coin.image} alt=""/><span>{coin.name}</span><strong>{coin.display}</strong></button>)}</div>
    <div className="shop-total">
     <div><span>Your coins</span><strong>{selectedCoins.length?selectedCoins.map((value,index)=><button type="button" key={index} className="selected-shop-coin" title="Remove this coin" aria-label={'Remove '+moneyLabel(value)+' coin'} onClick={()=>{if(!checked)setSelectedCoins(previous=>previous.filter((_,i)=>i!==index))}}>{moneyLabel(value)} ×</button>):'Choose some coins above'}</strong></div>
     <div><span>Your total</span><strong>{moneyLabel(total)}</strong></div><div><span>Price</span><strong>{moneyLabel(current.price)}</strong></div>
    </div>
    <div className="shop-actions"><button type="button" className="secondary-button" onClick={resetShop}>Start again</button><button type="button" className="primary-button" onClick={()=>setChecked(true)} disabled={!selectedCoins.length||checked}>Check my coins</button></div>
    {checked&&<div className={exact?'feedback success':'feedback'}>{exact?'Perfect! You made the exact amount. Well done!':total<current.price?'You need '+moneyLabel(current.price-total)+' more. Add another coin.':'That is '+moneyLabel(total-current.price)+' too much. Remove a coin and try again.'}</div>}
    {checked&&exact&&<button type="button" className="primary-button" onClick={nextShopItem}>Next shop item →</button>}
    <p className="small-note">Explorer hint: {current.hint}</p>
   </div>
  </>}
 </section>
}
