import { events } from './events.js'
import EventCard from './EventCard.jsx'

export default function App() {
  return (
    <>
      <h1>🎟️ EventHub</h1>
      <p>Find events around the world</p>
      <EventCard event={events[0]} />
    </>
  )
}
