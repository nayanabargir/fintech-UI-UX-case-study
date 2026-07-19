import './screens.css'
import './walk-screens.css'
import { IcMail, IcPhone, IcPin } from './icons'

export default function PhoneRmDetails() {
  return (
    <div className="scr wk">
      <div className="scr__status dark"><span>9:41</span><span style={{ letterSpacing: '1px' }}>● ▮ ▮</span></div>
      <div className="wk__nav">‹ Vikas Bhanushali <span>⋮</span></div>
      <div className="wk__body">
        <div className="wk__profile">
          <span className="wk__profile-ava">VB</span>
          <div><b>Vikas Bhanushali</b><span>Relationship Manager</span></div>
        </div>
        <p className="wk__k">Contact Details</p>
        <div className="wk__cd"><IcMail s={13} /> vikasbhanushali@axisbank.com</div>
        <div className="wk__cd"><IcPhone s={13} /> 022 2434847</div>
        <div className="wk__cd"><IcPhone s={13} /> +91 9045630141</div>
        <p className="wk__k">Job Details</p>
        <div className="wk__jd"><span>Department</span><b>Relationship Manager</b></div>
        <div className="wk__jd"><span>Employee ID</span><b>RM123456</b></div>
        <div className="wk__jd"><span>Reporting To</span><b>Nitin Verma</b></div>
        <p className="wk__k">Location</p>
        <div className="wk__cd"><IcPin s={13} /> Bombay Dyeing Mills, Worli, Mumbai</div>
      </div>
      <div className="wk__actions">
        <button className="wk__btn wk__btn--solid" style={{ width: '100%' }}>Done</button>
      </div>
    </div>
  )
}
