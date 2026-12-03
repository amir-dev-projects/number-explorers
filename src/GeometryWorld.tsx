import {useMemo,useState} from 'react'
import {ReadAloudButton} from './components/ReadAloudButton'
import type {Grade} from './data/lessons'

type GeometryUnit='twoD'|'threeD'|'sort'|'compose'|'symmetry'|'maps'
type ShapeInfo={name:string;kind:'2D'|'3D';className:string;description:string;example:string;sides:number;corners:number;faces:number;edges:number;vertices:number;symmetry:number;rolls:boolean;stacks:boolean;level:number}
type GridModel={size:number;start:[number,number];end:[number,number]}
type GeometryQuestion={kind:string;prompt:string;answer:string;options:string[];hint:string;explain:string;model:'shape'|'sort'|'build'|'symmetry'|'map';shapeName?:string;items:string[];grid?:GridModel}
const unitOrder:GeometryUnit[]=['twoD','threeD','sort','compose','symmetry','maps']
const units:Record<GeometryUnit,{name:string;focus:string}>={
 twoD:{name:'2D shape explorers',focus:'Describe flat shapes using sides, corners and familiar attributes.'},
 threeD:{name:'3D object explorers',focus:'Explore solid objects, their faces, edges, vertices and everyday uses.'},
 sort:{name:'Sort & classify',focus:'Group shapes by their features and explain the sorting rule.'},
 compose:{name:'Build & decompose',focus:'Put smaller shapes together and break larger shapes into parts.'},
 symmetry:{name:'Symmetry & movement',focus:'Find mirror lines and explore flips, turns and slides.'},
 maps:{name:'Position & maps',focus:'Use direction words, follow routes and describe locations on a grid.'}
}
const shapes:ShapeInfo[]=[
 {name:'Circle',kind:'2D',className:'shape-circle',description:'A flat, round shape with no straight sides or corners.',example:'clock face, wheel or plate',sides:0,corners:0,faces:0,edges:0,vertices:0,symmetry:99,rolls:true,stacks:false,level:0},
 {name:'Triangle',kind:'2D',className:'shape-triangle',description:'A flat shape with 3 straight sides and 3 corners.',example:'roof, sign or slice of pizza',sides:3,corners:3,faces:0,edges:0,vertices:0,symmetry:3,rolls:false,stacks:false,level:0},
 {name:'Square',kind:'2D',className:'shape-square',description:'A flat shape with 4 equal sides and 4 corners.',example:'floor tile or sticky note',sides:4,corners:4,faces:0,edges:0,vertices:0,symmetry:4,rolls:false,stacks:false,level:0},
 {name:'Rectangle',kind:'2D',className:'shape-rectangle',description:'A flat shape with 4 sides. Opposite sides are equal.',example:'book, door or phone screen',sides:4,corners:4,faces:0,edges:0,vertices:0,symmetry:2,rolls:false,stacks:false,level:0},
 {name:'Oval',kind:'2D',className:'shape-oval',description:'A flat, stretched round shape with no corners.',example:'egg or oval mirror',sides:0,corners:0,faces:0,edges:0,vertices:0,symmetry:2,rolls:true,stacks:false,level:1},
 {name:'Pentagon',kind:'2D',className:'shape-pentagon',description:'A flat shape with 5 straight sides and 5 corners.',example:'five-sided badge or design',sides:5,corners:5,faces:0,edges:0,vertices:0,symmetry:5,rolls:false,stacks:false,level:1},
 {name:'Hexagon',kind:'2D',className:'shape-hexagon',description:'A flat shape with 6 straight sides and 6 corners.',example:'honeycomb cell',sides:6,corners:6,faces:0,edges:0,vertices:0,symmetry:6,rolls:false,stacks:false,level:1},
 {name:'Octagon',kind:'2D',className:'shape-octagon',description:'A flat shape with 8 straight sides and 8 corners.',example:'STOP sign',sides:8,corners:8,faces:0,edges:0,vertices:0,symmetry:8,rolls:false,stacks:false,level:2},
 {name:'Rhombus',kind:'2D',className:'shape-rhombus',description:'A flat shape with 4 equal sides. It can look like a diamond.',example:'diamond-shaped kite',sides:4,corners:4,faces:0,edges:0,vertices:0,symmetry:2,rolls:false,stacks:false,level:2},
 {name:'Trapezoid',kind:'2D',className:'shape-trapezoid',description:'A flat 4-sided shape with one pair of parallel sides.',example:'some tabletops or lampshades',sides:4,corners:4,faces:0,edges:0,vertices:0,symmetry:0,rolls:false,stacks:false,level:2},
 {name:'Cube',kind:'3D',className:'solid-cube',description:'A solid shape with 6 square faces.',example:'toy block or dice',sides:0,corners:0,faces:6,edges:12,vertices:8,symmetry:9,rolls:false,stacks:true,level:0},
 {name:'Sphere',kind:'3D',className:'solid-sphere',description:'A round solid shape with one curved surface and no flat faces or corners.',example:'ball, orange or globe',sides:0,corners:0,faces:0,edges:0,vertices:0,symmetry:99,rolls:true,stacks:false,level:0},
 {name:'Cylinder',kind:'3D',className:'solid-cylinder',description:'A solid shape with 2 flat circular faces and one curved surface.',example:'soup can or paper towel roll',sides:0,corners:0,faces:2,edges:2,vertices:0,symmetry:4,rolls:true,stacks:true,level:0},
 {name:'Cone',kind:'3D',className:'solid-cone',description:'A solid shape with one flat circular face, one curved surface and a point.',example:'party hat or traffic cone',sides:0,corners:0,faces:1,edges:1,vertices:1,symmetry:2,rolls:true,stacks:false,level:0},
 {name:'Rectangular prism',kind:'3D',className:'solid-prism',description:'A solid shape with 6 rectangular faces.',example:'cereal box or brick',sides:0,corners:0,faces:6,edges:12,vertices:8,symmetry:3,rolls:false,stacks:true,level:1},
 {name:'Triangular prism',kind:'3D',className:'solid-tri-prism',description:'A solid shape with 2 triangular faces and 3 rectangular faces.',example:'tent-shaped block',sides:0,corners:0,faces:5,edges:9,vertices:6,symmetry:2,rolls:false,stacks:true,level:1},
 {name:'Square pyramid',kind:'3D',className:'solid-pyramid',description:'A solid shape with a square base and 4 triangular faces.',example:'pyramid-shaped model',sides:0,corners:0,faces:5,edges:8,vertices:5,symmetry:4,rolls:false,stacks:false,level:2},
 {name:'Triangular pyramid',kind:'3D',className:'solid-tri-pyramid',description:'A solid shape made from 4 triangular faces.',example:'four-sided pyramid block',sides:0,corners:0,faces:4,edges:6,vertices:4,symmetry:3,rolls:false,stacks:false,level:2},
 {name:'Hemisphere',kind:'3D',className:'solid-hemisphere',description:'Half of a sphere, with one flat circular face and one curved surface.',example:'bowl or half-ball model',sides:0,corners:0,faces:1,edges:1,vertices:0,symmetry:1,rolls:true,stacks:true,level:2}
]
const image=import.meta.env.BASE_URL+'images/clock-tower/16-clock-master.webp'
function choices(answer:string,wrong:string[]):string[]{
 const result=[answer,...wrong.filter(x=>x!==answer)]
 for(let i=1;result.length<4;i++){const candidate=Number.isFinite(Number(answer))?String(Number(answer)+i):'Another possible answer '+i;if(!result.includes(candidate))result.push(candidate)}
 return result.slice(0,4)
}
function makeQuestion(grade:Grade,unit:GeometryUnit,index:number):GeometryQuestion{
 const round=Math.floor(index/6),style=index%6,level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 const twoD=shapes.filter(s=>s.kind==='2D'&&s.level<=level),threeD=shapes.filter(s=>s.kind==='3D'&&s.level<=level)
 let answer='',prompt='',kind='',hint='',explain='',model:GeometryQuestion['model']='shape',shapeName:string|undefined,grid:GridModel|undefined,wrong:string[]=[]
 if(unit==='twoD'||unit==='threeD'){
  const list=unit==='twoD'?twoD:threeD,target=list[(round*2+style)%list.length]
  shapeName=target.name
  if(style===0){answer=target.name;prompt='Which shape matches this clue? '+target.description;kind='Shape clue';hint='Look at the number of sides, corners or faces described.';explain=target.name+': '+target.description}
  if(style===1){answer=target.name;prompt='Which shape could you find in a '+target.example+'?';kind='Find shapes around you';hint='Think about the overall shape of the object, not its colour or size.';explain='A '+target.name.toLowerCase()+' can be seen in a '+target.example+'.'}
  if(style===2){const value=unit==='twoD'?target.sides:level===0?(target.rolls?'Rolls':'Does not roll'):target.faces;answer=String(value);prompt=unit==='twoD'?'How many straight sides does a '+target.name.toLowerCase()+' have?':level===0?'What can this object do?':'How many flat faces does a '+target.name.toLowerCase()+' have?';kind=unit==='twoD'?'Count the sides':'Explore solid features';hint=unit==='twoD'?'Trace around the outside and count each straight side once.':level===0?'Think about whether the surface is curved or flat.':'Count only the flat faces, not the curved surface.';explain=unit==='twoD'?target.name+' has '+value+' straight sides.':level===0?target.name+(target.rolls?' can roll.':' does not roll easily.') :target.name+' has '+value+' flat faces.';wrong=unit==='twoD'?[String(Math.max(0,target.sides-1)),String(target.sides+1),String(target.sides+2)]:level===0?['Rolls','Does not roll','Both']:[String(target.faces+1),String(Math.max(0,target.faces-1)),String(target.faces+2)]}
  if(style===3){const value=unit==='twoD'?target.corners:level===0?(target.stacks?'Stacks':'Does not stack'):target.edges;answer=String(value);prompt=unit==='twoD'?'How many corners does a '+target.name.toLowerCase()+' have?':level===0?'Can this object stack neatly on a flat face?':'How many edges does a '+target.name.toLowerCase()+' have?';kind=unit==='twoD'?'Count the corners':'Look at the solid';hint=unit==='twoD'?'A corner is where two straight sides meet.':level===0?'Look for a flat face that can rest on another object.':'An edge is where two faces meet.';explain=unit==='twoD'?target.name+' has '+value+' corners.':level===0?target.name+(target.stacks?' can rest on a flat face.':' does not have a flat face for stacking.') :target.name+' has '+value+' edges.';wrong=unit==='twoD'?[String(Math.max(0,target.corners-1)),String(target.corners+1),String(target.corners+2)]:level===0?['Stacks','Does not stack','Rolls only']:[String(target.edges+1),String(Math.max(0,target.edges-1)),String(target.edges+2)]}
  if(style===4&&unit==='threeD'&&level===2){answer=String(target.vertices);prompt='How many vertices does a '+target.name.toLowerCase()+' have?';kind='Count the vertices';hint='A vertex is a corner where edges meet.';explain=target.name+' has '+target.vertices+' vertices.';wrong=[String(target.vertices+1),String(Math.max(0,target.vertices-1)),String(target.vertices+2)]}
  else if(style===4){answer=target.name;prompt='The explorers are sorting objects by shape. Which one belongs in this group: '+(unit==='twoD'?'flat shapes':'solid objects')+'?';kind='Classify a shape';hint=unit==='twoD'?'A 2D shape is flat. It has length and width.':'A 3D object is solid. It has length, width and height.';explain=target.name+' is '+(unit==='twoD'?'a flat 2D shape.':'a solid 3D object.')}
  if(style===5){answer=target.name;prompt='Which shape should the explorers choose for this model? '+target.example+'.';kind='Choose a shape for a model';hint='Picture the object in your mind and compare its main shape.';explain=target.name+' is a useful shape to recognize in '+target.example+'.'}
  if(wrong.length===0)wrong=list.filter(x=>x.name!==target.name).slice(0,3).map(x=>x.name)
  if(style===2||style===3)wrong=wrong.length?wrong:list.filter(x=>x.name!==target.name).slice(0,3).map(x=>x.name)
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,model:'shape',shapeName,items:[]}
 }
 if(unit==='sort'){
  model='sort'
  const sets=[
   {items:['Circle','Triangle','Square'],rule:'These are flat 2D shapes',answer:'2D shapes',wrong:['3D solids','Measuring tools','Numbers']},
   {items:['Cube','Sphere','Cylinder'],rule:'These are solid 3D objects',answer:'3D solids',wrong:['Flat 2D shapes','Lines','Angles']},
   {items:['Triangle','Square','Pentagon'],rule:'These shapes have straight sides and corners',answer:'Shapes with straight sides',wrong:['Shapes with only curved edges','3D objects','Objects that all roll']},
   {items:['Sphere','Cylinder','Cone'],rule:'These solids have a curved surface and can roll',answer:'Solids that can roll',wrong:['Solids that only slide','Flat shapes','Shapes with four corners']}
  ]
  const data=sets[round%sets.length]
  if(style===0){answer=data.answer;prompt='What sorting rule describes these shapes?';kind='Find the sorting rule';hint='Look for a feature that all three shapes share.';explain=data.rule+'.'}
  if(style===1){answer=data.answer;prompt='Which group name best fits '+data.items.join(', ')+'?';kind='Name the group';hint='Think about whether the shapes are flat or solid, and what features they share.';explain=data.items.join(', ')+' belong together because '+data.rule.toLowerCase()+'.'}
  if(style===2){answer='Use the same rule for every shape';prompt='What makes a shape sort fair and easy to understand?';kind='Use a clear rule';hint='A good sorting rule should work for every shape in the group.';explain='Use one clear feature and apply it in the same way to every shape.'}
  if(style===3){answer='Check every shape';prompt='How can you check that your shape groups are complete?';kind='Check your groups';hint='Make sure each shape has been included once.';explain='Check that no shape is missing and no shape has been counted twice.'}
  if(style===4){answer='A shape can fit more than one group';prompt='Can one shape belong to different groups when the sorting rule changes?';kind='Try a new rule';hint='A square has four sides, but it is also a flat 2D shape.';explain='Yes. A shape can belong to different groups depending on the feature we choose.'}
  if(style===5){answer='Explain the feature';prompt='What should you tell a friend after sorting shapes?';kind='Explain your thinking';hint='Say which feature you used and why each shape belongs.';explain='Explain the sorting feature so another person can follow your rule.'}
  return {kind,prompt,answer,options:choices(answer,style<2?data.wrong:style===2?['Use a different rule each time','Choose shapes randomly','Ignore the shape features']:style===3?['Leave shapes out','Count shapes twice','Change the rule halfway']:style===4?['No, every shape has only one feature','No, shape groups never change','Only 3D shapes can be sorted']:['Keep the rule secret','Guess without looking','Put shapes anywhere']),hint,explain,model,shapeName:undefined,items:data.items}
 }
 if(unit==='compose'){
  model='build'
  const width=2+round%3,height=2+(round%2),total=width*height
  if(style===0){answer=String(total);prompt='A rectangle is built with '+width+' rows and '+height+' squares in each row. How many small squares are used?';kind='Count the pieces';hint='Count one row, then count the same number in each row.';explain=width+' rows of '+height+' squares make '+total+' squares.'}
  if(style===1){answer=String(total);prompt='The explorers have '+total+' small squares. They use all of them to make a rectangle. How many squares do they use?';kind='Build a whole shape';hint='The number of pieces stays the same when you rearrange them.';explain='All '+total+' squares are used. Rearranging pieces changes the outline, not the number of pieces.'}
  if(style===2){answer=String(total-1);prompt='A design needs '+total+' squares. The explorers have one square already. How many more do they need?';kind='Find the missing pieces';hint='Take away the piece you already have from the total needed.';explain=total+' − 1 = '+(total-1)+'. They need '+(total-1)+' more squares.'}
  if(style===3){answer='The total stays the same';prompt='If you move the small shapes to make a different picture, what happens to the number of pieces?';kind='Rearrange the pieces';hint='Moving pieces does not add or remove any pieces.';explain='The arrangement changes, but the number of pieces stays the same.'}
  if(style===4){answer='Two equal parts';prompt='A rectangle is split down the middle into two matching parts. What do we call the parts?';kind='Decompose a shape';hint='Look for two parts that match in shape and size.';explain='The rectangle has been decomposed into two equal parts.'}
  if(style===5){answer='Build and check';prompt='What is a good way to see whether smaller shapes make the larger design?';kind='Check your design';hint='Put the pieces together and look for gaps or overlaps.';explain='Build the design, check that the pieces fit, and make sure there are no gaps or overlaps.'}
  return {kind,prompt,answer,options:choices(answer,style===0||style===1||style===2?[String(total+1),String(Math.max(0,total-1)),String(total+2)]:style===3?['The total doubles','The total becomes smaller','The pieces disappear']:style===4?['Two different parts','Four unequal parts','One curved part']:['Guess from the picture','Leave gaps between pieces','Use pieces of different sizes']),hint,explain,model,items:['Square pieces','Rows: '+width,'In each row: '+height]}
 }
 if(unit==='symmetry'){
  model='symmetry'
  const list=twoD.filter(s=>s.symmetry>0)
  const target=list[(round*2+style)%list.length]
  shapeName=target.name
  if(style===0){answer=target.symmetry===99?'Many':String(target.symmetry);prompt='How many lines of symmetry does a regular '+target.name.toLowerCase()+' have?';kind='Find lines of symmetry';hint='A line of symmetry divides a shape into two matching mirror halves.';explain=target.name+' has '+answer+' line'+(target.symmetry===1?'':'s')+' of symmetry in this model.'}
  if(style===1){answer=target.symmetry>0?'Yes':'No';prompt='Can a '+target.name.toLowerCase()+' be folded along a line so both sides match?';kind='Check mirror symmetry';hint='Imagine folding the shape. Would both halves line up exactly?';explain=target.name+(target.symmetry>0?' has at least one line of symmetry.':' does not have a mirror line in this example.')}
  if(style===2){answer=level===0?'Matching halves':'Reflection';prompt=level===0?'What does a line of symmetry show?':'What is the mathematical name for flipping a shape like a mirror?';kind=level===0?'Find matching halves':'Understand a flip';hint='A mirror line divides a shape into two matching parts.';explain=level===0?'Both sides match when the shape is folded along its mirror line.':'A reflection flips a shape over a line, like looking in a mirror.'}
  if(style===3){answer=level===0?'Turn':'Rotation';prompt=level===0?'What happens when you turn a shape?':'What do we call turning a shape around a point?';kind='Understand a turn';hint='The shape turns but does not slide to a new place.';explain=level===0?'The shape turns to face a new direction.':'A rotation turns a shape around a fixed point.'}
  if(style===4){answer=level===0?'Slide':'Translation';prompt=level===0?'What happens when you slide a shape?':'What do we call sliding a shape without turning or flipping it?';kind='Understand a slide';hint='The shape moves to a new place but keeps the same direction.';explain=level===0?'The shape moves to a new place and keeps facing the same way.':'A translation slides a shape. It keeps the same size and orientation.'}
  if(style===5){answer=level===0?'The halves match':'The shape keeps its size';prompt=level===0?'What should you check when you fold a shape on its mirror line?':'After a flip, turn or slide, what stays the same?';kind='Check the shape';hint='A mirror line makes two matching halves. A movement does not stretch the shape.';explain=level===0?'The two sides should match exactly.':'A reflection, rotation or translation keeps the shape the same size and shape.'}
  const wrong=style===0?['0','1','2','4','Many'].filter(x=>x!==answer):style===1?['Yes','No','Only sometimes','Not sure'].filter(x=>x!==answer):style===2?(level===0?['Different halves','A bigger shape','A smaller shape']:['Rotation','Translation','Enlargement']):style===3?(level===0?['Slide','Flip','Stretch']:['Reflection','Translation','Enlargement']):style===4?(level===0?['Turn','Flip','Stretch']:['Reflection','Rotation','Enlargement']):level===0?['The halves do not match','One side disappears','The shape becomes 3D']:['The shape changes its size','The shape loses a side','The shape becomes 3D']
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,model,shapeName,items:[]}
 }
 if(unit==='maps'){
  model='map'
  const size=level===0?3:5,startX=Math.ceil(size/2),startY=Math.ceil(size/2)
  const moves:[number,number][]=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,-1]]
  const [dx,dy]=moves[style],endX=startX+dx,endY=startY+dy
  const coordinate=(x:number,y:number)=>String.fromCharCode(64+x)+y
  answer=coordinate(endX,endY)
  const direction=['right','up','left','down','right and up','left and down'][style]
  prompt='The explorer starts at '+coordinate(startX,startY)+' and moves '+direction+'. Where do they finish?'
  kind='Follow the map'
  hint='Move one square at a time. Right increases the letter, left decreases it, up increases the row number and down decreases it.'
  explain='Start at '+coordinate(startX,startY)+'. Move '+direction+' to reach '+answer+'.'
  grid={size,start:[startX,startY],end:[endX,endY]}
  wrong=Array.from({length:size*size},(_,i)=>coordinate(i%size+1,size-Math.floor(i/size))).filter(value=>value!==answer).slice(0,3)
  return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,model,items:[],grid}
 }
 return {kind,prompt,answer,options:choices(answer,wrong),hint,explain,model,items:[]}
}
const copy:Record<Grade,Record<GeometryUnit,{title:string;story:string;explain:string;example:string}>>={
 Kindergarten:{
  twoD:{title:'Flat shapes are all around us.',story:'The explorers look at tiles, wheels and signs. They trace around each shape and notice whether it has straight sides or corners.',explain:'A 2D shape is flat. A triangle has three straight sides and three corners. A square has four equal sides. A circle is round and has no corners. Look at the outline, not the colour or size.',example:'A clock face is a circle. A floor tile can be a square. A roof can look like a triangle.'},
  threeD:{title:'Solid objects have different shapes.',story:'The explorers pack a ball, a block, a can and a party hat. They see which objects can roll, slide or stack.',explain:'A 3D object is solid. It has length, width and height. Some objects have flat faces and some have curved surfaces. A sphere rolls. A cube can stack with other cubes.',example:'A ball is a sphere. A toy block is a cube. A can is a cylinder.'},
  sort:{title:'Find a feature to sort shapes.',story:'The explorers put flat shapes in one group and solid objects in another. They explain how they know where each one belongs.',explain:'Sorting means making groups using one clear feature. You can group flat 2D shapes together and solid 3D objects together. Check that every shape follows the same rule.',example:'Circle, square and triangle are flat 2D shapes. Cube and sphere are solid 3D objects.'},
  compose:{title:'Small shapes can make a bigger picture.',story:'The explorers use small squares and triangles to build a picture. They turn and move the pieces until they fit.',explain:'You can put small shapes together to make a larger shape or picture. You can also break a larger shape into smaller parts. The pieces can move, but the pieces do not disappear.',example:'Two small squares can sit side by side to make a rectangle.'},
  symmetry:{title:'A mirror line makes matching sides.',story:'The explorers fold a paper shape in half. They look to see whether both sides match exactly.',explain:'A line of symmetry divides a shape into two matching mirror halves. Some shapes have more than one mirror line. Imagine folding the shape along the line to check.',example:'A square can be folded in half in more than one way so both sides match.'},
  maps:{title:'Use direction words to find a place.',story:'The explorers follow a simple map. They move up, down, left and right to find the next stop.',explain:'Maps help us describe where something is. Use direction words such as left, right, up and down. Move one square at a time and keep track of where you are.',example:'Start in the middle. Move one square right to reach the next place.'}
 },
 'Grade 1':{
  twoD:{title:'Describe flat shapes by their attributes.',story:'The explorers compare shapes and count their sides and corners. They notice that different shapes can share some features.',explain:'A shape has attributes such as the number of sides, corners and equal sides. A pentagon has five sides. A hexagon has six. A rectangle has four sides with opposite sides equal.',example:'A square and a rectangle both have four corners, but only the square has four equal sides.'},
  threeD:{title:'Look at faces on solid objects.',story:'The explorers examine a box, a tent-shaped block and a ball. They count the flat faces and compare the surfaces.',explain:'A 3D object has length, width and height. Flat faces are the flat parts of a solid. Curved surfaces are not flat faces. A cube has six square faces; a rectangular prism has six rectangular faces.',example:'A cereal box is a rectangular prism. A tent-shaped block can be a triangular prism.'},
  sort:{title:'Sort shapes in more than one way.',story:'The explorers sort a collection by shape type, then sort it again by the number of sides or faces.',explain:'A shape can belong to different groups depending on the feature you choose. State the sorting rule and check every shape. Some shapes share one feature but differ in another.',example:'A square and a rectangle both have four sides. A square has four equal sides; a rectangle has opposite sides equal.'},
  compose:{title:'Build and break apart shapes.',story:'The explorers use small squares and triangles to make larger designs. They check that the pieces fit without gaps or overlaps.',explain:'Compose means put shapes together. Decompose means break a shape into smaller parts. You can move and turn pieces while keeping their size and shape the same.',example:'Four small squares arranged in two rows and two columns make a larger square.'},
  symmetry:{title:'Find mirror lines and simple flips.',story:'The explorers fold paper shapes and draw a line where both halves match. Then they flip a shape to make a mirror image.',explain:'A line of symmetry divides a shape into two matching halves. A reflection is a flip. A rotation is a turn. A translation is a slide. The shape keeps the same size during these transformations.',example:'A square has four lines of symmetry. A rectangle has two.'},
  maps:{title:'Follow a route on a simple grid.',story:'The explorers use a grid map to find the garden. They follow a route one square at a time and describe each move.',explain:'A grid helps us describe a location. Use row and column labels or direction words. Follow each move in order and check the final square.',example:'From B2, move one square right to C2, then one square up to C3.'}
 },
 'Grade 2':{
  twoD:{title:'Compare shapes using more than one attribute.',story:'The explorers compare a rhombus, trapezoid, hexagon and octagon. They count sides, corners and matching features.',explain:'Classify 2D shapes by their attributes. A rhombus has four equal sides. A trapezoid has one pair of parallel sides. An octagon has eight sides. A shape can share some attributes with another shape but not all.',example:'A square and a rhombus both have four equal sides, but a square has four right angles.'},
  threeD:{title:'Explore faces, edges and vertices.',story:'The explorers examine solid models and trace where faces meet. They count edges and vertices and compare different solids.',explain:'A face is a flat surface. An edge is where two faces meet. A vertex is a corner where edges meet. Count carefully and use the same definition for every solid.',example:'A cube has 6 faces, 12 edges and 8 vertices.'},
  sort:{title:'Classify shapes and explain the rule.',story:'The explorers organize a shape collection by its properties. They explain why each shape belongs in a group and whether it could fit another group.',explain:'Classification uses attributes to organize shapes. You can sort by sides, faces, edges, vertices, parallel sides or symmetry. Explain the rule and use it consistently.',example:'A cube and a rectangular prism both have 6 faces, 12 edges and 8 vertices, but their faces have different shapes.'},
  compose:{title:'Compose and decompose more complex designs.',story:'The explorers build a floor pattern from smaller shapes. They turn and rearrange pieces to make a larger design.',explain:'A larger shape can be made from smaller shapes in different ways. Decompose it into parts, then check that the pieces cover the whole design with no gaps or overlaps.',example:'A 2 by 3 rectangle can be made from six equal squares.'},
  symmetry:{title:'Explore symmetry and transformations.',story:'The explorers flip, turn and slide shapes on a grid. They compare the new position with the original shape.',explain:'Reflection flips a shape across a line. Rotation turns it around a point. Translation slides it. These transformations preserve the shape and size. Lines of symmetry show where a shape can fold into matching halves.',example:'A square has four lines of symmetry. A half-turn also maps it onto itself.'},
  maps:{title:'Read and create simple grid maps.',story:'The explorers plan a route across a map. They use coordinates and direction to describe each move.',explain:'A grid map uses rows and columns to describe locations. Coordinates help identify a square. A route is a sequence of moves. Check each move in order and make sure the destination matches.',example:'Start at B2, move right two squares to D2, then up one square to D3.'}
 }
}
type Props={grade:Grade;initialUnit?:GeometryUnit;onSkillAttempt:(key:string,correct:boolean)=>void;onComplete:()=>void;onBack:()=>void}
export function GeometryWorld({grade,initialUnit='twoD',onSkillAttempt,onComplete,onBack}:Props){
 const [unit,setUnit]=useState<GeometryUnit>(initialUnit),[selected,setSelected]=useState('Circle'),[index,setIndex]=useState(0),[answer,setAnswer]=useState<string|null>(null),[hint,setHint]=useState(false),[sessionSize,setSessionSize]=useState(60),[completed,setCompleted]=useState(false)
 const level=grade==='Kindergarten'?0:grade==='Grade 1'?1:2
 const gallery=shapes.filter(s=>(unit==='threeD'?s.kind==='3D':s.kind==='2D')&&s.level<=level)
 const active=gallery.find(s=>s.name===selected)||gallery[0]
 const lesson=copy[grade][unit]
 const bank=useMemo(()=>Array.from({length:60},(_,i)=>makeQuestion(grade,unit,i)),[grade,unit])
 const current=bank[index],correct=answer===current.answer,skillKey='shapes-'+grade+'-'+unit,currentGrid=current.grid
 function reset(next:GeometryUnit){setUnit(next);setSelected(next==='threeD'?'Cube':'Circle');setIndex(0);setAnswer(null);setHint(false);setCompleted(false)}
 function choose(option:string){if(answer!==null)return;setAnswer(option);onSkillAttempt(skillKey,option===current.answer)}
 function next(){if(index+1>=sessionSize){setCompleted(true);onComplete();return}setIndex(x=>x+1);setAnswer(null);setHint(false)}
 return <section className="lesson-page geometry-module">
  <button type="button" className="back-link" onClick={onBack}>← Back to learning worlds</button>
  <div className="lesson-heading"><span className="eyebrow">SHAPES & SPACE · {grade.toUpperCase()}</span><h1>Look closely. Build. Explore.</h1><p>Discover how shapes work, how they fit together and how maps help us find our way.</p></div>
  <div className="module-hero geometry-hero"><img src={image} alt="The Number Explorers friends explore the Clock Tower"/><div><strong>Let's investigate shapes together.</strong><span>{lesson.story}</span></div></div>
  <div className="geometry-unit-tabs">{unitOrder.map((key,i)=><button type="button" key={key} className={unit===key?'active':''} aria-pressed={unit===key} onClick={()=>reset(key)}><span>{i+1}</span>{units[key].name}</button>)}</div>
  <section className="geometry-teaching"><div><span className="visual-label">WHAT YOU WILL DISCOVER</span><h2>{lesson.title}</h2><p>{units[unit].focus}</p><p>{lesson.explain}</p><ReadAloudButton text={[lesson.title,units[unit].focus,lesson.explain,lesson.example].join('. ')} label="Read lesson aloud"/></div><div className="geometry-example"><span className="visual-label">TRY IT IN YOUR WORLD</span><p>{lesson.example}</p><strong>{grade==='Kindergarten'?'Look, touch and compare':grade==='Grade 1'?'Count the features and explain':'Classify, build and justify'}</strong></div></section>
  {(unit==='twoD'||unit==='threeD')&&<section className="geometry-gallery-panel"><span className="visual-label">EXPLORE THE SHAPES</span><div className="geometry-gallery">{gallery.map(shape=><button type="button" key={shape.name} className={selected===shape.name?'selected':''} aria-pressed={selected===shape.name} onClick={()=>setSelected(shape.name)}><span className={'shape-art '+shape.className}/><strong>{shape.name}</strong></button>)}</div><div className="geometry-detail"><span className={'shape-art '+active.className}/><div><h3>{active.name}</h3><p>{active.description}</p><small>{active.example}</small></div><div className="geometry-facts">{unit==='twoD'?<><span>{active.sides} sides</span><span>{active.corners} corners</span></>:grade==='Kindergarten'?<><span>{active.rolls?'Can roll':'Does not roll'}</span><span>{active.stacks?'Can stack':'Does not stack'}</span></>:grade==='Grade 1'?<span>{active.faces} flat faces</span>:<><span>{active.faces} flat faces</span><span>{active.edges} edges</span><span>{active.vertices} vertices</span></>}</div></div></section>}
  <div className="number-session-picker geometry-session"><span>Choose a practice length</span><div>{[10,30,60].map(size=><button type="button" key={size} className={sessionSize===size?'active':''} onClick={()=>{setSessionSize(size);setIndex(0);setAnswer(null);setCompleted(false)}}>{size} challenges</button>)}</div></div>
  <div className="practice-round-track"><i style={{width:((index+(completed?1:0))/sessionSize*100)+'%'}}/></div>
  {completed?<section className="geometry-complete"><span className="visual-label">LEARNING STEP COMPLETE</span><h2>You explored the shape clues.</h2><p>You completed {sessionSize} challenges in {units[unit].name.toLowerCase()}. Choose another step or come back later to practise again.</p><button type="button" className="primary-button" onClick={()=>reset(unit)}>Practise this step again</button></section>:<section className="practice-card geometry-practice">
   <div className="practice-card-top"><span>{current.kind}</span><strong>Challenge {index+1} of {sessionSize}</strong></div>
   <h2>{current.prompt}</h2><ReadAloudButton text={[current.prompt,...current.options].join('. ')} label="Read question and choices"/>
   {current.shapeName&&<div className="geometry-question-shape"><span className={'shape-art '+(shapes.find(s=>s.name===current.shapeName)?.className||'')}/></div>}
   {current.model==='sort'&&<div className="geometry-sort-items">{current.items.map(item=><span key={item}>{item}</span>)}</div>}
   {current.model==='build'&&<div className="geometry-build-model">{current.items.map((item,i)=><span key={i}>{item}</span>)}</div>}
   {current.model==='symmetry'&&<div className="geometry-symmetry-model"><span className={'shape-art '+(shapes.find(s=>s.name===current.shapeName)?.className||'')}/><i/></div>}
   {current.model==='map'&&currentGrid&&<div className="geometry-map-model"><div className="geometry-grid" style={{gridTemplateColumns:'repeat('+currentGrid.size+',1fr)'}}>{Array.from({length:currentGrid.size*currentGrid.size},(_,i)=>{const x=i%currentGrid.size+1,y=currentGrid.size-Math.floor(i/currentGrid.size);const start=x===currentGrid.start[0]&&y===currentGrid.start[1],end=x===currentGrid.end[0]&&y===currentGrid.end[1];return <span key={i} className={start?'start':end?'finish':''}>{start?'Start':end?'Finish':String.fromCharCode(64+x)+y}</span>})}</div></div>}
   <div className="geometry-options">{current.options.map(option=><button type="button" key={option} disabled={answer!==null} className={answer===option?(correct?'correct':'incorrect'):''} onClick={()=>choose(option)}>{option}</button>)}</div>
   <div className="practice-actions"><button type="button" className="hint-button" onClick={()=>setHint(x=>!x)}>{hint?'Hide hint':'Show a hint'}</button></div>
   {hint&&<p className="practice-hint" role="status">{current.hint}</p>}
   {answer!==null&&<div className={correct?'practice-feedback correct':'practice-feedback'} role="status"><strong>{correct?'That is right.':'Good try. Let’s look at the shape again.'}</strong><p>{current.explain}</p><button type="button" className="primary-button" onClick={next}>{index+1>=sessionSize?'Finish learning step':'Next challenge'}</button></div>}
  </section>}
 </section>
}
