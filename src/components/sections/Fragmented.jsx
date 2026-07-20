import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import { IcChart, IcCalendar, IcMail, IcCheck, IcUsers, IcPin } from './phone-screens/icons'
import './fragmented.css'

const SHRUG_SRC = `${import.meta.env.BASE_URL}assets/shrug.png`

const IMPACTS = [
  { t: 'Constant Context Switching', b: 'Frequent movement between tools reduced focus and efficiency.', ic: 'M4 12a8 8 0 0 1 14-5m2 5a8 8 0 0 1-14 5M17 4v3h-3M7 20v-3h3' },
  { t: 'Manual Coordination', b: 'Teams relied on follow-ups to stay aligned.', ic: 'M9 8a3 3 0 1 0 0-.001M4 20a5 5 0 0 1 10 0M17 8l2 2 3-3' },
  { t: 'Limited Visibility', b: 'Progress and requests were hard to track in real time.', ic: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM4 4l16 16' },
  { t: 'Operational Delays', b: 'Approvals and actions took longer than necessary.', ic: 'M12 7v5l3 2M12 3a9 9 0 1 0 .001 0M19 5l2-2' },
]
const SATELLITES = [
  { t: 'CRM', ic: <IcUsers s={16} /> },
  { t: 'Requests', ic: <IcChart s={16} /> },
  { t: 'Approvals', ic: <IcCheck s={16} /> },
  { t: 'Reporting', ic: <IcChart s={16} /> },
  { t: 'Email', ic: <IcMail s={16} /> },
  { t: 'Calendar', ic: <IcCalendar s={16} /> },
  { t: 'Expenses', ic: <IcPin s={16} /> },
  { t: 'Attendance', ic: <IcUsers s={16} /> },
]

export default function Fragmented() {
  return (
    <section id="fragmented" className="section section--white">
      <div className="container">
        <Reveal className="head" style={{ marginBottom: 44 }}>
          <p className="eyebrow">02 · Define</p>
          <h2 className="section-title">When Work Lives Everywhere</h2>
          <p className="section-sub">
            Synthesizing research to define the core problem we are solving.
          </p>
        </Reveal>

        <div className="fr-grid">
          <Reveal variants={fadeUp} className="fr-orbit">
            <div className="fr-orbit__ring fr-orbit__ring--1" />
            <div className="fr-orbit__ring fr-orbit__ring--2" />
            <div className="fr-orbit__center">
              <img src={SHRUG_SRC} alt="Relationship manager overwhelmed by scattered tools" />
            </div>
            {SATELLITES.map((s, i) => {
              const ang = (i / SATELLITES.length) * Math.PI * 2 - Math.PI / 2
              const r = 44
              return (
                <motion.span
                  key={s.t}
                  className="fr-sat"
                  style={{ left: `${50 + Math.cos(ang) * r}%`, top: `${50 + Math.sin(ang) * r}%` }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="fr-sat__ic">{s.ic}</span>
                  {s.t}
                </motion.span>
              )
            })}
          </Reveal>

          <Reveal variants={fadeUp} className="fr-copy">
            <h3>Work was distributed across multiple systems.</h3>
            <p className="fr-copy__lead">
              The experience remained <strong>fragmented.</strong>
            </p>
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
