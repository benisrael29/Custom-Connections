import { useCallback, useMemo, useRef, useState } from 'react'
import type { Category, Puzzle } from '../types'
import { MAX_MISTAKES } from '../types'

export type GameStatus = 'playing' | 'won' | 'lost'
export type ToastKind = 'one-away' | 'already' | 'wrong' | null

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function guessKey(words: string[]): string {
  return [...words].map((w) => w.toUpperCase()).sort().join('|')
}

export function useGame(puzzle: Puzzle) {
  const wordToCategory = useMemo(() => {
    const map = new Map<string, Category>()
    for (const cat of puzzle.categories) {
      for (const w of cat.words) {
        map.set(w.toUpperCase(), cat)
      }
    }
    return map
  }, [puzzle])

  const allWords = useMemo(
    () => puzzle.categories.flatMap((c) => c.words.map((w) => w.toUpperCase())),
    [puzzle],
  )

  const [board, setBoard] = useState(() => shuffle(allWords))
  const [selected, setSelected] = useState<string[]>([])
  const [solved, setSolved] = useState<Category[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [guessHistory, setGuessHistory] = useState<string[]>([])
  const [status, setStatus] = useState<GameStatus>('playing')
  const [toast, setToast] = useState<ToastKind>(null)
  const [shake, setShake] = useState(false)
  const [celebrating, setCelebrating] = useState<string[]>([])
  const [celebrateColor, setCelebrateColor] = useState<string | null>(null)
  const [shuffleKey, setShuffleKey] = useState(0)
  const [busy, setBusy] = useState(false)
  const timers = useRef<number[]>([])

  const later = useCallback(
    (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms)
      timers.current.push(id)
    },
    [],
  )

  const showToast = useCallback((kind: ToastKind) => {
    setToast(kind)
    const id = window.setTimeout(() => setToast(null), 1700)
    timers.current.push(id)
  }, [])

  const toggleWord = useCallback(
    (word: string) => {
      if (status !== 'playing' || busy) return
      setSelected((prev) => {
        if (prev.includes(word)) return prev.filter((w) => w !== word)
        if (prev.length >= 4) return prev
        return [...prev, word]
      })
    },
    [status, busy],
  )

  const deselectAll = useCallback(() => {
    if (busy) return
    setSelected([])
  }, [busy])

  const shuffleBoard = useCallback(() => {
    if (busy) return
    setBoard((prev) => shuffle(prev))
    setSelected([])
    setShuffleKey((k) => k + 1)
  }, [busy])

  const submit = useCallback(() => {
    if (status !== 'playing' || busy || selected.length !== 4) return

    const key = guessKey(selected)
    if (guessHistory.includes(key)) {
      showToast('already')
      return
    }

    const cats = selected.map((w) => wordToCategory.get(w)!)
    const allSame = cats.every((c) => c === cats[0])

    if (allSame) {
      const category = cats[0]
      const upperWords = category.words.map((w) => w.toUpperCase())
      setBusy(true)
      setCelebrating(selected)
      setCelebrateColor(
        ['#f9df6d', '#a0c35a', '#b0c4ef', '#ba81c5'][category.difficulty],
      )
      setGuessHistory((h) => [...h, key])

      later(() => {
        const nextSolved = [...solved, category].sort(
          (a, b) => a.difficulty - b.difficulty,
        )
        setSolved(nextSolved)
        setBoard((prev) => prev.filter((w) => !upperWords.includes(w)))
        setSelected([])
        setCelebrating([])
        setCelebrateColor(null)
        setBusy(false)
        if (nextSolved.length === 4) setStatus('won')
      }, 620)
      return
    }

    const counts = new Map<Category, number>()
    for (const c of cats) counts.set(c, (counts.get(c) ?? 0) + 1)
    const isOneAway = [...counts.values()].some((n) => n === 3)

    setGuessHistory((h) => [...h, key])
    const nextMistakes = mistakes + 1
    setMistakes(nextMistakes)
    setShake(true)
    later(() => setShake(false), 520)

    if (isOneAway) showToast('one-away')
    else showToast('wrong')

    if (nextMistakes >= MAX_MISTAKES) {
      setBusy(true)
      later(() => {
        setStatus('lost')
        setSelected([])
        const unsolved = puzzle.categories
          .filter((c) => !solved.includes(c))
          .sort((a, b) => a.difficulty - b.difficulty)
        setSolved([...solved, ...unsolved])
        setBoard([])
        setBusy(false)
      }, 650)
    }
  }, [
    status,
    busy,
    selected,
    guessHistory,
    wordToCategory,
    solved,
    mistakes,
    showToast,
    puzzle.categories,
    later,
  ])

  return {
    remaining: board,
    selected,
    solved,
    mistakes,
    status,
    toast,
    shake,
    celebrating,
    celebrateColor,
    shuffleKey,
    busy,
    toggleWord,
    deselectAll,
    shuffleBoard,
    submit,
    puzzle,
  }
}
