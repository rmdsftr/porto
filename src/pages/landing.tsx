import { useEffect } from 'react'
import About from '../components/sections/About'
import Contact from '../components/sections/Contact'
import Contents from '../components/sections/Contents'
import Experience from '../components/sections/Experience'
import Projects from '../components/sections/Projects'
import Skills from '../components/sections/Skills'
import { useSectionJump } from '../hooks/useSectionJump'

export default function Landing() {
  useSectionJump()

  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <>
      <About />
      <Contents />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  )
}
