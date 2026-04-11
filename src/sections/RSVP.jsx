import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import './RSVP.css'

const contacts = [
  { name: 'Den. Lanre Adewunmi', phone: '09030113000' },
  { name: 'Temitayo Ekundayo', phone: '07060690122' },
]

export default function RSVP() {
  const ref = useRef()
  const visible = useReveal(ref)

  return (
    <section className={`rsvp ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="rsvp-bg" />
      <div className="rsvp-content">
        <p className="section-label">We'd love to see you</p>
        <h2 className="rsvp-title">RSVP</h2>

        <div className="rsvp-cards">
          {contacts.map((c, i) => (
            <a
              key={c.phone}
              href={`tel:${c.phone}`}
              className="rsvp-card glass"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="rsvp-avatar">{c.name.charAt(0)}</div>
              <div>
                <p className="rsvp-name">{c.name}</p>
                <p className="rsvp-phone">{c.phone}</p>
              </div>
              <span className="rsvp-call-icon">📞</span>
            </a>
          ))}
        </div>

        <div className="footer-names">
          <span className="footer-name">Adeife</span>
          <span className="footer-amp">&amp;</span>
          <span className="footer-name">Taiwo</span>
        </div>
        <p className="footer-date">May 30, 2026</p>
        <p className="footer-tag">#AdeifeMeetsTaiwo2026</p>
      </div>
    </section>
  )
}
