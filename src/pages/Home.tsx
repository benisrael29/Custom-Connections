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
          Build a four-group word puzzle, tuck it into a link, and send it to a
          friend.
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
        <h2 className="section-title">How it works</h2>
        <ol className="how-list">
          <li>Create four categories of four words each.</li>
          <li>Get a shareable URL with the puzzle masked inside.</li>
          <li>
            Friend opens the link, finds the groups, and has four mistakes.
          </li>
        </ol>
      </section>
    </div>
  )
}
