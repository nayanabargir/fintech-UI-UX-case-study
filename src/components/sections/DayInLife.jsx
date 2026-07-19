import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './dayinlife.css'

const SLOTS = [
  { time: '9:00 AM - 10:00 AM', t: 'Attendance', b: "Mark attendance and review the day's priorities.", icon: 'sunrise' },
  { time: '10:00 AM - 12:30 PM', t: 'Meetings', b: 'Attend customer and team meetings.', icon: 'sun' },
  { time: '2:30 PM - 3:30 PM', t: 'Expenses', b: 'Submit and track expenses.', icon: 'sun-mid' },
  { time: '3:30 PM - 5:30 PM', t: 'Follow-ups', b: 'Follow up on customer requests.', icon: 'sun' },
  { time: '5:30 PM onwards', t: 'Reports', b: 'Update records and submit reports.', icon: 'moon' },
]

export default function DayInLife() {
  return (
    <section id="dayinlife" className="section section--alt">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 60 }}>
          <p className="eyebrow">01 · Empathise</p>
          <h2 className="section-title">A Day in RM's Life</h2>
          <p className="section-sub center">
            To better understand their workflow, we mapped a typical day in the
            life of a relationship manager.
          </p>
        </Reveal>

        <motion.div
          className="dil-row"
          variants={stagger(0.13)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {SLOTS.map((s, i) => (
            <motion.div className="dil-item" key={s.t} variants={fadeUp}>
              <div className="dil-card">
                <span className="dil-card__icon"><WeatherIcon kind={s.icon} /></span>
                <span className="dil-card__time">{s.time}</span>
                <h3 className="dil-card__title">{s.t}</h3>
                <span className="dil-card__rule" />
                <p className="dil-card__body">{s.b}</p>
              </div>
              {i < SLOTS.length - 1 && (
                <span className="dil-arrow" aria-hidden>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M13 6l6 6-6 6" /></svg>
                </span>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function WeatherIcon({ kind }) {
  if (kind === 'moon') {
    return (
      <svg viewBox="0 0 32 32" width="34" height="34" fill="none">
        <path d="M23 20a9 9 0 1 1-9-13 7 7 0 0 0 9 13Z" fill="#6f8ef0" />
        <path d="M24 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#8fa6f5" />
        <path d="M27 13l.6 1.3 1.4.7-1.4.7-.6 1.3-.7-1.3-1.3-.7 1.3-.7z" fill="#8fa6f5" />
      </svg>
    )
  }
  const rays = (color) => (
    <>
      <circle cx="16" cy="16" r={kind === 'sunrise' ? 5 : 5.5} fill={color} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2
        const x1 = 16 + Math.cos(a) * 9, y1 = 16 + Math.sin(a) * 9
        const x2 = 16 + Math.cos(a) * 12.5, y2 = 16 + Math.sin(a) * 12.5
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="2" strokeLinecap="round" />
      })}
    </>
  )
  if (kind === 'sunrise') {
    return (
      <svg viewBox="0 0 32 32" width="34" height="34" fill="none">
        <path d="M9 20a7 7 0 0 1 14 0Z" fill="#f4a63a" />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = Math.PI + (i / 4) * Math.PI
          const x1 = 16 + Math.cos(a) * 10, y1 = 20 + Math.sin(a) * 10
          const x2 = 16 + Math.cos(a) * 13, y2 = 20 + Math.sin(a) * 13
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f4c73a" strokeWidth="2" strokeLinecap="round" />
        })}
        <line x1="6" y1="24" x2="26" y2="24" stroke="#f4a63a" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    )
  }
  const color = kind === 'sun-mid' ? '#ef7d2e' : '#f4a63a'
  return <svg viewBox="0 0 32 32" width="34" height="34" fill="none">{rays(color)}</svg>
}
