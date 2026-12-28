import { useLayoutEffect, useRef } from 'react'
import { blocks, type Block } from './blocks'
import type { BookSize } from './useBookSize'

type MeasuringPageProps = {
  size: BookSize
  onMeasure: (pages: Block[][], settled: boolean) => void
}

type Measured = {
  block: Block
  height: number
}

const stackHeight = (items: Measured[], gap: number) =>
  items.reduce((sum, item) => sum + item.height, 0) + gap * Math.max(0, items.length - 1)

function fillPages(items: Measured[], room: number, gap: number) {
  const pages: Measured[][] = []
  for (const item of items) {
    const page = pages.at(-1)
    if (page && stackHeight([...page, item], gap) <= room) page.push(item)
    else pages.push([item])
  }
  return pages
}

function balancePages(items: Measured[], room: number, gap: number) {
  let pages = fillPages(items, room, gap)
  let tighter = room
  while (tighter > 0) {
    tighter -= 12
    const candidate = fillPages(items, tighter, gap)
    if (candidate.length > pages.length) break
    pages = candidate
  }
  return pages
}

function paginate(body: HTMLElement, pageHeight: number) {
  const style = getComputedStyle(body)
  const room = pageHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
  const gap = parseFloat(style.rowGap)
  const chapters = new Map<string, Measured[]>()

  blocks.forEach((block, i) => {
    const height = body.children[i].getBoundingClientRect().height
    chapters.set(block.chapter, [...(chapters.get(block.chapter) ?? []), { block, height }])
  })

  return [...chapters.values()].flatMap((items) => {
    const plates = items.filter(({ block }) => block.plate).map((item) => [item])
    const flowing = items.filter(({ block }) => !block.plate)
    return [...plates, ...balancePages(flowing, room, gap)].map((page) => page.map(({ block }) => block))
  })
}

export default function MeasuringPage({ size, onMeasure }: MeasuringPageProps) {
  const body = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    let active = true
    const measure = (settled: boolean) => {
      if (active && body.current) onMeasure(paginate(body.current, size.height), settled)
    }
    measure(false)
    document.fonts.ready.then(() => measure(true))
    return () => {
      active = false
    }
  }, [size, onMeasure])

  return (
    <div className="page paper page-measuring" style={{ width: size.width, height: size.height }} aria-hidden="true" inert>
      <div ref={body} className="page-body">
        {blocks.map((block) => (
          <div key={block.id} className="page-block">
            {block.content}
          </div>
        ))}
      </div>
    </div>
  )
}
