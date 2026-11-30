import { MAX_MISTAKES } from '../types'

type Props = {
  mistakes: number
}

export function MistakesDots({ mistakes }: Props) {
  const remaining = MAX_MISTAKES - mistakes
  return (
    <div className="mistakes" aria-label={`${remaining} mistakes remaining`}>
      <span className="mistakes__label">Mistakes Remaining:</span>
      <div className="mistakes__dots">
        {Array.from({ length: MAX_MISTAKES }, (_, i) => {
          const spent = i >= remaining
          return (
            <span
              key={i}
              className={`mistakes__dot${spent ? ' spent' : ' live'}`}
              style={{ ['--i' as string]: i }}
            />
          )
        })}
      </div>
    </div>
  )
}
