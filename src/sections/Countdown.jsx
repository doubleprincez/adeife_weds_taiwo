import { useRef, useState, useEffect } from 'react'
import useReveal from '../hooks/useReveal'
import './Countdown.css'

function getTimeLeft() {
  const target = new Date('2026-05-30T12:00:00')
  const now = new Date()
  const diff = target - now
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  }
}

function Digit({ value, label }) {
  const [prev, setPrev] = useState(value)
  const [flip, setFlip] = useState(false)

  useEffect(() => {
    if (value !== prev) {
      setFlip(true)
      const t = setTimeout(() => { setPrev(value); setFlip(false) }, 400)
      return () => clearTimeout(t)
    }
  }, [value, prev])

  return (
    <div className="digit-block">
      <div className={`digit-card glass ${flip ? 'flip' : ''}`}>
        <span className="digit-num">{String(value).padStart(2, '0')}</span>
      </div>
      <p className="digit-label">{label}</p>
    </div>
  )
}

export default function Countdown() {
  const ref = useRef()
  const visible = useReveal(ref)
  const [time, setTime] = useState(getTimeLeft())

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className={`countdown ${visible ? 'revealed' : ''}`} ref={ref}>
      <div className="countdown-content">
        <p className="section-label">Counting down to</p>
        <h2 className="countdown-title">The Big Day</h2>
        <div className="countdown-grid">
          <Digit value={time.days} label="Days" />
          <span className="colon">:</span>
          <Digit value={time.hours} label="Hours" />
          <span className="colon">:</span>
          <Digit value={time.minutes} label="Minutes" />
          <span className="colon">:</span>
          <Digit value={time.seconds} label="Seconds" />
        </div>
        <p className="countdown-date">Saturday · May 30, 2026 · 12:00 PM</p>
      </div>
    </section>
  )
}
