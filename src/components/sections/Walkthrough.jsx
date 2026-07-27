import Reveal from '../ui/Reveal'
import { fadeUp, scaleIn } from '../ui/motion'
import './walkthrough.css'

const PRODUCT_WALK_SRC = `${import.meta.env.BASE_URL}assets/product_walk.png`

export default function Walkthrough() {
  return (
    <section id="walkthrough" className="section section--white">
      <div className="container">
        <Reveal className="head head--center" style={{ marginBottom: 12 }}>
          <h2 className="section-title">UI Design</h2>
        </Reveal>
        <Reveal variants={fadeUp} className="head head--center" style={{ marginBottom: 28 }}>
          <p className="att-kicker">Product Walkthrough</p>
          <p className="section-sub center">
            A selection of core workflows demonstrating the breadth and
            consistency of the product experience.
          </p>
        </Reveal>

        <Reveal variants={scaleIn} className="wt-showcase">
          <img
            src={PRODUCT_WALK_SRC}
            alt="Product walkthrough showing key mobile workflows including RM landing, meetings, approvals, and relationship manager details"
          />
        </Reveal>
      </div>
    </section>
  )
}
