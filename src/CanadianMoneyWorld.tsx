import {useMemo,useState} from 'react'
import type {Grade} from './data/lessons'

type MoneyUnit='meet'|'compare'|'count'|'combine'|'shop'
type Coin={name:string;value:number;display:string;detail:string;image:string}
type Note={name:string;value:number;display:string;feature:string;image:string}
type MoneyQuestion={kind:string;prompt:string;answer:string;options:string[];hint:string;explain:string;model:'coin'|'notes'|'compare'|'count'|'combine'|'shop';coins:Coin[];notes:Note[];item?:string;amount?:number;secondaryAmount?:number}
const unitOrder:MoneyUnit[]=['meet','compare','count','combine','shop']
const units:Record<MoneyUnit,{name:string;focus:string}>={
 meet:{name:'Meet Canadian money',focus:'Recognize Canadian coins and banknotes and learn what each one is worth.'},
 compare:{name:'Compare values',focus:'Compare coins, order amounts and discover different ways to make the same value.'},
 count:{name:'Count money',focus:'Count coin and banknote collections and find their total value.'},
 combine:{name:'Make the same amount',focus:'Use different combinations of coins and notes to create an equal value.'},
 shop:{name:'Shop & make change',focus:'Read prices, choose money to pay and work out how much change is due.'}
}
const coins:Coin[]=[
 {name:'Nickel',value:5,display:'5¢',detail:'5 cents · Beaver',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_5-cents.png?hash=637728482830000000&quality=80&width=400'},
 {name:'Dime',value:10,display:'10¢',detail:'10 cents · Bluenose schooner',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_10-cents.png?hash=637728482830000000&quality=80&width=400'},
 {name:'Quarter',value:25,display:'25¢',detail:'25 cents · Caribou',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_25-cents.png?hash=637728482830000000&quality=80&width=400'},
 {name:'Loonie',value:100,display:'$1',detail:'100 cents · Common loon',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_1-dollar.png?hash=637728482830000000&quality=80&width=400'},
 {name:'Toonie',value:200,display:'$2',detail:'200 cents · Polar bear',image:'https://www.mint.ca/globalassets/learn/discover/canadian-circulation/blurb_canadian-circ_2-dollars.png?hash=637728482830000000&quality=80&width=400'}
]
const notes:Note[]=[
 {name:'Five-dollar note',value:500,display:'$5',feature:'Blue · space and Canadarm2',image:'https://live.staticflickr.com/65535/53474548539_5f4a41dcb5.jpg'},
 {name:'Ten-dollar note',value:1000,display:'$10',feature:'Purple · Viola Desmond',image:'https://live.staticflickr.com/4788/39983096014_d3ec789536.jpg'},
 {name:'Twenty-dollar note',value:2000,display:'$20',feature:'Green · Vimy Memorial',image:'https://live.staticflickr.com/65535/53480799578_6b03c8006e.jpg'},
 {name:'Fifty-dollar note',value:5000,display:'$50',feature:'Red · Arctic icebreaker',image:'https://live.staticflickr.com/65535/53480843708_162117e9b0.jpg'},
 {name:'One-hundred-dollar note',value:10000,display:'$100',feature:'Brown · medical innovation',image:'https://live.staticflickr.com/65535/53480921173_d041a0a09d.jpg'}
]
const image='https://raw.githubusercontent.com/amir-dev-projects/clock-learning/main/public/images/clock-tower/16-clock-master.webp'
const formatMoney=(value:number)=>value<100?value+'¢':value%100===0?'$'+(value/100).toFixed(0):'$'+(value/100).toFixed(2)
function options(answer:string,wrong:string[]):string[]{
 const result=[answer,...wrong.filter(x=>x!==answer)]
 const dollar=String.fromCharCode(36)
 const moneyValue=answer.endsWith('¢')?Number(answer.slice(0,-1)):answer.charAt(0)===dollar?Number(answer.slice(1))*100:NaN
 if(result.length<4&&Number.isFinite(moneyValue)){for(const delta of [5,-5,10,-10,25]){const value=Math.max(0,moneyValue+delta),candidate=formatMoney(value);if(!result.includes(candidate))result.push(candidate);if(result.length===4)break}}
 if(result.length<4&&!Number.isNaN(Number(answer))){const value=Number(answer);for(const delta of [1,-1,2,-2]){const candidate=String(Math.max(0,value+delta));if(!result.includes(candidate))result.push(candidate);if(result.length===4)break}}
 const fallback=[...coins.map(x=>x.name),...notes.map(x=>x.name),'Another possible answer','Not enough information']
 for(const candidate of fallback){if(result.length===4)break;if(!result.includes(candidate))result.push(candidate)}
 return result.slice(0,4)
}
function makeQuestion(grade:Grade,unit:MoneyUnit,index:number):MoneyQuestion{
 const round=Math.floor(index/6),style=index%6,level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 const coinPool=level===0?coins.slice(0,3):coins
 const notePool=level===1?notes.slice(0,2):notes
 let answer='',prompt='',kind='',hint='',explain='',model:MoneyQuestion['model']='coin',displayCoins:Coin[]=[],displayNotes:Note[]=[],item:string|undefined,amount:number|undefined,secondaryAmount:number|undefined,wrong:string[]=[]
 if(unit==='meet'){
  const coin=coinPool[round%coinPool.length],other=coinPool[(round+1)%coinPool.length]
  if(style===0){answer=coin.name;prompt='Which Canadian coin is worth '+coin.display+'?';kind='Recognize a coin';displayCoins=[coin];hint='Look at the coin design and remember its value.';explain='A '+coin.name.toLowerCase()+' is worth '+coin.display+'. '+coin.detail+'.'}
  if(style===1){answer=coin.display;prompt='How much is a '+coin.name.toLowerCase()+' worth?';kind='Remember the value';displayCoins=[coin];hint='Match the coin name to its value.';explain='A '+coin.name.toLowerCase()+' is worth '+coin.display+'.'}
  if(style===2){answer=other.name;prompt='Look at the coin. What is its name?';kind='Name the coin';displayCoins=[other];hint='Look for the familiar Canadian coin design.';explain='This is a '+other.name.toLowerCase()+', worth '+other.display+'.'}
  if(style===3){answer=coin.value>other.value?coin.name:other.name;prompt='Which coin is worth more: the '+coin.name.toLowerCase()+' or the '+other.name.toLowerCase()+'?';kind='Compare two coins';model='compare';displayCoins=[coin,other];hint='Compare the values, not the size or colour of the coins.';explain=answer+' is worth more: '+formatMoney(Math.max(coin.value,other.value))+' compared with '+formatMoney(Math.min(coin.value,other.value))+'.'}
  if(style===4){answer='Loonie';prompt='Which Canadian coin is worth 100 cents?';kind='Find one dollar';displayCoins=[coins[3],coins[2]];hint='One dollar is the same as 100 cents.';explain='A loonie is worth $1, which is 100 cents.'}
  if(style===5&&level===0){answer='Toonie';prompt='Which coin is worth two dollars?';kind='Recognize the two-dollar coin';displayCoins=[coins[4]];hint='Look for the two-tone coin with the polar bear.';explain='A toonie is worth $2, or 200 cents.'}
  if(style===5&&level>0){const note=notePool[round%notePool.length];answer=note.name;prompt='Which Canadian banknote is worth '+note.display+'?';kind='Recognize a banknote';model='notes';displayNotes=[note];hint='Read the value printed on the banknote.';explain='This is the '+note.name+'. It is worth '+note.display+'.'}
  if(wrong.length===0)wrong=unit==='meet'&&style===1?[formatMoney(coin.value+5),formatMoney(Math.max(5,coin.value-5)),formatMoney(coin.value+10)]:style===4?['Nickel','Dime','Quarter'].filter(x=>x!==answer):style===5&&level===0?['Loonie','Quarter','Dime']:style===5?notePool.filter(x=>x.name!==answer).map(x=>x.name).concat(['A coin']):coinPool.filter(x=>x.name!==answer).slice(0,3).map(x=>x.name)
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model,coins:displayCoins,notes:displayNotes}
 }
 if(unit==='compare'){
  const pair=round%4===0?[coins[1],coins[0]]:round%4===1?[coins[2],coins[1]]:round%4===2?[coins[3],coins[2]]:[coins[4],coins[3]]
  const high=pair[0].value>pair[1].value?pair[0]:pair[1],low=high===pair[0]?pair[1]:pair[0]
  model='compare';displayCoins=pair
  if(style===0){answer=high.name;prompt='Which coin is worth more?';kind='Find the greater value';hint='Look at the printed value of each coin.';explain=high.name+' is worth '+high.display+'. '+low.name+' is worth '+low.display+'.'}
  if(style===1){answer=low.name;prompt='Which coin is worth less?';kind='Find the smaller value';hint='The smaller value means less money.';explain=low.name+' is worth less than '+high.name+'.'}
  if(style===2){answer=formatMoney(high.value-low.value);prompt='How much more is the '+high.name.toLowerCase()+' worth than the '+low.name.toLowerCase()+'?';kind='Find the difference';hint='Subtract the smaller value from the larger value.';explain=high.display+' − '+low.display+' = '+answer+'.'}
  if(style===3){const match=high.name==='Dime'?'2 nickels':high.name==='Quarter'?'5 nickels':high.name==='Loonie'?'4 quarters':'2 loonies';answer=match;prompt='Which coin combination has the same value as one '+high.name.toLowerCase()+'?';kind='Find an equal value';hint='Add the smaller coin values to make the larger coin value.';explain=match+' has the same value as one '+high.name.toLowerCase()+'.'}
  if(style===4){answer='Four quarters';prompt='What is another way to make one dollar?';kind='Make one dollar';hint='A quarter is worth 25 cents. Count four quarters.';explain='Four quarters make 100 cents, which is one dollar.';displayCoins=[coins[2],coins[2],coins[2],coins[2]]}
  if(style===5&&level>0){const note=notePool[0];answer=note.name;prompt='Which is worth more: a '+note.display+' banknote or a toonie?';kind='Compare a coin and a banknote';model='compare';displayNotes=[note];displayCoins=[coins[4]];hint='Compare the dollar values printed on the note and the coin.';explain=note.display+' is worth more than a toonie worth $2.'}
  else if(style===5){answer='Two loonies';prompt='What is another way to make two dollars?';kind='Make two dollars';hint='A loonie is worth one dollar.';explain='Two loonies make $2, the same value as one toonie.';displayCoins=[coins[3],coins[3]]}
  wrong=style===0||style===1?coinPool.filter(x=>x.name!==answer).slice(0,3).map(x=>x.name):style===2?[formatMoney(high.value),formatMoney(low.value),formatMoney(high.value+low.value)]:style===3?high.name==='Dime'?['1 nickel','1 quarter','2 quarters']:high.name==='Quarter'?['2 dimes','1 dime','2 quarters']:high.name==='Loonie'?['1 nickel','1 dime','1 quarter']:['1 loonie','4 dimes','1 quarter']:style===4?['2 quarters','2 dimes','1 toonie']:level>0?['Toonie','Loonie','Ten-dollar note']:['1 loonie','4 dimes','1 quarter']
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model,coins:displayCoins,notes:[]}
 }
 if(unit==='count'){
  const set:Coin[]=level===0?[coins[round%3],coins[(round+1)%3]]:level===1?[coins[round%5],coins[(round+2)%5],coins[(round+3)%5]]:[coins[round%5],coins[(round+2)%5],coins[(round+4)%5]]
  const counts=level===0?[1+round%2,1]:level===1?[1+round%2,1,1]:[1,1+round%2,1]
  displayCoins=set.flatMap((coin,i)=>Array.from({length:counts[i]},()=>coin))
  if(level===2&&round%3===0){const note=notePool[round%notePool.length];displayNotes=[note]}
  const total=displayCoins.reduce((sum,x)=>sum+x.value,0)+displayNotes.reduce((sum,x)=>sum+x.value,0)
  const coinCount=displayCoins.length+displayNotes.length
  if(style===0){answer=formatMoney(total);prompt='What is the total value of the money shown?';kind='Count the money';hint='Add the value of each coin and banknote. Keep dollars and cents together.';explain='The money adds up to '+answer+'.'}
  if(style===1){answer=String(coinCount);prompt='How many coins and banknotes are shown?';kind='Count the pieces';hint='Count each coin and each banknote once.';explain='There are '+coinCount+' pieces of money altogether.'}
  if(style===2){const most=[...displayCoins,...displayNotes].sort((a,b)=>b.value-a.value)[0];answer=most.name;prompt='Which piece of money has the greatest value?';kind='Find the greatest value';hint='Compare the value of each coin and banknote.';explain=most.name+' has the greatest value in this collection.'}
  if(style===3){answer=formatMoney(100-total%100);if(total%100===0)answer='0¢';prompt='How much more is needed to reach the next whole dollar?';kind='Reach the next dollar';hint='A whole dollar is 100 cents. Find the difference between the cents and 100.';explain='The collection has '+formatMoney(total)+'. It needs '+answer+' to reach the next whole dollar.'}
  if(style===4){const removed=displayCoins[0];answer=formatMoney(total-removed.value);prompt='If you remove one '+removed.name.toLowerCase()+', how much money remains?';kind='Take away a coin';hint='Find the total, then subtract the value of the coin being removed.';explain=formatMoney(total)+' − '+removed.display+' = '+answer+'.'}
  if(style===5){answer=formatMoney(total);prompt='Which amount is the same as the value of all these coins and notes together?';kind='Check the total';hint='Add the values carefully. You can group the cents and dollars.';explain='The full collection is worth '+answer+'.'}
  wrong=[formatMoney(total+5),formatMoney(Math.max(0,total-5)),formatMoney(total+10)]
  if(style===1)wrong=[String(coinCount+1),String(Math.max(0,coinCount-1)),String(coinCount+2)]
  if(style===2)wrong=coinPool.filter(x=>x.name!==answer).slice(0,3).map(x=>x.name)
  if(style===4)wrong=[formatMoney(total),formatMoney(total+removed.value),formatMoney(Math.max(0,total-2*removed.value))]
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model:'count',coins:displayCoins,notes:displayNotes}
 }
 if(unit==='combine'){
  const sets=level===0?[
   {target:10,label:'2 nickels',coinNames:['Nickel','Nickel'],wrong:['1 nickel','1 quarter','1 dime']},
   {target:25,label:'5 nickels',coinNames:['Nickel','Nickel','Nickel','Nickel','Nickel'],wrong:['2 dimes','1 dime','2 quarters']},
   {target:30,label:'3 dimes',coinNames:['Dime','Dime','Dime'],wrong:['2 nickels','1 quarter','2 quarters']},
   {target:50,label:'2 quarters',coinNames:['Quarter','Quarter'],wrong:['1 dime','1 nickel','1 loonie']}
  ]:level===1?[
   {target:100,label:'4 quarters',coinNames:['Quarter','Quarter','Quarter','Quarter'],wrong:['2 quarters','2 dimes','1 toonie']},
   {target:200,label:'2 loonies',coinNames:['Loonie','Loonie'],wrong:['1 loonie','4 dimes','1 quarter']},
   {target:500,label:'2 toonies and 1 loonie',coinNames:['Toonie','Toonie','Loonie'],wrong:['1 toonie','4 loonies','1 quarter']},
   {target:250,label:'1 toonie and 2 quarters',coinNames:['Toonie','Quarter','Quarter'],wrong:['1 toonie','2 loonies','5 nickels']}
  ]:[
   {target:500,label:'5 loonies',coinNames:['Loonie','Loonie','Loonie','Loonie','Loonie'],wrong:['2 loonies','4 toonies','1 toonie']},
   {target:1000,label:'5 toonies',coinNames:['Toonie','Toonie','Toonie','Toonie','Toonie'],wrong:['2 toonies','4 loonies','1 toonie']},
   {target:1500,label:'1 ten-dollar note and 5 loonies',coinNames:['Loonie','Loonie','Loonie','Loonie','Loonie'],wrong:['5 loonies','1 five-dollar note','2 toonies']},
   {target:2000,label:'1 ten-dollar note and 5 toonies',coinNames:['Toonie','Toonie','Toonie','Toonie','Toonie'],wrong:['1 ten-dollar note','5 loonies','2 five-dollar notes']}
  ]
  const set=sets[round%sets.length]
  displayCoins=set.coinNames.map(name=>coins.find(x=>x.name===name)!)
  if(level===2&&set.target>=1500)displayNotes=[notes[1]]
  if(style===0){answer=set.label;prompt='Which combination makes '+formatMoney(set.target)+'?';kind='Make the same amount';hint='Add the value of each coin. The total should match the target amount.';explain=set.label+' makes '+formatMoney(set.target)+'.'}
  if(style===1){answer=formatMoney(set.target);prompt='What is the total value of '+set.label+'?';kind='Count a combination';hint='Add the value of every coin in the combination.';explain='The combination is worth '+formatMoney(set.target)+'.'}
  if(style===2){answer=set.wrong[0];prompt='Which of these amounts is NOT equal to '+formatMoney(set.target)+'?';kind='Spot the different value';hint='Check each combination by adding its coins.';explain=set.wrong[0]+' does not make '+formatMoney(set.target)+'.'}
  if(style===3){answer='Different coins can have the same total';prompt='Can two different coin combinations have the same value?';kind='Understand equal values';hint='Try making one amount in more than one way.';explain='Yes. For example, four quarters and one loonie both make $1.'}
  if(style===4){answer='Add the coin values';prompt='How can you check that a combination is correct?';kind='Check your combination';hint='Count the value of every coin, then compare the total with the target.';explain='Add all the coin values. If the total matches the target, the combination is correct.'}
  if(style===5){answer='The total value stays the same';prompt='If you exchange one coin for other coins with the same value, what happens to the total?';kind='Exchange money';hint='The number of coins may change, but equal value means the same amount of money.';explain='The total value stays the same when the exchange is equal.'}
  const wrong=style===0?set.wrong:style===1?[formatMoney(set.target+5),formatMoney(set.target-5),formatMoney(set.target+10)]:style===2?[set.label,'A different equal combination','A smaller amount']:style===3?['No, each coin has a fixed value','Only banknotes can be exchanged','The total always becomes larger']:style===4?['Guess the value','Choose the largest coin','Count the coins but ignore their values']:['The total becomes double','The total becomes smaller','The total disappears']
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model:'combine',coins:displayCoins,notes:displayNotes,amount:set.target}
 }
 if(unit==='shop'){
  const prices=level===0?5+round*5:level===1?50+round*25:200+round*150
  const pay=level===0?50:level===1?500:Math.ceil(prices/500)*500
  const available=style===5&&round%2===1?Math.max(0,pay-(level===1?300:100)):pay
  const items=['Apple','Cupcake','Storybook','Toy car','Puzzle','Juice','Pencil','Kite','Ball','Sticker pack']
  item=items[round%items.length];amount=prices;secondaryAmount=available
  model='shop'
  if(style===0){answer=formatMoney(pay-prices);prompt='The '+item.toLowerCase()+' costs '+formatMoney(prices)+'. You pay '+formatMoney(pay)+'. How much change should you get?';kind='Work out the change';hint='Subtract the price from the amount paid.';explain=formatMoney(pay)+' − '+formatMoney(prices)+' = '+answer+' change.'}
  if(style===1){answer=formatMoney(pay);prompt='The '+item.toLowerCase()+' costs '+formatMoney(prices)+'. Which amount is enough to pay for it?';kind='Choose enough money';hint='Choose an amount that is the same as or greater than the price.';explain=formatMoney(pay)+' is enough to pay '+formatMoney(prices)+'.'}
  if(style===2){answer=formatMoney(prices);prompt='What is the price of the '+item.toLowerCase()+'?';kind='Read the price';hint='Look at the price label and keep dollars and cents together.';explain='The '+item.toLowerCase()+' costs '+formatMoney(prices)+'.'}
  if(style===3){answer=formatMoney(pay-prices);prompt='How much money is left after buying the '+item.toLowerCase()+' with '+formatMoney(pay)+'?';kind='Find the money left';hint='The money left is the change. Subtract the price from the amount paid.';explain='You have '+answer+' left after paying for the item.'}
  if(style===4){answer=formatMoney(prices*2);prompt='You buy two '+item.toLowerCase()+' items at '+formatMoney(prices)+' each. What is the total cost?';kind='Buy two items';hint='Add the same price twice, or double the price.';explain=formatMoney(prices)+' + '+formatMoney(prices)+' = '+answer+'.'}
  if(style===5){answer=available>=prices?'Yes':'No';prompt='You have '+formatMoney(available)+'. Is that enough to buy the '+item.toLowerCase()+' for '+formatMoney(prices)+'?';kind='Check your money';hint='Compare the amount you have with the price.';explain=answer==='Yes'?'Yes. You have enough to pay for the item.':'No. You do not have enough money to pay for the item.'}
  wrong=style===5?['Yes','No','Not sure','Only if the price changes'].filter(x=>x!==answer):[formatMoney(Math.max(0,prices-5)),formatMoney(prices+5),formatMoney(prices+10)]
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model,coins:[],notes:[],item,amount,secondaryAmount}
 }
 return {kind,prompt,answer,options:options(answer,[]),hint,explain,model,coins:[],notes:[]}
}
const copy:Record<Grade,Record<MoneyUnit,{title:string;story:string;explain:string;example:string}>>={
 Kindergarten:{
  meet:{title:'Meet the Canadian coins.',story:'The explorers visit a coin museum. They look closely at each coin and learn its name and value.',explain:'Canada has five common circulation coins: nickel (5¢), dime (10¢), quarter (25¢), loonie ($1) and toonie ($2). Look at the pictures and say the coin name and value.',example:'A nickel is 5 cents. A dime is 10 cents. A quarter is 25 cents.'},
  compare:{title:'A bigger coin does not always mean more money.',story:'The explorers compare coins. They check the number of cents instead of guessing by the size of the coin.',explain:'The value tells us how much money a coin is worth. A dime is worth more than a nickel. A loonie is worth more than a quarter. Four quarters make one dollar.',example:'A dime is 10¢. Two nickels are also 10¢.'},
  count:{title:'Count the coins in a collection.',story:'The explorers count coins for a small purchase. They add the values and keep track of each coin.',explain:'To count money, say the value of each coin and add them together. Start with the coin worth the most if that makes the counting easier.',example:'A quarter and a dime make 35 cents.'},
  combine:{title:'Different coins can make the same amount.',story:'The explorers make one amount in more than one way. They check the value, not the number of coins.',explain:'You can make the same amount with different coin combinations. Two nickels are worth the same as one dime. Five nickels are worth the same as one quarter.',example:'Two nickels make 10¢, just like one dime.'},
  shop:{title:'Choose coins to pay for a small item.',story:'The explorers open a little shop. They look at the price and choose coins that make the exact amount.',explain:'A price tells us how much an item costs. Choose coins that add up to the price. Count the total before you pay.',example:'If a snack costs 25 cents, one quarter is enough to pay.'}
 },
 'Grade 1':{
  meet:{title:'Recognize coins and common banknotes.',story:'The explorers visit a money gallery. They compare coin designs and look at the printed values on banknotes.',explain:'Canadian coins have values from 5 cents to $2. Banknotes have larger values. Read the number on a note and connect it to its dollar value.',example:'A loonie is $1. A toonie is $2. A five-dollar banknote is worth more than both.'},
  compare:{title:'Order money by value.',story:'The explorers compare coins and banknotes to decide which is worth more and how much more it is.',explain:'Compare money by its value. Convert dollars to cents when needed: $1 is 100 cents. You can also find equal combinations, such as four quarters making one dollar.',example:'$2 is greater than $1.25. The difference is 75 cents.'},
  count:{title:'Count mixed coin collections.',story:'The explorers count coins for a class activity. They group dollars first, then add the cents.',explain:'Count the dollar coins, then count the cents. Keep the units clear. One hundred cents makes one dollar.',example:'One loonie, one quarter and one dime make $1.35.'},
  combine:{title:'Make an amount in more than one way.',story:'The explorers make the same price using different coins. They check each combination by adding the values.',explain:'Different groups of coins can have the same total. Use coin values to check the amount rather than counting only the number of coins.',example:'Four quarters make $1. Five toonies and one loonie make $11.'},
  shop:{title:'Pay for items and work out simple change.',story:'The explorers shop for supplies. They read the price, choose enough money and find the change.',explain:'Change is the money returned when you pay more than the price. Subtract the price from the amount you paid. Estimate first to check that the answer makes sense.',example:'An item costs $2.50. If you pay $5, your change is $2.50.'}
 },
 'Grade 2':{
  meet:{title:'Recognize coins and banknotes up to $100.',story:'The explorers examine Canadian coins and banknotes. They identify the value and compare the printed features.',explain:'Canadian circulation coins include 5¢, 10¢, 25¢, $1 and $2. Current banknotes include $5, $10, $20, $50 and $100. One hundred cents makes one dollar.',example:'A $20 banknote is worth ten toonies.'},
  compare:{title:'Compare larger amounts of money.',story:'The explorers compare mixed collections of coins and notes. They organize the dollars and cents before comparing.',explain:'Compare amounts using the same unit. You can change dollars into cents or cents into dollars. Check the dollars first, then compare the cents if the dollars match.',example:'$12.50 is greater than $11.75. The difference is 75 cents.'},
  count:{title:'Count mixed dollars and cents.',story:'The explorers count money for a larger purchase. They add the notes, dollar coins and cents to find the total.',explain:'Count banknotes and dollar coins first, then add the cents. Regroup 100 cents as one dollar when it helps. Keep the decimal point in the correct place.',example:'A $5 note, a toonie, a loonie and 75 cents make $8.75.'},
  combine:{title:'Create equal amounts in different ways.',story:'The explorers exchange notes and coins while keeping the total value the same.',explain:'You can exchange one larger amount for smaller amounts with the same total value. Check the value of every coin or note before deciding whether the exchange is fair.',example:'A $10 note has the same value as five toonies or ten loonies.'},
  shop:{title:'Calculate totals and change.',story:'The explorers plan a small shopping trip. They add prices, choose a payment amount and calculate the change.',explain:'Add item prices to find the total. Subtract the total from the amount paid to find the change. Check your answer by adding the change back to the total cost.',example:'Two items cost $4.25 and $3.50. The total is $7.75. Paying $10 gives $2.25 change.'}
 }
}
type Props={grade:Grade;initialUnit?:MoneyUnit;onSkillAttempt:(key:string,correct:boolean)=>void;onComplete:()=>void;onBack:()=>void}
export function CanadianMoneyWorld({grade,initialUnit='meet',onSkillAttempt,onComplete,onBack}:Props){
 const [unit,setUnit]=useState<MoneyUnit>(initialUnit),[index,setIndex]=useState(0),[answer,setAnswer]=useState<string|null>(null),[hint,setHint]=useState(false),[sessionSize,setSessionSize]=useState(60),[completed,setCompleted]=useState(false),[selectedCoin,setSelectedCoin]=useState('Nickel')
 const lesson=copy[grade][unit]
 const bank=useMemo(()=>Array.from({length:60},(_,i)=>makeQuestion(grade,unit,i)),[grade,unit])
 const current=bank[index],correct=answer===current.answer,skillKey='money-'+grade+'-'+unit
 const pool=coins
 function reset(next:MoneyUnit){setUnit(next);setIndex(0);setAnswer(null);setHint(false);setCompleted(false)}
 function choose(option:string){if(answer!==null)return;setAnswer(option);onSkillAttempt(skillKey,option===current.answer)}
 function next(){if(index+1>=sessionSize){setCompleted(true);onComplete();return}setIndex(x=>x+1);setAnswer(null);setHint(false)}
 return <section className="lesson-page money-world">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">CANADIAN MONEY · {grade.toUpperCase()}</span><h1>Money explorers!</h1><p>Recognize Canadian money, compare values and make smart choices at the shop.</p></div>
  <div className="module-hero money-world-hero"><img src={image} alt="The Number Explorers companions learn about Canadian money"/><div><strong>Let's explore money together.</strong><span>{lesson.story}</span></div></div>
  <div className="money-unit-tabs">{unitOrder.map((key,i)=><button type="button" key={key} className={unit===key?'active':''} aria-pressed={unit===key} onClick={()=>reset(key)}><span>{i+1}</span>{units[key].name}</button>)}</div>
  <section className="money-teaching"><div><span className="visual-label">WHAT YOU WILL DISCOVER</span><h2>{lesson.title}</h2><p>{units[unit].focus}</p><p>{lesson.explain}</p></div><div className="money-example"><span className="visual-label">TRY THIS EXAMPLE</span><p>{lesson.example}</p><strong>{grade==='Kindergarten'?'Name each coin and count':grade==='Grade 1'?'Compare values and make totals':'Count, exchange and calculate change'}</strong></div></section>
  {unit==='meet'&&<section className="money-gallery-panel"><span className="visual-label">EXPLORE CANADIAN COINS</span><div className="money-world-coin-gallery">{pool.map(coin=><button type="button" key={coin.name} className={selectedCoin===coin.name?'selected':''} aria-pressed={selectedCoin===coin.name} onClick={()=>setSelectedCoin(coin.name)}><img src={coin.image} alt={coin.name+' Canadian coin'}/><strong>{coin.name}</strong><small>{coin.display}</small></button>)}</div><div className="money-selected-detail"><strong>{pool.find(c=>c.name===selectedCoin)?.name||pool[0].name}</strong><span>{pool.find(c=>c.name===selectedCoin)?.detail||pool[0].detail}</span></div>{grade!=='Kindergarten'&&<div className="money-world-note-gallery">{(grade==='Grade 1'?notes.slice(0,2):notes).map(note=><div key={note.value}><img src={note.image} alt={note.name}/><strong>{note.display}</strong></div>)}</div>}</section>}
  <div className="number-session-picker money-session"><span>Choose a practice length</span><div>{[10,30,60].map(size=><button type="button" key={size} className={sessionSize===size?'active':''} onClick={()=>{setSessionSize(size);setIndex(0);setAnswer(null);setCompleted(false)}}>{size} challenges</button>)}</div></div>
  <div className="practice-round-track"><i style={{width:((index+(completed?1:0))/sessionSize*100)+'%'}}/></div>
  {completed?<section className="money-complete"><span className="visual-label">LEARNING STEP COMPLETE</span><h2>You understand money values.</h2><p>You completed {sessionSize} challenges in {units[unit].name.toLowerCase()}. Choose another learning step or come back later to practise again.</p><button type="button" className="primary-button" onClick={()=>reset(unit)}>Practise this step again</button></section>:<section className="practice-card money-practice">
   <div className="practice-card-top"><span>{current.kind}</span><strong>Challenge {index+1} of {sessionSize}</strong></div>
   <h2>{current.prompt}</h2>
   {current.model==='coin'&&<div className="money-question-coins">{current.coins.map((coin,i)=><div key={i}><img src={coin.image} alt={coin.name+' coin'}/><strong>{coin.name}</strong><span>{coin.display}</span></div>)}</div>}
   {current.model==='notes'&&<div className="money-question-notes">{current.notes.map((note,i)=><div key={i}><img src={note.image} alt={note.name}/><strong>{note.display}</strong></div>)}</div>}
   {(current.model==='compare'||current.model==='count'||current.model==='combine')&&<div className="money-question-coins">{current.coins.map((coin,i)=><div key={i}><img src={coin.image} alt={coin.name+' coin'}/><strong>{coin.name}</strong><span>{coin.display}</span></div>)}{current.notes.map((note,i)=><div key={'note-'+i}><img src={note.image} alt={note.name}/><strong>{note.display}</strong></div>)}</div>}
   {current.model==='shop'&&<div className="money-shop-item"><strong>{current.item}</strong><span>{formatMoney(current.amount||0)}</span>{current.secondaryAmount&&<small>Amount paid: {formatMoney(current.secondaryAmount)}</small>}</div>}
   <div className="money-options">{current.options.map(option=><button type="button" key={option} disabled={answer!==null} className={answer===option?(correct?'correct':'incorrect'):''} onClick={()=>choose(option)}>{option}</button>)}</div>
   <div className="practice-actions"><button type="button" className="hint-button" onClick={()=>setHint(x=>!x)}>{hint?'Hide hint':'Show a hint'}</button></div>
   {hint&&<p className="practice-hint" role="status">{current.hint}</p>}
   {answer!==null&&<div className={correct?'practice-feedback correct':'practice-feedback'} role="status"><strong>{correct?'That is right.':'Good try. Let’s check the money values.'}</strong><p>{current.explain}</p><button type="button" className="primary-button" onClick={next}>{index+1>=sessionSize?'Finish learning step':'Next challenge'}</button></div>}
  </section>}
 </section>
}
)?Number(answer.slice(1))*100:NaN
 if(result.length<4&&Number.isFinite(moneyValue)){for(const delta of [5,-5,10,-10,25]){const value=Math.max(0,moneyValue+delta),candidate=formatMoney(value);if(!result.includes(candidate))result.push(candidate);if(result.length===4)break}}
 if(result.length<4&&/^\d+$/.test(answer)){const value=Number(answer);for(const delta of [1,-1,2,-2]){const candidate=String(Math.max(0,value+delta));if(!result.includes(candidate))result.push(candidate);if(result.length===4)break}}
 const fallback=[...coins.map(x=>x.name),...notes.map(x=>x.name),'Another possible answer','Not enough information']
 for(const candidate of fallback){if(result.length===4)break;if(!result.includes(candidate))result.push(candidate)}
 return result.slice(0,4)
}
function makeQuestion(grade:Grade,unit:MoneyUnit,index:number):MoneyQuestion{
 const round=Math.floor(index/6),style=index%6,level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 const coinPool=level===0?coins.slice(0,3):coins
 const notePool=level===1?notes.slice(0,2):notes
 let answer='',prompt='',kind='',hint='',explain='',model:MoneyQuestion['model']='coin',displayCoins:Coin[]=[],displayNotes:Note[]=[],item:string|undefined,amount:number|undefined,secondaryAmount:number|undefined,wrong:string[]=[]
 if(unit==='meet'){
  const coin=coinPool[round%coinPool.length],other=coinPool[(round+1)%coinPool.length]
  if(style===0){answer=coin.name;prompt='Which Canadian coin is worth '+coin.display+'?';kind='Recognize a coin';displayCoins=[coin];hint='Look at the coin design and remember its value.';explain='A '+coin.name.toLowerCase()+' is worth '+coin.display+'. '+coin.detail+'.'}
  if(style===1){answer=coin.display;prompt='How much is a '+coin.name.toLowerCase()+' worth?';kind='Remember the value';displayCoins=[coin];hint='Match the coin name to its value.';explain='A '+coin.name.toLowerCase()+' is worth '+coin.display+'.'}
  if(style===2){answer=other.name;prompt='Look at the coin. What is its name?';kind='Name the coin';displayCoins=[other];hint='Look for the familiar Canadian coin design.';explain='This is a '+other.name.toLowerCase()+', worth '+other.display+'.'}
  if(style===3){answer=coin.value>other.value?coin.name:other.name;prompt='Which coin is worth more: the '+coin.name.toLowerCase()+' or the '+other.name.toLowerCase()+'?';kind='Compare two coins';model='compare';displayCoins=[coin,other];hint='Compare the values, not the size or colour of the coins.';explain=answer+' is worth more: '+formatMoney(Math.max(coin.value,other.value))+' compared with '+formatMoney(Math.min(coin.value,other.value))+'.'}
  if(style===4){answer='Loonie';prompt='Which Canadian coin is worth 100 cents?';kind='Find one dollar';displayCoins=[coins[3],coins[2]];hint='One dollar is the same as 100 cents.';explain='A loonie is worth $1, which is 100 cents.'}
  if(style===5&&level===0){answer='Toonie';prompt='Which coin is worth two dollars?';kind='Recognize the two-dollar coin';displayCoins=[coins[4]];hint='Look for the two-tone coin with the polar bear.';explain='A toonie is worth $2, or 200 cents.'}
  if(style===5&&level>0){const note=notePool[round%notePool.length];answer=note.name;prompt='Which Canadian banknote is worth '+note.display+'?';kind='Recognize a banknote';model='notes';displayNotes=[note];hint='Read the value printed on the banknote.';explain='This is the '+note.name+'. It is worth '+note.display+'.'}
  if(wrong.length===0)wrong=unit==='meet'&&style===1?[formatMoney(coin.value+5),formatMoney(Math.max(5,coin.value-5)),formatMoney(coin.value+10)]:style===4?['Nickel','Dime','Quarter'].filter(x=>x!==answer):style===5&&level===0?['Loonie','Quarter','Dime']:style===5?notePool.filter(x=>x.name!==answer).map(x=>x.name).concat(['A coin']):coinPool.filter(x=>x.name!==answer).slice(0,3).map(x=>x.name)
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model,coins:displayCoins,notes:displayNotes}
 }
 if(unit==='compare'){
  const pair=round%4===0?[coins[1],coins[0]]:round%4===1?[coins[2],coins[1]]:round%4===2?[coins[3],coins[2]]:[coins[4],coins[3]]
  const high=pair[0].value>pair[1].value?pair[0]:pair[1],low=high===pair[0]?pair[1]:pair[0]
  model='compare';displayCoins=pair
  if(style===0){answer=high.name;prompt='Which coin is worth more?';kind='Find the greater value';hint='Look at the printed value of each coin.';explain=high.name+' is worth '+high.display+'. '+low.name+' is worth '+low.display+'.'}
  if(style===1){answer=low.name;prompt='Which coin is worth less?';kind='Find the smaller value';hint='The smaller value means less money.';explain=low.name+' is worth less than '+high.name+'.'}
  if(style===2){answer=formatMoney(high.value-low.value);prompt='How much more is the '+high.name.toLowerCase()+' worth than the '+low.name.toLowerCase()+'?';kind='Find the difference';hint='Subtract the smaller value from the larger value.';explain=high.display+' − '+low.display+' = '+answer+'.'}
  if(style===3){const match=high.name==='Dime'?'2 nickels':high.name==='Quarter'?'5 nickels':high.name==='Loonie'?'4 quarters':'2 loonies';answer=match;prompt='Which coin combination has the same value as one '+high.name.toLowerCase()+'?';kind='Find an equal value';hint='Add the smaller coin values to make the larger coin value.';explain=match+' has the same value as one '+high.name.toLowerCase()+'.'}
  if(style===4){answer='Four quarters';prompt='What is another way to make one dollar?';kind='Make one dollar';hint='A quarter is worth 25 cents. Count four quarters.';explain='Four quarters make 100 cents, which is one dollar.';displayCoins=[coins[2],coins[2],coins[2],coins[2]]}
  if(style===5){answer='Two loonies';prompt='What is another way to make two dollars?';kind='Make two dollars';hint='A loonie is worth one dollar.';explain='Two loonies make $2, the same value as one toonie.';displayCoins=[coins[3],coins[3]]}
  wrong=style===0||style===1?coinPool.filter(x=>x.name!==answer).slice(0,3).map(x=>x.name):style===2?[formatMoney(high.value),formatMoney(low.value),formatMoney(high.value+low.value)]:style===3?['1 nickel','1 dime','1 quarter']:style===4?['2 quarters','2 dimes','1 toonie']:['1 loonie','4 dimes','1 quarter']
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model,coins:displayCoins,notes:[]}
 }
 if(unit==='count'){
  const set:Coin[]=level===0?[coins[round%3],coins[(round+1)%3]]:level===1?[coins[round%5],coins[(round+2)%5],coins[(round+3)%5]]:[coins[round%5],coins[(round+2)%5],coins[(round+4)%5]]
  const counts=level===0?[1+round%2,1]:level===1?[1+round%2,1,1]:[1,1+round%2,1]
  displayCoins=set.flatMap((coin,i)=>Array.from({length:counts[i]},()=>coin))
  if(level===2&&round%3===0){const note=notePool[round%notePool.length];displayNotes=[note]}
  const total=displayCoins.reduce((sum,x)=>sum+x.value,0)+displayNotes.reduce((sum,x)=>sum+x.value,0)
  const coinCount=displayCoins.length+displayNotes.length
  if(style===0){answer=formatMoney(total);prompt='What is the total value of the money shown?';kind='Count the money';hint='Add the value of each coin and banknote. Keep dollars and cents together.';explain='The money adds up to '+answer+'.'}
  if(style===1){answer=String(coinCount);prompt='How many coins and banknotes are shown?';kind='Count the pieces';hint='Count each coin and each banknote once.';explain='There are '+coinCount+' pieces of money altogether.'}
  if(style===2){const most=[...displayCoins,...displayNotes].sort((a,b)=>b.value-a.value)[0];answer=most.name;prompt='Which piece of money has the greatest value?';kind='Find the greatest value';hint='Compare the value of each coin and banknote.';explain=most.name+' has the greatest value in this collection.'}
  if(style===3){answer=formatMoney(100-total%100);if(total%100===0)answer='0¢';prompt='How much more is needed to reach the next whole dollar?';kind='Reach the next dollar';hint='A whole dollar is 100 cents. Find the difference between the cents and 100.';explain='The collection has '+formatMoney(total)+'. It needs '+answer+' to reach the next whole dollar.'}
  if(style===4){const removed=displayCoins[0];answer=formatMoney(total-removed.value);prompt='If you remove one '+removed.name.toLowerCase()+', how much money remains?';kind='Take away a coin';hint='Find the total, then subtract the value of the coin being removed.';explain=formatMoney(total)+' − '+removed.display+' = '+answer+'.'}
  if(style===5){answer=formatMoney(total);prompt='Which amount is the same as the value of all these coins and notes together?';kind='Check the total';hint='Add the values carefully. You can group the cents and dollars.';explain='The full collection is worth '+answer+'.'}
  wrong=[formatMoney(total+5),formatMoney(Math.max(0,total-5)),formatMoney(total+10)]
  if(style===1)wrong=[String(coinCount+1),String(Math.max(0,coinCount-1)),String(coinCount+2)]
  if(style===2)wrong=coinPool.filter(x=>x.name!==answer).slice(0,3).map(x=>x.name)
  if(style===4)wrong=[formatMoney(total),formatMoney(total+removed.value),formatMoney(Math.max(0,total-2*removed.value))]
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model:'count',coins:displayCoins,notes:displayNotes}
 }
 if(unit==='combine'){
  const sets=level===0?[
   {target:10,label:'2 nickels',coinNames:['Nickel','Nickel'],wrong:['1 nickel','1 quarter','1 dime']},
   {target:25,label:'5 nickels',coinNames:['Nickel','Nickel','Nickel','Nickel','Nickel'],wrong:['2 dimes','1 dime','2 quarters']},
   {target:30,label:'3 dimes',coinNames:['Dime','Dime','Dime'],wrong:['2 nickels','1 quarter','2 quarters']},
   {target:50,label:'2 quarters',coinNames:['Quarter','Quarter'],wrong:['1 dime','1 nickel','1 loonie']}
  ]:level===1?[
   {target:100,label:'4 quarters',coinNames:['Quarter','Quarter','Quarter','Quarter'],wrong:['2 quarters','2 dimes','1 toonie']},
   {target:200,label:'2 loonies',coinNames:['Loonie','Loonie'],wrong:['1 loonie','4 dimes','1 quarter']},
   {target:500,label:'2 toonies and 1 loonie',coinNames:['Toonie','Toonie','Loonie'],wrong:['1 toonie','4 loonies','1 quarter']},
   {target:250,label:'1 toonie and 2 quarters',coinNames:['Toonie','Quarter','Quarter'],wrong:['1 toonie','2 loonies','5 nickels']}
  ]:[
   {target:500,label:'5 loonies',coinNames:['Loonie','Loonie','Loonie','Loonie','Loonie'],wrong:['2 loonies','4 toonies','1 toonie']},
   {target:1000,label:'5 toonies',coinNames:['Toonie','Toonie','Toonie','Toonie','Toonie'],wrong:['2 toonies','4 loonies','1 toonie']},
   {target:1500,label:'1 ten-dollar note and 5 loonies',coinNames:['Loonie','Loonie','Loonie','Loonie','Loonie'],wrong:['5 loonies','1 five-dollar note','2 toonies']},
   {target:2000,label:'1 twenty-dollar note',coinNames:['Toonie','Toonie','Toonie','Toonie','Toonie'],wrong:['1 ten-dollar note','5 loonies','2 five-dollar notes']}
  ]
  const set=sets[round%sets.length]
  displayCoins=set.coinNames.map(name=>coins.find(x=>x.name===name)!)
  if(level===2&&set.target>=1000)displayNotes=[notes[1]]
  if(style===0){answer=set.label;prompt='Which combination makes '+formatMoney(set.target)+'?';kind='Make the same amount';hint='Add the value of each coin. The total should match the target amount.';explain=set.label+' makes '+formatMoney(set.target)+'.'}
  if(style===1){answer=formatMoney(set.target);prompt='What is the total value of '+set.label+'?';kind='Count a combination';hint='Add the value of every coin in the combination.';explain='The combination is worth '+formatMoney(set.target)+'.'}
  if(style===2){answer=set.wrong[0];prompt='Which of these amounts is NOT equal to '+formatMoney(set.target)+'?';kind='Spot the different value';hint='Check each combination by adding its coins.';explain=set.wrong[0]+' does not make '+formatMoney(set.target)+'.'}
  if(style===3){answer='Different coins can have the same total';prompt='Can two different coin combinations have the same value?';kind='Understand equal values';hint='Try making one amount in more than one way.';explain='Yes. For example, four quarters and one loonie both make $1.'}
  if(style===4){answer='Add the coin values';prompt='How can you check that a combination is correct?';kind='Check your combination';hint='Count the value of every coin, then compare the total with the target.';explain='Add all the coin values. If the total matches the target, the combination is correct.'}
  if(style===5){answer='The total value stays the same';prompt='If you exchange one coin for other coins with the same value, what happens to the total?';kind='Exchange money';hint='The number of coins may change, but equal value means the same amount of money.';explain='The total value stays the same when the exchange is equal.'}
  const wrong=style===0?set.wrong:style===1?[formatMoney(set.target+5),formatMoney(set.target-5),formatMoney(set.target+10)]:style===2?[set.label,'A different equal combination','A smaller amount']:style===3?['No, each coin has a fixed value','Only banknotes can be exchanged','The total always becomes larger']:style===4?['Guess the value','Choose the largest coin','Count the coins but ignore their values']:['The total becomes double','The total becomes smaller','The total disappears']
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model:'combine',coins:displayCoins,notes:displayNotes,amount:set.target}
 }
 if(unit==='shop'){
  const prices=level===0?5+round*5:level===1?50+round*25:200+round*150
  const pay=level===0?50:level===1?500:Math.ceil(prices/500)*500
  const items=['Apple','Cupcake','Storybook','Toy car','Puzzle','Juice','Pencil','Kite','Ball','Sticker pack']
  item=items[round%items.length];amount=prices;secondaryAmount=pay
  model='shop'
  if(style===0){answer=formatMoney(pay-prices);prompt='The '+item.toLowerCase()+' costs '+formatMoney(prices)+'. You pay '+formatMoney(pay)+'. How much change should you get?';kind='Work out the change';hint='Subtract the price from the amount paid.';explain=formatMoney(pay)+' − '+formatMoney(prices)+' = '+answer+' change.'}
  if(style===1){answer=formatMoney(pay);prompt='The '+item.toLowerCase()+' costs '+formatMoney(prices)+'. Which amount is enough to pay for it?';kind='Choose enough money';hint='Choose an amount that is the same as or greater than the price.';explain=formatMoney(pay)+' is enough to pay '+formatMoney(prices)+'.'}
  if(style===2){answer=formatMoney(prices);prompt='What is the price of the '+item.toLowerCase()+'?';kind='Read the price';hint='Look at the price label and keep dollars and cents together.';explain='The '+item.toLowerCase()+' costs '+formatMoney(prices)+'.'}
  if(style===3){answer=formatMoney(pay-prices);prompt='How much money is left after buying the '+item.toLowerCase()+' with '+formatMoney(pay)+'?';kind='Find the money left';hint='The money left is the change. Subtract the price from the amount paid.';explain='You have '+answer+' left after paying for the item.'}
  if(style===4){answer=formatMoney(prices*2);prompt='You buy two '+item.toLowerCase()+' items at '+formatMoney(prices)+' each. What is the total cost?';kind='Buy two items';hint='Add the same price twice, or double the price.';explain=formatMoney(prices)+' + '+formatMoney(prices)+' = '+answer+'.'}
  if(style===5){answer=pay>=prices?'Yes':'No';prompt='You have '+formatMoney(pay)+'. Is that enough to buy the '+item.toLowerCase()+' for '+formatMoney(prices)+'?';kind='Check your money';hint='Compare the amount you have with the price.';explain=answer==='Yes'?'Yes. You have enough to pay for the item.':'No. You do not have enough money to pay for the item.'}
  wrong=style===5?['Yes','No','Not sure'].filter(x=>x!==answer):[formatMoney(Math.max(0,prices-5)),formatMoney(prices+5),formatMoney(prices+10)]
  return {kind,prompt,answer,options:options(answer,wrong),hint,explain,model,coins:[],notes:[],item,amount,secondaryAmount}
 }
 return {kind,prompt,answer,options:options(answer,[]),hint,explain,model,coins:[],notes:[]}
}
const copy:Record<Grade,Record<MoneyUnit,{title:string;story:string;explain:string;example:string}>>={
 Kindergarten:{
  meet:{title:'Meet the Canadian coins.',story:'The explorers visit a coin museum. They look closely at each coin and learn its name and value.',explain:'Canada has five common circulation coins: nickel (5¢), dime (10¢), quarter (25¢), loonie ($1) and toonie ($2). Look at the pictures and say the coin name and value.',example:'A nickel is 5 cents. A dime is 10 cents. A quarter is 25 cents.'},
  compare:{title:'A bigger coin does not always mean more money.',story:'The explorers compare coins. They check the number of cents instead of guessing by the size of the coin.',explain:'The value tells us how much money a coin is worth. A dime is worth more than a nickel. A loonie is worth more than a quarter. Four quarters make one dollar.',example:'A dime is 10¢. Two nickels are also 10¢.'},
  count:{title:'Count the coins in a collection.',story:'The explorers count coins for a small purchase. They add the values and keep track of each coin.',explain:'To count money, say the value of each coin and add them together. Start with the coin worth the most if that makes the counting easier.',example:'A quarter and a dime make 35 cents.'},
  combine:{title:'Different coins can make the same amount.',story:'The explorers make one amount in more than one way. They check the value, not the number of coins.',explain:'You can make the same amount with different coin combinations. Two nickels are worth the same as one dime. Five nickels are worth the same as one quarter.',example:'Two nickels make 10¢, just like one dime.'},
  shop:{title:'Choose coins to pay for a small item.',story:'The explorers open a little shop. They look at the price and choose coins that make the exact amount.',explain:'A price tells us how much an item costs. Choose coins that add up to the price. Count the total before you pay.',example:'If a snack costs 25 cents, one quarter is enough to pay.'}
 },
 'Grade 1':{
  meet:{title:'Recognize coins and common banknotes.',story:'The explorers visit a money gallery. They compare coin designs and look at the printed values on banknotes.',explain:'Canadian coins have values from 5 cents to $2. Banknotes have larger values. Read the number on a note and connect it to its dollar value.',example:'A loonie is $1. A toonie is $2. A five-dollar banknote is worth more than both.'},
  compare:{title:'Order money by value.',story:'The explorers compare coins and banknotes to decide which is worth more and how much more it is.',explain:'Compare money by its value. Convert dollars to cents when needed: $1 is 100 cents. You can also find equal combinations, such as four quarters making one dollar.',example:'$2 is greater than $1.25. The difference is 75 cents.'},
  count:{title:'Count mixed coin collections.',story:'The explorers count coins for a class activity. They group dollars first, then add the cents.',explain:'Count the dollar coins, then count the cents. Keep the units clear. One hundred cents makes one dollar.',example:'One loonie, one quarter and one dime make $1.35.'},
  combine:{title:'Make an amount in more than one way.',story:'The explorers make the same price using different coins. They check each combination by adding the values.',explain:'Different groups of coins can have the same total. Use coin values to check the amount rather than counting only the number of coins.',example:'Four quarters make $1. Five toonies and one loonie make $11.'},
  shop:{title:'Pay for items and work out simple change.',story:'The explorers shop for supplies. They read the price, choose enough money and find the change.',explain:'Change is the money returned when you pay more than the price. Subtract the price from the amount you paid. Estimate first to check that the answer makes sense.',example:'An item costs $2.50. If you pay $5, your change is $2.50.'}
 },
 'Grade 2':{
  meet:{title:'Recognize coins and banknotes up to $100.',story:'The explorers examine Canadian coins and banknotes. They identify the value and compare the printed features.',explain:'Canadian circulation coins include 5¢, 10¢, 25¢, $1 and $2. Current banknotes include $5, $10, $20, $50 and $100. One hundred cents makes one dollar.',example:'A $20 banknote is worth ten toonies.'},
  compare:{title:'Compare larger amounts of money.',story:'The explorers compare mixed collections of coins and notes. They organize the dollars and cents before comparing.',explain:'Compare amounts using the same unit. You can change dollars into cents or cents into dollars. Check the dollars first, then compare the cents if the dollars match.',example:'$12.50 is greater than $11.75. The difference is 75 cents.'},
  count:{title:'Count mixed dollars and cents.',story:'The explorers count money for a larger purchase. They add the notes, dollar coins and cents to find the total.',explain:'Count banknotes and dollar coins first, then add the cents. Regroup 100 cents as one dollar when it helps. Keep the decimal point in the correct place.',example:'A $5 note, a toonie, a loonie and 75 cents make $8.75.'},
  combine:{title:'Create equal amounts in different ways.',story:'The explorers exchange notes and coins while keeping the total value the same.',explain:'You can exchange one larger amount for smaller amounts with the same total value. Check the value of every coin or note before deciding whether the exchange is fair.',example:'A $10 note has the same value as five toonies or ten loonies.'},
  shop:{title:'Calculate totals and change.',story:'The explorers plan a small shopping trip. They add prices, choose a payment amount and calculate the change.',explain:'Add item prices to find the total. Subtract the total from the amount paid to find the change. Check your answer by adding the change back to the total cost.',example:'Two items cost $4.25 and $3.50. The total is $7.75. Paying $10 gives $2.25 change.'}
 }
}
type Props={grade:Grade;initialUnit?:MoneyUnit;onSkillAttempt:(key:string,correct:boolean)=>void;onComplete:()=>void;onBack:()=>void}
export function CanadianMoneyWorld({grade,initialUnit='meet',onSkillAttempt,onComplete,onBack}:Props){
 const [unit,setUnit]=useState<MoneyUnit>(initialUnit),[index,setIndex]=useState(0),[answer,setAnswer]=useState<string|null>(null),[hint,setHint]=useState(false),[sessionSize,setSessionSize]=useState(60),[completed,setCompleted]=useState(false),[selectedCoin,setSelectedCoin]=useState('Nickel')
 const lesson=copy[grade][unit]
 const bank=useMemo(()=>Array.from({length:60},(_,i)=>makeQuestion(grade,unit,i)),[grade,unit])
 const current=bank[index],correct=answer===current.answer,skillKey='money-'+grade+'-'+unit
 const pool=grade==='Kindergarten'?coins.slice(0,3):coins
 function reset(next:MoneyUnit){setUnit(next);setIndex(0);setAnswer(null);setHint(false);setCompleted(false)}
 function choose(option:string){if(answer!==null)return;setAnswer(option);onSkillAttempt(skillKey,option===current.answer)}
 function next(){if(index+1>=sessionSize){setCompleted(true);onComplete();return}setIndex(x=>x+1);setAnswer(null);setHint(false)}
 return <section className="lesson-page money-world">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">CANADIAN MONEY · {grade.toUpperCase()}</span><h1>Money explorers!</h1><p>Recognize Canadian money, compare values and make smart choices at the shop.</p></div>
  <div className="module-hero money-world-hero"><img src={image} alt="The Number Explorers companions learn about Canadian money"/><div><strong>Let's explore money together.</strong><span>{lesson.story}</span></div></div>
  <div className="money-unit-tabs">{unitOrder.map((key,i)=><button type="button" key={key} className={unit===key?'active':''} aria-pressed={unit===key} onClick={()=>reset(key)}><span>{i+1}</span>{units[key].name}</button>)}</div>
  <section className="money-teaching"><div><span className="visual-label">WHAT YOU WILL DISCOVER</span><h2>{lesson.title}</h2><p>{units[unit].focus}</p><p>{lesson.explain}</p></div><div className="money-example"><span className="visual-label">TRY THIS EXAMPLE</span><p>{lesson.example}</p><strong>{grade==='Kindergarten'?'Name each coin and count':grade==='Grade 1'?'Compare values and make totals':'Count, exchange and calculate change'}</strong></div></section>
  {unit==='meet'&&<section className="money-gallery-panel"><span className="visual-label">EXPLORE CANADIAN COINS</span><div className="money-world-coin-gallery">{pool.map(coin=><button type="button" key={coin.name} className={selectedCoin===coin.name?'selected':''} aria-pressed={selectedCoin===coin.name} onClick={()=>setSelectedCoin(coin.name)}><img src={coin.image} alt={coin.name+' Canadian coin'}/><strong>{coin.name}</strong><small>{coin.display}</small></button>)}</div><div className="money-selected-detail"><strong>{pool.find(c=>c.name===selectedCoin)?.name||pool[0].name}</strong><span>{pool.find(c=>c.name===selectedCoin)?.detail||pool[0].detail}</span></div>{grade!=='Kindergarten'&&<div className="money-world-note-gallery">{(grade==='Grade 1'?notes.slice(0,2):notes).map(note=><div key={note.value}><img src={note.image} alt={note.name}/><strong>{note.display}</strong></div>)}</div>}</section>}
  <div className="number-session-picker money-session"><span>Choose a practice length</span><div>{[10,30,60].map(size=><button type="button" key={size} className={sessionSize===size?'active':''} onClick={()=>{setSessionSize(size);setIndex(0);setAnswer(null);setCompleted(false)}}>{size} challenges</button>)}</div></div>
  <div className="practice-round-track"><i style={{width:((index+(completed?1:0))/sessionSize*100)+'%'}}/></div>
  {completed?<section className="money-complete"><span className="visual-label">LEARNING STEP COMPLETE</span><h2>You understand money values.</h2><p>You completed {sessionSize} challenges in {units[unit].name.toLowerCase()}. Choose another learning step or come back later to practise again.</p><button type="button" className="primary-button" onClick={()=>reset(unit)}>Practise this step again</button></section>:<section className="practice-card money-practice">
   <div className="practice-card-top"><span>{current.kind}</span><strong>Challenge {index+1} of {sessionSize}</strong></div>
   <h2>{current.prompt}</h2>
   {current.model==='coin'&&<div className="money-question-coins">{current.coins.map((coin,i)=><div key={i}><img src={coin.image} alt={coin.name+' coin'}/><strong>{coin.name}</strong><span>{coin.display}</span></div>)}</div>}
   {current.model==='notes'&&<div className="money-question-notes">{current.notes.map((note,i)=><div key={i}><img src={note.image} alt={note.name}/><strong>{note.display}</strong></div>)}</div>}
   {(current.model==='compare'||current.model==='count'||current.model==='combine')&&<div className="money-question-coins">{current.coins.map((coin,i)=><div key={i}><img src={coin.image} alt={coin.name+' coin'}/><strong>{coin.name}</strong><span>{coin.display}</span></div>)}{current.notes.map((note,i)=><div key={'note-'+i}><img src={note.image} alt={note.name}/><strong>{note.display}</strong></div>)}</div>}
   {current.model==='shop'&&<div className="money-shop-item"><strong>{current.item}</strong><span>{formatMoney(current.amount||0)}</span>{current.secondaryAmount&&<small>Amount paid: {formatMoney(current.secondaryAmount)}</small>}</div>}
   <div className="money-options">{current.options.map(option=><button type="button" key={option} disabled={answer!==null} className={answer===option?(correct?'correct':'incorrect'):''} onClick={()=>choose(option)}>{option}</button>)}</div>
   <div className="practice-actions"><button type="button" className="hint-button" onClick={()=>setHint(x=>!x)}>{hint?'Hide hint':'Show a hint'}</button></div>
   {hint&&<p className="practice-hint" role="status">{current.hint}</p>}
   {answer!==null&&<div className={correct?'practice-feedback correct':'practice-feedback'} role="status"><strong>{correct?'That is right.':'Good try. Let’s check the money values.'}</strong><p>{current.explain}</p><button type="button" className="primary-button" onClick={next}>{index+1>=sessionSize?'Finish learning step':'Next challenge'}</button></div>}
  </section>}
 </section>
}
