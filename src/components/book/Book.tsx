import { useCallback, useMemo, useRef, useState, type CSSProperties } from 'react'
import Icon from '../Icon'
import Shelves from '../Shelves'
import MeasuringPage from './MeasuringPage'
import BoundPages from './BoundPages'
import type { Binding } from './binding'
import { cover, type Block } from './blocks'
import { folio, OpenPage, PageNumbers } from './pageNumbers'
import { recallPlace, rememberPlace } from './place'
import { useBookControls } from './useBookControls'
import { useBookSize, type BookSize } from './useBookSize'
import { profile } from '../../data/profile'
import './book.css'

type Edition = {
  key: string
  size: BookSize
  pages: Block[][]
  startPage: number
}

const findPage = (pages: Block[][], id: string) =>
  Math.max(
    0,
    pages.findIndex((page) => page.some((block) => block.id === id)),
  )

export default function Book() {
  const stage = useRef<HTMLElement>(null)
  const desk = useRef<HTMLDivElement>(null)
  const volume = useRef<HTMLDivElement>(null)
  const binding = useRef<Binding | null>(null)
  const requested = useRef<Block | null>(null)
  const size = useBookSize(desk)
  const [measured, setMeasured] = useState<BookSize | null>(null)
  const [edition, setEdition] = useState<Edition | null>(null)
  const [current, setCurrent] = useState(0)

  const publish = useCallback(
    (pages: Block[][], settled: boolean) => {
      if (!size) return
      const bound = [[cover], ...pages, ...(size.spread && pages.length % 2 === 1 ? [[]] : [])]
      const key = [size.width, size.height, ...bound.map((page) => page.map((block) => block.id).join())].join('|')
      const found = findPage(bound, recallPlace())
      const startPage = size.spread && found > 0 ? found - ((found - 1) % 2) : found
      setEdition((previous) => (previous?.key === key ? previous : { key, size, pages: bound, startPage }))
      setCurrent((page) => (settled ? page : startPage))
      if (settled) setMeasured(size)
    },
    [size],
  )

  const pageNumbers = useMemo(
    () =>
      Object.fromEntries(
        (edition?.pages ?? []).flatMap((page, leaf) => page.map((block) => [block.id, leaf - 1] as const)),
      ),
    [edition],
  )

  const handleTurn = (page: number) => {
    setCurrent(page)
    const block = requested.current ?? edition?.pages[page][0]
    requested.current = null
    if (block) rememberPlace(block.id, block.chapter)
  }

  const showCover = (openness: number) => {
    volume.current?.style.setProperty('--open', String(openness))
  }

  const openAt = useCallback(
    (id: string) => {
      const block = edition?.pages.flat().find((candidate) => candidate.id === id)
      if (!edition || !block || !binding.current) return
      binding.current.settle()
      requested.current = block
      if (binding.current.goTo(findPage(edition.pages, id))) return
      requested.current = null
      rememberPlace(block.id, block.chapter)
    },
    [edition],
  )

  useBookControls({ stage, binding, openAt })

  const spread = edition?.size.spread ?? false
  const last = (edition?.pages.filter((page) => page.length > 0).length ?? 1) - 1
  const facing = spread && current > 0 ? [current, current + 1] : [current]
  const shown = facing.filter((leaf) => leaf <= last)
  const progress = last > 1 ? Math.min(1, Math.max(0, current - 1) / Math.max(1, last - facing.length)) : 0

  return (
    <PageNumbers value={pageNumbers}>
      <section ref={stage} id="book" className="book-stage" aria-label={profile.library.title}>
        <Shelves />
        {size && measured !== size && <MeasuringPage size={size} onMeasure={publish} />}

        <div ref={desk} className="book-desk">
          {edition && (
            <div
              key={edition.key}
              ref={volume}
              className={spread ? 'book book-spread' : 'book'}
              style={
                {
                  width: edition.size.width * (spread ? 2 : 1),
                  height: edition.size.height,
                  '--open': edition.startPage === 0 ? 0 : 1,
                  '--progress': progress,
                } as CSSProperties
              }
            >
              <OpenPage value={current}>
                <BoundPages
                  pages={edition.pages}
                  size={edition.size}
                  startPage={edition.startPage}
                  bindingRef={binding}
                  onTurn={handleTurn}
                  onOpen={showCover}
                />
              </OpenPage>
            </div>
          )}
        </div>

        <div className="book-controls">
          {edition && (
            <>
              <button
                type="button"
                className="icon-btn"
                aria-label="Previous page"
                disabled={current === 0}
                onClick={() => binding.current?.turn(-1)}
              >
                <Icon name="arrowLeft" size={18} />
              </button>
              <p className="book-position" aria-live="polite">
                {current === 0 ? 'Cover' : `${shown.map(folio).join(' – ')} / ${folio(last)}`}
              </p>
              <button
                type="button"
                className="icon-btn"
                aria-label="Next page"
                disabled={current + facing.length > edition.pages.length - 1}
                onClick={() => binding.current?.turn(1)}
              >
                <Icon name="arrowRight" size={18} />
              </button>
            </>
          )}
        </div>
      </section>
    </PageNumbers>
  )
}
