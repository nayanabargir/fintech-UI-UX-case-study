import './screens.css'
import './planlist.css'
import { IcCalendar, IcBell, IcMenu } from './icons'

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const DATES = ['02', '03', '04', '05', '06', '07', '08']
const ITEMS = [
  { t: '08', ap: '00', task: 'Internal Meeting', sub: 'Morning Huddle', dur: '15 mins' },
  { t: '09', ap: '00', task: 'Customer Meeting', sub: 'Gaurav Hegiste', dur: '30 mins' },
  { t: '10', ap: '00', task: 'Training', sub: 'Client Interaction', dur: '1 hour' },
  { t: '11', ap: '00', task: 'Travelling to Thane', sub: '', dur: '1 hour' },
  { t: '12', ap: '00', task: 'Customer Meeting', sub: 'Rajesh Patel', dur: '15 mins' },
]

export default function PhonePlanList() {
  return (
    <div className="scr">
      <div className="scr__status dark"><span>9:41</span><span style={{ letterSpacing: '1px' }}>● ▮ ▮</span></div>
      <div className="pl__head">
        <div className="scr__logo" style={{ width: 22, height: 22, fontSize: 12, background: '#a4123f', color: '#fff' }}>Q</div>
        <div className="scr__topicons" style={{ color: '#a4123f' }}><IcBell s={15} /><div className="scr__avatar" style={{ width: 20, height: 20 }} /></div>
      </div>

      <div className="pl__banner">
        <div className="pl__banner-art">
          <svg viewBox="0 0 60 34" width="60" height="34" fill="none"><rect x="6" y="6" width="30" height="20" rx="2" fill="#ffd0e0" /><rect x="38" y="10" width="16" height="16" rx="2" fill="#a4123f" /><circle cx="20" cy="14" r="4" fill="#a4123f" /></svg>
        </div>
        <b>Plan Your Day</b>
      </div>

      <div className="pl__cal">
        <div className="pl__month"><IcCalendar s={13} /> Aug 2020 <span>+</span></div>
        <div className="pl__week">
          {DAYS.map((d, i) => (
            <span key={i} className={DATES[i] === '06' ? 'is-today' : ''}>
              <i>{d}</i>{DATES[i]}
            </span>
          ))}
        </div>
      </div>

      <div className="pl__body">
        <p className="pl__intime">In time · 9:00 AM <b>View customer list</b></p>
        {ITEMS.map((it, i) => (
          <div className="pl__row" key={i}>
            <span className="pl__time">{it.t}<small>{it.ap}</small></span>
            <span className="pl__task"><b>{it.task}</b>{it.sub && <span>{it.sub}</span>}</span>
            <span className="pl__dur">{it.dur}</span>
          </div>
        ))}
      </div>
      <div className="scr__fab"><IcMenu s={16} /></div>
    </div>
  )
}
