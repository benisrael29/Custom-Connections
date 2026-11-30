type Props = {
  word: string
  selected: boolean
  celebrating?: boolean
  celebrateColor?: string | null
  index?: number
  disabled?: boolean
  onClick: () => void
}

export function WordTile({
  word,
  selected,
  celebrating,
  celebrateColor,
  index = 0,
  disabled,
  onClick,
}: Props) {
  const classes = [
    'word-tile',
    selected ? 'selected' : '',
    celebrating ? 'celebrating' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      style={{
        ['--i' as string]: index,
        ...(celebrating && celebrateColor
          ? { ['--celebrate' as string]: celebrateColor }
          : {}),
      }}
    >
      <span className="word-tile__label">{word}</span>
    </button>
  )
}
