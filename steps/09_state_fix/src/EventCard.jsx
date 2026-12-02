import { useState } from 'react'

export default function EventCard({ event }) {
  const soldOut = event.seats === 0
  const [isInterested, setIsInterested] = useState(false)

  return (
    <article>
      <div style={{ background: event.color, fontSize: '3rem', textAlign: 'center', borderRadius: 8 }}>
        {event.emoji}
      </div>
      <h3>{event.title}</h3>
      <p>📅 {new Date(event.start).toDateString()} · 📍 {event.city}</p>
      <footer>
        {soldOut ? <mark>Sold out</mark> : (
          <button onClick={() => setIsInterested(!isInterested)}>
            {isInterested ? '★ Interested' : '☆ Interested'}
          </button>
        )}
      </footer>
    </article>
  )
}
