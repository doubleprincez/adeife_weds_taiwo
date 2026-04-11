import { useEffect, useState } from 'react'
import Hero from './sections/Hero'
import Families from './sections/Families'
import Couple from './sections/Couple'
import EventDetails from './sections/EventDetails'
import Gallery from './sections/Gallery'
import Countdown from './sections/Countdown'
import RSVP from './sections/RSVP'
import SharePhotos from './sections/SharePhotos'
import FloatingPetals from './components/FloatingPetals'
import './App.css'

export default function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="app">
      <FloatingPetals />
      <Hero scrollY={scrollY} />
      <Families />
      <Couple />
      <EventDetails />
      <Gallery />
      <Countdown />
      <RSVP />
      <SharePhotos />
    </div>
  )
}
