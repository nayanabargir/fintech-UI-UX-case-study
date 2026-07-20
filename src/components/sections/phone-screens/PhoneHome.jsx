import './screens.css'
import './phonehome.css'
import { IcSearch, IcBell, IcPlan, IcTarget, IcUsers, IcMenu } from './icons'

const DESK_ILLUSTRATION_SRC = `${import.meta.env.BASE_URL}assets/desk-illustration.png`

// RM landing / "Plan Your Day" hero screen — fully coded to match the design.
export default function PhoneHome() {
  return (
    <div className="ph2">
      <div className="ph2__status">
        <span>9:41</span>
        <span className="ph2__sys">
          <svg viewBox="0 0 18 12" width="17" height="11" fill="currentColor"><rect x="0" y="7" width="2.4" height="4" rx="0.6" /><rect x="3.4" y="5" width="2.4" height="6" rx="0.6" /><rect x="6.8" y="3" width="2.4" height="8" rx="0.6" /><rect x="10.2" y="1" width="2.4" height="10" rx="0.6" /></svg>
          <svg viewBox="0 0 16 12" width="15" height="11" fill="currentColor"><path d="M8 2.5c2.6 0 5 1 6.8 2.7l-1.3 1.3A7.7 7.7 0 0 0 8 4.3 7.7 7.7 0 0 0 2.5 6.5L1.2 5.2A9.7 9.7 0 0 1 8 2.5Zm0 3.4c1.5 0 2.9.6 3.9 1.6l-1.3 1.3A3.7 3.7 0 0 0 8 7.3c-1 0-2 .4-2.6 1.1L4 7.1A5.6 5.6 0 0 1 8 5.9Zm0 3.3 1.5 1.5L8 11.7 6.5 10.2 8 9.2Z" /></svg>
          <svg viewBox="0 0 26 12" width="24" height="11" fill="none"><rect x="0.6" y="0.6" width="22" height="10.8" rx="2.6" stroke="currentColor" strokeWidth="1.1" /><rect x="2.2" y="2.2" width="17" height="7.6" rx="1.4" fill="currentColor" /><rect x="23.4" y="3.6" width="1.8" height="4.8" rx="0.9" fill="currentColor" /></svg>
        </span>
      </div>

      <div className="ph2__top">
        <div className="ph2__brand">
          <span className="ph2__logo">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20 12 4l8 16" /><path d="M8 14h8" /></svg>
          </span>
          <span className="ph2__brandname">Axis Bank</span>
        </div>
        <div className="ph2__actions">
          <span className="ph2__bell"><IcBell s={17} /><i /></span>
          <span className="ph2__avatar" />
        </div>
      </div>

      <div className="ph2__search">
        <IcSearch s={15} />
        <span className="ph2__search-line" />
        <span className="ph2__send">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="#a4123f"><path d="M3 11 21 3l-8 18-2-7-8-3Z" /></svg>
        </span>
      </div>

      <div className="ph2__title">
        <b>YOUR DAY IS ALREADY PLANNED</b>
        <small>Let's get started</small>
      </div>

      <div className="ph2__illus">
        <img src={DESK_ILLUSTRATION_SRC} alt="Relationship manager planning the day at a desk" />
      </div>

      <div className="ph2__counts">
        <span><b>05</b> Tasks</span>
        <i />
        <span><b>08</b> Meetings</span>
      </div>

      <div className="ph2__bar">
        {[
          { ic: <IcPlan s={17} />, t: 'Plan\nYour Day' },
          { ic: <IcTarget s={17} />, t: 'Track\nPerformance' },
          { ic: <IcUsers s={17} />, t: 'Analyse\nCustomers' },
        ].map((a, i) => (
          <div className="ph2__bar-item" key={i}>
            <span className="ph2__bar-ic">{a.ic}</span>
            <small>{a.t}</small>
          </div>
        ))}
        <span className="ph2__fab"><IcMenu s={18} /></span>
      </div>
    </div>
  )
}
