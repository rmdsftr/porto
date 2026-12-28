import { chapters, type ChapterId } from '../data/navigation'

type ChapterHeadProps = {
  id: ChapterId
  subtitle: string
}

export default function ChapterHead({ id, subtitle }: ChapterHeadProps) {
  const { numeral, subject, title } = chapters[id]

  return (
    <header className="chapter-head">
      <p className="chapter-label">
        Chapter {numeral} · {subject}
      </p>
      <h2 className="chapter-title">{title}</h2>
      <p className="chapter-subtitle">{subtitle}</p>
    </header>
  )
}
