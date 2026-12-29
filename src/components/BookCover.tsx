import { volumeLabel } from '../data/project'

const COVER_COLORS = 4

type BookCoverProps = {
  index: number
  title: string
}

export default function BookCover({ index, title }: BookCoverProps) {
  return (
    <div className="cover" data-cover={index % COVER_COLORS} aria-hidden="true">
      <div className="cover-frame">
        <span className="cover-label">{volumeLabel(index)}</span>
        <span className="cover-title">{title}</span>
        <span className="cover-rule" />
      </div>
    </div>
  )
}
