import { useState } from 'react'
import { events } from './events.js'
import EventCard from './EventCard.jsx'

export default function App() {
  const [search, setSearch] = useState('')

  const visible = events.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <h1>🎟️ EventHub</h1>
      <p>Find events around the world</p>

      <input
        type="search"
        placeholder="Search events…"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {visible.map(e => (
          <EventCard key={e.id} event={e} />
        ))}
      </section>

      {visible.length === 0 && <p>No events found.</p>}
    </>
  )
}
