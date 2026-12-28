import type { TimelineItem } from '../../types/profile'

type EntryProps = {
  item: TimelineItem
  heading?: string
}

export default function TimelineEntry({ item, heading }: EntryProps) {
  return (
    <>
      {heading && <h3 className="category-title">{heading}</h3>}
      <article className="entry">
        <p className="entry-period">{item.period}</p>
        <h4 className="entry-title">{item.title}</h4>
        <p className="entry-place">{item.place}</p>
        {item.description && <p className="entry-description">{item.description}</p>}
      </article>
    </>
  )
}
