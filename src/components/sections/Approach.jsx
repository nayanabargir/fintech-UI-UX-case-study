import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './approach.css'

const STEPS = [
  { n: '01', name: 'Empathise', sub: 'Research & workflow understanding', img: `${import.meta.env.BASE_URL}assets/01_empathise.png` },
  { n: '02', name: 'Define', sub: 'Patterns, pain points & opportunities', img: `${import.meta.env.BASE_URL}assets/02_define.png` },
  { n: '03', name: 'Ideate', sub: 'HMWs, principles & explorations', img: `${import.meta.env.BASE_URL}assets/03_ideate.png` },
  { n: '04', name: 'Prototype', sub: 'Wireframes & final UI flows', img: `${import.meta.env.BASE_URL}assets/04_prototype.png` },
  { n: '05', name: 'Validate', sub: 'Feedback, refinement & outcomes', img: `${import.meta.env.BASE_URL}assets/05_validate.png` },
]

export default function Approach() {
  return (
    <section id="approach" className="section section--alt">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 56 }}>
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
                  <img className="ap-step__img" src={s.img} alt="" aria-hidden="true" />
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

        <Reveal className="ap-banner card" style={{ marginTop: 110 }}>
          <span className="ap-banner__icon">
            <img
              src={`${import.meta.env.BASE_URL}assets/target.png`}
              alt=""
              aria-hidden="true"
            />
          </span>
          <p>
            An evolving process of research, ideation, prototyping and refinement
            focused on creating{' '}
            <strong>seamless, efficient and meaningful user experiences.</strong>
          </p>
          <div className="ap-banner__trail" aria-hidden>
            <span className="ap-banner__dot ap-banner__dot--1" />
            <span className="ap-banner__dot ap-banner__dot--2" />
            <span className="ap-banner__leaf ap-banner__leaf--1" />
            <span className="ap-banner__leaf ap-banner__leaf--2" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
