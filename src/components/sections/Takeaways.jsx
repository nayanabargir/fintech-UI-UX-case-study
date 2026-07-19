import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './takeaways.css'

const LEARNINGS = [
  { n: '01', t: 'Empathy before solutions', d: 'Understanding real workflows and challenges led to more relevant design decisions.' },
  { n: '02', t: 'Systems thinking matters', d: 'Looking beyond individual screens to solve fragmented workflows.' },
  { n: '03', t: 'Validation reduces assumptions', d: 'Continuous feedback and testing helped align design decisions with real needs.' },
]
const CLOSERS = ['curiosity', 'research', 'users']

export default function Takeaways() {
  return (
    <section id="takeaways" className="section section--white tk">
      <div className="container">
        <div className="tk-grid">
          <Reveal className="tk-intro">
            <p className="eyebrow">Reflection</p>
            <h2 className="tk-title">
              Key Learnings <span className="tk-title__hand">&amp; Takeaways</span>
            </h2>
            <span className="tk-rule" />
            <p className="section-sub">
              This project reinforced the importance of understanding real
              workflows, validating assumptions early, and designing with clarity
              and empathy.
            </p>
            <p className="section-sub" style={{ marginTop: 16 }}>
              After the initial phase, the project transitioned to a fully remote
              workflow. Usability tests and collaboration happened online, and
              were equally effective, ensuring the project stayed on track.
            </p>
          </Reveal>

          <motion.div
            className="tk-notes"
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {LEARNINGS.map((l, i) => (
              <motion.div className="tk-note" key={l.n} variants={fadeUp} style={{ '--rot': `${(i % 2 ? 1.5 : -1.5)}deg` }}>
                <span className="tk-note__clip" />
                <div className="tk-note__row">
                  <span className="tk-note__n">{l.n}</span>
                  <h3>{l.t}</h3>
                </div>
                <p>{l.d}</p>
              </motion.div>
            ))}
            <motion.div className="tk-sticky" variants={fadeUp}>
              <span className="tk-sticky__pin" />
              Good design is invisible.<br />It just works.
              <small>- Don Norman</small>
            </motion.div>
          </motion.div>
        </div>

        <Reveal variants={fadeUp} className="tk-closer">
          <p className="tk-closer__line">Designed with <u>{CLOSERS[0]}</u>.</p>
          <p className="tk-closer__line">Refined through <u>{CLOSERS[1]}</u>.</p>
          <p className="tk-closer__line">Validated with <u>{CLOSERS[2]}</u>.</p>
          <motion.span
            className="tk-closer__arrow"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >↓</motion.span>
          <div className="tk-closer__sparkle">✦</div>
          <a href="#cover" className="tk-closer__back">← Back to top</a>
          <p className="tk-closer__foot">Browse more projects and design explorations</p>
        </Reveal>
      </div>
    </section>
  )
}
