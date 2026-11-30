import type { Grade } from './lessons'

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
type AdditionMission = { story: string; place: string; a: number; b: number }

export function createAdditionPractice(grade: Grade, task: AdditionTask, mission: AdditionMission, difficulty: number): PracticeRound[] {
  const total = task.a + task.b
  const wrongTotal = total + (total % 2 === 0 ? 1 : -1)
  const rounds: PracticeRound[] = [
    { kind: 'Find the total', prompt: task.prompt, equation: task.a + ' + ' + task.b + ' = ?', options: [String(total), String(total - 1), String(total + 1)], correct: String(total), hint: task.strategy, feedback: 'Join both amounts. The total is ' + total + '.' },
    { kind: 'Find the missing part', prompt: 'We know ' + task.a + ' + ? = ' + total + '. What number is missing?', equation: task.a + ' + ? = ' + total, options: [String(task.b), String(Math.max(0, task.b - 1)), String(task.b + 2)], correct: String(task.b), hint: 'Think: what must be added to ' + task.a + ' to reach ' + total + '?', feedback: task.a + ' and ' + task.b + ' make ' + total + '.' },
    { kind: 'Be the math checker', prompt: 'An explorer says ' + task.a + ' + ' + task.b + ' = ' + wrongTotal + '. Is the explorer correct?', equation: task.a + ' + ' + task.b + ' = ' + wrongTotal, options: ['Yes', 'No'], correct: 'No', hint: 'Use the model or count on to check the total. Does it really reach ' + wrongTotal + '?', feedback: 'The correct total is ' + total + ', not ' + wrongTotal + '. Mathematicians check their work.' },
    { kind: 'Real-life mission', prompt: mission.story, equation: mission.a + ' + ' + mission.b + ' = ?', options: [String(total), String(total + 2), String(Math.max(0, total - 2))], correct: String(total), hint: 'Find the two amounts in the story. Addition joins them into one total.', feedback: 'The two groups join to make ' + total + '. You solved the ' + mission.place.toLowerCase() + ' mission.' }
  ]
  const extraRounds: PracticeRound[] = Array.from({ length: 26 }, (_, i) => {
    const maxBase = grade === 'Kindergarten' ? [18, 26, 35][difficulty] : [35, 55, 75][difficulty]
    const maxExtra = grade === 'Kindergarten' ? [6, 9, 12][difficulty] : [12, 18, 24][difficulty]
    const x = 1 + ((task.a + i * 11) % maxBase)
    const y = 1 + ((task.b + i * 5) % maxExtra)
    const sum = x + y
    const wrong = sum + (sum % 2 === 0 ? 1 : -1)
    const mode = i % 4
    if (mode === 0) return { kind: 'Number line jump', prompt: 'Start at ' + x + ' and make ' + y + ' jumps forward. Where do you land?', equation: x + ' + ' + y + ' = ?', options: [sum, sum + 1, Math.max(0, sum - 1)].map(String), correct: String(sum), hint: 'Count forward one step at a time from ' + x + '.', feedback: x + ' + ' + y + ' = ' + sum + '.', visual: { start: x, jumps: y, total: sum, removed: 0 } }
    if (mode === 1) return { kind: 'Missing number box', prompt: 'Fill the empty box: ' + x + ' + □ = ' + sum + '.', equation: x + ' + □ = ' + sum, options: [y, Math.max(0, y - 1), y + 2].map(String), correct: String(y), hint: 'The box is the amount needed to reach ' + sum + '.', feedback: x + ' + ' + y + ' = ' + sum + '.' }
    if (mode === 2) return { kind: 'Ten-frame challenge', prompt: 'The counters show ' + sum + '. How many counters are there altogether?', equation: x + ' + ' + y + ' = ?', options: [sum, sum + 2, Math.max(0, sum - 2)].map(String), correct: String(sum), hint: 'Count the full ten-frame and any extra counters.', feedback: 'There are ' + sum + ' counters altogether.', visual: { start: x, jumps: y, total: sum, removed: 0 } }
    return { kind: 'Spot the mistake', prompt: 'A friend writes ' + x + ' + ' + y + ' = ' + wrong + '. Is this correct?', equation: x + ' + ' + y + ' = ' + wrong, options: ['Yes', 'No'], correct: 'No', hint: 'Estimate or calculate the total to check the statement.', feedback: 'The total is ' + sum + ', so ' + wrong + ' is not correct.' }
  })
  return [...rounds, ...extraRounds]
}

export function createSubtractionPractice(grade: Grade, task: SubtractionTask, story: string, compare: boolean, missing: boolean, difficulty: number): PracticeRound[] {
  const difference = task.a - task.b
  const wrong = difference + (difference % 2 === 0 ? 1 : -1)
  const rounds: PracticeRound[] = [
    { kind: 'Find the difference', prompt: task.prompt, equation: task.a + ' − ' + task.b + ' = ?', correct: String(difference), options: [difference, difference + 1, Math.max(0, difference - 1)].map(String), hint: task.strategy, feedback: 'The difference is ' + difference + '.' },
    { kind: 'Find the missing part', prompt: task.a + ' − ? = ' + difference + '. What number is missing?', equation: task.a + ' − ? = ' + difference, correct: String(task.b), options: [task.b, Math.max(0, task.b - 1), task.b + 2].map(String), hint: 'Think about how much must be taken away from ' + task.a + ' to leave ' + difference + '.', feedback: task.a + ' − ' + task.b + ' = ' + difference + '.' },
    { kind: 'Check the explorer', prompt: 'An explorer says ' + task.a + ' − ' + task.b + ' = ' + wrong + '. Is that correct?', equation: task.a + ' − ' + task.b + ' = ' + wrong, correct: 'No', options: ['Yes', 'No'], hint: 'Check by counting back or adding the difference to the number taken away.', feedback: 'The correct difference is ' + difference + '. Good checking!' },
    { kind: 'Explorer mission', prompt: story + ' ' + (compare ? 'How many more does the first team have?' : missing ? 'The whole is ' + task.a + ' and the known part is ' + task.b + '. How many are missing?' : 'How many are left?'), equation: task.a + ' − ' + task.b + ' = ?', correct: String(difference), options: [difference, difference + 2, Math.max(0, difference - 2)].map(String), hint: 'Find the whole amount and the part being taken away or matched.', feedback: 'You solved the mission. The answer is ' + difference + '.' }
  ]
  const extraRounds: PracticeRound[] = Array.from({ length: 26 }, (_, i) => {
    const minBase = grade === 'Kindergarten' ? 6 : [15, 20, 25][difficulty]
    const span = grade === 'Kindergarten' ? [18, 26, 35][difficulty] : [35, 55, 75][difficulty]
    const x = minBase + ((task.a + i * 7) % span)
    const y = 1 + ((task.b + i * 3) % Math.min(15, x - 1))
    const result = x - y
    const wrongAnswer = result + (result % 2 === 0 ? 1 : -1)
    const mode = i % 4
    if (mode === 0) return { kind: 'Number line countdown', prompt: 'Start at ' + x + ' and jump back ' + y + '. Where do you land?', equation: x + ' − ' + y + ' = ?', correct: String(result), options: [result, result + 1, Math.max(0, result - 1)].map(String), hint: 'Count backwards from ' + x + ' one step at a time.', feedback: x + ' − ' + y + ' = ' + result + '.', visual: { start: x, jumps: y, total: result, removed: 0 } }
    if (mode === 1) return { kind: 'Missing number box', prompt: 'Fill the empty box: ' + x + ' − □ = ' + result + '.', equation: x + ' − □ = ' + result, correct: String(y), options: [y, Math.max(0, y - 1), y + 2].map(String), hint: 'What amount must be removed to leave ' + result + '?', feedback: x + ' − ' + y + ' = ' + result + '.' }
    if (mode === 2) return { kind: 'Counter frame challenge', prompt: 'Imagine ' + x + ' counters. Take away ' + y + '. How many counters remain?', equation: x + ' − ' + y + ' = ?', correct: String(result), options: [result, result + 2, Math.max(0, result - 2)].map(String), hint: 'Count the counters that are not crossed out.', feedback: 'There are ' + result + ' counters left.', visual: { start: x, jumps: y, total: x, removed: y } }
    return { kind: 'Spot the mistake', prompt: 'A friend writes ' + x + ' − ' + y + ' = ' + wrongAnswer + '. Is this correct?', equation: x + ' − ' + y + ' = ' + wrongAnswer, correct: 'No', options: ['Yes', 'No'], hint: 'Check by adding the difference and the amount taken away.', feedback: 'The correct difference is ' + result + ', not ' + wrongAnswer + '.' }
  })
  return [...rounds, ...extraRounds]
}
