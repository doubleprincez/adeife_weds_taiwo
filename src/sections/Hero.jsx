import './Hero.css'

export default function Hero({ scrollY }) {
  return (
    <section className="hero">
      {/* Parallax background — couple photo */}
      <div
        className="hero-bg"
        style={{
          transform: `translateY(${scrollY * 0.45}px)`,
          backgroundImage: "url('/p8.jpeg')",
          backgroundPosition: 'center 10%',
        }}
      />
      {/* Teal overlay */}
      <div className="hero-overlay" />

      {/* Floating stars */}
      <div className="stars" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
            }}
          />
        ))}
      </div>

      <div className="hero-content glass">
        <p className="hero-script">The Families of</p>
        <div className="hero-divider" />
        <h1 className="hero-names">
          <span className="name-bride">Adeife</span>
          <span className="hero-ampersand">&amp;</span>
          <span className="name-groom">Taiwo</span>
        </h1>
        <div className="hero-divider" />
        <p className="hero-sub">Holy Solemnization</p>
        <p className="hero-date-badge">May 30 · 2026</p>
        <div className="scroll-hint">
          <span>Scroll to explore</span>
          <div className="scroll-arrow" />
        </div>
      </div>
    </section>
  )
}
