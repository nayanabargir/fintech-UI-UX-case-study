import './supervisor-prototype.css'
import {
  IcBell,
  IcCalendar,
  IcChart,
  IcCheck,
  IcChevR,
  IcClose,
  IcMail,
  IcPhone,
  IcPin,
  IcSearch,
  IcTarget,
  IcUsers,
} from './icons'

const CUSTOMERS = [
  {
    id: 1,
    name: 'Satish Shah',
    phone: '123456789',
    tag: 'Burgundy',
    tagColor: '#8b1a4a',
    country: 'India',
    territory: 'M201-Kandivali, Mumbai',
    rm: 'Nikesh Jain',
    time: 'Tue, 10:00 am',
  },
  {
    id: 2,
    name: 'Nitin Verma',
    phone: '123456789',
    tag: 'HNI',
    tagColor: '#335c81',
    country: 'Texas-USA',
    territory: 'W201-Dallas, Texas',
    rm: 'Nikesh Jain',
    time: 'Tue, 10:00 am',
  },
  {
    id: 3,
    name: 'Rupali Naik',
    phone: '987654321',
    tag: 'Retail',
    tagColor: '#2a9d8f',
    country: 'India',
    territory: 'Pune',
    rm: 'Piyush H.',
    time: 'Wed, 12:30 pm',
  },
]

const TEAM = [
  { id: 'all', initials: 'All', label: 'All RMs' },
  { id: 'ph', initials: 'PH', label: 'Piyush H.' },
  { id: 'nj', initials: 'NJ', label: 'Nikesh J.' },
  { id: 'cs', initials: 'CS', label: 'Chinmay S.' },
  { id: 'sl', initials: 'SL', label: 'Shrikant L.' },
]

const RM_OPTIONS = [
  'Nikesh Jain',
  'Chinmay Sarkar',
  'Shrikant Limaye',
  'Piyush H.',
]

const REMARKS = [
  'Good Job',
  'Customer to be contacted again',
  'Suggest these offers to the customer',
  'Ask customer to rate the conversation',
]

const PRODUCTS = [
  'Mutual Funds',
  'Insurance',
  'Retail Loan',
  'Credit Card',
  'CASA',
  'Auto Loan',
]

const PROBABILITY = [
  { name: 'Term Loan', level: 'High', color: '#2A9D2A' },
  { name: 'Forex', level: 'Medium', color: '#E9A82E' },
]

const ACTIVITY_LOG = [
  {
    date: '26 June, 2020',
    time: '2:30 pm - 3:30 pm',
    product: 'Current Account',
    rm: 'Nitin Verma',
    probability: 'High',
    color: '#2A9D2A',
  },
  {
    date: '20 June, 2020',
    time: '2:30 pm - 3:30 pm, Worli',
    product: 'Forex',
    rm: 'Nitin Verma',
    probability: 'Medium',
    color: '#E9A82E',
  },
  {
    date: '10 June, 2020',
    time: '2:30 pm - 3:30 pm',
    product: 'Current Account',
    rm: 'Nitin Verma',
    probability: 'Low',
    color: '#c9003c',
  },
]

export const SUPERVISOR_FLOW = [
  { screen: 'calendar', params: {}, tapAt: null, label: 'Supervisor opens the app', duration: 3200 },
  { screen: 'calendar', params: {}, tapAt: [76, 71], label: "Taps 'View Customer List'", duration: 2800 },
  { screen: 'custList', params: {}, tapAt: null, label: 'Customer list loads with all RMs', duration: 3000 },
  { screen: 'custList', params: {}, tapAt: [52, 21], label: 'Filters by Nikesh J.', duration: 2400 },
  { screen: 'custList', params: { rmFilter: 'nj' }, tapAt: null, label: '5 customers for Nikesh Jain', duration: 3000 },
  { screen: 'custList', params: { rmFilter: 'nj' }, tapAt: [50, 55], label: 'Opens Satish Shah profile', duration: 2400 },
  { screen: 'profile', params: { cid: 1 }, tapAt: null, label: 'Satish Shah profile appears', duration: 3200 },
  { screen: 'profile', params: { cid: 1 }, tapAt: [50, 83], label: 'Opens Activities / Previous Meetings', duration: 2600 },
  { screen: 'profile', params: { cid: 1, openSection: 'Activities/Previous Meetings' }, tapAt: null, label: 'Activity log with probability tags', duration: 3200 },
  { screen: 'profile', params: { cid: 1, openSection: 'Activities/Previous Meetings' }, tapAt: [50, 42], label: "Taps 'Start Daily Review'", duration: 2600 },
  { screen: 'reviewMOM', params: { cid: 1 }, tapAt: null, label: 'Review MOM details opens', duration: 3200 },
  { screen: 'reviewMOM', params: { cid: 1 }, tapAt: [50, 26], label: 'Scrolls through appointment details', duration: 2600 },
  { screen: 'reviewMOM', params: { cid: 1, scroll: 200 }, tapAt: null, label: 'Products discussed: Term Loan, Forex', duration: 3000 },
  { screen: 'reviewMOM', params: { cid: 1, scroll: 400 }, tapAt: null, label: 'Expected probability of success', duration: 3000 },
  { screen: 'reviewMOM', params: { cid: 1, scroll: 600, selectRemark: 'Good Job' }, tapAt: [36, 88], label: "Selects 'Good Job' remark", duration: 2800 },
  { screen: 'reviewMOM', params: { cid: 1, scroll: 600, selectRemark: 'Good Job', selectProduct: 'Mutual Funds' }, tapAt: [28, 94], label: 'Recommends Mutual Funds', duration: 2800 },
  { screen: 'reviewMOM', params: { cid: 1, scroll: 700, selectRemark: 'Good Job', selectProduct: 'Mutual Funds', finishing: true }, tapAt: [69, 97], label: "Taps 'Finish Review'", duration: 2200 },
  { screen: 'done', params: {}, tapAt: null, label: 'Review submitted successfully', duration: 3600 },
  { screen: 'done', params: {}, tapAt: [50, 78], label: 'Back to Customer List', duration: 2400 },
  { screen: 'custList', params: { rmFilter: 'nj' }, tapAt: [85, 55], label: "Taps 'Assign to' on Satish Shah", duration: 2600 },
  { screen: 'assign', params: { cid: 1 }, tapAt: null, label: 'Assign RM sheet opens', duration: 3000 },
  { screen: 'assign', params: { cid: 1 }, tapAt: [50, 54], label: 'Selects Chinmay Sarkar', duration: 2600 },
  { screen: 'assign', params: { cid: 1, selected: 'Chinmay Sarkar' }, tapAt: [50, 93], label: 'Confirms assignment', duration: 2400 },
  { screen: 'assignDone', params: {}, tapAt: null, label: 'Customer successfully reassigned', duration: 99999 },
]

function Tag({ label, color = '#555' }) {
  return <span className="svp__tag" style={{ color }}>{label}</span>
}

function AppBar({ title, back = false, right = null, dark = false }) {
  return (
    <div className={`svp__appbar ${dark ? 'is-dark' : ''}`}>
      <div className="svp__appbar-left">
        {back ? (
          <span className="svp__back">‹</span>
        ) : (
          <span className="svp__warn">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3 2 21h20L12 3Z" />
              <path d="M12 9v5M12 18h.01" />
            </svg>
          </span>
        )}
        {title && <span className="svp__appbar-title">{title}</span>}
      </div>
      <div className="svp__appbar-right">
        {right || (
          <>
            <div className="svp__notif">
              <IcBell s={18} />
              <span>3</span>
            </div>
            <span className="svp__avatar-mini" />
          </>
        )}
      </div>
    </div>
  )
}

function Pulse({ x = 50, y = 50, visible }) {
  if (!visible) return null
  return (
    <div className="svp__pulse" style={{ left: `${x}%`, top: `${y}%` }}>
      <span className="svp__pulse-core" />
      <span className="svp__pulse-ring" />
    </div>
  )
}

function DashboardScreen() {
  return (
    <div className="svp svp--dashboard">
      <div className="svp__dashboard-hero">
        <div className="svp__dashboard-label">Supervisor View · Auto Demo</div>
        <h4>Workflow Reimagined</h4>
      </div>
      <AppBar />
      <div className="svp__dashboard-body">
        <div className="svp__summary-grid">
          <div className="svp__summary-card">
            <IcUsers s={18} />
            <b>42 RMs Active</b>
            <span>Across 6 regions today</span>
          </div>
          <div className="svp__summary-card">
            <IcTarget s={18} />
            <b>5 Concerns flagged</b>
            <span>Need supervisor attention</span>
          </div>
        </div>

        <div className="svp__module">
          <div>
            <strong>Customer Supervision</strong>
            <span>Monitor customer assignments and review MOMs</span>
          </div>
          <IcChevR s={16} />
        </div>

        <div className="svp__module">
          <div>
            <strong>Real-time Attendance</strong>
            <span>Track RM movement, activity and field status</span>
          </div>
          <IcCalendar s={16} />
        </div>

        <button className="svp__primary-cta">View Customer List</button>
      </div>
    </div>
  )
}

function CustomerListScreen({ rmFilter = 'all' }) {
  const filtered = rmFilter === 'nj' ? CUSTOMERS.slice(0, 2) : CUSTOMERS

  return (
    <div className="svp">
      <AppBar />
      <div className="svp__pane">
        <div className="svp__title-row">
          <div>
            <h3>Customer List</h3>
            <p>My Team</p>
          </div>
          <IcSearch s={20} />
        </div>

        <div className="svp__chip-row">
          {TEAM.map((member) => {
            const active = member.id === rmFilter
            return (
              <div className={`svp__chip ${active ? 'is-active' : ''}`} key={member.id}>
                <span>{member.initials}</span>
                <small>{member.label}</small>
              </div>
            )
          })}
        </div>

        <p className="svp__list-count">
          {rmFilter === 'nj' ? 'Total 2 Customers' : 'Total 8 Customers'}
        </p>

        <div className="svp__customer-list">
          {filtered.map((customer, idx) => (
            <div className="svp__customer-card" key={customer.id}>
              <div className="svp__customer-head">
                <h4>{customer.name} ({customer.phone})</h4>
                {idx === 0 && rmFilter === 'nj' ? <span className="svp__customer-dot" /> : null}
              </div>
              <Tag label={customer.tag} color={customer.tagColor} />
              <div className="svp__customer-grid">
                <div>
                  <small>Assigned RM</small>
                  <b>{customer.rm}</b>
                </div>
                <div>
                  <small>Country</small>
                  <b>{customer.country}</b>
                </div>
                <div>
                  <small>Territory</small>
                  <b>{customer.territory}</b>
                </div>
                <div>
                  <small>Next Follow-up</small>
                  <b>{customer.time}</b>
                </div>
              </div>
              <div className="svp__customer-actions">
                <button>Review MOM</button>
                <button className="is-link">
                  Assign to <IcChevR s={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProfileScreen({ cid = 1, openSection = null }) {
  const customer = CUSTOMERS.find((item) => item.id === cid) ?? CUSTOMERS[0]

  return (
    <div className="svp">
      <AppBar title={customer.name} back dark />
      <div className="svp__pane">
        <div className="svp__profile-card">
          <div className="svp__profile-top">
            <div>
              <div className="svp__profile-name">{customer.name} ({customer.phone})</div>
              <Tag label={customer.tag} color={customer.tagColor} />
            </div>
            <button className="svp__text-link">View Customer 360</button>
          </div>

          <div className="svp__profile-grid">
            <div>
              <small>Assigned RM</small>
              <b>{customer.rm}</b>
            </div>
            <div>
              <small>Country</small>
              <b>{customer.country}</b>
            </div>
            <div>
              <small>Territory</small>
              <b>{customer.territory}</b>
            </div>
            <div>
              <small>Next Follow-up</small>
              <b>{customer.time}</b>
            </div>
          </div>
        </div>

        <div className="svp__section-list">
          <div className="svp__section-item">
            <div className="svp__section-head">
              <span>Details</span>
              <IcChevR s={12} />
            </div>
          </div>
          <div className={`svp__section-item ${openSection ? 'is-open' : ''}`}>
            <div className="svp__section-head">
              <span>Activities / Previous Meetings</span>
              <IcChevR s={12} />
            </div>
            {openSection ? (
              <div className="svp__activity-log">
                <div className="svp__activity-header">
                  <strong>Activity Log</strong>
                  <span>View RM Mapping</span>
                </div>
                {ACTIVITY_LOG.map((item) => (
                  <div className="svp__activity-item" style={{ '--accent': item.color }} key={item.date + item.product}>
                    <div className="svp__activity-date">{item.date}</div>
                    <div className="svp__activity-time">{item.time}</div>
                    <div className="svp__activity-product">{item.product}</div>
                    <div className="svp__activity-rm">RM: {item.rm}</div>
                    <span className="svp__prob-tag" style={{ background: item.color }}>{item.probability} Probability</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <button className="svp__primary-cta svp__primary-cta--wide">Start Daily Review</button>
      </div>
    </div>
  )
}

function ReviewMOMScreen({
  cid = 1,
  scroll = 0,
  selectRemark = null,
  selectProduct = null,
  finishing = false,
}) {
  const customer = CUSTOMERS.find((item) => item.id === cid) ?? CUSTOMERS[0]

  return (
    <div className="svp">
      <AppBar title="Review MOM Details" back dark />
      <div className="svp__review-shell">
        <div className="svp__review-track" style={{ transform: `translateY(-${scroll}px)` }}>
          <div className="svp__review-card">
            <div className="svp__review-head">
              <div>
                <div className="svp__profile-name">{customer.name} ({customer.phone})</div>
                <Tag label={customer.tag} color={customer.tagColor} />
              </div>
              <span className="svp__text-link">RM: {customer.rm}</span>
            </div>
          </div>

          <DetailSection title="Details">
            <div className="svp__kv-grid">
              <KeyValue label="Appointment Date" value="28/08/2020" />
              <KeyValue label="Appointment Time" value="2:30 PM" />
              <KeyValue label="Duration" value="30 mins" />
              <KeyValue label="Appointment Status" value="Meeting Done" />
              <KeyValue label="Call Type" value="Product Sales" />
              <KeyValue label="Sub Product" value="Auto Loan" />
            </div>
            <p className="svp__detail-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin a leo
              eleifend, fermentum leo quis.
            </p>
          </DetailSection>

          <DetailSection title="Primary Purpose Of Meeting">
            <KeyValue label="Purpose" value="Cross-Sell Meeting" stacked />
          </DetailSection>

          <DetailSection title="Products Discussed">
            <KeyValue label="Products" value="Term Loan, Forex, Home Loan" stacked />
            <p className="svp__detail-text">
              1. Lorem ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </DetailSection>

          <DetailSection title="Expected Probability of Success">
            {PROBABILITY.map((item) => (
              <div className="svp__prob-row" key={item.name}>
                <span>{item.name}</span>
                <b style={{ background: item.color }}>{item.level}</b>
              </div>
            ))}
          </DetailSection>

          <DetailSection title="Actions Taken by RM">
            <div className="svp__action-box">
              <div className="svp__action-meta">2 Leads Created</div>
              <div className="svp__action-card">
                <strong>{customer.name}</strong>
                <div className="svp__mini-grid">
                  <KeyValue label="LG" value="Nitesh Thakur" stacked />
                  <KeyValue label="Product" value="Term Loan" stacked />
                  <KeyValue label="Branch" value="W701 Dahisar" stacked />
                </div>
              </div>
            </div>
          </DetailSection>

          <DetailSection title="Add Remarks">
            <div className="svp__remark-box">{selectRemark || 'Type here…'}</div>
            <div className="svp__pill-wrap">
              {REMARKS.map((item) => (
                <span className={`svp__pill ${selectRemark === item ? 'is-active' : ''}`} key={item}>
                  {item}
                </span>
              ))}
            </div>
          </DetailSection>

          <DetailSection title="Recommend Products / Offers">
            <div className="svp__pill-wrap">
              {PRODUCTS.map((item) => (
                <span className={`svp__pill ${selectProduct === item ? 'is-active' : ''}`} key={item}>
                  {item}
                </span>
              ))}
            </div>
          </DetailSection>
          <div className="svp__review-spacer" />
        </div>
      </div>

      <div className="svp__footer">
        <button className="svp__secondary-btn">Cancel</button>
        <button className={`svp__primary-btn ${finishing ? 'is-success' : ''}`}>
          {finishing ? 'Submitting…' : 'Finish Review'}
        </button>
      </div>
    </div>
  )
}

function DoneScreen({ assign = false }) {
  return (
    <div className="svp svp--centered">
      <AppBar dark />
      <div className="svp__success">
        <div className={`svp__success-icon ${assign ? 'is-blue' : ''}`}>
          <IcCheck s={26} />
        </div>
        <h3>{assign ? 'Customer Reassigned!' : 'Supervisory Review Received'}</h3>
        <p>
          {assign
            ? 'Satish Shah has been successfully assigned to Chinmay Sarkar.'
            : 'Your review for Satish Shah has been recorded. The RM has been notified.'}
        </p>
        <button className="svp__dark-chip">
          {assign ? 'Back to Customer List' : 'Back to Customer List'}
        </button>
      </div>
    </div>
  )
}

function AssignScreen({ cid = 1, selected = null }) {
  const customer = CUSTOMERS.find((item) => item.id === cid) ?? CUSTOMERS[0]

  return (
    <div className="svp">
      <AppBar title="Assign" back dark />
      <div className="svp__pane">
        <div className="svp__assign-card">
          <div className="svp__profile-name">{customer.name} ({customer.phone})</div>
          <Tag label={customer.tag} color={customer.tagColor} />
          <div className="svp__profile-grid">
            <div>
              <small>Country</small>
              <b>{customer.country}</b>
            </div>
            <div>
              <small>Territory</small>
              <b>{customer.territory}</b>
            </div>
          </div>
        </div>

        <div className="svp__assign-block">
          <small>Present RM</small>
          <b>{customer.rm}</b>
        </div>

        <div className="svp__assign-block">
          <strong>Assign to</strong>
        </div>

        <div className="svp__assign-list">
          {RM_OPTIONS.map((item) => (
            <div className={`svp__assign-row ${selected === item ? 'is-active' : ''}`} key={item}>
              <span>{item}</span>
              {selected === item ? (
                <span className="svp__assign-check">
                  <IcCheck s={11} />
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className="svp__footer">
        <button className={`svp__primary-btn ${selected ? '' : 'is-disabled'}`}>
          {selected ? 'Done' : 'Select an RM'}
        </button>
      </div>
    </div>
  )
}

function KeyValue({ label, value, stacked = false }) {
  return (
    <div className={`svp__kv ${stacked ? 'is-stacked' : ''}`}>
      <small>{label}</small>
      <b>{value}</b>
    </div>
  )
}

function DetailSection({ title, children }) {
  return (
    <section className="svp__detail-section">
      <div className="svp__detail-head">
        <strong>{title}</strong>
        <IcChevR s={12} />
      </div>
      <div>{children}</div>
    </section>
  )
}

export default function SupervisorPrototypePhone({ step, pulseVisible = false }) {
  const screen = step?.screen ?? 'calendar'
  const params = step?.params ?? {}
  const tapAt = step?.tapAt ?? [50, 50]

  let content = null
  if (screen === 'calendar') content = <DashboardScreen />
  else if (screen === 'custList') content = <CustomerListScreen {...params} />
  else if (screen === 'profile') content = <ProfileScreen {...params} />
  else if (screen === 'reviewMOM') content = <ReviewMOMScreen {...params} />
  else if (screen === 'done') content = <DoneScreen />
  else if (screen === 'assign') content = <AssignScreen {...params} />
  else if (screen === 'assignDone') content = <DoneScreen assign />
  else content = <DashboardScreen />

  return (
    <div className="svp__canvas">
      {content}
      <Pulse x={tapAt[0]} y={tapAt[1]} visible={pulseVisible && !!step?.tapAt} />
    </div>
  )
}
