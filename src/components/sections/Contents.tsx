import { useContext } from 'react'
import Ornament from '../Ornament'
import { PageNumbers } from '../book/pageNumbers'
import { chapters } from '../../data/navigation'

export default function Contents() {
  const pageNumbers = useContext(PageNumbers)

  return (
    <div className="contents">
      <header className="contents-head">
        <h2 className="contents-title">Contents</h2>
        <Ornament />
      </header>

      <ol>
        {Object.entries(chapters).map(([id, chapter]) => (
          <li key={id}>
            <a href={`#${id}`} className="contents-row">
              <span className="contents-numeral">{chapter.numeral}</span>
              <span className="contents-entry">
                <span className="contents-entry-title">{chapter.title}</span>
                <span className="contents-entry-subject">{chapter.subject}</span>
              </span>
              <span className="contents-leader" aria-hidden="true" />
              <span className="contents-page">{pageNumbers[id]}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}
