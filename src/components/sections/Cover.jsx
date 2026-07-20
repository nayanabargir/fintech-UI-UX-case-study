import { motion } from 'framer-motion'
import { EASE } from '../ui/motion'
import './cover.css'

const HERO_PHONE_SRC = `${import.meta.env.BASE_URL}assets/phone%20mockup.png`

const META = [
  { k: 'Role', v: 'UX + UI Design' },
  { k: 'Platform', v: 'Mobile' },
  { k: 'Scope', v: 'Enterprise Operations' },
]

export default function Cover() {
  return (
    <section id="cover" className="cover">
      <div className="cover__glow cover__glow--1" />
      <div className="cover__glow cover__glow--2" />
      <div className="cover__lines" aria-hidden />

      <div className="cover__inner">
        <div className="cover__text">
          <motion.p
            className="cover__eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          >
            Enterprise Productivity
          </motion.p>

          <h1 className="cover__title">
            {['Workflow', 'Reimagined'].map((word, i) => (
              <span className="cover__word" key={word}>
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.12 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="cover__lede"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
          >
            Reimagining how relationship managers plan, coordinate and track
            their daily operations through a unified mobile-first experience,
            reducing coordination effort, improving visibility and connecting
            critical workflows.
          </motion.p>

          <motion.dl
            className="cover__meta"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.65 }}
          >
            {META.map((m) => (
              <div key={m.k}>
                <dt>{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.p
            className="cover__nda"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            NDA Case Study · Details modified while preserving the design process
          </motion.p>
        </div>

        <motion.div
          className="cover__phone"
          initial={{ opacity: 0, y: 10, rotateY: -26, rotateX: 8, rotateZ: 4 }}
          animate={{ opacity: 1, y: 18, rotateY: -11, rotateX: 4, rotateZ: 1.5 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
        >
          <motion.div
            className="cover__phone-float"
            animate={{ y: [0, -28, 0] }}
            transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
          >
            <div className="cover__phone-real">
              <img
                className="cover__hero-image"
                src={HERO_PHONE_SRC}
                alt="Relationship manager app shown on a floating phone"
              />
            </div>
          </motion.div>
          <div className="cover__reflection" />
        </motion.div>
      </div>

      <motion.div
        className="cover__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <span>Scroll to explore</span>
        <motion.div
          className="cover__scroll-dot"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
