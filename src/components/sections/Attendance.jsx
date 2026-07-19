import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import PhoneMockup from '../ui/PhoneMockup'
import AttendanceScreen from './phone-screens/AttendanceScreen'
import { IcPin } from './phone-screens/icons'
import './attendance.css'

const SCENES = ['wfh', 'office', 'meeting', 'onway', 'mark']
const FEATURES = [
  { t: 'Contextual by design', d: 'GPS-aware context detects location & shows right state', ic: <IcPin s={20} /> },
  { t: '5 distinct states', d: 'WFH · At Office · Right on time · Unplanned · Checked-in', ic: <Dots /> },
  { t: 'Inline leave options', d: 'Apply leave or regularize directly from check-in.', ic: <Lines /> },
  { t: 'Unified flow', d: 'No separate portal. Everything in one flow.', ic: <Merge /> },
]

export default function Attendance() {
  return (
    <section id="attendance" className="section section--white">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 20 }}>
          <p className="eyebrow">04 · Prototype</p>
          <h2 className="section-title">UI Design</h2>
        </Reveal>
        <Reveal variants={fadeUp} className="head head--center" style={{ marginBottom: 48 }}>
          <p className="att-kicker">Context Aware Attendance</p>
          <p className="section-sub center">
            Designed a context-aware attendance experience that automatically
            adapts to where Relationship Managers are working, reducing manual
            steps and making daily check-ins seamless.
          </p>
        </Reveal>

        <motion.div
          className="att-fan"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
        >
          {SCENES.map((sc, i) => (
            <motion.div
              key={sc}
              className={`att-fan__item ${sc === 'meeting' ? 'is-hero' : ''}`}
              variants={fadeUp}
            >
              <PhoneMockup scale={sc === 'meeting' ? 0.82 : 0.68}>
                <AttendanceScreen scene={sc} />
              </PhoneMockup>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="att-features"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {FEATURES.map((f) => (
            <motion.div className="att-feature" key={f.t} variants={fadeUp}>
              <span className="icon-badge">{f.ic}</span>
              <div>
                <h4>{f.t}</h4>
                <p>{f.d}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Dots() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="7" cy="7" r="2" /><circle cx="13" cy="7" r="2" /><circle cx="7" cy="13" r="2" /><circle cx="13" cy="13" r="2" /><circle cx="18" cy="10" r="2" /></svg>
}
function Lines() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 7h14M5 12h14M5 17h9" /></svg>
}
function Merge() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l5 5M20 4l-5 5M4 20l5-5M20 20l-5-5M9 9h6v6H9z" /></svg>
}
