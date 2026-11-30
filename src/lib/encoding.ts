import type { Puzzle, Category, Difficulty } from '../types'

/** Compact wire format: [title?, [[catTitle, diff, w1, w2, w3, w4], ...]] */
type WirePuzzle = [
  string,
  [string, Difficulty, string, string, string, string],
  [string, Difficulty, string, string, string, string],
  [string, Difficulty, string, string, string, string],
  [string, Difficulty, string, string, string, string],
]

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (const b of bytes) binary += String.fromCharCode(b)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/')
  const pad = padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4))
  const binary = atob(padded + pad)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function utf8Encode(text: string): Uint8Array {
  return new TextEncoder().encode(text)
}

function utf8Decode(bytes: Uint8Array): string {
  return new TextDecoder().decode(bytes)
}

/** Light XOR mask so the raw words aren't plain base64 in the URL */
function xorMask(bytes: Uint8Array, key: number): Uint8Array {
  const out = new Uint8Array(bytes.length)
  for (let i = 0; i < bytes.length; i++) {
    out[i] = bytes[i] ^ ((key + i * 17) & 0xff)
  }
  return out
}

function toWire(puzzle: Puzzle): WirePuzzle {
  const cats = puzzle.categories.map(
    (c) =>
      [c.title, c.difficulty, c.words[0], c.words[1], c.words[2], c.words[3]] as [
        string,
        Difficulty,
        string,
        string,
        string,
        string,
      ],
  )
  return [puzzle.title ?? '', cats[0], cats[1], cats[2], cats[3]]
}

function fromWire(wire: WirePuzzle): Puzzle {
  const [title, ...cats] = wire
  const categories = cats.map(([catTitle, difficulty, ...words]) => ({
    title: catTitle,
    difficulty,
    words: words as [string, string, string, string],
  })) as [Category, Category, Category, Category]
  return title ? { title, categories } : { categories }
}

export function encodePuzzle(puzzle: Puzzle): string {
  const json = JSON.stringify(toWire(puzzle))
  const raw = utf8Encode(json)
  const masked = xorMask(raw, 0x5a)
  return toBase64Url(masked)
}

export function decodePuzzle(encoded: string): Puzzle | null {
  try {
    const masked = fromBase64Url(encoded)
    const raw = xorMask(masked, 0x5a)
    const json = utf8Decode(raw)
    const wire = JSON.parse(json) as WirePuzzle
    if (!Array.isArray(wire) || wire.length !== 5) return null
    const puzzle = fromWire(wire)
    if (!validatePuzzle(puzzle)) return null
    return puzzle
  } catch {
    return null
  }
}

export function validatePuzzle(puzzle: Puzzle): boolean {
  if (!puzzle.categories || puzzle.categories.length !== 4) return false
  const allWords: string[] = []
  const diffs = new Set<number>()
  for (const cat of puzzle.categories) {
    if (!cat.title?.trim()) return false
    if (!cat.words || cat.words.length !== 4) return false
    if (![0, 1, 2, 3].includes(cat.difficulty)) return false
    diffs.add(cat.difficulty)
    for (const w of cat.words) {
      const word = w?.trim()
      if (!word) return false
      allWords.push(word.toUpperCase())
    }
  }
  if (diffs.size !== 4) return false
  if (new Set(allWords).size !== 16) return false
  return true
}

export function buildShareUrl(puzzle: Puzzle): string {
  const code = encodePuzzle(puzzle)
  return `${window.location.origin}${window.location.pathname}#/play/${code}`
}
