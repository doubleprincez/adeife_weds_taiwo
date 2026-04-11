import { useEffect, useRef } from 'react'
import './FloatingPetals.css'

const PETALS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 8}s`,
  duration: `${6 + Math.random() * 8}s`,
  size: `${14 + Math.random() * 20}px`,
  opacity: 0.4 + Math.random() * 0.5,
}))

export default function FloatingPetals() {
  return (
    <div className="petals-container" aria-hidden="true">
      {PETALS.map(p => (
        <div
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  )
}
