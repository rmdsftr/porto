type ChipsProps = {
  items: string[]
  label: string
}

export default function Chips({ items, label }: ChipsProps) {
  return (
    <ul className="chips" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  )
}
