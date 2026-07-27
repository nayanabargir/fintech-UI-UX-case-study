import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { fadeUp, stagger, viewport, scaleIn } from '../ui/motion'
import './ecosystem.css'

const stk = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
const I = {
  crm: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><circle cx="12" cy="8" r="3.2" /><path d="M6 19a6 6 0 0 1 12 0" /></svg>,
  cal: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9h18M8 3v4M16 3v4" /></svg>,
  mail: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
  headset: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><path d="M4 13a8 8 0 0 1 16 0M4 13v3a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2Zm16 0v3a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 0Z" /></svg>,
  check: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><circle cx="12" cy="12" r="8" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>,
  sheet: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>,
  bars: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8" /></svg>,
  folder: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></svg>,
  trend: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><path d="M4 16l5-5 3 3 6-7" /><path d="M18 4h3v3" /></svg>,
  pin: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><path d="M12 21s7-6.3 7-11a7 7 0 0 0-14 0c0 4.7 7 11 7 11Z" /><circle cx="12" cy="10" r="2.4" /></svg>,
  doc: <svg viewBox="0 0 24 24" width="20" height="20" {...stk}><path d="M6 3h8l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" /><path d="M8 12h6M8 16h6" /></svg>,
}

// viewBox 0 0 1000 620 — hub centred, nodes placed symmetrically around it
const HUB = { x: 500, y: 310, r: 82 }
const FLOW = { info: '#2b2942', handoff: '#e5342b', status: '#3b5bdb' }

// Symmetric radial layout: 3 across the top, 2 per side, 4 across the bottom.
const NODES = [
  // top row (mirrored around x=500)
  { id: 'crm', x: 230, y: 72, t: 'CRM System', d: 'Customer data & history', ic: I.crm, c: '#16a34a', f: 'info' },
  { id: 'cal', x: 500, y: 72, t: 'Calendar & Tasks', d: 'Meetings & reminders', ic: I.cal, c: '#7c3aed', f: 'info' },
  { id: 'mail', x: 770, y: 72, t: 'Email', d: 'Client communication', ic: I.mail, c: '#ea580c', f: 'info' },
  // upper sides (mirrored around x=500, y=248)
  { id: 'req', x: 118, y: 248, t: 'Customer Requests', d: 'Calls, emails & notes', ic: I.headset, c: '#2563eb', f: 'handoff' },
  { id: 'appr', x: 882, y: 248, t: 'Approvals', d: 'Multi-level approvals', ic: I.check, c: '#0d9488', f: 'handoff' },
  // lower sides (mirrored around x=500, y=372)
  { id: 'track', x: 118, y: 372, t: 'Manual Tracking', d: 'Excel sheet tracking', ic: I.sheet, c: '#16a34a', f: 'status' },
  { id: 'rep', x: 882, y: 372, t: 'Reporting', d: 'Manual, multi-format', ic: I.bars, c: '#2563eb', f: 'status' },
  // bottom row (mirrored around x=500)
  { id: 'docs', x: 200, y: 548, t: 'Documents & Files', d: 'Across drives & folders', ic: I.folder, c: '#7c3aed', f: 'info' },
  { id: 'perf', x: 400, y: 548, t: 'Performance Tracking', d: 'Targets & scorecards', ic: I.trend, c: '#e5342b', f: 'handoff' },
  { id: 'field', x: 600, y: 548, t: 'Field Visits', d: 'Via calls / WhatsApp', ic: I.pin, c: '#16a34a', f: 'handoff' },
  { id: 'paper', x: 800, y: 548, t: 'Paper-based Work', d: 'Forms on paper', ic: I.doc, c: '#92400e', f: 'status' },
]

const LEGEND = [
  { c: FLOW.info, t: 'Information / data flow', s: 'between tools' },
  { c: FLOW.handoff, t: 'Manual handoffs / rework', s: 'delays & duplication' },
  { c: FLOW.status, t: 'Status updates & follow-ups', s: 'over calls / messages / emails' },
]

function edge(from, to, pad) {
  const dx = to.x - from.x, dy = to.y - from.y
  const l = Math.hypot(dx, dy)
  return { x: from.x + (dx / l) * pad, y: from.y + (dy / l) * pad }
}
function arc(node, bend) {
  const s = edge(HUB, node, HUB.r + 10)
  const e = edge(node, HUB, 92)
  const mx = (s.x + e.x) / 2, my = (s.y + e.y) / 2
  const dx = e.x - s.x, dy = e.y - s.y, l = Math.hypot(dx, dy)
  const cx = mx + (-dy / l) * bend, cy = my + (dx / l) * bend
  return `M${s.x.toFixed(1)} ${s.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`
}

const OBSERVED = [
  'Customer information was distributed across multiple tools.',
  'Teams followed different workflows across regions.',
  'Tracking, reporting, approval workflows still relied on manual coordination and offline processes.',
]

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="section section--alt">
      <div className="container">
        <Reveal className="eco-head">
          <h2 className="section-title">The Existing Ecosystem</h2>
        </Reveal>

        <div className="eco-body">
          <div className="eco-left">
            <Reveal>
              <p className="section-sub">
                Through stakeholder interviews and workflow mapping, we
                identified the tools and processes relationship managers relied
                on throughout the day.
              </p>
            </Reveal>

            <Reveal variants={fadeUp} className="eco-observed-block">
              <p className="eco-observed-label">What we observed</p>
              <div className="eco-observed-card">
                <motion.ul className="eco-observed" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport}>
                  {OBSERVED.map((o, i) => (
                    <motion.li key={i} variants={fadeUp}>
                      <span className="eco-observed__num">{`0${i + 1}`}</span>
                      <span>{o}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </Reveal>
          </div>

          <div className="eco-right">
            <p className="eco-map-title">Fragmented &amp; disconnected ecosystem</p>

            <Reveal variants={scaleIn} className="eco-diagram">
          <svg className="eco-arrows" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet" aria-hidden>
            <defs>
              {Object.entries(FLOW).map(([k, col]) => (
                <marker key={k} id={`ah-${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M0 0L10 5L0 10z" fill={col} />
                </marker>
              ))}
            </defs>
            {NODES.map((n, i) => (
              <motion.path
                key={n.id}
                className="eco-arrow"
                d={arc(n, i % 2 ? 34 : -34)}
                stroke={FLOW[n.f]}
                markerEnd={`url(#ah-${n.f})`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.85 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.06 }}
              />
            ))}
          </svg>

          <div className="eco-hub">
            <span className="eco-hub__pulse" />
            <span className="eco-hub__ico">{I.crm}</span>
            <b>Relationship Manager</b>
            <small>Constant context switching</small>
          </div>

          {NODES.map((n, i) => (
            <motion.div
              key={n.id}
              className="eco-node"
              style={{ left: `${(n.x / 1000) * 100}%`, top: `${(n.y / 620) * 100}%` }}
              /* x/y translate keeps the box centred on its coordinate even while
                 framer-motion animates scale (which overrides any CSS transform) */
              initial={{ opacity: 0, scale: 0.7, x: '-50%', y: '-50%' }}
              whileInView={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              viewport={{ once: false }}
              transition={{ duration: 0.45, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="eco-node__ic" style={{ color: n.c }}>{n.ic}</span>
              <div className="eco-node__txt">
                <b>{n.t}</b>
                <span>{n.d}</span>
              </div>
            </motion.div>
          ))}

        </Reveal>

            <Reveal variants={fadeUp} className="eco-legend">
              {LEGEND.map((l) => (
                <div className="eco-legend__item" key={l.t}>
                  <span className="eco-legend__line" style={{ color: l.c }}>
                    <svg viewBox="0 0 40 10" width="40" height="10"><line x1="2" y1="5" x2="30" y2="5" stroke={l.c} strokeWidth="2" strokeDasharray="5 4" /><path d="M30 1l6 4-6 4z" fill={l.c} /></svg>
                  </span>
                  <div><b>{l.t}</b><span>{l.s}</span></div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
