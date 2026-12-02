import { useState, useEffect, useRef } from 'react'
import { events } from './events.js'
import EventCard from './EventCard.jsx'
import Countdown from './Countdown.jsx'

const categories = ['All', 'Music', 'Tech', 'Food', 'Sport']

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [interested, setInterested] = useState(
    () => JSON.parse(localStorage.getItem('interested')) ?? []
  )
  const searchRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('interested', JSON.stringify(interested))
  }, [interested])

  useEffect(() => {
    searchRef.current.focus()
  }, [])

  function toggleInterested(id) {
    if (interested.includes(id)) {
      setInterested(interested.filter(x => x !== id))
    } else {
      setInterested([...interested, id])
    }
  }

  const visible = events.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || e.category === category)
  )

  return (
    <>
      <header>
        <h1>🎟️ EventHub</h1>
        <p>{interested.length} events on your list</p>
      </header>

      <Countdown event={events[0]} />

      <input
        ref={searchRef}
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
          <EventCard
            key={e.id}
            event={e}
            isInterested={interested.includes(e.id)}
            onToggle={toggleInterested}
          />
        ))}
      </section>

      {visible.length === 0 && <p>No events found.</p>}
    </>
  )
}
