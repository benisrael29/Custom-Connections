import { Link, useParams } from 'react-router-dom'
import { GameBoard } from '../components/GameBoard'
import { decodePuzzle } from '../lib/encoding'

export function Play() {
  const { code } = useParams<{ code: string }>()
  const puzzle = code ? decodePuzzle(code) : null

  if (!puzzle) {
    return (
      <div className="page play">
        <header className="page-header">
          <Link to="/" className="back-link">
            ← Home
          </Link>
          <h1 className="page-title">Broken link</h1>
          <p className="page-copy">
            This URL doesn&apos;t contain a valid masked puzzle.
          </p>
        </header>
        <div className="game__controls">
          <Link to="/create" className="btn btn--primary">
            Create Connection
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page play">
      <header className="page-header">
        <Link to="/" className="back-link">
          ← Home
        </Link>
        <h1 className="page-title">Connections</h1>
        <p className="page-copy">
          Create four groups of four. You get four mistakes.
        </p>
      </header>
      <GameBoard puzzle={puzzle} />
      <p className="play__create-hint">
        Want to send one back?{' '}
        <Link to="/create" className="inline-link">
          Create Connection
        </Link>
      </p>
    </div>
  )
}
