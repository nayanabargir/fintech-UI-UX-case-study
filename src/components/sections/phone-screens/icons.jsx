// Tiny inline stroke icons used inside phone screens (currentColor).
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const IcSearch = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 14} height={p.s || 14} {...S}><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" /></svg>
)
export const IcBell = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
)
export const IcCalendar = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9h18M8 3v4M16 3v4" /></svg>
)
export const IcTarget = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></svg>
)
export const IcUsers = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><circle cx="9" cy="8" r="3" /><path d="M4 20a5 5 0 0 1 10 0" /><path d="M17 8a3 3 0 0 1 0 6M20 20a5 5 0 0 0-3-4.6" /></svg>
)
export const IcPlan = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>
)
export const IcMenu = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
)
export const IcChevR = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 14} height={p.s || 14} {...S}><path d="m9 6 6 6-6 6" /></svg>
)
export const IcCheck = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><path d="m5 13 4 4L19 7" /></svg>
)
export const IcClose = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const IcPin = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><path d="M12 21s7-6.3 7-11a7 7 0 0 0-14 0c0 4.7 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
)
export const IcPhone = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L20 13l1 4v2a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" /></svg>
)
export const IcMail = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
)
export const IcChart = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} {...S}><path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-7" /></svg>
)
export const IcSun = (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 20} height={p.s || 20} fill="none" stroke={p.c || '#f59e0b'} strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" fill={p.c || '#f59e0b'} stroke="none" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></svg>
)
