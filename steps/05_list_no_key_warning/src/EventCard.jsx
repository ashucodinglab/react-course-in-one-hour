export default function EventCard({ event }) {
  return (
    <article>
      <div style={{ background: event.color, fontSize: '3rem', textAlign: 'center', borderRadius: 8 }}>
        {event.emoji}
      </div>
      <h3>{event.title}</h3>
      <p>📅 {new Date(event.start).toDateString()} · 📍 {event.city}</p>
    </article>
  )
}
