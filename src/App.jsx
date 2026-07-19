import { useEffect } from 'react'
import Lenis from 'lenis'
import Nav from './components/Nav'
import Cover from './components/sections/Cover'
import Approach from './components/sections/Approach'
import Understand from './components/sections/Understand'
import Ecosystem from './components/sections/Ecosystem'
import Voices from './components/sections/Voices'
import DayInLife from './components/sections/DayInLife'
import Patterns from './components/sections/Patterns'
import Personas from './components/sections/Personas'
import Fragmented from './components/sections/Fragmented'
import Solution from './components/sections/Solution'
import Wireframes from './components/sections/Wireframes'
import Prototype from './components/sections/Prototype'
import Attendance from './components/sections/Attendance'
import Holistic from './components/sections/Holistic'
import Walkthrough from './components/sections/Walkthrough'
import Takeaways from './components/sections/Takeaways'
import ScrollProgress from './components/ui/ScrollProgress'
import './styles/sections.css'

export default function App() {
  useEffect(() => {
    // Buttery momentum smooth-scroll (together.art feel).
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    })
    window.__lenis = lenis
    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      window.__lenis = null
    }
  }, [])

  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Cover />
        <Approach />
        <Understand />
        <Ecosystem />
        <Voices />
        <DayInLife />
        <Patterns />
        <Personas />
        <Fragmented />
        <Solution />
        <Wireframes />
        <Prototype />
        <Attendance />
        <Holistic />
        <Walkthrough />
        <Takeaways />
      </main>
    </>
  )
}
