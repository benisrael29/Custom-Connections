import type { Puzzle } from '../types'
import { useGame } from '../hooks/useGame'
import { WordTile } from './WordTile'
import { SolvedRow } from './SolvedRow'
import { MistakesDots } from './MistakesDots'
import { Link } from 'react-router-dom'

type Props = {
  puzzle: Puzzle
}

export function GameBoard({ puzzle }: Props) {
  const {
    remaining,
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
  } = useGame(puzzle)

  const toastMessage =
    toast === 'one-away'
      ? 'One away…'
      : toast === 'already'
        ? 'Already guessed'
        : toast === 'wrong'
          ? 'Not quite'
          : null

  return (
    <div className="game">
      {puzzle.title && <h2 className="game__subtitle">{puzzle.title}</h2>}

      <div className="game__toast-slot" aria-live="polite">
        {toastMessage && (
          <div className={`game__toast game__toast--${toast}`}>{toastMessage}</div>
        )}
      </div>

      <div className="game__board">
        {solved.map((cat, i) => (
          <SolvedRow key={cat.title + cat.difficulty} category={cat} index={i} />
        ))}

        {status === 'playing' && (
          <div
            key={shuffleKey}
            className={`game__grid${shake ? ' shake' : ''}${celebrating.length ? ' celebrating' : ''}`}
          >
            {remaining.map((word, i) => (
              <WordTile
                key={`${shuffleKey}-${word}`}
                word={word}
                index={i}
                selected={selected.includes(word)}
                celebrating={celebrating.includes(word)}
                celebrateColor={celebrateColor}
                disabled={busy}
                onClick={() => toggleWord(word)}
              />
            ))}
          </div>
        )}
      </div>

      {status === 'playing' && (
        <>
          <MistakesDots mistakes={mistakes} />
          <div className="game__controls">
            <button
              type="button"
              className="btn"
              onClick={shuffleBoard}
              disabled={busy}
            >
              Shuffle
            </button>
            <button
              type="button"
              className="btn"
              onClick={deselectAll}
              disabled={busy || selected.length === 0}
            >
              Deselect
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={submit}
              disabled={busy || selected.length !== 4}
            >
              Submit
            </button>
          </div>
        </>
      )}

      {status !== 'playing' && (
        <div className={`game__end game__end--${status}`}>
          <p className="game__end-title">
            {status === 'won' ? 'Nice work!' : 'So close.'}
          </p>
          <p className="game__end-copy">
            {status === 'won'
              ? 'You found every group.'
              : 'The remaining groups have been revealed.'}
          </p>
          <div className="game__controls">
            <Link to="/create" className="btn btn--primary">
              Create your own
            </Link>
            <Link to="/" className="btn">
              Home
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
