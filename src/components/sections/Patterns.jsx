import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport, scaleIn } from '../ui/motion'
import './patterns.css'

const KEY_PATTERNS_SRC = `${import.meta.env.BASE_URL}assets/key_patterns.png`

const stroke = { fill: 'none', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' }
const ICONS = {
  link: (
    <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" {...stroke}>
      <path d="M9.5 10.5 7 8m0 0-2 2a3.5 3.5 0 0 0 5 5l1-1" />
      <path d="M14.5 13.5 17 16m0 0 2-2a3.5 3.5 0 0 0-5-5l-1 1" />
      <path d="M4 4l2 2M20 4l-1 2M4.5 12H3M13 3.5 12.5 2" opacity="0.7" />
    </svg>
  ),
  person: (
    <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" {...stroke}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M6.5 18a5.5 5.5 0 0 1 11 0" />
      <path d="M18 6a4 4 0 0 1 1 3M6 6a4 4 0 0 0-1 3" />
      <path d="M19 9l-1.4-1M5 9l1.4-1" />
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" {...stroke}>
      <path d="M3 12s3.5-6.5 9-6.5c1.6 0 3 .4 4.2 1M21 12s-3.5 6.5-9 6.5c-1.6 0-3-.4-4.2-1" />
      <path d="M9.5 9.5a3.5 3.5 0 0 0 5 5" />
      <path d="M4 4l16 16" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" {...stroke}>
      <path d="M4 6h9a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H8l-3 2.5V13H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" transform="translate(-0.5 1.5)" />
      <path d="M11 5h7a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2" transform="translate(0 -0.5)" />
    </svg>
  ),
  workflow: (
    <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" {...stroke}>
      <path d="M5 19c0-6 4-9 7-9M12 10c3 0 4-3 4-5" />
      <path d="M14 3l2 2-2 2" />
      <path d="M9 17c0-5 3-7 6-7M15 10l2.5 1.5M15 10l-1.5 2.5" opacity="0.85" />
    </svg>
  ),
}
const CARDS = [
  { n: '01', t: 'Disconnected Systems', d: 'Information was spread across multiple systems.', c: 'var(--c-pink)', ic: ICONS.link },
  { n: '02', t: 'Manual Coordination', d: 'Work relied on manual follow-ups across teams.', c: 'var(--c-orange)', ic: ICONS.person },
  { n: '03', t: 'Lack of Progress Visibility', d: 'Progress was difficult to track across workflows.', c: 'var(--c-purple)', ic: ICONS.eye },
  { n: '04', t: 'Communication Overload', d: 'Critical updates were scattered across channels.', c: 'var(--c-blue)', ic: ICONS.chat },
  { n: '05', t: 'Inefficient Workflows', d: 'Tasks involved unnecessary steps and handoffs.', c: 'var(--c-green)', ic: ICONS.workflow },
]

export default function Patterns() {
  return (
    <section id="patterns" className="section section--white">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 26 }}>
          <h2 className="section-title">Key Patterns Uncovered</h2>
          <p className="section-sub center">
            We synthesized 40+ observations from interviews, shadowing and
            workflow analysis into 5 recurring patterns.
          </p>
        </Reveal>

        <Reveal variants={scaleIn} className="pat-flow">
          <img
            src={KEY_PATTERNS_SRC}
            alt="Affinity mapping flow: 40+ raw insights grouped into meaningful clusters, distilled into 5 recurring patterns"
          />
        </Reveal>

        <motion.div
          className="pat-cards"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {CARDS.map((c) => (
            <motion.div className="pat-card" key={c.n} variants={fadeUp} style={{ '--pc': c.c }}>
              <span className="pat-card__n">{c.n}</span>
              <span className="pat-card__ring">{c.ic}</span>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
