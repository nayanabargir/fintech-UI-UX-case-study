import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './approach.css'

const STEPS = [
  { n: '01', name: 'Empathise', sub: 'Research & workflow understanding' },
  { n: '02', name: 'Define', sub: 'Patterns, pain points & opportunities' },
  { n: '03', name: 'Ideate', sub: 'HMWs, principles & explorations' },
  { n: '04', name: 'Prototype', sub: 'Wireframes & final UI flows' },
  { n: '05', name: 'Validate', sub: 'Feedback, refinement & outcomes' },
]

export default function Approach() {
  return (
    <section id="approach" className="section section--alt">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 56 }}>
          <p className="eyebrow">Design Thinking Approach</p>
          <h2 className="section-title">Design Thinking Approach</h2>
          <p className="section-sub center">
            Built using a human-centered design approach to deeply understand
            user needs, define the right problems, explore solutions, and build
            meaningful experiences.
          </p>
        </Reveal>

        <motion.ol
          className="ap-steps"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {STEPS.map((s, i) => (
            <motion.li className="ap-step" key={s.n} variants={fadeUp}>
              <div className="ap-step__top">
                <span className="ap-step__ring">
                  <span className="ap-step__ico">{ICONS[i]}</span>
                </span>
                {i < STEPS.length - 1 && <span className="ap-step__line" />}
              </div>
              <span className="num-chip ap-step__num">{s.n}</span>
              <h3 className="ap-step__name">{s.name}</h3>
              <span className="ap-step__rule" />
              <p className="ap-step__sub">{s.sub}</p>
            </motion.li>
          ))}
        </motion.ol>

        <Reveal className="ap-banner card" style={{ marginTop: 56 }}>
          <span className="ap-banner__ico">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.5" /><path d="M12 4v3M12 17v3M4 12h3M17 12h3" strokeLinecap="round" /></svg>
          </span>
          <p>
            An evolving process of research, ideation, prototyping and refinement
            focused on creating{' '}
            <strong>seamless, efficient and meaningful user experiences.</strong>
          </p>
          <div className="ap-banner__leaves">🌿</div>
        </Reveal>
      </div>
    </section>
  )
}

const ico = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }
const ICONS = [
  <svg viewBox="0 0 24 24" width="24" height="24" {...ico} key="1"><path d="M8 10h6M8 13h4" /><path d="M4 6h10a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3H9l-3 3v-3H4Z" /><path d="M17 8h3v6l-2 2v-2h-1" /></svg>,
  <svg viewBox="0 0 24 24" width="24" height="24" {...ico} key="2"><rect x="4" y="4" width="14" height="16" rx="2" /><path d="M8 9h6M8 13h4" /><circle cx="18" cy="18" r="3.5" /><path d="m20.5 20.5 1.5 1.5" /></svg>,
  <svg viewBox="0 0 24 24" width="24" height="24" {...ico} key="3"><path d="M12 3a6 6 0 0 1 3 11v2H9v-2a6 6 0 0 1 3-11Z" /><path d="M9 20h6M10 22h4" /></svg>,
  <svg viewBox="0 0 24 24" width="24" height="24" {...ico} key="4"><rect x="3" y="5" width="14" height="10" rx="1.5" /><path d="M7 19h6M9 15v4" /><path d="m18 6 3 2-3 2" /></svg>,
  <svg viewBox="0 0 24 24" width="24" height="24" {...ico} key="5"><path d="M4 13v5M9 9v9M14 11v7M19 6v12" /><path d="M3 20h18" /><circle cx="19" cy="6" r="2.2" /></svg>,
]
