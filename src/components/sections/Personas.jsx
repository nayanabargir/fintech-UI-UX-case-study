import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './personas.css'

const PRIYA_IMG_SRC = `${import.meta.env.BASE_URL}assets/persona-priya.png`
const RAHUL_IMG_SRC = `${import.meta.env.BASE_URL}assets/persona-rahul.png`

const PEOPLE = [
  {
    name: 'Priya Sharma', img: PRIYA_IMG_SRC, hue: '#e11d5a',
    role: 'Relationship Manager',
    meta: 'Front-line · 3 yrs · Field + Office · Mumbai',
    quote: 'I just want one app that shows me everything for the day.',
    goals: ['Plan & track daily meetings', 'Customer follow-ups', 'File expenses on the go', 'Co-ordinate with team easily'],
    frustrations: ['Too many apps daily', 'No mobile CRM', 'Attendance friction', 'Manual expense filing'],
    jobs: ['Plan my day', 'Customer follow-ups', 'Cross-sell', 'Task tracking', 'Team co-ordination'],
  },
  {
    name: 'Rahul Seth', img: RAHUL_IMG_SRC, hue: '#a4123f',
    role: 'Senior RM / Supervisor',
    meta: 'Team Lead · 8 yrs · Manages 8 RMs · Pune',
    quote: 'I need visibility into what my team is doing without chasing.',
    goals: ['Resolve team requests faster', 'Team calendar visibility', 'Monitor team performance', 'Handle escalated issues'],
    frustrations: ['Limited team visibility', 'Delayed operational updates', 'Fragmented communication', 'Difficult to track field activity'],
    jobs: ['Review requests', 'Team visibility', 'Performance tracking', 'Escalations', 'Team sync'],
  },
]

export default function Personas() {
  return (
    <section id="personas" className="section section--alt">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 52 }}>
          <p className="eyebrow">02 · Define</p>
          <h2 className="section-title">Who We Designed For</h2>
          <p className="section-sub center">
            Two distinct user roles emerged from research, each with different
            goals, workflows, and mental models, while sharing the same platform.
          </p>
        </Reveal>

        <motion.div
          className="pe-grid"
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {PEOPLE.map((p) => (
            <motion.article className="pe-card" key={p.name} variants={fadeUp}>
              <header className="pe-card__head">
                <span className="pe-avatar">
                  <img src={p.img} alt={p.name} />
                </span>
                <div>
                  <h3 style={{ color: p.hue }}>{p.name}</h3>
                  <p className="pe-role">{p.role}</p>
                  <p className="pe-meta">{p.meta}</p>
                </div>
              </header>

              <p className="pe-quote">&ldquo;{p.quote}&rdquo;</p>

              <div className="pe-cols">
                <div>
                  <h4>Goals</h4>
                  <ul>{p.goals.map((g) => <li key={g}>{g}</li>)}</ul>
                </div>
                <div>
                  <h4>Frustrations</h4>
                  <ul>{p.frustrations.map((f) => <li key={f}>{f}</li>)}</ul>
                </div>
              </div>

              <footer className="pe-jobs">
                <span className="pe-jobs__label">Key jobs to be done</span>
                <div className="pe-jobs__list">
                  {p.jobs.map((j) => <span key={j}>{j}</span>)}
                </div>
              </footer>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
