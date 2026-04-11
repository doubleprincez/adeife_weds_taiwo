import './PhotoStrip.css'

const strip1 = ['/p2.jpeg','/p4.jpeg','/p5.jpeg','/p6.jpeg','/p7.jpeg','/p9.jpeg','/p10.jpeg','/p11.jpeg','/p12.jpeg']
const strip2 = ['/p13.jpeg','/p14.jpeg','/p15.jpeg','/p16.jpeg','/p17.jpeg','/p18.jpeg','/p19.jpeg','/p2.jpeg','/p4.jpeg']

export default function PhotoStrip() {
  return (
    <div className="photo-strip-wrapper">
      <p className="strip-label">Our Journey Together</p>

      {/* Row 1 — scrolls left */}
      <div className="strip-track">
        <div className="strip-inner strip-left">
          {[...strip1, ...strip1].map((src, i) => (
            <div key={i} className="strip-item">
              <img src={src} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="strip-track">
        <div className="strip-inner strip-right">
          {[...strip2, ...strip2].map((src, i) => (
            <div key={i} className="strip-item">
              <img src={src} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
