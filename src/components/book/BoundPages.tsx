import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import Bookmark from '../Bookmark'
import Ornament from '../Ornament'
import { bindBook, type Binding } from './binding'
import type { Block } from './blocks'
import { folio } from './pageNumbers'
import type { BookSize } from './useBookSize'

type BoundPagesProps = {
  pages: Block[][]
  size: BookSize
  startPage: number
  bindingRef: RefObject<Binding | null>
  onTurn: (page: number) => void
  onOpen: (openness: number) => void
}

const makeLeaf = ([block]: Block[]) => {
  const leaf = document.createElement('div')
  leaf.className = block?.id === 'cover' ? 'page page-cover' : 'page paper'
  return leaf
}

function Page({ content, number, marked }: { content: Block[]; number: number; marked: boolean }) {
  if (content.length === 0) {
    return (
      <>
        <div className="page-body page-plate page-end">
          <Ornament />
        </div>
        {marked && <Bookmark />}
      </>
    )
  }
  if (content[0].id === 'cover') return content[0].content

  const { plate, chapter } = content[0]

  return (
    <>
      <div className={plate ? 'page-body page-plate' : 'page-body'}>
        {content.map((block) => (
          <div key={block.id} className="page-block">
            {block.content}
          </div>
        ))}
      </div>
      <p className="page-folio">{folio(number)}</p>
      {marked && <Bookmark chapter={chapter} />}
    </>
  )
}

export default function BoundPages({ pages, size, startPage, bindingRef, onTurn, onOpen }: BoundPagesProps) {
  const shelf = useRef<HTMLDivElement>(null)
  const [leaves] = useState(() => pages.map(makeLeaf))
  const [opening] = useState({ size, startPage })
  const notify = useRef({ onTurn, onOpen })

  useEffect(() => {
    notify.current = { onTurn, onOpen }
  }, [onTurn, onOpen])

  useLayoutEffect(() => {
    if (!shelf.current) return
    const bound = bindBook(shelf.current, leaves, {
      ...opening.size,
      startPage: opening.startPage,
      still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      onTurn: (page) => notify.current.onTurn(page),
      onOpen: (openness) => notify.current.onOpen(openness),
    })
    bindingRef.current = bound
    return () => {
      bindingRef.current = null
      bound.destroy()
    }
  }, [leaves, opening, bindingRef])

  return (
    <>
      <div ref={shelf} className="book-pages" />
      {leaves.map((leaf, i) =>
        createPortal(<Page content={pages[i]} number={i} marked={!size.spread || i % 2 === 0} />, leaf, String(i)),
      )}
    </>
  )
}
