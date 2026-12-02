import { useState, useEffect } from 'react'

export default function Countdown({ event }) {
  const [seconds, setSeconds] = useState(
    () => Math.floor((new Date(event.start) - Date.now()) / 1000)
  )

  useEffect(() => {
    const id = setInterval(() => setSeconds(s => s - 1), 1000)
    return () => clearInterval(id)
  }, [])

  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)

  return (
    <p>
      ⏳ {event.title} starts in <strong>{days}d {hours}h {minutes}m {seconds % 60}s</strong>
    </p>
  )
}
