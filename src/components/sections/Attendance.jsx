import Reveal from '../ui/Reveal'
import { fadeUp, scaleIn } from '../ui/motion'
import './attendance.css'

const ATTENDANCE_UI_SRC = `${import.meta.env.BASE_URL}assets/ui_frame.png`

export default function Attendance() {
  return (
    <section id="attendance" className="section section--white">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 4 }}>
          <h2 className="section-title">UI Design</h2>
        </Reveal>
        <Reveal variants={fadeUp} className="head head--center" style={{ marginBottom: 14 }}>
          <p className="att-kicker">Context Aware Attendance</p>
          <p className="section-sub center">
            Designed a context-aware attendance experience that automatically
            adapts to where Relationship Managers are working, reducing manual
            steps and making daily check-ins seamless.
          </p>
        </Reveal>

        <Reveal variants={scaleIn} className="att-showcase">
          <img
            src={ATTENDANCE_UI_SRC}
            alt="Context-aware attendance UI showing location-driven check-in flows for working from home, office, meetings, on-the-way status, and marking attendance"
          />
        </Reveal>
      </div>
    </section>
  )
}
