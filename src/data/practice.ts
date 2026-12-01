import type { Grade } from './lessons'
import type { AdditionMission } from './teaching'

export type PracticeVisual = { start: number; jumps: number; total: number; removed: number }
export type PracticeRound = {
  kind: string
  prompt: string
  equation: string
  options: string[]
  correct: string
  hint: string
  feedback: string
  skillKey?: string
  visual?: PracticeVisual
}

type AdditionTask = { a: number; b: number; prompt: string; strategy: string }
type SubtractionTask = AdditionTask

function choices(answer: number, alternatives: number[], seed = 0): string[] {
  const result = [answer, ...Array.from(new Set(alternatives)).filter(value => value !== answer)]
  for (let offset = 1; result.length < 3; offset++) {
    for (const candidate of [Math.max(0, answer - offset), answer + offset]) {
      if (!result.includes(candidate)) result.push(candidate)
      if (result.length === 3) break
    }
  }
  const options = result.slice(0, 3)
  const shift = (seed + 1) % options.length
  return [...options.slice(shift), ...options.slice(0, shift)].map(String)
}

export function createAdditionPractice(grade: Grade, task: AdditionTask, mission: AdditionMission, difficulty: number): PracticeRound[] {
  const total = task.a + task.b
  const wrongTotal = total + (total % 2 === 0 ? 1 : -1)
  const rounds: PracticeRound[] = [
    { kind: 'Find the total', prompt: task.prompt, equation: task.a + ' + ' + task.b + ' = ?', options: choices(total, [total - 1, total + 1], 0), correct: String(total), hint: task.strategy, feedback: 'Join both amounts. The total is ' + total + '.' },
    { kind: 'Find the missing part', prompt: 'We know ' + task.a + ' + ? = ' + total + '. What number is missing?', equation: task.a + ' + ? = ' + total, options: choices(task.b, [Math.max(0, task.b - 1), task.b + 2], 1), correct: String(task.b), hint: 'Think: what must be added to ' + task.a + ' to reach ' + total + '?', feedback: task.a + ' and ' + task.b + ' make ' + total + '.' },
    { kind: 'Be the math checker', prompt: 'An explorer says ' + task.a + ' + ' + task.b + ' = ' + wrongTotal + '. Is the explorer correct?', equation: task.a + ' + ' + task.b + ' = ' + wrongTotal, options: ['No', 'Yes'], correct: 'No', hint: 'Use the model or count on to check the total. Does it really reach ' + wrongTotal + '?', feedback: 'The correct total is ' + total + ', not ' + wrongTotal + '. Mathematicians check their work.' },
    { kind: 'Real-life mission', prompt: mission.story, equation: mission.a + ' + ' + mission.b + ' = ?', options: choices(total, [total + 2, Math.max(0, total - 2)], 2), correct: String(total), hint: 'Find the two amounts in the story. Addition joins them into one total.', feedback: 'The two groups join to make ' + total + '. You solved the ' + mission.place.toLowerCase() + ' mission.' }
  ]
  const extraRounds: PracticeRound[] = Array.from({ length: 56 }, (_, i) => {
    const maxBase = grade === 'Kindergarten' ? 9 : grade === 'Grade 1' ? [35, 55, 75][difficulty] : [299, 499, 499][difficulty]
    const minBase = grade === 'Grade 2' ? [100, 200, 300][difficulty] : 1
    const maxExtra = grade === 'Kindergarten' ? 5 : grade === 'Grade 1' ? [12, 18, 24][difficulty] : [100, 200, 200][difficulty]
    const x = minBase + ((task.a + i * 11) % maxBase)
    const yLimit = grade === 'Kindergarten' ? Math.min(maxExtra, 10 - x) : maxExtra
    const y = 1 + ((task.b + i * 5) % yLimit)
    const sum = x + y
    const wrong = sum + (sum % 2 === 0 ? 1 : -1)
    const mode = i % 8
    if (mode === 0) return { kind: 'Number line jump', prompt: 'Start at ' + x + ' and make ' + y + ' jumps forward. Where do you land?', equation: x + ' + ' + y + ' = ?', options: choices(sum, [sum + 1, Math.max(0, sum - 1)], i), correct: String(sum), hint: 'Count forward one step at a time from ' + x + '.', feedback: x + ' + ' + y + ' = ' + sum + '.', visual: { start: x, jumps: y, total: sum, removed: 0 } }
    if (mode === 1) return { kind: 'Missing number box', prompt: 'Fill the empty box: ' + x + ' + □ = ' + sum + '.', equation: x + ' + □ = ' + sum, options: choices(y, [Math.max(0, y - 1), y + 2], i), correct: String(y), hint: 'The box is the amount needed to reach ' + sum + '.', feedback: x + ' + ' + y + ' = ' + sum + '.' }
    if (mode === 2) return grade === 'Grade 2'
      ? { kind: 'Place-value model challenge', prompt: 'The place-value model shows ' + x + ' and ' + y + '. What is the total?', equation: x + ' + ' + y + ' = ?', options: choices(sum, [sum + 2, Math.max(0, sum - 2)], i), correct: String(sum), hint: 'Add the hundreds, tens and ones. Regroup ten ones as one ten when needed.', feedback: x + ' + ' + y + ' = ' + sum + '.', visual: { start: x, jumps: y, total: sum, removed: 0 } }
      : { kind: 'Ten-frame challenge', prompt: 'The counters show ' + sum + '. How many counters are there altogether?', equation: x + ' + ' + y + ' = ?', options: choices(sum, [sum + 2, Math.max(0, sum - 2)], i), correct: String(sum), hint: 'Count the full ten-frame and any extra counters.', feedback: 'There are ' + sum + ' counters altogether.', visual: { start: x, jumps: y, total: sum, removed: 0 } }
    if (mode === 3) return { kind: 'Spot the mistake', prompt: 'A friend writes ' + x + ' + ' + y + ' = ' + wrong + '. Is this correct?', equation: x + ' + ' + y + ' = ' + wrong, options: i%2===0?['No','Yes']:['Yes','No'], correct: 'No', hint: 'Estimate or calculate the total to check the statement.', feedback: 'The total is ' + sum + ', so ' + wrong + ' is not correct.' }
    if (mode === 4) {
      const gap = 10 - (x % 10)
      if (x % 10 === 0 || y < gap) return { kind: 'Count on', prompt: 'Start at ' + x + ' and add ' + y + ' more. What is the total?', equation: x + ' + ' + y + ' = ?', options: choices(sum, [sum - 1, sum + 1]), correct: String(sum), hint: 'Count forward ' + y + ' more from ' + x + '.', feedback: x + ' + ' + y + ' = ' + sum + '.' }
      const makeTen = gap
      return { kind: 'Make a ten', prompt: 'Start with ' + x + '. Move ' + makeTen + ' from the second group to make ten. How many are still left to add?', equation: y + ' − ' + makeTen + ' = ?', options: choices(y - makeTen, [Math.max(0, y - makeTen - 1), y - makeTen + 2], i), correct: String(y - makeTen), hint: 'First fill the gap from ' + x + ' to the next ten. Then look at the counters that remain.', feedback: 'You used ' + makeTen + ' to make ten, with ' + (y - makeTen) + ' left.' }
    }
    if (mode === 5) {
      const other = x + Math.max(0, y - 2)
      return { kind: 'Compare two totals', prompt: 'Which addition has the greater total?', equation: 'A: ' + x + ' + ' + y + '     B: ' + x + ' + ' + Math.max(0, y - 2), options: i%3===0?['A','B','They are equal']:i%3===1?['B','They are equal','A']:['They are equal','A','B'], correct: 'A', hint: 'Work out both totals. The first amount is the same, but the second amount changes.', feedback: 'A is greater: ' + sum + ' is more than ' + other + '.' }
    }
    if (mode === 6) return { kind: 'Choose the matching story', prompt: 'Which story matches ' + x + ' + ' + y + '?', equation: x + ' + ' + y + ' = ?', options: i%3===0?['There are ' + x + ' and ' + y + ' more.','There are ' + x + '. Then ' + y + ' go away.','There are ' + x + ' shared into ' + y + ' groups.']:i%3===1?['There are ' + x + '. Then ' + y + ' go away.','There are ' + x + ' shared into ' + y + ' groups.','There are ' + x + ' and ' + y + ' more.']:['There are ' + x + ' shared into ' + y + ' groups.','There are ' + x + ' and ' + y + ' more.','There are ' + x + '. Then ' + y + ' go away.'], correct: 'There are ' + x + ' and ' + y + ' more.', hint: 'Addition joins amounts. Look for a story where a group gets more objects.', feedback: 'The matching story joins ' + x + ' and ' + y + ' to make ' + sum + '.' }
    return { kind: 'Build the equation', prompt: 'Choose the equation that makes ' + sum + '.', equation: '? = ' + sum, options: (i%3===0?[x + ' + ' + y, x + ' + ' + (y + 1), Math.max(0, x - 1) + ' + ' + y]:i%3===1?[x + ' + ' + (y + 1), Math.max(0, x - 1) + ' + ' + y, x + ' + ' + y]:[Math.max(0, x - 1) + ' + ' + y, x + ' + ' + y, x + ' + ' + (y + 1)]).map(value => value + ' = ' + sum), correct: x + ' + ' + y + ' = ' + sum, hint: 'Check which two parts combine to make the whole.', feedback: x + ' + ' + y + ' = ' + sum + '.' }
  })
  return [...rounds, ...extraRounds]
}

export function createSubtractionPractice(grade: Grade, task: SubtractionTask, story: string, compare: boolean, missing: boolean, difficulty: number): PracticeRound[] {
  const difference = task.a - task.b
  const wrong = difference + (difference % 2 === 0 ? 1 : -1)
  const rounds: PracticeRound[] = [
    { kind: 'Find the difference', prompt: task.prompt, equation: task.a + ' − ' + task.b + ' = ?', correct: String(difference), options: choices(difference, [difference + 1, Math.max(0, difference - 1)], 0), hint: task.strategy, feedback: 'The difference is ' + difference + '.' },
    { kind: 'Find the missing part', prompt: task.a + ' − ? = ' + difference + '. What number is missing?', equation: task.a + ' − ? = ' + difference, correct: String(task.b), options: choices(task.b, [Math.max(0, task.b - 1), task.b + 2], 1), hint: 'Think about how much must be taken away from ' + task.a + ' to leave ' + difference + '.', feedback: task.a + ' − ' + task.b + ' = ' + difference + '.' },
    { kind: 'Check the explorer', prompt: 'An explorer says ' + task.a + ' − ' + task.b + ' = ' + wrong + '. Is that correct?', equation: task.a + ' − ' + task.b + ' = ' + wrong, correct: 'No', options: ['No', 'Yes'], hint: 'Check by counting back or adding the difference to the number taken away.', feedback: 'The correct difference is ' + difference + '. Good checking!' },
    { kind: 'Explorer mission', prompt: story + ' ' + (compare ? 'How many more does the first team have?' : missing ? 'The whole is ' + task.a + ' and the known part is ' + task.b + '. How many are missing?' : 'How many are left?'), equation: task.a + ' − ' + task.b + ' = ?', correct: String(difference), options: choices(difference, [difference + 2, Math.max(0, difference - 2)], 2), hint: 'Find the whole amount and the part being taken away or matched.', feedback: 'You solved the mission. The answer is ' + difference + '.' }
  ]
  const extraRounds: PracticeRound[] = Array.from({ length: 56 }, (_, i) => {
    const minBase = grade === 'Kindergarten' ? 2 : grade === 'Grade 1' ? [15, 20, 25][difficulty] : [200, 400, 600][difficulty]
    const span = grade === 'Kindergarten' ? 9 : grade === 'Grade 1' ? [35, 55, 75][difficulty] : [299, 399, 399][difficulty]
    const maxTake = grade === 'Kindergarten' ? 9 : grade === 'Grade 1' ? 15 : [100, 300, 500][difficulty]
    const x = minBase + ((task.a + i * 7) % span)
    const y = 1 + ((task.b + i * 3) % Math.min(maxTake, x - 1))
    const result = x - y
    const wrongAnswer = result + (result % 2 === 0 ? 1 : -1)
    const mode = i % 8
    if (mode === 0) return { kind: 'Number line countdown', prompt: 'Start at ' + x + ' and jump back ' + y + '. Where do you land?', equation: x + ' − ' + y + ' = ?', correct: String(result), options: choices(result, [result + 1, Math.max(0, result - 1)], i), hint: 'Count backwards from ' + x + ' one step at a time.', feedback: x + ' − ' + y + ' = ' + result + '.', visual: { start: x, jumps: y, total: result, removed: 0 } }
    if (mode === 1) return { kind: 'Missing number box', prompt: 'Fill the empty box: ' + x + ' − □ = ' + result + '.', equation: x + ' − □ = ' + result, correct: String(y), options: choices(y, [Math.max(0, y - 1), y + 2], i), hint: 'What amount must be removed to leave ' + result + '?', feedback: x + ' − ' + y + ' = ' + result + '.' }
    if (mode === 2) return grade === 'Grade 2'
      ? { kind: 'Place-value model challenge', prompt: 'Start with ' + x + '. Take away ' + y + '. What is left?', equation: x + ' − ' + y + ' = ?', correct: String(result), options: choices(result, [result + 2, Math.max(0, result - 2)], i), hint: 'Subtract the hundreds, tens and ones. Regroup when a place does not have enough units.', feedback: x + ' − ' + y + ' = ' + result + '.', visual: { start: x, jumps: y, total: x, removed: y } }
      : { kind: 'Counter frame challenge', prompt: 'Imagine ' + x + ' counters. Take away ' + y + '. How many counters remain?', equation: x + ' − ' + y + ' = ?', correct: String(result), options: choices(result, [result + 2, Math.max(0, result - 2)], i), hint: 'Count the counters that are not crossed out.', feedback: 'There are ' + result + ' counters left.', visual: { start: x, jumps: y, total: x, removed: y } }
    if (mode === 3) return { kind: 'Spot the mistake', prompt: 'A friend writes ' + x + ' − ' + y + ' = ' + wrongAnswer + '. Is this correct?', equation: x + ' − ' + y + ' = ' + wrongAnswer, correct: 'No', options: i%2===0?['No','Yes']:['Yes','No'], hint: 'Check by adding the difference and the amount taken away.', feedback: 'The correct difference is ' + result + ', not ' + wrongAnswer + '.' }
    if (mode === 4) return { kind: 'Find the starting number', prompt: 'A number has ' + y + ' taken away and ' + result + ' remains. What was the starting number?', equation: '? − ' + y + ' = ' + result, options: choices(x, [x - 1, x + 1], i), correct: String(x), hint: 'Add the amount taken away to the amount left.', feedback: result + ' + ' + y + ' = ' + x + ', so the starting number was ' + x + '.' }
    if (mode === 5) return { kind: 'Compare two differences', prompt: 'Which subtraction has the greater difference?', equation: 'A: ' + x + ' − ' + y + '     B: ' + x + ' − ' + Math.max(0, y - 2), options: i%3===0?['B','A','They are equal']:i%3===1?['They are equal','B','A']:['A','They are equal','B'], correct: 'B', hint: 'Both start at ' + x + '. Which one takes away fewer?', feedback: 'B is greater because it takes away fewer objects.' }
    if (mode === 6) return { kind: 'Choose the matching story', prompt: 'Which story matches ' + x + ' − ' + y + '?', equation: x + ' − ' + y + ' = ?', options: i%3===0?['There are ' + x + ' objects. Then ' + y + ' objects go away.','There are ' + x + ' objects and ' + y + ' more arrive.','There are ' + x + ' objects shared into ' + y + ' groups.']:i%3===1?['There are ' + x + ' objects and ' + y + ' more arrive.','There are ' + x + ' objects shared into ' + y + ' groups.','There are ' + x + ' objects. Then ' + y + ' objects go away.']:['There are ' + x + ' objects shared into ' + y + ' groups.','There are ' + x + ' objects. Then ' + y + ' objects go away.','There are ' + x + ' objects and ' + y + ' more arrive.'], correct: 'There are ' + x + ' objects. Then ' + y + ' objects go away.', hint: 'Subtraction can show an amount being taken away. Find the story where some leave.', feedback: 'The story starts with ' + x + '. Then ' + y + ' go away, leaving ' + result + '.' }
    return { kind: 'Build the equation', prompt: 'Choose the equation that makes ' + result + '.', equation: '? = ' + result, options: (i%3===0?[x + ' − ' + y, x + ' − ' + Math.max(0, y - 1), (x + 1) + ' − ' + y]:i%3===1?[x + ' − ' + Math.max(0, y - 1), (x + 1) + ' − ' + y, x + ' − ' + y]:[(x + 1) + ' − ' + y, x + ' − ' + y, x + ' − ' + Math.max(0, y - 1)]).map(value => value + ' = ' + result), correct: x + ' − ' + y + ' = ' + result, hint: 'Check which starting amount and take-away amount make the difference.', feedback: x + ' − ' + y + ' = ' + result + '.' }
  })
  return [...rounds, ...extraRounds]
}
