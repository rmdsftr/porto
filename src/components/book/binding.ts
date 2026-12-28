import { PageFlip } from 'page-flip/dist/js/page-flip.module.js'
import { followPointer, type Direction } from './pointer'

type BindingOptions = {
  width: number
  height: number
  spread: boolean
  startPage: number
  still: boolean
  onTurn: (page: number) => void
  onOpen: (openness: number) => void
}

type Sheet = {
  direction: Direction
  fromTop: boolean
  origin: number
  movesCover: boolean
  travelled: number
  sway: number
  landing: number
}

export type Binding = {
  turn: (direction: Direction) => void
  goTo: (page: number) => boolean
  settle: () => void
  canTurn: (direction: Direction) => boolean
  isBusy: () => boolean
  isClosed: () => boolean
  destroy: () => void
}

const LIFT = 0.16
const HIDDEN_BEHIND_SPINE = 0.48
const SHORTEST_GLIDE = 280
const COVER_WEIGHT = 1.25

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const easeOut = (t: number) => 1 - (1 - t) ** 3

export function bindBook(shelf: HTMLElement, leaves: HTMLElement[], options: BindingOptions): Binding {
  const { width, height, spread, startPage, still, onTurn, onOpen } = options
  const host = document.createElement('div')
  host.classList.toggle('cover-away', startPage > 0)
  shelf.append(host)

  const book = new PageFlip(host, {
    width,
    height,
    size: 'fixed',
    startPage,
    showCover: true,
    autoSize: false,
    usePortrait: !spread,
    maxShadowOpacity: 0.36,
    useMouseEvents: false,
    showPageCorners: !still,
  })
  book.loadFromHTML(leaves)
  book.on('flip', ({ data }) => onTurn(data))

  const render = book.getRender()
  const controller = book.getFlipController()
  const collection = book.getPageCollection()
  const step = spread ? 2 : 1
  const duration = spread ? 1150 : 850
  const openings = spread ? 1 + Math.ceil((leaves.length - 1) / 2) : leaves.length

  let frame = 0
  let sheet: Sheet | null = null

  const pickSheet = collection.getFlippingPage.bind(collection)
  collection.getFlippingPage = (direction) =>
    !spread && direction === 0
      ? collection.getPage(sheet?.origin ?? collection.getCurrentSpreadIndex()).newTemporaryCopy()
      : pickSheet(direction)

  const firstPageOf = (opening: number) => (spread && opening > 0 ? opening * 2 - 1 : opening)

  const restOf = (direction: Direction) => (!spread && direction === -1 ? HIDDEN_BEHIND_SPINE : 0)

  const liftAt = (travelled: number) => Math.sin(Math.PI * travelled) * height * LIFT

  const swingCover = (swing: number, openness = swing) => {
    host.classList.toggle('cover-away', swing > 0.5)
    onOpen(openness)
  }

  const place = (next: Sheet) => {
    sheet = next
    const rect = book.getBoundsRect()
    const covered = (rect.width - 4) * next.travelled
    const rise = clamp(liftAt(next.travelled) + next.sway, 0, height - 4)
    controller.fold({
      x: next.direction === 1 ? rect.left + rect.width - 2 - covered : rect.left + 2 + covered,
      y: next.fromTop ? 2 + rise : height - 2 - rise,
    })
    if (next.movesCover) {
      const rest = restOf(next.direction)
      const progress = (next.travelled - rest) / (1 - rest)
      if (next.direction === 1) swingCover(next.travelled, progress)
      else swingCover(1 - next.travelled, 1 - progress)
    }
  }

  const dropSheet = () => {
    controller.stopMove()
    render.finishAnimation()
    collection
      .getPages()
      .slice(1)
      .forEach((page) => page.setDrawingDensity('soft'))
  }

  const settle = () => {
    if (!sheet) return
    cancelAnimationFrame(frame)
    place({ ...sheet, travelled: sheet.landing, sway: 0 })
    dropSheet()
    sheet = null
  }

  const glide = (landing: number, time: number, ease: (t: number) => number) => {
    if (!sheet) return
    const from = { ...sheet, landing }
    sheet = from
    if (still) {
      settle()
      return
    }

    const began = performance.now()
    const advance = (now: number) => {
      const progress = clamp((now - began) / time, 0, 1)
      if (progress === 1) {
        settle()
        return
      }
      const eased = ease(progress)
      place({
        ...from,
        travelled: from.travelled + (landing - from.travelled) * eased,
        sway: from.sway * (1 - eased),
      })
      frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
  }

  const canTurn = (direction: Direction) => {
    const target = collection.getCurrentSpreadIndex() + direction
    return target >= 0 && target < openings
  }

  const lift = (direction: Direction, fromTop: boolean, goal?: number) => {
    settle()
    if (!canTurn(direction)) return false
    dropSheet()
    const origin = collection.getCurrentSpreadIndex()
    const target = goal ?? origin + direction
    const rest = restOf(direction)
    collection.setCurrentSpreadIndex(target - direction)
    if (spread && origin === 0) collection.getPage(firstPageOf(target)).setDrawingDensity('hard')
    place({
      direction,
      fromTop,
      origin,
      movesCover: origin === 0 || target === 0,
      travelled: rest,
      sway: 0,
      landing: rest,
    })
    return true
  }

  const openAt = (opening: number) => {
    const direction = opening > collection.getCurrentSpreadIndex() ? 1 : -1
    if (still) {
      book.turnToPage(firstPageOf(opening))
      swingCover(opening === 0 ? 0 : 1)
      return
    }
    if (!lift(direction, false, opening)) return
    glide(1, sheet?.movesCover ? duration * COVER_WEIGHT : duration, easeInOut)
  }

  const turn = (direction: Direction) => {
    settle()
    if (canTurn(direction)) openAt(collection.getCurrentSpreadIndex() + direction)
  }

  const goTo = (page: number) => {
    settle()
    const target = collection.getSpreadIndexByPage(page)
    if (target === null || target === collection.getCurrentSpreadIndex()) return false
    openAt(target)
    return true
  }

  const isClosed = () => sheet === null && collection.getCurrentSpreadIndex() === 0

  const releasePointer = followPointer(host, {
    width: width * step,
    height,
    turn,
    lift,
    isClosed,
    peek: (point) => {
      if (sheet) return
      const { left, width: whole } = book.getBoundsRect()
      book.userMove({ x: left + whole - width * step + point.x, y: point.y }, false)
    },
    pull: (distance, rise) => {
      if (!sheet) return
      const rest = restOf(sheet.direction)
      const travelled = clamp(rest + distance / (width * 2), rest, 1)
      place({ ...sheet, travelled, sway: rise === null ? 0 : rise - liftAt(travelled) })
    },
    release: (turned) => {
      if (!sheet) return
      const landing = turned ? 1 : restOf(sheet.direction)
      const remaining = Math.abs(landing - sheet.travelled)
      glide(landing, Math.max(SHORTEST_GLIDE, duration * remaining), easeOut)
    },
  })

  return {
    turn,
    goTo,
    settle,
    canTurn,
    isBusy: () => sheet !== null,
    isClosed,
    destroy: () => {
      cancelAnimationFrame(frame)
      releasePointer()
      render.render = () => {}
      book.getUI().removeHandlers()
      book.destroy()
    },
  }
}
