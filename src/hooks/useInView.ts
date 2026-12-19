import { useEffect, useEffectEvent, useRef } from 'react'
import { isPassing, onArrive } from './useSectionJump'

export function useInView<T extends Element>(sectionId: string, onEnter: () => void) {
  const ref = useRef<T>(null)
  const enter = useEffectEvent(onEnter)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver((entries) => {
      if (!entries.at(-1)?.isIntersecting || isPassing(sectionId)) return
      observer.disconnect()
      stopWaiting()
      enter()
    })
    observer.observe(element)

    const stopWaiting = onArrive(() => {
      observer.unobserve(element)
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
      stopWaiting()
    }
  }, [sectionId])

  return ref
}
