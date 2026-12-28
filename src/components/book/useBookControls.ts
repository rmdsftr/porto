import { useEffect, type RefObject } from 'react'
import type { Binding } from './binding'
import { isChapter } from './blocks'

type Controls = {
  stage: RefObject<HTMLElement | null>
  binding: RefObject<Binding | null>
  openAt: (id: string) => void
}

const ALIGNED = 4
const GESTURE_PAUSE = 140
const REPEAT_AFTER = 1500

const isAligned = (stage: HTMLElement) => Math.abs(stage.getBoundingClientRect().top) <= ALIGNED

function whenArrived(callback: () => void) {
  const arrival = new AbortController()
  const arrive = () => {
    if (arrival.signal.aborted) return
    arrival.abort()
    callback()
  }
  window.addEventListener('scrollend', arrive, { signal: arrival.signal })
  const timer = window.setTimeout(arrive, 900)
  return () => {
    window.clearTimeout(timer)
    arrival.abort()
  }
}

export function useBookControls({ stage, binding, openAt }: Controls) {
  useEffect(() => {
    let cancelArrival = () => {}

    const followLink = (event: MouseEvent) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      const hash = link ? link.hash.slice(1) : ''
      const id = hash === 'top' ? 'cover' : hash
      if (!stage.current || (id !== 'cover' && !isChapter(id))) return

      event.preventDefault()
      cancelArrival()
      if (isAligned(stage.current)) {
        openAt(id)
        return
      }
      cancelArrival = whenArrived(() => openAt(id))
      stage.current.scrollIntoView()
    }

    const followHash = () => {
      const id = window.location.hash.slice(1)
      if (isChapter(id)) openAt(id)
    }

    document.addEventListener('click', followLink)
    window.addEventListener('hashchange', followHash)
    return () => {
      cancelArrival()
      document.removeEventListener('click', followLink)
      window.removeEventListener('hashchange', followHash)
    }
  }, [stage, openAt])

  useEffect(() => {
    let lastWheel = 0
    let lastTurn = 0
    let travelling = false
    let cancelTravel = () => {}

    const travelTo = (top: number) => {
      travelling = true
      cancelTravel = whenArrived(() => {
        travelling = false
      })
      window.scrollTo({ top })
    }

    const turnByWheel = (event: WheelEvent) => {
      if (travelling) {
        event.preventDefault()
        lastWheel = event.timeStamp
        return
      }
      const book = binding.current
      if (!book || !stage.current || event.ctrlKey) return

      const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      const direction = (sideways ? event.deltaX : event.deltaY) > 0 ? 1 : -1
      if (!isAligned(stage.current)) {
        if (direction === -1 && !sideways) {
          event.preventDefault()
          lastTurn = event.timeStamp
          lastWheel = event.timeStamp
          travelTo(0)
        }
        return
      }

      const now = event.timeStamp
      const sameGesture = now - lastWheel <= GESTURE_PAUSE && now - lastTurn < REPEAT_AFTER
      lastWheel = now
      event.preventDefault()

      if (book.isBusy() || sameGesture) return
      if (book.canTurn(direction)) {
        lastTurn = now
        book.turn(direction)
      } else if (direction === 1 && !sideways) {
        travelTo(document.documentElement.scrollHeight)
      }
    }

    const turnByKey = (event: KeyboardEvent) => {
      const book = binding.current
      if (!book || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || !stage.current) return
      const opensCover = book.isClosed() && (event.key === 'ArrowDown' || event.key === 'PageDown')
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && !opensCover) return
      const { top, height } = stage.current.getBoundingClientRect()
      if (Math.abs(top) > height / 2) return
      event.preventDefault()
      if (event.repeat && book.isBusy()) return
      book.turn(event.key === 'ArrowLeft' ? -1 : 1)
    }

    window.addEventListener('wheel', turnByWheel, { passive: false })
    window.addEventListener('keydown', turnByKey)
    return () => {
      cancelTravel()
      window.removeEventListener('wheel', turnByWheel)
      window.removeEventListener('keydown', turnByKey)
    }
  }, [stage, binding])
}
