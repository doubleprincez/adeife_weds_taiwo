import { useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import useReveal from '../hooks/useReveal'
import './SharePhotos.css'

const ALBUM_URL = 'https://drive.google.com/drive/folders/1W-zr43175SLuabJu53M2Pm8WRlTi76Tp'

export default function SharePhotos() {
  const ref = useRef()
  const visible = useReveal(ref)

  return (
    <section className={`share-photos ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="share-bg" />
      <div className="share-content">
        <p className="section-label">You were there too!</p>
        <h2 className="share-title">Share Your Moments</h2>
        <p className="share-desc">
          Captured a beautiful moment on our special day?<br />
          We'd love to see it — add your photos to our shared album.
        </p>

        <div className="share-card glass">
          <div className="qr-wrap">
            <QRCodeSVG
              value={ALBUM_URL}
              size={180}
              bgColor="transparent"
              fgColor="#7dd8cc"
              level="H"
              includeMargin={false}
            />
            <p className="qr-hint">Scan to open album</p>
          </div>

          <div className="share-divider" />

          <div className="share-link-wrap">
            <p className="share-or">or tap the button below</p>
            <a
              href={ALBUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="share-btn"
            >
              📸 Add Your Photos
            </a>
            <p className="share-url">{ALBUM_URL}</p>
          </div>
        </div>

        <p className="share-tag">#A&T  affairs’26</p>
      </div>
    </section>
  )
}
