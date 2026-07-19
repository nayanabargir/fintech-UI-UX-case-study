import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger } from '../ui/motion'
import PhoneMockup from '../ui/PhoneMockup'
import PhoneHome from './phone-screens/PhoneHome'
import PhoneMeeting from './phone-screens/PhoneMeeting'
import PhoneApprovals from './phone-screens/PhoneApprovals'
import PhoneRmDetails from './phone-screens/PhoneRmDetails'
import './walkthrough.css'

const SCREENS = [
  { n: '01', t: 'RM Landing', d: "Snapshot of the day with pending tasks, today's meetings and key actions to get started.", C: PhoneHome },
  { n: '02', t: 'Internal Meeting', d: 'Schedule internal meetings, add attendees, set reminders and manage your day efficiently.', C: PhoneMeeting },
  { n: '03', t: 'Approvals', d: 'Supervisors can review requests raised by RMs, take action and view all key details.', C: PhoneApprovals },
  { n: '04', t: 'RM Details', d: 'Quick access to RM information including contact details, role and reporting structure.', C: PhoneRmDetails },
]

export default function Walkthrough() {
  return (
    <section id="walkthrough" className="section section--white">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 12 }}>
          <p className="eyebrow">04 · Prototype</p>
          <h2 className="section-title">UI Design</h2>
        </Reveal>
        <Reveal variants={fadeUp} className="head head--center" style={{ marginBottom: 52 }}>
          <p className="att-kicker">Product Walkthrough</p>
          <p className="section-sub center">
            A selection of core workflows demonstrating the breadth and
            consistency of the product experience.
          </p>
        </Reveal>

        <motion.div
          className="wt-grid"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.15 }}
        >
          {SCREENS.map(({ n, t, d, C }) => (
            <motion.div className="wt-card" key={n} variants={fadeUp}>
              <div className="wt-card__text">
                <span className="wt-card__n">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
              <div className="wt-card__phone">
                <PhoneMockup scale={0.74}><C /></PhoneMockup>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
