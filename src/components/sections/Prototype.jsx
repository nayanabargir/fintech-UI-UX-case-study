import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp } from '../ui/motion'
import PhoneMockup from '../ui/PhoneMockup'
import SupervisorPrototypePhone, {
  SUPERVISOR_FLOW,
} from './phone-screens/SupervisorPrototype'
import './prototype.css'

const HIGHLIGHTS = [
  { n: '24', label: 'Prototype steps restored' },
  { n: '07', label: 'Supervisor screens in flow' },
  { n: '02', label: 'Core actions: review + reassign' },
]

const INTERVAL = 2600

export default function Prototype() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [pulseVisible, setPulseVisible] = useState(false)

  const activeStep = SUPERVISOR_FLOW[index]
  const isComplete = index >= SUPERVISOR_FLOW.length - 1

  const goTo = useCallback((nextIndex) => {
    setIndex(Math.max(0, Math.min(SUPERVISOR_FLOW.length - 1, nextIndex)))
  }, [])

  const step = useCallback((dir) => {
    setPlaying(false)
    goTo(index + dir)
  }, [goTo, index])

  useEffect(() => {
    if (!playing || isComplete) return
    const duration = activeStep?.duration ?? INTERVAL
    const timer = setTimeout(() => {
      setIndex((value) => Math.min(value + 1, SUPERVISOR_FLOW.length - 1))
    }, duration)
    return () => clearTimeout(timer)
  }, [activeStep, isComplete, playing])

  useEffect(() => {
    if (!activeStep?.tapAt) {
      setPulseVisible(false)
      return
    }
    setPulseVisible(true)
    const timer = setTimeout(() => setPulseVisible(false), 720)
    return () => clearTimeout(timer)
  }, [activeStep])

  return (
    <section id="prototype" className="section section--white">
      <div className="container">
        <div className="proto">
          <Reveal variants={fadeUp} className="proto__text">
            <p className="wf-flow-label" style={{ textAlign: 'left', marginBottom: 12 }}>
              Interactive Prototype
            </p>
            <h3 className="proto__title">Supervisor View - full workflow restored</h3>
            <p className="proto__body">
              Restored from the original HTML case study, this version brings
              back the complete supervisor journey: customer list filtering,
              profile review, MOM review, remarks, product recommendation and
              RM reassignment.
            </p>

            <div className="proto__stats">
              {HIGHLIGHTS.map((item) => (
                <div className="proto__stat" key={item.label}>
                  <b>{item.n}</b>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <p className="proto__hint">
              The native React rebuild now follows the full supervisor journey
              with the same step-by-step sequence instead of an embedded frame.
            </p>
          </Reveal>

          <Reveal variants={fadeUp} className="proto__device">
            <span className="proto__halo" />
            <PhoneMockup scale={0.82}>
              <AnimatePresence mode="wait" custom={1}>
                <motion.div
                  key={index}
                  custom={1}
                  className="proto__screen"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
                >
                  <SupervisorPrototypePhone
                    step={activeStep}
                    pulseVisible={pulseVisible}
                  />
                </motion.div>
              </AnimatePresence>
            </PhoneMockup>

            <div className="proto__caption">
              <div className="proto__caption-title">{activeStep.label}</div>
              <div className="proto__caption-step">
                Step {index + 1} of {SUPERVISOR_FLOW.length}
              </div>
            </div>

            <div className="proto__progress">
              {SUPERVISOR_FLOW.map((_, idx) => (
                <button
                  key={idx}
                  className={idx === index ? 'is-active' : idx < index ? 'is-done' : ''}
                  onClick={() => {
                    goTo(idx)
                    setPlaying(false)
                  }}
                  aria-label={`Go to prototype step ${idx + 1}`}
                />
              ))}
            </div>

            <div className="proto__controls">
              <button className="proto__arrow" onClick={() => step(-1)} aria-label="Previous step">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <button
                className={`proto__toggle ${isComplete ? 'is-complete' : ''}`}
                onClick={() => {
                  if (isComplete) {
                    setPlaying(false)
                    goTo(0)
                    return
                  }
                  setPlaying((value) => !value)
                }}
              >
                {isComplete ? 'Replay' : playing ? 'Pause' : 'Play'}
              </button>
              <button className="proto__arrow" onClick={() => step(1)} aria-label="Next step">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
