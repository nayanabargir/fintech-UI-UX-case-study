import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './solution.css'

const HMW = [
  { n: '01', t: ['… help RMs start their day with a ', { b: 'complete view' }, " of what's ahead without opening 5 different apps?"] },
  { n: '02', t: ['… make attendance tracking effortless and transparent so teams spend ', { b: 'less time on manual coordination?' }] },
  { n: '03', t: ['… give supervisors ', { b: "real-time visibility into their team's schedules," }, ' leaves, and requests in ', { b: 'one place?' }] },
  { n: '04', t: ['… simplify everyday workflows so RMs ', { b: 'spend less time on' }, ' operational tasks?'] },
]
const PRINCIPLES = [
  { t: 'One Place, Everything', d: 'Bring all essential workflows into a single platform.', ic: 'M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5' },
  { t: 'Mobile First, Always', d: 'Designed for RMs on the go, in the field, every day.', ic: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM11 18h2' },
  { t: 'Contextual & Intelligent', d: 'Show the right information at the right time.', ic: 'M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v4H4zM14 15h6v4h-6z' },
  { t: 'Simple, Fast, Reliable', d: 'Reduce taps, steps, and mental effort.', ic: 'M12 7v5l3 2M12 3a9 9 0 1 0 .001 0' },
]

function renderRich(parts) {
  return parts.map((p, i) =>
    typeof p === 'string' ? <span key={i}>{p}</span> : <strong key={i}>{p.b}</strong>
  )
}

export default function Solution() {
  return (
    <section id="solution" className="section section--alt">
      <div className="container">
        <Reveal className="head" style={{ marginBottom: 46 }}>
          <h2 className="section-title">Shaping the Solution</h2>
          <p className="section-sub">
            With research insights synthesised, we defined key opportunities and
            translated them into solution principles that guided every design
            decision.
          </p>
        </Reveal>

        <div className="so-grid">
          <div>
            <div className="so-col-head">
              <p className="so-col-label">How might we…</p>
            </div>
            <motion.div
              className="so-hmw card"
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              {HMW.map((h) => (
                <motion.div className="so-hmw__row" key={h.n} variants={fadeUp}>
                  <span className="num-chip num-chip--dot">{h.n}</span>
                  <p>{renderRich(h.t)}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="so-mid">
            <motion.div
              className="so-orb"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#c9003c" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10.5c-.7.6-1 1.2-1 2H9c0-.8-.3-1.4-1-2A6 6 0 0 1 12 3Z" /></svg>
              <span>From insights<br />to principles</span>
            </motion.div>
            <p className="so-mid__cap">From research insights<br />to design direction.</p>
          </div>

          <div>
            <div className="so-col-head">
              <p className="so-col-label">What guided the solution</p>
              <p className="so-col-sub">Project-specific principles derived from research insights.</p>
            </div>
            <motion.div
              className="so-principles"
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              {PRINCIPLES.map((p) => (
                <motion.div className="so-principle card" key={p.t} variants={fadeUp}>
                  <span className="icon-badge">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={p.ic} /></svg>
                  </span>
                  <div>
                    <h4>{p.t}</h4>
                    <p>{p.d}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
