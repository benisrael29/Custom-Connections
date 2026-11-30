export type Difficulty = 0 | 1 | 2 | 3

export type Category = {
  title: string
  words: [string, string, string, string]
  difficulty: Difficulty
}

export type Puzzle = {
  title?: string
  categories: [Category, Category, Category, Category]
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  0: 'Yellow',
  1: 'Green',
  2: 'Blue',
  3: 'Purple',
}

export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  0: '#f9df6d',
  1: '#a0c35a',
  2: '#b0c4ef',
  3: '#ba81c5',
}

export const MAX_MISTAKES = 4
