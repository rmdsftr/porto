import { useLayoutEffect, useState, type RefObject } from 'react'

export type BookSize = {
  width: number
  height: number
  spread: boolean
}

const MAX_HEIGHT = 880

function fit(desk: HTMLElement): BookSize {
  const { clientWidth, clientHeight } = desk
  const compact = clientWidth < 720
  const height = Math.min(clientHeight - (compact ? 14 : 26), MAX_HEIGHT)
  const spread = clientWidth >= 900 && clientWidth > clientHeight
  const width = spread
    ? Math.min(height * 0.76, (clientWidth - 96) / 2, 660)
    : Math.min(height * 0.8, clientWidth - (compact ? 28 : 112))
  return { width: Math.floor(width), height: Math.floor(height), spread }
}

export function useBookSize(desk: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState<BookSize | null>(null)

  useLayoutEffect(() => {
    const element = desk.current
    if (!element) return

    const update = () => {
      const next = fit(element)
      setSize((current) =>
        current && current.width === next.width && current.height === next.height && current.spread === next.spread
          ? current
          : next,
      )
    }

    let timer = 0
    update()
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(update, 180)
    })
    observer.observe(element)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [desk])

  return size
}
