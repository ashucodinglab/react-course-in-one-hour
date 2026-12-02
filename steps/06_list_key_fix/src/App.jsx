import { events } from './events.js'
import EventCard from './EventCard.jsx'

export default function App() {
  return (
    <>
      <h1>🎟️ EventHub</h1>
      <p>Find events around the world</p>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {events.map(e => (
          <EventCard key={e.id} event={e} />
        ))}
      </section>
    </>
  )
}
