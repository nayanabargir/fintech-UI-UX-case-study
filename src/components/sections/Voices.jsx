import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import CountUp from '../ui/CountUp'
import { fadeUp, stagger, viewport } from '../ui/motion'
import './voices.css'

const INTERVIEW_IMG_SRC = `${import.meta.env.BASE_URL}assets/voice-talk.png`

const QUOTES = [
  { t: "I have to open 6-7 tools every day just to get complete customer information. It's exhausting and nothing shows everything in one place.", big: true },
  { t: 'Information is available somewhere, but finding it takes more time than the actual work.', big: true },
  { t: 'I enter the same information multiple times.' },
  { t: 'I miss follow-ups because updates are scattered across systems.' },
  { t: 'Customers often move on before updates reach me.' },
]

export default function Voices() {
  return (
    <section id="voices" className="section section--white">
      <div className="container">
        <div className="vo-grid">
          <div>
            <Reveal className="head" style={{ marginBottom: 28 }}>
              <h2 className="section-title">What Users Told Us</h2>
              <p className="section-sub" style={{ color: 'var(--ink-700)', fontWeight: 500 }}>
                We interviewed Relationship Managers and supervisors to uncover
                everyday workflow challenges, frustrations, and operational gaps.
              </p>
            </Reveal>

            <Reveal variants={fadeUp} className="vo-panel">
              <div className="vo-panel__illus">
                <img
                  src={INTERVIEW_IMG_SRC}
                  alt="Two relationship managers in an interview conversation"
                />
              </div>
              <div className="vo-panel__stats">
                <div><b><CountUp end={8} prefix="0" /></b><span>RM Interviews</span></div>
                <span className="vo-panel__div" />
                <div><b><CountUp end={4} prefix="0" /></b><span>Supervisor Interviews</span></div>
              </div>
            </Reveal>
          </div>

          <div className="vo-right">
            <Reveal variants={fadeUp} className="vo-heading">
              Voices from Relationship Managers
            </Reveal>
            <motion.div
              className="vo-quotes"
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              {QUOTES.map((q, i) => (
                <motion.blockquote
                  key={i}
                  className={`vo-quote ${q.big ? 'vo-quote--big' : ''}`}
                  variants={fadeUp}
                >
                  <span className="vo-quote__mark">&ldquo;</span>
                  <p>{q.t}</p>
                </motion.blockquote>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
