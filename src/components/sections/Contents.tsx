import LazySection from '../LazySection'
import Ornament from '../Ornament'
import { chapters } from '../../data/navigation'

export default function Contents() {
  return (
    <LazySection id="contents" className="contents" labelledBy="toc-title">
      <div className="container">
        <div className="contents-inner">
          <header className="contents-head">
            <h2 id="toc-title" className="contents-title">
              Contents
            </h2>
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
                  <span className="contents-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </LazySection>
  )
}
