import Reveal from '../ui/Reveal'
import { fadeUp, scaleIn } from '../ui/motion'
import './holistic.css'

const HOLISTIC_UI_SRC = `${import.meta.env.BASE_URL}assets/holistic.png`

export default function Holistic() {
  return (
    <section id="holistic" className="section section--alt">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 12 }}>
          <h2 className="section-title">UI Design</h2>
        </Reveal>
        <Reveal variants={fadeUp} className="head head--center" style={{ marginBottom: 28 }}>
          <p className="att-kicker">Holistic Experience</p>
          <p className="section-sub center">
            A unified mobile-first experience bringing customer management,
            planning, collaboration and approvals into one seamless workflow.
          </p>
        </Reveal>

        <Reveal variants={scaleIn} className="ho-showcase">
          <img
            src={HOLISTIC_UI_SRC}
            alt="Holistic mobile experience UI showing unified customer management, planning, collaboration, approvals, and performance tools in one workflow"
          />
        </Reveal>
      </div>
    </section>
  )
}
