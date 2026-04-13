import { useRef, useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Gallery.css'

const photos = Array.from({ length: 19 }, (_, i) => `/p${i + 1}.jpeg`)

export default function Gallery() {
  const ref = useRef()
  const visible = useReveal(ref, 0.05)
  const [lightbox, setLightbox] = useState(null)

  return (
    <>
      <section className={`gallery ${visible ? 'revealed' : ''}`} ref={ref}>
        <p className="section-label">Memories We've Made</p>
        <h2 className="gallery-title">Our Story in Pictures</h2>

        <div className="gallery-grid">
          {photos.map((src, i) => (
            <div
              key={i}
              className="gallery-item"
              style={{ transitionDelay: `${(i % 6) * 0.07}s` }}
              onClick={() => setLightbox(i)}
            >
              <img src={src} alt={`Adeife and Taiwo ${i + 1}`} loading="lazy" />
              <div className="gallery-overlay">
                <span>🔍</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lb-close" onClick={() => setLightbox(null)}>✕</button>
          <button className="lb-prev" onClick={e => { e.stopPropagation(); setLightbox((lightbox - 1 + photos.length) % photos.length) }}>‹</button>
          <img src={photos[lightbox]} alt="" onClick={e => e.stopPropagation()} />
          <button className="lb-next" onClick={e => { e.stopPropagation(); setLightbox((lightbox + 1) % photos.length) }}>›</button>
        </div>
      )}
    </>
  )
}
