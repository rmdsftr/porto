import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useInView } from '../hooks/useInView'
import { isJumping } from '../hooks/useSectionJump'

type LazySectionProps = {
  id: string
  className: string
  labelledBy: string
  eagerOnMobile?: boolean
  children: ReactNode
}

const opened = new Set<string>()

const isMobile = () => window.matchMedia('(max-width: 720px)').matches

export default function LazySection({ id, className, labelledBy, eagerOnMobile = false, children }: LazySectionProps) {
  const [status, setStatus] = useState(() =>
    opened.has(id) || (eagerOnMobile && isMobile()) ? 'ready' : 'pending',
  )
  const section = useRef<HTMLElement>(null)
  const shell = useRef<DOMRect>(null)

  const trigger = useInView<HTMLDivElement>(id, () => {
    opened.add(id)
    shell.current = section.current?.getBoundingClientRect() ?? null
    setStatus('entering')
  })

  useLayoutEffect(() => {
    if (status !== 'entering' || !section.current || !shell.current) return
    const { top, bottom, height } = shell.current
    if (top < 0 && bottom <= window.innerHeight && !isJumping()) {
      window.scrollBy({ top: section.current.offsetHeight - height, behavior: 'instant' })
    }
  }, [status])

  if (status === 'pending') {
    return (
      <section ref={section} id={id} className={`${className} lazy-pending`}>
        <div ref={trigger} className="lazy-trigger" />
      </section>
    )
  }

  return (
    <section
      ref={section}
      id={id}
      className={status === 'entering' ? `${className} lazy-entering` : className}
      aria-labelledby={labelledBy}
    >
      {children}
    </section>
  )
}
