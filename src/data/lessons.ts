// Structured curriculum content for Number Explorers.
// Keep lesson copy and grade-specific examples here, separate from React presentation.

export type Grade='Kindergarten'|'Grade 1'|'Grade 2'
export type Unit='count'|'represent'|'compare'|'compose'
export type AdditionUnit='join'|'bonds'|'countOn'|'placeValue'
export type SubUnit='takeAway'|'missing'|'compare'|'bridge'

export const names:Record<Unit,string>={count:'Counting & quantity',represent:'Numbers in different ways',compare:'Compare & order',compose:'Build & break apart'}
export const data:Record<Grade,Record<Unit,{title:string;goal:string;explain:string;example:string}>>={
Kindergarten:{
count:{title:'Every object counts.',goal:'Match one number word to one object. Understand that the last number tells how many.',explain:'Say one number for each object. Point to or move each object once so none are missed or counted twice. The last number you say tells the total amount. This is called cardinality.',example:'Count five shells: one, two, three, four, five. The word five tells us the whole group has five shells.'},
represent:{title:'A number has many faces.',goal:'Connect a group of objects, a spoken number and a written numeral.',explain:'A numeral is the written symbol for a number. The numeral 6, the word “six”, and a group of six objects all describe the same amount. Show a number with counters, fingers, dots, drawings or a numeral card.',example:'Six can be shown as 6 counters, 3 and 3, 5 and 1, or the written numeral 6. The objects may look different, but the amount stays six.'},
compare:{title:'Which group has more?',goal:'Compare groups using more, fewer and the same number; order familiar numbers.',explain:'Match one object from the first group with one from the second. If one group still has objects left, that group has more. If none are left unmatched, the groups have the same number.',example:'A group of 7 shells has more than a group of 5. Two shells would be left unmatched when we pair them.'},
compose:{title:'Numbers can be made in different ways.',goal:'Make and break apart small numbers and begin noticing groups of ten.',explain:'A number can be split into smaller parts. Five can be 2 and 3, or 4 and 1. Put the parts together and you still have five. These number pairs help us understand how numbers are built.',example:'Show 5 counters. Move 2 to one side and leave 3 on the other. The whole group is still 5: 2 and 3 make 5.'}},
'Grade 1':{
count:{title:'Count from anywhere.',goal:'Count forwards and backwards from different starting points and keep track of quantities.',explain:'Counting does not always have to begin at one. If you know there are 24 objects, start at 24 and count on. Organize a collection into rows or groups so none are missed or counted twice.',example:'Start at 38 and count on: 39, 40, 41, 42. The count moves forward one at a time, even when we cross a new ten.'},
represent:{title:'Hundreds, tens and ones.',goal:'Read, write and represent numbers up to 1,000; connect digits to hundreds, tens and ones.',explain:'Ten ones make one ten. Ten tens make one hundred. In a three-digit number, the first digit tells the hundreds, the next tells the tens, and the last tells the ones. Each position has a different value.',example:'In 243, the 2 means 2 hundreds (200), the 4 means 4 tens (40), and the 3 means 3 ones. Together they make 243.'},
compare:{title:'Numbers have an order.',goal:'Compare and order numbers up to 1,000 and explain which place helps you decide.',explain:'Compare the hundreds first. If they are equal, compare the tens. If those are equal too, compare the ones. The first place that is different tells which number is greater.',example:'362 is greater than 326. Both have 3 hundreds. Compare the tens: 6 tens is more than 2 tens, so 362 is greater.'},
compose:{title:'Build a number in parts.',goal:'Compose and decompose numbers in more than one way using hundreds, tens and ones.',explain:'Numbers can be split into hundreds, tens and ones. They can also be regrouped while keeping the same total. One hundred can be exchanged for ten tens. The amount does not change.',example:'142 is 1 hundred, 4 tens and 2 ones. It can also be 14 tens and 2 ones. Both descriptions have the same value.'}},
'Grade 2':{
count:{title:'Count, group and estimate.',goal:'Count from varied starting points, use skip-counting patterns and estimate quantities.',explain:'Grouping makes large collections easier to count. Make groups of ten, or use groups of two, five or ten when a pattern helps. An estimate is a thoughtful close guess. Check it by counting or using a known group as a benchmark.',example:'If you see about 4 full groups of ten and 3 extra objects, you can estimate about 43. Grouping helps you keep track and check your count.'},
represent:{title:'Every digit has a place value.',goal:'Read and represent numbers to 1,000 and explain the value of each digit.',explain:'The value of a digit depends on its position. The places are hundreds, tens and ones. A place-value chart helps keep each digit in the correct column. Expanded form shows the value of each place separately.',example:'In 507, the 5 represents 500, the 0 represents no tens, and the 7 represents 7 ones. Expanded form is 500 + 0 + 7.'},
compare:{title:'Compare using place value.',goal:'Compare and order three-digit numbers and explain the comparison using hundreds, tens and ones.',explain:'Look at the hundreds first, then the tens, then the ones. Do not compare digits as if they have the same value in every position. A 4 in the hundreds place means 400, while a 4 in the ones place means only 4.',example:'482 is greater than 428. The hundreds are equal. At the tens place, 8 tens is greater than 2 tens, so 482 is greater.'},
compose:{title:'The same number, different builds.',goal:'Compose and decompose three-digit numbers in standard and non-standard ways.',explain:'You can exchange one hundred for ten tens, or one ten for ten ones. This lets you describe the same amount in different ways. The total value stays the same because each exchange keeps the amount equal.',example:'326 is 3 hundreds, 2 tens and 6 ones. It is also 2 hundreds, 12 tens and 6 ones. Both builds equal 326.'}}
}
export const pairs:Record<Grade,[number,number]>={Kindergarten:[7,5],'Grade 1':[362,326],'Grade 2':[482,428]}
export const build:Record<Grade,{n:number;parts:number[]}>={Kindergarten:{n:5,parts:[2,3]},'Grade 1':{n:142,parts:[100,40,2]},'Grade 2':{n:326,parts:[300,20,6]}}
export const counts:Record<Grade,number>={Kindergarten:8,'Grade 1':14,'Grade 2':17}
export const courseList=[
['Number Sense & Counting','Understand quantities, read and build numbers, compare groups and discover place value.','Numbers',true,4],
['Addition Island','Put groups together, count on and discover number bonds.','Operations',true,1],
['Subtraction Valley','Take away, compare groups and find missing parts.','Operations',false,7],
['Multiplication Forest','Explore equal groups, rows and repeated addition.','Operations',false,4],
['Division Kingdom','Share fairly and make groups that belong together.','Operations',false,4],
['Patterns & Relationships','Find rules, continue patterns and predict what comes next.','Thinking',false,5],
['Shapes & Space','Explore 2D and 3D shapes and find them in everyday objects.','Geometry',false,6],
['Odd & Even Numbers','Make pairs and discover when one object is left over.','Number sense',false,1],
['Canadian Money','Recognize Canadian coins and banknotes and compare their values.','Everyday maths',false,4],
['Measurement','Compare, estimate and measure the world around you.','Everyday maths',false,5],
['Data Detectives','Sort information, build picture graphs and ask questions.','Everyday maths',false,5],
['Everyday Math World','Use maths in shops, kitchens, playgrounds and adventures.','Missions',false,6]
] as const


export const additionUnits:Record<AdditionUnit,{name:string;focus:string}>={join:{name:'Join groups',focus:'Understand addition as putting groups together.'},bonds:{name:'Number bonds',focus:'See how numbers can be split and recombined.'},countOn:{name:'Count on',focus:'Start with the larger number and count forward.'},placeValue:{name:'Tens & ones',focus:'Add tens and ones using place-value thinking.'}}
export const additionTasks:Record<Grade,Record<AdditionUnit,{a:number;b:number;prompt:string;strategy:string;explain:string}>>={
 Kindergarten:{
 join:{a:3,b:2,prompt:'The explorers find 3 shells, then 2 more. How many shells altogether?',strategy:'Put the two groups together. Count every shell once.',explain:'The first group has 3. The second group has 2. When we join them, the whole group has 5.'},
 bonds:{a:4,b:3,prompt:'There are 4 blue stars and 3 yellow stars. How many stars are there altogether?',strategy:'A whole can be split into two parts. Move counters between the two parts without changing the total.',explain:'Seven can be split into 4 and 3. The parts fit together to make the whole: 4 + 3 = 7.'},
 countOn:{a:5,b:2,prompt:'You have 5 shells and find 2 more. How many do you have now?',strategy:'Keep 5 in your head. Show 2 fingers and count forward: 6, 7.',explain:'Counting on saves us from starting at one again. Begin at 5, then say two more numbers.'},
 placeValue:{a:6,b:0,prompt:'You have 6 shells and find zero more. How many shells do you have?',strategy:'Adding zero means the group does not change. Look at the starting group and the extra group.',explain:'Zero means no extra objects are added. The total stays 6.'}},
 'Grade 1':{
 join:{a:8,b:5,prompt:'The explorers collect 8 shells and then 5 more. How many altogether?',strategy:'Show 8 counters, then add 5. You can make a group of ten to help count.',explain:'Eight and five make thirteen. We can move 2 from the group of 5 to make 10 with 8, then add the remaining 3.'},
 bonds:{a:9,b:5,prompt:'Nine and five are two parts. How many do they make altogether?',strategy:'Think of 9 as one away from 10. Make ten first, then count the rest.',explain:'Nine and one make ten. Three more make thirteen, and one more makes fourteen. So the missing part is 5.'},
 countOn:{a:27,b:8,prompt:'The team has 27 shells and finds 8 more. How many now?',strategy:'Start at 27. Count on 8: 28, 29, 30, 31, 32, 33, 34, 35.',explain:'Counting on from 27 by eight steps reaches 35. Crossing 30 is easier when we keep the count moving.'},
 placeValue:{a:30,b:20,prompt:'Add 3 tens and 2 tens. How many is that?',strategy:'Three tens plus two tens makes five tens. The ones place stays zero.',explain:'30 is three groups of ten. 20 is two groups of ten. Together, five groups of ten make 50.'}},
 'Grade 2':{
 join:{a:28,b:7,prompt:'The explorers have 28 shells and find 7 more. How many altogether?',strategy:'Make the next ten. 28 needs 2 to reach 30, so split 7 into 2 and 5.',explain:'28 + 7 becomes 28 + 2 + 5. That is 30 + 5, which equals 35.'},
 bonds:{a:46,b:27,prompt:'Add 46 and 27. Can you make a new ten?',strategy:'Split 27 into 20 and 7. Add 20 to 46 to get 66, then add 7 to reach 73.',explain:'46 + 20 = 66. Then 66 + 7 = 73. We can also combine 6 ones and 7 ones to make 13 ones, or one ten and 3 ones.'},
 countOn:{a:38,b:9,prompt:'Start at 38 and count on 9. Where do you land?',strategy:'Count on 2 to reach 40. There are 7 more to count, so reach 47.',explain:'38 + 9 = 38 + 2 + 7 = 40 + 7 = 47.'},
 placeValue:{a:34,b:25,prompt:'Add 34 and 25 by combining tens and ones.',strategy:'Add tens: 30 + 20 = 50. Add ones: 4 + 5 = 9. Put the parts together.',explain:'Five tens and nine ones make 59. The model and the equation show the same total.'}}
}

export const subtractionUnits:Record<SubUnit,{name:string;focus:string}>={takeAway:{name:'Take away',focus:'Subtraction means removing some and finding what remains.'},missing:{name:'Find the missing part',focus:'Find the part that is missing when you know the whole and one part.'},compare:{name:'Compare amounts',focus:'Subtraction can tell us how many more or fewer.'},bridge:{name:'Make a ten',focus:'Use tens and ones to subtract across a ten.'}}
export const subtractionTasks:Record<Grade,Record<SubUnit,{a:number;b:number;prompt:string;strategy:string;explain:string}>>={
 Kindergarten:{
 takeAway:{a:5,b:2,prompt:'You have 5 shells. Two roll back into the sea. How many are left?',strategy:'Start with 5 shells. Take 2 away, one at a time. Count what remains.',explain:'Five take away two leaves three. Subtraction tells us how many are left.'},
 missing:{a:5,b:3,prompt:'There are 5 shells. Three are blue. How many are yellow?',strategy:'Show all 5 shells. Cover the 3 blue shells and count the ones you cannot see.',explain:'The whole group has 5. Three are blue, so 2 are yellow. 3 and 2 make 5.'},
 compare:{a:6,b:4,prompt:'One explorer finds 6 shells. Another finds 4. How many more does the first explorer find?',strategy:'Match one shell from each group. Count the shells left unmatched.',explain:'Four pairs match. Two shells are left in the group of 6, so the difference is 2.'},
 bridge:{a:7,b:1,prompt:'You have 7 shells and give 1 away. How many stay with you?',strategy:'Take one away from 7. The next number back is 6.',explain:'Seven take away one is six. Moving back one step gives the answer.'}},
 'Grade 1':{
 takeAway:{a:13,b:5,prompt:'The team has 13 map tokens and uses 5. How many tokens remain?',strategy:'Break 13 into 10 and 3. Take away 3 to reach 10, then take away 2 more.',explain:'13 − 5 = 13 − 3 − 2. That is 10 − 2, which equals 8.'},
 missing:{a:14,b:9,prompt:'There are 14 flags. Nine are red. How many are blue?',strategy:'Think about how far 9 is from 14. Count up: 10, 11, 12, 13, 14.',explain:'Nine plus five makes fourteen, so the missing part is five.'},
 compare:{a:16,b:9,prompt:'One team collects 16 stars. Another collects 9. How many more stars does the first team have?',strategy:'Match 9 stars in each group. Count the extra stars in the group of 16.',explain:'Nine matched with nine leaves seven extra stars. The difference is seven.'},
 bridge:{a:32,b:7,prompt:'Start at 32 and move back 7. Where do you land?',strategy:'Move back 2 to reach 30. Then move back 5 more to reach 25.',explain:'32 − 7 = 32 − 2 − 5 = 30 − 5 = 25.'}},
 'Grade 2':{
 takeAway:{a:52,b:27,prompt:'The explorers collect 52 energy crystals and use 27. How many remain?',strategy:'Subtract 20 first: 52 − 20 = 32. Then subtract 7: 32 − 7 = 25.',explain:'Break 27 into 20 and 7. Subtracting in parts gives 52 − 20 − 7 = 25.'},
 missing:{a:63,b:38,prompt:'The team needs 63 supplies. They already have 38. How many more are needed?',strategy:'Count up from 38 to 63. Go to 40, then 60, then 63.',explain:'38 to 40 is 2, 40 to 60 is 20, and 60 to 63 is 3. Together, 2 + 20 + 3 = 25.'},
 compare:{a:74,b:48,prompt:'The blue team has 74 points. The gold team has 48. How many more points does blue have?',strategy:'Subtract 40 to reach 34, then subtract 8 to reach 26.',explain:'74 − 48 = 74 − 40 − 8 = 34 − 8 = 26.'},
 bridge:{a:43,b:18,prompt:'Subtract 18 from 43 by crossing a ten.',strategy:'Subtract 10 to get 33. Then subtract 8: take 3 to reach 30 and 5 more to reach 25.',explain:'43 − 18 = 43 − 10 − 8 = 33 − 3 − 5 = 25.'}}
}
