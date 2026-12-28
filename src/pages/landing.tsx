import { useEffect } from 'react'
import Book from '../components/book/Book'

export default function Landing() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return <Book />
}
