import { useEffect } from 'react'

let destination: string | null = null
const arrivals = new Set<() => void>()

export const isJumping = () => destination !== null

export const isPassing = (id: string) => destination !== null && destination !== id

export function onArrive(callback: () => void) {
  arrivals.add(callback)
  return () => {
    arrivals.delete(callback)
  }
}

function hasArrived(id: string) {
  const section = document.getElementById(id)
  const top = section ? section.getBoundingClientRect().top + window.scrollY : 0
  const pageEnd = document.documentElement.scrollHeight - window.innerHeight
  return Math.abs(window.scrollY - Math.min(top, pageEnd)) < 2
}

export function useSectionJump() {
  useEffect(() => {
    const finish = () => {
      if (destination === null) return
      destination = null
      arrivals.forEach((callback) => callback())
    }

    const checkArrival = () => {
      if (destination !== null && hasArrived(destination)) finish()
    }

    const depart = (event: MouseEvent) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      window.scrollTo({ top: window.scrollY, behavior: 'instant' })
      destination = link.hash.slice(1)
      checkArrival()
    }

    const listeners = new AbortController()
    const options = { passive: true, signal: listeners.signal }
    document.addEventListener('click', depart, options)
    window.addEventListener('scroll', checkArrival, options)
    window.addEventListener('scrollend', finish, options)
    window.addEventListener('wheel', finish, options)
    window.addEventListener('touchmove', finish, options)

    return () => {
      listeners.abort()
      finish()
    }
  }, [])
}
