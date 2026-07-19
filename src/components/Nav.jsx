import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { NAV_ITEMS, ALL_SECTION_IDS } from '../data/nav'
import './nav.css'

export default function Nav() {
  const [active, setActive] = useState('cover')
  const [onDark, setOnDark] = useState(true)

  useEffect(() => {
    // Scroll-spy: track which section occupies the middle of the viewport.
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.35
      let current = 'cover'
      for (const id of ALL_SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= mid) current = id
      }
      setActive(current)
      // Cover is dark — tint the glass accordingly.
      const cover = document.getElementById('cover')
      setOnDark(!!cover && window.scrollY < cover.offsetHeight - 120)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const activeLabel =
    NAV_ITEMS.find((n) => n.owns.includes(active))?.label ?? 'Overview'

  const go = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -10 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      className={`nav ${onDark ? 'nav--dark' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
    >
      <span className="nav__glass-edge" aria-hidden />
      <button className="nav__back" onClick={() => go('cover')} aria-label="Back to top">
        ‹
      </button>
      <ul className="nav__list">
        {NAV_ITEMS.map((item) => {
          const isActive = item.label === activeLabel
          return (
            <li key={item.label}>
              <button
                className={`nav__item ${isActive ? 'is-active' : ''}`}
                onClick={() => go(item.target)}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-dot"
                    className="nav__dot"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </motion.nav>
  )
}
