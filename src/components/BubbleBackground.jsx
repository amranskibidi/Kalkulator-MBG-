'use client'
import { useEffect, useState } from 'react'

export default function BubbleBackground() {
  const [bubbles, setBubbles] = useState([])

  useEffect(() => {
    const generated = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      size: Math.random() * 60 + 20,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: Math.random() * 12 + 10,
    }))
    setBubbles(generated)
  }, [])

  return (
    <div className="bubble-bg" aria-hidden="true">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="bubble"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
