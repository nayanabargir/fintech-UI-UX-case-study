import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, viewport } from '../ui/motion'
import PhoneMockup from '../ui/PhoneMockup'
import PhonePlanList from './phone-screens/PhonePlanList'
import './holistic.css'

const FEATURES = [
  { t: '360° Relationship View', d: 'Get a complete view of clients, interactions and relationship health.', side: 'l' },
  { t: 'Plan Your Day', d: 'Plan meetings, tasks and priorities to stay focused and productive.', side: 'l' },
  { t: 'Identify Opportunities', d: 'Discover cross-sell and upsell opportunities to grow business.', side: 'l' },
  { t: 'Attendance', d: 'Mark attendance and stay compliant, anytime and anywhere.', side: 'l' },
  { t: 'Task Tracking', d: 'Track tasks, follow-ups and commitments to never miss a beat.', side: 'r' },
  { t: 'Smart Alerts', d: 'Get timely reminders and alerts for important actions and events.', side: 'r' },
  { t: 'Performance Insights', d: 'Monitor goals, track progress and improve performance continuously.', side: 'r' },
]
const L = FEATURES.filter((f) => f.side === 'l')
const R = FEATURES.filter((f) => f.side === 'r')

export default function Holistic() {
  return (
    <section id="holistic" className="section section--alt">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 12 }}>
          <p className="eyebrow">04 · Prototype</p>
          <h2 className="section-title">UI Design</h2>
        </Reveal>
        <Reveal variants={fadeUp} className="head head--center" style={{ marginBottom: 54 }}>
          <p className="att-kicker">Holistic Experience</p>
          <p className="section-sub center">
            A unified mobile-first experience bringing customer management,
            planning, collaboration and approvals into one seamless workflow.
          </p>
        </Reveal>

        <div className="ho-stage">
          <div className="ho-col">
            {L.map((f, i) => (
              <FeatureItem key={f.t} f={f} align="right" delay={i * 0.08} />
            ))}
          </div>

          <motion.div
            className="ho-phone"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="ho-phone__halo" />
            <PhoneMockup scale={0.92}><PhonePlanList /></PhoneMockup>
          </motion.div>

          <div className="ho-col">
            {R.map((f, i) => (
              <FeatureItem key={f.t} f={f} align="left" delay={i * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureItem({ f, align, delay }) {
  return (
    <motion.div
      className={`ho-feat ho-feat--${align}`}
      initial={{ opacity: 0, x: align === 'right' ? -24 : 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={viewport}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
    >
      <span className="ho-feat__dot" />
      <div>
        <h4>{f.t}</h4>
        <p>{f.d}</p>
      </div>
    </motion.div>
  )
}
