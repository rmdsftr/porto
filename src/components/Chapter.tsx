import type { ReactNode } from 'react'
import LazySection from './LazySection'
import { chapters, type ChapterId } from '../data/navigation'

type ChapterProps = {
  id: ChapterId
  subtitle: string
  raised?: boolean
  children: ReactNode
}

export default function Chapter({ id, subtitle, raised, children }: ChapterProps) {
  const { numeral, subject, title } = chapters[id]
  const titleId = `${id}-title`

  return (
    <LazySection id={id} className={raised ? 'chapter chapter-raised' : 'chapter'} labelledBy={titleId}>
      <div className="container">
        <header className="chapter-head">
          <p className="chapter-label">
            Chapter {numeral} · {subject}
          </p>
          <h2 id={titleId} className="chapter-title">
            {title}
          </h2>
          <p className="chapter-subtitle">{subtitle}</p>
        </header>
        {children}
      </div>
    </LazySection>
  )
}
