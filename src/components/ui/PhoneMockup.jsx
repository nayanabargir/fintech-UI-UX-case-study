import './phone.css'

/**
 * Realistic phone frame. Children render inside the 6.1" screen (screen ~ 300x650 at scale).
 * `scale` shrinks the whole device. `chrome` toggles the status bar.
 */
export default function PhoneMockup({ children, scale = 1, className = '', style }) {
  return (
    <div
      className={`phone ${className}`}
      style={{ '--phone-scale': scale, ...style }}
    >
      <div className="phone__frame">
        <div className="phone__notch" />
        <div className="phone__screen">{children}</div>
      </div>
    </div>
  )
}
