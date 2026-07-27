import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './fragmented.css'

const ORBIT_SRC = `${import.meta.env.BASE_URL}assets/fragmented-orbit.png`

const IMPACTS = [
  { t: 'Constant Context Switching', b: 'Frequent movement between tools reduced focus and efficiency.', ic: 'M4 12a8 8 0 0 1 14-5m2 5a8 8 0 0 1-14 5M17 4v3h-3M7 20v-3h3' },
  { t: 'Manual Coordination', b: 'Teams relied on follow-ups to stay aligned.', ic: 'M9 8a3 3 0 1 0 0-.001M4 20a5 5 0 0 1 10 0M17 8l2 2 3-3' },
  { t: 'Limited Visibility', b: 'Progress and requests were hard to track in real time.', ic: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM4 4l16 16' },
  { t: 'Operational Delays', b: 'Approvals and actions took longer than necessary.', ic: 'M12 7v5l3 2M12 3a9 9 0 1 0 .001 0M19 5l2-2' },
]

export default function Fragmented() {
  return (
    <section id="fragmented" className="section section--white">
      <div className="container">
        <Reveal className="head" style={{ marginBottom: 28 }}>
          <h2 className="section-title">When Work Lives Everywhere</h2>
          <p className="section-sub">
            Synthesizing research to define the core problem we are solving.
          </p>
        </Reveal>

        <div className="fr-grid">
          <Reveal variants={fadeUp} className="fr-orbit">
            <img
              src={ORBIT_SRC}
              alt="A relationship manager surrounded by disconnected tools — CRM, Requests, Approvals, Reporting, Email, Calendar, Expenses and Attendance — linked by tangled dashed connections"
            />
          </Reveal>

          <Reveal variants={fadeUp} className="fr-copy">
            <h3>Work was distributed across multiple systems.</h3>
            <p className="fr-copy__lead">The experience remained</p>
            <p className="fr-copy__frag">fragmented.</p>
            <p className="fr-copy__body">
              Information, requests and decisions moved across multiple tools,
              making visibility and coordination increasingly difficult.
            </p>
          </Reveal>
        </div>

        <Reveal variants={fadeUp} className="fr-impact-wrap">
          <p className="fr-impact-label">This impacted how work got done</p>
          <motion.div
            className="fr-impacts"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {IMPACTS.map((im) => (
              <motion.div className="fr-impact" key={im.t} variants={fadeUp}>
                <span className="icon-badge">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={im.ic} /></svg>
                </span>
                <h4>{im.t}</h4>
                <p>{im.b}</p>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
