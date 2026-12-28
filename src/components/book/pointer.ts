export type Direction = 1 | -1

type Point = { x: number; y: number }

type PointerActions = {
  width: number
  height: number
  turn: (direction: Direction) => void
  lift: (direction: Direction, fromTop: boolean) => boolean
  pull: (distance: number, rise: number | null) => void
  release: (turned: boolean) => void
  isClosed: () => boolean
  peek: (point: Point) => void
}

type Grip = {
  id: number
  start: Point
  corner: Direction | null
  tap: Direction | null
  onCover: boolean
  fromTop: boolean
  pulling: Direction | null
  trail: { x: number; time: number }[]
}

const CORNER = 96
const SLOP = 8
const SWIPE_UP = 24
const TURN_AFTER = 90
const FLICK = 0.35
const TRAIL = 100

export function followPointer(host: HTMLElement, actions: PointerActions) {
  const { width, height, turn, lift, pull, release, isClosed, peek } = actions
  const listening = new AbortController()
  const { signal } = listening
  let grip: Grip | null = null

  const locate = (event: MouseEvent): Point => {
    const { left, top } = host.getBoundingClientRect()
    return { x: event.clientX - left, y: event.clientY - top }
  }

  const cornerAt = ({ x, y }: Point): Direction | null => {
    if (y < height - CORNER) return null
    if (x > width - CORNER) return 1
    if (x < CORNER) return -1
    return null
  }

  const isControl = (event: Event) => event.target instanceof Element && event.target.closest('a, button') !== null

  const speedOf = ({ trail, pulling }: Grip, now: number) => {
    const first = trail.find(({ time }) => now - time <= TRAIL)
    const last = trail.at(-1)
    if (!first || !last || last.time === first.time) return 0
    return ((first.x - last.x) / (last.time - first.time)) * (pulling ?? 0)
  }

  const handleDown = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0) return
    const start = locate(event)
    const onCover = isClosed()
    const onControl = isControl(event)
    const corner = onControl ? null : cornerAt(start)
    if (event.pointerType === 'mouse') {
      if (onControl || (!corner && !onCover)) return
      host.setPointerCapture(event.pointerId)
    }
    grip = {
      id: event.pointerId,
      start,
      corner,
      tap: onCover && !onControl ? 1 : corner,
      onCover,
      fromTop: start.y < height / 2,
      pulling: null,
      trail: [{ x: start.x, time: event.timeStamp }],
    }
  }

  const handleMove = (event: PointerEvent) => {
    const point = locate(event)
    if (!grip) {
      if (event.pointerType === 'mouse') peek(point.y > height / 2 ? point : { x: width / 2, y: height / 2 })
      return
    }
    if (event.pointerId !== grip.id) return

    const across = point.x - grip.start.x
    const along = point.y - grip.start.y
    if (!grip.pulling) {
      if (grip.onCover && event.pointerType !== 'mouse' && along < -SWIPE_UP && -along > Math.abs(across)) {
        grip = null
        turn(1)
        return
      }
      if (Math.abs(across) < SLOP || Math.abs(across) < Math.abs(along)) return
      const direction = across < 0 ? 1 : -1
      if (event.pointerType === 'mouse' && !grip.onCover && direction !== grip.corner) return
      if (!lift(direction, grip.fromTop)) {
        grip = null
        return
      }
      grip.pulling = direction
    }

    grip.trail = [...grip.trail.filter(({ time }) => event.timeStamp - time <= TRAIL), { x: point.x, time: event.timeStamp }]
    if (grip.corner === grip.pulling) {
      pull(grip.pulling === 1 ? width - point.x : point.x, grip.fromTop ? point.y : height - point.y)
    } else {
      pull(-across * grip.pulling, null)
    }
  }

  const handleUp = (event: PointerEvent) => {
    if (!grip || event.pointerId !== grip.id) return
    const held = grip
    grip = null
    if (!held.pulling) {
      const { x, y } = locate(event)
      const stayed = Math.hypot(x - held.start.x, y - held.start.y) < SLOP
      if (held.tap && stayed) turn(held.tap)
      return
    }
    const pulled = (held.start.x - locate(event).x) * held.pulling
    const speed = speedOf(held, event.timeStamp)
    release(speed > FLICK || (pulled > TURN_AFTER && speed > -FLICK))
  }

  const handleCancel = (event: PointerEvent) => {
    if (!grip || event.pointerId !== grip.id) return
    const { pulling } = grip
    grip = null
    if (pulling) release(false)
  }

  const keepTextUnselected = (event: MouseEvent) => {
    if (grip) event.preventDefault()
  }

  host.addEventListener('pointerdown', handleDown, { signal })
  host.addEventListener('mousedown', keepTextUnselected, { signal })
  window.addEventListener('pointermove', handleMove, { signal })
  window.addEventListener('pointerup', handleUp, { signal })
  window.addEventListener('pointercancel', handleCancel, { signal })

  return () => listening.abort()
}
