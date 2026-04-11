import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import './Couple.css'

export default function Couple() {
  const ref = useRef()
  const visible = useReveal(ref)

  return (
    <section className={`couple section ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="couple-inner">
        <div className="couple-name-block left-name">
          <div className="couple-photo-frame">
            <img src="/bride.jpeg" alt="Adeife" className="couple-photo" />
          </div>
          <p className="couple-label">Bride</p>
          <h2 className="couple-name bride-name">Adeife</h2>
          <p className="couple-family">Daughter of Dr. Olubolanle<br />&amp; Late Mrs. Mojisola Adeniyi</p>
        </div>

        <div className="couple-center">
          <div className="ring-outer">
            <div className="ring-inner">
              {/* <span className="ring-symbol">💍</span> */}
            </div>
          </div>
          <div className="couple-ampersand">&amp;</div>
        </div>

        <div className="couple-name-block right-name">
          <div className="couple-photo-frame">
            <img src="/groom.jpeg" alt="Taiwo" className="couple-photo" />
          </div>
          <p className="couple-label">Groom</p>
          <h2 className="couple-name groom-name">Taiwo</h2>
          <p className="couple-family">Son of Late Mr. Olaniyan<br />&amp; Mrs. Olufunmilayo Abodunrin</p>
        </div>
      </div>

      <div className="couple-quote glass-dark">
        <p>"Two souls, one heart — bound by love, blessed by family."</p>
      </div>
    </section>
  )
}
