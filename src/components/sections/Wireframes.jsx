import Reveal from '../ui/Reveal'
import { fadeUp, scaleIn } from '../ui/motion'
import Prototype from './Prototype'
import './wireframes.css'

const WIREFRAME_IMG_SRC = `${import.meta.env.BASE_URL}assets/wireframes-task.png`

export default function Wireframes() {
  return (
    <section id="wireframes" className="section section--alt">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 20 }}>
          <p className="eyebrow">04 · Prototype</p>
          <h2 className="section-title">Wireframes</h2>
          <p className="section-sub center">
            Low fidelity wireframes were used to explore structure, validate user
            flows, and refine interactions before investing in visual designs.
          </p>
        </Reveal>

        <Reveal variants={fadeUp} className="wf-flow-label">01 · Task Creation</Reveal>

        <Reveal variants={scaleIn} className="wf-art">
          <img
            src={WIREFRAME_IMG_SRC}
            alt="Task creation wireframe flow: New Task form with task type, attendees, date, time and location, ending in the Plan Your Day view with a 'Customer Meeting Created' confirmation"
          />
        </Reveal>

        <Prototype />
      </div>
    </section>
  )
}
