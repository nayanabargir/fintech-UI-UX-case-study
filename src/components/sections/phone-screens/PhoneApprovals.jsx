import './screens.css'
import './walk-screens.css'

const ROWS = [
  { n: 'Ms. Rupali Nagavkar', s: 'Pending', c: '#f59e0b' },
  { n: 'Mr. Mahendra Singh', s: 'Approved', c: '#10b981' },
  { n: 'Ms. Rachana Gupte', s: 'Rejected', c: '#e11d5a' },
]

export default function PhoneApprovals() {
  return (
    <div className="scr wk">
      <div className="scr__status dark"><span>9:41</span><span style={{ letterSpacing: '1px' }}>● ▮ ▮</span></div>
      <div className="wk__nav">‹ Approvals <span>⋮</span></div>
      <div className="wk__tabs"><span>Disbursement</span><span>Leaves</span><span className="is-active">Regularization</span></div>
      <div className="wk__body">
        <p className="wk__k">Yesterday</p>
        {ROWS.map((r) => (
          <div className="wk__appr" key={r.n}>
            <div className="wk__appr-head">
              <span className="wk__ava" />
              <b>{r.n}</b>
              <span className="wk__badge" style={{ color: r.c, background: `${r.c}1a` }}>{r.s}</span>
            </div>
            <p className="wk__appr-sub">On Duty Regularization · Time Off · Client Site</p>
            <p className="wk__appr-sub">Tue, 19th Aug · 09:00 am - 18:00 pm</p>
            {r.s === 'Pending' && (
              <div className="wk__appr-actions"><span className="rej">✕ Reject</span><span className="acc">✓ Accept</span></div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
