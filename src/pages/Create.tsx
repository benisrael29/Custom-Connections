import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { buildShareUrl, encodePuzzle, validatePuzzle } from '../lib/encoding'
import type { Difficulty, Puzzle } from '../types'
import { DIFFICULTY_COLORS, DIFFICULTY_LABELS } from '../types'

type DraftCategory = {
  title: string
  words: [string, string, string, string]
  difficulty: Difficulty
}

const emptyCat = (difficulty: Difficulty): DraftCategory => ({
  title: '',
  words: ['', '', '', ''],
  difficulty,
})

export function Create() {
  const navigate = useNavigate()
  const [puzzleTitle, setPuzzleTitle] = useState('')
  const [categories, setCategories] = useState<DraftCategory[]>([
    emptyCat(0),
    emptyCat(1),
    emptyCat(2),
    emptyCat(3),
  ])
  const [shareUrl, setShareUrl] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const draftPuzzle: Puzzle = useMemo(
    () => ({
      title: puzzleTitle.trim() || undefined,
      categories: categories.map((c) => ({
        title: c.title.trim().toUpperCase(),
        difficulty: c.difficulty,
        words: c.words.map((w) => w.trim().toUpperCase()) as [
          string,
          string,
          string,
          string,
        ],
      })) as Puzzle['categories'],
    }),
    [categories, puzzleTitle],
  )

  const updateCategory = (index: number, patch: Partial<DraftCategory>) => {
    setCategories((prev) =>
      prev.map((c, i) => (i === index ? { ...c, ...patch } : c)),
    )
    setShareUrl('')
    setError('')
  }

  const updateWord = (catIndex: number, wordIndex: number, value: string) => {
    setCategories((prev) =>
      prev.map((c, i) => {
        if (i !== catIndex) return c
        const words = [...c.words] as [string, string, string, string]
        words[wordIndex] = value
        return { ...c, words }
      }),
    )
    setShareUrl('')
    setError('')
  }

  const handleGenerate = () => {
    if (!validatePuzzle(draftPuzzle)) {
      setError(
        'Need four unique categories, four unique words each, and one of every difficulty.',
      )
      return
    }
    const url = buildShareUrl(draftPuzzle)
    setShareUrl(url)
    setError('')
  }

  const handleCopy = async () => {
    if (!shareUrl) return
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setError('Could not copy — select the link and copy manually.')
    }
  }

  const handlePlay = () => {
    if (!validatePuzzle(draftPuzzle)) {
      setError(
        'Need four unique categories, four unique words each, and one of every difficulty.',
      )
      return
    }
    navigate(`/play/${encodePuzzle(draftPuzzle)}`)
  }

  return (
    <div className="page create">
      <header className="page-header">
        <Link to="/" className="back-link">
          ← Home
        </Link>
        <h1 className="page-title">Create Connection</h1>
        <p className="page-copy">
          Fill four groups. Yellow is easiest, purple is hardest.
        </p>
      </header>

      <label className="field">
        <span className="field__label">Puzzle title (optional)</span>
        <input
          className="field__input"
          value={puzzleTitle}
          onChange={(e) => {
            setPuzzleTitle(e.target.value)
            setShareUrl('')
          }}
          placeholder="e.g. Friday challenge"
          maxLength={48}
        />
      </label>

      <div className="create__cats">
        {categories.map((cat, ci) => (
          <fieldset
            key={cat.difficulty}
            className="cat-panel"
            style={{
              ['--cat-color' as string]: DIFFICULTY_COLORS[cat.difficulty],
              ['--i' as string]: ci,
            }}
          >
            <legend className="cat-panel__legend">
              {DIFFICULTY_LABELS[cat.difficulty]}
            </legend>
            <label className="field">
              <span className="field__label">Category name</span>
              <input
                className="field__input"
                value={cat.title}
                onChange={(e) => updateCategory(ci, { title: e.target.value })}
                placeholder="e.g. Tree types"
                maxLength={40}
              />
            </label>
            <div className="cat-panel__words">
              {cat.words.map((word, wi) => (
                <input
                  key={wi}
                  className="field__input field__input--word"
                  value={word}
                  onChange={(e) => updateWord(ci, wi, e.target.value)}
                  placeholder={`Word ${wi + 1}`}
                  maxLength={24}
                />
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="game__controls create__actions">
        <button type="button" className="btn btn--primary" onClick={handleGenerate}>
          Generate link
        </button>
        <button type="button" className="btn" onClick={handlePlay}>
          Play it yourself
        </button>
      </div>

      {shareUrl && (
        <div className="share-box">
          <p className="share-box__label">Share this masked URL</p>
          <div className="share-box__row">
            <input className="field__input share-box__input" readOnly value={shareUrl} />
            <button type="button" className="btn btn--primary" onClick={handleCopy}>
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
