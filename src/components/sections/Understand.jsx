import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import CountUp from '../ui/CountUp'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './understand.css'

const UNDERSTAND_BG = `${import.meta.env.BASE_URL}assets/page3%20bg.jpeg`

const STEPS = [
  {
    n: '01',
    t: 'Stakeholder Interviews',
    b: 'Engaged product and operations stakeholders to understand workflows and pain points.',
  },
  {
    n: '02',
    t: 'Workflow Analysis',
    b: 'Mapped operational journeys across tools, handoffs, and manual co-ordination processes.',
  },
  {
    n: '03',
    t: 'Insight Synthesis',
    b: 'Clustered recurring friction points to uncover operational patterns and workflow gaps.',
  },
]

const STATS = [
  { end: 5, suffix: '', l: 'RMs Interviewed' },
  { end: 7, suffix: '+', l: 'Stakeholders Engaged' },
  { end: 3, suffix: '', l: 'Core Workflows Mapped' },
  { end: 20, suffix: '+', l: 'Pain Points Captured' },
]

export default function Understand() {
  return (
    <section id="understand" className="section section--white">
      <div className="container">
        <div className="un-surface" style={{ '--un-bg': `url("${UNDERSTAND_BG}")` }}>
          <div className="un-grid">
            <Reveal className="head">
              <h2 className="section-title">
                Understanding
                <br />
                the Problem
              </h2>
              <p className="section-sub">
                Research focused on understanding operational workflows,
                coordination challenges, and day-to-day inefficiencies experienced
                by relationship managers and supervisors.
              </p>
            </Reveal>

            <motion.div
              className="un-steps"
              variants={stagger(0.14)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <span className="un-steps__line" />
              {STEPS.map((s) => (
                <motion.div className="un-step" key={s.n} variants={fadeUp}>
                  <span className="num-chip num-chip--dot">{s.n}</span>
                  <h3 className="mini-title">{s.t}</h3>
                  <p className="mini-body">{s.b}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="un-stats card"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {STATS.map((s) => (
              <motion.div className="un-stat" key={s.l} variants={fadeUp}>
                <div className="stat-num">
                  <CountUp end={s.end} suffix={s.suffix} />
                </div>
                <div className="stat-label">{s.l}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
