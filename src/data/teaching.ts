import type { Grade } from './lessons'

type TeachingTask = { a: number; b: number }
export type AdditionMission = { place: string; story: string; a: number; b: number }
export type WorkedExample = { x: number; y: number; result: number; description: string }

export function createAdditionMission(grade: Grade, task: TeachingTask): AdditionMission {
  if (grade === 'Kindergarten') return { place: 'The beach picnic', story: 'The explorers pack ' + task.a + ' berries. A friend brings ' + task.b + ' more. How many berries are ready for the picnic?', a: task.a, b: task.b }
  if (grade === 'Grade 1') return { place: 'The explorer shop', story: 'The team has ' + task.a + ' shells to trade and finds ' + task.b + ' more. How many shells can they trade now?', a: task.a, b: task.b }
  return { place: 'The island supply station', story: 'The explorers collect ' + task.a + ' supplies in the morning and ' + task.b + ' more in the afternoon. How many supplies do they have altogether?', a: task.a, b: task.b }
}

export function createSubtractionStory(task: TeachingTask, compare: boolean, missing: boolean): string {
  if (compare) return 'The two explorer teams compare their collections.'
  if (missing) return 'The explorers know the whole group and one part. Find the part they still need.'
  return 'The explorers begin with ' + task.a + ' crystals and use ' + task.b + '. How many remain?'
}

export function createAdditionWorkedExamples(task: TeachingTask): WorkedExample[] {
  return Array.from({ length: 3 }, (_, i) => {
    const x = task.a + i, y = task.b + i
    return { x, y, result: x + y, description: ['Start with the first group and add the second.', 'Try counting on from the larger number.', 'Break a number apart or make a ten to make the sum easier.'][i] }
  })
}

export function createSubtractionWorkedExamples(task: TeachingTask): WorkedExample[] {
  return Array.from({ length: 3 }, (_, i) => {
    const x = task.a + i * 2, y = Math.min(x - 1, task.b + i)
    return { x, y, result: x - y, description: ['Take away the amount in one step.', 'Break the amount into smaller parts.', 'Check by adding the difference back to the amount taken away.'][i] }
  })
}
