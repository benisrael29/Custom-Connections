import type { Category } from '../types'
import { DIFFICULTY_COLORS } from '../types'

type Props = {
  category: Category
  index?: number
}

export function SolvedRow({ category, index = 0 }: Props) {
  const color = DIFFICULTY_COLORS[category.difficulty]
  return (
    <div
      className="solved-row"
      style={{
        ['--cat-color' as string]: color,
        ['--i' as string]: index,
      }}
      role="status"
    >
      <div className="solved-row__title">{category.title}</div>
      <div className="solved-row__words">
        {category.words.map((w) => w.toUpperCase()).join(', ')}
      </div>
    </div>
  )
}
