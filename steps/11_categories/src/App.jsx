import { useState } from 'react'
import { events } from './events.js'
import EventCard from './EventCard.jsx'

const categories = ['All', 'Music', 'Tech', 'Food', 'Sport']

export default function App() {
  const [search, setSearch] = useState('')

  const [category, setCategory] = useState('All')

  const visible = events.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || e.category === category)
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

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {categories.map(c => (
          <button key={c} onClick={() => setCategory(c)} style={{ opacity: c === category ? 1 : 0.5 }}>
            {c}
          </button>
        ))}
      </div>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {visible.map(e => (
          <EventCard key={e.id} event={e} />
        ))}
      </section>

      {visible.length === 0 && <p>No events found.</p>}
    </>
  )
}
