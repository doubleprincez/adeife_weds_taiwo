import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import './Families.css'

export default function Families() {
  const ref = useRef()
  const visible = useReveal(ref)

  return (
    <section className={`families section ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="families-bg" />
      <div className="families-content glass-dark">
        <p className="section-label">With the blessings of</p>
        <div className="families-grid">
          <div className="family-card glass" style={{ animationDelay: '0.1s' }}>
            <div className="family-icon">🌿</div>
            <p className="family-title">The Adeniyi Family</p>
            <p className="family-names">DR. OLUBOLANLE</p>
            <p className="family-names">&amp; LATE MRS. MOJISOLA ADENIYI</p>
          </div>
          <div className="family-and">
            <span>&amp;</span>
          </div>
          <div className="family-card glass" style={{ animationDelay: '0.3s' }}>
            <div className="family-icon">🌿</div>
            <p className="family-title">The Abodunrin Family</p>
            <p className="family-names">LATE MR. OLANIYAN</p>
            <p className="family-names">&amp; MRS. OLUFUNMILAYO ABODUNRIN</p>
          </div>
        </div>
        <p className="families-request">
          Request the honor of your presence at the
        </p>
        <p className="families-event">Holy Solemnization</p>
        <p className="families-sub">of their children</p>
      </div>
    </section>
  )
}
