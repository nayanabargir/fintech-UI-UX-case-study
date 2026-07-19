import './screens.css'
import './attendance-screen.css'
import { IcBell, IcPin } from './icons'

const SCENES = {
  wfh: { label: 'You seem to be', place: 'Working from Home', art: 'home', cta: 'Check in' },
  office: { label: 'You are at your', place: 'Office Location', art: 'office', cta: 'Check in' },
  meeting: { label: 'All the best for', place: 'Your Meeting', art: 'meeting', cta: 'Check in', hero: true, loc: 'Pune, S. Gokhale Nagar, Kothrud, Mumbai' },
  onway: { label: 'Where are you heading', place: 'On the Way', art: 'transit', cta: 'Check in' },
  mark: { label: 'Where are you heading', place: 'Mark Attendance', art: 'desk', cta: 'Checked in', done: true },
}

export default function AttendanceScreen({ scene = 'wfh' }) {
  const s = SCENES[scene]
  return (
    <div className={`scr att ${s.hero ? 'att--hero' : ''}`}>
      <div className="scr__status dark">
        <span>9:02</span>
        <span style={{ letterSpacing: '1px' }}>● ▮ ▮</span>
      </div>
      <div className="att__bar">
        <div className="scr__logo" style={{ width: 22, height: 22, fontSize: 12 }}>Q</div>
        <div className="scr__topicons"><IcBell s={15} /><div className="scr__avatar" style={{ width: 20, height: 20 }} /></div>
      </div>

      <div className="att__body">
        <div className={`att__art att__art--${s.art}`}>
          <ArtFor kind={s.art} />
        </div>
        <p className="att__title">Attendance</p>
        <p className="att__time">09:02 <small>am</small></p>
        <p className="att__label">{s.label}</p>
        <p className="att__place">{s.place}</p>
        {s.loc && (
          <p className="att__loc"><IcPin s={12} /> {s.loc}</p>
        )}
      </div>

      <div className="att__foot">
        <button className={`att__cta ${s.done ? 'is-done' : ''}`}>
          {s.done ? '✓ ' : ''}{s.cta}
        </button>
        <div className="att__links"><span>Apply leave</span><i /><span>Regularize</span></div>
      </div>
    </div>
  )
}

function ArtFor({ kind }) {
  const stroke = '#a4123f'
  if (kind === 'meeting') return (
    <svg viewBox="0 0 120 80" width="120" height="80" fill="none">
      <rect x="30" y="20" width="60" height="34" rx="3" fill="#ffe1ec" />
      <path d="M36 48c2-8 8-12 12-12s10 4 12 12M60 48c2-8 8-12 12-12s10 4 12 12" stroke={stroke} strokeWidth="2" />
      <circle cx="48" cy="30" r="5" fill={stroke} /><circle cx="72" cy="30" r="5" fill={stroke} />
    </svg>
  )
  if (kind === 'transit') return (
    <svg viewBox="0 0 120 80" width="120" height="80" fill="none">
      <rect x="40" y="24" width="40" height="34" rx="6" fill="#ffe1ec" stroke={stroke} strokeWidth="2" />
      <path d="M40 40h40" stroke={stroke} strokeWidth="2" /><circle cx="48" cy="60" r="4" fill={stroke} /><circle cx="72" cy="60" r="4" fill={stroke} />
    </svg>
  )
  if (kind === 'office') return (
    <svg viewBox="0 0 120 80" width="120" height="80" fill="none">
      <rect x="44" y="20" width="32" height="40" rx="2" fill="#ffe1ec" stroke={stroke} strokeWidth="2" />
      <path d="M50 28h4M62 28h4M50 36h4M62 36h4M50 44h4M62 44h4" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
  // home / desk
  return (
    <svg viewBox="0 0 120 80" width="120" height="80" fill="none">
      <path d="M40 40 60 24l20 16" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="46" y="40" width="28" height="20" rx="2" fill="#ffe1ec" stroke={stroke} strokeWidth="2" />
      <rect x="56" y="48" width="8" height="12" fill={stroke} />
    </svg>
  )
}
