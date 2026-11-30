import { Link } from 'react-router-dom'
import { encodePuzzle } from '../lib/encoding'
import type { Puzzle } from '../types'

const DEMO: Puzzle = {
  title: 'Sample Board',
  categories: [
    {
      title: 'UNITS OF LENGTH',
      difficulty: 0,
      words: ['FOOT', 'INCH', 'YARD', 'MILE'],
    },
    {
      title: 'WRITING IMPLEMENTS',
      difficulty: 1,
      words: ['PEN', 'PENCIL', 'CHALK', 'CRAYON'],
    },
    {
      title: 'CARDINAL DIRECTIONS',
      difficulty: 2,
      words: ['NORTH', 'SOUTH', 'EAST', 'WEST'],
    },
    {
      title: 'TREE TYPES',
      difficulty: 3,
      words: ['OAK', 'PINE', 'MAPLE', 'BIRCH'],
    },
  ],
}

export function Home() {
  const demoPath = `/play/${encodePuzzle(DEMO)}`

  return (
    <div className="page home">
      <header className="brand-block">
        <p className="brand-mark">Custom</p>
        <h1 className="brand-title">Connections</h1>
        <p className="brand-tag">
          Group words that share a common thread — then send your own puzzle to
          a friend.
        </p>
      </header>

      <div className="home__actions">
        <Link to="/create" className="btn btn--primary btn--lg">
          Create Connection
        </Link>
        <Link to={demoPath} className="btn btn--lg">
          Try a sample
        </Link>
      </div>

      <section className="how-it-works">
        <h2 className="section-title">How to play</h2>
        <ol className="how-list">
          <li>Find groups of four items that share something in common.</li>
          <li>Select four items and tap Submit to check if they match.</li>
          <li>Find all four groups before you run out of mistakes.</li>
        </ol>
      </section>
    </div>
  )
}
