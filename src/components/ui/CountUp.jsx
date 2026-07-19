import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/**
 * Counts from 0 up to `end` when scrolled into view, then holds.
 * Re-runs every time it re-enters the viewport (matches the site's replay-on-scroll feel).
 */
export default function CountUp({ end, suffix = '', prefix = '', duration = 1.5, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.6 })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) {
      setVal(0)
      return
    }
    let raf
    let startTime
    const tick = (t) => {
      if (startTime === undefined) startTime = t
      const p = Math.min((t - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
      setVal(Math.round(end * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, end, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {val}
      {suffix}
    </span>
  )
}
