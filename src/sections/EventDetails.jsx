import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import './EventDetails.css'

const details = [
  { icon: '📅', label: 'Date', value: 'Saturday, May 30', sub: '2026' },
  { icon: '⏰', label: 'Time', value: 'Engagement', sub: '12:00 PM' },
  { icon: '📍', label: 'Venue', value: 'The Marque Event Center', sub: 'Odi-Olowo LGA Secretariat, Besides Spar Supermarket, Town Planning Way, Ilupeju, Lagos' },
  { icon: '🎨', label: 'Colour Code', value: 'Shades of Green', sub: '' },
]

export default function EventDetails() {
  const ref = useRef()
  const visible = useReveal(ref)

  return (
    <section className={`event-details ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="event-parallax-bg" />
      <div className="event-content">
        <p className="section-label">Which will take place</p>
        <h2 className="event-title">Event Details</h2>

        <div className="details-grid">
          {details.map((d, i) => (
            <div
              key={d.label}
              className="detail-card glass"
              style={{ animationDelay: `${i * 0.15}s`, transitionDelay: `${i * 0.1}s` }}
            >
              <div className="detail-icon">{d.icon}</div>
              <p className="detail-label">{d.label}</p>
              <p className="detail-value">{d.value}</p>
              {d.sub && <p className="detail-sub">{d.sub}</p>}
            </div>
          ))}
        </div>

        <div className="reception-note glass-dark">
          <p className="reception-script">Reception to follow immediately</p>
          <p className="nb-note"><em>N.B: This is not the pass to the venue!</em></p>
        </div>
      </div>
    </section>
  )
}
