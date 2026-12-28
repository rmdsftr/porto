import { useContext, useEffect, useId, useRef, useState, type ComponentPropsWithoutRef } from 'react'
import { flushSync } from 'react-dom'
import { Link, useLocation } from 'react-router'
import Icon from './Icon'
import { OpenPage } from './book/pageNumbers'
import { chapters } from '../data/navigation'

type ChapterLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
  chapter: string
}

function ChapterLink({ chapter, ...props }: ChapterLinkProps) {
  const inBook = useLocation().pathname === '/'
  return inBook ? <a href={`#${chapter}`} {...props} /> : <Link to={`/#${chapter}`} {...props} />
}

export default function Bookmark({ chapter }: { chapter?: string }) {
  const bookmark = useRef<HTMLElement>(null)
  const list = useId()
  const openPage = useContext(OpenPage)
  const [unrolledAt, setUnrolledAt] = useState<number | null>(null)
  const unrolled = unrolledAt !== null
  if (unrolled && unrolledAt !== openPage) setUnrolledAt(null)

  useEffect(() => {
    if (!unrolled) return
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !bookmark.current?.contains(event.target)) setUnrolledAt(null)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setUnrolledAt(null)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [unrolled])

  return (
    <nav ref={bookmark} className={unrolled ? 'bookmark unrolled' : 'bookmark'} aria-label="Main">
      <button
        type="button"
        className="bookmark-toggle"
        aria-label={unrolled ? 'Close menu' : 'Open menu'}
        aria-expanded={unrolled}
        aria-controls={list}
        onClick={() => setUnrolledAt(unrolled ? null : openPage)}
      >
        <Icon name={unrolled ? 'close' : 'menu'} size={16} />
      </button>
      <div className="bookmark-cloth">
        <ul id={list}>
          {Object.entries(chapters).map(([id, { numeral, subject }]) => (
            <li key={id}>
              <ChapterLink
                chapter={id}
                aria-current={id === chapter ? 'true' : undefined}
                onClick={() => flushSync(() => setUnrolledAt(null))}
              >
                <span className="bookmark-numeral">{numeral}</span>
                {subject}
              </ChapterLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
