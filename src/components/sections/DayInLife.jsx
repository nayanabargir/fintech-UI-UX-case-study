import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './dayinlife.css'

const SLOTS = [
  {
    time: '9:00 AM - 10:00 AM',
    t: 'Attendance',
    b: "Mark attendance and review the day's priorities.",
    icon: 'sunrise',
  },
  {
    time: '10:00 AM - 12:30 PM',
    t: 'Meetings',
    b: 'Attend customer and team meetings.',
    icon: 'sun',
  },
  {
    time: '2:30 PM - 3:30 PM',
    t: 'Expenses',
    b: 'Submit and track expenses.',
    icon: 'sun-mid',
  },
  {
    time: '3:30 PM - 5:30 PM',
    t: 'Follow-ups',
    b: 'Follow up on customer requests.',
    icon: 'sun',
  },
  {
    time: '5:30 PM onwards',
    t: 'Reports',
    b: 'Update records and submit reports.',
    icon: 'sunset',
  },
]

const TOOLS = [
  { label: 'CRM', icon: 'doc' },
  { label: 'Email', icon: 'mail' },
  { label: 'Calls', icon: 'phone' },
  { label: 'Expense Forms', icon: 'receipt' },
  { label: 'Cross-sell Tracker', icon: 'table' },
  { label: 'Report Portal', icon: 'chart' },
]

export default function DayInLife() {
  return (
    <section id="dayinlife" className="section section--alt">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 60 }}>
          <h2 className="section-title">A Day in RM&apos;s Life</h2>
          <p className="section-sub center">
            To better understand their workflow, we mapped a typical day in the
            life of a relationship manager.
          </p>
        </Reveal>

        <motion.div
          className="dil-timeline"
          variants={stagger(0.13)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <span className="dil-timeline__line" aria-hidden />
          {SLOTS.map((s) => (
            <motion.article className="dil-slot" key={s.t} variants={fadeUp}>
              <span className="dil-slot__icon">
                <WeatherIcon kind={s.icon} />
              </span>
              <span className="dil-slot__dot" aria-hidden />
              <p className="dil-slot__time">{s.time}</p>
              <h3 className="dil-slot__title">{s.t}</h3>
              <span className="dil-slot__rule" />
              <p className="dil-slot__body">{s.b}</p>
            </motion.article>
          ))}
        </motion.div>

        <Reveal variants={fadeUp} className="dil-tools card">
          <div className="dil-tools__intro">
            <span>Tools Used</span>
            <p>across the workflow</p>
          </div>
          <div className="dil-tools__grid">
            {TOOLS.map((tool) => (
              <div className="dil-tool" key={tool.label}>
                <span className="dil-tool__icon">
                  <ToolIcon kind={tool.icon} />
                </span>
                <span className="dil-tool__label">{tool.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function WeatherIcon({ kind }) {
  if (kind === 'sunset') {
    return (
      <svg viewBox="0 0 32 32" width="54" height="54" fill="none">
        <path d="M9 20a7 7 0 0 1 14 0Z" fill="#f6bf74" />
        <line x1="6" y1="24" x2="26" y2="24" stroke="#f4a63a" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="9" y1="27" x2="23" y2="27" stroke="#f4a63a" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
      </svg>
    )
  }

  const rays = (color) => (
    <>
      <circle cx="16" cy="16" r={kind === 'sunrise' ? 5 : 5.5} fill={color} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2
        const x1 = 16 + Math.cos(a) * 9
        const y1 = 16 + Math.sin(a) * 9
        const x2 = 16 + Math.cos(a) * 12.5
        const y2 = 16 + Math.sin(a) * 12.5
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        )
      })}
    </>
  )

  if (kind === 'sunrise') {
    return (
      <svg viewBox="0 0 32 32" width="54" height="54" fill="none">
        <path d="M9 20a7 7 0 0 1 14 0Z" fill="#f4a63a" />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = Math.PI + (i / 4) * Math.PI
          const x1 = 16 + Math.cos(a) * 10
          const y1 = 20 + Math.sin(a) * 10
          const x2 = 16 + Math.cos(a) * 13
          const y2 = 20 + Math.sin(a) * 13
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#f4c73a"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )
        })}
        <line x1="6" y1="24" x2="26" y2="24" stroke="#f4a63a" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    )
  }

  const color = kind === 'sun-mid' ? '#ef7d2e' : '#f4a63a'
  return (
    <svg viewBox="0 0 32 32" width="54" height="54" fill="none">
      {rays(color)}
    </svg>
  )
}

function ToolIcon({ kind }) {
  const shared = {
    viewBox: '0 0 24 24',
    width: 26,
    height: 26,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  if (kind === 'doc') {
    return (
      <svg {...shared}>
        <rect x="6" y="3" width="12" height="18" rx="2" />
        <path d="M9 8h6M9 12h6M9 16h5" />
      </svg>
    )
  }

  if (kind === 'mail') {
    return (
      <svg {...shared}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m5.5 7.5 6.5 5 6.5-5" />
      </svg>
    )
  }

  if (kind === 'phone') {
    return (
      <svg {...shared}>
        <path d="M7 4h3l1.5 4-2 1.5a17 17 0 0 0 4.5 4.5l1.5-2L20 13.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 5.5 6.2 2 2 0 0 1 7 4Z" />
      </svg>
    )
  }

  if (kind === 'receipt') {
    return (
      <svg {...shared}>
        <path d="M7 3h10v18l-2-1.4L13 21l-2-1.4L9 21l-2-1.4L7 21Z" />
        <path d="M10 8h4M10 12h4M10 16h3" />
      </svg>
    )
  }

  if (kind === 'table') {
    return (
      <svg {...shared}>
        <rect x="3.5" y="5" width="17" height="14" rx="2" />
        <path d="M3.5 10h17M9 5v14M15 5v14" />
      </svg>
    )
  }

  return (
    <svg {...shared}>
      <path d="M5 19V9M12 19V5M19 19v-8" />
      <path d="M3 19h18" />
    </svg>
  )
}
