import './screens.css'
import './walk-screens.css'
import { IcCheck, IcClose } from './icons'

// Internal Meeting detail screen
export default function PhoneMeeting() {
  return (
    <div className="scr wk">
      <div className="scr__status dark"><span>9:41</span><span style={{ letterSpacing: '1px' }}>● ▮ ▮</span></div>
      <div className="wk__nav">‹ Internal Meeting <span>⋮</span></div>
      <div className="wk__body">
        <p className="wk__k">Purpose of the Meeting</p>
        <p className="wk__v">Incentive Module Discussion</p>
        <p className="wk__k">Date</p>
        <p className="wk__v">Tue, 20th Aug 2020</p>
        <p className="wk__k">Time</p>
        <p className="wk__v">17:00 - 18:00 (IST) · 10:00 - 11:00 (USA)</p>
        <div className="wk__pill">✓ No Conflicts</div>
        <p className="wk__k">Attendees</p>
        {['Nitesh Thakur', 'Ritesh Jahagirdar'].map((n) => (
          <div className="wk__att" key={n}><span className="wk__ava" />{n}</div>
        ))}
        <p className="wk__k">Teams Meeting <b className="wk__join">JOIN</b></p>
      </div>
      <div className="wk__actions">
        <button className="wk__btn wk__btn--ghost"><IcClose s={13} /> Reject</button>
        <button className="wk__btn wk__btn--solid"><IcCheck s={13} /> Accept</button>
      </div>
    </div>
  )
}
